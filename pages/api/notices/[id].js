import prisma from '../../../lib/prisma';

const allowedCategories = ['Exam', 'Event', 'General'];
const allowedPriorities = ['Normal', 'Urgent'];

function validateNotice(data) {
  const { title, body, category, priority, publishDate, image } = data;
  if (!title || typeof title !== 'string' || !title.trim()) {
    return 'Title is required.';
  }

  if (!body || typeof body !== 'string' || !body.trim()) {
    return 'Body is required.';
  }

  if (!allowedCategories.includes(category)) {
    return 'Category must be Exam, Event, or General.';
  }

  if (!allowedPriorities.includes(priority)) {
    return 'Priority must be Normal or Urgent.';
  }

  if (publishDate) {
    const parsed = new Date(publishDate);
    if (Number.isNaN(parsed.getTime())) {
      return 'Publish date must be valid.';
    }
  }

  if (image && typeof image !== 'string') {
    return 'Image must be a valid URL string.';
  }

  return null;
}

export default async function handler(req, res) {
  const { id } = req.query;
  const noticeId = Number(id);

  if (Number.isNaN(noticeId)) {
    return res.status(400).json({ error: 'Invalid notice id.' });
  }

  try {
    if (req.method === 'GET') {
      const notice = await prisma.notice.findUnique({ where: { id: noticeId } });
      if (!notice) {
        return res.status(404).json({ error: 'Notice not found.' });
      }
      return res.status(200).json(notice);
    }

    if (req.method === 'PUT') {
      const error = validateNotice(req.body);
      if (error) {
        return res.status(400).json({ error });
      }

      const updated = await prisma.notice.update({
        where: { id: noticeId },
        data: {
          title: req.body.title.trim(),
          body: req.body.body.trim(),
          category: req.body.category,
          priority: req.body.priority,
          publishDate: req.body.publishDate ? new Date(req.body.publishDate) : null,
          image: req.body.image ? req.body.image.trim() : null
        }
      });
      return res.status(200).json(updated);
    }

    if (req.method === 'DELETE') {
      await prisma.notice.delete({ where: { id: noticeId } });
      return res.status(204).end();
    }
  } catch (error) {
    console.error('Notice API error:', error);
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Notice not found.' });
    }

    return res.status(500).json({
      error: 'Database request failed. Check DATABASE_URL and run Prisma migrations.'
    });
  }

  res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}
