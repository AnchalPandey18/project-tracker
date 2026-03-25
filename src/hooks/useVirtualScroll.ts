import { useState } from "react";

export const useVirtualScroll = <T,>(
  items: T[],
  rowHeight: number
) => {
  const [scrollTop, setScrollTop] = useState(0);

  const containerHeight = 500; // height of scroll container
  const visibleCount = Math.ceil(containerHeight / rowHeight);

  const start = Math.floor(scrollTop / rowHeight);
  const end = start + visibleCount + 5; // buffer

  const visibleItems = items.slice(start, end);

  return {
    visibleItems,
    setScrollTop,
    totalHeight: items.length * rowHeight,
    offsetY: start * rowHeight,
  };
};