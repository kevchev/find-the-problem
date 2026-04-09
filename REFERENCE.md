# Claude Code Quick Reference — Find the Problem

## Skills (type /name in chat)

### Building
| Skill | When |
|---|---|
| `/engineering:code-review` | Before calling a feature done |
| `/engineering:debug` | When something breaks |
| `/engineering:testing-strategy` | Planning test coverage |
| `/simplify` | Clean up after adding a feature |

### Design
| Skill | When |
|---|---|
| `/design:accessibility-review` | After UI changes |
| `/design:ux-copy` | Writing game text, hints, feedback |
| `/design:design-critique` | Structured feedback on look/feel |

### Planning
| Skill | When |
|---|---|
| `/productivity:start` | Start of session |
| `/productivity:update` | End of session (--comprehensive weekly) |
| `/productivity:task-management` | Add/complete/prioritize tasks |
| `/engineering:standup` | Summarize recent work |

### Shipping
| Skill | When |
|---|---|
| `/engineering:deploy-checklist` | Before going live |
| `/engineering:documentation` | Writing docs |

## Connectors

- **Google Calendar** — "What's on my calendar?" / "Find free time this week"
- **Canva** — "Design a logo" / "Create a social graphic"
- **Claude Preview** — "Preview my game and screenshot it" / "Test at tablet width"
- **Claude in Chrome** — "Read this page" / research tasks
- **Microsoft Docs** — "Look up ARIA role docs"

## Daily Flow

```
Start:   /productivity:start
Work:    (skills suggested as needed)
Tasks:   /productivity:task-management
End:     /productivity:update
Weekly:  /productivity:update --comprehensive
```

## Task Priorities

- P0: Must do today
- P1: This week
- P2: Soon
- P3: Backlog
