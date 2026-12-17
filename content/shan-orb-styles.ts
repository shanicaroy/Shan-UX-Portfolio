// The Shan 2.0 orb, drawn in code to match the live widget (shan-2.0,
// public/shan-widget.js): the same centred gradient from orange at the middle
// to pale yellow at the edge, the same eye proportions (13.5% wide, 20% tall,
// 7.5% apart), the amber glow, and a blink every 3.8 seconds. Used by the home
// card cover.
export const shanOrbCss = `
.shan-stage{ position:absolute; inset:0; display:flex; align-items:center; justify-content:center; gap:3.4cqw; transition:transform 900ms cubic-bezier(0.22, 1, 0.36, 1);
  background:
    radial-gradient(55% 70% at 16% 28%, rgba(255, 226, 150, 0.62), transparent 70%),
    radial-gradient(50% 60% at 86% 78%, rgba(255, 200, 170, 0.5), transparent 70%),
    radial-gradient(45% 45% at 62% 8%, rgba(255, 240, 196, 0.7), transparent 70%),
    #fbf8f2; }
.shan-orb{ position:relative; display:flex; align-items:center; justify-content:center; gap:0.9cqw; width:12cqw; height:12cqw; border-radius:50%;
  background:radial-gradient(circle at 50% 50%, #F08A1A 0%, #F6A61E 15%, #F9BB3C 38%, #FBCE5A 68%, #FDDE82 100%);
  box-shadow:inset 0 -0.83cqw 2cqw rgba(224, 150, 30, 0.26), inset 0 0.83cqw 2cqw rgba(255, 255, 255, 0.48), 0 0 5cqw 0.6cqw rgba(251, 169, 44, 0.4), 0 0 13cqw 4cqw rgba(251, 169, 44, 0.18);
  animation:shan-float 4.5s ease-in-out infinite; }
.shan-orb i{ position:relative; display:block; width:1.62cqw; height:2.4cqw; border-radius:999px; background:#fff; animation:shan-blink 3.8s infinite; }
.shan-word b{ display:block; font-weight:600; font-size:6.6cqw; line-height:1; letter-spacing:-0.045em; color:#1f1b16; }
.shan-word span{ display:block; margin-top:1.6cqw; font-weight:500; font-size:2.5cqw; letter-spacing:-0.01em; color:#5a5249; }
@keyframes shan-float{ 0%, 100%{ transform:translateY(0); } 50%{ transform:translateY(-0.9cqw); } }
@keyframes shan-blink{ 0%, 92%, 100%{ transform:scaleY(1); } 96%{ transform:scaleY(0.1); } }
@media (prefers-reduced-motion: reduce){ .shan-orb, .shan-orb i{ animation:none; } .shan-stage{ transition:none; } }
`;
