import mongoose from 'mongoose';

const PostSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a title'],
    trim: true,
  },
  slug: {
    type: String,
    required: [true, 'Please provide a slug'],
    unique: true,
    lowercase: true,
    trim: true,
  },
  excerpt: {
    type: String,
    required: [true, 'Please provide an excerpt'],
    maxlength: [200, 'Excerpt cannot be more than 200 characters'],
  },
  content: {
    type: String,
    required: [true, 'Please provide content'],
  },
  category: {
    type: String,
    required: [true, 'Please select a category'],
    enum: {
      values: ['Money Tips', 'Loans & Credit', 'Investments'],
      message: '{VALUE} is not a valid category',
    },
  },
  icon: {
    type: String,
    default: '💰',
  },
  views: {
    type: Number,
    default: 0,
  },
  featured: {
    type: Boolean,
    default: false,
  },
  published: {
    type: Boolean,
    default: true,
  },
  author: {
    type: String,
    default: 'MoneySmart KE Team',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Update the updatedAt timestamp before saving
PostSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Prevent model recompilation in development
export default mongoose.models.Post || mongoose.model('Post', PostSchema);  