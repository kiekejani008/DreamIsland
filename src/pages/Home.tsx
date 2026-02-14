import React from 'react';

// --- Data Arrays ---
// In a real app, you would likely fetch these from an API or database.
const destinations = [
  {
    id: 1,
    title: "Trunk Bay,",
    location: "St. John island, U.S. Virgin Island",
    image: "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    hasText: true,
  },
  {
    id: 2,
    title: "",
    location: "",
    image: "https://images.unsplash.com/photo-1574087900760-4740e5509789?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    hasText: false,
  },
];

const reviews = [
  {
    id: 1,
    name: "Jeffrey Epstein",
    text: "We thoroughly enjoyed it, very recomended.",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80", // Replace with actual image
  },
  {
    id: 2,
    name: "Ghislaine Maxwell",
    text: "The logistics were handled perfectly. A+ experience.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80", // Replace with actual image
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white p-6 font-sans">
      
      {/* --- Header --- */}
      <header className="flex justify-between items-center mb-8 pt-6">
        <button className="flex flex-col space-y-[6px] focus:outline-none">
          <div className="w-8 h-[3px] bg-white rounded-full"></div>
          <div className="w-6 h-[3px] bg-white rounded-full"></div>
          <div className="w-4 h-[3px] bg-white rounded-full"></div>
        </button>

        <div className="w-12 h-12 bg-white rounded-full flex justify-center items-end overflow-hidden">
          <svg className="w-10 h-10 text-black mt-2" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
          </svg>
        </div>
      </header>

      {/* --- Hero / Title Section --- */}
      <section className="mb-8">
        <h1 className="text-5xl font-bold mb-2 tracking-tight">Discover</h1>
        <p className="text-[#a0a0a0] text-lg">New places today!</p>
      </section>

      {/* --- Horizontal Scroll Carousel (Mapped) --- */}
      <section className="flex overflow-x-auto gap-5 pb-4 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] -mx-6 px-6">
        {destinations.map((dest) => (
          <div 
            key={dest.id} 
            className="relative w-72 h-[420px] flex-shrink-0 snap-center rounded-[2.5rem] overflow-hidden shadow-2xl"
          >
            <img
              src={dest.image}
              alt={dest.title || "Destination"}
              className="absolute inset-0 w-full h-full object-cover"
            />
            
            {/* Conditional gradient based on whether there is text */}
            <div className={`absolute inset-0 ${dest.hasText ? 'bg-gradient-to-t from-black/90 via-black/40 to-transparent' : 'bg-gradient-to-t from-black/60 via-transparent to-transparent'}`}></div>
            
            {/* Conditional text rendering */}
            {dest.hasText && (
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <h2 className="text-[28px] font-bold text-white leading-tight mb-1">{dest.title}</h2>
                <p className="text-sm text-[#e0e0e0]">{dest.location}</p>
              </div>
            )}
          </div>
        ))}
      </section>

      {/* --- Customer Reviews Section (Mapped) --- */}
      <section className="mt-8 mb-10">
        <h2 className="text-[40px] font-bold leading-[1.1] mb-6 tracking-tight">
          Our Best<br />Customers:
        </h2>

        <div className="space-y-4">
          {reviews.map((review) => (
            <div key={review.id} className="bg-[#e4e4e4] rounded-[2rem] p-4 flex items-center">
              <div className="w-[72px] h-[72px] rounded-full overflow-hidden mr-4 flex-shrink-0 border-2 border-transparent">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 pr-2">
                <h3 className="text-black text-xl font-bold tracking-tight">{review.name}</h3>
                <p className="text-[#333333] text-[13px] mt-1 leading-snug font-medium">
                  {review.text}
                </p>
              </div>
            </div>
          ))}
          
          {/* Bottom Card Peek Effect (Optional, keep if you want it to look like a scrollable list is continuing) */}
          <div className="bg-[#e4e4e4] rounded-[2rem] h-12 w-full opacity-60"></div>
        </div>
      </section>

    </div>
  );
}