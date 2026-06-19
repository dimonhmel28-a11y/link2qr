# Contributing

Thank you for your interest in improving Link2QR. This project aims to be welcoming, practical, and easy to run locally.

## How to Clone

```bash
git clone https://github.com/dimonhmel28-a11y/link2qr.git
cd link2qr
```

## Install Dependencies

```bash
npm install
```

## Start the Development Server

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Coding Style

- Use TypeScript for all application code.
- Keep components focused and small.
- Prefer explicit prop interfaces from `src/types`.
- Keep shared logic in `src/utils` or `src/hooks`.
- Use Tailwind CSS utility classes for styling.
- Preserve accessibility attributes and semantic HTML.
- Avoid adding server storage unless the feature clearly requires it.
- Do not commit generated folders such as `.next` or `node_modules`.

## Pull Request Process

1. Create a focused branch for your change.
2. Keep the pull request small enough to review comfortably.
3. Update documentation when behavior changes.
4. Run TypeScript and production build checks before opening a PR.
5. Fill out the pull request template.
6. Link related issues when possible.
7. Be open to review feedback and follow-up changes.

Recommended checks:

```bash
npm run typecheck
npm run build
```
