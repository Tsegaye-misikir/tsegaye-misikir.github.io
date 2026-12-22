/* EpiWatch build: 2026-12-22-r2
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
  const version = 'phem-2022-alerts-v2';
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
    ['Adverse events following immunization', 'aefi', 78],
    ['Smallpox', 'smallpox', 78],
    ['Chikungunya', 'chikungunya', 78],
    ['Dracunculiasis (Guinea worm)', 'guinea-worm', 78],
    ['Dengue fever', 'dengue', 78],
    ['COVID-19', 'covid-19', 78],
    // The guideline names these in its viral hemorrhagic fever row.
    ['Ebola disease', 'ebola', 79, 'Viral hemorrhagic fever'],
    ['Marburg virus disease', 'marburg', 79, 'Viral hemorrhagic fever'],
    ['Lassa fever', 'lassa', 79, 'Viral hemorrhagic fever'],
  ];
  const deaths = [
    ['Maternal death', 'maternal-death', 80],
    ['Perinatal death', 'perinatal-death', 80],
  ];
  const rules = Object.freeze([
    ...singles.map(([condition, id, page, parent]) => Object.freeze({
      condition,
      id: 'phem-2022-' + id,
      version,
      type: 'single-suspected-case',
      threshold: 'At least 1 suspected case',
      source: source + '#page=' + page,
      sourceTitle,
      ...(parent ? { parent } : {}),
      ...(condition === 'Measles' ? {
        actionThreshold: '5 suspected cases or 3 confirmed cases in a specified area within 1 month',
        actionDetail: 'Monthly action threshold not assessed. Weekly totals cannot establish the required month and case classifications; dated, classified case records are needed.',
      } : {}),
    })),
    ...deaths.map(([condition, id, page]) => Object.freeze({
      condition,
      id: 'phem-2022-' + id,
      version,
      type: 'single-death',
      threshold: 'A single death',
      actionThreshold: 'A single death',
      actionDetail: 'The guideline uses a single death for both the alert and the action threshold. Verify the death report before recording a response; this module does not evaluate action thresholds.',
      source: source + '#page=' + page,
      sourceTitle,
    })),
    Object.freeze({
      condition: 'Rabies',
      id: 'phem-2022-rabies',
      version,
      type: 'single-exposure',
      threshold: 'A single exposure',
      actionThreshold: 'A single suspected or confirmed case',
      actionDetail: 'Action threshold not evaluated. Weekly counts do not state whether a reported rabies case is suspected or confirmed.',
      source: source + '#page=78',
      sourceTitle,
    }),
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
   * conflictingPositive is the number of received reports whose count is unusable
   * although at least one submitted value is above zero. The size stays unknown,
   * but such a report must never be presented as having nothing to review.
   * status: review | alert | no_signal | insufficient_data | not_assessed.
   */
  function evaluate(input = {}) {
    const condition = typeof input.condition === 'string' ? input.condition.trim() : '';
    const rule = lookup.get(condition.toLowerCase());
    const base = {
      condition: rule ? rule.condition : condition,
      ruleId: rule ? rule.id : null,
      parent: rule && rule.parent || null,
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
    const conflicts = count(input.conflictingPositive) ? input.conflictingPositive : 0;
    const conflictNote = conflicts ? ' ' + conflicts + (conflicts === 1 ? ' report has' : ' reports have') + ' positive but inconsistent or conflicting values, excluded from the count.' : '';
    if (conflicts && rule.type !== 'seasonal' && !(count(cases) && cases > 0)) {
      return result('review', 'Review required — conflicting positive reports', 'The usable count does not include every positive report.' + conflictNote + ' Verify the original submissions promptly; the correct count is unknown, but it cannot be treated as zero.', { needsReview: true });
    }
    if (!count(cases)) return result('insufficient_data', 'No usable case count', 'Missing, inconsistent or invalid counts cannot be interpreted as zero or evaluated against a threshold.');
    if (coverageSupplied && (!coverageKnown || valid === 0)) {
      return result('insufficient_data', expected === 0 ? 'No scheduled reports' : 'No usable reporting coverage', 'A usable case count and valid reporting coverage are needed. Do not interpret missing or inconsistent reports as zero cases.');
    }
    const complete = coverageKnown && valid === expected;
    const coverage = complete ? '' : coverageKnown
      ? ' Only ' + valid + ' of ' + expected + ' expected reports have usable counts; additional cases may be unreported.'
      : ' Reporting coverage is unknown; additional cases may be unreported.';
    const limits = coverage + conflictNote;

    if (rule.type === 'seasonal') {
      return result('not_assessed', 'Seasonal threshold not assessed', 'The local historical baseline, comparable geography and reporting coverage need validation. This version does not evaluate seasonal thresholds or substitute a short recent average.' + limits);
    }
    if (cases === 0 && rule.type === 'single-exposure') {
      return result('not_assessed', 'No cases reported — exposures not recorded', 'The alert threshold is a single exposure. Weekly counts record cases, not exposures, so zero cases cannot show that no exposure occurred.' + coverage);
    }
    if (cases === 0 && rule.type === 'single-death') {
      return complete
        ? result('no_signal', 'No reported deaths', 'All expected reports have usable counts and report zero deaths for this period. This is not an all-clear: later reports and unreported deaths can change the assessment.', { thresholdMet: false })
        : result('insufficient_data', 'No deaths in available reports', 'Zero in available reports cannot establish absence of a signal.' + coverage.replace('additional cases', 'additional deaths'));
    }
    if (cases === 0) {
      return complete
        ? result('no_signal', 'No reported cases', 'All expected reports have usable counts and report zero cases for this period. This is not an all-clear: later reports and unreported cases can change the assessment.', { thresholdMet: false })
        : result('insufficient_data', 'No cases in available reports', 'Zero in available reports cannot establish absence of a signal.' + coverage);
    }
    if (rule.type === 'single-death') {
      return result('alert', 'Single-death alert threshold met', 'At least one death was reported. Verify the report and follow the applicable notification process without waiting for another weekly report.' + limits.replace('additional cases', 'additional deaths'), { needsReview: true, thresholdMet: true });
    }
    if (rule.type === 'single-exposure') {
      return result('review', 'Review required — rabies cases reported', 'The alert threshold is a single exposure and the action threshold is a single suspected or confirmed case. Weekly counts record neither exposures nor case classification, so review each reported case and its exposure history.' + limits, { needsReview: true });
    }
    if (input.classification === 'suspected') {
      return result('alert', 'Suspected-case alert threshold met', 'The supplied count includes at least one suspected case. Verify the case definition and follow the applicable notification process without waiting for another weekly report. This does not confirm an outbreak.' + limits, { needsReview: true, thresholdMet: true });
    }
    if (input.classification === 'confirmed') {
      return result('review', 'Review required — confirmed cases reported', 'Confirmed cases were supplied. Review the applicable action threshold and notification requirements; this module does not certify an outbreak or evaluate action thresholds.' + limits, { needsReview: true });
    }
    return result('review', 'Review required — case classification unavailable', 'Positive reported counts require review against the suspected-case definition. Weekly counts do not distinguish suspected from confirmed cases; the alert threshold cannot be confirmed from these fields.' + limits, { needsReview: true });
  }

  return Object.freeze({ version, source, sourceTitle, rules, evaluate });
});
