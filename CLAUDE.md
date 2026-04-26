# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Next.js 15 + TypeScript + Tailwind CSS — LexCorp demo site generated from Figma wireframes.

## Commands

```bash
npm run dev      # Start dev server (localhost:3000)
npm run build    # Production build
npm run lint     # ESLint
```

## Architecture

- `app/` — App Router (Next.js 13+). Each folder with `page.tsx` is a route.
- `app/layout.tsx` — Root layout wrapping all pages.
- `app/globals.css` — Global styles and Tailwind imports.
- `public/` — Static assets served at root.

## Figma MCP

The official Figma MCP server (`figma-developer-mcp`) is configured globally in `~/.claude/settings.json`. Paste any Figma URL into the chat to get design context, screenshots, and generated code adapted to this stack (Next.js + Tailwind).
