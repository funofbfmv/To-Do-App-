import React, { useState, useEffect } from 'react';
import { X, Save, AlertCircle, Circle, Zap } from 'lucide-react';

const PRIORITIES = {
  high: { label: 'Высокий', icon: AlertCircle, color: 'text-red-400' },
  medium: { label: 'Средний', icon: Circle, color: 'text-yellow-400' },
  low: { label: 'Низкий', icon: Zap, color: 'text-green-400' }
};

export default function EditModal({ todo, isOpen, onClose, onSave }) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');

  useEffect(() => {
    if (todo) {
      setTitle(todo.title);
      setPriority(todo.priority || 'medium');
    }
  }, [todo]);

  const handleSave = () => {
    if (title.trim()) {
      onSave({ title: title.trim(), priority });
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <div
      className={`
        fixed inset-0 z-50
        flex items-center justify-center p-4
        bg-black/60 backdrop-blur-sm
        transition-all duration-500 ease-out
        ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
      `}
      onClick={onClose}
    >
      <div
        className={`
          w-full max-w-md
          bg-white/10 backdrop-blur-md
          border border-white/20
          rounded-3xl p-8
          shadow-2xl shadow-emerald-500/10
          transform transition-all duration-500 ease-out
          ${isOpen ? 'scale-100 translate-y-0 rotate-0' : 'scale-90 translate-y-8 rotate-3'}
          hover:shadow-3xl hover:shadow-emerald-500/20
        `}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white animate-slideIn">
            Редактировать задачу
          </h2>
          <button
            onClick={onClose}
            className="
              p-2 rounded-xl
              text-slate-400 hover:text-white hover:bg-white/10
              transition-all duration-300 ease-out
              transform hover:scale-125 hover:rotate-90 active:scale-110
              hover:shadow-lg
            "
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-6">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Название задачи"
            autoFocus
            className="
              w-full px-6 py-4
              bg-white/10 backdrop-blur-sm
              text-white placeholder-slate-400
              border border-white/20 rounded-2xl
              focus:outline-none focus:ring-2 focus:ring-emerald-400/50 focus:border-emerald-400/50
              transition-all duration-300 ease-out
              text-lg
              hover:bg-white/15 hover:border-emerald-400/30
              focus:scale-[1.02] focus:shadow-lg focus:shadow-emerald-500/20
              animate-fadeInUp
            "
            style={{animationDelay: '0.1s'}}
          />

          <div className="animate-fadeInUp" style={{animationDelay: '0.15s'}}>
            <label className="block text-slate-400 text-sm font-medium mb-3">
              Приоритет:
            </label>
            <div className="flex gap-2">
              {Object.entries(PRIORITIES).map(([key, { label, icon: Icon, color }]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setPriority(key)}
                  className={`
                    flex items-center gap-2 px-3 py-2 rounded-xl
                    transition-all duration-300 ease-out
                    transform hover:scale-105 active:scale-95
                    ${priority === key 
                      ? 'bg-white/20 border border-white/30 shadow-lg' 
                      : 'bg-white/10 border border-white/10 hover:bg-white/15'
                    }
                  `}
                >
                  <Icon className={`w-4 h-4 ${priority === key ? color : 'text-slate-400'}`} />
                  <span className={`text-sm font-medium ${priority === key ? 'text-white' : 'text-slate-400'}`}>
                    {label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3 animate-fadeInUp" style={{animationDelay: '0.2s'}}>
            <button
              onClick={onClose}
              className="
                flex-1 px-6 py-3
                bg-white/10 hover:bg-white/20
                text-white border border-white/20
                rounded-2xl
                transition-all duration-300 ease-out
                transform hover:scale-105 active:scale-95 hover:-translate-y-1
                font-medium
                hover:shadow-lg
              "
            >
              Отмена
            </button>
            <button
              onClick={handleSave}
              disabled={!title.trim()}
              className="
                flex-1 px-6 py-3
                bg-gradient-to-r from-emerald-600 to-teal-600
                hover:from-emerald-700 hover:to-teal-700
                disabled:from-slate-600 disabled:to-slate-700
                disabled:cursor-not-allowed
                text-white rounded-2xl
                transition-all duration-300 ease-out
                transform hover:scale-105 active:scale-95 disabled:scale-100 hover:-translate-y-1
                font-medium
                shadow-lg hover:shadow-xl hover:shadow-emerald-500/25
                flex items-center justify-center gap-2
                disabled:opacity-50
              "
            >
              <Save className="w-4 h-4" />
              Сохранить
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}