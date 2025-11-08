import "./globals.css";
import Poster from "../components/Poster";

export default function Page() {
  return (
    <main>
      <div className="container vstack">
        <h1 style={{ margin: 0, fontSize: 24 }}>Islamic Q&A Poster Designer</h1>
        <p style={{ marginTop: 4, opacity: 0.8 }}>Create a calm, elegant 9:16 poster for Instagram Reels with royal blue, gold and white styling, subtle mosque silhouette, Islamic patterns and bokeh lighting. Customize question text, Mufti name, handle and logo; export as high-res PNG.</p>
        <Poster />
      </div>
    </main>
  );
}
