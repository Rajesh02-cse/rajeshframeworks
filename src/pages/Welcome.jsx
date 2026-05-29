import 'react';

const images = [
  "/images/1.jpg",
  "/images/2.jpg",
];

export default function Welcome() {
  return (
    <main className="w-full h-[80vh] overflow-hidden flex bg-black">
      <div className="flex infinite-scroll-container">
        {[...images, ...images, ...images].map((src, i) => (
          <img 
            key={i} 
            src={src} 
            /* Changed w-[45vw] to w-auto, added max-w-none, and removed object-cover */
            className="h-full w-auto max-w-none shrink-0" 
            alt="Gallery Moment" 
          />
        ))}
      </div>
    </main>
  );
}