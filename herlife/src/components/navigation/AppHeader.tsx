import { Link } from 'react-router-dom';
import { Bell, ChevronLeft } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

const pageTitles: Record<string, string> = {
  '/app': '',
  '/app/health': 'Health',
  '/app/health/period': 'Period Tracker',
  '/app/health/wellness': 'Wellness',
  '/app/safety': 'Safety',
  '/app/notes': 'Notes',
  '/app/profile': 'Profile',
  '/app/notifications': 'Notifications',
};

export function AppHeader() {
  const location = useLocation();
  const navigate = useNavigate();
  const title = pageTitles[location.pathname] || '';
  const isHome = location.pathname === '/app';
  const isNested = location.pathname.split('/').length > 3;

  return (
    <header className="fixed top-0 left-0 right-0 z-30 safe-top lg:left-64">
      <div className="glass-nav border-b border-petal-blush/30 border-t-0 rounded-none px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          {isNested && (
            <button
              onClick={() => navigate(-1)}
              className="p-2 rounded-full hover:bg-petal-blush/60 text-muted-mauve transition-colors"
              aria-label="Go back"
            >
              <ChevronLeft size={20} />
            </button>
          )}
          {isHome ? (
            <span className="font-heading font-800 text-xl text-gradient-peony">HERLIFE</span>
          ) : (
            <h1 className="font-heading font-700 text-lg text-dark-peony">{title}</h1>
          )}
        </div>

        <Link
          to="/app/notifications"
          className="relative p-2 rounded-full hover:bg-petal-blush/60 text-muted-mauve transition-colors"
          aria-label="Notifications"
        >
          <Bell size={22} strokeWidth={1.8} />
          {/* Unread indicator */}
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-vivid-peony border border-petal-white" />
        </Link>
      </div>
    </header>
  );
}
