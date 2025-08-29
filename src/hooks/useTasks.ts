import { useState, useEffect } from "react";
import { supabase, Task, TimeLog, TaskWithTimeLogs } from "../lib/supabase";
import { useAuth } from "../contexts/AuthContext";

export const useTasks = () => {
  const [tasks, setTasks] = useState<TaskWithTimeLogs[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();

  const fetchTasks = async () => {
    if (!user) return;
    console.log("fetch");

    try {
      setLoading(true);
      setError(null);

      // Fetch tasks with their time logs
      const { data: tasksData, error: tasksError } = await supabase
        .from("tasks")
        .select(
          `
          *,
          time_logs (*)
        `
        )
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      console.log("data fetching task ", tasksData, " Error ", tasksError);

      if (tasksError) throw tasksError;

      // Process tasks to include calculated fields
      const processedTasks: TaskWithTimeLogs[] = (tasksData || []).map(
        (task) => {
          const timeLogs = task.time_logs || [];
          const completedLogs = timeLogs.filter((log: TimeLog) => log.end_time);
          const activeLog = timeLogs.find((log: TimeLog) => !log.end_time);

          const totalTime = completedLogs.reduce(
            (sum: number, log: TimeLog) => sum + (log.duration_seconds || 0),
            0
          );

          return {
            ...task,
            time_logs: timeLogs,
            total_time: totalTime,
            active_log: activeLog,
          };
        }
      );

      setTasks(processedTasks);
      console.log("ProcessTask ", processedTasks);
    } catch (err) {
      console.error("Error fetching tasks:", err);
      setError("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  const createTask = async (title: string, description: string = "") => {
    if (!user) return { error: "Not authenticated" };
    console.log("user", user);

    try {
      const { data, error } = await supabase
        .from("tasks")
        .insert([
          {
            user_id: user.id,
            title,
            description,
            status: "pending",
          },
        ])
        .select()
        .single();
      console.log("data", data, " error", error);

      if (error) throw error;

      await fetchTasks();
      return { data, error: null };
    } catch (err) {
      console.error("Error creating task:", err);
      return { error: "Failed to create task" };
    }
  };

  const updateTask = async (id: string, updates: Partial<Task>) => {
    if (!user) return { error: "Not authenticated" };

    try {
      const { data, error } = await supabase
        .from("tasks")
        .update(updates)
        .eq("id", id)
        .eq("user_id", user.id)
        .select()
        .single();

      if (error) throw error;

      await fetchTasks();
      return { data, error: null };
    } catch (err) {
      console.error("Error updating task:", err);
      return { error: "Failed to update task" };
    }
  };

  const deleteTask = async (id: string) => {
    if (!user) return { error: "Not authenticated" };

    try {
      const { error } = await supabase
        .from("tasks")
        .delete()
        .eq("id", id)
        .eq("user_id", user.id);

      if (error) throw error;

      await fetchTasks();
      return { error: null };
    } catch (err) {
      console.error("Error deleting task:", err);
      return { error: "Failed to delete task" };
    }
  };

  const startTimer = async (taskId: string) => {
    if (!user) return { error: "Not authenticated" };

    try {
      // First, stop any active timers for this user
      await stopActiveTimers();

      // Create new time log
      const { data, error } = await supabase
        .from("time_logs")
        .insert({
          user_id: user.id,
          task_id: taskId,
          start_time: new Date().toISOString(),
        })
        .select()
        .single();

      if (error) throw error;

      // Update task status to in_progress
      await updateTask(taskId, { status: "in_progress" });

      return { data, error: null };
    } catch (err) {
      console.error("Error starting timer:", err);
      return { error: "Failed to start timer" };
    }
  };

  const stopTimer = async (taskId: string) => {
    if (!user) return { error: "Not authenticated" };

    try {
      const task = tasks.find((t) => t.id === taskId);
      const activeLog = task?.active_log;

      if (!activeLog) {
        return { error: "No active timer found" };
      }

      const endTime = new Date();
      const startTime = new Date(activeLog.start_time);
      const durationSeconds = Math.floor(
        (endTime.getTime() - startTime.getTime()) / 1000
      );

      const { data, error } = await supabase
        .from("time_logs")
        .update({
          end_time: endTime.toISOString(),
          duration_seconds: durationSeconds,
        })
        .eq("id", activeLog.id)
        .eq("user_id", user.id)
        .select()
        .single();

      if (error) throw error;

      await fetchTasks();
      return { data, error: null };
    } catch (err) {
      console.error("Error stopping timer:", err);
      return { error: "Failed to stop timer" };
    }
  };

  const stopActiveTimers = async () => {
    if (!user) return;

    try {
      const { data: activeLogs } = await supabase
        .from("time_logs")
        .select("*")
        .eq("user_id", user.id)
        .is("end_time", null);

      if (activeLogs && activeLogs.length > 0) {
        const endTime = new Date().toISOString();

        for (const log of activeLogs) {
          const startTime = new Date(log.start_time);
          const durationSeconds = Math.floor(
            (new Date().getTime() - startTime.getTime()) / 1000
          );

          await supabase
            .from("time_logs")
            .update({
              end_time: endTime,
              duration_seconds: durationSeconds,
            })
            .eq("id", log.id);
        }
      }
    } catch (err) {
      console.error("Error stopping active timers:", err);
    }
  };

  useEffect(() => {
    if (user) {
      fetchTasks();
    }
  }, [user]);

  return {
    tasks,
    loading,
    error,
    createTask,
    updateTask,
    deleteTask,
    startTimer,
    stopTimer,
    refreshTasks: fetchTasks,
  };
};
