import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const courseCategories = [
  {
    title: "IELTS Preparation",
    description:
      "This IELTS Preparation course is designed to help you confidently achieve your desired band score by focusing on all four key modules of the exam: Listening, Reading, Writing, and Speaking. Whether you are aiming for academic or general training, this course provides a structured and immersive learning experience. You’ll receive expert guidance from certified instructors, engage in real-time interactive sessions, and gain access to a wealth of test resources, including timed mock exams and section-specific strategies. From mastering complex reading passages to developing fluent speaking responses, every aspect of this program is aimed at building your test-taking skills and boosting your overall performance.",
    image: "/images/Ielts.jpg",
    color: "from-blue-500 to-blue-700",
    icon: "🎯",
    details:
      "Our IELTS course provides detailed guidance on Listening, Reading, Writing, and Speaking. Benefit from experienced trainers, real-time mock tests, and individual feedback.",
  },
  {
    title: "PTE Classes",
    description:
      "Our PTE Academic course offers a focused and tech-driven learning experience designed to help you excel in Speaking, Writing, Reading, and Listening. With expert instructors and AI-scored mock tests, you’ll get precise insights into your performance. The course includes interactive practice modules, real-time assessments, and strategies tailored to the PTE format. Whether you're new to the test or aiming to improve your score, this program builds your confidence and accuracy in every section through structured lessons and personalized feedback.",
    image: "/images/images (5).jpg",
    color: "from-green-500 to-green-700",
    icon: "📚",
    details:
      "Comprehensive PTE Academic coaching with AI-scored practice tests, modules-based training, and score-improving hacks for all four sections.",
  },
  {
    title: "TOEFL Coaching",
    description:
      "Designed for students aiming to study or work abroad, our TOEFL Coaching program focuses on fluency, comprehension, and academic English proficiency. You’ll be guided through all four sections—Reading, Listening, Speaking, and Writing—with focused lessons, hands-on exercises, and simulated practice tests. Our expert instructors provide detailed feedback and proven strategies to tackle challenging test formats, boost your confidence, and help you perform your best in a real exam setting.",
    image: "/images/images (4).jpg",
    color: "from-purple-500 to-purple-700",
    icon: "🏆",
    details:
      "Enhance your TOEFL score with structured training, personalized practice sets, and simulated tests under expert supervision.",
  },
  {
    title: "Japanese Language (JLPT)",
    description:
      "This JLPT preparation course is ideal for learners at all levels—from complete beginners to advanced students targeting N1. Taught by certified instructors, the course is aligned with the JLPT format and emphasizes reading, writing, listening, grammar, and vocabulary. You’ll gain practical language skills through engaging lessons and activities, while developing the fluency and comprehension required to succeed in each level of the JLPT exam. Cultural context and communication techniques are integrated to enhance real-world language use.",
    image: "/images/japan.jpg",
    color: "from-red-500 to-red-700",
    icon: "🌸",
    details:
      "Learn to read, write, speak, and listen to Japanese proficiently with native trainers and JLPT-aligned curriculum from N5 to N1.",
  },
  {
    title: "Korean Language (TOPIK)",
    description:
      "Our Korean Language course is crafted to support learners from beginner to advanced levels in preparing for the TOPIK exam. With immersive classroom sessions, vocabulary and grammar mastery, and regular conversation practice, students build both academic and everyday fluency. Whether you're preparing for study, travel, or work, this course provides the structure and depth needed to confidently attempt TOPIK levels I and II, supported by expert instruction and cultural insights.",
    image: "/images/Korea.jpg",
    color: "from-indigo-500 to-indigo-700",
    icon: "🎌",
    details:
      "Our Korean course prepares you for TOPIK with immersive language sessions, grammar drills, and vocabulary building tailored for every level.",
  }
];

export default function Courses() {
  const [selectedCourse, setSelectedCourse] = useState(null);

  return (
    <div className="bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 min-h-screen font-sans">
      {/* Hero Section */}
      <div className="flex flex-col md:flex-row items-center justify-between px-6 md:px-16 py-14 bg-[#e8f9f9]">
        <div className="md:w-1/2 space-y-5">
          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-extrabold text-gray-900 leading-snug"
          >
            Choose a course to <br /> shape your future
          </motion.h1>
          <p className="text-gray-700 text-base">
            As Nepal’s leading education consultancy, we help students secure
            admission to top institutions worldwide.
          </p>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="md:w-1/2 mt-10 md:mt-0"
        >
          <img
            src="/images/AboutHero.jpg"
            alt="Global education banner"
            className="w-full h-auto rounded-2xl shadow-xl"
          />
        </motion.div>
      </div>

      {/* Courses Section */}
      {courseCategories.map((course, idx) => (
        <div key={idx} className="max-w-7xl mx-auto px-6 py-12">
          <div
            className={`flex flex-col ${
              idx % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"
            } items-center gap-10`}
          >
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: idx % 2 === 1 ? 50 : -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="md:w-1/2 space-y-4"
            >
              <h2 className="text-3xl font-bold text-gray-900">
                {course.icon} {course.title}
              </h2>
              <p className="text-gray-700">{course.description}</p>
              <button
                onClick={() => setSelectedCourse(course)}
                className="mt-4 px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl hover:from-orange-600 hover:to-red-600 transition"
              >
                Learn More
              </button>
            </motion.div>

            {/* Image Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="md:w-1/2"
            >
              <div className="w-full h-64">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover rounded-xl shadow-lg"
                />
              </div>
            </motion.div>
          </div>
        </div>
      ))}

      {/* Modal */}
      <AnimatePresence>
        {selectedCourse && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white max-w-lg w-full p-8 rounded-2xl shadow-2xl relative"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedCourse(null)}
                className="absolute top-3 right-4 text-gray-500 hover:text-red-600 text-3xl font-bold"
              >
                &times;
              </button>

              {/* Modal Content */}
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                {selectedCourse.title}
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {selectedCourse.details}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
