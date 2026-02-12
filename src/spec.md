# Specification

## Summary
**Goal:** Build a tech-enabled sizing system for KemiBemjamin Creations with Internet Identity sign-in, persistent per-user measurements, admin-managed size charts, and a size recommendation experience, presented with a cohesive fashion/atelier visual theme.

**Planned changes:**
- Add Internet Identity authentication (sign in/out) and an app shell with navigation: Home, My Measurements, Size Recommendation, and Admin (authorized only).
- Implement measurement intake flow to create/edit/view a signed-in user’s measurement profile with validation and persistent storage.
- Build backend CRUD APIs (single Motoko actor) for garment types and size charts (sizes and measurement ranges) with logical validation and upgrade-safe persistence.
- Add an admin UI for managing garment types, sizes, and ranges; enforce authorization in both UI and backend via a backend-maintained admin list.
- Implement size recommendation that compares saved measurements to a selected garment type’s chart and returns best-fit (or closest/no exact match) with an explanation per measurement.
- Apply a consistent, distinctive fashion/atelier theme (typography, colors, spacing, components) across pages with accessible contrast and focus states.
- Add generated static image assets under `frontend/public/assets/generated` and render them in the Home/header and measurement-related screens.

**User-visible outcome:** Users can sign in with Internet Identity, save and update their measurements, and get size recommendations for selected garment types with clear reasoning; authorized admins can manage size charts via an admin page; the app uses a cohesive branded visual theme and displays the provided brand/illustration images.
