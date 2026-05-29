import 'react';

// Placeholder images for the service cards
const weddingServices = [
  {
    title: "Pre-Wedding",
    desc: "We offer pre-wedding photography that tells your story, capturing the moments that make up the unique journey of your relationship.",
    img: "https://images.unsplash.com/photo-1583939000140-6c927f4eeb1d?auto=format&fit=crop&q=80&w=400"
  },
  {
    title: "Wedding",
    desc: "We offer pre-wedding films that tell your story, capturing the moments that make up the unique journey of your relationship.",
    img: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=400"
  },
  {
    title: "Rice Ceremony",
    desc: "Photos that will keep your memories for ages. Stories for the next generation.",
    img: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&q=80&w=400"
  },
  {
    title: "Other Events",
    desc: "Live the golden days of your D-day again with the wedding films. ❤️",
    img: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=400"
  }
];

export default function Services() {
  return (
    <div className="w-full flex flex-col items-center animate-fade-in pb-16">
      
      {/* 1. Intro Section */}
      <div className="w-full max-w-4xl text-center py-16 px-4 text-[#3b2a1a]">
        <h2 className="text-3xl font-bold mb-6">Our Services</h2>
        <p className="text-sm leading-relaxed max-w-2xl mx-auto">
          RAJESH FRAMEWORKS is a professional photography studio with over 10 years of experience and more 
          than 1500 works. We are dedicated to providing the highest quality of service to our clients 
          and we are passionate about creating timeless memories for them. <br/><br/>
          Our team of hardworking professionals is committed to providing excellent customer 
          service and delivering each project on time. We strive to meet and exceed our clients' 
          expectations with our stunning photos. Visit us today to find out more.
        </p>
      </div>

      {/* 2. Wedding Services Grid */}
      <div className="w-full bg-[#dcd7d0] py-16 flex flex-col items-center px-4">
        <h2 className="text-4xl font-bold text-[#3b2a1a] mb-12 tracking-wide">Wedding</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl w-full">
          {weddingServices.map((service, index) => (
            <div key={index} className="bg-[#fcf9f4] shadow-md flex flex-col hover:-translate-y-2 transition-transform duration-300">
              <div className="h-48 w-full overflow-hidden">
                <img src={service.img} alt={service.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 flex flex-col flex-grow items-center text-center text-[#3b2a1a]">
                <h3 className="font-bold underline decoration-[#a65332] underline-offset-4 mb-3 text-sm">{service.title}</h3>
                <p className="text-xs mb-6 flex-grow">{service.desc}</p>
                <button className="bg-[#a65332] text-white text-xs px-4 py-1.5 uppercase hover:bg-[#8b4528] transition-colors">
                  Learn More 
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Horizontal Image Banners */}
      <div className="w-full grid grid-cols-1 md:grid-cols-3 h-[40vh] md:h-[50vh]">
        {/* Architecture */}
        <div className="relative group cursor-pointer overflow-hidden">
          <img src="https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Architecture" />
          <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white text-center">
            <h3 className="font-bold tracking-widest text-sm uppercase mb-2">Architecture</h3>
            <p className="text-xs font-serif italic mb-1 text-gray-200">&</p>
            <h3 className="font-bold tracking-widest text-sm uppercase mb-4">Film</h3>
            <span className="text-[10px] uppercase tracking-widest border-b border-transparent group-hover:border-white transition-colors">Read More &gt;</span>
          </div>
        </div>
        
        {/* Fashion */}
        <div className="relative group cursor-pointer overflow-hidden">
          <img src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Fashion" />
          <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white text-center">
            <h3 className="font-bold tracking-widest text-sm uppercase text-[#4ade80] mb-2">Fashion</h3>
            <h3 className="font-bold tracking-widest text-sm uppercase text-[#4ade80] mb-1">Photography</h3>
            <p className="text-xs font-serif italic mb-1 text-gray-200">&</p>
            <h3 className="font-bold tracking-widest text-sm uppercase text-[#4ade80] mb-4">Film</h3>
            <span className="text-[10px] uppercase tracking-widest border-b border-transparent group-hover:border-[#4ade80] transition-colors">Read More &gt;</span>
          </div>
        </div>

        {/* Product */}
        <div className="relative group cursor-pointer overflow-hidden">
          <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Product" />
          <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white text-center">
            <h3 className="font-bold tracking-widest text-sm uppercase mb-2">Product</h3>
            <h3 className="font-bold tracking-widest text-sm uppercase mb-1">Photography</h3>
            <p className="text-xs font-serif italic mb-1 text-gray-200">&</p>
            <h3 className="font-bold tracking-widest text-sm uppercase mb-4">Film</h3>
            <span className="text-[10px] uppercase tracking-widest border-b border-transparent group-hover:border-white transition-colors">Read More &gt;</span>
          </div>
        </div>
      </div>

      {/* 4. Get a Quote Form */}
      <div className="w-full bg-[#dcd7d0] py-16 flex flex-col items-center text-[#3b2a1a] px-4 border-b border-[#ebd8ca]">
        <h2 className="text-2xl font-bold mb-2">Get a Quote</h2>
        <p className="text-xs mb-8 text-center max-w-md">Drop your details below and we will get back to you with a customized photography package.</p>
        
        <form className="flex flex-col md:flex-row gap-4 w-full max-w-3xl items-end font-sans">
          <div className="flex flex-col w-full">
            <label className="text-[10px] uppercase tracking-wider mb-1 text-gray-600">First Name</label>
            <input type="text" className="border-b border-black bg-transparent py-1 outline-none focus:border-[#a65332] text-sm" />
          </div>
          <div className="flex flex-col w-full">
            <label className="text-[10px] uppercase tracking-wider mb-1 text-gray-600">Last Name</label>
            <input type="text" className="border-b border-black bg-transparent py-1 outline-none focus:border-[#a65332] text-sm" />
          </div>
          <div className="flex flex-col w-full">
            <label className="text-[10px] uppercase tracking-wider mb-1 text-gray-600">Email *</label>
            <input type="email" className="border-b border-black bg-transparent py-1 outline-none focus:border-[#a65332] text-sm" />
          </div>
          <button type="button" className="bg-[#a65332] text-white px-8 py-2 text-sm hover:bg-[#8b4528] transition-colors shrink-0 mt-4 md:mt-0">
            Send
          </button>
        </form>
      </div>
    </div>
  );
}