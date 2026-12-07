import React from 'react';

export default function ProjectSchematic({ type, id }) {
  if (type === 'rag') {
    return (
      <svg
        viewBox="0 0 360 170"
        className="w-full h-full object-cover"
        role="img"
        aria-label="RAG pipeline architecture diagram"
      >
        <rect width="360" height="170" fill="#0B110F" />
        {/* Grid */}
        <path
          d="M0 40 H360 M0 85 H360 M0 130 H360 M90 0 V170 M180 0 V170 M270 0 V170"
          stroke="#1B2620"
          strokeWidth="0.75"
        />
        {/* Stage 1: PDF */}
        <rect x="20" y="54" width="66" height="58" rx="2" fill="#101715" stroke="#26332C" />
        <text x="53" y="78" textAnchor="middle" fill="#E9F1EC" fontSize="9.5" fontFamily="JetBrains Mono, monospace">PDF</text>
        <text x="53" y="94" textAnchor="middle" fill="#8C9B91" fontSize="7.5" fontFamily="JetBrains Mono, monospace">CHUNKS</text>

        {/* Connector */}
        <path d="M86 83 H114" stroke="#16A078" strokeWidth="1.2" />
        <polygon points="114,80 120,83 114,86" fill="#16A078" />

        {/* Stage 2: FAISS */}
        <rect x="122" y="46" width="94" height="74" rx="2" fill="#151F1B" stroke="#16A078" />
        <text x="169" y="70" textAnchor="middle" fill="#B7F36B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">FAISS CPU</text>
        <text x="169" y="86" textAnchor="middle" fill="#E9F1EC" fontSize="8" fontFamily="JetBrains Mono, monospace">384-d VECTORS</text>
        <text x="169" y="102" textAnchor="middle" fill="#8C9B91" fontSize="7.2" fontFamily="JetBrains Mono, monospace">TOP-K RETRIEVAL</text>

        {/* Connector */}
        <path d="M216 83 H244" stroke="#16A078" strokeWidth="1.2" />
        <polygon points="244,80 250,83 244,86" fill="#16A078" />

        {/* Stage 3: Grounded Answer */}
        <rect x="252" y="54" width="88" height="58" rx="2" fill="#101715" stroke="#26332C" />
        <text x="296" y="77" textAnchor="middle" fill="#E9F1EC" fontSize="9" fontFamily="JetBrains Mono, monospace">ANSWER</text>
        <text x="296" y="94" textAnchor="middle" fill="#B7F36B" fontSize="7.5" fontFamily="JetBrains Mono, monospace">[DOC + PAGE]</text>

        <text x="20" y="24" fill="#5C6B62" fontSize="8" fontFamily="JetBrains Mono, monospace">
          {id} // DIRECT RAG PIPELINE (NO LANGCHAIN)
        </text>
      </svg>
    );
  }

  if (type === 'protocol') {
    return (
      <svg
        viewBox="0 0 360 170"
        className="w-full h-full object-cover"
        role="img"
        aria-label="EMVCo QRIS TLV payload dissection schematic"
      >
        <rect width="360" height="170" fill="#0B110F" />
        <path
          d="M0 40 H360 M0 85 H360 M0 130 H360 M90 0 V170 M180 0 V170 M270 0 V170"
          stroke="#1B2620"
          strokeWidth="0.75"
        />
        <text x="20" y="24" fill="#5C6B62" fontSize="8" fontFamily="JetBrains Mono, monospace">
          {id} // EMVCO TLV PAYLOAD PARSER
        </text>

        {/* TLV Blocks */}
        <rect x="20" y="46" width="76" height="44" rx="2" fill="#101715" stroke="#26332C" />
        <text x="28" y="63" fill="#16A078" fontSize="8" fontFamily="JetBrains Mono, monospace">TAG 00-01</text>
        <text x="28" y="79" fill="#E9F1EC" fontSize="8.5" fontFamily="JetBrains Mono, monospace">FORMAT/MODE</text>

        <rect x="104" y="46" width="124" height="44" rx="2" fill="#151F1B" stroke="#16A078" />
        <text x="112" y="63" fill="#B7F36B" fontSize="8" fontFamily="JetBrains Mono, monospace">TAG 26-51 // NMID</text>
        <text x="112" y="79" fill="#E9F1EC" fontSize="8.5" fontFamily="JetBrains Mono, monospace">MERCHANT PAYLOAD</text>

        <rect x="236" y="46" width="104" height="44" rx="2" fill="#101715" stroke="#26332C" />
        <text x="244" y="63" fill="#16A078" fontSize="8" fontFamily="JetBrains Mono, monospace">TAG 63</text>
        <text x="244" y="79" fill="#E9F1EC" fontSize="8.5" fontFamily="JetBrains Mono, monospace">CRC-16 CHECK</text>

        {/* Validation footer bar */}
        <rect x="20" y="108" width="320" height="36" rx="2" fill="#101715" stroke="#26332C" />
        <circle cx="34" cy="126" r="3" fill="#B7F36B" />
        <text x="45" y="129" fill="#8C9B91" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          STATIC vs DYNAMIC DIFF · STRUCTURAL INTEGRITY VERIFIED
        </text>
      </svg>
    );
  }

  // webrtc / mobile default
  return (
    <svg
      viewBox="0 0 360 170"
      className="w-full h-full object-cover"
      role="img"
      aria-label="Realtime messaging and WebRTC signaling schematic"
    >
      <rect width="360" height="170" fill="#0B110F" />
      <path
        d="M0 40 H360 M0 85 H360 M0 130 H360 M90 0 V170 M180 0 V170 M270 0 V170"
        stroke="#1B2620"
        strokeWidth="0.75"
      />
      <text x="20" y="24" fill="#5C6B62" fontSize="8" fontFamily="JetBrains Mono, monospace">
        {id} // REALTIME + WEBRTC SIGNALING
      </text>

      {/* Peer A */}
      <rect x="20" y="54" width="76" height="58" rx="2" fill="#101715" stroke="#26332C" />
      <text x="58" y="78" textAnchor="middle" fill="#E9F1EC" fontSize="9" fontFamily="JetBrains Mono, monospace">CLIENT A</text>
      <text x="58" y="94" textAnchor="middle" fill="#8C9B91" fontSize="7.5" fontFamily="JetBrains Mono, monospace">FLUTTER</text>

      {/* Supabase Hub */}
      <rect x="132" y="44" width="96" height="42" rx="2" fill="#151F1B" stroke="#16A078" />
      <text x="180" y="62" textAnchor="middle" fill="#B7F36B" fontSize="8.5" fontFamily="JetBrains Mono, monospace">SUPABASE RLS</text>
      <text x="180" y="76" textAnchor="middle" fill="#8C9B91" fontSize="7.2" fontFamily="JetBrains Mono, monospace">POSTGRES + TURN</text>

      {/* Peer B */}
      <rect x="264" y="54" width="76" height="58" rx="2" fill="#101715" stroke="#26332C" />
      <text x="302" y="78" textAnchor="middle" fill="#E9F1EC" fontSize="9" fontFamily="JetBrains Mono, monospace">CLIENT B</text>
      <text x="302" y="94" textAnchor="middle" fill="#8C9B91" fontSize="7.5" fontFamily="JetBrains Mono, monospace">FLUTTER</text>

      {/* Signaling lines */}
      <path d="M96 72 L132 64" stroke="#26332C" strokeWidth="1.2" strokeDasharray="3 3" />
      <path d="M228 64 L264 72" stroke="#26332C" strokeWidth="1.2" strokeDasharray="3 3" />

      {/* Direct WebRTC media path */}
      <path d="M96 98 Q180 142 264 98" fill="none" stroke="#16A078" strokeWidth="1.4" />
      <text x="180" y="138" textAnchor="middle" fill="#16A078" fontSize="8" fontFamily="JetBrains Mono, monospace">
        P2P VOICE CHANNEL (WEBRTC)
      </text>
    </svg>
  );
}
