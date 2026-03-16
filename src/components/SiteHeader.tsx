import { Link } from "react-router-dom";

const SiteHeader = () => {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md shadow-outline bg-background/80">
      <div className="container flex h-14 items-center">
        <Link to="/" className="font-display text-sm font-bold tracking-compressed text-foreground hover:text-primary transition-colors duration-200">
          LIMITS
        </Link>
        <span className="ml-3 font-mono text-xs text-muted-foreground">
          Field Guide to Extreme Sports
        </span>
      </div>
    </header>
  );
};

export default SiteHeader;
