import { Button } from "@/components/ui/button";
import { ShoppingBag, Heart, Truck, Shield } from "lucide-react";
import { useState } from "react";

/**
 * Thrifter Sister Co. Homepage
 * Design System: Playful Vintage Thrift Aesthetic with Gen-Z Sensibility
 * Color Palette: Light pink primary (#f5a3c7), black lettering, soft neutral accents
 * Typography: Recoleta (display), Poppins (body)
 * Layout: Product-centric, minimalist but expressive, clean with strong imagery
 */

export default function Home() {
  const [likedItems, setLikedItems] = useState<Set<number>>(new Set());

  const toggleLike = (id: number) => {
    const newLiked = new Set(likedItems);
    if (newLiked.has(id)) {
      newLiked.delete(id);
    } else {
      newLiked.add(id);
    }
    setLikedItems(newLiked);
  };

  const featuredProducts = [
    {
      id: 1,
      name: "90s Blush Slip Dress",
      price: "$32",
      condition: "Excellent",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663482099532/BASnfUckJBmVmrB73WS3PC/featured-product-1-92FN5drpwQyN8bRLeWyLo3.webp",
      era: "90s",
    },
    {
      id: 2,
      name: "Y2K Baby Tee - Sweetheart",
      price: "$18",
      condition: "Like New",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663482099532/BASnfUckJBmVmrB73WS3PC/featured-product-1-92FN5drpwQyN8bRLeWyLo3.webp",
      era: "Y2K",
    },
    {
      id: 3,
      name: "Vintage Camel Blazer",
      price: "$45",
      condition: "Excellent",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663482099532/BASnfUckJBmVmrB73WS3PC/featured-product-2-JmL3H8EhZvGt4G6yuffRud.webp",
      era: "Vintage",
    },
    {
      id: 4,
      name: "Denim Jacket - American Dream",
      price: "$38",
      condition: "Good",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663482099532/BASnfUckJBmVmrB73WS3PC/featured-product-3-cqps8Pv9fZof7T86pXFmHE.webp",
      era: "90s",
    },
  ];

  const shopDropProducts = [
    {
      id: 5,
      name: "Vintage Floral Dress",
      price: "$28",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663482099532/BASnfUckJBmVmrB73WS3PC/featured-product-1-92FN5drpwQyN8bRLeWyLo3.webp",
    },
    {
      id: 6,
      name: "Retro Cardigan",
      price: "$22",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663482099532/BASnfUckJBmVmrB73WS3PC/featured-product-2-JmL3H8EhZvGt4G6yuffRud.webp",
    },
    {
      id: 7,
      name: "Y2K Cargo Pants",
      price: "$35",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663482099532/BASnfUckJBmVmrB73WS3PC/featured-product-3-cqps8Pv9fZof7T86pXFmHE.webp",
    },
  ];

  return (
    <div className="min-h-screen bg-[#faf8f6]">
      {/* Navigation */}
      <nav className="bg-white border-b border-[#e8d5c4] sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#f5a3c7] rounded-full flex items-center justify-center">
              <span className="text-black font-display font-bold text-lg">✨</span>
            </div>
            <h1 className="text-xl font-display font-bold text-black">Thrifter Sister Co.</h1>
          </div>
          <div className="flex items-center gap-6">
            <button className="text-black hover:text-[#f5a3c7] transition-colors">Shop</button>
            <button className="text-black hover:text-[#f5a3c7] transition-colors">About</button>
            <button className="text-black hover:text-[#f5a3c7] transition-colors">
              <ShoppingBag size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative w-full h-96 md:h-[500px] overflow-hidden">
        <img
          src="https://d2xsxph8kpxj0f.cloudfront.net/310519663482099532/BASnfUckJBmVmrB73WS3PC/hero-vintage-dress-SakDTh5gBmfKoC3bdmS2YZ.webp"
          alt="Hero Banner - Latest Thrift Drop"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
          <div className="text-center text-white">
            <h2 className="text-5xl md:text-6xl font-display font-bold mb-4">Your Dream Vintage Wardrobe</h2>
            <p className="text-xl md:text-2xl mb-8">Handpicked pieces for the modern thrifter</p>
            <Button className="bg-white text-black hover:bg-[#f5a3c7] hover:text-white px-8 py-3 text-lg font-semibold transition-all">
              Shop the Latest Drop
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2 className="section-title text-center mb-12">This Week's Finds</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <div key={product.id} className="product-card group">
                <div className="relative overflow-hidden bg-gray-100 h-64">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <button
                    onClick={() => toggleLike(product.id)}
                    className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-md hover:shadow-lg transition-shadow"
                  >
                    <Heart
                      size={20}
                      className={likedItems.has(product.id) ? "fill-[#f5a3c7] text-[#f5a3c7]" : "text-gray-400"}
                    />
                  </button>
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-display font-bold text-black text-lg">{product.name}</h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{product.era} • {product.condition}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-display font-bold text-black">{product.price}</span>
                    <Button className="bg-black text-white hover:bg-[#f5a3c7] transition-colors">
                      <ShoppingBag size={18} />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shop the Drop Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="section-title text-center mb-12">90s Grunge Collection</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {shopDropProducts.map((product) => (
              <div key={product.id} className="product-card">
                <div className="relative overflow-hidden bg-gray-100 h-80">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-display font-bold text-black text-lg mb-2">{product.name}</h3>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-display font-bold text-[#f5a3c7]">{product.price}</span>
                    <Button className="bg-black text-white hover:bg-[#f5a3c7]">Quick View</Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Button className="bg-black text-white px-12 py-3 text-lg font-semibold hover:bg-[#f5a3c7] transition-colors">
              View All 90s Collection
            </Button>
          </div>
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="py-16 md:py-24 bg-[#f5a3c7]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-black mb-6">About the Hunt</h2>
              <p className="text-lg text-black mb-4">
                Welcome to Thrifter Sister Co.! I'm obsessed with finding those special pieces that make you feel like the best version of yourself. Every item in our collection is handpicked for quality, style, and that perfect vintage vibe.
              </p>
              <p className="text-lg text-black mb-6">
                From 90s slip dresses to Y2K baby tees, we curate pieces that tell a story. Sustainable fashion isn't just a trend—it's a lifestyle. Let's thrift your dream wardrobe together.
              </p>
              <Button className="bg-black text-white px-8 py-3 font-semibold hover:bg-gray-800">
                Learn More About Us
              </Button>
            </div>
            <div className="bg-white rounded-lg p-8 shadow-lg">
              <div className="text-center">
                <div className="w-32 h-32 bg-gradient-to-br from-[#f5a3c7] to-[#e8d5c4] rounded-full mx-auto mb-6 flex items-center justify-center">
                  <span className="text-5xl">👯</span>
                </div>
                <h3 className="text-2xl font-display font-bold text-black mb-2">Founder & Curator</h3>
                <p className="text-gray-600">San Diego-based vintage fashion enthusiast</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Elements Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="section-title text-center mb-12">Why Shop With Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-[#f5a3c7] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="text-black" size={32} />
              </div>
              <h3 className="text-xl font-display font-bold text-black mb-2">Fast Shipping</h3>
              <p className="text-gray-600">We ship your finds within 2-3 business days</p>
            </div>
            <div className="text-center">
              <div className="bg-[#f5a3c7] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-black" size={32} />
              </div>
              <h3 className="text-xl font-display font-bold text-black mb-2">Secure Checkout</h3>
              <p className="text-gray-600">Safe and secure payment processing</p>
            </div>
            <div className="text-center">
              <div className="bg-[#f5a3c7] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="text-black" size={32} />
              </div>
              <h3 className="text-xl font-display font-bold text-black mb-2">Quality Guaranteed</h3>
              <p className="text-gray-600">Every piece is carefully inspected</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 md:py-24 bg-[#faf8f6] border-t border-[#e8d5c4]">
        <div className="container mx-auto px-4 max-w-2xl">
          <div className="text-center">
            <h2 className="text-4xl font-display font-bold text-black mb-4">Join the Hunt</h2>
            <p className="text-lg text-gray-600 mb-8">Get early access to new drops and exclusive offers</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border border-[#e8d5c4] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f5a3c7]"
              />
              <Button className="bg-black text-white hover:bg-[#f5a3c7] px-8 py-3 font-semibold">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-display font-bold text-lg mb-4">Thrifter Sister Co.</h3>
              <p className="text-gray-400">Handpicked vintage fashion for the modern thrifter</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Shop</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-[#f5a3c7]">All Items</a></li>
                <li><a href="#" className="hover:text-[#f5a3c7]">New Arrivals</a></li>
                <li><a href="#" className="hover:text-[#f5a3c7]">Collections</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">About</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-[#f5a3c7]">Our Story</a></li>
                <li><a href="#" className="hover:text-[#f5a3c7]">Sustainability</a></li>
                <li><a href="#" className="hover:text-[#f5a3c7]">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Follow</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-[#f5a3c7]">Instagram</a></li>
                <li><a href="#" className="hover:text-[#f5a3c7]">TikTok</a></li>
                <li><a href="#" className="hover:text-[#f5a3c7]">Threads</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2026 Thrifter Sister Co. All rights reserved. | Sustainable Fashion for the Modern Thrifter</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
