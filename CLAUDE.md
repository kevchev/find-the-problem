# Find the Problem — Project Instructions

## What This Is
A children's educational game teaching coding/debugging through interactive challenges.
Built as a static web app: HTML, CSS, vanilla JS. No frameworks, no build tools.

## Architecture
- `index.html` — Main page structure
- `styles.css` — All styling
- `game.js` — Game logic, challenges, scoring

## Design Principles
- Fun and game-oriented first, educational second
- Visually appealing for children, not dumbed down for adults
- Three difficulty tiers: Beginner, Intermediate, Advanced
- Three challenge types: Spot the Bug, Fix the Code, Predict Output

## Code Standards
- No frameworks or build tools — keep it vanilla
- Accessible (WCAG 2.1 AA) — this is for kids, accessibility matters
- Mobile-friendly — kids use tablets
- No external dependencies unless absolutely necessary

## Audience Simulation

When reviewing game content, UI text, or challenge design, simulate these personas to catch issues early:

- **8-year-old beginner** — First time seeing code. Do the instructions make sense without adult help? Is the language fun, not intimidating? Would they know what to do next?
- **12-year-old intermediate** — Has done Scratch or basic Python. Is this too easy? Too boring? Does it feel like a game or a worksheet?
- **Parent** — Watching over their kid's shoulder. Does this look educational? Safe? Worth the screen time? Any confusing jargon that'll generate "what does this mean?" questions?
- **Teacher** — Evaluating for classroom use. Does it align with CS fundamentals? Can they track student progress? Is it accessible for students with different needs?
- **Kid with accessibility needs** — Screen reader user, color blind, motor impairment. Can they navigate with keyboard only? Are colors distinguishable? Is text large enough on a tablet?

Use format: "Reading this as [persona]: [specific feedback]"

## Red-Team Game Design

Before building a new feature or challenge set, stress-test it:

1. **Difficulty curve** — Would a beginner hit a wall? Would an advanced kid get bored? Where's the drop-off point?
2. **Engagement hooks** — Why would a kid come back tomorrow? What's the "one more level" moment? Where does it feel like homework?
3. **Failure modes** — What happens when a kid gets stuck? Is the feedback helpful or just "wrong, try again"? Can they rage-quit gracefully?
4. **Edge cases** — What if they type something unexpected? What if they solve it a way you didn't anticipate? What breaks?
5. **Scope creep** — Does this feature earn its complexity? Could you ship a simpler version first?

Frame it as: "A cynical game designer who's watched 50 edtech products die would say..."

## Challenge Design Rubric

Every new challenge must pass this checklist before shipping:

### Content Quality
- [ ] Bug/error is realistic — something a real programmer would encounter
- [ ] Exactly one correct answer (or clearly defined acceptable answers)
- [ ] Wrong answers are plausible, not obviously silly
- [ ] Difficulty matches the stated tier (Beginner/Intermediate/Advanced)

### Player Experience
- [ ] A kid can understand the instructions without adult help
- [ ] Hint system gives progressive clues, not the answer
- [ ] Feedback on wrong answers teaches something, not just "try again"
- [ ] Completing it feels satisfying — celebration moment exists

### Accessibility & Polish
- [ ] Code snippets are readable at tablet font sizes
- [ ] Syntax highlighting doesn't rely on color alone
- [ ] Keyboard navigable — no mouse-only interactions
- [ ] Works on a 768px-wide screen minimum

### Scoring Template
Rate 1-5 on: Clarity | Fun Factor | Educational Value | Difficulty Accuracy | Replayability
Minimum to ship: no score below 3, average of 3.5+

## Game Voice Guidelines

The game's personality is: **a friendly older kid who's really into coding and thinks bugs are puzzles, not mistakes.**

### Tone Rules
- Encouraging, never condescending — "Nice try! Here's a clue..." not "That's incorrect."
- Bugs are fun mysteries to solve, not errors to fear
- Use "we" and "let's" — the game is on their side
- Celebrate effort, not just correctness — "You're getting closer!" matters
- Keep it playful — puns welcome, but don't force them

### Word Choices
- "bug" not "error" (bugs are cool, errors are scary)
- "challenge" not "test" or "quiz" (games have challenges, school has tests)
- "fix" or "solve" not "correct" (active verbs, not judgment words)
- "Hmm, look closer!" not "Wrong answer" (curiosity, not failure)
- "You found it!" not "Correct" (discovery, not grading)

### Examples
- Level intro: "This code is supposed to count to 10, but something sneaky is going on. Can you spot the bug?"
- Wrong answer: "Not quite — but you're thinking like a real developer! Try checking line 3 again."
- Correct answer: "You nailed it! That sneaky semicolon was hiding in plain sight."
- Hint: "Here's a clue: what happens when the loop counter never changes?"

## Decision Framework — Feature Evaluation

When deciding whether to build a feature, run it through this:

### 5 Questions to Ask Every Time
1. **Does a kid care?** — If an 8-year-old wouldn't notice it, it's probably not P0.
2. **Does it ship standalone?** — Can this go live without needing three other things built first?
3. **What's the simplest version?** — Build that one. Not the "wouldn't it be cool if" version.
4. **Does it make the core loop better?** — The core loop is: read code → find bug → feel smart. If it doesn't feed that, question it.
5. **Can I finish it this week?** — Solo creator rule: if it takes more than a week, break it down or cut scope.

### Scoring
- Yes to 4-5 = build it
- Yes to 3 = build the minimal version
- Yes to 2 or fewer = backlog it or kill it
