---
tags: [book]
created: <% tp.file.creation_date() %>
title: <% await tp.system.prompt("Book title") %>
author: <% await tp.system.prompt("Author") %>
year: <% await tp.system.prompt("Year published (or blank)") %>
status: in-progress
rating:
---

# <% tp.frontmatter["title"] %>

> One-line summary in my own words. Don't write this until I finish the book.

## Why I picked it up

## Key ideas

-

## Quotes worth keeping

> "..." — page X

## What changed for me

*If nothing changed, that's also a real answer.*

## Related

- [[]]
