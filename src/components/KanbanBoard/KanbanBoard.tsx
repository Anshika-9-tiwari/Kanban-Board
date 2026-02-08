import { useState } from "react";
import { DndContext, type DragEndEvent } from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import type { Column } from "./KanbanBoard.types";
import { initialColumns } from "../../data/initialData";
import ColumnComponent from "../Column/Column";

const KanbanBoard = () => {
  const [columns, setColumns] = useState<Column[]>(initialColumns);

  const handleDragEnd = (event: DragEndEvent) => {
  const { active, over } = event;

  if (!over || active.id === over.id) return;

  setColumns(prev => {
    const sourceColumn = prev.find(col =>
      col.cards.some(card => card.id === active.id)
    );
    const targetColumn = prev.find(col =>
      col.cards.some(card => card.id === over.id)
    );

    if (!sourceColumn || !targetColumn) return prev;

    const sourceIndex = sourceColumn.cards.findIndex(
      card => card.id === active.id
    );
    const targetIndex = targetColumn.cards.findIndex(
      card => card.id === over.id
    );

    // Same column reorder
    if (sourceColumn.id === targetColumn.id) {
      const newCards = arrayMove(
        sourceColumn.cards,
        sourceIndex,
        targetIndex
      );

      return prev.map(col =>
        col.id === sourceColumn.id
          ? { ...col, cards: newCards }
          : col
      );
    }

    // Move between columns
    const movedCard = sourceColumn.cards[sourceIndex];

    return prev.map(col => {
      if (col.id === sourceColumn.id) {
        return {
          ...col,
          cards: col.cards.filter(card => card.id !== active.id),
        };
      }

      if (col.id === targetColumn.id) {
        const newCards = [...col.cards];
        newCards.splice(targetIndex, 0, movedCard);
        return { ...col, cards: newCards };
      }

      return col;
    });
  });
 };

  // Add new card
  const handleAddCard = (columnId: string) => {
    const title = prompt("Enter card title");
    if (!title) return;

    setColumns(prev =>
      prev.map(col =>
        col.id === columnId
          ? {
              ...col,
              cards: [
                ...col.cards,
                { id: Date.now().toString(), title },
              ],
            }
          : col
      )
    );
  };

  // Delete card
  const handleDeleteCard = (columnId: string, cardId: string) => {
    setColumns(prev =>
      prev.map(col =>
        col.id === columnId
          ? {
              ...col,
              cards: col.cards.filter(card => card.id !== cardId),
            }
          : col
      )
    );
  };

  // Edit card title
  const handleEditCard = (
    columnId: string,
    cardId: string,
    title: string
  ) => {
    setColumns(prev =>
      prev.map(col =>
        col.id === columnId
          ? {
              ...col,
              cards: col.cards.map(card =>
                card.id === cardId ? { ...card, title } : card
              ),
            }
          : col
      )
    );
  };

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className="min-h-screen  bg-gray-100 p-2 flex gap-10 md:flex-row flex-col overflow-hidden">
        {columns.map(column => (
          <ColumnComponent
            key={column.id}
            column={column}
            onAddCard={handleAddCard}
            onDeleteCard={handleDeleteCard}
            onEditCard={handleEditCard}
          />
        ))}
      </div>
    </DndContext>


  );
};

export default KanbanBoard;
