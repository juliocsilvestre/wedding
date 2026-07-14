import Image from "next/image";

export function BrandHeader({ compact = false }: { compact?: boolean }) {
  return (
    <header className={compact ? "brand brand--compact" : "brand"}>
      <Image
        src="/brand/logo-tj.png"
        alt="Monograma T e J"
        width={112}
        height={112}
        priority
      />
      <div>
        <p className="brand__eyebrow">Nosso casamento</p>
        <h1>Thaiany &amp; Julio</h1>
        <p>17 de outubro de 2026</p>
      </div>
    </header>
  );
}
