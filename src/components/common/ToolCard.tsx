import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star, Flame } from 'lucide-react';
import { ToolItem } from '../../types/tool';
import { DynamicIcon } from './DynamicIcon';
import { useFavorites } from '../../context/FavoritesContext';

interface ToolCardProps {
  tool: ToolItem;
}

export const ToolCard: React.FC<ToolCardProps> = ({ tool }) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(tool.id);

  const getAccentStyles = (category: string) => {
    switch (category) {
      case 'calculators':
        return 'text-blue-600 bg-blue-50 dark:bg-blue-950/50 dark:text-blue-400 group-hover:bg-blue-600 group-hover:text-white';
      case 'students':
        return 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 dark:text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white';
      case 'business':
        return 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/50 dark:text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white';
      case 'social-media':
        return 'text-rose-600 bg-rose-50 dark:bg-rose-950/50 dark:text-rose-400 group-hover:bg-rose-600 group-hover:text-white';
      case 'text-tools':
        return 'text-amber-600 bg-amber-50 dark:bg-amber-950/50 dark:text-amber-400 group-hover:bg-amber-600 group-hover:text-white';
      default:
        return 'text-blue-600 bg-blue-50 dark:bg-blue-950/50 dark:text-blue-400 group-hover:bg-blue-600 group-hover:text-white';
    }
  };

  return (
    <div className="group relative bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl p-5 shadow-subtle hover:shadow-card-hover transition-all duration-200 flex flex-col justify-between hover:border-slate-300 dark:hover:border-slate-700">
      <div>
        <div className="flex items-start justify-between mb-3">
          <div className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors duration-200 ${getAccentStyles(tool.category)}`}>
            <DynamicIcon name={tool.iconName} className="w-5 h-5" />
          </div>

          <div className="flex items-center space-x-1.5">
            {tool.popular && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800/60">
                <Flame className="w-3 h-3 mr-1" />
                Popular
              </span>
            )}
            {tool.featured && !tool.popular && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800/60">
                <Star className="w-3 h-3 mr-1" />
                Featured
              </span>
            )}
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleFavorite(tool.id);
              }}
              title={favorite ? 'Remove from favorites' : 'Add to favorites'}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle Favorite"
            >
              <Heart className={`w-4 h-4 ${favorite ? 'fill-rose-500 text-rose-500' : ''}`} />
            </button>
          </div>
        </div>

        <Link to={tool.path} className="block">
          <h3 className="font-semibold text-slate-900 dark:text-white text-base group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors flex items-center">
            {tool.name}
          </h3>
          <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
            {tool.description}
          </p>
        </Link>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
        <span className="font-medium text-slate-500 dark:text-slate-400 text-[11px]">
          {tool.subcategory}
        </span>
        <Link
          to={tool.path}
          className="font-medium text-blue-600 dark:text-blue-400 text-xs hover:underline flex items-center"
        >
          Open Tool →
        </Link>
      </div>
    </div>
  );
};
