import Shell from './components/Shell.jsx';
import Cover from './components/Cover.jsx';
import PageIndex from './components/PageIndex.jsx';
import Section from './components/Section.jsx';
import VideoSection from './components/VideoSection.jsx';
import LiveSitesSection from './components/LiveSitesSection.jsx';
import GamesSection from './components/GamesSection.jsx';
import Contact from './components/Contact.jsx';
import sections from './data/sections.js';
import videos from './data/videos.js';
import liveSites from './data/liveSites.js';
import games from './data/games.js';

const pieceCount = sections.reduce((sum, section) => sum + section.items.length, 0);

export default function App() {
  return (
    <Shell lang="en" dir="ltr">
      <Cover pieceCount={pieceCount} />
      <PageIndex
        sections={sections}
        videoCount={videos.length}
        siteCount={liveSites.length}
        gameCount={games.length}
      />
      {sections.map((def) => (
        <Section key={def.id} def={def} />
      ))}
      <VideoSection />
      <LiveSitesSection />
      <GamesSection />
      <Contact />
    </Shell>
  );
}
