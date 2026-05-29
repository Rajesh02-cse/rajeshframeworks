import 'react';

// Data array for the FAQs - makes it super easy to add more later!
const faqData = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=1200",
    question: "How far in advance should I book your services?",
    answer: "As soon as possible. We give our best for each event we cover, so we host only one wedding or event on a particular day to ensure you get our full dedication."
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200",
    question: "Can I help pick the music for the video?",
    answer: "Yes, surely you can. Before the wedding we meet with the Bride and Groom and discuss everything in detail so that we can make their wedding photos and film the way they want. Close to their HEART ❤️."
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&q=80&w=1200",
    question: "Can I review the video before it's finalized?",
    answer: "We show the video and photos to the bride and groom before finalizing and publishing. And only after they confirm it we Publish or Deliver."
  }
];

export default function Faq() {
  return (
    <div className="w-full flex flex-col items-center pt-16 animate-fade-in pb-24 px-4 text-center text-[#3b2a1a]">
      
      {/* Header */}
      <h2 className="text-4xl font-bold mb-4 text-[#a65332]">Frequently Asked Questions</h2>
      <p className="font-bold text-lg mb-4">Get Informed</p>
      <p className="max-w-3xl text-sm leading-relaxed mb-20 text-gray-700">
        Do you want to learn more about our packages and services? Hopefully these frequently asked questions will give you the information you need. If you don't manage to find exactly what you're looking for, please don't hesitate to get in touch. We'll be happy to answer all your questions.
      </p>

      {/* Visual FAQ List */}
      <div className="w-full max-w-4xl flex flex-col gap-24">
        {faqData.map((faq) => (
          <div key={faq.id} className="flex flex-col items-center">
            {/* Wide Cinematic Crop */}
            <div className="w-full h-64 md:h-80 lg:h-96 overflow-hidden shadow-lg mb-8">
              <img src={faq.image} alt={faq.question} className="w-full h-full object-cover" />
            </div>
            {/* Q & A */}
            <h3 className="text-xl md:text-2xl italic font-medium text-[#a65332] mb-4">{faq.question}</h3>
            <p className="max-w-2xl text-sm leading-loose text-gray-800">{faq.answer}</p>
          </div>
        ))}
      </div>

    </div>
  );
}