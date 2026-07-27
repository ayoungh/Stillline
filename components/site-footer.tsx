import Image from "next/image";
import { Brand } from "@/components/brand";
import { Icon } from "@/components/icons";
import type { SiteContent } from "@/content/site";

export function SiteFooter({
  footer,
}: {
  footer: SiteContent["footer"];
}) {
  const localLinks = footer.links.filter((link) => link.href.startsWith("#"));
  const externalLinks = footer.links.filter(
    (link) => !link.href.startsWith("#"),
  );

  return (
    <footer className="site-footer">
      <Image
        className="footer-image"
        src={footer.image}
        alt="Painted coastal highlands beneath a crescent moon"
        fill
        sizes="100vw"
      />
      <div className="footer-content">
        <div className="footer-brand">
          <a className="focus-ring" href="#top">
            <Brand light />
          </a>
          <p>{footer.statement}</p>
          <a
            className="footer-github focus-ring"
            href="https://github.com/"
            aria-label="Stillline template on GitHub"
          >
            <Icon name="github" />
          </a>
        </div>
        <nav aria-label="Footer navigation">
          {localLinks.map((link) => (
            <a className="focus-ring" href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <nav aria-label="Project links">
          {externalLinks.map((link) => (
            <a className="focus-ring" href={link.href} key={link.label}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Stillline template</span>
          <span>Made with focus. Shared with care.</span>
        </div>
      </div>
    </footer>
  );
}
