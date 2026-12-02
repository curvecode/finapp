import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldAlert, WifiOff } from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import { translateCategory } from '../i18n/translations';

const CONTACTS = [
  { name: 'Maya Lin', handle: '@mayalin', initials: 'ML' },
  { name: 'Liam Carter', handle: '@liamc', initials: 'LC' },
  { name: 'Sarah Jenkins', handle: '@sarahj', initials: 'SJ' },
  { name: 'Minh Nguyen', handle: '@minhn', initials: 'MN' },
];

const QUICK_AMOUNTS = [25, 50, 100, 250];
const CATEGORIES = ['Food', 'Transport', 'Utilities', 'Subscriptions'] as const;

export const SendMoneyView: React.FC = () => {
  const { data, t, isOffline, securityPin, sendMoney, setActiveTab } = useAppState();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState<string>('25');
  const [category, setCategory] = useState('Food');
  const [note, setNote] = useState('Dinner split');
  const [pinInput, setPinInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [busy, setBusy] = useState(false);

  const numericAmount = Number(amount);

  const selectRecipient = (name: string) => {
    setRecipient(name);
    setStep(2);
  };

  const confirmAndPay = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (pinInput !== securityPin) {
      setErrorMsg(t.send.invalidPin(securityPin));
      return;
    }

    setBusy(true);
    try {
      await sendMoney(recipient, numericAmount, note, category);
      setStep(1);
      setRecipient('');
      setPinInput('');
      setActiveTab('home');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Transfer failed.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <header className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-500">{t.send.stepMeta(step)}</p>
          <h1 className="text-xl font-bold text-slate-900">{t.send.title}</h1>
        </div>
        <div className="flex items-center gap-1.5">
          {[1, 2, 3].map((idx) => (
            <span
              key={idx}
              className={`h-2 rounded-full transition-all ${
                step >= idx ? 'w-6 bg-slate-900' : 'w-2 bg-slate-300'
              }`}
            />
          ))}
        </div>
      </header>

      {step === 1 && (
        <div className="space-y-5">
          <div>
            <h2 className="text-sm font-bold text-slate-900 mb-3">{t.send.selectRecipient}</h2>
            <div className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100">
              {CONTACTS.map((c) => (
                <button
                  key={c.handle}
                  type="button"
                  onClick={() => selectRecipient(c.name)}
                  className="w-full min-h-[60px] px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-slate-50 transition cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0">
                      {c.initials}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 truncate">{c.name}</p>
                      <p className="text-xs text-slate-500 truncate">{c.handle}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
            <label className="block text-xs font-semibold text-slate-700">
              {t.send.customRecipientLabel}
            </label>
            <input
              type="text"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              placeholder={t.send.customRecipientPlaceholder}
              className="w-full min-h-[46px] rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
            <button
              type="button"
              disabled={!recipient.trim()}
              onClick={() => setStep(2)}
              className="w-full min-h-[46px] rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 disabled:opacity-40 transition cursor-pointer"
            >
              {t.send.nextEnterAmount}
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-5">
          <button
            type="button"
            onClick={() => setStep(1)}
            className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.send.changeRecipient(recipient)}</span>
          </button>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-5">
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-slate-700">{t.send.enterAmount}</label>
                <span className="text-xs text-slate-500 tabular-nums">
                  {t.send.available((data.user?.balance ?? 0).toFixed(2))}
                </span>
              </div>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-bold text-slate-400">
                  $
                </span>
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full min-h-[60px] rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-4 text-2xl font-bold tabular-nums text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>

              <div className="grid grid-cols-4 gap-2 mt-3">
                {QUICK_AMOUNTS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setAmount(String(preset))}
                    className={`min-h-[40px] rounded-lg border text-xs font-semibold tabular-nums transition cursor-pointer ${
                      numericAmount === preset
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    ${preset}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {t.send.budgetCategory}
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full min-h-[46px] rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {translateCategory(cat, t)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {t.send.noteLabel}
                </label>
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full min-h-[46px] rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>
            </div>

            <button
              type="button"
              disabled={!Number.isFinite(numericAmount) || numericAmount <= 0}
              onClick={() => setStep(3)}
              className="w-full min-h-[48px] rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 disabled:opacity-40 transition cursor-pointer"
            >
              {t.send.reviewTransfer}
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <form onSubmit={(e) => void confirmAndPay(e)} className="space-y-5">
          <button
            type="button"
            onClick={() => setStep(2)}
            className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.send.editAmount}</span>
          </button>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
            <h2 className="text-sm font-bold text-slate-900">{t.send.confirmPay}</h2>
            <div className="divide-y divide-slate-100 text-sm">
              <div className="py-2.5 flex justify-between gap-4">
                <span className="text-slate-500">{t.send.recipient}</span>
                <span className="font-semibold text-slate-900">{recipient}</span>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <span className="text-slate-500">{t.send.amount}</span>
                <span className="font-bold text-slate-900 tabular-nums">
                  ${numericAmount.toFixed(2)}
                </span>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <span className="text-slate-500">{t.send.category}</span>
                <span className="font-semibold text-slate-900">
                  {translateCategory(category, t)}
                </span>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <span className="text-slate-500">{t.send.executionMode}</span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-slate-900">
                  {isOffline ? (
                    <>
                      <WifiOff className="w-3.5 h-3.5 text-amber-600" />
                      <span>{t.send.queueOfflineMode}</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{t.send.instantOnlineMode}</span>
                    </>
                  )}
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.send.enterPinLabel(securityPin)}
              </label>
              <input
                type="password"
                maxLength={4}
                required
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="••••"
                className="w-full min-h-[48px] rounded-xl border border-slate-200 bg-slate-50 px-4 text-lg font-mono tracking-widest tabular-nums text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
            </div>

            {errorMsg && (
              <div className="flex items-center gap-2 text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={busy}
              className="w-full min-h-[48px] rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 disabled:opacity-50 transition cursor-pointer"
            >
              {busy
                ? t.send.processing
                : isOffline
                  ? t.send.queueTransferOffline
                  : t.send.confirmPayNow}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
