import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { initialCategories, initialWidgets } from '../data'

export const useDashboardStore = create(persist((set, get) => ({
  categories: initialCategories,
  widgets: initialWidgets,
  addWidget: (categoryId, title, text) => {
    const id = `widget-${Date.now()}`
    set(state => ({
      widgets: { ...state.widgets, [id]: { id, title: title.trim(), text: text.trim(), kind: 'text' } },
      categories: state.categories.map(c => c.id === categoryId ? { ...c, widgetIds: [...c.widgetIds, id] } : c)
    }))
  },
  removeWidget: (categoryId, widgetId) => set(state => ({
    categories: state.categories.map(c => c.id === categoryId ? { ...c, widgetIds: c.widgetIds.filter(id => id !== widgetId) } : c)
  })),
  toggleWidget: (categoryId, widgetId, checked) => set(state => ({
    categories: state.categories.map(c => c.id === categoryId
      ? { ...c, widgetIds: checked ? [...new Set([...c.widgetIds, widgetId])] : c.widgetIds.filter(id => id !== widgetId) }
      : c)
  })),
  resetDashboard: () => set({ categories: initialCategories, widgets: initialWidgets })
}), { name: 'cnapp-dashboard-storage' }))