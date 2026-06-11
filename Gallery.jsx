import React, { useState } from 'react';
import { FaEye, FaInfoCircle } from 'react-icons/fa';
import { Link } from 'react-router-dom';

export default function Gallery() {
  const [filter, setFilter] = useState('All');

  // مصفوفة الـ 8 صور
  const galleryItems = [
    { id: 1, category: 'Nature', title: 'Nature Scene 1', img: 'https://bootstrapmade.com/content/demo/MediNest/assets/img/gallery/gallery-1.webp' },
    { id: 2, category: 'Architecture', title: 'Architecture 1', img: 'https://bootstrapmade.com/content/demo/MediNest/assets/img/gallery/gallery-2.webp' },
    { id: 3, category: 'People', title: 'People Focus 1', img: 'https://bootstrapmade.com/content/demo/MediNest/assets/img/gallery/gallery-3.webp' },
    { id: 4, category: 'Nature', title: 'Nature Scene 2', img: 'https://bootstrapmade.com/content/demo/MediNest/assets/img/gallery/gallery-4.webp' },
    { id: 5, category: 'Architecture', title: 'Architecture 2', img: 'https://bootstrapmade.com/content/demo/MediNest/assets/img/gallery/gallery-5.webp' },
    { id: 6, category: 'People', title: 'People Focus 2', img: 'https://bootstrapmade.com/content/demo/MediNest/assets/img/gallery/gallery-6.webp' },
    { id: 7, category: 'Nature', title: 'Nature Scene 3', img: 'https://bootstrapmade.com/content/demo/MediNest/assets/img/gallery/gallery-7.webp' },
    { id: 8, category: 'Architecture', title: 'Architecture 3', img: 'https://bootstrapmade.com/content/demo/MediNest/assets/img/gallery/gallery-8.webp' },
  ];

  const categories = ['All', 'Nature', 'Architecture', 'People'];

  const filteredItems = filter === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);

  return (
    <div className="min-h-screen bg-white">
      {/* الهيدر والعنوان */}
      <div className="py-16 text-center">
        <h1 className="text-4xl font-bold text-[#0d233a] mb-4">Gallery</h1>
        <p className="max-w-2xl mx-auto text-gray-600 px-6">
          Odio et unde deleniti. Deserunt numquam exercitationem. Officiis quo odio sint voluptas consequatur ut a odio voluptatem. Sit dolorum debitis veritatis natus dolores. Quasi ratione sint. Sit quaerat ipsum dolorem. 
        </p>
      </div>

      {/* الـ Breadcrumbs */}
      <div className="bg-gray-50 py-4 px-6 border-y mb-10">
        <div className="max-w-7xl mx-auto text-sm">
          <Link to="/" className="text-[#009688]">Home</Link> <span className="text-gray-400">/</span> Gallery
        </div>
      </div>

      {/* أزرار الفلترة */}
      <div className="flex justify-center gap-4 mb-12 px-6">
        {categories.map(cat => (
          <button 
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2 rounded-full font-bold transition-all ${filter === cat ? 'bg-[#009688] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* شبكة الصور (8 صور - 4 في كل صف) */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-16">
        {filteredItems.map(item => (
          <div key={item.id} className="relative group overflow-hidden rounded-xl shadow-lg h-60">
            <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
            
            {/* التفاعل عند المرور بالماوس */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end text-white">
              <h3 className="text-lg font-bold">{item.title}</h3>
              <p className="text-xs mb-4 opacity-80">Lorem ipsum dolor sit amet.</p>
              <div className="flex gap-2">
                <button className="bg-white text-[#009688] p-2 rounded-full hover:bg-[#009688] hover:text-white transition-colors">
                  <FaEye />
                </button>
                <button className="bg-white text-[#009688] p-2 rounded-full hover:bg-[#009688] hover:text-white transition-colors">
                  <FaInfoCircle />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}