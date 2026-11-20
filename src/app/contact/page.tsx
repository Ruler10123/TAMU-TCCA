import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

const channels = [
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  { label: "Discord", value: "Join the server", href: site.links.discord },
  { label: "Facebook", value: "@tamutzuchi", href: site.links.facebook },
  { label: "Linktree", value: "linktr.ee/tamutcca", href: site.links.linktree },
];

export default function Contact() {
  return (
    <div className="mx-auto grid max-w-6xl gap-16 px-4 pt-12 sm:px-6 md:pt-20 lg:grid-cols-[1fr_22rem]">
      <div>
        <h1 className="font-serif text-4xl font-semibold tracking-tight text-stone-900 sm:text-5xl">
          Get in touch
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-stone-600">
          Want to join, volunteer, or ask a question? Send a message and an
          officer will reply by email.
        </p>
        <div className="mt-10 max-w-xl">
          <ContactForm />
        </div>
      </div>

      <aside className="lg:pt-24">
        <h2 className="font-serif text-2xl font-semibold text-stone-900">Other ways to reach us</h2>
        <dl className="mt-6 space-y-5">
          {channels.map((channel) => (
            <div key={channel.label}>
              <dt className="text-sm text-stone-500">{channel.label}</dt>
              <dd>
                <a
                  href={channel.href}
                  {...(channel.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                  className="text-link"
                >
                  {channel.value}
                </a>
              </dd>
            </div>
          ))}
          <div>
            <dt className="text-sm text-stone-500">Meetings</dt>
            <dd className="text-stone-800">{site.meetings}</dd>
          </div>
        </dl>
      </aside>
    </div>
  );
}
