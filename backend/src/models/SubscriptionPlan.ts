import mongoose, { Schema, Document } from 'mongoose';

export interface ISubscriptionPlan extends Document {
  name: string;
  speed: string;
  price: number;
  features: string[];
}

const SubscriptionPlanSchema: Schema = new Schema({
  name: { type: String, required: true },
  speed: { type: String, required: true },
  price: { type: Number, required: true },
  features: { type: [String], required: true },
});

export default mongoose.model<ISubscriptionPlan>('SubscriptionPlan', SubscriptionPlanSchema);
