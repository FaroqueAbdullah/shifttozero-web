---
title: "Speak or tap? The research debate behind STZ Collect"
slug: speak-or-tap-the-research-debate-behind-stz-collect
category: Technology
tags: [speech recognition, low literacy, Bangla, STZ Collect, research]
featured: false
excerpt: "Two studies from 2009 asked whether people with little schooling do better speaking to a machine or pressing buttons. They reached opposite answers. Here is why our app offers both."
author: Faroque Abdullah
publishedAt: 2026-07-03T08:21:00Z
coverImage: images/02-cover-kiln-labourer.jpg
coverAlt: "A worker at a brick kiln in Bangladesh carries a load on his head between two large dark heaps, with a wall of stacked red bricks behind him."
coverCredit: "A labourer at a brick kiln in Bangladesh. Photo: Kalbondi2k22, CC BY-SA 4.0, via Wikimedia Commons (resized)."
---

If most of the people who hold the data cannot read, the obvious answer seems to be: let them speak. Our [last post](/blog/the-form-failed-not-the-people) showed that reading data aloud to a person on the phone produced about ten times fewer errors than filling in a form.

But a person on the phone is not a machine. When the listener is speech-recognition software, the evidence is much less clear. Two studies published in the same year, both with people who had little schooling and both in South Asia, reached opposite conclusions.

## Study one: speech wins

Jahanzeb Sherwani and colleagues built telephone information services for community health workers in Pakistan. They compared two versions of the same service: one where users answered by speaking, and one where they pressed number keys (touch-tone).

The speech version did significantly better, both for health workers with low literacy and for those who could read well. Literacy itself also affected how well people did. And the team found that for low-literate users it mattered especially that the system's own spoken words were properly localised, in language and phrasing the users would recognise.

## Study two: buttons win

Neil Patel and colleagues ran a controlled experiment with 45 farmers in rural Gujarat, India, most of whom had less than an eighth-grade education. They compared a voice service where farmers spoke single words with one where they pressed keys on the phone.

Here the result went the other way. Farmers completed significantly more tasks by pressing keys, especially those under 30 and those with less than an eighth-grade education. Key-pressers also improved more from their first task to their last, and reported less difficulty giving input.

## Why both can be true

The two studies tested different systems, with different people, doing different tasks, so they do not cancel each other out. Read side by side, they point to the design choices that decide whether speech works:

- **What kind of speech?** Patel's system recognised single, isolated words. Speaking one word at a time to a machine is not how anyone normally talks, and that awkwardness may be part of why speech did worse.
- **What does the system say back?** Sherwani's results show how much the prompts matter: what the system says, in which language and with what phrasing.
- **Who is using it, and for what?** Health workers looking up information and farmers completing set tasks are different situations, with different stakes for a mistake.

Designers of voice systems have a name for the last step in any spoken exchange: *confirmation*. A system can confirm explicitly ("You said twelve sacks. Is that right?") or implicitly, by carrying on and letting the user object. Explicit confirmation is slower but catches more errors. For data that will end up in an audited inventory, slower and correct is the better trade. How a system should decide when and how to confirm is a research field of its own; Gabriel Skantze's work on error handling in spoken dialogue systems is where [our own research question begins](/blog/where-our-question-begins).

The lesson we take is not "speech is better" or "buttons are better". It is that **no single way of entering data works for everyone**, and that the details of the design decide the result.

## The extra challenge in Bangla

There is another reason for caution. Speech recognition is only as good as the speech it was trained on.

Bangla now has a large public dataset for speech recognition. OOD-Speech, released in 2023 by a team led by Fazle Rabbi Rakib with the Bengali.AI community, contains about 1,178 hours of speech from more than 22,000 native speakers. Its authors built a separate test set from 17 different sources, including TV dramas, audiobooks, talk shows and sermons, specifically to measure what happens when a system meets speech that differs from what it was trained on, in dialect and in the way people speak.

That is exactly our situation. A kiln worker in Bangladesh may speak a regional dialect, use local unit words such as *mon* (মণ, maund) or *bosta* (বস্তা, sack), name fuels the way they are known locally, and talk over the noise of a work site. We cannot assume that a model which works well on clean, standard Bangla will hear them correctly.

## What STZ Collect does about it

[STZ Collect](/tools/app) is in development (design and early prototype, v0.1). Its design takes both studies seriously.

![A Bangla voice-entry screen. A large microphone button sits above the worker's spoken sentence about coal and diesel. Below, under "AI understood", are two confirmed items with pictures, coal 12 sacks and diesel 20 litres, and a dashed box asking whether an unknown word, rice husk, should be added as a new type, with "Yes, add" and "Skip" buttons.](../../public/app-demo/voiceentry.webp)

*STZ Collect design mock-up: the worker says the whole day in one sentence. The AI lists what it understood with pictures, and asks a yes-or-no question about a word it does not know.*

- **Three ways in, every time.** A worker can tap a number with large + and − buttons, say the whole day in one sentence, or photograph a receipt or meter. Whoever finds tapping easier can tap; whoever finds speaking easier can speak.
- **Natural sentences, not single words.** The worker can say *"বারো বস্তা কয়লা, বিশ লিটার ডিজেল"* ("twelve sacks of coal, twenty litres of diesel"), and the app turns it into separate entries.
- **Explicit confirmation.** Nothing saves on its own. The app reads back what it understood and the worker confirms.
- **Two choices instead of typing.** When the AI is unsure, for example whether a receipt says 3 or 8 tonnes, it asks a two-button question instead of asking the worker to correct text.
- **Local words can be added.** Company admins can add the names workers actually use for each activity type, and the app suggests new types when workers keep mentioning something it does not recognise.

![A Bangla screen showing a photographed fuel receipt with the quantity highlighted in a green box. Below, the app shows what it found, coal purchase and date, and asks "The writing is unclear. Which is right?" with two large buttons: 3 tonnes and 8 tonnes.](../../public/app-demo/photoreceipt.webp)

*STZ Collect design mock-up: when a digit on a receipt is unclear, the worker answers a two-button question. No reading or typing is needed, and the photo is kept as evidence.*

We also plan to use small, open-source speech models rather than large ones, to keep running costs down and to avoid adding to the emissions we are trying to measure.

## What we still need to learn

None of these studies tested what happens when a machine mishears and the speaker cannot read the screen to notice. That is the gap our pilot has to fill. In the first phase we plan to test with a handful of real workers per site, starting with tap entry and read-aloud. Voice entry comes in the second phase.

If you work on Bangla speech recognition, voice interfaces or low-literacy design, we would like to [hear from you](/contact).

## References

1. Sherwani, J., Palijo, S., Mirza, S., Ahmed, T., Ali, N., & Rosenfeld, R. (2009). Speech vs. touch-tone: Telephony interfaces for information access by low literate users. *Proceedings of the 2009 International Conference on Information and Communication Technologies and Development (ICTD)*, 447–457. [doi.org/10.1109/ICTD.2009.5426682](https://doi.org/10.1109/ICTD.2009.5426682)
2. Patel, N., Agarwal, S., Rajput, N., Nanavati, A., Dave, P., & Parikh, T. S. (2009). A comparative study of speech and dialed input voice interfaces in rural India. *Proceedings of the SIGCHI Conference on Human Factors in Computing Systems (CHI '09)*, 51–54. [doi.org/10.1145/1518701.1518709](https://doi.org/10.1145/1518701.1518709)
3. Rakib, F. R., et al. (2023). OOD-Speech: A large Bengali speech recognition dataset for out-of-distribution benchmarking. *Interspeech 2023*. [arxiv.org/abs/2305.09688](https://arxiv.org/abs/2305.09688)
4. Skantze, G. (2007). *Error Handling in Spoken Dialogue Systems: Managing Uncertainty, Grounding and Miscommunication* (Doctoral thesis). KTH Royal Institute of Technology, Stockholm. [speech.kth.se/~gabriel/thesis.html](https://www.speech.kth.se/~gabriel/thesis.html)

## Image credits

- Cover: "Brick kiln labourer" by Kalbondi2k22, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Brick_kiln_labourer.jpg). Resized.
- App screens: Shift to Zero Carbon, STZ Collect design mock-ups (v0.1).
