"use client";

import { useState } from "react";

const VID = "https://www.youtube.com/embed/5aVE0wi2Jds?autoplay=1&rel=0";
const THUMB = "https://i.ytimg.com/vi/5aVE0wi2Jds/hq720.jpg";

export default function IntroVideo() {
  const [playing, setPlaying] = useState(false);
  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      {playing ? (
        <div
          style={{
            width: "100%",
            maxWidth: "380px",
            aspectRatio: "9 / 16",
            border: "1px solid var(--line)",
            borderRadius: "14px",
            overflow: "hidden",
            background: "#000",
          }}
        >
          <iframe
            src={VID}
            title="Himangi Sharma - 1-minute product intro"
            width="100%"
            height="100%"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : (
        <button
          onClick={() => setPlaying(true)}
          style={{
            cursor: "pointer",
            border: "1px solid var(--line)",
            borderRadius: "14px",
            background: "#16181d",
            width: "100%",
            maxWidth: "380px",
            aspectRatio: "9 / 16",
            overflow: "hidden",
            position: "relative",
            padding: 0,
          }}
        >
          <img
            src={THUMB}
            alt="Himangi - 1-minute product intro"
            style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.85 }}
          />
          <span style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>
            <span
              style={{
                width: 64,
                height: 64,
                borderRadius: "50%",
                background: "rgba(79, 70, 229, 0.92)",
                display: "grid",
                placeItems: "center",
                boxShadow: "0 10px 30px rgba(0,0,0,0.45)",
              }}
            >
              <span
                style={{
                  width: 0,
                  height: 0,
                  borderTop: "12px solid transparent",
                  borderBottom: "12px solid transparent",
                  borderLeft: "18px solid #fff",
                  marginLeft: "5px",
                }}
              />
            </span>
            <span
              style={{
                position: "absolute",
                bottom: "16px",
                left: 0,
                right: 0,
                color: "#fff",
                fontSize: "13px",
                fontWeight: 600,
                textShadow: "0 2px 8px rgba(0,0,0,0.6)",
              }}
            >
              Watch my 1-minute intro
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
