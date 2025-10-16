'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Save } from 'lucide-react';

export default function EditPost() {
  const router = useRouter();
  const params = useParams();
  const { slug } = params;
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    category: 'Money Tips',
    icon: '💰',
    published: true,
  });

  useEffect(() => {
    // Check authentication
    const isAuthenticated = localStorage.getItem('adminAuth');
    if (isAuthenticated !== 'true') {
      router.push('/admin');
      return;
    }

    fetchPost();
  }, [router, slug]);

  const fetchPost = async () => {
    try {
      const response = await fetch(`/api/posts/${slug}`);
      const data = await response.json();

      if (data.success) {
        setFormData({
          title: data.data.title,
          slug: data.data.slug,
          excerpt: data.data.excerpt,
          content: data.data.content,
          category: data.data.category,
          icon: data.data.icon,
          published: data.data.published,
        });
      } else {
        alert('Post not found');
        router.push('/admin/dashboard');
      }
    } catch (error) {
      alert('Error loading post');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const response = await fetch(`/api/posts/${slug}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        alert('Post updated successfully!');
        router.push('/admin/dashboard');
      } else {
        alert(`Error: ${data.error}`);
      }
    } catch (error) {
      alert('