import React from 'react';
import Link from 'next/link'

const services = [
  {
    id: 1,
    title: 'এসি রিপেয়ার ও সার্ভিসিং',
    description: 'গরমের আগেই আপনার এসি চেক করে নিন। গ্যাস রিফিল থেকে শুরু করে সব সমাধান।',
    price: 500,
    category: 'Home Appliances',
    icon: '❄️',
  },
  {
    id: 2,
    title: 'ইলেকট্রিক্যাল সলিউশন',
    description: 'শর্ট সার্কিট বা নতুন ওয়ারিং—সব ধরণের ইলেকট্রিক কাজের জন্য আমাদের ডাকুন।',
    price: 400,
    category: 'Electrical',
    icon: '⚡',
  },
  {
    id: 3,
    title: 'প্লাম্বিং সার্ভিস',
    description: 'পানির লাইন লিক বা নতুন ট্যাপ লাগানো—দক্ষ প্লাম্বার পাচ্ছেন নিমিষেই।',
    price: 300,
    category: 'Plumbing',
    icon: '🚰',
  },
  {
    id: 4,
    title: 'ফুল হাউস ক্লিনিং',
    description: 'আপনার ঘরকে করুন একদম নতুনের মতো ঝকঝকে। প্রফেশনাল ক্লিনিং সার্ভিস।',
    price: 1500,
    category: 'Cleaning',
    icon: '🧹',
  },
  {
    id: 5,
    title: 'সোফা ও কার্পেট ওয়াশ',
    description: 'অ্যাডভান্সড ভ্যাকুয়াম এবং ক্লিনিং দিয়ে সোফা করুন জীবাণুমুক্ত।',
    price: 800,
    category: 'Cleaning',
    icon: '🛋️',
  },
  {
    id: 6,
    title: 'স্মার্ট হোম সেটআপ',
    description: 'আপনার ঘরকে স্মার্ট লক এবং সিসিটিভি দিয়ে নিরাপদ ও স্মার্ট করে তুলুন।',
    price: 2000,
    category: 'Smart Home',
    icon: '🏠',
  },
];

const categories = ['All', 'Cleaning', 'Electrical', 'Plumbing', 'Home Appliances', 'Smart Home'];

export default function ServicesPage() {
  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4">
        {/* হেডিং সেকশন */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">আমাদের সকল সেবা</h1>
          <p className="text-gray-600 max-w-xl mx-auto">আপনার দৈনন্দিন জীবনের সব সমস্যার দ্রুত এবং সাশ্রয়ী সমাধান এখন আপনার হাতের মুঠোয়।</p>
        </div>

        {/* ফিল্টার বার (সব ক্যাটাগরি) */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button 
              key={cat}
              className="px-6 py-2 rounded-full border border-gray-200 bg-white hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all font-medium text-sm shadow-sm"
            >
              {cat === 'All' ? 'সব সেবা' : cat}
            </button>
          ))}
        </div>

        {/* সার্ভিস গ্রিড */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service.id} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-shadow duration-300">
              <div className="p-8">
                <div className="text-5xl mb-4">{service.icon}</div>
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-bold text-blue-600 uppercase tracking-wider bg-blue-50 px-2 py-1 rounded">
                    {service.category}
                  </span>
                  <p className="font-bold text-lg text-gray-800">৳{service.price}</p>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                  {service.description}
                </p>
                <Link href={`/services/${service.id}`}>
  <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition">
    বিস্তারিত দেখুন
  </button>
</Link>
              </div>
            </div>
          ))}
        </div>

        {/* কাস্টম রিকোয়েস্ট সেকশন */}
        <div className="mt-20 bg-blue-700 rounded-3xl p-10 text-center text-white">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">আপনি কি বিশেষ কোনো সেবা খুঁজছেন?</h2>
          <p className="mb-8 opacity-90">আমাদের জানান, আমরা আপনার চাহিদা অনুযায়ী সেরা টেকনিশিয়ান পাঠিয়ে দেব।</p>
          <button className="bg-white text-blue-700 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition">
            সরাসরি যোগাযোগ করুন
          </button>
        </div>
      </div>
    </div>
  );
}