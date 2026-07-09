import NoticeForm from '../../components/NoticeForm';
import prisma from '../../lib/prisma';

export default function EditNotice({ notice, loadError }) {
  if (loadError) {
    return (
      <div className="container">
        <p className="error-message">{loadError}</p>
      </div>
    );
  }

  return <NoticeForm initialData={notice} mode="edit" />;
}

export async function getServerSideProps(context) {
  const { id } = context.params;

  try {
    const notice = await prisma.notice.findUnique({
      where: { id: Number(id) }
    });

    if (!notice) {
      return { notFound: true };
    }

    return {
      props: {
        notice: {
          ...notice,
          publishDate: notice.publishDate ? notice.publishDate.toISOString() : null
        },
        loadError: ''
      }
    };
  } catch (error) {
    console.error('Notice edit load error:', error);
    return {
      props: {
        notice: null,
        loadError: 'Database connection failed. Check DATABASE_URL and Prisma migrations in Vercel.'
      }
    }
  }
}
