import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">✦</div>
            <span className="font-bold text-lg">PromptMastery</span>
          </div>
          <a href="#buy" className="bg-white text-black px-5 py-2 rounded-full font-medium hover:bg-gray-200 transition">
            Get the Bundle
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-40 pb-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block px-4 py-1 bg-white/10 rounded-full text-sm mb-6 border border-white/10">
            🎉 Now with 1000+ prompts
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Stop Guessing.
            <br />
            <span className="gradient-text">Start Generating.</span>
          </h1>
          <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
            1000+ ready-to-use prompts for ChatGPT, Claude, Gemini & Nano Banana Pro. 
            Organized by business type. Copy, paste, get results in seconds.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#buy" className="gradient-bg px-8 py-4 rounded-full font-bold text-lg glow hover:opacity-90 transition">
              Get All Prompts - $27
            </a>
            <a href="#preview" className="px-8 py-4 rounded-full font-medium border border-white/20 hover:bg-white/10 transition">
              See What's Inside →
            </a>
          </div>
          <p className="mt-4 text-sm text-gray-500">
            🔒 Instant download • 30-day money-back guarantee
          </p>
        </div>
      </section>

      {/* What's Inside */}
      <section id="preview" className="py-24 px-6 bg-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">What's Inside</h2>
            <p className="text-gray-400">Everything you need to create better AI outputs</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "💬", title: "ChatGPT", count: "400+ prompts" },
              { icon: "🧠", title: "Claude", count: "300+ prompts" },
              { icon: "⚡", title: "Gemini", count: "200+ prompts" },
              { icon: "🎨", title: "Image Gen", count: "100+ prompts" },
            ].map((item, i) => (
              <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-white/20 transition">
                <div className="text-4xl mb-3">{item.icon}</div>
                <h3 className="text-xl font-semibold mb-1">{item.title}</h3>
                <p className="text-gray-400">{item.count}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Organized by Business Type</h2>
            <p className="text-gray-400">Find the perfect prompt for your industry</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              "🛒 E-Commerce",
              "💻 SaaS Business",
              "🏪 Local Business",
              "🎬 Content Creator",
              "📚 Education",
              "🏥 Health & Fitness",
              "🏠 Real Estate",
              "🍽️ Restaurants",
              "💼 Professional Services",
            ].map((cat, i) => (
              <div key={i} className="bg-white/5 border border-white/10 p-4 rounded-xl text-center hover:bg-white/10 transition cursor-pointer">
                {cat}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6 bg-white/5">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why This Bundle?</h2>
          </div>
          
          <div className="space-y-6">
            {[
              { title: "✅ Copy-Paste Ready", desc: "No more writing prompts from scratch. Just copy and customize." },
              { title: "🎯 Industry-Specific", desc: "Prompts tailored to your business type and use case." },
              { title: "🔄 Regular Updates", desc: "New prompts added monthly based on latest AI capabilities." },
              { title: "📱 Multi-Platform", desc: "Works with ChatGPT, Claude, Gemini, Midjourney & more." },
              { title: "💰 Fast ROI", desc: "Save 10+ hours/week. Pays for itself in one project." },
              { title: "🎁 Bonus Guides", desc: "Get prompt best practices + cheat sheets free." },
            ].map((feature, i) => (
              <div key={i} className="flex items-start gap-4 p-4">
                <div className="text-2xl">{feature.title.split(' ')[0]}</div>
                <div>
                  <h3 className="font-semibold text-lg">{feature.title.split(' ').slice(1).join(' ')}</h3>
                  <p className="text-gray-400">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">What People Are Saying</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { name: "Sarah M.", role: "Freelance Writer", text: "Saved 15 hours this week alone. These prompts are gold." },
              { name: "Mike T.", role: "Agency Owner", text: "My team uses these for every client project. Game changer." },
              { name: "Lisa K.", role: "Content Creator", text: "Best prompt resource I've found. Worth every penny." },
              { name: "James R.", role: "Startup Founder", text: "Our marketing output tripled in quality and speed." },
            ].map((t, i) => (
              <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                <p className="text-gray-300 mb-4">"{t.text}"</p>
                <div>
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-sm text-gray-500">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="buy" className="py-24 px-6">
        <div className="max-w-lg mx-auto">
          <div className="gradient-bg rounded-3xl p-8 glow">
            <div className="text-center mb-8">
              <p className="text-sm opacity-80 mb-2">Launch Special</p>
              <div className="flex items-center justify-center gap-2 mb-4">
                <span className="text-2xl line-through text-white/60">$97</span>
                <span className="text-6xl font-bold">$27</span>
              </div>
              <p className="text-white/80">One-time payment • Lifetime access</p>
            </div>
            
            <div className="space-y-3 mb-8">
              {[
                "✅ 1000+ Ready-to-Use Prompts",
                "✅ 9 Business Categories",
                "✅ 4 AI Models (ChatGPT, Claude, Gemini, Image)",
                "✅ Prompt Best Practices Guide",
                "✅ Monthly Updates",
                "✅ 30-Day Money-Back Guarantee",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span>✅</span>
                  <span>{item.replace('✅ ', '')}</span>
                </div>
              ))}
            </div>
            
            <a 
              href="https://gumroad.com/l/aipromptmastery" 
              className="block w-full bg-white text-black py-4 rounded-full text-center font-bold text-lg hover:bg-gray-200 transition"
            >
              Get Instant Access →
            </a>
            <p className="text-center text-sm text-white/60 mt-4">
              🔒 Secure payment via Gumroad
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6 bg-white/5">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          </div>
          
          <div className="space-y-4">
            {[
              { q: "Do these work with free ChatGPT?", a: "Yes! All prompts work with free versions. Some advanced features work better with paid." },
              { q: "How do I get the prompts?", a: "Instant download after purchase. PDF + Notion + Text files included." },
              { q: "Can I use these for client work?", a: "Absolutely! Use for unlimited client projects included." },
              { q: "Is there a refund policy?", a: "Yes! 30-day money-back guarantee. No questions asked." },
              { q: "Will you add more prompts?", a: "Yes! Monthly updates included for all purchasers." },
            ].map((faq, i) => (
              <details key={i} className="bg-white/5 border border-white/10 rounded-xl">
                <summary className="p-4 cursor-pointer font-medium">{faq.q}</summary>
                <p className="px-4 pb-4 text-gray-400">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 gradient-bg rounded flex items-center justify-center text-xs">✦</div>
            <span className="font-semibold">PromptMastery</span>
          </div>
          <p className="text-gray-500 text-sm">© 2025 PromptMastery. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
