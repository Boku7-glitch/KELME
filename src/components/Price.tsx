import { formatMoney } from '../lib/catalog';
import { Product } from '../types/store';

export default function Price({ product, large = false }: { product: Product; large?: boolean }) {
  const onSale = product.sale < product.price;
  return (
    <span className={`inline-flex items-baseline gap-2 ${large ? 'kelme-heading text-[28px]' : 'text-[15px] sm:text-[16px]'}`}>
      <span className={`font-semibold ${onSale ? 'text-[#d5131b]' : 'text-black'}`}>{formatMoney(product.sale)}</span>
      {onSale && (
        <del className={`text-neutral-600 font-normal ${large ? 'text-lg' : 'text-[14px]'}`}>{formatMoney(product.price)}</del>
      )}
    </span>
  );
}

export const SaleBadge = ({ product }: { product: Product }) =>
  product.disc > 0 ? (
    <span className="absolute top-2 left-2 z-10 bg-[#d5131b] text-white kelme-heading text-[12px] px-2 py-1 leading-none pointer-events-none">
      −{product.disc}%
    </span>
  ) : null;
