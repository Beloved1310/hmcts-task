import React from 'react';
import TaskForm from './components/TaskForm';

function App() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white shadow-md border-b border-cyan-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-cyan-600">
                Task Management System
              </h1>
              <p className="text-cyan-600 mt-1">Organize. Track. Deliver. Get it done.</p>
            </div>
            <div className="hidden md:flex items-center space-x-2">
              <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-cyan-600">System Online</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-8">
        <TaskForm />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-cyan-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <p className="text-center text-cyan-600 text-sm">
            © 2024 Task Management System. Built for HMCTS caseworkers.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
