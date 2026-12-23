import { useEffect, useState, useMemo } from 'react';
import {
  ShieldCheck,
  Sparkles,
  Phone,
  Menu,
  X,
  Star,
  CheckCircle2,
  MapPin,
  Clock,
  Award,
  Heart,
  Calendar,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Home,
  Truck,
  Hammer,
  UserCheck,
  Mail,
  Sun,
  BadgeCheck,
  Info
} from 'lucide-react';

const HCP_BOOKING_URL =
  'https://book.housecallpro.com/book/StaySo-Clean-Solutions-llc/fde59254419d42ea873b0f791b03f4d5?v2=true';

// ============================================================================
// CUSTOM BRAND LOGO COMPONENT (STAYSO CLEAN SOLUTIONS)
// ============================================================================

function StaySoLogo({ darkBg = false, compact = false }) {
  const navyColor = darkBg ? '#FFFFFF' : '#03254C';
  const tealColor = darkBg ? '#2DD4BF' : '#0B877D';
  const goldColor = '#F2B21B';

  return (
    <div className="inline-flex items-center gap-2.5 sm:gap-3 select-none">
      {/* Custom Rounded Arch, Roofline, Winding Teal Path & 4-Point Gold Sparkle */}
      <svg
        viewBox="0 0 110 118"
        className={compact ? 'w-9 h-9 shrink-0' : 'w-11 h-11 sm:w-12 sm:h-12 shrink-0'}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Rounded Arch Frame in Deep Navy (or Crisp White on dark backgrounds) */}
        <path
          d="M14 96V56C14 27 36 8 65 8C83 8 98 15 104 23V43L79 30L37 46V88L14 96Z"
          fill={navyColor}
        />
        {/* Bottom-Right Arch Base Accent */}
        <path d="M55 108L104 82V94C104 102 98 108 90 108H55Z" fill={navyColor} />
        {/* Warm Gold Inner Roof / Doorway Trim */}
        <path d="M37 46L79 30L46 49V85L37 88V46Z" fill={goldColor} />
        {/* 4-Point Warm Gold Sparkle Star */}
        <path
          d="M80 38C80.9 48.2 82.6 49.9 93 50.8C82.6 51.7 80.9 53.4 80 63.6C79.1 53.4 77.4 51.7 67 50.8C77.4 49.9 79.1 48.2 80 38Z"
          fill={goldColor}
        />
        {/* Flowing S-Curve Pathway in Vibrant Teal */}
        <path
          d="M9 108C19 94 37 88 53 82C65 77 65 70 55 65C46 60 51 53 76 50C62 56 61 61 73 66C89 73 88 85 69 95C56 102 44 106 36 108H9Z"
          fill={tealColor}
        />
      </svg>

      {/* Wordmark: StaySo (Navy) Clean (Teal) + SOLUTIONS tracked wide underneath */}
      <div className="flex flex-col leading-none">
        <div className="flex items-baseline tracking-tight font-extrabold text-xl sm:text-2xl">
          <span style={{ color: navyColor }}>StaySo</span>
          <span style={{ color: tealColor }} className="ml-1">
            Clean
          </span>
        </div>
        <span
          style={{ color: navyColor }}
          className="text-[9px] sm:text-[10px] font-bold tracking-[0.34em] uppercase mt-1 pl-0.5"
        >
          SOLUTIONS
        </span>
      </div>
    </div>
  );
}

// ============================================================================
// DATA & PRICING CONFIGURATION
// ============================================================================

const HOME_TIERS = [
  {
    id: 'studio',
    label: 'Studio',
    shortLabel: 'Studio',
    specs: 'Up to 700 sq ft • 1 Bath',
    deepPrice: 169,
    standardPrice: 110,
    movePrice: 219,
    constructionPrice: 259,
    estimatedHours: 3.0,
    requiresEstimate: false,
    deepDescription:
      'Detailed one-time deep cleaning for a studio or efficiency unit up to 700 square feet and one bathroom, in normal-to-moderate condition. Includes everything in Standard Cleaning plus detailed cleaning of baseboards, fixtures, and buildup.'
  },
  {
    id: '1bed',
    label: '1 Bed / 1 Bath',
    shortLabel: '1 Bed / 1 Bath',
    specs: 'Up to 1,000 sq ft • 1 Bath',
    deepPrice: 189,
    standardPrice: 125,
    movePrice: 245,
    constructionPrice: 289,
    estimatedHours: 3.5,
    requiresEstimate: false,
    deepDescription:
      'Detailed one-time deep cleaning for a one-bedroom, one-bathroom home or apartment up to 1,000 square feet, in normal-to-moderate condition. Includes everything in Standard Cleaning plus detailed cleaning of baseboards, fixtures, and buildup.'
  },
  {
    id: '2bed',
    label: '2 Beds / Up to 2 Bath',
    shortLabel: '2 Bed / 2 Bath',
    specs: 'Up to 1,500 sq ft • Up to 2 Baths',
    deepPrice: 229,
    standardPrice: 149,
    movePrice: 289,
    constructionPrice: 339,
    estimatedHours: 4.5,
    requiresEstimate: false,
    deepDescription:
      'Detailed one-time deep cleaning for a two-bedroom home or apartment with up to two bathrooms and up to 1,500 square feet, in normal-to-moderate condition. Includes everything in Standard Cleaning plus detailed cleaning of baseboards, fixtures, and buildup.'
  },
  {
    id: '3bed',
    label: '3 Bed / Up to 2 Bath',
    shortLabel: '3 Bed / 2 Bath',
    specs: 'Up to 2,000 sq ft • Up to 2 Baths',
    deepPrice: 269,
    standardPrice: 175,
    movePrice: 339,
    constructionPrice: 399,
    estimatedHours: 5.5,
    requiresEstimate: false,
    deepDescription:
      'Detailed one-time deep cleaning for a three-bedroom home with up to two bathrooms and up to 2,000 square feet, in normal-to-moderate condition. Includes everything in Standard Cleaning plus detailed cleaning of baseboards, fixtures, and buildup.'
  },
  {
    id: '4bed',
    label: '4 Bed / Up to 3 Bath',
    shortLabel: '4 Bed / 3 Bath',
    specs: 'Up to 3,000 sq ft • Up to 3 Baths',
    deepPrice: 349,
    standardPrice: 225,
    movePrice: 419,
    constructionPrice: 489,
    estimatedHours: 6.5,
    requiresEstimate: false,
    deepDescription:
      'Detailed one-time deep cleaning for a four-bedroom home with up to three bathrooms and up to 3,000 square feet, in normal-to-moderate condition. Includes everything in Standard Cleaning plus detailed cleaning of baseboards, fixtures, and buildup.'
  },
  {
    id: '5plus',
    label: '5+ Bedroom (Estimate Required)',
    shortLabel: '5+ Bed',
    specs: '3,000+ sq ft • Custom Estimate',
    deepPrice: 429,
    standardPrice: 279,
    movePrice: 499,
    constructionPrice: 579,
    estimatedHours: 8.0,
    requiresEstimate: true,
    deepDescription:
      'Detailed deep cleaning for homes with five or more bedrooms. Pricing starts at $429 and requires an estimate before booking. The final price and scheduled duration depend on square footage, number of bathrooms, and home condition.'
  }
];

const SERVICES = [
  {
    id: 'deep',
    name: 'Deep House Cleaning',
    shortName: 'Deep Cleaning',
    tagline: 'Rates by home size from Studio ($169) to 5+ Bed ($429+)',
    basePrice: 169,
    estimatedHours: 3.0,
    icon: Sparkles,
    badge: 'Exact Tiered Pricing',
    description:
      'Detailed one-time deep cleaning for homes in normal-to-moderate condition. Includes everything in Standard Cleaning plus intensive baseboard, fixture, desert dust, and hard-water buildup detailing.',
    included: [
      'Studio ($169) • 1 Bed/1 Bath ($189) • 2 Bed/2 Bath ($229)',
      '3 Bed/2 Bath ($269) • 4 Bed/3 Bath ($349) • 5+ Bed ($429+)',
      'Hand-washing baseboards, door frames, light switches & outlets',
      'Hard-water scale & soap scum removal on shower glass & faucets',
      'Window sills, tracks, exterior cabinets & heavy dust extraction'
    ]
  },
  {
    id: 'standard',
    name: 'Standard Recurring Cleaning',
    shortName: 'Standard Clean',
    tagline: 'Consistent, reliable upkeep for busy El Paso families',
    basePrice: 110,
    estimatedHours: 2.5,
    icon: Home,
    badge: 'Save Up to 20%',
    description:
      'Keep your home fresh, sanitized, and stress-free every week, bi-weekly, or monthly with our disciplined room-by-room checklist.',
    included: [
      'Dusting all accessible surfaces, shelves & ceiling fans',
      'Kitchen counters, sink scrubbing, exterior appliances & stovetop',
      'Bathroom toilets, showers, tubs, mirrors & chrome polishing',
      'HEPA-filter vacuuming & damp mopping of all tile, wood & carpets',
      'Trash removal & tidy finishing touches in every room'
    ]
  },
  {
    id: 'move',
    name: 'Move-In / Move-Out & PCS Clean',
    shortName: 'Move-In / PCS',
    tagline: 'Inspection-ready cleans for Fort Bliss PCS & property turnovers',
    basePrice: 219,
    estimatedHours: 4.5,
    icon: Truck,
    badge: 'PCS Inspection Ready',
    description:
      'Built by veterans who know inspection standards. Ensure you pass housing/landlord walkthroughs or step into a sanitized new home.',
    included: [
      'Complete empty-home top-to-bottom deep sanitization',
      'Inside all kitchen & bathroom cabinets, drawers & pantries',
      'Inside standard oven & refrigerator/freezer sanitization',
      'Closet shelving, baseboards, blinds & interior window glass',
      'Detailed inspection checklist documentation upon completion'
    ]
  },
  {
    id: 'construction',
    name: 'Post-Construction & New-Build',
    shortName: 'Post-Construction',
    tagline: 'Fine drywall & silica dust removal for El Paso new builds',
    basePrice: 259,
    estimatedHours: 5.5,
    icon: Hammer,
    badge: 'New Home Specialist',
    description:
      'Moving into a brand-new build in Eastlake, Horizon City, or the Westside? We remove fine construction dust from every surface and vent.',
    included: [
      'Multi-stage HEPA vacuuming of walls, ceilings, vents & floors',
      'Removal of sticker residue, paint specks & fine drywall dust',
      'Full sanitization of brand-new cabinetry, fixtures & appliances',
      'Interior window panes, tracks & sliding glass door detailing',
      'Garage sweep & entryway pressure-wipe'
    ]
  }
];

const FREQUENCIES = [
  { id: 'onetime', label: 'One-Time', discount: 0, badge: '' },
  { id: 'monthly', label: 'Monthly', discount: 0.1, badge: 'Save 10%' },
  { id: 'biweekly', label: 'Bi-Weekly', discount: 0.15, badge: 'Save 15%' },
  { id: 'weekly', label: 'Weekly', discount: 0.2, badge: 'Save 20%' }
];

const ADDONS = [
  { id: 'oven', label: 'Inside Oven Deep Degrease', price: 35, hours: 0.5 },
  { id: 'fridge', label: 'Inside Refrigerator & Freezer', price: 35, hours: 0.5 },
  { id: 'windows', label: 'Interior Windows & Tracks', price: 45, hours: 0.75 },
  { id: 'blinds', label: 'Desert Dust Blinds Hand-Wipe', price: 40, hours: 0.75 },
  { id: 'garage', label: 'Garage Sweep & Cobweb Clear', price: 30, hours: 0.5 }
];

const SERVICE_AREAS = [
  {
    id: 'east',
    name: 'East El Paso & Eastlake',
    zips: '79936, 79938, 79928',
    highlight: 'Fastest daily crew availability',
    notes: 'Serving Pebble Hills, Tierra Este, Eastlake, and surrounding communities with same-week recurring slots.'
  },
  {
    id: 'socorro',
    name: 'Socorro & Mission Valley',
    zips: '79927, 79907, 79915',
    highlight: 'Home Base & Local Neighbors',
    notes: 'Our local roots! Zero travel fees and priority scheduling throughout Socorro, Sparks, and Lower Valley.'
  },
  {
    id: 'horizon',
    name: 'Horizon City',
    zips: '79928',
    highlight: 'New-Build & Family Specialists',
    notes: 'Trusted by Horizon City homeowners for post-construction dust removal and bi-weekly family upkeep.'
  },
  {
    id: 'fortbliss',
    name: 'Fort Bliss & Northeast',
    zips: '79904, 79906, 79924, 79934',
    highlight: 'PCS & Military Family Hub',
    notes: '10% Military & Veteran discount automatically applied. Guaranteed to meet on-post and off-post PCS inspection checklists.'
  },
  {
    id: 'westside',
    name: 'Westside & Upper Valley',
    zips: '79912, 79922, 79932',
    highlight: 'Full Deep & Recurring Care',
    notes: 'Serving Coronado, Franklin Hills, Canutillo, and Upper Valley residences with insured, background-checked teams.'
  },
  {
    id: 'central',
    name: 'Central & Kern Place',
    zips: '79901, 79902, 79903, 79930',
    highlight: 'Historic & Modern Homes',
    notes: 'Gentle, surface-safe care for classic Central El Paso hardwood floors, tilework, and historic residences.'
  }
];

const FAQS = [
  {
    question: 'Do I need to provide cleaning supplies or equipment?',
    answer:
      'No! Our team arrives fully equipped with commercial-grade HEPA vacuums, microfiber systems, and eco-friendly, pet-safe cleaning solutions. If you prefer a specific product used on delicate surfaces (like custom marble or oiled wood), just let us know.'
  },
  {
    question: 'How does your Fort Bliss PCS & Military Discount work?',
    answer:
      'As a veteran-owned and operated business, we proudly offer 10% off any service for Active Duty Military, Veterans, Reserves/National Guard, and El Paso First Responders. Simply toggle the discount in our quote calculator or mention it when booking.'
  },
  {
    question: 'Are your cleaners background-checked and insured?',
    answer:
      '100%. We are a family-run company—we never send unvetted day laborers into your home. Every StaySo Clean Solutions team member passes thorough background checks, receives hands-on training, and is covered by our general liability insurance and bonding.'
  },
  {
    question: 'What if I am not completely satisfied with my cleaning?',
    answer:
      'Every service is backed by our 24-Hour Spotless Guarantee. If we missed any detail, contact us at (915) 292-1052 within 24 hours and our team will promptly return to make it right at zero cost to you.'
  },
  {
    question: 'Are your products safe for children and pets?',
    answer:
      'Yes. We prioritize non-toxic, biodegradable, family- and pet-friendly cleaning solutions that sanitize effectively without leaving harsh chemical fumes behind.'
  },
  {
    question: 'How do you handle El Paso desert dust and hard water?',
    answer:
      'Living in the Sun City means dealing with fine desert dust after windstorms and mineral-rich water. Our checklists specifically target window tracks, blinds, ceiling fans, and glass/chrome fixtures with specialized mineral-safe treatments.'
  }
];

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  useEffect(() => {
    const scriptId = 'housecall-pro-online-booking-script';

    if (document.getElementById(scriptId)) return;

    const script = document.createElement('script');
    script.id = scriptId;
    script.async = true;
    script.src =
      'https://online-booking.housecallpro.com/script.js?token=fde59254419d42ea873b0f791b03f4d5&orgName=StaySo-Clean-Solutions-llc';
    document.body.appendChild(script);
  }, []);

  const openHousecallBooking = () => {
    if (window.HCPWidget?.openModal) {
      window.HCPWidget.openModal();
      return;
    }

    window.open(HCP_BOOKING_URL, '_blank', 'noopener,noreferrer');
  };

  // Navigation & Modal State
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Interactive Quote Calculator State (Defaults to Deep Cleaning & 3 Bed / Up to 2 Bath)
  const [selectedServiceId, setSelectedServiceId] = useState('deep');
  const [selectedTierId, setSelectedTierId] = useState('3bed');
  const [frequencyId, setFrequencyId] = useState('onetime');
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [militaryDiscount, setMilitaryDiscount] = useState(false);

  // Service Area Explorer State
  const [activeAreaId, setActiveAreaId] = useState('east');

  // FAQ Accordion State
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  // Smooth Scroll Helper
  const scrollToSection = (sectionId) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Select Service from Card & Scroll to Quote Calculator
  const handleSelectServiceForQuote = (serviceId) => {
    setSelectedServiceId(serviceId);
    if (serviceId === 'standard') {
      setFrequencyId('biweekly');
    } else {
      setFrequencyId('onetime');
    }
    scrollToSection('quote-calculator');
  };

  // Toggle Add-on Checkbox
  const toggleAddon = (addonId) => {
    setSelectedAddons((prev) =>
      prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId]
    );
  };

  // Real-time price and duration calculation
  const quoteBreakdown = useMemo(() => {
    const service = SERVICES.find((s) => s.id === selectedServiceId) || SERVICES[0];
    const tier = HOME_TIERS.find((t) => t.id === selectedTierId) || HOME_TIERS[3];
    const freq = FREQUENCIES.find((f) => f.id === frequencyId) || FREQUENCIES[0];

    let tierBasePrice = tier.deepPrice;
    if (selectedServiceId === 'standard') {
      tierBasePrice = tier.standardPrice;
    } else if (selectedServiceId === 'move') {
      tierBasePrice = tier.movePrice;
    } else if (selectedServiceId === 'construction') {
      tierBasePrice = tier.constructionPrice;
    }

    const activeAddonObjects = ADDONS.filter((a) => selectedAddons.includes(a.id));
    const addonsTotal = activeAddonObjects.reduce((sum, item) => sum + item.price, 0);
    const addonsHours = activeAddonObjects.reduce((sum, item) => sum + item.hours, 0);

    const subtotal = tierBasePrice + addonsTotal;

    // Recurring frequency discount applies to Standard Recurring Cleaning
    const effectiveFreqDiscount = selectedServiceId === 'standard' ? freq.discount : 0;

    const frequencySavings = Math.round(subtotal * effectiveFreqDiscount);
    const afterFreqTotal = subtotal - frequencySavings;

    const militarySavings = militaryDiscount ? Math.round(afterFreqTotal * 0.1) : 0;
    const finalTotal = Math.max(85, afterFreqTotal - militarySavings);

    const baseHours =
      selectedServiceId === 'standard'
        ? Math.max(2.0, tier.estimatedHours - 1.0)
        : selectedServiceId === 'move'
        ? tier.estimatedHours + 1.0
        : selectedServiceId === 'construction'
        ? tier.estimatedHours + 1.5
        : tier.estimatedHours;

    const totalHours = (baseHours + addonsHours).toFixed(1);

    return {
      service,
      tier,
      freq,
      tierBasePrice,
      activeAddonObjects,
      addonsTotal,
      subtotal,
      frequencySavings,
      militarySavings,
      finalTotal,
      totalHours,
      requiresEstimate: tier.requiresEstimate
    };
  }, [selectedServiceId, selectedTierId, frequencyId, selectedAddons, militaryDiscount]);

  const activeArea = SERVICE_AREAS.find((a) => a.id === activeAreaId) || SERVICE_AREAS[0];

  return (
    <div className="min-h-screen bg-[#F8F4EC] text-[#03254C] font-sans antialiased pb-20 md:pb-0">
      {/* ====================================================================
          TOP UTILITY ANNOUNCEMENT BAR
      ==================================================================== */}
      <div className="bg-[#03254C] text-[#F8F4EC] text-xs sm:text-sm py-2 px-4 border-b border-[#06356B]">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 text-[#F2B21B] font-semibold">
              <Star className="w-3.5 h-3.5 fill-[#F2B21B] text-[#F2B21B]" />
              Veteran-Owned & Family-Run
            </span>
            <span className="hidden sm:inline text-[#F8F4EC]/40">|</span>
            <span className="hidden sm:inline text-[#F8F4EC]/90">
              Proudly Serving El Paso, Socorro, Horizon City & Fort Bliss
            </span>
          </div>
          <div className="flex items-center gap-4 ml-auto sm:ml-0">
            <span className="text-[#F2B21B] font-semibold hidden md:inline">
              10% Off Military & First Responders
            </span>
            <a
              href="tel:+19152921052"
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#F2B21B] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#0B877D]" />
              (915) 292-1052
            </a>
          </div>
        </div>
      </div>

      {/* ====================================================================
          STICKY HEADER NAVIGATION
      ==================================================================== */}
      <header className="sticky top-0 z-40 bg-[#F8F4EC]/95 backdrop-blur-md border-b border-[#03254C]/10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Brand Logo */}
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group focus:outline-none"
            >
              <StaySoLogo />
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-3 xl:gap-6 text-sm font-bold text-[#03254C]">
              <button
                onClick={() => scrollToSection('services')}
                className="hover:text-[#0B877D] transition-colors"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection('quote-calculator')}
                className="hover:text-[#0B877D] transition-colors"
              >
                Instant Quote
              </button>
              <button
                onClick={() => scrollToSection('about-us')}
                className="hover:text-[#0B877D] transition-colors"
              >
                About Us
              </button>
              <button
                onClick={() => scrollToSection('why-us')}
                className="hover:text-[#0B877D] transition-colors"
              >
                Our Difference
              </button>
              <button
                onClick={() => scrollToSection('service-areas')}
                className="hover:text-[#0B877D] transition-colors"
              >
                El Paso Areas
              </button>
              <button
                onClick={() => scrollToSection('faq')}
                className="hover:text-[#0B877D] transition-colors"
              >
                FAQ
              </button>
            </nav>

            {/* Desktop Action Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="tel:+19152921052"
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-bold text-[#03254C] bg-white border border-[#03254C]/15 hover:border-[#0B877D] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#0B877D]" />
                (915) 292-1052
              </a>
              <button
                onClick={() => scrollToSection('quote-calculator')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-[#0B877D] hover:bg-[#09726A] shadow-sm hover:shadow transition-all"
              >
                Get Instant Quote
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile Quick Call & Hamburger */}
            <div className="flex items-center gap-2 lg:hidden">
              <a
                href="tel:+19152921052"
                aria-label="Call StaySo Clean Solutions"
                className="inline-flex items-center justify-center p-2.5 rounded-xl bg-white text-[#0B877D] border border-[#0B877D]/30"
              >
                <Phone className="w-5 h-5" />
              </a>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle menu"
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation"
                className="inline-flex items-center justify-center p-2.5 rounded-xl text-[#03254C] hover:bg-white/80"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <nav id="mobile-navigation" aria-label="Mobile navigation" className="lg:hidden bg-white border-t border-[#03254C]/10 px-4 pt-3 pb-6 space-y-2 shadow-xl">
            {[
              { label: 'Cleaning Services', id: 'services' },
              { label: 'Instant Pricing Calculator', id: 'quote-calculator' },
              { label: 'About Us', id: 'about-us' },
              { label: 'Why Choose StaySo Clean Solutions', id: 'why-us' },
              { label: 'El Paso Service Areas', id: 'service-areas' },
              { label: 'Frequently Asked Questions', id: 'faq' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-left px-4 py-3 rounded-xl text-base font-bold text-[#03254C] hover:bg-[#F8F4EC] hover:text-[#0B877D] transition-colors"
              >
                {item.label}
              </button>
            ))}
            <div className="pt-3 border-t border-[#03254C]/10 flex flex-col gap-2.5">
              <button
                onClick={() => scrollToSection('quote-calculator')}
                className="w-full py-3.5 px-4 rounded-xl bg-[#0B877D] text-white font-bold text-center shadow-sm"
              >
                Calculate Instant Quote
              </button>
              <a
                href="tel:+19152921052"
                className="w-full py-3 px-4 rounded-xl bg-[#03254C] text-white font-bold text-center flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#F2B21B]" />
                Call (915) 292-1052
              </a>
            </div>
          </nav>
        )}
      </header>

      {/* ====================================================================
          HERO SECTION
      ==================================================================== */}
      <section
        id="top"
        className="relative overflow-hidden bg-gradient-to-b from-[#03254C] via-[#03254C] to-[#043263] text-white pt-10 pb-16 sm:pt-16 sm:pb-24"
      >
        {/* Subtle Decorative Background Glow */}
        <div className="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 rounded-full bg-[#0B877D]/20 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-96 h-96 rounded-full bg-[#F2B21B]/15 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Left Copy */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#021B38]/90 border border-[#F2B21B]/50 text-[#F2B21B] text-xs sm:text-sm font-semibold shadow-sm">
                <Award className="w-4 h-4 text-[#F2B21B]" />
                <span>Veteran-Owned • Family-Operated • El Paso Local</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight leading-[1.12] text-white">
                Spotless El Paso Homes, Cleaned with{' '}
                <span className="text-[#F2B21B]">Veteran Precision</span> &amp;{' '}
                <span className="text-teal-300">Family Care.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#F8F4EC]/85 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                From recurring family upkeep in Socorro &amp; Eastlake to inspection-ready Fort
                Bliss PCS move-out cleans, StaySo Clean Solutions delivers background-checked
                reliability, eco-friendly products, and a 100% spotless guarantee.
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                <button
                  onClick={() => scrollToSection('quote-calculator')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl text-base font-extrabold bg-[#0B877D] hover:bg-[#0E9F93] text-white shadow-lg shadow-[#0B877D]/30 transition-all transform hover:-translate-y-0.5"
                >
                  Get Your Instant Quote
                  <ArrowRight className="w-5 h-5" />
                </button>
                <a
                  href="tel:+19152921052"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl text-base font-bold bg-white/10 hover:bg-white/15 text-white border border-white/20 transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#F2B21B]" />
                  Call (915) 292-1052
                </a>
              </div>

              {/* Trust Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/15 text-left">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-teal-300 shrink-0" />
                  <span className="text-xs sm:text-sm font-medium text-[#F8F4EC]">
                    Insured &amp; Bonded
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-teal-300 shrink-0" />
                  <span className="text-xs sm:text-sm font-medium text-[#F8F4EC]">
                    Vetted Family Team
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <BadgeCheck className="w-5 h-5 text-[#F2B21B] shrink-0" />
                  <span className="text-xs sm:text-sm font-medium text-[#F8F4EC]">
                    10% Military Off
                  </span>
                </div>
              </div>
            </div>

            {/* Hero Right Interactive Quick-Start Card */}
            <div className="lg:col-span-5">
              <div className="bg-white text-[#03254C] rounded-2xl p-6 sm:p-8 shadow-2xl border border-[#03254C]/10">
                <div className="flex items-center justify-between border-b border-[#03254C]/10 pb-4 mb-5">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#0B877D]">
                      Published Tier Pricing
                    </span>
                    <h2 className="text-xl font-extrabold text-[#03254C] mt-0.5">
                      See Your El Paso Home Price
                    </h2>
                  </div>
                  <div className="w-11 h-11 rounded-xl bg-[#F8F4EC] border border-[#F2B21B]/50 flex items-center justify-center text-[#F2B21B]">
                    <Sparkles className="w-6 h-6" />
                  </div>
                </div>

                {/* Quick Preview Controls */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#03254C]/65 mb-1.5">
                      1. Cleaning Type
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {SERVICES.map((srv) => (
                        <button
                          key={srv.id}
                          type="button"
                          onClick={() => {
                            setSelectedServiceId(srv.id);
                            setFrequencyId(srv.id === 'standard' ? 'biweekly' : 'onetime');
                          }}
                          className={`px-3 py-2.5 rounded-xl text-xs font-bold text-left border transition-all ${
                            selectedServiceId === srv.id
                              ? 'bg-[#03254C] text-white border-[#03254C] shadow-sm'
                              : 'bg-[#F8F4EC] text-[#03254C] border-[#03254C]/15 hover:border-[#0B877D]'
                          }`}
                        >
                          {srv.shortName}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#03254C]/65 mb-1.5">
                      2. Home Layout &amp; Size
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                      {HOME_TIERS.map((tier) => (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() => setSelectedTierId(tier.id)}
                          className={`p-2 rounded-xl text-left border transition-all ${
                            selectedTierId === tier.id
                              ? 'bg-[#0B877D] text-white border-[#0B877D] shadow-sm'
                              : 'bg-[#F8F4EC] text-[#03254C] border-[#03254C]/15 hover:border-[#0B877D]'
                          }`}
                        >
                          <div className="text-[11px] font-extrabold leading-tight">
                            {tier.shortLabel}
                          </div>
                          <div
                            className={`text-[10px] mt-0.5 ${
                              selectedTierId === tier.id ? 'text-white/85' : 'text-[#03254C]/65'
                            }`}
                          >
                            {tier.id === '5plus' ? '3,000+ sq ft' : tier.specs.split('•')[0].trim()}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Military Toggle */}
                  <label className="flex items-center justify-between p-3 rounded-xl bg-[#F8F4EC] border border-[#F2B21B]/60 cursor-pointer">
                    <div className="flex items-center gap-2.5">
                      <Star className="w-4 h-4 text-[#F2B21B] fill-[#F2B21B] shrink-0" />
                      <span className="text-xs font-bold text-[#03254C]">
                        Military / Veteran / First Responder (10% Off)
                      </span>
                    </div>
                    <input
                      type="checkbox"
                      checked={militaryDiscount}
                      onChange={(e) => setMilitaryDiscount(e.target.checked)}
                      className="w-4 h-4 accent-[#0B877D] rounded"
                    />
                  </label>

                  {/* Live Estimate Readout */}
                  <div className="bg-[#03254C] text-white rounded-xl p-4 flex items-center justify-between gap-3">
                    <div>
                      <span className="text-xs text-[#F8F4EC]/75 block">
                        {quoteBreakdown.requiresEstimate
                          ? 'Starting Price (Estimate Required)'
                          : `${quoteBreakdown.service.shortName} • ${quoteBreakdown.tier.shortLabel}`}
                      </span>
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-extrabold text-[#F2B21B]">
                          ${quoteBreakdown.finalTotal}
                          {quoteBreakdown.requiresEstimate ? '+' : ''}
                        </span>
                        <span className="text-xs text-[#F8F4EC]/75">
                          {quoteBreakdown.requiresEstimate
                            ? 'custom quote'
                            : `(~${quoteBreakdown.totalHours} hrs)`}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => scrollToSection('quote-calculator')}
                      className="px-4 py-2.5 rounded-lg bg-[#0B877D] hover:bg-[#0E9F93] text-white text-xs font-extrabold transition-colors shrink-0"
                    >
                      {quoteBreakdown.requiresEstimate ? 'Request Estimate' : 'Customize & Book'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SERVICES SECTION
      ==================================================================== */}
      <section id="services" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#0B877D] mb-2">
            Tailored For Sun City Homes
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#03254C] tracking-tight">
            House Cleaning Services Built Around Your Life
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#03254C]/75">
            Whether you need reliable weekly family upkeep or a white-glove PCS move-out inspection
            clean, we bring disciplined checklists and eco-friendly care.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {SERVICES.map((service) => {
            const IconComponent = service.icon;
            const isSelected = selectedServiceId === service.id;

            return (
              <div
                key={service.id}
                className={`flex flex-col justify-between rounded-2xl p-6 sm:p-8 bg-white border transition-all ${
                  isSelected
                    ? 'border-[#0B877D] ring-2 ring-[#0B877D]/20 shadow-lg'
                    : 'border-[#03254C]/12 shadow-sm hover:shadow-md hover:border-[#0B877D]/50'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-12 h-12 rounded-xl bg-[#03254C] text-[#F2B21B] flex items-center justify-center shrink-0">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#0B877D]/10 text-[#0B877D] border border-[#0B877D]/25 mb-1">
                          {service.badge}
                        </span>
                        <h3 className="text-xl font-extrabold text-[#03254C]">{service.name}</h3>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-xs text-[#03254C]/60 block">Starting at</span>
                      <span className="text-2xl font-extrabold text-[#03254C]">
                        ${service.basePrice}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-[#03254C]/75 leading-relaxed mb-5">
                    {service.description}
                  </p>

                  <div className="space-y-2.5 border-t border-[#03254C]/10 pt-4 mb-6">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#03254C]/50 block">
                      What&apos;s Included:
                    </span>
                    {service.included.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-[#03254C]/85"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#0B877D] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectServiceForQuote(service.id)}
                  className="w-full py-3.5 px-5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 bg-[#03254C] hover:bg-[#0B877D] text-white transition-colors"
                >
                  Select &amp; Calculate Price
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* ====================================================================
          INTERACTIVE INSTANT QUOTE & BOOKING CALCULATOR
      ==================================================================== */}
      <section
        id="quote-calculator"
        className="py-16 sm:py-24 bg-[#03254C] text-white px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#F2B21B] mb-2">
              Transparent Upfront Pricing
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Instant El Paso Cleaning Quote Calculator
            </h2>
            <p className="mt-3 text-[#F8F4EC]/85 text-base sm:text-lg">
              Customize your home size, cleaning depth, and frequency to see real-time pricing—no
              hidden fees or pushy sales calls.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Calculator Controls (Left 7 Cols) */}
            <div className="lg:col-span-7 bg-[#021B38]/90 border border-white/15 rounded-2xl p-6 sm:p-8 space-y-8">
              {/* Step 1: Service Type */}
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2 mb-3">
                  <span className="w-6 h-6 rounded-full bg-[#F2B21B] text-[#03254C] text-xs font-extrabold flex items-center justify-center">
                    1
                  </span>
                  Choose Your Service Type
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {SERVICES.map((srv) => (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => {
                        setSelectedServiceId(srv.id);
                        setFrequencyId(srv.id === 'standard' ? 'biweekly' : 'onetime');
                      }}
                      className={`p-4 rounded-xl text-left border transition-all ${
                        selectedServiceId === srv.id
                          ? 'bg-[#0B877D]/30 border-[#0B877D] text-white shadow-sm ring-1 ring-[#0B877D]'
                          : 'bg-[#03254C]/70 border-white/15 text-[#F8F4EC]/80 hover:border-white/35'
                      }`}
                    >
                      <div className="flex items-center justify-between font-bold text-sm">
                        <span>{srv.shortName}</span>
                        <span className="text-[#F2B21B]">${srv.basePrice}+</span>
                      </div>
                      <p className="text-xs text-[#F8F4EC]/65 mt-1 line-clamp-1">{srv.tagline}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Home layout and square footage tier */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#F2B21B] text-[#03254C] text-xs font-extrabold flex items-center justify-center">
                      2
                    </span>
                    Select Home Layout &amp; Square Footage
                  </h3>
                  {selectedServiceId === 'deep' && (
                    <span className="text-xs font-semibold text-[#F2B21B] bg-[#F2B21B]/15 px-2.5 py-1 rounded-full border border-[#F2B21B]/35">
                      Exact Deep Cleaning Rates
                    </span>
                  )}
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  {HOME_TIERS.map((tier) => {
                    const isSelected = selectedTierId === tier.id;
                    const displayPrice =
                      selectedServiceId === 'standard'
                        ? tier.standardPrice
                        : selectedServiceId === 'move'
                        ? tier.movePrice
                        : selectedServiceId === 'construction'
                        ? tier.constructionPrice
                        : tier.deepPrice;

                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setSelectedTierId(tier.id)}
                        className={`p-4 rounded-xl text-left border transition-all flex flex-col justify-between ${
                          isSelected
                            ? 'bg-[#0B877D]/30 border-[#0B877D] text-white shadow-md ring-1 ring-[#0B877D]'
                            : 'bg-[#03254C]/70 border-white/15 text-[#F8F4EC]/85 hover:border-white/35'
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-extrabold text-sm text-white leading-snug">
                              {tier.label}
                            </span>
                            <span
                              className={`text-sm font-extrabold shrink-0 ${
                                tier.requiresEstimate ? 'text-[#F2B21B]' : 'text-teal-300'
                              }`}
                            >
                              ${displayPrice}
                              {tier.requiresEstimate ? '+' : ''}
                            </span>
                          </div>
                          <div className="text-xs font-semibold text-[#F8F4EC]/65 mt-1">
                            {tier.specs}
                          </div>
                        </div>
                        <p className="text-[11px] text-[#F8F4EC]/60 mt-2.5 line-clamp-2 leading-relaxed">
                          {tier.deepDescription}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Tier Full Condition & Scope Note */}
                <div className="mt-3 p-3.5 rounded-xl bg-[#03254C] border border-white/15 flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-[#F2B21B] shrink-0 mt-0.5" />
                  <p className="text-xs text-[#F8F4EC]/85 leading-relaxed">
                    <strong className="text-white">{quoteBreakdown.tier.label}:</strong>{' '}
                    {quoteBreakdown.tier.deepDescription}
                  </p>
                </div>
              </div>

              {/* Step 3: Frequency */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <h3 className="text-base font-bold text-white flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-[#F2B21B] text-[#03254C] text-xs font-extrabold flex items-center justify-center">
                      3
                    </span>
                    Cleaning Frequency
                  </h3>
                  {selectedServiceId !== 'standard' && (
                    <span className="text-xs text-[#F2B21B]">
                      One-time specialty service (switch to Standard Clean for recurring discounts)
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {FREQUENCIES.map((freq) => {
                    const disabled = selectedServiceId !== 'standard' && freq.id !== 'onetime';

                    return (
                      <button
                        key={freq.id}
                        type="button"
                        disabled={disabled}
                        onClick={() => setFrequencyId(freq.id)}
                        className={`p-3 rounded-xl border text-center transition-all ${
                          disabled
                            ? 'opacity-40 cursor-not-allowed bg-[#03254C]/50 border-white/10 text-[#F8F4EC]/40'
                            : frequencyId === freq.id
                            ? 'bg-[#0B877D]/30 border-[#0B877D] text-white'
                            : 'bg-[#03254C]/70 border-white/15 text-[#F8F4EC]/80 hover:border-white/35'
                        }`}
                      >
                        <div className="font-bold text-sm">{freq.label}</div>
                        {freq.badge ? (
                          <span className="inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-[#0B877D]/30 text-teal-200">
                            {freq.badge}
                          </span>
                        ) : (
                          <span className="inline-block mt-1 text-[10px] text-[#F8F4EC]/60">
                            One-Time Rate
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 4: Optional Add-Ons */}
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2 mb-3">
                  <span className="w-6 h-6 rounded-full bg-[#F2B21B] text-[#03254C] text-xs font-extrabold flex items-center justify-center">
                    4
                  </span>
                  Optional Detail Add-Ons
                </h3>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {ADDONS.map((addon) => {
                    const checked = selectedAddons.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        className={`flex items-center justify-between p-3.5 rounded-xl border text-left transition-all ${
                          checked
                            ? 'bg-[#0B877D]/30 border-[#0B877D] text-white'
                            : 'bg-[#03254C]/70 border-white/15 text-[#F8F4EC]/80 hover:border-white/35'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`w-4 h-4 rounded flex items-center justify-center border ${
                              checked
                                ? 'bg-[#0B877D] border-[#0B877D] text-white'
                                : 'border-white/40'
                            }`}
                          >
                            {checked && <CheckCircle2 className="w-3.5 h-3.5" />}
                          </div>
                          <span className="text-xs sm:text-sm font-semibold">{addon.label}</span>
                        </div>
                        <span className="text-xs font-bold text-[#F2B21B] ml-2">
                          +${addon.price}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 5: Military / First Responder Hero Discount */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setMilitaryDiscount(!militaryDiscount)}
                  className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all ${
                    militaryDiscount
                      ? 'bg-[#F2B21B]/20 border-[#F2B21B] text-white'
                      : 'bg-[#03254C]/80 border-white/15 text-[#F8F4EC]/80 hover:border-[#F2B21B]/60'
                  }`}
                >
                  <div className="flex items-center gap-3 text-left">
                    <div className="w-10 h-10 rounded-xl bg-[#F2B21B]/20 border border-[#F2B21B]/50 flex items-center justify-center text-[#F2B21B] shrink-0">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-sm text-[#F2B21B]">
                        Apply 10% Military, Veteran &amp; First Responder Discount
                      </div>
                      <div className="text-xs text-[#F8F4EC]/70">
                        Honoring Fort Bliss service members, veterans, police, fire &amp; EMS
                      </div>
                    </div>
                  </div>
                  <div
                    className={`px-3 py-1.5 rounded-lg text-xs font-extrabold shrink-0 ${
                      militaryDiscount
                        ? 'bg-[#F2B21B] text-[#03254C]'
                        : 'bg-[#021B38] text-[#F8F4EC] border border-white/20'
                    }`}
                  >
                    {militaryDiscount ? 'Applied ✓' : 'Apply 10%'}
                  </div>
                </button>
              </div>
            </div>

            {/* Live Summary Card (Right 5 Cols) */}
            <div className="lg:col-span-5 bg-white text-[#03254C] rounded-2xl p-6 sm:p-8 shadow-2xl border border-[#03254C]/15 sticky top-24">
              <div className="flex items-center justify-between border-b border-[#03254C]/10 pb-4 mb-5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0B877D]">
                    Your Custom Estimate
                  </span>
                  <h3 className="text-xl font-extrabold text-[#03254C]">
                    {quoteBreakdown.service.name}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#F8F4EC] text-[#03254C] text-xs font-bold shrink-0">
                  <Clock className="w-3.5 h-3.5 text-[#0B877D]" />
                  {quoteBreakdown.requiresEstimate
                    ? 'Custom hrs'
                    : `~${quoteBreakdown.totalHours} hrs`}
                </span>
              </div>

              {/* 5+ Bedroom Estimate Required Alert Banner */}
              {quoteBreakdown.requiresEstimate && (
                <div className="mb-5 p-3.5 rounded-xl bg-[#F8F4EC] border border-[#F2B21B] text-[#03254C] text-xs leading-relaxed">
                  <div className="font-extrabold text-[#03254C] mb-0.5">
                    5+ Bedroom Custom Estimate Required
                  </div>
                  The base rate starts at <strong>${quoteBreakdown.tierBasePrice}</strong>. Final price and duration
                  depend on total square footage, number of bathrooms, and home condition.
                </div>
              )}

              {/* Itemized Breakdown */}
              <div className="space-y-3 text-sm border-b border-[#03254C]/10 pb-5 mb-5">
                <div className="flex justify-between gap-3 text-[#03254C]">
                  <span>
                    {quoteBreakdown.service.shortName} —{' '}
                    <strong>{quoteBreakdown.tier.label}</strong>
                  </span>
                  <span className="font-bold shrink-0">
                    ${quoteBreakdown.tierBasePrice}
                    {quoteBreakdown.requiresEstimate ? '+' : ''}
                  </span>
                </div>
                <div className="text-xs text-[#03254C]/65 -mt-1.5">{quoteBreakdown.tier.specs}</div>

                {quoteBreakdown.activeAddonObjects.map((addon) => (
                  <div key={addon.id} className="flex justify-between text-[#03254C]">
                    <span>+ {addon.label}</span>
                    <span className="font-semibold">${addon.price}</span>
                  </div>
                ))}

                {quoteBreakdown.frequencySavings > 0 && (
                  <div className="flex justify-between text-[#0B877D] font-bold">
                    <span>{quoteBreakdown.freq.label} Recurring Discount</span>
                    <span>-${quoteBreakdown.frequencySavings}</span>
                  </div>
                )}

                {quoteBreakdown.militarySavings > 0 && (
                  <div className="flex justify-between text-[#B47E06] font-bold">
                    <span>Veteran / Military / First Responder (10%)</span>
                    <span>-${quoteBreakdown.militarySavings}</span>
                  </div>
                )}
              </div>

              {/* Total Price */}
              <div className="flex items-baseline justify-between mb-6">
                <div>
                  <span className="text-sm font-bold text-[#03254C] block">
                    {quoteBreakdown.requiresEstimate ? 'Starting Estimate' : 'Estimated Total'}
                  </span>
                  <span className="text-xs text-[#03254C]/60">
                    All supplies &amp; equipment included
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-4xl font-extrabold text-[#03254C]">
                    ${quoteBreakdown.finalTotal}
                    {quoteBreakdown.requiresEstimate ? '+' : ''}
                  </span>
                  <span className="text-xs text-[#03254C]/60 block">
                    {quoteBreakdown.requiresEstimate
                      ? 'Estimate Required'
                      : quoteBreakdown.freq.id !== 'onetime' && selectedServiceId === 'standard'
                      ? `per ${quoteBreakdown.freq.label.toLowerCase()} visit`
                      : 'one-time clean'}
                  </span>
                </div>
              </div>

              {/* Book Action Button */}
              <button
                type="button"
                data-token="fde59254419d42ea873b0f791b03f4d5"
                data-orgname="StaySo-Clean-Solutions-llc"
                className={`hcp-button w-full py-4 px-6 rounded-xl font-extrabold text-base shadow-lg flex items-center justify-center gap-2 transition-all ${
                  quoteBreakdown.requiresEstimate
                    ? 'bg-[#F2B21B] hover:bg-[#E0A110] text-[#03254C] shadow-[#F2B21B]/25'
                    : 'bg-[#0B877D] hover:bg-[#09726A] text-white shadow-[#0B877D]/25'
                }`}
                onClick={openHousecallBooking}
              >
                <Calendar className="w-5 h-5" />
                Book Online
              </button>
              <p className="text-center text-xs text-[#03254C]/60 mt-3">
                Complete your booking securely through Housecall Pro.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="about-us" aria-labelledby="about-heading" className="bg-[#03254C] px-4 py-16 text-[#F8F4EC] sm:px-6 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <h2 id="about-heading" className="text-2xl font-extrabold sm:text-4xl">About Us</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed">
            StaySo Clean Solutions is a veteran-owned, family-run cleaning business founded in the
            Borderland. We serve El Paso, Socorro, Horizon City, and Fort Bliss.
          </p>
          <p className="mt-3 max-w-2xl leading-relaxed text-[#F8F4EC]/85">
            We help neighbors keep up with everyday cleaning, get a home ready for a move, and
            clean up after construction. We bring the supplies and use a checklist for each service,
            so you know what’s included before we arrive.
          </p>
        </div>
      </section>

      {/* ====================================================================
          WHY CHOOSE STAYSO CLEAN SOLUTIONS (THE VETERAN & FAMILY DIFFERENCE)
      ==================================================================== */}
      <section id="why-us" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#0B877D] mb-2">
            Why El Paso Trusts Us
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#03254C] tracking-tight">
            Military Discipline Meets Warm Family Hospitality
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#03254C]/75">
            We bring clear communication, punctual arrivals, and care for your home to every visit.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Award,
              title: 'Veteran-Owned Precision',
              desc: 'We operate with military-grade punctuality, clear communication, and systematic checklists so nothing gets overlooked.'
            },
            {
              icon: Heart,
              title: 'Family-Run & Pet-Safe',
              desc: 'We treat your home like our own. Our non-toxic, eco-friendly products keep your kids, dogs, and cats completely safe.'
            },
            {
              icon: Sun,
              title: 'El Paso Climate Specialists',
              desc: 'From fine desert windstorm dust to stubborn hard-water mineral spots, our tools are tailored to West Texas homes.'
            },
            {
              icon: ShieldCheck,
              title: '24-Hour Spotless Guarantee',
              desc: 'Fully insured, bonded, and background-checked. If any detail falls short, we return within 24 hours to make it right.'
            }
          ].map((pillar, index) => {
            const IconComp = pillar.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 border border-[#03254C]/12 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-xl bg-[#F8F4EC] text-[#0B877D] border border-[#0B877D]/25 flex items-center justify-center mb-4">
                  <IconComp className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-extrabold text-[#03254C] mb-2">{pillar.title}</h3>
                <p className="text-sm text-[#03254C]/75 leading-relaxed">{pillar.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ====================================================================
          EL PASO SERVICE AREAS
      ==================================================================== */}
      <section
        id="service-areas"
        className="py-16 sm:py-24 bg-[#F1ECE1] border-y border-[#03254C]/10 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl mx-auto">
            {/* Neighborhood Selector */}
            <div className="space-y-5">
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#0B877D] mb-2">
                  Local Coverage Across the Sun City
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-[#03254C] tracking-tight">
                  Proudly Serving Greater El Paso
                </h2>
                <p className="mt-2 text-[#03254C]/75 text-sm sm:text-base">
                  Tap a neighborhood below to view ZIP codes and tailored
                  service notes.
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {SERVICE_AREAS.map((area) => (
                  <button
                    key={area.id}
                    type="button"
                    onClick={() => setActiveAreaId(area.id)}
                    className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 border transition-all ${
                      activeAreaId === area.id
                        ? 'bg-[#03254C] text-white border-[#03254C] shadow-sm'
                        : 'bg-white text-[#03254C] border-[#03254C]/15 hover:border-[#0B877D]'
                    }`}
                  >
                    <MapPin
                      className={`w-3.5 h-3.5 ${
                        activeAreaId === area.id ? 'text-[#F2B21B]' : 'text-[#0B877D]'
                      }`}
                    />
                    {area.name}
                  </button>
                ))}
              </div>

              {/* Active Neighborhood Detail Card */}
              <div className="bg-white rounded-2xl p-6 border border-[#03254C]/12 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="text-xl font-extrabold text-[#03254C]">{activeArea.name}</h3>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#0B877D]/10 text-[#0B877D] border border-[#0B877D]/25">
                    {activeArea.highlight}
                  </span>
                </div>
                <p className="text-xs font-semibold text-[#03254C]/60 mb-3">
                  Primary Zip Codes: {activeArea.zips}
                </p>
                <p className="text-sm text-[#03254C]/80 leading-relaxed mb-5">{activeArea.notes}</p>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToSection('quote-calculator')}
                    className="px-4 py-2.5 rounded-xl bg-[#0B877D] hover:bg-[#09726A] text-white text-xs sm:text-sm font-bold transition-colors"
                  >
                    Calculate Your Quote
                  </button>
                  <a
                    href="tel:+19152921052"
                    className="px-4 py-2.5 rounded-xl bg-[#F8F4EC] hover:bg-[#EAE3D5] text-[#03254C] text-xs sm:text-sm font-bold transition-colors"
                  >
                    Call (915) 292-1052
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ====================================================================
          FAQ ACCORDION SECTION
      ==================================================================== */}
      <section id="faq" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#0B877D] mb-2">
            Got Questions?
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#03254C] tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-[#03254C]/75 text-sm sm:text-base">
            Everything you need to know before your first StaySo Clean Solutions visit.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-[#03254C]/12 overflow-hidden shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left font-bold text-[#03254C] hover:bg-[#F8F4EC]/60 transition-colors"
                >
                  <span className="text-sm sm:text-base">{faq.question}</span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-[#0B877D] shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#03254C]/45 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-sm text-[#03254C]/80 leading-relaxed border-t border-[#03254C]/10 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ====================================================================
          BOTTOM CONVERSION BANNER
      ==================================================================== */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-16">
        <div className="bg-gradient-to-r from-[#03254C] via-[#043263] to-[#085F58] rounded-3xl p-8 sm:p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="space-y-3 text-center lg:text-left max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-[#F2B21B] text-xs font-bold uppercase tracking-wider">
              <Star className="w-4 h-4 fill-[#F2B21B] text-[#F2B21B]" />
              Veteran-Owned • 100% Satisfaction Guaranteed
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              Ready to Come Home to a Spotless House?
            </h2>
            <p className="text-[#F8F4EC]/85 text-sm sm:text-base">
              Get your instant quote online in under 60 seconds or call our family team directly to
              schedule your El Paso home cleaning.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3.5 w-full lg:w-auto shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('quote-calculator')}
              className="w-full sm:w-auto px-7 py-4 rounded-xl bg-[#F2B21B] hover:bg-[#E0A110] text-[#03254C] font-extrabold text-sm sm:text-base transition-colors"
            >
              Get Instant Quote
            </button>
            <a
              href="tel:+19152921052"
              className="w-full sm:w-auto px-6 py-4 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/25 font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4 text-[#F2B21B]" />
              (915) 292-1052
            </a>
          </div>
        </div>
      </section>

      {/* ====================================================================
          FOOTER
      ==================================================================== */}
      <footer className="bg-[#021B38] text-[#F8F4EC]/75 pt-14 pb-24 md:pb-14 px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/10">
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <StaySoLogo darkBg />
            <p className="text-sm leading-relaxed">
              Veteran-owned and family-operated residential house cleaning proudly serving El Paso,
              Socorro, Horizon City, and Fort Bliss families.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#03254C] border border-[#F2B21B]/40 text-[#F2B21B] text-xs font-bold">
              <Award className="w-4 h-4 text-[#F2B21B]" />
              Proud U.S. Veteran-Owned Business
            </div>
          </div>

          {/* Col 2: Services */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Cleaning Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => handleSelectServiceForQuote(s.id)}
                    className="hover:text-[#F2B21B] transition-colors text-left"
                  >
                    {s.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Service Areas */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              El Paso Service Areas
            </h4>
            <ul className="space-y-2 text-sm">
              <li>East El Paso &amp; Eastlake</li>
              <li>Socorro &amp; Mission Valley</li>
              <li>Horizon City</li>
              <li>Fort Bliss &amp; Northeast El Paso</li>
              <li>Westside &amp; Upper Valley</li>
              <li>Central &amp; Kern Place</li>
            </ul>
          </div>

          {/* Col 4: Contact & Hours */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="tel:+19152921052"
                  className="flex items-center gap-2.5 text-white font-bold hover:text-[#F2B21B] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#F2B21B] shrink-0" />
                  (915) 292-1052
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@staysoclean.com"
                  className="flex items-center gap-2.5 hover:text-[#F2B21B] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#0B877D] shrink-0" />
                  info@staysoclean.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#0B877D] shrink-0 mt-0.5" />
                <span>El Paso &amp; Socorro, TX</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#0B877D] shrink-0 mt-0.5" />
                <span>Mon – Sat: 7:30 AM – 6:30 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F8F4EC]/50">
          <p>© {new Date().getFullYear()} StaySo Clean Solutions. All rights reserved.</p>
          <p>Insured &amp; Bonded • Eco-Friendly &amp; Pet-Safe • El Paso, Texas</p>
        </div>
      </footer>

      {/* ====================================================================
          STICKY MOBILE BOTTOM ACTION BAR (MOBILE-FIRST CONVERSION)
      ==================================================================== */}
      <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[#F8F4EC]/95 backdrop-blur-md border-t border-[#03254C]/15 px-3 py-2.5 shadow-[0_-4px_20px_rgba(3,37,76,0.1)]">
        <div className="grid grid-cols-2 gap-2.5">
          <a
            href="tel:+19152921052"
            className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-[#03254C] text-white font-bold text-sm"
          >
            <Phone className="w-4 h-4 text-[#F2B21B]" />
            Call Now
          </a>
          <button
            type="button"
            onClick={() => scrollToSection('quote-calculator')}
            className="flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl bg-[#0B877D] text-white font-extrabold text-sm shadow-sm"
          >
            {quoteBreakdown.requiresEstimate
              ? `Est. $${quoteBreakdown.finalTotal}+`
              : `Quote ($${quoteBreakdown.finalTotal})`}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

    </div>
  );
}
