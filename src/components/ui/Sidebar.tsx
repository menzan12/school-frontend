import clsx from "clsx";
import { BookOpen, GraduationCap, LayoutDashboard, School, Users } from "lucide-react";
import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "Tableau de bord", icon: LayoutDashboard },
  { to: "/classes", label: "Classes", icon: School },
  { to: "/etudiants", label: "Étudiants", icon: GraduationCap },
  { to: "/matieres", label: "Matières", icon: BookOpen },
  { to: "/professeurs", label: "Professeurs", icon: Users },
];

const Sidebar = () => {
  return (
    <aside className="flex flex-col fixed left-0 top-0 h-screen w-[260px] border-r border-slate-700 backdrop-blur-xl z-40">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-red-500">
            <GraduationCap size={20} className="text-white" />
          </div>
          <div className="flex flex-col">
            <p className="text-lg font-semibold text-white">SchoolManager</p>
            <p className="text-sm text-slate-400">Gestion scolaire</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        <p className="px-3 text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-2 mt-1">
          Nagigation
        </p>
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            /*className={({ isActive }) =>
  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 " +
  (isActive
    ? "bg-primary-600/20 text-primary-300 border border-primary-500/20"
    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/70")
}*/
            className={({ isActive }) =>
              clsx(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150",
                isActive
                  ? "bg-red-500 text-primary-300 border border-primary-500/20"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/70",
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  size={17}
                  className={isActive ? "text-primary-400" : "text-slate-500"}
                />
                {label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-slate-800"></div>
    </aside>
  );
};

export default Sidebar;
