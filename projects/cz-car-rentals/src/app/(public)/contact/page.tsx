import { Phone, MessageCircle, MapPin, Instagram } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-3">Contact Us</h1>
        <p className="text-gray-500 text-lg">We&apos;re available via WhatsApp, phone, or in person.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <a href="https://wa.me/18764309094" className="flex items-start gap-4 p-6 bg-white rounded-2xl border border-gray-100 hover:border-[#C9A84C] hover:shadow-sm transition-all group">
          <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center group-hover:bg-green-200 transition-colors">
            <MessageCircle className="text-green-600" size={22} />
          </div>
          <div>
            <div className="font-bold mb-1">WhatsApp</div>
            <p className="text-gray-500 text-sm">Chat with us directly for the fastest response.</p>
            <span className="text-[#C9A84C] text-sm font-semibold mt-1 block">+1 (876) 430-9094</span>
          </div>
        </a>
        <a href="tel:+18764309094" className="flex items-start gap-4 p-6 bg-white rounded-2xl border border-gray-100 hover:border-[#C9A84C] hover:shadow-sm transition-all group">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center group-hover:bg-blue-200 transition-colors">
            <Phone className="text-blue-600" size={22} />
          </div>
          <div>
            <div className="font-bold mb-1">Phone Call</div>
            <p className="text-gray-500 text-sm">Call us directly during business hours.</p>
            <span className="text-[#C9A84C] text-sm font-semibold mt-1 block">1-876-430-9094</span>
          </div>
        </a>
        <div className="flex items-start gap-4 p-6 bg-white rounded-2xl border border-gray-100">
          <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
            <MapPin className="text-amber-600" size={22} />
          </div>
          <div>
            <div className="font-bold mb-1">Location</div>
            <p className="text-gray-500 text-sm">Montego Bay, Jamaica</p>
            <p className="text-gray-400 text-xs mt-1">Pickup coordination via WhatsApp</p>
          </div>
        </div>
        <a href="https://instagram.com/cz_carrentals" className="flex items-start gap-4 p-6 bg-white rounded-2xl border border-gray-100 hover:border-[#C9A84C] hover:shadow-sm transition-all group">
          <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center group-hover:bg-pink-200 transition-colors">
            <Instagram className="text-pink-600" size={22} />
          </div>
          <div>
            <div className="font-bold mb-1">Instagram</div>
            <p className="text-gray-500 text-sm">Follow us for fleet updates and specials.</p>
            <span className="text-[#C9A84C] text-sm font-semibold mt-1 block">@cz_carrentals</span>
          </div>
        </a>
      </div>
    </div>
  );
}
