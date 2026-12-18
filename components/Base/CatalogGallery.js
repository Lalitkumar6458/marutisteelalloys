import Image from "next/image";

/**
 * Image grid built from catalogue photos.
 * variant "circle" mirrors the round photo style of the printed catalogue.
 */
const CatalogGallery = ({ title, items = [], variant = "card", cols = 3, as: Tag = "h2" }) => {
  if (!items.length) return null;
  const grid =
    cols === 4
      ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
      : cols === 2
      ? "grid-cols-1 sm:grid-cols-2"
      : "grid-cols-2 md:grid-cols-3";
  return (
    <section className="my-[30px]">
      {title ? (
        <div className="border-b border-slate-200 pb-3 mb-6">
          <Tag className="text-[1.4rem] md:text-[1.7rem] font-display font-bold text-slate-900">
            {title}
          </Tag>
        </div>
      ) : null}
      <ul className={`grid ${grid} gap-5`}>
        {items.map((item) => (
          <li key={item.src + item.name} className="flex flex-col items-center text-center">
            {variant === "circle" ? (
              <div className="w-[130px] h-[130px] md:w-[160px] md:h-[160px] catalog-circle overflow-hidden bg-white">
                <Image
                  src={item.src}
                  alt={`${item.name} - Maruti Steel Alloys`}
                  width={360}
                  height={360}
                  className="w-full h-full object-cover scale-[1.12] hover:scale-[1.25] transition-transform duration-700"
                />
              </div>
            ) : (
              <div className="w-full aspect-[16/10] overflow-hidden rounded-xl border border-slate-200 bg-white">
                <Image
                  src={item.src}
                  alt={`${item.name} - Maruti Steel Alloys`}
                  width={640}
                  height={400}
                  className="w-full h-full object-cover rounded hover:scale-110 transition-transform duration-700"
                />
              </div>
            )}
            <h3 className="mt-3 font-display font-semibold text-[0.95rem] md:text-[1rem] text-slate-800">{item.name}</h3>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default CatalogGallery;
