import React from "react";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Aayush Sharma",
    message: "Ghar Sansar helped me furnish my home with beautiful pieces that fit my budget and style.",
    location: "Pokhara, Nepal",
  },
  {
    name: "Manisha Thapa",
    message: "Excellent quality and timely delivery. Highly recommended for anyone seeking furniture and fittings.",
    location: "Lalitpur, Nepal",
  },
  {
    name: "Rajan Shrestha",
    message: "Their customer service was amazing and the craftsmanship on their products is top-notch!",
    location: "Bhaktapur, Nepal",
  },
];

export default function HomeTestimonials() {
  return (
    <section className="bg-[#0d1326] text-white py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">What Our Customers Say 🌟</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Hear from the families and builders who’ve trusted us with their dream spaces.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="bg-slate-800 rounded-xl p-6 shadow-lg hover:shadow-orange-400/20 transition-shadow duration-300"
            >
              <div className="flex items-center justify-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="text-orange-400 w-5 h-5" fill="currentColor" />
                ))}
              </div>
              <p className="text-gray-300 text-base mb-4 leading-relaxed">“{t.message}”</p>
              <div className="border-t border-slate-600 pt-4">
                <p className="font-semibold text-white">{t.name}</p>
                <p className="text-sm text-slate-400">{t.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
