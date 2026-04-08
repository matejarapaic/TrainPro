"use client";
import { useState } from "react";
import { notFound } from "next/navigation";
import { trainers, reviews } from "@/lib/data";
import BookingModal from "@/components/BookingModal";
import {
  Star, MapPin, Clock, Shield, Video, Calendar, ChevronLeft,
  CheckCircle, Award, MessageSquare
} from "lucide-react";
import Link from "next/link";
import { formatCurrency } from "@/lib/utils";
import { use } from "react";

export default function TrainerProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const trainer = trainers.find((t) => t.id === id);
  const [showBooking, setShowBooking] = useState(false);
  const [activeTab, setActiveTab] = useState<"about" | "reviews" | "sessions">("about");

  if (!trainer) notFound();

  const trainerReviews = reviews.filter((r) => r.trainerId === trainer.id);

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "32px 24px" }}>
      {/* Back */}
      <Link href="/trainers" style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 6, color: "#6b7280", fontSize: 14, marginBottom: 24 }}>
        <ChevronLeft size={16} />
        Back to trainers
      </Link>

      {/* Hero section */}
      <div className="card" style={{ padding: 0, overflow: "hidden", marginBottom: 24 }}>
        {/* Banner */}
        <div style={{ height: 140, background: "linear-gradient(135deg, #1a1a2e, #16213e, #0f3460)" }} />

        <div style={{ padding: "0 32px 32px" }}>
          {/* Avatar */}
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginTop: -48, marginBottom: 20 }}>
            <div style={{ position: "relative" }}>
              <div style={{ width: 96, height: 96, borderRadius: "50%", overflow: "hidden", border: "4px solid #12121a", boxShadow: "0 8px 24px rgba(0,0,0,0.4)" }}>
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  onError={(e) => { (e.currentTarget as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(trainer.name)}&background=6c63ff&color=fff&size=200`; }}
                />
              </div>
              {trainer.available && (
                <div style={{ position: "absolute", bottom: 4, right: 4, width: 20, height: 20, borderRadius: "50%", background: "#22c55e", border: "3px solid #12121a" }} />
              )}
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <Link href="/dashboard/messages">
                <button className="btn-secondary" style={{ padding: "10px 16px", fontSize: 14 }}>
                  <MessageSquare size={16} /> Message
                </button>
              </Link>
              <button
                className="btn-primary"
                style={{ padding: "10px 24px", fontSize: 15, opacity: trainer.available ? 1 : 0.5, cursor: trainer.available ? "pointer" : "not-allowed" }}
                onClick={() => trainer.available && setShowBooking(true)}
              >
                <Calendar size={16} />
                {trainer.available ? "Book Session" : "Currently Unavailable"}
              </button>
            </div>
          </div>

          {/* Info */}
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
            <div>
              <h1 style={{ fontWeight: 900, fontSize: 28, color: "white", margin: "0 0 4px", letterSpacing: "-0.5px" }}>{trainer.name}</h1>
              <p style={{ color: "#8b83ff", fontWeight: 700, fontSize: 16, margin: "0 0 12px" }}>{trainer.sport} Coach</p>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                <span style={{ display: "flex", alignItems: "center", gap: 5, color: "#fbbf24", fontSize: 15, fontWeight: 700 }}>
                  <Star size={15} fill="#fbbf24" /> {trainer.rating}
                  <span style={{ color: "#6b7280", fontWeight: 400, fontSize: 13 }}>({trainer.reviews} reviews)</span>
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: 5, color: "#9ca3af", fontSize: 14 }}>
                  <MapPin size={14} /> {trainer.location} · {trainer.distance} mi away
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: 5, color: "#9ca3af", fontSize: 14 }}>
                  <Clock size={14} /> {trainer.experience} years experience
                </span>
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontWeight: 900, fontSize: 32, color: "white" }}>{formatCurrency(trainer.hourlyRate)}</div>
              <div style={{ color: "#6b7280", fontSize: 14 }}>per hour</div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, marginBottom: 24, background: "rgba(255,255,255,0.04)", borderRadius: 12, padding: 4 }}>
        {(["about", "reviews", "sessions"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              flex: 1,
              padding: "10px 16px",
              borderRadius: 9,
              border: "none",
              background: activeTab === tab ? "#1e1e2e" : "transparent",
              color: activeTab === tab ? "white" : "#6b7280",
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer",
              textTransform: "capitalize",
              transition: "all 0.15s",
            }}
          >
            {tab === "reviews" ? `Reviews (${trainerReviews.length})` : tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === "about" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {/* Bio */}
          <div className="card" style={{ padding: "24px 28px" }}>
            <h3 style={{ fontWeight: 700, fontSize: 18, color: "white", margin: "0 0 12px" }}>About</h3>
            <p style={{ color: "#9ca3af", fontSize: 15, lineHeight: 1.8, margin: 0 }}>{trainer.bio}</p>
          </div>

          {/* Specialties */}
          <div className="card" style={{ padding: "24px 28px" }}>
            <h3 style={{ fontWeight: 700, fontSize: 18, color: "white", margin: "0 0 16px" }}>Specialties</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {trainer.specialty.map((s) => (
                <div key={s} style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(108,99,255,0.12)", border: "1px solid rgba(108,99,255,0.25)", borderRadius: 10, padding: "8px 14px" }}>
                  <CheckCircle size={14} color="#8b83ff" />
                  <span style={{ color: "#c4b5fd", fontSize: 14, fontWeight: 600 }}>{s}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="card" style={{ padding: "24px 28px" }}>
            <h3 style={{ fontWeight: 700, fontSize: 18, color: "white", margin: "0 0 16px" }}>
              <Award size={18} style={{ display: "inline", marginRight: 8, color: "#fbbf24" }} />
              Certifications
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {trainer.certifications.map((cert) => (
                <div key={cert} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Shield size={14} color="#4ade80" />
                  <span style={{ color: "#d1d5db", fontSize: 14 }}>{cert}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Session types */}
          <div className="card" style={{ padding: "24px 28px" }}>
            <h3 style={{ fontWeight: 700, fontSize: 18, color: "white", margin: "0 0 16px" }}>Session Types Offered</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              {trainer.sessionTypes.map((st) => (
                <span key={st} className="badge badge-blue">{st}</span>
              ))}
            </div>
          </div>

          {/* Features */}
          <div className="card" style={{ padding: "24px 28px", background: "rgba(108,99,255,0.08)", borderColor: "rgba(108,99,255,0.2)" }}>
            <h3 style={{ fontWeight: 700, fontSize: 18, color: "white", margin: "0 0 16px" }}>What&apos;s Included</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
              {[
                { icon: <Video size={16} color="#8b83ff" />, text: "Personalized drill videos after each session" },
                { icon: <MessageSquare size={16} color="#4ade80" />, text: "Progress video review & feedback" },
                { icon: <Calendar size={16} color="#38bdf8" />, text: "Scheduled video call check-ins" },
                { icon: <Shield size={16} color="#fbbf24" />, text: "Session recording available" },
              ].map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                  <div style={{ marginTop: 2, flexShrink: 0 }}>{item.icon}</div>
                  <span style={{ color: "#9ca3af", fontSize: 13, lineHeight: 1.5 }}>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "reviews" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Summary */}
          <div className="card" style={{ padding: "24px 28px", display: "flex", alignItems: "center", gap: 32 }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontWeight: 900, fontSize: 48, color: "white", lineHeight: 1 }}>{trainer.rating}</div>
              <div style={{ display: "flex", justifyContent: "center", gap: 2, margin: "8px 0 4px" }}>
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={16} fill={s <= Math.round(trainer.rating) ? "#fbbf24" : "transparent"} color={s <= Math.round(trainer.rating) ? "#fbbf24" : "#374151"} />
                ))}
              </div>
              <div style={{ color: "#6b7280", fontSize: 13 }}>{trainer.reviews} reviews</div>
            </div>
          </div>

          {trainerReviews.length > 0 ? trainerReviews.map((review) => (
            <div key={review.id} className="card" style={{ padding: "20px 24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                <div>
                  <p style={{ fontWeight: 700, fontSize: 15, color: "white", margin: "0 0 4px" }}>{review.clientName}</p>
                  <div style={{ display: "flex", gap: 3 }}>
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={13} fill={s <= review.rating ? "#fbbf24" : "transparent"} color={s <= review.rating ? "#fbbf24" : "#374151"} />
                    ))}
                  </div>
                </div>
                <span style={{ color: "#6b7280", fontSize: 13 }}>{new Date(review.date).toLocaleDateString("en-US", { month: "short", year: "numeric" })}</span>
              </div>
              <p style={{ color: "#9ca3af", fontSize: 14, lineHeight: 1.7, margin: 0 }}>{review.comment}</p>
            </div>
          )) : (
            <div className="card" style={{ padding: "40px 24px", textAlign: "center" }}>
              <p style={{ color: "#6b7280", margin: 0 }}>No reviews yet. Be the first to leave one!</p>
            </div>
          )}
        </div>
      )}

      {activeTab === "sessions" && (
        <div className="card" style={{ padding: "28px 32px", textAlign: "center" }}>
          <Calendar size={48} color="#6c63ff" style={{ margin: "0 auto 16px" }} />
          <h3 style={{ fontWeight: 700, fontSize: 20, color: "white", margin: "0 0 8px" }}>Ready to book?</h3>
          <p style={{ color: "#9ca3af", fontSize: 15, margin: "0 0 24px" }}>
            Sessions typically sell out fast. Book now to secure your slot with {trainer.name}.
          </p>
          <button
            className="btn-primary"
            style={{ padding: "14px 32px", fontSize: 15, opacity: trainer.available ? 1 : 0.5 }}
            onClick={() => trainer.available && setShowBooking(true)}
          >
            <Calendar size={16} />
            {trainer.available ? "Book a Session" : "Currently Unavailable"}
          </button>
        </div>
      )}

      {/* Booking modal */}
      {showBooking && <BookingModal trainer={trainer} onClose={() => setShowBooking(false)} />}
    </div>
  );
}
