import express from 'express';
import News from '../models/News.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const news = await News.find().sort({ createdAt: -1 });
    res.json(news);
  } catch (err) {
    res.status(500).json({ message: (err as Error).message });
  }
});

router.post('/', auth, async (req, res) => {
  const newsItem = new News({
    title: req.body.title,
    richTextContent: req.body.richTextContent,
    mediaType: req.body.mediaType,
    mediaUrl: req.body.mediaUrl,
  });

  try {
    const newNews = await newsItem.save();
    res.status(201).json(newNews);
  } catch (err) {
    res.status(400).json({ message: (err as Error).message });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const news = await News.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!news) return res.status(404).json({ message: 'News item not found' });
    res.json(news);
  } catch (err) {
    res.status(400).json({ message: (err as Error).message });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    const news = await News.findByIdAndDelete(req.params.id);
    if (!news) return res.status(404).json({ message: 'News item not found' });
    res.json({ message: 'News item deleted' });
  } catch (err) {
    res.status(500).json({ message: (err as Error).message });
  }
});

export default router;
