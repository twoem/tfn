import mongoose, { Schema, Document } from 'mongoose';

export interface IGallery extends Document {
  imageUrl: string;
  description: string;
  uploadedAt: Date;
}

const GallerySchema: Schema = new Schema({
  imageUrl: { type: String, required: true },
  description: { type: String, required: true },
  uploadedAt: { type: Date, default: Date.now },
});

export default mongoose.model<IGallery>('Gallery', GallerySchema);
