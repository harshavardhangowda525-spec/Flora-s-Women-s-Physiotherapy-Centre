export function Pebble({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-block rounded-pebble bg-linear-135 from-rose via-champagne to-sage ${className ?? ""}`}
    />
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-3">
      <Pebble className="h-8 w-7" />
      <span className="leading-none">
        <span className="block text-[1.45rem] leading-none font-medium tracking-tight">Flora’s</span>{" "}
        <span className="mt-0.5 block text-[0.8rem] leading-none">Women’s Physiotherapy Centre</span>
      </span>
    </span>
  );
}
