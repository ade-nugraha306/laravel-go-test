import { Head } from "@inertiajs/react";

type Feature = { title: string; description: string };
type Props = {
  hero: { title: string; subtitle: string };
  features: Feature[];
};

export default function Landing({ hero, features }: Props) {
  return (
    <>
      <Head title="Beranda" />

      <div className="navbar bg-base-100 shadow-sm px-6">
        <div className="flex-1 text-xl font-bold">example-app</div>
        <a href="#features" className="btn btn-ghost">Fitur</a>
        <a href="#cta" className="btn btn-primary">Mulai</a>
      </div>

      <section className="hero min-h-[70vh] bg-base-200">
        <div className="hero-content text-center">
          <div className="max-w-xl">
            <h1 className="text-5xl font-bold">{hero.title}</h1>
            <p className="py-6">{hero.subtitle}</p>
            <a href="#cta" className="btn btn-primary">Coba sekarang</a>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="mb-8 text-center text-3xl font-bold">Fitur</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="card bg-base-100 shadow">
              <div className="card-body">
                <h3 className="card-title">{f.title}</h3>
                <p>{f.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="cta" className="bg-primary py-16 text-center text-primary-content">
        <h2 className="text-3xl font-bold">Siap mulai?</h2>
        <a href="#" className="btn mt-6">Hubungi kami</a>
      </section>

      <footer className="footer footer-center bg-base-300 p-6 text-base-content">
        <p>© {new Date().getFullYear()} example-app</p>
      </footer>
    </>
  );
}
