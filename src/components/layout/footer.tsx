import { SITE } from "@/lib/site";
import { Instagram, Youtube, Linkedin } from "lucide-react";

const FOOTER_LINKS = {
  "Contenido": [
    { label: "Blog", href: "/blog" },
    { label: "Libros", href: "/libros" },
    { label: "Conferencias", href: "/conferencias" },
  ],
  "Empresa": [
    { label: "Sobre Mí", href: "/sobre-mi" },
    { label: "Prensa", href: "/prensa" },
    { label: "Contacto", href: "/#contacto" },
  ],
  "Legal": [
    { label: "Privacidad", href: "/privacidad" },
    { label: "Términos", href: "/terminos" },
    { label: "Cookies", href: "/cookies" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg-card)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-full gradient-accent flex items-center justify-center text-black font-bold">
                IW
              </div>
              <span className="font-bold text-[var(--color-text)]">{SITE.shortName}</span>
            </a>
            <p className="text-sm text-muted leading-relaxed max-w-xs">
              {SITE.description.slice(0, 120)}...
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a
                href={SITE.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted hover:text-accent transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href={SITE.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted hover:text-accent transition-colors"
                aria-label="YouTube"
              >
                <Youtube size={18} />
              </a>
              <a
                href={SITE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted hover:text-accent transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).map(([group, links]) => (
            <div key={group}>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-muted mb-4">
                {group}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-muted hover:text-accent transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-[var(--color-border)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} {SITE.name}. Todos los derechos reservados.
          </p>
          <a href="/en" className="text-xs text-muted hover:text-accent transition-colors">
            🌐 English version →
          </a>
        </div>
      </div>
    </footer>
  );
}
