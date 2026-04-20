import express from 'express';
import Ticket from '../models/Ticket.js';
import { auth } from '../middleware/auth.js';
import { sendEmail } from '../config/mail.js';

const router = express.Router();

router.get('/', auth, async (req, res) => {
  try {
    const tickets = await Ticket.find().sort({ createdAt: -1 });
    res.json(tickets);
  } catch (err) {
    res.status(500).json({ message: (err as Error).message });
  }
});

router.post('/', async (req, res) => {
  const ticket = new Ticket({
    customerName: req.body.customerName,
    email: req.body.email,
    phone: req.body.phone,
    message: req.body.message,
  });

  try {
    const newTicket = await ticket.save();

    const emailHtml = `
      <h3>New Support Ticket</h3>
      <p><strong>From:</strong> ${newTicket.customerName} (${newTicket.email})</p>
      <p><strong>Phone:</strong> ${newTicket.phone}</p>
      <p><strong>Message:</strong></p>
      <p>${newTicket.message}</p>
    `;

    await sendEmail(process.env.ADMIN_EMAIL || '', 'New Support Ticket - Twoem Fibre', emailHtml);

    res.status(201).json(newTicket);
  } catch (err) {
    res.status(400).json({ message: (err as Error).message });
  }
});

router.patch('/:id/status', auth, async (req, res) => {
  try {
    const ticket = await Ticket.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    if (!ticket) return res.status(404).json({ message: 'Ticket not found' });
    res.json(ticket);
  } catch (err) {
    res.status(400).json({ message: (err as Error).message });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    const ticket = await Ticket.findByIdAndDelete(req.params.id);
    if (!ticket) return res.status(404).json({ message: 'Ticket not found' });
    res.json({ message: 'Ticket deleted' });
  } catch (err) {
    res.status(500).json({ message: (err as Error).message });
  }
});

export default router;
