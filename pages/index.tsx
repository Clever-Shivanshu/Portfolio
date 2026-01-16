import Head from 'next/head';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import Services from '@/components/Services';
import Skills from '@/components/Skills';
import About from '@/components/About';
import WhyHireMe from '@/components/WhyHireMe';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Head>
        <title>Shivanshu Bhashkar | Full Stack Developer</title>
        <meta name="description" content="Portfolio of Shivanshu Bhashkar, a 17-year-old Full Stack Developer." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="bg-white min-h-screen">
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Services />
        <WhyHireMe />
        <Footer />
      </main>
    </>
  );
}
