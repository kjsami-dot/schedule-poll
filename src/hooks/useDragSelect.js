import { useState, useCallback, useRef } from 'react';

// Custom hook for drag-to-select time slots on the calendar grid.
// Works with both mouse and touch (Pointer Events unify them).
//
// How it works:
// 1. User presses on a time slot -> record start position
// 2. User drags -> highlight all slots between start and current
// 3. User releases -> call onBlockCreated with the range
export function useDragSelect({ slotDuration, onBlockCreated }) {
  const isDragging = useRef(false);
  const startSlot = useRef(null);
  const [activeSelection, setActiveSelection] = useState(null);

  // Find which time slot element is under the pointer
  const getSlotFromEvent = useCallback((event) => {
    const element = document.elementFromPoint(event.clientX, event.clientY);
    if (!element) return null;

    const slotEl = element.closest('[data-slot]');
    if (!slotEl) return null;

    return {
      date: slotEl.dataset.date,
      minute: parseInt(slotEl.dataset.minute, 10),
    };
  }, []);

  const handlePointerDown = useCallback((event) => {
    // Only respond to primary button (left click / single touch)
    if (event.button !== 0) return;

    const slot = getSlotFromEvent(event);
    if (!slot) return;

    isDragging.current = true;
    startSlot.current = slot;

    setActiveSelection({
      date: slot.date,
      startMinute: slot.minute,
      endMinute: slot.minute + slotDuration,
    });

    // Capture the pointer so we get events even if cursor leaves the element
    event.currentTarget.setPointerCapture(event.pointerId);
  }, [slotDuration, getSlotFromEvent]);

  const handlePointerMove = useCallback((event) => {
    if (!isDragging.current || !startSlot.current) return;

    const slot = getSlotFromEvent(event);
    // If pointer is outside valid slots, keep the last valid selection
    if (!slot || slot.date !== startSlot.current.date) return;

    // Calculate range: always from smaller to larger minute value
    const minMinute = Math.min(startSlot.current.minute, slot.minute);
    const maxMinute = Math.min(
      Math.max(startSlot.current.minute, slot.minute) + slotDuration,
      24 * 60 // Don't go past midnight
    );

    setActiveSelection({
      date: slot.date,
      startMinute: minMinute,
      endMinute: maxMinute,
    });
  }, [slotDuration, getSlotFromEvent]);

  const handlePointerUp = useCallback(() => {
    if (!isDragging.current || !activeSelection) {
      isDragging.current = false;
      return;
    }

    // Create the block from the selection
    onBlockCreated({
      date: activeSelection.date,
      startMinute: activeSelection.startMinute,
      endMinute: activeSelection.endMinute,
    });

    isDragging.current = false;
    startSlot.current = null;
    setActiveSelection(null);
  }, [activeSelection, onBlockCreated]);

  return {
    activeSelection,
    gridPointerHandlers: {
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: handlePointerUp,
    },
  };
}
