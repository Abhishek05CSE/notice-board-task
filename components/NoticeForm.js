import { useState } from 'react';
import { useRouter } from 'next/router';

const categoryOptions = [
  { value: 'Exam', label: 'Exam' },
  { value: 'Event', label: 'Event' },
  { value: 'General', label: 'General' }
];

const priorityOptions = [
  { value: 'Normal', label: 'Normal' },
  { value: 'Urgent', label: 'Urgent' }
];

export default function NoticeForm({ initialData, mode }) {
  const router = useRouter();
  const [form, setForm] = useState({
    title: initialData?.title || '',
    body: initialData?.body || '',
    category: initialData?.category || 'General',
    priority: initialData?.priority || 'Normal',
    publishDate: initialData?.publishDate ? initialData.publishDate.slice(0, 10) : '',
    image: initialData?.image || ''
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    if (!form.title.trim() || !form.body.trim()) {
      setError('Title and body are required.');
      setSubmitting(false);
      return;
    }

    const payload = {
      title: form.title.trim(),
      body: form.body.trim(),
      category: form.category,
      priority: form.priority,
      publishDate: form.publishDate || null,
      image: form.image.trim() || null
    };

    const url = mode === 'edit' ? `/api/notices/${initialData.id}` : '/api/notices';
    const method = mode === 'edit' ? 'PUT' : 'POST';

    const response = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const body = await response.json().catch(() => null);
      setError(body?.error || 'Unable to save notice.');
      setSubmitting(false);
      return;
    }

    router.push('/');
  };

  return (
    <div className="container">
      <div className="header">
        <div>
          <h1 className="page-title">{mode === 'edit' ? 'Edit Notice' : 'Add Notice'}</h1>
          <p className="description">Create or update a notice for the Reno Notice Board.</p>
        </div>
      </div>

      <div className="form-card">
        {error && <p className="error-message">{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="title">Title</label>
            <input
              id="title"
              name="title"
              value={form.title}
              onChange={handleChange}
              autoComplete="off"
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="body">Body</label>
            <textarea
              id="body"
              name="body"
              value={form.body}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="category">Category</label>
            <select id="category" name="category" value={form.category} onChange={handleChange}>
              {categoryOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="priority">Priority</label>
            <select id="priority" name="priority" value={form.priority} onChange={handleChange}>
              {priorityOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="publishDate">Publish Date</label>
            <input
              id="publishDate"
              name="publishDate"
              type="date"
              value={form.publishDate}
              onChange={handleChange}
            />
            <p className="field-help">Leave empty to publish immediately.</p>
          </div>

          <div className="form-field">
            <label htmlFor="image">Image URL (optional)</label>
            <input
              id="image"
              name="image"
              type="url"
              value={form.image}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <button className="button" type="submit" disabled={submitting}>
            {mode === 'edit' ? 'Update Notice' : 'Create Notice'}
          </button>
        </form>
      </div>
    </div>
  );
}
