# Glueful — DIY Repair Workshop

Clean local-first foundation for a universal visual DIY repair platform, starting with motorcycles.

## Product direction
- Choose a supported vehicle and exact variant.
- Select the repair the user already intends to perform.
- Explore individually selectable 3D components and fasteners.
- Follow verified visual repair instructions linked to parts.
- Save progress locally and support offline access.

No symptom interrogation, diagnostics chatbot, job tracking, Resume Studio, or mandatory cloud account.

## Prototype limitations
The airbox assembly is procedural Three.js concept geometry, not OEM CAD. It demonstrates orbit, zoom, part selection and exploded/assembled states. It is not a service manual and must not be used to perform a real repair.

Production procedures require model/year/variant-specific technical sources, permissions, expert verification and traceable revisions. Never invent fastener dimensions, torque values or fitment.

## Stack
Vanilla HTML/CSS/ES modules, Three.js, local browser storage and a service worker. Three.js is loaded from jsDelivr; the UI remains available if WebGL or the CDN is unavailable.
