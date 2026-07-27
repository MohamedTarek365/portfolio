import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-white dark:bg-zinc-950">
      <h1 className="text-7xl font-extrabold text-slate-900 dark:text-white">
        404
      </h1>

      <h2 className="mt-4 text-2xl font-semibold text-slate-800 dark:text-zinc-100">
        Page Not Found
      </h2>

      <p className="mt-3 max-w-md text-slate-600 dark:text-zinc-400">
        Sorry, the page you're looking for doesn't exist or may have been moved.
      </p>

      <Link
        to="/"
        className="mt-8 rounded-lg bg-slate-900 px-6 py-3 text-white transition hover:bg-slate-700 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
      >
        ← Back to Home
      </Link>
    </main>
  );
}