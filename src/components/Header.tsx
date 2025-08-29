import React from 'react'
import { LogOut, Timer, Plus } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

type HeaderProps = {
  activeTab: 'dashboard' | 'tasks'
  onTabChange: (tab: 'dashboard' | 'tasks') => void
  onCreateTask: () => void
}

export const Header: React.FC<HeaderProps> = ({ activeTab, onTabChange, onCreateTask }) => {
  const { signOut, user } = useAuth()

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Timer className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">TaskTracker Pro</h1>
            </div>

            <nav className="flex gap-1">
              <button
                onClick={() => onTabChange('dashboard')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeTab === 'dashboard'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => onTabChange('tasks')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeTab === 'tasks'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                Tasks
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={onCreateTask}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              New Task
            </button>
            
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600">
                {user?.email}
              </span>
              <button
                onClick={signOut}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors"
                title="Sign out"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}