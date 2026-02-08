import KanbanBoard from "./components/KanbanBoard/KanbanBoard";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col mx-15 px-5 my-8 rounded-lg shadow-lg">
      
      {/* Header */}
      <header className="p-5 bg-white shadow-sm my-6 rounded-bl-2xl rounded-tr-2xl mx-5 hover:shadow-xl  transition">
        <h1 className="text-xl font-semibold text-gray-800 text-center bg-blue-50 p-2 rounded-bl-2xl rounded-tr-2xl transition">
          Kanban Board
        </h1>
      </header>

      {/* Centered Content with max width */}
      <main className="flex-1 flex justify-center items-center p-4">
        <div className="w-full max-w-8xl">
          <KanbanBoard />
        </div>
      </main>

    </div>
  );
}

export default App;
