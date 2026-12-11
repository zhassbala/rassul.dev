---
title: Things I Wish I Knew About Nuxt Caching
description: What caching server-rendered pages at Kursiv taught me about invalidation and repeat page loads.
date: '2026-12-11'
order: 3
tags: [nuxt, vue, performance]
---

*Nuxt · Performance · Caching · December 2026*

One of the more interesting performance problems I worked on at Kursiv involved caching server-rendered pages in Nuxt 3.

News websites have an unusual combination of requirements.

Content needs to be discoverable by search engines, pages need to load quickly, and published articles can change after they have already been visited.

Simply generating everything at build time isn't always practical.

Rendering every request from scratch isn't particularly attractive either.

I wanted something in between.

## Looking beyond the default rendering strategy

At the time, I was familiar with Next.js and its incremental static regeneration approach.

The idea that interested me was straightforward:

Generate a page when necessary, reuse the generated result for subsequent requests, and regenerate it when the underlying content changes.

I wanted similar behavior in our Nuxt application, adapted to the publishing workflow.

Nuxt's server infrastructure and the Unstorage Storage API provided the building blocks for implementing that behavior.

## The basic idea

Conceptually, the caching layer works like this:

1. A request arrives for a page.
2. The application checks for a cached HTML response.
3. If the response exists, it can be reused.
4. Otherwise, the page is rendered and the result is stored.
5. Subsequent requests can use the stored result.
6. When content changes, a dedicated regeneration mechanism refreshes the cached page.

The important part is that regeneration can be tied to actual content changes rather than relying exclusively on a periodic expiration strategy.

For a publishing platform, that gives you more control over when cached content should be refreshed.

## Caching is easy. Invalidation is not.

Returning a previously stored HTML response is relatively straightforward.

Deciding when that response is no longer valid is the more interesting problem.

A news article can be edited after publication. Metadata can change. Related content can be updated.

Caching introduces another question into every content update:

Which previously generated responses are now stale?

This is where caching stops being a purely technical optimization and becomes part of the application's overall architecture.

## Cache keys deserve attention

A caching strategy is only as reliable as its understanding of what makes two responses equivalent.

A URL might look like an obvious cache key, but applications can have additional dimensions that affect the rendered response.

Language, query parameters, content variants, and request-specific state are all potential considerations.

A cache key that is too specific reduces the usefulness of the cache.

A cache key that isn't specific enough risks returning the wrong content.

It's important to understand the application before deciding what can safely be shared between requests.

## Measuring the results

The custom caching mechanism significantly improved subsequent page loads.

In the measurements I reported for the project, repeat page loads improved by approximately 60–90%, depending on the case.

This wasn't a claim that every page became 90% faster under every condition.

The improvement came specifically from avoiding unnecessary work for subsequent requests where a generated response could be reused.

That distinction is important when discussing performance metrics.

## What I'd consider when implementing it again

If I were designing a similar caching layer today, I'd pay particular attention to:

- Cache hit and miss observability.
- Concurrent requests for uncached pages.
- Regeneration failures.
- Cache-key normalization.
- Content dependencies.
- Storage behavior across multiple application instances.
- Ensuring personalized responses are never incorrectly shared.

These are the kinds of problems that become more important as an application grows.

A cache that works beautifully in development can behave very differently under real traffic.

## The takeaway

I still think this was one of the more satisfying problems I worked on at Kursiv.

Not because it involved a particularly exotic technology, but because it demonstrated how much performance can improve when you eliminate work instead of merely making that work faster.

Sometimes the best optimization is not doing the same thing twice.
