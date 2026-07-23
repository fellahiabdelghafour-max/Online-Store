"use client";

import { useQuery } from "convex/react";
import { useState } from "react";
import { api } from "../../convex/_generated/api";
import { Id } from "../../convex/_generated/dataModel";

export default function useBannerCard() {
  const [currentIndex, setCurrnentIndex] = useState<number>(1);
  const [transition, setTransition] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);
  const [open, setOpen] = useState({
    openCreate: false,
    openDelete: false,
    openEdite: false,
  });
  const Banners = useQuery(api.bannerCard.getBannerCards);
  const [BannerId, setBannerId] = useState<Id<"bannerCard">>();
  const bannerCount = Banners?.length ?? 0;
  function next() {
    console.log(bannerCount);
    if (isAnimating || bannerCount <= 1) return;
    setIsAnimating(true);
    if (!(currentIndex === bannerCount + 1)) {
      setCurrnentIndex((prev) => prev + 1);
    }
  }
  function prev() {
    if (isAnimating || bannerCount <= 1) return;
    setIsAnimating(true);
    if (!(currentIndex === 0)) {
      setCurrnentIndex((prev) => prev - 1);
    }
  }

  function handleTransitionEnd() {
    setIsAnimating(false);
    if (currentIndex === bannerCount + 1) {
      setTransition(false);
      setCurrnentIndex(1);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTransition(true);
        });
      });
    }

    if (currentIndex === 0) {
      setTransition(false);
      setCurrnentIndex(bannerCount);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTransition(true);
        });
      });
    }
  }
  return [
    prev,
    next,
    currentIndex,
    transition,
    handleTransitionEnd,
    open,
    setOpen,
    BannerId,
    setBannerId,
  ] as const;
}
