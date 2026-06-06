import { Link } from "@tanstack/react-router";
import { Dumbbell, Instagram, Facebook, Youtube } from "lucide-react";
import { NewsletterForm } from "./NewsletterForm";

export function Footer() {
  return (
    <footer className="mt-32 border-t border-border bg-surface">
      <div className="container-x py-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-primary text-primary-foreground">
              <Dumbbell className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-bold uppercase tracking-widest">
              Titan<span className="text-primary">.</span>
            </span>
          </Link>
          <p className="mt-4 text-sm text-muted-foreground max-w-xs">
            Australia's premium performance facility. Engineered for athletes, built for results.
          </p>
          <div className="mt-6 flex items-center gap-3">
            {[Instagram, Facebook, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground hover:border-primary"
                aria-label="Social link"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="eyebrow">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {[
              ["/about", "About"],
              ["/services", "Services"],
              ["/classes", "Classes"],
              ["/trainers", "Trainers"],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="text-muted-foreground hover:text-foreground transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="eyebrow">Visit</h4>
          <address className="mt-4 not-italic text-sm text-muted-foreground space-y-1">
            <div>142 Collins Street</div>
            <div>Melbourne, VIC 3000</div>
            <div>Australia</div>
            <div className="pt-2">Mon–Fri · 5:00 – 23:00</div>
            <div>Sat–Sun · 7:00 – 21:00</div>
          </address>
        </div>

        <div>
          <h4 className="eyebrow">Newsletter</h4>
          <p className="mt-4 text-sm text-muted-foreground">
            Training drops, member events, performance science. No spam.
          </p>
          <div className="mt-4">
            <NewsletterForm />
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-x py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Titan Fitness Pro. All rights reserved.</p>
          <p className="uppercase tracking-widest">Forged in Melbourne</p>
        </div>
      </div>
    </footer>
  );
}
