import { Heart, MapPin, TrendingDown } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-primary-50 via-blue-50 to-white py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Поиск лекарств в аптеках Ташкента
          </h2>
          <p className="text-lg md:text-xl text-gray-600 mb-8">
            Найдите нужное лекарство по лучшей цене в ближайших аптеках города
          </p>
          
          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="bg-white rounded-lg p-6 shadow-md">
              <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-6 h-6 text-primary-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">20+ аптек</h3>
              <p className="text-sm text-gray-600">
                Информация о лекарствах во всех районах Ташкента
              </p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-md">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingDown className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Лучшие цены</h3>
              <p className="text-sm text-gray-600">
                Сравнение цен и выделение самых выгодных предложений
              </p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-md">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Наличие</h3>
              <p className="text-sm text-gray-600">
                Актуальная информация о наличии лекарств в аптеках
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
