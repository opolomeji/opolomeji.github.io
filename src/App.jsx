import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Features from './components/Features.jsx';
import Name from './components/Name.jsx';
import Download from './components/Download.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <Name />
        <Download />
      </main>
      <Footer />
    </>
  );
}
