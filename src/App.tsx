import React from 'react';
import { Home, PiggyBank, RefreshCw, Send, User, WifiOff } from 'lucide-react';
import { AppStateProvider, useAppState } from './context/AppStateContext';
import { AuthFlow } from './components/AuthFlow';
import { HomeView } from './components/HomeView';
import { SendMoneyView } from './components/SendMoneyView';
import { SavingsRewardsView } from './components/SavingsRewardsView';
import { ProfileView } from './components/ProfileView';
import { PWAInstallButton } from './components/PWAInstallButton';
import type { MainTab } from './types/fintech';

const FinFlowShell: React.FC = () => {
  const {
    authStep,
    activeTab,
    setActiveTab,
    isOffline,
    queuedCount,
    toastMessage,
    syncIfOnline,
    lang,
    setLang,
    t,
  } = useAppState();

  const navItems: Array<{
    id: MainTab;
    label: string;
    Icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'home', label: t.nav.home, Icon: Home },
    { id: 'send', label: t.nav.send, Icon: Send },
    { id: 'savings', label: t.nav.savings, Icon: PiggyBank },
    { id: 'profile', label: t.nav.profile, Icon: User },
  ];

  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900">
      {toastMessage && (
        <div
          role="status"
          className="fixed top-4 left-1/2 -translate-x-1/2 z-50 max-w-sm w-[calc(100%-2rem)] rounded-xl bg-slate-900 text-white px-4 py-3 text-xs font-semibold text-center shadow-lg"
        >
          {toastMessage}
        </div>
      )}

      {authStep !== 'authenticated' ? (
        <AuthFlow />
      ) : (
        <div className="min-h-dvh flex flex-col lg:flex-row">
          <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:justify-between lg:border-r lg:border-slate-200 lg:bg-white lg:p-6 shrink-0">
            <div className="space-y-8">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-slate-900 flex items-center justify-center">
                  <span className="text-lg font-extrabold text-emerald-400">F</span>
                </div>
                <span className="text-lg font-bold tracking-tight text-slate-900">
                  {t.common.appName}
                </span>
              </div>

              <nav className="space-y-1.5" aria-label="Primary navigation">
                {navItems.map(({ id, label, Icon }) => {
                  const isActive = activeTab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setActiveTab(id)}
                      className={`w-full min-h-[44px] px-3.5 rounded-xl flex items-center gap-3 text-sm font-semibold transition cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-slate-900 text-white'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-xl">
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`min-h-[36px] rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                    lang === 'en' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLang('vi')}
                  className={`min-h-[36px] rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                    lang === 'vi' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  VI
                </button>
              </div>
              <PWAInstallButton variant="compact" />
              <p className="text-xs text-slate-500">
                {isOffline ? t.common.offlineActive : t.common.onlineSynced}
              </p>
            </div>
          </aside>

          <div className="flex-1 flex flex-col min-w-0">
            <header className="lg:hidden sticky top-0 z-30 h-14 bg-white/90 backdrop-blur-md border-b border-slate-200 px-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center">
                  <span className="text-sm font-extrabold text-emerald-400">F</span>
                </div>
                <span className="text-base font-bold text-slate-900 whitespace-nowrap">
                  {t.common.appName}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <div className="flex items-center gap-0.5 p-0.5 bg-slate-100 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setLang('en')}
                    className={`min-h-[32px] px-2.5 rounded-md text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                      lang === 'en' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang('vi')}
                    className={`min-h-[32px] px-2.5 rounded-md text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                      lang === 'vi' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                    }`}
                  >
                    VI
                  </button>
                </div>
                <PWAInstallButton variant="compact" />
              </div>
            </header>

            {isOffline && (
              <div className="bg-amber-500 text-slate-950 px-4 py-2 text-xs font-bold flex items-center justify-center gap-2">
                <WifiOff className="w-3.5 h-3.5 shrink-0" />
                <span>{t.common.offlineBanner(queuedCount)}</span>
              </div>
            )}
            {!isOffline && queuedCount > 0 && (
              <button
                type="button"
                onClick={() => void syncIfOnline()}
                className="w-full bg-emerald-600 text-white px-4 py-2 text-xs font-semibold flex items-center justify-center gap-2 hover:bg-emerald-700 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5 shrink-0" />
                <span>{t.common.pendingSyncBanner(queuedCount)}</span>
              </button>
            )}

            <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-6 pb-24 lg:pb-10">
              {activeTab === 'home' && <HomeView />}
              {activeTab === 'send' && <SendMoneyView />}
              {activeTab === 'savings' && <SavingsRewardsView />}
              {activeTab === 'profile' && <ProfileView />}
            </main>
          </div>

          <nav
            aria-label="Mobile navigation"
            className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 grid grid-cols-4 h-16 pb-safe"
          >
            {navItems.map(({ id, label, Icon }) => {
              const isActive = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  className={`flex flex-col items-center justify-center gap-1 min-h-[44px] transition cursor-pointer ${
                    isActive ? 'text-emerald-700 font-bold' : 'text-slate-500 font-medium'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-[11px] leading-none truncate max-w-full px-1">{label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <AppStateProvider>
      <FinFlowShell />
    </AppStateProvider>
  );
}
