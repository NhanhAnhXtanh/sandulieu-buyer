import { createContext, useContext, useState, ReactNode } from "react";
import { ServiceData } from "@/data/services";

export interface CartItem {
  serviceId: string;
  name: string;
  provider: string;
  category: string;
  categoryColor: string;
  price: string;
  priceUnit: string;
  priceType: "fixed" | "per_call";
  priceNumeric: number;
  free?: boolean;
  formats: string[];
}

interface CartContextType {
  items: CartItem[];
  addItem: (svc: ServiceData) => void;
  removeItem: (serviceId: string) => void;
  clearAll: () => void;
  isInCart: (serviceId: string) => boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const parsePrice = (svc: ServiceData): number => {
  if (svc.free) return 0;
  const num = svc.price.replace(/[^\d]/g, "");
  return parseInt(num) || 0;
};

const svcToCartItem = (svc: ServiceData): CartItem => ({
  serviceId: svc.id,
  name: svc.name,
  provider: svc.provider,
  category: svc.category,
  categoryColor: svc.categoryColor,
  price: svc.price,
  priceUnit: svc.priceUnit,
  priceType: svc.priceType,
  priceNumeric: parsePrice(svc),
  free: svc.free,
  formats: svc.formats,
});

// Default items
import { services } from "@/data/services";
const defaultItems: CartItem[] = [
  svcToCartItem(services[0]),
  svcToCartItem(services[1]),
  svcToCartItem(services[2]),
];

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>(defaultItems);

  const addItem = (svc: ServiceData) => {
    if (items.some((i) => i.serviceId === svc.id)) return;
    setItems((prev) => [...prev, svcToCartItem(svc)]);
  };

  const removeItem = (serviceId: string) => {
    setItems((prev) => prev.filter((i) => i.serviceId !== serviceId));
  };

  const clearAll = () => setItems([]);

  const isInCart = (serviceId: string) => items.some((i) => i.serviceId === serviceId);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, clearAll, isInCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};
