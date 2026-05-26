# obsidian-templates

A small, opinionated template pack for [Obsidian](https://obsidian.md). Built around the [Templater](https://silentvoid13.github.io/Templater/) plugin and used in my personal knowledge vault.

## What's in here

| Template | Purpose | Hotkey |
|---|---|---|
| `daily-note.md` | Daily journal with carry-over and quick-capture sections | `Ctrl+T D` |
| `weekly-review.md` | Friday review template | `Ctrl+T W` |
| `meeting-note.md` | Captured during meetings | `Ctrl+T M` |
| `book-note.md` | Reading log entry per book | `Ctrl+T B` |
| `project-page.md` | Long-running projects | `Ctrl+T P` |
| `idea.md` | Captured stray ideas, easy to triage later | `Ctrl+T I` |

## Install

1. Clone this repo somewhere outside your vault
2. Symlink each template into `<vault>/Templates/`
3. In Obsidian Templater settings, set "Template folder location" to `Templates/`
4. Optional: bind the hotkeys above in Settings → Hotkeys

## Why I built this

I bounced off Obsidian three times before finding the right template style. The pattern:
- **Daily template** with persistent capture sections, not blank
- **Templates as starting points**, not rigid forms
- **Few templates, used heavily** beats many templates used rarely

See [philosophy.md](./docs/philosophy.md).

## Docs

- [Philosophy](./docs/philosophy.md)
- [Templater snippets](./docs/templater-snippets.md)
- [Tag conventions](./docs/tag-conventions.md)
