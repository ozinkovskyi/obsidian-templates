# Templater snippets

## Most-used patterns

### Date in YAML frontmatter

```
created: <% tp.file.creation_date() %>
```

Use `tp.file.creation_date()` (the file's actual creation), not `tp.date.now()` (the moment the template renders). They differ if you re-render a template into an existing file.

### Prompted input

```
title: <% await tp.system.prompt("Book title") %>
```

Always `await`. Without it, you get `[object Promise]` literally in the file. Took me embarrassingly long to figure out.

### Conditional based on day of week

```
<%* if (tp.date.now("dddd") === "Friday") { tR += "Weekly review reminder!\n"; } -%>
```

Note the `<%*` (no output) and the `-%>` (suppress trailing newline). The `tR +=` pattern is how you emit text from a `<%*` block.

### Pulling content from another file

```
<%* const note = tp.file.find_tfile("Path/To/Note"); const content = await app.vault.read(note); tR += content; -%>
```

Used in `daily-note.md` for the "carry over from yesterday" section.

## What NOT to do

- Don't nest more than 2 levels of `<%* %>` logic. If your template has branching logic, write a snippet under `snippets/` and call it.
- Don't put unsanitized prompted input into headings (anchors break). If you must, run it through `replace(/[^a-z0-9-]/gi, "-")`.

## Linked-mode warning

If you put the `idea.md` template behind a hotkey, make sure the hotkey doesn't conflict with Obsidian's built-in `Ctrl+T I` (insert italic). I rebound to `Ctrl+Alt+I`.
