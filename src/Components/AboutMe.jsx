import Resume from '../assets/Vanshika Jain Resume.pdf';
import { Briefcase, Code, GraduationCap } from 'lucide-react';

const AboutMe = () => {
  return (
    <section id="about" className="py-20 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary">Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-left">
            <h3 className="text-2xl font-semibold">
              Building Full-Stack Web Apps &amp; Storefronts
            </h3>

            <p className="text-foreground/90 leading-relaxed">
              Hi, I&apos;m Vanshika Jain — a full-stack and Shopify developer who enjoys turning
              complex requirements into fast, reliable web applications. I work across React,
              Next.js, TypeScript, Tailwind CSS, Node.js, and FastAPI, backed by MongoDB and MySQL.
            </p>
            <p className="text-foreground/90 leading-relaxed">
              Previously a Shopify Developer at Quickflo, I&apos;m currently pursuing my BCA at
              JECRC University, Jaipur (8.90 CGPA) while building full-stack products ranging from
              B2B ERPs and community portals to animated brand websites.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a href="#contact" className="cosmic-button text-center">
                Get In Touch
              </a>
              <a
                href={Resume}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2 rounded-full border border-primary text-foreground hover:bg-primary/10 transition-colors duration-300 text-center"
              >
                Download Resume
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10 shrink-0">
                  <Code className="text-primary h-6 w-6" aria-hidden="true" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Full-Stack Web Development</h4>
                  <p className="text-foreground/80 text-sm mt-1">
                    Building end-to-end applications with React, Next.js, Node.js, FastAPI,
                    MongoDB, and MySQL.
                  </p>
                </div>
              </div>
            </div>

            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10 shrink-0">
                  <Briefcase className="text-primary h-6 w-6" aria-hidden="true" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">
                    Shopify Developer — Quickflo{' '}
                    <span className="text-xs font-normal text-primary">(Jul – Oct 2026)</span>
                  </h4>
                  <p className="text-foreground/80 text-sm mt-1">
                    Built responsive Shopify storefronts using Liquid, REST APIs, and JSON data,
                    and shipped live store updates via Git and GitHub.
                  </p>
                </div>
              </div>
            </div>

            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10 shrink-0">
                  <GraduationCap className="text-primary h-6 w-6" aria-hidden="true" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Education &amp; Achievements</h4>
                  <p className="text-foreground/80 text-sm mt-1">
                    BCA at JECRC University (8.90 CGPA), Infosys Springboard React.js certified, and
                    Smart India Hackathon 2024 participant (&ldquo;Travel Buddy&rdquo;).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
