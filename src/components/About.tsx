import Image from "next/image";

const stats = [
  { value: "16+", label: "Development Projects" },
  { value: "€200M+", label: "Properties Developed" },
  { value: "500+", label: "Happy Clients" },
  { value: "12", label: "Years of Experience" },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: image */}
          <div className="relative">
            <div className="relative h-[480px] rounded-sm overflow-hidden">
              <Image
                src="https://picsum.photos/seed/about1/800/800"
                alt="Our team"
                fill
                className="object-cover"
              />
            </div>
            {/* Floating stat card */}
            <div className="absolute -bottom-6 -right-6 bg-stone-900 text-white p-6 rounded-sm shadow-xl">
              <p className="text-[#b8986a] text-3xl font-bold">12+</p>
              <p className="text-stone-300 text-sm mt-1">Years of Excellence</p>
            </div>
          </div>

          {/* Right: content */}
          <div>
            <p className="text-[#b8986a] text-xs font-semibold tracking-widest uppercase mb-4">
              About Us
            </p>
            <h2 className="text-stone-900 text-3xl sm:text-4xl font-light leading-tight mb-6">
              Building Dreams,{" "}
              <span className="font-semibold">Creating Value</span>
            </h2>
            <p className="text-stone-600 text-base leading-relaxed mb-4">
              Oaklane Real Estate is a premier property development and
              management firm specializing in high-quality residential and
              commercial real estate. With over a decade of experience, we have
              established ourselves as a trusted name in property investment.
            </p>
            <p className="text-stone-600 text-base leading-relaxed mb-8">
              Our portfolio spans luxury villas, modern apartments, and premium
              commercial spaces — each crafted with meticulous attention to
              detail and a commitment to enduring quality. We guide our clients
              from initial inquiry through to investment management, ensuring
              seamless and rewarding property journeys.
            </p>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              {stats.map((stat) => (
                <div key={stat.label} className="border-l-2 border-[#b8986a] pl-4">
                  <p className="text-stone-900 text-2xl font-bold">{stat.value}</p>
                  <p className="text-stone-500 text-sm mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-stone-900 text-white text-sm font-medium rounded-sm hover:bg-stone-700 transition-colors"
            >
              Get in Touch
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
