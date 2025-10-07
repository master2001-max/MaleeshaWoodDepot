export default function AboutPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary/20 to-primary/5 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-sm font-bold text-primary tracking-wide uppercase">
            About Us
          </h2>
          <p className="mt-3 text-4xl md:text-5xl font-black text-foreground-light dark:text-foreground-dark tracking-tight">
            Crafting with Nature's Finest
          </p>
          <p className="mt-5 max-w-2xl mx-auto text-lg text-muted-light dark:text-muted-dark">
            Discover the story behind our passion for wood and our commitment to
            quality and sustainability.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="max-w-6xl mx-auto space-y-24">
          {/* Our Story Section */}
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2 space-y-4">
              <h3 className="text-3xl font-bold text-foreground-light dark:text-foreground-dark">
                Our Story
              </h3>
              <p className="text-muted-light dark:text-muted-dark leading-relaxed text-lg">
                Established in 2005, Wood Depot began as a small family-run
                business with a passion for high-quality wood. Over the years,
                we've grown into a leading supplier of premium wood products,
                serving both individual craftsmen and large-scale construction
                projects.
              </p>
              <p className="text-muted-light dark:text-muted-dark leading-relaxed text-lg">
                Our commitment to sustainable practices and exceptional customer
                service has been the cornerstone of our success. Today, we're
                proud to serve customers across Sri Lanka with the finest timber
                products.
              </p>
            </div>
            <div className="md:w-1/2">
              <img
                alt="Wood Depot workshop"
                className="rounded-xl shadow-2xl w-full h-auto object-cover"
                src="https://picsum.photos/seed/workshop/800/600"
              />
            </div>
          </div>

          {/* Mission & Values Section */}
          <div className="bg-card-light dark:bg-card-dark rounded-2xl p-8 sm:p-12 shadow-lg">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h3 className="text-3xl font-bold text-foreground-light dark:text-foreground-dark">
                  Our Mission & Values
                </h3>
                <p className="text-muted-light dark:text-muted-dark leading-relaxed text-lg">
                  Our mission is to provide our customers with the finest wood
                  products while promoting responsible forestry. We strive to be
                  a trusted partner in every project, offering expert advice and
                  support to ensure the best possible outcome.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center mt-1">
                      <svg
                        className="w-4 h-4 text-primary"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-foreground-light dark:text-foreground-dark">
                      <strong className="font-bold">Integrity:</strong> Honesty
                      and transparency in all dealings.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center mt-1">
                      <svg
                        className="w-4 h-4 text-primary"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-foreground-light dark:text-foreground-dark">
                      <strong className="font-bold">Quality:</strong> Sourcing
                      and delivering only the best wood products.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center mt-1">
                      <svg
                        className="w-4 h-4 text-primary"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-foreground-light dark:text-foreground-dark">
                      <strong className="font-bold">Sustainability:</strong>{" "}
                      Commitment to environmentally responsible practices.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center mt-1">
                      <svg
                        className="w-4 h-4 text-primary"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <span className="text-foreground-light dark:text-foreground-dark">
                      <strong className="font-bold">Customer Focus:</strong>{" "}
                      Prioritizing needs with personalized service.
                    </span>
                  </li>
                </ul>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <img
                  alt="Sustainable forestry"
                  className="rounded-lg shadow-md w-full h-full object-cover aspect-square"
                  src="https://picsum.photos/seed/forest/400/400"
                />
                <img
                  alt="High-quality wood planks"
                  className="rounded-lg shadow-md w-full h-full object-cover aspect-square"
                  src="https://picsum.photos/seed/planks/400/400"
                />
                <img
                  alt="Craftsman working with wood"
                  className="rounded-lg shadow-md w-full h-full object-cover aspect-square"
                  src="https://picsum.photos/seed/craftsman/400/400"
                />
                <img
                  alt="Wood Depot storefront"
                  className="rounded-lg shadow-md w-full h-full object-cover aspect-square"
                  src="https://picsum.photos/seed/storefront/400/400"
                />
              </div>
            </div>
          </div>

          {/* Team Section */}
          <div>
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-foreground-light dark:text-foreground-dark">
                Meet Our Team
              </h3>
              <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-light dark:text-muted-dark">
                The dedicated individuals behind our success.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  name: "Samantha Silva",
                  role: "CEO",
                  image: "https://picsum.photos/seed/ceo/400/400",
                },
                {
                  name: "Rohan Perera",
                  role: "Head of Sales",
                  image: "https://picsum.photos/seed/sales/400/400",
                },
                {
                  name: "Nimal Fernando",
                  role: "Operations Manager",
                  image: "https://picsum.photos/seed/operations/400/400",
                },
              ].map((member, index) => (
                <div
                  key={index}
                  className="text-center group hover:transform hover:-translate-y-2 transition-all duration-300"
                >
                  <div className="relative mb-4 inline-block">
                    <img
                      alt={member.name}
                      className="mx-auto h-32 w-32 rounded-full object-cover shadow-lg group-hover:shadow-xl transition-shadow"
                      src={member.image}
                    />
                    <div className="absolute inset-0 rounded-full bg-primary/0 group-hover:bg-primary/10 transition-all"></div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-lg font-bold text-foreground-light dark:text-foreground-dark">
                      {member.name}
                    </p>
                    <p className="text-primary font-semibold">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-primary to-primary/80 rounded-2xl p-12 text-center text-white">
            <h3 className="text-3xl font-bold mb-4">
              Ready to Start Your Project?
            </h3>
            <p className="text-lg mb-8 text-white/90">
              Get in touch with our team today and let us help you find the
              perfect wood for your needs.
            </p>
            <a
              href="/catalog"
              className="inline-block bg-white text-primary font-bold py-3 px-8 rounded-lg text-lg hover:bg-white/90 transition-all transform hover:scale-105 shadow-lg"
            >
              Browse Our Catalog
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
