import React from 'react';
import { Edit2, Trash2, Check, AlertCircle, Circle, Zap } from 'lucide-react';

const PRIORITY_CONFIG = {
  high: { 
    icon: AlertCircle, 
    color: 'text-red-400', 
    bgColor: 'bg-red-500/10 border-red-500/20',
    label: 'Высокий'
  },
  medium: { 
    icon: Circle, 
    color: 'text-yellow-400', 
    bgColor: 'bg-yellow-500/10 border-yellow-500/20',
    label: 'Средний'
  },
  low: { 
    icon: Zap, 
    color: 'text-green-400', 
    bgColor: 'bg-green-500/10 border-green-500/20',
    label: 'Низкий'
  }
};

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function TodoList({ todos, onDelete, onEdit, onToggle }) {
  return (
    <div className="space-y-3">
      {todos.map((todo, index) => {
        const priorityConfig = PRIORITY_CONFIG[todo.priority] || PRIORITY_CONFIG.medium;
        const PriorityIcon = priorityConfig.icon;
        
        return (
          <div
            key={todo.id}
            className={`
              group
              bg-white/10 backdrop-blur-sm
              border border-white/10
              rounded-2xl p-4
              hover:bg-white/15 hover:border-emerald-400/20
              transition-all duration-300 ease-out
              transform hover:scale-[1.02] hover:-translate-y-1
              shadow-lg hover:shadow-xl hover:shadow-emerald-500/10
              animate-fadeInUp
              ${priorityConfig.bgColor}
            `}
            style={{
              animationDelay: `${index * 100}ms`,
            }}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-4 flex-1 min-w-0">
                <button
                  onClick={() => onToggle(todo.id, !todo.completed)}
                  className={`
                    flex-shrink-0 w-6 h-6 rounded-full border-2 mt-1
                    transition-all duration-300 ease-out
                    hover:scale-125 active:scale-110
                    ${todo.completed 
                      ? 'bg-teal-500 border-teal-500 text-white shadow-lg shadow-teal-500/30' 
                      : 'border-slate-400 hover:border-emerald-400 hover:shadow-lg hover:shadow-emerald-400/20'
                    }
                  `}
                >
                  {todo.completed && <Check className="w-4 h-4 m-auto animate-bounce-gentle" />}
                </button>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <PriorityIcon className={`w-4 h-4 ${priorityConfig.color}`} />
                    <span className={`text-xs px-2 py-1 rounded-full ${priorityConfig.bgColor} ${priorityConfig.color} font-medium`}>
                      {priorityConfig.label}
                    </span>
                  </div>
                  
                  <h3
                    className={`
                      text-lg font-medium mb-1 transition-all duration-300 ease-out
                      ${todo.completed 
                        ? 'text-slate-400 line-through opacity-70' 
                        : 'text-white group-hover:text-emerald-50'
                      }
                    `}
                  >
                    {todo.title}
                  </h3>
                  
                  <p className="text-xs text-slate-500">
                    Создано: {formatDate(todo.created_at)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out transform translate-x-2 group-hover:translate-x-0">
                <button
                  onClick={() => onEdit(todo)}
                  className="
                    p-2 rounded-xl
                    text-slate-400 hover:text-emerald-400 hover:bg-emerald-400/10
                    transition-all duration-300 ease-out
                    transform hover:scale-125 active:scale-110 hover:rotate-12
                    hover:shadow-lg hover:shadow-emerald-400/20
                  "
                  aria-label="Редактировать задачу"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                
                <button
                  onClick={() => onDelete(todo.id)}
                  className="
                    p-2 rounded-xl
                    text-slate-400 hover:text-red-400 hover:bg-red-400/10
                    transition-all duration-300 ease-out
                    transform hover:scale-125 active:scale-110 hover:rotate-12
                    hover:shadow-lg hover:shadow-red-400/20
                  "
                  aria-label="Удалить задачу"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default TodoList;