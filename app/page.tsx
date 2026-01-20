'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Palette, ArrowRight, Mail, Lock, Github, Chrome, 
  Search, Bell, Calendar, Clock, Star, ChevronLeft, 
  CheckCircle2, Info, PenTool, Brush, Layers, Layout, 
  Image as ImageIcon, User
} from 'lucide-react';
import { cn } from '@/lib/utils';

type AppStep = 'splash' | 'onboarding' | 'auth' | 'interest_selection' | 'dashboard' | 'style_detail' | 'classes' | 'gallery' | 'tips' | 'tools';

const DRAWING_STYLES = [
  { id: 'pencil', name: 'Pencil Shading', icon: <PenTool className="w-6 h-6" />, color: 'bg-gray-100', textColor: 'text-gray-600' },
  { id: 'painting', name: 'Painting', icon: <Brush className="w-6 h-6" />, color: 'bg-blue-50', textColor: 'text-blue-600' },
  { id: 'oil', name: 'Oil Pastels', icon: <Palette className="w-6 h-6" />, color: 'bg-orange-50', textColor: 'text-orange-600' },
  { id: 'ink', name: 'Ink Drawing', icon: <Layers className="w-6 h-6" />, color: 'bg-purple-50', textColor: 'text-purple-600' },
  { id: 'digital', name: 'Digital Drawing', icon: <Layout className="w-6 h-6" />, color: 'bg-cyan-50', textColor: 'text-cyan-600' },
  { id: 'mandala', name: 'Mandala Art', icon: <Star className="w-6 h-6" />, color: 'bg-pink-50', textColor: 'text-pink-600' },
];

const TIPS = [
  { title: "Start with Light Strokes", desc: "Don't press too hard. It's easier to erase light lines.", icon: "✏️" },
  { title: "Observe Basic Shapes", desc: "Break complex objects into circles, squares, and triangles.", icon: "📐" },
  { title: "Practice Daily", desc: "Even 15 minutes a day makes a huge difference in muscle memory.", icon: "📅" },
  { title: "Use Good Lighting", desc: "Ensure your workspace is well-lit to see shadows clearly.", icon: "💡" },
];

const GALLERY_IMAGES = [
  { id: 1, type: 'Pencil', url: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&h=400&fit=crop', author: 'Alex R.' },
  { id: 2, type: 'Painting', url: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400&h=400&fit=crop', author: 'Sarah J.' },
  { id: 3, type: 'Digital', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop', author: 'Mike W.' },
  { id: 4, type: 'Ink', url: 'https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=400&h=400&fit=crop', author: 'Elena P.' },
  { id: 5, type: 'Mandala', url: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=400&h=400&fit=crop', author: 'Chris T.' },
  { id: 6, type: 'Oil', url: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=400&h=400&fit=crop', author: 'Julia S.' },
];

export default function Home() {
  const [step, setStep] = useState<AppStep>('splash');
  const [onboardingIndex, setOnboardingIndex] = useState(0);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [activeStyle, setActiveStyle] = useState<typeof DRAWING_STYLES[0] | null>(null);

  useEffect(() => {
    if (step === 'splash') {
      const timer = setTimeout(() => setStep('onboarding'), 2500);
      return () => clearTimeout(timer);
    }
  }, [step]);

  const onboardingData = [
    {
      title: "Learn drawing from scratch",
      description: "Perfect for absolute beginners. We guide you through every stroke and shade.",
      image: "🎨",
      color: "bg-[#FFF3E0]"
    },
    {
      title: "Choose your drawing style",
      description: "From Pencil Shading to Digital Art, find what sparks your creativity.",
      image: "✏️",
      color: "bg-[#E8F5E9]"
    },
    {
      title: "Join live online classes",
      description: "Interact with expert artists and fellow students in real-time sessions.",
      image: "🎥",
      color: "bg-[#E3F2FD]"
    }
  ];

  const BottomNav = () => (
    <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-50 px-8 py-4 flex justify-between items-center z-50">
      <button onClick={() => setStep('dashboard')} className={cn("p-2 transition-colors", step === 'dashboard' ? "text-[#FF8A65]" : "text-gray-300")}>
        <Layout className="w-6 h-6" />
      </button>
      <button onClick={() => setStep('classes')} className={cn("p-2 transition-colors", step === 'classes' ? "text-[#FF8A65]" : "text-gray-300")}>
        <Calendar className="w-6 h-6" />
      </button>
      <button onClick={() => setStep('gallery')} className={cn("p-2 transition-colors", step === 'gallery' ? "text-[#FF8A65]" : "text-gray-300")}>
        <ImageIcon className="w-6 h-6" />
      </button>
      <button onClick={() => setStep('auth')} className={cn("p-2 transition-colors", step === 'auth' ? "text-[#FF8A65]" : "text-gray-300")}>
        <User className="w-6 h-6" />
      </button>
    </div>
  );

  return (
    <main className="max-w-md mx-auto min-h-screen bg-[#FDFCFB] relative overflow-hidden font-sans">
      <AnimatePresence mode="wait">
        {/* 1. Splash Screen */}
        {step === 'splash' && (
          <motion.div
            key="splash"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center h-screen bg-white"
          >
            <motion.div
              initial={{ scale: 0.8, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-24 h-24 bg-[#FF8A65] rounded-[28px] flex items-center justify-center shadow-lg shadow-orange-200"
            >
              <Palette className="text-white w-12 h-12" />
            </motion.div>
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-6 text-3xl font-bold tracking-tight text-[#2D3436]"
            >
              Artly
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 0.8 }}
              className="mt-2 text-sm font-medium text-gray-500"
            >
              Unleash your inner artist
            </motion.p>
          </motion.div>
        )}

        {/* 2. Onboarding Screens */}
        {step === 'onboarding' && (
          <motion.div
            key="onboarding"
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -100, opacity: 0 }}
            className="flex flex-col h-screen p-8"
          >
            <div className="flex-1 flex flex-col items-center justify-center">
              <motion.div
                key={onboardingIndex}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className={cn(
                  "w-64 h-64 rounded-[48px] flex items-center justify-center text-8xl mb-12 shadow-inner",
                  onboardingData[onboardingIndex].color
                )}
              >
                {onboardingData[onboardingIndex].image}
              </motion.div>
              <motion.h2
                key={`title-${onboardingIndex}`}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-3xl font-bold text-center text-[#2D3436] mb-4"
              >
                {onboardingData[onboardingIndex].title}
              </motion.h2>
              <motion.p
                key={`desc-${onboardingIndex}`}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="text-center text-gray-500 leading-relaxed px-4"
              >
                {onboardingData[onboardingIndex].description}
              </motion.p>
            </div>

            <div className="pb-12">
              <div className="flex justify-center gap-2 mb-8">
                {onboardingData.map((_, i) => (
                  <div
                    key={i}
                    className={cn(
                      "h-2 rounded-full transition-all duration-300",
                      i === onboardingIndex ? "w-8 bg-[#FF8A65]" : "w-2 bg-gray-200"
                    )}
                  />
                ))}
              </div>
              <button
                onClick={() => {
                  if (onboardingIndex < onboardingData.length - 1) {
                    setOnboardingIndex(prev => prev + 1);
                  } else {
                    setStep('auth');
                  }
                }}
                className="w-full btn-primary flex items-center justify-center gap-2"
              >
                {onboardingIndex === onboardingData.length - 1 ? "Get Started" : "Next"}
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}

        {/* 3. Authentication Screens */}
        {step === 'auth' && (
          <motion.div
            key="auth"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="flex flex-col h-screen p-8"
          >
            <div className="mt-12 mb-10">
              <h2 className="text-3xl font-bold text-[#2D3436]">
                {authMode === 'signin' ? 'Welcome Back!' : 'Create Account'}
              </h2>
              <p className="text-gray-500 mt-2">
                {authMode === 'signin' 
                  ? 'Sign in to continue your artistic journey' 
                  : 'Join our community of beginner artists'}
              </p>
            </div>

            <div className="space-y-4">
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full bg-white border border-gray-100 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-[#FF8A65]/20 transition-all"
                />
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full bg-white border border-gray-100 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-[#FF8A65]/20 transition-all"
                />
              </div>
              
              {authMode === 'signin' && (
                <div className="text-right">
                  <button className="text-sm font-semibold text-[#FF8A65]">Forgot Password?</button>
                </div>
              )}

              <button 
                onClick={() => setStep('interest_selection')}
                className="w-full btn-primary mt-4 shadow-lg shadow-orange-100"
              >
                {authMode === 'signin' ? 'Sign In' : 'Sign Up'}
              </button>

              <div className="relative my-8">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-100"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-[#FDFCFB] text-gray-400">Or continue with</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center gap-2 py-4 bg-white border border-gray-100 rounded-2xl hover:bg-gray-50 transition-all">
                  <Chrome className="w-5 h-5 text-red-500" />
                  <span className="font-medium text-gray-600">Google</span>
                </button>
                <button className="flex items-center justify-center gap-2 py-4 bg-white border border-gray-100 rounded-2xl hover:bg-gray-50 transition-all">
                  <Github className="w-5 h-5 text-gray-900" />
                  <span className="font-medium text-gray-600">Github</span>
                </button>
              </div>
            </div>

            <div className="mt-auto pb-8 text-center">
              <p className="text-gray-500">
                {authMode === 'signin' ? "Don't have an account?" : "Already have an account?"}{' '}
                <button
                  onClick={() => setAuthMode(authMode === 'signin' ? 'signup' : 'signin')}
                  className="font-bold text-[#FF8A65]"
                >
                  {authMode === 'signin' ? 'Sign Up' : 'Sign In'}
                </button>
              </p>
            </div>
          </motion.div>
        )}

        {/* 4. Interest Selection */}
        {step === 'interest_selection' && (
          <motion.div
            key="interest_selection"
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="flex flex-col h-screen p-8"
          >
            <div className="mt-8 mb-8">
              <h2 className="text-3xl font-bold text-[#2D3436]">Select your Style</h2>
              <p className="text-gray-500 mt-2">Choose at least 3 styles to personalize your feed</p>
            </div>

            <div className="grid grid-cols-2 gap-4 flex-1 overflow-y-auto pb-8">
              {DRAWING_STYLES.map((style) => (
                <button
                  key={style.id}
                  onClick={() => {
                    setSelectedInterests(prev => 
                      prev.includes(style.id) 
                        ? prev.filter(id => id !== style.id) 
                        : [...prev, style.id]
                    );
                  }}
                  className={cn(
                    "soft-card p-6 flex flex-col items-center justify-center gap-4 transition-all border-2",
                    selectedInterests.includes(style.id) 
                      ? "border-[#FF8A65] bg-orange-50/30" 
                      : "border-transparent"
                  )}
                >
                  <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center", style.color, style.textColor)}>
                    {style.icon}
                  </div>
                  <span className="font-semibold text-[#2D3436] text-center">{style.name}</span>
                  {selectedInterests.includes(style.id) && (
                    <CheckCircle2 className="w-5 h-5 text-[#FF8A65] absolute top-3 right-3" />
                  )}
                </button>
              ))}
            </div>

            <div className="pt-4 pb-8">
              <button
                disabled={selectedInterests.length < 1}
                onClick={() => setStep('dashboard')}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue
              </button>
            </div>
          </motion.div>
        )}

        {/* 5. Home Dashboard */}
        {step === 'dashboard' && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col h-screen"
          >
            <div className="p-8 pb-4 flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">Hello, Alex!</p>
                <h2 className="text-2xl font-bold text-[#2D3436]">Ready to draw?</h2>
              </div>
              <div className="flex gap-3">
                <button className="w-10 h-10 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-gray-400">
                  <Search className="w-5 h-5" />
                </button>
                <button className="w-10 h-10 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-gray-400 relative">
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-8 pb-24">
              {/* Quick Links */}
              <div className="grid grid-cols-2 gap-4 mt-6">
                <button 
                  onClick={() => setStep('tips')}
                  className="soft-card p-4 flex items-center gap-3 bg-orange-50/50 border-orange-100"
                >
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm">
                    <Star className="w-5 h-5 text-[#FF8A65]" />
                  </div>
                  <span className="font-bold text-sm text-[#2D3436]">Beginner Tips</span>
                </button>
                <button 
                  onClick={() => setStep('tools')}
                  className="soft-card p-4 flex items-center gap-3 bg-blue-50/50 border-blue-100"
                >
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm">
                    <PenTool className="w-5 h-5 text-blue-500" />
                  </div>
                  <span className="font-bold text-sm text-[#2D3436]">Art Tools</span>
                </button>
              </div>

              {/* Selected Styles Horizontal Scroll */}
              <div className="mt-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-lg text-[#2D3436]">Your Styles</h3>
                  <button className="text-[#FF8A65] text-sm font-semibold">View All</button>
                </div>
                <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
                  {DRAWING_STYLES.filter(s => selectedInterests.includes(s.id)).map((style) => (
                    <button
                      key={style.id}
                      onClick={() => {
                        setActiveStyle(style);
                        setStep('style_detail');
                      }}
                      className="flex-shrink-0 w-32 soft-card p-4 flex flex-col items-center gap-3"
                    >
                      <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", style.color, style.textColor)}>
                        {style.icon}
                      </div>
                      <span className="text-xs font-bold text-[#2D3436] text-center">{style.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Upcoming Live Class Card */}
              <div className="mt-8">
                <h3 className="font-bold text-lg text-[#2D3436] mb-4">Upcoming Live Class</h3>
                <div className="bg-[#2D3436] rounded-[32px] p-6 text-white relative overflow-hidden">
                  <div className="relative z-10">
                    <span className="bg-[#FF8A65] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">Live Now</span>
                    <h4 className="text-xl font-bold mt-3">Mastering Pencil Portraits</h4>
                    <p className="text-gray-400 text-sm mt-1">with Sarah Jenkins</p>
                    <div className="flex items-center gap-4 mt-6">
                      <div className="flex items-center gap-1 text-sm">
                        <Clock className="w-4 h-4 text-[#FF8A65]" />
                        <span>45 mins</span>
                      </div>
                      <div className="flex items-center gap-1 text-sm">
                        <Calendar className="w-4 h-4 text-[#FF8A65]" />
                        <span>Today, 6 PM</span>
                      </div>
                    </div>
                    <button className="mt-6 w-full bg-white text-[#2D3436] font-bold py-3 rounded-2xl text-sm">
                      Join Class
                    </button>
                  </div>
                  <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-[#FF8A65]/10 rounded-full blur-3xl"></div>
                </div>
              </div>

              {/* Recommended Courses */}
              <div className="mt-8">
                <h3 className="font-bold text-lg text-[#2D3436] mb-4">Recommended for You</h3>
                <div className="space-y-4">
                  {[1, 2].map((i) => (
                    <div key={i} className="soft-card p-4 flex gap-4">
                      <div className="w-24 h-24 bg-gray-100 rounded-2xl flex items-center justify-center text-3xl">
                        {i === 1 ? '🎨' : '✏️'}
                      </div>
                      <div className="flex-1 flex flex-col justify-center">
                        <h4 className="font-bold text-[#2D3436]">Beginner {i === 1 ? 'Oil Painting' : 'Sketching'} 101</h4>
                        <p className="text-gray-500 text-xs mt-1">12 Lessons • 4.5 Hours</p>
                        <div className="flex items-center gap-1 mt-2">
                          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          <span className="text-xs font-bold">4.9</span>
                          <span className="text-gray-400 text-[10px]">(1.2k reviews)</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <BottomNav />
          </motion.div>
        )}

        {/* 11. Online Class Screens (Class List) */}
        {step === 'classes' && (
          <motion.div
            key="classes"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col h-screen"
          >
            <div className="p-8 pb-4">
              <h2 className="text-2xl font-bold text-[#2D3436]">Online Classes</h2>
              <p className="text-gray-500 text-sm">Find the perfect class for your level</p>
            </div>
            
            <div className="flex-1 overflow-y-auto px-8 pb-24">
              <div className="flex gap-3 mb-6 overflow-x-auto no-scrollbar">
                {['All', 'Live', 'Recorded', 'Free'].map((filter) => (
                  <button key={filter} className={cn(
                    "px-6 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all",
                    filter === 'All' ? "bg-[#FF8A65] text-white" : "bg-white border border-gray-100 text-gray-500"
                  )}>
                    {filter}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="soft-card overflow-hidden">
                    <div className="h-40 bg-gray-100 relative">
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider text-[#FF8A65]">
                        {i === 1 ? 'Live' : 'Recorded'}
                      </div>
                    </div>
                    <div className="p-6">
                      <h4 className="font-bold text-lg text-[#2D3436]">Advanced {i === 1 ? 'Pencil Shading' : 'Watercolor'} Techniques</h4>
                      <div className="flex items-center gap-4 mt-4 text-sm text-gray-500">
                        <div className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          <span>Prof. Miller</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>1.5 hrs</span>
                        </div>
                      </div>
                      <div className="mt-6 flex items-center justify-between">
                        <span className="text-xl font-bold text-[#FF8A65]">$19.99</span>
                        <button className="bg-[#FDF2F0] text-[#FF8A65] font-bold px-6 py-2 rounded-xl text-sm">Book Now</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <BottomNav />
          </motion.div>
        )}

        {/* 10. Image Gallery */}
        {step === 'gallery' && (
          <motion.div
            key="gallery"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col h-screen"
          >
            <div className="p-8 pb-4">
              <h2 className="text-2xl font-bold text-[#2D3436]">Art Gallery</h2>
              <p className="text-gray-500 text-sm">Inspiration from our community</p>
            </div>

            <div className="flex-1 overflow-y-auto px-8 pb-24">
              <div className="grid grid-cols-2 gap-4">
                {GALLERY_IMAGES.map((img) => (
                  <div key={img.id} className="group relative aspect-square rounded-[24px] overflow-hidden bg-gray-100 shadow-sm">
                    <img src={img.url} alt={img.type} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                      <p className="text-white text-xs font-bold">{img.author}</p>
                      <p className="text-white/70 text-[10px]">{img.type}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <BottomNav />
          </motion.div>
        )}

        {/* 7. Beginner Tips Screens */}
        {step === 'tips' && (
          <motion.div
            key="tips"
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="flex flex-col h-screen p-8"
          >
            <div className="flex items-center gap-4 mb-8">
              <button onClick={() => setStep('dashboard')} className="w-10 h-10 rounded-xl bg-white border border-gray-100 flex items-center justify-center">
                <ChevronLeft className="w-6 h-6 text-[#2D3436]" />
              </button>
              <h2 className="text-2xl font-bold text-[#2D3436]">Beginner Tips</h2>
            </div>

            <div className="space-y-6 flex-1 overflow-y-auto pb-8">
              {TIPS.map((tip, i) => (
                <div key={i} className="soft-card p-6 flex gap-6 items-start">
                  <div className="w-14 h-14 rounded-2xl bg-orange-50 flex items-center justify-center text-2xl flex-shrink-0">
                    {tip.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-[#2D3436] mb-1">{tip.title}</h4>
                    <p className="text-sm text-gray-500 leading-relaxed">{tip.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* 8. Tools & Materials Screen */}
        {step === 'tools' && (
          <motion.div
            key="tools"
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="flex flex-col h-screen p-8"
          >
            <div className="flex items-center gap-4 mb-8">
              <button onClick={() => setStep('dashboard')} className="w-10 h-10 rounded-xl bg-white border border-gray-100 flex items-center justify-center">
                <ChevronLeft className="w-6 h-6 text-[#2D3436]" />
              </button>
              <h2 className="text-2xl font-bold text-[#2D3436]">Art Tools</h2>
            </div>

            <div className="grid grid-cols-1 gap-4 flex-1 overflow-y-auto pb-8">
              {[
                { name: 'Graphite Pencils', level: 'Essential', price: '$12.99', icon: '✏️' },
                { name: 'Kneaded Eraser', level: 'Essential', price: '$4.50', icon: '🧽' },
                { name: 'Sketchbook (A4)', level: 'Essential', price: '$15.00', icon: '📖' },
                { name: 'Blending Stumps', level: 'Intermediate', price: '$6.99', icon: '🖊️' },
              ].map((tool, i) => (
                <div key={i} className="soft-card p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-xl">
                      {tool.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-[#2D3436]">{tool.name}</h4>
                      <p className="text-[10px] font-bold text-gray-400 uppercase">{tool.level}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-[#FF8A65]">{tool.price}</p>
                    <button className="text-[10px] font-bold text-blue-500 uppercase mt-1">Buy Now</button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* 6. Drawing Style Detail Screen */}
        {step === 'style_detail' && activeStyle && (
          <motion.div
            key="style_detail"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="flex flex-col h-screen bg-white"
          >
            <div className="relative h-72 bg-gray-100">
              <button 
                onClick={() => setStep('dashboard')}
                className="absolute top-8 left-8 w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm z-10"
              >
                <ChevronLeft className="w-6 h-6 text-[#2D3436]" />
              </button>
              <div className="w-full h-full flex items-center justify-center text-8xl bg-gradient-to-br from-orange-50 to-white">
                {activeStyle.id === 'pencil' ? '✏️' : activeStyle.id === 'painting' ? '🎨' : '🖌️'}
              </div>
            </div>

            <div className="flex-1 bg-white -mt-10 rounded-t-[40px] p-8 shadow-2xl overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <div className={cn("px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider", activeStyle.color, activeStyle.textColor)}>
                  Beginner Level
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-bold">4.8</span>
                </div>
              </div>

              <h2 className="text-3xl font-bold text-[#2D3436] mb-4">{activeStyle.name}</h2>
              <p className="text-gray-500 leading-relaxed mb-8">
                Master the fundamentals of {activeStyle.name.toLowerCase()}. This course covers everything from basic strokes to advanced techniques used by professional artists.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-gray-50 p-4 rounded-2xl flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#FF8A65]" />
                  <div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase">Duration</p>
                    <p className="text-sm font-bold text-[#2D3436]">6 Weeks</p>
                  </div>
                </div>
                <div className="bg-gray-50 p-4 rounded-2xl flex items-center gap-3">
                  <Info className="w-5 h-5 text-[#FF8A65]" />
                  <div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase">Lessons</p>
                    <p className="text-sm font-bold text-[#2D3436]">24 Videos</p>
                  </div>
                </div>
              </div>

              <h3 className="font-bold text-lg text-[#2D3436] mb-4">Tools Required</h3>
              <div className="flex gap-3 mb-10">
                {['HB Pencil', 'Eraser', 'Sketchbook'].map((tool) => (
                  <div key={tool} className="px-4 py-2 bg-white border border-gray-100 rounded-xl text-xs font-semibold text-gray-600">
                    {tool}
                  </div>
                ))}
              </div>

              <button className="w-full btn-primary shadow-lg shadow-orange-100 mb-8">
                Join Class - $29.99
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
