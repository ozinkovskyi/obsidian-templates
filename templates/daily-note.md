---
tags: [daily]
created: <% tp.file.creation_date() %>
---

# <% tp.date.now("YYYY-MM-DD, dddd") %>

## Today

<%* /* Pull over uncompleted tasks from yesterday */ -%>
<%* const yesterday = tp.date.yesterday("YYYY-MM-DD") -%>
<%* const yfile = tp.file.find_tfile(`Daily/${yesterday}`) -%>
<%* if (yfile) { const ycontent = await app.vault.read(yfile); const carryover = ycontent.split("\n").filter(l => l.match(/^- \[ \]/)).join("\n"); if (carryover) tR += "\n*Carried from yesterday:*\n" + carryover + "\n"; } -%>

## Quick capture

- 

## Notes

## Reflection

- What went well?
- What was hard?
- What did I learn?
