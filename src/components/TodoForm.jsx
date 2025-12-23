import React from 'react';
import { Plus, AlertCircle, Circle, Zap } from 'lucide-react';

const PRIORITIES = {
  high: { label: 'Высокий', icon: AlertCircle, color: 'text-red-400' },
  medium: { label: 'Средний', icon: Circle, color: 'text-yellow-400' },
  low: { label: 'Низкий', icon: Zap, color: 'text-green-400' }
};

function TodoForm({ title, setTitle, priority, setPriority, handleAdd }) {
  return (
    <form onSubmit={handleAdd} className="relative group space-y-4">
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Что нужно сделать?"
            className="
              w-full px-6 py-4 pr-16
              bg-white/10 backdrop-blur-sm
              text-white placeholder-slate-400
              border border-white/20 rounded-2xl
              focus:outline-none focus:ring-2 focus:ring-emerald-400/50 focus:border-emerald-400/50
              transition-all duration-300 ease-out
              text-lg
              hover:bg-white/15 hover:border-emerald-400/30
              focus:scale-[1.02] focus:shadow-lg focus:shadow-emerald-500/20
            "
          />
          <button
            type="submit"
            disabled={!title.trim()}
            className="
              absolute right-2 top-1/2 -translate-y-1/2
              p-2 rounded-xl
              bg-gradient-to-r from-emerald-600 to-teal-600
              hover:from-emerald-700 hover:to-teal-700
              disabled:from-slate-600 disabled:to-slate-700
              disabled:cursor-not-allowed
              text-white
              transition-all duration-300 ease-out
              shadow-lg hover:shadow-xl hover:shadow-emerald-500/25
              transform hover:scale-110 active:scale-95 disabled:scale-100
              group-hover:animate-bounce-gentle
            "
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-slate-400 text-sm font-medium">Приоритет:</span>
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
    </form>
  );
}

export default TodoForm;