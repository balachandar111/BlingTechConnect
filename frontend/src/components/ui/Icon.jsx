import {
  Shield, ShieldCheck, PackageCheck, HeartHandshake, BarChart3, ClipboardCheck,
  ShoppingCart, ShoppingBag, Bot, Warehouse, AppWindow, Gift, Coffee, Wine,
  Smartphone, Brush, Pill, Store, Truck, GraduationCap, Megaphone, Building,
  Building2, Leaf, Car, Dumbbell, Shirt, Share2, Sparkles, SearchCheck, Compass,
  Zap, Database, Cloud, Wrench, Package,
  Boxes, Tags, LineChart, Rocket, TrendingUp, Layers, Puzzle, Users,
} from "lucide-react";

// Explicit map keeps the bundle small (no `import * as Lucide`).
// To use a new icon name in data files, import it above and add it here.
const ICONS = {
  Shield, ShieldCheck, PackageCheck, HeartHandshake, BarChart3, ClipboardCheck,
  ShoppingCart, ShoppingBag, Bot, Warehouse, AppWindow, Gift, Coffee, Wine,
  Smartphone, Brush, Pill, Store, Truck, GraduationCap, Megaphone, Building,
  Building2, Leaf, Car, Dumbbell, Shirt, Share2, Sparkles, SearchCheck, Compass,
  Zap, Database, Cloud, Wrench, Package,
  Boxes, Tags, LineChart, Rocket, TrendingUp, Layers, Puzzle, Users,
};

export default function Icon({ name, fallback = "Sparkles", ...props }) {
  const C = ICONS[name] || ICONS[fallback] || Sparkles;
  return <C {...props} />;
}
