import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Bell,
  CheckCheck,
  CreditCard,
  Download,
  Eye,
  EyeOff,
  Lock,
  PiggyBank,
  Snowflake,
  Unlock,
} from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { translateCategory } from '../i18n/translations';
import type { ActivityCategory } from '../types/fintech';

export const HomeView: React.FC = () => {
  const {
    data,
    t,
    setActiveTab,
    hideBalance,
    unreadCount,
    toggleHideBalance,
    toggleCardFreeze,
    readNotification,
    markAllNotificationsRead,
    showToast,
  } = useAppState();

  const [homeSection, setHomeSection] = useState<'overview' | 'cards' | 'activity' | 'notifications'>(
    'overview'
  );
  const [activityFilter, setActivityFilter] = useState<ActivityCategory>('all');

  const filteredTransactions = useMemo(() => {
    if (activityFilter === 'all' || activityFilter === 'statement') {
      return data.transactions;
    }
    return data.transactions.filter((tx) => tx.type === activityFilter);
  }, [activityFilter, data.transactions]);

  const exportStatement = () => {
    const csv = [
      'ID,Type,Title,Recipient,Category,Amount,Date,SyncStatus',
      ...data.transactions.map(
        (tx) =>
          `${tx.id},${tx.type},"${tx.title.replace(/"/g, '""')}","${tx.recipient.replace(/"/g, '""')}",${tx.category},${tx.amount},${tx.created_at},${tx.sync_status}`
      ),
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'finflow-statement.csv';
    a.click();
    URL.revokeObjectURL(url);
    showToast(t.toasts.statementExported);
  };

  const formattedBalance = (data.user?.balance ?? 0).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const txTypeLabel = (type: string) => {
    if (type === 'deposit') return t.home.filterDeposits;
    if (type === 'transfer') return t.home.filterTransfers;
    if (type === 'bill') return t.home.filterBills;
    return type;
  };

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-medium text-slate-500">{t.home.welcomeBack}</p>
          <h1 className="text-xl font-bold text-slate-900 truncate">{data.user?.name}</h1>
        </div>
        <button
          type="button"
          onClick={() => setHomeSection('notifications')}
          aria-label={t.home.openNotifications}
          className="relative min-h-[44px] min-w-[44px] rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-700 hover:bg-slate-50 transition cursor-pointer shrink-0"
        >
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1.5 rounded-full bg-emerald-600 text-white text-[11px] font-bold tabular-nums flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
        <section className="lg:col-span-2 rounded-2xl bg-slate-900 text-white p-6 flex flex-col justify-between gap-6">
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm font-medium text-slate-300">{t.home.totalBalance}</span>
            <button
              type="button"
              onClick={toggleHideBalance}
              className="min-h-[36px] px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 inline-flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap shrink-0"
            >
              {hideBalance ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              <span>{hideBalance ? t.home.show : t.home.hide}</span>
            </button>
          </div>

          <div>
            <div className="text-3xl sm:text-4xl font-bold tracking-tight tabular-nums text-white">
              {hideBalance ? '••••••' : `$${formattedBalance}`}
            </div>
            <p className="mt-1.5 text-xs text-slate-400">
              {t.home.balanceMeta(
                data.fundingSources.length,
                (data.user?.cashback_points ?? 0).toFixed(2)
              )}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setActiveTab('send')}
              className="min-h-[46px] rounded-xl bg-emerald-500 text-slate-950 font-semibold text-sm flex items-center justify-center gap-2 hover:bg-emerald-400 active:scale-[0.99] transition cursor-pointer whitespace-nowrap"
            >
              <ArrowUpRight className="w-4 h-4 shrink-0" />
              <span>{t.home.sendMoney}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('savings')}
              className="min-h-[46px] rounded-xl bg-slate-800 text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-slate-700 active:scale-[0.99] transition cursor-pointer whitespace-nowrap"
            >
              <PiggyBank className="w-4 h-4 shrink-0" />
              <span>{t.home.savingsGoals}</span>
            </button>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-slate-900">{t.home.activeCards}</h2>
            <button
              type="button"
              onClick={() => setHomeSection('cards')}
              className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 cursor-pointer whitespace-nowrap"
            >
              {t.home.manageCards}
            </button>
          </div>
          <div className="space-y-3">
            {data.cards.map((card) => (
              <div
                key={card.id}
                className="flex items-center justify-between gap-3 py-2 border-b last:border-b-0 border-slate-100"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-white shrink-0"
                    style={{ backgroundColor: card.color }}
                  >
                    <CreditCard className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 truncate">{card.name}</p>
                    <p className="text-xs text-slate-500 font-mono tabular-nums">
                      •••• {card.last4} · {card.frozen ? t.home.frozen : t.home.active}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => void toggleCardFreeze(card.id)}
                  className="min-h-[36px] px-2.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
                >
                  {card.frozen ? t.home.unfreeze : t.home.freeze}
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="grid grid-cols-4 gap-1 p-1 bg-slate-200/70 rounded-xl">
        {(
          [
            { id: 'overview', label: t.home.tabOverview },
            { id: 'cards', label: t.home.tabCards },
            { id: 'activity', label: t.home.tabActivity },
            { id: 'notifications', label: t.home.tabAlerts(unreadCount) },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setHomeSection(tab.id)}
            className={`min-h-[40px] rounded-lg px-2 text-xs font-semibold transition cursor-pointer whitespace-nowrap truncate ${
              homeSection === tab.id
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {homeSection === 'overview' && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">{t.home.recentActivity}</h2>
            <button
              type="button"
              onClick={() => setHomeSection('activity')}
              className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 cursor-pointer"
            >
              {t.home.seeAllTransactions}
            </button>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100">
            {data.transactions.slice(0, 5).map((tx) => (
              <div key={tx.id} className="px-4 py-3.5 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900 truncate">{tx.title}</p>
                  <p className="mt-0.5 text-xs text-slate-500 truncate">
                    <span>{tx.recipient}</span>
                    <span aria-hidden="true"> · </span>
                    <span className="tabular-nums">{tx.created_at}</span>
                    {tx.sync_status === 'queued_offline' && (
                      <>
                        <span aria-hidden="true"> · </span>
                        <span className="font-semibold text-amber-700">{t.home.queuedOffline}</span>
                      </>
                    )}
                  </p>
                </div>
                <span
                  className={`text-sm font-bold tabular-nums shrink-0 ${
                    tx.amount >= 0 ? 'text-emerald-700' : 'text-slate-900'
                  }`}
                >
                  {tx.amount >= 0 ? '+' : '-'}${Math.abs(tx.amount).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {homeSection === 'cards' && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.cards.map((card) => (
            <div
              key={card.id}
              className="rounded-2xl p-6 text-white flex flex-col justify-between gap-6 transition-opacity"
              style={{
                backgroundColor: card.color,
                opacity: card.frozen ? 0.85 : 1,
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-base font-bold">{card.name}</span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200">
                  {card.frozen ? <Snowflake className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                  <span>{card.frozen ? t.home.frozen : t.home.active}</span>
                </span>
              </div>

              <div className="text-xl font-mono tracking-widest tabular-nums text-white">
                •••• •••• •••• {card.last4}
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-mono text-slate-300 tabular-nums">
                  EXP {card.expiry}
                </span>
                <button
                  type="button"
                  onClick={() => void toggleCardFreeze(card.id)}
                  className="min-h-[40px] px-4 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-semibold text-white inline-flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap"
                >
                  {card.frozen ? (
                    <>
                      <Unlock className="w-3.5 h-3.5" />
                      <span>{t.home.unfreezeCard}</span>
                    </>
                  ) : (
                    <>
                      <Snowflake className="w-3.5 h-3.5" />
                      <span>{t.home.freezeCard}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </section>
      )}

      {homeSection === 'activity' && (
        <section className="space-y-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {(
              [
                { id: 'all', label: t.home.filterAll },
                { id: 'deposit', label: t.home.filterDeposits },
                { id: 'transfer', label: t.home.filterTransfers },
                { id: 'bill', label: t.home.filterBills },
                { id: 'statement', label: t.home.filterStatements },
              ] as const
            ).map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActivityFilter(cat.id)}
                className={`min-h-[40px] px-4 rounded-xl text-xs font-semibold border transition cursor-pointer whitespace-nowrap shrink-0 ${
                  activityFilter === cat.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {activityFilter === 'statement' && (
            <div className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">{t.home.monthlyStatements}</h3>
                <p className="text-sm text-slate-600 mt-0.5">{t.home.monthlyStatementsDesc}</p>
              </div>
              <button
                type="button"
                onClick={exportStatement}
                className="min-h-[44px] px-4 rounded-xl bg-slate-900 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-slate-800 transition cursor-pointer whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4" />
                <span>{t.home.downloadCsv}</span>
              </button>
            </div>
          )}

          <div className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100">
            {filteredTransactions.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">{t.home.noTransactions}</div>
            ) : (
              filteredTransactions.map((tx) => (
                <div key={tx.id} className="px-4 py-3.5 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 truncate">{tx.title}</p>
                    <p className="mt-0.5 text-xs text-slate-500 truncate">
                      <span>{txTypeLabel(tx.type)}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{translateCategory(tx.category, t)}</span>
                      <span aria-hidden="true"> · </span>
                      <span className="tabular-nums">{tx.created_at}</span>
                      {tx.sync_status === 'queued_offline' && (
                        <>
                          <span aria-hidden="true"> · </span>
                          <span className="font-semibold text-amber-700">
                            {t.home.offlineQueueTag}
                          </span>
                        </>
                      )}
                    </p>
                  </div>
                  <span
                    className={`text-sm font-bold tabular-nums shrink-0 ${
                      tx.amount >= 0 ? 'text-emerald-700' : 'text-slate-900'
                    }`}
                  >
                    {tx.amount >= 0 ? '+' : '-'}${Math.abs(tx.amount).toFixed(2)}
                  </span>
                </div>
              ))
            )}
          </div>
        </section>
      )}

      {homeSection === 'notifications' && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">{t.home.notificationsTitle}</h2>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={() => void markAllNotificationsRead()}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-800 cursor-pointer"
              >
                <CheckCheck className="w-3.5 h-3.5" />
                <span>{t.home.markAllRead}</span>
              </button>
            )}
          </div>

          <div className="space-y-2.5">
            {data.notifications.map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => void readNotification(n.id)}
                className={`w-full text-left rounded-2xl border p-4 transition cursor-pointer ${
                  n.read === 0
                    ? 'border-emerald-200 bg-emerald-50/50 hover:bg-emerald-50'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900">{n.title}</span>
                  <span className="text-xs text-slate-500 tabular-nums shrink-0">
                    {n.read === 0 ? `${t.home.unreadPrefix} · ${n.created_at}` : n.created_at}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-600">{n.body}</p>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
