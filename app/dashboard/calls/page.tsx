"use client";
import { useState } from "react";
import { calls, trainers } from "@/lib/data";
import VideoCallUI from "@/components/VideoCallUI";
import { PhoneCall, Clock, Calendar, Plus, CheckCircle, XCircle } from "lucide-react";
import { formatDate, formatTime } from "@/lib/utils";

export default function CallsPage() {
  const [activeCall, setActiveCall] = useState<{ trainerName: string; topic: string } | null>(null);
  const [showSchedule, setShowSchedule] = useState(false);

  const upcoming = calls.filter((c) => c.status === "scheduled");
  const past = calls.filter((c) => c.status !== "scheduled");

  if (activeCall) {
    return <VideoCallUI trainerName={activeCall.trainerName} topic={activeCall.topic} onEnd={() => setActiveCall(null)} />;
  }

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "32px 24px" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 32, flexWrap: "wrap", gap: 16 }}>
        <div>
          <h1 style={{ fontWeight: 900, fontSize: 32, color: "white", margin: "0 0 6px", letterSpacing: "-0.5px" }}>
            Video Calls
          </h1>
          <p style={{ color: "#6b7280", fontSize: 16, margin: 0 }}>
            Live check-ins with your trainers to review progress & plan ahead
          </p>
        </div>
        <button className="btn-primary" style={{ fontSize: 14 }} onClick={() => setShowSchedule(true)}>
          <Plus size={16} />
          Schedule a Call
        </button>
      </div>

      {/* Quick demo call */}
      <div
        className="card"
        style={{ padding: "24px 28px", marginBottom: 28, background: "rgba(108,99,255,0.1)", borderColor: "rgba(108,99,255,0.3)" }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <div>
            <p style={{ color: "#a78bfa", fontSize: 13, fontWeight: 600, margin: "0 0 4px", textTransform: "uppercase", letterSpacing: "0.5px" }}>Try it now</p>
            <h3 style={{ fontWeight: 800, fontSize: 20, color: "white", margin: "0 0 4px" }}>
              Start a Demo Video Call
            </h3>
            <p style={{ color: "#9ca3af", fontSize: 14, margin: 0 }}>
              Preview the full HD video call experience with your trainer
            </p>
          </div>
          <button
            className="btn-primary"
            style={{ fontSize: 15, padding: "12px 24px" }}
            onClick={() => setActiveCall({ trainerName: "Marcus Johnson", topic: "Weekly Progress Review" })}
          >
            <PhoneCall size={16} />
            Join Demo Call
          </button>
        </div>
      </div>

      {/* Upcoming calls */}
      <section style={{ marginBottom: 40 }}>
        <h2 style={{ fontWeight: 800, fontSize: 22, color: "white", margin: "0 0 16px" }}>
          Scheduled Calls ({upcoming.length})
        </h2>
        {upcoming.length > 0 ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {upcoming.map((call) => {
              const trainer = trainers.find((t) => t.id === call.trainerId);
              return (
                <div
                  key={call.id}
                  className="card"
                  style={{ padding: "20px 24px", display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}
                >
                  {trainer && (
                    <div style={{ width: 52, height: 52, borderRadius: "50%", overflow: "hidden", flexShrink: 0, border: "2px solid rgba(34,197,94,0.3)" }}>
                      <img src={trainer.image} alt={trainer.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={(e) => { (e.currentTarget as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(trainer.name)}&background=6c63ff&color=fff`; }} />
                    </div>
                  )}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontWeight: 700, fontSize: 16, color: "white", margin: "0 0 2px" }}>{call.trainerName}</p>
                    <p style={{ color: "#9ca3af", fontSize: 14, margin: "0 0 6px" }}>{call.topic}</p>
                    <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
                      <span style={{ display: "flex", alignItems: "center", gap: 4, color: "#4ade80", fontSize: 13, fontWeight: 600 }}>
                        <Calendar size={13} />
                        {formatDate(call.scheduledAt)}
                      </span>
                      <span style={{ display: "flex", alignItems: "center", gap: 4, color: "#9ca3af", fontSize: 13 }}>
                        <Clock size={13} />
                        {formatTime(call.scheduledAt)} · {call.duration} min
                      </span>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 10 }}>
                    <button
                      className="btn-secondary"
                      style={{ padding: "8px 14px", fontSize: 13 }}
                    >
                      Reschedule
                    </button>
                    <button
                      className="btn-primary"
                      style={{ padding: "8px 16px", fontSize: 13 }}
                      onClick={() => setActiveCall({ trainerName: call.trainerName, topic: call.topic })}
                    >
                      <PhoneCall size={14} />
                      Join
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="card" style={{ padding: "40px 24px", textAlign: "center" }}>
            <Calendar size={40} color="#374151" style={{ margin: "0 auto 12px" }} />
            <p style={{ color: "#6b7280", margin: 0 }}>No calls scheduled. Schedule one with your trainer!</p>
          </div>
        )}
      </section>

      {/* Past calls */}
      <section>
        <h2 style={{ fontWeight: 800, fontSize: 22, color: "white", margin: "0 0 16px" }}>
          Call History
        </h2>
        {past.length > 0 ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {past.map((call) => {
              const trainer = trainers.find((t) => t.id === call.trainerId);
              return (
                <div
                  key={call.id}
                  className="card"
                  style={{ padding: "18px 22px", display: "flex", alignItems: "center", gap: 14, opacity: 0.75 }}
                >
                  {trainer && (
                    <div style={{ width: 44, height: 44, borderRadius: "50%", overflow: "hidden", flexShrink: 0 }}>
                      <img src={trainer.image} alt={trainer.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={(e) => { (e.currentTarget as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(trainer.name)}&background=6c63ff&color=fff`; }} />
                    </div>
                  )}
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 700, fontSize: 14, color: "white", margin: "0 0 2px" }}>{call.trainerName}</p>
                    <p style={{ color: "#6b7280", fontSize: 13, margin: 0 }}>{call.topic}</p>
                    {call.notes && <p style={{ color: "#9ca3af", fontSize: 12, margin: "4px 0 0", fontStyle: "italic" }}>{call.notes}</p>}
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <p style={{ color: "#6b7280", fontSize: 12, margin: "0 0 4px" }}>
                      {new Date(call.scheduledAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                    </p>
                    {call.status === "completed" ? (
                      <span className="badge badge-green" style={{ fontSize: 11 }}>
                        <CheckCircle size={10} /> Completed · {call.duration}min
                      </span>
                    ) : (
                      <span className="badge badge-red" style={{ fontSize: 11 }}>
                        <XCircle size={10} /> Missed
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="card" style={{ padding: "32px 24px", textAlign: "center" }}>
            <p style={{ color: "#6b7280", margin: 0 }}>No call history yet.</p>
          </div>
        )}
      </section>

      {/* Schedule modal */}
      {showSchedule && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && setShowSchedule(false)}>
          <div className="modal-content">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <h2 style={{ fontWeight: 800, fontSize: 22, color: "white", margin: 0 }}>Schedule a Video Call</h2>
              <button onClick={() => setShowSchedule(false)} style={{ background: "rgba(255,255,255,0.08)", border: "none", borderRadius: 8, padding: 8, cursor: "pointer", color: "#9ca3af", display: "flex" }}>
                ✕
              </button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div>
                <label style={{ display: "block", color: "#9ca3af", fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Select Trainer</label>
                <select className="input" style={{ colorScheme: "dark" }}>
                  <option>Marcus Johnson — Basketball</option>
                  <option>Sofia Martinez — Tennis</option>
                  <option>Priya Patel — Yoga & Fitness</option>
                </select>
              </div>
              <div>
                <label style={{ display: "block", color: "#9ca3af", fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Date & Time</label>
                <input type="datetime-local" className="input" style={{ colorScheme: "dark" }} />
              </div>
              <div>
                <label style={{ display: "block", color: "#9ca3af", fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Duration</label>
                <select className="input" style={{ colorScheme: "dark" }}>
                  <option>15 minutes</option>
                  <option>30 minutes</option>
                  <option>45 minutes</option>
                  <option>60 minutes</option>
                </select>
              </div>
              <div>
                <label style={{ display: "block", color: "#9ca3af", fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Call Topic</label>
                <input className="input" placeholder="e.g. Monthly progress review, pre-game strategy..." />
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <button className="btn-secondary" style={{ flex: 1, justifyContent: "center" }} onClick={() => setShowSchedule(false)}>
                  Cancel
                </button>
                <button className="btn-primary" style={{ flex: 2, justifyContent: "center" }} onClick={() => setShowSchedule(false)}>
                  <Calendar size={15} />
                  Schedule Call
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
