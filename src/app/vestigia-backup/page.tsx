import type { Metadata } from "next";
import Link from "next/link";

/* Homepage and privacy policy of the Google sign-in app "VESTIGIA Backup".
   Google asks for both before a private OAuth app can leave testing mode;
   this page is that, nothing more, so it stays out of search. */
export const metadata: Metadata = {
  title: "VESTIGIA Backup: privacy",
  description:
    "Privacy policy of VESTIGIA Backup, a private tool that copies Abdullah's own research recordings to his own Google Drive.",
  alternates: { canonical: "/vestigia-backup/" },
  robots: { index: false, follow: true },
};

export default function VestigiaBackup() {
  return (
    <main className="min-h-screen bg-paper px-6 py-20">
      <article className="mx-auto max-w-2xl text-ink">
        <p className="font-label font-medium text-xs uppercase tracking-[0.35em] text-matcha-deep">
          Privacy policy
        </p>
        <h1 className="mt-4 font-serif text-4xl md:text-5xl">VESTIGIA Backup</h1>
        <p className="mt-6 text-ink-soft">Last updated 9 December 2026.</p>

        <div className="mt-10 space-y-6 leading-relaxed">
          <p>
            VESTIGIA Backup is a private tool, not a public service. It runs on
            one computer in my home, the recording PC of my Jugend forscht
            project Vestigia, and copies the project&apos;s measurement files
            to my own Google Drive every night. Nobody else signs in to it.
          </p>

          <h2 className="pt-4 font-serif text-2xl">What it can access</h2>
          <p>
            It asks Google only for the permission{" "}
            <code>drive.file</code>: it can see and change the files it
            uploaded itself, and nothing else in the Drive. It does not read
            e-mail, contacts, other Drive files or any profile data.
          </p>

          <h2 className="pt-4 font-serif text-2xl">What happens to the data</h2>
          <p>
            The files go from the recording PC straight to Google Drive. They
            are not sent to any other server, not shared with anyone, not sold
            and not used for advertising or to train AI models. The sign-in
            token is stored only on the recording PC. Use of information
            received from Google APIs follows the{" "}
            <a
              className="underline"
              href="https://developers.google.com/terms/api-services-user-data-policy"
            >
              Google API Services User Data Policy
            </a>
            , including its Limited Use requirements.
          </p>

          <h2 className="pt-4 font-serif text-2xl">Removing access</h2>
          <p>
            Access can be withdrawn at any time under Google Account, Security,
            Third-party apps with account access. Files already uploaded stay
            in the Drive until they are deleted there.
          </p>

          <h2 className="pt-4 font-serif text-2xl">Contact</h2>
          <p>
            Questions about this tool go to Abdullah Alhariri through the
            contact links on the <Link className="underline" href="/">home page</Link>.
          </p>
        </div>
      </article>
    </main>
  );
}
