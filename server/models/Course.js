import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  level: {
    type: String,
    enum: ['beginner', 'intermediate', 'professional'],
    required: true
  },
  duration: {
    type: String,
    required: true
  },
  pricing: {
    online: {
      type: Number,
      required: true
    },
    physical: {
      type: Number,
      required: true
    }
  },
  curriculum: [{
    title: String,
    description: String,
    duration: String
  }],
  features: [String],
  maxStudents: {
    type: Number,
    default: 20
  },
  currentStudents: {
    type: Number,
    default: 0
  },
  instructor: {
    name: String,
    bio: String,
    avatar: String
  },
  schedule: [{
    day: String,
    time: String,
    type: { type: String, enum: ['online', 'physical'] }
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  image: String,
  tags: [String],
  rating: {
    average: { type: Number, default: 0 },
    count: { type: Number, default: 0 }
  }
}, {
  timestamps: true
});

export default mongoose.model('Course', courseSchema);