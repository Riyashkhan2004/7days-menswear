import { useState } from 'react';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TickerMarquee } from './components/TickerMarquee';
import { CategoriesGrid } from './components/CategoriesGrid';
import { FeaturedProducts } from './components/FeaturedProducts';
import { QuickViewModal } from './components/QuickViewModal';
import { CartDrawer } from './components/CartDrawer';
import { BrandStory } from './components/BrandStory';
import { LookbookGallery } from './components/LookbookGallery';
import { Testimonials } from './components/Testimonials';
import { NewsletterWhatsApp } from './components/NewsletterWhatsApp';
import { StoreLocatorContact } from './components/StoreLocatorContact';
import { Footer } from './components/Footer';

import type { Product, CartItem } from './types';

export function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Add to cart handler
  const handleAddToCart = (product: Product, size: string, color: string, quantity = 1) => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedSize === size && item.selectedColor === color
      );
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += quantity;
        return updated;
      }
      return [...prev, { product, selectedSize: size, selectedColor: color, quantity }];
    });
  };

  const handleUpdateQuantity = (index: number, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(index);
      return;
    }
    setCartItems((prev) => {
      const updated = [...prev];
      updated[index].quantity = newQty;
      return updated;
    });
  };

  const handleRemoveItem = (index: number) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleCategorySelectFromGrid = (catId: string) => {
    setSelectedCategory(catId);
    const targetEl = document.querySelector('#products');
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleHeroShopClick = () => {
    const targetEl = document.querySelector('#products');
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-[#c0392b] selection:text-white font-['Inter',sans-serif] relative">
      {/* Custom Desktop Cursor */}
      <CustomCursor />

      {/* Preloader */}
      {isLoading ? (
        <Preloader onComplete={() => setIsLoading(false)} />
      ) : (
        <>
          {/* Sticky Header Navbar */}
          <Navbar
            cartCount={totalCartCount}
            onOpenCart={() => setIsCartOpen(true)}
          />

          {/* Hero Section */}
          <Hero onShopClick={handleHeroShopClick} />

          {/* Infinite Marquee Ticker */}
          <TickerMarquee />

          {/* Categories Grid */}
          <CategoriesGrid onSelectCategory={handleCategorySelectFromGrid} />

          {/* Featured Products */}
          <FeaturedProducts
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            onQuickView={(prod) => setQuickViewProduct(prod)}
            onAddToCart={handleAddToCart}
          />

          {/* Brand Story / About */}
          <BrandStory />

          {/* Lookbook Gallery & Lightbox */}
          <LookbookGallery />

          {/* Patron Testimonials */}
          <Testimonials />

          {/* Newsletter & WhatsApp CTA */}
          <NewsletterWhatsApp />

          {/* Store Locator & Contact Form */}
          <StoreLocatorContact />

          {/* Footer */}
          <Footer />

          {/* Quick View Modal */}
          <QuickViewModal
            product={quickViewProduct}
            onClose={() => setQuickViewProduct(null)}
            onAddToCart={handleAddToCart}
          />

          {/* Shopping Cart Drawer */}
          <CartDrawer
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            items={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={() => setCartItems([])}
          />
        </>
      )}
    </div>
  );
}

export default App;
