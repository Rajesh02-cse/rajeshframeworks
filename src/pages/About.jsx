export default function About() {
  return (
    <div className="w-full flex flex-col items-center pt-12 animate-fade-in pb-24 px-4">
      
      {/* Page Title */}
      <h2 className="text-5xl font-bold text-[#3b2a1a] mb-16 tracking-widest text-center">
        OUR STORY
      </h2>

      {/* Split Content Container */}
      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Left Side: Editorial Photo Frame */}
        {/* We added a white padding and shadow to make it look like a physical print */}
        <div className="w-full h-[60vh] bg-white shadow-2xl p-4 transform -rotate-2 hover:rotate-0 transition-transform duration-500">
          <img 
            src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&q=80&w=800" 
            alt="Rajesh FrameWorks Behind the Scenes" 
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
          />
        </div>

        {/* Right Side: The Bio */}
        <div className="flex flex-col gap-6 text-[#3b2a1a] text-lg leading-relaxed">
          <p className="text-2xl font-semibold mb-2 text-[#a65332]">
            Welcome to RAJESH FRAMEWORKS.
          </p>
          <p>
            Founded by Rajesh Paul, we are a dedicated team of visual storytellers passionate about preserving your most treasured milestones. From grand, vibrant weddings to intimate rice ceremonies and special events, our goal is to capture the authentic, unfiltered emotions that make your day entirely yours.
          </p>
          <p>
            We believe that a camera is a save button for the mind's eye. Our approach blends timeless cinematic elegance with a natural, documentary style. We don't just want to hand you a photo—we want to hand you a memory so vivid that you can feel the exact emotion of that very second all over again.
          </p>
          
          {/* Decorative Quote */}
          <div className="mt-6 border-l-4 border-[#a65332] pl-6 text-[#a65332] italic font-medium">
            "We don't take photographs, we make them. Every frame is a piece of art frozen in time."
          </div>
        </div>
        
      </div>
    </div>
  );
}