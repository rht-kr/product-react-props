function ProductArtwork({ type }) {
  switch (type) {
    case "mobile":
      return (
        <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <rect x="36" y="14" width="48" height="92" rx="10" fill="rgba(139,92,246,0.18)" stroke="currentColor" strokeWidth="2.5" />
          <rect x="41" y="24" width="38" height="72" rx="5" fill="rgba(10,14,32,0.75)" stroke="currentColor" strokeOpacity="0.35" />
          <rect x="51" y="18" width="18" height="3" rx="1.5" fill="currentColor" fillOpacity="0.7" />
          <circle cx="60" cy="60" r="12" stroke="currentColor" strokeWidth="1.8" strokeOpacity="0.8" />
          <circle cx="60" cy="60" r="4.5" fill="currentColor" />
        </svg>
      );
    case "laptop":
      return (
        <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <rect x="20" y="24" width="80" height="54" rx="7" fill="rgba(103,232,249,0.14)" stroke="currentColor" strokeWidth="2.5" />
          <rect x="26" y="30" width="68" height="42" rx="3" fill="rgba(10,14,32,0.78)" stroke="currentColor" strokeOpacity="0.3" />
          <path d="M12 82 H108 L100 94 H20 L12 82 Z" fill="rgba(103,232,249,0.22)" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M40 52 L52 44 L62 56 L78 40" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "tablet":
      return (
        <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <rect x="24" y="18" width="72" height="84" rx="9" fill="rgba(244,114,182,0.16)" stroke="currentColor" strokeWidth="2.5" />
          <rect x="30" y="26" width="60" height="66" rx="4" fill="rgba(10,14,32,0.78)" stroke="currentColor" strokeOpacity="0.32" />
          <circle cx="60" cy="96.5" r="2.2" fill="currentColor" />
          <path d="M42 74 L82 34 L88 40 L48 80 L40 82 L42 74 Z" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    case "computer":
      return (
        <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <rect x="16" y="22" width="62" height="46" rx="6" fill="rgba(251,191,36,0.14)" stroke="currentColor" strokeWidth="2.4" />
          <rect x="22" y="28" width="50" height="34" rx="3" fill="rgba(10,14,32,0.8)" />
          <path d="M47 68 V82 M34 82 H60" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          <rect x="84" y="22" width="22" height="66" rx="5" fill="rgba(251,191,36,0.16)" stroke="currentColor" strokeWidth="2.4" />
          <circle cx="95" cy="40" r="6" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="95" cy="58" r="6" stroke="currentColor" strokeWidth="1.8" />
          <rect x="91" y="72" width="8" height="3" rx="1.5" fill="currentColor" />
        </svg>
      );
    case "audio":
      return (
        <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <path d="M26 62 C26 38 40 22 60 22 C80 22 94 38 94 62" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
          <rect x="20" y="58" width="18" height="34" rx="8" fill="rgba(52,211,153,0.24)" stroke="currentColor" strokeWidth="2.4" />
          <rect x="82" y="58" width="18" height="34" rx="8" fill="rgba(52,211,153,0.24)" stroke="currentColor" strokeWidth="2.4" />
          <path d="M48 74 V64 M56 80 V58 M64 76 V62 M72 72 V66" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <rect x="46" y="12" width="28" height="18" rx="4" fill="rgba(96,165,250,0.2)" stroke="currentColor" strokeWidth="2" />
          <rect x="46" y="90" width="28" height="18" rx="4" fill="rgba(96,165,250,0.2)" stroke="currentColor" strokeWidth="2" />
          <circle cx="60" cy="60" r="28" fill="rgba(10,14,32,0.82)" stroke="currentColor" strokeWidth="3" />
          <circle cx="60" cy="60" r="21" stroke="currentColor" strokeOpacity="0.35" strokeDasharray="3 4" />
          <path d="M60 44 V60 L72 67" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

export default ProductArtwork;
