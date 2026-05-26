---
tags: [meeting]
created: <% tp.file.creation_date() %>
attendees: []
project: 
---

# <% tp.date.now("YYYY-MM-DD") %> — <% await tp.system.prompt("Meeting title") %>

**Attendees**: <% await tp.system.prompt("Attendees (comma-separated)") %>
**Project**: [[<% await tp.system.prompt("Project page (or blank)") %>]]

## Agenda

-

## Notes

-

## Decisions

-

## Action items

- [ ] 
