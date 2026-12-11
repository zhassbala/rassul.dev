---
title: Building a Job Search Engine from Scratch
description: A Go and Telegram side project for finding job listings worth applying to.
date: '2026-12-11'
order: 1
tags: [projects, go, ai]
---

*Side projects · Go · AI · December 2026*

Job hunting is a surprisingly bad experience for software engineers.

Not because there aren't enough jobs, but because finding the right ones requires an unreasonable amount of repetitive work.

You open a job board, find an interesting position, read the description, check the technology stack, look for geographical restrictions, try to figure out the salary, and eventually discover that "remote" actually means "remote within the United States."

Living in Kazakhstan makes this particularly frustrating.

After repeating this process enough times, I decided to automate it.

## Quality over quantity

I didn't want to build another tool that automatically sends hundreds of applications.

My goal was almost the opposite: find a relatively small number of genuinely relevant opportunities and spend more time preparing good applications.

A job recommendation should consider more than keyword matches:

- Technical experience and primary technology stack.
- Seniority and responsibilities.
- Compensation expectations.
- Geographical restrictions.
- Time zone compatibility.
- Technologies the candidate explicitly wants to avoid.

Matching a React developer with every job description containing the word "React" isn't particularly useful.

## Starting with the candidate

Instead of starting with job listings, I started with the candidate's CV.

The application extracts information from a PDF resume and builds a structured career profile. This profile provides context for evaluating vacancies.

There is an important distinction between having experience with a technology and wanting to work with it.

I've worked with technologies that I wouldn't necessarily want to use in my next position. A good recommendation engine should understand that difference.

Eventually, I want candidates to be able to edit this context themselves rather than treating their resume as the absolute source of truth.

## The architecture

The current version is deliberately simple:

- Go for the application and extraction logic.
- PostgreSQL for persistence.
- Workable as the first vacancy provider.
- Telegram as the user-facing interface.
- AI-assisted processing and matching.

The Telegram bot already allows me to receive personalized job recommendations without constantly browsing job boards.

Starting with Telegram also meant I could postpone building a frontend.

As a frontend engineer, I find that somewhat ironic.

## Where AI actually helps

I don't think every part of this application needs an LLM.

Collecting vacancies, tracking previously seen listings, and storing user preferences are ordinary software engineering problems.

Understanding whether a poorly structured job description matches someone's career goals is a more interesting use case for AI.

For example, geographical eligibility isn't always explicitly stated in a structured field. Sometimes it is hidden somewhere in the description. Sometimes the description itself is ambiguous.

I want the system to distinguish between confirmed eligibility and insufficient information rather than confidently guessing.

That distinction matters when someone is deciding whether to spend time on an application.

## What's next?

I'm currently thinking about the next iteration:

- A dedicated web application.
- Additional vacancy providers.
- Editable career profiles.
- Application tracking.
- More transparent explanations for recommendations.

The hardest part probably won't be building the interface or integrating another AI model.

It will be consistently finding good vacancies and presenting them without overwhelming the user.

A beautifully designed job board with irrelevant vacancies is still a bad job board.

Ultimately, I'm building something I would actually want to use myself.

And if it saves other developers from spending their evenings reading misleading remote job descriptions, even better.
