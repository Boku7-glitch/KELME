'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { KelmeProductItem, UI_STRINGS } from '../../../data/kelmeOfficialData';
import { useKelmeStore } from '../../../context/KelmeStoreContext';
import KelmeProductCard, { StarRating } from '../../../components/KelmeProductCard';

export default function ProductDetailClient({
  product,
  relatedProducts,
}: {
  product: KelmeProductItem;
  relatedProducts: KelmeProductItem[];
}) {
  const { lang, formatMoney, addToCart, setIsCheckoutOpen } = useKelmeStore();
  const [selectedSize, setSelectedSize] = useState<string>(
    product.sizes[2] || product.sizes[0] || '42'
  );
  const [quantity, setQuantity] = useState(1);
  const [selectedImg, setSelectedImg] = useState<string>(product.primaryImg);
  const [openTab, setOpenTab] = useState<'desc' | 'specs' | 'shipping'>('desc');
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  const t = UI_STRINGS[lang];
  const title = lang === 'ka' ? product.titleKa : product.title;
  const description =
    lang === 'ka'
      ? product.descriptionKa || 'მაღალი ხარისხის ოფიციალური KELME-ს პროდუქტი, შექმნილი მაქსიმალური კომფორტისთვის.'
      : product.description || 'Premium official KELME product engineered for performance and comfort.';

  const galleryImages = [
    product.primaryImg,
    product.secondaryImg || product.primaryImg,
    ...(product.images || []),
  ].filter((img, idx, arr) => arr.indexOf(img) === idx);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, quantity);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedSize, quantity);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="w-full pb-20">
      {/* Breadcrumbs Navigation */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 py-5 border-b border-[#deddde]/60">
        <nav className="flex items-center gap-2 text-xs text-black/60 uppercase tracking-wider flex-wrap">
          <Link href="/" className="hover:text-black transition-colors">
            {lang === 'ka' ? 'მთავარი' : 'Home'}
          </Link>
          <span>/</span>
          <Link
            href={`/collections/${product.category.toLowerCase()}`}
            className="hover:text-black transition-colors"
          >
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-black font-semibold line-clamp-1">{title}</span>
        </nav>
      </div>

      {/* Main PDP Grid: Gallery + Product Info */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 mt-8 sm:mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left: Gallery */}
          <div className="flex flex-col-reverse sm:flex-row gap-4 sticky top-28">
            {/* Thumbnails */}
            {galleryImages.length > 1 && (
              <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-y-auto max-h-[500px] shrink-0 no-scrollbar">
                {galleryImages.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImg(img)}
                    className={`w-16 h-16 sm:w-20 sm:h-20 border p-1 rounded bg-neutral-50 transition-all cursor-pointer ${
                      selectedImg === img
                        ? 'border-black ring-1 ring-black'
                        : 'border-neutral-200 hover:border-neutral-400'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${title} - view ${idx + 1}`}
                      className="w-full h-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Main Image */}
            <div className="flex-1 aspect-square bg-white border border-neutral-200/80 p-4 sm:p-8 flex items-center justify-center relative overflow-hidden group">
              {product.badge && (
                <div className="absolute top-4 left-4 z-10">
                  <span className="bg-[#ed1c24] text-white kelme-heading text-xs px-2.5 py-1 uppercase tracking-wider">
                    {product.badge}
                  </span>
                </div>
              )}
              <img
                src={selectedImg}
                alt={title}
                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          </div>

          {/* Right: Product Details & Purchase Form */}
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="text-xs uppercase font-bold text-black/50 tracking-wider">
                {product.category} {product.sku ? `• SKU: ${product.sku}` : ''}
              </span>
              <h1 className="kelme-heading text-[24px] sm:text-[32px] text-black leading-tight">
                {title}
              </h1>
              <div className="flex items-center gap-3 mt-1">
                <StarRating ratingStr={product.rating} />
                <span className="text-xs text-black/50">
                  ({product.reviewsCount} {lang === 'ka' ? 'შეფასება' : 'reviews'})
                </span>
              </div>
            </div>

            {/* Prices */}
            <div className="flex items-baseline gap-3 py-2 border-y border-[#deddde]/70">
              <span className="kelme-heading text-[26px] sm:text-[30px] text-[#ed1c24] font-bold">
                {formatMoney(product.salePrice)}
              </span>
              {product.regularPrice > product.salePrice && (
                <span className="text-lg text-black/50 line-through">
                  {formatMoney(product.regularPrice)}
                </span>
              )}
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded ml-2">
                {lang === 'ka' ? 'მარაგშია' : 'In Stock'}
              </span>
            </div>

            {/* Free Shipping Alert */}
            <div className="p-3 bg-neutral-50 border border-neutral-200 text-xs text-black/80 flex items-center gap-2">
              <span className="text-base text-emerald-600 font-bold">✓</span>
              <span>
                {lang === 'ka'
                  ? 'უფასო მიწოდება საქართველოს მასშტაბით 150₾-დან!'
                  : 'Free express shipping on all orders over €50!'}
              </span>
            </div>

            {/* Size Selector */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-black uppercase tracking-wider">
                  {t.sizeEuLabel}{' '}
                  <span className="font-bold text-[#ed1c24]">{selectedSize}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="text-black/60 hover:text-black underline cursor-pointer"
                >
                  {lang === 'ka' ? 'ზომების ცხრილი' : 'Size guide'}
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`min-w-[48px] h-11 px-3.5 border text-xs font-bold uppercase transition-all cursor-pointer ${
                      selectedSize === sz
                        ? 'border-black bg-black text-white shadow-sm'
                        : 'border-neutral-300 bg-white text-black hover:border-black'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector & Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <div className="inline-flex items-center border border-neutral-300 h-12 w-full sm:w-auto shrink-0 justify-between sm:justify-start px-2">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3 py-1 text-base text-black hover:bg-neutral-100 transition-colors"
                >
                  -
                </button>
                <span className="px-4 text-sm font-semibold">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-3 py-1 text-base text-black hover:bg-neutral-100 transition-colors"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="kelme-pill-btn w-full h-12 justify-center font-bold text-sm uppercase tracking-wider"
              >
                {t.addToCartBtn}
              </button>
            </div>

            <button
              type="button"
              onClick={handleBuyNow}
              className="w-full h-12 border-2 border-black bg-white text-black font-bold text-sm uppercase tracking-wider rounded-full hover:bg-black hover:text-white transition-colors cursor-pointer"
            >
              {lang === 'ka' ? 'სწრაფი შეკვეთა' : 'Buy It Now'}
            </button>

            {/* Collapsible Accordion Tabs */}
            <div className="divide-y divide-[#deddde] border-y border-[#deddde] mt-4">
              {/* Tab 1: Description */}
              <div className="py-4">
                <button
                  type="button"
                  onClick={() => setOpenTab(openTab === 'desc' ? ('' as any) : 'desc')}
                  className="w-full flex items-center justify-between text-left font-bold text-sm uppercase tracking-wider text-black cursor-pointer"
                >
                  <span>{lang === 'ka' ? 'აღწერა და დეტალები' : 'Description & Details'}</span>
                  <span>{openTab === 'desc' ? '−' : '+'}</span>
                </button>
                {openTab === 'desc' && (
                  <div className="kelme-mega-menu-enter pt-3 text-sm text-black/75 leading-relaxed">
                    <p>{description}</p>
                    <ul className="list-disc pl-5 mt-2 space-y-1 text-xs">
                      <li>
                        {lang === 'ka'
                          ? 'Non-marking სპეციალური ძირი დარბაზის იატაკისთვის'
                          : 'Non-marking rubber outsole engineered for indoor courts'}
                      </li>
                      <li>
                        {lang === 'ka'
                          ? 'სუნთქვადი მასალა და გაძლიერებული დამცავი წვერი'
                          : 'Breathable composite upper with reinforced protective toe cap'}
                      </li>
                      <li>
                        {lang === 'ka'
                          ? 'EVA ამორტიზაცია სახსრების მაქსიმალური დაცვისთვის'
                          : 'Anatomical EVA midsole for superior shock absorption'}
                      </li>
                    </ul>
                  </div>
                )}
              </div>

              {/* Tab 2: Technical Specifications */}
              <div className="py-4">
                <button
                  type="button"
                  onClick={() => setOpenTab(openTab === 'specs' ? ('' as any) : 'specs')}
                  className="w-full flex items-center justify-between text-left font-bold text-sm uppercase tracking-wider text-black cursor-pointer"
                >
                  <span>{lang === 'ka' ? 'ტექნიკური მახასიათებლები' : 'Technical Specifications'}</span>
                  <span>{openTab === 'specs' ? '−' : '+'}</span>
                </button>
                {openTab === 'specs' && (
                  <div className="kelme-mega-menu-enter pt-3 text-xs text-black/75 space-y-2">
                    <div className="grid grid-cols-2 py-1 border-b border-neutral-100">
                      <span className="font-semibold text-black">
                        {lang === 'ka' ? 'ბრენდი:' : 'Brand:'}
                      </span>
                      <span>KELME Official (Spain)</span>
                    </div>
                    <div className="grid grid-cols-2 py-1 border-b border-neutral-100">
                      <span className="font-semibold text-black">
                        {lang === 'ka' ? 'ზედაპირი:' : 'Upper Material:'}
                      </span>
                      <span>Synthetic Microfiber & Technical Mesh</span>
                    </div>
                    <div className="grid grid-cols-2 py-1 border-b border-neutral-100">
                      <span className="font-semibold text-black">
                        {lang === 'ka' ? 'ძირი:' : 'Outsole:'}
                      </span>
                      <span>Multi-directional High-Traction Rubber</span>
                    </div>
                    <div className="grid grid-cols-2 py-1">
                      <span className="font-semibold text-black">
                        {lang === 'ka' ? 'გამოყენება:' : 'Recommended Court:'}
                      </span>
                      <span>Futsal, Indoor Hardcourt, Gym, Lifestyle</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Tab 3: Delivery & Returns */}
              <div className="py-4">
                <button
                  type="button"
                  onClick={() => setOpenTab(openTab === 'shipping' ? ('' as any) : 'shipping')}
                  className="w-full flex items-center justify-between text-left font-bold text-sm uppercase tracking-wider text-black cursor-pointer"
                >
                  <span>{lang === 'ka' ? 'მიწოდება და დაბრუნება' : 'Shipping & Returns'}</span>
                  <span>{openTab === 'shipping' ? '−' : '+'}</span>
                </button>
                {openTab === 'shipping' && (
                  <div className="kelme-mega-menu-enter pt-3 text-xs text-black/75 leading-relaxed space-y-2">
                    <p>
                      {lang === 'ka'
                        ? 'თბილისში მიწოდება ხორციელდება 24 საათში. რეგიონებში — 2-3 სამუშაო დღეში.'
                        : 'Express delivery in Tbilisi within 24 hours. Regional delivery in 2-3 business days.'}
                    </p>
                    <p>
                      {lang === 'ka'
                        ? '14-დღიანი უპირობო დაბრუნების ან ზომის შეცვლის გარანტია.'
                        : '14-day hassle-free return and size exchange policy.'}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 mt-20 pt-12 border-t border-[#deddde]">
          <h2 className="kelme-heading text-[22px] sm:text-[28px] text-black mb-8 text-center sm:text-left">
            {lang === 'ka' ? 'შეიძლება ასევე მოგეწონოთ' : 'You May Also Like'}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {relatedProducts.map((p) => (
              <KelmeProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="kelme-overlay-fade fixed inset-0 bg-black/50"
            onClick={() => setSizeGuideOpen(false)}
          />
          <div className="kelme-mega-menu-enter relative z-10 w-full max-w-lg bg-white p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between border-b pb-3 mb-4">
              <h3 className="kelme-heading text-lg text-black">
                {lang === 'ka' ? 'KELME-ს ზომების ცხრილი (EU / CM)' : 'KELME Footwear Size Guide (EU / CM)'}
              </h3>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(false)}
                className="text-black/60 hover:text-black text-xl"
              >
                ✕
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b bg-neutral-100 font-bold text-black">
                    <th className="p-2.5">EU Size</th>
                    <th className="p-2.5">UK</th>
                    <th className="p-2.5">US</th>
                    <th className="p-2.5">Foot Length (CM)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200">
                  <tr><td className="p-2.5 font-bold">38</td><td className="p-2.5">5.0</td><td className="p-2.5">5.5</td><td className="p-2.5">24.0 cm</td></tr>
                  <tr><td className="p-2.5 font-bold">39</td><td className="p-2.5">5.5</td><td className="p-2.5">6.5</td><td className="p-2.5">24.5 cm</td></tr>
                  <tr><td className="p-2.5 font-bold">40</td><td className="p-2.5">6.0</td><td className="p-2.5">7.0</td><td className="p-2.5">25.0 cm</td></tr>
                  <tr><td className="p-2.5 font-bold">41</td><td className="p-2.5">7.0</td><td className="p-2.5">8.0</td><td className="p-2.5">26.0 cm</td></tr>
                  <tr><td className="p-2.5 font-bold">42</td><td className="p-2.5">7.5</td><td className="p-2.5">8.5</td><td className="p-2.5">26.5 cm</td></tr>
                  <tr><td className="p-2.5 font-bold">43</td><td className="p-2.5">8.5</td><td className="p-2.5">9.5</td><td className="p-2.5">27.5 cm</td></tr>
                  <tr><td className="p-2.5 font-bold">44</td><td className="p-2.5">9.5</td><td className="p-2.5">10.5</td><td className="p-2.5">28.0 cm</td></tr>
                  <tr><td className="p-2.5 font-bold">45</td><td className="p-2.5">10.0</td><td className="p-2.5">11.0</td><td className="p-2.5">29.0 cm</td></tr>
                </tbody>
              </table>
            </div>

            <button
              type="button"
              onClick={() => setSizeGuideOpen(false)}
              className="kelme-pill-btn w-full mt-6 py-2.5 text-xs uppercase font-bold justify-center"
            >
              {lang === 'ka' ? 'დახურვა' : 'Close'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
