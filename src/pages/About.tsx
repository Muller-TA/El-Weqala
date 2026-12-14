import { useDocumentTitle } from "../hook/useDocumentTitle";

import aboutMe from "../assets/about-me.jpg";
import aboutHero from "../assets/about-section.png";
const stats = [
  { value: "194", label: "Products from DummyJSON" },
  { value: "24", label: "Product categories" },
  { value: "1", label: "Developer behind it" },
  { value: "9", label: "Libraries and tools" },
];
export default function About() {
  useDocumentTitle("About | ElWeqala");
  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-12">
      <section className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight">Our Story</h1>
          <p className="mt-6 text-sm leading-7 text-mute">
            ElWeqala started as a learning project and grew into a full online
            shopping experience. Our goal is simple: make shopping easy, fast,
            and enjoyable for everyone.
          </p>
          <p className="mt-4 text-sm leading-7 text-mute">
            We offer a wide range of products across many categories, from
            beauty to electronics, all in one place.
          </p>
        </div>
        <img
          src={aboutHero}
          alt="Workspace with a laptop and shopping packages"
          className="h-72 w-full rounded-ui object-cover"
        />
      </section>

      <section className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-ui border border-line p-6 text-center"
          >
            <p className="text-3xl font-semibold">{stat.value}</p>
            <p className="mt-2 text-sm text-mute">{stat.label}</p>
          </div>
        ))}
      </section>

      <section className="mt-16 grid items-center gap-8 md:grid-cols-[200px_1fr]">
        <img
          src={aboutMe}
          alt="Portrait of the developer who built ElWeqala"
          className="h-48 w-48 rounded-ui object-cover"
        />
        <div>
          <h2 className="text-2xl font-semibold">Built by one developer</h2>
          <p className="mt-4 text-sm leading-7 text-mute">
            ElWeqala is a solo project. I designed and built it from scratch to
            practice React, TypeScript and modern frontend tools.
          </p>
        </div>
      </section>
    </main>
  );
}
