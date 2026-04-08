"use client";
import { useState } from "react";
import { videoMessages } from "@/lib/data";
import VideoMessageCard from "@/components/VideoMessageCard";
import UploadVideoModal from "@/components/UploadVideoModal";
import { Upload, Video, Filter } from "lucide-react";

const CURRENT_USER_ID = "client1";

type FilterType = "all" | "unread" | "drill" | "progress" | "feedback";

export default function MessagesPage() {
  const [showUpload, setShowUpload] = useState(false);
  const [filter, setFilter] = useState<FilterType>("all");

  const filtered = videoMessages.filter((m) => {
    if (filter === "unread") return !m.watched && m.fromRole === "trainer";
    if (filter === "drill") return m.type === "drill";
    if (filter === "progress") return m.type === "progress";
    if (filter === "feedback") return m.type === "feedback";
    return true;
  });

  const unreadCount = videoMessages.filter((m) => !m.watched && m.fromRole === "trainer").length;

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: "32px 24px" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 32, flexWrap: "wrap", gap: 16 }}>
        <div>
          <h1 style={{ fontWeight: 900, fontSize: 32, color: "white", margin: "0 0 6px", letterSpacing: "-0.5px" }}>
            Video Messages
          </h1>
          <p style={{ color: "#6b7280", fontSize: 16, margin: 0 }}>
            Drill videos from your trainers · Your progress updates
            {unreadCount > 0 && (
              <span style={{ marginLeft: 10 }} className="badge badge-purple">
                {unreadCount} new
              </span>
            )}
          </p>
        </div>
        <button className="btn-primary" style={{ fontSize: 14 }} onClick={() => setShowUpload(true)}>
          <Upload size={16} />
          Send Progress Video
        </button>
      </div>

      {/* How it works banner */}
      <div
        className="card"
        style={{ padding: "20px 24px", marginBottom: 24, background: "rgba(56,189,248,0.08)", borderColor: "rgba(56,189,248,0.2)", display: "flex", gap: 24, flexWrap: "wrap" }}
      >
        {[
          { emoji: "🎬", title: "Trainer sends drills", desc: "After each session, your trainer posts a video of drills to practice" },
          { emoji: "📱", title: "You practice & record", desc: "Practice the drills and record yourself doing them" },
          { emoji: "📤", title: "Send your progress", desc: "Upload your progress video for feedback before your next session" },
        ].map((step) => (
          <div key={step.title} style={{ display: "flex", gap: 12, flex: 1, minWidth: 200 }}>
            <span style={{ fontSize: 24 }}>{step.emoji}</span>
            <div>
              <p style={{ fontWeight: 700, fontSize: 14, color: "white", margin: "0 0 2px" }}>{step.title}</p>
              <p style={{ color: "#9ca3af", fontSize: 12, margin: 0, lineHeight: 1.5 }}>{step.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 8, marginBottom: 24, overflowX: "auto" }} className="scrollbar-hide">
        {([
          { value: "all", label: `All (${videoMessages.length})` },
          { value: "unread", label: `Unread (${unreadCount})` },
          { value: "drill", label: "Drill Videos" },
          { value: "progress", label: "My Progress" },
          { value: "feedback", label: "Feedback" },
        ] as const).map(({ value, label }) => (
          <button
            key={value}
            onClick={() => setFilter(value)}
            style={{
              flexShrink: 0,
              padding: "8px 16px",
              borderRadius: 99,
              border: filter === value ? "1px solid #6c63ff" : "1px solid rgba(255,255,255,0.12)",
              background: filter === value ? "rgba(108,99,255,0.2)" : "rgba(255,255,255,0.04)",
              color: filter === value ? "#a78bfa" : "#9ca3af",
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Video grid */}
      {filtered.length > 0 ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
          {filtered.map((msg) => (
            <VideoMessageCard key={msg.id} message={msg} currentUserId={CURRENT_USER_ID} />
          ))}
        </div>
      ) : (
        <div style={{ textAlign: "center", padding: "80px 24px" }}>
          <Video size={48} color="#374151" style={{ margin: "0 auto 16px" }} />
          <p style={{ color: "#6b7280", fontSize: 16, fontWeight: 600, margin: "0 0 8px" }}>No videos here</p>
          <p style={{ color: "#4b5563", fontSize: 14, margin: 0 }}>
            {filter === "unread" ? "You're all caught up!" : "No videos in this category yet."}
          </p>
        </div>
      )}

      {showUpload && (
        <UploadVideoModal
          onClose={() => setShowUpload(false)}
          role="client"
          recipientName="Marcus Johnson"
        />
      )}
    </div>
  );
}
