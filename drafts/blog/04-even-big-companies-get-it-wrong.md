---
title: "Even big companies get their carbon numbers wrong"
slug: even-big-companies-get-their-carbon-numbers-wrong
category: Policy
tags: [carbon accounting, Scope 3, reporting, GHG Protocol, garments]
featured: false
excerpt: "A study of 56 large tech companies found they reported less than half of their likely emissions. If firms with full sustainability teams struggle, what does trustworthy reporting look like for a factory in Bangladesh?"
author: Faroque Abdullah
publishedAt: 2026-06-21T04:32:00Z
coverImage: images/04-cover-garment-factory.jpg
coverAlt: "A large, brightly lit garment factory floor in Bangladesh, with rows of sewing stations. A woman in the foreground works at a table covered in fabric pieces."
coverCredit: "A garment factory in Bangladesh. Photo: Tareq Salahuddin, CC BY 2.0, via Wikimedia Commons (resized)."
---

It is easy to assume that carbon reporting is a solved problem for large companies. They have sustainability teams, consultants and expensive software. Their numbers appear in annual reports and are submitted to disclosure programmes such as CDP.

A study published in *Nature Communications* in 2021 suggests otherwise.

## What the study found

Lena Klaaßen and Christian Stoll, from the Technical University of Munich, looked at 56 of the world's largest digital technology companies. They collected the emissions each company reported, then built a framework to correct for three common problems:

- **Inconsistent reporting.** The same company giving different numbers in different places.
- **Incomplete boundaries.** Parts of the business, or of the value chain, left out.
- **Excluded activities.** Whole categories of emissions not counted at all.

After harmonising the data, they estimated the companies' total emissions at 751 megatonnes of CO₂ equivalent. The companies themselves had reported 360 megatonnes, less than half.

They also found that half of the companies submitted data to CDP that did not agree with the data in their own corporate reports. The authors argued that policymakers should consider binding guidelines with clear rules for how emissions are reported.

## Why Scope 3 is the hard part

Carbon accounting sorts emissions into three scopes:

- **Scope 1:** direct emissions from sources a company owns or controls, such as fuel burned in its boilers, generators or kilns.
- **Scope 2:** emissions from the electricity, heat or steam it buys.
- **Scope 3:** everything else in its value chain, from the materials it buys to the transport and use of its products.

Klaaßen and Stoll's framework focuses on Scope 3, the hardest part to measure. A large company's Scope 3 is made up of other companies' Scope 1 and 2: its suppliers' boilers, power use and trucks.

That is where Bangladesh comes in. When an international clothing brand reports its emissions, the boiler fuel and electricity used in the Bangladeshi factories that make its clothes fall into its Scope 3, under the GHG Protocol category *purchased goods and services*. If those factories do not measure, the brand has to estimate, typically from spending or industry averages that may have little to do with any real factory. A factory that has cut its energy use gets no credit for it in an estimate built from averages.

## What trustworthy numbers need

The study's lesson is not that companies are hiding emissions. It is that numbers without a clear method and clear evidence behind them cannot be checked, and numbers that cannot be checked drift.

For a factory, that comes down to three things:

1. **A standard method.** Calculations that follow the GHG Protocol and ISO 14064-1, so everyone means the same thing by "Scope 1".
2. **A record of how each number was made.** Which emission factor was used, from which source and year, and how the original measurement was converted.
3. **Evidence.** A receipt, a meter reading or a photo behind each entry, so a buyer or verifier can check it. ISO 14064-3, the verification standard, depends on exactly this kind of trail.

None of this needs a large sustainability team. It needs the data to be recorded properly where it is created.

## How we work on this

Shift to Zero Carbon works on this in two ways.

**Integration support.** Some factories have staff who can manage complex data. We help them start using existing third-party emissions software. We did not build that software; we help a factory adopt it. So far we have supported two garment factories this way. [Read how integration support works](/tools#integration).

**STZ Collect.** Many of the people who hold the data, such as kiln workers and yard supervisors, cannot easily use forms or spreadsheets. [STZ Collect](/tools/app) is a voice-first app we are designing for them. It is in development: design and early prototype, v0.1.

![A web dashboard for management and auditors showing an emissions report: summary figures across the top, a monthly bar chart split by scope, a table of emission sources by category, and a line chart of emissions intensity against a reduction target.](../../public/app-demo/report.webp)

*STZ Collect design mock-up of the management and auditor report, filled with sample data. Every figure traces back to an entry with its photo or voice evidence and the emission factor used.*

It is designed so that every entry keeps its evidence (photo, voice clip or meter reading), every calculation records the emission factor and version used, every change by an admin is logged, and the result can be exported as a GHG Protocol or ISO 14064-1 inventory that a verifier can check.

If the world's largest companies under-report by half, the answer for smaller factories is not more complicated software. It is simpler ways to record what really happened, with the evidence attached.

## References

1. Klaaßen, L., & Stoll, C. (2021). Harmonizing corporate carbon footprints. *Nature Communications*, 12, 6149. [doi.org/10.1038/s41467-021-26349-x](https://doi.org/10.1038/s41467-021-26349-x)

## Image credits

- Cover: "Garment factory in Bangladesh Women working" by Tareq Salahuddin, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Garment_factory_in_Bangladesh_Women_working.jpg). Resized.
- Report screen: Shift to Zero Carbon, STZ Collect design mock-up (v0.1), sample data.
