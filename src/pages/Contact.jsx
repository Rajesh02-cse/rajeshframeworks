import 'react';
import { MapPin, Phone, Mail, ThumbsUp } from 'lucide-react';
import { FaInstagram, FaFacebook, FaYoutube } from 'react-icons/fa';

export default function Contact() {
  return (
    <div className="w-full flex flex-col items-center pt-16 animate-fade-in pb-16">
      
      {/* Page Title */}
      <div className="text-center mb-16">
        <h2 className="text-5xl font-bold text-[#3b2a1a] mb-4">Contact</h2>
        <p className="text-[#a65332] italic">We would love to hear from you.</p>
      </div>

      <div className="w-full max-w-5xl mx-auto px-8 text-[#3b2a1a]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 bg-white p-12 shadow-xl border-t-4 border-[#a65332]">
          
          {/* Left Column: Info */}
          <div className="flex flex-col gap-10">
            <div className="flex items-start gap-4">
              <MapPin className="text-[#a65332] w-6 h-6 mt-1 shrink-0" />
              <div>
                <h3 className="font-bold mb-1">Our Studio</h3>
                <p className="text-sm text-gray-600">5/28, Netaji Nagar</p>
                <p className="text-sm text-gray-600">Haldia - 721607</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <Phone className="text-[#a65332] w-6 h-6 shrink-0" />
              <div>
                <h3 className="font-bold mb-1">Phone</h3>
                <p className="text-sm text-gray-600">9831900400</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <Mail className="text-[#a65332] w-6 h-6 shrink-0" />
              <div>
                <h3 className="font-bold mb-1">Email</h3>
                <p className="text-sm text-gray-600">rajeshframeworks@gmail.com</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 mt-4 pt-8 border-t border-gray-200">
              <ThumbsUp className="text-[#a65332] w-5 h-5 shrink-0" />
              <p className="font-bold mr-4">Follow Us:</p>
              <div className="flex gap-4">
                <FaFacebook className="text-blue-600 w-5 h-5 cursor-pointer hover:opacity-80" />
                <FaInstagram className="text-pink-600 w-5 h-5 cursor-pointer hover:opacity-80" />
                <FaYoutube className="text-red-600 w-6 h-5 cursor-pointer hover:opacity-80" />
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <form className="flex flex-col gap-6 font-sans">
             <div className="grid grid-cols-2 gap-6">
              <div className="flex flex-col">
                <label className="mb-2 text-xs font-bold text-gray-500 tracking-wider uppercase">First Name</label>
                <input type="text" className="border-b-2 border-gray-300 bg-transparent py-2 outline-none focus:border-[#a65332] transition-colors" />
              </div>
              <div className="flex flex-col">
                <label className="mb-2 text-xs font-bold text-gray-500 tracking-wider uppercase">Last Name</label>
                <input type="text" className="border-b-2 border-gray-300 bg-transparent py-2 outline-none focus:border-[#a65332] transition-colors" />
              </div>
            </div>
            
            <div className="flex flex-col">
              <label className="mb-2 text-xs font-bold text-gray-500 tracking-wider uppercase">Email Address *</label>
              <input type="email" className="border-b-2 border-gray-300 bg-transparent py-2 outline-none focus:border-[#a65332] transition-colors" />
            </div>
            
            <div className="flex flex-col">
              <label className="mb-2 text-xs font-bold text-gray-500 tracking-wider uppercase">Message</label>
              <textarea rows="4" className="border-b-2 border-gray-300 bg-transparent py-2 outline-none resize-none focus:border-[#a65332] transition-colors"></textarea>
            </div>
            
            <div className="flex justify-end mt-4">
              <button type="button" className="bg-[#3b2a1a] text-white px-12 py-3 uppercase tracking-widest text-sm hover:bg-[#a65332] transition-colors shadow-md">
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}