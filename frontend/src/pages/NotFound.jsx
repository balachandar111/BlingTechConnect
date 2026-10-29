import { Link } from "react-router-dom";
import { ArrowRight, Home, Compass } from "lucide-react";
import { Helmet } from "react-helmet-async";

const NotFound = () => {
  return (
    <>
      <Helmet>
        <title>Page Not Found | Bling Tech Connect</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <section className="relative overflow-hidden bg-linear-to-b from-slate-50 via-white to-white">
        <div className="absolute inset-0 bg-grid" aria-hidden />
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[40rem] h-[40rem] rounded-full bg-indigo-300/30 blur-3xl animate-blob" aria-hidden />

        <div className="relative max-w-3xl mx-auto px-6 py-24 md:py-32 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/90 px-4 py-1.5 text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-indigo-700 shadow-sm">
            <Compass className="w-4 h-4" />
            Error 404
          </span>

          <p className="mt-8 text-[7rem] sm:text-[9rem] font-extrabold leading-none tracking-tighter gradient-text">
            404
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            We couldn’t find that page
          </h1>
          <p className="mt-4 text-lg text-slate-600 leading-relaxed">
            The link may be broken or the page may have moved. Let’s get you back on track.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/"
              className="group inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-indigo-600 to-blue-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-indigo-600/30 transition-all hover:shadow-xl hover:-translate-y-0.5"
            >
              <Home className="w-5 h-5" />
              Back to Home
            </Link>
            <Link
              to="/solutions"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-7 py-3.5 font-semibold text-slate-800 shadow-sm transition-colors hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
            >
              Explore Solutions
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default NotFound;
