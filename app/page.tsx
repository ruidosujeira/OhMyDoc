import { CategoriesSection } from "@/components/categories-section";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { ProjectsSection } from "@/components/projects-section";
import { Sidebar } from "@/components/sidebar";
import { TopicsSection } from "@/components/topics-section";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <CategoriesSection />
        <ProjectsSection />

        <section className="container-page py-4 sm:py-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px]">
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                  O que está rolando agora
                </h2>
                <p className="mt-2 text-slate-500 dark:text-slate-400">
                  Acompanhe as discussões mais recentes e os clássicos que nunca
                  saem de moda.
                </p>
              </div>
              <TopicsSection />
            </div>
            <Sidebar />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
