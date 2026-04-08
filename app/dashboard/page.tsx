"use client";
import { sessions, videoMessages, calls, trainers } from "@/lib/data";
import Link from "next/link";
import { Calendar, Video, PhoneCall, Star, ArrowRight, Clock, DollarSign, TrendingUp } from "lucide-react";
import { formatCurrency, formatShortDate } from "@/lib/utils";

export default function DashboardPage() {
  const upcomingSessions = sessions.filter((s) => s.status === "upcoming");
  const completedSessions = sessions.filter((s) => s.status === "completed");
  const unreadMessages = videoMessages.filter((m) => !m.watched && m.fromRole === "trainer");
  const upcomingCalls = calls.filter((c) => c.status === "scheduled");
  const totalSpent = sessions.filter((s) => s.status === "completed").reduce((acc, s) => acc + s.fee, 0);

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 24px" }}>
      {/* Welcome */}
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontWeight: 900, fontSize: 32, color: "white", margin: "0 0 6px", letterSpacing: "-0.5px" }}>
          Welcome back, Alex 👋
        </h1>
        <p style={{ color: "#6b7280", fontSize: 16, margin: 0 }}>Here&apos;s what&apos;s happening with your training.</p>
      </div>

      {/* Stats row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16, marginBottom: 32 }}>
        {[
          { icon: <Calendar size={20} color="#8b83ff" />, label: "Upcoming Sessions", value: upcomingSessions.length, color: "rgba(108,99,255,0.12)", border: "rgba(108,99,255,0.2)" },
          { icon: <Video size={20} color="#38bdf8" />, label: "Unread Videos", value: unreadMessages.length, color: "rgba(56,189,248,0.1)", border: "rgba(56,189,248,0.2)" },
          { icon: <PhoneCall size={20} color="#4ade80" />, label: "Scheduled Calls", value: upcomingCalls.length, color: "rgba(34,197,94,0.1)", border: "rgba(34,197,94,0.2)" },
          { icon: <DollarSign size={20} color="#fbbf24" />, label: "Total Invested", value: formatCurrency(totalSpent), color: "rgba(245,158,11,0.1)", border: "rgba(245,158,11,0.2)" },
        ].map((stat) => (
          <div key={stat.label} className="card" style={{ padding: "20px 20px", background: stat.color, borderColor: stat.border }}>
            <div style={{ marginBottom: 12 }}>{stat.icon}</div>
            <div style={{ fontWeight: 800, fontSize: 24, color: "white", marginBottom: 4 }}>{stat.value}</div>
            <div style={{ color: "#9ca3af", fontSize: 13 }}>{stat.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Upcoming sessions */}
        <div className="card" style={{ padding: "24px 24px", gridColumn: "1 / -1" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <h2 style={{ fontWeight: 800, fontSize: 20, color: "white", margin: 0 }}>Upcoming Sessions</h2>
            <Link href="/dashboard/sessions" style={{ textDecoration: "none" }}>
              <button className="btn-secondary" style={{ padding: "8px 14px", fontSize: 13 }}>
                View All <ArrowRight size={13} />
              </button>
            </Link>
          </div>

          {upcomingSessions.length > 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {upcomingSessions.map((session) => {
                const trainer = trainers.find((t) => t.id === session.trainerId);
                return (
                  <div
                    key={session.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 16,
                      padding: "16px 18px",
                      background: "rgba(255,255,255,0.04)",
                      borderRadius: 12,
                      border: "1px solid rgba(255,255,255,0.07)",
                    }}
                  >
                    {trainer && (
                      <div style={{ width: 48, height: 48, borderRadius: "50%", overflow: "hidden", flexShrink: 0 }}>
                        <img src={trainer.image} alt={trainer.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={(e) => { (e.currentTarget as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(trainer.name)}&background=6c63ff&color=fff`; }} />
                      </div>
                    )}
                    <div style={{ flex: 1 }}>
                      <p style={{ fontWeight: 700, fontSize: 15, color: "white", margin: "0 0 2px" }}>{session.trainerName}</p>
                      <p style={{ color: "#9ca3af", fontSize: 13, margin: 0 }}>{session.sport} · {session.location}</p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <p style={{ fontWeight: 700, fontSize: 14, color: "white", margin: "0 0 2px" }}>
                        {formatShortDate(session.date)}
                      </p>
                      <p style={{ color: "#8b83ff", fontSize: 13, margin: 0 }}>{session.time}</p>
                    </div>
                    <span className="badge badge-green">{session.duration}min</span>
                  </div>
                );
              })}
            </div>
          ) : (
            <div style={{ textAlign: "center", padding: "32px 16px" }}>
              <Calendar size={36} color="#374151" style={{ margin: "0 auto 12px" }} />
              <p style={{ color: "#6b7280", margin: 0 }}>No upcoming sessions. <Link href="/trainers" style={{ color: "#8b83ff" }}>Book one now</Link></p>
            </div>
          )}
        </div>

        {/* Unread video messages */}
        <div className="card" style={{ padding: "24px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <h2 style={{ fontWeight: 800, fontSize: 18, color: "white", margin: 0 }}>New Videos</h2>
            <Link href="/dashboard/messages" style={{ textDecoration: "none" }}>
              <button className="btn-secondary" style={{ padding: "6px 12px", fontSize: 12 }}>
                View All <ArrowRight size={12} />
              </button>
            </Link>
          </div>
          {unreadMessages.length > 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {unreadMessages.map((msg) => (
                <Link key={msg.id} href="/dashboard/messages" style={{ textDecoration: "none" }}>
                  <div style={{ display: "flex", gap: 12, padding: "12px 14px", background: "rgba(108,99,255,0.08)", border: "1px solid rgba(108,99,255,0.2)", borderRadius: 12, cursor: "pointer" }}>
                    <div style={{ width: 64, height: 40, borderRadius: 8, overflow: "hidden", flexShrink: 0 }}>
                      <img src={msg.thumbnail} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontWeight: 700, fontSize: 13, color: "white", margin: "0 0 2px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{msg.title}</p>
                      <p style={{ color: "#8b83ff", fontSize: 12, margin: 0 }}>from {msg.fromName}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p style={{ color: "#6b7280", fontSize: 14, textAlign: "center", padding: "20px 0" }}>All caught up! No new videos.</p>
          )}
        </div>

        {/* Upcoming calls */}
        <div className="card" style={{ padding: "24px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <h2 style={{ fontWeight: 800, fontSize: 18, color: "white", margin: 0 }}>Upcoming Calls</h2>
            <Link href="/dashboard/calls" style={{ textDecoration: "none" }}>
              <button className="btn-secondary" style={{ padding: "6px 12px", fontSize: 12 }}>
                View All <ArrowRight size={12} />
              </button>
            </Link>
          </div>
          {upcomingCalls.length > 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {upcomingCalls.map((call) => (
                <div key={call.id} style={{ padding: "12px 14px", background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.2)", borderRadius: 12 }}>
                  <p style={{ fontWeight: 700, fontSize: 13, color: "white", margin: "0 0 2px" }}>{call.trainerName}</p>
                  <p style={{ color: "#9ca3af", fontSize: 12, margin: "0 0 6px" }}>{call.topic}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <Clock size={12} color="#4ade80" />
                    <span style={{ color: "#4ade80", fontSize: 12, fontWeight: 600 }}>
                      {new Date(call.scheduledAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })} · {new Date(call.scheduledAt).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ color: "#6b7280", fontSize: 14, textAlign: "center", padding: "20px 0" }}>No calls scheduled.</p>
          )}
        </div>
      </div>
    </div>
  );
}
