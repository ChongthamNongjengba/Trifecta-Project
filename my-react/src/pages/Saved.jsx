import { useState } from "react";
import useDebounce from "../hooks/useDebounce";
import Modal from "../components/Modal";
import { useToast } from "../context/ToastContext";
import { useDispatch, useSelector } from "react-redux";
import { removeTip } from "../store/savedSlice";
import { ASSISTANT_LABELS } from "../store/helpers";
import {
  Bookmark,
  Search,
  Trash2,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight
} from "lucide-react";

const PER_PAGE = 5;

export default function Saved() {
  const dispatch = useDispatch();
  const saved = useSelector((s) => s.saved);
  const toast = useToast();

  const [search, setSearch] = useState("");
  const [assistant, setAssistant] = useState("all");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(null);
  const debounced = useDebounce(search, 300);

  const filtered = saved
    .filter((t) => (assistant === "all" ? true : t.assistant === assistant))
    .filter((t) => t.text.toLowerCase().includes(debounced.toLowerCase()))
    .sort((a, b) => (sort === "newest" ? b.date - a.date : a.date - b.date));

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const current = Math.min(page, totalPages);
  const slice = filtered.slice((current - 1) * PER_PAGE, current * PER_PAGE);

  function handleDelete(id) {
    dispatch(removeTip(id));
    setOpen(null);
    toast("Tip removed", "info");
  }

  return (
    <div className="max-w-4xl mx-auto">


      <div className="flex items-center gap-3">
        <Bookmark size={27} className="text-green-700" />

        <h1 className="text-2xl font-bold m-0">
          Saved Tips
        </h1>
      </div>

      <p className="text-sm text-gray-500 mb-6">
        Everything you saved from your wellness assistants.
      </p>


      <div className="flex flex-wrap gap-3 mb-5">

        <div className="flex items-center gap-2 flex-1
                      bg-white rounded-lg px-3
                      border border-solid border-gray-300">

          <Search size={18} className="text-gray-500" />

          <input
            type="text"
            placeholder="Search saved tips..."
            value={search}
            onChange={e => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="w-full min-w-0 border-0 outline-none p-3"
          />

        </div>

        <select
          value={assistant}
          onChange={e => {
            setAssistant(e.target.value);
            setPage(1);
          }}
          className="bg-white p-3 rounded-lg
                   border border-solid border-gray-300"
        >
          <option value="all">All assistants</option>

          {Object.entries(ASSISTANT_LABELS).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </select>

        <select
          value={sort}
          onChange={e => {
            setSort(e.target.value);
            setPage(1);
          }}
          className="bg-white p-3 rounded-lg
                   border border-solid border-gray-300"
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>

      </div>


      <div className="flex flex-col gap-3">

        {slice.length === 0 && (
          <div className="bg-white rounded-xl p-8 text-center
                        border border-solid border-gray-200">

            <Bookmark size={38} className="text-gray-400" />

            <h3>No saved tips</h3>

            <p className="text-sm text-gray-500">
              Use the Save tip button on an assistant reply.
            </p>

          </div>
        )}

        {slice.map(t => (
          <button
            key={t.id}
            onClick={() => setOpen(t)}
            className="bg-white rounded-xl p-5 text-left
                     border border-solid border-gray-200
                     cursor-pointer hover:border-green-600"
          >

            <div className="flex justify-between items-center">

              <span className="bg-green-100 text-green-700
                             text-xs rounded-md px-3 py-1">
                {ASSISTANT_LABELS[t.assistant]}
              </span>

              <ArrowUpRight size={19} className="text-gray-500" />

            </div>

            <p className="text-sm text-gray-700 leading-relaxed">
              {t.text.length > 110
                ? t.text.slice(0, 110) + "..."
                : t.text}
            </p>

            <small className="text-gray-500">
              {new Date(t.date).toLocaleDateString()}
            </small>

          </button>
        ))}

      </div>


      {filtered.length > PER_PAGE && (
        <div className="flex justify-center items-center gap-4 mt-6">

          <button
            disabled={current === 1}
            onClick={() => setPage(current - 1)}
            className="flex items-center gap-1 p-2 rounded-lg
                     bg-white border border-solid border-gray-300
                     cursor-pointer disabled:opacity-50"
          >
            <ChevronLeft size={17} />
            Previous
          </button>

          <span className="text-sm">
            Page {current} of {totalPages}
          </span>

          <button
            disabled={current === totalPages}
            onClick={() => setPage(current + 1)}
            className="flex items-center gap-1 p-2 rounded-lg
                     bg-white border border-solid border-gray-300
                     cursor-pointer disabled:opacity-50"
          >
            Next
            <ChevronRight size={17} />
          </button>

        </div>
      )}

      <Modal
        open={!!open}
        onClose={() => setOpen(null)}
        title={open ? ASSISTANT_LABELS[open.assistant] + " tip" : ""}
      >

        {open && (
          <>
            <p className="whitespace-pre-wrap break-words
                        leading-relaxed text-gray-700">
              {open.text}
            </p>

            <button
              onClick={() => handleDelete(open.id)}
              className="flex items-center gap-2 bg-red-600
                       text-white border-0 rounded-lg
                       px-4 py-3 cursor-pointer"
            >
              <Trash2 size={17} />
              Delete Tip
            </button>
          </>
        )}

      </Modal>

    </div>
  );
}
