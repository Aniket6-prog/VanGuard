import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Gauge, BatteryCharging, Wind, ShieldCheck, Cpu, 
  Activity, ChevronRight, Calendar, User, LogIn, ArrowLeft 
} from 'lucide-react';

// --- Data ---
const specs = [
  { label: '0-60 mph', value: '1.8s', icon: <Gauge className="w-5 h-5" /> },
  { label: 'Top Speed', value: '255 mph', icon: <Activity className="w-5 h-5" /> },
  { label: 'Range', value: '420 mi', icon: <BatteryCharging className="w-5 h-5" /> },
];

const technologies = [
  { title: 'Aero-Active Dynamics', desc: 'Seamlessly adjusting surfaces reduce drag by 40%.', icon: <Wind className="w-8 h-8" /> },
  { title: 'Quantum Core Battery', desc: 'Next-gen solid-state cells for unprecedented density.', icon: <BatteryCharging className="w-8 h-8" /> },
  { title: 'Neural Copilot', desc: 'Level 5 autonomous capabilities powered by AI.', icon: <Cpu className="w-8 h-8" /> },
  { title: 'Titanium-Carbon Chassis', desc: 'Aerospace-grade materials ensuring maximum safety.', icon: <ShieldCheck className="w-8 h-8" /> },
];

// 5 Companies, 20 Models
const fleetData = [
  // Company 1: Vanguard
  { company: 'Vanguard', name: 'Apex', type: 'Hypercar', price: 'From $2.1M', image: 'https://images.unsplash.com/photo-1563720225384-9c0f679220fe?auto=format&fit=crop&q=80&w=800' },
  { company: 'Vanguard', name: 'Aetheria', type: 'Grand Tourer', price: 'From $240,000', image: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=800' },
  { company: 'Vanguard', name: 'Velox', type: 'Sports Coupe', price: 'From $185,000', image: 'https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&q=80&w=800' },
  { company: 'Vanguard', name: 'Nebula', type: 'Luxury SUV', price: 'From $160,000', image: 'https://images.unsplash.com/photo-1699099238425-4fc1ee45bf40?auto=format&fit=crop&q=80&w=800' },
  // Company 2: Aethelgard
  { company: 'Aethelgard', name: 'Phantom V', type: 'Executive Sedan', price: 'From $320,000', image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800' },
  { company: 'Aethelgard', name: 'Wraith', type: 'Performance Coupe', price: 'From $280,000', image: 'https://images.unsplash.com/photo-1503376713256-749e79435b80?auto=format&fit=crop&q=80&w=800' },
  { company: 'Aethelgard', name: 'Spectre', type: 'Convertible', price: 'From $310,000', image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=800' },
  { company: 'Aethelgard', name: 'Leviathan', type: 'Armored SUV', price: 'From $450,000', image: 'https://images.unsplash.com/photo-1506015391300-4152f4471b05?auto=format&fit=crop&q=80&w=800' },
  // Company 3: Zenith
  { company: 'Zenith', name: 'Horizon', type: 'Electric Sedan', price: 'From $110,000', image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=800' },
  { company: 'Zenith', name: 'Altitude', type: 'Electric Crossover', price: 'From $95,000', image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&q=80&w=800' },
  { company: 'Zenith', name: 'Apex-Z', type: 'Track Beast', price: 'From $550,000', image: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&q=80&w=800' },
  { company: 'Zenith', name: 'Meridian', type: 'City Compact', price: 'From $65,000', image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=800' },
  // Company 4: Helios
  { company: 'Helios', name: 'Sol', type: 'Hyper GT', price: 'From $1.4M', image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&q=80&w=800' },
  { company: 'Helios', name: 'Flare', type: 'Roadster', price: 'From $195,000', image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800' },
  { company: 'Helios', name: 'Corona', type: 'Luxury Saloon', price: 'From $210,000', image: 'https://images.unsplash.com/photo-1616423640778-28d1b53229bd?auto=format&fit=crop&q=80&w=800' },
  { company: 'Helios', name: 'Eclipse', type: 'Dark Edition SUV', price: 'From $185,000', image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=800' },
  // Company 5: Meridian
  { company: 'Meridian', name: 'Prime', type: 'Off-Road 4x4', price: 'From $130,000', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800' },
  { company: 'Meridian', name: 'Equator', type: 'Sport Wagon', price: 'From $115,000', image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=800' },
  { company: 'Meridian', name: 'Axis', type: 'Mid-Engine Supercar', price: 'From $320,000', image: 'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&q=80&w=800' },
  { company: 'Meridian', name: 'Latitude', type: 'Luxury Minivan', price: 'From $90,000', image: 'https://images.unsplash.com/photo-1520031441872-265e4ff70366?auto=format&fit=crop&q=80&w=800' },
];

// --- Animations ---
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const pageTransition = {
  hidden: { opacity: 0, filter: 'blur(10px)' },
  visible: { opacity: 1, filter: 'blur(0px)', transition: { duration: 0.5 } },
  exit: { opacity: 0, filter: 'blur(10px)', transition: { duration: 0.3 } }
};

export default function App() {
  const [currentView, setCurrentView] = useState('home'); // 'home', 'login', 'register'

  // --- Sub-components for different views ---
  const Navbar = () => (
    <nav className="fixed top-0 w-full z-50 bg-[#050505]/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <button onClick={() => setCurrentView('home')} className="text-2xl font-bold tracking-[0.2em] text-white">
          VANGUARD
        </button>
        <div className="hidden md:flex items-center space-x-8 text-sm tracking-widest text-gray-400">
          {currentView === 'home' && (
            <>
              <a href="#models" className="hover:text-white transition-colors">FLEET</a>
              <a href="#technology" className="hover:text-white transition-colors">TECHNOLOGY</a>
            </>
          )}
          <button onClick={() => setCurrentView('login')} className="flex items-center space-x-2 hover:text-white transition-colors">
            <LogIn className="w-4 h-4" /> <span>LOGIN</span>
          </button>
          <button onClick={() => setCurrentView('register')} className="flex items-center space-x-2 border border-white/20 px-4 py-2 rounded-full hover:bg-white hover:text-black transition-colors">
            <User className="w-4 h-4" /> <span>REGISTER</span>
          </button>
        </div>
      </div>
    </nav>
  );

  const HomeView = () => (
    <motion.div variants={pageTransition} initial="hidden" animate="visible" exit="exit" className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1563720225384-9c0f679220fe?auto=format&fit=crop&q=80&w=2560" 
            alt="Flagship Vehicle" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex flex-col md:flex-row items-end justify-between pb-20">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="mb-12 md:mb-0">
            <h2 className="text-gray-400 tracking-[0.3em] text-sm md:text-base mb-4 uppercase">The New Standard</h2>
            <h1 className="text-6xl md:text-8xl font-bold text-white tracking-tight mb-6">
              VANGUARD <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-300 to-gray-600">APEX</span>
            </h1>
            <button className="flex items-center space-x-2 border border-white/30 px-8 py-4 rounded-full hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-sm group">
              <span className="tracking-widest text-sm font-semibold uppercase">Explore Apex</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.5 }}
            className="w-full md:w-auto bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl"
          >
            <div className="flex flex-col md:flex-row gap-8">
              {specs.map((spec, idx) => (
                <div key={idx} className="flex flex-col items-start md:items-center">
                  <div className="text-gray-400 mb-2 flex items-center space-x-2">
                    {spec.icon}
                    <span className="text-sm tracking-wider uppercase">{spec.label}</span>
                  </div>
                  <div className="text-3xl font-light text-white">{spec.value}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Technology Section */}
      <section id="technology" className="py-32 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Engineered for Tomorrow</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-gray-400 to-transparent"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {technologies.map((tech, idx) => (
              <motion.div 
                key={idx} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: idx * 0.1 }}
                className="group p-8 border border-white/5 rounded-2xl bg-[#0a0a0a] hover:bg-white/5 transition-colors duration-500"
              >
                <div className="text-gray-400 group-hover:text-white transition-colors duration-300 mb-6">{tech.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-3">{tech.title}</h3>
                <p className="text-gray-400 leading-relaxed">{tech.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Fleet Section (20 Models) */}
      <section id="models" className="py-32 bg-[#080808] border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">The Global Fleet</h2>
            <p className="text-gray-400 text-lg">5 Manufacturers. 20 Masterpieces. Infinite Possibilities.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {fleetData.map((car, idx) => (
              <motion.div 
                key={idx} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: (idx % 4) * 0.1 }}
                className="group relative h-[400px] overflow-hidden rounded-xl cursor-pointer"
              >
                <div className="absolute inset-0 bg-black/50 group-hover:bg-black/20 transition-colors duration-500 z-10" />
                <img 
                  src={car.image} alt={car.name} 
                  className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000 ease-out"
                />
                <div className="absolute bottom-0 left-0 p-6 z-20 w-full bg-gradient-to-t from-black/90 to-transparent">
                  <div className="text-gray-300 text-xs tracking-widest uppercase mb-1">{car.company} | {car.type}</div>
                  <h3 className="text-2xl font-bold text-white mb-1">{car.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 text-sm">{car.price}</span>
                    <span className="opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-500 text-white flex items-center text-sm">
                      View <ChevronRight className="w-3 h-3 ml-1" />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sticky Action Button */}
      <motion.button 
        initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.5 }}
        className="fixed bottom-8 right-8 z-50 bg-white text-black px-6 py-4 rounded-full font-bold uppercase tracking-wider shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:shadow-[0_0_60px_rgba(255,255,255,0.4)] hover:scale-105 transition-all duration-300 flex items-center space-x-3 group"
      >
        <Calendar className="w-5 h-5 group-hover:-rotate-12 transition-transform" />
        <span>Book Test Drive</span>
      </motion.button>
    </motion.div>
  );

  const AuthView = ({ type }: { type: 'login' | 'register' }) => (
    <motion.div 
      variants={pageTransition} initial="hidden" animate="visible" exit="exit"
      className="min-h-screen pt-20 flex items-center justify-center relative bg-[#050505]"
    >
      {/* Background Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="w-full max-w-md p-8 relative z-10">
        <button onClick={() => setCurrentView('home')} className="flex items-center text-gray-500 hover:text-white transition-colors mb-8 text-sm uppercase tracking-widest">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Showroom
        </button>
        
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-3xl shadow-2xl">
          <h2 className="text-3xl font-bold text-white mb-2">{type === 'login' ? 'Welcome Back' : 'Join the Elite'}</h2>
          <p className="text-gray-400 mb-8 text-sm">
            {type === 'login' ? 'Enter your credentials to access your garage.' : 'Create an account to reserve your masterpiece.'}
          </p>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            {type === 'register' && (
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Full Name</label>
                <input type="text" className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/40 transition-colors" placeholder="John Doe" />
              </div>
            )}
            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Email Address</label>
              <input type="email" className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/40 transition-colors" placeholder="client@vanguard.com" />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Password</label>
              <input type="password" className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/40 transition-colors" placeholder="••••••••" />
            </div>

            <button type="submit" className="w-full bg-white text-black font-bold uppercase tracking-widest py-4 rounded-lg hover:bg-gray-200 transition-colors mt-4">
              {type === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <div className="mt-8 text-center text-sm text-gray-500">
            {type === 'login' ? "Don't have an account? " : "Already registered? "}
            <button 
              onClick={() => setCurrentView(type === 'login' ? 'register' : 'login')} 
              className="text-white hover:underline transition-all"
            >
              {type === 'login' ? 'Register Now' : 'Sign In'}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-[#050505] text-gray-200 font-sans selection:bg-gray-700 selection:text-white overflow-x-hidden">
      <Navbar />
      
      <AnimatePresence mode="wait">
        {currentView === 'home' && <HomeView key="home" />}
        {currentView === 'login' && <AuthView key="login" type="login" />}
        {currentView === 'register' && <AuthView key="register" type="register" />}
      </AnimatePresence>

      {/* Footer */}
      {currentView === 'home' && (
        <footer className="py-12 bg-[#050505] border-t border-white/10 text-center relative z-10">
          <div className="text-2xl font-bold tracking-[0.3em] text-white/30 mb-6">VANGUARD</div>
          <p className="text-gray-600 text-sm">© 2026 Vanguard Automotive. All rights reserved.</p>
        </footer>
      )}
    </div>
  );
}
