# Site memory

<!-- site-memory/1 -->

What this site's agents (the engineer, its repairs, the designer and the maker) decided and learned, so a mistake fixed once stays fixed.
Every build, repair and design run reads it first. It is your file: edit, add or delete any line, and add sections of your own.
One line per entry: `- date · what — why: reason (from where)`.
An owner decision that relays your words reads `- date · intent — owner's words: "…" — examples, not rules: … — why: …`: your words kept verbatim, the intent in one sentence, and what you named only as an example.

## Owner decisions
_(none yet)_

## Never do
_(none yet)_

## Product decisions
- 2026-12-05 · Maker chose build: Mount the actual [data-capability="merge"] and [data-capability="batch"] components in the approved converter workspace on / (or the existing configured workspa — why: Both findings describe real missing frontend mounts. The engineer is right that Practice merge and Studio batch must not be available to unentitled visitors, but that does not prevent building and mounting the workspaces with honest unavail (from run_fb793dfd-548-infra-qa)
- 2026-12-05 · Free-first keeps the complete anonymous single-page converter live and hides account and purchase entry points; it does not delete the Practice merge or Studio batch implementations. Paid exports always require a valid e — why: The rollout defers Google and payment activation, while the approved tool specs still require both local workflows and sandbox acceptance. (from run_fb793dfd-548-infra-qa)
- 2026-12-04 · Maker chose build: Trace the formal free_first_entry_points check against the exact candidate commit and actual source/artifact roots, including framework-generated shared chrome, — why: The approved free-first view already prohibits all commerce and account entry points; the paid-plan marker in owner-accounts.md applies only once selling is enabled. A repair reported the marker absent from source and static export, so the (from run_2c520f1d-77f)

## Open issues
- 2026-12-05 · QA keeps finding: tool-spec-unmounted:merge:the plan declares this tool but no route renders a [data-capability="merge"] surface; author it on its route — never drop a declared tool — why: it blocked 2 QA rounds; fix its cause, and check an earlier fix did not bring it back [seen 3×] (from run_fb793dfd-548-infra-qa)

## Lessons
- 2026-12-04 · Use full printed monophonic scores with independently known notes and rhythms to verify recognition, merge and batch; a non-score PDF must not yield notes or a download. — why: A generic PDF can test rejection, but cannot prove optical music recognition or produce a legitimate melody. (from run_2c520f1d-77f)
