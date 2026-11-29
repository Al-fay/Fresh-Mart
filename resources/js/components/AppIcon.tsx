import {
  Apple,
  Beef,
  Coffee,
  CookingPot,
  Croissant,
  Egg,
  Fish,
  Leaf,
  Milk,
  Package,
  Store,
} from 'lucide-react';

interface AppIconProps {
  name: string;
  className?: string;
}

export function AppIcon({ name, className = 'w-5 h-5' }: AppIconProps) {
  switch (name) {
    case 'nutrition':
      return <Apple className={className} />;
    case 'kebab_dining':
      return <Beef className={className} />;
    case 'phishing':
      return <Fish className={className} />;
    case 'kitchen':
      return <Package className={className} />;
    case 'egg':
      return <Egg className={className} />;
    case 'bakery_dining':
      return <Croissant className={className} />;
    case 'soup_kitchen':
      return <CookingPot className={className} />;
    case 'local_cafe':
      return <Coffee className={className} />;
    case 'local_drink':
      return <Milk className={className} />;
    case 'storefront':
      return <Store className={className} />;
    case 'eco':
    default:
      return <Leaf className={className} />;
  }
}
