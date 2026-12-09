import breakoutArt from "@/assets/images/footer-breakout.webp";

export default function FooterBreakoutArt() {
  return (
    <img
      className="footer-breakout__image"
      src={breakoutArt}
      alt=""
      width={1080}
      height={980}
      loading="lazy"
      decoding="async"
      aria-hidden="true"
    />
  );
}
