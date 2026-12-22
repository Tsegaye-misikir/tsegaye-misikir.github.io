// EpiWatch build: 2026-12-22-r2
// Mappings belong only to this dataset in this tab. No remote API is called.
let interoperabilityMapping = null, interoperabilityRevision = 0, interoperabilityEditor = null;
function resetInteroperability() {
  interoperabilityMapping = null; interoperabilityRevision = 0; interoperabilityEditor = null;
}
function interoperabilityOptions() {
  return {conditions:available.map(name => ({name, kind:byCondition.get(name).kind})), places};
}
function interoperabilitySelection() {
  return JSON.stringify({week:model.cutoff, area, conditions:openNames()});
}
function interoperabilityCurrent(editor) {
  return editor && editor === interoperabilityEditor && editor.dataset === raw && editor.sourceVersion === getRevisionKey() && editor.selection === interoperabilitySelection() && dialog.open && $('#interop-shell') === editor.shell;
}
function interoperabilityReport() {
  return EpiWatchInterop.build({rows:selectedRows(model.cutoff), mapping:interoperabilityMapping, ...interoperabilityOptions(), context:{
    dataset:demo ? 'Simulation — fictional counts' : 'Local CSV', sourceVersion:getRevisionKey(), mappingRevision:'M' + interoperabilityRevision,
    selection:{week:model.cutoff, area:area.slice(), conditions:openNames().slice()}, exportedAt:new Date().toISOString()
  }});
}
function openInteroperability() {
  const report = interoperabilityReport(), c = report.counts;
  const selected = openNames();
  const scope = area.length ? area.join(' / ') : demo ? 'Ethiopia' : 'All areas in this extract';
  modal('DHIS2 / IDSR exports', `<div id="interop-shell" class="interop">
    <p><strong>${esc(model.cutoff)} · ${esc(scope)}</strong><br>${selected.length === 1 ? esc(selected[0]) : n(selected.length) + ' selected indicators, exported separately'} · source ${esc(getRevisionKey())}</p>
    <p>${demo ? '<strong>Simulation: fictional counts.</strong> ' : ''}Download weekly aggregate files for review. Files and mappings are processed in this tab; nothing is sent to a server. Keep the audit manifest with each export.</p>
    <section aria-labelledby="interop-idsr-title"><h3 id="interop-idsr-title">IDSR weekly exchange</h3>
      <p>One row per indicator, local unit and selected week, with separate cases, events and deaths plus reporting coverage. Missing and unusable counts remain blank. Classification and laboratory confirmation are not supplied. This is an exchange table to adapt to the receiving national form, not a completed official IDSR form.</p>
      <div class="row"><button class="btn" id="interop-idsr">Download IDSR CSV</button><button class="link" id="interop-manifest">Download audit manifest</button><a class="link" href="INTEROPERABILITY.md" target="_blank" rel="noopener">Format and mapping guide</a></div>
    </section>
    <section aria-labelledby="interop-dhis-title"><h3 id="interop-dhis-title">DHIS2 aggregate data values</h3>
      <p>Map exact local units and indicator measures to metadata from your destination. Organisation-unit, data-element, category-option-combination and attribute-option-combination UIDs are all required. EpiWatch does not infer IDs or default combinations.</p>
      <div class="row"><button class="link" id="interop-template">Download mapping template</button>${interoperabilityMapping ? '<button class="link" id="interop-mapping">Export current mapping</button><button class="link" id="interop-clear">Clear mapping</button>' : ''}</div>
      <p class="hint">The JSON template contains this selection and intentionally blank target UIDs. Fill them using destination metadata before importing. Mappings clear when the reporting dataset changes or the page reloads.</p>
      <div class="interop-import"><label for="interop-file">Metadata mapping JSON<input type="file" id="interop-file" accept=".json,application/json"></label><button class="btn" id="interop-import">Import mapping</button></div>
      <p id="interop-error" role="alert"></p>
      <div id="interop-preview" aria-live="polite"><h4>Export preview${interoperabilityMapping ? ': ' + esc(interoperabilityMapping.name) : ': mapping required'}</h4>
        <dl class="interop-counts"><div><dt>Selected records</dt><dd>${n(c.selectedRecords)}</dd></div><div><dt>Usable records</dt><dd>${n(c.usableRecords)}</dd></div><div><dt>Mapped values</dt><dd>${n(c.mappedValues)} / ${n(c.candidateValues)}</dd></div><div><dt>Unmapped values</dt><dd>${n(c.unmappedValues)}</dd></div></dl>
        <p>${n(c.missingRecords)} missing · ${n(c.invalidRecords)} unusable · ${n(c.outsideRecords)} outside roster · ${n(c.collisionValues)} colliding values. Missing or unusable counts are excluded from DHIS2 files; explicit zero counts are retained.</p>
        <p><strong>${report.ok ? 'Mapping complete for all usable selected values.' : 'DHIS2 download blocked.'}</strong> ${report.ok ? 'Review the destination definitions and sample values below.' : c.unmappedValues ? 'Map every usable selected value, or close this dialog and select a narrower area or indicator.' : c.collisionValues ? 'Resolve duplicate source or destination values.' : 'No usable mapped values are available.'}</p>
        ${report.issues.length ? `<details><summary>Exclusions and mapping issues (${n(report.issues.length)})</summary><p class="hint">First 30 issues shown. The audit manifest contains the complete list.</p><div class="scroll" role="region" tabindex="0" aria-label="Export issues"><table class="grid"><thead><tr><th scope="col">Area / indicator</th><th scope="col">Measure</th><th scope="col">Issue</th></tr></thead><tbody>${report.issues.slice(0, 30).map(r => `<tr><th scope="row">${esc([r.region,r.zone,r.woreda].join(' / '))}<br>${esc(r.condition)}</th><td>${esc(r.measure || 'All')}</td><td>${esc(r.reason)}</td></tr>`).join('')}</tbody></table></div></details>` : ''}
        ${report.ok ? `<details><summary>First ${Math.min(12,c.mappedValues)} DHIS2 values</summary><div class="scroll" role="region" tabindex="0" aria-label="DHIS2 value preview"><table class="grid"><thead><tr><th scope="col">Data element</th><th scope="col">Org unit</th><th scope="col">Period</th><th scope="col">Value</th></tr></thead><tbody>${report.payload.dataValues.slice(0,12).map(r => `<tr><td>${esc(r.dataElement)}</td><td>${esc(r.orgUnit)}</td><td>${esc(r.period)}</td><td>${esc(r.value)}</td></tr>`).join('')}</tbody></table></div></details>` : ''}
      </div>
      <label class="interop-confirm"><input type="checkbox" id="interop-confirm"${report.ok ? '' : ' disabled'}>I checked the destination IDs, category combinations, weekly periods and indicator definitions against the target metadata.</label>
      <div class="row"><button class="btn primary" id="interop-dhis-json" disabled>Download DHIS2 JSON</button><button class="btn" id="interop-dhis-csv" disabled>Download DHIS2 CSV</button></div>
      <p class="hint">Uses DHIS2 ISO weekly periods (for example 2026W1). No dataset is marked complete. Validate the file on the intended DHIS2 instance before operational import; format compatibility has not been tested against a live destination.</p>
    </section></div>`);
  interoperabilityEditor = {dataset:raw, sourceVersion:getRevisionKey(), selection:interoperabilitySelection(), shell:$('#interop-shell'), report};
}
document.addEventListener('change', event => {
  if (event.target.id !== 'interop-confirm') return;
  const ready = interoperabilityCurrent(interoperabilityEditor) && interoperabilityEditor.report.ok && event.target.checked;
  $('#interop-dhis-json').disabled = !ready; $('#interop-dhis-csv').disabled = !ready;
});
document.addEventListener('click', async event => {
  const el = event.target.closest('#interop-import,#interop-template,#interop-mapping,#interop-clear,#interop-idsr,#interop-manifest,#interop-dhis-json,#interop-dhis-csv');
  if (!el) return;
  const editor = interoperabilityEditor;
  try {
    if (!interoperabilityCurrent(editor)) throw Error('The reporting selection or source changed. Close and reopen exports.');
    if (el.id === 'interop-import') {
      const input = $('#interop-file'), file = input.files[0];
      if (!file) throw Error('Choose a metadata mapping JSON file.');
      if (file.size > 2000000) throw Error('Use a mapping smaller than 2 MB.');
      el.disabled = true;
      const contents = await file.text();
      if (!interoperabilityCurrent(editor) || $('#interop-file') !== input || input.files[0] !== file) return;
      const mapping = EpiWatchInterop.validateMapping(JSON.parse(contents), interoperabilityOptions());
      interoperabilityMapping = mapping; interoperabilityRevision++;
      openInteroperability();
      $('#interop-error').textContent = 'Mapping imported. Review the preview before downloading.';
      return;
    }
    if (el.id === 'interop-clear') {
      interoperabilityMapping = null; interoperabilityRevision++; openInteroperability(); return;
    }
    const json = (name, data) => save(name, JSON.stringify(data,null,2), 'application/json');
    if (el.id === 'interop-template') return json('dhis2-mapping-template.json', EpiWatchInterop.template({rows:selectedRows(model.cutoff), conditions:interoperabilityOptions().conditions}));
    if (el.id === 'interop-mapping') return json('dhis2-mapping.json', interoperabilityMapping);
    const report = interoperabilityReport();
    if (el.id === 'interop-manifest') return json('export-audit-' + getRevisionKey() + '.json', report.manifest);
    if (el.id === 'interop-idsr') {
      const output = EpiWatchInterop.idsr({rows:selectedRows(model.cutoff), conditions:interoperabilityOptions().conditions, context:report.manifest.context});
      return save('idsr-weekly-exchange-' + getRevisionKey() + '.csv', EpiWatchInterop.csv([output.headers,...output.rows]));
    }
    if (!report.ok || !$('#interop-confirm').checked) throw Error('Complete the mapping and metadata review before downloading DHIS2 values.');
    if (el.id === 'interop-dhis-json') return json('dhis2-data-values-' + getRevisionKey() + '.json', report.payload);
    if (el.id === 'interop-dhis-csv') return save('dhis2-data-values-' + getRevisionKey() + '.csv', EpiWatchInterop.dhisCSV(report.payload));
  } catch (error) {
    if (interoperabilityCurrent(editor)) $('#interop-error').textContent = error.message;
  } finally { el.disabled = false; }
});
