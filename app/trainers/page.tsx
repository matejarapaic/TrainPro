"use client";
import { useState } from "react";
import { trainers } from "@/lib/data";
import TrainerCard from "@/components/TrainerCard";
import { Search, SlidersHorizontal, MapPin } from "lucide-react";

const sports = ["All", "Basketball", "Tennis", "Soccer", "Swimming", "Boxing", "Yoga & Fitness"];

export default function TrainersPage() {
  const [search, setSearch] = useState("");
  const [selectedSport, setSelectedSport] = useState("All");
  const [maxPrice, setMaxPrice] = useState(200);
  const [availableOnly, setAvailableOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<"rating" | "price_asc" | "price_desc" | "distance">("rating");

  const filtered = trainers
    .filter((t) => {
      if (search && !t.name.toLowerCase().includes(search.toLowerCase()) &&
        !t.sport.toLowerCase().includes(search.toLowerCase()) &&
        !t.specialty.some((s) => s.toLowerCase().includes(search.toLowerCase()))) return false;
      if (selectedSport !== "All" && !t.sport.includes(selectedSport.replace(" & Fitness", ""))) return false;
      if (t.hourlyRate > maxPrice) return false;
      if (availableOnly && !t.available) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating;
      if (sortBy === "price_asc") return a.hourlyRate - b.hourlyRate;
      if (sortBy === "price_desc") return b.hourlyRate - a.hourlyRate;
      if (sortBy === "distance") return a.distance - b.distance;
      return 0;
    });

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 24px" }}>
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
          <MapPin size={16} color="#8b83ff" />
          <span style={{ color: "#8b83ff", fontSize: 14, fontWeight: 600 }}>Downtown LA · 10 mi radius</span>
        </div>
        <h1 style={{ fontWeight: 900, fontSize: 36, color: "white", margin: "0 0 8px", letterSpacing: "-1px" }}>
          Find Your Trainer
        </h1>
        <p style={{ color: "#6b7280", fontSize: 16, margin: 0 }}>
          {filtered.length} coach{filtered.length !== 1 ? "es" : ""} available near you
        </p>
      </div>

      {/* Search & filter bar */}
      <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: 240, position: "relative" }}>
          <Search size={16} color="#6b7280" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} />
          <input
            className="input"
            placeholder="Search by name, sport, or skill..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: 40 }}
          />
        </div>
        <div style={{ position: "relative" }}>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="input"
            style={{ appearance: "none", paddingRight: 36, minWidth: 160, cursor: "pointer" }}
          >
            <option value="rating">Sort: Top Rated</option>
            <option value="price_asc">Sort: Price Low-High</option>
            <option value="price_desc">Sort: Price High-Low</option>
            <option value="distance">Sort: Nearest</option>
          </select>
        </div>
        <button
          className={showFilters ? "btn-primary" : "btn-secondary"}
          style={{ padding: "12px 16px", fontSize: 14 }}
          onClick={() => setShowFilters(!showFilters)}
        >
          <SlidersHorizontal size={16} />
          Filters
        </button>
      </div>

      {/* Extended filters */}
      {showFilters && (
        <div
          className="card"
          style={{ padding: "24px", marginBottom: 20, display: "flex", gap: 32, flexWrap: "wrap", alignItems: "flex-end" }}
        >
          <div style={{ flex: 1, minWidth: 200 }}>
            <label style={{ display: "block", color: "#9ca3af", fontSize: 13, fontWeight: 600, marginBottom: 8 }}>
              Max Price: ${maxPrice}/hr
            </label>
            <input
              type="range"
              min={30}
              max={200}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              style={{ width: "100%", accentColor: "#6c63ff" }}
            />
            <div style={{ display: "flex", justifyContent: "space-between", color: "#6b7280", fontSize: 12, marginTop: 4 }}>
              <span>$30</span>
              <span>$200</span>
            </div>
          </div>

          <div>
            <label style={{ display: "block", color: "#9ca3af", fontSize: 13, fontWeight: 600, marginBottom: 8 }}>
              Availability
            </label>
            <button
              onClick={() => setAvailableOnly(!availableOnly)}
              style={{
                padding: "10px 16px",
                borderRadius: 10,
                border: availableOnly ? "1px solid #6c63ff" : "1px solid rgba(255,255,255,0.1)",
                background: availableOnly ? "rgba(108,99,255,0.2)" : "rgba(255,255,255,0.04)",
                color: availableOnly ? "#a78bfa" : "#9ca3af",
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Available Now Only
            </button>
          </div>
        </div>
      )}

      {/* Sport tabs */}
      <div style={{ display: "flex", gap: 8, marginBottom: 32, overflowX: "auto" }} className="scrollbar-hide">
        {sports.map((sport) => (
          <button
            key={sport}
            onClick={() => setSelectedSport(sport)}
            style={{
              flexShrink: 0,
              padding: "8px 16px",
              borderRadius: 99,
              border: selectedSport === sport ? "1px solid #6c63ff" : "1px solid rgba(255,255,255,0.12)",
              background: selectedSport === sport ? "rgba(108,99,255,0.2)" : "rgba(255,255,255,0.04)",
              color: selectedSport === sport ? "#a78bfa" : "#9ca3af",
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.15s",
              whiteSpace: "nowrap",
            }}
          >
            {sport}
          </button>
        ))}
      </div>

      {/* Results grid */}
      {filtered.length > 0 ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 20 }}>
          {filtered.map((trainer) => (
            <TrainerCard key={trainer.id} trainer={trainer} />
          ))}
        </div>
      ) : (
        <div style={{ textAlign: "center", padding: "80px 24px" }}>
          <p style={{ color: "#6b7280", fontSize: 18, fontWeight: 600, margin: "0 0 8px" }}>No trainers found</p>
          <p style={{ color: "#4b5563", fontSize: 14, margin: 0 }}>Try adjusting your filters</p>
        </div>
      )}
    </div>
  );
}
