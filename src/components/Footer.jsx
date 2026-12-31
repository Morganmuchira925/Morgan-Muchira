import { ArrowUp } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="py-8 px-4 bg-card relative border-t border-border flex flex-col justify-center items-center gap-4">
      <p className="text-sm text-muted-foreground text-center">
        &copy; {new Date().getFullYear()} Morgan Muchira. All rights reserved.
      </p>
      <a
        href="#hero"
        aria-label="Back to top"
        className="p-2.5 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-colors"
      >
        <ArrowUp size={20} />
      </a>
    </footer>
  );
};