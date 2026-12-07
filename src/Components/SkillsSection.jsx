import { useState } from 'react';
import { BarChart3, Code2, Layers, Layout, Server, Wrench } from 'lucide-react';
import { cn } from '../lib/utils';

const skillGroups = [
  {
    id: 'frontend',
    title: 'Frontend',
    icon: Layout,
    skills: [
      'React.js',
      'Next.js',
      'Vite',
      'Tailwind CSS',
      'Framer Motion',
      'GSAP',
      'Lenis',
      'Lucide React',
      'clsx',
      'Redux',
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Databases',
    icon: Server,
    skills: [
      'Node.js',
      'Express.js',
      'FastAPI',
      'Mongoose',
      'SQLAlchemy',
      'REST APIs & JSON',
      'JWT Authentication',
      'MongoDB',
      'MySQL',
    ],
  },
  {
    id: 'languages',
    title: 'Languages',
    icon: Code2,
    skills: ['JavaScript', 'TypeScript', 'Python', 'C++', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    id: 'ml-bi',
    title: 'Machine Learning & BI',
    icon: BarChart3,
    skills: ['scikit-learn (RandomForest, Demand Forecasting)', 'Power BI'],
  },
  {
    id: 'tools',
    title: 'Tools & Platforms',
    icon: Wrench,
    skills: ['Git', 'GitHub', 'ESLint', 'Shopify (Liquid)', 'AWS', 'Vercel', 'Netlify'],
  },
  {
    id: 'concepts',
    title: 'Core Concepts',
    icon: Layers,
    skills: ['OOP', 'Role-Based Access Control', 'Responsive UI', 'SEO', 'Debugging'],
  },
];

const categories = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend & DB' },
  { id: 'languages', label: 'Languages' },
  { id: 'ml-bi', label: 'ML & BI' },
  { id: 'tools', label: 'Tools & Cloud' },
  { id: 'concepts', label: 'Concepts' },
];

const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const visibleGroups = skillGroups.filter(
    (group) => activeCategory === 'all' || group.id === activeCategory
  );

  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          My <span className="text-primary">Skills</span>
        </h2>
        <p className="text-center text-foreground/70 max-w-2xl mx-auto mb-8">
          Full-stack web development, Shopify storefronts, and data-driven applications.
        </p>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              aria-pressed={activeCategory === cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                'px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300 cursor-pointer',
                activeCategory === cat.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card text-foreground/80 border border-border/60 hover:border-primary/50 hover:text-foreground'
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div
          className={cn(
            'grid gap-6',
            visibleGroups.length === 1 ? 'grid-cols-1 max-w-2xl mx-auto' : 'grid-cols-1 md:grid-cols-2'
          )}
        >
          {visibleGroups.map((group) => {
            const Icon = group.icon;
            return (
              <div
                key={group.id}
                className="bg-card p-6 rounded-xl border border-border/50 shadow-xs card-hover text-left"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-semibold text-lg">{group.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-sm rounded-full bg-primary/10 text-foreground/90 border border-border/60 hover:border-primary/50 hover:bg-primary/15 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
