import type { Metadata } from "next";

import { Clause, LegalPage } from "@/components/site/legal";
import { Placeholder } from "@/components/site/ui";

export const metadata: Metadata = { title: "Delete your account", description: "How to delete your MERUS account and what happens to your data." };

export default function DeleteAccountPage() {
  return (
    <LegalPage eyebrow="Your account" title="Delete your account" intro="You can delete your MERUS account from the app at any time.">
      <Clause title="In the app">
        <ol>
          <li>Open MERUS and go to Profile.</li>
          <li>Tap Delete account.</li>
          <li>Confirm with your password, or with Google if you signed up with Google.</li>
        </ol>
        <p>Before you delete, empty your wallet by withdrawing your balance, and finish any trip that is still in progress.</p>
      </Clause>
      <Clause title="What happens">
        <p>Your account and profile (name, email, phone, saved places, trusted contacts and devices) are deleted and you are signed out everywhere. Deletion cannot be undone.</p>
        <p>We keep trip, payment and safety records for as long as Nigerian law and fraud prevention require, without your name attached where we can.</p>
      </Clause>
      <Clause title="Cannot open the app?">
        <p>Email <Placeholder>support email</Placeholder> from the address on your account with the subject &quot;Delete my account&quot;. We reply within 7 days and confirm once it is done.</p>
      </Clause>
    </LegalPage>
  );
}
