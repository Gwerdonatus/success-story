"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import { Inter } from "next/font/google";

const inter = Inter({ weight: "600", subsets: ["latin"] });

export default function SubmitPage() {
  const [form, setForm] = useState({
    title: "",
    category: "",
    subcategory: "",
    customSubcategory: "",
    author: "",
    email: "",
    socialMedia: "",
    content: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [subcategories, setSubcategories] = useState([]);
  const [openCategory, setOpenCategory] = useState(false);
  const [openSubcategory, setOpenSubcategory] = useState(false);
  const router = useRouter();

  const categories = {
    Technology: [
      "Software Development",
      "Cyber Security",
      "AI & Machine Learning",
      "Data Science",
      "Networking",
      "Cloud Computing",
      "Web Development",
      "Mobile Development",
      "DevOps",
      "Game Development",
      "Others",
    ],
    Health: ["Fitness", "Mental Health", "Nutrition", "Medicine", "Yoga", "Physical Therapy", "Wellness Coaching", "Others"],
    Finance: ["Investment Banking", "Accounting", "Stock Trading", "Financial Planning", "Fintech", "Insurance", "Others"],
    Education: ["Teaching", "E-learning", "Tutoring", "Curriculum Design", "Research", "Others"],
    Arts: ["Writing", "Music", "Dance", "Painting", "Photography", "Film & Video", "Fashion Design", "Others"],
    Law: ["Corporate Law", "Criminal Law", "Intellectual Property", "Legal Consultancy", "Others"],
    Entrepreneurship: ["Startups", "Business Development", "Marketing", "Operations", "Social Enterprises", "Others"],
    Sciences: ["Physics", "Chemistry", "Biology", "Astronomy", "Environmental Science", "Others"],
    Others: ["Specify your own...", "Others"],
  };

  useEffect(() => {
    setForm((f) => ({ ...f, subcategory: "", customSubcategory: "" }));
    setSubcategories(form.category ? categories[form.category] : []);
  }, [form.category]);

  function update(field, val) {
    setForm((f) => ({ ...f, [field]: val }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    const subcat = form.subcategory === "Specify your own..." || form.subcategory === "Others"
      ? form.customSubcategory
      : form.subcategory;

    if (!form.title || !form.category || !subcat || !form.content) {
      setError("Title, category, subcategory, and story content are required.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/stories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, subcategory: subcat }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to submit");
      // success — redirect to stories listing (it will fetch DB + static)
      setSuccess("Thanks — your story has been submitted!");
      setForm({
        title: "",
        category: "",
        subcategory: "",
        customSubcategory: "",
        author: "",
        email: "",
        socialMedia: "",
        content: "",
      });
      router.push("/stories");
    } catch (err) {
      setError(err.message || "Submission failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="relative min-h-screen text-white overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-linear-to-b from-[#4a2c24] via-[#5b382e] to-[#2f1a14]" />
      <div className="absolute inset-0 bg-black/30 backdrop-blur-md" />

      <Header />

      <main className="relative z-10 flex flex-col items-center justify-center px-6 py-20">
        <div className="w-full max-w-3xl bg-white/20 backdrop-blur-xl border border-white/20 rounded-3xl p-10 shadow-2xl">
          <h1 className={`${inter.className} text-3xl md:text-4xl font-semibold mb-4 text-center`}>
            Share Your Success Story
          </h1>
          <p className="text-center text-white/80 mb-8 text-sm md:text-base">
            Short, honest, and helpful — your experience will inspire someone else.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Title */}
            <input value={form.title} onChange={(e) => update("title", e.target.value)} placeholder="Title"
              className="w-full p-4 rounded-xl bg-white/20 border border-white/30 placeholder:text-white/60 text-white focus:outline-none focus:ring-2 focus:ring-[#8b5a44] transition-all" />

            {/* Category */}
            <div className="relative w-full">
              <div className="w-full p-4 rounded-xl bg-white text-black cursor-pointer flex justify-between items-center" onClick={() => setOpenCategory(!openCategory)}>
                {form.category || "Select Category"} <span className="ml-2">▾</span>
              </div>
              {openCategory && (
                <div className="absolute w-full mt-1 max-h-60 overflow-auto bg-white rounded-xl shadow-lg z-20">
                  {Object.keys(categories).map(cat => (
                    <div key={cat} onClick={() => { update("category", cat); setOpenCategory(false); }} className="px-4 py-3 cursor-pointer hover:bg-gray-100 transition text-black">
                      {cat}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Subcategory */}
            {form.category && (
              <div className="relative w-full">
                <div className="w-full p-4 rounded-xl bg-white text-black cursor-pointer flex justify-between items-center" onClick={() => setOpenSubcategory(!openSubcategory)}>
                  {form.subcategory || "Select Subcategory"} <span className="ml-2">▾</span>
                </div>
                {openSubcategory && (
                  <div className="absolute w-full mt-1 max-h-60 overflow-auto bg-white rounded-xl shadow-lg z-20">
                    {subcategories.map(sub => (
                      <div key={sub} onClick={() => { update("subcategory", sub); setOpenSubcategory(false); }} className="px-4 py-3 cursor-pointer hover:bg-gray-100 transition text-black">
                        {sub}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {(form.subcategory === "Specify your own..." || form.subcategory === "Others") && (
              <input value={form.customSubcategory} onChange={(e) => update("customSubcategory", e.target.value)} placeholder="Specify your own subcategory" className="w-full p-4 rounded-xl bg-white/20 border border-white/30 placeholder:text-white/60 text-white focus:outline-none focus:ring-2 focus:ring-[#8b5a44] transition-all" />
            )}

            <input value={form.author} onChange={(e) => update("author", e.target.value)} placeholder="Author (optional)" className="w-full p-4 rounded-xl bg-white/20 border border-white/30 placeholder:text-white/60 text-white focus:outline-none focus:ring-2 focus:ring-[#8b5a44] transition-all" />

            <input value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="Email (optional)" type="email" className="w-full p-4 rounded-xl bg-white/20 border border-white/30 placeholder:text-white/60 text-white focus:outline-none focus:ring-2 focus:ring-[#8b5a44] transition-all" />

            <input value={form.socialMedia} onChange={(e) => update("socialMedia", e.target.value)} placeholder="Social Media Handle (optional)" className="w-full p-4 rounded-xl bg-white/20 border border-white/30 placeholder:text-white/60 text-white focus:outline-none focus:ring-2 focus:ring-[#8b5a44] transition-all" />

            <textarea value={form.content} onChange={(e) => update("content", e.target.value)} rows="8" placeholder="Tell your story..." className="w-full p-4 rounded-xl bg-white/20 border border-white/30 placeholder:text-white/60 text-white focus:outline-none focus:ring-2 focus:ring-[#8b5a44] transition-all" />

            {error && <p className="text-red-400 text-center">{error}</p>}
            {success && <p className="text-green-400 text-center">{success}</p>}

            <div className="text-center">
              <button type="submit" disabled={loading} className="px-6 py-3 rounded-full bg-linear-to-r from-[#8b5a44]/80 to-[#a36852]/80 text-white font-semibold hover:from-[#9c6a52]/90 hover:to-[#b07b63]/90 transition-all duration-300">
                {loading ? "Submitting..." : "Submit"}
              </button>
            </div>
          </form>
        </div>
      </main>
    </section>
  );
}
