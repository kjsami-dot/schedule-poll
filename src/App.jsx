import { Outlet } from 'react-router-dom';
import Navbar from './components/layout/Navbar';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-gray-200 dark:border-gray-800 py-4 text-center
        text-xs text-gray-500 dark:text-gray-400">
        SchedulePoll - Find a time that works for everyone
      </footer>
    </div>
  );
}
