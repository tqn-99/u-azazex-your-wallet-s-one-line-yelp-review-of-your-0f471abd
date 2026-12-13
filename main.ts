// Sudut review: dompet sebagai saksi bisu yang akhirnya bicara di Yelp.
// Bintang dua bukan karena dompetnya rusak, tapi karena pemiliknya ceroboh:
// enam tahun terjepit, isinya kupon kedaluwarsa dan gift card sisa receh,
// sementara uang besar justru habis untuk lilin berbentuk croissant.
// Punchline "I kept the receipts" membalik posisi: dompet yang dituduh
// menghabiskan uang ternyata satu-satunya yang menyimpan bukti.
// Detail spesifik (14 kupon, $3.17, $63) membuat keluhannya terasa nyata.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "★★☆☆☆ Six years under Dave's left cheek, holding 14 expired coupons and a $3.17 gift card. Still found $63 for a croissant-shaped candle, then asks where it all went. Sir, I kept the receipts.";

if (entry.length < 1 || entry.length > 199) {
  throw new Error(`Entry harus 1-199 karakter, aktual: ${entry.length}`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("Entry harus tepat satu baris.");
}

const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(`OK: ${entry.length} karakter, satu baris, ditulis ke ${join(outputDir, "entry.txt")}`);
