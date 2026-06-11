import React from 'react';
import { Link } from 'react-router-dom';

const testimonials = [
  {
    name: "Saul Goodman",
    role: "Ceo & Founder",
    quote: "Proin iaculis purus consequat sem cure digni ssim donec porttitora entum suscipit rhoncus. Accusantium quam, ultricies eget id, aliquam eget nibh et. Maecen aliquam, risus at semper. .",
    image: "https://bootstrapmade.com/content/demo/MediNest/assets/img/person/person-m-9.webp" 
  },
  {
    name: "Sara Wilsson",
    role: "Designer",
    quote: "Export tempor illum tamen malis malis eram quae irure esse labore quem cillum quid cillum eram malis quorum velit fore eram velit sunt aliqua noster fugiat irure amet legam anim culpa.",
    image: "https://bootstrapmade.com/content/demo/MediNest/assets/img/person/person-f-5.webp"
  },
   {
    name: "Jena Karlis",
    role: "Store Owner",
    quote: "Enim nisi quem export duis labore cillum quae magna enim sint quorum nulla quem veniam duis minim tempor labore quem eram duis noster aute amet eram fore quis sint minim. .",
    image: "https://bootstrapmade.com/content/demo/MediNest/assets/img/person/person-f-12.webp"
  },
  {
    name: " Matt Brandon",
    role: "Freelancer",
    quote: "Fugiat enim eram quae cillum dolore dolor amet nulla culpa multos export minim fugiat minim velit minim dolor enim duis veniam ipsum anim magna sunt elit fore quem dolore labore illum veniam",
    image: "https://bootstrapmade.com/content/demo/MediNest/assets/img/person/person-m-12.webp"
  },
  {
    name: "John Larson",
    role: "Entrepreneur",
    quote: "Quis quorum aliqua sint quem legam fore sunt eram irure aliqua veniam tempor noster veniam enim culpa labore duis sunt culpa nulla illum cillum fugiat legam esse veniam culpa fore nisi cillum quid. ",
    image: "https://bootstrapmade.com/content/demo/MediNest/assets/img/person/person-m-13.webp"
  },
  {
    name: "Emily Harison",
    role: "Store Owner",
    quote: "Eius ipsam praesentium dolor quaerat inventore rerum odio. Quos laudantium adipisci eius. Accusamus qui iste cupiditate sed temporibus est aspernatur. Sequi officiis ea et quia quidem.",
    image: "https://bootstrapmade.com/content/demo/MediNest/assets/img/person/person-f-13.webp"
  }
];

export default function TestimonialsPage() {
  return (
    <div className="min-h-screen bg-white py-16 px-6">
      
      {/* 1. العنوان */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900">Testimonials</h1>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Odio et unde deleniti. Deserunt numquam exercitationem. Officiis quo odio sint voluptas consequatur ut a odio voluptatem. Sit dolorum debitis veritatis natus dolores. Quasi ratione sint. Sit quaerat ipsum dolorem. 
        </p>
      </div>

      {/* 2. التنقل */}
      <nav className="max-w-5xl mx-auto border-t border-gray-200 pt-8 mb-16 text-sm text-gray-500">
        <Link to="/" className="hover:text-teal-600">Home</Link> 
        <span className="mx-2">/</span> 
        <span className="text-gray-900 font-medium">Testimonials</span>
      </nav>

      {/* 3. قسم الشهادات */}
      <section className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
        {testimonials.map((person, index) => (
          <div key={index} className="p-8 border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-6">
              <img 
                src={person.image} 
                alt={person.name} 
                className="w-16 h-16 rounded-full object-cover"
              />
              <div>
                <h4 className="text-xl font-bold text-gray-900">{person.name}</h4>
                <p className="text-sm text-gray-500">{person.role}</p>
                <div className="text-yellow-400 mt-1">★★★★★</div>
              </div>
            </div>
            
            <p className="text-gray-600 italic relative">
              <span className="text-teal-500 text-3xl font-serif leading-none">“</span>
              {person.quote}
              <span className="text-teal-500 text-3xl font-serif leading-none absolute">”</span>
            </p>
          </div>
        ))}
      </section>
      
    </div>
  );
}