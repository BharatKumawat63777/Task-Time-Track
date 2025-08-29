import React, { useMemo } from 'react'
import { 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  PlayCircle,
  TrendingUp,
  Calendar
} from 'lucide-react'
import { TaskWithTimeLogs } from '../lib/supabase'

type DashboardProps = {
  tasks: TaskWithTimeLogs[]
}

export const Dashboard: React.FC<DashboardProps> = ({ tasks }) => {
  const todayStats = useMemo(() => {
    const today = new Date().toDateString()
    
    const todayTasks = tasks.filter(task => {
      const taskDate = new Date(task.created_at).toDateString()
      const hasActivityToday = task.time_logs.some(log => 
        new Date(log.start_time).toDateString() === today
      )
      return taskDate === today || hasActivityToday
    })

    const todayTimeMinutes = tasks.reduce((total, task) => {
      const todayLogs = task.time_logs.filter(log => 
        new Date(log.start_time).toDateString() === today
      )
      const todayTime = todayLogs.reduce((sum, log) => sum + (log.duration_seconds || 0), 0)
      return total + todayTime
    }, 0)

    const completedToday = todayTasks.filter(task => 
      task.status === 'completed' && 
      new Date(task.updated_at).toDateString() === today
    ).length

    const inProgress = tasks.filter(task => task.status === 'in_progress').length
    const activeTasks = tasks.filter(task => task.active_log).length

    return {
      tasksWorkedOn: todayTasks.length,
      totalTimeMinutes: Math.floor(todayTimeMinutes / 60),
      completedTasks: completedToday,
      inProgress,
      activeTasks
    }
  }, [tasks])

  const overallStats = useMemo(() => {
    const totalTasks = tasks.length
    const completedTasks = tasks.filter(task => task.status === 'completed').length
    const totalTimeMinutes = Math.floor(tasks.reduce((sum, task) => sum + task.total_time, 0) / 60)
    
    return {
      totalTasks,
      completedTasks,
      totalTimeMinutes,
      completionRate: totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0
    }
  }, [tasks])

  const formatTime = (minutes: number) => {
    if (minutes < 60) return `${minutes}m`
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <Calendar className="w-6 h-6 text-blue-600" />
          <h2 className="text-xl font-semibold text-gray-900">Today's Summary</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-blue-900">Time Tracked</p>
                <p className="text-xl font-bold text-blue-800">
                  {formatTime(todayStats.totalTimeMinutes)}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-green-50 rounded-lg p-4 border border-green-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-green-900">Completed</p>
                <p className="text-xl font-bold text-green-800">
                  {todayStats.completedTasks}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 rounded-lg p-4 border border-amber-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-amber-900">In Progress</p>
                <p className="text-xl font-bold text-amber-800">
                  {todayStats.inProgress}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-purple-50 rounded-lg p-4 border border-purple-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <PlayCircle className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-purple-900">Active Timers</p>
                <p className="text-xl font-bold text-purple-800">
                  {todayStats.activeTasks}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-6">
          <TrendingUp className="w-6 h-6 text-green-600" />
          <h2 className="text-xl font-semibold text-gray-900">Overall Statistics</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="text-center">
            <p className="text-3xl font-bold text-gray-900 mb-1">
              {overallStats.totalTasks}
            </p>
            <p className="text-sm text-gray-600">Total Tasks</p>
          </div>

          <div className="text-center">
            <p className="text-3xl font-bold text-green-600 mb-1">
              {overallStats.completedTasks}
            </p>
            <p className="text-sm text-gray-600">Completed</p>
          </div>

          <div className="text-center">
            <p className="text-3xl font-bold text-blue-600 mb-1">
              {formatTime(overallStats.totalTimeMinutes)}
            </p>
            <p className="text-sm text-gray-600">Total Time</p>
          </div>

          <div className="text-center">
            <p className="text-3xl font-bold text-purple-600 mb-1">
              {overallStats.completionRate}%
            </p>
            <p className="text-sm text-gray-600">Completion Rate</p>
          </div>
        </div>

        {overallStats.completionRate > 0 && (
          <div className="mt-6">
            <div className="bg-gray-200 rounded-full h-2 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-green-500 to-green-600 h-full transition-all duration-500"
                style={{ width: `${overallStats.completionRate}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {tasks.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Clock className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No Tasks Yet</h3>
          <p className="text-gray-600 mb-4">Create your first task to start tracking your productivity!</p>
        </div>
      )}
    </div>
  )
}