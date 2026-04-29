import { useRef } from 'react';
import { PersistentElements } from './PersistentElements';
import { ScrollHint } from './ScrollHint';
import { Scene1 } from './scenes/Scene1';
import { Scene3 } from './scenes/Scene3';
import { Scene5 } from './scenes/Scene5';
import { Scene6 } from './scenes/Scene6';
import { Scene7 } from './scenes/Scene7';

export default function VideoTemplate() {
  const scrollRef = useRef<HTMLElement>(null);

  return (
    <div className="relative bg-bg-dark text-ivory font-body">
      <div className="fixed inset-0 ceiling-bg pointer-events-none z-0" />
      <PersistentElements />

      <main
        ref={scrollRef}
        className="relative z-20 h-screen overflow-y-scroll snap-y snap-mandatory"
      >
        <Scene1 />
        <Scene3 />
        <Scene5 />
        <Scene6 />
        <Scene7 />
      </main>

      <ScrollHint scrollRef={scrollRef} />
    </div>
  );
}
