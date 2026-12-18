import { Container, Kicker, ArrowLink } from "../components/ui";
import { useTitle } from "../components/Case";

export default function NotFound() {
  useTitle("Page not found | Mantra Mehta");
  return (
    <Container className="py-32">
      <Kicker>404</Kicker>
      <h1 className="mt-6 font-display text-[2.6rem] leading-tight sm:text-[3.4rem]">This page doesn’t exist.</h1>
      <ArrowLink href="/" className="mt-8 text-[16px]">
        Back to the homepage
      </ArrowLink>
    </Container>
  );
}
