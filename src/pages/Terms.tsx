import { Layout } from "@/components/layout/Layout";
import { Seo } from "@/components/seo/Seo";
import { STATIC_PAGE_SEO } from "@/seo/seo.config";

export default function Terms() {
  return (
    <Layout>
      <Seo {...STATIC_PAGE_SEO["/terms"]} />
      <div className="section-padding bg-cream-dark">
        <div className="container-editorial">
          <h1 className="text-4xl md:text-5xl font-serif text-ink mb-6">Terms of Service</h1>
          <p className="text-lg text-ink-light">Coming soon...</p>
        </div>
      </div>
    </Layout>
  );
}
