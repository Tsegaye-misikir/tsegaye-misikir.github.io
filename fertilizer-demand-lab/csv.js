/** Browser-local CSV input/output for Fertilizer Demand Lab. No network access. */
import { WOREDAS } from './geography.js';

export const MAX_FILE_BYTES = 5 * 1024 * 1024;
export const MAX_DATA_ROWS = 50000;
const MAX_FIELD_LENGTH = 16384;
const MAX_MESSAGES = 100;

export const TEMPLATE_COLUMNS = Object.freeze([
  'district_id', 'district_name', 'region', 'product', 'season',
  'sales_qtl', 'unfilled_orders_qtl', 'stockout_days', 'planned_stock_qtl',
  'preseason_orders_qtl', 'registered_area_ha', 'feature_as_of', 'forecast_cutoff'
]);

export const OPTIONAL_COLUMNS = ['crop','planting_week','rainfall_mm','cultivated_area_ha','receipts_qtl','existing_plan_qtl','planting_stockout_days','carryover_qtl'];
export const ALL_COLUMNS = [...TEMPLATE_COLUMNS,...OPTIONAL_COLUMNS];
const TEXT_COLUMNS = ['district_id', 'district_name', 'region', 'product'];
const NUMERIC_COLUMNS = [
  'sales_qtl', 'unfilled_orders_qtl', 'stockout_days', 'planned_stock_qtl',
  'preseason_orders_qtl', 'registered_area_ha','planting_week','rainfall_mm','cultivated_area_ha','existing_plan_qtl','planting_stockout_days','carryover_qtl'
];
const NUMBER_PATTERN = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/;

function pushMessage(list, message) {
  if (list.length < MAX_MESSAGES) list.push(message);
  else if (list.length === MAX_MESSAGES) list.push('Further messages omitted; fix the reported issues and import again.');
}

function validDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  if (year < 1900 || year > 2200 || month < 1 || month > 12 || day < 1) return false;
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

/** Strict, RFC-style tokenizer. Logical rows retain their starting source line. */
function tokenize(text) {
  const rows = [];
  let cells = [];
  let value = '';
  let quoted = false;
  let closedQuote = false;
  let line = 1;
  let rowLine = 1;

  const endCell = () => {
    cells.push(value);
    value = '';
    closedQuote = false;
  };
  const endRow = () => {
    endCell();
    if (cells.some(cell => cell.trim() !== '')) rows.push({ cells, line: rowLine });
    cells = [];
  };

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (quoted) {
      if (char === '"') {
        if (text[i + 1] === '"') { value += '"'; i++; }
        else { quoted = false; closedQuote = true; }
      } else if (char === '\r' || char === '\n') {
        if (char === '\r' && text[i + 1] === '\n') i++;
        value += '\n';
        line++;
      } else value += char;
    } else if (char === ',') {
      endCell();
    } else if (char === '\r' || char === '\n') {
      if (char === '\r' && text[i + 1] === '\n') i++;
      endRow();
      line++;
      rowLine = line;
      if (rows.length > MAX_DATA_ROWS + 1) return { error: `CSV exceeds the ${MAX_DATA_ROWS.toLocaleString('en-US')}-record limit.` };
    } else if (closedQuote) {
      if (char !== ' ' && char !== '\t') return { error: `Line ${line}: unexpected character after a closing quote.` };
    } else if (char === '"') {
      if (value.trim() !== '') return { error: `Line ${line}: an unescaped quote appears inside an unquoted field.` };
      value = '';
      quoted = true;
    } else value += char;

    if (value.length > MAX_FIELD_LENGTH) return { error: `Line ${line}: a field exceeds ${MAX_FIELD_LENGTH.toLocaleString('en-US')} characters.` };
    if (cells.length > 256) return { error: `Line ${line}: too many columns (maximum 256).` };
  }
  if (quoted) return { error: `Line ${rowLine}: an opening quote has no closing quote.` };
  if (value !== '' || cells.length || closedQuote) endRow();
  if (rows.length > MAX_DATA_ROWS + 1) return { error: `CSV exceeds the ${MAX_DATA_ROWS.toLocaleString('en-US')}-record limit.` };
  return { rows };
}

/**
 * Parse a complete dataset atomically. All template headers must be present;
 * optional values may be empty. Errors prevent partial or silent import.
 * @returns {{records: Object[], errors: string[], warnings: string[]}}
 */
export function parseCSV(input) {
  const errors = [];
  const warnings = [];
  const fail = message => ({ records: [], errors: [message], warnings });
  if (typeof input !== 'string') return fail('CSV input must be text.');
  if (input.length > MAX_FILE_BYTES || new TextEncoder().encode(input).length > MAX_FILE_BYTES) return fail('CSV exceeds the 5 MB file-size limit.');
  if (input.includes('\u0000')) return fail('CSV contains a NUL character; use a UTF-8 text CSV file.');
  const text = input.replace(/^\uFEFF/, '');
  if (!text.trim()) return fail('The CSV file is empty.');

  const parsed = tokenize(text);
  if (parsed.error) return fail(parsed.error);
  const rows = parsed.rows;
  if (!rows.length) return fail('The CSV file has no header row.');
  const headers = rows[0].cells.map(cell => cell.trim().toLowerCase());
  const seenHeaders = new Set();
  for (const header of headers) {
    if (!header) pushMessage(errors, 'The header row contains an empty column name.');
    if (seenHeaders.has(header)) pushMessage(errors, `Duplicate header: ${header || '(blank)'}.`);
    seenHeaders.add(header);
  }
  const missing = TEMPLATE_COLUMNS.filter(column => !seenHeaders.has(column));
  if (missing.length) pushMessage(errors, `Missing required headers: ${missing.join(', ')}. Download the template; optional values may be left blank.`);
  const unknown = headers.filter(header => header && !ALL_COLUMNS.includes(header));
  if (unknown.length) pushMessage(warnings, `Ignored additional columns: ${unknown.join(', ')}.`);
  if (errors.length) return { records: [], errors, warnings };
  if (rows.length === 1) return fail('The CSV contains headers but no data records.');

  const positions = new Map(headers.map((header, index) => [header, index]));
  const records = [];
  const keys = new Map();

  for (const sourceRow of rows.slice(1)) {
    const { cells, line } = sourceRow;
    if (cells.length !== headers.length) {
      pushMessage(errors, `Line ${line}: expected ${headers.length} cells, found ${cells.length}. Quote values containing commas.`);
      continue;
    }
    const raw = Object.fromEntries(ALL_COLUMNS.map(column => [column, cells[positions.get(column)]?.trim()||""]));
    const record = {crop:raw.crop,receipts_qtl:raw.receipts_qtl};
    if(raw.crop.length>80)pushMessage(errors,`Line ${line}: crop exceeds 80 characters.`);
    for (const column of TEXT_COLUMNS) {
      record[column] = raw[column];
      if (!raw[column]) pushMessage(errors, `Line ${line}: ${column} is required.`);
      if (raw[column].length > 200) pushMessage(errors, `Line ${line}: ${column} exceeds 200 characters.`);
    }

    const season = Number(raw.season);
    if (!/^\d{4}$/.test(raw.season) || !Number.isInteger(season) || season < 1900 || season > 2200) {
      pushMessage(errors, `Line ${line}: season must be an integer Gregorian year from 1900 to 2200.`);
      record.season = null;
    } else record.season = season;

    for (const column of NUMERIC_COLUMNS) {
      if (raw[column] === '') { record[column] = null; continue; }
      const number = Number(raw[column]);
      if (!NUMBER_PATTERN.test(raw[column]) || !Number.isFinite(number) || number < 0) {
        pushMessage(errors, `Line ${line}: ${column} must be a finite non-negative number, or blank when unknown.`);
        record[column] = null;
      } else if (column === 'stockout_days' && (!Number.isInteger(number) || number > 366)) {
        pushMessage(errors, `Line ${line}: stockout_days must be an integer from 0 to 366, or blank when unknown.`);
        record[column] = null;
      } else record[column] = number;
    }

    if(record.planting_week!=null && (!Number.isInteger(record.planting_week)||record.planting_week<1||record.planting_week>50))pushMessage(errors,`Line ${line}: planting_week must be 1 to 50.`);
    if(record.planting_stockout_days!=null && (!Number.isInteger(record.planting_stockout_days)||record.planting_stockout_days>21))pushMessage(errors,`Line ${line}: planting_stockout_days must be 0 to 21.`);
    if(raw.receipts_qtl){
      const seen=new Set();let total=0;
      for(const part of raw.receipts_qtl.split('|')){
        const [w,v,...rest]=part.split(':');
        if(rest.length||!/^([1-9]|[1-4][0-9]|5[0-2])$/.test(w)||seen.has(w)||!v||!NUMBER_PATTERN.test(v)||!Number.isFinite(+v)||+v<0)pushMessage(errors,`Line ${line}: use unique week:quantity receipts, e.g. 12:200|17:100.`);
        seen.add(w);total+=Number(v);
      }
      if(record.planned_stock_qtl==null||Math.abs(total-record.planned_stock_qtl)>1e-6)pushMessage(errors,`Line ${line}: receipts must sum to planned stock.`);
    }
    for (const column of ['feature_as_of', 'forecast_cutoff']) {
      record[column] = raw[column] || null;
      if (raw[column] && !validDate(raw[column])) pushMessage(errors, `Line ${line}: ${column} must be a real date in YYYY-MM-DD format, or blank.`);
    }
    if (record.season !== null && record.forecast_cutoff && validDate(record.forecast_cutoff)) {
      const cutoffYear = Number(record.forecast_cutoff.slice(0, 4));
      if (cutoffYear !== record.season - 1 && cutoffYear !== record.season) {
        pushMessage(errors, `Line ${line}: forecast_cutoff must fall in the season year or the immediately preceding year; stale or later cutoffs are inconsistent with this seasonal forecasting protocol.`);
      }
    }

    const key = JSON.stringify([record.district_id, record.product, record.season]);
    if (keys.has(key)) pushMessage(errors, `Line ${line}: duplicate district/product/season record; first seen on line ${keys.get(key)}.`);
    else keys.set(key, line);

    const hasPreseasonFeatures = record.preseason_orders_qtl !== null || record.registered_area_ha !== null;
    if (hasPreseasonFeatures && (!record.feature_as_of || !record.forecast_cutoff)) {
      pushMessage(warnings, `Line ${line}: pre-season feature dates are incomplete; the forecast engine will assess feature eligibility.`);
    } else if (hasPreseasonFeatures && record.feature_as_of > record.forecast_cutoff) {
      pushMessage(warnings, `Line ${line}: pre-season features are dated after the forecast cutoff and must not be used as available predictors.`);
    }
    if (record.sales_qtl !== null && record.stockout_days > 0 && record.unfilled_orders_qtl === null) {
      pushMessage(warnings, `Line ${line}: sales are supply-constrained and unfilled orders are unknown; demand is censored.`);
    }
    if (record.sales_qtl === null && (record.stockout_days !== null || record.unfilled_orders_qtl !== null)) {
      pushMessage(warnings, `Line ${line}: sales are missing while other outcomes are present; this is not a complete observed demand record.`);
    }
    records.push(record);
  }

  if (errors.length) return { records: [], errors, warnings };
  const observedSeasons = records.filter(record => record.sales_qtl !== null).map(record => record.season);
  const latestObserved = observedSeasons.length ? Math.max(...observedSeasons) : null;
  let planningRows = 0;
  for (let index = 0; index < records.length; index++) {
    const record = records[index];
    if (record.sales_qtl !== null) continue;
    if (latestObserved !== null && record.season <= latestObserved) {
      pushMessage(warnings, `${record.district_id}, ${record.product}, ${record.season}: historical sales are missing; this record cannot establish an observed target.`);
    } else planningRows++;
  }
  if (latestObserved === null) pushMessage(warnings, 'There are no observed sales records. Forecasts require eligible historical data.');
  if (planningRows) pushMessage(warnings, `${planningRows} record${planningRows === 1 ? '' : 's'} with missing outcomes occur after observed history; confirm the intended planning season in the app.`);
  return { records, errors, warnings };
}

function csvCell(value, column) {
  if (value === null || value === undefined) return '';
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) throw new TypeError(`Cannot export a non-finite numeric value in ${column}.`);
    return String(value);
  }
  let text = String(value);
  // Force formula-like text to remain text when opened in spreadsheet software.
  // Real numeric values, including negatives, are handled above and are unchanged.
  if (/^[\s\uFEFF]*[=+\-@]/u.test(text)) text = "'" + text;
  return /[",\r\n]/.test(text) ? '"' + text.replaceAll('"', '""') + '"' : text;
}

/** Serialize provided columns. Formula-like text is neutralized for spreadsheets. */
export function toCSV(records, columns = TEMPLATE_COLUMNS) {
  if (!Array.isArray(records)) throw new TypeError('CSV records must be an array.');
  if (!Array.isArray(columns) || !columns.length || columns.some(column => typeof column !== 'string' || !column)) {
    throw new TypeError('CSV columns must be a non-empty array of field names.');
  }
  if (new Set(columns).size !== columns.length) throw new TypeError('CSV columns must be unique.');
  const lines = [columns.map(column => csvCell(column, 'header')).join(',')];
  for (const record of records) {
    if (!record || typeof record !== 'object' || Array.isArray(record)) throw new TypeError('Each CSV record must be an object.');
    lines.push(columns.map(column => csvCell(record[column], column)).join(','));
  }
  return lines.join('\r\n') + '\r\n';
}

/** Two illustrative numeric rows using one source-listed administrative identity. */
export function makeTemplateCSV() {
  const example = WOREDAS.find(unit => unit.sourceId === 'ET030409') || WOREDAS[0];
  const identity = { district_id: example.pcode, district_name: example.name, region: example.regionName, product: 'Urea' };
  return toCSV([
    {
      ...identity,
      season: 2026, crop:'Teff', planting_week:23,rainfall_mm:74,cultivated_area_ha:380,receipts_qtl:'19:900|23:400',existing_plan_qtl:1240,planting_stockout_days:4,carryover_qtl:100, sales_qtl: 1200, unfilled_orders_qtl: 80, stockout_days: 10,
      planned_stock_qtl: 1300, preseason_orders_qtl: 1000, registered_area_ha: 420,
      feature_as_of: '2025-12-01', forecast_cutoff: '2025-12-20'
    },
    {
      ...identity,
      season: 2027, crop:'Teff', planting_week:24,rainfall_mm:79,cultivated_area_ha:418,receipts_qtl:'21:880|26:520', sales_qtl: null, unfilled_orders_qtl: null, stockout_days: null,
      planned_stock_qtl: 1400, preseason_orders_qtl: 1200, registered_area_ha: 460,
      feature_as_of: '2026-12-01', forecast_cutoff: '2026-12-20'
    }
  ],ALL_COLUMNS);
}
