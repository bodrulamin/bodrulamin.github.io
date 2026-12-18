import Link from "next/link";
import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="shell py-24 md:py-32">
      <p className="text-[0.95rem] text-muted">404</p>
      <h1 className="mt-3 max-w-[18ch] text-display">This page isn&rsquo;t here.</h1>
      <p className="mt-6 max-w-xl text-lg">
        The link may be old or mistyped. Everything on the site is reachable from the pages below.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="/">Go to the home page</Button>
        <Button href="/work/" variant="secondary">
          See my work
        </Button>
      </div>
      <p className="mt-10 text-[0.95rem]">
        Looking for something specific? <Link className="link" href="/contact/">Ask me</Link>.
      </p>
    </div>
  );
}
