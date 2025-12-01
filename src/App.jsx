import React, { useState } from 'react';

const App = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    age: '',
    education: 'incomplete',
    purpose: 'offer',
    details: '',
    consent: false
  });

  const activities = [
    { id: 1, title: 'Освіта', desc: 'Забезпечення розвитку шкільної та дошкільної освіти в районі.' },
    { id: 2, title: 'Охорона здоров\'я', desc: 'Надання медичних послуг населенню, управління лікарнями.' },
    { id: 3, title: 'Соціальний захист', desc: 'Підтримка вразливих верств населення, надання допомоги.' },
    { id: 4, title: 'Культура та спорт', desc: 'Організація культурних заходів, розвиток спорту.' },
    { id: 5, title: 'ЖКГ', desc: 'Управління житловим фондом, ремонт доріг, водопостачання.' },
    { id: 6, title: 'Транспорт', desc: 'Розвиток громадського транспорту, будівництво доріг.' }
  ];

  const leaders = [
    { name: 'Іванов О. П.', experience: '15 років', education: 'Магістр державного управління', phone: '+380 (44) 123-45-67' },
    { name: 'Петренко Н. В.', experience: '10 років', education: 'Магістр соціології', phone: '+380 (44) 234-56-78' },
    { name: 'Сидоренко Т. М.', experience: '12 років', education: 'Магістр педагогіки', phone: '+380 (44) 345-67-89' }
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Форму відправлено! Дякуємо за зворотний зв\'язок.');
    setFormData({
      fullName: '',
      email: '',
      age: '',
      education: 'incomplete',
      purpose: 'offer',
      details: '',
      consent: false
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-200">
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-center mb-4">Святошинська РДА</h1>
          <nav className="flex flex-wrap gap-2 justify-center">
            <button onClick={() => setActiveSection('home')} className="px-4 py-2 bg-white/20 rounded hover:bg-white/30 transition">Головна</button>
            <button onClick={() => setActiveSection('activities')} className="px-4 py-2 bg-white/20 rounded hover:bg-white/30 transition">Напрями діяльності</button>
            <button onClick={() => setActiveSection('feedback')} className="px-4 py-2 bg-white/20 rounded hover:bg-white/30 transition">Зворотний зв'язок</button>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeSection === 'home' && (
          <div className="space-y-8">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-3xl font-bold text-gray-800 mb-4 border-b-4 border-blue-400 pb-2">Мета створення установи</h2>
              <p className="text-gray-700 leading-relaxed">
                Районна державна адміністрація створена для ефективного управління територією району, забезпечення виконання державних програм та захисту інтересів громадян. Наша основна мета — сприяти соціально-економічному розвитку регіону, надавати якісні адміністративні послуги.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">Наші цілі</h2>
              <ol className="space-y-3 list-decimal list-inside">
                <li className="bg-gray-50 p-4 rounded border-l-4 border-blue-500">Забезпечення якісних адміністративних послуг</li>
                <li className="bg-gray-50 p-4 rounded border-l-4 border-blue-500">Сприяння соціально-економічному розвитку</li>
                <li className="bg-gray-50 p-4 rounded border-l-4 border-blue-500">Посилення взаємодії з громадою</li>
              </ol>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 overflow-x-auto">
              <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">Керівники адміністрації</h2>
              <table className="w-full">
                <thead className="bg-blue-600 text-white">
                  <tr>
                    <th className="p-3 text-left">ПІБ</th>
                    <th className="p-3 text-left">Досвід</th>
                    <th className="p-3 text-left">Освіта</th>
                    <th className="p-3 text-left">Телефон</th>
                  </tr>
                </thead>
                <tbody>
                  {leaders.map((leader, idx) => (
                    <tr key={idx} className={`${idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-blue-50 transition`}>
                      <td className="p-3 font-semibold">{leader.name}</td>
                      <td className="p-3">{leader.experience}</td>
                      <td className="p-3">{leader.education}</td>
                      <td className="p-3 text-blue-600">{leader.phone}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeSection === 'activities' && (
          <div>
            <h2 className="text-4xl font-bold text-center text-gray-800 mb-8">Напрями нашої діяльності</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activities.map(activity => (
                <div key={activity.id} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl hover:-translate-y-2 transition">
                  <h3 className="text-xl font-bold text-indigo-600 mb-3 border-b-2 border-gray-200 pb-2">{activity.title}</h3>
                  <p className="text-gray-700">{activity.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeSection === 'feedback' && (
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-8 space-y-6">
              <div className="border-2 border-indigo-500 rounded-lg p-6 bg-gradient-to-b from-indigo-50 to-white">
                <h3 className="text-xl font-bold text-indigo-600 mb-4">Персональна інформація</h3>
                
                <label className="block mb-4">
                  <span className="font-semibold text-gray-700">Прізвище та ім'я</span>
                  <input type="text" name="fullName" value={formData.fullName} onChange={handleInputChange} className="w-full mt-2 p-3 border-2 border-gray-300 rounded focus:border-indigo-500 focus:outline-none" placeholder="Ваше ім'я" />
                </label>

                <label className="block mb-4">
                  <span className="font-semibold text-gray-700">Електронна пошта</span>
                  <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full mt-2 p-3 border-2 border-gray-300 rounded focus:border-indigo-500 focus:outline-none" placeholder="email@example.com" />
                </label>

                <label className="block mb-4">
                  <span className="font-semibold text-gray-700">Вік</span>
                  <input type="number" name="age" value={formData.age} onChange={handleInputChange} className="w-full mt-2 p-3 border-2 border-gray-300 rounded focus:border-indigo-500 focus:outline-none" />
                </label>

                <label className="block mb-4">
                  <span className="font-semibold text-gray-700">Освіта</span>
                  <div className="mt-2 space-y-2 bg-indigo-50 p-4 rounded">
                    {['повна', 'неповна', 'вища', 'професійна'].map((edu, idx) => (
                      <label key={idx} className="flex items-center cursor-pointer">
                        <input type="radio" name="education" value={['complete', 'incomplete', 'higher', 'vocational'][idx]} checked={formData.education === ['complete', 'incomplete', 'higher', 'vocational'][idx]} onChange={handleInputChange} className="mr-3 w-5 h-5 accent-indigo-600" />
                        <span>{edu}</span>
                      </label>
                    ))}
                  </div>
                </label>
              </div>

              <label className="block">
                <span className="font-semibold text-gray-700">Мета зворотного зв'язку</span>
                <select name="purpose" value={formData.purpose} onChange={handleInputChange} className="w-full mt-2 p-3 border-2 border-gray-300 rounded focus:border-indigo-500 focus:outline-none cursor-pointer">
                  <option value="cooperation">співпраця</option>
                  <option value="complaint">скарга на порушення права власності</option>
                  <option value="offer">пропозиція</option>
                  <option value="error">наявність помилки</option>
                </select>
              </label>

              <label className="block">
                <span className="font-semibold text-gray-700">Детально</span>
                <textarea name="details" value={formData.details} onChange={handleInputChange} rows="6" className="w-full mt-2 p-3 border-2 border-gray-300 rounded focus:border-indigo-500 focus:outline-none resize-vertical" placeholder="Детальна інформація"></textarea>
              </label>

              <label className="flex items-center gap-3 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded">
                <input type="checkbox" name="consent" checked={formData.consent} onChange={handleInputChange} className="w-6 h-6 accent-indigo-600 cursor-pointer" />
                <span className="font-semibold text-yellow-800">Я погоджуюсь на обробку моєї інформації</span>
              </label>

              <button onClick={handleSubmit} className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-lg font-bold rounded-lg hover:from-purple-600 hover:to-indigo-600 hover:shadow-xl transition transform hover:-translate-y-1">
                Відправити
              </button>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-gray-800 text-white text-center py-6 mt-12">
        <p className="mb-2">Адреса: <span className="italic">03115, м. Київ-115, пр-т Берестейський, 97</span></p>
        <p>Телефони: <span className="italic">(044) 424-66-66, (044) 424-30-06</span></p>
      </footer>
    </div>
  );}

  export default App