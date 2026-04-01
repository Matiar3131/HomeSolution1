'use client';
import React from 'react';
import { useParams } from 'next/navigation';

// আমাদের ডামি ডাটা (পরবর্তীতে এটা ডাটাবেস থেকে আসবে)
const servicesData = [
  {
    id: '1',
    title: 'এসি রিপেয়ার ও সার্ভিসিং',
    description: 'আপনার এসির কুলিং সমস্যা, নয়েজ বা লিকেজ—সবকিছুর সমাধান পাবেন এখানে। আমাদের টেকনিশিয়ানরা উন্নত মানের টুলস ব্যবহার করে আপনার এসি চেক করবেন এবং প্রয়োজনীয় পার্টস পরিবর্তন করবেন।',
    fullDetails: 'সার্ভিসের অন্তর্ভুক্ত: জেট ওয়াশ, গ্যাস লেভেল চেক, ইলেকট্রিক্যাল সার্কিট টেস্ট এবং ১ মাসের ওয়ারেন্টি।',
    price: 500,
    category: 'Home Appliances',
    icon: '❄️',
    time: '১-২ ঘণ্টা',
  },
  {
    id: '2',
    title: 'ইলেকট্রিক্যাল সলিউশন',
    description: 'ঘরের লাইট, ফ্যান বা সকেট নষ্ট? আমাদের দক্ষ ইলেকট্রিশিয়ানরা আপনার সমস্যার তাৎক্ষণিক সমাধান দিতে প্রস্তুত।',
    fullDetails: 'সার্ভিসের অন্তর্ভুক্ত: শর্ট সার্কিট ফিক্সিং, নতুন পয়েন্ট বসানো এবং সেফটি অডিট।',
    price: 400,
    category: 'Electrical',
    icon: '⚡',
    time: '৪৫ মিনিট - ১ ঘণ্টা',
  },
  // আপনি চাইলে আগের বাকি সব ডাটা এখানেও রাখতে পারেন
];

export default function ServiceDetails() {
  const params = useParams();
  const serviceId = params.id;

  // আইডি অনুযায়ী ডাটা খুঁজে বের করা
  const service = servicesData.find((s) => s.id === serviceId);

  if (!service) {
    return <div className="text-center py-20">দুঃখিত, সার্ভিসটি খুঁজে পাওয়া যায়নি!</div>;
  }

  return (
    <div className="bg-white min-h-screen">
      {/* ব্যানার সেকশন */}
      <div className="bg-blue-600 py-16 text-white px-4">
        <div className="max-w-5xl mx-auto flex items-center gap-6">
          <div className="text-7xl bg-white/20 p-6 rounded-2xl">{service.icon}</div>
          <div>
            <span className="bg-white text-blue-600 px-3 py-1 rounded-full text-xs font-bold uppercase">
              {service.category}
            </span>
            <h1 className="text-4xl font-bold mt-2">{service.title}</h1>
            <p className="mt-2 opacity-90 flex items-center gap-2">
               ⏱️ সময় লাগবে: {service.time}
            </p>
          </div>
        </div>
      </div>

      {/* কন্টেন্ট সেকশন */}
      <div className="max-w-5xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* বাম পাশ - বিস্তারিত */}
        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">সার্ভিস বিস্তারিত</h2>
          <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>
          
          <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
            <h3 className="font-bold text-blue-800 mb-2">কেন এই সেবাটি নিবেন?</h3>
            <p className="text-blue-700 text-sm">{service.fullDetails}</p>
          </div>

          <div className="mt-10">
            <h3 className="text-xl font-bold mb-4 text-gray-800">কাজের ধাপসমূহ:</h3>
            <ul className="space-y-4">
              <li className="flex gap-3 items-start">
                <span className="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs flex-shrink-0">১</span>
                <p className="text-gray-600">অনলাইনে বুকিং সম্পন্ন করুন।</p>
              </li>
              <li className="flex gap-3 items-start">
                <span className="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs flex-shrink-0">২</span>
                <p className="text-gray-600">আমাদের কল সেন্টার থেকে কনফার্মেশনের জন্য কল যাবে।</p>
              </li>
              <li className="flex gap-3 items-start">
                <span className="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs flex-shrink-0">৩</span>
                <p className="text-gray-600">নির্ধারিত সময়ে দক্ষ টেকনিশিয়ান আপনার ঠিকানায় পৌঁছাবে।</p>
              </li>
            </ul>
          </div>
        </div>

        {/* ডান পাশ - বুকিং কার্ড */}
        <div className="md:col-span-1">
          <div className="sticky top-24 bg-white border border-gray-200 rounded-3xl p-8 shadow-lg">
            <p className="text-gray-500 mb-1 text-sm font-medium">সার্ভিস ফি শুরু</p>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">৳{service.price}</h3>
            
            <div className="space-y-4">
              <div className="flex justify-between text-sm py-2 border-b border-gray-100">
                <span>সার্ভিস চার্জ</span>
                <span>৳{service.price}</span>
              </div>
              <div className="flex justify-between text-sm py-2 border-b border-gray-100">
                <span>ভ্যাট</span>
                <span>৳০</span>
              </div>
              <div className="flex justify-between font-bold text-lg py-2">
                <span>মোট</span>
                <span>৳{service.price}</span>
              </div>
            </div>

            <button 
              onClick={() => alert('বুকিং ফর্মটি শীঘ্রই আসবে!')}
              className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl mt-8 hover:bg-blue-700 transition shadow-lg shadow-blue-200"
            >
              বুকিং শুরু করুন
            </button>
            <p className="text-center text-xs text-gray-400 mt-4">নিরাপদ পেমেন্ট গ্যারান্টি</p>
          </div>
        </div>
      </div>
    </div>
  );
}