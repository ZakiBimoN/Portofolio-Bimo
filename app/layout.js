import './globals.css';

export const metadata = {
  title: 'PORTOFOLIO BIMO',
  description: 'Portofolio Bimo, Web Developer dan Founder Haveavision.brand',
};

export default function Layout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}