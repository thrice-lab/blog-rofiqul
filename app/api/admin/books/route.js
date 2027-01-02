import fs from "node:fs/promises";
import path from "node:path";
import { isAdmin } from "@/lib/auth";
import { UPLOADS_DIR, createBook } from "@/lib/store";
import { site } from "@/data/site";

const IMAGE_TYPES = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/svg+xml": "svg",
};

const IMAGE_EXTS = {
  ".jpg": "jpg",
  ".jpeg": "jpg",
  ".png": "png",
  ".webp": "webp",
  ".gif": "gif",
  ".svg": "svg",
};

const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
const MAX_PDF_BYTES = 100 * 1024 * 1024;

function imageExt(file) {
  if (IMAGE_TYPES[file.type]) return IMAGE_TYPES[file.type];
  const ext = path.extname(file.name || "").toLowerCase();
  return IMAGE_EXTS[ext] || null;
}

export async function POST(request) {
  if (!(await isAdmin())) {
    return Response.json({ error: "প্রবেশ অনুমোদিত নয়। আবার লগইন করুন।" }, { status: 401 });
  }

  let form;
  try {
    form = await request.formData();
  } catch (error) {
    void error;
    return Response.json({ error: "ফর্মের তথ্য পড়া যায়নি।" }, { status: 400 });
  }

  const title = String(form.get("title") || "").trim();
  const tag = String(form.get("tag") || "").trim();
  const year = String(form.get("year") || "").trim();
  const summary = String(form.get("summary") || "").trim();
  const cover = form.get("cover");
  const pdf = form.get("pdf");

  if (!title) return Response.json({ error: "বইয়ের নাম লিখুন।" }, { status: 400 });
  if (!tag) return Response.json({ error: "বইয়ের বিষয় বা ধরন লিখুন।" }, { status: 400 });
  if (!summary) return Response.json({ error: "সারসংক্ষেপ লিখুন।" }, { status: 400 });

  if (!cover || typeof cover === "string" || cover.size === 0) {
    return Response.json({ error: "প্রচ্ছদের ছবি নির্বাচন করুন।" }, { status: 400 });
  }
  const ext = imageExt(cover);
  if (!ext) {
    return Response.json(
      { error: "ছবির ধরন সমর্থিত নয়। JPG, PNG, WEBP, GIF বা SVG দিন।" },
      { status: 400 }
    );
  }
  if (cover.size > MAX_IMAGE_BYTES) {
    return Response.json({ error: "ছবির আকার ৮ MB এর বেশি হতে পারবে না।" }, { status: 400 });
  }

  if (!pdf || typeof pdf === "string" || pdf.size === 0) {
    return Response.json({ error: "বইয়ের PDF নির্বাচন করুন।" }, { status: 400 });
  }
  const pdfName = pdf.name || "";
  const isPdf =
    pdf.type === "application/pdf" || pdfName.toLowerCase().endsWith(".pdf");
  if (!isPdf) {
    return Response.json({ error: "শুধু PDF ফাইল আপলোড করুন।" }, { status: 400 });
  }
  if (pdf.size > MAX_PDF_BYTES) {
    return Response.json({ error: "PDF এর আকার ১০০ MB এর বেশি হতে পারবে না।" }, { status: 400 });
  }

  const tmpId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const coverPath = path.join(UPLOADS_DIR, "covers", `${tmpId}.${ext}`);
  const pdfPath = path.join(UPLOADS_DIR, "books", `${tmpId}.pdf`);

  try {
    await fs.mkdir(path.dirname(coverPath), { recursive: true });
    await fs.mkdir(path.dirname(pdfPath), { recursive: true });
    await fs.writeFile(coverPath, Buffer.from(await cover.arrayBuffer()));
    await fs.writeFile(pdfPath, Buffer.from(await pdf.arrayBuffer()));

    const book = createBook({
      title,
      writer: site.name,
      tag,
      year,
      summary,
      cover: `/uploads/covers/${tmpId}.${ext}`,
      pdf: `/uploads/books/${tmpId}.pdf`,
    });

    return Response.json({ ok: true, slug: book.slug });
  } catch (error) {
    void error;
    return Response.json({ error: "ফাইল সংরক্ষণ করা যায়নি।" }, { status: 500 });
  }
}
