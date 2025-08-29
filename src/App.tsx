import React, { useState } from "react";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { AuthForm } from "./components/AuthForm";
import { Header } from "./components/Header";
import { Dashboard } from "./components/Dashboard";
import { TaskList } from "./components/TaskList";
import { TaskForm } from "./components/TaskForm";
import { useTasks } from "./hooks/useTasks";

const AppContent: React.FC = () => {
  const { user, loading } = useAuth();
  const [activeTab, setActiveTab] = useState<"dashboard" | "tasks">(
    "dashboard"
  );
  const [showCreateForm, setShowCreateForm] = useState(false);

  const {
    tasks,
    loading: tasksLoading,
    createTask,
    updateTask,
    deleteTask,
    startTimer,
    stopTimer,
  } = useTasks();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (user == null) {
    return <AuthForm />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onCreateTask={() => setShowCreateForm(true)}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {showCreateForm ? (
          <div className="mb-8">
            <TaskForm
              onSubmit={createTask}
              onCancel={() => setShowCreateForm(false)}
              loading={tasksLoading}
            />
          </div>
        ) : null}

        {tasksLoading ? (
          <div className="text-center py-12">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Loading tasks...</p>
          </div>
        ) : activeTab === "dashboard" ? (
          <Dashboard tasks={tasks} />
        ) : (
          <TaskList
            tasks={tasks}
            onUpdateTask={updateTask}
            onDeleteTask={deleteTask}
            onStartTimer={startTimer}
            onStopTimer={stopTimer}
          />
        )}
      </main>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <h1>Hello sir</h1>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
