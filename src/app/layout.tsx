import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://link2qr-chi.vercel.app"),
  title: {
    default: "Link2QR - Privacy-Friendly QR Code Generator",
    template: "%s | Link2QR",
  },
  description:
    "Create and download customizable QR codes for links, email, phone, SMS, and Wi-Fi directly in your browser.",
  applicationName: "Link2QR",
  keywords: ["QR code generator", "Next.js", "TypeScript", "Tailwind CSS", "privacy-friendly QR"],
  authors: [{ name: "Link2QR contributors" }],
  creator: "Link2QR contributors",
  publisher: "Link2QR contributors",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  alternates: {
    canonical: "https://link2qr-chi.vercel.app",
  },
  openGraph: {
    type: "website",
    url: "https://link2qr-chi.vercel.app",
    title: "Link2QR - Privacy-Friendly QR Code Generator",
    description:
      "Create downloadable QR codes for links, email, phone, SMS, and Wi-Fi with custom colors, sizes, and logos.",
    siteName: "Link2QR",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Link2QR QR code generator interface",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Link2QR - Privacy-Friendly QR Code Generator",
    description:
      "Create downloadable QR codes for links, email, phone, SMS, and Wi-Fi directly in your browser.",
    images: ["/og-image.svg"],
  },
};

interface RootLayoutProps {
  children: ReactNode;
}

const themeScript = `
(() => {
  try {
    const storageKey = "link2qr-theme";
    const savedTheme = window.localStorage.getItem(storageKey);
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldUseDark = savedTheme ? savedTheme === "dark" : prefersDark;

    document.documentElement.classList.toggle("dark", shouldUseDark);
    document.documentElement.style.colorScheme = shouldUseDark ? "dark" : "light";
  } catch {
    document.documentElement.classList.add("dark");
    document.documentElement.style.colorScheme = "dark";
  }
})();
`;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} aria-hidden="true" />
      </head>
      <body>{children}</body>
    </html>
  );
}
