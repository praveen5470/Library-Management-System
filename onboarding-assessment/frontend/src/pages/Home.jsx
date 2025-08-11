import { useEffect, useState } from 'react';
import Button from '../components/Button.jsx';
import Card from '../components/Card.jsx';
import heroUrl from '../assets/hero.png';
import { api } from '../services/api.js';
import { Link } from 'react-router-dom';

export default function Home() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await api.get('/api/data');
        if (mounted) setData(res.data);
      } catch (_err) {
        // noop: friendly empty state handled below
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  return (
    <div>
      <section className="bg-white border-b border-border">
        <div className="container py-16 md:py-24 grid md:grid-cols-2 gap-8 items-center">
          <div className="opacity-0 animate-fade-in-up">
            <h1 className="text-3xl md:text-4xl font-extrabold text-secondary tracking-tight">
              {data?.hero?.title || 'Onboarding'}
            </h1>
            <p className="mt-4 text-muted text-base md:text-lg">
              {data?.hero?.subtitle || 'Build fast with best practices.'}
            </p>
            <div className="mt-6 flex gap-3">
              <Link to="/submit">
                <Button>{data?.hero?.ctaLabel || 'Get Started'}</Button>
              </Link>
              <a href="#features" className="text-sm text-secondary hover:text-primary-600 underline-offset-4 hover:underline">Learn more</a>
            </div>
          </div>
          <div className="opacity-0 animate-fade-in">
            <img src={heroUrl} alt="Illustration" className="w-full h-auto rounded-lg border border-border shadow-card" />
          </div>
        </div>
      </section>

      <section id="features" className="container py-16 md:py-24">
        <h2 className="text-2xl md:text-3xl font-bold text-secondary mb-8">Features</h2>
        {loading && <p className="text-muted">Loading...</p>}
        {!loading && (!data?.features?.length ? (
          <p className="text-muted">No features to show.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.features.map((f) => (
              <Card key={f.id} title={f.title} description={f.description} />
            ))}
          </div>
        ))}

        {data?.stats?.length ? (
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-6">
            {data.stats.map((s, idx) => (
              <div key={idx} className="text-center">
                <div className="text-3xl font-extrabold text-secondary">{s.value}</div>
                <div className="text-sm text-muted">{s.label}</div>
              </div>
            ))}
          </div>
        ) : null}
      </section>
    </div>
  );
}