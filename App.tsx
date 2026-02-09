import React, { useState } from 'react';
import { Category } from './types';
import { PRODUCTS, COMPANY_INFO } from './constants';
import { ProductCard } from './components/ProductCard';
import { AIConsultant } from './components/AIConsultant';

type View = 'home' | 'catalog' | 'consultant' | 'contact';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'ALL'>('ALL');

  // Filter products based on selected category
  const filteredProducts = selectedCategory === 'ALL' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === selectedCategory);

  const NavButton = ({ view, label }: { view: View, label: string }) => (
    <button
      onClick={() => setCurrentView(view)}
      className={`px-4 py-2 font-medium transition-colors ${
        currentView === view 
          ? 'text-accent border-b-2 border-accent' 
          : 'text-slate-300 hover:text-white'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-slate-900 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div 
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => setCurrentView('home')}
            >
              <div className="w-8 h-8 bg-accent rounded flex items-center justify-center font-bold text-xl">M</div>
              <span className="font-bold text-xl tracking-wide">{COMPANY_INFO.name}</span>
            </div>
            
            <nav className="hidden md:flex space-x-4">
              <NavButton view="home" label="Главная" />
              <NavButton view="catalog" label="Каталог" />
              <NavButton view="consultant" label="AI Подбор" />
              <NavButton view="contact" label="Контакты" />
            </nav>

            <div className="md:hidden">
              {/* Mobile menu placeholder - simple hamburger */}
              <button 
                className="text-white p-2"
                onClick={() => setCurrentView(currentView === 'home' ? 'catalog' : 'home')}
              >
                 ☰
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        
        {/* VIEW: HOME */}
        {currentView === 'home' && (
          <div className="animate-fade-in">
            {/* Hero Section */}
            <section className="relative bg-slate-900 text-white py-24 overflow-hidden">
              <div className="absolute inset-0 opacity-20 bg-[url('https://picsum.photos/1920/1080?grayscale&blur=2')] bg-cover bg-center"></div>
              <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left">
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
                  Промышленные решения <br />
                  <span className="text-accent">нового поколения</span>
                </h1>
                <p className="text-lg md:text-xl text-slate-300 max-w-2xl mb-10">
                  Поставляем высокоточные металлообрабатывающие станки, качественную оснастку и расходные материалы для вашего производства.
                </p>
                <div className="flex flex-col md:flex-row gap-4">
                  <button 
                    onClick={() => setCurrentView('catalog')}
                    className="px-8 py-4 bg-accent rounded-lg font-bold text-lg hover:bg-orange-700 transition-colors shadow-lg shadow-orange-900/20"
                  >
                    Перейти в каталог
                  </button>
                  <button 
                    onClick={() => setCurrentView('consultant')}
                    className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg font-bold text-lg hover:bg-white/20 transition-colors flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 20 20"><path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" /></svg>
                    AI Консультант
                  </button>
                </div>
              </div>
            </section>

            {/* Features Preview */}
            <section className="py-20 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="p-6 border border-slate-100 rounded-xl bg-slate-50">
                    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-4">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                    </div>
                    <h3 className="text-xl font-bold mb-2">Широкий ассортимент</h3>
                    <p className="text-slate-600">Более 10,000 позиций на складе: от токарных патронов до фрезерных центров с ЧПУ.</p>
                  </div>
                  <div className="p-6 border border-slate-100 rounded-xl bg-slate-50">
                    <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center mb-4">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                    </div>
                    <h3 className="text-xl font-bold mb-2">Быстрая поставка</h3>
                    <p className="text-slate-600">Отлаженная логистика позволяет доставлять оборудование в кратчайшие сроки по всей стране.</p>
                  </div>
                  <div className="p-6 border border-slate-100 rounded-xl bg-slate-50">
                    <div className="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mb-4">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <h3 className="text-xl font-bold mb-2">Гарантия качества</h3>
                    <p className="text-slate-600">Вся продукция сертифицирована. Предоставляем услуги пусконаладки и сервисного обслуживания.</p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* VIEW: CATALOG */}
        {currentView === 'catalog' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
            <h2 className="text-3xl font-bold mb-8">Каталог продукции</h2>
            
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 mb-8">
              <button
                onClick={() => setSelectedCategory('ALL')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === 'ALL' 
                    ? 'bg-slate-900 text-white' 
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                Все
              </button>
              {Object.values(Category).map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === cat
                      ? 'bg-slate-900 text-white' 
                      : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            {filteredProducts.length === 0 && (
              <div className="text-center py-20 text-slate-500">
                В данной категории пока нет товаров.
              </div>
            )}
          </div>
        )}

        {/* VIEW: CONSULTANT (GEMINI) */}
        {currentView === 'consultant' && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-bold mb-4">Интеллектуальный подбор</h2>
              <p className="text-slate-600 max-w-2xl mx-auto">
                Не знаете, какой станок или инструмент выбрать для вашей задачи? 
                Опишите вашу проблему нашему AI-инженеру, и он подберет оптимальное решение из нашего каталога.
              </p>
            </div>
            <AIConsultant />
          </div>
        )}

        {/* VIEW: CONTACT */}
        {currentView === 'contact' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
            <h2 className="text-3xl font-bold mb-8">Контакты</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="bg-white p-8 rounded-xl shadow-lg border border-slate-100">
                <h3 className="text-xl font-bold mb-6">Свяжитесь с нами</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded bg-slate-100 flex items-center justify-center text-slate-600 shrink-0">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">Наш офис</h4>
                      <p className="text-slate-600">{COMPANY_INFO.address}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded bg-slate-100 flex items-center justify-center text-slate-600 shrink-0">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">Телефон</h4>
                      <p className="text-slate-600">{COMPANY_INFO.phone}</p>
                      <p className="text-sm text-slate-400">{COMPANY_INFO.workingHours}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded bg-slate-100 flex items-center justify-center text-slate-600 shrink-0">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">Email</h4>
                      <p className="text-slate-600">{COMPANY_INFO.email}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form Mockup */}
              <div className="bg-slate-800 text-white p-8 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold mb-4">Оставить заявку</h3>
                <p className="text-slate-300 mb-6 text-sm">Заполните форму, и наш менеджер свяжется с вами в течение 15 минут.</p>
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label className="block text-sm font-medium mb-1 text-slate-300">Имя</label>
                    <input type="text" className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded focus:outline-none focus:border-accent" placeholder="Иван Иванов" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1 text-slate-300">Телефон</label>
                    <input type="tel" className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded focus:outline-none focus:border-accent" placeholder="+7 (999) 000-00-00" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1 text-slate-300">Комментарий</label>
                    <textarea rows={3} className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded focus:outline-none focus:border-accent" placeholder="Меня интересует..."></textarea>
                  </div>
                  <button className="w-full py-3 bg-accent font-bold rounded hover:bg-orange-700 transition-colors">
                    Отправить
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-slate-700 rounded flex items-center justify-center font-bold text-white text-xs">M</div>
              <span className="font-bold text-white tracking-wide">{COMPANY_INFO.name}</span>
            </div>
            <div className="text-sm">
              &copy; {new Date().getFullYear()} {COMPANY_INFO.name}. Все права защищены.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
