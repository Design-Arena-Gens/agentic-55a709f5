"use client";
import { useMemo, useRef, useState } from "react";
import * as htmlToImage from "html-to-image";

export default function Poster() {
  const nodeRef = useRef(null);
  const [question, setQuestion] = useState("?? ?? ??? ??????? ????? ??????? ??????????");
  const [mufti, setMufti] = useState("Mufti Ahmad Khan");
  const [handle, setHandle] = useState("@YourInstaID");
  const [logoUrl, setLogoUrl] = useState("");

  const bokehDots = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 12; i++) {
      const size = 40 + Math.round(Math.random() * 120);
      const left = Math.round(Math.random() * 100);
      const top = Math.round(Math.random() * 100);
      const hue = 220 + Math.round(Math.random() * 20);
      const col = `hsla(${hue}, 70%, 70%, 0.25)`;
      arr.push({ size, left, top, col });
    }
    return arr;
  }, []);

  async function handleExport() {
    const node = nodeRef.current;
    if (!node) return;

    // Temporarily upscale for crisp export
    const exportWidth = 1080;
    const exportHeight = 1920;

    const dataUrl = await htmlToImage.toPng(node, {
      width: exportWidth,
      height: exportHeight,
      style: {
        transform: "scale(3)",
        transformOrigin: "top left",
        width: "360px",
        height: `${(360 * 16) / 9}px`
      },
      pixelRatio: 1
    });

    const link = document.createElement("a");
    link.download = "islamic-qa-poster.png";
    link.href = dataUrl;
    link.click();
  }

  function onLogoChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setLogoUrl(String(reader.result));
    reader.readAsDataURL(file);
  }

  return (
    <div className="hstack" style={{ alignItems: "flex-start", gap: 24 }}>
      <div className="poster-shell">
        <div className="poster-canvas" ref={nodeRef}>
          <div className="bg-gradient" />
          <div className="bg-pattern" />
          <div className="bg-bokeh">
            {bokehDots.map((d, idx) => (
              <div key={idx} className="bokeh-dot" style={{
                width: d.size,
                height: d.size,
                left: `${d.left}%`,
                top: `${d.top}%`,
                background: d.col
              }} />
            ))}
          </div>
          <div className="mosque" />

          <div className="safe">
            <div className="header-row">
              <span className="badge">Islamic Q&A</span>
              <div className="hstack" style={{ gap: 10 }}>
                {logoUrl ? (
                  <img src={logoUrl} alt="logo" className="logo" />
                ) : (
                  <div className="logo" />
                )}
                <span className="handle">{handle}</span>
              </div>
            </div>

            <div className="question-plate">
              <div className="question" style={{ textAlign: "center", maxWidth: 280 }}>
                {question}
              </div>
            </div>

            <div>
              <div className="subtle" style={{ fontSize: 12, marginBottom: 4 }}>Answer by:</div>
              <div className="mufti">Mufti {mufti}</div>
            </div>

            <div className="footer">
              <div className="subtle" style={{ fontSize: 12 }}>Royal Blue ? Gold ? White</div>
              <div className="hstack" style={{ gap: 6 }}>
                <div style={{ width: 10, height: 10, borderRadius: 999, background: "#294af6" }} />
                <div style={{ width: 10, height: 10, borderRadius: 999, background: "#f3c13a" }} />
                <div style={{ width: 10, height: 10, borderRadius: 999, background: "#ffffff" }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="controls" style={{ width: 420 }}>
        <div className="vstack">
          <div className="grid">
            <div className="full">
              <label>Question Text</label>
              <textarea rows={3} value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Enter the question text here" />
            </div>
            <div>
              <label>Mufti Name</label>
              <input value={mufti} onChange={(e) => setMufti(e.target.value)} placeholder="e.g., Abdul Rahman" />
            </div>
            <div>
              <label>Instagram Handle</label>
              <input value={handle} onChange={(e) => setHandle(e.target.value)} placeholder="@YourInstaID" />
            </div>
            <div className="full">
              <label>Logo (optional)</label>
              <input type="file" accept="image/*" onChange={onLogoChange} />
            </div>
          </div>
          <div className="hstack" style={{ justifyContent: "flex-end" }}>
            <button onClick={handleExport}>Download PNG (1080x1920)</button>
          </div>
        </div>
      </div>
    </div>
  );
}
