# Tag conventions

## The whole list

I use 9 tags. They're earned, not aspirational.

| Tag | Meaning | Created by |
|---|---|---|
| `daily` | Daily journal entries | `daily-note.md` |
| `weekly-review` | Friday reviews | `weekly-review.md` |
| `meeting` | Meeting notes | `meeting-note.md` |
| `book` | One per book I read | `book-note.md` |
| `project` | Long-running projects | `project-page.md` |
| `idea` | Captured ideas | `idea.md` |
| `triage` | Needs review (auto-removed on triage) | `idea.md` |
| `evergreen` | Note I expect to come back to often | manual |
| `archive` | Note kept for posterity, not actively maintained | manual |

## Why this small a set

Tags compete with each other for the "what is this?" attention. With 50 tags, I'd have to think about which tag(s) to apply. With 9, I usually know.

Folders carry the rest of the structure (one folder per project, one folder per year for journal, etc.). Tags are for cross-cutting filters that folders can't express.

## Anti-patterns I avoid

- **Nested tags** (`#project/active`, `#project/done`). I tried this; it added friction without payoff. Now I use a frontmatter `status:` field on project pages.
- **Sentiment tags** (`#good`, `#bad`, `#interesting`). I'm bad at applying these consistently and they age poorly.
- **Per-person tags** for meeting attendees. I link to `[[Person Name]]` pages instead — backlinks handle the cross-reference for free.
