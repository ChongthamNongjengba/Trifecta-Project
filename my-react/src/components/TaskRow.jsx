import { memo } from "react";
import { Check, X, Trash2 } from "lucide-react";

function TaskRow({ task, onMark, onRemove }) {
  return (
    <div className="flex items-center justify-between gap-3
                    bg-white rounded-lg p-4
                    border border-solid border-gray-200">

      <span className={`flex-1 break-words min-w-0 ${
        task.status === "done"
          ? "line-through text-gray-400"
          : task.status === "missed"
          ? "text-red-600"
          : "text-gray-800"
      }`}>
        {task.text}
      </span>

      <div className="flex gap-2">

        <button
          onClick={() => onMark(task.id, "done")}
          aria-label="Mark completed"
          aria-pressed={task.status === "done"}
          className={`p-2 rounded-lg border-0 cursor-pointer ${
            task.status === "done"
              ? "bg-green-700 text-white"
              : "bg-green-100 text-green-700"
          }`}
        >
          <Check size={19} />
        </button>

        <button
          onClick={() => onMark(task.id, "missed")}
          aria-label="Mark missed"
          aria-pressed={task.status === "missed"}
          className={`p-2 rounded-lg border-0 cursor-pointer ${
            task.status === "missed"
              ? "bg-red-600 text-white"
              : "bg-red-100 text-red-600"
          }`}
        >
          <X size={19} />
        </button>

        <button
          onClick={() => onRemove(task.id)}
          aria-label="Remove task"
          className="p-2 rounded-lg border-0 cursor-pointer
                     bg-gray-100 text-gray-600"
        >
          <Trash2 size={19} />
        </button>

      </div>
    </div>
  );
}

export default memo(TaskRow);