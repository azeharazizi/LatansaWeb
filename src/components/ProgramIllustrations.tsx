export function TeddyBearIllustration({
  className = "h-16 w-16",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
      {/* Drop shadow */}
      <ellipse cx="40" cy="71" rx="20" ry="4" fill="#075C36" fillOpacity="0.1" />
      {/* Ears */}
      <circle cx="24" cy="21" r="8.5" fill="#C4844C" />
      <circle cx="24" cy="21" r="4.5" fill="#F2C89B" />
      <circle cx="56" cy="21" r="8.5" fill="#C4844C" />
      <circle cx="56" cy="21" r="4.5" fill="#F2C89B" />
      {/* Body */}
      <ellipse cx="40" cy="53" rx="16" ry="15" fill="#C4844C" />
      <ellipse cx="40" cy="54" rx="10" ry="10" fill="#F6D8B4" />
      {/* Arms */}
      <ellipse cx="22" cy="49" rx="6" ry="9" transform="rotate(20 22 49)" fill="#B5753F" />
      <ellipse cx="58" cy="49" rx="6" ry="9" transform="rotate(-20 58 49)" fill="#B5753F" />
      {/* Feet */}
      <ellipse cx="29" cy="66" rx="7" ry="5.5" fill="#B5753F" />
      <ellipse cx="29" cy="66" rx="4" ry="3" fill="#F6D8B4" />
      <ellipse cx="51" cy="66" rx="7" ry="5.5" fill="#B5753F" />
      <ellipse cx="51" cy="66" rx="4" ry="3" fill="#F6D8B4" />
      {/* Head */}
      <ellipse cx="40" cy="31" rx="18" ry="16" fill="#D29258" />
      {/* Snout */}
      <ellipse cx="40" cy="35" rx="8.5" ry="6.5" fill="#F9E3C6" />
      <ellipse cx="40" cy="32.5" rx="3.2" ry="2.2" fill="#4A2C1A" />
      <path d="M40 34.7V37M37.5 37.5C38.5 38.5 41.5 38.5 42.5 37.5" stroke="#4A2C1A" strokeWidth="1.6" strokeLinecap="round" />
      {/* Eyes & blush */}
      <circle cx="32.5" cy="28" r="2.2" fill="#2D1B10" />
      <circle cx="47.5" cy="28" r="2.2" fill="#2D1B10" />
      <circle cx="33.2" cy="27.3" r="0.7" fill="#FFFFFF" />
      <circle cx="48.2" cy="27.3" r="0.7" fill="#FFFFFF" />
      <ellipse cx="28" cy="33" rx="3" ry="1.8" fill="#F1948A" fillOpacity="0.6" />
      <ellipse cx="52" cy="33" rx="3" ry="1.8" fill="#F1948A" fillOpacity="0.6" />
    </svg>
  );
}

export function AbcBlocksIllustration({
  className = "h-16 w-16",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
      <ellipse cx="40" cy="70" rx="25" ry="4" fill="#075C36" fillOpacity="0.1" />
      {/* Bottom Left Red Block: B */}
      <rect x="14" y="42" width="24" height="24" rx="5" fill="#EF5350" />
      <rect x="17" y="45" width="18" height="18" rx="3" fill="#FF6B6B" />
      <text x="26" y="59" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800" fontFamily="sans-serif">B</text>

      {/* Bottom Right Blue Block: C */}
      <rect x="42" y="42" width="24" height="24" rx="5" fill="#1E88E5" />
      <rect x="45" y="45" width="18" height="18" rx="3" fill="#42A5F5" />
      <text x="54" y="59" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800" fontFamily="sans-serif">C</text>

      {/* Top Center Yellow/Green Block: A */}
      <rect x="28" y="16" width="24" height="24" rx="5" fill="#F59E0B" />
      <rect x="31" y="19" width="18" height="18" rx="3" fill="#FBBF24" />
      <text x="40" y="33" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800" fontFamily="sans-serif">A</text>

      {/* Little green accent cube */}
      <rect x="52" y="25" width="12" height="12" rx="3" transform="rotate(14 52 25)" fill="#78B83F" />
    </svg>
  );
}

export function GraduationCapIllustration({
  className = "h-16 w-16",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className={className}>
      <ellipse cx="40" cy="70" rx="22" ry="4" fill="#075C36" fillOpacity="0.1" />
      {/* Pencil / Book Cup Base */}
      <rect x="24" y="40" width="32" height="26" rx="6" fill="#2E7D8B" />
      <rect x="24" y="40" width="32" height="7" rx="3" fill="#5FA8B5" />
      {/* Pencils peeking */}
      <rect x="28" y="29" width="5" height="14" rx="2" transform="rotate(-10 28 29)" fill="#FBBF24" />
      <rect x="47" y="29" width="5" height="14" rx="2" transform="rotate(10 47 29)" fill="#81C784" />
      {/* Graduation Cap Crown */}
      <path d="M23 30C23 26 57 26 57 30V38C57 41 23 41 23 38V30Z" fill="#1E3A5F" />
      {/* Mortarboard Diamond */}
      <polygon points="40,14 67,25 40,36 13,25" fill="#264B77" />
      <polygon points="40,16 63,25 40,34 17,25" fill="#315E93" />
      {/* Tassel */}
      <circle cx="40" cy="25" r="2.2" fill="#FBBF24" />
      <path d="M40 25L56 30V43" stroke="#FBBF24" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="56" cy="44" r="2.6" fill="#F59E0B" />
    </svg>
  );
}
