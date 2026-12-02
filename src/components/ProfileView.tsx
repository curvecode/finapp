import React, { useState } from 'react';
import {
  ArrowLeft,
  Bell,
  ChevronRight,
  Copy,
  Fingerprint,
  Gift,
  Globe,
  KeyRound,
  Landmark,
  LogOut,
  RotateCcw,
  ScanFace,
  Settings,
  User,
  WifiOff,
} from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import type { FundingType } from '../types/fintech';
import { PWAInstallButton } from './PWAInstallButton';

type ProfileSection = 'menu' | 'edit' | 'linked' | 'pin' | 'invite' | 'notif' | 'settings';

export const ProfileView: React.FC = () => {
  const {
    data,
    t,
    lang,
    setLang,
    securityPin,
    simulateOffline,
    pushAlertsEnabled,
    biometricEnabled,
    biometricMethod,
    storageEngine,
    saveProfile,
    addFunding,
    updatePin,
    toggleSimulateOffline,
    togglePushAlerts,
    setBiometricPreference,
    resetPrototype,
    logout,
    showToast,
  } = useAppState();

  const [section, setSection] = useState<ProfileSection>('menu');

  const [name, setName] = useState(data.user?.name || '');
  const [email, setEmail] = useState(data.user?.email || '');
  const [phone, setPhone] = useState(data.user?.phone || '');
  const [newPin, setNewPin] = useState(securityPin);

  const [newFundingType, setNewFundingType] = useState<FundingType>('bank_account');
  const [newFundingLabel, setNewFundingLabel] = useState('');
  const [newFundingLast4, setNewFundingLast4] = useState('');

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    await saveProfile(name, email, phone);
    setSection('menu');
  };

  const handleAddAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFundingLabel.trim() || !newFundingLast4.trim()) return;
    await addFunding(newFundingType, newFundingLabel, newFundingLast4);
    setNewFundingLabel('');
    setNewFundingLast4('');
  };

  const handlePinSave = (e: React.FormEvent) => {
    e.preventDefault();
    updatePin(newPin);
  };

  const copyInvite = async () => {
    const code = data.user?.referral_code || 'ALEX-8821';
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Fallback toast confirms copy intent
    }
    showToast(t.toasts.copiedCode(code));
  };

  const fundingTypeLabel = (type: FundingType) => {
    if (type === 'bank_account') return t.auth.bankAccount;
    if (type === 'debit_card') return t.auth.debitCard;
    return t.auth.mobileWallet;
  };

  if (section === 'menu') {
    const menuItems = [
      { id: 'edit' as const, label: t.profile.editProfile, subtitle: t.profile.editProfileSub, Icon: User },
      {
        id: 'linked' as const,
        label: t.profile.linkedAccounts(data.fundingSources.length),
        subtitle: t.profile.linkedAccountsSub,
        Icon: Landmark,
      },
      { id: 'pin' as const, label: t.profile.securityPin, subtitle: t.profile.securityPinSub, Icon: KeyRound },
      {
        id: 'invite' as const,
        label: t.profile.inviteFriends,
        subtitle: t.profile.inviteFriendsSub(data.user?.referral_code || ''),
        Icon: Gift,
      },
      { id: 'notif' as const, label: t.profile.notifications, subtitle: t.profile.notificationsSub, Icon: Bell },
      {
        id: 'settings' as const,
        label: t.profile.settingsOffline,
        subtitle: t.profile.settingsOfflineSub,
        Icon: Settings,
      },
    ];

    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <header className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-slate-500">{t.profile.kicker}</p>
            <h1 className="text-xl font-bold text-slate-900">{t.profile.title}</h1>
          </div>
          <div className="flex items-center gap-1 p-1 bg-slate-200/80 rounded-xl shrink-0">
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                lang === 'en' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('vi')}
              className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                lang === 'vi' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              VI
            </button>
          </div>
        </header>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h2 className="text-base font-bold text-slate-900 truncate">{data.user?.name}</h2>
            <p className="mt-0.5 text-xs text-slate-500 truncate">
              <span>{data.user?.email}</span>
              <span aria-hidden="true"> · </span>
              <span className="font-semibold text-emerald-700">
                {data.user?.kyc_verified ? t.profile.kycVerified : t.profile.kycPending}
              </span>
            </p>
          </div>
          <div className="w-11 h-11 rounded-full bg-slate-900 text-white text-sm font-bold flex items-center justify-center shrink-0">
            {(data.user?.name || 'AM')
              .split(' ')
              .map((w) => w[0])
              .slice(0, 2)
              .join('')
              .toUpperCase()}
          </div>
        </section>

        <div className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100">
          {menuItems.map(({ id, label, subtitle, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setSection(id)}
              className="w-full min-h-[60px] px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-slate-50 transition cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900 truncate">{label}</p>
                  <p className="text-xs text-slate-500 truncate">{subtitle}</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={logout}
          className="w-full min-h-[48px] rounded-xl border border-red-200 bg-red-50 text-red-700 font-semibold text-sm flex items-center justify-center gap-2 hover:bg-red-100 transition cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>{t.profile.logOut}</span>
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <button
        type="button"
        onClick={() => setSection('menu')}
        className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{t.profile.backToProfile}</span>
      </button>

      {section === 'edit' && (
        <form onSubmit={(e) => void handleSaveProfile(e)} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <h2 className="text-lg font-bold text-slate-900">{t.profile.editProfile}</h2>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              {t.profile.fullName}
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full min-h-[46px] rounded-xl border border-slate-200 px-3.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              {t.profile.email}
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full min-h-[46px] rounded-xl border border-slate-200 px-3.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              {t.profile.phone}
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full min-h-[46px] rounded-xl border border-slate-200 px-3.5 text-sm"
            />
          </div>
          <button
            type="submit"
            className="w-full min-h-[46px] rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 cursor-pointer"
          >
            {t.common.saveChanges}
          </button>
        </form>
      )}

      {section === 'linked' && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900">{t.profile.linkedAccountsTitle}</h2>
          <div className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100">
            {data.fundingSources.map((acc) => (
              <div key={acc.id} className="px-4 py-3.5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-slate-900">{acc.label}</p>
                  <p className="text-xs text-slate-500">
                    {fundingTypeLabel(acc.type)} · •••• {acc.last4}
                    {acc.is_primary === 1 ? ` · ${t.profile.primary}` : ''}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={(e) => void handleAddAccount(e)} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3.5">
            <h3 className="text-sm font-bold text-slate-900">{t.profile.addFundingSource}</h3>
            <select
              value={newFundingType}
              onChange={(e) => setNewFundingType(e.target.value as FundingType)}
              className="w-full min-h-[46px] rounded-xl border border-slate-200 bg-white px-3 text-sm"
            >
              <option value="bank_account">{t.auth.bankAccount}</option>
              <option value="debit_card">{t.auth.debitCard}</option>
              <option value="mobile_wallet">{t.auth.mobileWallet}</option>
            </select>
            <input
              type="text"
              required
              value={newFundingLabel}
              onChange={(e) => setNewFundingLabel(e.target.value)}
              placeholder={t.profile.institutionPlaceholder}
              className="w-full min-h-[46px] rounded-xl border border-slate-200 px-3.5 text-sm"
            />
            <input
              type="text"
              required
              maxLength={4}
              value={newFundingLast4}
              onChange={(e) => setNewFundingLast4(e.target.value)}
              placeholder={t.profile.last4Placeholder}
              className="w-full min-h-[46px] rounded-xl border border-slate-200 px-3.5 text-sm font-mono tabular-nums"
            />
            <button
              type="submit"
              className="w-full min-h-[46px] rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 cursor-pointer"
            >
              {t.profile.linkFundingBtn}
            </button>
          </form>
        </div>
      )}

      {section === 'pin' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">{t.profile.biometricAuthTitle}</h2>
                <p className="text-xs text-slate-500 mt-0.5">{t.profile.biometricAuthSub}</p>
              </div>
              <input
                type="checkbox"
                aria-label={t.profile.biometricAuthTitle}
                checked={biometricEnabled}
                onChange={(e) => setBiometricPreference(e.target.checked)}
                className="w-5 h-5 accent-emerald-600 cursor-pointer shrink-0"
              />
            </div>

            <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
              <button
                type="button"
                onClick={() => setBiometricPreference(true, 'faceid')}
                className={`min-h-[42px] rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition cursor-pointer ${
                  biometricMethod === 'faceid'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <ScanFace className="w-4 h-4" />
                <span>FaceID</span>
              </button>
              <button
                type="button"
                onClick={() => setBiometricPreference(true, 'touchid')}
                className={`min-h-[42px] rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition cursor-pointer ${
                  biometricMethod === 'touchid'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Fingerprint className="w-4 h-4" />
                <span>TouchID</span>
              </button>
            </div>
          </div>

          <form onSubmit={handlePinSave} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
            <h2 className="text-lg font-bold text-slate-900">{t.profile.securityPinTitle}</h2>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.profile.pinStorageLabel}
              </label>
              <input
                type="password"
                maxLength={4}
                required
                value={newPin}
                onChange={(e) => setNewPin(e.target.value)}
                className="w-full min-h-[46px] rounded-xl border border-slate-200 px-3.5 text-base font-mono tracking-widest tabular-nums"
              />
            </div>
            <button
              type="submit"
              className="w-full min-h-[46px] rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 cursor-pointer"
            >
              {t.profile.updatePin}
            </button>
          </form>
        </div>
      )}

      {section === 'invite' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-900">{t.profile.inviteFriendsTitle}</h2>
          <p className="text-sm text-slate-600">{t.profile.inviteFriendsDesc}</p>
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 flex items-center justify-between gap-4">
            <span className="font-mono text-lg font-bold text-slate-900">
              {data.user?.referral_code}
            </span>
            <button
              type="button"
              onClick={() => void copyInvite()}
              className="min-h-[40px] px-4 rounded-xl bg-slate-900 text-white text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-slate-800 cursor-pointer whitespace-nowrap"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>{t.common.shareCode}</span>
            </button>
          </div>
        </div>
      )}

      {section === 'notif' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <h2 className="text-lg font-bold text-slate-900">{t.profile.notifPrefTitle}</h2>
          <label className="flex items-center justify-between gap-4 cursor-pointer min-h-[48px]">
            <div>
              <p className="text-sm font-semibold text-slate-900">{t.profile.pushSyncAlerts}</p>
              <p className="text-xs text-slate-500">{t.profile.pushSyncAlertsSub}</p>
            </div>
            <input
              type="checkbox"
              checked={pushAlertsEnabled}
              onChange={togglePushAlerts}
              className="w-5 h-5 accent-emerald-600 cursor-pointer"
            />
          </label>
        </div>
      )}

      {section === 'settings' && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900">{t.profile.settingsTitle}</h2>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
            <div className="flex items-start gap-3">
              <Globe className="w-5 h-5 text-slate-700 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-slate-900">{t.profile.languageLabel}</p>
                <p className="text-xs text-slate-500">{t.profile.languageSub}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`min-h-[42px] rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                  lang === 'en' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                {t.common.english}
              </button>
              <button
                type="button"
                onClick={() => setLang('vi')}
                className={`min-h-[42px] rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                  lang === 'vi' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                {t.common.vietnamese}
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-1">
            <p className="text-xs font-medium text-slate-500">{t.profile.localLedgerEngine}</p>
            <p className="text-sm font-bold text-slate-900">{storageEngine}</p>
          </div>

          <label className="rounded-2xl border border-slate-200 bg-white p-5 flex items-center justify-between gap-4 cursor-pointer">
            <div className="flex items-start gap-3">
              <WifiOff className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  {t.profile.simulateOfflineTitle}
                </p>
                <p className="text-xs text-slate-500">{t.profile.simulateOfflineSub}</p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={simulateOffline}
              onChange={toggleSimulateOffline}
              className="w-5 h-5 accent-amber-600 cursor-pointer shrink-0"
            />
          </label>

          <PWAInstallButton variant="full" />

          <button
            type="button"
            onClick={() => void resetPrototype()}
            className="w-full min-h-[48px] rounded-xl border border-red-200 bg-red-50 text-red-700 text-sm font-semibold flex items-center justify-center gap-2 hover:bg-red-100 transition cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{t.profile.resetBtn}</span>
          </button>
        </div>
      )}
    </div>
  );
};
