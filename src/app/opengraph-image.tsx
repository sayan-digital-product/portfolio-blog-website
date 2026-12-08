import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "../content/profile";

// The card shown when the site is shared on LinkedIn, WhatsApp, X and elsewhere.
export const alt = `${profile.name}, ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const photo = await readFile(join(process.cwd(), "public", profile.photo), "base64");

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "linear-gradient(120deg, #1d1440, #0a0a10 55%, #07252c)", color: "#fff" }}>
        <img src={`data:image/png;base64,${photo}`} alt="" width={560} height={560} style={{ position: "absolute", left: -20, bottom: 0 }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", marginLeft: 540, paddingRight: 50 }}>
          <div style={{ fontSize: 72, letterSpacing: -3 }}>{profile.name}</div>
          <div style={{ fontSize: 34, marginTop: 20, color: "#22d3ee" }}>{profile.title}</div>
          <div style={{ fontSize: 25, marginTop: 18, color: "#c9c9d2" }}>Modern architecture. Practical AI. Stronger teams.</div>
          <div style={{ fontSize: 24, marginTop: 44, color: "#858593" }}>sayanbanerjee.in</div>
        </div>
      </div>
    ),
    size,
  );
}
