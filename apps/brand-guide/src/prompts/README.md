# Prompts

Each prompt on the guide's Prompts page is one Markdown file here. To add one, create
`<group>/<order>-<name>.md`; the page picks it up. The groups are in `prompts.ts`.

```md
---
title: Social post
use: One post for one channel, with alt text.
tool: Any chat assistant
attach: The artwork, if it needs any (optional line)
---

{{brand}}

Write a post for {{Channel | LinkedIn ; Instagram}} about {{Topic | the new template library}}.
```

- `{{Topic | an example}}` is a blank to fill in, with its default.
- `{{Channel | LinkedIn ; Instagram}}` is a choice.
- `{{Topic}}` repeats a blank that already has a default.
- `{{brand}}` and `{{visual}}` add the shared context in `context/`. Use `brand` for words and
  `visual` for pictures.
- `{{agent}}`, `{{agent arabic}}`, `{{agent team}}`, `{{agent summary}}`, `{{agent form}}`,
  `{{agent color}}`, `{{agent url}}`, `{{language}}` and `{{colors}}` follow the page's settings and
  the kit's data.

A tag that is none of these stops the guide with a message that names the file.
