import ChatAssistant from "../components/ChatAssistant";
import UVCard from "../components/UVCard";

export default function Skin() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-[2fr_1fr]
                    gap-5 items-start">

      <ChatAssistant
        assistant="skin"
        title="Skin Assistant"
        subtitle="Describe your skin concern and get product directions back."
        suggestions={[
          "I keep breaking out on my jawline",
          "Build me a simple morning routine",
          "My skin feels dry and tight"
        ]}
      />

      <UVCard />

    </div>
  );
}