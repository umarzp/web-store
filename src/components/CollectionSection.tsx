import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Plus, Search, ShoppingBag } from 'lucide-react';
import {
  PRODUCTS,
  buildWhatsAppUrl,
  type ProductCategory,
  type ProductItem,
} from '../data/helixData';
import { ProductVisual } from './ProductVisual';

interface CollectionSectionProps {
  onAddToBag: (product: ProductItem) => void;
  onOpenBag: () => void;
  bagCount: number;
}

const CATEGORIES: Array<'All' | ProductCategory> = [
  'All',
  'Cases',
  'Screen guards',
  'Chargers',
  'Audio',
  'Power',
];

export function CollectionSection({
  onAddToBag,
  onOpenBag,
  bagCount,
}: CollectionSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | ProductCategory>('All');
  const [query, setQuery] = useState('');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCat = activeCategory === 'All' || product.category === activeCategory;
      const matchesQuery =
        q.length === 0 ||
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, query]);

  const handleAdd = (product: ProductItem) => {
    onAddToBag(product);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  return (
    <section
      id="shop"
      className="relative bg-[#0f1512] px-6 py-24 text-[#f3ecdc] md:px-[6vw]"
    >
      <div className="mx-auto w-full max-w-[1140px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-[11px] font-medium tracking-[0.35em] text-[#c8a15a] uppercase">
              Product collection
            </p>
            <h2
              className="font-display text-[clamp(2.35rem,5vw,4.25rem)] font-medium leading-[1.05]"
              style={{ textWrap: 'balance' }}
            >
              Choose your essentials
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="relative block">
              <span className="sr-only">Search essentials</span>
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#a9b3a8]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search accessories..."
                className="h-10 w-56 border border-[#c8a15a]/35 bg-[#16201b] pr-3 pl-9 text-sm text-[#f3ecdc] placeholder:text-[#a9b3a8]/70 focus:border-[#c8a15a] focus:outline-none"
              />
            </label>

            <button
              type="button"
              onClick={onOpenBag}
              className="inline-flex h-10 shrink-0 items-center gap-2 border border-[#c8a15a] bg-[#16201b] px-4 text-xs font-medium tracking-[0.16em] whitespace-nowrap text-[#c8a15a] uppercase transition-colors hover:bg-[#c8a15a] hover:text-[#1b1608]"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Bag</span>
              <span className="tabular-nums">({bagCount})</span>
            </button>
          </div>
        </div>

        {/* Category Filter Controls */}
        <div
          role="tablist"
          aria-label="Filter accessories by category"
          className="mt-7 mb-9 flex flex-wrap gap-2.5"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 rounded-full border px-4 py-2 text-xs font-medium tracking-[0.12em] whitespace-nowrap transition-colors duration-200 ${
                  isActive
                    ? 'border-[#c8a15a] bg-[#c8a15a] text-[#1b1608]'
                    : 'border-[#c8a15a]/40 bg-transparent text-[#a9b3a8] hover:border-[#c8a15a] hover:text-[#f3ecdc]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="border border-[#c8a15a]/25 bg-[#16201b] p-12 text-center">
            <p className="font-display text-2xl text-[#f3ecdc]">No matching items</p>
            <p className="mt-2 text-sm text-[#a9b3a8]">
              Try clearing your search or selecting another category.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setQuery('');
              }}
              className="mt-5 border border-[#c8a15a] px-5 py-2.5 text-xs tracking-[0.16em] text-[#c8a15a] uppercase transition-colors hover:bg-[#c8a15a] hover:text-[#1b1608]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product, index) => {
              const isAdded = recentlyAddedId === product.id;
              return (
                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.28) }}
                  className="group flex flex-col justify-between border border-[#c8a15a]/25 bg-[#16201b] p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#c8a15a]"
                >
                  <div>
                    <ProductVisual kind={product.visual} />
                    <p className="text-[11px] font-medium tracking-[0.16em] text-[#a9b3a8] uppercase">
                      {product.category}
                      {product.note ? ` · ${product.note}` : ''}
                    </p>
                    <h3 className="mt-1 font-display text-[22px] font-medium leading-snug text-[#f3ecdc]">
                      {product.name}
                    </h3>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#c8a15a]/15 pt-3.5">
                    <span className="text-[15px] font-medium text-[#c8a15a] tabular-nums">
                      {product.formattedPrice}
                    </span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleAdd(product)}
                        className="inline-flex h-8 items-center gap-1 border border-[#c8a15a]/45 px-2.5 text-[11px] font-medium tracking-[0.14em] text-[#f3ecdc] uppercase transition-colors hover:border-[#c8a15a] hover:bg-[#c8a15a] hover:text-[#1b1608]"
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" />
                            <span>Add</span>
                          </>
                        )}
                      </button>
                      <a
                        href={buildWhatsAppUrl(
                          `Hi, I want to order: ${product.name} (${product.formattedPrice})`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border-b border-[#c8a15a] pb-0.5 text-[11px] font-medium tracking-[0.16em] text-[#c8a15a] uppercase transition-opacity hover:opacity-80"
                      >
                        Order
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
