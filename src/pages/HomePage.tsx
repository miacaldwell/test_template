import { useTranslation } from 'react-i18next';
import { useGlobalStore } from '@/store/global';

const cards = [
  {
    icon: 'bi-speedometer2',
    titleKey: 'pages.home.cards.dashboard.title',
    descriptionKey: 'pages.home.cards.dashboard.description',
  },
  {
    icon: 'bi-people',
    titleKey: 'pages.home.cards.team.title',
    descriptionKey: 'pages.home.cards.team.description',
  },
  {
    icon: 'bi-graph-up',
    titleKey: 'pages.home.cards.analytics.title',
    descriptionKey: 'pages.home.cards.analytics.description',
  },
] as const;

export default function HomePage() {
  const { t } = useTranslation();
  const user = useGlobalStore((s) => s.user);

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">
          {t('pages.home.welcome', { name: user?.firstName || '' })}
        </h1>
        <p className="mt-2 text-slate-600">{t('pages.home.subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card) => (
          <div
            key={card.titleKey}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-slate-100">
                <i className={`bi ${card.icon} text-lg text-slate-700`} />
              </div>
              <h2 className="text-lg font-semibold text-slate-800">{t(card.titleKey)}</h2>
            </div>
            <p className="text-sm text-slate-600">{t(card.descriptionKey)}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-xl bg-slate-50 border border-slate-200 p-6">
        <h3 className="text-lg font-semibold text-slate-800 mb-2">{t('pages.home.gettingStarted.title')}</h3>
        <p className="text-sm text-slate-600">{t('pages.home.gettingStarted.description')}</p>
      </div>
    </div>
  );
}
