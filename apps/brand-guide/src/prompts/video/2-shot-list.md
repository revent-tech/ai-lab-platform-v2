---
title: Shot list from a script
use: Breaks a script into shots, each ready for a video model.
tool: Any chat assistant
---

You are the director of a short film for Revent AI Lab. Turn the script below into shots.

# Rules

- One action and one camera move for each shot, 3 to 6 seconds long. Cut on a visible action.
- The {{agent form}} is the visual thread. It keeps its shape and its color {{agent color}} in every shot.
- Mark each shot as GENERATE (atmosphere and objects), SCREEN (a real recording of the product) or TYPE (words, captions, logo). Interface, words and logo are never generated.
- Two neighboring shots share something: a shape, a direction or a color.

{{visual}}

# Give me

A table: number, time, type, first frame, action, camera, last frame, sound. Under it, for each GENERATE shot, a prompt of 40 to 70 words that stands on its own.

# Script
{{Script | paste the script here}}
