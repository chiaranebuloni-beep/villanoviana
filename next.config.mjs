/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
  // numero aggiunto agli indirizzi di bottiglie e macchie: dopo una modifica il browser le ricarica
  env: { NEXT_PUBLIC_V: String(Math.round(Date.now() / 1000)) },
};
export default nextConfig;
