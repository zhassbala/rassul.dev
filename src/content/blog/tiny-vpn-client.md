---
title: Making a Tiny VPN Client with Rust and Tauri
description: Designing a desktop VPN client around explicit connection states and a narrow native interface.
date: '2026-12-11'
order: 5
tags: [projects, rust]
---

*Rust · Tauri · macOS · December 2026*

I wanted a VPN client with a relatively modest set of requirements.

No advertisements. No account registration. No analytics. No unnecessary subscriptions.

Just open the application, choose a server, and connect.

That sounded simple enough.

Naturally, I decided to build one myself.

## Why VPN Gate?

VPN Gate is an academic project that provides access to publicly available VPN relay servers operated by volunteers.

What interested me was the possibility of building a more convenient client around an existing infrastructure rather than operating my own servers.

Of course, using volunteer-operated infrastructure comes with important limitations. Server availability, reliability, and trust are not equivalent to those of a carefully managed private network.

A convenient client doesn't magically solve those problems.

Still, I found the idea interesting enough to experiment with.

## Choosing the stack

I initially considered Flutter because I eventually wanted to support multiple platforms.

But after exploring the architecture, I became interested in Tauri.

The current direction is:

- Tauri 2 for the desktop application.
- React and TypeScript for the interface.
- Rust for native application logic.
- OpenVPN as a separate process.

As someone whose professional experience is primarily in frontend development, the combination is particularly appealing.

I can work with familiar frontend technologies while learning more about systems programming and operating-system integrations.

## Keeping responsibilities separate

One of the decisions I wanted to make early was separating the interface from the actual connection logic.

The React application shouldn't be responsible for managing sensitive connection internals or directly controlling arbitrary system processes.

Its responsibilities should remain relatively straightforward:

- Display available servers.
- Allow users to select a server.
- Request a connection or disconnection.
- Display the current connection state.
- Present understandable errors.

The native layer should handle the system-level work behind a narrow interface.

That separation makes the architecture easier to reason about and provides a better foundation for reviewing security-sensitive behavior.

## Connected isn't just a boolean

A VPN client initially looks like an application with two states:

Connected and disconnected.

But the actual lifecycle is more complicated.

```typescript
type ConnectionState =
  | 'disconnected'
  | 'connecting'
  | 'connected'
  | 'reconnecting'
  | 'failed';
```

A user interface needs to communicate these states without pretending that every connection attempt will succeed.

A server can disappear. Authentication can fail. Network conditions can change.

The application should reflect what actually happened rather than simply changing the color of a button.

## The uncomfortable part

Getting an initial connection working is satisfying.

It is also nowhere near enough to call something a reliable VPN client.

DNS behavior, IPv6 traffic, routing, reconnection, certificate validation, and platform-specific behavior all need careful verification.

I'm still experimenting with these aspects.

I don't want to market an application as private or secure based solely on the fact that a connection was established during development.

Security claims should follow evidence, not precede it.

## What's next?

My first target is macOS.

Eventually, I'd like to explore support for iOS, Android, Windows, and Linux.

I'm deliberately keeping the initial scope small because cross-platform VPN support is considerably more involved than building a cross-platform interface.

This project is an opportunity to explore a different side of software engineering.

And even if it takes longer than I initially expected, I think that's a perfectly good reason to keep building it.
