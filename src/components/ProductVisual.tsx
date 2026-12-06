import {
  BatteryCharging,
  Cable,
  Headphones,
  Shield,
  ShieldCheck,
  Smartphone,
  WalletCards,
  Zap,
} from 'lucide-react';
import type { ProductVisualKind } from '../data/helixData';

interface ProductVisualProps {
  kind: ProductVisualKind;
}

export function ProductVisual({ kind }: ProductVisualProps) {
  const iconClass = 'h-11 w-11 stroke-[1.35] text-[#f3ecdc] transition-transform duration-300 group-hover:scale-105';

  const renderIcon = () => {
    switch (kind) {
      case 'case-pro':
        return <Smartphone className={iconClass} />;
      case 'glass-pro':
        return <ShieldCheck className={iconClass} />;
      case 'case-shield':
        return <Shield className={iconClass} />;
      case 'folio':
        return <WalletCards className={iconClass} />;
      case 'glass-9h':
        return <ShieldCheck className={iconClass} />;
      case 'privacy-guard':
        return <Shield className={iconClass} />;
      case 'charger-65w':
        return <Zap className={iconClass} />;
      case 'cable':
        return <Cable className={iconClass} />;
      case 'buds':
        return <Headphones className={iconClass} />;
      case 'powerbank':
        return <BatteryCharging className={iconClass} />;
    }
  };

  return (
    <div
      className="relative mb-4 grid h-[160px] w-full place-items-center overflow-hidden rounded-xl border border-[#c8a15a]/20"
      style={{
        background: 'radial-gradient(circle at 30% 20%, #3d5a4a 0%, #18251e 55%, #111814 100%)',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-lg border border-[#c8a15a]/15"
      />
      {renderIcon()}
    </div>
  );
}
