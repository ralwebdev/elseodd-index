import { Link } from 'react-router-dom';
export default function NotFoundPage() {
  return <section className="max-w-3xl mx-auto px-5 sm:px-8 py-20 sm:py-28"><h1 className="text-3xl font-bold">Page not found.</h1><p className="text-[#747985] mt-3">This page could not be found.</p><Link className="inline-block mt-6 text-[#2684FF] focus-visible:ring-2 focus-visible:ring-[#2684FF]" to="/">Back to Home</Link></section>;
}
