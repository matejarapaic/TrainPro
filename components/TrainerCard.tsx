"use client";
import Link from "next/link";
import { Star, MapPin, Clock, ChevronRight, CheckCircle } from "lucide-react";
import type { Trainer } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

export default function TrainerCard({ trainer }: { trainer: Trainer }) {
  return (
    <div
      className="card fade-in"
      style={{
        padding: 0,
        overflow: "hidden",
        transition: "transform 0.2s, box-shadow 0.2s",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
        (e.currentTarget as HTMLDivElement).style.boxShadow = "0 20px 60px rgba(108, 99, 255, 0.15)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
        (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
      }}
    >
      {/* Header with image */}
      <div style={{ position: "relative", height: 80, background: "linear-gradient(135deg, #1a1a2e, #16213e)" }}>
        <div
          style={{
            position: "absolute",
            top: 16,
            right: 16,
            display: "flex",
            gap: 8,
          }}
        >
          {trainer.available ? (
            <span className="badge badge-green" style={{ fontSize: 11 }}>
              <span className="pulse-dot" style={{ width: 6, height: 6 }} />
              Available
            </span>
          ) : (
            <span className="badge badge-red" style={{ fontSize: 11 }}>
              Booked
            </span>
          )}
        </div>
        <div
          style={{
            position: "absolute",
            bottom: -24,
            left: 24,
            width: 64,
            height: 64,
            borderRadius: "50%",
            overflow: "hidden",
            border: "3px solid #12121a",
            boxShadow: "0 4px 16px rgba(0,0,0,0.4)",
          }}
        >
          <img
            src={trainer.image}
            alt={trainer.name}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(trainer.name)}&background=6c63ff&color=fff`;
            }}
          />
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: "36px 24px 24px" }}>
        <div style={{ marginBottom: 12 }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
            <div>
              <h3 style={{ fontWeight: 700, fontSize: 18, color: "white", margin: 0 }}>{trainer.name}</h3>
              <p style={{ color: "#8b83ff", fontWeight: 600, fontSize: 14, margin: "2px 0 0" }}>{trainer.sport}</p>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontWeight: 800, fontSize: 20, color: "white" }}>
                {formatCurrency(trainer.hourlyRate)}
              </div>
              <div style={{ color: "#6b7280", fontSize: 12 }}>per hour</div>
            </div>
          </div>
        </div>

        {/* Rating & distance */}
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <Star size={14} fill="#fbbf24" color="#fbbf24" />
            <span style={{ fontWeight: 700, fontSize: 14, color: "white" }}>{trainer.rating}</span>
            <span style={{ color: "#6b7280", fontSize: 13 }}>({trainer.reviews})</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 4, color: "#6b7280", fontSize: 13 }}>
            <MapPin size={13} />
            <span>{trainer.distance} mi away</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 4, color: "#6b7280", fontSize: 13 }}>
            <Clock size={13} />
            <span>{trainer.experience}y exp</span>
          </div>
        </div>

        {/* Specialties */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
          {trainer.specialty.map((s) => (
            <span key={s} className="badge badge-purple" style={{ fontSize: 11 }}>
              {s}
            </span>
          ))}
        </div>

        {/* Bio preview */}
        <p
          style={{
            color: "#9ca3af",
            fontSize: 13,
            lineHeight: 1.6,
            marginBottom: 16,
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
          }}
        >
          {trainer.bio}
        </p>

        {/* CTA */}
        <Link href={`/trainers/${trainer.id}`} style={{ textDecoration: "none" }}>
          <button
            className="btn-primary"
            style={{ width: "100%", justifyContent: "center", fontSize: 14 }}
          >
            View Profile & Book
            <ChevronRight size={16} />
          </button>
        </Link>
      </div>
    </div>
  );
}
