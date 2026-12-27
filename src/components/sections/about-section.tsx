import Image from "next/image";
import Link from "next/link";

export function AboutSection() {
  return (
    <section className="about-section" id="about">
      <div className="about-art">
        <Image src="/images/logo.webp" alt="Manna Perfumes logo" width={220} height={220} />
      </div>
      <div className="about-copy">
        <div className="eyebrow">A world of fragrance</div>
        <h2>Every scent tells a story.</h2>
        <p>
          At Manna, we believe fragrance is a beautiful way to express who you are.
          Explore your style, follow your senses, and find the scent that feels unmistakably yours.
        </p>
        <Link href="#contact" className="primary-button">Get in touch</Link>
      </div>
    </section>
  );
}
