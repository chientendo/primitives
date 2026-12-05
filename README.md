# PRIMITIVES · machine loop

Prototype, step 1 of PRIMITIVES (TNB3, Truly New Bauhaus). Three AI agents
answer a prompt with circles, squares and triangles on an A3 portrait canvas.

- **Ideator** (divergent) thinks in short lines, finds five approaches and
  chooses one.
- **Maker** (convergent) turns it into a composition of black and white shapes.
- **Critic** sees only the rendered image and the prompt, and scores it.

All three share one board. In each round the Ideator and the Maker read it at
the same time: the Ideator declares the work done, posts a note, switches the
concept or passes; the Maker draws or asks. The Critic judges every drawing
blind and posts its critique. There is no attempt
limit and no score threshold; a run can also be stopped by hand.

## Run

```sh
cd "/Volumes/KD HTW/BK30 Hauptprojekt 01 – Truly New Bauhaus/primitive"
python3 -m http.server 8080
```

Or double-click `start.command` in Finder: it starts the same server and
opens the page. Close its Terminal window to stop the server.

Open <http://localhost:8080>. All three agents use a local model through Ollama
by default: `ollama pull qwen3-vl:8b-instruct`. An Anthropic API key can be
added under Settings; it stays in this browser's `localStorage`.

Self-check: <http://localhost:8080/#selfcheck>

`AGENTS.md` is the full documentation: the loop, the composition format, the
model config, the vocabulary and the decisions behind them.

## Font

Space Grotesk is bundled in `assets/` under the SIL Open Font License
(`assets/OFL.txt`).
