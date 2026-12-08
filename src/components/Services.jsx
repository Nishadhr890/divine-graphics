import {
  CreditCard,
  BookOpen,
  Flag,
  FileText,
  Palette,
  Layers,
  Share2,
  PenTool,
  Package,
  MessageCircle,
  Code2,
} from 'lucide-react'
import { getWhatsAppUrl } from '../whatsapp.js'

const services = [
  {
    icon: CreditCard,
    title: 'Business Card Printing',
    desc: 'Custom single- and double-sided cards in matte, gloss, and spot UV finishes, designed to make a memorable first impression.',
    color: 'bg-blue-50 text-blue-600',
    img: '/images/business-card-design.svg',
  },
  {
    icon: BookOpen,
    title: 'Brochure & Flyer Design',
    desc: 'Brochures, flyers, and event programs that present your services clearly and make key information easy to scan.',
    color: 'bg-green-50 text-green-600',
    img: '/images/brochure.jpg',
  },
  {
    icon: Flag,
    title: 'Banner & Flex Printing',
    desc: 'Large-format banners and outdoor signage that keep your message visible at storefronts, venues, and roadside locations.',
    color: 'bg-orange-50 text-orange-600',
    img: '/images/banner.jpg',
  },
  {
    icon: FileText,
    title: 'Poster & Pamphlet Printing',
    desc: 'Event posters and pamphlets with bold layouts and sharp print for clear communication at a distance.',
    color: 'bg-purple-50 text-purple-600',
    img: '/images/poster.jpg',
  },
  {
    icon: Palette,
    title: 'Logo & Brand Identity',
    desc: 'Logo systems, color palettes, and brand guidelines brought together in a consistent, recognizable identity.',
    color: 'bg-pink-50 text-pink-600',
    img: '/images/branding.jpg',
  },
  {
    icon: Layers,
    title: 'Digital & Offset Printing',
    desc: 'Digital and offset print production for consistent color, crisp detail, and reliable results across small and large runs.',
    color: 'bg-yellow-50 text-yellow-600',
    img: '/images/printing.jpg',
  },
  {
    icon: Share2,
    title: 'Social Media Advertising',
    desc: "Platform-ready campaign graphics and ad creatives designed to put your brand in front of the right online audience.",
    color: 'bg-cyan-50 text-cyan-600',
    img: '/images/social-ad-campaign.svg',
  },
  {
    icon: PenTool,
    title: 'Graphic Design & Creative Media',
    desc: 'Original layouts and visual assets for print and digital campaigns, developed from concept through production.',
    color: 'bg-indigo-50 text-indigo-600',
    img: '/images/graphic-design.jpg',
  },
  {
    icon: Package,
    title: 'Packaging & Label Printing',
    desc: 'Custom packaging and label artwork that presents products clearly and supports a consistent shelf presence.',
    color: 'bg-red-50 text-red-600',
    img: '/images/packaging.jpg',
  },
  {
    icon: Code2,
    title: 'Web Development & Technology',
    desc: 'Custom website design and development, frontend development with React.js, HTML, CSS, and JavaScript, backend development and API integration, and full-stack web application development.',
    color: 'bg-sky-50 text-sky-600',
    img: '/images/graphic-design.jpg',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-[#f8f8f8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-10 bg-[#f97316]" />
            <span className="text-[#f97316] text-sm font-semibold tracking-widest uppercase">What We Offer</span>
            <div className="h-px w-10 bg-[#f97316]" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1c1c1e] mb-4">
            Our <span className="text-[#f97316]">Services</span>
          </h2>
          <p className="text-gray-500 text-base leading-relaxed">
            From concept to creation — we deliver end-to-end printing, branding, and advertising solutions tailored to your business needs.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <div
                key={service.title}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-[#f97316]/20 hover:-translate-y-1"
              >
                {/* Image */}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={service.img}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Icon badge */}
                  <div className={`absolute top-4 left-4 w-10 h-10 ${service.color} rounded-xl flex items-center justify-center shadow-md`}>
                    <Icon size={18} />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-[#1c1c1e] mb-2 group-hover:text-[#f97316] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{service.desc}</p>

                  <a
                    href={getWhatsAppUrl(`Hello, I’m interested in ${service.title}. Could you share more details?`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center text-[#f97316] text-sm font-semibold hover:gap-2 gap-1 transition-all duration-200"
                  >
                    <MessageCircle size={15} />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
