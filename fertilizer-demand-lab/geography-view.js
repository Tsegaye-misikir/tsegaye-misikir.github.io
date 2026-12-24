/* Geography is reference metadata, never evidence of actual fertilizer activity. */
const text = (value) => String(value ?? '').trim();
const normalized = (value) => text(value).toLocaleLowerCase('en');
const identity = (row) => ({
  id: text(row.district_id ?? row.districtId),
  name: text(row.district_name ?? row.district),
  region: text(row.region)
});

export function createGeographyIndex(woredas, regions) {
  const units = new Map();
  const regionTypes = new Map(regions.map((region) => [region.pcode, region.type]));
  for (const unit of woredas) {
    if (units.has(unit.pcode)) throw new Error('Duplicate geography P-code: ' + unit.pcode);
    units.set(unit.pcode, unit);
  }
  for (const unit of woredas) {
    if (unit.sourceId && !units.has(unit.sourceId)) units.set(unit.sourceId, unit);
  }
  const memo = new Map();
  function match(row) {
    const input = identity(row);
    const key = JSON.stringify([input.id, input.name, input.region]);
    if (memo.has(key)) return memo.get(key);
    const unit = units.get(input.id);
    const valid = unit && normalized(input.name) === normalized(unit.name) && normalized(input.region) === normalized(unit.regionName);
    const result = valid ? {
      status: 'matched', pcode: unit.pcode, sourceId: unit.sourceId || '',
      name: unit.name, regionName: unit.regionName, regionPcode: unit.regionPcode,
      regionType: regionTypes.get(unit.regionPcode) || 'unverified',
      zoneName: unit.zoneName, zonePcode: unit.zonePcode, zoneKey: unit.zonePcode,
      sourceStatus: unit.sourceStatus || 'listed'
    } : {
      status: unit ? 'mismatch' : 'unlisted', pcode: '', sourceId: '',
      name: input.name, regionName: input.region, regionPcode: '', regionType: 'unverified',
      zoneName: 'Unclassified zone', zonePcode: '', zoneKey: 'unclassified:' + JSON.stringify(input.region),
      sourceStatus: 'unverified'
    };
    memo.set(key, result);
    return result;
  }
  return { match };
}

export function geographicOptions(records, selection, index) {
  const regions = new Map(), zones = new Map(), woredas = new Map();
  for (const row of records) {
    const input = identity(row), geo = index.match(row);
    if (!regions.has(input.region)) regions.set(input.region, { value: input.region, name: input.region, type: geo.regionType });
    else if (regions.get(input.region).type !== geo.regionType) regions.get(input.region).type = 'unverified';
    if (selection.region && input.region !== selection.region) continue;
    if (!zones.has(geo.zoneKey)) zones.set(geo.zoneKey, { value: geo.zoneKey, name: geo.zoneName, region: input.region, pcode: geo.zonePcode });
    if (selection.zone && geo.zoneKey !== selection.zone) continue;
    if (!woredas.has(input.id)) woredas.set(input.id, {
      value: input.id, name: input.name, region: input.region, zone: geo.zoneName,
      pcode: geo.pcode || input.id, status: geo.status
    });
  }
  const sort = (values) => [...values.values()].sort((a, b) => a.name.localeCompare(b.name) || a.value.localeCompare(b.value));
  return { regions: sort(regions), zones: sort(zones), woredas: sort(woredas) };
}

export function filterGeographicRecords(records, selection, index) {
  return records.filter((row) =>
    (!selection.region || text(row.region) === selection.region) &&
    (!selection.zone || index.match(row).zoneKey === selection.zone) &&
    (!selection.woreda || identity(row).id === selection.woreda) &&
    (!selection.product || row.product === selection.product)
  );
}

export function geographyCoverage(records, index) {
  const units = new Set(), zones = new Set(), regions = new Set(), cities = new Set(), contested = new Set(), unknown = new Set();
  for (const row of records) {
    const input = identity(row), geo = index.match(row);
    units.add(input.id);
    if (geo.status !== 'matched') { unknown.add(input.id); continue; }
    zones.add(geo.zonePcode);
    if (geo.regionType === 'region') regions.add(geo.regionPcode);
    else if (geo.regionType === 'city_administration') cities.add(geo.regionPcode);
    else if (geo.regionType === 'contested') contested.add(geo.regionPcode);
    else unknown.add(input.id);
  }
  return { unitCount: units.size, zoneCount: zones.size, regionCount: regions.size, cityCount: cities.size, contestedCount: contested.size, unverifiedCount: unknown.size };
}
