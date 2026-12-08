export default function SettingsPage() {
  return (
    <div className="p-8">
      <h1 className="font-display text-3xl font-light mb-1" style={{ color: '#F8F5F0' }}>Settings</h1>
      <p className="text-xs mb-8" style={{ color: '#A77C70' }}>Studio configuration</p>
      <div className="max-w-2xl space-y-8">
        <div className="p-6" style={{ backgroundColor: '#302522', border: '1px solid rgba(248,245,240,0.08)' }}>
          <p className="text-xs font-medium mb-4" style={{ color: '#A77C70', letterSpacing: '0.1em' }}>Site Details</p>
          <div className="space-y-2 text-sm" style={{ color: '#D8C1B2' }}>
            <p>Studio name: <span style={{ color: '#F8F5F0' }}>The Klawd Effect</span></p>
            <p>Location: <span style={{ color: '#F8F5F0' }}>Montego Bay, Jamaica</span></p>
            <p>Booking: <span style={{ color: '#F8F5F0' }}>Custom (built-in)</span></p>
          </div>
        </div>
        <div className="p-6" style={{ backgroundColor: '#302522', border: '1px solid rgba(248,245,240,0.08)' }}>
          <p className="text-xs font-medium mb-4" style={{ color: '#A77C70', letterSpacing: '0.1em' }}>To Configure</p>
          <div className="space-y-2 text-xs" style={{ color: '#514844' }}>
            <p>• Business hours — configure open days/times in Neon via /admin/bookings/hours</p>
            <p>• Clerk keys — replace placeholder keys in .env.local with real Clerk dashboard keys</p>
            <p>• Cloudflare R2 bucket — enable R2 in Cloudflare dashboard and add credentials</p>
            <p>• Studio address and hours — update about/contact pages</p>
            <p>• Pricing — update service pages with confirmed prices</p>
          </div>
        </div>
      </div>
    </div>
  )
}
