import { Lang } from './catalog';

const MESSAGES: Record<string, Record<Lang, string>> = {
  'auth/invalid-credential': { ka: 'ელფოსტა ან პაროლი არასწორია.', en: 'Wrong e-mail or password.' },
  'auth/email-already-in-use': {
    ka: 'ამ ელფოსტით ანგარიში უკვე არსებობს.',
    en: 'An account with this e-mail already exists.',
  },
  'auth/invalid-email': { ka: 'ელფოსტის ფორმატი არასწორია.', en: 'This e-mail is not valid.' },
  'auth/weak-password': { ka: 'პაროლი ძალიან მარტივია.', en: 'This password is too weak.' },
  'auth/too-many-requests': {
    ka: 'ძალიან ბევრი მცდელობა. სცადეთ მოგვიანებით.',
    en: 'Too many attempts. Try again later.',
  },
  'auth/network-request-failed': {
    ka: 'კავშირი ვერ დამყარდა. შეამოწმეთ ინტერნეტი.',
    en: 'Could not connect. Check your internet.',
  },
};
const OTHER = { ka: 'ვერ მოხერხდა. სცადეთ თავიდან.', en: 'Something went wrong. Try again.' };

export function authErrorText(e: unknown, lang: Lang): string {
  let code = (e as { code?: string })?.code || '';
  if (code === 'auth/wrong-password' || code === 'auth/user-not-found') code = 'auth/invalid-credential';
  return (MESSAGES[code] ?? OTHER)[lang];
}
