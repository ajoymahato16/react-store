import {
  createContext,
  useContext,
  useMemo,
  useState,
  ReactNode,
} from "react";

/* -----------------------------------
   Types
----------------------------------- */

export interface CheckoutItem {
  id: number;
  title: string;
  price: number;
  quantity: number;
  thumbnail: string;
  description?: string;
  category?: string;
}

interface CheckoutState {
  type: "cart" | "buyNow" | null;
  items: CheckoutItem[];
  coupon: string | null;
}

interface CheckoutContextType {
  checkout: CheckoutState;

  items: CheckoutItem[];
  type: "cart" | "buyNow" | null;

  subtotal: number;
  shipping: number;
  tax: number;
  total: number;

  buyNow: (product: CheckoutItem) => void;
  checkoutCart: (cart: CheckoutItem[]) => void;
  clearCheckout: () => void;
  removeItem: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
}

/* -----------------------------------
   Context
----------------------------------- */

const CheckoutContext = createContext<CheckoutContextType | null>(null);

/* -----------------------------------
   Provider
----------------------------------- */

interface CheckoutProviderProps {
  children: ReactNode;
}

export const CheckoutProvider = ({
  children,
}: CheckoutProviderProps) => {
  const [checkout, setCheckout] = useState<CheckoutState>({
    type: null,
    items: [],
    coupon: null,
  });

  /* -----------------------------------
     Buy Now
  ----------------------------------- */

  const buyNow = (product: CheckoutItem) => {
    setCheckout({
      type: "buyNow",
      items: [
        {
          ...product,
          quantity: 1,
        },
      ],
      coupon: null,
    });
  };

  /* -----------------------------------
     Checkout Cart
  ----------------------------------- */

  const checkoutCart = (cart: CheckoutItem[]) => {
    setCheckout({
      type: "cart",
      items: [...cart],
      coupon: null,
    });
  };

  /* -----------------------------------
     Clear Checkout
  ----------------------------------- */

  const clearCheckout = () => {
    setCheckout({
      type: null,
      items: [],
      coupon: null,
    });
  };

  /* -----------------------------------
     Remove Item
  ----------------------------------- */

  const removeItem = (id: number) => {
    setCheckout((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== id),
    }));
  };

  /* -----------------------------------
     Update Quantity
  ----------------------------------- */

  const updateQuantity = (id: number, quantity: number) => {
    setCheckout((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity,
            }
          : item
      ),
    }));
  };

  /* -----------------------------------
     Totals
  ----------------------------------- */

  const subtotal = useMemo(() => {
    return checkout.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }, [checkout.items]);

  const tax = useMemo(() => subtotal * 0.18, [subtotal]);

  const shipping = useMemo(() => {
    return subtotal > 500 ? 0 : 50;
  }, [subtotal]);

  const total = useMemo(() => {
    return subtotal + tax + shipping;
  }, [subtotal, tax, shipping]);

  /* -----------------------------------
     Context Value
  ----------------------------------- */

  const value: CheckoutContextType = {
    checkout,

    items: checkout.items,
    type: checkout.type,

    subtotal,
    shipping,
    tax,
    total,

    buyNow,
    checkoutCart,
    clearCheckout,
    removeItem,
    updateQuantity,
  };

  return (
    <CheckoutContext.Provider value={value}>
      {children}
    </CheckoutContext.Provider>
  );
};

/* -----------------------------------
   Custom Hook
----------------------------------- */

export const useCheckout = (): CheckoutContextType => {
  const context = useContext(CheckoutContext);

  if (!context) {
    throw new Error(
      "useCheckout must be used within a CheckoutProvider"
    );
  }

  return context;
};