/** Public teaser only. Keep unreleased artwork out of the browser bundle. */
export default function ChapterCover() {
  return (
    <div aria-hidden="true" style={{
      position: "absolute", inset: 0, overflow: "hidden", display: "grid", placeItems: "center",
      background: "radial-gradient(ellipse at 50% 49%, #567274 0%, #23383b 28%, #10191c 68%, #090f11)"
    }}>
      <div style={{
        position: "absolute", inset: "8% 50%", width: 1,
        background: "linear-gradient(transparent, #e6ca82 36%, #fffce9 50%, #e6ca82 64%, transparent)",
        boxShadow: "0 0 25px #ffe2a554", transform: "rotate(21deg)"
      }} />
      <span style={{
        fontFamily: "Georgia, serif", fontWeight: 400, fontSize: "clamp(124px, 17vw, 320px)",
        lineHeight: 1, color: "#f4f1ea", letterSpacing: "-.065em", paddingRight: ".065em",
        mixBlendMode: "soft-light"
      }}>01</span>
      <span style={{position:"absolute",bottom:"9%",fontSize:10,letterSpacing:".32em",color:"#efe9d9"}}>THE FIRST WING</span>
    </div>
  );
}
