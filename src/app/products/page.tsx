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
    <div className="lst" style={{ gap: 24 }}>
      <div className="ph">
        <div>
          <h1>Products</h1>
          <div className="meta">
            PT Terang Contoh Elektrik (fictional). Prices in IDR, per sell unit, before PPN.
          </div>
        </div>
        <div className="acts">
          <span className="tag">
            {source === 'supabase' ? 'Source: Supabase' : 'Source: Static sample JSON'}
          </span>
          <span className="tag">{products.length} products</span>
        </div>
      </div>

      <div className="card">
        <table className="tbl">
          <thead>
            <tr>
              <th>SKU</th>
              <th>Product name</th>
              <th>Sell unit</th>
              <th>Pack note</th>
              <th className="r">Price (IDR)</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.sku}>
                <td className="b">{product.sku}</td>
                <td>{product.name}</td>
                <td className="t2">{product.sell_unit}</td>
                <td className="t2">{product.pack_note ?? '-'}</td>
                <td className="r num b">{formatIdr(product.price_idr)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <div className="ch">
          <div>
            <h2>Sample files (Day 2)</h2>
            <div className="s14 t2" style={{ marginTop: 4 }}>
              Downloadable sample product exports and customer orders. Every file is labelled Contoh fiktif / Fictional sample.
            </div>
          </div>
        </div>
        {SAMPLE_FILES.map((file) => (
          <div key={file.name} className="file-row">
            <div>
              <div className="b s15">{file.name}</div>
              <div className="s14 t2">{file.description}</div>
            </div>
            <a
              href={file.href}
              target="_blank"
              rel="noreferrer"
              className="btn out"
            >
              <DownloadIcon className="i" />
              Open
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
