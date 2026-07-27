export function Brand({ light = false }: { light?: boolean }) {
  return (
    <span
      className={`brand ${light ? "brand--light" : ""}`}
      aria-label="Stillline"
    >
      STILL<span aria-hidden="true">·</span>LINE
    </span>
  );
}
