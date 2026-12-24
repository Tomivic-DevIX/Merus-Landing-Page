import type { Metadata } from "next";

import { Clause, LegalPage } from "@/components/site/legal";
import { Placeholder } from "@/components/site/ui";

export const metadata: Metadata = { title: "Accessibility", description: "How we make the MERUS website usable for everyone." };

export default function AccessibilityPage() {
  return (
    <LegalPage eyebrow="Accessibility" title="Accessibility" intro="We want everyone to be able to use MERUS, on this website and in the app." updated="24 December 2026">
      <Clause title="What we do">
        <ul>
          <li>Every page works with a keyboard, starting with a link that skips straight to the content.</li>
          <li>Text meets contrast guidance, and every image that carries meaning has a text description.</li>
          <li>If your device asks for reduced motion, moving parts of the site stop or simply fade.</li>
          <li>Pages work on phones from 390 pixels wide without sideways scrolling.</li>
        </ul>
      </Clause>
      <Clause title="Tell us what to fix">
        <p>If something gets in your way, email <Placeholder>support email</Placeholder> and tell us the page and what happened.</p>
      </Clause>
    </LegalPage>
  );
}
