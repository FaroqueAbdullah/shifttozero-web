---
title: "The form failed, not the people"
slug: the-form-failed-not-the-people
category: Technology
tags: [low literacy, data collection, brick kilns, STZ Collect, research]
featured: true
excerpt: "At a brick kiln, our spreadsheet came back full of errors. Researchers in India found the same thing more than a decade ago, and measured what works better."
author: Faroque Abdullah
publishedAt: 2026-06-25T12:37:00Z
coverImage: images/01-cover-brick-workers.jpg
coverAlt: "Two young men crouch on dry ground, shaping wet clay bricks by hand and laying them in rows to dry, with green fields behind them."
coverCredit: "Brick kiln workers in Bangladesh. Photo: Frameofashik, CC BY-SA 4.0, via Wikimedia Commons (resized)."
---

Every carbon number starts as a record of something that happened: a sack of coal burned, a meter read, a truck loaded. If that first record is wrong, nothing that happens later can fix it. The most careful calculation, the best emission factor and the most rigorous audit all inherit the error.

That is why we started our research at the bottom of the data chain, with the people who hold the data.

## What happened at the kiln

When we asked workers and line managers at a brick kiln in Bangladesh to record their daily work in a simple spreadsheet, the sheet came back with three kinds of problems: mistyped numbers, emissions sorted into the wrong scopes, and the same activity recorded more than once. We wrote about it in a [field note](/field-notes/why-a-spreadsheet-failed-at-a-brick-kiln).

Most of the kiln's workers cannot read. The line managers can, but they have had little schooling. Our conclusion was that the form had failed, not the people. Since then we have been reading what researchers found when they asked people with little or no schooling to enter data. We were not the first to learn this lesson, and the research tells us a good deal about what to do next.

## A study that counted the errors

In 2009, Somani Patnaik, Emma Brunskill and William Thies compared three ways of sending data from a mobile phone. They worked with 13 people in Gujarat, India, who each tried:

- filling in an electronic form on the phone,
- sending a coded text message (SMS),
- calling and reading the data out loud.

They then counted how often each item arrived wrong. Forms had an error rate of 4.2% and SMS 4.5%. Voice had 0.45%, roughly ten times fewer errors. The result was clear enough that the authors' own tuberculosis programme in rural India moved from forms to voice.

A 4% error rate may sound small. It is not. If a site records ten items a day, a 4% rate means about a dozen wrong numbers every month. In a carbon inventory, a single misplaced digit in a coal figure can change a site's monthly total several times over.

One detail matters a lot for us. In that study, "voice" meant speaking to a person at the other end of the line, who typed the data in. A person can ask, "Did you say twelve or twenty?" A machine has to be designed to ask that question. We come back to this at the end.

## Designing without text

Two years earlier, Indrani Medhi, Aman Sagar and Kentaro Toyama built two apps for people who could not read, or could read only a little: a job-search tool for domestic workers and a map for finding your way around a city. They designed with the communities who would use them, then tested the designs against ordinary text versions.

Three things made the difference:

- **Pictures that are simplified but still recognisable.** Not abstract icons, and not detailed photographs either.
- **Voice that explains what is on the screen.** Every element can be heard, not only read.
- **Help that is always in the same place.** The authors noted that earlier work had overlooked this.

People strongly preferred the text-free designs to the text-based ones.

## Three errors, three causes

Read against this research, each problem in our spreadsheet points to a cause in the tool, not in the person using it.

**Mistyped numbers came from typing.** A spreadsheet assumes a keyboard, and practice using one. Large + and − buttons, or simply saying the number, remove that step.

**Wrong scopes came from asking people to classify.** "Scope 1" and "Scope 2" are accountants' categories, defined by the GHG Protocol for reporting, not for the factory floor. Nobody at a kiln thinks about coal that way, and they should not have to. Coal burned in the kiln is always Scope 1, stationary combustion, so software can assign it automatically and consistently.

**Duplicates came from a lack of feedback.** Nothing on a blank sheet tells you that the morning's coal delivery is already recorded. A tool that reads back what it has saved today makes repeats easy to spot.

## How this shaped STZ Collect

These findings sit behind the design of [STZ Collect](/tools/app), the data-collection app we are designing. It is in development: design and early prototype, v0.1.

![A phone screen in Bangla asking how much coal was used today. The worker picks "sack" from three picture buttons, sets the number to 12 with large minus and plus buttons, and the app shows that 12 sacks equals 600 kg. Buttons below offer voice entry or a receipt photo.](../../public/app-demo/coalentry.webp)

*STZ Collect design mock-up: one question per screen, in Bangla, with a picture, local units and large + and − buttons. The conversion to kilograms happens in the background.*

- **One question per screen**, with a short Bangla sentence, a large picture and one main button.
- **Everything can be heard.** There is a speaker button on every screen.
- **Units people already use**, such as sacks, maunds, cans and cylinders. Conversion to kilograms or litres happens in the background, and the original entry is kept beside the converted value.
- **Scopes assigned automatically**, from the type of activity, never by the worker.
- **Help one tap away**: a call button to a named person at the company, always in the same place in the menu. This is Medhi and colleagues' "consistent help" in a form a kiln can use.

![A Bangla review screen titled "Is everything correct?" with a large "listen and check" button and today's entries listed with pictures: coal 12 sacks, bricks made 24,000, electricity 180 units, diesel 20 litres. Each line has an edit button, and two large buttons at the bottom say "Yes, submit" and "No, I'll fix it".](../../public/app-demo/review.webp)

*STZ Collect design mock-up: before anything is saved, the day's entries are shown with pictures and can be read aloud, so a repeated or wrong entry can be caught on the spot.*

## What the research does not settle

The tenfold improvement from voice came from a human listener. STZ Collect will use speech recognition, and machines mishear. When they do, the person who spoke may not be able to read the screen to catch the mistake.

So the question we most want to answer is this: **how can someone who cannot read confirm what the AI recorded?** Our current design reads every entry back aloud, shows a picture next to each number, and asks a simple two-choice question when the AI is unsure. We do not yet know whether that is enough, and we found no published study that answers it directly.

Our next post looks at a disagreement in the research on a closely related question: whether people with little schooling do better speaking to a machine or pressing buttons.

If you work on speech interfaces, low-literacy design or human checks of AI output, we would like to [hear from you](/contact).

## References

1. Patnaik, S., Brunskill, E., & Thies, W. (2009). Evaluating the accuracy of data collection on mobile phones: A study of forms, SMS, and voice. *Proceedings of the 2009 International Conference on Information and Communication Technologies and Development (ICTD)*, 74–84. [dspace.mit.edu/handle/1721.1/60077](https://dspace.mit.edu/handle/1721.1/60077)
2. Medhi, I., Sagar, A., & Toyama, K. (2007). Text-free user interfaces for illiterate and semiliterate users. *Information Technologies and International Development*, 4(1), 37–50. [ideas.repec.org](https://ideas.repec.org/a/tpr/itintd/v4y2007i1p37-50.html)

## Image credits

- Cover: "Brick Kiln Workers 11" by Frameofashik, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Brick_Kiln_Workers_11.jpg). Resized.
- App screens: Shift to Zero Carbon, STZ Collect design mock-ups (v0.1).
