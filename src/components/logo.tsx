import Link from "next/link";

/** An ear of paddy. Soshyo (শস্য) means crop or grain. */
export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-display text-2xl font-bold tracking-tight">
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden>
        <rect width="32" height="32" rx="8" fill="#1c5a3a" />
        <path d="M16 27V11" stroke="#d9ecc8" strokeWidth="2" strokeLinecap="round" />
        <g fill="#f4a51c">
          <path d="M16 4c2.4 2 2.4 5 0 7-2.4-2-2.4-5 0-7Z" />
          <path d="M9 9.500c3.1.2 5 2.3 5.3 5.500C11.2 14.8 9.3 12.7 9 9.500Z" />
          <path d="M23 9.500c-3.1.2-5 2.3-5.3 5.5 3.1-.2 5-2.3 5.3-5.500Z" />
          <path d="M9 16c3.1.2 5 2.3 5.3 5.500C11.2 21.3 9.3 19.2 9 16Z" />
          <path d="M23 16c-3.1.2-5 2.3-5.3 5.5 3.1-.2 5-2.3 5.3-5.500Z" />
        </g>
      </svg>
      Soshyo
    </Link>
  );
}
