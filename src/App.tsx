import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  ShoppingBag,
  Users,
  Clock,
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Share2,
  Sparkles,
  ArrowRight,
  TrendingDown,
  Info,
  Check,
  Send,
  HelpCircle,
  X,
  MessageCircle,
  Truck,
  RotateCcw,
  Search,
  Star,
  MapPin,
  Lock,
  Package
} from 'lucide-react';

// --- LIVE SUPABASE CONFIGURATION ---
const SUPABASE_URL = 'https://meorfnbrtumltqoftyxg.supabase.co';
const SUPABASE_KEY = 'sb_publishable_JCJcmGfqIzyfcHaz8MGgow_0f27iK1o';
const DEFAULT_ADMIN_PHONE = '9567286064';

const getSupabaseHeaders = () => ({
  apikey: SUPABASE_KEY,
  Authorization: `Bearer ${SUPABASE_KEY}`
});

// Default Header & Footer Branding (Synchronized dynamically via Admin Panel)
const DEFAULT_BRANDING_SETTINGS = {
  headerBadge: 'Community Buying',
  headerSubtitle: 'Unite in Teams of 10–15 • Direct From Top Sellers',
  headerHelpBtnText: 'WhatsApp Helpline',
  footerTagline: 'Team2buy. Collective Buying & Demand Aggregation.',
  footerHelpBtnText: 'WhatsApp Customer Support'
};

// Authentic Pilot Defaults for Hero Banner (Honest, test-ready claims)
const DEFAULT_HERO_CONTENT = {
  badgeText: '🚀 Early Pilot Program • Direct from Verified Sellers',
  mainHeading: 'Shop Together with Smart Buyers.',
  highlightHeading: 'Unlock Collective Savings from Verified Sellers.',
  subheading:
    "Why pay single-unit retail markups alone? When 10 to 15 buyers unite on Team2buy, we aggregate everyone's order to negotiate direct deals with trusted e-commerce sellers.",
  trustNotice: '🛡️ Early Pilot Phase: No upfront payment needed to reserve. We verify seller stock before confirming orders!',
  showStatsBar: true,
  stat1Value: '10–15',
  stat1Label: 'Buyers per Team',
  stat2Value: '₹0 Upfront',
  stat2Label: 'Zero Risk Booking',
  stat3Value: '100% Genuine',
  stat3Label: 'Brand Invoices & Warranty'
};

// Initial Seed Products (Used if Supabase table is empty or loading)
const INITIAL_PRODUCTS = [
  {
    id: 'prod-1',
    name: 'AcousticMax Pro ANC Studio Wireless Headphones',
    category: 'Tech & Audio',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=800&q=80'
    ],
    mrp: 14999,
    teamPrice: 4499,
    discountPercent: 70,
    targetMembers: 12,
    currentJoined: 10,
    expiryMinutes: 180,
    badge: '🔥 Filling Fast',
    rating: 4.9,
    reviewsCount: 124,
    description: 'Active Noise Cancellation, 65h battery life, 40mm beryllium drivers, spatial audio.'
  },
  {
    id: 'prod-2',
    name: 'Dual-Zone Rapid Vortex Air Fryer XXL (8.5L)',
    category: 'Kitchen',
    images: [
      'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80'
    ],
    mrp: 12499,
    teamPrice: 4299,
    discountPercent: 66,
    targetMembers: 10,
    currentJoined: 8,
    expiryMinutes: 240,
    badge: '⚡ Ends Soon',
    rating: 4.8,
    reviewsCount: 88,
    description: 'Twin independent cooking baskets, sync-finish mode, 10 one-touch digital chef presets.'
  },
  {
    id: 'prod-3',
    name: 'DeepSleep Cloud Memory Foam Orthopedic Pillows (Set of 2)',
    category: 'Home & Living',
    images: [
      'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=800&q=80'
    ],
    mrp: 4999,
    teamPrice: 1599,
    discountPercent: 68,
    targetMembers: 15,
    currentJoined: 14,
    expiryMinutes: 60,
    badge: '🎉 Almost Unlocked',
    rating: 4.9,
    reviewsCount: 210,
    description: 'Cooling gel-infused memory foam, ergonomic cervical spine alignment, bamboo washable cover.'
  }
];

// --- SUB-COMPONENT: MULTI-IMAGE AUTO-SLIDER CAROUSEL ---
function ProductImageCarousel({ images, productName, onImageClick }: { images: string[]; productName: string; onImageClick?: (url: string) => void }) {  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const validImages = useMemo(() => {
    return Array.isArray(images) && images.length > 0
      ? images
      : ['https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80'];
  }, [images]);

  // Auto-slide every 3.5 seconds
  useEffect(() => {
    if (validImages.length <= 1 || isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % validImages.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [validImages.length, isPaused]);

  const handleNext = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % validImages.length);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + validImages.length) % validImages.length);
  };

  return (
    <div
      className="relative w-full h-56 sm:h-64 overflow-hidden rounded-3xl bg-slate-900 group select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        className="w-full h-full flex transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {validImages.map((imgSrc, idx) => (
          <div key={idx} className="w-full h-full flex-shrink-0 relative">
            <img
              src={imgSrc}
              alt={`${productName} view ${idx + 1}`}
              onClick={() => onImageClick?.(imgSrc)}
              className="w-full h-full object-contain bg-slate-950/80 transition-transform duration-700 group-hover:scale-105 cursor-zoom-in"
              loading="lazy"
            />
          </div>
        ))}
      </div>

      {/* Manual Arrows for Multi-Images */}
      {validImages.length > 1 && (
        <>
          <button
            onClick={handlePrev}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-slate-950/70 hover:bg-slate-950 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm border border-slate-700/60 shadow-lg"
            aria-label="Previous Photo"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-slate-950/70 hover:bg-slate-950 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm border border-slate-700/60 shadow-lg"
            aria-label="Next Photo"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/60 backdrop-blur-md border border-slate-800/80">
            {validImages.map((_, i) => (
              <button
                key={i}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentIndex(i);
                }}
                className={`h-1.5 rounded-full transition-all ${
                  currentIndex === i ? 'w-4 bg-emerald-400' : 'w-1.5 bg-slate-500 hover:bg-slate-300'
                }`}
                aria-label={`Slide to photo ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
const getBadgeWithIcon = (badgeText?: string) => {
  if (!badgeText) return '⚡ ACTIVE DEAL';
  const clean = badgeText.trim();

  if (/^[\p{Emoji}\u200d]+/u.test(clean)) return clean;

  const lower = clean.toLowerCase();
  if (lower.includes('filling fast')) return `🔥 ${clean}`;
  if (lower.includes('ends soon')) return `⚡ ${clean}`;
  if (lower.includes('almost unlocked')) return `🫂 ${clean}`;
  if (lower.includes('exclusive deal')) return `💎 ${clean}`;
  if (lower.includes('1 slot left') || lower.includes('last spot')) return `⚡ ${clean}`;
  if (lower.includes('active deal')) return `⚡ ${clean}`;

  return `⚡ ${clean}`;
};
// =============================================================
// MAIN STANDALONE CUSTOMER STOREFRONT
// =============================================================
export default function App() {
const [products, setProducts] = useState<any[]>([]);
const [isLoading, setIsLoading] = useState(true); // <-- Add this
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
// Floating Categories shortcut state
  const [showCategoryPill, setShowCategoryPill] = useState(false);

  useEffect(() => {
    const handleWindowScroll = () => {
      setShowCategoryPill(window.scrollY > 450);
    };
    window.addEventListener('scroll', handleWindowScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleWindowScroll);
  }, []);

  const scrollToCategories = () => {
    const section = document.getElementById('category-filter-section');
    if (section) {
      const yOffset = -90;
      const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
  // Branding, Header & Footer State (synchronized from Supabase & localStorage)
  const [brandingSettings, setBrandingSettings] = useState(() => {
    const saved = localStorage.getItem('team2buy_site_branding');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return DEFAULT_BRANDING_SETTINGS;
  });

  // Admin WhatsApp phone (used for background routing; NEVER exposed on page)
  const [adminPhone, setAdminPhone] = useState(() => {
    return localStorage.getItem('team2buy_admin_phone') || DEFAULT_ADMIN_PHONE;
  });

  // Hero Copy State (loaded from Supabase or admin persistence)
  const [heroContent, setHeroContent] = useState(() => {
    const saved = localStorage.getItem('team2buy_hero_content');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return DEFAULT_HERO_CONTENT;
  });

  // Modals & User Flow
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isHowItWorksOpen, setIsHowItWorksOpen] = useState(false);
  const [isJoinSuccessOpen, setIsJoinSuccessOpen] = useState(false);
  const [lastBookingInfo, setLastBookingInfo] = useState(null);
  const [shareSuccessToast, setShareSuccessToast] = useState(false);

  // Form State
  const [buyerForm, setBuyerForm] = useState({
    name: '',
    whatsapp: '',
    city: '',
    address: '',
    pincode: '',
    qty: 1
  });
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [expandedDetails, setExpandedDetails] = useState<Record<string, boolean>>({});
const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  // Live Timer State (in seconds)
  const [timers, setTimers] = useState({});
// Deep-link auto scroll when opened with ?deal=id
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const dealId = params.get('deal');
    if (dealId && products.length > 0) {
      setTimeout(() => {
        const el = document.getElementById(`product-${dealId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 400);
    }
  }, [products]);

  // Handle mobile hardware/gesture back button to close open modals
  useEffect(() => {
    const isModalActive = Boolean(lightboxImage || selectedProduct);

    if (isModalActive) {
      window.history.pushState({ modalOpen: true }, '');

      const handlePopState = () => {
        setLightboxImage(null);
        setSelectedProduct(null);
      };

      window.addEventListener('popstate', handlePopState);

      return () => {
        window.removeEventListener('popstate', handlePopState);
      };
    }
  }, [lightboxImage, selectedProduct]);

  const handleCloseActiveModal = () => {
    if (window.history.state?.modalOpen) {
      window.history.back();
    } else {
      setLightboxImage(null);
      setSelectedProduct(null);
    }
  };
  // --- 1. FETCH LIVE PRODUCTS & HERO SETTINGS FROM SUPABASE ---
  useEffect(() => {
    const fetchStorefrontData = async () => {
      try {
        // A. Load Products
        const prodRes = await fetch(
          `${SUPABASE_URL}/rest/v1/products?select=*&order=created_at.desc`,
          { headers: getSupabaseHeaders() }
        );

        if (prodRes.ok) {
          const cloudData = await prodRes.json();
          console.log('Product columns from Supabase:', cloudData[0]);
          if (Array.isArray(cloudData) && cloudData.length > 0) {
            const mapped = cloudData.map((item) => {
              const mrp = Number(item.retail_price) || 9999;
              const teamPrice = Number(item.team_price) || 2999;
              const discountPercent = Math.round(((mrp - teamPrice) / mrp) * 100);
              const durationMinutes =
                (Number(item.duration_hours) || 4) * 60 + (Number(item.duration_minutes) || 0);
console.log('Product item from Supabase:', item);
              return {
                id: item.id,
                createdAt: item.created_at || new Date().toISOString(),
durationMinutes: durationMinutes,
                name: item.title,
                category: item.category || 'Tech & Audio',
                images:
                  Array.isArray(item.images) && item.images.length > 0
                    ? item.images
                    : [
                        'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80'
                      ],
                mrp,
                teamPrice,
                discountPercent,
                targetMembers: Number(item.team_goal) || 12,
                currentJoined: Number(item.joined_slots) || 1,
                expiryMinutes: durationMinutes || 180,
badge: item.badge || item.badge_text || item.badge_label || item.status_badge || item.tag || item.deal_badge || (item.joined_slots >= (item.team_goal || 12) - 1 ? '🔥 Last Spot!' : '⚡ Active Deal'),                reviewsCount: 120,
                description: item.description || 'Verified seller group deal unlocked through collective demand.'
              };
            });

            setProducts(mapped);

            setTimers(() => {
  const nextMap: Record<string, number> = {};
  mapped.forEach((p: any) => {
    const createdTime = p.createdAt ? new Date(p.createdAt).getTime() : Date.now();
    const durationMs = (p.durationMinutes || 240) * 60 * 1000;
    const expiryTime = createdTime + durationMs;
    const remainingSeconds = Math.max(0, Math.floor((expiryTime - Date.now()) / 1000));
    nextMap[p.id] = remainingSeconds;
  });
  return nextMap;
});
          }
        }

        // B. Load Hero Copy & Branding Settings (if configured in Supabase)
        try {
          const settingsRes = await fetch(
            `${SUPABASE_URL}/rest/v1/site_settings?select=*`,
            { headers: getSupabaseHeaders() }
          );
          if (settingsRes.ok) {
            const sData = await settingsRes.json();
            if (Array.isArray(sData)) {
              sData.forEach((row) => {
                if (row.key === 'hero_content' && row.value) setHeroContent(row.value);
                if (row.key === 'site_branding' && row.value) setBrandingSettings(row.value);
                if (row.key === 'admin_phone' && row.value) setAdminPhone(row.value);
              });
            }
          }
        } catch (err) {
          // Fallback to local settings
        }
      } catch (err) {
      console.warn('Error fetching storefront data:', err);
    } finally {
      setIsLoading(false);
    }
  };

    fetchStorefrontData();
  }, []);

  // --- 2. LIVE COUNTDOWN TIMER TICK ---
  useEffect(() => {
  const timerInterval = setInterval(() => {
    setTimers((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((id) => {
        if (next[id] > 0) {
          next[id] -= 1;
        }
      });
      return next;
    });
  }, 1000);

  return () => clearInterval(timerInterval);
}, []);

  const formatTime = (totalSeconds) => {
    if (!totalSeconds || totalSeconds <= 0) return '00:00:00';
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins
      .toString()
      .padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // --- 3. DYNAMIC CATEGORIES & SEARCH FILTER ---
  const categoriesList = useMemo(() => {
    const setOfCats = new Set(['All']);
    products.forEach((p) => {
      if (p.category) setOfCats.add(p.category);
    });
    return Array.from(setOfCats);
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        const matchCat = activeCategory === 'All' || p.category === activeCategory;
        const matchSearch =
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCat && matchSearch;
      })
      .sort((a, b) => {
        const aExpired = (timers[a.id] ?? 0) <= 0;
        const bExpired = (timers[b.id] ?? 0) <= 0;

        // Active deals come first, expired deals sink to the bottom
        if (!aExpired && bExpired) return -1;
        if (aExpired && !bExpired) return 1;

        return 0;
      });
  }, [products, activeCategory, searchQuery, timers]);

  // --- 4. WHATSAPP MESSAGE FORMATTING ---
  const getCustomerToAdminWhatsAppUrl = (info) => {
    if (!info) return '#';
    const message =
      `🛍️ *NEW TEAM2BUY RESERVATION*\n\n` +
      `*Order ID:* ${info.orderId}\n` +
      `*Product:* ${info.product.name}\n` +
      `*Quantity:* ${info.user.qty} Unit(s)\n` +
      `*Locked Group Price:* ₹${(info.product.teamPrice * info.user.qty).toLocaleString()} (Retail MRP: ₹${(info.product.mrp * info.user.qty).toLocaleString()})\n\n` +
      `👤 *Buyer Details:*\n` +
      `*Name:* ${info.user.name}\n` +
      `*WhatsApp:* +91 ${info.user.whatsapp}\n` +
      `*City & PIN:* ${info.user.city} - ${info.user.pincode}\n` +
      `*Delivery Address:* ${info.user.address}\n\n` +
      `Please register my spot in this group purchase batch!`;

    return `https://api.whatsapp.com/send?phone=91${adminPhone}&text=${encodeURIComponent(message)}`;
  };

  const getCustomerInviteFriendsUrl = (product: any) => {
  const remaining = Math.max(0, (product.targetMembers || 10) - (product.currentJoined || 0));
const productLink = `https://team2buy-storefront.vercel.app/api/share?deal=${product.id}`;
  const text =
    `🔥 Group Buy Alert on Team2buy!\n\n` +
    `I just locked a slot for *${product.name}* at ₹${Number(product.teamPrice).toLocaleString('en-IN')}!\n` +
    `Only *${remaining} spots remaining* to unlock this collective seller price.\n\n` +
    `Join my team and lock your slot here:\n` +
    `${productLink}`;

  return `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
};

  // --- 5. RESERVATION FLOW & SUPABASE INSERTION ---
  const handleOpenJoinModal = (product) => {
    setSelectedProduct(product);
    setBuyerForm({
      name: '',
      whatsapp: '',
      city: '',
      address: '',
      pincode: '',
      qty: 1
    });
    setFormError('');
  };

 const handleSubmitReservation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyerForm.name.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    const cleanPhone = buyerForm.whatsapp.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      setFormError('Please enter a valid 10-digit WhatsApp number.');
      return;
    }
    if (!buyerForm.city.trim()) {
      setFormError('Please enter your city.');
      return;
    }
    if (!buyerForm.address.trim()) {
      setFormError('Please provide your complete delivery address.');
      return;
    }

    setIsSubmitting(true);
    const generatedOrderId = `TB-${Math.floor(1000 + Math.random() * 9000)}`;

    const bookingPayload = {
      orderId: generatedOrderId,
      user: { ...buyerForm, whatsapp: cleanPhone },
      product: selectedProduct,
      timestamp: new Date().toISOString()
    };

    // 1. Insert order into Supabase 'orders' table
    const orderQty = Number(buyerForm.qty) || 1;
    const currentSlots = Number(selectedProduct.currentJoined || selectedProduct.joined_slots || 0);
    const updatedSlots = Math.min(Number(selectedProduct.targetMembers) || 8, currentSlots + orderQty);

    try {
      const response = await fetch(`${SUPABASE_URL}/rest/v1/orders`, {
        method: 'POST',
        headers: {
          ...getSupabaseHeaders(),
          'Content-Type': 'application/json',
          Prefer: 'return=representation'
        },
        body: JSON.stringify({
          id: generatedOrderId,
          buyer_name: buyerForm.name,
          whatsapp_number: cleanPhone,
          city: buyerForm.city,
          address: `${buyerForm.address}${buyerForm.pincode ? ` (PIN: ${buyerForm.pincode})` : ''}`,
          product_id: String(selectedProduct.id),
          product_name: selectedProduct.name,
          price: selectedProduct.teamPrice,
          quantity: orderQty,
          status: 'New Lead'
        })
      });

      if (!response.ok) {
        const errorDetails = await response.text();
        console.error('Supabase orders insert failed:', response.status, errorDetails);
      } else {
        // 2. Persist updated joined_slots directly to Supabase 'products' table
        try {
          const patchUrl = `${SUPABASE_URL}/rest/v1/products?id=eq.${encodeURIComponent(selectedProduct.id)}`;
          const patchRes = await fetch(patchUrl, {
            method: 'PATCH',
            headers: {
              ...getSupabaseHeaders(),
              'Content-Type': 'application/json',
              Prefer: 'return=representation'
            },
            body: JSON.stringify({
              joined_slots: updatedSlots
            })
          });

          if (!patchRes.ok) {
            const patchErr = await patchRes.text();
            console.error('Supabase products PATCH failed:', patchRes.status, patchErr);
          } else {
            console.log('Successfully synced slots to Supabase:', updatedSlots);
          }
        } catch (patchErr) {
          console.error('Network error updating product slots:', patchErr);
        }
      }
    } catch (err) {
      console.error('Network error writing order to Supabase:', err);
    }
    // 3. Increment joined slots in local state for immediate feedback
    setProducts((prev) =>
      prev.map((p) =>
        p.id === selectedProduct.id
          ? {
              ...p,
              currentJoined: updatedSlots
            }
          : p
      )
    );

    // 4. Save order to localStorage for session tracking
    try {
      const existing = JSON.parse(localStorage.getItem('team2buy_local_orders') || '[]');
      existing.unshift({
        id: generatedOrderId,
        customerName: buyerForm.name,
        whatsapp: cleanPhone,
        city: buyerForm.city,
        address: buyerForm.address,
        productName: selectedProduct.name,
        price: selectedProduct.teamPrice,
        qty: orderQty,
        status: 'New Lead',
        timestamp: 'Just now'
      });
      localStorage.setItem('team2buy_local_orders', JSON.stringify(existing));
    } catch (e) {}

    setLastBookingInfo(bookingPayload);
    setIsSubmitting(false);
    setSelectedProduct(null);
    setIsJoinSuccessOpen(true);
  };

  const handleShareLink = (product: any) => {
   const shareUrl = `${window.location.origin}/api/share?deal=${product.id}`;
    if (navigator.share) {
      navigator
        .share({
          title: `Join team deal: ${product.name}`,
          text: `Unlock ${product.discountPercent}% OFF together on Team2buy!`,
          url: shareUrl,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(shareUrl);
      setShareSuccessToast(true);
      setTimeout(() => setShareSuccessToast(false), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500 selection:text-slate-950">
     {/* 1. PUBLIC CONSUMER HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-slate-950/95 backdrop-blur-md border-b border-slate-800 shadow-2xl">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 gap-2 sm:gap-4">
            {/* Brand Logo */}
            <div className="flex items-center gap-2 sm:gap-3 select-none shrink-0">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-tr from-emerald-500 via-teal-400 to-indigo-500 p-0.5 shadow-emerald-500/20 shadow-lg shrink-0">
                <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                  <Users className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-400" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="text-xl sm:text-2xl font-black tracking-tight text-white font-mono">
                    Team<span className="text-emerald-400">2</span>buy
                  </span>
                  <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                    {brandingSettings.headerBadge || 'Community Buying'}
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-medium hidden md:block">
                  {brandingSettings.headerSubtitle || 'Unite in Teams of 10–15 • Direct From Top Sellers'}
                </p>
              </div>
            </div>

            {/* Product Live Search (Desktop / Laptop) */}
            <div className="flex-1 max-w-md hidden md:block mx-2">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search deals (e.g. Headphones, Air Fryer, Pillows)..."
                  value={searchQuery}
                  onChange={(e) => {
                    const val = e.target.value;
                    const isFirstLetter = searchQuery.length === 0 && val.length > 0;
                    setSearchQuery(val);
                    if (isFirstLetter) {
                      const catalog = document.getElementById('catalog-section');
                      if (catalog) {
                        catalog.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }
                    }
                  }}
                  className="w-full bg-slate-900 border border-slate-700/80 rounded-full pl-10 pr-9 py-2 text-sm text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all shadow-inner"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Quick Shopper Actions (Mobile-Optimized) */}
            <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setIsHowItWorksOpen(true)}
                className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-slate-850 hover:bg-slate-800 border border-slate-700 transition-all shrink-0"
              >
                <HelpCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="hidden sm:inline">How It Works</span>
                <span className="sm:hidden">Guide</span>
              </button>

              {/* Secure WhatsApp Helpline */}
              <a
                href={`https://api.whatsapp.com/send?phone=91${adminPhone}&text=${encodeURIComponent(
                  'Hello Team2buy! I have a question about the active community buying deals.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-2 rounded-xl text-xs font-bold text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 transition-all shadow-sm shrink-0 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 fill-current shrink-0" />
                <span className="hidden sm:inline">{brandingSettings.headerHelpBtnText || 'WhatsApp Helpline'}</span>
                <span className="sm:hidden">WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </header>

{/* 2. DYNAMIC HERO BANNER (NO EXAGGERATED WHOLESALE CLAIMS) */}
      <section className="relative overflow-hidden pt-24 sm:pt-28 pb-8 sm:pb-12 border-b border-slate-800/80 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-tr from-emerald-500/10 via-teal-500/10 to-indigo-500/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4 sm:space-y-5">
          {/* Badge Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] sm:text-xs font-bold tracking-wide uppercase shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{heroContent.badgeText}</span>
          </div>

          {/* Main Title & Highlight */}
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-snug sm:leading-tight max-w-3xl mx-auto">
            {heroContent.mainHeading}{' '}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">
              {heroContent.highlightHeading}
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-xs sm:text-sm lg:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal">
            {heroContent.subheading}
          </p>

          {/* Instant Deals Call-to-Action (Radar Halo Ping) */}
          <div className="pt-2 pb-2">
            <div className="relative inline-flex items-center justify-center">
              {/* Expanding subtle radar ping ring */}
              <span className="absolute inset-0 rounded-full bg-emerald-400 opacity-40 animate-ping pointer-events-none" />

              <button
                type="button"
                onClick={() => {
                  const catalog = document.getElementById('catalog-section');
                  if (catalog) {
                    catalog.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-bold shadow-lg shadow-emerald-500/30 active:scale-95 transition-all cursor-pointer group"
              >
                <span>Explore Active Deals</span>
                <span className="w-5 h-5 rounded-full bg-slate-950/20 flex items-center justify-center transition-transform group-hover:translate-y-0.5 font-black text-xs">
                  ↓
                </span>
              </button>
            </div>
          </div>

      {/* Value Steps Row - Sleek & Compact */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3 max-w-4xl mx-auto pt-2 text-left">
            <div className="p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-sm">
              <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-md sm:rounded-lg bg-emerald-500/20 text-emerald-400 font-bold text-[10px] sm:text-xs flex items-center justify-center mb-1 sm:mb-1.5">
                1
              </span>
              <h4 className="text-[11px] sm:text-xs font-bold text-white">Explore Products</h4>
              <p className="text-[10px] sm:text-[11px] text-slate-400 mt-0.5">Discover exciting products and available group deals.</p>
            </div>

            <div className="p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-sm">
              <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-md sm:rounded-lg bg-emerald-500/20 text-emerald-400 font-bold text-[10px] sm:text-xs flex items-center justify-center mb-1 sm:mb-1.5">
                2
              </span>
              <h4 className="text-[11px] sm:text-xs font-bold text-white">Join a Buying Team</h4>
              <p className="text-[10px] sm:text-[11px] text-slate-400 mt-0.5">Select a deal and submit your details to join the team.</p>
            </div>

            <div className="p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-sm">
              <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-md sm:rounded-lg bg-emerald-500/20 text-emerald-400 font-bold text-[10px] sm:text-xs flex items-center justify-center mb-1 sm:mb-1.5">
                3
              </span>
              <h4 className="text-[11px] sm:text-xs font-bold text-white">Confirm Your Order</h4>
              <p className="text-[10px] sm:text-[11px] text-slate-400 mt-0.5">Our team will contact you to confirm availability, pricing and payment.</p>
            </div>

            <div className="p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl bg-slate-900/80 border border-slate-800 backdrop-blur-sm">
              <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-md sm:rounded-lg bg-emerald-500/20 text-emerald-400 font-bold text-[10px] sm:text-xs flex items-center justify-center mb-1 sm:mb-1.5">
                4
              </span>
              <h4 className="text-[11px] sm:text-xs font-bold text-white">Get It Delivered</h4>
              <p className="text-[10px] sm:text-[11px] text-slate-400 mt-0.5">Your confirmed order will be processed for doorstep delivery.</p>
            </div>
          </div>

          {/* Toggleable Proof Metrics Bar */}
          {heroContent.showStatsBar && (
            <div className="pt-4 sm:pt-6 border-t border-slate-800/80 max-w-3xl mx-auto flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-center">
              <div>
                <span className="block text-xl sm:text-2xl font-black text-white font-mono">
                  {heroContent.stat1Value}
                </span>
                <span className="text-[10px] sm:text-xs text-slate-400 font-medium">{heroContent.stat1Label}</span>
              </div>
              <div className="hidden sm:block h-8 w-px bg-slate-800" />
              <div>
                <span className="block text-xl sm:text-2xl font-black text-emerald-400 font-mono">
                  {heroContent.stat2Value}
                </span>
                <span className="text-[10px] sm:text-xs text-slate-400 font-medium">{heroContent.stat2Label}</span>
              </div>
              <div className="hidden sm:block h-8 w-px bg-slate-800" />
              <div>
                <span className="block text-xl sm:text-2xl font-black text-indigo-400 font-mono">
                  {heroContent.stat3Value}
                </span>
                <span className="text-[10px] sm:text-xs text-slate-400 font-medium">{heroContent.stat3Label}</span>
              </div>
            </div>
          )}

          {/* Trust Notice Pill */}
          <div className="pt-1">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-[11px] sm:text-xs text-slate-300 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 shrink-0" />
              <span>{heroContent.trustNotice}</span>
            </span>
          </div>
        </div>
      </section>

      {/* 3. STOREFRONT PRODUCT CATALOG */}
<main id="catalog-section" className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">        {/* Category Filters Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
<div id="category-filter-section" className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 scrollbar-none">            {categoriesList.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  activeCategory === cat
                    ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                    : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="text-xs text-slate-400 font-medium">
            Showing{' '}
            <strong className="text-emerald-400">
              {filteredProducts.filter((p) => (timers[p.id] ?? 0) > 0).length}
            </strong>{' '}
            active {filteredProducts.filter((p) => (timers[p.id] ?? 0) > 0).length === 1 ? 'deal' : 'deals'}
            {filteredProducts.some((p) => (timers[p.id] ?? 0) <= 0) && (
              <span className="text-slate-500 text-[11px] ml-1">
                ({filteredProducts.filter((p) => (timers[p.id] ?? 0) <= 0).length} ended)
              </span>
            )}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => {
            const remaining = Math.max(0, product.targetMembers - product.currentJoined);
            const progressPercent = Math.min(
              100,
              Math.round((product.currentJoined / product.targetMembers) * 100)
            );
            const timeLeft = timers[product.id] || 0;

            return (
              <div
                key={product.id}
                id={`product-${product.id}`}
                className="bg-slate-900/90 border border-slate-800 hover:border-slate-700/80 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col group relative"
              >
                {/* Image Section with Auto-Slider */}
                <div className="relative p-3 pb-0">
                  {/* Micro Badges (Only show badge when deal is active) */}
                  <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 pointer-events-none">
                    {timeLeft > 0 && (
                     <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-slate-950/85 text-amber-300 border border-amber-400/30 backdrop-blur-md shadow-md flex items-center gap-1">
  {getBadgeWithIcon(product.badge)}
</span>
                    )}
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-500 text-slate-950 shadow-md">
                      {product.discountPercent}% OFF
                    </span>
                  </div>
                <div className="relative">
                  <ProductImageCarousel
                    images={product.images}
                    productName={product.name}
                    onImageClick={(url) => setLightboxImage(url)}
                  />
                  <span className="absolute bottom-3 left-3 bg-slate-950/70 backdrop-blur-md text-[10px] text-slate-300 px-2 py-0.5 rounded-md border border-slate-700/50 pointer-events-none z-10">
                    🔍 Tap to enlarge
                  </span>
                </div>

                  {/* Countdown Timer Clock */}
                  <div className={`absolute bottom-3 right-6 px-3 py-1.5 rounded-xl border flex items-center gap-1.5 text-xs font-mono font-semibold ${timeLeft > 0 ? 'bg-slate-900/90 border-slate-700 text-amber-400' : 'bg-red-950/80 border-red-800 text-red-400'}`}>
                    <Clock className="w-3.5 h-3.5" />
                    <span>{timeLeft > 0 ? formatTime(timeLeft) : 'EXPIRED'}</span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-emerald-400 font-semibold tracking-wide uppercase text-[10px]">
                        {product.category}
                      </span>

                    </div>

                   <h3 className="font-bold text-white text-base leading-snug break-words group-hover:text-emerald-400 transition-colors">
  {product.name}
</h3>

                    {/* Collapsible Details & Specs */}
                    <div>
                      <p className={`text-xs text-slate-400 leading-relaxed ${expandedDetails[product.id] ? 'whitespace-pre-line mt-2 pt-2 border-t border-slate-800/80' : 'line-clamp-2'}`}>
                        {product.description}
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedDetails((prev) => ({
                            ...prev,
                            [product.id]: !prev[product.id],
                          }))
                        }
                        className="mt-1 text-xs text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1"
                      >
                        {expandedDetails[product.id] ? 'Hide details ▴' : 'View full details & specs ▾'}
                      </button>
                    </div>
                  </div>

                  {/* Pricing Display */}
                  <div className="bg-slate-950/80 rounded-2xl p-3 border border-slate-800/80 space-y-1">
                    <div className="flex items-baseline justify-between">
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl sm:text-2xl font-black text-emerald-400 font-mono">
                          ₹{product.teamPrice.toLocaleString()}
                        </span>
                        <span className="text-xs text-slate-500 line-through font-mono">
                          ₹{product.mrp.toLocaleString()}
                        </span>
                      </div>
                      <span className="text-[11px] text-teal-300 font-bold bg-teal-500/10 px-2 py-0.5 rounded-md border border-teal-500/20">
                        Save ₹{(product.mrp - product.teamPrice).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400">Locked Group Discount • Free Doorstep Delivery</p>
                  </div>

                  {/* Progress Bar & Slots Momentum */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-white flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-emerald-400" />
                        <span>
                          {product.currentJoined} / {product.targetMembers} Joined
                        </span>
                      </span>
                      <span className="text-amber-400 font-semibold text-[11px]">
                        {remaining === 0 ? 'Quota Met!' : `${remaining} slots left`}
                      </span>
                    </div>

                    <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-700/60">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-700"
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-2 flex items-center gap-2">
                  <button
                      onClick={() => timeLeft > 0 && handleOpenJoinModal(product)}
                      disabled={timeLeft <= 0}
                      className={`flex-1 py-3 px-4 rounded-xl flex items-center justify-center gap-2 font-bold transition-all ${
                        timeLeft <= 0
                          ? 'bg-slate-800 text-slate-500 border border-slate-700/60 cursor-not-allowed opacity-75'
                          : product.currentJoined >= product.targetMembers
                          ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:brightness-110 shadow-lg shadow-emerald-950/40 cursor-pointer'
                          : 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 hover:brightness-110 shadow-lg shadow-emerald-950/40 cursor-pointer'
                      }`}
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>
                        {timeLeft <= 0
                          ? 'Deal Expired'
                          : product.currentJoined >= product.targetMembers
                          ? 'Join Waitlist'
                          : 'Lock Deal (₹0 Upfront)'}
                      </span>
                    </button>

                    <button
                      onClick={() => handleShareLink(product)}
                      title="Share deal with friends to complete slots"
                      className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Skeleton Shimmer Loading Grid while Supabase connects */}
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="bg-slate-900 border border-slate-800 rounded-3xl p-5 overflow-hidden animate-pulse space-y-4 shadow-xl"
                >
                  <div className="w-full h-52 bg-slate-800 rounded-2xl" />
                  <div className="h-5 bg-slate-800 rounded-md w-3/4" />
                  <div className="flex gap-3 items-center">
                    <div className="h-6 bg-slate-800 rounded-md w-24" />
                    <div className="h-4 bg-slate-800 rounded-md w-16" />
                  </div>
                  <div className="h-3 bg-slate-800 rounded-full w-full" />
                  <div className="h-11 bg-slate-800 rounded-xl w-full" />
                </div>
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            /* Empty Catalog Notice */
            <div className="text-center py-16 bg-slate-900 border border-slate-800 rounded-3xl p-8">
              <Package className="w-12 h-12 text-slate-600 mx-auto mb-3" />
              <h3 className="text-base font-bold text-white">No active deals found</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1">
                Try choosing another category or clearing your search term to see current offers.
              </p>
              <button
                onClick={() => {
                  setActiveCategory('All');
                  setSearchQuery('');
                }}
                className="mt-4 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-semibold transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : null}
      </main>

      {/* Fullscreen Image Lightbox */}
      {lightboxImage && (
        <div
          onClick={handleCloseActiveModal}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full max-h-[90vh] flex flex-col items-center cursor-default"
          >
            <button
              onClick={handleCloseActiveModal}
              className="absolute -top-12 right-0 bg-slate-800 text-white px-3.5 py-1 rounded-full text-xs font-bold border border-slate-600 hover:bg-slate-700 cursor-pointer"
            >
              ✕ Close
            </button>
            <img
              src={lightboxImage}
              alt="Product large view"
              className="w-full h-auto max-h-[85vh] object-contain rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      )}
      {/* 4. MODAL: JOIN DEAL RESERVATION (ZERO UPFRONT PAYMENT) */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-start sm:items-center justify-center p-3 sm:p-4 py-8 sm:py-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl animate-scaleUp my-auto">
            {/* Modal Header */}
            <div className="p-5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                  <ShoppingBag className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="font-bold text-white text-base">Reserve Your Team Slot</h3>
                  <p className="text-[11px] text-slate-400">Lock locked group pricing with zero upfront payment</p>
                </div>
              </div>
              <button
onClick={handleCloseActiveModal}                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Selected Product Summary */}
            <div className="p-5 bg-slate-950/50 border-b border-slate-800/80 flex items-center gap-4">
              <img
                src={selectedProduct.images[0]}
                alt={selectedProduct.name}
                className="w-16 h-16 rounded-2xl object-cover border border-slate-800"
              />
              <div className="flex-1">
                <h4 className="font-bold text-white text-sm line-clamp-1">{selectedProduct.name}</h4>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-base font-black text-emerald-400 font-mono">
                    ₹{selectedProduct.teamPrice.toLocaleString()}
                  </span>
                  <span className="text-xs text-slate-500 line-through">
                    ₹{selectedProduct.mrp.toLocaleString()}
                  </span>
                  <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                    Save ₹{(selectedProduct.mrp - selectedProduct.teamPrice).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Booking Form */}
            <form onSubmit={handleSubmitReservation} className="p-6 space-y-4">
              {formError && (
                <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-2xl text-rose-400 text-xs font-semibold flex items-center gap-2">
                  <Info className="w-4 h-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Arun Kumar"
                  value={buyerForm.name}
                  onChange={(e) => setBuyerForm({ ...buyerForm, name: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    WhatsApp Mobile Number
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-500 font-bold">
                      +91
                    </span>
                    <input
                      type="tel"
                      required
                     maxLength={10}
                      placeholder="9876543210"
                      value={buyerForm.whatsapp}
                      onChange={(e) => setBuyerForm({ ...buyerForm, whatsapp: e.target.value })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-11 pr-3 py-2.5 text-sm text-slate-200 font-mono placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                    />
                  </div>
                </div>


              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">City / Town</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Kochi, Bengaluru, Mumbai"
                    value={buyerForm.city}
                    onChange={(e) => setBuyerForm({ ...buyerForm, city: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Postal PIN Code</label>
                  <input
                    type="text"
                    maxLength={6}
                    placeholder="e.g. 682001"
                    value={buyerForm.pincode}
                    onChange={(e) => setBuyerForm({ ...buyerForm, pincode: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Doorstep Delivery Address
                </label>
                <textarea
                  rows={2}
                  required
                  placeholder="House/Flat number, Building name, Street, Landmark..."
                  value={buyerForm.address}
                  onChange={(e) => setBuyerForm({ ...buyerForm, address: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 leading-relaxed"
                />
              </div>

              {/* Zero Risk Reassurance */}
              <div className="p-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 text-[11px] text-emerald-300 flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
               <span>
                <strong>Order Confirmation:</strong> Submit your details to join the buying team. Our team will contact you to confirm your order and payment.
              </span>
              </div>

              {/* Buttons */}
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="px-4 py-2 text-xs text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg shadow-emerald-500/20 flex items-center gap-1.5"
                >
                  {isSubmitting ? (
                    'Locking Slot...'
                  ) : (
                    <>
                      <span>Confirm & Lock My Spot</span>
                      <ChevronRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 5. MODAL: CONFIRMATION SUCCESS & WHATSAPP ROUTING */}
      {isJoinSuccessOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full overflow-hidden shadow-2xl p-6 text-center space-y-4 animate-scaleUp">
            {/* Top-Right Direct Close Icon */}
            <button
              type="button"
              onClick={() => setIsJoinSuccessOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full text-xs font-bold border border-emerald-500/30">
                Order Reference: {lastBookingInfo?.orderId}
              </span>
              <h4 className="text-xl font-black text-white mt-2">
                Spot Reserved, {lastBookingInfo?.user?.name}!
              </h4>
              <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                Click below to send your pre-formatted order details directly to our official WhatsApp support desk.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <a
                href={getCustomerToAdminWhatsAppUrl(lastBookingInfo)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.01]"
              >
                <Send className="w-4 h-4" />
                <span>Send My Order Details via WhatsApp Now</span>
              </a>

              <a
                href={getCustomerInviteFriendsUrl(lastBookingInfo?.product || products[0])}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center gap-2 border border-slate-700 transition-colors"
              >
                <Share2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Invite Contacts on WhatsApp to Fill Slots</span>
              </a>
            </div>

            <div className="pt-2">
              <button
                onClick={() => setIsJoinSuccessOpen(false)}
                className="text-xs text-slate-500 hover:text-slate-300 font-medium"
              >
                Close & Continue Browsing Deals
              </button>
            </div>
          </div>
        </div>
      )}
      {/* 6. MODAL: HOW IT WORKS EXPLAINER */}
      {isHowItWorksOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl animate-scaleUp">
            <div className="p-5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-emerald-400" />
                <h3 className="font-bold text-white text-base">How Team2buy Works</h3>
              </div>
              <button
                onClick={() => setIsHowItWorksOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs text-slate-300">
              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="w-7 h-7 rounded-xl bg-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center shrink-0">
                    1
                  </div>
                  <div>
                    <h5 className="font-bold text-white text-sm">Demand Aggregation</h5>
                    <p className="text-slate-400 mt-0.5">
                      Instead of buying individually at full retail markups, shoppers unite in groups of 10 to 15 members to negotiate volume pricing.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-7 h-7 rounded-xl bg-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center shrink-0">
                    2
                  </div>
                  <div>
                    <h5 className="font-bold text-white text-sm">Direct E-Commerce Seller Routing</h5>
                    <p className="text-slate-400 mt-0.5">
                      Once the group target is met, our operations team coordinates directly with verified e-commerce merchants to fulfill the bulk order.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="w-7 h-7 rounded-xl bg-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center shrink-0">
                    3
                  </div>
                  <div>
                    <h5 className="font-bold text-white text-sm">Zero Upfront Financial Risk</h5>
                    <p className="text-slate-400 mt-0.5">
                      If the group quota does not fill before the countdown clock ends, the deal closes automatically. You owe nothing.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-end">
                <button
                  onClick={() => setIsHowItWorksOpen(false)}
                  className="px-5 py-2.5 bg-emerald-500 text-slate-950 font-bold rounded-xl hover:bg-emerald-400 transition-colors"
                >
                  Got It, Thanks!
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Share Toast */}
      {shareSuccessToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 border border-emerald-500/40 text-emerald-400 px-4 py-2.5 rounded-2xl shadow-2xl text-xs font-bold flex items-center gap-2 animate-fadeIn">
          <Check className="w-4 h-4" />
          <span>Link copied! Share it with friends to complete slots.</span>
        </div>
      )}

      {/* 7. CLEAN CONSUMER FOOTER (ZERO ADMIN LINKS & NO RAW PHONE DIGITS) */}
      <footer className="mt-20 border-t border-slate-800 bg-slate-950 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
              <Users className="w-4 h-4" />
            </div>
            <span className="text-lg font-black text-white font-mono">
              Team<span className="text-emerald-400">2</span>buy
            </span>
            <span className="text-xs text-slate-400">
              © {new Date().getFullYear()} {brandingSettings.footerTagline}
            </span>
          </div>

          <div className="flex items-center gap-6 text-xs text-slate-400">
            <button
              onClick={() => setIsHowItWorksOpen(true)}
              className="hover:text-emerald-400 transition-colors font-medium"
            >
              How It Works
            </button>

            {/* Secure WhatsApp Support Button (Opens WhatsApp Chat Without Displaying Number Digits on Screen) */}
            <a
              href={`https://api.whatsapp.com/send?phone=91${adminPhone}&text=${encodeURIComponent(
                'Hello Team2buy Support! I would like assistance with my community purchase.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 transition-all shadow-sm"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-current" />
              <span>{brandingSettings.footerHelpBtnText}</span>
            </a>
          </div>
        </div>
      </footer>
     {/* Floating Scroll to Categories Button */}
      {showCategoryPill && (
        <button
          onClick={scrollToCategories}
          className="fixed bottom-5 right-5 z-40 w-11 h-11 rounded-full bg-slate-900/90 border border-emerald-500/50 text-emerald-400 flex items-center justify-center shadow-xl backdrop-blur-md hover:bg-emerald-500 hover:text-slate-950 hover:border-emerald-400 active:scale-90 transition-all duration-200"
          aria-label="Back to categories"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5 stroke-[2.5]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m18 15-6-6-6 6" />
          </svg>
        </button>
      )}
    </div>
  );
}