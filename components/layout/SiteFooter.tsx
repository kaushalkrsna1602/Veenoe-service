import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="w-full border-t border-border/40 bg-sidebar py-16 md:py-24">
      <div className="container mx-auto px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-[minmax(0,1fr)_auto] md:gap-10">
          <div className="space-y-4">
            <div className="mb-6 flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-full border border-primary/20">
                <div className="h-3 w-3 rounded-sm bg-primary/80" />
              </div>
              <span className="font-serif text-2xl font-medium tracking-tight text-primary">
                Veenoe
              </span>
            </div>
            <p className="max-w-md leading-relaxed text-muted-foreground">
              AI consulting, website delivery, and product modernization for businesses that want faster growth with less operational drag.
            </p>
          </div>

          <div className="space-y-4 md:text-right">
            <h4 className="font-serif text-lg text-primary">Connect</h4>
            <div className="flex flex-col gap-3 md:items-end">
              <Link
                href="https://wa.me/917461810464?text=Hi%2C%20I%20want%20to%20create%20a%20website%20or%20update%20my%20existing%20website."
                target="_blank"
                rel="noreferrer"
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                Contact Us
              </Link>
              <Link
                href="#how-we-help"
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                How We Help
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between border-t border-border/40 pt-8 text-sm text-muted-foreground md:flex-row">
          <p>&copy; {new Date().getFullYear()} Veenoe. Built for businesses ready to scale smarter.</p>
          <div className="mt-4 flex gap-4 md:mt-0">
            <div className="h-4 w-4 rotate-45 border border-primary/30" />
            <div className="h-4 w-4 rounded-full border border-secondary/30" />
            <div className="h-4 w-4 border border-primary/30" />
          </div>
        </div>
      </div>
    </footer>
  );
}
