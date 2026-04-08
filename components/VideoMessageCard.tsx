"use client";
import { useState } from "react";
import { Play, Eye, EyeOff, Video, ArrowUpRight } from "lucide-react";
import type { VideoMessage } from "@/lib/data";
import { timeAgo } from "@/lib/utils";

interface Props {
  message: VideoMessage;
  currentUserId: string;
}

const typeColors: Record<string, string> = {
  drill: "badge-blue",
  progress: "badge-green",
  feedback: "badge-yellow",
};

const typeLabels: Record<string, string> = {
  drill: "Drill Video",
  progress: "Progress Update",
  feedback: "Feedback",
};

export default function VideoMessageCard({ message, currentUserId }: Props) {
  const [playing, setPlaying] = useState(false);
  const [watched, setWatched] = useState(message.watched);
  const isFromMe = message.fromId === currentUserId;

  return (
    <div
      className="card"
      style={{
        padding: 0,
        overflow: "hidden",
        opacity: watched ? 0.85 : 1,
        transition: "all 0.2s",
      }}
    >
      {/* Video Thumbnail */}
      <div
        style={{
          position: "relative",
          aspectRatio: "16/9",
          background: "#0d0d1a",
          cursor: "pointer",
          overflow: "hidden",
        }}
        onClick={() => {
          setPlaying(true);
          setWatched(true);
        }}
      >
        <img
          src={message.thumbnail}
          alt={message.title}
          style={{ width: "100%", height: "100%", objectFit: "cover", opacity: playing ? 0.3 : 0.7 }}
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = "none";
          }}
        />
        {!playing ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent)",
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: "50%",
                background: "rgba(108,99,255,0.9)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "transform 0.2s",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLDivElement).style.transform = "scale(1.1)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLDivElement).style.transform = "scale(1)")}
            >
              <Play size={22} color="white" fill="white" style={{ marginLeft: 3 }} />
            </div>
            <div
              style={{
                position: "absolute",
                bottom: 10,
                right: 10,
                background: "rgba(0,0,0,0.7)",
                borderRadius: 6,
                padding: "2px 8px",
                fontSize: 12,
                fontWeight: 700,
                color: "white",
              }}
            >
              {message.duration}
            </div>
          </div>
        ) : (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
              gap: 12,
            }}
          >
            <Video size={40} color="#6c63ff" />
            <p style={{ color: "white", fontSize: 14, fontWeight: 600 }}>
              Playing video... (demo)
            </p>
            <button
              className="btn-secondary"
              style={{ fontSize: 13, padding: "8px 16px" }}
              onClick={(e) => {
                e.stopPropagation();
                setPlaying(false);
              }}
            >
              Close
            </button>
          </div>
        )}

        {/* Unread indicator */}
        {!watched && !isFromMe && (
          <div
            style={{
              position: "absolute",
              top: 10,
              left: 10,
              background: "#6c63ff",
              borderRadius: 6,
              padding: "3px 8px",
              fontSize: 11,
              fontWeight: 700,
              color: "white",
            }}
          >
            NEW
          </div>
        )}
      </div>

      {/* Content */}
      <div style={{ padding: "16px 20px 20px" }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8, marginBottom: 8 }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <span className={`badge ${typeColors[message.type]}`} style={{ fontSize: 11 }}>
                {typeLabels[message.type]}
              </span>
              <span style={{ color: "#6b7280", fontSize: 12 }}>{timeAgo(message.timestamp)}</span>
            </div>
            <h4 style={{ fontWeight: 700, fontSize: 15, color: "white", margin: 0 }}>{message.title}</h4>
          </div>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 12,
              fontWeight: 700,
              color: "white",
              flexShrink: 0,
            }}
          >
            {message.fromName.split(" ").map((n) => n[0]).join("")}
          </div>
        </div>

        <p style={{ color: "#9ca3af", fontSize: 13, lineHeight: 1.6, margin: "0 0 12px" }}>
          {message.description}
        </p>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ color: "#6b7280", fontSize: 12, display: "flex", alignItems: "center", gap: 4 }}>
            {isFromMe ? (
              <>
                <ArrowUpRight size={12} />
                To: {message.toName}
              </>
            ) : (
              <>
                From: {message.fromName}
              </>
            )}
          </span>
          <button
            onClick={() => setWatched(!watched)}
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              color: watched ? "#6b7280" : "#8b83ff",
              display: "flex",
              alignItems: "center",
              gap: 4,
              fontSize: 12,
              padding: "4px 8px",
              borderRadius: 6,
            }}
          >
            {watched ? <Eye size={13} /> : <EyeOff size={13} />}
            {watched ? "Watched" : "Mark watched"}
          </button>
        </div>
      </div>
    </div>
  );
}
