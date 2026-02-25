import { SidebarHeader, SidebarLink, SidebarMemberLink, SidebarSeparator, ICONS } from '@alden-scientific/ui';
import { useTranslation } from 'react-i18next';
import { useGlobalStore } from '@/store/global';
import { useSidebarStore } from '@/store/sidebarStore';

export default function SidebarNavigation() {
  const { t } = useTranslation();
  const user = useGlobalStore((s) => s.user);
  const collapsed = useSidebarStore((s) => s.collapsed);

  const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(' ') || user?.email || '—';

  return (
    <ul className="space-y-2 font-semibold">
      <SidebarMemberLink
        primaryText={fullName}
        secondaryText={user?.role ?? undefined}
        collapsed={collapsed}
      />

      <SidebarSeparator />

      <SidebarHeader title={t('navigation.pages')} collapsed={collapsed} />

      {/* TODO: add SidebarLink items here, e.g.:
      <SidebarLink href="/" title="Home" icon={ICONS.HOUSE_DOOR} collapsed={collapsed} />
      */}
      <SidebarLink href="/" title="Home" icon={ICONS.HOUSE_DOOR} collapsed={collapsed} />
    </ul>
  );
}
