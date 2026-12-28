---
title: "What satellites can see at Bangladesh's brick kilns, and what they can't"
slug: what-satellites-can-see-at-bangladeshs-brick-kilns
category: Policy
tags: [brick kilns, emission factors, satellite data, measurement, Bangladesh]
featured: false
excerpt: "AI has mapped every brick kiln in Bangladesh from space. But a satellite cannot tell you how much coal a kiln burned, and the default numbers used to estimate emissions can be wrong."
author: Faroque Abdullah
publishedAt: 2026-07-21T03:54:00Z
coverImage: images/03-cover-kiln-chimney.jpg
coverAlt: "A tall brick kiln chimney releases a thin plume of smoke into a hazy sky, beside a long stack of unfired bricks on flat, dry ground."
coverCredit: "A brick kiln in Bangladesh. Photo: Frameofashik, CC BY-SA 4.0, via Wikimedia Commons (resized)."
---

Brick kilns are one of the most visible parts of Bangladesh's industry, and one of the hardest to measure. Most of their emissions fall in the six dry-season firing months. And, as we found in our own fieldwork, the people who know how much fuel was burned are often not the people who fill in forms.

Two pieces of research show both how much we now know about kilns and how much we still don't.

## Mapping every kiln from space

In 2021, a research team led by Jihyeon Lee at Stanford University published a study in the journal *PNAS*. They trained a deep-learning model to find brick kilns in satellite images and ran it across the whole of Bangladesh.

The model identified kilns with 94.2% accuracy and 88.7% precision, and gave the exact location of each one. With that map, the team found that:

- at least 12% of Bangladesh's population, more than 18 million people, live within 1 kilometre of a brick kiln;
- many kilns sit closer to schools and health facilities than the law allows;
- government records of kilns were inaccurate, and potentially biased in how they reflected local regulations.

Bangladesh's 2013 brick kiln law restricts where kilns may be built, including how close they may be to homes, schools and health facilities. A law like that can only be enforced if regulators know where the kilns are. This is what remote sensing does well: it finds things that are hard to count from the ground, at national scale and at low cost.

![A single brick kiln chimney rises in the distance across flat green rice fields and a small pond, under a bright sky. A heap of sand or soil is in the foreground.](images/03-kiln-kurigram.jpg)

*A brick kiln among fields in Kurigram, northern Bangladesh. Photo: Tanvir Rahat, CC BY-SA 4.0, via Wikimedia Commons.*

## What a satellite cannot see

A satellite image shows that a kiln exists. It does not show how much coal went into it this week, what kind of coal it was, or how many bricks came out. Those are the numbers that decide a kiln's emissions.

Greenhouse-gas inventories, from national ones down to a single factory, mostly rely on one simple relationship:

> **emissions = activity data × emission factor**

The *activity data* is how much fuel was burned, for example 600 kg of coal. The *emission factor* is how much of each gas one unit of that fuel releases. To combine different gases into one figure, each is multiplied by its global warming potential to give carbon dioxide equivalent (CO₂e).

Both halves of that formula can be uncertain. The activity data has to come from someone who knows how much coal was used. The emission factor usually comes from a published default.

## When the default numbers are wrong

In 2014, Cheryl Weyant and colleagues measured the smoke from 13 working brick kilns in South Asia, covering several common kiln designs. They measured fine particles, carbon monoxide and light-absorbing carbon (soot) at each kiln.

Two findings stand out:

- **Kiln design matters.** The improved zig-zag kiln, the most common technology in the region, was among the lowest emitters of fine particles, carbon monoxide and soot.
- **The measured emission factors were lower than the ones used in existing emission inventories.** The defaults that regional estimates relied on did not match what came out of real kilns.

The lesson is not that kilns are cleaner than we thought. It is that **a default number can be wrong**, in either direction, and an estimate is only as good as the numbers that go into it.

The same logic applies to carbon dioxide. How much CO₂ a tonne of coal releases depends on its carbon content, and kilns do not all burn the same coal. Firing clay can also release some CO₂ from carbonate minerals in the clay itself, a process emission separate from the fuel. A trustworthy kiln inventory needs to know what was burned, how much, and which factors were applied.

## Why on-site data still matters

Put the two studies together and the gap becomes clear. Satellites tell us where the kilns are. Field measurements tell us how good our emission factors are. What is still missing for most kilns is reliable day-to-day activity data: how much was burned, of what, and when.

That data exists. Kiln managers and workers know how many sacks of coal arrived and how many were burned. As we found in our [own fieldwork](/field-notes/why-a-spreadsheet-failed-at-a-brick-kiln), the problem is that the usual tools for recording it, forms and spreadsheets, do not work for the people who hold it.

This is what [STZ Collect](/tools/app) is being designed to do. It is in development: design and early prototype, v0.1.

- **Record activity where it happens**, daily and on site, in the units workers already use, with a photo or voice clip as evidence.
- **Keep the original entry beside the converted value.** "12 sacks" is stored next to "600 kg", so anyone can check the conversion later.
- **Use versioned emission factors.** Every calculation records which factor was used, from which source and year. When better factors are published, such as ones measured at Bangladeshi kilns, past results can be recalculated on the same basis.
- **Report intensity, not just totals.** Because most kiln emissions fall in the firing season, results are also given per 1,000 bricks, which makes kilns and seasons comparable.

Satellite maps, field measurements and on-site records answer different questions. A trustworthy picture of kiln emissions needs all three.

## Help us collect it

We need people on the ground. If you can spend a few hours a month visiting factories and helping workers record their data, [volunteer as a field data collector](/get-involved). No climate background required.

## References

1. Lee, J., Brooks, N. R., Tajwar, F., Burke, M., Ermon, S., Lobell, D. B., Biswas, D., & Luby, S. P. (2021). Scalable deep learning to identify brick kilns and aid regulatory capacity. *Proceedings of the National Academy of Sciences*, 118(17), e2018863118. [doi.org/10.1073/pnas.2018863118](https://doi.org/10.1073/pnas.2018863118)
2. Weyant, C., Athalye, V., Ragavan, S., Rajarathnam, U., Lalchandani, D., Maithel, S., Baum, E., & Bond, T. C. (2014). Emissions from South Asian brick production. *Environmental Science & Technology*, 48(11), 6477–6483. [doi.org/10.1021/es500186g](https://doi.org/10.1021/es500186g)

## Image credits

- Cover: "Brick Field Workers 1047 48" by Frameofashik, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Brick_Field_Workers_1047_48.jpg). Resized.
- "Brick kiln, Kurigram, Bangladesh" by Tanvir Rahat, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Brick_kiln_,_Kurigram,_Bangladesh.jpg).
