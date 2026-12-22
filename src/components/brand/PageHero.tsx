import { ReactNode } from "react";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
}

/**
 * Encabezado de páginas internas (PageHeader del design system PROKAR, tema Grafito):
 * etiqueta técnica, titular `display`, entrada y la foto del producto en disco con anillo de latón.
 */
export const PageHero = ({ eyebrow, title, description, image, imageAlt = "", children }: PageHeroProps) => (
  <section className="surface-dark">
    <div className="container mx-auto grid items-center gap-12 px-6 pb-14 pt-28 md:px-8 md:pb-16 md:pt-36 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <p className="eyebrow text-brass-light">{eyebrow}</p>
        <h1
          className="mt-6 font-display text-[2.5rem] font-bold leading-[0.98] md:text-[3.5rem]"
          style={{ fontStretch: "112%", letterSpacing: "-0.01em" }}
        >
          {title}
        </h1>
        <p className="mt-6 max-w-[46ch] text-lg leading-7 text-graphite-muted">{description}</p>
        {children}
      </div>
      {image && (
        <div className="relative mx-auto hidden aspect-square w-full max-w-[360px] lg:col-span-5 lg:mr-0 lg:block">
          <div className="absolute inset-[3%] overflow-hidden rounded-full bg-graphite-2 shadow-[inset_0_0_0_1px_hsl(var(--brass)),0_0_0_10px_hsl(var(--graphite)),0_0_0_11px_hsl(var(--graphite-rule))]">
            <img src={image} alt={imageAlt} className="h-full w-full object-cover" />
          </div>
        </div>
      )}
    </div>
  </section>
);
