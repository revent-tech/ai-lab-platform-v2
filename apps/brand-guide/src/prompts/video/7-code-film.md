---
title: Film built in code
use: For a coding agent: 3D scenes and type rendered frame by frame.
tool: Claude Code or another coding agent, in a copy of the project folder
---

Build a {{Length | 40-second}} film, 1920 × 1080 at 60 fps, as a web project that renders to MP4.

Subject: {{Subject | the launch offer for Revent Max}}
Script and timing: {{Script | paste the timed script here}}

# Look
{{visual}}
- The 3D forms follow docs/brand-kit/v2.2/Source/build-forms.py. Rebuild that geometry; do not approximate it.
- Headlines in Manrope and body in DM Sans, from docs/brand-kit/v2.2/Fonts. Colors only from docs/brand-kit/v2.2/Source/brand-tokens.json.
- The logo is the original SVG from docs/brand-kit/v2.2/Identity: never redrawn, recolored, tilted or animated.

# How to build it

- three.js for the scenes, with an HTML layer above for the type.
- Every frame is a pure function of time: no timers and no unseeded randomness, so any second can be rendered again on its own.
- One file for each group of scenes. Shared easing, stage and forms in their own files.
- A script that captures frames in headless Chrome and encodes with ffmpeg: H.264, BT.709, CRF 16, AAC 256 kbps. Also a lighter web copy and a cover image.

# While working

- First show me one still for each scene in a single contact sheet, and wait for my approval.
- Then render and look at frames from every scene. Check for cut-off words, objects that overlap text, and words shown for less than a second.
- Keep all words inside 6% at the top, 8% at the bottom and 5% at the sides.
