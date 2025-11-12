import {createSlice, createAsyncThunk, PayloadAction} from '@reduxjs/toolkit';
import {Task} from '@types/index';
import {StorageService} from '@services/storage.service';
import {NotificationService} from '@services/notification.service';
import {generateId} from '@utils/date.utils';

interface TasksState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
}

const initialState: TasksState = {
  tasks: [],
  loading: false,
  error: null,
};

// Load tasks from storage
export const loadTasks = createAsyncThunk('tasks/loadTasks', async () => {
  const tasks = await StorageService.getTasks();
  return tasks;
});

// Add task
export const addTask = createAsyncThunk(
  'tasks/addTask',
  async (taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newTask: Task = {
      ...taskData,
      id: generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const tasks = await StorageService.getTasks();
    const updatedTasks = [...tasks, newTask];
    await StorageService.saveTasks(updatedTasks);

    // Schedule notification if reminder date is set
    if (newTask.reminderDate) {
      await NotificationService.scheduleNotification(
        newTask.id,
        newTask.title,
        newTask.description,
        new Date(newTask.reminderDate),
      );
    }

    return newTask;
  },
);

// Update task
export const updateTask = createAsyncThunk(
  'tasks/updateTask',
  async (task: Task) => {
    const updatedTask: Task = {
      ...task,
      updatedAt: new Date().toISOString(),
    };

    const tasks = await StorageService.getTasks();
    const updatedTasks = tasks.map(t => (t.id === updatedTask.id ? updatedTask : t));
    await StorageService.saveTasks(updatedTasks);

    // Reschedule notification if reminder date changed
    if (updatedTask.reminderDate) {
      await NotificationService.scheduleNotification(
        updatedTask.id,
        updatedTask.title,
        updatedTask.description,
        new Date(updatedTask.reminderDate),
      );
    }

    return updatedTask;
  },
);

// Delete task
export const deleteTask = createAsyncThunk(
  'tasks/deleteTask',
  async (taskId: string) => {
    const tasks = await StorageService.getTasks();
    const updatedTasks = tasks.filter(t => t.id !== taskId);
    await StorageService.saveTasks(updatedTasks);
    return taskId;
  },
);

// Toggle task completion
export const toggleTask = createAsyncThunk(
  'tasks/toggleTask',
  async (taskId: string) => {
    const tasks = await StorageService.getTasks();
    const task = tasks.find(t => t.id === taskId);
    if (!task) throw new Error('Task not found');

    const updatedTask: Task = {
      ...task,
      completed: !task.completed,
      updatedAt: new Date().toISOString(),
    };

    const updatedTasks = tasks.map(t => (t.id === taskId ? updatedTask : t));
    await StorageService.saveTasks(updatedTasks);
    return updatedTask;
  },
);

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(loadTasks.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadTasks.fulfilled, (state, action: PayloadAction<Task[]>) => {
        state.loading = false;
        state.tasks = action.payload;
      })
      .addCase(loadTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to load tasks';
      })
      .addCase(addTask.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addTask.fulfilled, (state, action: PayloadAction<Task>) => {
        state.loading = false;
        state.tasks.push(action.payload);
      })
      .addCase(addTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to add task';
      })
      .addCase(updateTask.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateTask.fulfilled, (state, action: PayloadAction<Task>) => {
        state.loading = false;
        const index = state.tasks.findIndex(t => t.id === action.payload.id);
        if (index !== -1) {
          state.tasks[index] = action.payload;
        }
      })
      .addCase(updateTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to update task';
      })
      .addCase(deleteTask.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteTask.fulfilled, (state, action: PayloadAction<string>) => {
        state.loading = false;
        state.tasks = state.tasks.filter(t => t.id !== action.payload);
      })
      .addCase(deleteTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to delete task';
      })
      .addCase(toggleTask.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(toggleTask.fulfilled, (state, action: PayloadAction<Task>) => {
        state.loading = false;
        const index = state.tasks.findIndex(t => t.id === action.payload.id);
        if (index !== -1) {
          state.tasks[index] = action.payload;
        }
      })
      .addCase(toggleTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to toggle task';
      });
  },
});

export default tasksSlice.reducer;

