import type { Metadata } from "next";

import { Clause, LegalPage } from "@/components/site/legal";
import { Placeholder } from "@/components/site/ui";

export const metadata: Metadata = { title: "Terms of use", description: "The terms for using MERUS for rides, parcels and payments." };

export default function TermsPage() {
  return (
    <LegalPage eyebrow="Terms" title="Terms of use" intro="By using MERUS you agree to these terms.">
      <Clause title="Using the app">
        <p>You must be 18 or older, give accurate details and keep your password private. Service is available only in the areas shown in the app.</p>
      </Clause>
      <Clause title="Rides and parcels">
        <p>We connect you with independent drivers. Fares are shown before you book. Parcels must follow the weight limits shown in the app and must not contain illegal or dangerous items.</p>
      </Clause>
      <Clause title="Payments">
        <p>Pay with your wallet or card. Wallet balances can be withdrawn subject to the limits in the app.</p>
      </Clause>
      <Clause title="Behaviour">
        <p>Be respectful. We may suspend accounts for fraud, abuse or unsafe behaviour.</p>
      </Clause>
      <Clause title="Liability">
        <p>To the extent the law allows, we are not liable for indirect losses. Nothing limits rights you have under Nigerian law.</p>
      </Clause>
      <Clause title="Contact">
        <p>Email <Placeholder>support email</Placeholder></p>
      </Clause>
    </LegalPage>
  );
}
