import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PageHero } from "@/components/page/PageHero";

export const metadata: Metadata = {
  title: "Privacy Policy · Altmetry",
  description:
    "What personal data Altmetry collects through altmetry.com and through Ninefold, including its read-only Pinterest integration.",
};

/**
 * English privacy policy (2026-12-13). Linked from the Ninefold app's
 * Pinterest developer registration, which reviews it in English, so it covers
 * the site AND Ninefold's Pinterest integration. Every statement here must stay
 * true to what the site and Ninefold actually do — update it when they change.
 */
export default function PrivacyPolicyPage() {
  return (
    <div lang="en" className="pb-24">
      <PageHero
        lines={["Privacy Policy"]}
        lede="What personal data Altmetry collects through altmetry.com and through Ninefold, the content-planning tool we operate, including its Pinterest integration."
      />
      <div className="px-4 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-12">
          <p className="text-sm text-dark-ink-2">Last updated: 13 December 2026</p>

          <Section title="1. Who we are">
            <p>
              Altmetry (“we”, “us”) operates the website altmetry.com and Ninefold, a private tool we
              use to plan social media content for brands. For anything about this policy or your
              data, write to <Mail />.
            </p>
          </Section>

          <Section title="2. altmetry.com">
            <ul>
              <li>We do not use analytics, advertising or tracking cookies, and the site has no user accounts.</li>
              <li>
                The site loads its fonts from Google Fonts, so your browser sends your IP address to
                Google when a page opens.
              </li>
              <li>
                Our hosting provider, Vercel, processes standard server logs (such as IP address,
                browser type and the page requested) to deliver and protect the site.
              </li>
              <li>If you email us, we use your address and message only to reply to you.</li>
            </ul>
          </Section>

          <Section title="3. Ninefold and Pinterest">
            <p>
              Ninefold can connect to a Pinterest account only when the owner of that account signs
              in with Pinterest and approves it. It asks for read-only access (the{" "}
              <code>boards:read</code> and <code>pins:read</code> permissions) and connects only the
              account of the person who operates Ninefold.
            </p>
            <h3>What Ninefold reads</h3>
            <ul>
              <li>The names and descriptions of the connected account’s boards.</li>
              <li>
                For pins saved to boards the owner has set aside for Ninefold: the pin’s ID, title,
                description, link and image address.
              </li>
            </ul>
            <h3>Why</h3>
            <p>
              The saved pins are design references. Ninefold looks at how each design is laid out —
              where the photo, headline and logo sit — and recurring layouts are turned into blank
              templates that are later filled with each brand’s own photos, colours and fonts.
            </p>
            <h3>Layout analysis</h3>
            <p>
              To describe a layout, Ninefold may send a pin’s image to Google’s Gemini API. Google
              processes these requests under its own Gemini API terms; depending on the service tier
              used, Google may use submitted content to improve its products. Only the pin image and
              our instructions are sent, never personal data about you.
            </p>
            <h3>What Ninefold never does</h3>
            <ul>
              <li>It does not create, edit or delete anything on Pinterest.</li>
              <li>It does not read any other user’s account.</li>
              <li>It does not copy pin images into published designs, sell them or share them.</li>
              <li>We do not use Pinterest content to train AI models.</li>
              <li>Inside Ninefold, a pin is always shown with a link back to the original pin.</li>
            </ul>
            <h3>Storage, retention and deletion</h3>
            <ul>
              <li>
                The Pinterest access token and the pin data listed above are stored on Ninefold’s
                server and used only for the reads described here.
              </li>
              <li>
                They are kept while the account is connected. Disconnecting Pinterest in Ninefold
                deletes the token and the stored pin data.
              </li>
              <li>
                You can also remove Ninefold’s access at any time in your Pinterest settings, or ask
                us to delete the data by writing to <Mail />.
              </li>
            </ul>
          </Section>

          <Section title="4. Service providers and transfers">
            <p>
              We rely on Vercel (website hosting), our application hosting provider for Ninefold, and
              Google (fonts and the Gemini API). These providers may process data outside Türkiye,
              including in the United States.
            </p>
          </Section>

          <Section title="5. Your rights">
            <p>
              Under the Turkish Personal Data Protection Law (KVKK) and, where it applies, the EU
              General Data Protection Regulation, you can ask us what data we hold about you, and ask
              us to correct or delete it or to stop processing it. Write to <Mail />; we reply within
              30 days. You can also complain to your data protection authority.
            </p>
          </Section>

          <Section title="6. Changes">
            <p>
              If what we collect or how we use it changes, we will update this page and the date at
              the top.
            </p>
          </Section>
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex max-w-[72ch] flex-col gap-4 text-lg leading-relaxed text-dark-ink-2 [&_code]:rounded-md [&_code]:bg-white/10 [&_code]:px-2 [&_code]:text-base [&_h3]:mt-4 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-dark-ink [&_li]:pl-2 [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-6">
      <h2 className="font-display text-[clamp(28px,3vw,40px)] font-light tracking-[-0.02em] text-dark-ink">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Mail() {
  return (
    <a href="mailto:info@altmetry.com" className="text-dark-ink underline underline-offset-4">
      info@altmetry.com
    </a>
  );
}
