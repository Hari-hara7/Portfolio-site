import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

interface BlogCardProps {
  id?: string;
  title: string;
  excerpt: string;
  slug: string;
  publishedAt: string | number;
}

const BlogCard: React.FC<BlogCardProps> = ({ title, excerpt, slug, publishedAt }) => {
  return (
    <div className="flex flex-col justify-between rounded-2xl bg-neutral-950/70 border border-neutral-800 hover:border-neutral-700 transition-all duration-300 p-6 group">
      <div>
        <div className="flex items-center justify-between text-xs font-mono text-neutral-500 mb-3">
          <span className="px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-400">
            ARTICLE
          </span>
          <span>{new Date(publishedAt).toLocaleDateString()}</span>
        </div>

        <h3 className="text-xl font-semibold text-white tracking-tight mb-2 group-hover:text-neutral-200 transition-colors">
          {title}
        </h3>
        <p className="text-sm text-neutral-400 leading-relaxed line-clamp-3 mb-6">
          {excerpt}
        </p>
      </div>

      <div>
        <Link
          to={`/blog/${slug}`}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white text-black font-medium text-xs hover:bg-neutral-200 transition-colors shadow-sm"
        >
          <span>Read Full Article</span>
          <FaArrowRight size={10} />
        </Link>
      </div>
    </div>
  );
};

export default BlogCard;
