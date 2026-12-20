import { formatDate, formatKg, formatMoney } from "./format";
import type { Order } from "./types";

const WIDTH = 1240; // A4 at 150 dpi
const HEIGHT = 1754;
const LEFT = 100;
const RIGHT = WIDTH - 100;

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

/**
 * Saves the invoice of a paid order as a PDF. The page is drawn on a canvas first,
 * because the fonts built into PDF files cannot show Bangla names or the taka sign.
 */
export async function downloadInvoice(order: Order) {
  const family = getComputedStyle(document.body).fontFamily;
  const text = Object.values(order).join(" ") + "৳";
  const [{ jsPDF }, logo] = await Promise.all([
    import("jspdf"),
    loadImage("/logo.png"),
    ...[400, 700].map((weight) => document.fonts.load(`${weight} 26px ${family}`, text)),
  ]);

  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const page = canvas.getContext("2d")!;
  page.fillStyle = "#ffffff";
  page.fillRect(0, 0, WIDTH, HEIGHT);

  const write = (value: string, x: number, y: number, { size = 26, weight = 400, align = "left" as CanvasTextAlign, color = "#17291e" } = {}) => {
    page.font = `${weight} ${size}px ${family}`;
    page.textAlign = align;
    page.fillStyle = color;
    page.fillText(value, x, y);
  };
  const line = (y: number) => {
    page.fillStyle = "#dde7d6";
    page.fillRect(LEFT, y, RIGHT - LEFT, 2);
  };
  /** Writes text over as many lines as it needs and returns the next free y. */
  const wrap = (value: string, x: number, y: number, maxWidth: number) => {
    page.font = `400 26px ${family}`;
    let row = "";
    for (const word of value.split(/\s+/)) {
      if (row && page.measureText(`${row} ${word}`).width > maxWidth) {
        write(row, x, y);
        y += 38;
        row = word;
      } else row = row ? `${row} ${word}` : word;
    }
    write(row, x, y);
    return y + 38;
  };

  page.drawImage(logo, LEFT, 90, 298, 90);
  write("Invoice", RIGHT, 150, { size: 56, weight: 700, align: "right", color: "#1c5a3a" });
  line(220);

  write("Billed to", LEFT, 285, { weight: 700 });
  write(order.buyerName, LEFT, 327);
  write(order.buyerEmail, LEFT, 365);
  write(order.buyerPhone, LEFT, 403);
  const addressEnd = wrap(`${order.deliveryAddress}, ${order.deliveryDistrict}`, LEFT, 441, 500);

  write("Order date", 700, 285, { weight: 700 });
  write(formatDate(order.createdAt), RIGHT, 285, { align: "right" });
  write("Harvest date", 700, 327, { weight: 700 });
  write(formatDate(order.harvestDate), RIGHT, 327, { align: "right" });
  write("Payment", 700, 369, { weight: 700 });
  write("Paid", RIGHT, 369, { align: "right" });
  write("Transaction ID", 700, 411, { weight: 700 });
  write(order.tranId, RIGHT, 449, { align: "right", size: 24 });

  let y = Math.max(addressEnd, 480) + 50;
  page.fillStyle = "#1c5a3a";
  page.fillRect(LEFT, y, RIGHT - LEFT, 62);
  const head = { weight: 700, color: "#ffffff" };
  write("Harvest", LEFT + 24, y + 41, head);
  write("Quantity", 760, y + 41, { ...head, align: "right" });
  write("Per kg", 930, y + 41, { ...head, align: "right" });
  write("Amount", RIGHT - 24, y + 41, { ...head, align: "right" });

  y += 115;
  write(formatKg(order.quantityKg), 760, y, { align: "right" });
  write(formatMoney(order.pricePerKg), 930, y, { align: "right" });
  write(formatMoney(order.quantityKg * order.pricePerKg), RIGHT - 24, y, { align: "right" });
  y = wrap(order.batchTitle, LEFT + 24, y, 480);
  write(`Grown by ${order.farmName}`, LEFT + 24, y, { size: 23 });
  y += 35;
  line(y);

  y += 60;
  write("Delivery charge", 930, y, { align: "right" });
  write(formatMoney(order.deliveryCharge), RIGHT - 24, y, { align: "right" });
  y += 62;
  write("Total paid", 930, y, { size: 34, weight: 700, align: "right" });
  write(formatMoney(order.totalAmount), RIGHT - 24, y, { size: 34, weight: 700, align: "right" });

  line(HEIGHT - 170);
  write("Soshyo runs payments in test mode. No real money was taken for this order.", LEFT, HEIGHT - 120, { size: 23 });

  const pdf = new jsPDF({ unit: "mm", format: "a4" });
  pdf.addImage(canvas.toDataURL("image/jpeg", 0.92), "JPEG", 0, 0, 210, 297);
  pdf.save(`soshyo-invoice-${order.tranId}.pdf`);
}
