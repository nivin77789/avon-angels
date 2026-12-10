import Header from "@/components/Header";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import ScrollProgress from "@/components/ScrollProgress";
import SEOHead from "@/components/SEOHead";
import { getBlogPostBySlug, blogPosts } from "@/data/blogPosts";
import { ORG_ID, SITE_NAME, SITE_URL, SITE_LOGO_URL } from "@/data/siteConfig";
import { ArrowLeft, ArrowRight, Calendar, Clock, CheckCircle2, ChevronRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import NotFound from "./NotFound";

const BlogPostPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getBlogPostBySlug(slug) : undefined;

  if (!post) {
    return <NotFound />;
  }

  const articleSchema = {
    "@type": "Article",
    "@id": `${SITE_URL}/blog/${post.slug}#article`,
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.publishedDate,
    dateModified: post.publishedDate,
    inLanguage: "en-GB",
    mainEntityOfPage: {
      "@id": `${SITE_URL}/blog/${post.slug}#webpage`,
    },
    author: {
      "@type": "Organization",
      "@id": ORG_ID,
      name: `${SITE_NAME} Editorial Team`,
    },
    publisher: {
      "@id": ORG_ID,
    },
    image: SITE_LOGO_URL,
    articleSection: post.category,
  };

  const relatedPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <SEOHead
        title={post.metaTitle}
        description={post.metaDescription}
        path={`/blog/${post.slug}`}
        type="article"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Care Advice", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
        schema={articleSchema}
      />
      <ScrollProgress />
      <Header />

      <section className="pt-32 pb-12 sm:pt-36 sm:pb-16 section-dark text-primary-foreground">
        <div className="container max-w-4xl">
          <nav className="flex flex-wrap items-center gap-1.5 text-xs font-body text-primary-foreground/65 mb-5">
            <Link to="/" className="hover:text-primary-foreground hover:underline">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <Link to="/blog" className="hover:text-primary-foreground hover:underline">Care Advice</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-primary-foreground/95 font-medium truncate max-w-xs sm:max-w-md">{post.title}</span>
          </nav>

          <span className="inline-block px-3.5 py-1 rounded-full bg-primary/20 border border-primary/30 text-emerald-300 text-xs font-body font-semibold mb-4">
            {post.category}
          </span>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-display font-bold leading-tight mb-5">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-body text-primary-foreground/75">
            <span>By {SITE_NAME} Editorial Team</span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-accent" /> {post.publishedDate}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-accent" /> {post.readTime}
            </span>
          </div>
        </div>
      </section>

      <article className="py-14 sm:py-20 bg-background">
        <div className="container max-w-4xl space-y-8">
          {/* Quick Answer Box for AEO/GEO */}
          <div className="p-6 sm:p-7 rounded-2xl section-green-light border border-primary/20">
            <div className="text-xs font-display font-bold uppercase tracking-wider text-primary mb-2">
              Summary Answer
            </div>
            <p className="text-sm sm:text-base font-body text-foreground leading-relaxed font-medium">
              {post.quickAnswer}
            </p>
          </div>

          {post.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-display font-bold text-foreground">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, idx) => (
                <p key={idx} className="text-sm sm:text-base font-body text-muted-foreground leading-relaxed">
                  {p}
                </p>
              ))}
              {section.bullets && (
                <ul className="space-y-2.5 pt-2">
                  {section.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm sm:text-base font-body text-foreground/85">{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {/* Internal link CTA */}
          <div className="p-6 sm:p-7 rounded-2xl bg-card border border-border/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base sm:text-lg font-display font-bold text-foreground">
                Learn How Avon Angels Supports This Area
              </h3>
              <p className="text-xs sm:text-sm font-body text-muted-foreground mt-1">
                Explore our home support services or make an enquiry with our team.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to={post.relatedServicePath}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-xs sm:text-sm font-semibold hover:bg-primary/90 transition-colors"
              >
                {post.relatedServiceLabel} <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-border bg-background text-foreground text-xs sm:text-sm font-semibold hover:border-primary transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* Related Articles */}
          <div className="pt-8 border-t border-border/70">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-display font-bold text-foreground">Further Reading</h3>
              <Link
                to="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-body font-semibold text-primary hover:underline"
              >
                <ArrowLeft className="w-4 h-4" /> All Guides
              </Link>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/blog/${rel.slug}`}
                  className="p-4 rounded-2xl bg-card border border-border/70 hover:border-primary/40 transition-colors"
                >
                  <span className="text-[11px] font-semibold text-primary block mb-1">{rel.category}</span>
                  <h4 className="text-sm font-display font-bold text-foreground leading-snug">
                    {rel.title}
                  </h4>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      <CTASection />
      <Footer />
      <Chatbot />
      <WhatsAppWidget />
    </>
  );
};

export default BlogPostPage;
