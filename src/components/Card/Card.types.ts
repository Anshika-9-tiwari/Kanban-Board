export type CardProps ={
  title: string;
  onDelete : () =>void;
  onEdit: (title: string) => void;
}