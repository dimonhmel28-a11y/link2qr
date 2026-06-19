# Link2QR

Link2QR is a privacy-friendly QR code generator built with Next.js, TypeScript, and Tailwind CSS. It helps users create QR codes for links, email, phone numbers, SMS messages, and Wi-Fi credentials directly in the browser.

The project focuses on a fast, accessible, client-side experience with no server-side storage. QR history and theme preferences stay on the user's device through local storage.

## Live Demo

Live demo URL: _Coming soon_

If you deploy this project, add the production URL here, for example:

```text
https://link2qr.example.com
```

## Features

- Generate QR codes for URLs, email, phone numbers, SMS, and Wi-Fi.
- Download QR codes as PNG or SVG.
- Customize foreground color, background color, size, and error correction level.
- Add a logo to the center of the QR code.
- Switch between light and dark themes.
- Keep recent QR codes in local browser history.
- Copy generated QR values to the clipboard.
- Responsive layout for desktop and mobile.
- Client-side generation for stronger privacy.

## Screenshots

Screenshots should be placed in [`docs/screenshots`](docs/screenshots).

Planned screenshots:

- `homepage.png`
- `dark-theme.png`
- `wifi-qr.png`
- `mobile-view.png`

## Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/your-username/link2qr.git
cd link2qr
npm install
```

## Development

Start the local development server:

```bash
npm run dev
```

Then open:

```text
http://localhost:3000
```

## Build Instructions

Create a production build:

```bash
npm run build
```

Start the production server after building:

```bash
npm run start
```

Run a TypeScript check:

```bash
npx tsc --noEmit
```

## Tech Stack

- Next.js 15 with App Router
- React 19
- TypeScript
- Tailwind CSS
- qrcode.react
- Browser local storage

## Roadmap

See the full roadmap in [`docs/roadmap.md`](docs/roadmap.md).

Upcoming areas include dynamic QR codes, analytics, accounts, QR templates, PDF export, accessibility improvements, mobile improvements, and multi-language support.

## Contributing

Contributions are welcome. Please read [`docs/contributing.md`](docs/contributing.md) before opening a pull request.

Good first contributions include:

- Accessibility improvements
- UI polish
- Documentation updates
- Tests for URL and QR value generation utilities
- New QR templates

## License

This project is licensed under the MIT License. See [`LICENSE`](LICENSE) for details.
