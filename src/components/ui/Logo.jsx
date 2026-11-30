import zMark from "@/assets/brand/zenith-z.webp";
import lockup from "@/assets/brand/zenith-lockup.webp";

// The Zenith Softworks logo artwork is drawn for a black ground, so it always sits
// on its own black tile, like a stamp on the drawing sheet.

/** Header and inline use: the Z tile with the wordmark set beside it. */
export default function Logo({ size = 44 }) {
  return (
    <>
      <span className="brand__tile" style={{ width: size, height: size }}>
        <img src={zMark} alt="Zenith Softworks logo" width={size} height={size} decoding="async" />
      </span>
      <span className="brand__word" translate="no">
        <b>Z<span>E</span>NITH</b>
        <i>Softworks</i>
      </span>
    </>
  );
}

/** Footer and about use: the full lockup tile, exactly as the artwork is drawn. */
export function LogoLockup({ size = 132 }) {
  return (
    <span className="brand__tile brand__tile--lockup" style={{ width: size, height: size }}>
      <img src={lockup} alt="Zenith Softworks logo" width={size} height={size} loading="lazy" decoding="async" />
    </span>
  );
}
