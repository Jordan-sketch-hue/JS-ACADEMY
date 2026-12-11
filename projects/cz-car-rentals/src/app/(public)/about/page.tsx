export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-3">About C&amp;Z Car Rentals</h1>
        <p className="text-gray-500 text-lg">Your trusted local car rental partner in Montego Bay.</p>
      </div>
      <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
        <p>
          At C&amp;Z Car Rentals, we believe getting around should be straightforward. Whether you&apos;re
          visiting for the week, relocating, or just need a reliable set of wheels, we provide
          clean, well-maintained vehicles and personal service you can count on.
        </p>
        <p>
          Based in Montego Bay, Jamaica, we serve travelers, locals, and businesses who need
          dependable transportation without the hassle. From compact sedans to spacious SUVs,
          our fleet covers every need.
        </p>
        <h2 className="text-2xl font-bold text-[#0A0A0A] mt-8">Why Choose C&amp;Z?</h2>
        <ul className="space-y-2 list-none pl-0">
          {[
            'Locally owned and operated — we know the roads',
            'Transparent pricing with no hidden fees',
            'WhatsApp-first customer support',
            'Fully insured, regularly serviced fleet',
            'Flexible pickup and return options',
          ].map(item => (
            <li key={item} className="flex items-start gap-2">
              <span className="text-[#C9A84C] font-bold mt-0.5">✓</span> {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
