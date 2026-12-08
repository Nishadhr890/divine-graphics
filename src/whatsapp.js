const whatsappNumber = '917016207230'

export function getWhatsAppUrl(message = 'Hello, I would like to enquire about your services.') {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
}
