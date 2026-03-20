export default function Hero() {
  const handleResumeClick = () => {
    window.open('#', '_blank');
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center pt-16 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900"
    >
      <div className="max-w-4xl mx-auto text-center">
        <div className="animate-slide-up">
          <p className="text-indigo-600 dark:text-indigo-400 font-medium mb-2">Hello, I'm</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-800 dark:text-white mb-4">
            Your Name
          </h1>
          <p className="text-xl sm:text-2xl text-slate-600 dark:text-slate-300 mb-2">
            Software Developer
          </p>
          <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
            Building meaningful products with clean code and modern technologies.
            Passionate about full-stack development, AI, and creating great user experiences.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Get in Touch
            </a>
            <button
              onClick={handleResumeClick}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 font-medium hover:border-indigo-500 dark:hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download Resume
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
