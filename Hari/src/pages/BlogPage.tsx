import React from "react";
import { useParams, Link } from "react-router-dom";
import { useQuery } from "@apollo/client";
import { GET_BLOG } from "../graphql/queries";
import { FaCalendarAlt, FaArrowLeft } from "react-icons/fa";

const BlogPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { loading, error, data } = useQuery(GET_BLOG, { variables: { slug } });

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-black text-neutral-400 font-mono text-xs">
        Loading article...
      </div>
    );
  }

  if (error || !data?.blog) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col justify-center items-center p-6">
        <div className="p-6 rounded-2xl bg-neutral-950 border border-neutral-800 text-center max-w-md">
          <h2 className="text-base font-semibold text-white mb-2">Article Not Found</h2>
          <p className="text-xs text-neutral-400 font-mono mb-6">
            The requested article could not be loaded or doesn't exist.
          </p>
          <Link
            to="/display"
            className="px-4 py-2 rounded-lg bg-white text-black font-medium text-xs hover:bg-neutral-200 transition-colors"
          >
            Back to Articles
          </Link>
        </div>
      </div>
    );
  }

  const { title, content, publishedAt } = data.blog;

  return (
    <div className="min-h-screen bg-black bg-texture-dots text-white pt-24 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        
        {/* Back Link */}
        <Link
          to="/display"
          className="inline-flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-white transition-colors mb-8"
        >
          <FaArrowLeft size={10} />
          <span>ALL ARTICLES</span>
        </Link>

        {/* Article Container */}
        <article className="p-8 sm:p-12 rounded-2xl bg-neutral-950/70 border border-neutral-800">
          <div className="flex items-center gap-2 text-xs font-mono text-neutral-400 mb-4">
            <FaCalendarAlt size={12} />
            <span>Published {new Date(publishedAt).toLocaleDateString()}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-8">
            {title}
          </h1>

          <div className="text-neutral-300 text-base leading-relaxed space-y-4 pt-6 border-t border-neutral-850">
            <p className="whitespace-pre-line">{content}</p>
          </div>
        </article>

      </div>
    </div>
  );
};

export default BlogPage;
