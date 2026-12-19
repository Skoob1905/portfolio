import Header from '../components/Header';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Experience from '../components/Experience';
import SkillsContact from '../components/SkillsContact';

export default function Page() {
  return (
    <div
      style={{
        background: '#F6F4EF',
        color: '#16181D',
        fontFamily: "'Inter',sans-serif",
        boxSizing: 'border-box',
        minHeight: '100%',
      }}
    >
      <Header />
      <Hero />
      <Stats />
      <Experience />
      <SkillsContact />
    </div>
  );
}
