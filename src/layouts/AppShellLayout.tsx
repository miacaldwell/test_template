import { Outlet } from 'react-router';
import { AppHeader, Sidebar } from '@alden-scientific/ui';
import SidebarNavigation from '@/components/SidebarNavigation';
import { useAuth } from '@/providers/AuthProvider';
import { useSidebarStore } from '@/store/sidebarStore';

export default function AppShellLayout() {
  const collapsed = useSidebarStore((s) => s.collapsed);
  const toggle = useSidebarStore((s) => s.toggle);
  const { handleLogout } = useAuth();

  return (
    <main className="flex h-screen overflow-hidden">
      <Sidebar collapsed={collapsed} logoLinkTo="/">
        <SidebarNavigation />
      </Sidebar>
      <div className="flex-1 flex flex-col overflow-hidden">
        <AppHeader sidebarCollapsed={collapsed} onToggleSidebar={toggle} onLogout={handleLogout} />
        <div className="flex-1 overflow-auto">
          <Outlet />
        </div>
      </div>
    </main>
  );
}
