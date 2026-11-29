import { Store, X } from 'lucide-react';
import { Language, PageId, Product } from '../types';
import { SafeImage } from './SafeImage';

interface ProductModalProps {
  product: Product | null;
  language: Language;
  onClose: () => void;
  onNavigate: (page: PageId) => void;
}

export function ProductModal({ product, language, onClose, onNavigate }: ProductModalProps) {
  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-lowest rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-outline-variant/30 grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="md:col-span-5 h-60 md:h-full bg-surface-container-low relative">
          <SafeImage
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover"
            fallbackIcon={product.fallbackIcon}
            fallbackLabel={product.name}
          />
          {product.badge && (
            <span className="absolute top-3 left-3 bg-primary text-on-primary text-xs font-bold px-3 py-1 rounded-full shadow">
              {product.badge}
            </span>
          )}
        </div>

        <div className="md:col-span-7 p-6 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-primary">
                  {product.origin} · {product.unitLabel}
                </div>
                <h3 className="text-xl font-extrabold text-on-surface mt-0.5">
                  {language === 'id' ? product.name : product.nameEn}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup profil produk"
                className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface hover:bg-surface-container cursor-pointer shrink-0"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            <p className="text-xs text-on-surface-variant leading-relaxed mt-3">
              {language === 'id' ? product.description : product.descriptionEn}
            </p>

            <div className="mt-4 space-y-2.5">
              <div className="bg-surface-container-low rounded-2xl p-3 text-xs text-on-surface-variant">
                <span className="font-bold text-primary block mb-0.5">
                  Kandungan Nutrisi &amp; Asal
                </span>
                {product.nutritionNote}
              </div>

              <div className="bg-surface-container-low rounded-2xl p-3 text-xs text-on-surface-variant">
                <span className="font-bold text-primary block mb-0.5">
                  Penanganan Rantai Dingin Gerai
                </span>
                {product.storageNote}
              </div>
            </div>

            <div className="mt-3 text-[11px] font-semibold text-outline">
              Sertifikasi &amp; Jaminan: {product.certifications.join(' · ')}
            </div>
          </div>

          <div className="flex items-center gap-3 pt-3 border-t border-outline-variant/20">
            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigate('lokasi-toko');
              }}
              className="flex-1 py-3 px-4 rounded-xl bg-primary-container hover:bg-primary text-on-primary text-xs font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Store className="w-4.5 h-4.5" />
              <span>Temukan di Gerai FreshMart Terdekat</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
