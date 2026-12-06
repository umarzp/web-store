import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroShowcase } from './components/HeroShowcase';
import { CraftSection } from './components/CraftSection';
import { CollectionSection } from './components/CollectionSection';
import { RepairSection } from './components/RepairSection';
import { Footer } from './components/Footer';
import { BagDrawer, type BagEntry } from './components/BagDrawer';
import type { ProductItem } from './data/helixData';

export default function App() {
  const [bagEntries, setBagEntries] = useState<BagEntry[]>([]);
  const [bagOpen, setBagOpen] = useState(false);

  const totalBagCount = bagEntries.reduce((sum, entry) => sum + entry.quantity, 0);

  const handleAddToBag = (product: ProductItem) => {
    setBagEntries((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setBagEntries((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemove = (productId: string) => {
    setBagEntries((prev) => prev.filter((item) => item.product.id !== productId));
  };

  return (
    <div className="min-h-screen bg-[#0f1512] text-[#f3ecdc]">
      <Navbar />
      <main>
        <HeroShowcase />
        <CraftSection />
        <CollectionSection
          onAddToBag={handleAddToBag}
          onOpenBag={() => setBagOpen(true)}
          bagCount={totalBagCount}
        />
        <RepairSection />
      </main>
      <Footer />
      <BagDrawer
        open={bagOpen}
        onClose={() => setBagOpen(false)}
        entries={bagEntries}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onClear={() => setBagEntries([])}
      />
    </div>
  );
}
