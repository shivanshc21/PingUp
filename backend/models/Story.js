import mongoose from 'mongoose';

const storySchema = new mongoose.Schema({
    user: {type: String, ref: 'User', required: true },
    content: {type: String },
    media_url: {type: String },
    media_type: {type: String, enum: ['text', 'image', 'video']},
    views_count: [{type: String, ref: 'User'}],
    background_color: { type: String  },
}, {timestamps: true, minimize: false})

// Compound index for stories feed sorted newest-first
storySchema.index({ user: 1, createdAt: -1 });

const Story = mongoose.model('Story', storySchema)

export default Story;