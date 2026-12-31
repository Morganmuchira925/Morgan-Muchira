import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { StarBackground } from "@/components/StarBackground";

export const NotFound = () => {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center px-4 relative overflow-hidden">
      <StarBackground />
      <div className="relative z-10 text-center max-w-md space-y-6">
        <p className="text-7xl md:text-8xl font-bold text-gradient">404</p>
        <h1 className="text-2xl md:text-3xl font-semibold">Page not found</h1>
        <p className="text-muted-foreground">
          Looks like you drifted off into space. The page you're looking for
          doesn't exist or has been moved.
        </p>
        <div className="pt-2">
          <Link to="/" className="cosmic-button inline-flex items-center gap-2">
            <ArrowLeft size={16} />
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};