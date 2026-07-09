import dynamic from 'next/dynamic';

const NoticeForm = dynamic(() => import('../components/NoticeForm'), {
  ssr: false
});

export default function NewNotice() {
  return <NoticeForm mode="create" />;
}
