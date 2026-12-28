# Research plan: "The top 5 carbon-emitting industries in Bangladesh"

Status: **plan only**. Not a draft, not for publishing. Prepared 27 December 2026.

## How to read the source tags

Every figure in this plan carries one of these tags. Before the post is written, every figure must be moved to **[ORIGINAL]**.

- **[ORIGINAL]**: read in the original source document; page or table given.
- **[SUMMARY]**: seen only in a search-engine summary or news snippet. Not yet confirmed. Do not use in the post until checked.
- **[CALC]**: our own arithmetic from the inputs listed. To be shown in the post only if we say clearly that it is our estimate, and only if the inputs are [ORIGINAL].
- **[GAP]**: no reliable Bangladesh-specific figure found yet.

Two primary documents were read in full text for this plan:

- **NDC 3.0**: Government of Bangladesh, MoEFCC (September 2025). *Bangladesh's Third Nationally Determined Contribution (NDC 3.0)*. [unfccc.int PDF](https://unfccc.int/sites/default/files/2025-09/Bangladesh%20Third%20Nationally%20Determined%20Contribution%20(NDC%203.0).pdf). Page numbers below are the printed page numbers.
- **TASR**: UNFCCC (2024). *Technical analysis of the first biennial update report of Bangladesh*, FCCC/SBI/ICA/2024/TASR.1/BGD. [unfccc.int PDF](https://unfccc.int/sites/default/files/resource/tasr1_2024_BGD.pdf). This is the UN experts' review of Bangladesh's BUR1 (2019 inventory).

Three primary documents could **not** be read yet:

- **BTR1 (interim)**, Bangladesh's first Biennial Transparency Report: [unfccc.int PDF](https://unfccc.int/sites/default/files/resource/Bangladesh_BTR1_Interim.pdf). The file is over 10 MB and UNFCCC blocks automated downloads. It probably holds the 2022 sub-category tables we need most (see "Ranking method").
- **BUR1 (updated, 15 Nov 2023)**: [unfccc.int PDF](https://unfccc.int/sites/default/files/resource/Updated%20BUR1%20Report_15_11_2023.pdf). Blocked for the same reason.
- **Bangladesh MRV platform** ([mrv.eis.gov.bd](http://mrv.eis.gov.bd/sector-energy/)): timed out on every attempt.

---

## 1. What counts as an "industry"

### The two options

**Option A: broad economic sectors** (power, transport, agriculture, industry, waste). This repeats what post 08 already covered, and "agriculture" and "households" are not industries in any sense a factory owner or buyer would use. A top 5 of broad sectors would also be led by livestock (46.29 Mt) and crop agriculture (42.94 Mt) [ORIGINAL, NDC 3.0 Table 1, p. 6], which is a different post.

**Option B: industrial subsectors.** This is what the title promises and what our readers (factory owners, buyers, researchers) can act on. It is also where our measurement angle is strongest, because national figures are least detailed at this level.

### Recommendation

Use **Option B**, with the boundary taken from the official definition of "industry" in Bangladesh's national accounts. The Bangladesh Bureau of Statistics (BBS) groups mining and quarrying, manufacturing, electricity, gas and water supply, and construction as the "industry" sector of GDP. *(Confirm this grouping in the latest BBS national accounts release before we cite it. [SUMMARY-level knowledge, to verify])*

Within that boundary, rank each industry on its **direct emissions**: what it burns on its own sites (including captive generators and boilers), what its processes release (for example CO₂ from ammonia production), and what leaks from it (methane from the gas network). This is the Scope 1 view. It matches how the national inventory counts emissions, so:

- the figures add up to the national total without counting anything twice;
- readers can check them against the official inventory;
- every number has a clear owner.

### How power generation is treated

Two choices, and the post must state the one we pick in its first section.

- **B1 (recommended): power generation is ranked as an industry in its own right.** Electricity supply is an industry under the BBS definition, and leaving the largest single source off a "top emitters" list will look like an omission to anyone comparing with Climate Watch or EDGAR. Factories' grid electricity (Scope 2) is then **not** added to their own totals, because that would count the same tonne twice. Instead, a short box shows how the order would change if grid electricity were allocated to the industries that use it. Steel (induction furnaces) and garments would rise; power would shrink.
- **B2: manufacturing and construction materials only.** Power and the gas network are kept out of the ranking and covered in a short "the industry behind every industry" box. This is cleaner for a factory audience but harder to defend to readers who compare rankings.

One wrinkle the post must explain: in Bangladesh much factory electricity comes from **captive gas generators** on site, not from the grid. NDC 3.0 says manufacturing's energy emissions are "driven by inefficient boilers, captive fossil fuel generation, and limited use of renewables" [ORIGINAL, NDC 3.0 p. 23]. This suggests captive power is counted under manufacturing, not under power. That changes both rankings, so it must be confirmed in the BTR1 tables (IPCC categories 1.A.1 vs 1.A.2).

### Two smaller definitions to state in the post

- **"Carbon" means CO₂-equivalent.** Leaks from the gas network are methane, not CO₂. We use CO₂e throughout and say so, and name the global warming potential set used (AR4 or AR5; see below).
- **Territorial, not consumption-based.** We count emissions released inside Bangladesh. That matters most for cement (see the cement section): most clinker is imported, so most of its emissions happen abroad. We will say this explicitly rather than let cement quietly drop down the list.

---

## 2. How to rank them

### Main source and year

**NDC 3.0, Table 1, base year 2022** [ORIGINAL, p. 6]. It is the most recent official national figure, it is what Bangladesh's 2035 targets are built on, and it comes from the draft BTR1/NC4 inventory: "GHG emissions of Base Year 2022 calculated using the IPCC Inventory Software, following the 2006 IPCC Guidelines and the 2019 Refinement. The Base Year 2022 GHG emissions (from the draft BTR1/NC4) were used as the reference…" [ORIGINAL, p. 69].

Table 1 gives the sector-level anchors (all 2022, MtCO₂e) [ORIGINAL, NDC 3.0 Table 1, p. 6]:

| Row in NDC Table 1 | MtCO₂e | Share of national total |
|---|---|---|
| Power | 42.53 | 16.87% |
| Energy use in manufacturing industry | 23.83 | 9.45% |
| Transport | 18.74 | 7.44% |
| Households | 14.10 | 5.59% |
| Fugitive (leaks and venting) | 10.00 | 3.97% |
| Construction (brick kilns) | 7.51 | 2.98% |
| IPPU (industrial processes) | 6.73 | 2.67% |
| Energy use in agriculture | 4.56 | 1.81% |
| Commercial | 1.74 | 0.69% |
| Agriculture (crops, fertiliser use etc.) | 42.94 | 17.04% |
| Livestock | 46.29 | 18.37% |
| Forestry and other land use | 6.12 | 2.43% |
| Solid waste and wastewater | 26.95 | 10.69% |
| **Grand total** | **252.04** | **100%** |

**The problem:** Table 1 does not split the 23.83 Mt of manufacturing energy, or the 6.73 Mt of IPPU, by industry. The ranking depends on that split. So:

1. **Primary:** get the sub-category tables from BTR1 (interim): 1.A.2.a iron and steel, 1.A.2.c chemicals (fertiliser), 1.A.2.f non-metallic minerals, 1.A.2.l textiles and leather, 1.A.2.e food, 1.B.2 fugitive (oil and gas), 2.A.1 cement, 2.B.1 ammonia, and so on.
2. **If BTR1 does not split 1.A.2** (quite possible: the UN review of BUR1 says Bangladesh faced "technical limitations in disaggregating data into subcategories" [ORIGINAL, TASR para 31]), fall back to bottom-up estimates: gas sales by customer category from Petrobangla, plus industry output and fuel data. These must be labelled as our estimates.
3. **Cross-checks only, not for ranking:** EDGAR (JRC), Climate Watch, Our World in Data, Ember (power only). They use different methods, years and GWP sets, and none splits Bangladeshi manufacturing reliably.

### Handling sources that disagree

- Rank on the national inventory. Show other estimates as a **range** in the post, with the reason for each difference (year, scope, CO₂ vs CO₂e, GWP set, territorial vs consumption, how captive power is allocated, number of kilns assumed). Never average across sources and never quietly pick one.
- If an industry's range crosses a rank boundary, say so in the post ("between third and fifth, depending on the source").
- Keep a disagreement log (template in section 7).

Known disagreements already:

| What | Source A | Source B | Likely reason |
|---|---|---|---|
| National total, 2019 | 213.2 Mt incl. LULUCF, AR4 GWPs [ORIGINAL, TASR Table 1 and note] | 248.0 Mt (BTR1 interim) [SUMMARY] | BTR1 likely uses AR5 GWPs (methane weighted higher) and recalculated data. Confirm. |
| National total, 2022 | 252.04 Mt [ORIGINAL, NDC 3.0 p. 5] | 263.5 Mt (BTR1 interim) [SUMMARY] | Draft vs interim inventory, or treatment of land use. Confirm. |
| Power, 2019 vs 2022 | 1.A.1.a ≈ 44.1% of 115.26 Mt energy = **≈ 50.8 Mt in 2019** [CALC from ORIGINAL, TASR paras 32 and 34] | 42.53 Mt in 2022 [ORIGINAL, NDC 3.0] | Different inventories (BUR1 vs draft BTR1); possibly captive power moved from 1.A.1 to 1.A.2. Confirm. |
| Power, 2022 | 42.53 Mt CO₂e [ORIGINAL, NDC 3.0] | 58.3 Mt CO₂ (Ember, via The Daily Star) [SUMMARY] | Ember may include captive generation; different emission factors. Confirm. |
| Brick kilns | 7.51 Mt CO₂e, 2022 [ORIGINAL, NDC 3.0] | 15.67 Mt CO₂ (ICIMOD, year unclear) [SUMMARY]; 15.25 Mt CO₂ in 2010 (2014 study) [SUMMARY] | Different years, kiln counts and coal factors. ICIMOD reports coal use falling from 5.68 Mt (2017) to 3.65 Mt (2019) [SUMMARY]. |
| Global warming potential set | AR4 (BUR1) [ORIGINAL, TASR para 33] | NDC 3.0: not stated [ORIGINAL, checked full text] | Must find out from BTR1. Under the Paris rules BTRs use AR5. |

**Note for the post:** Bangladesh's inventory system is itself part of the story. NDC 3.0 says: "There is no centralized regular data collection system for preparing GHG inventory in the country" [ORIGINAL, p. 60], and "Most of the analysis followed Tier 1 methodology" [ORIGINAL, p. 69]. Tier 1 means IPCC default emission factors. The UN review of BUR1 says the same ("mostly tier 1", [ORIGINAL, TASR para 24]), and that Bangladesh did not recalculate earlier years "owing to a lack of capacity… and because historical data were not available" [ORIGINAL, TASR para 42].

---

## 3. The candidates

Candidates are listed roughly from most to least likely to make the top 5 under the recommended definition (B1). The final order must come from the data, not from this list.

### 3.1 Power generation

- **Emissions:** 42.53 MtCO₂e, 16.87% of the national total, 2022 [ORIGINAL, NDC 3.0 Table 1]. 2019: ≈ 50.8 Mt [CALC from ORIGINAL, TASR]. Ember: 58.3 Mt CO₂ (2022) and just under 60 Mt (2023) [SUMMARY, via The Daily Star]. NDC BAU 2035: 61.66 Mt [ORIGINAL, NDC 3.0 Table 2, p. 7].
- **Where it comes from:** fuel burned (gas, coal, furnace oil, diesel). No process emissions.
- **Size:** fuel mix and overcapacity are already covered in post 08 (gas about 44%, coal about 27% of generation in 2024-25). Reuse those, re-confirmed in the BPDB Annual Report.
- **Why hard / what works:** covered in post 08. Keep this section short and link back.
- **How well measured:** the best-measured industry. Few large plants, metered fuel, BPDB reporting. Weak points: no official grid emission factor found yet [GAP], which matters to every factory reporting Scope 2. Captive generation sits in a grey zone (see section 1).
- **Read in full:** BPDB Annual Report 2024-25; NDC 3.0 Tables 1–3; BTR1 category 1.A.1.a; Ember Bangladesh country data; IEEFA reports already cited in post 08.
- **Confidence it is in the top 5 (under B1):** high, almost certainly first.

### 3.2 Natural gas supply (leaks and venting)

- **Emissions:** "Fugitive" 10.00 MtCO₂e, 3.97% of the national total, 2022 [ORIGINAL, NDC 3.0 Table 1]. The conditional target cuts it by 60.62% by 2035 [ORIGINAL, NDC 3.0 Table 3, p. 8], with "carbon trading for fugitive emission reductions" [ORIGINAL, NDC 3.0 Executive Summary].
- **Where it comes from:** methane escaping from gas fields, pipelines and distribution networks (category 1.B). Part may be coal mining (Barapukuria). The split is to be confirmed in BTR1 [GAP].
- **Size:** domestic gas supply was about 2,700 mmcfd against demand of about 4,000 in 2024-25 (post 08). Petrobangla Annual Report for system loss figures.
- **Why hard / what works:** ageing networks, illegal connections, "system loss" that is partly theft and partly leaks. Leak detection and repair is cheap per tonne. Check for any programme already under way.
- **How well measured:** probably poorly. Inventory leak estimates are usually throughput × default factor, so the number moves with gas volume, not with actual leaks. **Lead to check (not yet searched):** whether satellite methane studies have looked at Bangladesh's gas network. This would link to our satellites post.
- **Read in full:** NDC 3.0; BTR1 category 1.B.2 tables; Petrobangla Annual Report; IEA Global Methane Tracker (country estimate, to compare); any peer-reviewed satellite methane study covering Bangladesh.
- **Confidence it is in the top 5 (under B1):** high on the official figure (10.00 Mt is larger than brick kilns), low on whether that figure is right. **Question 2 for you:** do we count leaks as an "industry"?

### 3.3 Textiles, dyeing and garments

- **Emissions:** 6,043.5 Gg (≈ 6.0 Mt) CO₂e in 2022, 67.8% textiles and 32.2% garments, about 85% Scope 1 [SUMMARY, Biswas et al. 2024, *Environmental Pollution*]. **Warning:** one summary describes this as built from "factory-level data for a prominent industrial zone". Whether it is a national figure or one zone scaled up must be checked in the paper. Other figures: "around 4.6%" of national emissions (BGMEA-linked, 2019) [SUMMARY]; "15.4%" (a Stanford course page, not a primary source, do not use) [SUMMARY]. The share of the 23.83 Mt manufacturing energy row is unknown [GAP].
- **Where it comes from:** gas burned in boilers (steam for dyeing and finishing) and captive gas generators. Grid electricity is Scope 2. Dyeing is said to be 47–49% of a factory's emissions [SUMMARY].
- **Size:** garments were about 81.5% of merchandise exports in FY2024-25 (US$39.35 bn of US$48.28 bn) [SUMMARY, EPB via Financial Express and Prothom Alo]. Jobs: BGMEA / BBS figure needed [GAP]. Over 270 LEED-certified factories by end 2025 (post 08, re-confirm).
- **Why hard / what works:** low margins, steam demand, gas shortages pushing factories to diesel; buyers' Scope 3 pressure (link to post 04). What works: LEED factories, rooftop solar, heat recovery and cogeneration (named in NDC 3.0 Table 9 [ORIGINAL, p. 23]), SREDA's mandatory energy audits for large industries [ORIGINAL, NDC 3.0 p. 23].
- **How well measured:** the best of the factory industries, because buyers ask (Higg FEM / Worldly, Science Based Targets). But most reporting uses default factors and spend-based estimates, subcontractors and smaller dye houses are often outside it, and the national inventory likely does not separate textiles at all. This is the industry where our integration support already works (two garment factories, post 04).
- **Read in full:** Biswas et al. (2024), *Environmental Pollution*, [sciencedirect.com](https://www.sciencedirect.com/science/article/abs/pii/S0269749124001064); ETI Bangladesh (2026) *Scaling What Works: Lessons on Green Energy Transition from Bangladesh's RMG Sector*, [etibd.org PDF](https://etibd.org/wp-content/uploads/2026/04/Scaling-What-Works_Lessons-on-Green-Energy-Transition-from-Bangladeshs-RMG-Sector_Low-Res.pdf); EPB export statistics FY2024-25; BGMEA sustainability report; Petrobangla gas sales to captive and industrial customers.
- **Confidence it is in the top 5:** high under either definition. Its position is uncertain (above or below brick kilns).

### 3.4 Brick kilns

- **Emissions:** 7.51 MtCO₂e, 2.98% of the national total, 2022, listed as "Construction (Brick kilns)" [ORIGINAL, NDC 3.0 Table 1]. BAU 2035: 25.59 Mt, 6.12% [ORIGINAL, NDC 3.0 Table 2]. Other estimates: 15.67 Mt CO₂ (ICIMOD, year unclear, seen via a Scribd copy) [SUMMARY]; 15.25 Mt CO₂ in 2010 [SUMMARY]; World Bank "17% of national CO₂" (old) [SUMMARY]. Cross-check: ICIMOD's 3.65 Mt of coal (2019) × about 2.4 t CO₂ per tonne of bituminous coal ≈ 8.8 Mt CO₂ [CALC from SUMMARY; replace the 2.4 with the IPCC default and the actual coal type].
- **Where it comes from:** coal (and illegally, firewood) burned in kilns, plus some process CO₂ from carbonates in clay (post 03).
- **Size:** DoE count of 7,086 kilns in 2024, 4,505 without a licence [SUMMARY, news]; independent estimates of 10,000–13,000 [SUMMARY]; a tracker study (Martin Mattsson) counts about 6,000 active in the 2025/26 season, over four in five zigzag, active numbers down by more than a fifth since a 2019 peak [SUMMARY, Prothom Alo interview]. Seasonal migrant labour (post 08).
- **Why hard / what works:** already covered in posts 01, 03 and 08. Keep short and link: block targets missed, zigzag kilns, clean-kiln finance.
- **How well measured:** poorly. Mostly informal and unlicensed, paper records, coal bought informally, default factors (post 03). The official figure and the others differ by up to 2×. This is the clearest example of our angle.
- **Read in full:** NDC 3.0 Tables 1–3; ICIMOD brick sector fact sheet for Bangladesh (original, not the Scribd copy); World Bank brick-sector report ([openknowledge.worldbank.org](https://openknowledge.worldbank.org/bitstreams/30c5bfb4-ea22-5e99-b0af-1eb35347f902/download)); the Mattsson kiln tracker (find the study itself, not just the interview); Lee et al. 2021 *PNAS* and Weyant et al. 2014 (already in post 03).
- **Confidence it is in the top 5:** high under either definition.

### 3.5 Fertiliser (urea from natural gas)

- **Emissions:** in 2019, ammonia production (2.B.1) was 47.5% of IPPU emissions of 4.26 Mt [ORIGINAL, TASR para 35], so **≈ 2.0 Mt CO₂e** [CALC]. Gas burned for heat and steam at the plants sits separately, in manufacturing energy (1.A.2.c) [GAP until BTR1]. Order of magnitude for everything: the plants received about 107–212 mmcfd of gas in recent years [SUMMARY, news]. One mmcfd for a year is about 10.3 million m³, or roughly 19–20 kt CO₂ if all its carbon is released, so this range gives **≈ 2–4 Mt CO₂** [CALC; check the gas energy content and the IPCC default factor]. Some of that carbon is locked into urea and released on the fields, where the inventory counts it under agriculture.
- **Where it comes from:** process emissions (gas used as feedstock to make ammonia) plus fuel burned on site.
- **Size:** BCIC installed capacity 3.1 Mt urea per year [SUMMARY]; urea demand about 1.56 Mt in FY2024-25 [SUMMARY]; frequent shutdowns for lack of gas; old plants using about 43.72 thousand cubic feet of gas per tonne of urea against a global norm of about 25 [SUMMARY, The Daily Star]. Few plants, all state-owned (BCIC) except KAFCO.
- **Why hard / what works:** old, inefficient plants; gas is rationed between power, fertiliser and industry; urea is a food-security product. What is planned: CCUS in new plants and green ammonia, both named in NDC 3.0 [ORIGINAL, Executive Summary and pp. 16, 23 and 25]. Efficiency of the newer Ghorashal-Polash plant [SUMMARY, to check].
- **How well measured:** a handful of large plants with metered gas, so it should be well measured. Whether the inventory uses plant data or defaults must be checked in BTR1.
- **Read in full:** BCIC annual report (production and gas use per plant); TASR; BTR1 categories 2.B.1 and 1.A.2.c; Petrobangla gas allocation to fertiliser; Ministry of Agriculture urea demand figures.
- **Confidence it is in the top 5:** medium. Likely fifth under B1. Rises under B2.

### 3.6 Cement (the one that may be missing for a reason)

- **Emissions inside Bangladesh:** small. In 2019, everything in IPPU other than ammonia and refrigerants (cement, lime, glass, iron and steel, lubricants) was 13.4% of 4.26 Mt, **≈ 0.57 Mt** [CALC from ORIGINAL, TASR para 35]. Grinding electricity and fuel: [GAP].
- **Emissions outside Bangladesh:** the industry runs mostly on imported clinker. 17.7 Mt of clinker came through Chattogram in FY2022-23 [SUMMARY, TBS citing Chattogram Customs]; 19.2 Mt "last financial year" [SUMMARY, Prothom Alo]; US$939 m of clinker imports in FY2023-24 [SUMMARY, Cemnet citing Bangladesh Bank]. At roughly 0.8–0.9 t CO₂ per tonne of clinker, that is **≈ 14–17 Mt CO₂ emitted in Vietnam, Indonesia and elsewhere** [CALC from SUMMARY; replace the factor with a sourced one]. That would be larger than brick kilns.
- **Size:** BCMA reports domestic consumption of 37.66 Mt in 2024 against about 83–86 Mt of capacity [SUMMARY]; plants below 30% utilisation [SUMMARY].
- **Why hard / what works:** blended cements (fly ash, slag, calcined clay) and waste heat recovery, both named in NDC 3.0 Table 11 [ORIGINAL, p. 25].
- **How well measured:** domestic clinker production is a [GAP]. **Check whether EDGAR's cement figure for Bangladesh assumes domestic clinker production.** If it does, EDGAR overstates Bangladesh's cement emissions. That would be a useful finding about how rankings differ.
- **Read in full:** BCMA data; Bangladesh Bank import payments; Khaiyum et al. (2023) *Sustainability* 15(21), 15407, a Bangladesh cement emission factor study ([mdpi.com](https://mdpi.com/2071-1050/15/21/15407)); Global Energy Monitor cement plant tracker for Bangladesh; EDGAR methodology for cement.
- **Confidence it is in the top 5:** low on territorial emissions. Recommended as a short section of its own, "The emissions that left the country" (**Question 3 for you**).

### 3.7 Steel

- **Emissions:** iron and steel process emissions were first reported for 2019 [ORIGINAL, TASR para 45], and are inside the ≈ 0.57 Mt above. Fuel (gas in reheating furnaces): [GAP]. Electricity, Scope 2: [GAP]; estimate from an induction-furnace electricity intensity in the literature × output × grid factor [CALC, inputs to source].
- **Where it comes from:** mostly electricity (scrap melted in induction and electric arc furnaces), plus gas for reheating. Scrap comes partly from ship-breaking in Sitakunda.
- **Size:** crude steel 4.5 Mt in 2024, down from 5.0 Mt in 2023 (worldsteel) [SUMMARY]; installed capacity 11–12 Mt across about 200 mills (BSMA) [SUMMARY]; about 95% induction furnaces [SUMMARY].
- **Why hard / what works:** scrap-based steel is already low-carbon by world standards. The industry's own claim to be "green" [SUMMARY, S&P interview] needs the grid factor next to it.
- **Read in full:** worldsteel Steel Statistical Yearbook; BSMA; BSRM annual or sustainability report; a peer-reviewed study of induction furnace energy use in South Asia.
- **Confidence it is in the top 5:** low under B1 (direct emissions). Rises under the Scope 2 view.

### 3.8 Ceramics and glass

- **Emissions:** glass first reported in the 2019 inventory [ORIGINAL, TASR para 45]. Ceramics: [GAP].
- **Size:** 76 ceramic factories (BCMEA) [SUMMARY]; gas is about 12% of production cost [SUMMARY]; plants at 20–30% capacity during gas shortages [SUMMARY].
- **How well measured:** [GAP]. No Bangladesh-specific emissions figure found. Worth one paragraph as a gap.
- **Confidence it is in the top 5:** low.

### 3.9 Food processing (rice parboiling, sugar, tea)

- **Emissions:** [GAP]. Much of the fuel is rice husk and other biomass, which inventories count as biogenic CO₂ (reported separately, not in the national total).
- **Confidence it is in the top 5:** low, but it may hold a large share of the unexplained part of the 23.83 Mt. Mention as a gap.

### The unexplained part of manufacturing

If textiles are about 6.0 Mt and fertiliser fuel is a few Mt, a large part of the 23.83 Mt manufacturing energy row may not be attributable to any named industry from public data [CALC, provisional]. If BTR1 confirms this, it is a finding in itself and belongs in the post.

---

## 4. Proposed top 5 (provisional)

**Under B1 (recommended: industries ranked on direct emissions, power included):**

| Provisional rank | Industry | Best current figure | Confidence it is top 5 |
|---|---|---|---|
| 1 | Power generation | 42.53 Mt, 16.9% (2022) [ORIGINAL] | High |
| 2 | Natural gas supply (leaks) | 10.00 Mt, 4.0% (2022) [ORIGINAL] | High for the official figure; low that the figure is right |
| 3–4 | Brick kilns | 7.51 Mt, 3.0% (2022) [ORIGINAL]; up to ~15 Mt elsewhere [SUMMARY] | High |
| 3–4 | Textiles, dyeing and garments | ~6.0 Mt (2022) [SUMMARY, scope unclear] | High in top 5; rank uncertain |
| 5 | Fertiliser (urea) | ~2–4 Mt [CALC] | Medium |
| — | Contenders | Steel, cement (domestic), ceramics and glass, food processing | Low; little or no data |

**Under B2 (manufacturing and construction materials only):** textiles and garments, brick kilns, fertiliser, then steel and cement, with low confidence in fourth and fifth place against ceramics, glass and food processing.

---

## 5. Measurement summary (our angle)

A table for the post, one row per industry, built after the sources are read:

| Industry | Who reports | Informal share | Factors used in national inventory | Our rating |
|---|---|---|---|---|
| Power | BPDB, IPPs | Low (except captive) | To check in BTR1 | Good |
| Gas leaks | Petrobangla companies | — | Likely Tier 1 throughput-based | Poor |
| Textiles and garments | Factories to buyers; not to government | Subcontractors | Likely aggregated in 1.A.2 | Mixed |
| Brick kilns | Almost no one | Very high | Tier 1 | Poor |
| Fertiliser | BCIC (state) | None | To check | Should be good |
| Cement | BCMA (output only) | Low | To check | Unknown |

The NDC and TASR quotes in section 2 support the general point: no central data system, mostly Tier 1, no recalculation of past years. The NDC also asks for a "higher Tier baseline and database for AWD" in rice [ORIGINAL, NDC 3.0 p. 27], so the government itself recognises the need.

---

## 6. Post design

### Title options

1. "The five industries that emit the most carbon in Bangladesh, and how sure we can be"
2. "Bangladesh's biggest industrial emitters: what the numbers say, and what they miss"
3. "Ranking Bangladesh's carbon-emitting industries, and why the ranking is less certain than it looks"

### Main argument (one sentence)

Most of Bangladesh's industrial emissions come from a few industries, but outside the power sector the official figures rest on default factors and fuel totals that are not broken down by industry, so even the ranking is uncertain, and the industries that are hardest to measure are the ones where better ground data would change the most.

### Target length

About 2,000–2,500 words, plus references. Five industry sections at 250–300 words each, plus a cement box of about 200 words.

### Outline

1. **Opening (≈150 words).** Bangladesh emitted 252 Mt CO₂e in 2022. By 2035, under business as usual, the NDC expects energy use in manufacturing (108.82 Mt) to overtake power (61.66 Mt) as the largest single source [ORIGINAL, NDC 3.0 Table 2]. So which industries emit the most today?
2. **How we ranked (≈250 words).** The definition, direct emissions, the main source, how captive power is treated, territorial vs consumption, CO₂e and the GWP set. One sentence on why our list may differ from others.
3. **The five industries (≈1,400 words).** Each one: how much; where it comes from; how big the industry is; why it is hard and what is working; how well it is measured.
4. **Box: the emissions that left the country (≈200 words).** Cement and imported clinker.
5. **Box: if we counted electricity use instead (≈150 words).** How the order changes in the Scope 2 view.
6. **What we couldn't find (≈200 words).** Ceramics, glass, food processing, and the unexplained share of manufacturing energy.
7. **Closing (≈200 words).** Ranking depends on measurement. Integration support (/tools#integration) for factories with data staff, and STZ Collect (/tools/app) for kilns and sites where the people who hold the data cannot easily use forms.
8. References (numbered), Image credits.

### Charts

1. **Bangladesh emissions by source, 2022.** A horizontal bar chart of NDC 3.0 Table 1, with the industry rows highlighted (power, manufacturing energy, fugitive, brick kilns, IPPU). If BTR1 splits manufacturing, show the split as a stacked bar. Data: NDC 3.0 Table 1 [ORIGINAL]; BTR1 sub-category tables.
2. **Share of emissions vs share of the economy.** For each ranked industry: share of national emissions next to share of exports (EPB, FY2024-25) or of GDP (BBS national accounts by industry). Exports are easier to source than value added per industry; garments would show the contrast most strongly. Data: inventory figures above; EPB export statistics; BBS national accounts. Risk: BBS may not publish GDP shares for fertiliser or bricks separately [GAP].
3. *(Optional)* **Cement: emitted at home vs embedded in imported clinker.** Two bars. Use only if the clinker emission factor and import volumes are confirmed.

Before building any chart, follow the dataviz skill and check every value against its source.

### Cover image ideas (Wikimedia Commons, Bangladesh location)

Checked on Commons [ORIGINAL, file pages read]:

- **"Urea process plant UFFL 01.jpg"** by Mar11, **CC BY-SA 4.0**, taken 31 March 2015, 2,560 × 1,920 px. Caption: Urea Fertilizer Factory Limited, "Methane to Ammonia to Urea process plant". Camera coordinates 23.989, 90.643 (the Ghorashal area of Narsingdi). [Commons file page](https://commons.wikimedia.org/wiki/File:Urea_process_plant_UFFL_01.jpg). **Recommended**: right size, clearly industrial, and not another brick kiln.
- **"Chhatak Cement Factory.jpg"** by Mamun2a, CC BY-SA 3.0 (or GFDL), 28 December 2008, 800 × 600 px. Too small for a cover; usable inline in the cement box. [Commons file page](https://commons.wikimedia.org/wiki/File:Chhatak_Cement_Factory.jpg)
- "Shahjalal Fertilizer Factory.jpg" (CC BY-SA 4.0, 600 × 400) and "Garments Factory in Bangladesh.JPG" (CC BY-SA 3.0, 753 × 565): too small for a cover.
- Avoid "PEB - BSRM Steel Mill.png": it is from a manufacturer's brochure, not an on-site photo.

Not yet checked (licence and location to confirm on each file page):

- Brick kiln oven photos in [Category:Industry in Bangladesh](https://commons.wikimedia.org/wiki/Category:Industry_in_Bangladesh). They are large files, but kilns already appear on five of our covers.
- Category: Chittagong Ship Breaking Yard (scrap for steel).
- Ghorashal Power Station category (power).

All candidates found so far are **share-alike**. Post 03 already used a CC BY-SA 4.0 image, so this follows house practice. Credit format: as in post 08's "Image credits".

### Internal links

- Brick kilns: [What satellites can see at Bangladesh's brick kilns](/blog/what-satellites-can-see-at-bangladeshs-brick-kilns); [The form failed, not the people](/blog/the-form-failed-not-the-people)
- Garments and Scope 3: [Even big companies get their carbon numbers wrong](/blog/even-big-companies-get-their-carbon-numbers-wrong)
- Power, gas, money and measurement: [Why cutting carbon is so hard in Bangladesh](/blog/why-cutting-carbon-is-hard-in-bangladesh)
- Our work: [integration support](/tools#integration), [STZ Collect](/tools/app)

### Front matter draft

```yaml
---
title: "The five industries that emit the most carbon in Bangladesh, and how sure we can be"
slug: top-carbon-emitting-industries-in-bangladesh
category: Policy
tags: [Bangladesh, industry, emissions, brick kilns, garments, fertiliser, measurement]
featured: false
excerpt: "Power plants, gas leaks, brick kilns, textile mills and fertiliser factories lead Bangladesh's industrial emissions. But outside the power sector, the official numbers rest on default factors, and even the ranking is uncertain."
author:
publishedAt:
coverImage: images/09-cover-urea-plant.jpg
coverAlt: ""
coverCredit: ""
---
```

The excerpt names the provisional top 5. Update it once the ranking is confirmed.

---

## 7. Work still to do before writing

### Verification checklist

1. Get BTR1 (interim) and BUR1 as PDFs (see question 4). Extract: 2022 and 2019 sub-category tables for 1.A.1, 1.A.2 (by industry), 1.B, 2.A, 2.B, 2.C; the GWP set; the reason for 252.04 vs 263.5 Mt; whether captive power is in 1.A.1 or 1.A.2; tiers and factors by category.
2. Read Biswas et al. (2024) in full: national or one zone? Method, factors, year.
3. Find the original ICIMOD brick fact sheet and the Mattsson kiln tracker study.
4. BCIC annual report: urea output and gas use per plant, latest year.
5. Petrobangla annual report: gas sales by customer category (power, fertiliser, captive, industry); system loss.
6. BPDB annual report 2024-25: generation by fuel. Check for an official grid emission factor.
7. EPB FY2024-25 exports by product; BGMEA and BBS employment figures.
8. Cement: BCMA production and clinker import volumes; domestic clinker plants; EDGAR's cement method.
9. Steel: worldsteel yearbook; induction furnace electricity intensity from a peer-reviewed source.
10. Cross-check totals against EDGAR, Climate Watch and Our World in Data, and record each difference in the log below.
11. Confirm BBS's definition of the "industry" sector.
12. Re-check every [CALC] once its inputs are [ORIGINAL].

### Disagreement log (template)

| Figure | Source | Year | Unit | Value | Scope / method | Read in original? |
|---|---|---|---|---|---|---|
| | | | | | | |

---

## 8. Questions for you before writing starts

1. **Definition.** B1 (power and the gas network ranked as industries, direct emissions) or B2 (manufacturing and construction materials only)?
2. **Gas leaks.** Under B1, do we count leaks from the gas network as an "industry"? Officially they are larger than brick kilns, but the figure is probably a default estimate.
3. **Cement.** Is the "emissions that left the country" box (imported clinker) in or out? It is one of the most interesting findings, but it needs a sourced emission factor for clinker.
4. **Source documents.** UNFCCC blocks automated downloads of BTR1 and BUR1. Could you download both PDFs (links in the "How to read the source tags" section) into a folder such as `drafts/research/`, and check whether mrv.eis.gov.bd loads for you? Without BTR1, the ranking of the manufacturing industries rests on our own estimates.
5. **Our own estimates.** Where no official industry figure exists, may the post show our own clearly labelled back-of-envelope estimates (like the fertiliser and cement calculations above), or only published figures?
6. **Order.** Count down (5 to 1) or rank from the top?
7. **Our own data.** Can we mention anything (anonymised, with permission) from the two garment factories we support, as an example of measurement in practice? If not, we leave it out.
8. **Images.** Is the share-alike licence acceptable for the cover, as in post 03?
9. **Author.** Left blank for you.
