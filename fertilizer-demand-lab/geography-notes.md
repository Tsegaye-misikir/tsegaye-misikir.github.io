# Ethiopia administrative reference

Fertilizer Demand Lab uses actual administrative names and identifiers from a pinned public reference. Its fertilizer records are **synthetic**. Neither the names nor the geographical coverage establish access to EABC records, operational demand, or field performance.

## Coverage and meaning

The reference contains **1,150 ADM3 entries** across Ethiopia's 12 regional states, two city administrations and the source's separate **Contested** group. It includes all 1,148 ADM3 rows in the December 2026 OCHA COD-AB workbook and two additional unmapped units that the publisher explicitly documents. The hierarchy has 107 source ADM2 units.

ADM3 is the dataset's third administrative level. It includes woredas and equivalent urban units. In Addis Ababa, the source lists **11 subcities**, including Lemi Kura; it does **not** enumerate the city's lower-level woredas. Dire Dawa contains 13 source urban/rural ADM3 units. The dashboard therefore uses the label **Woreda / ADM3 unit**, rather than describing every entry as a rural woreda or claiming a complete list of all municipal wards.

| Source region or reference group | Classification | ADM3 entries |
|---|---|---:|
| Afar | Regional state | 49 |
| Amhara | Regional state | 225 |
| Benishangul-Gumuz | Regional state | 26 |
| Central Ethiopia | Regional state | 69 |
| Gambela | Regional state | 15 |
| Harari | Regional state | 9 |
| Oromia | Regional state | 350 |
| Sidama | Regional state | 37 |
| Somali | Regional state | 101 |
| South Ethiopia | Regional state | 93 |
| South West Ethiopia | Regional state | 59 |
| Tigray | Regional state | 75 |
| Addis Ababa | City administration | 11 |
| Dire Dawa | City administration | 13 |
| Contested | Separate source reference group | 18 |
| **Total** | **14 regions/city administrations plus one source group** | **1,150** |

The Contested group is retained exactly as supplied. It is not treated as an additional regional state, and its entries are not reassigned to neighbouring regions. Source names and spellings, including town names and the source's urban ADM2 labels, are preserved.

## Primary sources and dates

### Administrative hierarchy

- **Title:** Ethiopia — Subnational Administrative Boundaries (COD-AB).
- **Publisher:** OCHA Field Information Services Section (FISS), through the Humanitarian Data Exchange (HDX).
- **Original source:** CSA (Central Statistics Agency) and regional Bureaux of Finance and Economic Development (BoFED).
- **Dataset:** <https://data.humdata.org/dataset/cod-ab-eth>.
- **Machine-readable catalogue:** <https://data.humdata.org/api/3/action/package_show?id=cod-ab-eth>.
- **Workbook:** <https://data.humdata.org/dataset/cb58fa1f-687d-4cac-81a7-655ab1efb2d0/resource/324b0b48-0e84-4cdf-83bc-c91187f8536c/download/eth_admin_boundaries.xlsx>.
- **Pinned distribution:** 18 December 2026, version `01` as stated in the current catalogue and version `1` in the workbook. Older mirrors may still describe version `04`; the app uses the actual December workbook.
- **Source dates:** valid from 1 January 2025; reviewed 30 September 2026; source boundary creation 1 August 2023; catalogue's last pre-publication edit 1 November 2025.
- **Retrieved and checked:** 24 December 2026.

The worksheets used are `eth_admin1`, `eth_admin2` and `eth_admin3`. The reference selects names and identifiers only. It does not distribute geometries, coordinates, land areas or administrative-capital locations.

### Verification of the two unmapped entries

The COD-AB catalogue describes a 1,150-entry gazetteer, but its current downloadable `eth_admin3` worksheet contains **1,148 data rows**. The same catalogue explicitly names Dawe Serer and Quarsadula as unmapped units. To avoid silently claiming that the missing rows were present, the app records them separately as `documented-unmapped`.

Their names, legacy identifiers and parent zones are verified in the primary OCHA/CSA 2026 population workbook:

- **Dataset:** <https://data.humdata.org/dataset/cod-ps-eth>.
- **Workbook:** <https://data.humdata.org/dataset/3d9b037f-5112-4afd-92a7-190a9082bd80/resource/fe9b1d7a-b7cf-4614-9105-970816191d45/download/table_eth_codps_2026.xlsx>.
- **Dataset source:** Central Statistics Agency; OCHA/HDX distribution last modified 22 July 2026.
- **Worksheet and fields:** `COD_PS`, columns A–E: `admin3Name`, `admin3_pcod`, `admin2_name`, `admin2_pcod`, `admin1_name`.

| Workbook row | Woreda | Published identifier | Verified zone | Published zone identifier | Verified region |
|---:|---|---|---|---|---|
| 691 | Dawe Serer | ET042199 | East Bale | ET0421 | Oromia |
| 788 | Quarsadula | ET050905 | Liban | ET0509 | Somali |

The parent zones are linked by matching the explicitly supplied zone identifier **and** zone/region names to the current COD-AB parent tables. Their assignment is not inferred from the characters of the woreda code. No population values, demographic breakdowns or projections from this workbook enter the app or synthetic generator.

## Identifiers and reconciliation

The December COD-AB distribution uses dotted identifiers such as `ETH.003` for Amhara. Earlier identifiers such as `ET03` appear in its `adm1_srcid` field. Woreda and zone tables similarly preserve source IDs.

For the 1,148 listed entries, `pcode` is the workbook's current `adm3_pcode`. `sourceId` retains its `adm3_srcid`. Both parent levels retain their current P-code, published name and source ID. The two supplemental records retain their published `ET042199` and `ET050905` identifiers in both `pcode` and `sourceId`, because no new dotted ADM3 identifier is supplied for them. The app does not invent such identifiers. Their parent region and zone codes use the verified current parent records.

Names are not reliable join keys by themselves. Real records should be reconciled using the appropriate P-code or verified source-ID crosswalk and the correct source version. Names, spellings and administrative assignments may change. The current geography applied to the built-in 2022–2026 histories is only a demonstration convention: the app makes no claim to have harmonized real historical records across changing boundaries.

`geography.csv` is a separate administrative lookup table, not a fertilizer-data import template. It contains `pcode`, `name`, `sourceId`, `regionPcode`, `regionName`, `regionSourceId`, `zonePcode`, `zoneName`, `zoneSourceId`, and `sourceStatus`.

## Licence and attribution

Both primary datasets specify Creative Commons Attribution 3.0 IGO (CC BY 3.0 IGO): <https://creativecommons.org/licenses/by/3.0/igo/legalcode>.

Administrative names and identifiers are adapted from CSA / regional BoFED data published by OCHA FISS on HDX. The two supplemental administrative records are verified against the CSA / OCHA COD-PS 2026 table. Adaptations select names and identifiers, join explicit parent references and add source statuses. No endorsement by CSA, regional authorities, OCHA, the United Nations or EABC is implied.

Publisher disclaimer: The boundaries and names shown and the designations used on this data do not imply official endorsement or acceptance by the United Nations. Reference to contested areas is understood within the context of the Pretoria Agreement (Article 10, 2022).

This is a versioned administrative reference, not a guarantee that every current local administrative change is reflected. Verify coverage, codes, names, urban reporting levels and boundary histories with institutional partners before using operational records. All built-in fertilizer, area and stock figures remain simulated and do not describe conditions in the named places.
