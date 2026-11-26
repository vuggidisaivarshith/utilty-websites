import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import type { ToolItem } from '../../types/tool';
import { DynamicIcon } from './DynamicIcon';
import { useFavorites } from '../../context/FavoritesContext';

interface ToolCardProps {
  tool: ToolItem;
}

export const ToolCard: React.FC<ToolCardProps> = ({ tool }) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(tool.id);

  return (
    <div className="group relative bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-4 shadow-subtle hover:shadow-card-hover transition-all duration-150 flex flex-col justify-between hover:border-[#347568] dark:hover:border-[#479585]">
      <div>
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <Link to={tool.path} className="flex items-center space-x-2.5 min-w-0 flex-grow">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#EBF2F0] dark:bg-[#182E29] text-[#347568] dark:text-[#479585] shrink-0">
              <DynamicIcon name={tool.iconName} className="w-4 h-4" />
            </div>
            <h3 className="font-semibold text-[#172B3A] dark:text-[#F2F4F7] group-hover:text-[#347568] dark:group-hover:text-[#479585] text-sm leading-snug truncate transition-colors">
              {tool.name}
            </h3>
          </Link>

          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleFavorite(tool.id);
            }}
            title={favorite ? 'Remove from saved tools' : 'Save to favorites'}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-[#52616B] hover:text-[#A53D3D] hover:bg-[#F7F6F2] dark:hover:bg-[#121A21] transition-colors shrink-0"
            aria-label={favorite ? `Remove ${tool.name} from saved tools` : `Save ${tool.name} to favorites`}
          >
            <Heart className={`w-3.5 h-3.5 ${favorite ? 'fill-[#A53D3D] text-[#A53D3D]' : 'text-slate-400'}`} />
          </button>
        </div>

        <Link to={tool.path} className="block">
          <p className="text-xs text-[#52616B] dark:text-[#94A3B8] line-clamp-2 leading-relaxed">
            {tool.description}
          </p>
        </Link>
      </div>

      <div className="mt-3 pt-2.5 border-t border-[#E9E7DF] dark:border-[#273541] flex items-center justify-between text-[11px]">
        <span className="font-medium text-[#52616B] dark:text-[#94A3B8] truncate pr-2">
          {tool.subcategory}
        </span>
        <Link
          to={tool.path}
          className="font-semibold text-[#347568] dark:text-[#479585] hover:underline shrink-0"
        >
          Open →
        </Link>
      </div>
    </div>
  );
};
