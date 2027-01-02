import { isAdmin } from "@/lib/auth";
import { createEssay } from "@/lib/store";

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
  const description = String(form.get("description") || "").trim();
  const body = String(form.get("body") || "").trim();

  if (!title) return Response.json({ error: "প্রবন্ধের নাম লিখুন।" }, { status: 400 });
  if (!tag) return Response.json({ error: "প্রবন্ধের ধরন লিখুন।" }, { status: 400 });
  if (!description) return Response.json({ error: "সারসংক্ষেপ লিখুন।" }, { status: 400 });
  if (!body) return Response.json({ error: "সম্পূর্ণ প্রবন্ধ লিখুন।" }, { status: 400 });

  try {
    const essay = createEssay({ title, tag, description, body });
    return Response.json({ ok: true, slug: essay.slug });
  } catch (error) {
    void error;
    return Response.json({ error: "প্রবন্ধ সংরক্ষণ করা যায়নি।" }, { status: 500 });
  }
}
