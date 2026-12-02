import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/seo/Seo";
import { STATIC_PAGE_SEO } from "@/seo/seo.config";

const NotFound = () => {
  return (
    <Layout>
      <Seo {...STATIC_PAGE_SEO["/404"]} />
      <section className="min-h-[70vh] flex items-center justify-center">
        <div className="container-editorial text-center">
          <h1 className="text-ink mb-4">404</h1>
          <p className="text-xl text-ink-light mb-10">
            The page you're looking for doesn't exist.
          </p>
          <Button asChild>
            <Link to="/">Return Home</Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default NotFound;

