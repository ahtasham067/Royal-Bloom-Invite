import { AnimatePresence } from 'framer-motion';
import { useVideoPlayer } from '@/lib/video';
import { PersistentElements } from './PersistentElements';
import { Scene1 } from './scenes/Scene1';
import { Scene5 } from './scenes/Scene5';
import { Scene7 } from './scenes/Scene7';

const SCENE_DURATIONS = {
  prelude: 4500,
  barat: 4000,
  finale: 5000,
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
        {currentScene === 1 && <Scene5 key="barat" />}
        {currentScene === 2 && <Scene7 key="finale" />}
      </AnimatePresence>
    </div>
  );
}
