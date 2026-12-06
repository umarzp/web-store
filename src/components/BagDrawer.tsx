import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { buildWhatsAppUrl, type ProductItem } from '../data/helixData';

export interface BagEntry {
  product: ProductItem;
  quantity: number;
}

interface BagDrawerProps {
  open: boolean;
  onClose: () => void;
  entries: BagEntry[];
  onUpdateQty: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
  onClear: () => void;
}

export function BagDrawer({
  open,
  onClose,
  entries,
  onUpdateQty,
  onRemove,
  onClear,
}: BagDrawerProps) {
  if (!open) return null;

  const subtotal = entries.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);
  const formattedSubtotal = `₹${subtotal.toLocaleString('en-IN')}`;

  const orderLines = entries
    .map(
      (entry) =>
        `• ${entry.product.name} × ${entry.quantity} — ₹${(
          entry.product.price * entry.quantity
        ).toLocaleString('en-IN')}`
    )
    .join('\n');

  const whatsappCheckoutHref = buildWhatsAppUrl(
    `Hi Helix Nova, I would like to order:\n${orderLines}\n\nTotal: ${formattedSubtotal}`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Order bag"
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-[#c8a15a]/30 bg-[#0f1512] text-[#f3ecdc] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#c8a15a]/25 px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#c8a15a]" />
            <h3 className="font-display text-2xl font-medium">Your bag</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="grid h-10 w-10 place-items-center border border-[#c8a15a]/30 text-[#a9b3a8] transition-colors hover:border-[#c8a15a] hover:text-[#f3ecdc]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {entries.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-display text-2xl text-[#f3ecdc]">Your bag is empty</p>
              <p className="mt-2 max-w-[260px] text-sm text-[#a9b3a8]">
                Add cases, tempered glass, chargers, or audio essentials to place a WhatsApp order.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#c8a15a]/20">
              {entries.map(({ product, quantity }) => (
                <li key={product.id} className="flex items-start justify-between gap-4 py-4">
                  <div className="min-w-0">
                    <p className="text-xs tracking-[0.14em] text-[#a9b3a8] uppercase">
                      {product.category}
                    </p>
                    <h4 className="mt-0.5 font-display text-xl text-[#f3ecdc]">{product.name}</h4>
                    <p className="mt-1 text-sm text-[#c8a15a] tabular-nums">
                      ₹{(product.price * quantity).toLocaleString('en-IN')}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex items-center border border-[#c8a15a]/35 bg-[#16201b]">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, -1)}
                        aria-label={`Decrease ${product.name} quantity`}
                        className="grid h-9 w-9 place-items-center text-[#f3ecdc] hover:bg-[#c8a15a]/20"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-medium tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, 1)}
                        aria-label={`Increase ${product.name} quantity`}
                        className="grid h-9 w-9 place-items-center text-[#f3ecdc] hover:bg-[#c8a15a]/20"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemove(product.id)}
                      aria-label={`Remove ${product.name}`}
                      className="grid h-9 w-9 place-items-center text-[#a9b3a8] transition-colors hover:text-[#f3ecdc]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {entries.length > 0 && (
          <div className="border-t border-[#c8a15a]/25 bg-[#16201b] px-6 py-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs tracking-[0.18em] text-[#a9b3a8] uppercase">Subtotal</span>
              <span className="font-display text-2xl font-medium text-[#c8a15a] tabular-nums">
                {formattedSubtotal}
              </span>
            </div>
            <div className="flex flex-col gap-2.5">
              <a
                href={whatsappCheckoutHref}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-[#c8a15a] py-3.5 text-center text-xs font-medium tracking-[0.2em] text-[#1b1608] uppercase transition-colors hover:bg-[#d8b46f]"
              >
                Order bag on WhatsApp
              </a>
              <button
                type="button"
                onClick={onClear}
                className="w-full border border-[#c8a15a]/30 py-2.5 text-xs tracking-[0.16em] text-[#a9b3a8] uppercase transition-colors hover:border-[#c8a15a] hover:text-[#f3ecdc]"
              >
                Clear bag
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
