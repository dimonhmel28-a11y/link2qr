function triggerDownload(href: string, filename: string): void {
  const link = document.createElement("a");

  link.href = href;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

export function downloadPng(canvasId: string, filename = "link2qr.png"): boolean {
  const canvas = document.getElementById(canvasId);

  if (!(canvas instanceof HTMLCanvasElement)) {
    return false;
  }

  triggerDownload(canvas.toDataURL("image/png"), filename);

  return true;
}

export function downloadSvg(svgId: string, filename = "link2qr.svg"): boolean {
  const svg = document.getElementById(svgId);

  if (!(svg instanceof SVGSVGElement)) {
    return false;
  }

  const serializer = new XMLSerializer();
  const svgText = serializer.serializeToString(svg);
  const blob = new Blob([svgText], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  triggerDownload(url, filename);
  URL.revokeObjectURL(url);

  return true;
}
