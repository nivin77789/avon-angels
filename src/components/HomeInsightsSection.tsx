import { Link } from "react-router-dom";
import { MapPin, BookOpen, ArrowRight } from "lucide-react";
import { areaLocations } from "@/data/areas";
import { blogPosts } from "@/data/blogPosts";

const HomeInsightsSection = () => {
  return (
    <section className="py-16 sm:py-24 bg-card border-t border-border/60">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          {/* Local Coverage Links */}
          <div className="p-7 sm:p-9 rounded-3xl bg-background border border-border/70">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-body font-semibold mb-4">
              <MapPin className="w-3.5 h-3.5" /> Designated Warwickshire Service Areas
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground mb-3">
              Where We Intend to <span className="text-gradient">Operate</span>
            </h2>
            <p className="text-sm sm:text-base font-body text-muted-foreground leading-relaxed mb-6">
              Explore local information on our proposed domiciliary care services across Stratford-upon-Avon and surrounding Warwickshire communities.
            </p>
            <div className="flex flex-wrap gap-2.5 mb-6">
              {areaLocations.map((area) => (
                <Link
                  key={area.slug}
                  to={`/areas/${area.slug}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-card border border-border hover:border-primary hover:text-primary text-xs sm:text-sm font-body font-medium transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 text-primary" />
                  {area.name}
                </Link>
              ))}
            </div>
            <Link
              to="/areas"
              className="inline-flex items-center gap-1.5 text-sm font-body font-semibold text-primary hover:underline"
            >
              View All Areas We Cover <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Featured Care Guides */}
          <div className="p-7 sm:p-9 rounded-3xl bg-background border border-border/70">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-body font-semibold mb-4">
              <BookOpen className="w-3.5 h-3.5" /> Home Care Advice & Guidance
            </div>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground mb-3">
              Helpful Guides for <span className="text-gradient">Adults & Families</span>
            </h2>
            <p className="text-sm sm:text-base font-body text-muted-foreground leading-relaxed mb-5">
              Clear, factual answers covering person-centred support, dementia companionship at home, mental health wellbeing and independent living.
            </p>
            <div className="space-y-3 mb-6">
              {blogPosts.slice(0, 3).map((post) => (
                <Link
                  key={post.slug}
                  to={`/blog/${post.slug}`}
                  className="block p-3.5 rounded-2xl bg-card border border-border/60 hover:border-primary/40 transition-all group"
                >
                  <span className="text-[11px] font-body font-semibold text-primary block mb-0.5">
                    {post.category}
                  </span>
                  <span className="text-sm font-display font-semibold text-foreground group-hover:text-primary transition-colors">
                    {post.title}
                  </span>
                </Link>
              ))}
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-body font-semibold text-primary hover:underline"
            >
              Read All Care Advice Articles <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeInsightsSection;
