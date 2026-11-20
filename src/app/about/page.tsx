import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import logo from "../../../public/Reveille.jpg";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "About" };

const missions = [
  { name: "Charity", body: "Helping people in need, close to home and after disasters." },
  { name: "Medicine", body: "Free clinics and care for people who can't afford it." },
  { name: "Education", body: "Schools and programs that teach character alongside skills." },
  { name: "Humanistic culture", body: "Sharing stories and values that bring out the good in people." },
];

const values = [
  { name: "Great mercy", body: "Extending kindness to strangers and anyone in need." },
  { name: "Great compassion", body: "Caring for all beings with an open heart." },
  { name: "Humility", body: "Staying modest and respectful in everything we do." },
  { name: "Character", body: "Building strong morals through service." },
  { name: "Service", body: "Showing up and doing the work, together." },
];

export default function About() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 md:pt-20">
      <header className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
        <div className="max-w-2xl">
          <h1 className="font-serif text-4xl font-semibold tracking-tight text-stone-900 sm:text-5xl">
            About us
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-stone-600">
            The Tzu Chi Collegiate Association (TCCA) has been at Texas A&amp;M
            since {site.founded}. We promote good character, humility, and the
            spirit of &ldquo;great mercy even to strangers, and great compassion
            for all.&rdquo;
          </p>
        </div>
        <Image
          src={logo}
          alt="TCCA Texas A&M chapter logo: Reveille in a Tzu Chi uniform, est. 2012"
          className="mx-auto w-48 md:w-56"
          sizes="224px"
        />
      </header>

      <section className="mt-20 grid gap-10 md:grid-cols-[1fr_2fr]">
        <h2 className="font-serif text-3xl font-semibold text-stone-900">Where we come from</h2>
        <div className="max-w-prose space-y-4 text-lg leading-relaxed text-stone-600">
          <p>
            Tzu Chi (慈濟, &ldquo;compassionate relief&rdquo;) was founded in
            Taiwan in 1966 by Dharma Master Cheng Yen, a Buddhist nun, with a
            group of housewives who saved a little from their grocery money each
            day to help the poor. It has since grown into an international
            humanitarian organization.
          </p>
          <p>
            TCCA is Tzu Chi&apos;s college branch, with chapters at universities
            across North America. Members are called <em>Tzu Ching</em>, which
            means &ldquo;compassionate youth.&rdquo;
          </p>
        </div>
      </section>

      <section className="mt-20 grid gap-10 md:grid-cols-[1fr_2fr]">
        <div>
          <h2 className="font-serif text-3xl font-semibold text-stone-900">The four missions</h2>
          <p className="mt-3 text-stone-600">
            Tzu Chi&apos;s work falls under four missions. As a student group, we
            focus mostly on charity through volunteering and community service.
          </p>
        </div>
        <dl className="grid gap-6 sm:grid-cols-2">
          {missions.map((mission) => (
            <div key={mission.name} className="rounded-2xl bg-emerald-50 p-6">
              <dt className="font-serif text-xl font-semibold text-emerald-900">{mission.name}</dt>
              <dd className="mt-2 text-stone-600">{mission.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-20 grid gap-10 md:grid-cols-[1fr_2fr]">
        <h2 className="font-serif text-3xl font-semibold text-stone-900">What we value</h2>
        <dl className="divide-y divide-stone-200 border-y border-stone-200">
          {values.map((value) => (
            <div key={value.name} className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr]">
              <dt className="font-semibold text-stone-900">{value.name}</dt>
              <dd className="text-stone-600">{value.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-20 grid gap-10 md:grid-cols-[1fr_2fr]">
        <h2 className="font-serif text-3xl font-semibold text-stone-900">Get involved</h2>
        <div className="max-w-prose">
          <p className="text-lg leading-relaxed text-stone-600">
            Every student is welcome. We meet {site.meetingsInline}, and
            we post events and volunteer sign-ups on Discord.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={site.links.discord} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Join our Discord
            </a>
            <Link href="/contact" className="btn-secondary">
              Send us a message
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
