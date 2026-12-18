# PHYSIOPULSE — ACADEMIA UNIVERSALIS

Academic newsletter and study companion for first-year MBBS students, Department of Physiology, SRMSIMS.

The static application is served from `public/` through GitHub Pages. Demonstration content and simplified simulations require faculty review. Student learning data stay locally on their devices; no student identifiers are collected. Public publication accepts only explicitly approved, validated content. Private Google workbook, media and credentials do not belong in this public repository.

## Run locally

Serve `public/` using a local HTTP server, e.g. `python -m http.server 8000 -d public`. HTTPS or localhost is required for service-worker installation. The student interface includes ten academic sections, 50 teaching models, 24 themes, personal notes, flashcards, MCQs and offline reading.

## Testing

`node tests/model-test.cjs` exercises model calculations, validation, escaping, legacy migration, and PWA assets. The browser test requires Playwright and a Chromium executable. The public faculty page is a local draft preview, not authentication. The private editorial workbook and publisher are managed separately.

## Academic review

All bundled example content is clearly marked as a demonstration. Validate scientific models, sources, academic curriculum mappings and institutional approval before student distribution.
