export type MascotVariant = 'cat' | 'cloud' | 'star';

export interface KawaiiMascotProps {
  variant?: MascotVariant;
  size?: number;
  celebrating?: boolean;
  className?: string;
}

function Sparkles() {
  return (
    <g>
      <path d="M14 24 l3 -7 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 z" fill="#fde68a" />
      <path d="M98 14 l2.5 -6 l2.5 6 l6 2.5 l-6 2.5 l-2.5 6 l-2.5 -6 l-6 -2.5 z" fill="#f9a8d4" />
      <circle cx="104" cy="46" r="3" fill="#a78bfa" />
      <circle cx="12" cy="58" r="2.5" fill="#6ee7b7" />
    </g>
  );
}

function Cat() {
  return (
    <g>
      <path
        d="M88 82 C104 76 106 96 94 98"
        fill="none"
        stroke="#f9a8d4"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <ellipse cx="60" cy="88" rx="28" ry="22" fill="#fffdfb" stroke="#fbcfe8" strokeWidth="3" />
      <ellipse cx="44" cy="103" rx="8" ry="5" fill="#fffdfb" stroke="#fbcfe8" strokeWidth="2.5" />
      <ellipse cx="76" cy="103" rx="8" ry="5" fill="#fffdfb" stroke="#fbcfe8" strokeWidth="2.5" />
      <path d="M34 40 L32 14 L52 28 Z" fill="#fffdfb" stroke="#fbcfe8" strokeWidth="3" strokeLinejoin="round" />
      <path d="M38 34 L37 22 L46 29 Z" fill="#fbcfe8" />
      <path d="M86 40 L88 14 L68 28 Z" fill="#fffdfb" stroke="#fbcfe8" strokeWidth="3" strokeLinejoin="round" />
      <path d="M82 34 L83 22 L74 29 Z" fill="#fbcfe8" />
      <circle cx="60" cy="56" r="30" fill="#fffdfb" stroke="#fbcfe8" strokeWidth="3" />
      <ellipse cx="48" cy="56" rx="4.5" ry="6" fill="#5b3a63" />
      <ellipse cx="72" cy="56" rx="4.5" ry="6" fill="#5b3a63" />
      <circle cx="49.5" cy="53.5" r="1.8" fill="#fff" />
      <circle cx="73.5" cy="53.5" r="1.8" fill="#fff" />
      <ellipse cx="40" cy="66" rx="6" ry="3.5" fill="#f9a8d4" opacity="0.65" />
      <ellipse cx="80" cy="66" rx="6" ry="3.5" fill="#f9a8d4" opacity="0.65" />
      <path d="M56 65 Q60 69 64 65" fill="none" stroke="#d9467c" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M60 58 l-2.5 2.5 h5 z" fill="#f472b6" />
      <path d="M26 60 L38 62 M27 68 L38 67 M94 60 L82 62 M93 68 L82 67" stroke="#e9d5ff" strokeWidth="2" strokeLinecap="round" />
      <path d="M96 96 l2 -5 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 z" fill="#fde68a" />
    </g>
  );
}

function Cloud() {
  return (
    <g>
      <path
        d="M30 88 C14 88 10 68 25 63 C24 44 45 35 57 47 C67 30 95 38 92 59 C108 60 110 86 92 88 Z"
        fill="#fff"
        stroke="#bae6fd"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <ellipse cx="46" cy="66" rx="4.5" ry="6" fill="#5b3a63" />
      <ellipse cx="72" cy="66" rx="4.5" ry="6" fill="#5b3a63" />
      <circle cx="47.5" cy="63.5" r="1.8" fill="#fff" />
      <circle cx="73.5" cy="63.5" r="1.8" fill="#fff" />
      <ellipse cx="37" cy="75" rx="6" ry="3.5" fill="#f9a8d4" opacity="0.65" />
      <ellipse cx="81" cy="75" rx="6" ry="3.5" fill="#f9a8d4" opacity="0.65" />
      <path d="M54 75 Q59 79 64 75" fill="none" stroke="#d9467c" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

function Star() {
  return (
    <g>
      <path
        d="M60 16 L73 44 L103 48 L81 69 L87 99 L60 84 L33 99 L39 69 L17 48 L47 44 Z"
        fill="#fde68a"
        stroke="#fbbf24"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <ellipse cx="49" cy="57" rx="4" ry="5.5" fill="#5b3a63" />
      <ellipse cx="71" cy="57" rx="4" ry="5.5" fill="#5b3a63" />
      <circle cx="50.5" cy="54.8" r="1.6" fill="#fff" />
      <circle cx="72.5" cy="54.8" r="1.6" fill="#fff" />
      <ellipse cx="41" cy="65" rx="5.5" ry="3.2" fill="#f9a8d4" opacity="0.7" />
      <ellipse cx="79" cy="65" rx="5.5" ry="3.2" fill="#f9a8d4" opacity="0.7" />
      <path d="M55 66 Q60 71 65 66" fill="none" stroke="#d9467c" strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

export default function KawaiiMascot({
  variant = 'cat',
  size = 96,
  celebrating = false,
  className,
}: KawaiiMascotProps) {
  const shapes = variant === 'cat' ? <Cat /> : variant === 'cloud' ? <Cloud /> : <Star />;
  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      aria-hidden="true"
      data-celebrating={celebrating ? 'true' : undefined}
      className={`shrink-0 ${celebrating ? 'kawaii-float' : ''} ${className ?? ''}`}
    >
      {celebrating ? <Sparkles /> : null}
      {shapes}
    </svg>
  );
}
