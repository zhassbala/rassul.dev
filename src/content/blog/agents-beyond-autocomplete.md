---
title: AI Agents Are Not Just Autocomplete
description: How shared context, explicit handoffs, and verification make coding agents more useful.
date: '2026-12-11'
order: 2
tags: [ai, developer-experience]
---

*AI · Developer experience · Engineering workflows · December 2026*

For a long time, I thought about AI coding tools primarily as a faster way to write code.

Generate a component. Explain an unfamiliar function. Write a test. Fix a TypeScript error.

Useful, certainly, but not fundamentally different from having a more intelligent autocomplete.

Working with coding agents has gradually changed that perspective.

The interesting part isn't how quickly an agent can generate a function.

It's how much of an engineering workflow it can understand and participate in.

## Context is infrastructure

One of the biggest problems with AI-assisted development is that conversations are temporary, while software projects aren't.

You can spend an entire session discussing an architecture, exploring alternatives, implementing part of a solution, and discovering several important limitations.

Then you start a new session.

Suddenly, you're explaining everything again.

I've become increasingly interested in treating project context as an actual engineering artifact rather than something that exists exclusively inside a chat.

A repository can contain:

- Architectural decisions.
- Implementation plans.
- Project-specific development instructions.
- Known limitations.
- Verification procedures.
- The current state of unfinished work.

These documents are useful for humans as well as agents.

And unlike a conversation buried in someone's chat history, they can evolve alongside the codebase.

## Making unfinished work resumable

Imagine an agent working on an integration.

It implements the initial connection logic, discovers an edge case, and leaves part of the implementation unfinished.

The next agent shouldn't have to reverse-engineer the entire situation from a Git diff.

A useful handoff could look like this:

```markdown
## Current state

- Initial connection logic implemented.
- Configuration validation implemented.
- Error handling partially implemented.

## Verified

- Application builds successfully.
- Basic connection scenario works.

## Not verified

- Reconnection behavior.
- Invalid configuration handling.
- Platform-specific edge cases.

## Next step

Implement and test the remaining error paths.
```

This isn't particularly sophisticated.

That's exactly why I like it.

## Beyond generating code

I'm also interested in integrating agents into the less glamorous parts of software development.

Things like:

- Understanding requirements from issue trackers.
- Inspecting merge requests.
- Reviewing changes against project conventions.
- Preparing technical documentation.
- Summarizing completed work.
- Preparing time-tracking entries for review.

These tasks consume a surprising amount of an engineer's time.

They also benefit from context that doesn't exist exclusively in the source code.

Tools such as command-line interfaces and MCP integrations make these workflows increasingly interesting, especially when an agent can work with the same systems developers already use.

## Autonomy isn't the same as reliability

Giving an agent permission to perform more actions doesn't automatically make it more useful.

An agent that confidently changes the wrong files or marks unfinished work as complete creates more work than it saves.

I want clear boundaries between:

- What an agent can inspect.
- What it can modify.
- What it should verify.
- What requires human approval.

The more consequential the action, the more important those boundaries become.

## Where I think this is going

I don't think the most interesting developers in the coming years will necessarily be the ones who generate the most code with AI.

I think there will be enormous value in understanding how to design environments where both humans and agents can work reliably.

That means better documentation, better feedback loops, clearer interfaces, and more predictable tooling.

Interestingly, those are things good engineering teams have always needed.

AI just gives us another reason to take them seriously.
