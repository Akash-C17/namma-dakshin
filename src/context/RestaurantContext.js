import React, { createContext, useContext, useEffect, useState } from "react";
import dummyData from "../utils/dummyData";

const RestaurantContext = createContext(null);

const STORAGE_KEY = "namma_dakshin_state_v1";

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function RestaurantProvider({ children }) {
  const saved = loadSavedState();

  const [cart, setCart] = useState(saved?.cart ?? dummyData.initialCartData);
  const [favorites, setFavorites] = useState(saved?.favorites ?? [1, 8, 15, 16]);
  const [orders, setOrders] = useState(saved?.orders ?? dummyData.initialOrdersData);
  const [reservations, setReservations] = useState(
    saved?.reservations ?? dummyData.initialReservationsData
  );
  const [user, setUser] = useState(saved?.user ?? dummyData.userProfile);
  const [selectedBranch, setSelectedBranch] = useState(
    saved?.selectedBranch ?? dummyData.branchesData[0]
  );
  const [walletTransactions, setWalletTransactions] = useState(
    saved?.walletTransactions ?? [
      { id: "TX-101", title: "Order #DK-4988", date: "14 May 2026", amount: -680, type: "debit" },
      { id: "TX-102", title: "Dakshin Club Top-Up", date: "10 May 2026", amount: 2000, type: "credit" },
      { id: "TX-103", title: "Welcome Spice Bonus", date: "02 May 2026", amount: 500, type: "credit" },
    ]
  );
  const [promoApplied, setPromoApplied] = useState(false);
  const [diningMode, setDiningMode] = useState("Delivery");
  const [mobileCartOpen, setMobileCartOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          cart,
          favorites,
          orders,
          reservations,
          user,
          selectedBranch,
          walletTransactions,
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [cart, favorites, orders, reservations, user, selectedBranch, walletTransactions]);

  const showToast = (message, tone = "success") => {
    setToast({ message, tone, id: Date.now() });
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(timer);
  }, [toast]);

  const addToCart = (foodItem, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.food_id === foodItem.id);
      if (existing) {
        return prev.map((item) =>
          item.food_id === foodItem.id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [
        ...prev,
        {
          food_id: foodItem.id,
          name: foodItem.name,
          region: foodItem.region,
          price: foodItem.price,
          food_image: foodItem.food_image,
          quantity: qty,
          isVeg: foodItem.isVeg,
        },
      ];
    });
    showToast(`Added ${foodItem.name} to your tray`);
  };

  const updateCartQuantity = (foodId, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.food_id === foodId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (foodId) => {
    setCart((prev) => prev.filter((item) => item.food_id !== foodId));
  };

  const toggleFavorite = (foodId, foodName) => {
    setFavorites((prev) => {
      const exists = prev.includes(foodId);
      const next = exists ? prev.filter((id) => id !== foodId) : [...prev, foodId];
      showToast(
        exists ? `Removed ${foodName} from favorites` : `Saved ${foodName} to favorites`,
        exists ? "info" : "success"
      );
      return next;
    });
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount =
    promoApplied && subtotal >= dummyData.restaurantInfo.freeDeliveryThreshold
      ? Math.round(subtotal * dummyData.restaurantInfo.promoDiscountRate)
      : 0;
  const deliveryFee =
    diningMode === "Delivery" && subtotal > 0 && subtotal < dummyData.restaurantInfo.freeDeliveryThreshold
      ? dummyData.restaurantInfo.deliveryFee
      : 0;
  const gst = Math.round((subtotal - discount) * dummyData.restaurantInfo.gstRate);
  const grandTotal = Math.max(0, subtotal - discount + deliveryFee + gst);

  const applyPromoCode = (code) => {
    const clean = code.trim().toUpperCase();
    if (clean === dummyData.restaurantInfo.promoCode) {
      if (subtotal < dummyData.restaurantInfo.freeDeliveryThreshold) {
        showToast(
          `Add ₹${dummyData.restaurantInfo.freeDeliveryThreshold - subtotal} more to unlock ${clean}`,
          "info"
        );
        return false;
      }
      setPromoApplied(true);
      showToast(`${clean} applied — 15% off!`);
      return true;
    }
    showToast("Invalid code. Try DAKSHIN15", "error");
    return false;
  };

  const placeOrder = () => {
    if (cart.length === 0) {
      showToast("Your order tray is empty", "info");
      return null;
    }

    const newOrder = {
      id: `DK-${Math.floor(5100 + Math.random() * 899)}`,
      date: "Just now",
      branch: `${selectedBranch.city} — ${selectedBranch.area}`,
      mode: diningMode,
      status: "Preparing in Kitchen",
      total: grandTotal,
      items: cart.map((item) => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price,
      })),
    };

    setOrders((prev) => [newOrder, ...prev]);

    const currentBalance = user.cards[0]?.balance ?? 0;
    const nextBalance = Math.max(0, currentBalance - grandTotal);
    const earnedPoints = Math.round(grandTotal / 20);
    setUser((prev) => ({
      ...prev,
      cards: prev.cards.map((card, idx) =>
        idx === 0
          ? { ...card, balance: nextBalance, points: (card.points ?? 0) + earnedPoints }
          : card
      ),
    }));
    setWalletTransactions((prev) => [
      {
        id: `TX-${Math.floor(200 + Math.random() * 799)}`,
        title: `Order #${newOrder.id}`,
        date: "Today",
        amount: -grandTotal,
        type: "debit",
      },
      ...prev,
    ]);

    setCart([]);
    setPromoApplied(false);
    setMobileCartOpen(false);
    showToast(`Order #${newOrder.id} sent to our kitchen!`);
    return newOrder;
  };

  const topUpWallet = (amount) => {
    setUser((prev) => ({
      ...prev,
      cards: prev.cards.map((card, idx) =>
        idx === 0 ? { ...card, balance: card.balance + amount } : card
      ),
    }));
    setWalletTransactions((prev) => [
      {
        id: `TX-${Math.floor(200 + Math.random() * 799)}`,
        title: "Dakshin Pay Top-Up",
        date: "Today",
        amount,
        type: "credit",
      },
      ...prev,
    ]);
    showToast(`Added ₹${amount} to Dakshin Pay`);
  };

  const addReservation = (booking) => {
    const record = {
      id: `RES-${Math.floor(300 + Math.random() * 699)}`,
      ...booking,
      status: "Confirmed",
    };
    setReservations((prev) => [record, ...prev]);
    showToast(`Table reserved at ${booking.branch}!`);
    return record;
  };

  const toggleAuth = (nameInput) => {
    setUser((prev) => ({
      ...prev,
      authenticated: !prev.authenticated,
      first_name: nameInput?.trim() || prev.first_name,
    }));
  };

  const updateUserProfile = (updates) => {
    setUser((prev) => ({ ...prev, ...updates }));
    showToast("Preferences updated");
  };

  return (
    <RestaurantContext.Provider
      value={{
        cart,
        favorites,
        orders,
        reservations,
        user,
        selectedBranch,
        setSelectedBranch,
        walletTransactions,
        promoApplied,
        setPromoApplied,
        diningMode,
        setDiningMode,
        mobileCartOpen,
        setMobileCartOpen,
        toast,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        toggleFavorite,
        applyPromoCode,
        placeOrder,
        topUpWallet,
        addReservation,
        toggleAuth,
        updateUserProfile,
        totals: {
          itemCount: cart.reduce((sum, item) => sum + item.quantity, 0),
          subtotal,
          discount,
          deliveryFee,
          gst,
          grandTotal,
        },
      }}
    >
      {children}
    </RestaurantContext.Provider>
  );
}

export function useRestaurant() {
  const ctx = useContext(RestaurantContext);
  if (!ctx) {
    throw new Error("useRestaurant must be used inside RestaurantProvider");
  }
  return ctx;
}
