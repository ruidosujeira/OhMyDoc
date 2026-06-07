import { categories } from "@/lib/data";
import { CategoryCard } from "./category-card";

export function CategoriesSection() {
  return (
    <section id="categorias" className="container-page scroll-mt-20 py-12 sm:py-16">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Explore por categoria
          </h2>
          <p className="mt-2 max-w-lg text-slate-500 dark:text-slate-400">
            Mais de 30 áreas de conhecimento. Encontre seu canto e participe das
            discussões que importam pra você.
          </p>
        </div>
        <a
          href="#"
          className="text-sm font-semibold text-brand-600 hover:text-brand-700 dark:text-brand-400"
        >
          Ver todas as categorias →
        </a>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => (
          <CategoryCard key={category.slug} category={category} />
        ))}
      </div>
    </section>
  );
}
