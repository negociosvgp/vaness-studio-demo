import Image from "next/image";
import Link from "next/link";

type Props = {
  title: string;
  description: string;
  href: string;
  imageSrc: string;
};

export default function CategoryBanner({
  title,
  description,
  href,
  imageSrc,
}: Props) {
  return (
    <Link
      href={href}
      className="group relative block w-full overflow-hidden rounded-2xl shadow-sm hover:shadow-lg transition"
    >
      <div className="relative h-[200px] md:h-[260px]">
        <Image
          src={imageSrc}
          alt={title}
          fill
          priority={false}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/45 transition" />
      </div>

      <div className="absolute inset-0 flex items-center">
        <div className="px-6 md:px-8">
          <h3 className="text-white text-2xl md:text-3xl font-semibold drop-shadow">
            {title}
          </h3>
          <p className="mt-2 text-white/90 text-sm md:text-base max-w-2xl">
            {description}
          </p>
          <span className="mt-4 inline-flex items-center gap-2 text-white/95 text-sm md:text-base underline underline-offset-4">
            Explore
          </span>
        </div>
      </div>
    </Link>
  );
}