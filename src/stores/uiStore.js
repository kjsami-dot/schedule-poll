import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { detectTimezone } from '../utils/timezoneUtils';

const useUiStore = create(
  persist(
    (set) => ({
      // Dark mode
      darkMode: false,
      toggleDarkMode: () =>
        set((state) => {
          const next = !state.darkMode;
          // Apply dark class to the HTML element so Tailwind dark: works
          document.documentElement.classList.toggle('dark', next);
          return { darkMode: next };
        }),

      // Calendar view: 'week' or 'month'
      calendarView: 'week',
      setCalendarView: (view) => set({ calendarView: view }),

      // The center date for calendar navigation
      currentDate: new Date().toISOString(),
      setCurrentDate: (date) => set({ currentDate: date }),

      // User's display timezone
      selectedTimezone: detectTimezone(),
      setTimezone: (tz) => set({ selectedTimezone: tz }),

      // Slot duration (30 or 60 minutes)
      slotDuration: 60,
      setSlotDuration: (d) => set({ slotDuration: d }),
    }),
    {
      name: 'schedule-poll-ui',
      // On rehydrate, re-apply dark mode class
      onRehydrateStorage: () => (state) => {
        if (state?.darkMode) {
          document.documentElement.classList.add('dark');
        }
      },
    }
  )
);

export default useUiStore;
