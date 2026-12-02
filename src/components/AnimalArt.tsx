import type { SpeciesId } from '../data/types';

/* Flat side-view illustrations in a 600 x 360 coordinate space, facing left. */

const OUT = '#3a2c22';

function DogArt() {
  const fur = '#e2b07a';
  const furDark = '#c48d55';
  const light = '#f6dcb6';
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx="315" cy="330" rx="205" ry="13" fill="#000" opacity="0.08" />
      {/* tail */}
      <path d="M455 182 Q 518 160 520 96" fill="none" stroke={OUT} strokeWidth="21" />
      <path d="M455 182 Q 518 160 520 96" fill="none" stroke={fur} strokeWidth="15" />
      {/* far legs */}
      <rect x="240" y="226" width="30" height="96" rx="14" fill={furDark} stroke={OUT} strokeWidth="3" />
      <rect x="424" y="222" width="30" height="100" rx="14" fill={furDark} stroke={OUT} strokeWidth="3" />
      {/* body */}
      <ellipse cx="315" cy="200" rx="150" ry="68" fill={fur} stroke={OUT} strokeWidth="3" />
      <path d="M260 140 Q 330 128 420 150" fill="none" stroke={furDark} strokeWidth="6" opacity="0.6" />
      {/* near legs */}
      <rect x="200" y="230" width="32" height="94" rx="15" fill={fur} stroke={OUT} strokeWidth="3" />
      <rect x="388" y="226" width="32" height="98" rx="15" fill={fur} stroke={OUT} strokeWidth="3" />
      <ellipse cx="214" cy="322" rx="22" ry="9" fill={light} stroke={OUT} strokeWidth="3" />
      <ellipse cx="402" cy="322" rx="22" ry="9" fill={light} stroke={OUT} strokeWidth="3" />
      {/* neck + collar */}
      <path d="M150 150 Q 200 160 225 140 L 232 205 Q 190 215 165 190 Z" fill={fur} />
      <ellipse cx="220" cy="214" rx="36" ry="36" fill={light} />
      <path d="M176 196 Q 214 182 222 136" fill="none" stroke="#1f5fad" strokeWidth="10" />
      <circle cx="198" cy="196" r="7" fill="#f2c94c" stroke={OUT} strokeWidth="2" />
      {/* head */}
      <circle cx="150" cy="130" r="58" fill={fur} stroke={OUT} strokeWidth="3" />
      <ellipse cx="100" cy="152" rx="42" ry="29" fill={light} stroke={OUT} strokeWidth="3" />
      <ellipse cx="64" cy="140" rx="13" ry="10" fill="#2b2b2b" />
      <path d="M72 168 Q 92 178 112 170" fill="none" stroke={OUT} strokeWidth="3" />
      <circle cx="132" cy="116" r="8" fill="#2b2b2b" />
      <circle cx="129" cy="113" r="2.5" fill="#fff" />
      <path d="M158 76 Q 208 70 204 146 Q 190 166 174 142 Q 160 112 158 76 Z" fill={furDark} stroke={OUT} strokeWidth="3" />
    </g>
  );
}

function CatArt() {
  const fur = '#a7afba';
  const furDark = '#7e8794';
  const light = '#e9ecf0';
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx="315" cy="330" rx="195" ry="12" fill="#000" opacity="0.08" />
      {/* tail */}
      <path d="M452 206 Q 548 218 536 126 Q 532 92 556 74" fill="none" stroke={OUT} strokeWidth="22" />
      <path d="M452 206 Q 548 218 536 126 Q 532 92 556 74" fill="none" stroke={fur} strokeWidth="16" />
      <path d="M538 140 L 552 136 M532 112 L 546 106" stroke={furDark} strokeWidth="5" />
      {/* far legs */}
      <rect x="240" y="236" width="25" height="86" rx="12" fill={furDark} stroke={OUT} strokeWidth="3" />
      <rect x="420" y="232" width="25" height="90" rx="12" fill={furDark} stroke={OUT} strokeWidth="3" />
      {/* body */}
      <ellipse cx="320" cy="212" rx="138" ry="54" fill={fur} stroke={OUT} strokeWidth="3" />
      <path d="M270 162 Q 278 182 270 198 M320 158 Q 330 180 320 200 M372 162 Q 382 182 374 200" fill="none" stroke={furDark} strokeWidth="6" />
      {/* near legs */}
      <rect x="205" y="240" width="26" height="84" rx="12" fill={fur} stroke={OUT} strokeWidth="3" />
      <rect x="386" y="236" width="26" height="88" rx="12" fill={fur} stroke={OUT} strokeWidth="3" />
      <ellipse cx="218" cy="322" rx="18" ry="8" fill={light} stroke={OUT} strokeWidth="3" />
      <ellipse cx="399" cy="322" rx="18" ry="8" fill={light} stroke={OUT} strokeWidth="3" />
      {/* chest */}
      <ellipse cx="214" cy="226" rx="44" ry="38" fill={light} />
      <path d="M160 170 Q 200 178 222 168 L 228 214 Q 196 222 172 200 Z" fill={fur} />
      {/* ears */}
      <path d="M128 120 L 132 68 L 168 102 Z" fill={fur} stroke={OUT} strokeWidth="3" />
      <path d="M178 100 L 206 62 L 214 116 Z" fill={fur} stroke={OUT} strokeWidth="3" />
      <path d="M137 104 L 139 82 L 155 98 Z M190 98 L 203 80 L 206 104 Z" fill="#f3b6b6" />
      {/* head */}
      <circle cx="165" cy="150" r="50" fill={fur} stroke={OUT} strokeWidth="3" />
      <ellipse cx="136" cy="170" rx="24" ry="16" fill={light} />
      <path d="M118 160 L 128 160 L 123 167 Z" fill="#d98c8c" stroke={OUT} strokeWidth="2" />
      <path d="M123 167 Q 123 176 116 178 M123 167 Q 124 176 131 178" fill="none" stroke={OUT} strokeWidth="2.5" />
      <path d="M118 172 L 84 166 M118 176 L 86 182 M140 172 L 108 186" stroke={OUT} strokeWidth="1.6" />
      <path d="M140 138 Q 150 130 160 138 Q 150 146 140 138 Z" fill="#8fc96b" stroke={OUT} strokeWidth="2" />
      <ellipse cx="150" cy="138" rx="2.5" ry="6" fill="#222" />
      <path d="M170 116 Q 180 112 190 118" fill="none" stroke={furDark} strokeWidth="5" />
    </g>
  );
}

function SnakeArt() {
  const body = 'M110 205 C 170 120, 240 120, 285 195 S 395 285, 455 205 S 530 140, 560 182';
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx="330" cy="318" rx="240" ry="12" fill="#000" opacity="0.07" />
      {/* tail */}
      <path d="M556 178 Q 584 204 588 240 Q 590 258 584 268" fill="none" stroke="#7a2e1a" strokeWidth="24" />
      <path d="M556 178 Q 584 204 588 240 Q 590 258 584 268" fill="none" stroke="#ec8a54" strokeWidth="18" />
      {/* body */}
      <path d={body} fill="none" stroke="#7a2e1a" strokeWidth="52" />
      <path d={body} fill="none" stroke="#ec8a54" strokeWidth="46" />
      <path d={body} fill="none" stroke="#c7462c" strokeWidth="30" strokeDasharray="22 30" strokeLinecap="butt" />
      <path d={body} fill="none" stroke="#f0a170" strokeWidth="14" strokeDasharray="22 30" strokeDashoffset="0" strokeLinecap="butt" opacity="0.7" />
      <path d="M300 236 Q 380 300 448 232" fill="none" stroke="#f9e1c4" strokeWidth="7" strokeDasharray="3 6" />
      {/* head */}
      <ellipse cx="80" cy="207" rx="46" ry="28" fill="#ec8a54" stroke="#7a2e1a" strokeWidth="3" />
      <path d="M96 190 Q 112 200 104 222" fill="none" stroke="#c7462c" strokeWidth="6" />
      <circle cx="70" cy="198" r="7.5" fill="#5b1a10" />
      <circle cx="68" cy="196" r="2" fill="#fff" />
      <circle cx="42" cy="203" r="2" fill="#5b1a10" />
      <path d="M36 214 L 18 216 M18 216 L 8 209 M18 216 L 8 223" fill="none" stroke="#d62d4a" strokeWidth="2.5" />
    </g>
  );
}

export function AnimalArt({ species }: { species: SpeciesId }) {
  if (species === 'dog') return <DogArt />;
  if (species === 'cat') return <CatArt />;
  return <SnakeArt />;
}
