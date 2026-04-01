'use client';
import React, { useState } from 'react';
import { useParams } from 'next/navigation';

const servicesData = [
  {
    id: '1',
    title: 'এসি রিপেয়ার ও সার্ভিসিং',
    description: 'আপনার এসির কুলিং সমস্যা, নয়েজ বা লিকেজ—সবকিছুর সমাধান পাবেন এখানে।',
    fullDetails: 'সার্ভিসের অন্তর্ভুক্ত: জেট ওয়াশ, গ্যাস লেভেল চেক এবং ১ মাসের ওয়ারেন্টি।',
    price: 500,
    category: 'Home Appliances',
    icon: '❄️',
    time: '১-২ ঘণ্টা',
  }
];

export default function ServiceDetails() {
  const params = useParams();
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false); // নতুন স্টেট

  const service = servicesData.find((s) => s.id === params.id) || servicesData[0];

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setShowForm(false);
      setSubmitted(false);
      setShowSuccess(true); // এলার্টের বদলে মডাল দেখাবে
    }, 2000);
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20 relative">
      {/* ব্যানার */}
      <div className="bg-blue-700 py-12 text-white px-4">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-6">
          <div className="text-6xl bg-white/20 p-6 rounded-3xl shadow-inner">{service.icon}</div>
          <div className="text-center md:text-left">
            <h1 className="text-4xl font-extrabold">{service.title}</h1>
            <p className="mt-2 opacity-80 font-medium">ক্যাটাগরি: {service.category} | সময়: {service.time}</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 mt-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* বাম পাশ - সার্ভিস ডিটেইলস */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">সার্ভিস সম্পর্কে বিস্তারিত</h2>
            <p className="text-gray-600 leading-relaxed text-lg">{service.description}</p>
            <div className="mt-6 p-5 bg-blue-50 rounded-2xl border-l-4 border-blue-600 text-blue-800 font-medium">
              💡 {service.fullDetails}
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold mb-6">কিভাবে কাজ করে?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-3 font-bold text-xl">১</div>
                <p className="text-sm font-semibold">বুকিং দিন</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-3 font-bold text-xl">২</div>
                <p className="text-sm font-semibold">কনফার্মেশন কল</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-3 font-bold text-xl">৩</div>
                <p className="text-sm font-semibold">সেবা গ্রহণ</p>
              </div>
            </div>
          </div>
        </div>

        {/* ডান পাশ - বুকিং ফর্ম */}
        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-3xl shadow-2xl border border-blue-50 sticky top-10">
            {!showForm ? (
              <div className="text-center">
                <p className="text-gray-500 font-medium">সার্ভিস ফি শুরু</p>
                <div className="text-5xl font-black text-blue-700 my-4">৳{service.price}</div>
                <button 
                  onClick={() => setShowForm(true)}
                  className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all transform hover:scale-[1.02]"
                >
                  বুকিং শুরু করুন
                </button>
                <p className="mt-4 text-xs text-gray-400">অর্ডার করার আগে কোনো পেমেন্ট লাগবে না</p>
              </div>
            ) : (
              <form onSubmit={handleBooking} className="space-y-4">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-bold text-gray-800">বুকিং তথ্য দিন</h3>
                  <button type="button" onClick={() => setShowForm(false)} className="text-gray-400 hover:text-red-500">✕</button>
                </div>
                
                <div>
                  <label className="text-sm font-semibold text-gray-600">আপনার নাম</label>
                  <input required type="text" className="w-full mt-1 p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" placeholder="উদা: মাসুম আহমেদ" />
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-600">ফোন নাম্বার</label>
                  <input required type="tel" className="w-full mt-1 p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" placeholder="017XXXXXXXX" />
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-600">পূর্ণ ঠিকানা</label>
                  <textarea required className="w-full mt-1 p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none h-20" placeholder="উদা: হাউজ ১০, রোড ২, মিরপুর-১০"></textarea>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-600">পছন্দের সময়</label>
                  <select className="w-full mt-1 p-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none">
                    <option>সকাল ১০:০০ - দুপুর ১২:০০</option>
                    <option>দুপুর ১২:০০ - বিকাল ৩:০০</option>
                    <option>বিকাল ৪:০০ - সন্ধ্যা ৬:০০</option>
                  </select>
                </div>

                <button 
                  disabled={submitted}
                  type="submit" 
                  className={`w-full font-bold py-4 rounded-2xl transition-all shadow-lg ${submitted ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 text-white'}`}
                >
                  {submitted ? 'প্রসেসিং হচ্ছে...' : 'বুকিং সম্পন্ন করুন'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* মডার্ন সাকসেস মডাল (স্ক্রিনের মাঝে) */}
      {showSuccess && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-[2.5rem] p-10 max-w-sm w-full text-center shadow-2xl border border-gray-100 transform transition-all animate-in fade-in zoom-in duration-300">
            <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 text-5xl">
              ✓
            </div>
            <h3 className="text-2xl font-black text-gray-900 mb-3">বুকিং সফল হয়েছে!</h3>
            <p className="text-gray-600 mb-8 leading-relaxed">
              আপনার অনুরোধটি আমরা পেয়েছি। আমাদের প্রতিনিধি শীঘ্রই আপনার সাথে যোগাযোগ করবেন।
            </p>
            <button 
              onClick={() => setShowSuccess(false)}
              className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
            >
              ঠিক আছে
            </button>
          </div>
        </div>
      )}
    </div>
  );
}