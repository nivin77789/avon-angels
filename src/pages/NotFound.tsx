import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import SEOHead from "@/components/SEOHead";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted px-4">
      <SEOHead
        title="Page Not Found (404) | Avon Angels Home Care"
        description="The requested page could not be found."
        path={location.pathname || "/404"}
        robots="noindex, nofollow"
      />
      <div className="text-center max-w-md">
        <h1 className="mb-3 text-5xl font-display font-bold text-foreground">404</h1>
        <p className="mb-6 text-lg font-body text-muted-foreground">
          Sorry, the page you are looking for could not be found.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
          >
            Return to Home
          </Link>
          <Link
            to="/services"
            className="px-5 py-2.5 rounded-full border border-border bg-card text-foreground text-sm font-semibold hover:border-primary transition-colors"
          >
            Our Services
          </Link>
          <Link
            to="/contact"
            className="px-5 py-2.5 rounded-full border border-border bg-card text-foreground text-sm font-semibold hover:border-primary transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
