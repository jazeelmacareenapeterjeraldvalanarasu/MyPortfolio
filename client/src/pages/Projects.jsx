
import { useEffect, useState } from 'react';
import ScrollReveal from '../components/ScrollReveal';
import SectionTitle from '../components/SectionTitle';

const defaultThemes = [
  'project-dark',
  'project-light',
  'project-sage',
  'project-sand'
];

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch(
          'http://localhost:3000/api/projects'
        );

        if (!response.ok) {
          throw new Error('Unable to load projects.');
        }

        const data = await response.json();

        setProjects(
          Array.isArray(data) ? data : data.projects || data.data || []
        );
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return (
    <section className="container page-section projects-page">

      <SectionTitle
        eyebrow="PROJECTS"
        title={<>Built for the web,<br /><em>built to work.</em></>}
        text="A selection of software, web and data projects — shown with the technical thinking behind each one."
      />

      {loading && <p>Loading projects...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && projects.length === 0 && (
        <p>No projects have been added yet.</p>
      )}

      <div className="project-list">
        {projects.map((p, i) => (
          <ScrollReveal
            className={`project-feature ${
              p.theme || defaultThemes[i % defaultThemes.length]
            }`}
            key={p._id || p.title}
            delay={i * 70}
          >

            <div className="project-art-wrap">

              <div className="project-index">
                <span>{p.type || 'Portfolio project'}</span>
                <i />
              </div>

              <div className="project-art">
                {p.image ? (
                  <img
                    src={p.image}
                    alt={`${p.title} project visual`}
                  />
                ) : (
                  <div className="project-art-placeholder">
                    <span>PROJECT {String(i + 1).padStart(2, '0')}</span>
                    <h3>{p.title}</h3>
                  </div>
                )}
              </div>

              <div className="project-art-caption">
                <span>{p.accent || 'Project showcase'}</span>
                <span className="project-art-arrow">↗</span>
              </div>

            </div>

            <div className="project-copy">

              <div className="project-meta">
                <span>{p.type || 'Portfolio project'}</span>
                <span>Project</span>
              </div>

              <h2>{p.title}</h2>

              <p>{p.description}</p>

              {p.role && (
                <div className="project-role">
                  <span>ROLE</span>
                  <p>{p.role}</p>
                </div>
              )}

              {p.tags?.length > 0 && (
                <div className="tag-row">
                  {p.tags.map((tag, index) => (
                    <span key={`${tag}-${index}`}>{tag}</span>
                  ))}
                </div>
              )}

            </div>

          </ScrollReveal>
        ))}
      </div>

    </section>
  );
}
