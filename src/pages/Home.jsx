import React, { useEffect, useState } from 'react';
import {
  getTodos,
  createTodo,
  deleteTodo,
  updateTodo,
} from '../API/api.js';
import TodoForm from '../components/TodoForm';
import TodoList from '../components/TodoList';
import EditModal from '../components/EditModal';
import Pagination from '../components/Pagination';
import { CheckCircle, Circle } from 'lucide-react';

const ITEMS_PER_PAGE = 5;

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');
  const [editing, setEditing] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);
  const [activePage, setActivePage] = useState(1);
  const [archivedPage, setArchivedPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTodos();
  }, []);

  async function loadTodos() {
    try {
      setLoading(true);
      const data = await getTodos();
      setTodos(data);
    } catch (err) {
      console.error('Не удалось загрузить задачи', err);
    } finally {
      setLoading(false);
    }
  }

  async function handleAdd(e) {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      const newTodo = await createTodo(title, priority);
      setTodos(prev => [newTodo, ...prev]);
      setTitle('');
      setPriority('medium');
      setActivePage(1);
    } catch (err) {
      console.error('Ошибка при создании задачи:', err);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteTodo(id);
      setTodos(prev => prev.filter(t => t.id !== id));
    } catch (err) {
      console.error(`Не удалось удалить задачу ${id}`, err);
    }
  }

  async function handleToggle(id, completed) {
    try {
      const updated = await updateTodo(id, { completed });
      setTodos(prev => {
        const others = prev.filter(t => t.id !== updated.id);
        return [updated, ...others];
      });
      if (completed) setArchivedPage(1);
      else setActivePage(1);
    } catch (err) {
      console.error('Не удалось переключить статус задачи:', err);
    }
  }

  function openEdit(todo) {
    setTodos(prev => {
      const others = prev.filter(t => t.id !== todo.id);
      return [todo, ...others];
    });
    setEditing(todo);
    setModalOpen(true);
    if (todo.completed) setArchivedPage(1);
    else setActivePage(1);
  }

  async function handleSave(changes) {
    try {
      const updated = await updateTodo(editing.id, changes);
      setTodos(prev =>
        prev.map(t => (t.id === updated.id ? updated : t))
      );
    } catch (err) {
      console.error('Ошибка при обновлении задачи:', err);
    } finally {
      setModalOpen(false);
      setEditing(null);
    }
  }

  const activeTasks = todos
    .filter(t => !t.completed)
    .sort((a, b) => {
      const priorityOrder = { high: 3, medium: 2, low: 1 };
      return priorityOrder[b.priority] - priorityOrder[a.priority] || new Date(b.created_at) - new Date(a.created_at);
    });

  const archivedTasks = todos
    .filter(t => t.completed)
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

  const totalActive = Math.ceil(activeTasks.length / ITEMS_PER_PAGE);
  const totalArchived = Math.ceil(archivedTasks.length / ITEMS_PER_PAGE);

  const displayedActive = activeTasks.slice(
    (activePage - 1) * ITEMS_PER_PAGE,
    activePage * ITEMS_PER_PAGE
  );
  const displayedArchived = archivedTasks.slice(
    (archivedPage - 1) * ITEMS_PER_PAGE,
    archivedPage * ITEMS_PER_PAGE
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-400"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 p-4">
      <div className="max-w-2xl mx-auto space-y-8">
        <header className="text-center pt-8 pb-4 animate-fadeInUp">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="p-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 shadow-lg animate-float">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent ">
              Мои задачи
            </h1>
          </div>
          <p className="text-slate-400 text-lg">
            Организуйте свой день эффективно
          </p>
        </header>

        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20 shadow-2xl animate-slideIn hover:bg-white/15 transition-all duration-300">
          <TodoForm
            title={title}
            setTitle={setTitle}
            priority={priority}
            setPriority={setPriority}
            handleAdd={handleAdd}
          />
        </div>

        <div className="grid gap-8">
          <section className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20 shadow-2xl animate-fadeInUp hover:shadow-3xl transition-all duration-500 hover:scale-[1.02]">
            <div className="flex items-center gap-3 mb-6">
              <Circle className="w-6 h-6 text-emerald-400 animate-bounce-gentle" />
              <h2 className="text-2xl font-bold text-white">
                Активные
                <span className="ml-2 px-3 py-1 bg-emerald-500/20 text-emerald-300 rounded-full text-sm font-medium transition-all duration-300 hover:bg-emerald-500/30">
                  {activeTasks.length}
                </span>
              </h2>
            </div>
            
            {displayedActive.length > 0 ? (
              <div className="space-y-4">
                <TodoList
                  todos={displayedActive}
                  onDelete={handleDelete}
                  onEdit={openEdit}
                  onToggle={handleToggle}
                />
                {totalActive > 1 && (
                  <Pagination
                    currentPage={activePage}
                    totalPages={totalActive}
                    onPageChange={setActivePage}
                  />
                )}
              </div>
            ) : (
              <div className="text-center py-12">
                <Circle className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                <p className="text-slate-400 text-lg">
                  Нет активных задач
                </p>
                <p className="text-slate-500 text-sm mt-2">
                  Добавьте новую задачу выше
                </p>
              </div>
            )}
          </section>

          <section className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/20 shadow-2xl animate-fadeInUp hover:shadow-3xl transition-all duration-500 hover:scale-[1.02]" style={{animationDelay: '0.2s'}}>
            <div className="flex items-center gap-3 mb-6">
              <CheckCircle className="w-6 h-6 text-teal-400 animate-pulse-slow" />
              <h2 className="text-2xl font-bold text-white">
                Завершённые
                <span className="ml-2 px-3 py-1 bg-teal-500/20 text-teal-300 rounded-full text-sm font-medium transition-all duration-300 hover:bg-teal-500/30">
                  {archivedTasks.length}
                </span>
              </h2>
            </div>
            
            {displayedArchived.length > 0 ? (
              <div className="space-y-4">
                <TodoList
                  todos={displayedArchived}
                  onDelete={handleDelete}
                  onEdit={openEdit}
                  onToggle={handleToggle}
                />
                {totalArchived > 1 && (
                  <Pagination
                    currentPage={archivedPage}
                    totalPages={totalArchived}
                    onPageChange={setArchivedPage}
                  />
                )}
              </div>
            ) : (
              <div className="text-center py-12">
                <CheckCircle className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                <p className="text-slate-400 text-lg">
                  Нет завершённых задач
                </p>
                <p className="text-slate-500 text-sm mt-2">
                  Выполненные задачи появятся здесь
                </p>
              </div>
            )}
          </section>
        </div>

        <EditModal
          todo={editing}
          isOpen={isModalOpen}
          onClose={() => setModalOpen(false)}
          onSave={handleSave}
        />
      </div>
    </div>
  );
}