---
title: Landing page
use: Designs a new page in the landing's own style.
tool: Claude Code or another coding agent, in this repository
---

Design and build a page in apps/landing: {{Page | a page about approvals}}.

- Visitor and where they come from: {{Visitor | an operations lead, from a LinkedIn post}}
- What they should understand: {{Message | nothing goes out until a person says so}}
- Next step: {{Next step | start with one agent}}

Read AGENTS.md first, then look at two existing pages in the browser, and match their type sizes, spacing and rhythm.

- Order the page by the questions the visitor has. Each section answers one of them.
- Show the product doing the work instead of describing it. Use real interface pieces, not icon cards in rows of three.
- Each agent appears only with its own artwork and color.
- English and Arabic together, with the same keys in both locale files. Write the Arabic fresh.
- Static HTML, and React islands only for the parts that respond to people.
- No invented numbers, logos or quotes. Where a fact is missing, tell me.

Check it at 375 px and on desktop, in light, dark and Arabic. Then run the checks in AGENTS.md.
