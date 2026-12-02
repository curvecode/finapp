import React, { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Copy, Gift, Plus, Sparkles, TrendingUp } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { translateCategory } from '../i18n/translations';

export const SavingsRewardsView: React.FC = () => {
  const { data, t, contributeToGoal, showToast } = useAppState();
  const [branch, setBranch] = useState<'budgets' | 'rewards'>('budgets');

  const maxInsight = useMemo(
    () => Math.max(...data.insights.map((i) => i.total), 1),
    [data.insights]
  );

  const highUtilizationBudgets = useMemo(
    () => data.budgets.filter((b) => b.spent_amount / b.limit_amount >= 0.75),
    [data.budgets]
  );

  const copyReferral = async () => {
    const code = data.user?.referral_code || 'FINFLOW-2026';
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
    showToast(t.toasts.copiedCode(code));
  };

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs font-medium text-slate-500">{t.savings.kicker}</p>
        <h1 className="text-xl font-bold text-slate-900">{t.savings.title}</h1>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {data.goals.map((g) => {
          const pct = Math.min(100, Math.round((g.saved_amount / g.target_amount) * 100));
          return (
            <div
              key={g.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-bold text-slate-900">{g.title}</h2>
                <span className="text-sm font-semibold text-slate-700 tabular-nums">
                  ${g.saved_amount.toLocaleString()} / ${g.target_amount.toLocaleString()}
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-600 transition-all"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <div className="flex items-center justify-between gap-3 pt-1">
                <span className="text-xs text-slate-500 tabular-nums">
                  {t.savings.fundedPct(pct)}
                </span>
                <button
                  type="button"
                  onClick={() => void contributeToGoal(g.id, 50)}
                  className="min-h-[38px] px-3.5 rounded-xl bg-slate-900 text-white text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-slate-800 transition cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{t.savings.add50}</span>
                </button>
              </div>
            </div>
          );
        })}
      </section>

      <div className="grid grid-cols-2 gap-1 p-1 bg-slate-200/70 rounded-xl">
        <button
          type="button"
          onClick={() => setBranch('budgets')}
          className={`min-h-[42px] rounded-lg px-3 text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
            branch === 'budgets'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {t.savings.tabBudgetsInsights}
        </button>
        <button
          type="button"
          onClick={() => setBranch('rewards')}
          className={`min-h-[42px] rounded-lg px-3 text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
            branch === 'rewards'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          {t.savings.tabRewardsOffers}
        </button>
      </div>

      {branch === 'budgets' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <section className="space-y-3">
            <h2 className="text-base font-bold text-slate-900">{t.savings.monthlyBudgets}</h2>
            <div className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100">
              {data.budgets.map((b) => {
                const ratio = b.spent_amount / b.limit_amount;
                const pct = Math.min(100, Math.round(ratio * 100));
                const isHigh = ratio >= 0.75;
                return (
                  <div key={b.id} className="p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-sm">
                      <span className="font-semibold text-slate-900">
                        {translateCategory(b.category, t)}
                      </span>
                      <span className="font-medium text-slate-700 tabular-nums">
                        ${b.spent_amount.toFixed(0)} / ${b.limit_amount}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          isHigh ? 'bg-amber-500' : 'bg-slate-900'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <div className="space-y-6">
            <section className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-bold text-slate-900">{t.savings.spendingInsights}</h2>
                <span className="text-xs text-slate-500 inline-flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>{t.savings.sqliteTotals}</span>
                </span>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3.5">
                {data.insights.map((item) => (
                  <div key={item.category} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-medium text-slate-700">
                      <span>{translateCategory(item.category, t)}</span>
                      <span className="font-semibold text-slate-900 tabular-nums">
                        ${item.total.toFixed(2)}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-emerald-600"
                        style={{ width: `${Math.round((item.total / maxInsight) * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-base font-bold text-slate-900">{t.savings.budgetAlerts}</h2>
              <div
                className={`rounded-2xl border p-4 flex items-start gap-3 ${
                  highUtilizationBudgets.length > 0
                    ? 'border-amber-200 bg-amber-50 text-amber-900'
                    : 'border-emerald-200 bg-emerald-50 text-emerald-900'
                }`}
              >
                {highUtilizationBudgets.length > 0 ? (
                  <>
                    <AlertTriangle className="w-5 h-5 shrink-0 text-amber-600 mt-0.5" />
                    <div className="text-sm">
                      <p className="font-semibold">{t.savings.thresholdAlertTitle}</p>
                      <p className="mt-0.5 text-amber-800">
                        {t.savings.thresholdAlertDesc(
                          highUtilizationBudgets
                            .map((b) => translateCategory(b.category, t))
                            .join(', ')
                        )}
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600 mt-0.5" />
                    <div className="text-sm">
                      <p className="font-semibold">{t.savings.onTrackTitle}</p>
                      <p className="mt-0.5 text-emerald-800">{t.savings.onTrackDesc}</p>
                    </div>
                  </>
                )}
              </div>
            </section>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <section className="rounded-2xl bg-slate-900 text-white p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-slate-400">{t.savings.cashbackBalance}</p>
              <div className="mt-1 text-3xl font-bold tabular-nums text-white">
                ${(data.user?.cashback_points ?? 0).toFixed(2)}
              </div>
              <p className="mt-1 text-xs text-emerald-400">{t.savings.cashbackSub}</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
              <div className="flex items-center gap-2 text-slate-900">
                <Gift className="w-4 h-4 text-emerald-600" />
                <h2 className="text-base font-bold">{t.savings.referralsTitle}</h2>
              </div>
              <p className="text-sm text-slate-600">{t.savings.referralsDesc}</p>
              <div className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5">
                <span className="font-mono text-sm font-bold text-slate-900">
                  {data.user?.referral_code}
                </span>
                <button
                  type="button"
                  onClick={() => void copyReferral()}
                  className="min-h-[36px] px-3 rounded-lg bg-slate-900 text-white text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-slate-800 cursor-pointer whitespace-nowrap"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{t.common.copyCode}</span>
                </button>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
              <h2 className="text-base font-bold text-slate-900">{t.savings.partnerDealsTitle}</h2>
              <div className="divide-y divide-slate-100 text-sm">
                <div className="py-2.5 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-slate-900">Blue Bottle Coffee</p>
                    <p className="text-xs text-slate-500">{t.savings.partnerDeal1Desc}</p>
                  </div>
                  <span className="font-bold text-emerald-700 tabular-nums whitespace-nowrap">
                    {t.savings.partnerDeal1Value}
                  </span>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-slate-900">Uber & Airport Transit</p>
                    <p className="text-xs text-slate-500">{t.savings.partnerDeal2Desc}</p>
                  </div>
                  <span className="font-bold text-emerald-700 tabular-nums whitespace-nowrap">
                    {t.savings.partnerDeal2Value}
                  </span>
                </div>
              </div>
            </section>
          </div>
        </div>
      )}
    </div>
  );
};
