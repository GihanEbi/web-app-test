import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getPropertyBySlug, properties, statusConfig } from "@/lib/properties";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PropertyGallery from "@/components/PropertyGallery";
import PropertyContact from "@/components/PropertyContact";

export async function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) return {};
  return {
    title: `${property.name} | Oaklane Real Estate`,
    description: property.description.slice(0, 155),
  };
}

export default async function PropertyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) notFound();

  const status = statusConfig[property.status];
  const related = properties
    .filter((p) => p.slug !== slug && p.type === property.type)
    .slice(0, 3);

  const specs = [
    { label: "Bedrooms", value: property.bedrooms },
    { label: "Bathrooms", value: property.bathrooms },
    { label: "Living Area", value: `${property.sqm} m²` },
    { label: "Floors", value: property.floors },
    { label: "Parking", value: property.parking },
    {
      label: "Plot Size",
      value: property.plotSqm ? `${property.plotSqm} m²` : "—",
    },
  ];

  return (
    <>
      <Header />
      <main className="pt-[72px]">
        {/* Gallery */}
        <PropertyGallery images={[property.image, ...property.images]} name={property.name} />

        {/* Main content */}
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-stone-400 mb-8">
            <Link href="/" className="hover:text-stone-600 transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/#properties" className="hover:text-stone-600 transition-colors">
              Properties
            </Link>
            <span>/</span>
            <span className="text-stone-700">{property.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left: details */}
            <div className="lg:col-span-2 space-y-10">
              {/* Header */}
              <div>
                <div className="flex flex-wrap items-start gap-3 mb-2">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${status.class}`}
                  >
                    {status.label}
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-stone-100 text-stone-600 border border-stone-200">
                    {property.type}
                  </span>
                </div>
                <h1 className="text-stone-900 text-3xl sm:text-4xl font-light mb-2">
                  {property.name}
                </h1>
                <p className="text-stone-500 flex items-center gap-1.5">
                  <svg
                    className="w-4 h-4 shrink-0 text-[#b8986a]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                    />
                  </svg>
                  {property.location}
                </p>
              </div>

              {/* Specs grid */}
              <div>
                <h2 className="text-stone-900 font-semibold text-lg mb-4">
                  Property Specifications
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="bg-stone-50 rounded-sm p-4 border border-stone-100"
                    >
                      <p className="text-stone-400 text-xs uppercase tracking-wider mb-1">
                        {spec.label}
                      </p>
                      <p className="text-stone-900 text-xl font-semibold">
                        {spec.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div>
                <h2 className="text-stone-900 font-semibold text-lg mb-4">
                  About This Property
                </h2>
                <p className="text-stone-600 leading-relaxed text-base">
                  {property.description}
                </p>
              </div>

              {/* Amenities */}
              <div>
                <h2 className="text-stone-900 font-semibold text-lg mb-4">
                  Features &amp; Amenities
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {property.amenities.map((amenity) => (
                    <div key={amenity} className="flex items-center gap-2.5">
                      <div className="w-5 h-5 rounded-full bg-[#b8986a]/15 flex items-center justify-center shrink-0">
                        <svg
                          className="w-3 h-3 text-[#b8986a]"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2.5}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M4.5 12.75l6 6 9-13.5"
                          />
                        </svg>
                      </div>
                      <span className="text-stone-700 text-sm">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: sticky price + contact */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-4">
                {/* Price card */}
                <div className="bg-stone-900 text-white rounded-sm p-6">
                  <p className="text-stone-400 text-xs uppercase tracking-widest mb-1">
                    Starting from
                  </p>
                  <p className="text-[#b8986a] text-3xl font-bold mb-4">
                    {property.price}
                  </p>
                  <div className="flex flex-col gap-2 text-sm text-stone-300 mb-5">
                    <span>{property.bedrooms} Bedrooms · {property.bathrooms} Bathrooms</span>
                    <span>{property.sqm} m² Living Area</span>
                  </div>
                  <a
                    href="tel:+15551234567"
                    className="flex items-center justify-center gap-2 w-full py-2.5 border border-stone-600 text-stone-300 text-sm font-medium rounded-sm hover:border-[#b8986a] hover:text-[#b8986a] transition-colors"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.8}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                      />
                    </svg>
                    Call Us Now
                  </a>
                </div>

                {/* Contact form */}
                <PropertyContact propertyName={property.name} />
              </div>
            </div>
          </div>
        </div>

        {/* Related properties */}
        {related.length > 0 && (
          <section className="bg-[#fafaf9] py-16 px-6">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-stone-900 text-2xl font-light mb-8">
                Similar <span className="font-semibold">Properties</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {related.map((p) => {
                  const s = statusConfig[p.status];
                  return (
                    <Link
                      key={p.id}
                      href={`/projects/${p.slug}`}
                      className="bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-md transition-shadow group block"
                    >
                      <div className="relative h-48 overflow-hidden">
                        <Image
                          src={p.image}
                          alt={p.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-3 left-3">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${s.class}`}
                          >
                            {s.label}
                          </span>
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="text-stone-900 font-semibold text-sm mb-1">
                          {p.name}
                        </h3>
                        <p className="text-stone-500 text-xs mb-3">{p.location}</p>
                        <div className="flex items-center justify-between pt-3 border-t border-stone-100">
                          <span className="text-stone-900 font-semibold">
                            {p.price}
                          </span>
                          <span className="text-[#b8986a] text-xs font-medium">
                            View →
                          </span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
