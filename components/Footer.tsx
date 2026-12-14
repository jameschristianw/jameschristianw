import type { Profile } from "@/content/types";
import { Container } from "./Container";

export function Footer({ profile }: { profile: Profile }) {
  return (
    <footer className="py-10 text-sm text-muted">
      <Container className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
        <p>
          © {profile.name}. {profile.footer.builtWith}
        </p>
        <a
          href="https://github.com/jameschristianw/jameschristianw"
          target="_blank"
          rel="noopener"
          className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-ink"
        >
          {profile.footer.source}
        </a>
      </Container>
    </footer>
  );
}
