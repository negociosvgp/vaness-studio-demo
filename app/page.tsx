import Hero from "@/components/Hero";
import CategoriesSection from "@/components/CategoriesSection";

export default function Page() {
  return (
    <main className="pb-16">
      <header className="flex items-center justify-between px-6 md:px-10 py-4">
        <div className="text-xl font-semibold">VANESS STUDIO</div>
        <nav className="text-sm text-gray-600 hidden md:flex gap-6">
          <a href="/collections" className="hover:underline">Collections</a>
          <a href="/about" className="hover:underline">About</a>
          <a href="/contact" className="hover:underline">Contact</a>
        </nav>
      </header>
      <Hero />
      <CategoriesSection />
    </main>
  );
}