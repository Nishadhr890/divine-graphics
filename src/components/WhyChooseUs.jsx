import { Award, Sparkles, IndianRupee, Clock, HeartHandshake, MessageCircle } from 'lucide-react'
import { getWhatsAppUrl } from '../whatsapp.js'

const reasons = [
  {
    icon: Award,
    title: 'Quality Printing',
    desc: 'We use premium materials and state-of-the-art machines to ensure every print job meets the highest quality standards.',
    bg: 'bg-blue-50',
    iconColor: 'text-blue-600',
  },
  {
    icon: Sparkles,
    title: 'Creative Designs',
    desc: "Our in-house design team creates visually stunning, brand-consistent designs that capture your audience's attention.",
    bg: 'bg-purple-50',
    iconColor: 'text-purple-600',
  },
  {
    icon: IndianRupee,
    title: 'Affordable Pricing',
    desc: 'Competitive and transparent pricing packages for every budget — without compromising on quality or creativity.',
    bg: 'bg-green-50',
    iconColor: 'text-green-600',
  },
  {
    icon: Clock,
    title: 'Timely Delivery',
    desc: 'We understand your deadlines. Our streamlined production process ensures on-time delivery for every order.',
    bg: 'bg-orange-50',
    iconColor: 'text-orange-600',
  },
  {
    icon: HeartHandshake,
    title: 'Customer-Focused Service',
    desc: 'From the first consultation to delivery, we prioritize your satisfaction with personalized, responsive support.',
    bg: 'bg-pink-50',
    iconColor: 'text-pink-600',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-28 bg-[#1c1c1e] relative overflow-hidden">
      {/* BG decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#f97316]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#f97316]/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-10 bg-[#f97316]" />
            <span className="text-[#f97316] text-sm font-semibold tracking-widest uppercase">Our Advantage</span>
            <div className="h-px w-10 bg-[#f97316]" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Why Choose <span className="text-[#f97316]">Us?</span>
          </h2>
          <p className="text-gray-400 text-base leading-relaxed">
            We go beyond just printing — we build partnerships and deliver value at every stage of your creative journey.
          </p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {reasons.map((r) => {
            const Icon = r.icon
            return (
              <div
                key={r.title}
                className="group bg-[#2d2d2f] border border-white/5 hover:border-[#f97316]/30 rounded-2xl p-6 lg:p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#f97316]/5"
              >
                <div className={`w-14 h-14 ${r.bg} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={26} className={r.iconColor} />
                </div>
                <h3 className="text-white font-bold text-lg mb-3 group-hover:text-[#f97316] transition-colors">
                  {r.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">{r.desc}</p>
              </div>
            )
          })}

          {/* CTA card */}
          <div className="bg-[#f97316] rounded-2xl p-6 lg:p-8 flex flex-col justify-between">
            <div>
              <div className="text-4xl font-black text-white mb-3">Ready to Print?</div>
              <p className="text-orange-100 text-sm leading-relaxed mb-6">
                Let's bring your ideas to life. Message our team on WhatsApp to discuss your project.
              </p>
            </div>
            <a
              href={getWhatsAppUrl('Hello, I would like to discuss a project with Divine Graphics.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-[#f97316] font-bold rounded-xl hover:bg-orange-50 transition-colors text-sm"
            >
              <MessageCircle size={17} />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* Bottom stats bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { num: '500+', label: 'Projects Completed' },
            { num: '300+', label: 'Happy Clients' },
            { num: '15+', label: 'Service Categories' },
            { num: '8+', label: 'Years in Business' },
          ].map((s) => (
            <div
              key={s.label}
              className="bg-[#2d2d2f] border border-white/5 rounded-2xl p-6 text-center"
            >
              <div className="text-3xl font-bold text-[#f97316] mb-1">{s.num}</div>
              <div className="text-gray-400 text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
