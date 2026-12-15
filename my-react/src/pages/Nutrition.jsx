import { useState } from "react";
import ChatAssistant from "../components/ChatAssistant";
import FoodSearch from "../components/FoodSearch";
import { MessageCircle, Search } from "lucide-react";

export default function Nutrition() {
  const [tab, setTab] = useState("assistant");

  const tabStyle =
    "flex items-center gap-2 px-4 py-3 rounded-lg " +
    "border-0 cursor-pointer font-medium text-sm";

  return (
    <div>

      <div className="flex flex-wrap gap-3 mb-5">

        <button
          onClick={() => setTab("assistant")}
          className={`${tabStyle} ${
            tab === "assistant"
              ? "bg-green-700 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          <MessageCircle size={18} />
          Ask the Assistant
        </button>

        <button
          onClick={() => setTab("food")}
          className={`${tabStyle} ${
            tab === "food"
              ? "bg-green-700 text-white"
              : "bg-gray-200 text-gray-700"
          }`}
        >
          <Search size={18} />
          Food Lookup
        </button>

      </div>

      {tab === "assistant" ? (
        <ChatAssistant
          assistant="nutrition"
          title="Nutrition Assistant"
          subtitle="Get meal ideas, healthy swaps and simple eating plans."
          suggestions={[
            "Give me a high-protein vegetarian breakfast",
            "Healthy snacks under 200 calories",
            "How do I plan meals for the week?"
          ]}
        />
      ) : (
        <FoodSearch />
      )}

    </div>
  );
}