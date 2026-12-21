import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PageId, Product, CartItem, WishlistItem } from './types';
import { products } from './data/products';

// Import our modular pages/views
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import HomeView from './components/HomeView';
import ShopView from './components/ShopView';
import ProductDetailView from './components/ProductDetailView';
import AboutView from './components/AboutView';
import ContactView from './components/ContactView';
import FaqView from './components/FaqView';
import PoliciesView from './components/PoliciesView';
import CartView from './components/CartView';
import CheckoutView from './components/CheckoutView';
import OrderTrackingView from './components/OrderTrackingView';
import ThankYouView from './components/ThankYouView';
import AdminOrdersView from './components/AdminOrdersView';
import NotFoundView from './components/NotFoundView';
import WishlistView from './components/WishlistView';
import ScentFinderView from './components/ScentFinderView';
import GuidesView from './components/GuidesView';
import GuideDetailView from './components/GuideDetailView';
import { trackPageView } from './analytics';

export default function App() {
  // Only live products are shown in the storefront; hidden ones are "coming soon"
  const visibleProducts = products.filter(p => !p.isHidden);

  // Navigation State
  const [activePage, setActivePage] = useState<PageId>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  
  // Filtering & Search states transferred to Shop
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCollection, setSelectedCollection] = useState<'men' | 'women' | 'unisex' | null>(null);

  // Cart & Wishlist State (loaded from localStorage on mount)
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  
  // Checkout & Coupon context state
  const [appliedCouponCode, setAppliedCouponCode] = useState<string | null>(null);
  const [giftWrap, setGiftWrap] = useState<boolean>(false);
  const [discountAmount, setDiscountAmount] = useState<number>(0);
  
  // Order tracking persistence state
  const [trackingReference, setTrackingReference] = useState<string>('');
  const [savedOrderDetails, setSavedOrderDetails] = useState<any | null>(null);

  // Recently Viewed Scent Items state
  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>([]);

  // Initialize storage items
  useEffect(() => {
    try {
      const storedCart = localStorage.getItem('zarbadshah_cart');
      const storedWish = localStorage.getItem('zarbadshah_wishlist');
      const storedRecent = localStorage.getItem('zarbadshah_recent');

      if (storedCart) {
        const parsed: CartItem[] = JSON.parse(storedCart);
        // Refresh product references to guarantee fresh image paths
        const refreshedCart = parsed.map(item => {
          const fresh = products.find(p => p.id === item.product.id);
          return fresh ? { ...item, product: fresh } : item;
        });
        setCartItems(refreshedCart);
      }
      if (storedWish) setWishlistIds(JSON.parse(storedWish));
      
      if (storedRecent) {
        const ids: string[] = JSON.parse(storedRecent);
        const mapped = ids
          .map(id => products.find(p => p.id === id))
          .filter((p): p is Product => !!p);
        setRecentlyViewed(mapped);
      }
    } catch (e) {
      console.error('Failed to load local storage configurations', e);
    }
  }, []);

  // Sync states to storage on edits
  const saveCartToStorage = (updatedCart: CartItem[]) => {
    localStorage.setItem('zarbadshah_cart', JSON.stringify(updatedCart));
  };

  const saveWishlistToStorage = (updatedWish: string[]) => {
    localStorage.setItem('zarbadshah_wishlist', JSON.stringify(updatedWish));
  };

  // Clean URL routing (checklist item 26): /product/majnu, /cart, /checkout ...
  const [guideSlug, setGuideSlug] = useState<string | null>(null);
  const pageToPath = (page: PageId): string => {
    switch (page) {
      case 'home': return '/';
      case 'shop': return '/shop';
      case 'men': return '/shop/men';
      case 'women': return '/shop/women';
      case 'unisex': return '/shop/unisex';
      case 'about': return '/about';
      case 'contact': return '/contact';
      case 'faqs': return '/faqs';
      case 'policies': return '/policies';
      case 'wishlist': return '/wishlist';
      case 'cart': return '/cart';
      case 'thank-you': return '/thank-you';
      case 'admin-orders': return '/admin-orders';
      case 'checkout': return '/checkout';
      case 'order-tracking': return '/track-order';
      case 'scent-finder': return '/scent-finder';
      case 'guides': return '/guides';
      default: return '/';
    }
  };

  const applyPathRoute = () => {
    const path = window.location.pathname.replace(/\/+$/, '') || '/';
    const parts = path.split('/').filter(Boolean);
    const [segment, param] = parts;
    setGuideSlug(null);
    if (segment === 'product' && param) {
      const match = visibleProducts.find(p => p.id === param);
      if (match) {
        setSelectedProductId(match.id);
        setActivePage('product-detail');
        return;
      }
      setActivePage('not-found');
      return;
    }
    if (segment === 'guides' && param) {
      setGuideSlug(param);
      setActivePage('guide-detail');
      return;
    }
    if (segment === 'shop') {
      if (param === 'men' || param === 'women' || param === 'unisex') {
        setSelectedCollection(param);
      } else if (!param) {
        setSelectedCollection(null);
      } else {
        setActivePage('not-found');
        return;
      }
      setSelectedProductId(null);
      setActivePage('shop');
      return;
    }
    const pageMap: Record<string, PageId> = {
      '': 'home',
      about: 'about',
      contact: 'contact',
      faqs: 'faqs',
      policies: 'policies',
      wishlist: 'wishlist',
      cart: 'cart',
      checkout: 'checkout',
      'track-order': 'order-tracking',
      'thank-you': 'thank-you',
      'admin-orders': 'admin-orders',
      'scent-finder': 'scent-finder',
      guides: 'guides'
    };
    if (segment === undefined || pageMap[segment]) {
      setSelectedProductId(null);
      setSelectedCollection(null);
      setActivePage(pageMap[segment || '']);
    } else {
      setActivePage('not-found');
    }
  };

  useEffect(() => {
    // Legacy hash links (#/product/majnu) redirect to clean URLs
    if (window.location.hash.startsWith('#/')) {
      const clean = window.location.hash.replace(/^#/, '');
      window.history.replaceState(null, '', clean === '/' ? '/' : clean);
    }
    applyPathRoute();
    window.addEventListener('popstate', applyPathRoute);
    return () => window.removeEventListener('popstate', applyPathRoute);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Page titles + analytics on route change
  useEffect(() => {
    const titles: Partial<Record<PageId, string>> = {
      home: 'Zarbadshah Perfumes | Royal Luxury Fragrances',
      shop: 'Shop Perfumes | Zarbadshah',
      about: 'About Us | Zarbadshah',
      contact: 'Contact | Zarbadshah',
      faqs: 'FAQs | Zarbadshah',
      policies: 'Shipping, Returns & Privacy | Zarbadshah',
      cart: 'Your Cart | Zarbadshah',
      checkout: 'Checkout | Zarbadshah',
      wishlist: 'Wishlist | Zarbadshah',
      'order-tracking': 'Track Your Order | Zarbadshah',
      'scent-finder': 'Scent Finder Quiz | Zarbadshah',
      guides: 'Perfume Guides | Zarbadshah',
      'not-found': 'Page Not Found | Zarbadshah'
    };
    const prod = visibleProducts.find(p => p.id === selectedProductId);
    document.title = activePage === 'product-detail' && prod
      ? `${prod.name} Perfume — ${prod.sizes[0]} | Zarbadshah`
      : (titles[activePage] || 'Zarbadshah Perfumes');
    trackPageView(window.location.pathname);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activePage, selectedProductId, guideSlug]);

  // Always start a new page from the top
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activePage, selectedProductId]);

  // Navigating routing helper
  const handleNavigate = (page: PageId) => {
    const targetPath = pageToPath(page);
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    // Reset secondary filters unless clicking collection links
    if (page === 'men' || page === 'women' || page === 'unisex') {
      setSelectedCollection(page);
      setActivePage('shop');
    } else {
      setSelectedCollection(null);
      setSearchQuery('');
      setActivePage(page);
    }
    setSelectedProductId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handling click on a specific product
  const handleSelectProduct = (productId: string) => {
    if (productId) {
      window.history.pushState(null, '', `/product/${productId}`);
      setSelectedProductId(productId);
      setActivePage('product-detail');
    } else {
      window.history.pushState(null, '', '/shop');
      setSelectedProductId(null);
      setActivePage('shop');
    }
  };

  const handleOpenGuide = (slug: string) => {
    window.history.pushState(null, '', `/guides/${slug}`);
    setGuideSlug(slug);
    setActivePage('guide-detail');
  };

  // Wishlist actions
  const handleToggleWishlist = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    let updated: string[];
    if (wishlistIds.includes(product.id)) {
      updated = wishlistIds.filter(id => id !== product.id);
    } else {
      updated = [...wishlistIds, product.id];
    }
    setWishlistIds(updated);
    saveWishlistToStorage(updated);
  };

  const handleRemoveFromWishlist = (product: Product) => {
    const updated = wishlistIds.filter(id => id !== product.id);
    setWishlistIds(updated);
    saveWishlistToStorage(updated);
  };

  // Cart actions
  const handleAddToCart = (product: Product, selectedSize: string, quantity: number, e: React.MouseEvent) => {
    e.stopPropagation();
    
    setCartItems(prev => {
      const existingIdx = prev.findIndex(
        item => item.product.id === product.id && item.selectedSize === selectedSize
      );

      let updated: CartItem[];
      if (existingIdx > -1) {
        updated = [...prev];
        updated[existingIdx].quantity += quantity;
      } else {
        updated = [...prev, { product, selectedSize, quantity }];
      }

      saveCartToStorage(updated);
      return updated;
    });

    // Navigate to Cart immediately to review purchase
    window.history.pushState(null, '', '/cart');
    setActivePage('cart');
  };

  const handleBuyNow = (product: Product, selectedSize: string, e: React.MouseEvent) => {
    e.stopPropagation();
    
    // Add to cart first
    setCartItems(prev => {
      const existingIdx = prev.findIndex(
        item => item.product.id === product.id && item.selectedSize === selectedSize
      );

      let updated: CartItem[];
      if (existingIdx > -1) {
        updated = [...prev];
        updated[existingIdx].quantity = Math.max(updated[existingIdx].quantity, 1);
      } else {
        updated = [...prev, { product, selectedSize, quantity: 1 }];
      }

      saveCartToStorage(updated);
      return updated;
    });

    // Navigate directly to checkout
    window.history.pushState(null, '', '/checkout');
    setActivePage('checkout');
  };

  const handleUpdateCartQuantity = (product: Product, size: string, quantity: number) => {
    if (quantity < 1) {
      handleRemoveFromCart(product, size);
      return;
    }

    setCartItems(prev => {
      const updated = prev.map(item => {
        if (item.product.id === product.id && item.selectedSize === size) {
          return { ...item, quantity };
        }
        return item;
      });
      saveCartToStorage(updated);
      return updated;
    });
  };

  const handleRemoveFromCart = (product: Product, size: string) => {
    setCartItems(prev => {
      const updated = prev.filter(
        item => !(item.product.id === product.id && item.selectedSize === size)
      );
      saveCartToStorage(updated);
      return updated;
    });
  };

  const handleClearCart = () => {
    setCartItems([]);
    saveCartToStorage([]);
    setAppliedCouponCode(null);
    setDiscountAmount(0);
  };

  // Coupon handling from Cart to Checkout
  const handleCheckoutTrigger = (couponCode: string | null, discountVal: number) => {
    setAppliedCouponCode(couponCode);
    setDiscountAmount(discountVal);
    window.history.pushState(null, '', '/checkout');
    setActivePage('checkout');
  };

  // Order tracking setups on successful checkout submission
  const handleSetOrderTrackingReference = (orderRef: string, orderDetails: any) => {
    setTrackingReference(orderRef);
    setSavedOrderDetails(orderDetails);
  };

  // Registering recently viewed items
  const handleAddRecentlyViewed = (product: Product) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(p => p.id !== product.id);
      const updated = [product, ...filtered].slice(0, 8); // Store last 8 items
      
      const ids = updated.map(p => p.id);
      localStorage.setItem('zarbadshah_recent', JSON.stringify(ids));
      return updated;
    });
  };

  const handleNavbarSearch = (query: string) => {
    setSearchQuery(query);
    setSelectedCollection(null);
    window.history.pushState(null, '', '/shop');
    setActivePage('shop');
  };

  // Map product IDs to full WishlistItem representation
  const wishlistItems: WishlistItem[] = wishlistIds
    .map(id => products.find(p => p.id === id))
    .filter((p): p is Product => !!p)
    .map(product => ({ product }));

  // Dynamic route dispatcher
  const renderActiveView = () => {
    switch (activePage) {
      case 'home':
        return (
          <HomeView
            products={visibleProducts}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={(prod, sz, ev) => handleAddToCart(prod, sz, 1, ev)}
            onBuyNow={handleBuyNow}
            onNavigate={handleNavigate}
            onSelectProduct={handleSelectProduct}
          />
        );
      case 'shop':
        return (
          <ShopView
            products={visibleProducts}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={(prod, sz, ev) => handleAddToCart(prod, sz, 1, ev)}
            onBuyNow={handleBuyNow}
            onSelectProduct={handleSelectProduct}
            initialCollection={selectedCollection}
            initialSearchQuery={searchQuery}
            onNavigate={handleNavigate}
          />
        );
      case 'product-detail':
        const matchedProduct = visibleProducts.find(p => p.id === selectedProductId) || visibleProducts[0];
        return (
          <ProductDetailView
            product={matchedProduct}
            allProducts={visibleProducts}
            wishlistIds={wishlistIds}
            recentlyViewed={recentlyViewed}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onBuyNow={handleBuyNow}
            onSelectProduct={handleSelectProduct}
            onAddRecentlyViewed={handleAddRecentlyViewed}
          />
        );
      case 'about':
        return <AboutView onNavigate={handleNavigate} />;
      case 'contact':
        return <ContactView />;
      case 'faqs':
        return <FaqView />;
      case 'policies':
        return <PoliciesView onNavigate={handleNavigate} />;
      case 'wishlist':
        return (
          <WishlistView
            wishlistItems={wishlistItems}
            onRemoveFromWishlist={handleRemoveFromWishlist}
            onAddToCart={handleAddToCart}
            onNavigate={handleNavigate}
            onSelectProduct={handleSelectProduct}
          />
        );
      case 'cart':
        return (
          <CartView
            cartItems={cartItems}
            wishlistItems={wishlistItems}
            onUpdateCartQuantity={handleUpdateCartQuantity}
            onRemoveFromCart={handleRemoveFromCart}
            onRemoveFromWishlist={handleRemoveFromWishlist}
            onAddToCart={handleAddToCart}
            onNavigate={handleNavigate}
            onSelectProduct={handleSelectProduct}
            onCheckoutTrigger={handleCheckoutTrigger}
            giftWrap={giftWrap}
            onGiftWrapChange={setGiftWrap}
          />
        );
      case 'checkout':
        return (
          <CheckoutView
            cartItems={cartItems}
            appliedCouponCode={appliedCouponCode}
            discountAmount={discountAmount}
            giftWrap={giftWrap}
            onClearCart={handleClearCart}
            onNavigate={handleNavigate}
            onSetOrderTrackingReference={handleSetOrderTrackingReference}
          />
        );
      case 'order-tracking':
        return (
          <OrderTrackingView
            initialOrderRef={trackingReference}
            savedOrderDetails={savedOrderDetails}
          />
        );
      case 'thank-you':
        return (
          <ThankYouView
            order={savedOrderDetails}
            onNavigate={handleNavigate}
          />
        );
      case 'admin-orders':
        return <AdminOrdersView />;
      case 'scent-finder':
        return <ScentFinderView products={visibleProducts} onSelectProduct={handleSelectProduct} />;
      case 'guides':
        return <GuidesView onOpenGuide={handleOpenGuide} />;
      case 'guide-detail':
        return <GuideDetailView slug={guideSlug || ''} onNavigate={handleNavigate} onSelectProduct={handleSelectProduct} onOpenGuide={handleOpenGuide} />;
      case 'not-found':
        return <NotFoundView onNavigate={handleNavigate} />;
      default:
        return <NotFoundView onNavigate={handleNavigate} />;
    }
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-black flex flex-col font-sans selection:bg-gold-500/30 selection:text-white" id="zarbadshah-application-shell">
      
      {/* Premium Translucent Header */}
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        cartCount={totalCartCount}
        wishlistCount={wishlistIds.length}
        onSearch={handleNavbarSearch}
        onSelectProduct={handleSelectProduct}
      />

      {/* Main Screen Content with micro fade animations on route shifts */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage + (selectedProductId || '')}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            id="scent-main-stage"
          >
            {renderActiveView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Persistent floating WhatsApp chat trigger */}
      <WhatsAppButton />

      {/* Scent Footer information panel */}
      <Footer onNavigate={handleNavigate} />

    </div>
  );
}
