# Architecture

Link2QR is a client-side QR code generator built on the Next.js App Router. The application is intentionally small, modular, and privacy-friendly.

## Next.js App Router

The application uses the `src/app` directory:

- `src/app/layout.tsx` defines the shared document shell, metadata, theme bootstrapping, and global CSS import.
- `src/app/page.tsx` renders the main page and delegates the QR workflow to `QRGenerator`.
- `src/app/globals.css` contains Tailwind layers, base styles, and reusable component classes.

## Components

Reusable UI pieces live in `src/components`:

- `QRGenerator` owns the main QR creation state and coordinates the workflow.
- `URLInput` renders type-specific form fields for URL, email, phone, SMS, and Wi-Fi QR codes.
- `QRTypeTabs` switches between QR content types.
- `QRSettings` controls QR color, size, and error correction level.
- `LogoUploader` converts an uploaded logo into a data URL for QR rendering.
- `QRPreview` renders the QR code as canvas and SVG using `qrcode.react`.
- `DownloadButton` triggers PNG or SVG export.
- `QRHistory` shows locally saved QR entries.
- `ThemeToggle` switches between light and dark themes.
- `Toast` displays short user feedback messages.

## Hooks

Hooks live in `src/hooks`:

- `useLocalStorage` synchronizes React state with browser local storage.
- `useToast` manages temporary toast messages.

These hooks keep browser-specific behavior away from presentation components.

## Utilities

Utilities live in `src/utils`:

- `buildQRValue` converts form values into QR payload strings.
- `validateUrl` validates URL input.
- `downloadQR` exports QR codes as PNG or SVG.
- `storage` manages QR history rules.

Utilities are kept framework-light so they can be tested independently.

## Local Storage

Link2QR uses local storage for:

- Theme preference.
- Recent QR history.

No generated QR data is sent to a server by default. This keeps the current version private by design.

## QR Generation Flow

1. The user selects a QR type.
2. The user fills in the relevant form fields.
3. `QRGenerator` stores form state with React hooks.
4. `buildQRValue` converts the form state into a QR payload.
5. Validation determines whether a QR code should render.
6. `QRPreview` renders canvas and SVG QR outputs through `qrcode.react`.
7. Download buttons export the rendered QR code as PNG or SVG.
8. Valid QR entries are saved to local history.
