"use client";
import { useState, useRef } from "react";
import { X, Upload, Video, CheckCircle, AlertCircle } from "lucide-react";

interface Props {
  onClose: () => void;
  role: "trainer" | "client";
  recipientName: string;
}

export default function UploadVideoModal({ onClose, role, recipientName }: Props) {
  const [step, setStep] = useState<"form" | "uploading" | "done">("form");
  const [progress, setProgress] = useState(0);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState(role === "trainer" ? "drill" : "progress");
  const [dragOver, setDragOver] = useState(false);
  const [fileName, setFileName] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const typeOptions = role === "trainer"
    ? [{ value: "drill", label: "Drill Video" }, { value: "feedback", label: "Feedback" }]
    : [{ value: "progress", label: "Progress Update" }];

  const handleUpload = () => {
    if (!title) return;
    setStep("uploading");
    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 15 + 5;
      if (p >= 100) {
        p = 100;
        clearInterval(interval);
        setTimeout(() => setStep("done"), 400);
      }
      setProgress(Math.min(p, 100));
    }, 200);
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-content">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h2 style={{ fontWeight: 800, fontSize: 22, color: "white", margin: 0 }}>
            {step === "done" ? "Video Sent!" : "Send a Video"}
          </h2>
          <button
            onClick={onClose}
            style={{ background: "rgba(255,255,255,0.08)", border: "none", borderRadius: 8, padding: 8, cursor: "pointer", color: "#9ca3af", display: "flex" }}
          >
            <X size={18} />
          </button>
        </div>

        {step === "form" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div
              onDrop={(e) => {
                e.preventDefault();
                setDragOver(false);
                const file = e.dataTransfer.files[0];
                if (file) setFileName(file.name);
              }}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onClick={() => fileRef.current?.click()}
              style={{
                border: `2px dashed ${dragOver ? "#6c63ff" : "rgba(255,255,255,0.15)"}`,
                borderRadius: 14,
                padding: "32px 16px",
                textAlign: "center",
                cursor: "pointer",
                background: dragOver ? "rgba(108,99,255,0.08)" : "rgba(255,255,255,0.02)",
                transition: "all 0.2s",
              }}
            >
              <input ref={fileRef} type="file" accept="video/*" style={{ display: "none" }} onChange={(e) => { if (e.target.files?.[0]) setFileName(e.target.files[0].name); }} />
              {fileName ? (
                <>
                  <Video size={32} color="#6c63ff" style={{ margin: "0 auto 10px" }} />
                  <p style={{ color: "white", fontWeight: 600, fontSize: 14, margin: 0 }}>{fileName}</p>
                  <p style={{ color: "#6b7280", fontSize: 12, marginTop: 4 }}>Click to change</p>
                </>
              ) : (
                <>
                  <Upload size={32} color="#6b7280" style={{ margin: "0 auto 12px" }} />
                  <p style={{ color: "#9ca3af", fontWeight: 600, fontSize: 15, margin: "0 0 6px" }}>
                    Drop your video here
                  </p>
                  <p style={{ color: "#6b7280", fontSize: 13, margin: 0 }}>or click to browse · MP4, MOV, AVI</p>
                </>
              )}
            </div>

            {typeOptions.length > 1 && (
              <div>
                <label style={{ display: "block", color: "#9ca3af", fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Video Type</label>
                <div style={{ display: "flex", gap: 8 }}>
                  {typeOptions.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => setType(opt.value)}
                      style={{
                        flex: 1,
                        padding: "10px 8px",
                        borderRadius: 10,
                        border: type === opt.value ? "1px solid #6c63ff" : "1px solid rgba(255,255,255,0.1)",
                        background: type === opt.value ? "rgba(108,99,255,0.2)" : "rgba(255,255,255,0.04)",
                        color: type === opt.value ? "#a78bfa" : "#9ca3af",
                        fontSize: 13,
                        fontWeight: 600,
                        cursor: "pointer",
                      }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <label style={{ display: "block", color: "#9ca3af", fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Title *</label>
              <input
                className="input"
                placeholder={role === "trainer" ? "e.g. Crossover Drill - Week 4" : "e.g. My Progress - Day 5"}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div>
              <label style={{ display: "block", color: "#9ca3af", fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Description</label>
              <textarea
                className="input"
                rows={3}
                placeholder={role === "trainer" ? "Explain the drill and what to focus on..." : "Describe what you practiced and any challenges..."}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                style={{ resize: "none" }}
              />
            </div>

            <p style={{ color: "#6b7280", fontSize: 13, margin: 0 }}>
              Sending to: <strong style={{ color: "#9ca3af" }}>{recipientName}</strong>
            </p>

            <button
              className="btn-primary"
              style={{ justifyContent: "center", opacity: title ? 1 : 0.5, cursor: title ? "pointer" : "not-allowed" }}
              disabled={!title}
              onClick={handleUpload}
            >
              <Upload size={16} />
              Send Video
            </button>
          </div>
        )}

        {step === "uploading" && (
          <div style={{ textAlign: "center", padding: "24px 0" }}>
            <div style={{ marginBottom: 24 }}>
              <Video size={48} color="#6c63ff" style={{ margin: "0 auto 16px" }} />
              <p style={{ color: "white", fontWeight: 700, fontSize: 16, margin: "0 0 8px" }}>Uploading your video...</p>
              <p style={{ color: "#6b7280", fontSize: 14, margin: 0 }}>{Math.round(progress)}%</p>
            </div>
            <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 8, height: 8, overflow: "hidden" }}>
              <div
                style={{
                  height: "100%",
                  width: `${progress}%`,
                  background: "linear-gradient(135deg, #6c63ff, #8b5cf6)",
                  borderRadius: 8,
                  transition: "width 0.2s ease",
                }}
              />
            </div>
          </div>
        )}

        {step === "done" && (
          <div style={{ textAlign: "center", padding: "24px 0" }}>
            <div style={{ width: 80, height: 80, borderRadius: "50%", background: "rgba(34,197,94,0.15)", border: "2px solid rgba(34,197,94,0.4)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
              <CheckCircle size={40} color="#4ade80" />
            </div>
            <h3 style={{ fontWeight: 800, fontSize: 20, color: "white", margin: "0 0 8px" }}>Video Sent!</h3>
            <p style={{ color: "#9ca3af", fontSize: 14, margin: "0 0 28px", lineHeight: 1.6 }}>
              <strong style={{ color: "white" }}>{title}</strong> has been sent to {recipientName}.
              They&apos;ll be notified immediately.
            </p>
            <button className="btn-primary" style={{ justifyContent: "center", width: "100%" }} onClick={onClose}>
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
