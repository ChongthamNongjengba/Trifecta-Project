import { useMemo, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  addTask,
  markTask,
  removeTask,
  clearDone
} from "../store/tasksSlice";

import useDebounce from "../hooks/useDebounce";
import { useToast } from "../context/ToastContext";
import TaskRow from "../components/TaskRow";

import {
  ListChecks,
  Plus,
  Search,
  Trash2
} from "lucide-react";

function Daily() {
  const dispatch = useDispatch();
  const tasks = useSelector(state => state.tasks);
  const toast = useToast();

  const [newTask, setNewTask] = useState("");
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState("newest");
  const [search, setSearch] = useState("");

  const debouncedSearch = useDebounce(search, 300);

  function handleAdd() {
    if (newTask.trim() === "") return;

    dispatch(addTask(newTask.trim()));
    setNewTask("");
    toast("Task added");
  }

  const handleMark = useCallback((id, status) => {
    dispatch(markTask({ id, status }));
  }, [dispatch]);

  const handleRemove = useCallback((id) => {
    dispatch(removeTask(id));
  }, [dispatch]);

  const visible = useMemo(() => {
    let list = tasks.filter(task =>
      task.text.toLowerCase().includes(
        debouncedSearch.toLowerCase()
      )
    );

    if (filter !== "all") {
      list = list.filter(task =>
        filter === "pending"
          ? !task.status
          : task.status === filter
      );
    }

    return [...list].sort((a, b) => {
      if (sort === "az") {
        return a.text.localeCompare(b.text);
      }

      if (sort === "oldest") {
        return a.id - b.id;
      }

      return b.id - a.id;
    });

  }, [tasks, debouncedSearch, filter, sort]);

  const done = useMemo(() => {
    return tasks.filter(task => task.status === "done").length;
  }, [tasks]);

  const percent = tasks.length
    ? Math.round((done / tasks.length) * 100)
    : 0;

  return (
    <div className="max-w-4xl mx-auto">

      <div className="flex items-center gap-3">
        <ListChecks size={28} className="text-green-700" />

        <h1 className="text-2xl font-bold m-0">
          Daily Checklist
        </h1>
      </div>

      <p className="text-gray-500 text-sm mb-6">
        Track your daily wellness habits.
      </p>

      <div className="bg-white border border-solid
                      border-gray-200 rounded-xl p-5 mb-5">

        <div className="flex justify-between items-center mb-3">

          <span className="font-semibold">
            Daily Progress
          </span>

          <span className="text-green-700 font-bold">
            {percent}%
          </span>

        </div>

        <div
          className="bg-gray-200 rounded-full h-2 overflow-hidden"
          role="progressbar"
          aria-label="Daily progress"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="bg-green-700 h-full rounded-full"
            style={{ width: `${percent}%` }}
          />
        </div>

        <p className="text-sm text-gray-500 mb-0">
          {done} of {tasks.length} tasks completed
        </p>

      </div>

      <div className="flex gap-2 mb-5">

        <input
          type="text"
          placeholder="Add a task..."
          aria-label="New task"
          value={newTask}
          onChange={e => setNewTask(e.target.value)}
          onKeyDown={e => e.key === "Enter" && handleAdd()}
          className="flex-1 min-w-0 p-3 rounded-lg
                     border border-solid border-gray-300"
        />

        <button
          onClick={handleAdd}
          disabled={!newTask.trim()}
          className="flex items-center gap-2 bg-green-700
                     text-white px-4 rounded-lg border-0
                     cursor-pointer disabled:opacity-50"
        >
          <Plus size={19} />
          Add
        </button>

      </div>

      <div className="flex flex-wrap gap-3 mb-4">

        <div className="flex items-center gap-2 bg-white
                        border border-solid border-gray-300
                        rounded-lg px-3 flex-1">

          <Search size={18} className="text-gray-500" />

          <input
            type="text"
            placeholder="Search tasks..."
            aria-label="Search tasks"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="border-0 outline-none p-3
                       w-full min-w-0"
          />

        </div>

        <select
          value={sort}
          aria-label="Sort tasks"
          onChange={e => setSort(e.target.value)}
          className="bg-white border border-solid
                     border-gray-300 rounded-lg p-3"
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="az">A to Z</option>
        </select>

      </div>

      <div className="flex flex-wrap gap-2 mb-5">

        {["all", "pending", "done", "missed"].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`px-4 py-2 rounded-lg border-0
                        cursor-pointer capitalize ${
              filter === f
                ? "bg-green-700 text-white"
                : "bg-gray-200 text-gray-600"
            }`}
          >
            {f}
          </button>
        ))}

      </div>

      <div className="flex flex-col gap-3">

        {visible.length === 0 && (
          <div className="bg-white rounded-xl p-8 text-center
                          border border-solid border-gray-200">

            <ListChecks
              size={35}
              className="text-gray-400"
            />

            <p className="text-gray-500">
              No tasks to show.
            </p>

          </div>
        )}

        {visible.map(task => (
          <TaskRow
            key={task.id}
            task={task}
            onMark={handleMark}
            onRemove={handleRemove}
          />
        ))}

      </div>

      {done > 0 && (
        <button
          onClick={() => dispatch(clearDone())}
          className="mt-5 flex items-center gap-2
                     text-red-600 bg-transparent
                     border-0 cursor-pointer"
        >
          <Trash2 size={16} />
          Clear completed
        </button>
      )}

    </div>
  );
}

export default Daily;