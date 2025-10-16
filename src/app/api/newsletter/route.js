import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Subscriber from '@/models/Subscriber';

// POST - Subscribe to newsletter
export async function POST(request) {
  try {
    await connectDB();
    
    const { email } = await request.json();
    
    // Validate email
    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { success: false, error: 'Please provide a valid email address' },
        { status: 400 }
      );
    }
    
    // Check if email already exists
    const existingSubscriber = await Subscriber.findOne({ email: email.toLowerCase() });
    
    if (existingSubscriber) {
      if (existingSubscriber.active) {
        return NextResponse.json(
          { success: false, error: 'This email is already subscribed' },
          { status: 400 }
        );
      } else {
        // Reactivate subscription
        existingSubscriber.active = true;
        existingSubscriber.subscribedAt = Date.now();
        await existingSubscriber.save();
        
        return NextResponse.json({
          success: true,
          message: 'Welcome back! Your subscription has been reactivated.',
          data: existingSubscriber,
        });
      }
    }
    
    // Create new subscriber
    const subscriber = await Subscriber.create({
      email: email.toLowerCase(),
    });
    
    return NextResponse.json(
      {
        success: true,
        message: 'Successfully subscribed! Check your email for confirmation.',
        data: subscriber,
      },
      { status: 201 }
    );
    
  } catch (error) {
    console.error('Newsletter subscription error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to subscribe. Please try again.' },
      { status: 500 }
    );
  }
}

// GET - Get subscriber count (optional - for admin dashboard)
export async function GET() {
  try {
    await connectDB();
    
    const count = await Subscriber.countDocuments({ active: true });
    
    return NextResponse.json({
      success: true,
      count,
    });
    
  } catch (error) {
    console.error('Error fetching subscriber count:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch subscriber count' },
      { status: 500 }
    );
  }
}