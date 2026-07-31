'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

export type CustomizerPanelId =
  | 'overview'
  | 'identity'
  | 'header'
  | 'ticker'
  | 'hero'
  | 'messages'
  | 'committee'
  | 'teachers'
  | 'notices'
  | 'stats'
  | 'services'
  | 'govt-links'
  | 'gallery'
  | 'footer';

interface VisualEditorContextType {
  isEditMode: boolean;
  activePanel: CustomizerPanelId;
  focusedField: string | null;
  setEditMode: (enabled: boolean) => void;
  setActivePanel: (panel: CustomizerPanelId) => void;
  setFocusedField: (field: string | null) => void;
  triggerEdit: (panel: CustomizerPanelId, fieldId?: string) => void;
}

const defaultContext: VisualEditorContextType = {
  isEditMode: false,
  activePanel: 'overview',
  focusedField: null,
  setEditMode: () => {},
  setActivePanel: () => {},
  setFocusedField: () => {},
  triggerEdit: () => {},
};

const VisualEditorContext = createContext<VisualEditorContextType>(defaultContext);

export function VisualEditorProvider({
  children,
  initialEditMode = false,
}: {
  children: ReactNode;
  initialEditMode?: boolean;
}) {
  const [isEditMode, setIsEditMode] = useState<boolean>(initialEditMode);
  const [activePanel, setActivePanel] = useState<CustomizerPanelId>('overview');
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const triggerEdit = (panel: CustomizerPanelId, fieldId?: string) => {
    setActivePanel(panel);
    if (fieldId) {
      setFocusedField(fieldId);
      // Auto-scroll and focus input after small delay for drawer transition
      setTimeout(() => {
        const el = document.getElementById(`field-${fieldId}`) || document.getElementById(fieldId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement) {
            el.focus();
          }
          // Flash outline effect
          el.classList.add('ring-4', 'ring-[#7C3AED]/40', 'transition-all', 'duration-500');
          setTimeout(() => {
            el.classList.remove('ring-4', 'ring-[#7C3AED]/40');
          }, 2000);
        }
      }, 100);
    }
  };

  return (
    <VisualEditorContext.Provider
      value={{
        isEditMode,
        activePanel,
        focusedField,
        setEditMode: setIsEditMode,
        setActivePanel,
        setFocusedField,
        triggerEdit,
      }}
    >
      {children}
    </VisualEditorContext.Provider>
  );
}

export function useVisualEditor() {
  return useContext(VisualEditorContext);
}
