import type { Metadata } from "next";

import { Clause, LegalPage } from "@/components/site/legal";
import { Placeholder } from "@/components/site/ui";

export const metadata: Metadata = { title: "Privacy policy", description: "What the MERUS app collects, why, and the choices you have." };

export default function PrivacyPage() {
  return (
    <LegalPage eyebrow="Privacy" title="Privacy policy" intro="This policy explains what the MERUS app collects and why.">
      <Clause title="What we collect">
        <ul>
          <li><b className="text-ink">Account:</b> name, email, phone number, password (stored hashed), and your Google sign in identifier if you use it.</li>
          <li><b className="text-ink">Location:</b> your precise location while the app is open, to set your pickup, find nearby drivers and show your trip live. Drivers also share location while online and on a trip.</li>
          <li><b className="text-ink">Trips and parcels:</b> pickup and drop off places, routes, fares, times, ratings and messages.</li>
          <li><b className="text-ink">Payments:</b> wallet balance and transactions. Card details are handled by our payment provider, and card numbers never reach MERUS.</li>
          <li><b className="text-ink">Photos and documents:</b> ID and vehicle documents that drivers and businesses upload for verification.</li>
          <li><b className="text-ink">Contacts:</b> only the trusted contact you choose, so they can get trip alerts.</li>
          <li><b className="text-ink">Device:</b> device model, app version and a push notification token.</li>
          <li><b className="text-ink">Camera:</b> to scan parcel codes. Face ID is used on your device to confirm payments and is never sent to us.</li>
        </ul>
      </Clause>
      <Clause title="How we use it">
        <p>To run rides and deliveries, take payments, keep riders and drivers safe, prevent fraud, send trip alerts, give support, and meet legal duties. We do not sell your data and we do not use it for advertising or for tracking across other companies&apos; apps.</p>
      </Clause>
      <Clause title="Who we share it with">
        <p>Your driver sees your name, pickup and drop off. Riders see the driver&apos;s name, vehicle and live position during a trip. Service providers for maps, payments, hosting and notifications process data for us under contract. Authorities, where the law requires it.</p>
      </Clause>
      <Clause title="This website">
        <p>This site does not use advertising or tracking cookies. It remembers your language and whether you have seen the welcome message in your browser&apos;s local storage. If you check whether your street is covered, the address or location you give is sent to Google Maps and to MERUS only to answer that question.</p>
      </Clause>
      <Clause title="Keeping it">
        <p>Account data lasts while your account is open. Trip, payment and safety records are kept as the law and fraud prevention require.</p>
      </Clause>
      <Clause title="Your choices">
        <p>You can turn location, camera, contacts and notifications off in your phone settings, edit your profile in the app, and delete your account at any time.</p>
      </Clause>
      <Clause title="Children">
        <p>MERUS is not for anyone under 18.</p>
      </Clause>
      <Clause title="Contact">
        <p>Email <Placeholder>support email</Placeholder></p>
      </Clause>
    </LegalPage>
  );
}
