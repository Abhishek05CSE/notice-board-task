import Link from 'next/link';
import { useRouter } from 'next/router';
import prisma from '../lib/prisma';

export default function Home({ notices, loadError }) {
  const router = useRouter();

  const handleDelete = async (id) => {
    const confirmed = window.confirm('Delete this notice? This cannot be undone.');
    if (!confirmed) {
      return;
    }

    const response = await fetch(`/api/notices/${id}`, {
      method: 'DELETE'
    });

    if (response.ok) {
      router.replace(router.asPath);
      return;
    }

    alert('Unable to delete notice.');
  };

  return (
    <div className="container">
      <div className="header">
        <div>
          <h1 className="page-title">Reno Notice Board</h1>
          <p className="description">Manage notices for exams, events, and general announcements.</p>
        </div>
        <Link href="/new" className="button">
          Add notice
        </Link>
      </div>

      {loadError ? <p className="error-message">{loadError}</p> : null}

      <div className="grid grid-3">
        {notices.map((notice) => (
          <article key={notice.id} className="card">
            {notice.image ? (
              <img className="notice-image" src={notice.image} alt={notice.title} />
            ) : null}
            <div className="card-header">
              <div>
                <h2>{notice.title}</h2>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.75rem' }}>
                  <span className="badge badge-category">{notice.category}</span>
                  {notice.priority === 'Urgent' ? <span className="badge badge-urgent">Urgent</span> : null}
                </div>
              </div>
              <div style={{ textAlign: 'right', color: '#475569' }}>
                {notice.publishDate ? new Date(notice.publishDate).toLocaleDateString() : 'No date'}
              </div>
            </div>
            <div className="card-body">
              <p>{notice.body}</p>
            </div>
            <div className="card-footer">
              <Link href={`/${notice.id}/edit`} className="button-secondary">
                Edit
              </Link>
              <button type="button" className="button-danger" onClick={() => handleDelete(notice.id)}>
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export async function getServerSideProps() {
  try {
    const notices = await prisma.notice.findMany({
      orderBy: [
        { priority: 'desc' },
        { publishDate: 'desc' }
      ]
    });

    return {
      props: {
        notices: notices.map((notice) => ({
          ...notice,
          publishDate: notice.publishDate ? notice.publishDate.toISOString() : null
        })),
        loadError: ''
      }
    };
  } catch (error) {
    console.error('Notice page load error:', error);
    return {
      props: {
        notices: [],
        loadError: 'Database connection failed. Check DATABASE_URL and Prisma migrations in Vercel.'
      }
    };
  }
}
