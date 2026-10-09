import React, { useState, useEffect } from "react";
import Hero from "../../components/Student/Hero";
import CoursesSection from "../../components/Student/CoursesSection";
import Footer from "../../components/Student/Footer";
import { HomePageLoading } from "../../components/Student/LoadingEffects";

const Home = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  const scrollToInput = () => {
    const element = document.getElementById("learning-input");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
      const textarea = element.querySelector("textarea");
      if (textarea) textarea.focus();
    }
  };

  if (isLoading) {
    return <HomePageLoading />;
  }

  return (
    <div className="flex flex-col items-center w-full min-h-screen bg-white">
      {/* 1. Hero Section with Centered Learning Goal Input */}
      <Hero />

      {/* 2. Section A — Why LearnFlow? */}
      <section id="why-learnflow" className="w-full py-20 bg-gray-50/60 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-xs font-bold text-blue-600 uppercase tracking-widest">
              The Real Problem
            </h2>
            <p className="mt-2 text-2xl sm:text-3xl font-bold text-gray-900">
              Why traditional online learning gets abandoned
            </p>
            <p className="mt-3 text-sm text-gray-600">
              Most students don't quit because of lack of desire, but because of friction in the learning process.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-2xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center font-bold">
                01
              </div>
              <h3 className="text-base font-bold text-gray-900">
                Rigid, Generic Roadmaps
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Standard roadmaps treat every learner identically, ignoring your existing background and personal schedule.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-2xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                02
              </div>
              <h3 className="text-base font-bold text-gray-900">
                Daily Decision Fatigue
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Wasting mental energy deciding which tutorial or topic to tackle next leads to analysis paralysis.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-2xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
                03
              </div>
              <h3 className="text-base font-bold text-gray-900">
                Disconnected Systems
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Tutorials, personal notes, practice exercises, and calendar reminders live in separate, siloed tools.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-2xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                04
              </div>
              <h3 className="text-base font-bold text-gray-900">
                Answer-Spoiling AI
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Generic chatbots dump complete answers instantly instead of guiding critical thinking and step-by-step reasoning.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Section B — How LearnFlow Works */}
      <section id="how-it-works" className="w-full py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-xs font-bold text-blue-600 uppercase tracking-widest">
              Simple 4-Step Process
            </h2>
            <p className="mt-2 text-2xl sm:text-3xl font-bold text-gray-900">
              How LearnFlow transforms your goal into mastery
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            <div className="flex flex-col items-center text-center space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-bold text-lg shadow-md shadow-blue-500/20">
                1
              </div>
              <h3 className="text-base font-bold text-gray-900">
                Describe Your Goal
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Tell LearnFlow what skill you want, your current knowledge level, and how much time you have.
              </p>
            </div>

            <div className="flex flex-col items-center text-center space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-bold text-lg shadow-md shadow-indigo-500/20">
                2
              </div>
              <h3 className="text-base font-bold text-gray-900">
                Get a Structured Course
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Gemini constructs an end-to-end curriculum with ordered chapters, focused lectures, and durations.
              </p>
            </div>

            <div className="flex flex-col items-center text-center space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-blue-500 text-white flex items-center justify-center font-bold text-lg shadow-md shadow-blue-400/20">
                3
              </div>
              <h3 className="text-base font-bold text-gray-900">
                Follow Your Schedule
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                LearnFlow distributes material into daily study sessions tailored to your realistic availability.
              </p>
            </div>

            <div className="flex flex-col items-center text-center space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-teal-600 text-white flex items-center justify-center font-bold text-lg shadow-md shadow-teal-500/20">
                4
              </div>
              <h3 className="text-base font-bold text-gray-900">
                Learn, Practice & Grow
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Work through lectures, take notes, mark completed sessions, and monitor steady daily progress.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Section C — Product Capabilities */}
      <section id="features" className="w-full py-20 bg-gray-50/70 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-xs font-bold text-blue-600 uppercase tracking-widest">
              Core Capabilities
            </h2>
            <p className="mt-2 text-2xl sm:text-3xl font-bold text-gray-900">
              Built for consistent, distraction-free study
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-7 rounded-2xl border border-gray-200/80 shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center text-sm font-semibold">
                  ✓
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100">
                  Live Now
                </span>
              </div>
              <h3 className="text-base font-bold text-gray-900">
                Personalized AI Course Generation
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Powered by Gemini on the backend. Outputs strictly validated course structures with chapters and lectures.
              </p>
            </div>

            <div className="bg-white p-7 rounded-2xl border border-gray-200/80 shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center text-sm font-semibold">
                  ✓
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100">
                  Live Now
                </span>
              </div>
              <h3 className="text-base font-bold text-gray-900">
                Coherent Curriculum Design
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Organized progression from fundamentals to practical projects with estimated durations and concept notes.
              </p>
            </div>

            <div className="bg-white p-7 rounded-2xl border border-gray-200/80 shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center text-sm font-semibold">
                  ✓
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100">
                  Live Now
                </span>
              </div>
              <h3 className="text-base font-bold text-gray-900">
                Student Course Enrollment & Player
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Save generated courses directly to your student account, track lecture completion, and manage enrollments.
              </p>
            </div>

            <div className="bg-white p-7 rounded-2xl border border-gray-200/80 shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center text-sm font-semibold">
                  🗓️
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                  Phase 2 Roadmap
                </span>
              </div>
              <h3 className="text-base font-bold text-gray-900">
                Calendar Scheduling & Reminders
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Automatic generation of study calendar blocks and reminders based on your target days and available study time.
              </p>
            </div>

            <div className="bg-white p-7 rounded-2xl border border-gray-200/80 shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center text-sm font-semibold">
                  🧠
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                  Phase 3 Roadmap
                </span>
              </div>
              <h3 className="text-base font-bold text-gray-900">
                Socratic AI Learning Companion
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                A context-aware tutor that provides gentle hints and develops your problem-solving reasoning instead of giving answers away.
              </p>
            </div>

            <div className="bg-white p-7 rounded-2xl border border-gray-200/80 shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center text-sm font-semibold">
                  📊
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                  Phase 4 Roadmap
                </span>
              </div>
              <h3 className="text-base font-bold text-gray-900">
                Daily Streaks & Consistency Insights
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Actionable metrics on hours studied, completed lectures, quiz scores, and personal milestones.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Existing Community & Educator Course Catalog */}
      <section className="w-full py-16 bg-white border-t border-gray-100">
        <CoursesSection />
      </section>

      {/* 6. Section D — Final Call to Action */}
      <section className="w-full py-20 bg-gradient-to-b from-blue-50/60 to-white border-t border-gray-100 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Your next skill starts with one goal.
          </h2>
          <p className="text-base text-gray-600 max-w-xl mx-auto">
            Stop wandering through fragmented playlists. Create your structured learning path right now.
          </p>
          <div>
            <button
              onClick={scrollToInput}
              className="inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer"
            >
              <span>Build My Learning Path</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* 7. Footer */}
      <Footer />
    </div>
  );
};

export default Home;
