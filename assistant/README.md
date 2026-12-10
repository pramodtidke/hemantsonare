# Assistant

- `KNOWLEDGE.md`: the detailed knowledge document, persona rules, single-word triggers and demo questions.
- `../js/data/assistant-kb.js`: the same facts as data for the built-in engine (no server, works offline).
- `../js/assistant.js`: matching, typo tolerance, follow-ups, small talk, chat UI.
- `../css/18-assistant.css`: styles.
- `worker.js`: optional hosted-model proxy. Without it the built-in engine answers everything.

Update a fact: edit `KNOWLEDGE.md` and the matching entry in `assistant-kb.js`. Add a topic: add an object to `entries` (keywords `k`, whole-query triggers `x`, answers `a`, bullets `b`, links `l`, follow-up chips `f`).
Test in a browser console: `sonareAsk("awards")`.
