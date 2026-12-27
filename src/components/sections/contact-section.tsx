import Link from "next/link";

const contactEmail = "hello@example.com"; // Replace with the store's real contact email.

export function ContactSection() {
  return (
    <section className="contact-section" id="contact">
      <div className="eyebrow">We would love to hear from you</div>
      <h2>Let&apos;s connect.</h2>
      <p>Questions about a fragrance or an order?<br />Contact us and we will be happy to help.</p>
      <Link className="primary-button" href={`mailto:${contactEmail}`}>Contact us</Link>
    </section>
  );
}
