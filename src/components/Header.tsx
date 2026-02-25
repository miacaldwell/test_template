import { BrandButton, SidebarToggleButton } from '@alden-scientific/ui';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/providers/AuthProvider';
import { useSidebarStore } from '@/store/sidebarStore';

export default function Header() {
  const { t } = useTranslation();
  const { handleLogout } = useAuth();
  const collapsed = useSidebarStore((s) => s.collapsed);
  const toggle = useSidebarStore((s) => s.toggle);

  return (
    <header className="top-0 z-30 h-16 bg-white shadow-sm flex items-center justify-between pe-4">
      <SidebarToggleButton collapsed={collapsed} onToggle={toggle} />
      <BrandButton variant="accent" onClick={handleLogout}>
        {t('common.logout')}
      </BrandButton>
    </header>
  );
}
