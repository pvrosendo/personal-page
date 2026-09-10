# ADR 0005: Mobile Responsive Layout Fixes

- Status: accepted
- Date: 2026-09-09

## Context

A mobile audit on viewports below the `md` breakpoint (< 768 px) revealed three visual regressions:

1. The "Languages" section on the About page rendered both language entries in a single inline paragraph. On narrow screens the `·` separator could appear isolated at the start of a line or the text became cramped without a meaningful break point.
2. Each project row on the Projects page used a single-column grid on mobile, causing the index number, title, stack, and link icons to stack as four separate blocks. The number was visually detached from the title and context.
3. Stack technology tags in the Projects page were rendered with the `·` separator and the tag text as sibling nodes inside a flex-wrap container. The separator could appear alone at the start of a new wrap line because `flex-wrap` was free to break between the two nodes.

## Decisions

- **Languages section** (`src/pages/about.tsx`): The inline `<p>` is replaced with a semantic `<ul>`. The list uses `flex-col` by default (mobile) and `flex-row` at the `sm:` breakpoint with `divide-x` as a visual separator. This eliminates the inline separator character entirely and produces clean stacking on small screens.
- **Project row grid** (`src/pages/projects.tsx`): A three-column grid template (`grid-cols-[2.5rem_minmax(0,1fr)_auto]`) is applied at mobile. The index number occupies column 1, the project title column 2, and the link icons column 3 — all on the same baseline row. Description and stack are placed in a `col-span-3` container on the next implicit row. The existing desktop layout (`md:grid-cols-[3rem_minmax(0,1fr)_auto]`) is preserved unchanged. `pt-0.5` on the number and icon container keeps text optically aligned with the title's cap height.
- **Stack tag separator** (`src/pages/projects.tsx`): `whitespace-nowrap` is added to each tag `<span>`. Because the separator `·` and the tag text are children of the same `nowrap` container, `flex-wrap` can only break between tag spans, never between the separator and its associated tag.

## Consequences

- The Languages section no longer uses a raw `·` character as a separator; the visual separation comes from `divide-x` at `sm:` and from vertical spacing (`gap-2`) on mobile.
- The project row DOM order changed slightly: the title `<h2>` is now a direct grid child (not wrapped in a `div`) and the description/stack are in a separate `col-span-3` wrapper. Any future grid changes must account for this structure.
- The stack tag fix requires no data-model changes; it is a pure presentation constraint.
