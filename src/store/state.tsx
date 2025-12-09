import { create } from "zustand";
import type { Product } from "../data/productsCatalog";

type ProductInCart = { id: number; qty: number }

type State = {
    cart: ProductInCart[]
    products: Product[]
    tx: { status: 'idle' | 'pending' | 'success' | 'error'; hash?: string; err?: string }
    addToCart: (p: Product) => void
    clearCart: () => void
    setTx: (t: Partial<State['tx']>) => void
    setProducts: (ps: Product[]) => void
}

export const useAppStore = create<State>((set) => ({
    cart: [],
    products: [],
    tx: { status: 'idle' },
    addToCart: (p) => set(state => {
        const found = state.cart.find(c => c.id === p.id)
        if (found) found.qty++
        else state.cart.push({ id: p.id, qty: 1 })
        return { cart: [...state.cart] }
    }),
    clearCart: () => set({ cart: [] }),
    setTx: (t) => set(state => ({ tx: { ...state.tx, ...t } })),
    setProducts: (ps) => set({ products: ps }),
}))