import type { Metadata } from "next";

import { share } from "@/lib/og/share";

import { QrShowcase } from "@/components/home/qr-showcase";
import { GetAppActions } from "@/components/site/get-app-actions";
import { UnderHeader } from "@/components/site/under-header";

export const metadata: Metadata = share("Get the app", "Open MERUS on the web right away, scan the code with your phone, or download it from the App Store or Google Play.", "get-app");

const STEPS = [
  { n: "1", title: "Scan or tap", body: "Scan the code, or open MERUS on the web." },
  { n: "2", title: "Sign in", body: "Use your phone number. It takes a minute." },
  { n: "3", title: "Ride or send", body: "Book a car or send a parcel, fare up front." },
];

export default function GetAppPage() {
  return (
    <UnderHeader label="Get the MERUS app" className="relative isolate flex min-h-[640px] flex-col overflow-hidden bg-[#03182f] text-white lg:min-h-[100svh]">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-[0.05]" style={{ backgroundImage: "url(/img/hero/noise.png)", backgroundSize: "1024px 1024px" }} />
      <div
        className="relative mx-auto grid w-full max-w-[1180px] flex-1 items-center gap-12 px-4 pb-16 md:px-10 lg:grid-cols-[minmax(0,1fr)_auto]"
        style={{ paddingTop: "calc(var(--lift) + 40px)" }}>
        <div className="max-w-[560px]">
          <p className="body-4 mb-4 text-[#ffb27d]">Get the app</p>
          <h1 className="heading-2 text-[#f5f7fa] md:heading-1">
            MERUS on your phone,
            <br />
            or right here.
          </h1>
          <p className="body-3 mt-5 text-mist md:text-lg md:leading-8">Book a car ride or send a parcel in Ilorin, from the app or from your browser. Same account, same wallet.</p>
          <GetAppActions className="mt-8" />
          <ol className="mt-10 grid gap-3 sm:grid-cols-3">
            {STEPS.map((s) => (
              <li key={s.n} className="rounded-2xl border border-white/10 bg-[#0a2440]/80 p-4 shadow-[0_0_0_4px_#010d1c]">
                <span className="caption-3 flex size-6 items-center justify-center rounded-full bg-ember text-white">{s.n}</span>
                <p className="body-4 mt-3 text-white">{s.title}</p>
                <p className="caption-3 mt-1 text-haze">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* On a computer, scan to open MERUS on your phone. Hidden on phones, where it is no use. */}
        <div className="hidden justify-center md:flex">
          <div className="flex flex-col items-center gap-5 rounded-[32px] bg-white p-6 text-ink shadow-[0_32px_64px_rgba(1,13,28,0.45)] md:p-8">
            <QrShowcase />
            <div className="text-center">
              <p className="title-2">Scan with your phone camera</p>
              <p className="caption-2 mt-1 text-slate">It opens MERUS on your phone.</p>
            </div>
          </div>
        </div>
      </div>
    </UnderHeader>
  );
}
