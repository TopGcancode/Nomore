import React, { useState } from 'react';
import { Mail, Calendar, Sparkles, Users, ArrowRight, CheckCircle2, Crown, Gem } from 'lucide-react';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfService from './components/TermsOfService';
import AboutUs from './components/AboutUs';
import ContactUs from './components/ContactUs';
import CheckoutForm from './components/CheckoutForm';

function App() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [currentPage, setCurrentPage] = useState<'home' | 'privacy' | 'terms' | 'about' | 'contact' | 'checkout'>('home');
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setEmail('');
    }
  };

  const handleCheckout = (item: any) => {
    const size = selectedSizes[item.name] || 'M';
    setSelectedItem({ ...item, selectedSize: size });
    setCurrentPage('checkout');
  };

  const handleSizeChange = (itemName: string, size: string) => {
    setSelectedSizes(prev => ({ ...prev, [itemName]: size }));
  };

  if (currentPage === 'privacy') {
    return <PrivacyPolicy onBack={() => setCurrentPage('home')} />;
  }

  if (currentPage === 'terms') {
    return <TermsOfService onBack={() => setCurrentPage('home')} />;
  }

  if (currentPage === 'about') {
    return <AboutUs onBack={() => setCurrentPage('home')} />;
  }

  if (currentPage === 'contact') {
    return <ContactUs onBack={() => setCurrentPage('home')} />;
  }

  if (currentPage === 'checkout' && selectedItem) {
    return <CheckoutForm item={selectedItem} onBack={() => setCurrentPage('home')} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">

      {/* Header */}
      <header className="px-4 py-6 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img 
              src="/O2_LOGO copy copy copy.png" 
              alt="OfficetoFlex" 
              className="h-16 w-auto"
            />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20">
          <div className="text-center">
            {/* Large centered logo */}
            <div className="mb-12">
              <img 
                src="/O2_LOGO copy copy copy.png" 
                alt="OfficetoFlex" 
                className="mx-auto h-48 sm:h-56 lg:h-72 w-auto"
              />
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 leading-tight mb-6">
              Rent the Clothes,
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-pink-600">Own the Flex</span>
            </h1>
            
            <p className="text-xl text-slate-700 max-w-3xl mx-auto mb-12 leading-relaxed">
              Renting streetwear has never been simpler. With Office to Flex, you can browse our exclusive collection of stylish, high-quality streetwear pieces for any occasion—whether it's for the office, a night out, or just elevating your everyday look.
            </p>
          </div>
        </div>

        {/* Features Section */}
        <div className="bg-white py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Logo in Features Section */}
            <div className="text-center mb-12">
              <img 
                src="/O2_LOGO copy copy copy.png" 
                alt="OfficetoFlex" 
                className="mx-auto h-20 w-auto opacity-80"
              />
            </div>
            
            <div className="text-center mb-20">
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Experience streetwear fashion like never before with our premium rental service
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-12">
              <div className="text-center group">
                <div className="w-20 h-20 bg-gradient-to-br from-rose-500 to-pink-600 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-xl">
                  <Crown className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Designer Collections</h3>
                <p className="text-slate-600 leading-relaxed text-lg">
                  Curated pieces from luxury streetwear brands.
                </p>
              </div>

              <div className="text-center group">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-xl">
                  <Sparkles className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">Perfect Fit Guarantee</h3>
                <p className="text-slate-600 leading-relaxed text-lg">
                  Professional styling consultation.
                </p>
              </div>

              <div className="text-center group">
                <div className="w-20 h-20 bg-gradient-to-br from-amber-500 to-orange-600 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-xl">
                  <Gem className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">White Glove Service</h3>
                <p className="text-slate-600 leading-relaxed text-lg">
                  Concierge delivery, professional cleaning, and insurance included. Luxury service from start to finish.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Designer Fashion Gallery */}
        <div className="bg-slate-50 py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-slate-900 mb-6">
                Style That Speaks Volumes
              </h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                See how our curated designer pieces transform everyday moments into extraordinary experiences
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300">
                <img
                  src="/2-resized-to-500x400 (1).jpeg"
                  alt="Streetwear style with track jacket"
                  className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="font-semibold">Urban Streetwear</p>
                  <p className="text-sm text-white/80">Track jacket collection</p>
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300">
                <img
                  src="/dsc07457 (1) (1).jpeg"
                  alt="Street fashion with vintage jacket"
                  className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="font-semibold">Vintage Vibes</p>
                  <p className="text-sm text-white/80">Retro jacket collection</p>
                </div>
              </div>

              <div className="group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300">
                <img
                  src="/3-resized-to-500x400 (1).jpeg"
                  alt="Urban streetwear lifestyle"
                  className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="font-semibold">Urban Lifestyle</p>
                  <p className="text-sm text-white/80">City streetwear essentials</p>
                </div>
              </div>
            </div>

            {/* Designer Pieces with Pricing */}
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-slate-900 mb-4">Featured Designer Pieces</h3>
              <p className="text-lg text-slate-600">Premium fashion at accessible weekly rates</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group">
                <img
                  src="/Picture1.jpg"
                  alt="Nike X Ambush Football jacket"
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="p-6">
                  <h4 className="font-bold text-slate-900 mb-2">Nike X Ambush Football jacket</h4>
                  <p className="text-slate-600 text-sm mb-3">Retro blue and gold football jersey #34</p>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-slate-700 mb-2">Select Size</label>
                    <select
                      value={selectedSizes['Nike X Ambush Football jacket'] || 'M'}
                      onChange={(e) => handleSizeChange('Nike X Ambush Football jacket', e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent bg-white text-slate-900"
                    >
                      <option value="S" disabled>S - Out of Stock</option>
                      <option value="M">M - Available</option>
                      <option value="L">L - Available</option>
                      <option value="XL">XL - Available</option>
                    </select>
                  </div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-rose-600">$25</span>
                    <span className="text-slate-500 text-sm">/week</span>
                  </div>
                  <button
                    onClick={() => handleCheckout({
                      name: 'Nike X Ambush Football jacket',
                      price: 25,
                      image: '/Picture1.jpg',
                      description: 'Retro blue and gold football jersey #34'
                    })}
                    className="w-full bg-rose-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-rose-700 transition-colors"
                  >
                    Rent Now
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group">
                <img
                  src="/Picture2.png"
                  alt="Corteiz Vertigo Shuku Jacket"
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="p-6">
                  <h4 className="font-bold text-slate-900 mb-2">Corteiz Vertigo Shuku Jacket</h4>
                  <p className="text-slate-600 text-sm mb-3">Classic rugby shirt with bold stripes</p>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-slate-700 mb-2">Select Size</label>
                    <select
                      value={selectedSizes['Corteiz Vertigo Shuku Jacket'] || 'M'}
                      onChange={(e) => handleSizeChange('Corteiz Vertigo Shuku Jacket', e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent bg-white text-slate-900"
                    >
                      <option value="S" disabled>S - Out of Stock</option>
                      <option value="M">M - Available</option>
                      <option value="L">L - Available</option>
                      <option value="XL">XL - Available</option>
                    </select>
                  </div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-rose-600">$30</span>
                    <span className="text-slate-500 text-sm">/week</span>
                  </div>
                  <button
                    onClick={() => handleCheckout({
                      name: 'Corteiz Vertigo Shuku Jacket',
                      price: 30,
                      image: '/Picture2.png',
                      description: 'Classic rugby shirt with bold stripes'
                    })}
                    className="w-full bg-rose-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-rose-700 transition-colors"
                  >
                    Rent Now
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group">
                <img
                  src="/Picture3.jpg"
                  alt="Stussy Trucker Oversized Jacket"
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="p-6">
                  <h4 className="font-bold text-slate-900 mb-2">Stussy Trucker Oversized Jacket</h4>
                  <p className="text-slate-600 text-sm mb-3">Premium black and white track jacket</p>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-slate-700 mb-2">Select Size</label>
                    <select
                      value={selectedSizes['Stussy Trucker Oversized Jacket'] || 'M'}
                      onChange={(e) => handleSizeChange('Stussy Trucker Oversized Jacket', e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent bg-white text-slate-900"
                    >
                      <option value="S" disabled>S - Out of Stock</option>
                      <option value="M">M - Available</option>
                      <option value="L">L - Available</option>
                      <option value="XL">XL - Available</option>
                    </select>
                  </div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-rose-600">$35</span>
                    <span className="text-slate-500 text-sm">/week</span>
                  </div>
                  <button
                    onClick={() => handleCheckout({
                      name: 'Stussy Trucker Oversized Jacket',
                      price: 35,
                      image: '/Picture3.jpg',
                      description: 'Premium black and white track jacket'
                    })}
                    className="w-full bg-rose-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-rose-700 transition-colors"
                  >
                    Rent Now
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group">
                <img
                  src="/Picture4.jpg"
                  alt="Aries x Umbro Rugby Shirt"
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="p-6">
                  <h4 className="font-bold text-slate-900 mb-2">Aries x Umbro Rugby Shirt</h4>
                  <p className="text-slate-600 text-sm mb-3">Classic denim bomber with vintage wash</p>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-slate-700 mb-2">Select Size</label>
                    <select
                      value={selectedSizes['Aries x Umbro Rugby Shirt'] || 'M'}
                      onChange={(e) => handleSizeChange('Aries x Umbro Rugby Shirt', e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent bg-white text-slate-900"
                    >
                      <option value="S" disabled>S - Out of Stock</option>
                      <option value="M">M - Available</option>
                      <option value="L">L - Available</option>
                      <option value="XL">XL - Available</option>
                    </select>
                  </div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-rose-600">$28</span>
                    <span className="text-slate-500 text-sm">/week</span>
                  </div>
                  <button
                    onClick={() => handleCheckout({
                      name: 'Aries x Umbro Rugby Shirt',
                      price: 28,
                      image: '/Picture4.jpg',
                      description: 'Classic denim bomber with vintage wash'
                    })}
                    className="w-full bg-rose-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-rose-700 transition-colors"
                  >
                    Rent Now
                  </button>
                </div>
              </div>
            </div>

            <div className="text-center mt-12">
              <p className="text-slate-600 text-lg">
                All pieces include professional cleaning, insurance, and free delivery
              </p>
            </div>
          </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="bg-slate-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center space-y-8">
            {/* Footer Navigation */}
            <div className="flex flex-wrap justify-center gap-8 text-slate-300">
              <button
                onClick={() => setCurrentPage('about')}
                className="hover:text-white transition-colors"
              >
                About Us
              </button>
              <button
                onClick={() => setCurrentPage('privacy')}
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </button>
              <button
                onClick={() => setCurrentPage('terms')}
                className="hover:text-white transition-colors"
              >
                Terms of Service
              </button>
              <button
                onClick={() => setCurrentPage('contact')}
                className="hover:text-white transition-colors"
              >
                Contact Us
              </button>
            </div>
            
            {/* Company Info */}
            <div className="flex items-center space-x-3 mb-6 md:mb-0">
              <img 
                src="/O2_LOGO copy copy copy.png" 
                alt="OfficetoFlex" 
                className="h-12 w-auto opacity-80"
              />
            </div>
            
            {/* Legal Text */}
            <div className="text-slate-400 text-center space-y-2">
              <p>© 2024 OfficetoFlex. Professional fashion rental reimagined.</p>
              <div className="text-xs space-y-1">
                <p>OfficetoFlex™ is a trademark of Haynes Legacy LLC</p>
                <p>All designer brands and logos are property of their respective owners</p>
                <p>Tax ID: 88-214-7825</p>
                <p>1235 East Blvd Suite E, Charlotte NC 28203</p>
                <p>Phone: 336-480-5473</p>
                <p>Licensed Fashion Rental Service Provider</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;