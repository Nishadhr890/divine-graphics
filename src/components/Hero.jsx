import { ArrowRight, MessageCircle } from 'lucide-react'
import { getWhatsAppUrl } from '../whatsapp.js'

export default function Hero() {
  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#1c1c1e]"
    >
      {/* Background gradient blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[700px] h-[700px] bg-[#f97316]/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-[#f97316]/5 rounded-full blur-3xl" />
        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(#f97316 1px, transparent 1px), linear-gradient(90deg, #f97316 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 lg:pt-32 lg:pb-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[#f97316]/10 border border-[#f97316]/20 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 bg-[#f97316] rounded-full animate-pulse" />
              <span className="text-[#f97316] text-xs font-semibold tracking-wider uppercase">Gujarat's Premier Printing Agency</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Bringing Your{' '}
              <span className="text-[#f97316]">Brand to Life</span>{' '}
              Through Print &amp; Creativity
            </h1>

            <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-xl">
              Your trusted partner for professional printing, creative advertising, branding, and media solutions — crafted with precision for businesses across Gujarat and beyond.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrollTo('#services')}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 hover:-translate-y-0.5"
              >
                Explore Services
                <ArrowRight size={18} />
              </button>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white font-semibold rounded-xl transition-all duration-200 hover:-translate-y-0.5"
              >
                <MessageCircle size={18} />
                Chat on WhatsApp
              </a>
            </div>

            {/* Stats row */}
            <div className="mt-12 flex flex-wrap gap-8">
              {[
                { value: '500+', label: 'Projects Delivered' },
                { value: '8+', label: 'Years Experience' },
                { value: '300+', label: 'Happy Clients' },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-3xl font-bold text-white">{s.value}</div>
                  <div className="text-gray-500 text-sm mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual collage */}
          <div className="relative hidden lg:block">
            {/* Main image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/50 border border-white/5">
              <img
                src="/images/printing.jpg"
                alt="Printing press producing printed posters"
                className="w-full h-[420px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1c1c1e]/60 to-transparent" />
            </div>

            {/* Floating card 1 */}
            <div className="absolute -bottom-6 -left-8 bg-[#2d2d2f] border border-white/10 rounded-2xl p-4 shadow-2xl flex items-center gap-3">
              <div className="w-12 h-12 bg-[#f97316]/20 rounded-xl flex items-center justify-center">
                <span className="text-2xl">🖨️</span>
              </div>
              <div>
                <div className="text-white font-semibold text-sm">Premium Quality</div>
                <div className="text-gray-400 text-xs">Offset &amp; Digital Print</div>
              </div>
            </div>

            {/* Floating card 2 */}
            <div className="absolute -top-6 -right-6 bg-[#f97316] rounded-2xl p-4 shadow-2xl">
              <div className="text-white font-bold text-2xl">500+</div>
              <div className="text-orange-100 text-xs font-medium">Projects Done</div>
            </div>

            {/* Accent line */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-1.5 h-24 bg-gradient-to-b from-[#f97316] to-transparent rounded-full" />
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent" />
    </section>
  )
}

