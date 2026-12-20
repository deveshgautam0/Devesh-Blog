"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { type BlogPost } from "@/lib/content";
import { Button } from "./Button";

type BlogReaderProps = {
  post: BlogPost;
  onClose: () => void;
};

export function BlogReader({ post, onClose }: BlogReaderProps) {
  const handleClose = () => {
    window.history.pushState("", "", window.location.pathname);
    onClose();
  };

  return (
    <aside className="blog-reader-overlay" aria-label="Article reader">
      <div className="blog-reader-backdrop" onClick={handleClose} />
      <div className="blog-reader-panel pixel-border">
        <div className="blog-reader-header">
          <Button variant="text" size="sm" onClick={handleClose} className="reader-back">
            &larr; BACK TO ARCHIVE
          </Button>
          <div className="reader-meta">
            <span className="mono caption">{post.publishedAt}</span>
            {post.readingTime && (
              <span className="mono caption">· {post.readingTime}</span>
            )}
            {post.category && (
              <span className="mono caption">· {post.category}</span>
            )}
          </div>
        </div>

        {post.coverImage && (
          <div className="reader-cover">
            <img
              src={post.coverImage}
              alt={post.title}
              className="image-pixelated"
              loading="lazy"
            />
          </div>
        )}

        <div className="blog-reader-content">
          <h1 className="reader-title">{post.title}</h1>
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
        </div>
      </div>
    </aside>
  );
}
