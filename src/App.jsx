import { useState } from 'react';
import { Sparkles, MessageSquare } from 'lucide-react';
import { FaInstagram, FaFacebook, FaYoutube } from 'react-icons/fa';

// Import all of our separate page files!
import Welcome from './pages/Welcome';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Faq from './pages/Faq';
import Gallery from './pages/Gallery'; // <-- 1. IMPORTED NEW GALLERY PAGE

export default function App() {
  const [activeTab, setActiveTab] = useState('Welcome');

  return (
    <div className="min-h-screen bg-[#fcf9f4] font-serif overflow-x-hidden relative pb-24">

      {/* 1. TOP HEADER */}
      <header className="flex flex-col items-center pt-10 pb-4 px-8 relative">
        <h1 className="text-5xl font-bold tracking-widest mb-6 cursor-pointer scale-y-140" onClick={() => setActiveTab('Welcome')}>
        <span className="text-[#fca479]">RAJESH</span> <span className="text-[#3b2a1a]">FRAMEWORKS</span>
        </h1>
        
        <div className="w-full max-w-6xl flex justify-between items-end">
          <div className="flex-1"></div> 
          <div className="text-center flex-1 whitespace-nowrap">
            <p className="text-[#3b2a1a] text-sm tracking-widest uppercase mb-1">
              Best Wedding & Event Photography Service.
            </p>
            <p className="text-[#a65332] italic text-md">
              Freezing Your Memories...Forever!
            </p>
          </div>
          <div className="flex-1 flex justify-end gap-5 pb-2">
            <FaInstagram className="text-pink-600 w-7 h-7 cursor-pointer hover:opacity-80 transition-opacity" />
            <FaFacebook className="text-blue-600 w-7 h-7 cursor-pointer hover:opacity-80 transition-opacity" />
            <FaYoutube className="text-red-600 w-8 h-8 cursor-pointer hover:opacity-80 transition-opacity" />
          </div>
        </div>

        {/* 2. NEW ELEGANT GALLERY BUTTON */}
        {/* Placed exactly between the subtitle text and the Navbar */}
        <button 
          onClick={() => setActiveTab('Gallery')} 
          className="mt-8 mb-2 bg-[#a65332] border border-[#a65332] text-white px-8 py-2 text-xs uppercase tracking-widest hover:bg-transparent hover:text-[#a65332] transition-colors duration-300"
        >Gallery</button>
          
      </header>

      {/* 3. DYNAMIC NAVBAR */}
      <nav className="bg-[#f0e6df] py-3 flex mb-10 justify-center gap-10 text-[#5a4332] text-xl border-y border-[#ebd8ca] relative z-50">
        <button onClick={() => setActiveTab('Welcome')} className={`hover:text-[#a65332] transition-colors ${activeTab === 'Welcome' ? 'text-[#a65332] font-semibold' : ''}`}>Welcome</button>
        <button onClick={() => setActiveTab('Home')} className={`hover:text-[#a65332] transition-colors ${activeTab === 'Home' ? 'text-[#a65332] font-semibold' : ''}`}>Home</button>
        <button onClick={() => setActiveTab('About')} className={`hover:text-[#a65332] transition-colors ${activeTab === 'About' ? 'text-[#a65332] font-semibold' : ''}`}>About</button>
        
        {/* SERVICES WITH DROPDOWN */}
        <div className="relative group">
          <button 
            onClick={() => setActiveTab('Services')} 
            className={`hover:text-[#a65332] transition-colors pb-4 -mb-4 ${activeTab === 'Services' ? 'text-[#a65332] font-semibold' : ''}`}
          >
            Services
          </button>
          
          <div className="absolute top-[120%] left-1/2 -translate-x-1/2 hidden group-hover:flex flex-col bg-[#f0e6df] shadow-xl min-w-[260px] text-center border border-[#ebd8ca] py-2 animate-fade-in">
            <button onClick={() => setActiveTab('Services')} className="py-2.5 px-4 text-[17px] hover:text-[#a65332] transition-colors">
              Pre-Wedding
            </button>
            <button onClick={() => setActiveTab('Services')} className="py-2.5 px-4 text-[17px] hover:text-[#a65332] transition-colors">
              Wedding
            </button>
            <button onClick={() => setActiveTab('Services')} className="py-2.5 px-4 text-[17px] hover:text-[#a65332] transition-colors">
              Rice Ceremony
            </button>
            <button onClick={() => setActiveTab('Services')} className="py-2.5 px-4 text-[17px] hover:text-[#a65332] transition-colors">
              Other Events
            </button>
          </div>
        </div>

        <button onClick={() => setActiveTab('Contact')} className={`hover:text-[#a65332] transition-colors ${activeTab === 'Contact' ? 'text-[#a65332] font-semibold' : ''}`}>Contact</button>
        <button onClick={() => setActiveTab('FAQ')} className={`hover:text-[#a65332] transition-colors ${activeTab === 'FAQ' ? 'text-[#a65332] font-semibold' : ''}`}>FAQ</button>
      </nav>

      {/* 4. CONDITIONAL MAIN CONTENT */}
      {activeTab === 'Welcome' && <Welcome />}
      {activeTab === 'Home' && <Home />}
      {activeTab === 'About' && <About />}
      {activeTab === 'Services' && <Services />}
      {activeTab === 'Contact' && <Contact />}
      {activeTab === 'FAQ' && <Faq />}
      {activeTab === 'Gallery' && <Gallery />} {/* <-- 3. ADDED CONDITIONAL RENDER */}

      {/* FLOATING BUTTONS */}
      <button className="fixed bottom-6 left-6 bg-[#a65332] text-white px-5 py-3 rounded-full flex items-center gap-2 shadow-lg hover:bg-[#8b4528] transition z-50 font-sans">
        <Sparkles size={20} />
        <span className="text-sm font-medium">Chat with AI</span>
      </button>

      <button className="fixed bottom-6 right-6 bg-[#a65332] text-white px-5 py-3 rounded-full flex items-center gap-2 shadow-lg hover:bg-[#8b4528] transition z-50 font-sans">
        <MessageSquare size={20} />
        <span className="text-sm font-medium">Let's Chat!</span>
      </button>
      
      {/* Footer */}
      <footer className="w-full pt-10 pb-6 flex flex-col items-center bg-[#fcf9f4]">
        <p className="italic font-serif text-[#3b2a1a] text-lg mb-4">Created with Love</p>
        <div className="flex gap-5">
          <FaInstagram className="text-pink-600 w-6 h-6 cursor-pointer hover:opacity-80 transition-opacity" />
          <FaFacebook className="text-blue-600 w-6 h-6 cursor-pointer hover:opacity-80 transition-opacity" />
          <FaYoutube className="text-red-600 w-7 h-7 cursor-pointer hover:opacity-80 transition-opacity" />
        </div>
      </footer>
    </div>
  );
}