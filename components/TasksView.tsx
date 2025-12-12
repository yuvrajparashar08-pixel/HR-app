import React, { useState } from 'react';
import { Header, Card } from './Shared';
import { Plus, Check, Trash2, Calendar, Edit2 } from 'lucide-react';
import { Task } from '../types';

interface TasksViewProps {
  onBack: () => void;
}

const INITIAL_TASKS: Task[] = [
  { id: '1', title: 'Review Q3 Performance Reports', completed: false, dueDate: '2023-10-25', priority: 'High' },
  { id: '2', title: 'Update Employee Handbook', completed: true, dueDate: '2023-10-20', priority: 'Medium' },
  { id: '3', title: 'Schedule Team Building Event', completed: false, dueDate: '2023-11-01', priority: 'Low' },
];

const TasksView: React.FC<TasksViewProps> = ({ onBack }) => {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [showForm, setShowForm] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    const newTask: Task = {
      id: Date.now().toString(),
      title: newTaskTitle,
      completed: false,
      dueDate: new Date().toISOString().split('T')[0],
      priority: newTaskPriority
    };
    setTasks([newTask, ...tasks]);
    setNewTaskTitle('');
    setShowForm(false);
  };

  const pendingCount = tasks.filter(t => !t.completed).length;

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-[#1a1a40] via-[#241b4d] to-[#1e1e3f]">
      <Header title="My Tasks" onBackClick={onBack} />

      <div className="p-6 flex-1 overflow-y-auto no-scrollbar relative">
        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Card className="!bg-[#2d2455] border border-white/10 text-center !py-4">
             <h3 className="text-3xl font-bold text-white">{pendingCount}</h3>
             <p className="text-xs text-white/60 uppercase tracking-wider mt-1">Pending</p>
          </Card>
          <Card className="!bg-[#2d2455] border border-white/10 text-center !py-4">
             <h3 className="text-3xl font-bold text-green-400">{tasks.filter(t => t.completed).length}</h3>
             <p className="text-xs text-white/60 uppercase tracking-wider mt-1">Completed</p>
          </Card>
        </div>

        {/* Task List */}
        <div className="space-y-3 pb-20">
          <h2 className="text-white font-bold text-lg mb-2">Today's Agenda</h2>
          {tasks.map(task => (
            <div key={task.id} className={`bg-white rounded-xl p-4 shadow-md transition-all ${task.completed ? 'opacity-70' : ''}`}>
              <div className="flex items-start justify-between gap-3">
                <button 
                  onClick={() => toggleTask(task.id)}
                  className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${task.completed ? 'bg-green-500 border-green-500' : 'border-gray-300'}`}
                >
                  {task.completed && <Check size={14} className="text-white" />}
                </button>
                <div className="flex-1">
                  <h4 className={`text-sm font-bold text-gray-800 ${task.completed ? 'line-through text-gray-500' : ''}`}>
                    {task.title}
                  </h4>
                  <div className="flex items-center gap-3 mt-2">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                      task.priority === 'High' ? 'bg-red-100 text-red-600' : 
                      task.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 
                      'bg-blue-100 text-blue-600'
                    }`}>
                      {task.priority}
                    </span>
                    <span className="flex items-center text-[10px] text-gray-400">
                      <Calendar size={10} className="mr-1" /> {task.dueDate}
                    </span>
                  </div>
                </div>
                <button onClick={() => deleteTask(task.id)} className="text-gray-400 hover:text-red-500">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Add Task Modal/Form Overlay */}
        {showForm && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-20 flex items-end sm:items-center justify-center p-4">
            <div className="bg-white w-full rounded-2xl p-5 shadow-2xl animate-in slide-in-from-bottom-10">
              <h3 className="font-bold text-gray-900 mb-4">New Task</h3>
              <form onSubmit={addTask}>
                <input 
                  autoFocus
                  type="text" 
                  placeholder="What needs to be done?"
                  className="w-full bg-gray-100 p-3 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-500 mb-4"
                  value={newTaskTitle}
                  onChange={(e) => setNewTaskTitle(e.target.value)}
                />
                <div className="flex gap-2 mb-6">
                  {(['High', 'Medium', 'Low'] as const).map(p => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setNewTaskPriority(p)}
                      className={`flex-1 py-2 rounded-lg text-xs font-bold transition-colors ${newTaskPriority === p ? 'bg-purple-600 text-white' : 'bg-gray-100 text-gray-500'}`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
                <div className="flex gap-3">
                  <button type="button" onClick={() => setShowForm(false)} className="flex-1 py-3 text-gray-500 font-bold">Cancel</button>
                  <button type="submit" className="flex-1 bg-purple-600 text-white rounded-xl font-bold py-3 shadow-lg">Save Task</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Floating Action Button */}
        {!showForm && (
          <button 
            onClick={() => setShowForm(true)}
            className="absolute bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full shadow-lg flex items-center justify-center text-white hover:scale-105 transition-transform"
          >
            <Plus size={28} />
          </button>
        )}
      </div>
    </div>
  );
};

export default TasksView;