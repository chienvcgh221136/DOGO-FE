import {
  createContext, useContext, useReducer, useEffect,
  ReactNode, Dispatch,
} from 'react';
import { v4 as uuidv4 } from 'uuid';
import { cartApi } from '../services/api';
import type { Cart, CartItem } from '../types';

// ── State & Actions ──────────────────────────────

interface CartState {
  cart: Cart;
  loading: boolean;
  error: string | null;
}

type CartAction =
  | { type: 'SET_CART'; payload: Cart }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string };

const initialState: CartState = {
  cart: { items: [] },
  loading: false,
  error: null,
};

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'SET_CART':    return { ...state, cart: action.payload, loading: false };
    case 'SET_LOADING': return { ...state, loading: action.payload };
    case 'SET_ERROR':   return { ...state, error: action.payload, loading: false };
    default:            return state;
  }
}

// ── Context ──────────────────────────────────────

interface CartContextValue extends CartState {
  itemCount: number;
  addToCart: (productId: string, variantSku: string, quantity?: number) => Promise<void>;
  updateItem: (itemId: string, quantity: number) => Promise<void>;
  removeItem: (itemId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  fetchCart: () => Promise<void>;
}

const CartContext = createContext<CartContextValue | null>(null);

// ── Provider ──────────────────────────────────────

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  useEffect(() => {
    // Đảm bảo luôn có sessionId
    if (!localStorage.getItem('sessionId')) {
      localStorage.setItem('sessionId', uuidv4());
    }
    fetchCart();
  }, []);

  const fetchCart = async (): Promise<void> => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      const res = await cartApi.get();
      dispatch({ type: 'SET_CART', payload: res.data.data ?? { items: [] } });
    } catch {
      dispatch({ type: 'SET_CART', payload: { items: [] } });
    }
  };

  const addToCart = async (productId: string, variantSku: string, quantity = 1): Promise<void> => {
    const res = await cartApi.add({ productId, variantSku, quantity });
    dispatch({ type: 'SET_CART', payload: res.data.data });
  };

  const updateItem = async (itemId: string, quantity: number): Promise<void> => {
    const res = await cartApi.update({ itemId, quantity });
    dispatch({ type: 'SET_CART', payload: res.data.data });
  };

  const removeItem = async (itemId: string): Promise<void> => {
    const res = await cartApi.remove(itemId);
    dispatch({ type: 'SET_CART', payload: res.data.data });
  };

  const clearCart = async (): Promise<void> => {
    await cartApi.clear();
    dispatch({ type: 'SET_CART', payload: { items: [] } });
  };

  const itemCount = state.cart.items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider
      value={{ ...state, itemCount, addToCart, updateItem, removeItem, clearCart, fetchCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

// ── Hook ──────────────────────────────────────────

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart phải được dùng trong CartProvider');
  return ctx;
}
