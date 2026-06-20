import { BookOpen, CheckSquare, FileCheck, Home, Menu, MessageSquare, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const navItems = [
  { id: 'home', icon: Home, label: 'Overview' },
  { id: 'projects', icon: BookOpen, label: 'Assignments' },
  { id: 'evidence', icon: FileCheck, label: 'Evidence' },
  { id: 'rubric', icon: CheckSquare, label: 'Rubric' },
  { id: 'summary', icon: MessageSquare, label: 'Reflection' },
];

export default function Sidebar({ activeTab, setActiveTab, isMobileOpen, setIsMobileOpen }) {
  const { student } = portfolioData;
  const selectTab = (id) => {
    setActiveTab(id);
    setIsMobileOpen(false);
  };

  return (
    <>
      <header className="portfolio-mobile-header sticky top-0 z-[60] flex h-16 items-center justify-between border-b border-border-light/60 bg-ivory/95 px-5 shadow-[0_4px_20px_rgba(62,39,35,0.05)] backdrop-blur md:hidden">
        <div>
          <p className="font-display text-base font-semibold">{student.name}</p>
          <p className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.16em] text-muted-dark">Marketing & Communication</p>
        </div>
        <button type="button" aria-label={isMobileOpen ? 'Đóng menu' : 'Mở menu'} aria-expanded={isMobileOpen} onClick={() => setIsMobileOpen(!isMobileOpen)} className="icon-button-dark">
          {isMobileOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </header>

      <aside className={`portfolio-sidebar fixed inset-y-0 left-0 z-50 flex w-[min(280px,88vw)] flex-col border-r border-border-light bg-taupe text-charcoal shadow-[4px_0_20px_rgba(62,39,35,0.08)] transition-transform duration-200 md:w-sidebar md:translate-x-0 ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="paper-texture border-b border-border-light/70 px-6 py-7">
          <p className="font-display text-3xl font-semibold text-rose">Portfolio</p>
          <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-dark">Academic Year {student.academicYear}</p>
          <div className="mt-8 space-y-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-dark">
            <p className="text-charcoal">{student.name}</p>
            <p>{student.major}</p>
            <p>{student.shortUniversity}</p>
          </div>
        </div>

        <nav className="flex-1 px-3 py-7" aria-label="Portfolio sections">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = item.id === activeTab;
            return (
              <button type="button" key={item.id} onClick={() => selectTab(item.id)} className={`group relative flex w-full items-center gap-3 rounded-lg px-4 py-3.5 text-left text-[11px] font-bold uppercase tracking-[0.13em] transition-all ${isActive ? 'bg-coral text-white shadow-[0_8px_22px_rgba(171,44,93,0.16)]' : 'text-muted-dark hover:bg-mint hover:text-leaf'}`}>
                {isActive && <span className="absolute -right-3 top-1/2 h-7 w-1 -translate-y-1/2 rounded-l-full bg-rose" />}
                <Icon size={17} strokeWidth={1.7} />
                <span>{String(index + 1).padStart(2, '0')} {item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-border-light/70 px-6 py-6">
          <p className="washi-tape -rotate-1 text-[9px]">Editorial Academic Archive</p>
        </div>
      </aside>

      {isMobileOpen && <button type="button" aria-label="Đóng menu" className="portfolio-mobile-overlay fixed inset-0 z-40 bg-black/60 md:hidden" onClick={() => setIsMobileOpen(false)} />}
    </>
  );
}
