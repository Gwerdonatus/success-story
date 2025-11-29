"use client";

import { useEffect, useRef, useState } from "react";
import { FaRobot, FaTimes, FaPaperPlane, FaChevronUp, FaCopy } from "react-icons/fa";

// Story questions
const STORY_QUESTIONS = [
  { key: "name", text: "Let's start with your full name." },
  { key: "career", text: "Which career or industry did you focus on?" },
  { key: "decision", text: "What key decision or action pushed your career forward?" },
  { key: "challenge", text: "What was the biggest challenge you faced along the way?" },
  { key: "turningPoint", text: "Was there a turning point where things started shifting?" },
  { key: "lesson", text: "What's the most important lesson you've learned from your journey?" },
  { key: "advice", text: "If someone is starting today in your field, what advice would you give?" }
];

// Acknowledgment messages for each question type
const ACKNOWLEDGMENTS = {
  career: "Ah, that’s exciting! 🙂 I love hearing why you chose that path.",
  decision: "Wow! That’s a smart move 👍. It clearly shaped your journey.",
  challenge: "I can imagine how tough that must have been. Incredible perseverance!",
  turningPoint: "That’s inspiring! A real ‘aha’ moment in your journey. 🙂",
  lesson: "Absolutely, that’s a lesson everyone could benefit from. Great insight!",
  advice: "Solid advice — anyone reading this will appreciate it 👍."
};

// Function to extract first name intelligently
function extractFirstName(input) {
  const text = input.trim();

  // Regex patterns to match common ways people introduce themselves
  const patterns = [
    /my name is (\w+)/i,   // "My name is John"
    /i am (\w+)/i,         // "I am John"
    /i'm (\w+)/i,          // "I'm John"
    /call me (\w+)/i       // "Call me John"
  ];

  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match && match[1]) return match[1];
  }

  // Fallback: take the first word if no pattern matched
  return text.split(" ")[0];
}

export default function StoryMate() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: "intro",
      from: "bot",
      text: "Hi! I'm StoryMate from SuccessStory. I can help you share your story or learn about our website. What would you like to do?",
    },
  ]);
  const [task, setTask] = useState(null);
  const [qIndex, setQIndex] = useState(-1);
  const [pendingAnswer, setPendingAnswer] = useState("");
  const [answers, setAnswers] = useState({});
  const [typing, setTyping] = useState(false);
  const [copied, setCopied] = useState(false);
  const panelRef = useRef(null);
  const listRef = useRef(null);
  const [firstName, setFirstName] = useState("");

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, typing]);

  function pushMessage(msg) {
    setMessages((m) => [...m, { id: `${Date.now()}`, ...msg }]);
  }

  function startStoryInterview() {
    setTask("shareStory");
    pushMessage({ from: "bot", text: "Great! Let's share your story. I’ll ask you some questions and react to your answers along the way." });
    setTimeout(() => askNextQuestion(0), 800);
  }

  function startWebsiteTask() {
    setTask("learnWebsite");
    pushMessage({
      from: "bot",
      text: `SuccessStory is a platform designed to inspire and empower. 🌟
      
The website was inspired by Gui Donatus, who read many personal success stories and discovered how powerful stories can shape lives. We want to give everyone the chance to share their journey — the choices, challenges, lessons, and advice that shaped them.

Why write your story?
- It motivates others who are facing similar challenges.
- It preserves your experiences for the future.
- It allows readers to connect, learn, and get inspired.

How to use:
1. Share your story using our guided interview format.
2. Provide your contact info if you want readers to reach you.
3. Read other stories and get inspired.

Your story matters and can impact someone today. Ready to share yours?`
    });
  }

  function askNextQuestion(index) {
    if (index >= STORY_QUESTIONS.length) {
      setQIndex(STORY_QUESTIONS.length);

      const compiledAnswers = STORY_QUESTIONS.map(q => `**${q.text}**\n${answers[q.key] || "(no answer)"}\n`).join("\n");
      pushMessage({ from: "bot", text: "Awesome! 🎉 This is a guide based on your replies. Copy your answers and use them to create your perfect story on the main page." });
      pushMessage({ from: "bot", text: compiledAnswers });
      pushMessage({ from: "bot", text: "Once copied, you can go to the submit page and publish your story. Thanks for sharing your journey! I’m just a bot now, but I’ll improve soon 🙂." });
      return;
    }

    const q = STORY_QUESTIONS[index];
    setQIndex(index);
    setTyping(true);

    setTimeout(() => {
      setTyping(false);
      let questionText = q.text;
      if (firstName && index > 0 && index <= 2) {
        questionText = `${firstName}, ${q.text}`;
      }
      pushMessage({ from: "bot", text: questionText });
    }, 600 + Math.random() * 500);
  }

  function handleUserSubmit(e) {
    e && e.preventDefault();
    const val = pendingAnswer.trim();
    if (!val && qIndex < STORY_QUESTIONS.length) {
      pushMessage({ from: "bot", text: "Please provide some input. Even a few words work." });
      return;
    }

    const qKey = STORY_QUESTIONS[qIndex]?.key;
    setAnswers((a) => ({ ...a, [qKey]: val }));
    pushMessage({ from: "user", text: val || "(no answer provided)" });
    setPendingAnswer("");

    // Handle first name extraction
    if (qKey === "name" && val) {
      const first = extractFirstName(val);
      setFirstName(first);
      pushMessage({ from: "bot", text: `Nice to meet you, ${first} 🙂.` });
    } else if (qKey !== "name") {
      const ack = ACKNOWLEDGMENTS[qKey];
      pushMessage({ from: "bot", text: ack || "Nice 👍!" });
    }

    askNextQuestion(qIndex + 1);
  }

  function copyAllAnswers() {
    const compiled = STORY_QUESTIONS.map(q => `${q.text}\n${answers[q.key] || ""}`).join("\n\n");
    navigator.clipboard.writeText(compiled);
    setCopied(true);
    pushMessage({ from: "bot", text: "Copied! You can now paste your story on the submit page." });
  }

  function toggleOpen() {
    setOpen((o) => !o);
  }

  // Cancel/Reset bot
  function cancelBot() {
    setOpen(false);
    setTask(null);
    setQIndex(-1);
    setPendingAnswer("");
    setAnswers({});
    setMessages([
      {
        id: "intro",
        from: "bot",
        text: "Hi! I'm StoryMate from SuccessStory. I can help you share your story or learn about our website. What would you like to do?",
      },
    ]);
    setFirstName("");
    setCopied(false);
  }

  function handleTaskChoice(choice) {
    if (choice === "shareStory") startStoryInterview();
    else startWebsiteTask();
  }

  return (
    <>
      {/* Floating Button */}
      <div className="fixed z-9999 right-6 bottom-6 flex flex-col items-end gap-3">
        {open && (
          <button onClick={() => setOpen(false)} className="bg-white/10 hover:bg-white/20 text-white rounded-full p-2 shadow-lg flex items-center gap-2">
            <FaChevronUp /> Close
          </button>
        )}
        <button onClick={toggleOpen} aria-label="Open StoryMate" className="bg-linear-to-br from-[#8b5a44] to-[#a36852] hover:from-[#9c6a52] hover:to-[#b07b63] text-white w-14 h-14 rounded-full shadow-2xl flex items-center justify-center border border-white/20">
          <FaRobot size={18} />
        </button>
      </div>

      {/* Chat Panel */}
      {open && (
        <div ref={panelRef} className="fixed right-6 bottom-20 w-[380px] max-h-[78vh] bg-linear-to-b from-white/6 to-black/10 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl z-9999 overflow-hidden flex flex-col">
          {/* Header with Cancel X */}
          <div className="px-4 py-3 flex items-center justify-between border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="bg-white/10 rounded-full p-2">
                <FaRobot className="text-white" />
              </div>
              <div>
                <div className="text-white font-semibold">StoryMate</div>
                <div className="text-xs text-white/70">Your story assistant</div>
              </div>
            </div>
            <button onClick={cancelBot} className="text-white hover:text-red-400">
              <FaTimes />
            </button>
          </div>

          {/* Messages */}
          <div ref={listRef} className="flex-1 overflow-auto p-4 space-y-3">
            {messages.length === 0 && <div className="text-white/70 text-sm">Say hi — StoryMate will guide you.</div>}
            {messages.map((m) => (
              <div key={m.id} className={`max-w-full ${m.from === "bot" ? "text-left" : "text-right"}`}>
                <div className={`inline-block px-3 py-2 rounded-lg ${m.from === "bot" ? "bg-white/10 text-white" : "bg-[#8b5a44] text-white"}`}>
                  <div className="whitespace-pre-line text-sm">{m.text}</div>
                </div>
              </div>
            ))}
            {typing && (
              <div className="text-left">
                <div className="inline-block px-3 py-2 rounded-lg bg-white/10 text-white text-sm">
                  <span className="animate-pulse">StoryMate is typing…</span>
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <form onSubmit={handleUserSubmit} className="px-4 py-3 border-t border-white/10">
            {!task && (
              <div className="flex gap-2 mb-2">
                <button type="button" onClick={() => handleTaskChoice("shareStory")} className="px-3 py-2 rounded-md bg-[#8b5a44] hover:bg-[#9c6a52] text-white flex-1">
                  Share your story
                </button>
                <button type="button" onClick={() => handleTaskChoice("learnWebsite")} className="px-3 py-2 rounded-md bg-white/5 hover:bg-white/10 text-white flex-1">
                  Learn about website
                </button>
              </div>
            )}

            {task === "shareStory" && qIndex < STORY_QUESTIONS.length && (
              <div className="flex gap-2 mb-2">
                <input
                  value={pendingAnswer}
                  onChange={(e) => setPendingAnswer(e.target.value)}
                  placeholder="Type your answer..."
                  className="flex-1 rounded-xl px-3 py-2 bg-white/5 text-white placeholder:text-white/60 focus:outline-none"
                />
                <button type="submit" className="ml-2 bg-[#8b5a44] hover:bg-[#9c6a52] p-2 rounded-xl flex items-center justify-center">
                  <FaPaperPlane />
                </button>
              </div>
            )}

            {task === "shareStory" && qIndex >= STORY_QUESTIONS.length && (
              <div className="flex items-center justify-between mt-2 gap-2">
                <button onClick={copyAllAnswers} className="flex-1 flex items-center gap-2 justify-center bg-white/10 hover:bg-white/20 text-white px-3 py-2 rounded-md">
                  <FaCopy /> {copied ? "Copied!" : "Copy all"}
                </button>
                <a href="/submit" className="flex-1 text-center bg-[#8b5a44] hover:bg-[#9c6a52] text-white px-3 py-2 rounded-md">
                  Go to Submit
                </a>
              </div>
            )}
          </form>
        </div>
      )}
    </>
  );
}
