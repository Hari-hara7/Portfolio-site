import React, { useState } from "react";
import { useMutation } from "@apollo/client";
import { CREATE_BLOG } from "../graphql/mutations";
import { Link } from "react-router-dom";

const CreateBlogPage: React.FC = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [status, setStatus] = useState("DRAFT");

  const [createBlog, { loading, error }] = useMutation(CREATE_BLOG);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createBlog({
        variables: { title, content, excerpt, status },
      });
      alert("Entry created successfully!");
      setTitle("");
      setContent("");
      setExcerpt("");
      setStatus("DRAFT");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-black bg-texture-dots text-white pt-24 pb-24 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="w-full max-w-xl p-8 rounded-2xl bg-neutral-950/80 border border-neutral-800">
        <div className="flex items-center justify-between pb-6 mb-6 border-b border-neutral-850">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block mb-1">
              EDITOR
            </span>
            <h1 className="text-xl font-bold text-white tracking-tight">
              Create New Article Entry
            </h1>
          </div>
          <Link
            to="/display"
            className="text-xs font-mono text-neutral-400 hover:text-white transition-colors"
          >
            Cancel
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-mono text-neutral-400 mb-1.5 uppercase">
              Article Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder="e.g. Architecting Scalable Next.js 15 Applications"
              className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-4 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-neutral-400 mb-1.5 uppercase">
              Short Summary / Excerpt *
            </label>
            <input
              type="text"
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              required
              placeholder="Brief 1-2 sentence overview for the index card"
              className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-4 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-neutral-400 mb-1.5 uppercase">
              Full Content *
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
              rows={8}
              placeholder="Write Markdown or article text here..."
              className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-4 py-3 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-500 transition-colors resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-neutral-400 mb-1.5 uppercase">
              Publication Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full bg-neutral-900 border border-neutral-800 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-neutral-500 transition-colors"
            >
              <option value="DRAFT">Draft</option>
              <option value="PUBLISHED">Published</option>
              <option value="ARCHIVED">Archived</option>
            </select>
          </div>

          {error && (
            <p className="text-xs font-mono text-red-400 p-3 rounded-lg bg-red-950/40 border border-red-800">
              Error creating article: {error.message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg bg-white text-black font-semibold text-sm hover:bg-neutral-200 active:scale-[0.98] transition-all disabled:opacity-50 shadow-sm mt-4"
          >
            {loading ? "Publishing..." : "Publish Article"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateBlogPage;
