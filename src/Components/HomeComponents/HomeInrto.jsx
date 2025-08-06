import React, { useState } from "react";
import { Plus, Minus, ArrowRight } from "lucide-react";

export default function HomeIntro() {
  const faqs = [
    {
      question: "What services does Omni Global provide?",
      answer:
        "Omni Global offers a holistic suite of student-focused services tailored to ensure a successful and stress-free study abroad experience. Our core offerings include personalized university and course selection based on your academic background and career goals, end-to-end support in application processing, guidance on scholarship opportunities, assistance in preparing a strong Statement of Purpose (SOP), and complete documentation support. We also provide expert visa assistance—including mock interviews and documentation reviews—along with pre-departure briefings and post-arrival orientation to help students transition smoothly into their new academic and cultural environment.",
    },
    {
      question: "How do I apply for a student visa to Japan?",
      answer:
        "Applying for a student visa to Japan can be a complex process, but Omni Global makes it seamless. We begin by helping you secure admission at a recognized Japanese institution. Once your admission is confirmed, we guide you in gathering all necessary documents, such as financial proofs, academic transcripts, and health records. Our team assists in completing the visa application forms accurately, and we provide training and resources for the visa interview to ensure you're fully prepared. We stay updated with the latest embassy guidelines to maximize your visa approval chances and minimize processing delays.",
    },
    {
      question:
        "What are the eligibility requirements for studying in Finland?",
      answer:
        "Eligibility for studying in Finland varies depending on the university and the specific program you choose. Generally, students must have completed a recognized secondary or undergraduate education with strong academic performance. Proficiency in English is required, often demonstrated through tests like IELTS or TOEFL, especially for English-taught programs. Additionally, students must show proof of sufficient funds to cover tuition fees and living expenses. Some universities may also require entrance exams, motivational letters, or portfolios, depending on the discipline. Our counselors evaluate your profile in detail and help you meet all necessary prerequisites.",
    },
    {
      question: "What are the costs associated with studying in Korea?",
      answer:
        "Studying in South Korea offers high-quality education at relatively affordable rates compared to many Western countries. Tuition fees typically range between $4,000 to $8,000 USD per academic year, depending on the university and chosen program. In addition to tuition, students should budget approximately $500 to $800 USD per month for living expenses, which include accommodation, food, transportation, and personal expenses. Scholarships and part-time job opportunities are also available for international students to help ease the financial burden. Our advisors assist in identifying cost-effective study plans, applying for scholarships, and managing your budget efficiently.",
    },
    {
      question: "Can Nepalese students work while studying in Cyprus?",
      answer:
        "Yes, Nepalese students are allowed to work while studying in Cyprus, subject to the country’s immigration and labor regulations. During the academic semester, international students can work part-time for up to 20 hours per week in approved sectors such as hospitality, cleaning, and food services. During holiday breaks, students are permitted to work full-time. However, students must ensure their residence permit explicitly allows employment, and they may need to register with the local labor office. At Omni Global, we guide you through the legal and practical aspects of part-time work so that you can balance your academic responsibilities with financial support opportunities.",
    },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-gray-50 py-12 md:py-16 px-4 sm:px-6 lg:px-8">
      {/* Section Heading */}
      <div className="text-center mb-10 md:mb-14">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#FF6B00] mb-3">
          Frequently Asked Questions
        </h2>
        <p className="text-gray-700 max-w-2xl mx-auto text-base sm:text-lg">
          Get answers to common questions about studying abroad and our
          services.
        </p>
      </div>

      {/* FAQ Accordion */}
      <div className="max-w-5xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className={`border-b border-gray-200 ${
              index === faqs.length - 1 ? "border-b-0" : ""
            } hover:bg-gray-50 transition-colors duration-200`}
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex justify-between items-center px-6 py-5 text-left focus:outline-none focus:bg-gray-50"
            >
              <span className="text-[#FF6B00] font-semibold text-lg md:text-2xl pr-4">
                {faq.question}
              </span>
              <div className="flex-shrink-0">
                {openIndex === index ? (
                  <Minus size={20} className="text-[#FF6B00]" />
                ) : (
                  <Plus size={20} className="text-[#FF6B00]" />
                )}
              </div>
            </button>
            {openIndex === index && (
              <div className="px-6 pb-5 text-gray-700 text-base md:text-lg leading-relaxed">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="text-center mt-10">
        <p className="text-gray-800 text-base sm:text-lg mb-2">
          Can't find the answer you're looking for?
        </p>
        <a
          href="/contact"
          className="inline-flex items-center text-[#FF6B00] font-medium hover:underline"
        >
          Contact our advisors for personalized assistance
          <ArrowRight size={16} className="ml-1" />
        </a>
      </div>
    </section>
  );
}
