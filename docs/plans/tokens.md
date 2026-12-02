---
kind: tokens
revision: 6
status: approved
source_url: https://www.figma.com/design/L9qcpmXmuQ8nJqgdR1TCZg/Airbnb-UI-Kit--Community-?node-id=238-2153&m=dev
palette_hash: fc5afa96699019e4a8241efeab2ef965cbddb53af9c01f05b216cd24eef5f1e9
content_hash: abf64020dce1f3d7f56d4db2ffa083f99de7084b7f090529499a5e482b28adc9
open_questions: 0
---

# Color role mappings

Figma file: Airbnb UI Kit (Community)
Nodes: 238:2153, 245:3518
Imported at: 2026-11-19
23 primitives including gradient colors for button states

<!-- token-mappings:start -->
| 역할 | 학생 primitive | 가져온 Figma 노드 번호 | 원시 값 | 근거 |
|---|---|---|---|---|
| bg | shade-01 | 238:2153 | #FFFFFF | Base page background |
| surface | shade-01 | 238:2153 | #FFFFFF | Default flat surface |
| surface-raised | neutral-02 | 238:2153 | #EBEBEB | Elevated surface |
| border | neutral-04 | 238:2153 | #D3D3D3 | Default border |
| border-strong | neutral-06 | 245:3518 | #B0B0B0 | Emphasized border |
| text | shade-02 | 238:2153 | #222222 | Primary text |
| text-secondary | neutral-07 | 245:3518 | #717171 | Secondary text |
| text-disabled | neutral-05 | 245:3518 | #C2C2C2 | Disabled text |
| primary | accent-02 | 245:3518 | #D03660 | Button primary bg |
| primary-hover | primary-02 | 245:3518 | #FF385C | Brighter pink for hover |
| primary-active | primary-01 | 245:3518 | #F6475F | Lighter pink for active |
| on-primary | shade-01 | 238:2153 | #FFFFFF | White text on primary |
| danger | error-02 | 245:3518 | #C13515 | Red for errors |
| success | discounts | 245:3518 | #008A05 | Green for success |
| warning | neutral-05 | 245:3518 | #C2C2C2 | Placeholder — no amber |
| info | link | 245:3518 | #004CC4 | Blue for info |
| btn-gradient-default-start | primary-01 | 245:3518 | #F6475F | Default gradient start |
| btn-gradient-default-end | accent-02 | 245:3518 | #D03660 | Default gradient end |
| btn-gradient-hover-start | hover-01 | 245:3518 | #E61E4D | Hover gradient start |
| btn-gradient-hover-end | hover-02 | 245:3518 | #BD1E59 | Hover gradient end |
| btn-gradient-pressed-start | primary-02 | 245:3518 | #FF385C | Pressed gradient start |
| btn-gradient-pressed-end | pressed-02 | 245:3518 | #E31C5F | Pressed gradient end |
<!-- token-mappings:end -->

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 15.91:1 | pass |
| text | surface | 15.91:1 | pass |
| text | surface-raised | 13.35:1 | pass |
| text-secondary | bg | 4.88:1 | pass |
| text-secondary | surface | 4.88:1 | pass |
| text-secondary | surface-raised | 4.09:1 | warning |
| text-disabled | bg | 1.78:1 | disabled (exempt) |
| text-disabled | surface | 1.78:1 | disabled (exempt) |
| text-disabled | surface-raised | 1.49:1 | disabled (exempt) |
| on-primary | primary | 4.80:1 | pass |
| on-primary | primary-hover | 3.52:1 | warning |
| on-primary | primary-active | 3.51:1 | warning |
| danger | bg | 5.54:1 | pass |
| danger | surface | 5.54:1 | pass |
| warning | bg | 1.78:1 | warning |
| warning | surface | 1.78:1 | warning |
| success | bg | 4.53:1 | pass |
| success | surface | 4.53:1 | pass |
| info | bg | 7.42:1 | pass |
| info | surface | 7.42:1 | pass |
<!-- token-contrast:end -->

## Notes

- Button uses horizontal gradients for default/hover/pressed states
- Gradient colors mapped to semantic roles for button component
- Focus ring uses shade-02 (#222222)
- Loading/Disabled use neutral-03 (#DDDDDD)

## Q&A

- Q: Button gradient colors → A: Add as primitives and map to semantic roles
