import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] text-gray-400 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="font-bold text-white text-lg mb-2">C&amp;Z Car Rentals</div>
          <p className="text-sm">Reliable vehicle rentals in Montego Bay, Jamaica.</p>
        </div>
        <div>
          <div className="font-semibold text-white mb-2">Quick Links</div>
          <ul className="space-y-1 text-sm">
            {[['Fleet', '/fleet'], ['Book Now', '/book'], ['How It Works', '/how-it-works'], ['Contact', '/contact']].map(([label, href]) => (
              <li key={href}><Link href={href} className="hover:text-white transition-colors">{label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <div className="font-semibold text-white mb-2">Contact</div>
          <div className="text-sm space-y-1">
            <p>Montego Bay, Jamaica</p>
            <p><a href="tel:+18764309094" className="hover:text-white">1-876-430-9094</a></p>
            <p><a href="https://wa.me/18764309094" className="hover:text-white">WhatsApp Us</a></p>
            <p>@cz_carrentals</p>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-8 pt-6 border-t border-gray-800 text-xs text-center text-gray-600">
        © {new Date().getFullYear()} C&amp;Z Car Rentals. All rights reserved.
      </div>
    </footer>
  );
}
