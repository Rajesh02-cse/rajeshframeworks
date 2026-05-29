import { useState } from 'react';
import { MapPin, Phone, Mail, ThumbsUp } from 'lucide-react';
import { FaInstagram, FaFacebook, FaYoutube } from 'react-icons/fa';

const images = [
  "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200",
  "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&q=80&w=1200",
  "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=1200",
  "https://images.unsplash.com/photo-1583939000140-6c927f4eeb1d?auto=format&fit=crop&q=80&w=1200",
];

export default function Home() {
  const [activeImage, setActiveImage] = useState(images[0]);

  return (
    <div className="w-full flex flex-col items-center pt-8 animate-fade-in pb-24">
      {/* Featured Photo */}
      <div className="w-full max-w-5xl h-[70vh] mb-4 bg-gray-200 shadow-md">
        <img src={activeImage} alt="Featured Event" className="w-full h-full object-cover transition-opacity duration-300" />
      </div>

      {/* Thumbnails */}
      <div className="flex gap-2 justify-center flex-wrap max-w-5xl mb-16">
        {images.map((src, index) => (
          <img 
            key={index}
            src={src}
            alt={`Thumbnail ${index + 1}`}
            onClick={() => setActiveImage(src)}
            className={`w-24 h-24 object-cover cursor-pointer transition-all duration-300 ${activeImage === src ? 'border-4 border-[#a65332] opacity-100 scale-105' : 'opacity-60 hover:opacity-100'}`}
          />
        ))}
      </div>

      {/* Get to Know Us */}
      <div className="w-full bg-[#dcd7d0] py-20 text-center text-[#3b2a1a]">
        <p className="max-w-4xl mx-auto text-[15px] leading-loose px-4">
          People make memories...We freeze them...!<br/>
          Founded by Rajesh Paul, RAJESH FRAMEWORKS specialises in wedding photography & Cinematography.
          <br/><br/>
          RAJESH FRAMEWORKS is more than just a photography studio—we are your visual storytellers. Led by Rajesh Paul, our Haldia-based team has traveled across India to capture the magic of beautiful weddings, rice ceremonies, and special events. We blend technical mastery with a deeply personal approach, ensuring every laugh, tear, and celebration is frozen in perfect detail.
        </p>
      </div>

      {/* Contact Section */}
      <div className="w-full max-w-4xl mx-auto py-20 px-8 text-[#3b2a1a]">
        <h2 className="text-4xl text-center mb-16">Contact</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="flex flex-col gap-8">
            <div className="flex items-start gap-4">
              <MapPin className="text-[#a65332] w-5 h-5 mt-1 shrink-0" />
              <div><p className="text-sm">Balichak</p><p className="text-sm">Debra - 721124</p></div>
            </div>
            <div className="flex items-center gap-4">
              <Phone className="text-[#a65332] w-5 h-5 shrink-0" />
              <p className="text-sm">7585982602</p>
            </div>
            <div className="flex items-center gap-4">
              <Mail className="text-[#a65332] w-5 h-5 shrink-0" />
              <p className="text-sm">rajesh21official@gmail.com</p>
            </div>
            <div className="flex items-center gap-4 mt-2">
              <ThumbsUp className="text-[#a65332] w-5 h-5 shrink-0" />
              <div className="flex gap-4 ml-1">
                <FaFacebook className="text-blue-600 w-4 h-4 cursor-pointer hover:opacity-80" />
                <FaInstagram className="text-pink-600 w-4 h-4 cursor-pointer hover:opacity-80" />
                <FaYoutube className="text-red-600 w-5 h-4 cursor-pointer hover:opacity-80" />
              </div>
            </div>
          </div>
          <form className="flex flex-col gap-4 text-sm font-sans">
             <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col"><label className="mb-1 text-xs text-gray-600">First Name</label><input type="text" className="border border-black bg-transparent p-2 outline-none focus:border-[#a65332]" /></div>
              <div className="flex flex-col"><label className="mb-1 text-xs text-gray-600">Last Name</label><input type="text" className="border border-black bg-transparent p-2 outline-none focus:border-[#a65332]" /></div>
            </div>
            <div className="flex flex-col"><label className="mb-1 text-xs text-gray-600">Email *</label><input type="email" className="border border-black bg-transparent p-2 outline-none focus:border-[#a65332]" /></div>
            <div className="flex flex-col"><label className="mb-1 text-xs text-gray-600">Message</label><textarea rows="3" className="border border-black bg-transparent p-2 outline-none resize-none focus:border-[#a65332]"></textarea></div>
            <div className="flex justify-end mt-2"><button type="button" className="bg-[#a65332] text-white px-10 py-2 hover:bg-[#8b4528]">Send</button></div>
          </form>
        </div>
      </div>

      {/* Map Section */}
      <div className="w-full border-t border-[#ebd8ca] bg-gray-100">
        <iframe src="https://www.google.com/maps/embed?pb=!1m10!1m8!1m3!1d542.7630682232984!2d87.53678092639981!3d22.317109524731183!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2sin!4v1779966896107!5m2!1sen!2sin" width="100%" height="300" className="border-0" allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
      </div>      
    </div>
  );
}