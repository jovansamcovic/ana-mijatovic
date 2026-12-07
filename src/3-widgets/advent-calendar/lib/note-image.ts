import { NOTE_KIND_LABEL, type AdventNote } from "@/src/5-entities/advent-note";
import { CONTACT } from "@/src/6-shared/config";

const W = 1080;
const H = 1350;

function fontFamily(variable: string, fallback: string) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
  return value || fallback;
}

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/** Iscrtava ceduljicu kao PNG 1080 × 1350 (format za Instagram/Viber). */
export async function renderNoteImage(note: AdventNote, text: string): Promise<Blob> {
  await document.fonts?.ready;
  const serif = fontFamily("--font-instrument", "Georgia, serif");
  const sans = fontFamily("--font-jost", "system-ui, sans-serif");

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas nije podržan");

  // Pozadina i lampice
  ctx.fillStyle = "#5B1A22";
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "#2E0C10";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-20, 50);
  ctx.quadraticCurveTo(W * 0.25, 190, W / 2, 110);
  ctx.quadraticCurveTo(W * 0.75, 30, W + 20, 60);
  ctx.stroke();
  const bulbs = ["#E3B25B", "#F6EBDD", "#E3B25B", "#E86A4F"];
  for (let i = 0; i < 9; i++) {
    const x = 80 + i * 115;
    // tačka na istoj krivoj kao kanap (dve kvadratne Bezijeove krive)
    const q = (a: number, c: number, e: number, t: number) => (1 - t) ** 2 * a + 2 * t * (1 - t) * c + t ** 2 * e;
    const y = x < W / 2 ? q(50, 190, 110, (x + 20) / 560) : q(110, 30, 60, (x - 540) / 560);
    ctx.fillStyle = bulbs[i % bulbs.length];
    ctx.beginPath();
    ctx.arc(x, y, 13, 0, Math.PI * 2);
    ctx.fill();
  }

  // Mere teksta
  const pad = 72;
  const cardW = W - 180;
  const inner = cardW - pad * 2;
  ctx.font = `400 86px ${serif}`;
  const titleLines = wrap(ctx, note.title, inner);
  ctx.font = `400 54px ${serif}`;
  const textLines = wrap(ctx, text, inner);
  ctx.font = `400 34px ${sans}`;
  const whyLines = note.why ? wrap(ctx, note.why, inner) : [];

  const cardH =
    pad +
    40 + 34 +
    titleLines.length * 90 + 30 +
    textLines.length * 68 +
    (whyLines.length ? 50 + 40 + whyLines.length * 48 : 0) +
    pad;
  const cardX = (W - cardW) / 2;
  const cardY = Math.max(250, (H - cardH) / 2 + 30);

  ctx.save();
  ctx.translate(W / 2, cardY + cardH / 2);
  ctx.rotate((-1 * Math.PI) / 180);
  ctx.translate(-W / 2, -(cardY + cardH / 2));
  ctx.shadowColor = "rgba(0,0,0,0.45)";
  ctx.shadowBlur = 60;
  ctx.shadowOffsetY = 30;
  ctx.fillStyle = "#FBF6EC";
  ctx.fillRect(cardX, cardY, cardW, cardH);
  ctx.shadowColor = "transparent";

  // Pečat sa brojem dana
  ctx.fillStyle = "#E3B25B";
  ctx.beginPath();
  ctx.arc(cardX + cardW - 90, cardY, 46, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#5B1A22";
  ctx.font = `400 46px ${serif}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(String(note.day), cardX + cardW - 90, cardY + 2);
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";

  let y = cardY + pad + 34;
  const x = cardX + pad;
  ctx.fillStyle = "#8E2B36";
  ctx.font = `500 28px ${sans}`;
  if ("letterSpacing" in ctx) ctx.letterSpacing = "4px";
  ctx.fillText(`${note.day}. DECEMBAR · ${NOTE_KIND_LABEL[note.kind].toUpperCase()}`, x, y);
  if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
  y += 40;

  ctx.fillStyle = "#2B2420";
  ctx.font = `400 86px ${serif}`;
  for (const line of titleLines) {
    y += 90;
    ctx.fillText(line, x, y);
  }
  y += 30;
  ctx.font = `400 54px ${serif}`;
  for (const line of textLines) {
    y += 68;
    ctx.fillText(line, x, y);
  }

  if (whyLines.length) {
    y += 50;
    ctx.strokeStyle = "#E4D7C2";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + inner, y);
    ctx.stroke();
    y += 40;
    ctx.fillStyle = "#5E5047";
    ctx.font = `400 34px ${sans}`;
    for (const line of whyLines) {
      y += 48;
      ctx.fillText(line, x, y - 8);
    }
  }
  ctx.restore();

  // Potpis
  ctx.fillStyle = "#EAD3C4";
  ctx.font = `400 32px ${sans}`;
  ctx.textAlign = "center";
  ctx.fillText(`Decembarske ceduljice · ${CONTACT.name}`, W / 2, H - 60);

  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("PNG nije napravljen"))), "image/png"),
  );
}
