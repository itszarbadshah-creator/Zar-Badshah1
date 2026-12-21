import React, { useState } from 'react';
import { Menu, X, ShoppingCart, Heart, Search, Download } from 'lucide-react';
import { PageId } from '../types';
import { products, coupons, formatPKR } from '../data/products';
import { downloadHtmlCatalog } from '../utils/htmlExporter';
import Logo from './Logo';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  cartCount: number;
  wishlistCount: number;
  onSearch: (query: string) => void;
  onSelectProduct: (id: string) => void;
}

export default function Navbar({
  activePage,
  onNavigate,
  cartCount,
  wishlistCount,
  onSearch,
  onSelectProduct
}: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'Shop' },
    { id: 'scent-finder', label: 'Scent Finder' },
    { id: 'guides', label: 'Guides' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact' }
  ] as const;

  const visible = products.filter(p => !p.isHidden);
  const q = searchQuery.trim().toLowerCase();
  // Name matches win: searching "dream" shows Dream only, not every product mentioning the word
  const nameMatches = q ? visible.filter(p => p.name.toLowerCase().includes(q)) : [];
  const results = !q ? [] : nameMatches.length > 0 ? nameMatches : visible.filter(p =>
    p.shortDescription.toLowerCase().includes(q) ||
    p.collection.includes(q) ||
    [...p.notes.top, ...p.notes.heart, ...p.notes.base].some(n => n.toLowerCase().includes(q))
  );

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (q) {
      onSearch(searchQuery.trim());
      setIsSearchOpen(false);
    }
  };

  const handleLinkClick = (pageId: PageId) => {
    onNavigate(pageId);
    setIsMobileMenuOpen(false);
    setIsSearchOpen(false);
  };

  const openProduct = (id: string) => {
    setIsSearchOpen(false);
    setSearchQuery('');
    onSelectProduct(id);
  };

  return (
    <header className="sticky top-0 z-40 w-full" id="main-header">
      <div className="bg-gradient-to-r from-plum-800 via-plum-600 to-plum-800 text-gold-200 text-center py-2 px-4 border-b border-gold-400/30" id="announcement-bar">
        <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em]">
          ⚜ The Royal Trio Is Live — Majnu · Laila · Dream ⚜
          <span className="hidden sm:inline"> &nbsp;|&nbsp; Free Delivery Across Pakistan</span>
        </p>
      </div>
      <nav className="w-full bg-black/95 backdrop-blur-md border-b-2 border-gold-400/50 shadow-[0_1px_0_rgba(212,175,55,0.25),0_10px_40px_rgba(0,0,0,0.8)]" id="main-navigation-bar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-24">
            <div className="flex md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-300 hover:text-gold-400 p-3 min-w-[44px] min-h-[44px] focus:outline-none cursor-pointer"
                aria-label="Toggle navigation menu"
                id="mobile-menu-trigger"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

            <div className="flex-1 md:flex-none flex justify-center md:justify-start items-center cursor-pointer" onClick={() => handleLinkClick('home')}>
              <Logo variant="horizontal" size="sm" glow={true} className="hover:scale-105 transition-all duration-300" />
            </div>

            <div className="hidden md:flex space-x-1 lg:space-x-3">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`nav-gold-link relative px-3 py-3 min-h-[44px] whitespace-nowrap text-sm font-semibold tracking-[0.15em] uppercase transition-all duration-200 cursor-pointer ${
                    activePage === link.id ? 'text-gold-300' : 'text-gray-200 hover:text-gold-300'
                  }`}
                  id={`nav-link-${link.id}`}
                >
                  {link.label}
                  {activePage === link.id && <span className="absolute bottom-1 left-3 right-3 h-[1px] bg-gold-400" />}
                </button>
              ))}
            </div>

            <div className="flex items-center space-x-1 md:space-x-2">
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="text-gray-200 hover:text-gold-400 p-3 min-w-[44px] min-h-[44px] transition-all duration-200 cursor-pointer"
                aria-label="Search perfumes"
                id="navbar-search-btn"
              >
                <Search className="w-5 h-5" />
              </button>

              <button
                onClick={() => downloadHtmlCatalog(products, coupons)}
                className="hidden sm:flex items-center gap-1.5 text-gray-200 hover:text-gold-400 p-3 min-h-[44px] transition-all duration-200 cursor-pointer border border-gold-500/20 hover:border-gold-500/60 rounded px-3 bg-gold-500/5"
                title="Download Royal Catalog"
                id="navbar-download-catalog-btn"
              >
                <Download className="w-4 h-4 text-gold-400" />
                <span className="hidden lg:inline text-xs font-bold uppercase tracking-wider">Catalog</span>
              </button>

              <a
                href="https://wa.me/923001211872?text=Assalamualaikum%20Zarbadshah%2C%20I%20want%20to%20order%20a%20perfume."
                target="_blank"
                rel="noopener noreferrer"
                className="hidden lg:flex items-center gap-2 px-5 py-3 min-h-[44px] whitespace-nowrap gold-gradient-bg text-black text-xs font-bold uppercase tracking-[0.2em] hover:shadow-[0_0_22px_rgba(212,175,55,0.55)] transition-all duration-300"
                id="navbar-whatsapp-order-btn"
              >
                Order Now
              </a>

              <button
                onClick={() => handleLinkClick('wishlist')}
                className="relative text-gray-200 hover:text-gold-400 p-3 min-w-[44px] min-h-[44px] transition-all duration-200 cursor-pointer"
                aria-label="View wishlist"
                id="navbar-wishlist-btn"
              >
                <Heart className={`w-5 h-5 ${activePage === 'wishlist' ? 'fill-gold-400 text-gold-400' : ''}`} />
                {wishlistCount > 0 && (
                  <span className="absolute top-1 right-1 flex items-center justify-center w-4 h-4 bg-gold-500 text-black text-[10px] font-bold rounded-full">
                    {wishlistCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => handleLinkClick('cart')}
                className="relative text-gray-200 hover:text-gold-400 p-3 min-w-[44px] min-h-[44px] transition-all duration-200 cursor-pointer"
                aria-label="View cart"
                id="navbar-cart-btn"
              >
                <ShoppingCart className={`w-5 h-5 ${activePage === 'cart' ? 'text-gold-400' : ''}`} />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 flex items-center justify-center w-4 h-4 bg-gold-500 text-black text-[10px] font-bold rounded-full">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Search bar: full width below the header row, never overlaps the menu (checklist item 6) */}
        {isSearchOpen && (
          <div className="border-t border-gold-500/20 bg-black/98" id="navbar-search-panel">
            <div className="max-w-3xl mx-auto px-4 py-4">
              <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 bg-[#150510] border border-gold-500/40 px-3">
                <Search className="w-5 h-5 text-gold-400 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Perfume dhoonden — masalan Majnu, Dream, rose..."
                  className="bg-transparent text-base text-white placeholder-gray-400 outline-none w-full py-3 font-sans"
                  autoFocus
                  aria-label="Search perfumes"
                />
                <button type="submit" className="px-4 py-2 min-h-[44px] gold-gradient-bg text-black text-sm font-bold uppercase cursor-pointer">Search</button>
                <button type="button" onClick={() => { setIsSearchOpen(false); setSearchQuery(''); }} aria-label="Search band karen" className="p-2 min-w-[44px] min-h-[44px] text-gray-300 cursor-pointer">
                  <X className="w-5 h-5" />
                </button>
              </form>
              {q && (
                <div className="mt-3">
                  {results.length > 0 ? (
                    <ul className="divide-y divide-gold-500/10 border border-gold-500/20">
                      {results.map(p => (
                        <li key={p.id}>
                          <button onClick={() => openProduct(p.id)} className="w-full flex items-center gap-3 px-3 py-3 text-left hover:bg-gold-500/10 cursor-pointer min-h-[44px]">
                            <img src={p.image} alt={`${p.name} perfume bottle`} className="w-11 h-11 object-cover bg-[#241019]" />
                            <span className="flex-1">
                              <span className="block text-white font-bold">{p.name}</span>
                              <span className="block text-gray-300 text-sm">{p.sizes[0]} · {p.collection === 'men' ? 'Men' : p.collection === 'women' ? 'Women' : 'Unisex'}</span>
                            </span>
                            <span className="text-gold-400 font-bold">{formatPKR(p.price)}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-gray-200 text-base px-1 py-2">“{searchQuery}” ke liye koi perfume nahi mila. Majnu, Laila ya Dream likh kar try karen.</p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {isMobileMenuOpen && (
          <div className="md:hidden bg-black/95 border-t border-gold-500/20" id="mobile-nav-drawer">
            <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`block w-full text-left px-4 py-3 min-h-[44px] rounded-md text-base font-medium tracking-[0.08em] uppercase cursor-pointer ${
                    activePage === link.id
                      ? 'text-gold-400 bg-gold-500/5 border-l-2 border-gold-500'
                      : 'text-gray-200 hover:text-white hover:bg-white/5'
                  }`}
                  id={`mobile-nav-link-${link.id}`}
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={() => {
                  downloadHtmlCatalog(products, coupons);
                  setIsMobileMenuOpen(false);
                }}
                className="w-full text-left px-4 py-3 min-h-[44px] rounded-md text-base font-medium tracking-[0.08em] uppercase text-gold-400 hover:bg-gold-500/5 flex items-center gap-2 border-t border-gold-500/10 mt-2 cursor-pointer"
                id="mobile-nav-link-download-catalog"
              >
                <Download className="w-4 h-4 text-gold-400" />
                <span>Download Catalog</span>
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
