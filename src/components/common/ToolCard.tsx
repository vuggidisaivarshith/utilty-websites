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
    <div className="group relative bg-white dark:bg-[#1A242D] border border-[#E9E7DF] dark:border-[#273541] rounded-xl p-5 shadow-subtle hover:shadow-card-hover transition-all duration-150 flex flex-col justify-between hover:border-[#347568] dark:hover:border-[#479585]">
      <div>
        <div className="flex items-start justify-between mb-3">
          {/* Subtle uniform icon badge - no random neon/bright colors */}
          <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[#EBF2F0] dark:bg-[#182E29] text-[#347568] dark:text-[#479585] transition-colors">
            <DynamicIcon name={tool.iconName} className="w-5 h-5" />
          </div>

          <div className="flex items-center space-x-2">
            {tool.popular && (
              <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-[#F7F6F2] dark:bg-[#121A21] text-[#52616B] dark:text-[#94A3B8] border border-[#E9E7DF] dark:border-[#273541]">
                Popular
              </span>
            )}
            {/* 44px min touch target button */}
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleFavorite(tool.id);
              }}
              title={favorite ? 'Remove from saved tools' : 'Save to favorites'}
              className="w-9 h-9 flex items-center justify-center rounded-lg text-[#52616B] hover:text-[#A53D3D] hover:bg-[#F7F6F2] dark:hover:bg-[#121A21] transition-colors focus-visible:ring-2 focus-visible:ring-[#347568]"
              aria-label={favorite ? `Remove ${tool.name} from saved tools` : `Save ${tool.name} to favorites`}
            >
              <Heart className={`w-4 h-4 ${favorite ? 'fill-[#A53D3D] text-[#A53D3D]' : 'text-slate-400'}`} />
            </button>
          </div>
        </div>

        <Link to={tool.path} className="block group-hover:text-[#347568] dark:group-hover:text-[#479585] transition-colors">
          <h3 className="font-semibold text-[#172B3A] dark:text-[#F2F4F7] text-[15px] leading-snug">
            {tool.name}
          </h3>
          <p className="mt-1.5 text-xs text-[#52616B] dark:text-[#94A3B8] line-clamp-2 leading-relaxed">
            {tool.description}
          </p>
        </Link>
      </div>

      <div className="mt-4 pt-3 border-t border-[#E9E7DF] dark:border-[#273541] flex items-center justify-between text-xs">
        <span className="font-medium text-[#52616B] dark:text-[#94A3B8] text-[11px]">
          {tool.subcategory}
        </span>
        <Link
          to={tool.path}
          className="font-semibold text-[#347568] dark:text-[#479585] text-xs hover:underline flex items-center"
        >
          Open Tool →
        </Link>
      </div>
    </div>
  );
};
