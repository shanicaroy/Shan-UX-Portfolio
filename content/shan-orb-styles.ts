// The Shan 2.0 orb, drawn in code: mostly yellow with a warm centre, an orange
// glow between the two white capsule eyes, and a calm blink about every four
// seconds. Used by the home card cover and the case study cover.
export const shanOrbCss = `
.shan-stage{ position:absolute; inset:0; display:flex; align-items:center; justify-content:center; gap:3.4cqw; transition:transform 900ms cubic-bezier(0.22, 1, 0.36, 1);
  background:
    radial-gradient(55% 70% at 16% 28%, rgba(255, 226, 150, 0.62), transparent 70%),
    radial-gradient(50% 60% at 86% 78%, rgba(255, 200, 170, 0.5), transparent 70%),
    radial-gradient(45% 45% at 62% 8%, rgba(255, 240, 196, 0.7), transparent 70%),
    #fbf8f2; }
.shan-orb{ position:relative; display:flex; align-items:center; justify-content:center; gap:1.7cqw; width:12cqw; height:12cqw; border-radius:50%;
  background:
    radial-gradient(circle at 50% 50%, rgba(255, 140, 32, 0.95) 0%, rgba(255, 160, 40, 0.55) 16%, rgba(255, 190, 60, 0) 38%),
    radial-gradient(circle at 36% 30%, #fff6cf 0%, #ffe27a 22%, #ffd23f 55%, #ffc21f 100%);
  box-shadow:0 0 6cqw 1cqw rgba(255, 196, 46, 0.38), 0 0 15cqw 5cqw rgba(255, 214, 110, 0.26);
  animation:shan-float 6s ease-in-out infinite; }
.shan-orb i{ position:relative; display:block; width:1.45cqw; height:3.3cqw; border-radius:999px; background:#fff; animation:shan-blink 4s ease-in-out infinite; }
.shan-word b{ display:block; font-weight:600; font-size:6.6cqw; line-height:1; letter-spacing:-0.045em; color:#1f1b16; }
.shan-word span{ display:block; margin-top:1.6cqw; font-weight:500; font-size:2.5cqw; letter-spacing:-0.01em; color:#5a5249; }
@keyframes shan-float{ 0%, 100%{ transform:translateY(0); } 50%{ transform:translateY(-0.9cqw); } }
@keyframes shan-blink{ 0%, 90%, 100%{ transform:scaleY(1); } 93%{ transform:scaleY(0.12); } 96%{ transform:scaleY(1); } }
@media (prefers-reduced-motion: reduce){ .shan-orb, .shan-orb i{ animation:none; } .shan-stage{ transition:none; } }
`;
