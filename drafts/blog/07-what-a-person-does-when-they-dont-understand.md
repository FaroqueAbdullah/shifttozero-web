---
title: "What a person does when they don't understand"
slug: what-a-person-does-when-they-dont-understand
category: Technology
tags: [speech recognition, error recovery, research, STZ Collect, design]
featured: false
excerpt: "In a classic experiment, people who could only read a speech recogniser's output rarely said 'I didn't understand'. What they did instead worked better, and tells us what a kiln app should and should not copy."
author: Faroque Abdullah
publishedAt: 2026-09-01T03:00:00Z
coverImage: images/07-cover-clay-carriers.jpg
coverAlt: "Workers at a brick field in Bangladesh dig and carry clay in round baskets on their heads, beside a large mound of earth and trees."
coverCredit: "Brick field workers in Bangladesh. Photo: Frameofashik, CC BY-SA 4.0, via Wikimedia Commons (resized)."
---

When a voice system does not understand you, it usually says so: "Sorry, I didn't catch that. Please repeat." It seems like the only sensible thing to do.

An experiment by Gabriel Skantze, published in 2005 and described in full in his doctoral thesis, suggests that it is often the wrong one. And the reasons matter for anyone designing a voice app for workers who cannot read.

## The experiment

Skantze wanted to see how people handle the kind of errors that speech recognisers make, which are different from the ordinary mishearings between people. So he put a speech recogniser between two people.

Sixteen native Swedish speakers took part, in eight pairs. One person, the "user", had to find their way across a simulated campus. The other, the "operator", had the map and gave directions. The operator could not hear the user at all. They could only *read* what a speech recogniser made of the user's words, with less certain words shown in lighter shades. The user heard the operator's replies through a voice distorter.

The recogniser was deliberately weak, with a small vocabulary and a word error rate of about 42%. That meant plenty of garbled input, and plenty of moments where the operator had no idea what the user had said. The pairs completed 40 dialogues, with 736 things said by users.

## What the operators did

Three findings stand out.

**The operators were very good at spotting errors.** Very few of their responses were misunderstandings. When the recognition was bad, they mostly realised it, and treated it as a partial or complete failure to understand rather than acting on a wrong guess.

**They often did not say they hadn't understood.** When operators could not make sense of what they read, they responded in one of three ways, in roughly equal measure:

- signalling the problem: "Please repeat", "What did you say?", or asking the same question again;
- simply giving the next direction;
- asking a new question about the task, such as *"Can you see a restaurant sign?"*

So about two times in three, the operator carried on without admitting the problem.

**Asking a new task question worked best.** After the operator asked a task-related question, the user's next reply was understood significantly more often. After "please repeat", it was not. And in a statistical analysis of what shaped users' sense of how well the task went, only two things counted against it: how long the task took, and *how many times the operator signalled that they had not understood*. The recogniser's error rate itself made no measurable difference. Despite all the failures, users said they felt they were almost always understood.

## Why "please repeat" fails

Skantze gives three reasons why asking people to repeat themselves so often fails, in his experiment and in real systems:

1. **People change how they speak when they repeat.** They slow down and over-pronounce, and recognisers are often not trained on that kind of speech.
2. **The same words fail again.** If a phrase was outside what the recogniser knew the first time, it will be outside it the second time too. In one example from the study, a user said "that's right" (in Swedish), which the recogniser's language model did not cover. Asked to repeat, the user said it again, and it failed again.
3. **It is frustrating.** Users come to experience the conversation as a series of error messages.

A task-related question avoids all three. It moves the conversation onto words the system is likely to know, and it narrows down what the answer can be.

Other researchers later confirmed the pattern. Dan Bohus and Alexander Rudnicky tested ten recovery strategies in a working room-booking system, and found that simply moving on to a different question had the best recovery performance. They cited Skantze's study as earlier evidence for the same idea.

## Should a kiln app copy this?

Not directly, and Skantze himself says why.

In navigation, the goal is to get somewhere, not to understand every word. A misheard landmark can be quietly worked around. But Skantze notes that *"in tasks where a single slot has to be filled by using specific words, there may not be any other option than to signal non-understanding."* His thesis also points to a study by David Schlangen and Raquel Fernández, which found that people asked for clarification much more often when dictating to each other than when solving a problem together, even with the same amount of noise.

Recording carbon data is much closer to dictation than to navigation. "Twelve sacks of coal" cannot be worked around. The number has to be right. So STZ Collect cannot just move on when it does not understand a quantity.

## What does transfer

Three lessons carry over, and they shape how [STZ Collect](/tools/app) (in development: design and early prototype, v0.1) is designed to recover from errors.

**Ask a narrower question, not "please repeat".** The operators' best strategy worked by narrowing what the answer could be. A kiln app can do the same without pretending it understood: instead of "Please say that again", it asks *"Was it coal?"* or, when a receipt is unclear, *"3 tonnes or 8 tonnes?"* with two large buttons. The worker answers with a word or a tap that is hard to mishear.

**Switch to another way of answering.** Skantze's thesis cites research by Oviatt and VanGent showing that switching modality, for example from speaking to pointing, is an effective way to recover from errors. He adds that this may work better if the system does not first announce the failure. In STZ Collect, the worker can move from voice to tapping a number or photographing a receipt at any point.

![The STZ Collect home screen in Bangla. A greeting and progress bar sit at the top. Two large buttons offer speaking or taking a photo, and below them a grid of picture tiles lets the worker tap an activity directly: coal, bricks made, electricity, diesel, wood and transport.](../../public/app-demo/main.webp)

*STZ Collect design mock-up: speaking, taking a photo and tapping a picture tile are always one step away, so a worker can switch to whichever way of answering works.*

**Feeling understood is not the same as being understood.** This is the warning we take most seriously. Skantze's users felt almost always understood, even though many of their words never got through. In navigation, that was harmless. In a carbon inventory, a worker who feels understood may happily confirm a wrong number. Our design cannot aim only for a smooth experience. It has to make sure the numbers are right.

## A method worth borrowing

Skantze's experiment is also a useful model for research. Putting a real speech recogniser between two people is a cheap way to study how errors play out before a full system exists. A similar setup, with Bangla speech and kiln vocabulary, could show how workers and listeners recover from the kinds of mistakes STZ Collect will make.

If you work on spoken dialogue, error recovery or speech technology for low-resource languages, we would like to [hear from you](/contact).

## References

1. Skantze, G. (2005). Exploring human error recovery strategies: Implications for spoken dialogue systems. *Speech Communication*, 45(3), 325–341. [doi.org/10.1016/j.specom.2004.11.005](https://doi.org/10.1016/j.specom.2004.11.005)
2. Skantze, G. (2007). *Error Handling in Spoken Dialogue Systems: Managing Uncertainty, Grounding and Miscommunication* (Doctoral thesis), Chapter 4. KTH Royal Institute of Technology, Stockholm. [speech.kth.se/~gabriel/thesis.html](https://www.speech.kth.se/~gabriel/thesis.html)
3. Bohus, D., & Rudnicky, A. I. (2005). Sorry, I didn't catch that! An investigation of non-understanding errors and recovery strategies. *Proceedings of the 6th SIGdial Workshop on Discourse and Dialogue*, 128–143. [doi.org/10.18653/v1/2005.sigdial-1.14](https://doi.org/10.18653/v1/2005.sigdial-1.14)

The studies by Schlangen and Fernández and by Oviatt and VanGent are cited as reported in Skantze (2007).

## Image credits

- Cover: "Brick Field Workers 1013 43" by Frameofashik, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Brick_Field_Workers_1013_43.jpg). Resized.
- App screen: Shift to Zero Carbon, STZ Collect design mock-up (v0.1).
