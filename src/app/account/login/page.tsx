import AuthForm from '../../../components/AuthForm';
import { safeNext } from '../../../lib/safeNext';

export default async function Page({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  return <AuthForm mode="login" next={safeNext((await searchParams).next)} />;
}
