export default function CordialCraftMockSite() {
  const benefits = [
    {
      title: "Faster Service",
      text: "Replace lime juice and simple syrup in one pour so staff moves quicker at peak hours.",
      hint: "Use bar action shot or bottle next to shaker.",
    },
    {
      title: "Consistent Flavor",
      text: "Balanced acidity and sweetness profile for repeatable cocktails every time.",
      hint: "Use close-up cocktail lineup photo from your library.",
    },
    {
      title: "Sugar Free",
      text: "Delivers bright citrus flavor without added sugar for health-driven guests.",
      hint: "Use clean bottle hero on light background.",
    },
  ];

  const recipes = [
    {
      name: "Clover Redux",
      assetHint: "Use your Clover Redux image from content manager",
      tags: ["Signature", "Crowd Favorite"],
    },
    {
      name: "Sugar Free Margarita",
      assetHint: "Use your best margarita shot",
      tags: ["Low Carb", "Classic"],
    },
    {
      name: "Skinny Mojito",
      assetHint: "Use mojito image or placeholder",
      tags: ["Refreshing"],
    },
    {
      name: "Vodka Soda Upgrade",
      assetHint: "Use highball photo from library",
      tags: ["High Profit"],
    },
  ];

  const testimonials = [
    {
      quote:
        "Cordial Craft helped us turn simple orders into craft cocktails. Guests love it and our upsells increased.",
      author: "Food and Beverage Director",
      context: "Hilton property",
    },
    {
      quote:
        "Batching for events is smoother and faster. Consistency is on point and staff training is easier.",
      author: "Event Bartender",
      context: "San Diego",
    },
  ];

  return (
    <div className="min-h-screen w-full bg-neutral-50 text-neutral-900">
      {/* Navbar */}
      <header className="sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-white/60 bg-white/80 border-b border-neutral-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-xl bg-emerald-600" aria-hidden />
            <span className="font-semibold tracking-tight">Cordial Craft</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm">
            <a href="#recipes" className="hover:text-emerald-700">Recipes</a>
            <a href="#benefits" className="hover:text-emerald-700">Why Us</a>
            <a href="#social-proof" className="hover:text-emerald-700">Trusted</a>
            <a href="#cta" className="hover:text-emerald-700">Shop</a>
          </nav>
          <button className="rounded-2xl bg-emerald-600 px-4 py-2 text-white text-sm shadow hover:bg-emerald-700">
            Shop Cordial
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          {/* Replace this gradient with a real hero from your content manager */}
          <div className="h-full w-full bg-gradient-to-br from-emerald-50 via-white to-emerald-100" />
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl/tight sm:text-5xl/tight font-semibold tracking-tight">
              Sugar Free Lime Cordial for Craft Cocktails at Speed
            </h1>
            <p className="mt-4 text-neutral-700 max-w-prose">
              One pour replaces lime juice and simple syrup so you can serve consistent, bright cocktails at volume. Loved by hotels, bars, and health conscious drinkers.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button className="rounded-2xl bg-emerald-600 px-5 py-3 text-white text-sm shadow hover:bg-emerald-700">
                Shop Now
              </button>
              <a href="#recipes" className="rounded-2xl border border-neutral-300 px-5 py-3 text-sm hover:border-neutral-400">
                Explore Recipes
              </a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-neutral-600">
              <li>Zero sugar</li>
              <li>Faster service</li>
              <li>Consistent flavor</li>
              <li>Bar and home friendly</li>
            </ul>
          </div>
          <div className="relative">
            {/* Placeholder for hero asset */}
            <div className="aspect-[4/5] w-full rounded-3xl bg-white shadow-xl ring-1 ring-black/5 grid place-items-center">
              <div className="text-center px-6">
                <div className="mx-auto h-28 w-28 rounded-2xl bg-emerald-200/80 mb-4" />
                <p className="font-medium">Hero image goes here</p>
                <p className="text-sm text-neutral-600 mt-1">
                  Replace with a bottle shot or a standout cocktail image from your content manager.
                </p>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 hidden sm:block">
              <div className="rounded-2xl bg-white shadow-md ring-1 ring-black/5 px-4 py-3 text-sm">
                <strong>Clover Redux</strong>
                <p className="text-neutral-600">Signature recipe. Add as featured card link.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="py-16 lg:py-24 border-t border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Why Cordial Craft</h2>
          <p className="mt-3 text-neutral-700 max-w-prose">
            Designed for busy bars and discerning home bartenders. Deliver speed, consistency, and a sugar free profile without compromising flavor.
          </p>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="rounded-3xl bg-neutral-50 p-6 ring-1 ring-neutral-200 hover:shadow-md transition-shadow">
                <div className="h-10 w-10 rounded-xl bg-emerald-100 mb-4" aria-hidden />
                <h3 className="font-medium text-lg">{b.title}</h3>
                <p className="mt-2 text-neutral-700">{b.text}</p>
                <p className="mt-3 text-xs text-neutral-500">Asset hint: {b.hint}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recipe Grid */}
      <section id="recipes" className="py-16 lg:py-24 border-t border-neutral-200 bg-neutral-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Featured Recipes</h2>
              <p className="mt-3 text-neutral-700 max-w-prose">Pull thumbnails from your content manager. Each card links to a recipe page with ingredients and steps.</p>
            </div>
            <a href="#" className="text-sm text-emerald-700 hover:text-emerald-800">View all recipes</a>
          </div>

          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recipes.map((r) => (
              <article key={r.name} className="group overflow-hidden rounded-3xl bg-white ring-1 ring-neutral-200 hover:shadow-md transition-shadow">
                <div className="aspect-[4/3] bg-neutral-100 grid place-items-center">
                  <div className="text-xs text-neutral-500 text-center px-4">
                    {r.assetHint}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-medium group-hover:text-emerald-700">{r.name}</h3>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {r.tags.map((t) => (
                      <span key={t} className="rounded-full bg-neutral-100 px-2 py-1 text-xs text-neutral-600 ring-1 ring-neutral-200">
                        {t}
                      </span>
                    ))}
                  </div>
                  <button className="mt-4 text-sm text-emerald-700 hover:text-emerald-800">View recipe</button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section id="social-proof" className="py-16 lg:py-24 border-t border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Trusted by hospitality teams</h2>
              <p className="mt-3 text-neutral-700 max-w-prose">Use logo marks or a bar service image from your library. Include a short proof point about upsell performance.</p>
              <ul className="mt-6 space-y-4">
                {testimonials.map((t, i) => (
                  <li key={i} className="rounded-2xl bg-neutral-50 p-5 ring-1 ring-neutral-200">
                    <p className="text-neutral-800">“{t.quote}”</p>
                    <p className="mt-2 text-sm text-neutral-600">{t.author} · {t.context}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-neutral-50 ring-1 ring-neutral-200 p-6">
              <div className="h-10 w-32 bg-neutral-200 rounded mb-4" aria-hidden />
              <p className="text-sm text-neutral-600">Place partner logos here. Example: Hilton.</p>
              <div className="mt-6 grid grid-cols-3 gap-4">
                <div className="h-12 bg-neutral-100 rounded" />
                <div className="h-12 bg-neutral-100 rounded" />
                <div className="h-12 bg-neutral-100 rounded" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="py-16 lg:py-24 border-t border-neutral-200 bg-emerald-700 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">Upgrade every pour</h2>
            <p className="mt-3 text-emerald-50 max-w-prose">Make consistent, bright, sugar free cocktails at home or behind the bar. Try the 375 mL for home or the 1 L for service.</p>
            <div className="mt-6 flex gap-3">
              <button className="rounded-2xl bg-white px-5 py-3 text-sm text-emerald-800 shadow hover:bg-emerald-50">
                Shop 375 mL
              </button>
              <button className="rounded-2xl border border-white/70 px-5 py-3 text-sm text-white hover:bg-white/10">
                Shop 1 L
              </button>
            </div>
          </div>
          <div className="aspect-[4/5] w-full rounded-3xl bg-emerald-600/40 ring-1 ring-white/20 grid place-items-center">
            <div className="text-center px-6">
              <div className="mx-auto h-28 w-28 rounded-2xl bg-white/70 mb-4" />
              <p className="font-medium">Place bottle pack shot here</p>
              <p className="text-sm text-emerald-50 mt-1">Use your content manager product image.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 grid md:grid-cols-3 gap-8 text-sm">
          <div>
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-xl bg-emerald-600" aria-hidden />
              <span className="font-semibold tracking-tight">Cordial Craft</span>
            </div>
            <p className="mt-3 text-neutral-600 max-w-xs">Sugar free lime cordial that keeps your cocktails bright and consistent. Built for speed and quality.</p>
          </div>
          <div>
            <h4 className="font-medium">Explore</h4>
            <ul className="mt-3 space-y-2 text-neutral-700">
              <li><a href="#recipes" className="hover:text-emerald-700">Recipes</a></li>
              <li><a href="#benefits" className="hover:text-emerald-700">Why Us</a></li>
              <li><a href="#cta" className="hover:text-emerald-700">Shop</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium">Get updates</h4>
            <form className="mt-3 flex gap-2">
              <input className="flex-1 rounded-xl border border-neutral-300 px-3 py-2" placeholder="Email address" />
              <button className="rounded-xl bg-emerald-600 px-4 py-2 text-white hover:bg-emerald-700">Join</button>
            </form>
            <p className="mt-2 text-xs text-neutral-500">We never spam.</p>
          </div>
        </div>
        <div className="border-t border-neutral-200 py-6 text-center text-xs text-neutral-500">© {new Date().getFullYear()} Cordial Craft</div>
      </footer>
    </div>
  );
}
