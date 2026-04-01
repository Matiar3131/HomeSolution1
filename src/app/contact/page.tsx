import React from 'react';

export default function ContactPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Section */}
      <div className="bg-indigo-700 py-16 text-white text-center">
        <h1 className="text-4xl font-bold mb-2">যোগাযোগ করুন</h1>
        <p className="opacity-80">যেকোনো প্রয়োজনে আমাদের মেসেজ দিন বা কল করুন</p>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12 -mt-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Contact Info Cards */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
            <div className="text-3xl mb-4">📞</div>
            <h3 className="font-bold text-gray-900 mb-2">ফোন করুন</h3>
            <p className="text-blue-600 font-medium">+880 1234 567890</p>
            <p className="text-gray-500 text-sm">সকাল ৯টা - রাত ৯টা</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
            <div className="text-3xl mb-4">📍</div>
            <h3 className="font-bold text-gray-900 mb-2">অফিস ঠিকানা</h3>
            <p className="text-gray-600 text-sm">মিরপুর-১০, ঢাকা, বাংলাদেশ</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
            <div className="text-3xl mb-4">✉️</div>
            <h3 className="font-bold text-gray-900 mb-2">ইমেইল</h3>
            <p className="text-blue-600 font-medium">info@homesolution.com</p>
          </div>

        </div>

        {/* Contact Form */}
        <div className="mt-12 bg-white p-8 md:p-12 rounded-3xl shadow-xl max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">সরাসরি মেসেজ পাঠান</h2>
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input 
                type="text" 
                placeholder="আপনার নাম" 
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <input 
                type="email" 
                placeholder="ইমেইল এড্রেস" 
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <input 
              type="text" 
              placeholder="বিষয় (Subject)" 
              className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <textarea 
              rows={4} 
              placeholder="আপনার মেসেজ লিখুন..." 
              className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
            ></textarea>
            <button 
              type="submit" 
              className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
            >
              মেসেজ পাঠান
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}