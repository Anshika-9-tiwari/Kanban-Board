import type { Card } from "../KanbanBoard/KanbanBoard.types";

export type ColumnProps ={
  column : {
    id: string;
    title: string;
    cards : Card[]
  };
  onAddCard : (columnId: string) => void;
  onDeleteCard : (columnId : string, cardId: string) => void;
  onEditCard : (columnID: string, cardId: string, title: string) => void;
};