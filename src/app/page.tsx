import Image from "next/image";
import Link from "next/link";
import Lotus from "@/components/Lotus";
import { gallery, heroPhoto } from "@/lib/photos";
import { site } from "@/lib/site";

const activities = [
  {
    title: "Community service",
    body: "Adopt-a-Street and campus cleanups, plus fundraisers for disaster relief.",
  },
  {
    title: "Cultural events",
    body: "Dumpling making, origami, potlucks, and visits with Tzu Chi volunteers in Houston.",
  },
  {
    title: "Growing as people",
    body: "Members plan events, lead projects, and practice the Tzu Chi values of gratitude, respect, and love.",
  },
];

export default function Home() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 md:pt-20 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <div className="flex items-end gap-5">
            <p lang="zh-Hant" className="font-hanzi text-7xl leading-none text-emerald-700 sm:text-8xl">
              慈濟
            </p>
            <Lotus className="mb-2 h-10 w-20 text-emerald-300" />
          </div>
          <p className="mt-3 text-sm text-stone-500">
            Tzu Chi means &ldquo;compassionate relief.&rdquo;
          </p>

          <h1 className="mt-8 font-serif text-4xl font-semibold leading-tight tracking-tight text-stone-900 sm:text-5xl">
            Tzu Chi Collegiate Association at Texas&nbsp;A&amp;M
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-stone-600">
            We&apos;re the Texas A&amp;M chapter of Tzu Chi, a Buddhist
            humanitarian foundation started in Taiwan in 1966. Since{" "}
            {site.founded}, Aggies of every background have volunteered with us,
            shared meals, and looked out for the community around campus.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn-primary">
              Get in touch
            </Link>
            <a href={site.links.discord} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              Join our Discord
            </a>
          </div>

          <p className="mt-8 border-l-4 border-emerald-600 pl-4 text-stone-700">
            <span className="font-semibold text-stone-900">Meetings:</span> {site.meetings}.
          </p>
        </div>

        <figure>
          <div className="overflow-hidden rounded-[2rem] rounded-tr-[6rem] shadow-xl shadow-emerald-900/10">
            <Image
              src={heroPhoto.src}
              alt={heroPhoto.caption}
              placeholder="blur"
              priority
              sizes="(min-width: 1024px) 560px, 100vw"
              className="aspect-[4/3] w-full object-cover object-top"
            />
          </div>
          <figcaption className="mt-3 text-sm text-stone-500">{heroPhoto.caption}</figcaption>
        </figure>
      </section>

      <section className="bg-emerald-50/60 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-serif text-3xl font-semibold text-stone-900 sm:text-4xl">What we do</h2>
          <p className="mt-3 max-w-2xl text-lg text-stone-600">
            Most of our time goes to hands-on volunteering. The rest goes to
            getting to know each other.
          </p>
          <dl className="mt-12 grid gap-10 md:grid-cols-3">
            {activities.map((item) => (
              <div key={item.title} className="border-t-2 border-emerald-600 pt-5">
                <dt className="font-serif text-xl font-semibold text-emerald-900">{item.title}</dt>
                <dd className="mt-3 leading-relaxed text-stone-600">{item.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="font-serif text-3xl font-semibold text-stone-900 sm:text-4xl">Recent events</h2>
        <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((photo) => (
            <li key={photo.title}>
              <figure>
                <Image
                  src={photo.src}
                  alt={photo.caption}
                  placeholder="blur"
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                  className="aspect-[4/3] w-full rounded-2xl object-cover"
                />
                <figcaption className="mt-3">
                  <span className="block font-semibold text-stone-900">{photo.title}</span>
                  <span className="text-sm text-stone-500">{photo.caption}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-8 rounded-[2rem] bg-emerald-800 px-8 py-12 text-white md:flex-row md:items-center md:justify-between md:px-12">
          <div className="max-w-xl">
            <h2 className="font-serif text-3xl font-semibold">Come to a meeting</h2>
            <p className="mt-3 text-emerald-100">
              We meet {site.meetingsInline}. Ask us anything on
              Discord, or send a message and an officer will write back.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact" className="btn bg-white text-emerald-900 hover:bg-emerald-50">
              Send a message
            </Link>
            <a
              href={site.links.linktree}
              target="_blank"
              rel="noopener noreferrer"
              className="btn border border-emerald-300 text-white hover:bg-emerald-700"
            >
              All our links
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
