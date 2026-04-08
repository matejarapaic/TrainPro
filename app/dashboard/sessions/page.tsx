"use client";
import { sessions, trainers } from "@/lib/data";
import Link from "next/link";
import { Calendar, MapPin, Clock, DollarSign, ChevronRight, Video } from "lucide-react";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function SessionsPage() {
  const upcoming = sessions.filter((s) => s.status === "upcoming");
  const completed = sessions.filter((s) => s.status === "completed");
  const cancelled = sessions.filter((s) => s.status === "cancelled");

  const SessionCard = ({ session }: { session: typeof sessions[0] }) => {
    const trainer = trainers.find((t) => t.id === session.trainerId);
    return (
      <div className="card" style={{ padding: "20px 24px" }}>
        <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
          {trainer && (
            <div style={{ width: 52, height: 52, borderRadius: "50%", overflow: "hidden", flexShrink: 0, border: "2px solid rgba(108,99,255,0.3)" }}>
              <img src={trainer.image} alt={trainer.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={(e) => { (e.currentTarget as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(trainer.name)}&background=6c63ff&color=fff`; }} />
            </div>
          )}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <div>
                <p style={{ fontWeight: 700, fontSize: 16, color: "white", margin: "0 0 2px" }}>{session.trainerName}</p>
                <p style={{ color: "#8b83ff", fontSize: 14, margin: 0 }}>{session.sport}</p>
              </div>
              <div style={{ textAlign: "right" }}>
                <p style={{ fontWeight: 700, fontSize: 16, color: "white", margin: "0 0 4px" }}>{formatCurrency(session.fee)}</p>
                <span
                  className={`badge ${
                    session.status === "upcoming" ? "badge-blue" :
                    session.status === "completed" ? "badge-green" : "badge-red"
                  }`}
                  style={{ fontSize: 11 }}
                >
                  {session.status}
                </span>
              </div>
            </div>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              <span style={{ display: "flex", alignItems: "center", gap: 4, color: "#9ca3af", fontSize: 13 }}>
                <Calendar size={13} /> {formatDate(session.date)}
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 4, color: "#9ca3af", fontSize: 13 }}>
                <Clock size={13} /> {session.time} · {session.duration} min
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 4, color: "#9ca3af", fontSize: 13 }}>
                <MapPin size={13} /> {session.location}
              </span>
            </div>
            {session.notes && (
              <p style={{ color: "#6b7280", fontSize: 13, marginTop: 8, fontStyle: "italic", background: "rgba(255,255,255,0.03)", padding: "8px 10px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.06)" }}>
                {session.notes}
              </p>
            )}
            {session.status === "completed" && (
              <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
                <Link href="/dashboard/messages" style={{ textDecoration: "none" }}>
                  <button className="btn-secondary" style={{ fontSize: 12, padding: "7px 14px" }}>
                    <Video size={13} /> View Drill Videos
                  </button>
                </Link>
                <button className="btn-secondary" style={{ fontSize: 12, padding: "7px 14px" }}>
                  Leave Review
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "32px 24px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 32 }}>
        <div>
          <h1 style={{ fontWeight: 900, fontSize: 32, color: "white", margin: "0 0 6px", letterSpacing: "-0.5px" }}>My Sessions</h1>
          <p style={{ color: "#6b7280", fontSize: 16, margin: 0 }}>{sessions.length} total sessions</p>
        </div>
        <Link href="/trainers" style={{ textDecoration: "none" }}>
          <button className="btn-primary" style={{ fontSize: 14 }}>
            <Calendar size={15} /> Book New Session
          </button>
        </Link>
      </div>

      {/* Summary */}
      <div style={{ display: "flex", gap: 16, marginBottom: 32, flexWrap: "wrap" }}>
        {[
          { label: "Upcoming", count: upcoming.length, color: "#38bdf8" },
          { label: "Completed", count: completed.length, color: "#4ade80" },
          { label: "Total Spent", count: formatCurrency(sessions.reduce((a, s) => a + s.fee, 0)), color: "#fbbf24" },
        ].map((item) => (
          <div key={item.label} style={{ flex: 1, minWidth: 120, padding: "16px 20px", background: "rgba(255,255,255,0.04)", borderRadius: 12, border: "1px solid rgba(255,255,255,0.08)" }}>
            <div style={{ fontWeight: 800, fontSize: 24, color: item.color }}>{item.count}</div>
            <div style={{ color: "#9ca3af", fontSize: 13, marginTop: 4 }}>{item.label}</div>
          </div>
        ))}
      </div>

      {upcoming.length > 0 && (
        <section style={{ marginBottom: 32 }}>
          <h2 style={{ fontWeight: 700, fontSize: 20, color: "white", margin: "0 0 14px" }}>Upcoming</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {upcoming.map((s) => <SessionCard key={s.id} session={s} />)}
          </div>
        </section>
      )}

      {completed.length > 0 && (
        <section>
          <h2 style={{ fontWeight: 700, fontSize: 20, color: "white", margin: "0 0 14px" }}>Completed</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {completed.map((s) => <SessionCard key={s.id} session={s} />)}
          </div>
        </section>
      )}
    </div>
  );
}
