/* EpiWatch build: 2026-12-21-r1
 * EpiWatch's initial, review-only subset of PHEM Table 4-5.
 * Inputs are counts for one condition, place and reporting period. The caller
 * must supply only usable counts. No case classification is inferred from a
 * disease name, count, reporting status, or the simulated dataset.
 * Monthly action rules and seasonal thresholds are documented, not evaluated.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.EpiWatchSurveillance = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const version = 'phem-2022-alerts-v1';
  const source = 'https://cerphi.gov.et/wp-content/uploads/2025/06/PHEM_Guideline_Second_Edition_December_2022-5_compressed.pdf';
  const sourceTitle = 'Ethiopia PHEM guideline, second edition, December 2022 · Table 4-5';
  const singles = [
    ['Cholera', 'cholera', 78],
    ['Measles', 'measles', 77],
    ['Anthrax', 'anthrax', 77],
    ['Poliomyelitis (acute flaccid paralysis)', 'afp', 78],
    ['Neonatal and non-neonatal tetanus', 'tetanus', 78],
    ['Yellow fever', 'yellow-fever', 78],
    ['Viral hemorrhagic fever', 'vhf', 79],
    ['Mpox', 'mpox', 80],
    ['Rift Valley fever', 'rvf', 80],
  ];
  const rules = Object.freeze([
    ...singles.map(([condition, id, page]) => Object.freeze({
      condition,
      id: 'phem-2022-' + id,
      version,
      type: 'single-suspected-case',
      threshold: 'At least 1 suspected case',
      source: source + '#page=' + page,
      sourceTitle,
      ...(condition === 'Measles' ? {
        actionThreshold: '5 suspected cases or 3 confirmed cases in a specified area within 1 month',
        actionDetail: 'Monthly action threshold not assessed. Weekly totals cannot establish the required month and case classifications; dated, classified case records are needed.',
      } : {}),
    })),
    Object.freeze({
      condition: 'Malaria',
      id: 'phem-2022-malaria-seasonal',
      version,
      type: 'seasonal',
      threshold: 'Above the local weekly median from the previous five years, or an unusual increase against the same period in a non-epidemic year',
      source: source + '#page=78',
      sourceTitle,
    }),
  ]);
  const lookup = new Map(rules.map(rule => [rule.condition.toLowerCase(), rule]));
  const count = value => Number.isSafeInteger(value) && value >= 0;

  /**
   * Evaluate an alert candidate, never diagnose or confirm an outbreak.
   * classification describes the entire supplied case count; never pass a
   * mixture of suspected/confirmed cases as a single classified count.
   * expected/valid describe scheduled reports and reports with usable counts.
   * status: review | alert | no_signal | insufficient_data | not_assessed.
   */
  function evaluate(input = {}) {
    const condition = typeof input.condition === 'string' ? input.condition.trim() : '';
    const rule = lookup.get(condition.toLowerCase());
    const base = {
      condition: rule ? rule.condition : condition,
      ruleId: rule ? rule.id : null,
      version,
      source: rule ? rule.source : source,
      sourceTitle,
      threshold: rule ? rule.threshold : null,
      actionThreshold: rule ? rule.actionThreshold || null : null,
      actionStatus: 'not_assessed',
      actionDetail: rule && rule.actionDetail || 'Action thresholds are not evaluated by this alert screening module.',
      needsReview: false,
      thresholdMet: null,
    };
    const result = (status, label, detail, extra) => ({ ...base, status, label, detail, ...extra });
    if (!rule) return result('not_assessed', 'No rule configured', 'This condition has no alert rule in this version. This does not imply that notification or investigation is unnecessary.');

    const { cases, expected, valid } = input;
    const coverageSupplied = expected !== undefined || valid !== undefined;
    const coverageKnown = count(expected) && expected > 0 && count(valid) && valid <= expected;
    if (!count(cases)) return result('insufficient_data', 'No usable case count', 'Missing, inconsistent or invalid counts cannot be interpreted as zero or evaluated against a threshold.');
    if (coverageSupplied && (!coverageKnown || valid === 0)) {
      return result('insufficient_data', expected === 0 ? 'No scheduled reports' : 'No usable reporting coverage', 'A usable case count and valid reporting coverage are needed. Do not interpret missing or inconsistent reports as zero cases.');
    }
    const complete = coverageKnown && valid === expected;
    const coverage = complete ? '' : coverageKnown
      ? ' Only ' + valid + ' of ' + expected + ' expected reports have usable counts; additional cases may be unreported.'
      : ' Reporting coverage is unknown; additional cases may be unreported.';

    if (rule.type === 'seasonal') {
      return result('not_assessed', 'Seasonal threshold not assessed', 'The local historical baseline, comparable geography and reporting coverage need validation. This version does not evaluate seasonal thresholds or substitute a short recent average.' + coverage);
    }
    if (cases === 0) {
      return complete
        ? result('no_signal', 'No reported cases', 'All expected reports have usable counts and report zero cases for this period. This is not an all-clear: later reports and unreported cases can change the assessment.', { thresholdMet: false })
        : result('insufficient_data', 'No cases in available reports', 'Zero in available reports cannot establish absence of a signal.' + coverage);
    }
    if (input.classification === 'suspected') {
      return result('alert', 'Suspected-case alert threshold met', 'The supplied count includes at least one suspected case. Verify the case definition and follow the applicable notification process without waiting for another weekly report. This does not confirm an outbreak.' + coverage, { needsReview: true, thresholdMet: true });
    }
    if (input.classification === 'confirmed') {
      return result('review', 'Review required — confirmed cases reported', 'Confirmed cases were supplied. Review the applicable action threshold and notification requirements; this module does not certify an outbreak or evaluate action thresholds.' + coverage, { needsReview: true });
    }
    return result('review', 'Review required — case classification unavailable', 'Positive reported counts require review against the suspected-case definition. Weekly counts do not distinguish suspected from confirmed cases; the alert threshold cannot be confirmed from these fields.' + coverage, { needsReview: true });
  }

  return Object.freeze({ version, source, sourceTitle, rules, evaluate });
});
