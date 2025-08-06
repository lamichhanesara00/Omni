import React, { useRef, useState } from "react";
import { CheckCircle, ChevronDown, ChevronUp } from "lucide-react";

const RequirementCard = ({ title, items, bgColor }) => (
  <div className={`rounded-lg p-6 shadow-md ${bgColor}`}>
    <h3 className="text-xl font-semibold mb-4 text-[#1A1A1A]">{title}</h3>
    <ul className="space-y-3 text-sm text-gray-800">
      {items.map((item, idx) => (
        <li key={idx} className="flex items-start gap-2">
          <CheckCircle className="text-green-600 w-4 h-4 mt-1" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

export default function StudyJapan() {
  const form = useRef();
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

 const faqs = [
  {
    question: "Do I need to speak Japanese to study in Japan?",
    answer:
      "Not necessarily. Many Japanese universities, especially at the graduate level, offer programs fully taught in English. This is especially common in STEM, Business, and International Studies fields. However, most undergraduate programs and everyday life outside the classroom require some knowledge of Japanese. Therefore, it is highly recommended to learn basic Japanese for daily activities like shopping, commuting, medical appointments, and part-time work. Even for English-taught programs, learning Japanese can enhance your cultural experience and job prospects in Japan after graduation."
  },
  {
    question: "What are the language requirements?",
    answer:
      "Language requirements depend on the medium of instruction. For Japanese-taught programs, universities usually require JLPT (Japanese Language Proficiency Test) Level N2 or N1. Some vocational colleges or language schools may accept N3 or offer language training as part of the program. For English-taught programs, students are typically required to submit IELTS (minimum 5.5–6.5), TOEFL iBT (around 70–90), or equivalent scores. Some institutions may waive the English test requirement if previous education was in English or based on interview performance."
  },
  {
    question: "Can I work part-time in Japan while studying?",
    answer:
      "Yes, international students with a valid Student Visa are allowed to work part-time in Japan after applying for a work permit from the immigration office. You can work up to **28 hours per week** during the academic term and up to **40 hours per week during official vacations**. Typical part-time jobs include convenience store staff, restaurant assistants, delivery, and language tutoring. Japanese language ability is often required for many roles, so learning the language can expand your work opportunities. Note that working beyond the legal hours can result in visa cancellation, so it’s important to follow the rules strictly."
  },
  {
    question: "Are there scholarships for Nepalese students?",
    answer:
      "Yes, Japan offers several scholarship opportunities for Nepalese and international students. The most prestigious is the **MEXT (Monbukagakusho) Scholarship**, which covers full tuition, a monthly living stipend, and airfare. Other popular options include **JASSO (Japan Student Services Organization)** scholarships, which offer monthly allowances and travel assistance. Many universities also offer **entrance and merit-based scholarships**, which can reduce tuition fees by 30% to 100%. Some private foundations in Japan also support students based on academic performance or financial need."
  },
  {
    question: "How much does it cost to study in Japan?",
    answer:
      "Studying in Japan is relatively affordable compared to many Western countries. Annual **tuition fees** at public universities range from **$4,000 to $6,000**, while private universities may charge **$7,000 to $10,000** depending on the course and institution. **Living costs** vary by city — students in Tokyo may spend **$800–$1,200 per month**, while those in smaller cities like Fukuoka or Sapporo may need **$600–$900 per month**. This includes rent, food, utilities, transport, and personal expenses. Most universities offer dormitory options, which are cheaper than private apartments."
  },
  {
    question: "What visa do I need to study in Japan?",
    answer:
      "To study in Japan, you need a **Student Visa (留学ビザ)**. The application process involves submitting a university admission letter, financial documents showing ability to cover tuition and living costs, and a **Certificate of Eligibility (COE)** issued by the Japanese Immigration Bureau. The university usually applies for the COE on your behalf. Once you receive the COE, you must submit it along with your passport, visa application form, and photo to the Japanese embassy or consulate in your country. The Student Visa is usually granted for one year and can be extended based on the duration of your program."
  }
];


  const sendWhatsApp = (e) => {
    e.preventDefault();
    const formData = new FormData(form.current);
    const name = formData.get("user_name");
    const email = formData.get("user_email");
    const phone = formData.get("user_phone");
    const preferredStudy = formData.get("preferred_study");
    const message = formData.get("message");

    const whatsappMessage = `Hello Omni Global,%0A%0AI am interested in studying in Japan. Here are my details:%0A%0AName: ${name}%0AEmail: ${email}%0APhone: ${phone}%0APreferred Study: ${preferredStudy}%0AMessage: ${message}%0A%0APlease get in touch with me.`;

    const whatsappURL = `https://wa.me/9779868566333?text=${whatsappMessage}`;
    window.open(whatsappURL, "_blank");
    form.current.reset();
  };

  return (
    <>
      {/* HERO SECTION */}
      <div
        className="min-h-screen bg-cover bg-center relative"
        style={{ backgroundImage: "url('/images/japan.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/60 z-0" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-20">
          <div className="text-white space-y-6">
            <h4 className="text-lg font-medium bg-white/20 inline-block px-3 py-1 rounded-full">
              Study in Japan
            </h4>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight text-white drop-shadow-lg">
              Discover Quality Education & Culture
            </h1>
            <p className="text-lg md:text-xl max-w-lg text-gray-100">
              Explore world-class universities, innovation, and rich cultural
              experiences with Omni Global’s expert support.
            </p>
            <a
              href="#form"
              className="inline-block bg-[#FF6B00] hover:bg-[#FF8533] text-white font-semibold py-3 px-6 rounded-full transition duration-300"
            >
              Get Free Consultation
            </a>
          </div>

          {/* FORM */}
          <div id="form" className="bg-white/95 rounded-lg p-6 shadow-xl">
            <h3 className="text-xl font-bold text-[#005B99] mb-4">
              Start Your Japan Journey
            </h3>
            <form ref={form} onSubmit={sendWhatsApp} className="space-y-4">
              <input
                type="text"
                name="user_name"
                placeholder="Your Full Name"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
              />
              <input
                type="email"
                name="user_email"
                placeholder="Email Address"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
              />
              <input
                type="tel"
                name="user_phone"
                placeholder="Phone Number"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
              />
              <select
                name="preferred_study"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
              >
                <option value="">Select Preferred Study</option>
                <option>Undergraduate</option>
                <option>Postgraduate</option>
                <option>PhD</option>
              </select>
              <textarea
                name="message"
                placeholder="Tell us about your study plans"
                rows="3"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg"
              ></textarea>
              <button
                type="submit"
                className="w-full bg-[#FF6B00] hover:bg-[#FF8533] text-white font-semibold py-3 rounded-lg"
              >
                Submit Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* JAPAN POSTER IMAGE */}
      <section className="bg-white py-20 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <img
            src="/images/Study Japan.jpg"
            alt="Study in Japan Poster"
            className="rounded-xl shadow-md w-full object-cover"
          />
          <div className="space-y-4">
            <h3 className="text-3xl font-bold text-[#FF6B00]">
              Japan Study (Vocational + Academic)
            </h3>
            <ul className="text-gray-700 space-y-2 list-disc list-inside">
              <li>GPA: 2.8 minimum</li>
              <li>GAP up to 3–4 years accepted</li>
              <li>JLPT N5/N4 for vocational / N2 for academic</li>
              <li>Part-time job allowed during study</li>
              <li>COE and university admission required</li>
            </ul>
            <button className="mt-4 bg-[#FF6B00] hover:bg-[#FF8533] text-white px-6 py-3 rounded-lg text-sm font-semibold transition">
              Apply for Next Intake
            </button>
          </div>
        </div>
      </section>

      {/* REQUIREMENTS */}
      <section className="py-20 px-4 bg-[#F9FAFB]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-[#002244] mb-4">
            Japan Study Requirements
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Ensure you meet academic, financial, and visa requirements before
            applying.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <RequirementCard
              title="Academic Requirements"
              bgColor="bg-blue-50"
              items={[
                "Completed +2 with strong GPA",
                "Bachelor's degree for master's programs",
                "Academic transcripts and certificates",
              ]}
            />
            <RequirementCard
              title="Language/Test Requirements"
              bgColor="bg-green-50"
              items={[
                "JLPT N2/N1 for Japanese programs",
                "IELTS 6.0+ or TOEFL for English programs",
                "University-specific entrance tests",
              ]}
            />
            <RequirementCard
              title="Financial Requirements"
              bgColor="bg-yellow-50"
              items={[
                "Proof of financial capacity for tuition + living",
                "Minimum $10,000 in savings or sponsorship",
                "Scholarship documents (if any)",
              ]}
            />
            <RequirementCard
              title="Visa Requirements"
              bgColor="bg-red-50"
              items={[
                "Certificate of Eligibility (COE)",
                "Letter of Acceptance",
                "Student Visa Application and Fees",
                "Proof of financial support",
              ]}
            />
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold text-[#002244]">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 mt-2">
            Common questions answered to help you prepare for Japan study.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center px-5 py-4 text-left text-[#FF6B00] font-semibold text-lg sm:text-xl"
              >
                {faq.question}
                {openIndex === index ? (
                  <ChevronUp size={20} className="text-[#FF6B00]" />
                ) : (
                  <ChevronDown size={20} className="text-[#FF6B00]" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-5 pb-4 text-gray-700 text-sm sm:text-base">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
