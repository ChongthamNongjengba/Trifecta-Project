import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addMessage, clearChat } from "../store/chatSlice";
import { saveTip } from "../store/savedSlice";
import { uid } from "../store/helpers";
import { useToast } from "../context/ToastContext";
import {
  Bot,
  Send,
  Bookmark,
  Trash2,
  RefreshCw,
  MessageCircle
} from "lucide-react";

export default function ChatAssistant({ assistant, title, subtitle, suggestions = [] }) {
  const dispatch = useDispatch();
  const messages = useSelector((s) => s.chat[assistant]);
  const toast = useToast();

  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, loading, error]);

  async function askAI(chat = messages) {
    setLoading(true);
    setError("");
    try {
      const history = chat.map((m) => ({ role: m.role, content: m.text }));
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ assistant, messages: history }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Cannot reach the server. Is `node server/index.js` running?");
      dispatch(addMessage({ key: assistant, msg: { id: uid(), role: "assistant", text: data.reply, source: data.source } }));
    } catch (e) {
      setError(e.message === "Failed to fetch" ? "Cannot reach the server. Check that it is running." : e.message);
    } finally {
      setLoading(false);
    }
  }

  function send(msg) {
    const t = msg.trim();
    if (!t || loading) return;
    const userMsg = { id: uid(), role: "user", text: t };
    dispatch(addMessage({ key: assistant, msg: userMsg }));
    setText("");
    askAI([...messages, userMsg]);
  }

  function save(m) {
    dispatch(saveTip({ id: uid(), assistant, text: m.text, date: Date.now() }));
    toast("Saved to your tips");
  }

  return (
    <div className="bg-white border border-solid border-gray-200
                  rounded-xl p-5 min-w-0">

      {/* Assistant Heading */}

      <div className="flex items-center gap-3">

        <div className="bg-green-100 text-green-700 p-3 rounded-lg">
          <Bot size={25} />
        </div>

        <div>
          <h1 className="text-2xl font-bold m-0">
            {title}
          </h1>

          <p className="text-sm text-gray-500 my-1">
            {subtitle}
          </p>
        </div>

      </div>

      <p className="text-xs text-gray-500 mt-4">
        General guidance only, not medical advice.
      </p>


      <div className="flex flex-wrap gap-2 my-5">

        {suggestions.map(s => (
          <button
            key={s}
            onClick={() => send(s)}
            disabled={loading}
            className="bg-white border border-solid border-gray-300
                     rounded-lg px-3 py-2 text-sm cursor-pointer
                     hover:bg-green-50"
          >
            {s}
          </button>
        ))}

      </div>


      <div className="bg-gray-50 rounded-lg p-4 h-96
                    overflow-y-auto flex flex-col gap-3">

        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center
                        h-full text-gray-400">

            <MessageCircle size={40} />

            <p className="text-sm text-center">
              Pick a suggestion or ask a question.
            </p>

          </div>
        )}

        {messages.map(m => (
          <div
            key={m.id}
            className={`px-4 py-3 rounded-xl max-w-[85%]
                      text-sm leading-relaxed whitespace-pre-wrap
                      break-words ${m.role === "user"
                ? "self-end bg-green-700 text-white"
                : "self-start bg-white border border-solid border-gray-200"
              }`}
          >

            {m.text}

            {m.role === "assistant" && (
              <>
                {m.source && (
                  <small className="block text-gray-400 mt-2">
                    Answered by {m.source}
                  </small>
                )}

                <button
                  onClick={() => save(m)}
                  className="flex items-center gap-2 mt-3
                           text-green-700 bg-transparent
                           border-0 cursor-pointer text-xs"
                >
                  <Bookmark size={15} />
                  Save tip
                </button>
              </>
            )}

          </div>
        ))}

        {loading && (
          <div className="text-sm text-gray-500">
            Thinking...
          </div>
        )}

        {error && (
          <div role="alert" className="bg-red-50 text-red-700
                                    p-3 rounded-lg text-sm">

            <p>{error}</p>

            <button
              onClick={() => askAI()}
              className="flex items-center gap-2 bg-white
                       border border-solid border-red-200
                       rounded-lg px-3 py-2 cursor-pointer"
            >
              <RefreshCw size={15} />
              Retry
            </button>

          </div>
        )}

        <div ref={bottomRef} />

      </div>


      <div className="flex gap-2 mt-4">

        <input
          type="text"
          placeholder="Type your question..."
          aria-label="Your question"
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => e.key === "Enter" && send(text)}
          className="flex-1 min-w-0 border border-solid
                   border-gray-300 rounded-lg p-3
                   outline-none focus:border-green-600"
        />

        <button
          onClick={() => send(text)}
          disabled={loading || !text.trim()}
          className="flex items-center gap-2 bg-green-700
                   text-white border-0 rounded-lg px-4
                   cursor-pointer hover:bg-green-800
                   disabled:opacity-50"
        >
          <Send size={18} />
          Send
        </button>

      </div>


      {messages.length > 0 && (
        <button
          onClick={() => dispatch(clearChat(assistant))}
          className="flex items-center gap-2 mt-4 text-red-600
                   bg-transparent border-0 cursor-pointer text-sm"
        >
          <Trash2 size={16} />
          Clear chat
        </button>
      )}

    </div>
  );
}