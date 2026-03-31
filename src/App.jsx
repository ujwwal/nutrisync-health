import React from 'react';
import { Activity, Apple, Users, TrendingUp, CheckCircle2, Menu, X, ArrowRight, PlayCircle, Star, ShieldCheck, HeartPulse, PieChart } from 'lucide-react';
import { motion } from 'framer-motion';

// --- Navbar ---
const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-brand-teal to-brand-green p-2 rounded-xl text-white">
              <Activity className="w-6 h-6" />
            </div>
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-teal to-brand-blue">
              NutriSync Health
            </span>
          </div>

          <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-600">
            <a href="#features" className="hover:text-brand-teal transition-colors">Features</a>
            <a href="#solutions" className="hover:text-brand-teal transition-colors">Solutions</a>
            <a href="#pricing" className="hover:text-brand-teal transition-colors">Pricing</a>
            <a href="#about" className="hover:text-brand-teal transition-colors">About</a>
            <a href="#contact" className="hover:text-brand-teal transition-colors">Contact</a>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <a href="#" className="text-gray-600 hover:text-brand-teal font-medium text-sm transition-colors">Log in</a>
            <a href="#" className="bg-brand-teal hover:bg-brand-teal/90 text-white px-5 py-2.5 rounded-full font-medium text-sm shadow-lg shadow-brand-teal/30 transition-all hover:shadow-brand-teal/50 hover:-translate-y-0.5">
              Get Started
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 px-4 pt-2 pb-6 space-y-4 shadow-xl">
          <a href="#features" className="block text-gray-600 font-medium">Features</a>
          <a href="#solutions" className="block text-gray-600 font-medium">Solutions</a>
          <a href="#pricing" className="block text-gray-600 font-medium">Pricing</a>
          <div className="pt-4 flex flex-col gap-3">
            <a href="#" className="text-center text-gray-600 font-medium">Log in</a>
            <a href="#" className="text-center bg-brand-teal text-white px-5 py-3 rounded-xl font-medium shadow-lg">
              Get Started
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

// --- Hero Section ---
const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden gradient-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 text-center lg:text-left mb-16 lg:mb-0"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-teal/10 text-brand-teal font-medium text-sm mb-6 border border-brand-teal/20">
              <span className="flex h-2 w-2 rounded-full bg-brand-teal animate-pulse"></span>
              New: AI Recipe Generation
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6 tracking-tight">
              Smarter Nutrition and Fitness Tracking with <span className="gradient-text">AI</span>
            </h1>
            <p className="text-lg lg:text-xl text-gray-600 mb-10 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Help gyms, coaches, and individuals monitor diet, workouts, and wellness progress through one intelligent platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="bg-brand-dark hover:bg-black text-white px-8 py-4 rounded-full font-medium text-lg shadow-xl shadow-brand-dark/20 transition-all hover:-translate-y-1 flex items-center justify-center gap-2">
                Start Free <ArrowRight className="w-5 h-5" />
              </button>
              <button className="bg-white hover:bg-gray-50 text-brand-dark border-2 border-gray-100 px-8 py-4 rounded-full font-medium text-lg shadow-sm transition-all flex items-center justify-center gap-2">
                <PlayCircle className="w-5 h-5 text-gray-400" /> Book Demo
              </button>
            </div>
            
            <div className="mt-12 flex items-center justify-center lg:justify-start gap-4 text-sm text-gray-500 font-medium">
              <div className="flex -space-x-3">
                {[1,2,3,4].map((i) => (
                  <img key={i} className="w-10 h-10 rounded-full border-2 border-white" src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                ))}
              </div>
              <div>
                <div className="flex text-amber-400">
                   {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <span className="text-gray-600">From 2,000+ reviews</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 0.8, delay: 0.2 }}
             className="lg:col-span-6 relative"
          >
            {/* Dashboard Mockup */}
            <div className="relative rounded-2xl bg-white shadow-2xl shadow-brand-teal/20 border border-gray-100 p-2 transform rotate-1 hover:rotate-0 transition-transform duration-500">
               <div className="absolute inset-0 bg-gradient-to-tr from-brand-teal/20 to-brand-blue/20 rounded-2xl blur-3xl -z-10"></div>
               <div className="bg-gray-50 rounded-xl overflow-hidden border border-gray-100">
                 {/* Mockup Header */}
                 <div className="h-12 bg-white border-b border-gray-100 flex items-center px-4 gap-2">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-400"></div>
                      <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                      <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    </div>
                    <div className="ml-4 bg-gray-100 h-6 w-1/2 rounded-md"></div>
                 </div>
                 {/* Mockup Body */}
                 <div className="p-6 grid grid-cols-2 gap-4">
                    <div className="col-span-2 bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                      <div>
                        <div className="text-sm text-gray-500 mb-1">Today's Calorie Goal</div>
                        <div className="text-2xl font-bold">1,850 / 2,400 <span className="text-sm font-normal text-gray-400">kcal</span></div>
                      </div>
                      <div className="w-16 h-16 rounded-full border-4 border-brand-green flex items-center justify-center text-brand-green font-bold">
                         77%
                      </div>
                    </div>
                    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                       <Apple className="text-brand-green w-8 h-8 mb-2" />
                       <div className="text-sm text-gray-500">Nutrition Score</div>
                       <div className="font-bold text-xl">94/100</div>
                    </div>
                    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                       <TrendingUp className="text-brand-blue w-8 h-8 mb-2" />
                       <div className="text-sm text-gray-500">Workout Streak</div>
                       <div className="font-bold text-xl">12 Days</div>
                    </div>
                 </div>
               </div>
            </div>

            {/* Floating Widget 1 */}
            <div className="absolute -left-12 top-1/4 glass-card rounded-xl p-4 animate-bounce" style={{ animationDuration: '3s' }}>
              <div className="flex items-center gap-3">
                <div className="bg-brand-teal/10 p-2 rounded-lg">
                  <CheckCircle2 className="w-6 h-6 text-brand-teal" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-medium">Meal logged</div>
                  <div className="text-sm font-bold">Grilled Salmon</div>
                </div>
              </div>
            </div>
            
            {/* Floating Widget 2 */}
            <div className="absolute -right-8 bottom-1/4 glass-card rounded-xl p-4 animate-bounce" style={{ animationDuration: '4s' }}>
              <div className="flex items-center gap-3">
                <div className="bg-brand-blue/10 p-2 rounded-lg">
                  <Activity className="w-6 h-6 text-brand-blue" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 font-medium">Workout done</div>
                  <div className="text-sm font-bold">HIIT - 45m</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// --- Stats Strip ---
const Stats = () => {
  const stats = [
    { value: "10k+", label: "Health logs tracked" },
    { value: "500+", label: "Active coaches" },
    { value: "98%", label: "User satisfaction" },
    { value: "24/7", label: "AI Recommendations" }
  ];

  return (
    <div className="border-y border-gray-100 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-gray-100">
          {stats.map((stat, idx) => (
            <div key={idx} className={idx === 0 ? "" : "pl-8"}>
              <div className="text-3xl lg:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-teal to-brand-blue mb-2">
                {stat.value}
              </div>
              <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- Features ---
const Features = () => {
  const features = [
    {
      icon: <Apple className="w-6 h-6 text-brand-green" />,
      title: "AI Nutrition Insights",
      desc: "Instant breakdown of macros and personalized meal suggestions based on goals.",
      bg: "bg-brand-green/10"
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-brand-teal" />,
      title: "Workout Progress Tracking",
      desc: "Log sets, reps, and weights easily. Visualize your strength journey over time.",
      bg: "bg-brand-teal/10"
    },
    {
      icon: <Users className="w-6 h-6 text-brand-blue" />,
      title: "Smart Client Management",
      desc: "For coaches: Manage all your clients, review logs, and adjust plans from one dashboard.",
      bg: "bg-brand-blue/10"
    },
    {
      icon: <Activity className="w-6 h-6 text-indigo-500" />,
      title: "Real-Time Health Dashboard",
      desc: "Connects with wearables to give you a true 360-degree view of your vitals and recovery.",
      bg: "bg-indigo-500/10"
    }
  ];

  return (
    <section id="features" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-brand-teal font-semibold tracking-wide uppercase text-sm mb-3">Core Features</h2>
          <h3 className="text-3xl md:text-5xl font-bold mb-6">Everything you need to <span className="text-gray-400">succeed</span>.</h3>
          <p className="text-gray-600 text-lg">Powerful tools built for both the individual aiming for personal bests, and the coach aiming to scale their business.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 group">
              <div className={`w-14 h-14 rounded-xl ${f.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                {f.icon}
              </div>
              <h4 className="text-xl font-bold mb-3">{f.title}</h4>
              <p className="text-gray-500 leading-relaxed text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- How It Works ---
const HowItWorks = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">How it works in <br/> 3 simple steps</h2>
            <p className="text-gray-600 text-lg mb-12">No complicated setups. We've streamlined the process so you can focus on what matters: your health and your clients.</p>
            
            <div className="space-y-10">
              {[
                { step: "01", title: "Track meals and workouts", desc: "Use our intelligent logger or sync with your favorite wearables effortlessly." },
                { step: "02", title: "Analyze progress with AI", desc: "Our engine reviews your habits and highlights areas for immediate improvement." },
                { step: "03", title: "Improve health outcomes", desc: "Follow personalized recommendations to hit your targets faster and safely." }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-6 relative">
                  {idx !== 2 && <div className="absolute left-6 top-14 bottom-0 w-0.5 bg-gray-100 -z-10"></div>}
                  <div className="w-12 h-12 rounded-full bg-brand-light text-brand-teal flex flex-shrink-0 items-center justify-center font-bold text-lg border-4 border-white shadow-sm">
                    {item.step}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                    <p className="text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-16 lg:mt-0">
             <div className="rounded-3xl bg-gradient-to-br from-brand-dark to-slate-800 p-8 shadow-2xl relative">
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-teal/20 rounded-full blur-3xl"></div>
                
                {/* Minimal Dark UI mockup */}
                <div className="space-y-6 relative z-10">
                   <div className="flex justify-between items-center text-white mb-8">
                     <span className="font-semibold text-lg">Weekly Progress</span>
                     <Activity className="text-brand-teal" />
                   </div>
                   
                   <div className="bg-white/10 rounded-xl p-5 border border-white/5 backdrop-blur-md">
                      <div className="flex justify-between text-sm text-gray-300 mb-2">
                        <span>Carbs</span> <span>120g / 200g</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2 mb-6">
                        <div className="bg-brand-teal h-2 rounded-full w-[60%]"></div>
                      </div>

                      <div className="flex justify-between text-sm text-gray-300 mb-2">
                        <span>Protein</span> <span>150g / 180g</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2 mb-6">
                        <div className="bg-brand-blue h-2 rounded-full w-[85%]"></div>
                      </div>

                      <div className="flex justify-between text-sm text-gray-300 mb-2">
                        <span>Fat</span> <span>45g / 65g</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2">
                        <div className="bg-amber-400 h-2 rounded-full w-[70%]"></div>
                      </div>
                   </div>

                   <div className="bg-brand-teal/20 border border-brand-teal/30 rounded-xl p-5 backdrop-blur-md">
                      <div className="flex items-start gap-4">
                        <div className="bg-brand-teal rounded-full p-2 mt-1">
                           <Star className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <div className="text-white font-medium mb-1">AI Suggestion</div>
                          <div className="text-gray-300 text-sm">You're slightly behind on protein today. A 30g protein shake would put you right on target!</div>
                        </div>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Solutions ---
const Solutions = () => {
  const audiences = [
    { title: "For Gyms", desc: "Offer your members a branded tracking app that keeps them engaged and tied to your ecosystem.", icon: <ShieldCheck className="w-8 h-8"/> },
    { title: "For Nutritionists", desc: "Monitor client food diaries in real-time. Catch slip-ups early and send immediate feedback.", icon: <Apple className="w-8 h-8"/> },
    { title: "For Fitness Coaches", desc: "Deliver custom workout regimes, track 1RM progression, and message clients directly.", icon: <HeartPulse className="w-8 h-8"/> },
    { title: "For Individuals", desc: "Take control of your health with an AI assistant that learns your habits and pushes you further.", icon: <Users className="w-8 h-8"/> },
  ];

  return (
    <section id="solutions" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
           <div>
             <h2 className="text-3xl md:text-5xl font-bold mb-4">Built for every <span className="text-brand-teal">body</span>.</h2>
             <p className="text-gray-600 text-lg max-w-2xl">Whether you're an enterprise gym or a solopreneur trying to hit personal milestones, NutriSync adapts to your needs.</p>
           </div>
           <button className="text-brand-dark font-medium border-b-2 border-brand-dark pb-1 hover:text-brand-teal hover:border-brand-teal transition-all hidden md:block">
             View all solutions
           </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {audiences.map((aud, idx) => (
             <div key={idx} className="group cursor-pointer bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:border-brand-teal/30 transition-all flex gap-6">
                <div className="w-16 h-16 rounded-xl bg-gray-50 text-gray-400 group-hover:bg-brand-teal group-hover:text-white flex items-center justify-center transition-all flex-shrink-0">
                  {aud.icon}
                </div>
                <div>
                   <h4 className="text-2xl font-bold mb-2 group-hover:text-brand-teal transition-colors">{aud.title}</h4>
                   <p className="text-gray-500">{aud.desc}</p>
                </div>
             </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Product Showcase ---
const ProductShowcase = () => {
  return (
    <section className="py-24 bg-brand-dark text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-teal/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/4"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">A dashboard you'll actually love to use.</h2>
          <p className="text-gray-400 text-lg">Clean, fast, and packed with insights. Everything is exactly where you expect it to be.</p>
        </div>

        <div className="rounded-2xl border border-gray-700 bg-gray-900 shadow-2xl overflow-hidden p-2 sm:p-4">
           {/* Faux browser/app wrapper */}
           <div className="bg-[#0f172a] rounded-xl overflow-hidden border border-gray-800 flex flex-col md:flex-row h-auto md:h-[600px]">
              {/* Fake sidebar */}
              <div className="w-64 border-r border-gray-800 p-6 hidden md:block">
                 <div className="flex items-center gap-2 mb-10">
                    <Activity className="text-brand-teal w-6 h-6" />
                    <span className="font-bold text-lg">NutriSync</span>
                 </div>
                 <div className="space-y-4 text-gray-400">
                    <div className="bg-gray-800 text-white px-4 py-2 rounded-lg font-medium flex gap-3"><PieChart className="w-5 h-5"/> Overview</div>
                    <div className="px-4 py-2 hover:text-white cursor-pointer flex gap-3"><Users className="w-5 h-5"/> Clients</div>
                    <div className="px-4 py-2 hover:text-white cursor-pointer flex gap-3"><Apple className="w-5 h-5"/> Meals</div>
                    <div className="px-4 py-2 hover:text-white cursor-pointer flex gap-3"><TrendingUp className="w-5 h-5"/> Workouts</div>
                 </div>
              </div>
              
              {/* Fake main content */}
              <div className="flex-1 p-6 sm:p-10 overflow-hidden bg-gradient-to-br from-[#0f172a] to-gray-900">
                 <div className="mb-8 flex justify-between items-center">
                    <div>
                      <h3 className="text-2xl font-bold mb-1">Morning, Jane</h3>
                      <p className="text-gray-400 text-sm">Here's your summary for today.</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center border border-gray-600">
                      J
                    </div>
                 </div>

                 <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
                    <div className="bg-gray-800/50 border border-gray-700 p-5 rounded-xl">
                       <div className="text-gray-400 text-sm mb-2">Active Clients</div>
                       <div className="text-3xl font-bold">42 <span className="text-sm text-brand-green font-medium ml-2">+3 this week</span></div>
                    </div>
                    <div className="bg-gray-800/50 border border-gray-700 p-5 rounded-xl">
                       <div className="text-gray-400 text-sm mb-2">Avg Adherence</div>
                       <div className="text-3xl font-bold">87% <span className="text-sm text-brand-teal font-medium ml-2">+2.4%</span></div>
                    </div>
                    <div className="bg-gradient-to-br from-brand-teal to-brand-green p-5 rounded-xl shadow-lg shadow-brand-teal/20">
                       <div className="text-white/80 text-sm mb-2">Revenue</div>
                       <div className="text-3xl font-bold text-white">$4,250 <span className="text-sm font-medium ml-2 opacity-80">This month</span></div>
                    </div>
                 </div>

                 {/* Fake charts / Feed */}
                 <div className="grid md:grid-cols-3 gap-6">
                   <div className="md:col-span-2 bg-gray-800/30 border border-gray-700 p-6 rounded-xl h-64 flex flex-col">
                      <div className="text-sm font-semibold mb-6">Client Engagement (30 Days)</div>
                      <div className="flex-1 flex items-end gap-2 justify-between px-2">
                        {[40, 60, 45, 80, 50, 90, 75, 85, 60, 95].map((h, i) => (
                           <div key={i} className="w-full bg-brand-teal/20 rounded-t-sm hover:bg-brand-teal transition-colors cursor-pointer" style={{ height: `${h}%` }}></div>
                        ))}
                      </div>
                   </div>
                   <div className="bg-gray-800/30 border border-gray-700 p-6 rounded-xl h-64 overflow-hidden">
                      <div className="text-sm font-semibold mb-4">AI Alerts</div>
                      <div className="space-y-3">
                         <div className="text-sm p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-gray-300">
                           <span className="text-red-400 font-semibold block mb-1">Mark S.</span> Missed 3 localized workouts. Follow up needed.
                         </div>
                         <div className="text-sm p-3 bg-brand-teal/10 border border-brand-teal/20 rounded-lg text-gray-300">
                           <span className="text-brand-teal font-semibold block mb-1">Sarah K.</span> Hit personal best on back squat! (185lbs)
                         </div>
                      </div>
                   </div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};

// --- Pricing ---
const Pricing = () => {
  const plans = [
    { name: "Basic", price: "Free", desc: "Perfect for individuals tracking their own health.", features: ["Basic meal & workout logging", "Standard food database", "Progress charts"], button: "Start Free", highlighted: false },
    { name: "Pro", price: "$12", period: "/mo", desc: "For the dedicated athlete wanting deeper insights.", features: ["AI Nutrition Assistant", "Wearable device sync", "Custom workout routines", "Advanced macro tracking"], button: "Try Pro Free", highlighted: true },
    { name: "Enterprise", price: "$49", period: "/mo", desc: "For coaches and gyms managing multiple clients.", features: ["Unlimited clients", "White-labeled app", "Client messaging system", "Revenue analytics"], button: "Contact Sales", highlighted: false }
  ];

  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Simple, transparent pricing.</h2>
          <p className="text-gray-600 text-lg">Start for free, upgrade when you need more power.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, idx) => (
            <div key={idx} className={`rounded-3xl p-8 border ${plan.highlighted ? 'border-brand-teal shadow-2xl shadow-brand-teal/10 relative scale-105' : 'border-gray-200 shadow-sm'} bg-white flex flex-col`}>
              {plan.highlighted && <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-teal text-white px-4 py-1 text-xs font-bold uppercase rounded-full tracking-wide">Most Popular</div>}
              <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
              <p className="text-gray-500 text-sm mb-6 h-10">{plan.desc}</p>
              <div className="mb-8">
                 <span className="text-4xl font-bold">{plan.price}</span>
                 {plan.period && <span className="text-gray-500">{plan.period}</span>}
              </div>
              
              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((f, i) => (
                   <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                     <CheckCircle2 className={`w-5 h-5 flex-shrink-0 ${plan.highlighted ? 'text-brand-teal' : 'text-gray-400'}`} />
                     {f}
                   </li>
                ))}
              </ul>
              
              <button className={`w-full py-3 rounded-full font-medium transition-all ${plan.highlighted ? 'bg-brand-teal hover:bg-brand-teal/90 text-white shadow-lg shadow-brand-teal/30' : 'bg-gray-50 hover:bg-gray-100 text-brand-dark border border-gray-200'}`}>
                {plan.button}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Testimonials ---
const Testimonials = () => {
  const reviews = [
    { quote: "NutriSync completely changed how we handle memberships. Clients check the app 3x a day and our retention has shot up.", name: "David Chen", role: "Gym Owner" },
    { quote: "The AI suggestions are surprisingly accurate. It's like having a dietitians brain checking my clients' logs 24/7.", name: "Maria Rossi", role: "Nutrition Coach" },
    { quote: "I used to juggle spreadsheets and texts. Now my entire training business runs through NutriSync.", name: "Marcus Johnson", role: "Personal Trainer" }
  ];

  return (
    <section className="py-24 bg-brand-light relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">Trusted by the best.</h2>
         <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((r, i) => (
               <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                 <div className="flex text-amber-400 mb-6">
                   {[1,2,3,4,5].map(star => <Star key={star} className="w-4 h-4 fill-current"/>)}
                 </div>
                 <p className="text-gray-700 font-medium mb-6 text-lg leading-relaxed">"{r.quote}"</p>
                 <div className="flex items-center gap-4">
                    <img src={`https://i.pravatar.cc/100?img=${i+40}`} alt={r.name} className="w-12 h-12 rounded-full bg-gray-100 object-cover" />
                    <div>
                      <div className="font-bold">{r.name}</div>
                      <div className="text-sm text-gray-500">{r.role}</div>
                    </div>
                 </div>
               </div>
            ))}
         </div>
      </div>
    </section>
  );
};

// --- About ---
const About = () => {
  return (
    <section id="about" className="py-24 bg-white border-y border-gray-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
         <h2 className="text-2xl font-bold uppercase tracking-widest text-gray-400 mb-6">Our Mission</h2>
         <p className="text-2xl md:text-3xl leading-relaxed font-medium text-brand-dark">
           NutriSync Health combines AI, precise fitness tracking, and nutrition intelligence to help businesses and users make healthier decisions through <span className="text-brand-teal border-b-2 border-brand-teal/30 pb-1">smart data</span>.
         </p>
      </div>
    </section>
  );
};

// --- CTA Section ---
const CTA = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-teal to-brand-blue opacity-90 -z-10"></div>
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxjaXJjbGUgY3g9IjMiIGN5PSIzIiByPSIzIiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMSIvPjwvZz48L3N2Zz4=')] -z-10"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
         <h2 className="text-4xl md:text-6xl font-bold mb-8">Ready to make fitness tracking smarter?</h2>
         <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">Join thousands of businesses and individuals who have already upgraded their health toolkit.</p>
         <button className="bg-white text-brand-dark px-10 py-5 rounded-full font-bold text-lg shadow-2xl hover:bg-gray-50 transition-all hover:scale-105">
           Get Started Today
         </button>
      </div>
    </section>
  );
};

// --- Footer ---
const Footer = () => {
  return (
    <footer className="bg-gray-50 pt-16 pb-8 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
         <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2 lg:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-brand-teal p-1.5 rounded-lg text-white">
                  <Activity className="w-5 h-5" />
                </div>
                <span className="text-xl font-bold text-brand-dark">NutriSync Health</span>
              </div>
              <p className="text-gray-500 mb-6 max-w-sm">The intelligent platform for modern fitness and nutrition tracking.</p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-brand-teal">Features</a></li>
                <li><a href="#" className="hover:text-brand-teal">Pricing</a></li>
                <li><a href="#" className="hover:text-brand-teal">Security</a></li>
                <li><a href="#" className="hover:text-brand-teal">Changelog</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#about" className="hover:text-brand-teal">About Us</a></li>
                <li><a href="#" className="hover:text-brand-teal">Careers</a></li>
                <li><a href="#" className="hover:text-brand-teal">Blog</a></li>
                <li><a href="#contact" className="hover:text-brand-teal">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-brand-teal">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-brand-teal">Terms of Service</a></li>
                <li><a href="#" className="hover:text-brand-teal">Cookie Policy</a></li>
              </ul>
            </div>
         </div>
         
         <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <div>&copy; {new Date().getFullYear()} NutriSync Health. All rights reserved.</div>
            <div className="flex gap-4">
              <a href="#" className="hover:text-gray-600 transition-colors">Twitter</a>
              <a href="#" className="hover:text-gray-600 transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-gray-600 transition-colors">Instagram</a>
            </div>
         </div>
      </div>
    </footer>
  );
};

// --- Main App ---
function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Features />
        <HowItWorks />
        <Solutions />
        <ProductShowcase />
        <Pricing />
        <Testimonials />
        <About />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
