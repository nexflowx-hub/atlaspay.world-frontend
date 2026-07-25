import Link from "next/link";

export function Brand({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link href="/" className={`brand ${inverted ? "inverted" : ""}`} aria-label="AtlasPAY.World">
      <span className="brand-mark"><i /><i /><i /></span>
      <strong>Atlas<span>PAY</span><em>.World</em></strong>
    </Link>
  );
}
