import { AgentMode } from '@/components/sections/agent-mode';
import { Cli } from '@/components/sections/cli';
import { Footer } from '@/components/sections/footer';
import { GetStarted } from '@/components/sections/get-started';
import { GitView } from '@/components/sections/git-view';
import { Hero } from '@/components/sections/hero';
import { Manual } from '@/components/sections/manual';
import { Nav } from '@/components/sections/nav';
import { Tour } from '@/components/sections/tour';
import { getLatestRelease } from '@/lib/release';

export default async function Home() {
  const release = await getLatestRelease();

  return (
    <>
      <Nav version={release.version} />
      <main>
        <Hero release={release} />
        <AgentMode />
        <Tour />
        <GitView />
        <Cli />
        <Manual />
        <GetStarted release={release} />
      </main>
      <Footer />
    </>
  );
}
