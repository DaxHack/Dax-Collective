import { useState } from 'react';
import { motion } from 'framer-motion';
import { SHOP_LIVE, YHWH_TEE, liveProductUrl } from '../config/shop';

const serif = { fontFamily: '"Cormorant Garamond", "Playfair Display", Georgia, serif' };

const VIEWS = [
  { key: 'modelFadedCream', label: 'Worn — Faded Cream', alt: "Model wearing the YHWH Washed Tee in Faded Cream" },
  { key: 'backFadedCream', label: 'Back — Faded Cream', alt: "Back of the YHWH Washed Tee in Faded Cream, showing YHWH with Exodus 3:14" },
  { key: 'frontFadedCream', label: 'Front — Faded Cream', alt: "Front of the YHWH Washed Tee in Faded Cream, showing the God's Vessel mark on the left chest" },
  { key: 'backFadedBlack', label: 'Back — Faded Black', alt: "Back of the YHWH Washed Tee in Faded Black, showing YHWH with Exodus 3:14" },
  { key: 'frontFadedBlack', label: 'Front — Faded Black', alt: "Front of the YHWH Washed Tee in Faded Black, showing the God's Vessel mark on the left chest" },
  { key: 'modelFadedBlack', label: 'Worn — Faded Black', alt: "Model wearing the YHWH Washed Tee in Faded Black" },
];

/**
 * The flagship product block for the Names of God collection.
 *
 * While SHOP_LIVE is false this shows the real approved photography with an
 * honest "opening soon" call to action that points at the waitlist. It never
 * presents the tee as purchasable, and it never invents an availability date.
 */
export default function YhwhFeature() {
  const [active, setActive] = useState(VIEWS[0].key);
  const shopUrl = liveProductUrl();
  const current = VIEWS.find((v) => v.key === active) ?? VIEWS[0];

  return (
    <section id="yhwh-tee" className="border-b border-stone-200 bg-[#F5F1E8]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-24 lg:grid-cols-2 lg:gap-16 lg:px-12">
        {/* Gallery */}
        <div>
          <div className="relative aspect-square overflow-hidden bg-[#EDE8DA]">
            <img
              src={YHWH_TEE.images[current.key]}
              alt={current.alt}
              width={2048}
              height={2048}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-3 grid grid-cols-6 gap-2" role="group" aria-label="Product views">
            {VIEWS.map((v) => (
              <button
                key={v.key}
                type="button"
                onClick={() => setActive(v.key)}
                aria-label={v.label}
                aria-pressed={active === v.key}
                className={`relative aspect-square overflow-hidden border transition ${
                  active === v.key
                    ? 'border-[#8B6F3D] ring-1 ring-[#8B6F3D]'
                    : 'border-stone-300 hover:border-[#B8956A]'
                }`}
              >
                <img
                  src={YHWH_TEE.images[v.key]}
                  alt=""
                  width={256}
                  height={256}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Detail */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex flex-col justify-center"
        >
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8B6F3D]">
            {YHWH_TEE.collection} &bull; First Release
          </div>
          <h2 className="mt-4 text-5xl tracking-tight text-[#2C2A26] md:text-6xl" style={serif}>
            YHWH
          </h2>
          <p className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-stone-500">
            The covenant name &bull; {YHWH_TEE.scripture}
          </p>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-stone-600">
            The name set in large serif type across the back, with{' '}
            <em>I AM THAT I AM</em> and the Exodus 3:14 reference beneath it. The
            God&rsquo;s Vessel mark sits quietly on the left chest. Printed on a
            garment-dyed 6&nbsp;oz heavyweight cotton tee, so every shirt carries its
            own soft, faded finish.
          </p>

          <dl className="mt-8 grid max-w-md grid-cols-2 gap-x-8 gap-y-4 border-t border-stone-300 pt-6 text-sm">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone-500">Colour</dt>
              <dd className="mt-1 text-[#2C2A26]">{YHWH_TEE.colors.join(' / ')}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone-500">Sizes</dt>
              <dd className="mt-1 text-[#2C2A26]">{YHWH_TEE.sizes.join(' · ')}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone-500">Price</dt>
              <dd className="mt-1 text-[#2C2A26]">
                ${YHWH_TEE.priceFrom} &ndash; ${YHWH_TEE.priceTo}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone-500">Made to order</dt>
              <dd className="mt-1 text-[#2C2A26]">Prints in 2&ndash;7 business days</dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            {shopUrl ? (
              <a
                href={shopUrl}
                className="inline-flex items-center justify-center bg-[#2C2A26] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F1E8] transition hover:bg-[#8B6F3D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B6F3D] focus-visible:ring-offset-2"
              >
                Shop the YHWH Tee
              </a>
            ) : (
              <a
                href="#waitlist"
                className="inline-flex items-center justify-center bg-[#2C2A26] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F1E8] transition hover:bg-[#8B6F3D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B6F3D] focus-visible:ring-offset-2"
              >
                Opening soon &mdash; get notified
              </a>
            )}
            <span className="text-xs leading-relaxed text-stone-500">
              {shopUrl
                ? 'Ships from the God\u2019s Vessel store.'
                : 'Checkout is not open yet. Join the list and you\u2019ll hear first.'}
            </span>
          </div>
          {!SHOP_LIVE && (
            <p role="status" className="mt-3 text-[11px] text-stone-400">
              Photography shows the approved production mockups for this exact design.
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
