import type { Metadata } from 'next';
import { STRINGS } from '../../data/strings';
import TeamForm from './TeamForm';

export const metadata: Metadata = {
  title: STRINGS.ka.teamTitle,
  description: STRINGS.ka.teamText,
  alternates: { canonical: '/team' },
};

export default function TeamPage() {
  return <TeamForm />;
}
