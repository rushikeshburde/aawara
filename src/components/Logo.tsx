export default function Logo({ className = "w-32", variant = "dark" }: { className?: string, variant?: "dark" | "light" }) {
  const textColor = variant === "dark" ? "#1c3545" : "#ffffff";
  const circleColor = variant === "dark" ? "#1c3545" : "#ffffff";
  const mountainColor = variant === "dark" ? "#ffffff" : "#1c3545";
  const peakColor = variant === "dark" ? "#1c3545" : "#ffffff";
  const birdColor = variant === "dark" ? "#ffffff" : "#1c3545";

  return (
    <svg viewBox="0 0 400 300" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Half circle */}
      <path d="M 50 200 A 150 150 0 0 1 350 200 Z" fill={circleColor} />
      
      {/* Sun */}
      <circle cx="270" cy="120" r="18" fill="#f37021" />
      {/* Sun rays */}
      <g stroke="#f37021" strokeWidth="3" strokeLinecap="round">
        <line x1="270" y1="95" x2="270" y2="85" />
        <line x1="290" y1="100" x2="300" y2="90" />
        <line x1="300" y1="120" x2="310" y2="120" />
        <line x1="290" y1="140" x2="300" y2="150" />
        <line x1="250" y1="100" x2="240" y2="90" />
        <line x1="240" y1="120" x2="230" y2="120" />
      </g>

      {/* Birds */}
      <g stroke={birdColor} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="105,120 115,110 125,120" />
        <polyline points="135,100 145,90 155,100" />
        <polyline points="145,130 155,120 165,130" />
      </g>

      {/* Mountains */}
      <path d="M 50 200 L 110 135 L 140 170 L 200 90 L 260 165 L 290 130 L 350 200 Z" fill={mountainColor} />
      
      {/* Mountain Peak Shadows/Details */}
      <path d="M 110 135 L 120 150 L 115 155 L 105 145 L 95 155 L 110 135 Z" fill={peakColor} />
      <path d="M 200 90 L 220 115 L 210 125 L 200 110 L 185 130 L 175 115 L 200 90 Z" fill={peakColor} />
      <path d="M 290 130 L 305 145 L 295 155 L 285 140 L 275 150 L 290 130 Z" fill={peakColor} />

      {/* Text */}
      <text x="200" y="260" fontFamily="sans-serif" fontWeight="900" fontSize="56" fill={textColor} textAnchor="middle" letterSpacing="18">AAWARA</text>
    </svg>
  );
}
