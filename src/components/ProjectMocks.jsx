// ─── SVG illustrations used as project preview images ─────────────────────────
// These are hand-crafted SVG scenes — replace with real screenshots if available.

export function DashboardMock() {
  return (
    <svg viewBox="0 0 400 240" style={{ width: '100%', height: '100%' }} xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="240" fill="#0d1520" rx="8" />

      {/* Sidebar */}
      <rect x="0" y="0" width="70" height="240" fill="#080d14" rx="4" />
      <text x="10" y="22" fill="#00e5ff" fontSize="9" fontFamily="monospace">≡ Dashboard</text>
      {['Dashboard','Analytics','Reports','Settings','Billing'].map((label, i) => (
        <g key={label}>
          <rect x="4" y={30 + i * 30} width="62" height="24"
            fill={i === 0 ? 'rgba(0,229,255,0.15)' : 'transparent'} rx="4" />
          <text x="12" y={46 + i * 30}
            fill={i === 0 ? '#00e5ff' : '#556677'} fontSize="8" fontFamily="monospace">
            {label}
          </text>
        </g>
      ))}

      {/* Revenue line chart */}
      <rect x="78" y="10" width="148" height="100" fill="#111a27" rx="6" />
      <text x="86" y="26" fill="#aabbcc" fontSize="8" fontFamily="monospace">Revenue</text>
      <polyline
        points="86,80 100,70 115,75 130,55 145,60 160,42 175,50 190,38 205,45 215,35"
        fill="none" stroke="#00e5ff" strokeWidth="1.5"
      />
      <polygon
        points="86,90 100,80 115,85 130,65 145,70 160,52 175,60 190,48 205,55 215,45 215,90"
        fill="rgba(0,229,255,0.08)"
      />

      {/* Bar chart */}
      <rect x="234" y="10" width="158" height="100" fill="#111a27" rx="6" />
      <text x="242" y="26" fill="#aabbcc" fontSize="8" fontFamily="monospace">Monthly Sales</text>
      {[40,55,35,70,50,65,80,45,60,75,55,85].map((h, i) => (
        <rect key={i} x={242 + i * 11} y={95 - h * 0.6} width="8" height={h * 0.6}
          fill={`hsl(${185 + i * 3},80%,${50 + i}%)`} rx="2" />
      ))}

      {/* Donut chart */}
      <rect x="78" y="118" width="148" height="110" fill="#111a27" rx="6" />
      <text x="86" y="134" fill="#aabbcc" fontSize="8" fontFamily="monospace">User Channels</text>
      <circle cx="130" cy="175" r="30" fill="none" stroke="#1e293b"  strokeWidth="14" />
      <circle cx="130" cy="175" r="30" fill="none" stroke="#00e5ff"  strokeWidth="14" strokeDasharray="60 130"  strokeDashoffset="0"    />
      <circle cx="130" cy="175" r="30" fill="none" stroke="#7c3aed"  strokeWidth="14" strokeDasharray="40 150"  strokeDashoffset="-60"  />
      <circle cx="130" cy="175" r="30" fill="none" stroke="#06b6d4"  strokeWidth="14" strokeDasharray="30 160"  strokeDashoffset="-100" />

      {/* Stats */}
      <rect x="234" y="118" width="158" height="110" fill="#111a27" rx="6" />
      <text x="242" y="134" fill="#aabbcc" fontSize="8"  fontFamily="monospace">Total Users</text>
      <text x="242" y="158" fill="#ffffff" fontSize="18" fontWeight="bold" fontFamily="sans-serif">1.2M</text>
      <text x="242" y="178" fill="#556677" fontSize="7"  fontFamily="monospace">New Signups</text>
      <text x="242" y="196" fill="#00e5ff" fontSize="14" fontWeight="bold" fontFamily="sans-serif">15,000</text>
    </svg>
  );
}

export function MobileMock() {
  return (
    <svg viewBox="0 0 320 240" style={{ width: '100%', height: '100%' }} xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="240" fill="#1a0a2e" rx="8" />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${40 + i * 80},${20 + i * 10}) rotate(${-8 + i * 8})`}>
          <rect x="0" y="0" width="70" height="140" fill="#0d0820" stroke="#7c3aed" strokeWidth="0.5" rx="10" />
          <rect x="4" y="14" width="62" height="8"  fill="#1e1040" rx="2" />
          <rect x="4" y="26" width="62" height="60" fill="#150d30" rx="4" />
          <polyline
            points="4,76 14,60 24,65 34,50 44,55 54,45 64,52 66,55"
            fill="none" stroke={i === 1 ? '#00e5ff' : '#7c3aed'} strokeWidth="1.5"
          />
          <polygon
            points="4,86 14,70 24,75 34,60 44,65 54,55 64,62 66,65 66,86"
            fill={`rgba(${i === 1 ? '0,229,255' : '124,58,237'},0.1)`}
          />
          <rect x="4" y="90"  width="30" height="5"  fill="#2a1a50" rx="2" />
          <rect x="4" y="99"  width="62" height="14" fill="#1e1040" rx="3" />
          <text x="8" y="110" fill="#00e5ff" fontSize="7" fontFamily="monospace">5.90%</text>
          <rect x="4" y="117" width="62" height="18" fill="#1e1040" rx="3" />
          <circle cx="12" cy="126" r="5" fill="#7c3aed" opacity="0.5" />
          <text x="20" y="129" fill="#aaaaaa" fontSize="6" fontFamily="monospace">Touch ID</text>
        </g>
      ))}
    </svg>
  );
}

export function EcommerceMock() {
  return (
    <svg viewBox="0 0 360 220" style={{ width: '100%', height: '100%' }} xmlns="http://www.w3.org/2000/svg">
      <rect width="360" height="220" fill="#0a1a0a" rx="8" />

      {/* Laptop shell */}
      <rect x="60" y="20" width="240" height="155" fill="#111"    rx="6" stroke="#333" strokeWidth="1" />
      <rect x="65" y="26" width="230" height="140" fill="#0d1a0d" rx="3" />

      {/* Screen header */}
      <rect x="65" y="26" width="230" height="28" fill="#0a120a" />
      <text x="75" y="44" fill="#00ff88" fontSize="9" fontFamily="monospace">DISCOVER INNOVATION</text>

      {/* Product cards */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={73 + i * 73} y={62} width="65" height="96" fill="#111a11" rx="4" stroke="#1a2a1a" strokeWidth="0.5" />
          <rect x={77 + i * 73} y={66} width="57" height="50" fill="#0d150d" rx="2" />
          <rect x={77 + i * 73} y={120} width="40" height="5" fill="#1a2a1a" rx="1" />
          <rect x={77 + i * 73} y={129} width="30" height="4" fill="#1a2a1a" rx="1" />
          <text x={77 + i * 73} y={150} fill="#00e5ff" fontSize="8" fontFamily="monospace">
            ${[299, 199, 149][i]}
          </text>
        </g>
      ))}

      {/* Laptop base + stand */}
      <ellipse cx="180" cy="178" rx="130" ry="6" fill="#222" stroke="#333" strokeWidth="1" />
      <rect    x="160"  y="173" width="40"  height="8"  fill="#1a1a1a" rx="2" />
      <ellipse cx="180" cy="195" rx="40"   ry="4"  fill="#1a1a1a" />
    </svg>
  );
}