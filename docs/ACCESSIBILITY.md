# Accessibility review (WCAG 2.1 AA checklist)

Reviewed against the WCAG 2.1 AA quick reference. Scope: menu, level list, HUD, pause and result screens. The 3D scene itself is decorative (`aria-hidden`).

| Criterion | Status | Notes |
|---|---|---|
| 1.4.3 Text contrast | Pass | Body text #f3f1ea on #15171d is about 16:1; muted text #a9adb8 on #15171d is about 8:1; dark text on the amber primary button is above 10:1 |
| 1.4.11 Non-text contrast | Pass | Button borders #3b4050 on panel are decorative; focus ring (cyan, 3 px) is above 3:1 |
| 2.1.1 Keyboard | Pass | Every menu, level and dialog control is a native `button`; the race is playable with the keyboard |
| 2.4.3 Focus order | Pass | Primary action is focused when each screen opens |
| 2.4.7 Focus visible | Pass | 3 px cyan outline on all buttons |
| 2.5.5 Target size | Pass | All controls are at least 44 px (steer pads 84 px) |
| 4.1.2 Name, role, value | Pass | Level buttons announce number, lock state and stars; colour picker is a radiogroup; sound toggle uses `aria-pressed`; dialogs use `role="dialog"` with `aria-modal` |
| 2.2.2 Pause | Pass | Pause with Esc/P/button; the game also pauses when the tab is hidden |
| Reduced motion | Pass | UI transitions are disabled with `prefers-reduced-motion` |
| Audio | Pass | Sound can be turned off from the menu; the setting is saved |

## Known gaps (not covered by this review)
- Real-time racing relies on sight and quick reactions; there is no screen-reader race mode.
- Screen shake on crash is not yet user-adjustable. Planned: a "Reduce screen shake" option.
- Not yet tested with VoiceOver or TalkBack on a device; do this before release.
