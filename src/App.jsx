import { useMemo, useState } from 'react'
import { Search, Plus, X, MoreVertical, RefreshCw, Bell, ChevronDown, ShieldCheck, LayoutDashboard, Settings2, CircleHelp, SlidersHorizontal, Check, SearchX } from 'lucide-react'
import { useDashboardStore } from './store/useDashboardStore'

function WidgetVisual({ widget }) {
  if (widget.kind === 'donut') return <div className={`donut-wrap ${widget.color}`}><div className="donut"><div className="donut-center"><strong>{widget.metric}</strong><span>Total</span></div></div><p className="legend">{widget.caption}</p></div>
  if (widget.kind === 'empty') return <div className="empty-state"><div className="chart-icon">▥</div><span>{widget.text}</span></div>
  if (widget.kind === 'bars') return <div className="bars"><strong>{widget.text}</strong><div className="bar"><i/><i/><i/><i/></div><small>Critical&nbsp;&nbsp; • &nbsp;High&nbsp;&nbsp; • &nbsp;Medium&nbsp;&nbsp; • &nbsp;Low</small></div>
  return <div className="text-widget">{widget.text}</div>
}

function WidgetCard({ categoryId, widget }) {
  const removeWidget = useDashboardStore(s => s.removeWidget)
  return <article className="widget-card">
    <div className="widget-head"><h3>{widget.title}</h3><button className="icon-btn remove" title="Remove widget from category" onClick={() => removeWidget(categoryId, widget.id)}><X size={15}/></button></div>
    <WidgetVisual widget={widget}/>
  </article>
}

function AddWidgetModal({ category, onClose }) {
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')
  const addWidget = useDashboardStore(s => s.addWidget)
  const submit = e => { e.preventDefault(); if (!title.trim() || !text.trim()) return; addWidget(category.id, title, text); onClose() }
  return <div className="overlay" onMouseDown={e => e.target === e.currentTarget && onClose()}>
    <form className="modal" onSubmit={submit}>
      <div className="modal-head"><div><span className="eyebrow">CUSTOMIZE DASHBOARD</span><h2>Add a widget</h2><p>Add a new widget to {category.title}.</p></div><button type="button" className="icon-btn" onClick={onClose}><X/></button></div>
      <label>Widget name<input autoFocus value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Cloud spend overview" required maxLength={50}/></label>
      <label>Widget text<textarea value={text} onChange={e => setText(e.target.value)} placeholder="Enter the content to display in this widget..." required rows={4}/></label>
      <div className="modal-actions"><button type="button" className="btn secondary" onClick={onClose}>Cancel</button><button className="btn primary" type="submit"><Plus size={16}/> Add widget</button></div>
    </form>
  </div>
}

function ManageModal({ category, onClose }) {
  const widgets = useDashboardStore(s => s.widgets)
  const toggleWidget = useDashboardStore(s => s.toggleWidget)
  const assigned = new Set(category.widgetIds)
  return <div className="overlay" onMouseDown={e => e.target === e.currentTarget && onClose()}>
    <div className="modal manage-modal">
      <div className="modal-head"><div><span className="eyebrow">WIDGET LIBRARY</span><h2>Manage widgets</h2><p>Choose which widgets appear in {category.title}.</p></div><button className="icon-btn" onClick={onClose}><X/></button></div>
      <div className="manage-list">{Object.values(widgets).map(w => <label className="manage-item" key={w.id}><span><strong>{w.title}</strong><small>{w.text}</small></span><input type="checkbox" checked={assigned.has(w.id)} onChange={e => toggleWidget(category.id, w.id, e.target.checked)}/></label>)}</div>
      <div className="modal-actions"><button className="btn primary" onClick={onClose}><Check size={16}/> Done</button></div>
    </div>
  </div>
}

export default function App() {
  const categories = useDashboardStore(s => s.categories)
  const widgets = useDashboardStore(s => s.widgets)
  const resetDashboard = useDashboardStore(s => s.resetDashboard)
  const [search, setSearch] = useState('')
  const [modal, setModal] = useState(null)
  const [dateRange, setDateRange] = useState('Last 2 days')
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return categories.map(c => ({ ...c, visibleWidgets: c.widgetIds.map(id => widgets[id]).filter(Boolean).filter(w => !q || `${w.title} ${w.text}`.toLowerCase().includes(q)) }))
  }, [categories, widgets, search])
  const total = categories.reduce((n, c) => n + c.widgetIds.length, 0)

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><ShieldCheck size={21}/></div><div><b>cloud<span>guard</span></b><small>CNAPP PLATFORM</small></div></div>
      <div className="workspace"><div className="workspace-avatar">N</div><div><b>Northstar Labs</b><small>Free workspace</small></div><ChevronDown size={15}/></div>
      <span className="nav-label">WORKSPACE</span>
      <nav><a className="active"><LayoutDashboard size={17}/> Dashboards</a><a><ShieldCheck size={17}/> Security posture</a><a><SlidersHorizontal size={17}/> Workloads</a></nav>
      <div className="side-bottom"><a><Settings2 size={17}/> Settings</a><a><CircleHelp size={17}/> Help & support</a><div className="profile"><div className="profile-pic">PT</div><div><b>Purva Tayde</b><small>Administrator</small></div><MoreVertical size={17}/></div></div>
    </aside>
    <main className="main">
      <header className="topbar"><div className="breadcrumbs">Home <span>/</span> <b>Dashboard V2</b></div><div className="top-actions"><div className="global-search"><Search size={16}/><input placeholder="Search anything" value={search} onChange={e => setSearch(e.target.value)}/><kbd>⌘ K</kbd></div><button className="icon-btn"><Bell size={18}/><i className="notification-dot"/></button><div className="top-avatar">PT</div></div></header>
      <section className="page-heading"><div><span className="eyebrow">OVERVIEW</span><h1>CNAPP Dashboard</h1><p>Your cloud security posture at a glance.</p></div><div className="heading-actions"><button className="btn secondary" onClick={resetDashboard}><RefreshCw size={15}/> Reset</button><button className="btn secondary"><MoreVertical size={16}/></button><button className="btn date-btn" onClick={() => setDateRange(dateRange === 'Last 2 days' ? 'Last 7 days' : 'Last 2 days')}>◷ &nbsp;{dateRange}<ChevronDown size={15}/></button></div></section>
      <div className="dashboard-content">
        {filtered.map(category => <section className="category" key={category.id}>
          <div className="category-heading"><div><h2>{category.title}</h2><span>{category.visibleWidgets.length} widgets</span></div><div className="category-actions"><button className="text-btn" onClick={() => setModal({ type: 'manage', category })}><SlidersHorizontal size={14}/> Manage</button><button className="btn add-btn" onClick={() => setModal({ type: 'add', category })}><Plus size={16}/> Add Widget</button></div></div>
          {category.visibleWidgets.length ? <div className="widget-grid">{category.visibleWidgets.map(w => <WidgetCard key={w.id} categoryId={category.id} widget={w}/>)}</div> : <div className="no-widgets">{search ? <><SearchX size={22}/>No widgets match “{search}” in this category.</> : <>No widgets in this category yet. <button className="text-btn" onClick={() => setModal({ type: 'add', category })}>Add your first widget</button></>}</div>}
        </section>)}
        {search && !filtered.some(c => c.visibleWidgets.length) && <div className="global-empty">No widgets found. Try another search term.</div>}
      </div>
      <footer><span>© 2026 CloudGuard Security</span><span><i className="status-dot"/> All systems operational</span><span>{total} widgets across {categories.length} categories</span></footer>
    </main>
    {modal?.type === 'add' && <AddWidgetModal category={modal.category} onClose={() => setModal(null)}/>}
    {modal?.type === 'manage' && <ManageModal category={modal.category} onClose={() => setModal(null)}/>}
  </div>
}