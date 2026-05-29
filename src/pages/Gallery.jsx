import 'react';

// You can add as many photos here as you want! 
// The collage will automatically sort them.
const galleryImages = [
  "/images/1.jpg",
  "/images/2.jpg",
  "/images/3.jpg",
  "/images/4.jpg",
  // Duplicated a few times just to fill out the grid so you can see the effect
  "/images/1.jpg",
  "/images/2.jpg",
  "/images/3.jpg",
];

export default function Gallery() {
  return (
    <div className="w-full flex flex-col items-center pt-8 pb-24 px-4 animate-fade-in">
      
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-[#3b2a1a] mb-3"> Gallery</h2>
        <p className="text-[#a65332] italic">A collection of our favorite moments.</p>
      </div>
      
      {/* 
        THE MASONRY GRID 
        columns-1 (mobile) -> columns-2 (tablets) -> columns-3 (desktop)
      */}
      <div className="w-full max-w-6xl columns-1 sm:columns-2 md:columns-3 gap-6">
        {galleryImages.map((src, index) => (
          /* break-inside-avoid prevents images from being cut in half across columns */
          <div key={index} className="break-inside-avoid mb-6 overflow-hidden shadow-md group cursor-pointer bg-white p-2">
            <img 
              src={src} 
              alt={`Gallery Photo ${index + 1}`} 
              className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </div>
        ))}
      </div>
      
    </div>
  );
}