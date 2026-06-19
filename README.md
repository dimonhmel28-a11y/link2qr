# Link2QR

Link2QR is a privacy-friendly QR code generator built with Next.js, TypeScript, and Tailwind CSS. It helps users create downloadable QR codes for links, email, phone numbers, SMS messages, and Wi-Fi credentials directly in the browser.

The project is designed around a fast, accessible, client-side workflow. Generated QR content is not sent to a backend, and user preferences such as theme and recent QR history stay in local browser storage.

## Live Demo

Try Link2QR here:

https://link2qr-chi.vercel.app/

Repository:

https://github.com/dimonhmel28-a11y/link2qr

## Features

- Generate QR codes for URLs, email, phone numbers, SMS, and Wi-Fi.
- Download QR codes as PNG or SVG.
- Customize foreground color, background color, QR size, and error correction level.
- Add a logo to the center of the QR code.
- Switch between light and dark themes.
- Save recent QR entries locally in the browser.
- Copy generated QR payloads to the clipboard.
- Use a responsive interface across desktop and mobile screens.
- Keep QR generation private by default through client-side rendering.

## Screenshots

### Homepage

![Homepage](docs/screenshots/homepage.png)

### URL QR Generation

![URL QR Generation](docs/screenshots/url-qr.png)

### Wi-Fi QR Generation

![Wi-Fi QR Generation](docs/screenshots/wifi-qr.png)

### Customization

![Customization](docs/screenshots/customization.png)

### Light Theme

![Light Theme](docs/screenshots/light-theme.png)

### Mobile View

![Mobile View](docs/screenshots/mobile-view.png)

## Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/dimonhmel28-a11y/link2qr.git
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

## TypeScript Check

Run a strict TypeScript check:

```bash
npm run typecheck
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

Planned areas include dynamic QR codes, analytics, accounts, QR templates, PDF export, accessibility improvements, mobile improvements, and multi-language support.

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
