import { useState } from "react";
import Header from "@/components/Header";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import ScrollProgress from "@/components/ScrollProgress";
import SEOHead from "@/components/SEOHead";
import { blogPosts, blogCategories, type BlogCategory } from "@/data/blogPosts";
import { ORG_ID, SITE_URL } from "@/data/siteConfig";
import { BookOpen, ArrowRight, Clock, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

const BlogPage = () => {
  const [selectedCategory, setSelectedCategory] = useState<"All" | BlogCategory>("All");

  const filteredPosts =
    selectedCategory === "All"
      ? blogPosts
      : blogPosts.filter((post) => post.category === selectedCategory);

  const blogSchema = {
    "@type": "Blog",
    "@id": `${SITE_URL}/blog#blog`,
    name: "Avon Angels Home Care Advice & Guidance",
    url: `${SITE_URL}/blog`,
    publisher: { "@id": ORG_ID },
    inLanguage: "en-GB",
    description:
      "Informational guides and advice on dementia support, elderly care, mental health support, independent living and choosing a home care provider.",
  };

  return (
    <>
      <SEOHead
        title="Home Care Advice & Guides | Avon Angels Home Care"
        description="Read practical, factual articles from Avon Angels Home Care covering dementia companionship, elderly wellbeing, mental health routines, meal preparation and independent living."
        path="/blog"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Care Advice & Guides", path: "/blog" },
        ]}
        schema={blogSchema}
      />
      <ScrollProgress />
      <Header />

      <PageHero
        badge="Home Care Advice & Guidance"
        title="Informational Guides for"
        highlight="Adults & Families"
        description="Clear, practical reading covering dementia care, mental health support, elderly wellbeing, independent living and what to look for when choosing home support."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Care Advice" },
        ]}
        primaryCtaText="Explore Proposed Services"
        primaryCtaLink="/services"
        secondaryCtaText="Contact Us"
        secondaryCtaLink="/contact"
      />

      <section className="py-16 sm:py-24 bg-background">
        <div className="container">
          {/* Category Filter */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            <button
              onClick={() => setSelectedCategory("All")}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-body font-semibold transition-all ${
                selectedCategory === "All"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-card border border-border text-foreground/75 hover:border-primary/40"
              }`}
            >
              All Topics ({blogPosts.length})
            </button>
            {blogCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-body font-semibold transition-all ${
                  selectedCategory === cat
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-card border border-border text-foreground/75 hover:border-primary/40"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Articles Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredPosts.map((post) => (
              <article
                key={post.slug}
                className="p-6 sm:p-7 rounded-3xl bg-card border border-border/70 hover:border-primary/40 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-body font-semibold px-3 py-1 rounded-full bg-primary/10 text-primary">
                      <BookOpen className="w-3 h-3" /> {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-body text-muted-foreground">
                      <Clock className="w-3.5 h-3.5" /> {post.readTime}
                    </span>
                  </div>

                  <h2 className="text-lg sm:text-xl font-display font-bold text-foreground mb-3 leading-snug group-hover:text-primary transition-colors">
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>

                  <p className="text-sm font-body text-muted-foreground leading-relaxed mb-5">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-border/50 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-body text-muted-foreground">
                    <Calendar className="w-3.5 h-3.5" /> {post.publishedDate}
                  </span>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 text-xs sm:text-sm font-body font-semibold text-primary hover:underline"
                  >
                    Read Guide <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
      <Chatbot />
      <WhatsAppWidget />
    </>
  );
};

export default BlogPage;
