// app/api/stories/[slug]/route.js
import { supabaseServer } from "@/lib/supabaseServer";

export async function GET(req, context) {
  const { slug } = await context.params;

  const { data, error } = await supabaseServer
    .from("stories")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error || !data) {
    return new Response(JSON.stringify({ message: "Story not found" }), {
      status: 404
    });
  }

  return new Response(JSON.stringify(data), {
    status: 200,
    headers: { "Content-Type": "application/json" }
  });
}

export async function POST(req, context) {
  const { slug } = await context.params;

  const { data: story, error: fetchError } = await supabaseServer
    .from("stories")
    .select("*")
    .eq("slug", slug)
    .single();

  if (fetchError || !story) {
    return new Response(JSON.stringify({ message: "Story not found" }), {
      status: 404
    });
  }

  const newClaps = (story.claps || 0) + 1;

  const { data, error } = await supabaseServer
    .from("stories")
    .update({ claps: newClaps })
    .eq("slug", slug)
    .select()
    .single();

  if (error) {
    return new Response(JSON.stringify({ message: "Failed to update claps" }), {
      status: 500
    });
  }

  return new Response(JSON.stringify({ story: data }), {
    status: 200,
    headers: { "Content-Type": "application/json" }
  });
}
