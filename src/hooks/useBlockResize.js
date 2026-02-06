import { useState, useCallback, useRef } from 'react';

// Custom hook for resizing time blocks by dragging their bottom edge.
// The endMinute snaps to the nearest slot boundary.
export function useBlockResize({ slotDuration, onBlockResized }) {
  const isDragging = useRef(false);
  const activeBlockId = useRef(null);
  const [previewEnd, setPreviewEnd] = useState(null);
  const [resizingBlockId, setResizingBlockId] = useState(null);

  const handleResizeStart = useCallback((event, blockId, blockStartMinute) => {
    event.stopPropagation(); // Don't trigger drag-select on the grid
    event.preventDefault();
    isDragging.current = true;
    activeBlockId.current = blockId;
    setResizingBlockId(blockId);

    // Store start minute so we can enforce minimum size
    activeBlockId.minEnd = blockStartMinute + slotDuration;

    if (event.currentTarget) {
      event.currentTarget.setPointerCapture(event.pointerId);
    }
  }, [slotDuration]);

  const handleResizeMove = useCallback((event) => {
    if (!isDragging.current) return;

    const element = document.elementFromPoint(event.clientX, event.clientY);
    const slotEl = element?.closest('[data-slot]');
    if (!slotEl) return;

    const minute = parseInt(slotEl.dataset.minute, 10);
    // Snap to bottom of the slot the cursor is in
    const snappedEnd = Math.max(minute + slotDuration, activeBlockId.minEnd);
    setPreviewEnd(snappedEnd);
  }, [slotDuration]);

  const handleResizeEnd = useCallback(() => {
    if (!isDragging.current) return;
    isDragging.current = false;

    if (previewEnd !== null && activeBlockId.current) {
      onBlockResized(activeBlockId.current, previewEnd);
    }

    activeBlockId.current = null;
    setPreviewEnd(null);
    setResizingBlockId(null);
  }, [previewEnd, onBlockResized]);

  return {
    previewEnd,
    resizingBlockId,
    resizeHandlers: {
      onPointerMove: handleResizeMove,
      onPointerUp: handleResizeEnd,
    },
    startResize: handleResizeStart,
  };
}
