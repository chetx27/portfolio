# Design notes

## Legacy palette, kept

The previous site used a sage / forest system in `app/globals.css` (HSL custom properties). Those values are not deleted. They are mapped below. `--legacy-accent` is the old primary sage and is still in `styles/tokens.css`.

| Legacy token | Approx | New token | Use now |
| --- | --- | --- | --- |
| `--background`, `--card`, `--popover` (`120 14% 5%`, near `#0c100c`) | ink | `--ink-0` / `--ink-1` | Page base, cards on ink |
| `--background-light`, `--secondary` (`188 14% 33%`, `#485d60`) | blue-grey | `--ink-2`, `--line` | Raised ink, hairlines |
| `--muted` (`188 14% 20%`) | darker grey | `--ink-3` | Empty contribution cells |
| `--foreground` (`129 14% 90%`, `#e3eae4`) | warm off-white | `--text-1` on ink, `--paper-1` for paper sections | Body on ink, paper fill |
| `--muted-foreground` (`129 10% 65%`) | mid grey | `--text-2`, `--on-paper-2` | Secondary copy |
| `--primary` (`127 14% 75%`, `#b5c7b7`) | sage | `--legacy-accent` | Text selection, focus ring on paper |
| `--accent` (`214 14% 52%`, `#738296`) | steel | folded into `--line-strong` / `--text-3` | Not a third accent on screen |
| `--border`, `--input` | low-contrast line | `--line`, `--paper-line` | 1px borders |
| `--ring` | sage | `--legacy-accent` on paper, `--acid` on ink | Focus |

Acid (`#DFFF00`) is the new dominant accent, from the Bulse reference, not from the old palette. Signal red and coral are new and limited the way the brief describes. The old sage is not used as a fill.

## Decisions where the brief overlapped

- Focus on paper uses `--legacy-accent` (step 0). Focus on ink uses acid. Focus on acid bands uses ink.
- Stack chips fill with acid on hover, matching the stack spec. Legacy sage stays on selection and paper focus, not on those chips.
- Case study "challenge" copy is rendered inside Approach. There is no Outcome or "what I would change" copy in the existing data, so those sections are omitted.
- Experience durations are computed from ISO dates. The old hardcoded strings are not shown.
- Old hash ids still exist (`#about-me`, `#selected-projects`, `#my-experience`, `#music`, `#blog`, `#contact`) so previous links keep working. New labels point at those ids.
- Sitemap previously pointed at `me.toinfinite.dev`. It now lists `chethanaportfolio.vercel.app` plus every `/projects/[slug]` route.
- `chethana.jpg` is not in `public/`. The portrait slots still request `/chethana.jpg` and the duotone derivatives. The script skips a missing file instead of inventing a photo.
- Open Graph image repeats the token hex values because `next/og` cannot read CSS variables.
- Unmounted legacy components are still in the repo so nothing was thrown away. The live tree is the new section set only.
- Contribution fallback JSON is all zeros. It is a layout fallback, not fake activity.
- Repo count falls back to 48 only when the GitHub user API fails.
