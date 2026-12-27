import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="px-5 py-24 flex flex-col items-center text-center gap-5">
      <p className="kelme-heading text-[64px] leading-none">404</p>
      <h1 className="kelme-heading text-[22px]">გვერდი ვერ მოიძებნა</h1>
      <Link href="/collections/all" className="kelme-pill-btn">
        ყველა ფეხსაცმელი
      </Link>
    </div>
  );
}
