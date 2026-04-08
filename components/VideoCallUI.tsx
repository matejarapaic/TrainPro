"use client";
import { useState, useEffect } from "react";
import {
  Mic, MicOff, Video, VideoOff, PhoneOff, MessageSquare,
  ScreenShare, MoreVertical, Maximize2, Users
} from "lucide-react";

interface Props {
  trainerName: string;
  topic: string;
  onEnd: () => void;
}

export default function VideoCallUI({ trainerName, topic, onEnd }: Props) {
  const [muted, setMuted] = useState(false);
  const [cameraOff, setCameraOff] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [duration, setDuration] = useState(0);
  const [messages, setMessages] = useState([
    { from: trainerName, text: "Hey! Ready to review your progress?", time: "0:00" },
    { from: "You", text: "Yes! I've been working on the drills you sent.", time: "0:15" },
  ]);
  const [newMessage, setNewMessage] = useState("");

  useEffect(() => {
    const interval = setInterval(() => setDuration((d) => d + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  const formatDuration = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  const sendMessage = () => {
    if (!newMessage.trim()) return;
    setMessages((prev) => [...prev, { from: "You", text: newMessage, time: formatDuration(duration) }]);
    setNewMessage("");
    // Simulate trainer reply
    setTimeout(() => {
      const replies = [
        "That's great progress! Keep it up.",
        "I can see the improvement in your form.",
        "Let's focus on that for the rest of the session.",
        "Try doing it slower first, then build speed.",
      ];
      setMessages((prev) => [
        ...prev,
        { from: trainerName, text: replies[Math.floor(Math.random() * replies.length)], time: formatDuration(duration + 5) },
      ]);
    }, 2000);
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "#050508",
        zIndex: 100,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Top bar */}
      <div
        style={{
          padding: "16px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "rgba(255,255,255,0.03)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div>
          <p style={{ color: "white", fontWeight: 700, fontSize: 16, margin: 0 }}>{topic}</p>
          <p style={{ color: "#6b7280", fontSize: 13, margin: "2px 0 0" }}>
            with {trainerName} · {formatDuration(duration)}
          </p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span className="badge badge-green" style={{ fontSize: 12 }}>
            <span className="pulse-dot" style={{ width: 7, height: 7 }} />
            Live
          </span>
          <button style={{ background: "rgba(255,255,255,0.08)", border: "none", borderRadius: 8, padding: 8, cursor: "pointer", color: "#9ca3af", display: "flex" }}>
            <Users size={16} />
          </button>
          <button style={{ background: "rgba(255,255,255,0.08)", border: "none", borderRadius: 8, padding: 8, cursor: "pointer", color: "#9ca3af", display: "flex" }}>
            <MoreVertical size={16} />
          </button>
        </div>
      </div>

      {/* Main area */}
      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
        {/* Video area */}
        <div style={{ flex: 1, position: "relative", background: "#0a0a12" }}>
          {/* Main video (trainer) */}
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(135deg, #0d0d1a, #1a1a2e)",
            }}
          >
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  width: 120,
                  height: 120,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 40,
                  fontWeight: 800,
                  color: "white",
                  margin: "0 auto 16px",
                  border: "4px solid rgba(108,99,255,0.4)",
                  boxShadow: "0 0 40px rgba(108,99,255,0.3)",
                }}
              >
                {trainerName.split(" ").map((n) => n[0]).join("")}
              </div>
              <p style={{ color: "white", fontWeight: 700, fontSize: 18, margin: "0 0 6px" }}>{trainerName}</p>
              <p style={{ color: "#6b7280", fontSize: 14, margin: 0 }}>Camera is simulated in this demo</p>
            </div>
          </div>

          {/* Self-view pip */}
          <div
            style={{
              position: "absolute",
              bottom: 24,
              right: 24,
              width: 180,
              height: 120,
              borderRadius: 16,
              overflow: "hidden",
              background: cameraOff ? "#0d0d1a" : "linear-gradient(135deg, #1a2a3a, #0d1a2a)",
              border: "2px solid rgba(255,255,255,0.15)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
            }}
          >
            {cameraOff ? (
              <div style={{ textAlign: "center" }}>
                <VideoOff size={24} color="#6b7280" style={{ margin: "0 auto 6px" }} />
                <p style={{ color: "#6b7280", fontSize: 11, margin: 0 }}>Camera off</p>
              </div>
            ) : (
              <div style={{ textAlign: "center" }}>
                <div style={{ width: 48, height: 48, borderRadius: "50%", background: "linear-gradient(135deg, #6c63ff, #8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 6px", fontSize: 16, fontWeight: 700, color: "white" }}>
                  AT
                </div>
                <p style={{ color: "#9ca3af", fontSize: 11, margin: 0 }}>You</p>
              </div>
            )}
          </div>
        </div>

        {/* Chat panel */}
        {chatOpen && (
          <div
            style={{
              width: 320,
              background: "#0d0d1a",
              borderLeft: "1px solid rgba(255,255,255,0.06)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div style={{ padding: "16px 20px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
              <p style={{ color: "white", fontWeight: 700, fontSize: 15, margin: 0 }}>In-call Chat</p>
            </div>
            <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px", display: "flex", flexDirection: "column", gap: 12 }} className="scrollbar-hide">
              {messages.map((msg, i) => (
                <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: msg.from === "You" ? "flex-end" : "flex-start" }}>
                  <p style={{ color: "#6b7280", fontSize: 11, margin: "0 0 4px" }}>{msg.from} · {msg.time}</p>
                  <div
                    style={{
                      background: msg.from === "You" ? "rgba(108,99,255,0.25)" : "rgba(255,255,255,0.08)",
                      borderRadius: 12,
                      padding: "8px 12px",
                      maxWidth: "80%",
                    }}
                  >
                    <p style={{ color: "white", fontSize: 14, margin: 0, lineHeight: 1.5 }}>{msg.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ padding: "12px 16px", borderTop: "1px solid rgba(255,255,255,0.06)", display: "flex", gap: 8 }}>
              <input
                className="input"
                style={{ padding: "8px 12px", fontSize: 14 }}
                placeholder="Message..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              />
              <button className="btn-primary" style={{ padding: "8px 16px", fontSize: 13 }} onClick={sendMessage}>
                Send
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Controls */}
      <div
        style={{
          padding: "20px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 12,
          background: "rgba(255,255,255,0.03)",
          borderTop: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <button
          onClick={() => setMuted(!muted)}
          style={{
            width: 52,
            height: 52,
            borderRadius: "50%",
            background: muted ? "rgba(239,68,68,0.2)" : "rgba(255,255,255,0.1)",
            border: `1px solid ${muted ? "rgba(239,68,68,0.4)" : "rgba(255,255,255,0.15)"}`,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: muted ? "#f87171" : "white",
          }}
        >
          {muted ? <MicOff size={20} /> : <Mic size={20} />}
        </button>
        <button
          onClick={() => setCameraOff(!cameraOff)}
          style={{
            width: 52,
            height: 52,
            borderRadius: "50%",
            background: cameraOff ? "rgba(239,68,68,0.2)" : "rgba(255,255,255,0.1)",
            border: `1px solid ${cameraOff ? "rgba(239,68,68,0.4)" : "rgba(255,255,255,0.15)"}`,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: cameraOff ? "#f87171" : "white",
          }}
        >
          {cameraOff ? <VideoOff size={20} /> : <Video size={20} />}
        </button>
        <button
          style={{
            width: 52,
            height: 52,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.1)",
            border: "1px solid rgba(255,255,255,0.15)",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
          }}
        >
          <ScreenShare size={20} />
        </button>
        <button
          onClick={() => setChatOpen(!chatOpen)}
          style={{
            width: 52,
            height: 52,
            borderRadius: "50%",
            background: chatOpen ? "rgba(108,99,255,0.3)" : "rgba(255,255,255,0.1)",
            border: `1px solid ${chatOpen ? "rgba(108,99,255,0.5)" : "rgba(255,255,255,0.15)"}`,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: chatOpen ? "#a78bfa" : "white",
          }}
        >
          <MessageSquare size={20} />
        </button>
        <button
          onClick={onEnd}
          style={{
            width: 64,
            height: 52,
            borderRadius: 26,
            background: "#ef4444",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            boxShadow: "0 4px 16px rgba(239,68,68,0.4)",
          }}
        >
          <PhoneOff size={22} />
        </button>
      </div>
    </div>
  );
}
