import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    <div style={{ width:"100%", height:"100%", display:"flex", flexDirection:"column", justifyContent:"space-between", background:"#15382d", color:"#f9f7ed", padding:"68px 80px", fontFamily:"sans-serif" }}>
      <div style={{ display:"flex", fontSize:31, fontWeight:800, letterSpacing:5, color:"#dbeab9" }}>TOHIRE TRADING MOROCCO</div>
      <div style={{ display:"flex", flexDirection:"column", gap:17 }}>
        <div style={{ display:"flex", fontSize:77, fontWeight:800, letterSpacing:-3, maxWidth:950, lineHeight:1.04 }}>Recovered paper from Morocco</div>
        <div style={{ display:"flex", fontSize:31, color:"#e3eae0" }}>OCC · NCC · Mixed paper · Sorted office paper</div>
      </div>
      <div style={{ display:"flex", borderTop:"1px solid #9db19c", paddingTop:22, fontSize:24 }}>CASABLANCA · TOHIRETRADING.COM</div>
    </div>, size,
  );
}
