---
title: What I Learned Moving Towards a Modular React Architecture
description: What building banking services in React and TypeScript taught me about business boundaries and mobile WebViews.
date: '2026-12-11'
order: 6
tags: [frontend, react, typescript, architecture]
---

*React · TypeScript · Architecture · December 2026*

Working on frontend applications in banking changes the way you think about architecture.

A frontend isn't necessarily a website with a navigation bar, a few pages, and a backend API.

Sometimes it's a collection of independent business services running inside a mobile application, communicating with native functionality, handling sensitive operations, and following completely different business flows.

At ForteBank, I've worked on a modular React and TypeScript architecture supporting more than ten banking services.

It made me reconsider several assumptions I previously had about frontend development.

## Not everything needs a framework

Next.js is a great framework. I've used it professionally and in personal projects, and there are plenty of situations where I would choose it again.

But framework capabilities only matter when they solve problems you actually have.

For a public-facing website, server rendering, metadata management, and search engine optimization can be essential.

For an application running inside an authenticated mobile WebView, the requirements are different.

The important questions become:

- How does the application communicate with the native environment?
- How are authentication and session state handled?
- Can business features evolve independently?
- How do we handle navigation between different flows?
- How do we prevent changes in one service from affecting another?

A smaller React-based foundation can be a reasonable answer to these requirements.

Not because React is inherently better than Next.js, but because the architectural requirements are different.

## Business boundaries matter more than folder structures

It's easy to spend hours discussing whether a directory should be called `features`, `modules`, or `domains`.

Those discussions aren't necessarily useless, but naming a folder doesn't create a meaningful architectural boundary.

A module should represent something that makes sense from a business perspective.

An international transfer flow and a card-management flow may share UI components and infrastructure, but their business logic should not be tightly coupled.

When a feature changes, the ideal outcome is that unrelated features don't need to know about it.

## Shared infrastructure is different from shared business logic

There are things multiple modules genuinely need to share:

- UI components.
- Authentication infrastructure.
- Networking utilities.
- Common platform integrations.
- Error-handling conventions.

Business logic is different.

Two features having similar-looking functions doesn't necessarily mean those functions should be merged into a shared abstraction.

Sometimes duplication is cheaper than coupling unrelated requirements together.

I've become much more comfortable with that trade-off over time.

## The WebView is part of the architecture

Developing inside a WebView also means dealing with constraints that traditional browser-based applications don't always encounter.

Native integrations, redirects, authentication, and browser-specific behavior can all influence frontend decisions.

A feature that works perfectly in a desktop browser might behave differently when embedded inside a mobile application.

The execution environment isn't just a deployment detail.

It's part of the system you're designing.

## What I took away from it

I still enjoy working with modern frameworks and exploring new architectural patterns.

But I've become less interested in choosing technologies based on how impressive they look on paper.

I care more about whether the architecture makes everyday development predictable.

Can someone understand a module without understanding the entire application?

Can we change a business flow without accidentally breaking another one?

Can we remove a feature without performing surgery on half the codebase?

Those questions are considerably more interesting to me than another framework comparison.

Good architecture isn't about maximizing the number of patterns in a project.

It's about making the next change easier.
