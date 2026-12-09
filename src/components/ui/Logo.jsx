import zMark from "@/assets/brand/zenith-z.webp";

/** Crisp transparent blue Z mark paired with editorial wordmark + electric blue dot. */
export default function Logo({ size = 38, inverted = false }) {
  return (
    <>
      <span
        className="brand__mark"
        style={{ width: size, height: size }}
      >
        <img
          src={zMark}
          alt="Zenith Softworks logo"
          width={size}
          height={size}
          decoding="async"
        />
      </span>
      <span
        className={"brand__word" + (inverted ? " brand__word--inverted" : "")}
        translate="no"
      >
        zenith<span className="brand__dot">.</span>
      </span>
    </>
  );
}

/** Footer & brand lockup featuring the blue Z mark + full Zenith Softworks lettering. */
export function LogoLockup({ size = 56 }) {
  return (
    <span className="brand__lockup">
      <span className="brand__mark" style={{ width: size, height: size }}>
        <img
          src={zMark}
          alt="Zenith Softworks logo"
          width={size}
          height={size}
          loading="lazy"
          decoding="async"
        />
      </span>
      <span className="brand__lockup-text" translate="no">
        <strong>
          zenith<span className="brand__dot">.</span>
        </strong>
        <span>SOFTWORKS</span>
      </span>
    </span>
  );
}
