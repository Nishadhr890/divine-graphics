import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react'
import { getWhatsAppUrl } from '../whatsapp.js'

export default function Contact() {
  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#f8f8f8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-10 bg-[#f97316]" />
            <span className="text-[#f97316] text-sm font-semibold tracking-widest uppercase">Get in Touch</span>
            <div className="h-px w-10 bg-[#f97316]" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1c1c1e] mb-4">
            Contact <span className="text-[#f97316]">Us</span>
          </h2>
          <p className="text-gray-500 text-base">
            Ready to start a project? Contact our team directly by WhatsApp, phone, or email.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Info column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contact cards */}
            {[
              {
                icon: MapPin,
                label: 'Our Office',
                lines: ['Divine Graphics, Rajratna Complex,', '511, Tagore Rd, near Atul Suzuki,', 'GIDC UdhyogNagar, Bhakti Nagar,', 'Rajkot, Gujarat 360002'],
              },
              {
                icon: Phone,
                label: 'Call Us',
                lines: ['+91 70162 07230'],
              },
              {
                icon: Mail,
                label: 'Email Us',
                lines: ['divinegraphics12@gmail.com'],
              },
            ].map((info) => {
              const Icon = info.icon
              return (
                <div key={info.label} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-start gap-4">
                  <div className="w-11 h-11 bg-[#f97316]/10 rounded-xl flex items-center justify-center shrink-0">
                    <Icon size={20} className="text-[#f97316]" />
                  </div>
                  <div>
                    <div className="font-bold text-[#1c1c1e] text-sm mb-1">{info.label}</div>
                    {info.lines.map((l) => (
                      <div key={l} className="text-gray-500 text-sm">{l}</div>
                    ))}
                  </div>
                </div>
              )
            })}

            {/* Map placeholder */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
              <div className="relative h-44 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                <div className="relative text-center">
                  <MapPin size={32} className="text-[#f97316] mx-auto mb-2" />
                  <div className="font-bold text-[#1c1c1e] text-sm">Rajkot, Gujarat</div>
                  <div className="text-gray-500 text-xs mt-0.5">📍 Google Maps Placeholder</div>
                </div>
              </div>
            </div>
          </div>

          {/* WhatsApp contact panel */}
          <div className="lg:col-span-3">
            <div className="h-full min-h-72 bg-white rounded-2xl shadow-sm border border-gray-100 p-8 lg:p-12 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 bg-[#25D366]/10 rounded-2xl flex items-center justify-center mb-5">
                <MessageCircle size={32} className="text-[#25D366]" />
              </div>
              <h3 className="text-2xl font-bold text-[#1c1c1e] mb-3">Let&apos;s talk about your project</h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-md mb-7">
                Message us on WhatsApp to discuss what you need, ask questions, and get help choosing the right service.
              </p>
              <a
                href={getWhatsAppUrl('Hello, I would like to discuss a project with Divine Graphics.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20b558] text-white font-semibold px-8 py-4 rounded-xl transition-colors shadow-md hover:shadow-green-400/30"
              >
                <MessageCircle size={21} />
                Start a WhatsApp Chat
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

