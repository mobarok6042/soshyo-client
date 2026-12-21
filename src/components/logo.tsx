import Image from "next/image";
import Link from "next/link";

const SIZE = { width: 738, height: 223, sizes: "140px", loading: "eager" } as const;

/** Use "light" on backgrounds that are dark in both themes. The dark green parts are then white. */
export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Link href="/" className="block w-[132px] shrink-0">
      {tone === "dark" && <Image {...SIZE} src="/logo.png" alt="Soshyo" className="h-auto w-full dark:hidden" />}
      <Image {...SIZE} src="/logo-light.png" alt="Soshyo" className={`h-auto w-full ${tone === "dark" ? "hidden dark:block" : ""}`} />
    </Link>
  );
}
