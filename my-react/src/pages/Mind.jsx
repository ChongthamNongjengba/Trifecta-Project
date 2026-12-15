import { useEffect, useState } from "react";
import ChatAssistant from "../components/ChatAssistant";
import { Wind, Play, Square } from "lucide-react";

const PHASES = ["Breathe in", "Hold", "Breathe out", "Hold"];

function Breathing() {
  const [running, setRunning] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  function toggle() {
    setRunning(!running);
    setTick(0);
  }

  return (
    <div className="bg-white rounded-xl p-5
                  border border-solid border-gray-200">

      <div className="flex items-center gap-2">

        <Wind size={24} className="text-purple-600" />

        <h3 className="text-lg font-semibold m-0">
          Box Breathing
        </h3>

      </div>

      <p className="text-sm text-gray-500">
        Four seconds for each step. Repeat for two minutes.
      </p>

      <div className="w-40 h-40 rounded-full bg-purple-100
                    text-purple-700 mx-auto my-6
                    flex flex-col items-center justify-center">

        {running ? (
          <>
            <strong>
              {PHASES[Math.floor(tick / 4) % 4]}
            </strong>

            <span className="text-3xl font-bold mt-2">
              {4 - (tick % 4)}
            </span>
          </>
        ) : (
          <strong>Ready</strong>
        )}

      </div>

      <button
        onClick={toggle}
        className="w-full flex items-center justify-center
                 gap-2 bg-green-700 text-white p-3
                 rounded-lg border-0 cursor-pointer"
      >

        {running ? <Square size={17} /> : <Play size={17} />}

        {running ? "Stop" : "Start"}

      </button>

    </div>
  );
}

export default function Mind() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-[2fr_1fr]
                gap-5 items-start">
      <ChatAssistant
        assistant="mind"
        title="Mind Assistant"
        subtitle="Talk through stress, focus, mood or sleep."
        suggestions={["I feel stressed about exams", "How can I focus better?", "I can't fall asleep at night"]}
      />
      <Breathing />
    </div>
  );
}
