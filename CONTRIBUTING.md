# Contributing

Thanks for improving this independent Angular interview library.

1. Look at [INDEX.md](INDEX.md) before suggesting new material.
2. State the specific Angular version, topic and difficulty.
3. Use original wording and example code; link official sources. Do not copy third-party Q&A, personal data or paid content.
4. Each question should teach a genuinely distinct concept, trade-off, scenario or debugging skill.
5. For an existing answer, retain its ID and anchor. Propose new chapter ranges rather than renumbering existing links.
6. Compile and run provided exercises with `npm ci && npm test`, and update the validator's intended counts when adding an approved chapter.
7. Describe what was tested and what remains unverified. Do not claim browser, SSR or production tests from a logic-only test.

Submit a pull request with the question ID and rationale. Original contributions use the repository's MIT (code) / CC BY 4.0 (prose) terms.

After modifying question chapters, run `npm run questions` to regenerate the complete same-page README, then run `npm test`.
