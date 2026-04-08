"use client";
import { useState } from "react";
import { X, Calendar, Clock, CreditCard, CheckCircle } from "lucide-react";
import type { Trainer } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

interface Props {
  trainer: Trainer;
  onClose: () => void;
}

const timeSlots = [
  "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM",
  "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM",
  "4:00 PM", "5:00 PM", "6:00 PM", "7:00 PM",
];

const durations = [
  { label: "30 min", value: 0.5 },
  { label: "60 min", value: 1 },
  { label: "90 min", value: 1.5 },
  { label: "2 hours", value: 2 },
];

export default function BookingModal({ trainer, onClose }: Props) {
  const [step, setStep] = useState<"details" | "payment" | "confirmed">("details");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedDuration, setSelectedDuration] = useState(1);
  const [notes, setNotes] = useState("");

  const fee = trainer.hourlyRate * selectedDuration;
  const platformFee = fee * 0.05;
  const total = fee + platformFee;

  const today = new Date();
  const minDate = today.toISOString().split("T")[0];
  const maxDate = new Date(today.setDate(today.getDate() + 60)).toISOString().split("T")[0];

  const canProceed = selectedDate && selectedTime;

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-content">
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
          <div>
            <h2 style={{ fontWeight: 800, fontSize: 22, color: "white", margin: 0 }}>
              {step === "confirmed" ? "Booking Confirmed!" : "Book a Session"}
            </h2>
            {step !== "confirmed" && (
              <p style={{ color: "#9ca3af", fontSize: 14, marginTop: 4 }}>
                with {trainer.name} · {trainer.sport}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            style={{
              background: "rgba(255,255,255,0.08)",
              border: "none",
              borderRadius: 8,
              padding: 8,
              cursor: "pointer",
              color: "#9ca3af",
              display: "flex",
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Step indicators */}
        {step !== "confirmed" && (
          <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
            {["details", "payment"].map((s, i) => (
              <div
                key={s}
                style={{
                  flex: 1,
                  height: 3,
                  borderRadius: 4,
                  background: step === "details" && i === 0 ? "#6c63ff" :
                    step === "payment" ? "#6c63ff" : "rgba(255,255,255,0.1)",
                }}
              />
            ))}
          </div>
        )}

        {/* Step 1: Details */}
        {step === "details" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div>
              <label style={{ display: "block", color: "#9ca3af", fontSize: 13, fontWeight: 600, marginBottom: 8 }}>
                <Calendar size={13} style={{ display: "inline", marginRight: 6 }} />
                Select Date
              </label>
              <input
                type="date"
                min={minDate}
                max={maxDate}
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="input"
                style={{ colorScheme: "dark" }}
              />
            </div>

            <div>
              <label style={{ display: "block", color: "#9ca3af", fontSize: 13, fontWeight: 600, marginBottom: 8 }}>
                <Clock size={13} style={{ display: "inline", marginRight: 6 }} />
                Select Time
              </label>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
                {timeSlots.map((t) => (
                  <button
                    key={t}
                    onClick={() => setSelectedTime(t)}
                    style={{
                      padding: "8px 4px",
                      borderRadius: 8,
                      border: selectedTime === t ? "1px solid #6c63ff" : "1px solid rgba(255,255,255,0.1)",
                      background: selectedTime === t ? "rgba(108,99,255,0.2)" : "rgba(255,255,255,0.04)",
                      color: selectedTime === t ? "#a78bfa" : "#9ca3af",
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: "pointer",
                      transition: "all 0.15s",
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label style={{ display: "block", color: "#9ca3af", fontSize: 13, fontWeight: 600, marginBottom: 8 }}>
                Duration
              </label>
              <div style={{ display: "flex", gap: 8 }}>
                {durations.map((d) => (
                  <button
                    key={d.label}
                    onClick={() => setSelectedDuration(d.value)}
                    style={{
                      flex: 1,
                      padding: "10px 8px",
                      borderRadius: 10,
                      border: selectedDuration === d.value ? "1px solid #6c63ff" : "1px solid rgba(255,255,255,0.1)",
                      background: selectedDuration === d.value ? "rgba(108,99,255,0.2)" : "rgba(255,255,255,0.04)",
                      color: selectedDuration === d.value ? "#a78bfa" : "#9ca3af",
                      fontSize: 13,
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label style={{ display: "block", color: "#9ca3af", fontSize: 13, fontWeight: 600, marginBottom: 8 }}>
                Notes for trainer (optional)
              </label>
              <textarea
                className="input"
                rows={3}
                placeholder="E.g. I want to focus on my jump shot and footwork..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                style={{ resize: "none" }}
              />
            </div>

            <div
              style={{
                background: "rgba(108,99,255,0.08)",
                border: "1px solid rgba(108,99,255,0.2)",
                borderRadius: 12,
                padding: 16,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", color: "#9ca3af", fontSize: 14, marginBottom: 6 }}>
                <span>{trainer.hourlyRate}/hr × {selectedDuration}h</span>
                <span>{formatCurrency(fee)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", color: "#9ca3af", fontSize: 14, marginBottom: 10 }}>
                <span>Platform fee (5%)</span>
                <span>{formatCurrency(platformFee)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 16, color: "white" }}>
                <span>Total</span>
                <span className="gradient-text">{formatCurrency(total)}</span>
              </div>
            </div>

            <button
              className="btn-primary"
              style={{ justifyContent: "center", opacity: canProceed ? 1 : 0.5, cursor: canProceed ? "pointer" : "not-allowed" }}
              disabled={!canProceed}
              onClick={() => setStep("payment")}
            >
              Continue to Payment
            </button>
          </div>
        )}

        {/* Step 2: Payment */}
        {step === "payment" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div
              style={{
                background: "rgba(255,255,255,0.04)",
                borderRadius: 12,
                padding: 16,
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <p style={{ color: "#9ca3af", fontSize: 13, margin: "0 0 4px" }}>Booking Summary</p>
              <p style={{ color: "white", fontWeight: 700, fontSize: 15, margin: 0 }}>
                {trainer.name} — {selectedDate} at {selectedTime}
              </p>
              <p style={{ color: "#8b83ff", fontSize: 14, margin: "4px 0 0" }}>
                {durations.find((d) => d.value === selectedDuration)?.label} session
              </p>
            </div>

            <div>
              <label style={{ display: "block", color: "#9ca3af", fontSize: 13, fontWeight: 600, marginBottom: 8 }}>
                <CreditCard size={13} style={{ display: "inline", marginRight: 6 }} />
                Card Number
              </label>
              <input className="input" placeholder="4242 4242 4242 4242" />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div>
                <label style={{ display: "block", color: "#9ca3af", fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Expiry</label>
                <input className="input" placeholder="MM / YY" />
              </div>
              <div>
                <label style={{ display: "block", color: "#9ca3af", fontSize: 13, fontWeight: 600, marginBottom: 8 }}>CVV</label>
                <input className="input" placeholder="•••" />
              </div>
            </div>
            <div>
              <label style={{ display: "block", color: "#9ca3af", fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Name on Card</label>
              <input className="input" placeholder="Alex Thompson" />
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 18, color: "white", padding: "0 4px" }}>
              <span>Total Due</span>
              <span className="gradient-text">{formatCurrency(total)}</span>
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn-secondary" style={{ flex: 1, justifyContent: "center" }} onClick={() => setStep("details")}>
                Back
              </button>
              <button className="btn-primary" style={{ flex: 2, justifyContent: "center" }} onClick={() => setStep("confirmed")}>
                Confirm & Pay {formatCurrency(total)}
              </button>
            </div>
          </div>
        )}

        {/* Confirmed */}
        {step === "confirmed" && (
          <div style={{ textAlign: "center", padding: "16px 0" }}>
            <div
              style={{
                width: 80,
                height: 80,
                borderRadius: "50%",
                background: "rgba(34,197,94,0.15)",
                border: "2px solid rgba(34,197,94,0.4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 24px",
              }}
            >
              <CheckCircle size={40} color="#4ade80" />
            </div>
            <h3 style={{ fontWeight: 800, fontSize: 22, color: "white", margin: "0 0 8px" }}>You&apos;re all set!</h3>
            <p style={{ color: "#9ca3af", fontSize: 15, margin: "0 0 24px", lineHeight: 1.6 }}>
              Your session with <strong style={{ color: "white" }}>{trainer.name}</strong> on{" "}
              <strong style={{ color: "white" }}>{selectedDate}</strong> at{" "}
              <strong style={{ color: "white" }}>{selectedTime}</strong> is confirmed.
            </p>
            <p style={{ color: "#6b7280", fontSize: 13, margin: "0 0 28px" }}>
              You&apos;ll receive a confirmation email with session details and how to connect via video call.
            </p>
            <button className="btn-primary" style={{ justifyContent: "center", width: "100%" }} onClick={onClose}>
              View My Sessions
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
