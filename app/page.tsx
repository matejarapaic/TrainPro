"use client";
import Link from "next/link";
import { trainers } from "@/lib/data";
import { MapPin, Star, Video, Calendar, ArrowRight, Shield, Zap, Users } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

const sports = ["Basketball", "Tennis", "Soccer", "Swimming", "Boxing", "Yoga"];

export default function Home() {
  const featuredTrainers = trainers.slice(0, 3);

  return (
    <div style={{ minHeight: "100vh" }}>
      {/* Hero */}
      <section
        className="hero-gradient"
        style={{ padding: "80px 24px 100px", textAlign: "center" }}
      >
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div className="badge badge-purple" style={{ marginBottom: 24, display: "inline-flex" }}>
            <Zap size={12} />
            The #1 Private Training Platform
          </div>
          <h1
            style={{ fontSize: "clamp(40px, 6vw, 72px)", fontWeight: 900, lineHeight: 1.1, color: "white", margin: "0 0 24px", letterSpacing: "-2px" }}
          >
            Train with the{" "}
            <span className="gradient-text">best coaches</span>
            <br />
            near you
          </h1>
          <p
            style={{ fontSize: 20, color: "#9ca3af", lineHeight: 1.7, marginBottom: 40, maxWidth: 560, margin: "0 auto 40px" }}
          >
            Book private sessions, receive personalized drill videos, send your
            progress updates, and connect live via video call — all in one place.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/trainers" style={{ textDecoration: "none" }}>
              <button className="btn-primary" style={{ fontSize: 16, padding: "14px 32px" }}>
                Find a Trainer
                <ArrowRight size={18} />
              </button>
            </Link>
            <Link href="/trainer-dashboard" style={{ textDecoration: "none" }}>
              <button className="btn-secondary" style={{ fontSize: 16, padding: "14px 32px" }}>
                Become a Trainer
              </button>
            </Link>
          </div>

          {/* Stats */}
          <div style={{ display: "flex", gap: 48, justifyContent: "center", marginTop: 56, flexWrap: "wrap" }}>
            {[
              { value: "2,400+", label: "Certified Trainers" },
              { value: "48k+", label: "Sessions Completed" },
              { value: "4.9★", label: "Average Rating" },
            ].map((stat) => (
              <div key={stat.label} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 28, fontWeight: 900, color: "white" }}>{stat.value}</div>
                <div style={{ fontSize: 14, color: "#6b7280", marginTop: 4 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sports filter */}
      <section style={{ padding: "0 24px 64px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center", marginBottom: 48 }}>
          {sports.map((sport) => (
            <Link key={sport} href={`/trainers?sport=${sport}`} style={{ textDecoration: "none" }}>
              <button
                style={{
                  padding: "10px 20px",
                  borderRadius: 99,
                  border: "1px solid rgba(255,255,255,0.12)",
                  background: "rgba(255,255,255,0.04)",
                  color: "#d1d5db",
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = "rgba(108,99,255,0.15)";
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(108,99,255,0.5)";
                  (e.currentTarget as HTMLButtonElement).style.color = "#a78bfa";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.04)";
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.12)";
                  (e.currentTarget as HTMLButtonElement).style.color = "#d1d5db";
                }}
              >
                {sport}
              </button>
            </Link>
          ))}
        </div>

        {/* Feature cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 20,
            marginBottom: 80,
          }}
        >
          {[
            {
              icon: <MapPin size={24} color="#6c63ff" />,
              title: "Nearby Trainers",
              desc: "Find certified coaches within miles of your location. Filter by sport, price, and availability.",
              color: "rgba(108,99,255,0.12)",
              border: "rgba(108,99,255,0.2)",
            },
            {
              icon: <Video size={24} color="#38bdf8" />,
              title: "Video Exchange",
              desc: "Trainers send drill videos to practice between sessions. Send your progress videos back for feedback.",
              color: "rgba(56,189,248,0.1)",
              border: "rgba(56,189,248,0.2)",
            },
            {
              icon: <Users size={24} color="#4ade80" />,
              title: "Live Video Calls",
              desc: "Schedule and join HD video calls with your trainer to review progress, game-plan, and stay accountable.",
              color: "rgba(34,197,94,0.1)",
              border: "rgba(34,197,94,0.2)",
            },
            {
              icon: <Shield size={24} color="#fbbf24" />,
              title: "Secure Payments",
              desc: "Pay per session with full buyer protection. Funds released only after your session is confirmed.",
              color: "rgba(245,158,11,0.1)",
              border: "rgba(245,158,11,0.2)",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="card"
              style={{ padding: "28px 24px", background: f.color, borderColor: f.border }}
            >
              <div style={{ marginBottom: 16 }}>{f.icon}</div>
              <h3 style={{ fontWeight: 700, fontSize: 17, color: "white", margin: "0 0 8px" }}>{f.title}</h3>
              <p style={{ color: "#9ca3af", fontSize: 14, lineHeight: 1.6, margin: 0 }}>{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Featured trainers */}
        <div style={{ marginBottom: 48 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28 }}>
            <div>
              <h2 style={{ fontWeight: 800, fontSize: 28, color: "white", margin: "0 0 6px" }}>Top Trainers Near You</h2>
              <p style={{ color: "#6b7280", fontSize: 15, margin: 0 }}>Based on your location in Downtown LA</p>
            </div>
            <Link href="/trainers" style={{ textDecoration: "none" }}>
              <button className="btn-secondary" style={{ fontSize: 14, padding: "10px 18px" }}>
                See All <ArrowRight size={14} />
              </button>
            </Link>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
            {featuredTrainers.map((trainer) => (
              <Link key={trainer.id} href={`/trainers/${trainer.id}`} style={{ textDecoration: "none" }}>
                <div
                  className="card"
                  style={{ padding: 20, cursor: "pointer", transition: "all 0.2s" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
                    (e.currentTarget as HTMLDivElement).style.boxShadow = "0 20px 40px rgba(108,99,255,0.15)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                    (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
                  }}
                >
                  <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                    <div style={{ width: 56, height: 56, borderRadius: "50%", overflow: "hidden", flexShrink: 0, border: "2px solid rgba(108,99,255,0.3)" }}>
                      <img src={trainer.image} alt={trainer.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} onError={(e) => { (e.currentTarget as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(trainer.name)}&background=6c63ff&color=fff`; }} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                        <div>
                          <p style={{ fontWeight: 700, fontSize: 16, color: "white", margin: 0 }}>{trainer.name}</p>
                          <p style={{ color: "#8b83ff", fontSize: 13, margin: "2px 0 6px" }}>{trainer.sport}</p>
                        </div>
                        <span style={{ fontWeight: 800, fontSize: 15, color: "white" }}>{formatCurrency(trainer.hourlyRate)}<span style={{ color: "#6b7280", fontSize: 11, fontWeight: 400 }}>/hr</span></span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 13, color: "#fbbf24", fontWeight: 700 }}>
                          <Star size={13} fill="#fbbf24" /> {trainer.rating}
                        </span>
                        <span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: "#6b7280" }}>
                          <MapPin size={12} /> {trainer.distance} mi
                        </span>
                        {trainer.available && <span className="badge badge-green" style={{ fontSize: 10 }}>Available</span>}
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div
          style={{
            background: "linear-gradient(135deg, rgba(108,99,255,0.2), rgba(139,92,246,0.1))",
            border: "1px solid rgba(108,99,255,0.3)",
            borderRadius: 24,
            padding: "48px 32px",
            textAlign: "center",
          }}
        >
          <h2 style={{ fontWeight: 800, fontSize: 32, color: "white", margin: "0 0 12px" }}>
            Ready to level up?
          </h2>
          <p style={{ color: "#9ca3af", fontSize: 16, margin: "0 0 28px" }}>
            Join 48,000+ athletes training smarter with TrainPro.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/trainers" style={{ textDecoration: "none" }}>
              <button className="btn-primary" style={{ fontSize: 16, padding: "14px 32px" }}>
                Browse Trainers <ArrowRight size={16} />
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
