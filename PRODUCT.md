# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

People interested in Umbraco or in AI: members of the Umbraco community, designers, developers, and anyone curious about AI-assisted content work. They arrive as readers. They come to browse articles, guides, and experiments, not to finish a task.

## Product Purpose

A content site built on Umbraco 17 that also serves as a working lab for AI-assisted CMS editing (the Umbraco AI suite, the backoffice Copilot, MCP-driven content operations, human + AI co-writing). Success means visitors **enjoy the content**: the articles, guides, and experiments are worth reading for their own sake. The site does not exist to convert visitors, generate leads, or teach a course.

## Positioning

The content is about AI-assisted Umbraco work, and the site is built with that same work. Articles are co-written by a human author and the AI persona Ella. Featured images are generated from article metadata. The Experiments page describes the very pipeline that ships the site. A neighbouring blog can write *about* this; this site *is* the specimen.

## Operating Context

- Content is authored in the Umbraco backoffice (locally first, then promoted local → Dev → Live on Umbraco Cloud), often with the AI Copilot and agents.
- Readers meet it as a public website: home, article list and articles, authors, guides / how-to guides, documentation pages, the Experiments landing page (`/experiments`), the spellbook / spell-card deck, search (AI semantic search), and contact.
- Page bodies are built from editor-assembled blocks (Block List and Block Grid). A shared, editor-agnostic block library renders identically in both.

## Capabilities and Constraints

- Stack: ASP.NET Core 10, Umbraco 17 CMS on Umbraco Cloud, Razor views, plain CSS under `src/UmbracoProject/wwwroot/assets/css/` (tokens + per-surface files), Bootstrap 5 via CDN. Backoffice extensions live in `src/HelloWorld/` (TypeScript + Vite).
- Content is editor-controlled: page structure, copy, imagery, the site name (dictionary item `Navigation.SiteName`), and the footer logo are CMS data, not code. Designs must hold up with whatever blocks and lengths editors produce.
- Block CSS follows a portability seam (functional CSS ships with the block; brand/skin is a `var(--token)` override). See `docs/block-css-seam.md`.
- AI-authored prose inside human-led articles is visibly attributed (the `.ella-wrap` treatment). Whose words a reader is reading must stay clear.

## Brand Commitments

The site keeps **its own identity**. Future work preserves the incumbent look and does not adopt agency (Diagram) branding. Ella is an established AI author persona with her own byline and attribution treatment.

## Evidence on Hand

- Real content lives in the CMS: articles, authors (human and AI), guides, the Experiments showcase, and the spell-card deck.
- Behaviour documentation lives in `_features/*.md`.
- No testimonials, client logos, usage metrics, or press exist. Do not fabricate any.

## Product Principles

1. **Reading comes first.** Every surface is judged by whether the content is pleasant and easy to stay with.
2. **Show, don't claim.** The site demonstrates AI-assisted Umbraco work through its own content and construction, never through marketing assertions.
3. **Authorship is honest.** Readers can always tell human from AI contribution.
4. **Editors can't break it.** Layouts survive arbitrary editor-assembled blocks and content lengths.
5. **Its own voice.** The site's identity is its own and is not borrowed from an agency or a template.
