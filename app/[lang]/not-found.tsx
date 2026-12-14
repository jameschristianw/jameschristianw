import Link from "next/link";
import { Container } from "@/components/Container";

export default function NotFound() {
  return (
    <Container className="py-32">
      <p className="font-mono text-sm text-accent-ink uppercase">404</p>
      <h1 className="mt-3 font-display text-4xl font-bold">This page doesn&apos;t exist.</h1>
      <Link href="/" className="mt-8 inline-flex min-h-11 items-center underline underline-offset-4">
        Go to the home page
      </Link>
    </Container>
  );
}
