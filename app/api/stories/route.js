// app/api/stories/route.js
import { supabaseServer } from "@/lib/supabaseServer";
import slugify from "slugify";

export async function GET() {
  try {
    const { data, error } = await supabaseServer
      .from("stories")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;

    return new Response(JSON.stringify(data), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { title, category, subcategory, author, email, social_media, content } = body;

    if (!title || !category || !subcategory || !content) {
      return new Response(JSON.stringify({ error: "Missing required fields" }), { status: 400 });
    }

    const slug = slugify(title + "-" + Math.floor(Math.random() * 100000), {
      lower: true,
      strict: true,
    });

    const { data, error } = await supabaseServer
      .from("stories")
      .insert([{ title, category, subcategory, author, email, social_media, content, slug }])
      .select()
      .single();

    if (error) throw error;

    return new Response(JSON.stringify(data), { status: 201 });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}
