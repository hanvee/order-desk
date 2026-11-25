import { DownloadIcon } from '@/components/Icons';
import { getProductsData } from '@/lib/data';
import { formatIdr } from '@/lib/format';

export const dynamic = 'force-dynamic';

const SAMPLE_FILES = [
  {
    name: 'contoh-daftar-barang.xlsx',
    description: '19 sample products with Indonesian headers (title row above header)',
    href: '/samples/contoh-daftar-barang.xlsx',
  },
  {
    name: 'contoh-daftar-barang-salah.csv',
    description: '19 rows with 3 planted validation errors (duplicate SKU, empty name, 1.1OO.000)',
    href: '/samples/contoh-daftar-barang-salah.csv',
  },
  {
    name: 'sample-1-pt-gedung-rapi.pdf',
    description: 'Sample 1: clean typed PDF (PT Gedung Rapi)',
    href: '/samples/sample-1-pt-gedung-rapi.pdf',
  },
  {
    name: 'sample-2-cv-bengkel-terang-scan.pdf',
    description: 'Sample 2: tilted grey scanned PDF with math error (CV Bengkel Terang)',
    href: '/samples/sample-2-cv-bengkel-terang-scan.pdf',
  },
  {
    name: 'sample-3-toko-sumber-listrik-photo.png',
    description: 'Sample 3: handwritten order photo with smudged quantity',
    href: '/samples/sample-3-toko-sumber-listrik-photo.png',
  },
  {
    name: 'sample-4-toko-budi-whatsapp.txt',
    description: 'Sample 4: WhatsApp order in Indonesian with shorthand',
    href: '/samples/sample-4-toko-budi-whatsapp.txt',
  },
  {
    name: 'sample-5-toko-budi-repeat-whatsapp.txt',
    description: 'Sample 5: repeat WhatsApp order one week later',
    href: '/samples/sample-5-toko-budi-repeat-whatsapp.txt',
  },
];

export default async function ProductsPage() {
  const { products, source } = await getProductsData();

  return (
    <div className="max-w-[1000px] mx-auto space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl leading-8 font-semibold tracking-[-0.01em] text-[#18181B]">
            Products
          </h1>
          <p className="text-sm text-[#52525B] mt-1">
            PT Terang Contoh Elektrik (fictional). Prices in IDR, per sell unit, before PPN.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs px-2.5 py-1 rounded-lg bg-[#F4F4F5] text-[#52525B]">
            {source === 'supabase' ? 'Source: Supabase' : 'Source: Static sample JSON'}
          </span>
          <span className="text-xs px-2.5 py-1 rounded-lg bg-[#F4F4F5] text-[#52525B]">
            {products.length} products
          </span>
        </div>
      </div>

      <div className="bg-white border border-[#E4E4E7] rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-[#FAFAFA] border-b border-[#E4E4E7] text-sm font-medium text-[#52525B]">
                <th className="py-2.5 pl-6 pr-4 font-medium">SKU</th>
                <th className="py-2.5 px-4 font-medium">Product name</th>
                <th className="py-2.5 px-4 font-medium">Sell unit</th>
                <th className="py-2.5 px-4 font-medium">Pack note</th>
                <th className="py-2.5 pl-4 pr-6 font-medium text-right">Price (IDR)</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr
                  key={product.sku}
                  className="border-b last:border-b-0 border-[#E4E4E7] hover:bg-[#FAFAFA]"
                >
                  <td className="py-3.5 pl-6 pr-4 text-sm font-medium mono-num text-[#18181B] whitespace-nowrap">
                    {product.sku}
                  </td>
                  <td className="py-3.5 px-4 text-sm text-[#18181B]">{product.name}</td>
                  <td className="py-3.5 px-4 text-sm text-[#52525B]">{product.sell_unit}</td>
                  <td className="py-3.5 px-4 text-sm text-[#52525B]">
                    {product.pack_note ?? '-'}
                  </td>
                  <td className="py-3.5 pl-4 pr-6 text-sm font-semibold text-right mono-num whitespace-nowrap">
                    {formatIdr(product.price_idr)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white border border-[#E4E4E7] rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E4E4E7] flex items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-[#18181B]">
              Sample files (Day 2)
            </h2>
            <p className="text-sm text-[#52525B]">
              Downloadable sample product exports and customer orders. Every file is labelled Contoh fiktif / Fictional sample.
            </p>
          </div>
        </div>
        <div className="divide-y divide-[#E4E4E7]">
          {SAMPLE_FILES.map((file) => (
            <div
              key={file.name}
              className="px-6 py-3.5 flex flex-wrap items-center justify-between gap-4"
            >
              <div>
                <div className="text-sm font-medium mono-num text-[#18181B]">{file.name}</div>
                <div className="text-sm text-[#52525B]">{file.description}</div>
              </div>
              <a
                href={file.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 h-9 px-3.5 rounded-lg bg-white border border-[#E4E4E7] text-sm font-medium text-[#18181B] hover:bg-[#FAFAFA]"
              >
                <DownloadIcon className="h-4 w-4" />
                <span>Open</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
