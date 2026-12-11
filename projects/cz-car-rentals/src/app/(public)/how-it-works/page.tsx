import Link from 'next/link';

const steps = [
  { n: '01', title: 'Browse & Choose', desc: 'Pick the vehicle that fits your trip from our maintained fleet. Filter by size, type, or price.' },
  { n: '02', title: 'Fill In Your Details', desc: 'Enter your pickup date, return date, contact info, and any special requests.' },
  { n: '03', title: 'Hold Your Spot', desc: 'Your booking is held for 30 minutes while we confirm availability. No payment needed upfront.' },
  { n: '04', title: 'Get Confirmed', desc: 'We confirm your booking via WhatsApp or phone. You\'ll receive a booking reference number.' },
  { n: '05', title: 'Pick Up & Go', desc: 'Show your booking reference at pickup. Inspect the vehicle, sign the agreement, and hit the road.' },
  { n: '06', title: 'Return & Done', desc: 'Return the vehicle at the agreed time. We do a quick check and you\'re all set.' },
];

export default function HowItWorksPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold mb-3">How It Works</h1>
        <p className="text-gray-500 text-lg">Renting with C&amp;Z is simple. Here&apos;s the process from start to finish.</p>
      </div>

      <div className="space-y-8">
        {steps.map((step, i) => (
          <div key={i} className="flex gap-6 items-start">
            <div className="w-14 h-14 rounded-2xl bg-[#C9A84C] flex items-center justify-center font-bold text-black text-lg shrink-0">
              {step.n}
            </div>
            <div className="pt-1">
              <h3 className="font-bold text-xl mb-1">{step.title}</h3>
              <p className="text-gray-600">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-14 bg-[#0A0A0A] rounded-2xl p-8 text-center">
        <h2 className="text-white text-2xl font-bold mb-3">Ready to book?</h2>
        <p className="text-gray-400 mb-6">The process takes under 5 minutes.</p>
        <Link href="/book" className="inline-block bg-[#C9A84C] text-black font-bold px-8 py-3 rounded-xl hover:bg-[#b8963e] transition-colors">
          Book Now
        </Link>
      </div>
    </div>
  );
}
