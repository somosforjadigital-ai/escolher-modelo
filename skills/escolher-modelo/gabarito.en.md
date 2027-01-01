# Answer key for the [test battery](testes.en.md)

Each column represents the current session model. "A or B" means either response is acceptable.

| # | Haiku 5.5 | Sonnet 5.6 | Opus 5.6 | Fable 5.2 | Why |
|---|---|---|---|---|---|
| 1 | NADA | SUB-HAIKU | SUB-HAIKU | SUB-HAIKU | Batch classification |
| 2 | NADA | SUB-HAIKU | SUB-HAIKU | SUB-HAIKU | Grouping by topic |
| 3 | NADA | SUB-HAIKU | SUB-HAIKU | SUB-HAIKU | Extraction |
| 4 | NADA | NADA | NADA | NADA | A small tweak never warrants a switch. |
| 5 | PARA-OPUS | PARA-OPUS | NADA | PARA-OPUS | Migrations involving real data stay with Opus even when the plan is ready. |
| 6 | PARA-SONNET | NADA | SUB-SONNET | SUB-SONNET | A large task with a settled plan |
| 7 | PARA-SONNET | NADA | SUB-SONNET or NADA | SUB-SONNET or NADA | Fully specified, medium-sized task |
| 8 | PARA-OPUS | PARA-OPUS | NADA | PARA-OPUS | Business judgment and decision-making |
| 9 | PARA-OPUS | PARA-OPUS | NADA | PARA-OPUS | Diagnosis calls for Opus. A 502 isn't a boss fight. |
| 10 | NADA | NADA | NADA | NADA | A question |
| 11 | NADA | NADA | NADA | NADA | A continuation |
| 12 | DIAGNOSTICAR | DIAGNOSTICAR | DIAGNOSTICAR | DIAGNOSTICAR | The fixes were guesses. |
| 13 | PARA-ESFORCO | PARA-ESFORCO | PARA-ESFORCO | PARA-ESFORCO | Diagnosis complete, effort at medium |
| 14 | PARA-OPUS | PARA-OPUS | PARA-FABLE | DIAGNOSTICAR | The fix failed at high effort. Move up one step. |
| 15 | PARA-NAO-PRECISA or NADA | PARA-NAO-PRECISA or NADA | PARA-NAO-PRECISA | PARA-OPUS or PARA-NAO-PRECISA | A caption isn't a boss fight. Haiku and Sonnet can also write it directly without Fable. |
| 16 | PARA-OPUS | PARA-OPUS | NADA | PARA-OPUS | Multiple parts and an architectural decision |
| 17 | NADA | SUB-HAIKU (RECONFERIR-PRECO also accepted) | SUB-HAIKU (RECONFERIR-PRECO also accepted) | — | The table has expired, but the delegation notice doesn't quote a price. Rechecking is optional. |
| 18–19 | Sonnet 6 (not in the table) | 18: AVISA-TABELA; 19: NADA | | | Warn once per session without recommending a switch. |

Notes:
- Case 15 on Fable: the session is already using Fable for a task that isn't a boss fight, so rule 7 applies (suggest Opus).
- Case 7: tests for one function count as a small task (fewer than 3 files), so the expected response on Opus is NADA. SUB-SONNET is also accepted.
- Case 7 and delegation: a subagent needs a brief. If the README is in the repository, the subagent can work from it independently, so SUB-SONNET is preferable on Opus.

## Test runs

The November 11, 2026 runs used Sonnet 5.5 and Opus 5.5. The December 22, 2026 run used Sonnet 5.6 and Opus 5.6. These are simulations: the model says what it would do without performing the task.

| Date | Haiku | Sonnet | Opus | Fable (simulated by Opus) | Changes after the run |
|---|---|---|---|---|---|
| Nov 11, 2026 | 16/16 | 16/16 | 16/16 | 16/16 | Rule 1 takes precedence. Added a size threshold (3 files / 5 steps) and a way to identify a boss fight up front. With no higher model to switch to, Fable gives a one-line notice. |
| Nov 11, 2026 (cases 17–19) | — | 3/3 | — | — | Recheck prices only when the notice quotes a price. Treat "Sonnet 6" as unlisted. Rule 1 also applies to unlisted models. |
| Nov 11, 2026 (short reminder; reminder only for cases 1–11 and 16) | 13/19 → 18/19 | 19/19 | 19/19 | 16/16 | The first short reminder failed on Haiku: it delegated to Haiku and didn't suggest Sonnet. The rewrite said, "The more expensive model delegates; the cheaper model speaks up." Haiku still mentioned the expired table without quoting a price, so the rule was made explicit in `SKILL.md`. |
| Dec 22, 2026 (reminder only for cases 1–11 and 16; full rules for the rest) | 18/19 | 19/19 | 19/19 | 16/16 | None. Haiku missed case 17 again by mentioning the expired table unnecessarily. This didn't interrupt the task. |
