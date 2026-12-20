import Image from "next/image";
import Link from "next/link";

/** Use "light" on dark backgrounds, where the dark green parts are white. */
export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Link href="/" className="inline-block shrink-0">
      <Image src={tone === "light" ? "/logo-light.png" : "/logo.png"} alt="Soshyo" width={738} height={223} sizes="140px" loading="eager" className="h-10 w-auto max-w-none" />
    </Link>
  );
}
