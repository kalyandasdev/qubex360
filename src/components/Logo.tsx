import Image from "next/image";

/** The Qubex360 "Q" mark on its own (transparent PNG). */
export function LogoMark({ className = "h-8 w-8", priority = false }: { className?: string; priority?: boolean }) {
  return <Image src="/logo-mark.png" alt="" width={512} height={512} priority={priority} className={`object-contain ${className}`} />;
}

/** Full logo: Q mark + wordmark. `light` = for dark backgrounds. */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2">
      <LogoMark className="h-9 w-9" priority />
      <Image
        src={light ? "/logo-word-light.png" : "/logo-word-dark.png"}
        alt="Qubex360"
        width={753}
        height={120}
        priority
        className="h-[22px] w-auto"
      />
    </span>
  );
}
