import Link from "next/link";

export function NotFoundView() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-5 px-4 py-16 text-center">
      <svg viewBox="0 0 320 190" className="w-full max-w-sm" role="img" aria-label="A scarecrow in an empty field">
        <circle cx="255" cy="45" r="22" fill="#f4a51c" />
        <path d="M0 130c60-22 110-22 160-8s110 12 160-6v74H0Z" fill="#d9ecc8" />
        <path d="M0 155c70-16 130-12 180-4s100 6 140-4v43H0Z" fill="#1c5a3a" />
        <g stroke="#8a5a00" strokeWidth="6" strokeLinecap="round">
          <path d="M150 165V70M105 95h90" />
        </g>
        <path d="M118 88h64l8 48h-80Z" fill="#b5341f" />
        <path d="M150 88v48M113 112h74" stroke="#fff" strokeOpacity=".35" strokeWidth="3" />
        <circle cx="150" cy="62" r="19" fill="#f3d9a4" />
        <path d="M118 50h64M131 49l8-22h22l8 22Z" fill="#f4a51c" stroke="#8a5a00" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M143 61h.01M157 61h.01M144 70c4 3 8 3 12 0" stroke="#123524" strokeWidth="3.500" strokeLinecap="round" fill="none" />
        <g stroke="#f4a51c" strokeWidth="3" strokeLinecap="round">
          <path d="M40 172v-16M48 174v-12M230 172v-16M238 174v-12M285 170v-14M85 176v-12" />
        </g>
      </svg>
      <h1 className="text-4xl font-medium">Nothing growing here</h1>
      <p className="max-w-md text-lg">This page does not exist, or the harvest has already been cleared away.</p>
      <Link href="/" className="btn btn-primary">
        Back to Home
      </Link>
    </main>
  );
}
