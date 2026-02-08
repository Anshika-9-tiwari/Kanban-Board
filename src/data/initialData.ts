import type { Column } from "../components/KanbanBoard/KanbanBoard.types";

export const initialColumns: Column[] = [
{
  id: "todo",
  title: 'Todo',
  cards:[
    {
      id: '1', title: 'Create a new project of lead management'
    },
    {
      id: '2', title: 'Design a layout for lead managament systems..'
    },
    {
      id: '3', title: 'Design landing page for the project'
    },
  ],
},
{
  id: "in-pending",
  title: 'In Pending',
  cards: [
   { id: '4', title: 'Dashboard of lead-management...'},
   { id: '5', title: 'Authentication'},
   { id: '6', title: 'Diffrent Sources'},
  ],
},
{
  id: 'done',
  title: 'Done',
  cards : [
    {id: '8', title: "Authentication page"},
    {id: '9', title: "File Structure done"},
    {id: '10', title: "Lead Management Landing page"},
  ],
},
];