import React from "react";
import { useQuery } from "@apollo/client";
import { GET_BLOGS } from "../graphql/queries";
import BlogCard from "../components/BlogCard";
import { FaExclamationTriangle, FaPen } from "react-icons/fa";
import { Link } from "react-router-dom";
import Chatbot from "../components/Chatbot";

interface BlogItem {
  id: string;
  title: string;
  excerpt: string;
  slug: string;
  publishedAt: string | number;
}

const HomePage: React.FC = () => {
  const { loading, error, data } = useQuery(GET_BLOGS);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-black text-neutral-400 font-mono text-xs">
        Fetching published articles...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col justify-center items-center p-6">
        <div className="p-6 rounded-2xl bg-neutral-950 border border-neutral-800 text-center max-w-md">
          <FaExclamationTriangle className="text-xl text-neutral-400 mx-auto mb-3" />
          <h2 className="text-base font-semibold text-white mb-2">GraphQL Endpoint Notice</h2>
          <p className="text-xs text-neutral-400 font-mono mb-6">
            Unable to fetch remote blogs: {error.message}
          </p>
          <Link
            to="/"
            className="px-4 py-2 rounded-lg bg-white text-black font-medium text-xs hover:bg-neutral-200 transition-colors"
          >
            Return to Portfolio
          </Link>
        </div>
      </div>
    );
  }

  const blogs: BlogItem[] = data?.blogs || [];

  return (
    <div className="min-h-screen bg-black bg-texture-dots text-white pt-24 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-mono text-neutral-500 mb-6">
          <Link to="/" className="hover:text-white transition-colors">HOME</Link>
          <span>/</span>
          <span className="text-neutral-300">BLOGS</span>
        </div>

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-12 border-b border-neutral-800">
          <div>
            <span className="px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-mono text-neutral-400 inline-block mb-4">
              EDITORIAL ARCHIVES
            </span>
            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white">
              Engineering Notes & Thoughts
            </h1>
            <p className="text-sm sm:text-base text-neutral-400 mt-2 max-w-xl">
              Reflections on web systems, database design, software engineering trade-offs, and modern development tools.
            </p>
          </div>

          <Link
            to="/create"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-700 text-xs font-mono transition-colors"
          >
            <FaPen size={11} />
            <span>Write Entry</span>
          </Link>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 pt-12">
          {blogs.map((blog) => (
            <BlogCard key={blog.id} {...blog} />
          ))}
        </div>

        {blogs.length === 0 && (
          <div className="py-20 text-center rounded-2xl bg-neutral-950/40 border border-neutral-850 mt-12">
            <p className="text-base font-semibold text-white">No articles published yet</p>
            <p className="text-xs text-neutral-500 mt-1">Check back shortly for upcoming system writeups.</p>
          </div>
        )}

      </div>

      <Chatbot />
    </div>
  );
};

export default HomePage;
