import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Post from '@/models/Post';

// GET - Fetch all posts or filter by category
export async function GET(request) {
  try {
    await connectDB();
    
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const limit = searchParams.get('limit') || 10;
    
    // Build query
    const query = {};
    if (category) {
      query.category = category;
    }
    query.published = true; // Only show published posts
    
    const posts = await Post.find(query)
      .sort({ createdAt: -1 }) // Newest first
      .limit(parseInt(limit));
    
    return NextResponse.json({ 
      success: true, 
      count: posts.length,
      data: posts 
    });
    
  } catch (error) {
    console.error('Error fetching posts:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch posts' },
      { status: 500 }
    );
  }
}

// POST - Create a new blog post
export async function POST(request) {
  try {
    await connectDB();
    
    const body = await request.json();
    
    // Validate required fields
    if (!body.title || !body.slug || !body.excerpt || !body.content || !body.category) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }
    
    // Check if slug already exists
    const existingPost = await Post.findOne({ slug: body.slug });
    if (existingPost) {
      return NextResponse.json(
        { success: false, error: 'A post with this slug already exists' },
        { status: 400 }
      );
    }
    
    const post = await Post.create(body);
    
    return NextResponse.json(
      { success: true, data: post },
      { status: 201 }
    );
    
  } catch (error) {
    console.error('Error creating post:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 400 }
    );
  }
}