'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Clock, Eye, Share2, Facebook, Twitter, Linkedin } from 'lucide-react';
import Newsletter from '@/components/Newsletter';

export default function BlogPostPage() {
  const params = useParams();
  const router = useRouter();
  const { slug } = params;
  
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (slug) {
      fetchPost();
    }
  }, [slug]);

  const fetchPost = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/posts/${slug}`);
      const data = await response.json();
      
      if (data.success) {
        setPost(data.data);
      } else {
        setError('Article not found');
      }
    } catch (err) {
      setError('Failed to load article. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getCategoryColor = (cat) => {
    switch(cat) {
      case 'Money Tips':
        return 'bg-green-100 text-green-700';
      case 'Loans & Credit':
        return 'bg-blue-100 text-blue-700';
      case 'Investments':
        return 'bg-purple-100 text-purple-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

  const handleShare = (platform) => {
    const title = post?.title || 'MoneySmart KE';
    let url = '';

    switch(platform) {
      case 'facebook':
        url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
        break;
      case 'twitter':
        url = `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(title)}`;
        break;
      case 'linkedin':
        url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
        break;
    }

    if (url) {
      window.open(url, '_blank', 'width=600,height=400');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mb-4"></div>
          <p className="text-gray-600">Loading article...</p>
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Article Not Found</h1>
          <p className="text-gray-600 mb-8">{error || 'The article you\'re looking for doesn\'t exist.'}</p>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-purple-700"
          >
            <ArrowLeft size={20} />
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Article Header */}
      <article className="bg-white">
        {/* Back Button */}
        <div className="max-w-4xl mx-auto px-4 pt-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-700 font-semibold mb-6"
          >
            <ArrowLeft size={20} />
            Back to Blog
          </Link>
        </div>

        {/* Hero Section */}
        <div className="bg-gradient-to-r from-purple-600 to-indigo-700 text-white py-16 px-4">
          <div className="max-w-4xl mx-auto">
            {/* Category Badge */}
            <span className="inline-block bg-white/20 backdrop-blur px-4 py-2 rounded-full text-sm font-semibold mb-6">
              {post.category}
            </span>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              {post.title}
            </h1>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-6 text-sm opacity-90">
              <span className="flex items-center gap-2">
                <Clock size={18} />
                {formatDate(post.createdAt)}
              </span>
              <span className="flex items-center gap-2">
                <Eye size={18} />
                {post.views} views
              </span>
              <span>By {post.author}</span>
            </div>
          </div>
        </div>

        {/* Article Content */}
        <div className="max-w-4xl mx-auto px-4 py-12">
          {/* Share Buttons */}
          <div className="flex items-center gap-4 mb-8 pb-8 border-b border-gray-200">
            <span className="text-gray-600 font-semibold flex items-center gap-2">
              <Share2 size={20} />
              Share:
            </span>
            <button
              onClick={() => handleShare('facebook')}
              className="p-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition"
              aria-label="Share on Facebook"
            >
              <Facebook size={20} />
            </button>
            <button
              onClick={() => handleShare('twitter')}
              className="p-2 rounded-full bg-sky-500 text-white hover:bg-sky-600 transition"
              aria-label="Share on Twitter"
            >
              <Twitter size={20} />
            </button>
            <button
              onClick={() => handleShare('linkedin')}
              className="p-2 rounded-full bg-blue-700 text-white hover:bg-blue-800 transition"
              aria-label="Share on LinkedIn"
            >
              <Linkedin size={20} />
            </button>
          </div>

          {/* Article Body */}
          <div className="prose prose-lg max-w-none">
            <div 
              className="article-content text-gray-800 leading-relaxed"
              dangerouslySetInnerHTML={{ 
                __html: post.content.replace(/\n/g, '<br />') 
              }}
            />
          </div>

          {/* Ad Section */}
          <div className="my-12 py-8">
            <div className="bg-gradient-to-r from-gray-200 to-gray-300 border-2 border-dashed border-gray-400 h-32 rounded-xl flex flex-col items-center justify-center text-gray-500">
              <p className="text-lg font-semibold mb-1">Advertisement</p>
              <p className="text-sm">Google AdSense Space - 728x90</p>
            </div>
          </div>

          {/* Tags/Category */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="flex items-center gap-3">
              <span className="text-gray-600 font-semibold">Category:</span>
              <Link
                href={`/blog?category=${post.category}`}
                className={`px-4 py-2 rounded-full text-sm font-semibold ${getCategoryColor(post.category)} hover:opacity-80 transition`}
              >
                {post.category}
              </Link>
            </div>
          </div>
        </div>
      </article>

      {/* Newsletter Signup */}
      <Newsletter />

      {/* Related Articles Section */}
      <section className="bg-gray-100 py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4 text-gray-900">Continue Reading</h2>
          <p className="text-gray-600 mb-8">Explore more financial tips and guides</p>
          <Link
            href="/blog"
            className="inline-block bg-purple-600 text-white px-8 py-4 rounded-full font-bold hover:bg-purple-700 hover:scale-105 transition-all"
          >
            View All Articles
          </Link>
        </div>
      </section>

      {/* Custom Styles for Article Content */}
      <style jsx global>{`
        .article-content h1 {
          font-size: 2rem;
          font-weight: bold;
          margin-top: 2rem;
          margin-bottom: 1rem;
          color: #1a202c;
        }
        .article-content h2 {
          font-size: 1.75rem;
          font-weight: bold;
          margin-top: 1.75rem;
          margin-bottom: 0.875rem;
          color: #2d3748;
        }
        .article-content h3 {
          font-size: 1.5rem;
          font-weight: bold;
          margin-top: 1.5rem;
          margin-bottom: 0.75rem;
          color: #4a5568;
        }
        .article-content p {
          margin-bottom: 1.25rem;
          line-height: 1.75;
        }
        .article-content ul, .article-content ol {
          margin-bottom: 1.25rem;
          padding-left: 1.5rem;
        }
        .article-content li {
          margin-bottom: 0.5rem;
          line-height: 1.75;
        }
        .article-content strong {
          font-weight: 600;
          color: #2d3748;
        }
        .article-content a {
          color: #7c3aed;
          text-decoration: underline;
        }
        .article-content a:hover {
          color: #6d28d9;
        }
      `}</style>
    </>
  );
}