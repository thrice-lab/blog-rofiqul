import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { connection } from "next/server";
import { books as seedBooks } from "@/data/books";
import { essays as seedEssays } from "@/data/essays";

export const STORAGE_DIR = path.join(process.cwd(), "storage");
export const UPLOADS_DIR = path.join(STORAGE_DIR, "uploads");
const DB_FILE = path.join(STORAGE_DIR, "db.json");

function ensureStorage() {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

function seedDb() {
  return {
    books: seedBooks.map((book) => ({ ...book })),
    essays: seedEssays.map((essay) => ({ ...essay })),
  };
}

function readDb() {
  ensureStorage();
  if (!fs.existsSync(DB_FILE)) {
    const db = seedDb();
    writeDb(db);
    return db;
  }
  try {
    const parsed = JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
    if (Array.isArray(parsed.books) && Array.isArray(parsed.essays)) return parsed;
  } catch (error) {
    void error;
  }
  return seedDb();
}

function writeDb(db) {
  ensureStorage();
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), "utf8");
}

export async function getBooks() {
  await connection();
  return readDb().books;
}

export async function getEssays() {
  await connection();
  return readDb().essays;
}

export async function getEssay(slug) {
  await connection();
  const essay = readDb().essays.find((item) => item.slug === slug);
  return essay || null;
}

function makeSlug(title, prefix, existingSlugs) {
  const ascii = String(title)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  const base = ascii.length >= 3 ? ascii : `${prefix}-${crypto.randomBytes(4).toString("hex")}`;
  let slug = base;
  let counter = 2;
  while (existingSlugs.includes(slug)) {
    slug = `${base}-${counter}`;
    counter += 1;
  }
  return slug;
}

export function createBook({ title, writer, tag, year, summary, cover, pdf }) {
  const db = readDb();
  const slug = makeSlug(title, "book", db.books.map((item) => item.slug));
  const book = { slug, title, writer, tag, year, cover, summary, pdf };
  db.books = [book, ...db.books];
  writeDb(db);
  return book;
}

export function createEssay({ title, tag, description, body }) {
  const db = readDb();
  const slug = makeSlug(title, "essay", db.essays.map((item) => item.slug));
  const essay = {
    slug,
    tag,
    title,
    lead: "সংক্ষেপ:",
    description,
    body: textToEssayBlocks(body),
  };
  db.essays = [essay, ...db.essays];
  writeDb(db);
  return essay;
}

export function textToEssayBlocks(text) {
  const blocks = [];
  const paragraphs = String(text)
    .replace(/\r\n/g, "\n")
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean);

  for (const paragraph of paragraphs) {
    const lines = paragraph
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    if (lines.length > 0 && lines.every((line) => /^[-*•]\s+/.test(line))) {
      blocks.push({
        type: "ul",
        items: lines.map((line) => line.replace(/^[-*•]\s+/, "")),
      });
    } else if (lines.length === 1 && /^##\s+/.test(lines[0])) {
      blocks.push({ type: "h2", text: lines[0].replace(/^##\s+/, "") });
    } else {
      blocks.push({ type: "p", text: lines.join(" ") });
    }
  }

  return blocks;
}
