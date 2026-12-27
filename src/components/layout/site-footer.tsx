import Image from "next/image";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Link href="#home" className="footer-brand">
        <Image src="/images/logo.webp" alt="" width={36} height={36} />
        <span>MANNA SHOP</span>
      </Link>
      <span>© {new Date().getFullYear()} Manna. All rights reserved.</span>
      <span>Made with love.</span>
    </footer>
  );
}
