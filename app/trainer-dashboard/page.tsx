"use client";
import { useState } from "react";
import { sessions, videoMessages, calls, trainers } from "@/lib/data";
import UploadVideoModal from "@/components/UploadVideoModal";
import VideoCallUI from "@/components/VideoCallUI";
import VideoMessageCard from "@/components/VideoMessageCard";
import {
  Users, DollarSign, Video, PhoneCall, Calendar, Upload,
  Star, TrendingUp, Clock, ChevronRight, Plus
} from "lucide-react";
import { formatCurrency, formatShortDate } from "@/lib/utils";

const TRAINER_ID = "t1";

export default function TrainerDashboardPage() {
  const trainer = trainers.find((t) => t.id === TRAINER_ID)!;
  const [showUpload, setShowUpload] = useState(false);
  const [activeCall, setActiveCall] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"overview" | "videos" | "sessions" | "calls">("overview");

  const mySessions = sessions.filter((s) => s.trainerId === TRAINER_ID);
  const myMessages = videoMessages.filter((m) => m.fromId === TRAINER_ID || m.toId === TRAINER_ID);
  const myCalls = calls.filter((c) => c.trainerId === TRAINER_ID);
  const totalEarnings = mySessions.filter((s) => s.status === "completed").reduce((acc, s) => acc + s.fee, 0);
  const clientsCount = [...new Set(mySessions.map((s) => s.clientName))].length;
  const incomingVideos = myMessages.filter((m) => m.fromRole === "client" && !m.watched);

  if (activeCall) {
    return <VideoCallUI trainerName="Alex Thompson" topic={activeCall} onEnd={() => setActiveCall(null)} />;
  }

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 24px" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 32, flexWrap: "wrap", gap: 16 }}>
        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
          <div style={{ width: 64, height: 64, borderRadius: "50%", overflow: "hidden", border: "3px solid rgba(108,99,255,0.4)" }}>
            <img src={trainer.image} alt={trainer.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={(e) => { (e.currentTarget as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(trainer.name)}&background=6c63ff&color=fff&size=200`; }} />
          </div>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <h1 style={{ fontWeight: 900, fontSize: 26, color: "white", margin: 0 }}>{trainer.name}</h1>
              <span className="badge badge-green" style={{ fontSize: 11 }}>
                <span className="pulse-dot" style={{ width: 6, height: 6 }} /> Active
              </span>
            </div>
            <p style={{ color: "#8b83ff", fontSize: 15, margin: "2px 0 0" }}>{trainer.sport} Coach · {trainer.location}</p>
          </div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn-secondary" style={{ fontSize: 14 }} onClick={() => setShowUpload(true)}>
            <Upload size={16} />
            Send Drill Video
          </button>
          <button className="btn-primary" style={{ fontSize: 14 }} onClick={() => setActiveCall("Weekly Check-In")}>
            <PhoneCall size={16} />
            Start Call
          </button>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16, marginBottom: 28 }}>
        {[
          { icon: <Users size={20} color="#8b83ff" />, label: "Active Clients", value: clientsCount, color: "rgba(108,99,255,0.12)", border: "rgba(108,99,255,0.2)" },
          { icon: <DollarSign size={20} color="#4ade80" />, label: "Total Earned", value: formatCurrency(totalEarnings), color: "rgba(34,197,94,0.1)", border: "rgba(34,197,94,0.2)" },
          { icon: <Calendar size={20} color="#38bdf8" />, label: "Sessions Done", value: mySessions.filter(s => s.status === "completed").length, color: "rgba(56,189,248,0.1)", border: "rgba(56,189,248,0.2)" },
          { icon: <Star size={20} color="#fbbf24" />, label: "Rating", value: `${trainer.rating} ★`, color: "rgba(245,158,11,0.1)", border: "rgba(245,158,11,0.2)" },
          { icon: <Video size={20} color="#f87171" />, label: "New Client Videos", value: incomingVideos.length, color: "rgba(239,68,68,0.1)", border: "rgba(239,68,68,0.2)" },
        ].map((stat) => (
          <div key={stat.label} className="card" style={{ padding: "18px 18px", background: stat.color, borderColor: stat.border }}>
            <div style={{ marginBottom: 10 }}>{stat.icon}</div>
            <div style={{ fontWeight: 800, fontSize: 22, color: "white", marginBottom: 2 }}>{stat.value}</div>
            <div style={{ color: "#9ca3af", fontSize: 12 }}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, marginBottom: 24, background: "rgba(255,255,255,0.04)", borderRadius: 12, padding: 4 }}>
        {(["overview", "sessions", "videos", "calls"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              flex: 1,
              padding: "10px 12px",
              borderRadius: 9,
              border: "none",
              background: activeTab === tab ? "#1e1e2e" : "transparent",
              color: activeTab === tab ? "white" : "#6b7280",
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer",
              textTransform: "capitalize",
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Overview */}
      {activeTab === "overview" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {/* Upcoming sessions */}
          <div className="card" style={{ padding: "24px 24px" }}>
            <h2 style={{ fontWeight: 800, fontSize: 18, color: "white", margin: "0 0 16px" }}>Upcoming Sessions</h2>
            {mySessions.filter((s) => s.status === "upcoming").map((session) => (
              <div key={session.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <div>
                  <p style={{ fontWeight: 700, fontSize: 15, color: "white", margin: "0 0 2px" }}>{session.clientName}</p>
                  <p style={{ color: "#9ca3af", fontSize: 13, margin: 0 }}>{session.sport} · {session.location}</p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <p style={{ color: "white", fontSize: 14, fontWeight: 600, margin: "0 0 2px" }}>
                    {formatShortDate(session.date)} · {session.time}
                  </p>
                  <p style={{ color: "#4ade80", fontSize: 13, fontWeight: 700, margin: 0 }}>{formatCurrency(session.fee)}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Client progress videos */}
          {incomingVideos.length > 0 && (
            <div className="card" style={{ padding: "24px 24px" }}>
              <h2 style={{ fontWeight: 800, fontSize: 18, color: "white", margin: "0 0 4px" }}>Client Progress Videos</h2>
              <p style={{ color: "#9ca3af", fontSize: 13, margin: "0 0 16px" }}>Your clients sent you progress updates to review</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
                {incomingVideos.map((msg) => (
                  <VideoMessageCard key={msg.id} message={msg} currentUserId={TRAINER_ID} />
                ))}
              </div>
            </div>
          )}

          {/* Upcoming calls */}
          <div className="card" style={{ padding: "24px 24px" }}>
            <h2 style={{ fontWeight: 800, fontSize: 18, color: "white", margin: "0 0 16px" }}>Upcoming Calls</h2>
            {myCalls.filter((c) => c.status === "scheduled").map((call) => (
              <div key={call.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <div>
                  <p style={{ fontWeight: 700, fontSize: 15, color: "white", margin: "0 0 2px" }}>{call.clientName}</p>
                  <p style={{ color: "#9ca3af", fontSize: 13, margin: 0 }}>{call.topic}</p>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <p style={{ color: "#4ade80", fontSize: 13, fontWeight: 600, margin: 0 }}>
                    {new Date(call.scheduledAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                  </p>
                  <button
                    className="btn-primary"
                    style={{ padding: "7px 14px", fontSize: 12 }}
                    onClick={() => setActiveCall(call.topic)}
                  >
                    <PhoneCall size={13} /> Join
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Sessions tab */}
      {activeTab === "sessions" && (
        <div className="card" style={{ padding: "24px 24px" }}>
          <h2 style={{ fontWeight: 800, fontSize: 20, color: "white", margin: "0 0 20px" }}>All Sessions</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {mySessions.map((session) => (
              <div key={session.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 0", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                <div>
                  <p style={{ fontWeight: 700, fontSize: 15, color: "white", margin: "0 0 2px" }}>{session.clientName}</p>
                  <p style={{ color: "#9ca3af", fontSize: 13, margin: 0 }}>{session.sport} · {session.location}</p>
                  {session.notes && <p style={{ color: "#6b7280", fontSize: 12, margin: "3px 0 0", fontStyle: "italic" }}>{session.notes}</p>}
                </div>
                <div style={{ textAlign: "right", display: "flex", alignItems: "center", gap: 12 }}>
                  <div>
                    <p style={{ color: "white", fontSize: 13, fontWeight: 600, margin: "0 0 2px" }}>
                      {formatShortDate(session.date)} · {session.time}
                    </p>
                    <p style={{ color: "#4ade80", fontSize: 13, fontWeight: 700, margin: 0 }}>{formatCurrency(session.fee)}</p>
                  </div>
                  <span className={`badge ${session.status === "upcoming" ? "badge-blue" : session.status === "completed" ? "badge-green" : "badge-red"}`}>
                    {session.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Videos tab */}
      {activeTab === "videos" && (
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <h2 style={{ fontWeight: 800, fontSize: 20, color: "white", margin: 0 }}>Video Library</h2>
            <button className="btn-primary" style={{ fontSize: 13 }} onClick={() => setShowUpload(true)}>
              <Upload size={15} /> Send New Drill
            </button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
            {myMessages.map((msg) => (
              <VideoMessageCard key={msg.id} message={msg} currentUserId={TRAINER_ID} />
            ))}
          </div>
        </div>
      )}

      {/* Calls tab */}
      {activeTab === "calls" && (
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <h2 style={{ fontWeight: 800, fontSize: 20, color: "white", margin: 0 }}>Video Calls</h2>
            <button className="btn-primary" style={{ fontSize: 13 }} onClick={() => setActiveCall("New session")}>
              <PhoneCall size={15} /> Start Call
            </button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {myCalls.map((call) => (
              <div key={call.id} className="card" style={{ padding: "18px 22px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <p style={{ fontWeight: 700, fontSize: 15, color: "white", margin: "0 0 2px" }}>{call.clientName}</p>
                  <p style={{ color: "#9ca3af", fontSize: 13, margin: "0 0 4px" }}>{call.topic}</p>
                  <span style={{ display: "flex", alignItems: "center", gap: 5, color: "#6b7280", fontSize: 12 }}>
                    <Clock size={12} /> {new Date(call.scheduledAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })} · {call.duration} min
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span className={`badge ${call.status === "scheduled" ? "badge-green" : call.status === "completed" ? "badge-blue" : "badge-red"}`}>
                    {call.status}
                  </span>
                  {call.status === "scheduled" && (
                    <button className="btn-primary" style={{ padding: "8px 16px", fontSize: 13 }} onClick={() => setActiveCall(call.topic)}>
                      <PhoneCall size={13} /> Join
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {showUpload && (
        <UploadVideoModal
          onClose={() => setShowUpload(false)}
          role="trainer"
          recipientName="Alex Thompson"
        />
      )}
    </div>
  );
}
