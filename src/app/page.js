import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Work from '@/components/Work';
import Experience from '@/components/Experience';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';
import DotField from '@/components/DotField';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div id="top">
      <Header />
      <main id="main-content">
        <div className="container"><Hero /></div>
        <DotField />
        <div className="container">
          <Work />
          <Experience />
          <Skills />
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
}
