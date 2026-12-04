"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { VEHICLE_GALLERIES, resolveVehicleImages } from "@/lib/vehicle-images";

/** Refresh images on cars restored from localStorage (older saves may hold outdated photo URLs). */
function normalizeCars(raw: unknown): CarSummary[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((c): c is CarSummary => !!c && typeof c === "object" && typeof (c as CarSummary).id === "number")
    .map((c) => ({
      ...c,
      images: VEHICLE_GALLERIES[c.slug] ?? resolveVehicleImages(c)
    }));
}

export interface CarSummary {
  id: number;
  slug: string;
  title: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  transmission: string;
  fuelType: string;
  bodyType: string;
  condition: string;
  availability: string;
  engine: string;
  exteriorColor: string;
  interiorColor: string;
  images: string[];
  monthlyPayment?: number | null;
}

interface ShowroomContextType {
  wishlist: CarSummary[];
  toggleWishlist: (car: CarSummary) => void;
  isInWishlist: (carId: number) => boolean;
  clearWishlist: () => void;

  compareList: CarSummary[];
  toggleCompare: (car: CarSummary) => boolean; // returns false if max reached
  isInCompare: (carId: number) => boolean;
  removeFromCompare: (carId: number) => void;
  clearCompare: () => void;

  // Modals
  isViewingModalOpen: boolean;
  selectedViewingCar: CarSummary | null;
  openViewingModal: (car?: CarSummary | null) => void;
  closeViewingModal: () => void;

  isFinderModalOpen: boolean;
  openFinderModal: () => void;
  closeFinderModal: () => void;

  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;

  // Recently viewed
  recentlyViewed: CarSummary[];
  addRecentlyViewed: (car: CarSummary) => void;
}

const ShowroomContext = createContext<ShowroomContextType | undefined>(undefined);

export function ShowroomProvider({ children }: { children: React.ReactNode }) {
  const [wishlist, setWishlist] = useState<CarSummary[]>([]);
  const [compareList, setCompareList] = useState<CarSummary[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<CarSummary[]>([]);

  const [isViewingModalOpen, setIsViewingModalOpen] = useState(false);
  const [selectedViewingCar, setSelectedViewingCar] = useState<CarSummary | null>(null);

  const [isFinderModalOpen, setIsFinderModalOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Hydrate from localStorage on client
  useEffect(() => {
    try {
      const savedWish = localStorage.getItem("vlm_wishlist");
      if (savedWish) setWishlist(normalizeCars(JSON.parse(savedWish)));

      const savedComp = localStorage.getItem("vlm_compare");
      if (savedComp) setCompareList(normalizeCars(JSON.parse(savedComp)));

      const savedRecent = localStorage.getItem("vlm_recent");
      if (savedRecent) setRecentlyViewed(normalizeCars(JSON.parse(savedRecent)));
    } catch (e) {
      console.warn("Storage access failed", e);
    }
  }, []);

  const toggleWishlist = (car: CarSummary) => {
    setWishlist((prev) => {
      const exists = prev.some((c) => c.id === car.id);
      const updated = exists ? prev.filter((c) => c.id !== car.id) : [...prev, car];
      try {
        localStorage.setItem("vlm_wishlist", JSON.stringify(updated));
      } catch (e) {
        console.warn(e);
      }
      return updated;
    });
  };

  const isInWishlist = (carId: number) => {
    return wishlist.some((c) => c.id === carId);
  };

  const clearWishlist = () => {
    setWishlist([]);
    localStorage.removeItem("vlm_wishlist");
  };

  const toggleCompare = (car: CarSummary): boolean => {
    const exists = compareList.some((c) => c.id === car.id);
    if (exists) {
      const updated = compareList.filter((c) => c.id !== car.id);
      setCompareList(updated);
      localStorage.setItem("vlm_compare", JSON.stringify(updated));
      return true;
    }

    if (compareList.length >= 3) {
      alert("You can compare up to 3 vehicles simultaneously. Please remove a vehicle to add this one.");
      return false;
    }

    const updated = [...compareList, car];
    setCompareList(updated);
    localStorage.setItem("vlm_compare", JSON.stringify(updated));
    return true;
  };

  const isInCompare = (carId: number) => {
    return compareList.some((c) => c.id === carId);
  };

  const removeFromCompare = (carId: number) => {
    const updated = compareList.filter((c) => c.id !== carId);
    setCompareList(updated);
    localStorage.setItem("vlm_compare", JSON.stringify(updated));
  };

  const clearCompare = () => {
    setCompareList([]);
    localStorage.removeItem("vlm_compare");
  };

  const addRecentlyViewed = (car: CarSummary) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((c) => c.id !== car.id);
      const updated = [car, ...filtered].slice(0, 6);
      try {
        localStorage.setItem("vlm_recent", JSON.stringify(updated));
      } catch (e) {
        console.warn(e);
      }
      return updated;
    });
  };

  const openViewingModal = (car?: CarSummary | null) => {
    setSelectedViewingCar(car || null);
    setIsViewingModalOpen(true);
  };

  const closeViewingModal = () => {
    setIsViewingModalOpen(false);
    setSelectedViewingCar(null);
  };

  const openFinderModal = () => setIsFinderModalOpen(true);
  const closeFinderModal = () => setIsFinderModalOpen(false);

  const openSearch = () => setIsSearchOpen(true);
  const closeSearch = () => setIsSearchOpen(false);

  return (
    <ShowroomContext.Provider
      value={{
        wishlist,
        toggleWishlist,
        isInWishlist,
        clearWishlist,
        compareList,
        toggleCompare,
        isInCompare,
        removeFromCompare,
        clearCompare,
        isViewingModalOpen,
        selectedViewingCar,
        openViewingModal,
        closeViewingModal,
        isFinderModalOpen,
        openFinderModal,
        closeFinderModal,
        isSearchOpen,
        openSearch,
        closeSearch,
        recentlyViewed,
        addRecentlyViewed
      }}
    >
      {children}
    </ShowroomContext.Provider>
  );
}

export function useShowroom() {
  const context = useContext(ShowroomContext);
  if (!context) {
    throw new Error("useShowroom must be used within a ShowroomProvider");
  }
  return context;
}
