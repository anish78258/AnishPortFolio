import { RevealOnScroll } from "../RevealOnScroll";

export const About = () => {
  const frontendSkills = [
    "React.js",
    "Next.js",
    "JavaScript",
    "TypeScript",
    "Tailwind CSS",
    "HTML",
    "CSS"
  ];

  const backendSkills = [
    "Node.js",
    "Express.js",
    "MongoDB",
    "PostgreSQL",
    "Prisma",
    "NeonDB",
    "Cloudinary",
    "Clerk",
    "Appwrite",
    "Socket.IO"
  ];

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <RevealOnScroll>
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
            About Me
          </h2>

          <div className="rounded-xl p-8 border-white/10 border hover:-translate-y-1 transition-all">
            <p className="text-gray-300 mb-6">
              I am a passionate full-stack developer skilled in MERN and Next.js,
              focused on building scalable platforms, SaaS tools, and real-time
              applications. I enjoy turning ideas into clean, performant, and
              user-focused products. With strong fundamentals in DSA, databases,
              and modern frameworks, I aim to build solutions that are both
              technically efficient and delightful to use.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Frontend */}
              <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                <h3 className="text-xl font-bold mb-4">Frontend</h3>
                <div className="flex flex-wrap gap-2">
                  {frontendSkills.map((tech, key) => (
                    <span
                      key={key}
                      className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 
                        hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Backend */}
              <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                <h3 className="text-xl font-bold mb-4">Backend</h3>
                <div className="flex flex-wrap gap-2">
                  {backendSkills.map((tech, key) => (
                    <span
                      key={key}
                      className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 
                        hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Education + Achievements Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">

            {/* Education */}
            <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
              <h3 className="text-xl font-bold mb-4">🏫 Education</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>
                  <strong>B.Tech in Chemical Engineering</strong> – MNNIT Allahabad (2022–2026)
                </li>
                <li><strong>CGPA:</strong> 8.05 (till 6th semester)</li>
                <li><strong>Relevant Coursework:</strong></li>
                <li>Data Structures and Algorithms</li>
                <li>Object Oriented Programming</li>
                <li>Operating Systems</li>
                <li>Database Management Systems</li>
              </ul>
            </div>

            {/* Achievements */}
            <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
              <h3 className="text-xl font-bold mb-4">💼 Achievements</h3>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>Second Runner-Up at Code Indrome (100+ teams)</li>
                <li>6th Rank in an inter-college Hackathon at United University</li>
                <li>Solved <strong>450+ DSA problems</strong> on LeetCode</li>
                <li>10th Rank in Jharkhand Engineering Entrance Exam (JCECEB)</li>
              </ul>
            </div>

          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
