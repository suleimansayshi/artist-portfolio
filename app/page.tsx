"use client";

import { useMemo, useState } from "react";

type Artwork = {
  id: number;
  title: string;
  image: string;
  dimensions: string;
  price: number;
};

const artworks: Artwork[] = [
  {
    id: 1,
    title: "Silent Signal",
    image:
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?q=80&w=1200&auto=format&fit=crop",
    dimensions: '36" × 48"',
    price: 1200,
  },
  {
    id: 2,
    title: "Midnight Geometry",
    image:
      "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?q=80&w=1200&auto=format&fit=crop",
    dimensions: '24" × 36"',
    price: 950,
  },
  {
    id: 3,
    title: "Shadow Protocol",
    image:
      "https://images.unsplash.com/photo-1578301978018-3005759f48f7?q=80&w=1200&auto=format&fit=crop",
    dimensions: '30" × 40"',
    price: 1450,
  },
  {
    id: 4,
    title: "Obsidian Bloom",
    image:
      "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=1200&auto=format&fit=crop",
    dimensions: '20" × 30"',
    price: 780,
  },
  {
    id: 5,
    title: "Hidden Frequency",
    image:
      "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?q=80&w=1200&auto=format&fit=crop",
    dimensions: '40" × 60"',
    price: 2100,
  },
  {
    id: 6,
    title: "Dark Matter",
    image:
      "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?q=80&w=1200&auto=format&fit=crop",
    dimensions: '18" × 24"',
    price: 650,
  },
];

export default function HomePage() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<Artwork[]>([]);

  const addToCart = (artwork: Artwork) => {
    setCart((prev) => [...prev, artwork]);
    setCartOpen(true);
  };

  const removeFromCart = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const totalPrice = useMemo(
    () => cart.reduce((sum, item) => sum + item.price, 0),
    [cart]
  );

  return (
    <main className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 border-b border-white/10 bg-black/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <h1 className="text-lg font-semibold tracking-[0.25em] uppercase">
            STEALTH GALLERY
          </h1>

          <button
            onClick={() => setCartOpen(true)}
            className="rounded-full border border-white/20 px-4 py-2 text-sm transition hover:border-white/40 hover:bg-white/10"
          >
            Cart ({cart.length})
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_40%)]" />

        <div className="mx-auto flex min-h-[80vh] max-w-7xl flex-col justify-center px-6">
          <div className="max-w-3xl">
            <span className="mb-4 inline-block rounded-full border border-white/15 px-4 py-1 text-xs uppercase tracking-[0.3em] text-zinc-400">
              Contemporary Artist Collection
            </span>

            <h1 className="text-5xl font-bold leading-tight md:text-7xl">
              Art Hidden in
              <span className="block text-zinc-500">Plain Sight</span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-zinc-400">
              A curated collection of minimalist and contemporary works inspired
              by shadow, silence, geometry, and contrast. Discover original
              pieces crafted to bring sophistication and depth into modern
              spaces.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#gallery"
                className="rounded-full bg-white px-6 py-3 font-medium text-black transition hover:opacity-90"
              >
                Explore Collection
              </a>

              <button className="rounded-full border border-white/20 px-6 py-3 transition hover:bg-white/10">
                Meet the Artist
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section
        id="gallery"
        className="mx-auto max-w-7xl px-6 py-20"
      >
        <div className="mb-12 flex items-end justify-between">
          <div>
            <p className="mb-2 text-sm uppercase tracking-[0.25em] text-zinc-500">
              Collection
            </p>
            <h2 className="text-4xl font-bold">Featured Works</h2>
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {artworks.map((art) => (
            <article
              key={art.id}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-zinc-950 transition duration-300 hover:border-white/20"
            >
              <div className="overflow-hidden">
                <img
                  src={art.image}
                  alt={art.title}
                  className="h-80 w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>

              <div className="p-6">
                <div className="mb-5">
                  <h3 className="text-xl font-semibold">{art.title}</h3>
                  <p className="mt-2 text-sm text-zinc-500">
                    {art.dimensions}
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-lg font-medium">
                    ${art.price.toLocaleString()}
                  </span>

                  <button
                    onClick={() => addToCart(art)}
                    className="rounded-full border border-white/20 px-4 py-2 text-sm transition hover:bg-white hover:text-black"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Overlay */}
      {cartOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          onClick={() => setCartOpen(false)}
        />
      )}

      {/* Cart Drawer */}
      <aside
        className={`fixed right-0 top-0 z-50 h-full w-full max-w-md transform border-l border-white/10 bg-zinc-950 transition-transform duration-300 ${
          cartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-white/10 p-6">
            <h2 className="text-xl font-semibold">Shopping Cart</h2>

            <button
              onClick={() => setCartOpen(false)}
              className="rounded-full border border-white/10 px-3 py-1 hover:bg-white/10"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {cart.length === 0 ? (
              <div className="mt-12 text-center text-zinc-500">
                Your cart is empty.
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item, index) => (
                  <div
                    key={`${item.id}-${index}`}
                    className="flex gap-4 rounded-2xl border border-white/10 p-3"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-20 w-20 rounded-xl object-cover"
                    />

                    <div className="flex flex-1 flex-col">
                      <h3 className="font-medium">{item.title}</h3>
                      <p className="text-sm text-zinc-500">
                        {item.dimensions}
                      </p>

                      <div className="mt-auto flex items-center justify-between">
                        <span>${item.price.toLocaleString()}</span>

                        <button
                          onClick={() => removeFromCart(index)}
                          className="text-sm text-red-400 hover:text-red-300"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-white/10 p-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-zinc-400">Total</span>

              <span className="text-2xl font-bold">
                ${totalPrice.toLocaleString()}
              </span>
            </div>

            <button
              className="w-full rounded-2xl bg-white py-4 font-medium text-black transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              disabled={cart.length === 0}
            >
              Checkout
            </button>
          </div>
        </div>
      </aside>
    </main>
  );
}