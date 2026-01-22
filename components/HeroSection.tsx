import Image from 'next/image';
import CircularText from './CircularText';

export default function HeroSection() {
  return (
    <section id="hero" className="relative bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4 py-12 md:py-24">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Left Content */}
          <div className="w-full md:w-1/2 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 tracking-tight">
              Build Faster with Our <span className="text-blue-600">React Template</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
              A standard website structure with Header, Footer, and Main content.
              Optimized for mobile-first, built with Next.js and Tailwind CSS.
            </p>
            <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
              <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Get Started
              </button>
              <button className="bg-white text-gray-800 border border-gray-300 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
                Learn More
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="w-full md:w-1/2 flex justify-center">
            <div className="relative w-full max-w-[640px]">
              <Image
                src="/hero/image_1.jpg"
                alt="Hero Image"
                width={640}
                height={427}
                className="rounded-xl shadow-2xl w-full h-auto object-cover"
                priority
              />

              {/* Rotating Text Badge - Positioned by percentage */}
              {/* see: Responsive Rotating Badge Implementation */}
              <div
                className="absolute"
                style={{
                  left: '18%',      /* 115/640 ≈ 18% */
                  bottom: '12.6%',  /* 54/427 ≈ 12.6% */
                  width: '20%',     /* Scale relative to container width */
                  transform: 'translate(-50%, 50%)',
                  zIndex: 10
                }}
              >
                <CircularText
                  text="React • Next • Tailwind • "
                  onHover="speedUp"
                  spinDuration={26}
                />
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
