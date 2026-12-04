import Link from "next/link";

const collections = [
  {
    title: "T-SHIRTS",
    subtitle: "Everyday essentials. Elevated.",
    image: "/images/home/tshirt.jpeg",
    link: "/products?subCategory=tshirts",
    position: "center",
  },
  {
    title: "OVERSIZED T-SHIRTS",
    subtitle: "Relaxed silhouettes. Bold attitude.",
    image: "/images/home/oversized-tshirt.jpeg",
    link: "/products?subCategory=oversized-tshirts",
    position: "center",
  },
  {
    title: "JACKETS",
    subtitle: "Built for the statement.",
    image: "/images/home/jacket.jpeg",
    link: "/products?subCategory=jackets",
    position: "center",
  },
  {
    title: "HOODIES",
    subtitle: "Comfort meets street culture.",
    image: "/images/home/hoodie.jpeg",
    link: "/products?subCategory=hoodies",
    position: "center",
  },
  {
    title: "JOGGERS",
    subtitle: "Move different.",
    image: "/images/home/joggers.jpeg",
    link: "/products?subCategory=bottomwear",
    position: "center",
  },
];

export default function Home() {
  return (
    <main className="bg-white">
      {/* ================= HERO ================= */}

      {/* <section className="bg-black text-white min-h-[80vh] flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full">
          <p className="text-xs md:text-sm uppercase tracking-[0.4em] text-gray-400 mb-6">
            OVERLAYS / 2026
          </p>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.9]">
            PREMIUM
            <br />
            STREETWEAR
          </h1>

          <p className="mt-8 text-gray-300 text-base md:text-lg max-w-xl leading-7">
            Oversized tees, hoodies and luxury streetwear designed for the
            modern lifestyle.
          </p>

          <Link
            href="/products"
            className="
              inline-flex
              items-center
              mt-9
              bg-white
              text-black
              px-8
              py-4
              rounded-full
              font-semibold
              text-sm
              hover:bg-gray-200
              transition
            "
          >
            SHOP ALL
            <span className="ml-3">→</span>
          </Link>
        </div>
      </section> */}

      {/* ================= FEATURED CATEGORIES ================= */}

      {/* <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-gray-500">
                Explore
              </p>

              <h2 className="text-3xl md:text-4xl font-bold mt-3">
                Featured Categories
              </h2>
            </div>

            <Link
              href="/products"
              className="text-sm font-semibold border-b border-black pb-1 w-fit"
            >
              View All Products →
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-10">
            <Link
              href="/products?category=men"
              className="h-40 md:h-52 bg-gray-100 rounded-2xl flex items-center justify-center text-xl md:text-2xl font-bold hover:bg-gray-200 hover:scale-[1.02] transition"
            >
              Men
            </Link>

            <Link
              href="/products?category=women"
              className="h-40 md:h-52 bg-gray-100 rounded-2xl flex items-center justify-center text-xl md:text-2xl font-bold hover:bg-gray-200 hover:scale-[1.02] transition"
            >
              Women
            </Link>

            <Link
              href="/products?subCategory=hoodies"
              className="h-40 md:h-52 bg-gray-100 rounded-2xl flex items-center justify-center text-xl md:text-2xl font-bold hover:bg-gray-200 hover:scale-[1.02] transition"
            >
              Hoodies
            </Link>

            <Link
              href="/products?subCategory=jackets"
              className="h-40 md:h-52 bg-gray-100 rounded-2xl flex items-center justify-center text-xl md:text-2xl font-bold hover:bg-gray-200 hover:scale-[1.02] transition"
            >
              Jackets
            </Link>
          </div>
        </div>
      </section> */}

      {/* ================= PREMIUM COLLECTIONS ================= */}

      <section className="space-y-0">
        {collections.map((collection, index) => (
          <Link
            href={collection.link}
            key={collection.title}
            className="group block relative w-full overflow-hidden"
          >
            {/* IMAGE */}

            <div className="relative h-[70vh] min-h-[500px] md:h-[85vh] overflow-hidden">
              <img
                src={collection.image}
                alt={collection.title}
                className="
                  absolute
                  inset-0
                  w-full
                  h-full
                  object-cover
                  transition-transform
                  duration-1000
                  ease-out
                  group-hover:scale-105
                "
              />

              {/* DARK GRADIENT */}

              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-black/75
                  via-black/10
                  to-black/5
                  group-hover:from-black/80
                  transition
                  duration-500
                "
              />

              {/* TOP NUMBER */}

              <div className="absolute top-6 left-6 md:top-10 md:left-10">
                <p className="text-white/70 text-xs md:text-sm tracking-[0.3em]">
                  0{index + 1} / 05
                </p>
              </div>

              {/* CONTENT */}

              <div className="absolute inset-x-0 bottom-0">
                <div className="max-w-7xl mx-auto px-6 md:px-10 pb-10 md:pb-14">
                  <p className="text-white/70 text-xs md:text-sm uppercase tracking-[0.3em] mb-3">
                    OVERLAYS COLLECTION
                  </p>

                  <h2 className="text-white text-4xl sm:text-5xl md:text-7xl font-black tracking-tight">
                    {collection.title}
                  </h2>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-5 mt-5">
                    <p className="text-white/80 text-sm md:text-base">
                      {collection.subtitle}
                    </p>

                    <span
                      className="
                        w-fit
                        inline-flex
                        items-center
                        gap-3
                        bg-white
                        text-black
                        px-6
                        py-3
                        rounded-full
                        text-xs
                        md:text-sm
                        font-bold
                        tracking-wide
                        group-hover:bg-black
                        group-hover:text-white
                        transition
                      "
                    >
                      SHOP NOW
                      <span className="text-base">→</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </section>

      {/* ================= FINAL CTA ================= */}

      <section className="py-24 md:py-32 bg-black text-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-gray-500">
            OVERLAYS
          </p>

          <h2 className="text-4xl md:text-6xl font-black mt-5">
            WEAR YOUR
            <br />
            ATTITUDE.
          </h2>

          <p className="text-gray-400 mt-6 max-w-lg mx-auto">
            Discover the latest collection and find pieces made for your
            everyday statement.
          </p>

          <Link
            href="/products"
            className="
              inline-flex
              items-center
              mt-8
              bg-white
              text-black
              px-8
              py-4
              rounded-full
              font-semibold
              hover:bg-gray-200
              transition
            "
          >
            EXPLORE COLLECTION
            <span className="ml-3">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
