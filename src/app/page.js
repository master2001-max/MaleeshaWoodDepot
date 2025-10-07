export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[60vh] flex items-center justify-center text-center text-white py-20 px-4 sm:px-6 lg:px-8">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1524486361537-8ad15938e1a3?w=1600&q=80')",
          }}
        ></div>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-black tracking-tight">
            Quality Wood for Every Project
          </h1>
          <p className="mt-4 text-lg md:text-xl text-white/90">
            Your trusted source for premium wood products. Explore Teak,
            Mahogany, Plywood, and more.
          </p>
          <a
            className="mt-8 inline-block bg-primary text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-primary/90 transition-all transform hover:scale-105"
            href="/catalog"
          >
            Shop Now
          </a>
        </div>
      </section>

      {/* FEATURED CATEGORIES */}
      <section className="py-16 sm:py-24 bg-background-light dark:bg-background-dark">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">
            Featured Categories
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              {
                name: "Teak",
                img: "https://images.unsplash.com/photo-1615529162924-f8605388461d?w=400&q=80",
              },
              {
                name: "Mahogany",
                img: "https://images.unsplash.com/photo-1563298723-dcfebaa392e3?w=400&q=80",
              },
              {
                name: "Plywood",
                img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=400&q=80",
              },
              {
                name: "Pine",
                img: "https://images.unsplash.com/photo-1611048267451-e6ed903d4a38?w=400&q=80",
              },
            ].map((cat, i) => (
              <div key={i} className="text-center">
                <div className="relative rounded-lg overflow-hidden aspect-square group">
                  <img
                    src={cat.img}
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <h3 className="mt-4 text-lg font-medium">{cat.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-16 sm:py-24 bg-background-light/50 dark:bg-background-dark/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">
            Featured Products
          </h2>
          <div className="flex justify-center">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-7xl">
              {[
                {
                  name: "Teak Planks",
                  img: "https://images.unsplash.com/photo-1615529162924-f8605388461d?w=600&q=80",
                },
                {
                  name: "Mahogany Boards",
                  img: "https://images.unsplash.com/photo-1563298723-dcfebaa392e3?w=600&q=80",
                },
                {
                  name: "Plywood Sheets",
                  img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=600&q=80",
                },
                {
                  name: "Pine Beams",
                  img: "https://images.unsplash.com/photo-1611048267451-e6ed903d4a38?w=600&q=80",
                },
              ].map((prod, i) => (
                <div
                  key={i}
                  className="bg-card-light dark:bg-card-dark rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
                >
                  <img
                    src={prod.img}
                    alt={prod.name}
                    className="w-full h-56 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-lg font-bold">{prod.name}</h3>
                    <p className="mt-2 text-sm text-muted-light dark:text-muted-dark">
                      Premium {prod.name.toLowerCase()} for quality projects.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
