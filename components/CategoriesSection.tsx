import CategoryBanner from "@/components/CategoryBanner";

export default function CategoriesSection() {
  return (
    <section className="px-4 md:px-8 lg:px-12 py-10 md:py-14">
      <div className="mb-6 md:mb-8">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
          Explore Our Collections
        </h2>
        <p className="text-gray-600 mt-2">
          Thoughtfully curated, expertly personalized.
        </p>
      </div>

      <div className="grid gap-5 md:gap-6 lg:gap-8 grid-cols-1 md:grid-cols-2">
        <CategoryBanner
          title="Professionals"
          description="Sophisticated essentials designed to elevate your workspace and impress clients."
          href="/categories/professionals"
          imageSrc="/images/categories/professionals.jpg"
        />

        <CategoryBanner
          title="Corporate Gifts"
          description="Memorable, branded gifts that strengthen connections and showcase your company’s identity."
          href="/categories/corporate-gifts"
          imageSrc="/images/categories/corporate-gifts.jpg"
        />

        <CategoryBanner
          title="Weddings"
          description="Beautifully personalized pieces to celebrate love, commitment, and unforgettable moments."
          href="/categories/weddings"
          imageSrc="/images/categories/weddings.jpg"
        />

        <CategoryBanner
          title="Special Occasions"
          description="Unique, custom-made gifts that make every milestone truly special."
          href="/categories/special-occasions"
          imageSrc="/images/categories/special-occasions.jpg"
        />
      </div>
    </section>
  );
}