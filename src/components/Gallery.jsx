import { images } from "../data/images";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function Gallery() {
  const ref = useScrollReveal();

  return (
    <section className="py-24 lg:py-32 bg-burgundy-800" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="reveal text-center mb-16">
          <span className="text-xs font-medium tracking-[0.4em] uppercase text-cream-400">
            Visual Work
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-cream-50 mt-3 leading-tight">
            Creative <span className="text-burgundy-300">Gallery</span>
          </h2>
        </div>

        {/* Masonry grid */}
        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {images.gallery.map((image, i) => (
            <div
              key={i}
              className={`reveal stagger-${(i % 6) + 1} group relative break-inside-avoid rounded-xl overflow-hidden`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className={`w-full object-cover group-hover:scale-110 transition-transform duration-700 ${
                  image.aspect === "portrait"
                    ? "aspect-[3/4]"
                    : image.aspect === "landscape"
                      ? "aspect-[4/3]"
                      : "aspect-square"
                }`}
                loading="lazy"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-burgundy-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-5">
                <span className="text-sm font-medium text-cream-100 tracking-wide">
                  {image.alt}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
