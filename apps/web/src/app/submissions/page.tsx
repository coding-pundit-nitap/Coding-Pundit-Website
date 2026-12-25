import { redirect } from 'next/navigation';

export default function SubmissionHistoryPage() {
  redirect('/practice?tab=submissions');
}
