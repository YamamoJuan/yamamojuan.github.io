import '@/styles/globals.css';
import Footer from '@/components/Footer';

export default function App({ Component, pageProps }) {
  return (
    <div className="min-h-screen flex flex-col bg-sentinel-bg text-sentinel-text">
      <div className="flex-1">
        <Component {...pageProps} />
      </div>
      <Footer />
    </div>
  );
}
