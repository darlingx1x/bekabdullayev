import { Link, useLocation } from 'react-router-dom';
import { Pill } from 'lucide-react';
import { SearchBar } from './SearchBar';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  showSearch?: boolean;
}

export function Header({ searchQuery, onSearchChange, showSearch = true }: HeaderProps) {
  const location = useLocation();
  const isHome = location.pathname === '/';
  
  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4 py-4">
        {/* Logo and Navigation */}
        <div className="flex items-center justify-between mb-4">
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
              <Pill className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">TashPharmInfo</h1>
              <p className="text-xs text-gray-500">Поиск лекарств в Ташкенте</p>
            </div>
          </Link>
          
          <nav className="flex items-center gap-6">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors ${
                isHome
                  ? 'text-primary-600'
                  : 'text-gray-600 hover:text-primary-600'
              }`}
            >
              Главная
            </Link>
            <Link
              to="/about"
              className={`text-sm font-medium transition-colors ${
                !isHome
                  ? 'text-primary-600'
                  : 'text-gray-600 hover:text-primary-600'
              }`}
            >
              О проекте
            </Link>
          </nav>
        </div>
        
        {/* Search Bar */}
        {showSearch && isHome && (
          <div className="flex justify-center">
            <SearchBar
              value={searchQuery}
              onChange={onSearchChange}
              placeholder="Введите название лекарства..."
            />
          </div>
        )}
      </div>
    </header>
  );
}
