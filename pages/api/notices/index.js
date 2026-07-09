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
  try {
    if (req.method === 'GET') {
      const notices = await prisma.notice.findMany({
        orderBy: [
          { priority: 'desc' },
          { publishDate: 'desc' }
        ]
      });
      return res.status(200).json(notices);
    }

    if (req.method === 'POST') {
      const error = validateNotice(req.body);
      if (error) {
        return res.status(400).json({ error });
      }

      const notice = await prisma.notice.create({
        data: {
          title: req.body.title.trim(),
          body: req.body.body.trim(),
          category: req.body.category,
          priority: req.body.priority,
          publishDate: req.body.publishDate ? new Date(req.body.publishDate) : null,
          image: req.body.image ? req.body.image.trim() : null
        }
      });

      return res.status(201).json(notice);
    }
  } catch (error) {
    console.error('Notice API error:', error);
    return res.status(500).json({
      error: 'Database request failed. Check DATABASE_URL and run Prisma migrations.'
    });
  }

  res.setHeader('Allow', ['GET', 'POST']);
  res.status(405).end(`Method ${req.method} Not Allowed`);
}
