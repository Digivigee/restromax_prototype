'use client';

import React, { useState, useEffect, useRef } from 'react';
import { 
  Megaphone, 
  Search, 
  Plus, 
  X, 
  Mail, 
  MessageSquare, 
  Tag, 
  Users, 
  ArrowUpRight,
  TrendingUp,
  Percent,
  CheckCircle,
  PlayCircle,
  Sparkles,
  Bot,
  Star,
  Globe,
  Hash,
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  Send,
  RefreshCw,
  Eye,
  Calendar,
  ThumbsUp,
  Zap,
  Lock
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { MarketingCampaign } from '@/data/mockData';

// Image constants mapping for mockup previews
const IMAGE_MAPPING = {
  truffle: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=600&auto=format&fit=crop&q=80',
  cocktail: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?w=600&auto=format&fit=crop&q=80',
  ribeye: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=80',
  dessert: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&auto=format&fit=crop&q=80'
};

const SUGGESTIONS = [
  {
    id: 'sug-1',
    title: 'Late Night BOGO Cocktails',
    channel: 'AI GMB Post',
    desc: 'Drive evening covers (10 PM - 1 AM) with a Buy-1-Get-1 craft cocktails offer.',
    impact: 'High Impact (+18% evening covers expected)',
    actionText: 'Load GMB Offer'
  },
  {
    id: 'sug-2',
    title: 'Artisan Truffle Toast Hype',
    channel: 'Social Caption',
    desc: 'Highlight signature Italian black truffle sourdough to organic diners.',
    impact: 'Medium Impact (+12% AOV boost forecast)',
    actionText: 'Load Social Promo'
  },
  {
    id: 'sug-3',
    title: 'Chocolate Soufflé Melt Teaser',
    channel: 'Social Caption',
    desc: 'Target sweet teeth on Instagram with rising hot fudge soufflé visuals.',
    impact: 'High Impact (+24% dessert attachment expected)',
    actionText: 'Load Sweet Special'
  },
  {
    id: 'sug-4',
    title: 'Jacques Reserve Ribeye Special',
    channel: 'Email Broadcast',
    desc: 'Dispatch private VIP discount to high-frequency loyalty tier guests.',
    impact: 'Max Impact (+35% dinner bookings expected)',
    actionText: 'Load Email Blast'
  }
];

interface Review {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  comment: string;
  sentiment: 'Positive' | 'Mixed' | 'Negative';
  reply: string;
  date: string;
  replied: boolean;
}

interface SeoKeyword {
  id: string;
  keyword: string;
  volume: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  rank: number;
  change: number;
}

interface MarketingTabProps {
  campaigns: MarketingCampaign[];
  setCampaigns: React.Dispatch<React.SetStateAction<MarketingCampaign[]>>;
}

export default function MarketingTab({ campaigns, setCampaigns }: MarketingTabProps) {
  // Navigation
  const [activeSubTab, setActiveSubTab] = useState<'analytics' | 'gmb' | 'reviews' | 'social' | 'seo'>('analytics');
  
  // Search query & launch modal state
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  
  // Standard Campaign Draft Form states
  const [draftName, setDraftName] = useState('');
  const [draftType, setDraftType] = useState<'Email' | 'SMS' | 'Discount Promo'>('Email');
  const [draftValue, setDraftValue] = useState('');

  // Floating Sparkle Animation Effect
  const [sparklePulse, setSparklePulse] = useState(false);

  // 1. AI Suggestion Sync Trigger
  const handleLoadSuggestion = (sugId: string) => {
    setSparklePulse(true);
    setTimeout(() => setSparklePulse(false), 800);

    if (sugId === 'sug-1') {
      // Late Night Cocktails -> GMB Offer
      setActiveSubTab('gmb');
      setGmbText("🍹 Craving something extra? Join us tonight for Late Night Cocktails at MaxRestro! Buy 1 Get 1 Free on all signature craft cocktails from 10 PM to 1 AM. Let our master mixologists craft your perfect nightcaps in our warm candlelit lounge. ✨ Reserve your spot!");
      setGmbCta('Get Offer');
      setGmbImage('cocktail');
    } else if (sugId === 'sug-2') {
      // Artisan Truffle Toast -> Social Caption
      setActiveSubTab('social');
      setSocialPrompt("A dazzling close-up of our signature crispy organic sourdough Italian black Truffle Toast drizzled in organic cold-press olive oil and gold flakes.");
      setSocialImage('truffle');
      setSocialMood('elegant');
      // Trigger auto-captioneer
      generateSocialCaption('truffle', 'elegant');
    } else if (sugId === 'sug-3') {
      // Chocolate Souffle -> Social Caption
      setActiveSubTab('social');
      setSocialPrompt("A warm organic chocolate soufflé rising in its ramekin, oozing hot fudge, vanilla bean gelato melting on the side.");
      setSocialImage('dessert');
      setSocialMood('mouth-watering');
      generateSocialCaption('dessert', 'mouth-watering');
    } else if (sugId === 'sug-4') {
      // Chef Jacques Ribeye Special -> Campaign Analytics (Open Modal with Prefills)
      setActiveSubTab('analytics');
      setDraftName("Jacques Special Reserve Ribeye Loyalty Blast");
      setDraftType('Email');
      setDraftValue("Free Truffle Butter & 10% Off Steak");
      setIsAddModalOpen(true);
    }
  };

  // 2. AI GMB Posts Builder States
  const [gmbText, setGmbText] = useState("✨ Experience gastronomic bliss under our candlelit ceiling tonight. Book a table at MaxRestro and savor Chef Jacques' custom Wagyu Ribeye cut, prepared over oakwood coal and finished with fresh compound herb butter. Pair it with our signature house wine collection. 🍷");
  const [gmbCta, setGmbCta] = useState<'Book' | 'Order Online' | 'Learn More' | 'Get Offer'>('Book');
  const [gmbImage, setGmbImage] = useState<'truffle' | 'cocktail' | 'ribeye' | 'dessert'>('ribeye');
  const [gmbIsGenerating, setGmbIsGenerating] = useState(false);

  const handleGmbOptimize = () => {
    setGmbIsGenerating(true);
    setTimeout(() => {
      setGmbText(prev => prev + "\n\n🔥 SEO OPTIMIZED BY MAXRESTRO AI: #NYCSteakhouse #TastingMenu #GourmetDining #OakwoodSeared");
      setGmbIsGenerating(false);
    }, 1000);
  };

  // 3. AI Review Replies States
  const [reviewsList, setReviewsList] = useState<Review[]>([
    {
      id: 'rev-1',
      author: 'Eleanor Vance',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=60',
      rating: 5,
      comment: "The Wagyu Ribeye was spectacular! Absolutely melted in my mouth. Jacques' service was impeccable, and the wine pairings suggested were spot-on.",
      sentiment: 'Positive',
      reply: '',
      date: '2 hours ago',
      replied: false,
    },
    {
      id: 'rev-2',
      author: 'Sophia Loren',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=60',
      rating: 5,
      comment: "Truffle toast is worth every single penny. Beautiful candlelit vibes, perfectly crafted cocktails, and a quiet, romantic atmosphere that is hard to find.",
      sentiment: 'Positive',
      reply: '',
      date: '1 day ago',
      replied: false,
    },
    {
      id: 'rev-3',
      author: 'Marcus Aurelius',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=60',
      rating: 3,
      comment: "Food was exceptional, but we had to wait 20 minutes for our table despite having a reservation. The signature cocktails saved the night, but speed needs improvement.",
      sentiment: 'Mixed',
      reply: '',
      date: '3 days ago',
      replied: false,
    }
  ]);

  const [generatingReplyId, setGeneratingReplyId] = useState<string | null>(null);
  const [typingIndex, setTypingIndex] = useState<Record<string, number>>({});
  const typingTimer = useRef<Record<string, NodeJS.Timeout>>({});

  const generateReviewReply = (revId: string) => {
    if (generatingReplyId) return; // Prevent double generation
    setGeneratingReplyId(revId);

    const review = reviewsList.find(r => r.id === revId);
    if (!review) return;

    let fullReply = '';
    if (revId === 'rev-1') {
      fullReply = "Dear Eleanor, thank you so much for the glowing review! We are absolutely thrilled to hear that you enjoyed our signature Chef Jacques Wagyu Ribeye and found our wine pairings to your liking. We look forward to welcoming you back for another spectacular dining experience very soon! 🥂 Chef Jacques and the MaxRestro Culinary Team.";
    } else if (revId === 'rev-2') {
      fullReply = "Hello Sophia, we are delighted to hear you loved our signature Italian Truffle Toast and cocktails! Creating a perfect romantic, candlelit ambiance is our passion, and we are glad it resonated with your visit. Hope to host you again for another magical evening. ✨ Warm regards, MaxRestro Bistro Management.";
    } else if (revId === 'rev-3') {
      fullReply = "Dear Marcus, thank you for your feedback. We are pleased that our cuisine and craft cocktails exceeded expectations. However, we sincerely apologize for the 20-minute table delay. We are actively streamlining our booking pacing to prevent this in the future. We look forward to offering you a prompt, flawless dinner next time! 🍽. Sincerely, MaxRestro Guest Relations.";
    }

    // Set typing state
    setReviewsList(prev => prev.map(r => r.id === revId ? { ...r, reply: '' } : r));
    setTypingIndex(prev => ({ ...prev, [revId]: 0 }));

    let currentChar = 0;
    if (typingTimer.current[revId]) clearInterval(typingTimer.current[revId]);
    
    typingTimer.current[revId] = setInterval(() => {
      currentChar += 3; // Type 3 chars at a time for smooth speed
      if (currentChar >= fullReply.length) {
        clearInterval(typingTimer.current[revId]);
        setReviewsList(prev => prev.map(r => r.id === revId ? { ...r, reply: fullReply } : r));
        setGeneratingReplyId(null);
      } else {
        setReviewsList(prev => prev.map(r => r.id === revId ? { ...r, reply: fullReply.slice(0, currentChar) } : r));
      }
    }, 20);
  };

  const handlePostReply = (revId: string) => {
    // Simulated dispatch loader
    setReviewsList(prev => prev.map(r => r.id === revId ? { ...r, replied: true } : r));
  };

  // 4. AI Social Captions States
  const [socialPrompt, setSocialPrompt] = useState("Chef Jacques seared 45-day dry aged Prime Ribeye steak sizzling with compound butter.");
  const [socialMood, setSocialMood] = useState<'elegant' | 'energetic' | 'spooky' | 'mouth-watering'>('mouth-watering');
  const [socialImage, setSocialImage] = useState<'truffle' | 'cocktail' | 'ribeye' | 'dessert'>('ribeye');
  const [socialCaptionText, setSocialCaptionText] = useState("🥩 Perfection, seared to order. Feast your eyes on our prime, 45-day dry-aged Chef Jacques Special Reserve Ribeye. Perfectly marbled, hand-carved, and served sizzling with fresh garlic rosemary herb butter. A steakhouse experience redefined under our modern candlelit ambiance. 🔥🍽️\n\nPairs flawlessly with our house cabernet sauvignon. Book your steak night table through the bio link! \n\n#RibeyeSteak #ChefSpecial #MaxRestro #DryAgedBeef #SteakLovers #GourmetDining #NYCEats");
  const [socialIsGenerating, setSocialIsGenerating] = useState(false);

  const [instagramLikes, setInstagramLikes] = useState(421);
  const [instagramLiked, setInstagramLiked] = useState(false);

  const generateSocialCaption = (customImg?: string, customMood?: string) => {
    setSocialIsGenerating(true);
    const targetImg = customImg || socialImage;
    const targetMood = customMood || socialMood;

    setTimeout(() => {
      let resultText = '';
      if (targetImg === 'truffle') {
        resultText = "🍞 Breakfast is a meal, but brunch is an absolute art form. Indulge in our signature Italian Truffle Toast—crispy house-baked organic sourdough, rich creamy whipped ricotta, freshly shaved black summer truffles, and a delicate kiss of 24k edible gold flakes. ✨✨\n\nReserve your Sunday table now and elevate your dining routine to pure luxury. 🥂🥂\n\n#MaxRestro #TruffleToast #SundayBrunch #GourmetToast #SourdoughLovers #FoodLuxury #GastronomyNYC";
      } else if (targetImg === 'cocktail') {
        resultText = "🍹 Late nights were made for delicious secrets and craft spirits. Unwind under our warm candlelit glow and sip on our hand-shaken artisanal cocktails. From house-made elderflower martinis to smoke-infused old fashioneds, let our master mixologists craft your perfect nightcaps. 🍸✨\n\n👉 Join us tonight for Late Night BOGO Cocktails from 10 PM to 1 AM! Bring your inner circle and make it a night to remember.\n\n#LateNightVibes #CocktailHour #MaxRestro #MixologyArt #Nightcaps #NYCbars #CraftCocktails";
      } else if (targetImg === 'ribeye') {
        resultText = "🥩 Perfection, seared to order. Feast your eyes on our prime, 45-day dry-aged Chef Jacques Special Reserve Ribeye. Perfectly marbled, hand-carved, and served sizzling with fresh garlic rosemary herb butter. A steakhouse experience redefined under our modern candlelit ambiance. 🔥🍽️\n\nPairs flawlessly with our house cabernet sauvignon. Book your steak night table through the bio link! \n\n#RibeyeSteak #ChefSpecial #MaxRestro #DryAgedBeef #SteakLovers #GourmetDining #NYCEats";
      } else if (targetImg === 'dessert') {
        resultText = "🌋 Warning: Pure chocolate decadence ahead. Watch our warm Signature Soufflé rise to absolute perfection, spilling rich liquid Belgian dark chocolate with every single spoonful. Served warm with a side of organic Madagascar vanilla bean gelato. 🍨🍫\n\nTag the dessert enthusiast who owes you a sweet date! 👇👇\n\n#ChocolateSouffle #DessertPorn #MaxRestro #SweetTooth #SouffleLovers #GelatoLove #FudgeIndulgence";
      }
      setSocialCaptionText(resultText);
      setSocialIsGenerating(false);
    }, 1200);
  };

  // 5. SEO Keywords Tracker States
  const [seoKeywords, setSeoKeywords] = useState<SeoKeyword[]>([
    { id: 'seo-1', keyword: 'best wagyu ribeye near me', volume: 14200, difficulty: 'Hard', rank: 2, change: 3 },
    { id: 'seo-2', keyword: 'artisan truffle toast nyc', volume: 3400, difficulty: 'Medium', rank: 1, change: 0 },
    { id: 'seo-3', keyword: 'late night craft cocktails lounge', volume: 8900, difficulty: 'Hard', rank: 4, change: 2 },
    { id: 'seo-4', keyword: 'candlelit dining reservation', volume: 5600, difficulty: 'Medium', rank: 7, change: -1 },
    { id: 'seo-5', keyword: 'best organic souffle dessert', volume: 2100, difficulty: 'Easy', rank: 1, change: 4 }
  ]);
  const [isCrawlingSeo, setIsCrawlingSeo] = useState(false);
  const [crawlStep, setCrawlStep] = useState('');

  const runSeoCrawl = () => {
    if (isCrawlingSeo) return;
    setIsCrawlingSeo(true);
    setCrawlStep('Initiating Google Search API scrapers...');

    setTimeout(() => {
      setCrawlStep('Reading local competitor ranking indexes...');
      setTimeout(() => {
        setCrawlStep('Parsing search intent clusters...');
        setTimeout(() => {
          // Increment some rankings
          setSeoKeywords(prev => prev.map(k => {
            if (k.id === 'seo-1') return { ...k, rank: 1, change: k.change + 1 };
            if (k.id === 'seo-3') return { ...k, rank: 3, change: k.change + 1 };
            if (k.id === 'seo-4') return { ...k, rank: 6, change: k.change + 1 };
            return k;
          }));
          setIsCrawlingSeo(false);
          setCrawlStep('');
        }, 800);
      }, 800);
    }, 800);
  };

  // Interactive Chart state: Active day for tooltip simulation
  const [activeChartDay, setActiveChartDay] = useState<'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun'>('Sun');

  const CHART_DATA = {
    Mon: { reach: 120, conversions: 24, clickRate: '12%' },
    Tue: { reach: 180, conversions: 38, clickRate: '14%' },
    Wed: { reach: 240, conversions: 52, clickRate: '15%' },
    Thu: { reach: 310, conversions: 65, clickRate: '17%' },
    Fri: { reach: 490, conversions: 112, clickRate: '21%' },
    Sat: { reach: 720, conversions: 198, clickRate: '26%' },
    Sun: { reach: 890, conversions: 245, clickRate: '28%' }
  };

  // Standard Launch Campaign Trigger
  const handleLaunch = (id: string) => {
    setCampaigns(prev => prev.map(c => 
      c.id === id ? { ...c, status: 'Active', reach: Math.floor(500 + Math.random() * 2000) } : c
    ));
  };

  // Create Campaign Trigger
  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftName.trim()) return;

    const newCampaign: MarketingCampaign = {
      id: `cp-${Math.floor(100 + Math.random() * 900)}`,
      name: draftName,
      type: draftType,
      status: 'Draft',
      reach: 0,
      conversions: 0,
      discountValue: draftValue.trim() || undefined,
      startDate: new Date().toISOString().split('T')[0]
    };

    setCampaigns(prev => [...prev, newCampaign]);
    setIsAddModalOpen(false);

    // Reset Form
    setDraftName('');
    setDraftValue('');
  };

  const filteredCampaigns = campaigns.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.status.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* 1. FUTURISTIC AI HEADER HUD */}
      <div className="relative rounded-2xl border border-orange-500/20 bg-zinc-950/40 p-6 shadow-[inset_0_0_30px_rgba(249,115,22,0.05)] overflow-hidden">
        {/* Animated Synapse Glow in Background */}
        <div className="absolute -right-36 -top-36 h-72 w-72 rounded-full bg-orange-500/5 blur-3xl" />
        
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 z-10 relative">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-orange-500"></span>
              </span>
              <span className="text-[10px] tracking-widest uppercase font-black text-orange-500 flex items-center space-x-1">
                <Zap className="h-3 w-3 mr-0.5 animate-pulse" />
                <span>AI Synapse Engine Active v4.2</span>
              </span>
            </div>
            <h1 className="text-3xl font-black tracking-tight text-white flex items-center">
              AI Marketing Command Hub
              <Sparkles className={`h-6 w-6 ml-3 text-orange-400 ${sparklePulse ? 'animate-bounce' : 'animate-pulse'}`} />
            </h1>
            <p className="text-sm text-zinc-400 max-w-xl">
              Futuristic strategy workspace utilizing neural-language modeling, SEO crawling algorithms, and live marketing preview grids.
            </p>
          </div>

          {/* Quick HUD Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 w-full lg:w-auto">
            <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-3.5 flex flex-col justify-center min-w-[120px]">
              <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">AI Optimizer</span>
              <span className="text-lg font-black text-emerald-400 mt-0.5 flex items-center">
                <Bot className="h-4 w-4 mr-1 text-emerald-400" />
                98.4%
              </span>
            </div>
            <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-3.5 flex flex-col justify-center min-w-[120px]">
              <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">ROI Boost</span>
              <span className="text-lg font-black text-orange-400 mt-0.5 flex items-center">
                <TrendingUp className="h-4 w-4 mr-1 text-orange-400" />
                +28.4%
              </span>
            </div>
            <div className="col-span-2 sm:col-span-1 bg-zinc-900/60 border border-zinc-800 rounded-xl p-3.5 flex flex-col justify-center min-w-[120px]">
              <span className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">Network Ping</span>
              <span className="text-lg font-black text-zinc-300 mt-0.5 flex items-center font-mono">
                <Globe className="h-4 w-4 mr-1 text-zinc-500" />
                14 ms
              </span>
            </div>
          </div>
        </div>

        {/* AI Suggestions Row */}
        <div className="mt-6 pt-5 border-t border-zinc-900">
          <div className="flex items-center space-x-2 mb-3">
            <Sparkles className="h-4 w-4 text-orange-500" />
            <h3 className="text-xs font-bold text-zinc-300 uppercase tracking-widest">Neural Optimization Opportunities</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SUGGESTIONS.map(sug => (
              <div 
                key={sug.id}
                className="group relative rounded-xl border border-zinc-800 bg-zinc-950/60 p-4 hover:border-orange-500/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-[9px] uppercase tracking-widest font-black px-1.5 py-0.5 rounded-sm bg-orange-950/30 text-orange-400 border border-orange-500/20">
                      {sug.channel}
                    </span>
                    <span className="text-[9px] text-emerald-400 font-semibold">{sug.impact}</span>
                  </div>
                  <h4 className="text-xs font-bold text-white group-hover:text-orange-400 transition-colors">{sug.title}</h4>
                  <p className="text-[11px] text-zinc-500 mt-1 leading-relaxed">{sug.desc}</p>
                </div>
                <button 
                  onClick={() => handleLoadSuggestion(sug.id)}
                  className="mt-4 w-full rounded-md bg-zinc-900 py-1.5 text-[10px] font-bold text-orange-500 border border-orange-500/10 group-hover:bg-orange-500 group-hover:text-white group-hover:border-transparent transition-all duration-200"
                >
                  {sug.actionText}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. DYNAMIC WORKSPACE NAVIGATION BAR */}
      <div className="flex overflow-x-auto gap-2 bg-zinc-950/80 p-1.5 rounded-xl border border-zinc-800 scrollbar-none">
        <button 
          onClick={() => setActiveSubTab('analytics')}
          className={`flex items-center space-x-2 px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all shrink-0
            ${activeSubTab === 'analytics' 
              ? 'bg-orange-500 text-white shadow-[0_0_15px_rgba(249,115,22,0.3)]' 
              : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'}`}
        >
          <TrendingUp className="h-4 w-4" />
          <span>Campaign Analytics</span>
        </button>

        <button 
          onClick={() => setActiveSubTab('gmb')}
          className={`flex items-center space-x-2 px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all shrink-0
            ${activeSubTab === 'gmb' 
              ? 'bg-orange-500 text-white shadow-[0_0_15px_rgba(249,115,22,0.3)]' 
              : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'}`}
        >
          <Globe className="h-4 w-4" />
          <span>AI GMB Posts</span>
        </button>

        <button 
          onClick={() => setActiveSubTab('reviews')}
          className={`flex items-center space-x-2 px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all shrink-0
            ${activeSubTab === 'reviews' 
              ? 'bg-orange-500 text-white shadow-[0_0_15px_rgba(249,115,22,0.3)]' 
              : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'}`}
        >
          <MessageSquare className="h-4 w-4" />
          <span>Review Replies</span>
        </button>

        <button 
          onClick={() => setActiveSubTab('social')}
          className={`flex items-center space-x-2 px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all shrink-0
            ${activeSubTab === 'social' 
              ? 'bg-orange-500 text-white shadow-[0_0_15px_rgba(249,115,22,0.3)]' 
              : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'}`}
        >
          <Share2 className="h-4 w-4" />
          <span>Social Captions</span>
        </button>

        <button 
          onClick={() => setActiveSubTab('seo')}
          className={`flex items-center space-x-2 px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all shrink-0
            ${activeSubTab === 'seo' 
              ? 'bg-orange-500 text-white shadow-[0_0_15px_rgba(249,115,22,0.3)]' 
              : 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'}`}
        >
          <Hash className="h-4 w-4" />
          <span>SEO Keywords</span>
        </button>
      </div>

      {/* 3. WORKSPACE SECTIONS CONTENT */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSubTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {/* ======================= CAMPAIGN ANALYTICS & BROADCASTS ======================= */}
          {activeSubTab === 'analytics' && (
            <div className="space-y-6">
              {/* Campaign HUD Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-5 flex justify-between items-center">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider">Active Campaigns</span>
                    <h3 className="text-2xl font-black mt-1 text-white">
                      {campaigns.filter(c => c.status === 'Active').length}
                    </h3>
                  </div>
                  <div className="rounded-lg bg-orange-950/50 p-2.5 border border-orange-500/20">
                    <Megaphone className="h-5 w-5 text-orange-500" />
                  </div>
                </div>

                <div className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-5 flex justify-between items-center">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider">Total Audience Reach</span>
                    <h3 className="text-2xl font-black mt-1 text-orange-500 font-mono">
                      {campaigns.reduce((sum, c) => sum + c.reach, 0).toLocaleString()}
                    </h3>
                  </div>
                  <div className="rounded-lg bg-zinc-900 p-2.5 border border-zinc-800">
                    <Users className="h-5 w-5 text-amber-500" />
                  </div>
                </div>

                <div className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-5 flex justify-between items-center">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider">Conversions Logged</span>
                    <h3 className="text-2xl font-black mt-1 text-emerald-400 font-mono">
                      {campaigns.reduce((sum, c) => sum + c.conversions, 0).toLocaleString()}
                    </h3>
                  </div>
                  <div className="rounded-lg bg-zinc-900 p-2.5 border border-zinc-800">
                    <CheckCircle className="h-5 w-5 text-emerald-400" />
                  </div>
                </div>

                <div className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-5 flex justify-between items-center">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider">Average CTR</span>
                    <h3 className="text-2xl font-black mt-1 text-indigo-400 font-mono">
                      18.6%
                    </h3>
                  </div>
                  <div className="rounded-lg bg-zinc-900 p-2.5 border border-zinc-800">
                    <Percent className="h-5 w-5 text-indigo-400" />
                  </div>
                </div>
              </div>

              {/* Marketing performance charts */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* SVG Area/Line Chart */}
                <div className="lg:col-span-2 bg-zinc-900/40 border border-zinc-800 rounded-xl p-5 space-y-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-sm font-bold text-white">Campaign performance Index</h3>
                      <p className="text-[11px] text-zinc-500">Dual line optimization tracking click reach vs booking conversions</p>
                    </div>

                    <div className="flex items-center space-x-3 text-[10px]">
                      <div className="flex items-center space-x-1.5">
                        <span className="h-2 w-2 rounded-full bg-orange-500" />
                        <span className="text-zinc-400">Reach Index</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <span className="h-2 w-2 rounded-full bg-teal-400" />
                        <span className="text-zinc-400">Conversions</span>
                      </div>
                    </div>
                  </div>

                  <div className="relative pt-4 h-60">
                    <svg viewBox="0 0 500 220" className="w-full h-full">
                      <defs>
                        <linearGradient id="orangeArea" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#F97316" stopOpacity="0.25" />
                          <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
                        </linearGradient>
                        <linearGradient id="tealArea" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.15" />
                          <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0" />
                        </linearGradient>
                      </defs>

                      {/* Grid Lines */}
                      <line x1="40" y1="20" x2="480" y2="20" stroke="#1F2937" strokeWidth="1" strokeDasharray="4 4" />
                      <line x1="40" y1="65" x2="480" y2="65" stroke="#1F2937" strokeWidth="1" strokeDasharray="4 4" />
                      <line x1="40" y1="110" x2="480" y2="110" stroke="#1F2937" strokeWidth="1" strokeDasharray="4 4" />
                      <line x1="40" y1="155" x2="480" y2="155" stroke="#1F2937" strokeWidth="1" strokeDasharray="4 4" />
                      <line x1="40" y1="190" x2="480" y2="190" stroke="#374151" strokeWidth="1" />

                      {/* Area Chart: Reach Index */}
                      <path 
                        d="M 40 190 L 40 160 L 110 140 L 180 120 L 250 110 L 320 80 L 390 50 L 460 30 L 460 190 Z" 
                        fill="url(#orangeArea)" 
                      />
                      
                      {/* Path Line: Reach */}
                      <path 
                        d="M 40 160 Q 110 140 180 120 T 320 80 T 460 30" 
                        fill="none" 
                        stroke="#F97316" 
                        strokeWidth="2.5" 
                      />

                      {/* Path Line: Conversions */}
                      <path 
                        d="M 40 180 L 110 170 L 180 160 L 250 150 L 320 120 L 390 90 L 460 70" 
                        fill="none" 
                        stroke="#2DD4BF" 
                        strokeWidth="2.5" 
                      />

                      {/* Interactive dots linking to selected activeChartDay */}
                      {activeChartDay === 'Mon' && <circle cx="40" cy="160" r="5" fill="#F97316" stroke="#111827" strokeWidth="1.5" />}
                      {activeChartDay === 'Tue' && <circle cx="110" cy="140" r="5" fill="#F97316" stroke="#111827" strokeWidth="1.5" />}
                      {activeChartDay === 'Wed' && <circle cx="180" cy="120" r="5" fill="#F97316" stroke="#111827" strokeWidth="1.5" />}
                      {activeChartDay === 'Thu' && <circle cx="250" cy="110" r="5" fill="#F97316" stroke="#111827" strokeWidth="1.5" />}
                      {activeChartDay === 'Fri' && <circle cx="320" cy="80" r="5" fill="#F97316" stroke="#111827" strokeWidth="1.5" />}
                      {activeChartDay === 'Sat' && <circle cx="390" cy="50" r="5" fill="#F97316" stroke="#111827" strokeWidth="1.5" />}
                      {activeChartDay === 'Sun' && <circle cx="460" cy="30" r="5" fill="#F97316" stroke="#111827" strokeWidth="1.5" />}

                      {/* Interactive click columns */}
                      <g className="opacity-0 hover:opacity-100 cursor-pointer">
                        <rect x="25" y="10" width="30" height="180" fill="transparent" onClick={() => setActiveChartDay('Mon')} />
                        <rect x="95" y="10" width="30" height="180" fill="transparent" onClick={() => setActiveChartDay('Tue')} />
                        <rect x="165" y="10" width="30" height="180" fill="transparent" onClick={() => setActiveChartDay('Wed')} />
                        <rect x="235" y="10" width="30" height="180" fill="transparent" onClick={() => setActiveChartDay('Thu')} />
                        <rect x="305" y="10" width="30" height="180" fill="transparent" onClick={() => setActiveChartDay('Fri')} />
                        <rect x="375" y="10" width="30" height="180" fill="transparent" onClick={() => setActiveChartDay('Sat')} />
                        <rect x="445" y="10" width="30" height="180" fill="transparent" onClick={() => setActiveChartDay('Sun')} />
                      </g>
                    </svg>

                    {/* Chart Days Switcher Grid */}
                    <div className="flex justify-between items-center text-[10px] text-zinc-500 px-8 mt-2 font-bold">
                      {(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const).map(day => (
                        <button 
                          key={day}
                          onClick={() => setActiveChartDay(day)}
                          className={`hover:text-white px-2 py-0.5 rounded-sm transition-colors
                            ${activeChartDay === day ? 'text-orange-500 bg-orange-500/10' : ''}`}
                        >
                          {day}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Cybernetic Interactive Tooltip Panel */}
                <div className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between h-full">
                  <div>
                    <h3 className="text-sm font-bold text-white flex items-center">
                      <Sparkles className="h-4 w-4 text-orange-500 mr-2 animate-spin-slow" />
                      Neural Insights Matrix
                    </h3>
                    <p className="text-[11px] text-zinc-500 mt-1">Select any day on the graph to display deep diagnostic indexes.</p>
                  </div>

                  <div className="my-6 space-y-4 bg-zinc-950/80 p-4 rounded-xl border border-zinc-800">
                    <div className="flex justify-between items-center border-b border-zinc-900 pb-2">
                      <span className="text-xs text-zinc-400">Analysis Segment:</span>
                      <span className="text-xs font-black text-orange-500 bg-orange-500/10 px-2 py-0.5 rounded-md font-mono">{activeChartDay}day</span>
                    </div>

                    <div className="space-y-2.5 font-mono text-xs">
                      <div className="flex justify-between">
                        <span className="text-zinc-500">Impressions:</span>
                        <span className="font-bold text-white">{(CHART_DATA[activeChartDay].reach * 4).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-500">Audience Reach:</span>
                        <span className="font-bold text-white">{CHART_DATA[activeChartDay].reach.toLocaleString()} diners</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-500">Conversions Logged:</span>
                        <span className="font-bold text-emerald-400">+{CHART_DATA[activeChartDay].conversions} actions</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-zinc-500">Conversion Rate:</span>
                        <span className="font-bold text-indigo-400">{CHART_DATA[activeChartDay].clickRate}</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-[10px] text-zinc-500 border-t border-zinc-900 pt-3">
                    💡 <span className="text-zinc-400 font-semibold">AI Recommendation:</span> Friday & Saturday exhibit high organic reach. Boost budget ceilings on these slots.
                  </div>
                </div>
              </div>

              {/* Standard List of Campaigns */}
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h3 className="text-sm font-bold text-white">Active Operational Broadcasts</h3>
                    <p className="text-[11px] text-zinc-500">Overview of manual drafts, active SMS triggers, and coupon codes</p>
                  </div>
                  <div className="flex items-center space-x-3 w-full sm:w-auto">
                    <div className="relative flex-1 sm:w-60">
                      <Search className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
                      <input 
                        type="text"
                        placeholder="Search broadcasts..."
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        className="w-full rounded-lg border border-zinc-800 bg-zinc-900/60 py-1.5 pl-9 pr-4 text-xs text-white placeholder-zinc-500 outline-hidden focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                      />
                    </div>
                    <button 
                      onClick={() => setIsAddModalOpen(true)}
                      className="flex items-center space-x-1.5 rounded-lg bg-orange-500 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-orange-600 shadow-lg shadow-orange-500/10 transition-all shrink-0"
                    >
                      <Plus className="h-4 w-4" />
                      <span>Draft Campaign</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {filteredCampaigns.map(c => (
                    <div 
                      key={c.id}
                      className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 flex flex-col justify-between hover:border-zinc-700 transition-all shadow-[0_4px_20px_rgba(0,0,0,0.15)]"
                    >
                      <div>
                        <div className="flex justify-between items-start">
                          <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-bold border
                            ${c.type === 'Email' ? 'bg-blue-950/30 text-blue-400 border-blue-500/20' : ''}
                            ${c.type === 'SMS' ? 'bg-purple-950/30 text-purple-400 border-purple-500/20' : ''}
                            ${c.type === 'Discount Promo' ? 'bg-amber-950/30 text-amber-400 border-amber-500/20' : ''}
                          `}>
                            {c.type === 'Email' && <Mail className="mr-1 h-3 w-3" />}
                            {c.type === 'SMS' && <MessageSquare className="mr-1 h-3 w-3" />}
                            {c.type === 'Discount Promo' && <Tag className="mr-1 h-3 w-3" />}
                            {c.type}
                          </span>

                          <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[9px] font-black uppercase tracking-wider
                            ${c.status === 'Active' ? 'bg-emerald-950/30 text-emerald-400 border border-emerald-500/20 animate-pulse' : ''}
                            ${c.status === 'Scheduled' ? 'bg-blue-950/30 text-blue-400 border border-blue-500/20' : ''}
                            ${c.status === 'Draft' ? 'bg-zinc-800 text-zinc-400' : ''}
                          `}>
                            {c.status}
                          </span>
                        </div>

                        <h4 className="font-bold text-sm mt-4 text-white">{c.name}</h4>
                        
                        {c.discountValue && (
                          <p className="text-[11px] text-orange-500 font-semibold mt-1 flex items-center">
                            <Tag className="mr-1 h-3 w-3" /> Voucher: {c.discountValue}
                          </p>
                        )}

                        <div className="mt-4 grid grid-cols-2 gap-4 bg-zinc-950/80 p-3 rounded-lg text-[11px] font-mono border border-zinc-850">
                          <div>
                            <span className="text-[9px] text-zinc-500 block uppercase font-bold">Total Reach</span>
                            <span className="font-black text-white mt-0.5 block">{c.reach.toLocaleString()}</span>
                          </div>
                          <div>
                            <span className="text-[9px] text-zinc-500 block uppercase font-bold">Conversions</span>
                            <span className="font-black text-emerald-400 mt-0.5 block">{c.conversions.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 pt-4 border-t border-zinc-850 flex justify-between items-center text-[10px]">
                        <span className="text-zinc-500">Launch: {c.startDate}</span>
                        {c.status !== 'Active' && (
                          <button 
                            onClick={() => handleLaunch(c.id)}
                            className="inline-flex items-center space-x-1 rounded-md bg-orange-500 hover:bg-orange-600 px-3 py-1.5 font-bold text-white transition-all shadow-md shadow-orange-500/10"
                          >
                            <PlayCircle className="h-3.5 w-3.5 mr-1" />
                            <span>Launch Now</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ======================= AI GMB POSTS ======================= */}
          {activeSubTab === 'gmb' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              {/* Controls Column */}
              <div className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-5 space-y-6">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center">
                    <Globe className="h-5 w-5 text-orange-500 mr-2" />
                    Google My Business Offer Creator
                  </h3>
                  <p className="text-xs text-zinc-500 mt-1">
                    Compose highly engaging posts to capture local Google Maps search traffic.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-black uppercase text-zinc-400 tracking-wider mb-2">Featured Dish Visual</label>
                    <div className="grid grid-cols-4 gap-2">
                      {(['truffle', 'cocktail', 'ribeye', 'dessert'] as const).map(key => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setGmbImage(key)}
                          className={`relative aspect-video rounded-lg overflow-hidden border-2 transition-all
                            ${gmbImage === key ? 'border-orange-500 scale-95 shadow-[0_0_10px_rgba(249,115,22,0.4)]' : 'border-zinc-800 hover:border-zinc-700'}`}
                        >
                          <img src={IMAGE_MAPPING[key]} alt={key} className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                            <span className="text-[8px] font-black uppercase tracking-wider text-white bg-black/60 px-1 py-0.5 rounded-sm">
                              {key}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-[10px] font-black uppercase text-zinc-400 tracking-wider">Post Body Copy</label>
                      <span className="text-[10px] text-zinc-500 font-mono">{gmbText.length} / 1500 chars</span>
                    </div>
                    <textarea
                      value={gmbText}
                      onChange={e => setGmbText(e.target.value)}
                      rows={5}
                      maxLength={1500}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2.5 text-xs text-white placeholder-zinc-500 outline-hidden focus:border-orange-500 focus:ring-1 focus:ring-orange-500 resize-none font-sans leading-relaxed"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-black uppercase text-zinc-400 tracking-wider mb-2">Call To Action (CTA)</label>
                      <select 
                        value={gmbCta} 
                        onChange={e => setGmbCta(e.target.value as any)}
                        className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-300 outline-hidden focus:border-orange-500"
                      >
                        <option value="Book">Book Now</option>
                        <option value="Order Online">Order Online</option>
                        <option value="Learn More">Learn More</option>
                        <option value="Get Offer">Get Offer</option>
                      </select>
                    </div>

                    <div className="flex items-end">
                      <button
                        type="button"
                        onClick={handleGmbOptimize}
                        disabled={gmbIsGenerating}
                        className="w-full flex items-center justify-center space-x-1.5 rounded-lg border border-orange-500/30 bg-orange-500/10 py-2 text-xs font-bold text-orange-400 hover:bg-orange-500 hover:text-white transition-all disabled:opacity-50"
                      >
                        {gmbIsGenerating ? (
                          <>
                            <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                            <span>Optimizing...</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="h-3.5 w-3.5 animate-pulse" />
                            <span>AI Post Refine</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Preview Column */}
              <div className="space-y-4">
                <h4 className="text-xs font-black uppercase text-zinc-500 tracking-widest flex items-center">
                  <Eye className="h-4 w-4 mr-1 text-zinc-500" />
                  Google Mobile Search Live Mockup Card
                </h4>

                {/* Google Search Result Preview Card */}
                <div className="bg-white text-zinc-900 rounded-2xl shadow-xl overflow-hidden border border-zinc-200 select-none max-w-sm mx-auto">
                  {/* Google Search Bar Mockup */}
                  <div className="bg-zinc-100 px-4 py-3 border-b border-zinc-200 flex items-center space-x-2">
                    <div className="h-5 w-12 bg-contain bg-no-repeat bg-center" style={{ backgroundImage: 'url("https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png")' }} />
                    <div className="flex-1 bg-white h-7 rounded-full border border-zinc-300 px-3 flex items-center justify-between text-[11px] text-zinc-650">
                      <span>maxrestro nyc</span>
                      <Search className="h-3 w-3 text-zinc-400" />
                    </div>
                  </div>

                  {/* Google Business Header */}
                  <div className="p-4 border-b border-zinc-200 bg-white">
                    <h3 className="text-base font-bold text-zinc-900">MaxRestro Bistro & Lounge</h3>
                    <div className="flex items-center space-x-1.5 mt-0.5">
                      <span className="text-xs font-black text-amber-500">4.9</span>
                      <div className="flex items-center text-amber-400">
                        <Star className="h-3 w-3 fill-amber-400" />
                        <Star className="h-3 w-3 fill-amber-400" />
                        <Star className="h-3 w-3 fill-amber-400" />
                        <Star className="h-3 w-3 fill-amber-400" />
                        <Star className="h-3 w-3 fill-amber-400" />
                      </div>
                      <span className="text-[10px] text-zinc-500">(342 reviews)</span>
                    </div>
                    <p className="text-[10px] text-zinc-500 mt-1">Bistro Restaurant • 120 Park Ave, New York • Open Now</p>
                  </div>

                  {/* Business Tabs (Overview, Updates, Reviews) */}
                  <div className="flex border-b border-zinc-200 text-xs font-bold text-zinc-600 bg-white">
                    <div className="flex-1 text-center py-2.5 border-b-2 border-transparent">Overview</div>
                    <div className="flex-1 text-center py-2.5 border-b-2 border-blue-500 text-blue-600">Updates</div>
                    <div className="flex-1 text-center py-2.5 border-b-2 border-transparent">Reviews</div>
                    <div className="flex-1 text-center py-2.5 border-b-2 border-transparent">About</div>
                  </div>

                  {/* Embedded Post Updates Content */}
                  <div className="p-4 space-y-3 bg-white">
                    <div className="flex items-center space-x-2">
                      <div className="h-7 w-7 rounded-full bg-orange-500 flex items-center justify-center font-black text-white text-[10px]">
                        MR
                      </div>
                      <div>
                        <h4 className="text-[11px] font-bold text-zinc-800">MaxRestro Bistro & Lounge</h4>
                        <span className="text-[9px] text-zinc-500 block -mt-0.5">Posted on Google Maps • Today</span>
                      </div>
                    </div>

                    {/* Featured Dish Visual */}
                    <div className="aspect-video w-full rounded-xl overflow-hidden bg-zinc-100 border border-zinc-200">
                      <img 
                        src={IMAGE_MAPPING[gmbImage]} 
                        alt="GMB Feature Visual" 
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Post Content */}
                    <p className="text-xs text-zinc-700 leading-relaxed font-sans line-clamp-4 select-text">
                      {gmbText}
                    </p>

                    {/* Action Button CTA */}
                    <div className="pt-2">
                      <a 
                        href="#" 
                        className="w-full inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-2 px-4 rounded-full shadow-sm transition-all"
                      >
                        <span>{gmbCta}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 ml-1" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ======================= AI REVIEW REPLIES ======================= */}
          {activeSubTab === 'reviews' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              {/* Customer Reviews Feed List */}
              <div className="lg:col-span-2 space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-sm font-bold text-white flex items-center">
                    <MessageSquare className="h-4 w-4 mr-2 text-orange-500" />
                    Incoming Guest Feed (Google Maps Integration)
                  </h3>
                  <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-black">
                    {reviewsList.filter(r => !r.replied).length} pending replies
                  </span>
                </div>

                <div className="space-y-4">
                  {reviewsList.map(rev => (
                    <div 
                      key={rev.id}
                      className={`rounded-xl border p-5 space-y-4 transition-all duration-300
                        ${rev.replied ? 'border-zinc-800 bg-zinc-900/20' : 'border-zinc-800 bg-zinc-900/40 hover:border-zinc-750'}`}
                    >
                      {/* Review Header */}
                      <div className="flex justify-between items-start gap-4">
                        <div className="flex items-center space-x-3">
                          <img src={rev.avatar} alt={rev.author} className="h-9 w-9 rounded-full object-cover border border-zinc-800" />
                          <div>
                            <h4 className="text-xs font-bold text-white">{rev.author}</h4>
                            <div className="flex items-center space-x-1.5 mt-0.5">
                              <div className="flex text-amber-500">
                                {Array.from({ length: 5 }).map((_, i) => (
                                  <Star key={i} className={`h-3 w-3 ${i < rev.rating ? 'fill-amber-500' : 'text-zinc-750'}`} />
                                ))}
                              </div>
                              <span className="text-[10px] text-zinc-500 font-medium">• {rev.date}</span>
                            </div>
                          </div>
                        </div>

                        <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-[9px] font-black uppercase tracking-wider border
                          ${rev.sentiment === 'Positive' ? 'bg-emerald-950/20 text-emerald-400 border-emerald-500/25' : ''}
                          ${rev.sentiment === 'Mixed' ? 'bg-amber-950/20 text-amber-400 border-amber-500/25' : ''}
                        `}>
                          {rev.sentiment} Sentiment
                        </span>
                      </div>

                      {/* Guest Comment */}
                      <p className="text-xs text-zinc-300 leading-relaxed font-sans select-text">
                        "{rev.comment}"
                      </p>

                      {/* AI Generated / Typewritten Reply Box */}
                      {rev.reply && (
                        <div className="bg-zinc-950/80 border border-orange-500/20 rounded-xl p-4 space-y-2 relative">
                          <div className="flex justify-between items-center">
                            <span className="text-[9px] uppercase tracking-widest font-black text-orange-500 flex items-center space-x-1">
                              <Bot className="h-3.5 w-3.5 mr-0.5 animate-bounce" />
                              <span>AI Generated Response Draft</span>
                            </span>
                            
                            {generatingReplyId === rev.id && (
                              <span className="text-[9px] text-zinc-500 italic animate-pulse">AI Typing reply...</span>
                            )}
                          </div>
                          
                          <textarea
                            value={rev.reply}
                            disabled={rev.replied || generatingReplyId === rev.id}
                            onChange={e => {
                              const text = e.target.value;
                              setReviewsList(prev => prev.map(r => r.id === rev.id ? { ...r, reply: text } : r));
                            }}
                            rows={3}
                            className="w-full rounded-lg bg-zinc-950 py-1 text-xs text-zinc-300 leading-relaxed font-sans outline-hidden border-transparent focus:border-transparent focus:ring-0 resize-none select-text"
                          />

                          {/* Submit Actions */}
                          {!rev.replied && generatingReplyId !== rev.id && (
                            <div className="flex justify-end space-x-2 pt-2 border-t border-zinc-900">
                              <button
                                onClick={() => handlePostReply(rev.id)}
                                className="inline-flex items-center space-x-1 rounded-md bg-orange-500 hover:bg-orange-600 px-3 py-1.5 text-[10px] font-black uppercase text-white shadow-lg shadow-orange-500/10 transition-all"
                              >
                                <Send className="h-3 w-3 mr-1" />
                                <span>Submit Reply to Google Maps</span>
                              </button>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Initial Actions when no Reply is generated */}
                      {!rev.reply && (
                        <div className="flex justify-end pt-1">
                          <button
                            onClick={() => generateReviewReply(rev.id)}
                            disabled={generatingReplyId !== null}
                            className="inline-flex items-center space-x-1.5 rounded-md border border-orange-500/30 bg-orange-500/10 px-3.5 py-2 text-[10px] font-black uppercase tracking-wider text-orange-400 hover:bg-orange-500 hover:text-white transition-all disabled:opacity-50"
                          >
                            <Sparkles className="h-3.5 w-3.5 mr-0.5 animate-pulse" />
                            <span>Generate AI Response</span>
                          </button>
                        </div>
                      )}

                      {/* Replying Status */}
                      {rev.replied && (
                        <div className="flex justify-between items-center text-[10px] text-zinc-500 pt-2 border-t border-zinc-900">
                          <span className="flex items-center text-emerald-400 font-bold">
                            <CheckCircle className="h-3.5 w-3.5 mr-1" />
                            Reply Published to Google Maps
                          </span>
                          <span className="italic">Public response sync verified</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Sidebar AI Strategy Advisor */}
              <div className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-5 space-y-6">
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center">
                    <Bot className="h-4.5 w-4.5 text-orange-500 mr-2" />
                    Opinion NLP Diagnostic
                  </h3>
                  <p className="text-xs text-zinc-500 mt-1">Review sentiments crawled locally in the last 30 days.</p>
                </div>

                <div className="space-y-4">
                  {/* Sentiment Bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-[10px] font-bold">
                      <span className="text-emerald-400">Positive: 89%</span>
                      <span className="text-amber-400">Mixed: 8%</span>
                      <span className="text-rose-400">Negative: 3%</span>
                    </div>
                    <div className="h-2 rounded-full overflow-hidden flex bg-zinc-950">
                      <div className="bg-emerald-500 h-full" style={{ width: '89%' }} />
                      <div className="bg-amber-500 h-full" style={{ width: '8%' }} />
                      <div className="bg-rose-500 h-full" style={{ width: '3%' }} />
                    </div>
                  </div>

                  {/* Summary Notes */}
                  <div className="p-4 bg-zinc-950/80 rounded-xl border border-zinc-850 space-y-3 text-xs">
                    <span className="text-[10px] font-black uppercase text-zinc-400 tracking-wider block">AI Reputational Digest</span>
                    <p className="text-zinc-400 leading-relaxed font-sans">
                      Guests highly appreciate Chef Jacques' culinary output and compound butter ribeye cuts. AM/PM table pacing has identified wait-time frictions causing a minor uptick in mixed reviews.
                    </p>
                    <div className="text-[10px] text-orange-500 font-bold flex items-center">
                      <Zap className="h-3 w-3 mr-1 animate-pulse" />
                      Sentiment Index: Optimizing covers (+4.2%)
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => {
                        setSparklePulse(true);
                        setTimeout(() => setSparklePulse(false), 800);
                      }}
                      className="w-full py-2.5 rounded-lg border border-zinc-800 bg-zinc-950 hover:bg-zinc-900 hover:border-zinc-700 text-xs font-bold text-zinc-300 transition-all flex items-center justify-center space-x-2"
                    >
                      <RefreshCw className="h-3.5 w-3.5 text-zinc-500 animate-spin-slow" />
                      <span>Re-crawl Google API</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ======================= AI SOCIAL CAPTIONS ======================= */}
          {activeSubTab === 'social' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              {/* Controls Column */}
              <div className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-5 space-y-6">
                <div>
                  <h3 className="text-base font-bold text-white flex items-center">
                    <Share2 className="h-5 w-5 text-orange-500 mr-2" />
                    AI Instagram/Facebook Caption Engine
                  </h3>
                  <p className="text-xs text-zinc-500 mt-1">
                    Input prompts to auto-construct highly compelling copy with emojis and viral food tags.
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Select gourmet visual */}
                  <div>
                    <label className="block text-[10px] font-black uppercase text-zinc-400 tracking-wider mb-2">Featured Dish Visual</label>
                    <div className="grid grid-cols-4 gap-2">
                      {(['truffle', 'cocktail', 'ribeye', 'dessert'] as const).map(key => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setSocialImage(key)}
                          className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all
                            ${socialImage === key ? 'border-orange-500 scale-95 shadow-[0_0_10px_rgba(249,115,22,0.4)]' : 'border-zinc-800 hover:border-zinc-700'}`}
                        >
                          <img src={IMAGE_MAPPING[key]} alt={key} className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Select Mood dropdown */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-black uppercase text-zinc-400 tracking-wider mb-2">Visual Mood Accent</label>
                      <select 
                        value={socialMood} 
                        onChange={e => setSocialMood(e.target.value as any)}
                        className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-300 outline-hidden focus:border-orange-500"
                      >
                        <option value="mouth-watering">Mouth-Watering & Decadent</option>
                        <option value="elegant">Elegant & Classy</option>
                        <option value="energetic">Energetic & Viral</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-black uppercase text-zinc-400 tracking-wider mb-2">Visual Reach Channel</label>
                      <div className="w-full rounded-lg bg-zinc-950/60 py-2.5 px-3 text-xs text-zinc-500 font-bold border border-zinc-900 select-none">
                        Instagram Sponsored Feed
                      </div>
                    </div>
                  </div>

                  {/* Prompt Text Box */}
                  <div>
                    <label className="block text-[10px] font-black uppercase text-zinc-400 tracking-wider mb-2">Caption Copy Prompt</label>
                    <textarea
                      value={socialPrompt}
                      onChange={e => setSocialPrompt(e.target.value)}
                      rows={3}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-white placeholder-zinc-500 outline-hidden focus:border-orange-500"
                      placeholder="e.g. Italian truffle toast close-up showing compound butter and gold flakes..."
                    />
                  </div>

                  {/* Generate Button */}
                  <div>
                    <button
                      type="button"
                      onClick={() => generateSocialCaption()}
                      disabled={socialIsGenerating}
                      className="w-full flex items-center justify-center space-x-2 rounded-lg bg-orange-500 hover:bg-orange-600 py-2.5 text-xs font-bold text-white transition-all shadow-lg shadow-orange-500/10 disabled:opacity-50"
                    >
                      {socialIsGenerating ? (
                        <>
                          <RefreshCw className="h-4 w-4 animate-spin" />
                          <span>AI Synthesizing Copy...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="h-4 w-4 animate-pulse" />
                          <span>Generate Social Caption</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Preview Column */}
              <div className="space-y-4">
                <h4 className="text-xs font-black uppercase text-zinc-500 tracking-widest flex items-center">
                  <Eye className="h-4 w-4 mr-1 text-zinc-500" />
                  Instagram sponsored Feed Live Mockup Card
                </h4>

                {/* Instagram Post Mockup Card */}
                <div className="bg-white text-zinc-900 rounded-2xl shadow-xl border border-zinc-200 overflow-hidden select-none max-w-sm mx-auto">
                  {/* Instagram Header */}
                  <div className="px-4 py-3 bg-white border-b border-zinc-200 flex items-center justify-between">
                    <div className="flex items-center space-x-2.5">
                      <img 
                        src="https://images.unsplash.com/photo-1583394838336-acd977736f90?w=100&auto=format&fit=crop&q=60" 
                        alt="Avatar Jacques" 
                        className="h-8 w-8 rounded-full border border-zinc-200 object-cover"
                      />
                      <div>
                        <span className="text-[11px] font-bold text-zinc-900 block leading-tight">maxrestro_bistro</span>
                        <span className="text-[9px] text-zinc-500 block leading-none">Sponsored • New York City</span>
                      </div>
                    </div>
                    <span className="text-zinc-650 font-black tracking-widest text-xs">...</span>
                  </div>

                  {/* Embedded Instagram Food Image */}
                  <div className="aspect-square bg-zinc-100 overflow-hidden relative">
                    <img 
                      src={IMAGE_MAPPING[socialImage]} 
                      alt="Instagram food visual" 
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Instagram Feed Action Row */}
                  <div className="p-4 bg-white space-y-3">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-4">
                        {/* Interactive heart button */}
                        <button 
                          onClick={() => {
                            setInstagramLiked(!instagramLiked);
                            setInstagramLikes(prev => instagramLiked ? prev - 1 : prev + 1);
                          }}
                          className="hover:scale-110 transition-transform active:scale-95"
                        >
                          <Heart className={`h-5 w-5 ${instagramLiked ? 'fill-rose-500 text-rose-500' : 'text-zinc-700'}`} />
                        </button>
                        <MessageCircle className="h-5 w-5 text-zinc-700" />
                        <Send className="h-5 w-5 text-zinc-700" />
                      </div>
                      <Bookmark className="h-5 w-5 text-zinc-700" />
                    </div>

                    {/* Like Count */}
                    <div className="text-[11px] font-bold text-zinc-900">
                      Liked by <span className="font-extrabold text-blue-600">alex_wright</span> and <span className="font-extrabold">{instagramLikes.toLocaleString()} others</span>
                    </div>

                    {/* Caption Copy with custom typewriter output representation */}
                    <div className="text-xs leading-relaxed text-zinc-800 font-sans select-text">
                      <span className="font-bold text-zinc-900 mr-1.5">maxrestro_bistro</span>
                      <span className="whitespace-pre-line">{socialCaptionText}</span>
                    </div>

                    {/* Comment Feed Placeholder */}
                    <div className="text-[10px] text-zinc-400 font-semibold border-t border-zinc-100 pt-2 flex items-center">
                      <span>View all 34 guest comments</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ======================= SEO KEYWORD TRACKER ======================= */}
          {activeSubTab === 'seo' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              {/* Keywords Listing */}
              <div className="lg:col-span-2 space-y-4">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h3 className="text-sm font-bold text-white flex items-center">
                      <Hash className="h-4.5 w-4.5 text-orange-500 mr-2" />
                      Target Search Keywords Index
                    </h3>
                    <p className="text-xs text-zinc-500 mt-1">High-intent search terms crawled locally inside Manhattan NYC grid.</p>
                  </div>

                  <button
                    onClick={runSeoCrawl}
                    disabled={isCrawlingSeo}
                    className="inline-flex items-center space-x-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 px-4 py-2 text-xs font-bold text-white shadow-lg shadow-orange-500/10 transition-all disabled:opacity-50"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 mr-1 ${isCrawlingSeo ? 'animate-spin' : ''}`} />
                    <span>Track SEO Climb</span>
                  </button>
                </div>

                {/* Animated crawler scanning overlay */}
                <div className="relative rounded-xl border border-zinc-800 bg-zinc-900/40 overflow-hidden">
                  {isCrawlingSeo && (
                    <div className="absolute inset-0 bg-orange-500/5 pointer-events-none z-10 flex flex-col justify-end p-4">
                      {/* Scanning Light Sweep bar */}
                      <div className="absolute top-0 inset-x-0 h-1 bg-orange-500/50 shadow-[0_0_15px_#F97316] animate-scan" />
                      <div className="bg-zinc-950/90 border border-zinc-800 rounded-lg p-3 max-w-xs self-end font-mono text-[9px] text-zinc-400 space-y-1">
                        <div className="flex items-center space-x-1 text-orange-500 font-bold">
                          <span className="h-1.5 w-1.5 rounded-full bg-orange-500 animate-pulse" />
                          <span>GOOGLE CRAWLER ENGINE ACTIVE</span>
                        </div>
                        <p>{crawlStep}</p>
                      </div>
                    </div>
                  )}

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-zinc-800 text-[10px] font-black uppercase text-zinc-500 tracking-wider">
                          <th className="p-4">Search Term</th>
                          <th className="p-4">Volume (Mo.)</th>
                          <th className="p-4">Difficulty</th>
                          <th className="p-4">Current Rank</th>
                          <th className="p-4 text-right">30d Change</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-900 font-sans">
                        {seoKeywords.map(k => (
                          <tr key={k.id} className="hover:bg-zinc-900/20 transition-colors">
                            <td className="p-4 font-bold text-white">{k.keyword}</td>
                            <td className="p-4 text-zinc-400 font-mono font-semibold">{k.volume.toLocaleString()}</td>
                            <td className="p-4">
                              <span className={`inline-flex items-center rounded-sm px-1.5 py-0.5 text-[10px] font-bold border
                                ${k.difficulty === 'Easy' ? 'bg-emerald-950/20 text-emerald-400 border-emerald-500/20' : ''}
                                ${k.difficulty === 'Medium' ? 'bg-amber-950/20 text-amber-400 border-amber-500/20' : ''}
                                ${k.difficulty === 'Hard' ? 'bg-rose-950/20 text-rose-400 border-rose-500/20' : ''}
                              `}>
                                {k.difficulty}
                              </span>
                            </td>
                            <td className="p-4 text-orange-400 font-black font-mono">#{k.rank}</td>
                            <td className="p-4 text-right font-mono font-bold">
                              {k.change > 0 ? (
                                <span className="text-emerald-400">+{k.change} Rank</span>
                              ) : k.change < 0 ? (
                                <span className="text-rose-400">{k.change} Rank</span>
                              ) : (
                                <span className="text-zinc-500">— Flat</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Sidebar Crawler Status */}
              <div className="bg-zinc-900/40 border border-zinc-800 rounded-xl p-5 space-y-6">
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center">
                    <Globe className="h-4.5 w-4.5 text-orange-500 mr-2" />
                    SEO Search Footprint
                  </h3>
                  <p className="text-xs text-zinc-500 mt-1">Analysis of organic local search capture indexes.</p>
                </div>

                <div className="space-y-4">
                  {/* Share of Local Search widget */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[10px] font-bold text-zinc-400 uppercase">
                      <span>Organic Share Capture</span>
                      <span className="text-emerald-400">62.8%</span>
                    </div>
                    <div className="h-2 rounded-full overflow-hidden bg-zinc-950 border border-zinc-900">
                      <div className="bg-gradient-to-r from-orange-500 to-emerald-400 h-full" style={{ width: '62.8%' }} />
                    </div>
                  </div>

                  <div className="p-4 bg-zinc-950/80 rounded-xl border border-zinc-850 space-y-3 text-xs">
                    <span className="text-[10px] font-black uppercase text-zinc-400 tracking-wider block">AI SEO Digest</span>
                    <p className="text-zinc-400 leading-relaxed font-sans">
                      Our ranking for <span className="text-white font-bold">"best wagyu ribeye near me"</span> jumped into the <span className="text-emerald-400 font-bold">#1 spot</span> after AI GMB optimizations last week. Volume of monthly guest queries is trending upwards.
                    </p>
                    <div className="text-[10px] text-indigo-400 font-bold flex items-center">
                      <Zap className="h-3 w-3 mr-1" />
                      Index capture: Excellent (+14.2% YoY)
                    </div>
                  </div>

                  <div className="pt-2 text-[10px] text-zinc-500 text-center">
                    Last crawled indexing check: 24 mins ago
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* DRAFT CAMPAIGN MODAL (Maintain parent logic compatibility) */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-zinc-950 border border-zinc-800 rounded-xl max-w-md w-full shadow-2xl p-6 relative"
            >
              <h2 className="text-lg font-bold text-white mb-4">Draft Marketing Campaign</h2>
              <button 
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="absolute top-4 right-4 rounded-lg p-1 text-zinc-400 hover:bg-zinc-900 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>

              <form onSubmit={handleCreate} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-zinc-400 mb-1">Campaign Title</label>
                  <input 
                    type="text" 
                    required 
                    value={draftName} 
                    onChange={e => setDraftName(e.target.value)}
                    placeholder="e.g. Sunday Brunch Truffle Toast Showcase"
                    className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs text-white placeholder-zinc-500 outline-hidden focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-zinc-400 mb-1">Broadcast Channel</label>
                    <select 
                      value={draftType} 
                      onChange={e => setDraftType(e.target.value as any)}
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs text-zinc-300 outline-hidden focus:border-orange-500"
                    >
                      <option value="Email">Email Broadcast</option>
                      <option value="SMS">SMS Notification</option>
                      <option value="Discount Promo">Discount Promo</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-400 mb-1">Voucher / Code</label>
                    <input 
                      type="text" 
                      value={draftValue} 
                      onChange={e => setDraftValue(e.target.value)}
                      placeholder="e.g. 15% Off, Free Soufflé"
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs text-white placeholder-zinc-500 outline-hidden focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                    />
                  </div>
                </div>

                <div className="flex space-x-3 pt-4 border-t border-zinc-900">
                  <button 
                    type="button" 
                    onClick={() => setIsAddModalOpen(false)}
                    className="w-1/2 py-2 rounded-lg border border-zinc-850 font-bold text-xs text-zinc-400 hover:bg-zinc-900 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="w-1/2 py-2 rounded-lg bg-orange-500 text-white font-bold text-xs hover:bg-orange-600 shadow-md shadow-orange-500/10"
                  >
                    Save Broadcast Draft
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
