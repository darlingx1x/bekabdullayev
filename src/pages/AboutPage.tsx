import { BookOpen, Code, GraduationCap, Target } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">О проекте</h1>
            <p className="text-xl text-gray-600">
              Автоматизация получения информации о лекарствах в аптеках Ташкента
            </p>
          </div>
          
          {/* Project Description */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <div className="flex items-center gap-3 mb-6">
              <Target className="w-8 h-8 text-primary-600" />
              <h2 className="text-2xl font-bold text-gray-900">Цель проекта</h2>
            </div>
            <p className="text-gray-700 leading-relaxed mb-4">
              Данный веб-приложение разработано для упрощения процесса поиска лекарственных 
              препаратов в аптеках города Ташкента. Система позволяет пользователям быстро 
              находить нужные лекарства, сравнивать цены в различных аптеках и получать 
              информацию о наличии препаратов.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Проект направлен на автоматизацию процесса получения информации о медикаментах, 
              что экономит время пациентов и помогает найти наиболее выгодные предложения.
            </p>
          </div>
          
          {/* Features */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <div className="flex items-center gap-3 mb-6">
              <Code className="w-8 h-8 text-blue-600" />
              <h2 className="text-2xl font-bold text-gray-900">Функциональность</h2>
            </div>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-3">
                <span className="text-primary-600 font-bold">•</span>
                <span>Поиск лекарств по названию с поддержкой русского и латинского алфавита</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary-600 font-bold">•</span>
                <span>Фильтрация результатов по районам Ташкента</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary-600 font-bold">•</span>
                <span>Фильтрация по диапазону цен в узбекских сумах</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary-600 font-bold">•</span>
                <span>Сравнение цен с выделением лучших предложений</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary-600 font-bold">•</span>
                <span>Информация о наличии лекарств в аптеках</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary-600 font-bold">•</span>
                <span>Адреса и контактная информация аптек</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary-600 font-bold">•</span>
                <span>Адаптивный дизайн для мобильных устройств и компьютеров</span>
              </li>
            </ul>
          </div>
          
          {/* Technology Stack */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <div className="flex items-center gap-3 mb-6">
              <BookOpen className="w-8 h-8 text-green-600" />
              <h2 className="text-2xl font-bold text-gray-900">Технологии</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Frontend:</h3>
                <ul className="space-y-1 ml-4">
                  <li>• React 18 с TypeScript</li>
                  <li>• Vite (сборщик проекта)</li>
                  <li>• Tailwind CSS (стилизация)</li>
                  <li>• React Router (навигация)</li>
                  <li>• Lucide React (иконки)</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Особенности:</h3>
                <ul className="space-y-1 ml-4">
                  <li>• Single Page Application</li>
                  <li>• Адаптивный дизайн</li>
                  <li>• Локальное хранение данных</li>
                  <li>• Быстрая фильтрация</li>
                  <li>• Современный UI/UX</li>
                </ul>
              </div>
            </div>
          </div>
          
          {/* Author Information */}
          <div className="bg-gradient-to-br from-primary-50 to-blue-50 rounded-lg shadow-md p-8">
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap className="w-8 h-8 text-primary-600" />
              <h2 className="text-2xl font-bold text-gray-900">Информация об авторе</h2>
            </div>
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4">
                <p className="text-gray-700">
                  <span className="font-semibold text-gray-900">Выполнил:</span> Бек Абдуллаев
                </p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <p className="text-gray-700">
                  <span className="font-semibold text-gray-900">Группа:</span> 035-22
                </p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <p className="text-gray-700">
                  <span className="font-semibold text-gray-900">Факультет:</span> Компьютерный инжиниринг
                </p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <p className="text-gray-700">
                  <span className="font-semibold text-gray-900">Специальность:</span> IT-Service
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
