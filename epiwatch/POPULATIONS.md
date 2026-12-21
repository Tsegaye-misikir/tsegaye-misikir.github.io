# Population denominators and reported-case rates

EpiWatch calculates **reported cases ÷ population at risk × 100,000** for one case
indicator at a time. Weekly rates use the selected reference week. Cumulative rates
sum usable counts across the selected available weeks and divide by one denominator
whose validity covers that entire interval. The denominator is not multiplied by
the number of weeks. The period and number of available weeks are displayed.

For example, 20 reported cases among 100,000 people produces 20 per 100,000. If the
preceding week had 10 cases, the two-week cumulative reported-case rate is 30 per
100,000. These examples are fictional. CSV rate exports retain full numeric
precision; the UI uses one decimal place and displays tiny positive values as
“<0.1” rather than rounding them to zero.

An attack rate requires new cases in a population at risk over a defined period.
These aggregate reports may include repeat episodes and do not establish that
population's initially disease-free status. EpiWatch therefore reports cumulative
case rates, not attack rates or incidence estimates. See the
[CDC Principles of Epidemiology, measures of risk](https://stacks.cdc.gov/view/cdc/6914/cdc_6914_DS1.pdf#page=191).

## Dataset and coverage rules

- The simulation's default denominator is fictional: 100,000 people at risk for
  each listed local unit. It is independent of case counts and has no demographic
  validity. A visible label identifies these denominators in cards and exports.
- Local reporting CSVs receive no automatic population. Use a source population
  appropriate to the disease, including age or other risk-group restrictions.
- Geography must match exactly and include the same population as the reports.
  “All areas in this extract” is not necessarily a national population. A region's
  population is not a valid denominator for an incomplete selection of its units.
- Supply a denominator for each scope that needs a rate. EpiWatch neither spreads
  parent denominators among children nor sums possibly overlapping populations.
- No rate is produced for a combined condition total, event indicator or standalone
  mortality indicator. Those measures require other definitions or denominators.
- Missing and inconsistent counts are excluded, not treated as zero. Where some
  counts remain usable, the rate is marked partial with usable/expected coverage.
  With no usable count, the rate is unavailable. A valid reported zero remains zero.
- An entered denominator overrides the demo fallback for that exact indicator and
  scope. Outside its validity period the rate is unavailable; it does not silently
  revert to the fictional population. Cumulative periods that cross validity
  boundaries are unavailable, even if each week has a different valid denominator.

## Population CSV

In a single-indicator Overview, choose **Manage populations**. Enter one population
or download a CSV template for the selected scope and its child areas. Importing a
CSV replaces all entered denominators only after the entire file passes validation.
Saving a single form replaces entries only for that indicator and exact scope.

Required columns (any order, no duplicates or extras):

```csv
region,zone,woreda,condition,population,valid_from,valid_to,reference_year,source
Afar,,,Malaria,1000000,2026-W01,2026-W52,2026,Fictional training example
```

| Column | Meaning |
| --- | --- |
| `region`, `zone`, `woreda` | Canonical area names from the reporting dataset. Leave children blank for a parent scope. Leave all three blank for the entire extract. Do not omit a parent of a supplied child. |
| `condition` | Exact name of a case indicator present in the reporting dataset. |
| `population` | Positive whole number from 1 to 9,999,999,999; no thousands separators. |
| `valid_from`, `valid_to` | Inclusive, valid ISO week codes such as `2026-W01`. Start must be no later than end. |
| `reference_year` | Year of the population estimate, from 1900 to 2199. This is separate from the period in which you judge it applicable. |
| `source` | Required source and population definition, up to 500 characters. Include the publication/table and relevant risk group. |

Quoted commas, escaped quotation marks and quoted line breaks are supported. Files
are limited to 1 MB and 5,000 rows. Unknown areas, unsupported conditions, invalid
numbers and overlapping validity intervals for the same indicator/scope reject the
whole import. The existing set stays unchanged after a rejected import.

All processing is local. Entries clear on reload or replacement of the reporting
dataset; they are not part of saved decision copies. **Export entered populations**
preserves the CSV inputs. **Export rates** includes source revision, population
revision, geographic scope, period, numerator, usable/expected reports, denominator,
reference year, source, rate and assessment limits. Re-import denominator CSVs after
restoring the appropriate reporting dataset. Formula-like text is escaped in CSV
exports to prevent spreadsheet interpretation.
