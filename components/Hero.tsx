import Image from "next/image";

type Props = {
  headline?: string;
  subheadline?: string;
  cta?: string;
};

export default function Hero({
  headline = "Personalized Elegance for Every Occasion",
  subheadline = "From bespoke corporate gifts to timeless keepsakes, we craft each piece with your story in mind.",
  cta = "Explore Our Collections",
}: Props) {
  return (
    <section className="relative w-full min-h-[70vh] md:min-h-[80vh] grid place-items-center overflow-hidden rounded-b-3xl">
      <Image
        src="/images/hero-bamboo.jpg"
        alt="Vaness Studio personalized bamboo gifts"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 px-6 text-center max-w-3xl">
        <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-white">
          {headline}
        </h1>
        <p className="mt-4 text-base md:text-lg text-white/90">
          {subheadline}
        </p>
        <div className="mt-8">
          <a
            href="/collections"
            className="inline-block rounded-2xl px-6 py-3 bg-white text-gray-900 font-medium shadow hover:shadow-lg transition"
          >
            {cta}
          </a>
        </div>
      </div>
    </section>
  );
}