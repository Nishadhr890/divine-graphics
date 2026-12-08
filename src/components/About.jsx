import { CheckCircle } from 'lucide-react'

const highlights = [
  'Premium quality printing with cutting-edge technology',
  'Creative design team with 8+ years of industry experience',
  '500+ successful projects across Gujarat and India',
  'On-time delivery with competitive, transparent pricing',
]

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px w-10 bg-[#f97316]" />
          <span className="text-[#f97316] text-sm font-semibold tracking-widest uppercase">Who We Are</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Image stack */}
          <div className="relative">
            {/* Main image */}
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img
                src="/images/about-creative-team.jpg"
                alt="Creative team reviewing visual designs and color palettes"
                className="w-full h-[400px] object-cover"
              />
            </div>

            {/* Accent image */}
            <div className="absolute -bottom-8 -right-6 w-48 h-36 rounded-xl overflow-hidden border-4 border-white shadow-2xl hidden sm:block">
              <img
                src="/images/about-print-shop.jpg"
                alt="Print shop worker operating production machinery"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Orange accent block */}
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-[#f97316] rounded-2xl -z-10" />

            {/* Experience badge */}
            <div className="absolute top-6 left-6 bg-[#1c1c1e] text-white rounded-xl px-4 py-3 shadow-lg">
              <div className="text-3xl font-bold text-[#f97316]">8+</div>
              <div className="text-xs text-gray-400 font-medium">Years of Excellence</div>
            </div>
          </div>

          {/* Right: Text */}
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1c1c1e] leading-tight mb-6">
              Your Creative Partner for{' '}
              <span className="text-[#f97316]">Print & Design</span>
            </h2>

            <p className="text-gray-500 text-base leading-relaxed mb-6">
              <strong className="text-[#1c1c1e]">Divine Graphics</strong> is a Gujarat-based full-service printing and advertising agency dedicated to helping businesses make a powerful visual impact. From high-quality offset printing to creative brand identity design, we combine technology, artistry, and reliability to deliver exceptional results.
            </p>
            <p className="text-gray-500 text-base leading-relaxed mb-8">
              We work closely with businesses of all sizes — from local shops to growing enterprises — providing end-to-end solutions that elevate their brand presence across print and digital media.
            </p>

            <ul className="space-y-3 mb-8">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle size={20} className="text-[#f97316] mt-0.5 shrink-0" />
                  <span className="text-gray-600 text-sm">{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center px-6 py-3 bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold rounded-xl transition-all duration-200 shadow-md hover:shadow-orange-400/30 hover:-translate-y-0.5 text-sm"
              >
                Our Services
              </button>
              <button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center px-6 py-3 bg-transparent border-2 border-[#1c1c1e] hover:border-[#f97316] hover:text-[#f97316] text-[#1c1c1e] font-semibold rounded-xl transition-all duration-200 text-sm"
              >
                Get in Touch
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

