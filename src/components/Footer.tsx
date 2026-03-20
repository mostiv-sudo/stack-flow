import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative bg-black/50 backdrop-blur-sm border-t border-purple-500/20 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-4">
              StackFlow
            </h3>
            <p className="text-gray-400">
              Создаем современные веб-решения, которые выделяют ваш бизнес в цифровом пространстве
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-purple-300 mb-4">Наши услуги</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Разработка сайтов</li>
              <li>Веб-дизайн</li>
              <li>SEO продвижение</li>
              <li>Техническая поддержка</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-purple-300 mb-4">Контакты</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>info@stackflow.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>+7 (999) 123-45-67</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>Москва, Россия</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-purple-500/20 text-center text-gray-500">
          <p>&copy; 2026 StackFlow. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}
