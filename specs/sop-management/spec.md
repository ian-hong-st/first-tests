# SOP Management

**Status:** Draft
**Owner:** IH
**Last updated:** 2026-05-26

## Problem

There is no managed store for SOPs in the C2 system. Controllers reference SOPs by whatever version happens to be accessible, with no guarantee they are reading the current revision. When an authority issues a new or superseded SOP, there is no fast path to push it to controllers' SOP panels. This feature gives supervisors a governed library: upload a new PDF, tag it to the right roles, and optionally retire the version it replaces — all without engineering involvement.

Primary persona: P3 (Supervisor / Watch Manager) — `domain/personas.md`.

## Users & context

- **Primary user:** P3 (Supervisor / Watch Manager)
- **Secondary:** System admin role (TBD — see Open questions)
- **Trigger:** New SOP issued by authority, existing SOP superseded, emergency SOP activated, outdated SOP must be removed
- **Frequency:** Low (~monthly or per regulatory update cycle); spikes during incidents that generate new guidance
- **Criticality:** Important — wrong version in controller hands is an operational risk

## Goals

- Upload a new SOP PDF and make it immediately accessible to the correct role(s).
- Tag each SOP with the role(s) it applies to (TWR, GND, or both).
- Retire an outdated SOP with a confirmation that states the consequence.
- Give supervisors clear visibility of what is currently in the library (title, roles, version date).
- Prevent accidental deletion through explicit, consequence-first confirmation.

## Non-goals

- Editing SOP content within the system — upload replaces.
- Version history or audit trail (deferred to v2 — see Decisions).
- Approval workflows or multi-person sign-off.
- Real-time collaborative editing.
- SOP creation from scratch within the system.

## User flow

See `flow.md` for the full diagram.

**Viewing the SOP library:**

1. **[Default]** — Supervisor is on the main C2 screen.
2. **[Action]** — Supervisor clicks `Manage SOPs` in the top nav.
3. **[Response]** — Full-page SOP Library view loads (replaces main screen — this is not an overlay).
4. **[State]** — Table of all SOPs: title, applicable roles, version date, uploaded by, file size. Default sort: newest version date first.

**Uploading a new SOP:**

5. **[Action]** — Supervisor clicks `Upload SOP`.
6. **[Response]** — Upload form opens (modal overlay on library page — acceptable on admin screen; see Decisions).
7. **[Action]** — Supervisor selects a PDF file via file picker.
8. **[Response]** — File validated (PDF only, within size limit). If invalid, inline error shown.
9. **[Action]** — Supervisor fills in: Title (required), Applicable to (TWR / GND / Both), Replaces (optional — select an existing SOP to retire on upload).
10. **[Action]** — Supervisor clicks `Upload SOP`.
11. **[Response]** — Progress indicator. On success: modal closes, SOP appears at top of list, toast: `SOP uploaded. Controllers can access immediately.`
12. **[Edge — upload failure]** — `SOP upload failed. Check connection and retry.`

**Deleting an SOP:**

13. **[Action]** — Supervisor clicks the delete icon in an SOP row.
14. **[Response]** — Confirmation dialog (not inline — destructive action with immediate operational effect):
    - Header: `Delete [SOP title]`
    - Body: `Controllers lose access immediately. This cannot be undone.`
    - Buttons: `Delete SOP` (destructive) / `Keep SOP` (cancel)
15. **[Action]** — Supervisor confirms.
16. **[Response]** — SOP removed from list. Toast: `[SOP title] deleted.`

## UI behavior

**Page layout:**
- Full-page (replaces map view while on this screen). Supervisor is not actively controlling traffic — P3 role context supports taking over the screen.
- Header: `SOP Library` (`type.heading`), `Upload SOP` button (primary, right-aligned).
- Search field: `Search by title` — real-time filter. Role filter chips below: `All` / `TWR` / `GND`.

**SOP table:**

| Column | Content | Notes |
|---|---|---|
| Title | SOP full title | Clickable — opens document preview (same HTML viewer as `specs/sop-viewer/`) |
| Roles | Badge(s): `TWR`, `GND`, `ALL` | Color + label (redundant cues) |
| Version date | `MMM YYYY` (e.g. `May 2024`) | Used for sort |
| Uploaded by | User display name | `text.secondary` |
| Size | `X.X MB` | `text.secondary` |
| Actions | Delete icon button | 48×48 px target, icon + visually-hidden label for screen readers |

- Row hover: highlight with `surface.2` background.
- No bulk delete in v1 — individual delete only.

**Upload form (modal):**
- Trigger: `Upload SOP` button.
- Fields:
  - **Title** (text input, required) — free text, ≤120 characters.
  - **Applicable to** (checkbox group: `TWR`, `GND`) — at least one required. Both checked = `ALL`.
  - **Replaces** (optional combobox) — select from existing SOP titles; the selected SOP is retired on successful upload.
- File selection: drag-and-drop zone + `Choose PDF` button. Accepted: `.pdf` only. Max size: TBD (see Open questions).
- Inline validation:
  - Wrong file type: `PDF required. Select a .pdf file.`
  - File too large: `File exceeds [X] MB. Compress or split the document.`
  - Missing title: `Title required.`
  - No role selected: `Select at least one role.`
- `Upload SOP` button disabled until file selected + title filled + ≥1 role checked.
- `Cancel` at any point returns to library without changes.

**Delete confirmation:**
- Component: `AlertDialog` (modal) — not inline — because the consequence is irreversible and immediate.
- Consequence body required before confirm button (`design-system/voice.md: confirmation dialogs`).
- Confirm button (`Delete SOP`) styled with `status.alert` border + icon, not background fill — avoids color-only affordance.
- Cancel button (`Keep SOP`) is the visual primary (larger, filled) to make the safe action easiest.

**States:**

| State | Trigger | UI |
|---|---|---|
| Library loading | Page nav | `Loading SOP library…` |
| Library empty | No SOPs uploaded | `No SOPs in library. Upload the first SOP.` |
| Upload in progress | Confirm upload clicked | Progress bar in modal, `Upload SOP` button disabled |
| Upload success | Server confirms | Modal closes, toast, SOP at top of list |
| Upload failure | Network or server error | `SOP upload failed. Check connection and retry.` (inline in modal) |
| Delete in progress | Confirm delete clicked | Row shows spinner, buttons disabled |
| Delete success | Server confirms | Row removed, toast |
| Delete failure | Network or server error | Toast: `Delete failed. Try again or contact ATC Systems (ext. 4400).` |

## Keyboard

| Key | Context | Action |
|---|---|---|
| `Tab` / `Shift+Tab` | Library table | Cycles through rows and actions |
| `Enter` / `Space` | SOP title | Opens document preview |
| `Enter` / `Space` | Delete icon | Opens confirmation dialog |
| `Enter` | Confirm dialog — `Delete SOP` | Executes delete |
| `Escape` | Confirm dialog | Closes dialog, no change |
| `Escape` | Upload form | Closes form, no upload |

## Copy

| Context | String |
|---|---|
| Page heading | `SOP Library` |
| Upload button | `Upload SOP` |
| Search placeholder | `Search by title` |
| Role filter chips | `All` / `TWR` / `GND` |
| Upload form — file zone | `Drop PDF here or Choose PDF` |
| Upload form — title label | `Title` |
| Upload form — roles label | `Applicable to` |
| Upload form — replaces label | `Replaces (optional)` |
| Upload form — confirm button | `Upload SOP` |
| Upload form — cancel | `Cancel` |
| Upload progress | `Uploading…` |
| Upload success toast | `SOP uploaded. Controllers can access immediately.` |
| Upload error — wrong type | `PDF required. Select a .pdf file.` |
| Upload error — too large | `File exceeds [X] MB. Compress or split the document.` |
| Upload error — network | `SOP upload failed. Check connection and retry.` |
| Delete icon aria-label | `Delete [SOP title]` |
| Delete dialog header | `Delete [SOP title]` |
| Delete dialog body | `Controllers lose access immediately. This cannot be undone.` |
| Delete confirm button | `Delete SOP` |
| Delete cancel button | `Keep SOP` |
| Delete success toast | `[SOP title] deleted.` |
| Delete failure toast | `Delete failed. Try again or contact ATC Systems (ext. 4400).` |
| Library loading | `Loading SOP library…` |
| Library empty | `No SOPs in library. Upload the first SOP.` |

## Constraints

- **Upload format:** PDF only. Server-side validation required in addition to client-side. (`design-system/CLAUDE.md: never bypass safety checks`)
- **Destructive confirmation:** delete must show consequence before confirm button. (`design-system/voice.md: confirmation dialogs`)
- **Redundant cues:** role badges use color + text label. (`design-system/a11y-rules.md: redundant cues`)
- **Target sizing:** all interactive elements ≥ 48×48 px. (`design-system/a11y-rules.md: target sizing`, `design-system/tokens.md: target.min`)
- **Delete not color-only:** delete confirm button uses icon + label + border — not background fill alone. (`design-system/a11y-rules.md: redundant cues`)
- **No modal on operational screens:** the upload modal is on the admin/management page, not a controller operational screen. This exception is documented. (`design-system/CLAUDE.md: no modal alerts for routine ops` — this is an admin action, not routine ops.)
- **Immediate effect:** uploads and deletes take effect immediately for all connected controllers. This must be stated in confirmation copy.

## Open questions

- `@PM` — Who has upload/delete permissions? P3 (Supervisor) only, or a separate admin role not yet modelled in `domain/personas.md`?
- `@Engineering` — Maximum PDF file size? Drives the upload error copy and storage architecture.
- `@PM + Legal/Compliance` — Should deleted SOPs be archived (soft delete, invisible to controllers but retrievable) rather than permanently removed? Affects regulatory audit trail.
- `@PM` — Should the "Replaces" field on upload trigger a notification to currently-logged-in controllers that a new SOP is available? (Deferred to v2 but flag now.)
- `@Engineering` — Is there a race condition if a controller has an SOP panel open while a supervisor deletes that SOP? Define behaviour: graceful stale-content state or immediate eviction?

## Self-review

*(Run `/critique specs/sop-management/spec.md` before marking In Review.)*

## Decisions

**No version history in v1**
Rationale: Versioning adds significant complexity (storage, UI, access control logic). In v1, "Replaces" is metadata only — it retires the old SOP on upload but does not link the two records. Version history deferred to v2. Risk: if a supervisor deletes the wrong SOP, it is gone. Mitigated by the consequence-first confirmation dialog and (pending Open question) a possible soft-delete policy.

**Modal form for upload (admin screen only)**
Rationale: `design-system/CLAUDE.md` forbids modals on controller operational screens (blocking controllers is dangerous). The SOP Management page is a dedicated admin screen — the supervisor has explicitly navigated away from the operational view. A modal upload form is appropriate for focused, multi-field data entry in this context.

**Delete takes effect immediately**
Rationale: An outdated or incorrect SOP being actively read by a controller is potentially more dangerous than the edge case of mid-read deletion. Immediacy was chosen; the consequence is stated explicitly in confirmation copy. Soft-delete is under review (see Open questions).

**Full-page layout (not overlay)**
Rationale: SOP management is a deliberate administrative session, not an incidental lookup. Replacing the map is appropriate here — the supervisor is not managing traffic while updating the SOP library.
