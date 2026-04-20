import mongoose, { Schema, Document } from 'mongoose';

export interface INews extends Document {
  title: string;
  richTextContent: string;
  mediaType: 'image' | 'video' | 'none';
  mediaUrl: string;
  createdAt: Date;
}

const NewsSchema: Schema = new Schema({
  title: { type: String, required: true },
  richTextContent: { type: String, required: true },
  mediaType: { type: String, enum: ['image', 'video', 'none'], default: 'none' },
  mediaUrl: { type: String },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model<INews>('News', NewsSchema);
