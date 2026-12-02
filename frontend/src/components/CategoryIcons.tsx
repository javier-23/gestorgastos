import { Utensils, House, ShoppingCart, Car, Heart, Gamepad2, Briefcase, Gift, Tag } from 'lucide-react'
import type { ComponentType } from 'react'

const ICONOS: Record<string, ComponentType<{ size?: number }>> = {
  utensils: Utensils,
  home: House,
  'shopping-cart': ShoppingCart,
  car: Car,
  heart: Heart,
  gamepad: Gamepad2,
  briefcase: Briefcase,
  gift: Gift
}

export function CategoryIcon({ name, size = 14 }: { name: string | null; size?: number }) {
  const Icono = (name && ICONOS[name]) || Tag
  return <Icono size={size} />
}