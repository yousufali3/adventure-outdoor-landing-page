import { useState } from "react";
import { Search, Menu, X, Compass } from "lucide-react";

export default function Header({ activeTab, setActiveTab }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = ["Adventure", "About", "Blogs", "Book Now"];

  const handleTabClick = (item) => {
    setActiveTab(item);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-4 py-3 md:px-12 md:py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 rounded-2xl bg-white/85 backdrop-blur-md border border-adv-ink/10 shadow-sm px-4 py-2.5 md:px-6">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div
            onClick={() => handleTabClick("Adventure")}
            className="w-10 h-10 flex items-center justify-center rounded-xl border border-adv-gold/30 bg-adv-gold/10 cursor-pointer hover:bg-adv-gold/20 transition-colors"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-6 h-6 text-adv-gold"
            >
              <path d="M4 18a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4" />
              <path d="M20 6a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4" />
              <path d="M4 12h16" />
            </svg>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative flex-1 max-w-xs md:max-w-md mx-2 sm:mx-4">
          <div className="relative flex items-center bg-adv-muted rounded-full border border-adv-ink/10 px-3 sm:px-4 py-1.5 transition-all focus-within:border-adv-gold/50 focus-within:ring-2 focus-within:ring-adv-gold/20">
            <Search className="w-4 h-4 text-adv-ink-muted mr-2 shrink-0" />
            <input
              type="text"
              placeholder="Search destinations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-adv-ink text-xs sm:text-sm outline-none placeholder-adv-ink-muted w-full"
            />
          </div>
        </div>

        {/* Navigation & Actions */}
        <div className="flex items-center gap-2 sm:gap-4">
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium">
            {navItems.map((item) => {
              const isActive = activeTab === item;
              return (
                <button
                  key={item}
                  onClick={() => handleTabClick(item)}
                  className={`relative py-1 cursor-pointer transition-all duration-300 ${
                    isActive
                      ? "text-adv-gold"
                      : "text-adv-ink-muted hover:text-adv-ink"
                  }`}
                >
                  {item}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-adv-gold rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          <button className="hidden sm:inline-block px-5 py-1.5 rounded-full bg-adv-gold text-white text-sm font-medium hover:bg-adv-gold-light transition-all duration-300 cursor-pointer shadow-sm">
            Login
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden w-10 h-10 rounded-xl border border-adv-ink/10 bg-adv-muted hover:bg-adv-pine text-adv-ink flex items-center justify-center cursor-pointer transition-colors"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="absolute top-[76px] left-4 right-4 z-50 bg-adv-card backdrop-blur-xl border border-adv-ink/10 rounded-2xl p-6 shadow-xl animate-fade-in lg:hidden">
          <div className="flex flex-col gap-4">
            <span className="text-[10px] font-mono text-adv-gold uppercase tracking-[0.2em] border-b border-adv-ink/10 pb-2">
              Navigation
            </span>
            {navItems.map((item) => {
              const isActive = activeTab === item;
              return (
                <button
                  key={item}
                  onClick={() => handleTabClick(item)}
                  className={`text-left py-2 px-3 rounded-xl font-display text-sm font-bold uppercase tracking-wider transition-all pointer-events-auto cursor-pointer flex items-center justify-between ${
                    isActive
                      ? "text-adv-gold bg-adv-gold/10 border border-adv-gold/20"
                      : "text-adv-ink-muted hover:text-adv-ink hover:bg-adv-muted border border-transparent"
                  }`}
                >
                  <span>{item}</span>
                  {isActive && <Compass className="w-4 h-4 text-adv-gold animate-spin-slow" />}
                </button>
              );
            })}
            <div className="border-t border-adv-ink/10 pt-4 mt-2">
              <button className="w-full py-2.5 rounded-xl bg-adv-amber hover:bg-adv-amber-light text-white font-display font-bold text-xs tracking-wider uppercase transition-all text-center cursor-pointer">
                Login / Register
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
