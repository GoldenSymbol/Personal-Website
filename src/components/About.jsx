export default function About() {
  return (
    <section
      id="about"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900"
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 dark:text-white mb-6">
          About Me
        </h2>
        <div className="prose prose-slate dark:prose-invert max-w-none">
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
            I'm a software developer with a passion for building applications that make a difference.
            My journey in tech has taken me from web development to mobile apps and AI-powered tools.
          </p>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
            When I'm not coding, I enjoy learning about new technologies, contributing to open source,
            and sharing knowledge with the developer community. I believe in writing clean, maintainable
            code and creating intuitive user experiences.
          </p>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            I'm always excited to work on new projects and collaborate with creative minds.
            Feel free to reach out if you'd like to connect!
          </p>
        </div>
      </div>
    </section>
  );
}
