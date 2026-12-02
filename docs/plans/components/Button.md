---
kind: component
component: Button
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/L9qcpmXmuQ8nJqgdR1TCZg/Airbnb-UI-Kit--Community-?node-id=238-2153&m=dev
facts_complete: true
open_questions: 0
---

# Button Component Implementation Plan

## 1. Request and Application Rules

- Requested work: Implement Button component from Figma and update Storybook
- Figma file/node: Airbnb UI Kit (Community), node 238:2153 (Button component set)
- Import time: 2026-11-19

## 2. Component Role and AI Interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Primary action button per screen | Single actionable element for forms/navigation | Confirmed |
| Clickable area | Full button bounds | Entire button is interactive | Confirmed |
| Click/selection behavior | onClick callback | Standard button click behavior | Confirmed |
| Keyboard/focus scope | Tab-focusable, focus-visible ring | Standard button keyboard interaction | Confirmed |
| Disabled behavior | aria-disabled, no click events | Prevents interaction, visual indication | Confirmed |

## 3. Existing Component and Change Scope

- Existing Button component: `src/components/Button/Button.tsx`, `.css`, `.stories.tsx`
- Current API: variant (primary/secondary/outline/tertiary), size (l/m/s), hasIcon, standard button props
- Changes needed:
  - Update Figma URL in stories to point to actual Figma node
  - Verify CSS matches design tokens (already uses semantic tokens correctly)
  - Ensure all variants render with correct styles
- Files to modify: `Button.stories.tsx` (Figma URL update)

## 4. Nested Parts

No nested Figma instances. The Button is a standalone component.

## 5. Figma States and Sizes

Button component set (0:4856) variants:
- **Type**: Primary, Secondary, Outline, Tertiary
- **Size**: L, M, S
- **State**: Default, Hover, Pressed, Disabled
- **Has icon**: boolean (false by default)

Total combinations: 4 types × 3 sizes × 4 states = 48 variants (plus icon variants)

| Variant combination | Implementation | CSS handling |
|---|---|---|
| Type × Size | Props: variant, size | Class modifiers: `ds-button--{variant}`, `ds-button--{size}` |
| Default state | Base styles | Variant-specific backgrounds/borders |
| Hover state | CSS :hover | `:hover:not(:disabled)` pseudo-class |
| Pressed state | CSS :active | `:active:not(:disabled)` pseudo-class |
| Disabled state | Native disabled + aria-disabled | `:disabled` pseudo-class, cursor: not-allowed |
| Focus state | CSS :focus-visible | Focus ring with outline |
| Has icon | Prop: hasIcon | Class modifier: `ds-button--hasicon` |

## 6. Color/Alpha/Token Mapping

All button styles use semantic tokens (confirmed in tokens.css):

| Element / State | Semantic token | Computed value |
|---|---|---|
| Primary bg | --color-primary | var(--color-shade-02) = #222222 |
| Primary text | --color-on-primary | var(--color-shade-01) = #FFFFFF |
| Primary hover | --color-primary-hover | var(--color-shade-02) = #222222 |
| Primary active | --color-primary-active | var(--color-shade-02) = #222222 |
| Secondary bg | --color-surface-raised | var(--color-neutral-02) = #EBEBEB |
| Secondary text | --color-text | var(--color-shade-02) = #222222 |
| Secondary border | --color-border | var(--color-neutral-03) = #DDDDDD |
| Outline border | --color-border-strong | var(--color-neutral-04) = #D3D3D3 |
| Outline text | --color-text | var(--color-shade-02) = #222222 |
| Tertiary text | --color-text | var(--color-shade-02) = #222222 |
| Disabled text | --color-text-disabled | var(--color-neutral-03) = #DDDDDD |
| Focus ring | --color-primary | var(--color-shade-02) = #222222 |

## 7. Icons

Has icon prop is supported but no specific icon asset is defined in the Figma data. The component adds a class modifier `ds-button--hasicon` when hasIcon is true. Icon rendering is left to the consumer.

## 8. Public API

| Prop / Event | Source | Default / Allowed | Behavior | Keyboard/disabled |
|---|---|---|---|---|
| variant | Figma Type | "primary" / "secondary" / "outline" / "tertiary" | Visual style | N/A |
| size | Figma Size | "m" / "l" / "s" | Height/padding | N/A |
| hasIcon | Figma Has icon | false / true | Adds icon class | N/A |
| children | React node | — | Button label | N/A |
| onClick | HTML button | — | Click callback | Disabled prevents click |
| disabled | HTML button | false / true | Visual + functional disable | Prevents all interaction |
| type | HTML button | "button" | Form behavior | N/A |
| className | HTML element | — | Additional classes | N/A |
| ref | forwardRef | — | Ref forwarding | N/A |

## 9. Q&A

No open questions. All decisions confirmed through chat:
- Color role mappings approved (revision 1)
- Placeholder mappings for danger/success/warning/info accepted

## 10. Verification Plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| All variants render | 4 types visible | Storybook Matrix story | Visual review |
| All sizes render | 3 sizes visible | Storybook Matrix story | Visual review |
| Hover/active states | CSS transitions | Playwright interaction | Automated test |
| Focus ring | 2px outline on focus-visible | Tab key test | Automated test |
| Disabled state | No click, visual change | Click test + visual | Automated test |
| onClick callback | Fires on click | Storybook play function | Automated test |
| Token usage | Semantic tokens only | CSS inspection | Code review |
| Type check | No TypeScript errors | `pnpm typecheck` | Build output |
| Component guard | G1-G16 pass | `pnpm ds:guard` | Guard output |
| AI check | Passes | `pnpm ai:check Button` | Check output |
| AI verify | Passes | `pnpm ai:verify Button` | Verify output |

## 11. User Review

- Plan approved by student: pending
- Implementation status: pending
