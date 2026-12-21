interface DiagramProps {
  variant:
    | 'healthcare'
    | 'ai-workforce'
    | 'banking'
    | 'retail'
    | 'manufacturing'
    | 'enterprise'
    | 'agentic'
    | 'custom-sw'
    | 'ai-ops'
    | 'web-arch'
    | 'transform';
  className?: string;
}

export function ArchitectureDiagram({variant, className = ''}: DiagramProps) {
  const isDark = variant === 'agentic' || variant === 'ai-workforce' || variant === 'banking';
  const bg = isDark ? '#080131' : '#F4F5F8';
  const line = isDark ? 'rgba(255,255,255,0.16)' : '#D0D5E0';
  const solid = isDark ? '#181054' : '#FFFFFF';
  const ink = isDark ? '#E8EAF2' : '#080131';
  const accent = '#FF8E01';
  const accentSoft = isDark ? 'rgba(255,142,1,0.32)' : 'rgba(255,142,1,0.14)';

  return (
    <div
      className={`w-full overflow-hidden border border-[#DFE2E9]/60 ${className}`}
      style={{backgroundColor: bg}}
      aria-hidden="true"
    >
      <svg viewBox="0 0 480 280" className="w-full h-full block" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Subtle structural grid */}
        <defs>
          <pattern id={`grid-${variant}`} width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" stroke={line} strokeWidth="0.6" strokeOpacity="0.45" />
          </pattern>
        </defs>
        <rect width="480" height="280" fill={`url(#grid-${variant})`} />

        {(variant === 'healthcare' || variant === 'custom-sw') && (
          <g>
            <rect x="64" y="64" width="128" height="152" fill={solid} stroke={line} strokeWidth="1.2" />
            <rect x="224" y="48" width="192" height="72" fill={solid} stroke={line} strokeWidth="1.2" />
            <rect x="224" y="144" width="90" height="88" fill={accentSoft} stroke={accent} strokeWidth="1.4" />
            <rect x="326" y="144" width="90" height="88" fill={solid} stroke={line} strokeWidth="1.2" />
            <path d="M192 92 H224 M192 184 H224 M314 188 H326" stroke={accent} strokeWidth="1.5" />
            <rect x="84" y="88" width="60" height="6" fill={ink} />
            <rect x="84" y="108" width="88" height="4" fill={line} />
            <rect x="84" y="122" width="72" height="4" fill={line} />
            <circle cx="269" cy="188" r="18" stroke={accent} strokeWidth="1.5" />
            <path d="M269 179 V197 M260 188 H278" stroke={accent} strokeWidth="1.5" />
            <rect x="244" y="72" width="120" height="6" fill={ink} />
            <rect x="244" y="90" width="80" height="4" fill={line} />
          </g>
        )}

        {(variant === 'agentic' || variant === 'ai-workforce' || variant === 'ai-ops') && (
          <g>
            <circle cx="116" cy="140" r="38" fill={solid} stroke={line} strokeWidth="1.2" />
            <circle cx="240" cy="78" r="30" fill={accentSoft} stroke={accent} strokeWidth="1.5" />
            <circle cx="240" cy="202" r="30" fill={solid} stroke={line} strokeWidth="1.2" />
            <rect x="328" y="98" width="96" height="84" fill={solid} stroke={accent} strokeWidth="1.4" />
            <path d="M148 120 L214 92 M148 160 L214 188 M268 88 L328 124 M268 192 L328 156" stroke={accent} strokeWidth="1.4" />
            <circle cx="240" cy="78" r="8" fill={accent} />
            <circle cx="116" cy="140" r="6" fill={ink} />
            <circle cx="240" cy="202" r="6" fill={ink} />
            <rect x="348" y="124" width="56" height="5" fill={ink} />
            <rect x="348" y="140" width="42" height="4" fill={line} />
            <rect x="348" y="154" width="48" height="4" fill={accent} />
          </g>
        )}

        {(variant === 'banking' || variant === 'enterprise' || variant === 'transform') && (
          <g>
            <rect x="72" y="176" width="336" height="44" fill={solid} stroke={line} strokeWidth="1.2" />
            <rect x="104" y="118" width="272" height="44" fill={solid} stroke={line} strokeWidth="1.2" />
            <rect x="148" y="60" width="184" height="44" fill={accentSoft} stroke={accent} strokeWidth="1.5" />
            <path d="M180 104 V118 M240 104 V118 M300 104 V118 M160 162 V176 M240 162 V176 M320 162 V176" stroke={accent} strokeWidth="1.4" />
            <rect x="172" y="79" width="136" height="6" fill={ink} />
            <rect x="128" y="137" width="84" height="5" fill={line} />
            <rect x="240" y="137" width="112" height="5" fill={line} />
            <rect x="96" y="195" width="76" height="5" fill={line} />
            <rect x="200" y="195" width="180" height="5" fill={ink} opacity="0.55" />
          </g>
        )}

        {(variant === 'retail' || variant === 'manufacturing' || variant === 'web-arch') && (
          <g>
            <rect x="56" y="56" width="112" height="168" fill={solid} stroke={line} strokeWidth="1.2" />
            <rect x="192" y="56" width="112" height="76" fill={accentSoft} stroke={accent} strokeWidth="1.4" />
            <rect x="192" y="148" width="112" height="76" fill={solid} stroke={line} strokeWidth="1.2" />
            <rect x="328" y="56" width="96" height="168" fill={solid} stroke={line} strokeWidth="1.2" />
            <path d="M168 94 H192 M168 186 H192 M304 94 H328 M304 186 H328" stroke={accent} strokeWidth="1.4" />
            <rect x="76" y="84" width="72" height="4" fill={ink} />
            <rect x="76" y="102" width="54" height="4" fill={line} />
            <rect x="76" y="120" width="66" height="4" fill={line} />
            <rect x="212" y="86" width="72" height="6" fill={accent} />
            <rect x="212" y="102" width="50" height="4" fill={ink} opacity="0.4" />
            <rect x="348" y="88" width="56" height="5" fill={ink} />
            <rect x="348" y="108" width="44" height="4" fill={line} />
            <rect x="348" y="128" width="52" height="4" fill={line} />
            <rect x="348" y="168" width="56" height="32" fill={accentSoft} stroke={accent} strokeWidth="1" />
          </g>
        )}
      </svg>
    </div>
  );
}
