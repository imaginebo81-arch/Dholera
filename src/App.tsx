import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  ChevronDown, 
  User, 
  Menu, 
  ArrowUpRight, 
  MapPin, 
  Bed, 
  Bath, 
  Maximize, 
  DollarSign, 
  ArrowRight,
  Heart,
  ChevronLeft,
  ChevronRight,
  Plane, 
  Car, 
  TrainFront, 
  Anchor, 
  FileText, 
  CheckCircle2, 
  MessageCircle, 
  Download, 
  ExternalLink, 
  Zap, 
  Building2, 
  Droplets, 
  HardHat, 
  Cpu
} from 'lucide-react';

function Navbar() {
  return (
    <nav className="flex items-center justify-between py-6 px-4 md:px-[80px] w-full mx-auto">
      <div className="flex items-center gap-2 cursor-pointer">
        <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-white">
          <Home size={16} strokeWidth={2.5} />
        </div>
        <span className="font-bold text-xl tracking-tight">Realnest</span>
      </div>
      
      <div className="hidden lg:flex items-center gap-6 text-[13px] font-semibold text-gray-500">
        <a href="#" className="hover:text-black transition-colors">About</a>
        <a href="#" className="hover:text-black transition-colors">The Vision</a>
        <a href="#" className="hover:text-black transition-colors">Infrastructure</a>
        <a href="#" className="hover:text-black transition-colors">Connectivity</a>
        <a href="#" className="hover:text-black transition-colors">Semicon City</a>
        <a href="#" className="hover:text-black transition-colors">Investment</a>
        <a href="#" className="hover:text-black transition-colors">News</a>
        <a href="#" className="hover:text-black transition-colors">Contact</a>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="hidden md:flex bg-slate-900 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-slate-800 transition-colors items-center shadow-md shadow-slate-900/20">
          Enquire Now
        </button>
        <button className="p-2 border border-gray-200 rounded-full flex lg:hidden items-center justify-center hover:bg-gray-50">
          <Menu size={20} />
        </button>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="px-4 md:px-[80px] w-full mx-auto mt-2">
      <div className="relative rounded-[2.5rem] overflow-hidden min-h-[700px] flex">
        {/* Background Video */}
        <video 
          ref={(el) => { if (el) el.playbackRate = 0.65; }}
          src="https://res.cloudinary.com/dm3scoj2q/video/upload/v1782363212/create_a_video_showing_good_dr_dxwirl.mp4" 
          autoPlay 
          loop 
          muted 
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-black/30"></div>
         
        <div className="relative z-10 w-full flex flex-col md:flex-row justify-between items-start md:items-stretch px-6 md:px-16 py-12 gap-12 min-h-[700px]">
          
          {/* Left Text */}
          <div className="max-w-2xl text-white self-center">
            <div className="text-sm font-semibold tracking-wider uppercase mb-4 text-white/80">Government of Gujarat &times; Government of India &middot; DMIC</div>
            <h1 className="font-serif text-5xl md:text-[5rem] leading-[1.05] mb-6 tracking-tight">
              Dholera. A New Era Begins Here.
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-10 max-w-xl leading-relaxed">
              India's first greenfield smart city &mdash; 920 sq km engineered from zero to power the nation's semiconductor, manufacturing and clean-energy future.
            </p>
            <button className="bg-white text-black px-6 py-3.5 rounded-full text-sm font-medium flex items-center gap-2 hover:bg-gray-100 transition-colors">
              Explore the Vision &darr;
            </button>
          </div>

          {/* Right Lead Form */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, type: "spring", bounce: 0.4 }}
            className="bg-white rounded-[1.5rem] p-6 w-full md:w-[320px] shadow-2xl flex-shrink-0 self-end"
          >
            <h3 className="text-[18px] font-bold mb-5 leading-tight text-gray-900">
              Get in Touch
            </h3>
            
            <form 
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const name = formData.get('name');
                const phone = formData.get('phone');
                const interest = formData.get('interest');
                const text = `Name: ${name}\nPhone: ${phone}\nInterested in: ${interest}`;
                window.open(`https://wa.me/918295637004?text=${encodeURIComponent(text)}`, '_blank');
              }}
            >
               {/* Name */}
               <div>
                 <label className="text-[11px] text-gray-500 mb-1 block font-medium">Name</label>
                 <div className="flex items-center border border-gray-200 rounded-xl p-2.5 hover:border-gray-300 transition-colors focus-within:border-black">
                   <input required name="name" type="text" placeholder="Rahul Patel" className="w-full outline-none font-semibold text-sm text-black bg-transparent" />
                 </div>
               </div>

               {/* Phone */}
               <div>
                 <label className="text-[11px] text-gray-500 mb-1 block font-medium">Phone Number</label>
                 <div className="flex items-center border border-gray-200 rounded-xl p-2.5 hover:border-gray-300 transition-colors focus-within:border-black">
                   <input required name="phone" type="tel" placeholder="+91 XXXXX XXXXX" className="w-full outline-none font-semibold text-sm text-black bg-transparent" />
                 </div>
               </div>

               {/* Interest */}
               <div>
                 <label className="text-[11px] text-gray-500 mb-1 block font-medium">Interested in</label>
                 <div className="flex items-center border border-gray-200 rounded-xl p-2.5 hover:border-gray-300 transition-colors cursor-pointer group">
                   <select required name="interest" className="w-full outline-none bg-transparent font-semibold text-sm appearance-none cursor-pointer">
                      <option value="Selling Property">Selling Property</option>
                      <option value="Buying Property">Buying Property</option>
                      <option value="Investing">Investing</option>
                   </select>
                   <ChevronDown size={16} className="text-gray-400 group-hover:text-black transition-colors" />
                 </div>
               </div>

               <button type="submit" className="w-full bg-[#FF5A3D] text-white py-3 rounded-xl font-semibold mt-2 hover:bg-[#e04f35] transition-colors shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2">
                 <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.487-1.761-1.66-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                 Enquire on WhatsApp
               </button>
            </form>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}

function TrustSection() {
  const stats = [
    { value: "920 sq km", label: "Planned smart city" },
    { value: "₹91,000 Cr", label: "Anchor semiconductor investment" },
    { value: "22.54 sq km", label: "Activation Area · ~95% ready" },
    { value: "DMIC", label: "India's flagship industrial corridor" },
  ];

  return (
    <section className="px-4 md:px-[80px] w-full mx-auto mt-20 md:mt-32 mb-24 relative z-20">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-12 lg:gap-24 items-center">
        
        {/* Left */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-[2.75rem] font-medium tracking-tight leading-[1.15] mb-8">
            91,970 Ha<br/>Land Delineated Here.
          </h2>
          <div className="flex items-center gap-4">
             <div className="flex -space-x-3">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100" alt="User" className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm" />
                <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=100" alt="User" className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm" />
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100" alt="User" className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm" />
                <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=100" alt="User" className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm" />
                <div className="w-10 h-10 rounded-full border-2 border-white bg-[#FF5A3D] text-white flex items-center justify-center text-xs font-bold shadow-sm z-10 relative">
                  +
                </div>
             </div>
             <div>
               <div className="font-bold text-sm flex items-center gap-1 underline decoration-gray-300 underline-offset-4">
                 42,200 Ha Developable <span className="text-gray-500 font-normal no-underline">(42+ sq km Activation Ready)</span>
               </div>
             </div>
          </div>
        </motion.div>
        
        {/* Center icon */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.5, rotate: -90 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
          className="hidden lg:flex justify-center text-[#FF5A3D]"
        >
          <svg width="48" height="48" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M30 0V60M0 30H60M8.7868 8.7868L51.2132 51.2132M8.7868 51.2132L51.2132 8.7868" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>
        </motion.div>

        {/* Right */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-md"
        >
          <p className="text-gray-600 leading-relaxed text-[15px] mb-8 font-medium">
            Dholera Special Investment Region — India's most ambitious greenfield smart city project, envisioned to become a global hub for manufacturing, innovation and urban living. Spread across 920 sq km, designed with world-class infrastructure, smart governance and sustainable development at its core.
          </p>
          <div className="flex items-center gap-6">
            <button className="bg-black text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">
              Explore the Region
            </button>
            <button className="text-sm font-semibold flex items-center gap-2 text-gray-800 hover:text-gray-500 transition-colors group">
              Request a Callback <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Badges Row */}
      <div className="mt-20 border-t border-b border-gray-100 py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4 divide-y lg:divide-y-0 lg:divide-x divide-gray-100">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 + 0.3 }}
              className="flex flex-col items-center lg:items-start text-center lg:text-left px-4 pt-6 lg:pt-0 first:pt-0"
            >
              <h4 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 tracking-tight">{stat.value}</h4>
              <p className="text-xs font-bold text-gray-500 uppercase tracking-widest leading-relaxed">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TheVision() {
  return (
    <>
      <section className="px-4 md:px-[80px] w-full mx-auto mb-24">
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
           {/* Left Media */}
           <motion.div 
             initial={{ opacity: 0, x: -20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6 }}
             className="relative rounded-[2rem] overflow-hidden aspect-[4/3] lg:aspect-auto lg:h-[650px] shadow-2xl"
           >
             <video 
               src="https://res.cloudinary.com/dm3scoj2q/video/upload/v1782363212/create_a_video_showing_good_dr_dxwirl.mp4" 
               autoPlay
               muted
               loop
               playsInline
               className="w-full h-full object-cover"
             />
           </motion.div>

           {/* Right Content */}
           <motion.div 
             initial={{ opacity: 0, x: 20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6 }}
             className="max-w-xl"
           >
             <h2 className="text-4xl md:text-[2.75rem] font-serif leading-[1.15] mb-6 tracking-tight text-gray-900">
               A City Designed for Tomorrow, Taking Shape Today
             </h2>
             <p className="text-lg text-gray-600 leading-relaxed mb-10 font-medium">
               Dholera isn't expanding an old city — it's building a new one from the ground up. A self-sustaining ecosystem where you work, live, learn and play, powered by smart governance, underground utilities and 100% renewable ambition. This is what India's next 100 years looks like.
             </p>

             <div className="relative pl-8 md:pl-10 before:absolute before:left-0 before:top-2 before:bottom-2 before:w-1.5 before:bg-[#FF5A3D] before:rounded-full">
               <p className="text-xl md:text-[22px] font-serif font-medium text-gray-900 italic leading-relaxed">
                 "To create an economically and socially balanced, new-age greenfield smart industrial city with world-class infrastructure — green, sustainable, and built for a high quality of life."
               </p>
             </div>
           </motion.div>
         </div>
      </section>
    </>
  );
}

function TheScale() {
  return (
    <section className="px-4 md:px-[80px] w-full mx-auto mb-32">
      <div className="bg-gray-50 rounded-[3rem] p-8 md:p-16 lg:p-24 overflow-hidden relative border border-gray-100 shadow-sm">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-20 relative z-20">
          <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6 }}
             className="text-4xl md:text-[3.5rem] font-serif leading-tight mb-6 tracking-tight text-gray-900"
          >
            Bigger Than You Imagine
          </motion.h2>
          <motion.p 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6, delay: 0.1 }}
             className="text-lg md:text-xl text-gray-600 leading-relaxed font-medium"
          >
            At 920 sq km, Dholera is larger than Singapore, and dwarfs the developed footprints of India's biggest metros. Room to build at a scale nothing else in the country can offer.
          </motion.p>
        </div>

        {/* Scale visual */}
        <div className="relative w-full mx-auto flex items-center justify-center mt-12 md:mt-24">
          <motion.img 
            initial={{ opacity: 0, scale: 0.5, y: 50 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, type: "spring", bounce: 0.3 }}
            src="https://res.cloudinary.com/dm3scoj2q/image/upload/v1782364666/5a43ede0-f0ba-4213-97e6-de6920ae4ed3.png"
            alt="Dholera Scale Comparison"
            className="w-full h-auto object-cover rounded-2xl"
          />
        </div>
      </div>
    </section>
  );
}

function SemiconductorSection() {
  const stats = [
    { value: "163", label: "Acres" },
    { value: "₹91,000 Cr", label: "(~$11B) Investment" },
    { value: "50,000", label: "Wafers / Month" },
    { value: "22,000+", label: "Total Jobs" }
  ];

  return (
    <section className="px-4 md:px-[80px] w-full mx-auto mb-32 relative z-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Content */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#FF5A3D] font-bold tracking-widest uppercase text-sm mb-4">Anchoring India's Semicon Future</p>
          <h2 className="text-4xl md:text-[2.75rem] font-serif leading-[1.15] mb-6 tracking-tight text-gray-900">
            India's First Semicon City Is Being Built Here
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-10 font-medium">
            The Tata–PSMC fabrication plant — a ₹91,000 crore landmark — will produce 50,000 wafers a month across 110, 90, 55, 40 and 28nm nodes. 2,000 direct jobs. 20,000 indirect. A foundation stone laid by the Prime Minister himself. Dholera is where India stops importing the future and starts making it.
          </p>

          <div className="grid grid-cols-2 gap-6 pt-6 border-t border-gray-100">
            {stats.map((stat, i) => (
              <div key={i}>
                <h4 className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</h4>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Images */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative h-[400px] md:h-[600px] rounded-[2rem] overflow-hidden"
        >
          <img 
            src="https://res.cloudinary.com/dm3scoj2q/image/upload/v1782375668/d87a2d3b-1bff-4cf3-8fb6-af7da8ec1cc8.png" 
            alt="Semiconductor Plant" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          <motion.div 
             initial={{ opacity: 0, scale: 0.8 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6, delay: 0.3 }}
             className="absolute bottom-6 left-6 md:bottom-8 md:left-8 w-32 md:w-48 aspect-square rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-white flex items-center justify-center p-2"
          >
            <img 
              src="https://www.tataelectronics.com/documents/60635/60803/Tata+Electronics+partners+with+ASML+-+Square+Banner.jpg/76a6ec9a-f3d3-4379-688b-91d7cd5d3777?t=1778993558098" 
              alt="Tata Electronics" 
              className="w-full h-full object-contain"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function ConnectivitySection() {
  const modes = [
    { icon: <Plane size={24} />, title: "Dholera International Airport", stat: "25 km", desc: "Cargo & passenger ops from 2026", color: "text-sky-500", bg: "bg-sky-50" },
    { icon: <Car size={24} />, title: "Ahmedabad–Dholera Expressway", stat: "109 km", desc: "~91% complete · Ahmedabad in ~45 min", color: "text-amber-500", bg: "bg-amber-50" },
    { icon: <TrainFront size={24} />, title: "Bhimnath–Dholera Freight Rail", stat: "DFC-Linked", desc: "Metro & GIFT City connection", color: "text-emerald-500", bg: "bg-emerald-50" },
    { icon: <Anchor size={24} />, title: "Global Ports Access", stat: "4 Ports", desc: "Pipavav, Kandla, Mundra & proposed Bhavnagar", color: "text-blue-600", bg: "bg-blue-50" }
  ];

  return (
    <section className="px-4 md:px-[80px] w-full mx-auto mb-32 relative z-20">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <motion.h2 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="text-4xl md:text-[3rem] font-serif leading-tight mb-6 tracking-tight text-gray-900"
        >
          Connected to India. <br/><span className="text-gray-400">Connected to the World.</span>
        </motion.h2>
        <motion.p 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6, delay: 0.1 }}
           className="text-lg text-gray-600 leading-relaxed font-medium"
        >
          Air, road, rail and sea — Dholera is plugged into every artery of global trade.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {modes.map((mode, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="bg-white rounded-3xl p-8 border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-shadow group"
          >
            <div className={`w-14 h-14 rounded-2xl ${mode.bg} ${mode.color} flex items-center justify-center mb-6 transform group-hover:scale-110 transition-transform`}>
              {mode.icon}
            </div>
            <div className="text-[#FF5A3D] font-bold text-sm mb-2">{mode.stat}</div>
            <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight">{mode.title}</h3>
            <p className="text-gray-500 text-sm font-medium leading-relaxed">{mode.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function InfrastructureSection() {
  const features = [
    { label: "70 km internal roads", icon: <Car size={18} /> },
    { label: "Underground utility corridor", icon: <Zap size={18} /> },
    { label: "Water Treatment 50 MLD", icon: <Droplets size={18} /> },
    { label: "Sewage & Effluent plants", icon: <HardHat size={18} /> },
    { label: "2 power substations", icon: <Zap size={18} /> },
    { label: "ABCD Building & City Ops", icon: <Building2 size={18} /> },
    { label: "6.5 km smart canal", icon: <Droplets size={18} /> },
  ];

  return (
    <section className="px-4 md:px-[80px] w-full mx-auto mb-32 relative z-20">
      <div className="bg-gray-900 rounded-[3rem] p-8 md:p-16 lg:p-24 overflow-hidden relative text-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[#FF5A3D] font-bold tracking-widest uppercase text-sm mb-4">It's Taking Shape Faster Than You Can Imagine</p>
            <h2 className="text-4xl md:text-[3rem] font-serif leading-[1.15] mb-6 tracking-tight text-white">
              Move In. Plug In. Start Producing.
            </h2>
            <p className="text-lg text-gray-400 leading-relaxed mb-10 font-medium">
              While other cities promise, Dholera delivers. World-class trunk infrastructure is already on the ground — power, water, ICT and roads waiting for your industry to switch on.
            </p>
            
            <div className="flex flex-wrap gap-3">
              {features.map((feature, i) => (
                <div key={i} className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full border border-white/5 backdrop-blur-md">
                  <span className="text-[#FF5A3D]">{feature.icon}</span>
                  <span className="text-sm font-medium text-gray-200">{feature.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4 h-[400px] md:h-[500px]"
          >
            <div className="space-y-4">
              <div className="h-2/3 rounded-2xl overflow-hidden bg-white/5">
                <img src="https://dholera.gujarat.gov.in/web/image/project.gallery/77/images_project" alt="Construction" className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity" />
              </div>
              <div className="h-1/3 rounded-2xl overflow-hidden bg-white/5">
                <img src="https://dholera.gujarat.gov.in/web/image/project.gallery/119/images_project" alt="Infrastructure" className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity" />
              </div>
            </div>
            <div className="space-y-4 mt-8">
              <div className="h-1/3 rounded-2xl overflow-hidden bg-white/5">
                <img src="https://dholera.gujarat.gov.in/web/image/project.gallery/80/images_project" alt="Power Station" className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity" />
              </div>
              <div className="h-2/3 rounded-2xl overflow-hidden bg-white/5">
                <img src="https://dholera.gujarat.gov.in/web/image/project.gallery/6/images_project" alt="Roads" className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function OpportunitiesSection() {
  const industrial = [
    "Semiconductor & Display Fab",
    "OSAT / ATMP",
    "Electronics Manufacturing",
    "Photovoltaic",
    "Defence",
    "Sunrise sectors"
  ];
  
  const nonIndustrial = [
    "Premium townships",
    "Healthcare & wellness",
    "Education hubs",
    "Hospitality, resorts & golf",
    "Warehousing & logistics"
  ];

  return (
    <section className="px-4 md:px-[80px] w-full mx-auto mb-32 relative z-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Left: Content */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-[3rem] font-serif leading-[1.15] mb-6 tracking-tight text-gray-900">
            Where Will You Build?
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-12 font-medium">
            From semiconductor fabs to five-star resorts, Dholera's master plan zones the land for every ambition.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-full bg-[#FF5A3D]/10 text-[#FF5A3D] flex items-center justify-center">
                  <Cpu size={16} />
                </div>
                <h3 className="text-lg font-bold text-gray-900">Industrial</h3>
              </div>
              <ul className="space-y-4">
                {industrial.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-gray-400 mt-0.5 shrink-0" />
                    <span className="text-gray-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                  <Building2 size={16} />
                </div>
                <h3 className="text-lg font-bold text-gray-900">Non-Industrial</h3>
              </div>
              <ul className="space-y-4">
                {nonIndustrial.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-gray-400 mt-0.5 shrink-0" />
                    <span className="text-gray-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Right: Map Graphic */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-[2rem] overflow-hidden bg-gray-50 border border-gray-100 aspect-square md:aspect-[4/3] flex items-center justify-center shadow-lg group"
        >
          <img src="https://res.cloudinary.com/dm3scoj2q/image/upload/v1782364473/c22ea647-4d7e-4f2e-bfe2-323f4a5adb3d.png" alt="Master Plan Zoning" className="w-full h-full object-cover" />
        </motion.div>
      </div>
    </section>
  );
}

function IncentivesSection() {
  const policies = [
    { title: "Semiconductor Policy", desc: "Capital subsidy up to 12% of fixed investment for fabs.", qr: "https://res.cloudinary.com/dm3scoj2q/image/upload/v1782376772/f2d01994-c9c0-45c6-b60c-82053a527de8.png" },
    { title: "Electronics Policy", desc: "Support for OSAT, ATMP, and electronics manufacturing.", qr: "https://res.cloudinary.com/dm3scoj2q/image/upload/v1782376814/c3b31081-c900-4bc1-a952-d7a9c6328152.png" },
    { title: "Atmanirbhar Gujarat", desc: "Broad incentives for sunrise sectors and heavy industry.", qr: "https://res.cloudinary.com/dm3scoj2q/image/upload/v1782377721/517361f6-70ee-4651-9f9b-3077cd95293a.png" }
  ];

  return (
    <section className="px-4 md:px-[80px] w-full mx-auto mb-32 relative z-20">
      <div className="bg-gray-50 rounded-[3rem] p-8 md:p-16 lg:p-24 overflow-hidden relative border border-gray-100">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23000000\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
        
        <div className="text-center max-w-3xl mx-auto mb-16 relative z-10">
          <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6 }}
             className="text-4xl md:text-[3rem] font-serif leading-tight mb-6 tracking-tight text-gray-900"
          >
            The Government Is Invested in Your Success
          </motion.h2>
          <motion.p 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.6, delay: 0.1 }}
             className="text-lg text-gray-600 leading-relaxed font-medium"
          >
            Capital subsidy up to 12% of fixed investment. Single-window clearance. e-Land allotment. Land from ₹2,750/sq m. Backed by Gujarat's robust policy framework.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
          {policies.map((policy, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm flex flex-col items-center text-center hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center mb-6 text-gray-900">
                <FileText size={20} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">{policy.title}</h3>
              <p className="text-gray-500 text-sm font-medium mb-8 leading-relaxed">{policy.desc}</p>
              
              <div className="mt-auto">
                <div className="w-24 h-24 bg-gray-100 rounded-xl p-2 mx-auto">
                  {policy.qr ? (
                    <img src={policy.qr} alt="QR Code" className="w-full h-full object-cover rounded-md" />
                  ) : (
                    /* Fake QR Code */
                    <div className="w-full h-full bg-white rounded border border-gray-200 flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-2 border-2 border-gray-800 rounded-sm"></div>
                      <div className="w-3 h-3 bg-gray-800 rounded-sm absolute top-3 left-3"></div>
                      <div className="w-3 h-3 bg-gray-800 rounded-sm absolute top-3 right-3"></div>
                      <div className="w-3 h-3 bg-gray-800 rounded-sm absolute bottom-3 left-3"></div>
                      <div className="w-2 h-2 bg-gray-800 rounded-sm absolute bottom-4 right-4"></div>
                    </div>
                  )}
                </div>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-4">Scan to read</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function NewsSection() {
  const news = [
    { source: "The Economic Times", headline: "Dholera SIR to get India's first semiconductor fab by 2026" },
    { source: "Times of India", headline: "Tata Electronics begins construction of ₹91,000 crore plant in Dholera" },
    { source: "Business Standard", headline: "Government approves 4 new industrial smart cities, Dholera leads the pack" }
  ];

  return (
    <section className="px-4 md:px-[80px] w-full mx-auto mb-32 relative z-20">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <motion.h2 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="text-4xl md:text-[3rem] font-serif leading-tight mb-6 tracking-tight text-gray-900"
        >
          Dholera Is Making Headlines
        </motion.h2>
        <motion.p 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6, delay: 0.1 }}
           className="text-lg text-gray-600 leading-relaxed font-medium"
        >
          National recognition. Global attention. Real momentum.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {news.map((item, i) => (
          <motion.a
            href="#"
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group block bg-white rounded-3xl p-8 border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-xl hover:border-gray-200 transition-all"
          >
            <div className="text-sm font-bold text-gray-400 mb-4">{item.source}</div>
            <h3 className="text-xl font-bold text-gray-900 mb-6 leading-snug group-hover:text-[#FF5A3D] transition-colors">{item.headline}</h3>
            <div className="flex items-center text-sm font-bold text-[#FF5A3D]">
              Read Article <ArrowUpRight size={16} className="ml-1 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

function CtaSection() {
  return (
    <section className="px-4 md:px-[80px] w-full mx-auto mb-12 relative z-20">
      <div className="relative rounded-[3rem] overflow-hidden min-h-[500px] flex items-center justify-center py-20 px-4">
        {/* Background */}
        <div className="absolute inset-0 bg-gray-900">
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1600" 
            alt="Dholera Cityscape" 
            className="w-full h-full object-cover opacity-30 mix-blend-overlay"
          />
        </div>
        
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-7xl font-serif text-white tracking-tight mb-6"
          >
            The Future Has <br className="hidden md:block"/>an Address.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-gray-300 font-medium mb-12 max-w-2xl mx-auto"
          >
            Be part of India's most ambitious city. Talk to the Dholera investment team today.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button className="w-full sm:w-auto bg-[#FF5A3D] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-[#e04f35] transition-colors shadow-lg shadow-[#FF5A3D]/30 flex items-center justify-center gap-2">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.487-1.761-1.66-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg> Enquire on WhatsApp
            </button>
            <button className="w-full sm:w-auto bg-white/10 text-white border border-white/20 backdrop-blur-md px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-colors flex items-center justify-center gap-2">
              <Download size={20} /> Download Brochure
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="px-4 md:px-[80px] w-full mx-auto pb-8 relative z-20">
      <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-gray-100 text-sm font-medium text-gray-500">
        <div>DICDL, ABCD Building, Dholera</div>
        <a href="mailto:investment-dicdl@gujarat.gov.in" className="hover:text-gray-900 transition-colors mt-2 md:mt-0">investment-dicdl@gujarat.gov.in</a>
      </div>
    </footer>
  );
}

function FloatingLeadForm() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 600);
      if (window.scrollY <= 600) {
        setIsOpen(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isScrolled && (
        <motion.div 
          initial={{ opacity: 0, y: 50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.8 }}
          transition={{ type: "spring", bounce: 0.5 }}
          className="fixed bottom-6 right-6 z-50"
        >
          {isOpen ? (
            <div className="bg-white rounded-[1.5rem] p-6 w-[320px] shadow-2xl relative border border-gray-100">
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-black transition-colors"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
              <h3 className="text-[18px] font-bold mb-5 leading-tight text-gray-900">
                Get in Touch
              </h3>
              
              <form 
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.currentTarget);
                  const name = formData.get('name');
                  const phone = formData.get('phone');
                  const interest = formData.get('interest');
                  const text = `Name: ${name}\nPhone: ${phone}\nInterested in: ${interest}`;
                  window.open(`https://wa.me/918295637004?text=${encodeURIComponent(text)}`, '_blank');
                }}
              >
                 {/* Name */}
                 <div>
                   <label className="text-[11px] text-gray-500 mb-1 block font-medium">Name</label>
                   <div className="flex items-center border border-gray-200 rounded-xl p-2.5 hover:border-gray-300 transition-colors focus-within:border-black">
                     <input required name="name" type="text" placeholder="Rahul Patel" className="w-full outline-none font-semibold text-sm text-black bg-transparent" />
                   </div>
                 </div>

                 {/* Phone */}
                 <div>
                   <label className="text-[11px] text-gray-500 mb-1 block font-medium">Phone Number</label>
                   <div className="flex items-center border border-gray-200 rounded-xl p-2.5 hover:border-gray-300 transition-colors focus-within:border-black">
                     <input required name="phone" type="tel" placeholder="+91 XXXXX XXXXX" className="w-full outline-none font-semibold text-sm text-black bg-transparent" />
                   </div>
                 </div>

                 {/* Interest */}
                 <div>
                   <label className="text-[11px] text-gray-500 mb-1 block font-medium">Interested in</label>
                   <div className="flex items-center border border-gray-200 rounded-xl p-2.5 hover:border-gray-300 transition-colors cursor-pointer group">
                     <select required name="interest" className="w-full outline-none bg-transparent font-semibold text-sm appearance-none cursor-pointer">
                        <option value="Selling Property">Selling Property</option>
                        <option value="Buying Property">Buying Property</option>
                        <option value="Investing">Investing</option>
                     </select>
                     <ChevronDown size={16} className="text-gray-400 group-hover:text-black transition-colors" />
                   </div>
                 </div>

                 <button type="submit" className="w-full bg-[#FF5A3D] text-white py-3 rounded-xl font-semibold mt-2 hover:bg-[#e04f35] transition-colors shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2">
                   <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.487-1.761-1.66-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                   Enquire
                 </button>
              </form>
            </div>
          ) : (
            <motion.button 
              onClick={() => setIsOpen(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-gray-900 border border-gray-100 shadow-xl rounded-full pl-4 pr-6 py-3 flex items-center gap-3 group"
            >
              <div className="w-10 h-10 bg-[#FF5A3D] text-white rounded-full flex items-center justify-center group-hover:bg-[#e04f35] transition-colors">
                 <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.487-1.761-1.66-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              </div>
              <div className="flex flex-col text-left">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Contact Us</span>
                <span className="text-sm font-bold">Get in Touch</span>
              </div>
            </motion.button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <div className="font-sans text-[#111] bg-[#ffffff] min-h-screen pb-20 selection:bg-[#FF5A3D] selection:text-white">
       <Navbar />
       <main>
         <Hero />
         <TrustSection />
         <TheVision />
         <TheScale />
         <SemiconductorSection />
         <ConnectivitySection />
         <InfrastructureSection />
         <OpportunitiesSection />
         <IncentivesSection />
         <NewsSection />
         <CtaSection />
       </main>
       <Footer />
       <FloatingLeadForm />
    </div>
  );
}
