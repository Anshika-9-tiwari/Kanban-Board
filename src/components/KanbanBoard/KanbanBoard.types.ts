export type Card = {
  id : string;
  title : string;
};

export type Column = {
  id: string;
  title: "Todo" | "In Pending" | "Done";
  cards : Card[];
};