'use client';

import React, { ReactNode } from 'react';
import { Pencil } from 'lucide-react';
import { useVisualEditor, CustomizerPanelId } from '@/context/VisualEditorContext';

interface EditableRegionProps {
  children: ReactNode;
  panel: CustomizerPanelId;
  fieldId?: string;
  label: string;
  position?: 'top-right' | 'top-left' | 'top-center' | 'bottom-right' | 'bottom-left' | 'inline';
  className?: string;
}

export function EditableRegion({
  children,
  panel,
  fieldId,
  label,
  position = 'top-right',
  className = '',
}: EditableRegionProps) {
  const { isEditMode, triggerEdit } = useVisualEditor();

  // If not in editor mode (e.g. public visitors on /site), return bare children
  if (!isEditMode) {
    return <>{children}</>;
  }

  const positionClasses = {
    'top-right': 'top-2 right-2',
    'top-left': 'top-2 left-2',
    'top-center': 'top-2 left-1/2 -translate-x-1/2',
    'bottom-right': 'bottom-2 right-2',
    'bottom-left': 'bottom-2 left-2',
    'inline': 'relative inline-flex ml-2',
  }[position];

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    triggerEdit(panel, fieldId);
  };

  return (
    <div
      className={`relative group/editable hover:outline-dashed hover:outline-2 hover:outline-[#6D28D9]/80 hover:bg-[#6D28D9]/5 rounded-lg transition-all duration-200 ${className}`}
      onClick={handleClick}
      title={`ক্লিক করে সম্পাদনা করুন: ${label}`}
    >
      {children}

      {/* Floating WordPress-style Pencil Shortcut Badge */}
      <button
        type="button"
        onClick={handleClick}
        aria-label={`Edit ${label}`}
        title={`সম্পাদনা করুন: ${label}`}
        className={`absolute ${positionClasses} z-30 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#6D28D9] hover:bg-[#7C3AED] text-white shadow-lg ring-2 ring-white hover:scale-105 active:scale-95 transition-all text-xs font-semibold cursor-pointer opacity-90 group-hover/editable:opacity-100 group-hover/editable:scale-105 pointer-events-auto`}
      >
        <Pencil className="w-3.5 h-3.5" />
        <span className="hidden group-hover/editable:inline text-[11px] font-sans font-medium whitespace-nowrap">
          {label}
        </span>
      </button>
    </div>
  );
}
