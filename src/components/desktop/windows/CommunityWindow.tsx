import { useState, useRef, useEffect } from "react";
import { Window } from "../Window";
import { Hash, Send, Plus, Smile, Paperclip, Image, Film, AtSign } from "lucide-react";

interface Message {
  id: number;
  user: string;
  avatar: string;
  text: string;
  time: string;
  type: "text" | "image" | "gif" | "video" | "code" | "system";
  reactions?: { emoji: string; count: number }[];
  mediaUrl?: string;
}

interface Channel {
  id: string;
  name: string;
  icon: string;
  unread: number;
}

const CHANNELS: Channel[] = [
  { id: "general", name: "general", icon: "💬", unread: 3 },
  { id: "web3", name: "web3", icon: "🔗", unread: 1 },
  { id: "ai-ml", name: "ai-ml", icon: "🤖", unread: 0 },
  { id: "help", name: "help", icon: "❓", unread: 5 },
  { id: "random", name: "random", icon: "🎲", unread: 2 },
  { id: "showcase", name: "showcase", icon: "🌟", unread: 0 },
];

const USERS = [
  { name: "Alex Chen", avatar: "👨‍💻", status: "online", role: "Instructor" },
  { name: "Dr. Sarah Kim", avatar: "👩‍🔬", status: "online", role: "Instructor" },
  { name: "Jordan Lee", avatar: "🧑‍🎨", status: "idle", role: "Instructor" },
  { name: "Emma Rodriguez", avatar: "👩‍💼", status: "online", role: "Instructor" },
  { name: "You", avatar: "😎", status: "online", role: "Student" },
  { name: "Crypto_Dave", avatar: "🦊", status: "online", role: "Student" },
  { name: "AIenthusiast", avatar: "🤖", status: "idle", role: "Student" },
  { name: "WebDev_Sara", avatar: "💻", status: "offline", role: "Student" },
];

const SAMPLE_MESSAGES: Record<string, Message[]> = {
  general: [
    { id: 1, user: "System", avatar: "🤖", text: "Welcome to EduNexuZ Community! 🎉 This is the general channel.", time: "09:00", type: "system" },
    { id: 2, user: "Alex Chen", avatar: "👨‍💻", text: "Hey everyone! Just published the new Web3 module. Check it out in Courses!", time: "09:15", type: "text", reactions: [{ emoji: "🔥", count: 5 }, { emoji: "👏", count: 3 }] },
    { id: 3, user: "Crypto_Dave", avatar: "🦊", text: "Just completed the DeFi section! The interactive smart contract examples are 🔥", time: "09:32", type: "text", reactions: [{ emoji: "💯", count: 2 }] },
    { id: 4, user: "Dr. Sarah Kim", avatar: "👩‍🔬", text: "Reminder: AI/ML office hours today at 3pm in the Live Classroom. Bring your questions!", time: "10:00", type: "text" },
    { id: 5, user: "AIenthusiast", avatar: "🤖", text: "Check out this neural network visualization I made:", time: "10:15", type: "text" },
    { id: 6, user: "AIenthusiast", avatar: "🤖", text: "", time: "10:15", type: "image", mediaUrl: "https://picsum.photos/400/250?random=1" },
    { id: 7, user: "Emma Rodriguez", avatar: "👩‍💼", text: "Great work! The community is growing so fast 📈", time: "10:30", type: "text", reactions: [{ emoji: "❤️", count: 7 }] },
  ],
  web3: [
    { id: 100, user: "System", avatar: "🤖", text: "Channel #web3 — Discuss blockchain, smart contracts, and decentralized tech", time: "08:00", type: "system" },
    { id: 101, user: "Alex Chen", avatar: "👨‍💻", text: "Today's topic: Understanding gas fees on Ethereum vs Layer 2 solutions", time: "09:00", type: "text" },
    { id: 102, user: "Crypto_Dave", avatar: "🦊", text: "I've been experimenting with Arbitrum. Gas costs are like 1/10th of mainnet!", time: "09:20", type: "text" },
  ],
  "ai-ml": [
    { id: 200, user: "System", avatar: "🤖", text: "Channel #ai-ml — Machine learning, neural networks, and AI discussions", time: "08:00", type: "system" },
    { id: 201, user: "Dr. Sarah Kim", avatar: "👩‍🔬", text: "New transformer architecture paper dropped. Thoughts?", time: "11:00", type: "text" },
  ],
  help: [
    { id: 300, user: "System", avatar: "🤖", text: "Channel #help — Get help from instructors and peers", time: "08:00", type: "system" },
    { id: 301, user: "WebDev_Sara", avatar: "💻", text: "Can someone help me understand recursive backtracking?", time: "14:00", type: "text" },
  ],
  random: [
    { id: 400, user: "System", avatar: "🤖", text: "Channel #random — Off-topic fun! Share memes, music, and more", time: "08:00", type: "system" },
    { id: 401, user: "Crypto_Dave", avatar: "🦊", text: "What do you call a programmer who doesn't use dark mode? A monster 😂", time: "12:00", type: "text", reactions: [{ emoji: "😂", count: 12 }, { emoji: "💀", count: 4 }] },
  ],
  showcase: [
    { id: 500, user: "System", avatar: "🤖", text: "Channel #showcase — Share your projects, achievements, and creations!", time: "08:00", type: "system" },
  ],
};

const GIF_COLLECTION = [
  "https://media.giphy.com/media/VbnUQpnihPSIgIXuZv/giphy.gif",
  "https://media.giphy.com/media/LmNwrBhejkK9EFP504/giphy.gif",
  "https://media.giphy.com/media/du3J3cXyzhj75IOgvA/giphy.gif",
  "https://media.giphy.com/media/13HgwGsXF0aiGY/giphy.gif",
];

const EMOJI_LIST = ["😀", "😂", "🔥", "❤️", "👏", "💯", "🚀", "🎉", "👀", "💻", "🤖", "🌟", "👍", "✨", "💡", "🧠"];

export function CommunityWindow() {
  const [activeChannel, setActiveChannel] = useState("general");
  const [messages, setMessages] = useState<Record<string, Message[]>>(SAMPLE_MESSAGES);
  const [input, setInput] = useState("");
  const [showEmoji, setShowEmoji] = useState(false);
  const [showGifs, setShowGifs] = useState(false);
  const [showUsers, setShowUsers] = useState(true);
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const channelMessages = messages[activeChannel] || [];

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [channelMessages.length]);

  const sendMessage = (text: string, type: Message["type"] = "text", mediaUrl?: string) => {
    if (!text.trim() && type === "text") return;
    const msg: Message = {
      id: Date.now(),
      user: "You",
      avatar: "😎",
      text: text.trim(),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      type,
      mediaUrl,
    };
    setMessages((prev) => ({
      ...prev,
      [activeChannel]: [...(prev[activeChannel] || []), msg],
    }));
    setInput("");
    setShowEmoji(false);
    setShowGifs(false);

    // Simulate typing response
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      const botReplies = [
        "That's a great point! 🎯",
        "Interesting perspective! Let me think about that.",
        "Totally agree! 🙌",
        "Welcome to the conversation! 👋",
        "Love the energy in this channel! 🔥",
      ];
      const reply: Message = {
        id: Date.now() + 1,
        user: USERS[Math.floor(Math.random() * 4)].name,
        avatar: USERS[Math.floor(Math.random() * 4)].avatar,
        text: botReplies[Math.floor(Math.random() * botReplies.length)],
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        type: "text",
      };
      setMessages((prev) => ({
        ...prev,
        [activeChannel]: [...(prev[activeChannel] || []), reply],
      }));
    }, 1500 + Math.random() * 2000);
  };

  const addReaction = (msgId: number, emoji: string) => {
    setMessages((prev) => ({
      ...prev,
      [activeChannel]: (prev[activeChannel] || []).map((m) => {
        if (m.id !== msgId) return m;
        const existing = m.reactions?.find((r) => r.emoji === emoji);
        if (existing) {
          return { ...m, reactions: m.reactions!.map((r) => r.emoji === emoji ? { ...r, count: r.count + 1 } : r) };
        }
        return { ...m, reactions: [...(m.reactions || []), { emoji, count: 1 }] };
      }),
    }));
  };

  return (
    <Window id="community">
      <div className="flex h-full" style={{ background: "#0f0f14" }}>
        {/* Channel sidebar */}
        <div className="w-52 shrink-0 flex flex-col border-r" style={{ borderColor: "rgba(255,255,255,0.06)", background: "rgba(12,12,18,0.95)" }}>
          <div className="px-4 py-3 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
            <h3 className="text-amber-400 font-mono text-xs uppercase tracking-[0.2em]">
              EduNexuZ Community
            </h3>
          </div>
          <div className="flex-1 overflow-auto py-2">
            <div className="px-3 mb-1 text-[10px] uppercase tracking-wider text-gray-600">Channels</div>
            {CHANNELS.map((ch) => (
              <button
                key={ch.id}
                onClick={() => setActiveChannel(ch.id)}
                className={`flex items-center justify-between w-full px-3 py-1.5 text-xs transition-all ${
                  activeChannel === ch.id
                    ? "bg-amber-500/10 text-amber-400"
                    : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
                }`}
              >
                <span className="flex items-center gap-2">
                  <Hash className="h-3.5 w-3.5" />
                  {ch.name}
                </span>
                {ch.unread > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-amber-500 text-black font-bold">
                    {ch.unread}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Chat area */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Channel header */}
          <div className="flex items-center justify-between px-4 py-2.5 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
            <div className="flex items-center gap-2">
              <Hash className="h-4 w-4 text-gray-500" />
              <span className="text-white font-medium text-sm">{activeChannel}</span>
            </div>
            <button
              onClick={() => setShowUsers(!showUsers)}
              className={`text-xs px-2 py-1 rounded transition-all ${showUsers ? "text-amber-400 bg-amber-500/10" : "text-gray-500 hover:text-gray-300"}`}
            >
              <AtSign className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-1 min-h-0">
            {/* Messages */}
            <div className="flex-1 flex flex-col min-w-0">
              <div ref={scrollRef} className="flex-1 overflow-auto p-4 space-y-4">
                {channelMessages.map((msg) => (
                  <div key={msg.id} className={`group flex gap-3 ${msg.type === "system" ? "justify-center" : ""}`}>
                    {msg.type === "system" ? (
                      <div className="px-4 py-1.5 rounded-full text-xs text-cyan-400/70" style={{ background: "rgba(0,200,255,0.05)" }}>
                        {msg.text}
                      </div>
                    ) : (
                      <>
                        <div className="text-2xl shrink-0 mt-0.5">{msg.avatar}</div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 mb-0.5">
                            <span className={`text-sm font-medium ${msg.user === "You" ? "text-amber-400" : "text-white"}`}>
                              {msg.user}
                            </span>
                            <span className="text-[10px] text-gray-600">{msg.time}</span>
                          </div>
                          {msg.text && (
                            <p className="text-sm text-gray-300 leading-relaxed break-words">{msg.text}</p>
                          )}
                          {msg.type === "image" && msg.mediaUrl && (
                            <img src={msg.mediaUrl} alt="" className="mt-2 rounded-lg max-w-xs max-h-48 object-cover border" style={{ borderColor: "rgba(255,255,255,0.06)" }} />
                          )}
                          {msg.type === "gif" && msg.mediaUrl && (
                            <img src={msg.mediaUrl} alt="GIF" className="mt-2 rounded-lg max-w-xs max-h-48 object-cover" />
                          )}
                          {msg.reactions && msg.reactions.length > 0 && (
                            <div className="flex gap-1 mt-1.5">
                              {msg.reactions.map((r, i) => (
                                <button
                                  key={i}
                                  onClick={() => addReaction(msg.id, r.emoji)}
                                  className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs transition-all hover:scale-105"
                                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
                                >
                                  {r.emoji} <span className="text-gray-400">{r.count}</span>
                                </button>
                              ))}
                              <button
                                className="opacity-0 group-hover:opacity-100 flex items-center px-2 py-0.5 rounded-full text-xs text-gray-600 hover:text-gray-400 transition-all"
                                style={{ background: "rgba(255,255,255,0.03)" }}
                                onClick={() => addReaction(msg.id, EMOJI_LIST[Math.floor(Math.random() * EMOJI_LIST.length)])}
                              >
                                +
                              </button>
                            </div>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                ))}
                {typing && (
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <span className="flex gap-0.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-gray-500 animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="h-1.5 w-1.5 rounded-full bg-gray-500 animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="h-1.5 w-1.5 rounded-full bg-gray-500 animate-bounce" style={{ animationDelay: "300ms" }} />
                    </span>
                    Someone is typing...
                  </div>
                )}
              </div>

              {/* Input area */}
              <div className="px-4 py-3 border-t relative" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
                {/* Emoji picker */}
                {showEmoji && (
                  <div className="absolute bottom-full left-4 mb-2 p-3 rounded-lg grid grid-cols-8 gap-1" style={{ background: "#1a1a24", border: "1px solid rgba(255,255,255,0.08)", boxShadow: "0 10px 40px rgba(0,0,0,0.5)" }}>
                    {EMOJI_LIST.map((e) => (
                      <button key={e} onClick={() => setInput((i) => i + e)} className="p-1.5 rounded hover:bg-white/10 text-lg transition-all hover:scale-125">
                        {e}
                      </button>
                    ))}
                  </div>
                )}
                {/* GIF picker */}
                {showGifs && (
                  <div className="absolute bottom-full left-4 mb-2 p-3 rounded-lg grid grid-cols-2 gap-2 w-80" style={{ background: "#1a1a24", border: "1px solid rgba(255,255,255,0.08)", boxShadow: "0 10px 40px rgba(0,0,0,0.5)" }}>
                    <div className="col-span-2 text-xs text-gray-500 mb-1">Popular GIFs</div>
                    {GIF_COLLECTION.map((url, i) => (
                      <button
                        key={i}
                        onClick={() => sendMessage("", "gif", url)}
                        className="rounded-md overflow-hidden hover:ring-2 ring-amber-500 transition-all"
                      >
                        <img src={url} alt="GIF" className="w-full h-24 object-cover" loading="lazy" />
                      </button>
                    ))}
                  </div>
                )}
                <form onSubmit={(e) => { e.preventDefault(); sendMessage(input); }} className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <button type="button" onClick={() => { setShowEmoji(!showEmoji); setShowGifs(false); }}
                      className="grid place-items-center h-8 w-8 rounded text-gray-500 hover:text-amber-400 hover:bg-white/5 transition-all">
                      <Smile className="h-4 w-4" />
                    </button>
                    <button type="button" onClick={() => { setShowGifs(!showGifs); setShowEmoji(false); }}
                      className="grid place-items-center h-8 w-8 rounded text-gray-500 hover:text-amber-400 hover:bg-white/5 transition-all">
                      <Film className="h-4 w-4" />
                    </button>
                    <button type="button"
                      className="grid place-items-center h-8 w-8 rounded text-gray-500 hover:text-amber-400 hover:bg-white/5 transition-all"
                      onClick={() => {
                        const url = prompt("Enter image URL:");
                        if (url) sendMessage("", "image", url);
                      }}
                    >
                      <Image className="h-4 w-4" />
                    </button>
                  </div>
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder={`Message #${activeChannel}`}
                    className="flex-1 px-4 py-2 text-sm rounded-lg outline-none"
                    style={{ background: "rgba(255,255,255,0.05)", color: "#e8d5c0", border: "1px solid rgba(255,255,255,0.08)" }}
                  />
                  <button
                    type="submit"
                    className="grid place-items-center h-9 w-9 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/30 hover:bg-amber-500/30 transition-all"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              </div>
            </div>

            {/* User list */}
            {showUsers && (
              <div className="w-48 shrink-0 border-l overflow-auto p-3" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
                <div className="text-[10px] uppercase tracking-wider text-gray-600 mb-2">
                  Online — {USERS.filter((u) => u.status === "online").length}
                </div>
                {USERS.filter((u) => u.status === "online").map((u) => (
                  <div key={u.name} className="flex items-center gap-2 py-1.5 text-xs">
                    <span className="relative">
                      <span className="text-lg">{u.avatar}</span>
                      <span className="absolute bottom-0 right-0 h-2 w-2 rounded-full bg-green-500 border border-[#0f0f14]" />
                    </span>
                    <div>
                      <div className="text-gray-300">{u.name}</div>
                      <div className="text-[10px] text-gray-600">{u.role}</div>
                    </div>
                  </div>
                ))}
                <div className="text-[10px] uppercase tracking-wider text-gray-600 mt-3 mb-2">
                  Idle — {USERS.filter((u) => u.status === "idle").length}
                </div>
                {USERS.filter((u) => u.status === "idle").map((u) => (
                  <div key={u.name} className="flex items-center gap-2 py-1.5 text-xs opacity-60">
                    <span className="relative">
                      <span className="text-lg">{u.avatar}</span>
                      <span className="absolute bottom-0 right-0 h-2 w-2 rounded-full bg-yellow-500 border border-[#0f0f14]" />
                    </span>
                    <div>
                      <div className="text-gray-400">{u.name}</div>
                      <div className="text-[10px] text-gray-600">{u.role}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Window>
  );
}
