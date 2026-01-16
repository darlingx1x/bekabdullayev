import { Link } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Attribution Section */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="w-6 h-6 text-primary-400" />
              <h3 className="text-lg font-semibold">Информация о проекте</h3>
            </div>
            <p className="text-gray-300">
              <span className="font-medium text-white">Выполнил:</span> Бек Абдуллаев
            </p>
            <p className="text-gray-300">
              <span className="font-medium text-white">Группа:</span> 035-22
            </p>
            <p className="text-gray-300">
              <span className="font-medium text-white">Факультет:</span> Компьютерный инжиниринг
            </p>
          </div>
          
          {/* Links Section */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold mb-4">Навигация</h3>
            <div className="flex flex-col gap-2">
              <Link
                to="/"
                className="text-gray-300 hover:text-primary-400 transition-colors"
              >
                Главная страница
              </Link>
              <Link
                to="/about"
                className="text-gray-300 hover:text-primary-400 transition-colors"
              >
                О проекте
              </Link>
            </div>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-gray-400 text-sm">
          <p>© {currentYear} TashPharmInfo. Все права защищены.</p>
          <p className="mt-2">
            Учебный проект по автоматизации получения информации о лекарствах в аптеках
          </p>
        </div>
      </div>
    </footer>
  );
}
