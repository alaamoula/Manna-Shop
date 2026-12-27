import Link from "next/link";

export function HeroSection() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="eyebrow">The art of fragrance</div>
        <h1>Find the scent<br />that feels like <span className="gradient-word">you.</span></h1>
        <p className="hero-copy">
          Discover a world of beautiful fragrances. A signature scent is more than a perfume.
          It is a feeling, a memory, and a part of your story.
        </p>
        <Link href="#shop" className="primary-button">Explore the collection</Link>
      </div>
    </section>
  );
}
