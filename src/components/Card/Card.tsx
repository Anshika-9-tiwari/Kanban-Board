import { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { CardProps } from "./Card.types";

const Card = ({ title, onDelete, onEdit, id }: CardProps & { id: string }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(title);

  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="
        bg-blue-50 rounded-md p-2  text-gray-800
        flex justify-between items-center
        hover:bg-blue-50 hover:shadow-md
        transition
      "
    >
      {/* LEFT SIDE (Drag Handle + Content) */}
      <div className="flex items-center flex-1 mr-2 gap-2">
        
        {/* DRAG HANDLE */}
        <span
          {...attributes}
          {...listeners}
          className="cursor-grab active:cursor-grabbing text-gray-800 mr-2"
          title="Drag"
        >
          ☰
        </span>

        {/* CONTENT */}
        {isEditing ? (
          <input
            className="border rounded px-1 text-sm flex-1"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onBlur={() => {
              onEdit(value);
              setIsEditing(false);
            }}
            autoFocus
          />
        ) : (
          <p className="text-sm flex-1">{title}</p>
        )}
      </div>

      {/* ACTION BUTTONS */}
      <div className="flex gap-2 border-l-2 border-l-orange-500 pl-2">
        <button
          onClick={() => setIsEditing(true)}
          className="text-gray-400 hover:text-blue-500 bg-green-400"
          title="Edit"
        >
          ✏️
        </button>

        <button
          onClick={onDelete}
          className="text-gray-400 hover:text-red-500 bg-red-400"
          title="Delete"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default Card;
