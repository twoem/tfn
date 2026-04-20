import mongoose, { Schema, Document } from 'mongoose';

export interface ITicket extends Document {
  customerName: string;
  email: string;
  phone: string;
  message: string;
  status: 'pending' | 'resolved';
  createdAt: Date;
}

const TicketSchema: Schema = new Schema({
  customerName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  message: { type: String, required: true },
  status: { type: String, enum: ['pending', 'resolved'], default: 'pending' },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model<ITicket>('Ticket', TicketSchema);
