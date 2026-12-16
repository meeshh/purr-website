import { AgentMode } from '@/components/sections/agent-mode';
import { Cli } from '@/components/sections/cli';
import { Details } from '@/components/sections/details';
import { Faq } from '@/components/sections/faq';
import { Footer } from '@/components/sections/footer';
import { GetStarted } from '@/components/sections/get-started';
import { GitView } from '@/components/sections/git-view';
import { Hero } from '@/components/sections/hero';
import { Lineage } from '@/components/sections/lineage';
import { Nav } from '@/components/sections/nav';
import { Shortcuts } from '@/components/sections/shortcuts';
import { Tour } from '@/components/sections/tour';
import { Why } from '@/components/sections/why';
import { getLatestRelease } from '@/lib/release';

export default async function Home() {
  const release = await getLatestRelease();

  return (
    <>
      <Nav version={release.version} />
      <main>
        <Hero release={release} />
        <Why />
        <AgentMode />
        <Tour />
        <GitView />
        <Cli />
        <Details />
        <Lineage />
        <Shortcuts />
        <Faq />
        <GetStarted release={release} />
      </main>
      <Footer />
    </>
  );
}
