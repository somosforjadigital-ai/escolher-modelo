# escolher-modelo — model triage for Claude Code

**English** · [Português](README.pt-BR.md)

A [Claude Code](https://claude.com/claude-code) plugin that checks, before every request, whether the session's model fits the task. If it fits, it says nothing and gets to work. It only speaks up when the model is wrong:

- **Model too weak for the task** (Sonnet on a diagnosis, Haiku on a decision): tells you which model to use, shows the `/model` command and waits until you switch or reply "go on".
- **Model more expensive than the task needs** (Opus classifying 200 messages): doesn't stop. It hands the repetitive part to a Haiku or Sonnet subagent, says so in one line and checks the result.
- **The same thing keeps failing:** climbs one step at a time. First reproduce the bug, then raise the effort level, and only then switch models.
- **Chat, questions, small tweaks, continuing work:** never. Switching models mid-session drops the prompt cache and costs more than it saves.

The rules are written in Portuguese; warnings always come out in the language you're writing in.

## Profiles

| Model | Role |
|---|---|
| Haiku | Volume and repetition: classify, sort, extract, summarize many short items |
| Sonnet | The map is already drawn: approved plan, bug already located, full spec |
| Opus | The default: plan, decide, diagnose, multi-part code, migrations |
| Fable | The boss fight: what Opus at high effort already tried and couldn't solve |

The price table in `SKILL.md` was checked on Nov 11, 2026 and is valid for 60 days. Once it expires, the skill re-checks before quoting any price.

## Install

### As a plugin (recommended)

In Claude Code:

```
/plugin marketplace add somosforjadigital-ai/escolher-modelo
/plugin install escolher-modelo@escolher-modelo
```

The hook is enabled automatically. Requires `node` on your PATH.

### By hand

1. Copy `skills/escolher-modelo/` to `~/.claude/skills/escolher-modelo/`.
2. Copy `hooks/lembrete.js` into the same folder.
3. Add to `~/.claude/settings.json` (use your real path):

```json
"hooks": {
  "UserPromptSubmit": [
    { "hooks": [ { "type": "command", "command": "node /path/to/.claude/skills/escolher-modelo/lembrete.js" } ] }
  ]
}
```

## How it works

- `hooks/lembrete.js` runs on every message (`UserPromptSubmit` hook) and injects a short reminder into Claude's context. You don't see it. Short confirmations ("ok", "go on") are skipped.
- `skills/escolher-modelo/SKILL.md` holds the full rules, which Claude reads for the hard cases: repeated failure, a model it doesn't know, an explicit Fable request, or a warning that quotes prices.
- `skills/escolher-modelo/testes.md` and `gabarito.md` are a 19-case test battery with the expected answer per model, used to calibrate the rules. Re-run it whenever a rule changes.

The reminder never blocks anything, never changes your request and sends no data anywhere: it only prints text.

## Limits

- Model names (Haiku 5.5, Sonnet 5.5, Opus 5.5, Fable 5.2) are those of November 2026. With a new model, the skill says once that its table needs updating and won't recommend switching until it is.
- The call is made by Claude reading the rules, not by a classifier. It gets it wrong sometimes; the test battery exists to measure that.

## Contributing

Issues and pull requests are welcome, especially new test cases (`testes.md` + `gabarito.md`), results from running the battery on your model, and table updates when new models ship. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE)
