
import { useEffect, useState } from 'react';
import SectionTitle from '../components/SectionTitle';
import ScrollReveal from '../components/ScrollReveal';

const certs = [
  'Segment Certified CDP Analyst — Twilio',
  'AI Dashboard Using Microsoft Power BI — Skill Nation',
  'Android App Development — National Small Industry Corporation (NSIC)'
];

export default function Education() {
  const [education, setEducation] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchEducation = async () => {
      try {
        const response = await fetch(
          'http://localhost:3000/api/qualifications'
        );

        if (!response.ok) {
          throw new Error('Unable to load education records.');
        }

        const data = await response.json();

        setEducation(
          Array.isArray(data)
            ? data
            : data.qualifications || data.data || []
        );
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEducation();
  }, []);

  return (
    <section className="container page-section education-page">

      <SectionTitle
        eyebrow="EDUCATION"
        title={<>Learning by<br /><em>building.</em></>}
        text="The academic path behind my software development, data and delivery work."
      />

      {loading && <p>Loading education records...</p>}

      {error && <p role="alert">{error}</p>}

      {!loading && !error && (
        <>

          <div className="education-timeline">

            {education.map((item, i) => (
              <ScrollReveal
                className="edu-row"
                key={item._id || item.title}
                delay={i * 100}
              >

                {/* Study period on the timeline */}
                <div className="edu-period">
                  <span>{item.period || 'EDUCATION'}</span>
                </div>

                <div className="edu-dot" />

                {/* Education details */}
                <div className="edu-card">

                  <div className="edu-card-top">
                    <span>{item.college}</span>
                    <b>{item.gpa || ''}</b>
                  </div>

                  <h2>{item.title}</h2>

                  {item.country && (
                    <strong className="edu-country">
                        {item.country}
                    </strong>
                  )}

                  <p>{item.description}</p>

                </div>

              </ScrollReveal>
            ))}

          </div>

          {/* Certifications */}
          <div className="cert-block">

            <div>
              <span className="eyebrow">CERTIFICATIONS</span>
              <h2>Always learning.<br /><em>Always building.</em></h2>
            </div>

            <div className="cert-list">

              {certs.map((cert, i) => (
                <ScrollReveal
                  className="cert-item"
                  key={cert}
                  delay={i * 80}
                >
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  <p>{cert}</p>
                  <b>↗</b>
                </ScrollReveal>
              ))}

            </div>
          </div>

        </>
      )}

    </section>
  );
}
