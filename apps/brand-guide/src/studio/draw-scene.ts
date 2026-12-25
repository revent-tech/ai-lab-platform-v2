import tokens from "@kit/Source/brand-tokens.json";

/** The agent's artwork in its glow, with the thin orbits around it. */
export function drawScene(
  c: CanvasRenderingContext2D,
  { x, y, size }: { x: number; y: number; size: number },
  { image, accent, dark }: { image: HTMLImageElement; accent: string; dark: boolean },
) {
  const { width, height } = c.canvas;
  // The two digits after a color are its opacity.
  const glow = c.createRadialGradient(x, y, 0, x, y, size * 1.1);
  glow.addColorStop(0, `${accent}${dark ? "69" : "54"}`);
  glow.addColorStop(1, `${accent}00`);
  c.fillStyle = glow;
  c.fillRect(0, 0, width, height);

  c.save();
  c.translate(x, y);
  c.rotate(-0.36);
  for (let i = 0; i < 4; i++) {
    const rx = size * (0.64 + i * 0.133);
    const ry = size * (0.34 + i * 0.053);
    c.strokeStyle = `${accent}${dark ? "66" : "55"}`;
    c.lineWidth = 1.4;
    c.beginPath();
    c.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    c.stroke();
    const angle = (i % 2 ? 3.7 : 0.62) + i * 0.17;
    c.fillStyle = accent;
    c.beginPath();
    c.arc(Math.cos(angle) * rx, Math.sin(angle) * ry, size * 0.01, 0, Math.PI * 2);
    c.fill();
  }
  c.restore();

  c.save();
  c.shadowBlur = size * 0.06;
  c.shadowOffsetY = size * 0.05;
  c.shadowColor = `${tokens.color["navy-900"]}26`;
  c.drawImage(image, x - size / 2, y - size / 2, size, size);
  c.restore();
}
