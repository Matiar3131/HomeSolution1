import React from 'react';
import Link from 'next/link';

// ১. এটি একটি Default Export সংবলিত React Component
export default function AboutPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 py-20 text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
            আমাদের সম্পর্কে জানুন
          </h1>
          <p className="text-lg opacity-90 max-w-2xl mx-auto leading-relaxed">
            HomeSolution বাংলাদেশের একটি নির্ভরযোগ্য প্ল্যাটফর্ম, যা আপনার ঘরের সব ধরণের মেরামতের কাজ সহজ করতে প্রতিশ্রুতিবদ্ধ।
          </p>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Column: Text */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">আমরা কেন আলাদা?</h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              আমরা বিশ্বাস করি আপনার মূল্যবান সময়ের গুরুত্ব। তাই আমরা দক্ষ টেকনিশিয়ান এবং আধুনিক টুলস ব্যবহার করে দ্রুত ও মানসম্মত সার্ভিস নিশ্চিত করি। 
            </p>
            
            <ul className="space-y-4">
              <li className="flex items-center space-x-3">
                <div className="flex-shrink-0 w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center font-bold">✓</div>
                <span className="text-gray-700 font-medium">দক্ষ ও ভেরিফাইড টেকনিশিয়ান</span>
              </li>
              <li className="flex items-center space-x-3">
                <div className="flex-shrink-0 w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center font-bold">✓</div>
                <span className="text-gray-700 font-medium">সাশ্রয়ী এবং স্বচ্ছ প্রাইসিং</span>
              </li>
              <li className="flex items-center space-x-3">
                <div className="flex-shrink-0 w-6 h-6 bg-green-100 text-green-600 rounded-full flex items-center justify-center font-bold">✓</div>
                <span className="text-gray-700 font-medium">২৪/৭ ইমার্জেন্সি সাপোর্ট</span>
              </li>
            </ul>

            <div className="pt-4">
              <Link href="/services">
                <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 transition shadow-md">
                  আমাদের সেবাগুলো দেখুন
                </button>
              </Link>
            </div>
          </div>
          
          {/* Right Column: Mission Card */}
          <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-full -mr-10 -mt-10"></div>
            <h3 className="text-2xl font-bold text-blue-600 mb-4">আমাদের লক্ষ্য</h3>
            <p className="text-gray-600 italic text-lg leading-relaxed relative z-10">
              "প্রযুক্তির সঠিক ব্যবহারের মাধ্যমে গৃহস্থালী সেবাগুলোকে আরও সহজ, নিরাপদ এবং সাধারণ মানুষের হাতের নাগালে পৌঁছে দেওয়া।"
            </p>
            <div className="mt-8 flex items-center space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">HS</div>
                <div>
                    <p className="font-bold text-gray-900">HomeSolution Team</p>
                    <p className="text-sm text-gray-500">Trusted Service Provider</p>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer-like CTA */}
      <section className="bg-gray-100 py-12">
          <div className="text-center">
              <p className="text-gray-500 mb-2 uppercase tracking-widest text-sm font-bold">Contact Us</p>
              <h2 className="text-2xl font-bold text-gray-800">কোনো প্রশ্ন আছে? আমাদের কল করুন</h2>
              <p className="text-blue-600 font-bold text-xl mt-2">+880 1234 567890</p>
          </div>
      </section>
    </div>
  );
}