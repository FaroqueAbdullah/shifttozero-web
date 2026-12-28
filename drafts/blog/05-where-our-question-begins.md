---
title: "Where our question begins: what voice research knows about misunderstanding"
slug: where-our-question-begins
category: Technology
tags: [speech recognition, grounding, error handling, research, STZ Collect]
featured: false
excerpt: "A speech system never knows what you said. It only guesses. Twenty years of research show how good systems live with that. Here is what it teaches us, and where it stops."
author: Faroque Abdullah
publishedAt: 2026-06-05T10:05:00Z
coverImage: images/05-cover-brick-field.jpg
coverAlt: "Rows of drying bricks stretch across a wide, flat brick field in Bangladesh, with workers crouched along the rows shaping bricks and a line of trees in the distance."
coverCredit: "Brick kiln workers in Bangladesh. Photo: Frameofashik, CC BY-SA 4.0, via Wikimedia Commons (resized)."
---

On our [STZ Collect](/tools/app) design page there is one question we say we most want to answer: **how can someone who cannot read confirm what the AI recorded?**

That question did not come from nowhere. It sits at the edge of a body of research on how spoken dialogue systems, the software behind voice assistants and automated phone services, deal with being wrong. Much of the clearest thinking on this comes from Gabriel Skantze, a speech technology researcher at KTH Royal Institute of Technology in Stockholm. This post explains the ideas from his work that shape ours, and the point where we think they stop.

## A machine only ever guesses

Skantze's doctoral thesis opens from a blunt fact: *"A spoken dialogue system can never know for certain what the user is saying, it can only make hypotheses."*

Speech recognition does not hear words. It turns sound into the most likely string of words given what it was trained on. Most of the time that guess is right. Sometimes it is wrong. The system often cannot tell which, because a wrong guess and a right guess can look equally confident.

So a well-designed system does not ask, "How do I avoid mistakes?" It asks, "How do I find and fix the mistakes I will certainly make?"

## Two ways to be wrong

Skantze separates two kinds of failure.

- **Non-understanding.** The system gets nothing useful from what was said, and knows it. In his words, this comes from *under-generation* of hypotheses.
- **Misunderstanding.** The system settles on a meaning the speaker did not intend, and carries on as if it were right. This comes from *over-generation*: the system believes more than it should.

A non-understanding is annoying, but visible: the system has to ask again. A misunderstanding is quiet. Nothing signals that anything went wrong.

For carbon data, this difference is everything. If STZ Collect fails to understand a worker, the worker taps the number instead. If it misunderstands, "twelve" (বারো, *baro*) heard as "twenty-two" (বাইশ, *baish*), a wrong number goes into the record, and every calculation after it inherits the error.

## How people keep each other on track

People mishear each other all the time, yet most conversations work. Skantze's thesis describes why: in conversation, speakers *"constantly send and pick up signals about their understanding"*, a process called **grounding**.

A shopkeeper repeats your order back. A colleague says "Red?" when you mention a red building. You nod, or you correct them. Each small signal tells the other person what got through, and mistakes are caught within a turn or two.

Spoken dialogue systems try to do the same thing. A system can:

- **display its understanding**, by repeating back what it heard;
- **ask for clarification**, about the whole sentence or just one part of it;
- **accept silently** and move on, taking the risk that it is wrong.

Choosing between these, every time, is what Skantze calls making *grounding decisions*. His thesis argues that the choice should depend on how uncertain the system is, what each action costs in time and patience, and how bad it would be to get this particular thing wrong.

## Where the research stops, for us

Three things about our setting push beyond what this research has tested.

**First, our task cannot tolerate small errors.** Skantze's experiments used a navigation task: guiding someone across a simulated campus. In navigation, getting every word right is not the goal; getting to the destination is. A misheard landmark usually shows itself soon, because the person ends up in the wrong place. A misheard coal figure does not. Nobody walks the wrong way. The error simply sits in the data until an auditor finds it, or never.

**Second, repeating back may not be enough.** STZ Collect's main safeguard is to read every entry back aloud before saving. That is a "display of understanding". Yet Skantze reports that in the evaluation of his own system, displays of understanding after incorrect recognitions *"very often failed"*: users did not react to them in a way that let the system repair the mistake. Those users could read. If people who can read often let a wrong read-back pass, we cannot assume that people who cannot read will catch it.

**Third, our users have one channel fewer.** Many voice apps quietly rely on the screen as a backup: the user can glance at what was written. Most workers at the kiln where we did our [fieldwork](/field-notes/why-a-spreadsheet-failed-at-a-brick-kiln) cannot read, so that backup is gone. Whatever confirmation we design has to work through sound, pictures and numbers they can recognise.

## Our question, restated

Put together, our question becomes more precise:

> **How should a voice system confirm what it understood, when every number matters, errors are silent, and the person who must check cannot read?**

We have found no published study that answers this. The research tells us where to start: check items one by one rather than whole sentences, ask harder where errors cost more, and avoid the strategies that are known to fail. Our next two posts take these in turn: how STZ Collect checks each item separately, and what human listeners do when they do not understand.

If you work on spoken dialogue systems, grounding or low-literacy design, we would like to [hear from you](/contact).

## References

1. Skantze, G. (2007). *Error Handling in Spoken Dialogue Systems: Managing Uncertainty, Grounding and Miscommunication* (Doctoral thesis). KTH Royal Institute of Technology, Stockholm. [speech.kth.se/~gabriel/thesis.html](https://www.speech.kth.se/~gabriel/thesis.html)
2. Skantze, G. (2005). Exploring human error recovery strategies: Implications for spoken dialogue systems. *Speech Communication*, 45(3), 325–341. [doi.org/10.1016/j.specom.2004.11.005](https://doi.org/10.1016/j.specom.2004.11.005)

## Image credits

- Cover: "Brick Kiln Workers 14" by Frameofashik, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Brick_Kiln_Workers_14.jpg). Resized.
