import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import Card from "../Card/Card";
import type { ColumnProps } from "./Column.types";

const getColumnColor = (title: string) => {
  switch (title.toLowerCase()) {
    case "todo":
      return "bg-orange-300 text-orange-900";
    case "in pending":
      return "bg-red-300 text-skyblue-900";
    case "done":
      return "bg-green-300 text-green-900";
    default:
      return "bg-gray-300 text-gray-900";
  }
};

const Column = ({
  column,
  onAddCard,
  onDeleteCard,
  onEditCard,
}: ColumnProps) => {
  return (
    <div className="bg-white rounded-lg p-3 max-w-full flex flex-col shadow-md overflow-hidden">
      
      <h3
        className={`font-semibold mb-4 text-xl p-2 rounded text-center ${getColumnColor(
          column.title
        )}`}
      >
        {column.title}
      </h3>

      <SortableContext
        items={column.cards.map(card => card.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="space-y-4">
          {column.cards.map(card => (
            <Card
              key={card.id}
              id={card.id}
              title={card.title}
              onDelete={() => onDeleteCard(column.id, card.id)}
              onEdit={(title) => onEditCard(column.id, card.id, title)}
            />
          ))}
        </div>
      </SortableContext>

      {column.cards.length === 0 && (
        <p className="text-xs text-gray-400 mt-2">No cards yet</p>
      )}

      <button
        onClick={() => onAddCard(column.id)}
        className="mt-3 text-md bg-gray-50 hover:bg-orange-200 rounded px-2 py-1 text-red-500 border-2 shadow-xl"
      >
        + Add Card
      </button>
    </div>
  );
};

export default Column;
