---
title: "One sentence, four answers: why STZ Collect checks each item"
slug: one-sentence-four-answers
category: Technology
tags: [speech recognition, error handling, grounding, STZ Collect, design]
featured: false
excerpt: "When a worker says the whole day in one sentence, a single 'Is that right?' is a trap. Research on concept-level error handling shows a better way, and how to decide what to double-check."
author: Faroque Abdullah
publishedAt: 2026-08-25T09:10:00Z
coverImage: images/06-cover-inside-kiln.jpg
coverAlt: "Seen from above, workers inside a brick kiln in Bangladesh stack and carry unfired bricks between tall piles, with blue metal carts on the red-brown floor."
coverCredit: "Inside a brick kiln in Bangladesh. Photo: Sohelchy07, CC BY 4.0, via Wikimedia Commons (resized)."
---

Imagine a kiln manager at the end of the day, speaking into STZ Collect in Bangla:

> *"বারো বস্তা কয়লা, বিশ লিটার ডিজেল, আর দুই ভ্যান ভুসি।"*
> "Twelve sacks of coal, twenty litres of diesel, and two vans of husk."

That one sentence holds at least four separate facts: a fuel (coal), its quantity (twelve sacks), another fuel (diesel) and its quantity (twenty litres). And it adds a third fuel, husk, that the app may not even know. Each one can be heard correctly or wrongly on its own.

Now imagine the app reads the whole thing back and asks one question: "Is that right?"

## The whole-sentence trap

If the recogniser got one part wrong, say "twenty" (বিশ, *bish*) became "twenty-two" (বাইশ, *baish*), that single question leaves the worker two bad choices. They can say no, and lose the three parts that were right. Or, far more likely after a long day and a long sentence, they can say yes, and save the one part that was wrong.

Skantze's [research](/blog/where-our-question-begins) gives us a reason to expect the second. In his own system, when the system displayed a wrong understanding, users very often did not react in a way that let it fix the mistake. A single yes-or-no question over a long sentence makes that worse: it asks the worker to hold every item in memory and judge them all at once.

## Checking concepts, not sentences

Skantze's thesis makes a distinction that fits this problem exactly. Most systems decide whether a *whole utterance* was recognised correctly. That works, he writes, in command-based systems *"where utterances are relatively short and predictable"*. But in natural, conversational speech, recognition results *"may often be partly correct. This calls for error handling on a 'sub-utterance' level."*

People do this naturally. If you tell someone "I can see a red building", they do not ask you to repeat the whole sentence. They say, "Red?" Skantze calls this *fragmentary grounding*: by checking only one piece, the listener both saves time and points straight at the problem.

His dialogue system, HIGGINS, put this into practice. Its discourse model, called GALATEA, keeps track of each *concept* separately: who mentioned it, when, and how confident the system is in it. When the same concept comes up again, confidence in it grows. Low-confidence concepts can be clarified on their own, while the rest of the sentence is accepted.

## What this looks like in STZ Collect

[STZ Collect](/tools/app) is in development (design and early prototype, v0.1), and its voice-entry screen is designed around this idea.

![A Bangla voice-entry screen. A large microphone button sits above the worker's spoken sentence. Below, under "AI understood", are two items, each with its own picture and green tick: coal 12 sacks and diesel 20 litres. A dashed box asks whether an unknown word, rice husk, should be added as a new type, with "Yes, add" and "Skip" buttons.](../../public/app-demo/voiceentry.webp)

*STZ Collect design mock-up: one spoken sentence becomes separate items, each with its own picture and confirmation. The unknown word gets its own question.*

- **One sentence becomes separate items**, each with a picture, a number and its own confirmation.
- **Each item can be fixed alone.** Correcting the diesel figure does not touch the coal.
- **An unknown word gets its own question.** If the worker mentions rice husk and the company has no such type, the app asks about that word only.
- **Every item is read aloud on its own**, so the worker hears and judges one fact at a time, not a list.

## How hard to check each item

Checking every item carefully takes time, and workers' patience is limited. So which items deserve a harder check?

Skantze's thesis offers a principled answer. Most systems use fixed confidence thresholds: low confidence means reject, middle means ask, high means accept silently. He argues these thresholds are arbitrary, and that the decision should weigh three things: how uncertain the system is, what asking costs, and what an error would cost. One of his conclusions is simple and useful: *"To silently accept a concept which is associated with a very high cost of misunderstanding, a very high confidence in this concept is required."*

For a carbon inventory, the cost of an error is not the same for every item:

- **Quantities and fuel types** carry the highest cost. "12 sacks" instead of "20", or diesel recorded as coal, changes the emissions directly.
- **Units** matter just as much. A sack and a maund are not the same weight.
- **Details such as the time of day** matter much less to the final number.

Applied to a kiln, his reasoning suggests that numbers and fuel types should rarely, if ever, be accepted silently, while low-cost details can be.

## A second chance later

Skantze also describes *late error detection*: keeping track of confidence so that a mistake missed at the time can still be caught afterwards.

STZ Collect has a version of this built into its design. After the worker confirms, the company's admin sees AI flags for unusual entries, such as coal use three times last week's, with the photo or voice clip as evidence, and approves or corrects them. A misheard number that slips past the worker gets a second chance to be caught before it reaches a report.

## Something we still have to test

Fragmentary checks have a catch. Skantze found that users of his system sometimes had difficulty understanding short clarification questions, especially after a recognition error. In listening experiments, the *tone* of a one-word question such as "Red?" changed whether people heard it as "I think you said red" or "Did you really say red?"

For us, that means the way STZ Collect speaks a read-back in Bangla, including its intonation, is not a cosmetic detail. "বারো বস্তা?" ("Twelve sacks?") has to sound clearly like a question that invites a correction. That is something we can only learn by testing with real workers.

In our next post, we look at what human listeners do when they cannot understand at all, and what that means for a kiln.

## References

1. Skantze, G. (2007). *Error Handling in Spoken Dialogue Systems: Managing Uncertainty, Grounding and Miscommunication* (Doctoral thesis). KTH Royal Institute of Technology, Stockholm. [speech.kth.se/~gabriel/thesis.html](https://www.speech.kth.se/~gabriel/thesis.html)
2. Skantze, G. (2005). GALATEA: A discourse modeller supporting concept-level error handling in spoken dialogue systems. *Proceedings of the 6th SIGdial Workshop on Discourse and Dialogue*, 178–189. [doi.org/10.18653/v1/2005.sigdial-1.18](https://doi.org/10.18653/v1/2005.sigdial-1.18)

## Image credits

- Cover: "Shaping a Day's Work" by Sohelchy07, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Shaping_a_Day%E2%80%99s_Work.jpg). Resized.
- App screen: Shift to Zero Carbon, STZ Collect design mock-up (v0.1).
