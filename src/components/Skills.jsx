const skillCategories = [
  {
    title: 'Languages',
    skills: ['Python', 'C', 'C++', 'JavaScript', 'SQL', 'Assembly(MIPS)'],
  },
  {
    title: 'Backend & Web',
    skills: ['Node.js', 'REST APIs', 'HTML/CSS'],
  },
  {
    title: 'Data & AI',
    skills: ['NLP', 'TF-IDF', 'Cosine similarity', 'Pandas', 'Numpy']
  },
  {
    title: 'Databases',
    skills: ['SQL', 'Firebase', 'Real - time Database'],
  },
  {
    title: 'Tools / Environments',
    skills: ['Git', 'Github', 'VS Code', 'PyCharm', 'Visual Studio', 'Jupyter Notebook', 'Eclipse', 'Android Studio']
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-900"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 dark:text-white mb-2">
          Skills
        </h2>
        <p className="text-slate-600 dark:text-slate-400 mb-12 max-w-2xl">
          Technologies and tools I work with to bring ideas to life.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="p-6 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors"
            >
              <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-3">
                {category.title}
              </h3>
              <ul className="space-y-2">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="text-slate-600 dark:text-slate-400 flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
