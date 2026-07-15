import Image from "next/image";

type BrandHeaderProps = {
  compact?: boolean;
  centered?: boolean;
  eyebrow?: string;
  subtitle?: string;
};

export function BrandHeader({
  compact = false,
  centered = false,
  eyebrow = "Nosso casamento",
  subtitle = "17 de outubro de 2026",
}: BrandHeaderProps) {
  const className = [
    "brand",
    compact ? "brand--compact" : "",
    centered ? "brand--centered" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={className}>
      <div className="brand__mark">
        <Image
          src="/brand/logo-tj.png"
          alt="Monograma T e J"
          width={compact ? 104 : 128}
          height={compact ? 104 : 128}
          priority
        />
      </div>
      <div className="brand__copy">
        <p className="brand__eyebrow">{eyebrow}</p>
        <h1>Thaiany &amp; Julio</h1>
        <p className="brand__subtitle">{subtitle}</p>
      </div>
    </header>
  );
}
