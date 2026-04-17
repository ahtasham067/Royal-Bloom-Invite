import { AnimatePresence } from 'framer-motion';
import { useVideoPlayer } from '@/lib/video';
import { PersistentElements } from './PersistentElements';
import { Scene1 } from './scenes/Scene1';
import { Scene3 } from './scenes/Scene3';
import { Scene5 } from './scenes/Scene5';
import { Scene6 } from './scenes/Scene6';
import { Scene7 } from './scenes/Scene7';

const SCENE_DURATIONS = {
  prelude: 7000,
  names: 9000,
  barat: 8000,
  walima: 9000,
  finale: 10000,
};

export default function VideoTemplate() {
  const { currentScene } = useVideoPlayer({
    durations: SCENE_DURATIONS,
    loop: true
  });

  return (
    <div className="w-full h-screen overflow-hidden relative bg-bg-dark text-ivory font-body">
      <div className="absolute inset-0 ceiling-bg" />
      <PersistentElements />

      <AnimatePresence mode="popLayout">
        {currentScene === 0 && <Scene1 key="prelude" />}
        {currentScene === 1 && <Scene3 key="names" />}
        {currentScene === 2 && <Scene5 key="barat" />}
        {currentScene === 3 && <Scene6 key="walima" />}
        {currentScene === 4 && <Scene7 key="finale" />}
      </AnimatePresence>
    </div>
  );
}
