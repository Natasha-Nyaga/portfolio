const Footer = () => {
  return (
    <footer className="border-t border-primary/10 py-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground font-mono">
          <p>
            <span className="text-primary">&gt;</span> designed & built with precision
          </p>
          <p>
            © {new Date().getFullYear()} <span className="text-primary">_wacukanyaga</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
