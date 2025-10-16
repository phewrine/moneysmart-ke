'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Plus, Edit, Trash2, Eye, LogOut, FileText, Users } from 'lucide-react';

export default function AdminDashboard() {
  const [posts, setPosts] = useState([]);
  const [stats, setStats] = useState({ total: 0, subscribers: 0 });
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Check authentication
    const isAuthenticated = localStorage.getItem('adminAuth');
    if (isAuthenticated !== 'true') {
      router.push('/admin');
      return;
    }

    fetchData();
  }, [router]);

  const fetchData = async () => {
    try {
      // Fetch posts
      const postsRes = await fetch('/api/posts');
      const postsData = await postsRes.json();
      
      // Fetch subscriber count
      const subsRes = await fetch('/api/newsletter');
      const subsData = await subsRes.json();

      if (postsData.success) {
        setPosts(postsData.data);
        setStats({
          total: postsData.data.length,
          subscribers: subsData.count || 0,
        });
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (slug) => {
    if (!confirm('Are you sure you want to delete this post?')) return;

    try {
      const response = await fetch(`/api/posts/${slug}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (data.success) {
        alert('Post deleted successfully!');
        fetchData(); // Refresh list
      } else {
        alert('Failed to delete post');
      }
    } catch (error) {
      alert('Error deleting post');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    router.push('/admin');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-700"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py