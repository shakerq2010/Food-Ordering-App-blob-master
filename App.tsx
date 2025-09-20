
import React, { useState, useMemo } from 'react';
import { CATEGORIES, MENU_ITEMS } from './constants';
import type { MenuItem, CartItem } from './types';
import { getMealRecommendation } from './services/geminiService';
import { CloseIcon, CartIcon, SparklesIcon } from './components/icons';

// --- Helper Components (defined outside App to prevent re-creation on re-renders) ---

interface MenuItemCardProps {
  item: MenuItem;
  onSelect: (item: MenuItem) => void;
}
const MenuItemCard: React.FC<MenuItemCardProps> = ({ item, onSelect }) => (
  <div
    className="bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-1 transition-transform duration-300 cursor-pointer flex flex-col"
    onClick={() => onSelect(item)}
  >
    <img src={item.image} alt={item.name} className="w-full h-40 object-cover" />
    <div className="p-4 flex flex-col flex-grow">
      <h3 className="text-lg font-bold text-gray-800">{item.name}</h3>
      <p className="text-sm text-gray-600 mt-1 flex-grow">{item.description}</p>
      <p className="text-xl font-black text-amber-600 mt-4">{item.price.toFixed(2)} ريال</p>
    </div>
  </div>
);

interface MenuItemModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (item: MenuItem) => void;
}
const MenuItemModal: React.FC<MenuItemModalProps> = ({ item, onClose, onAddToCart }) => {
  if (!item) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 transition-opacity" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm m-auto overflow-hidden relative animate-fade-in-up" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 z-10">
          <CloseIcon className="w-7 h-7" />
        </button>
        <img src={item.image} alt={item.name} className="w-full h-56 object-cover" />
        <div className="p-6">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-2">{item.name}</h2>
          <p className="text-gray-700 mb-4">{item.description}</p>
          <div className="flex justify-between items-center">
            <span className="text-3xl font-black text-amber-600">{item.price.toFixed(2)} ريال</span>
            <button
              onClick={() => onAddToCart(item)}
              className="bg-amber-500 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:bg-amber-600 transition-colors duration-300 transform hover:scale-105"
            >
              أضف للطلب
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface RecommendationModalProps {
    isOpen: boolean;
    onClose: () => void;
}
const RecommendationModal: React.FC<RecommendationModalProps> = ({ isOpen, onClose }) => {
    const [prompt, setPrompt] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [recommendation, setRecommendation] = useState('');

    const handleGetRecommendation = async () => {
        setIsLoading(true);
        setRecommendation('');
        const result = await getMealRecommendation(prompt, MENU_ITEMS);
        setRecommendation(result);
        setIsLoading(false);
    };
    
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md m-auto p-6 relative animate-fade-in-up" onClick={(e) => e.stopPropagation()}>
                 <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800">
                    <CloseIcon />
                </button>
                <div className="flex items-center gap-3 mb-4">
                    <SparklesIcon className="w-8 h-8 text-amber-500"/>
                    <h2 className="text-2xl font-bold text-gray-800">اقتراح الشيف الذكي</h2>
                </div>
                <p className="text-gray-600 mb-4">أخبرنا بماذا تشعر أو ما تفضله (مثال: "أريد شيئاً خفيفاً وصحياً" أو "وجبة دسمة ومشبعة")، وسيقترح عليك الشيف أفضل طبق!</p>
                <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="أخبرنا عن مزاجك..."
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition"
                    rows={3}
                    disabled={isLoading}
                />
                <button
                    onClick={handleGetRecommendation}
                    disabled={isLoading || !prompt}
                    className="w-full mt-4 bg-amber-500 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:bg-amber-600 transition-colors duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                    {isLoading ? (
                         <>
                            <div className="w-5 h-5 border-t-2 border-white rounded-full animate-spin"></div>
                            <span>جاري البحث...</span>
                         </>
                    ) : 'احصل على توصية'}
                </button>

                {recommendation && (
                    <div className="mt-6 p-4 bg-amber-50 border-r-4 border-amber-500 rounded-lg">
                        <h3 className="font-bold text-amber-800 mb-2">توصيتنا لك:</h3>
                        <p className="text-gray-700 whitespace-pre-wrap">{recommendation}</p>
                    </div>
                )}
            </div>
        </div>
    );
};


// --- Main App Component ---

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isRecommendationModalOpen, setRecommendationModalOpen] = useState(false);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'all') {
      return MENU_ITEMS;
    }
    return MENU_ITEMS.filter(item => item.category === selectedCategory);
  }, [selectedCategory]);

  const handleAddToCart = (itemToAdd: MenuItem) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === itemToAdd.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === itemToAdd.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...itemToAdd, quantity: 1 }];
    });
    setSelectedItem(null); // Close modal after adding
  };

  const totalCartItems = useMemo(() => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  }, [cart]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Header */}
      <header className="sticky top-0 bg-white shadow-md z-40 p-4 flex justify-between items-center">
        <h1 className="text-3xl font-extrabold text-amber-600">مطعمي</h1>
        <div className="relative">
          <CartIcon className="w-8 h-8 text-gray-700"/>
          {totalCartItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {totalCartItems}
              </span>
          )}
        </div>
      </header>
      
      {/* Hero Section */}
      <section className="relative h-64 bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/seed/restaurant/1200/400')" }}>
        <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center text-center p-4">
          <h2 className="text-4xl font-black text-white">أشهى المأكولات بين يديك</h2>
          <p className="text-lg text-gray-200 mt-2">تذوق أصالة الطعم والجودة العالية</p>
        </div>
      </section>

      {/* AI Recommendation Button */}
      <section className="p-4 flex justify-center -mt-8">
        <button 
          onClick={() => setRecommendationModalOpen(true)}
          className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold py-3 px-6 rounded-full shadow-lg transform hover:scale-105 transition-transform duration-300">
            <SparklesIcon className="w-6 h-6"/>
            <span>اطلب اقتراحاً من الشيف</span>
        </button>
      </section>

      <main className="container mx-auto p-4">
        {/* Category Tabs */}
        <nav className="mb-6">
          <ul className="flex justify-center flex-wrap gap-2 sm:gap-4">
            {CATEGORIES.map(category => (
              <li key={category.id}>
                <button
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 text-sm sm:text-base font-bold rounded-full transition-all duration-300 ${
                    selectedCategory === category.id
                      ? 'bg-amber-500 text-white shadow-md'
                      : 'bg-white text-gray-700 hover:bg-amber-100'
                  }`}
                >
                  {category.name}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredItems.map(item => (
            <MenuItemCard key={item.id} item={item} onSelect={setSelectedItem} />
          ))}
        </div>
      </main>
      
      <footer className="bg-gray-800 text-white mt-12 py-8 px-4 text-center">
        <p>&copy; {new Date().getFullYear()} مطعمي. جميع الحقوق محفوظة.</p>
        <p className="text-gray-400 mt-2">صنع بحب لتقديم أفضل تجربة.</p>
      </footer>

      {/* Modals */}
      <MenuItemModal item={selectedItem} onClose={() => setSelectedItem(null)} onAddToCart={handleAddToCart} />
      <RecommendationModal isOpen={isRecommendationModalOpen} onClose={() => setRecommendationModalOpen(false)} />
    </div>
  );
}

// Add simple keyframes for animations
const style = document.createElement('style');
style.innerHTML = `
  @keyframes fade-in-up {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  .animate-fade-in-up {
    animation: fade-in-up 0.3s ease-out forwards;
  }
`;
document.head.appendChild(style);
