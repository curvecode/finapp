import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  CreditCard,
  Fingerprint,
  ScanFace,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Wallet,
} from 'lucide-react';
import { useAppState, type BiometricMethod } from '../context/AppStateContext';
import type { FundingType } from '../types/fintech';

export const AuthFlow: React.FC = () => {
  const {
    authStep,
    setAuthStep,
    login,
    register,
    completeKyc,
    addFunding,
    storageEngine,
    securityPin,
    biometricEnabled,
    biometricMethod,
    setBiometricPreference,
    lang,
    setLang,
    t,
  } = useAppState();

  const onboardingSlides = [
    {
      kicker: t.auth.slide1Kicker,
      title: t.auth.slide1Title,
      description: t.auth.slide1Desc,
    },
    {
      kicker: t.auth.slide2Kicker,
      title: t.auth.slide2Title,
      description: t.auth.slide2Desc,
    },
  ];

  const [slide, setSlide] = useState(0);
  const [email, setEmail] = useState('alex@finflow.app');
  const [pin, setPin] = useState('1234');
  const [regName, setRegName] = useState('Alex Morgan');
  const [regPhone, setRegPhone] = useState('+1 (415) 890-4412');
  const [kycDocId, setKycDocId] = useState('ID-9920144');
  const [selectedFundingType, setSelectedFundingType] = useState<FundingType>('bank_account');
  const [fundingLabel, setFundingLabel] = useState('Mercury Business Checking');
  const [fundingLast4, setFundingLast4] = useState('8831');
  const [busy, setBusy] = useState(false);

  const [requirePinFallback, setRequirePinFallback] = useState<boolean>(false);
  const [biometricStatus, setBiometricStatus] = useState<
    'idle' | 'scanning' | 'verified' | 'failed'
  >('idle');
  const [enrollBiometricOnSubmit, setEnrollBiometricOnSubmit] = useState<boolean>(false);
  const [enrollMethod, setEnrollMethod] = useState<BiometricMethod>(biometricMethod);
  const [loginError, setLoginError] = useState<string>('');

  useEffect(() => {
    if (authStep === 'login') {
      const storedEnabled = localStorage.getItem('finflow_biometric_enabled') === 'true';
      setRequirePinFallback(!storedEnabled);
      setBiometricStatus('idle');
      setLoginError('');
      setEnrollMethod(biometricMethod);
    }
  }, [authStep, biometricMethod]);

  const activeBiometricLabel = biometricMethod === 'touchid' ? 'TouchID' : 'FaceID';

  const triggerBiometricAuth = async (simulateFailure = false) => {
    setLoginError('');
    setBiometricStatus('scanning');

    await new Promise((resolve) => window.setTimeout(resolve, 750));

    if (simulateFailure) {
      setBiometricStatus('failed');
      setLoginError(t.auth.biometricMismatchError(activeBiometricLabel));
      window.setTimeout(() => {
        setRequirePinFallback(true);
      }, 650);
      return;
    }

    setBiometricStatus('verified');
    setBusy(true);
    try {
      await new Promise((resolve) => window.setTimeout(resolve, 350));
      await login(email);
    } finally {
      setBusy(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    if (pin !== securityPin) {
      setLoginError(t.auth.invalidPinError(securityPin));
      return;
    }
    setBusy(true);
    try {
      if (enrollBiometricOnSubmit) {
        setBiometricPreference(true, enrollMethod);
      }
      await login(email);
    } finally {
      setBusy(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (enrollBiometricOnSubmit) {
        setBiometricPreference(true, enrollMethod);
      }
      await register(regName, email, regPhone, pin);
    } finally {
      setBusy(false);
    }
  };

  const handleKyc = async () => {
    setBusy(true);
    try {
      await completeKyc();
    } finally {
      setBusy(false);
    }
  };

  const handleLinkFunding = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setBusy(true);
    try {
      await addFunding(
        selectedFundingType,
        fundingLabel || 'Primary Source',
        fundingLast4 || '0000',
        true
      );
    } finally {
      setBusy(false);
    }
  };

  if (authStep === 'splash') {
    return (
      <div className="min-h-dvh flex flex-col items-center justify-center bg-slate-950 text-white px-6">
        <div className="w-16 h-16 rounded-2xl bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
          <span className="text-3xl font-extrabold text-slate-950 tracking-tight">F</span>
        </div>
        <h1 className="mt-5 text-2xl font-bold tracking-tight text-white">{t.common.appName}</h1>
        <p className="mt-2 text-sm text-slate-400 text-center">{storageEngine}</p>
        <div className="mt-6 w-6 h-6 rounded-full border-2 border-slate-700 border-t-emerald-400 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-slate-50 flex flex-col lg:grid lg:grid-cols-2">
      <aside className="hidden lg:flex flex-col justify-between bg-slate-950 text-white p-12">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center">
              <span className="text-xl font-extrabold text-slate-950">F</span>
            </div>
            <span className="text-xl font-bold tracking-tight">{t.common.appName}</span>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-900 rounded-lg border border-slate-800">
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold transition cursor-pointer whitespace-nowrap shrink-0 ${
                lang === 'en' ? 'bg-emerald-500 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('vi')}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold transition cursor-pointer whitespace-nowrap shrink-0 ${
                lang === 'vi' ? 'bg-emerald-500 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              VI
            </button>
          </div>
        </div>

        <div className="max-w-md space-y-6">
          <p className="text-sm font-medium text-emerald-400">{t.auth.showcaseTagline}</p>
          <h2 className="text-4xl font-bold tracking-tight leading-tight text-white">
            {t.auth.showcaseTitle}
          </h2>
          <p className="text-base text-slate-300 leading-relaxed">{t.auth.showcaseDesc}</p>
        </div>

        <div className="flex items-center gap-6 text-xs text-slate-400 border-t border-slate-800 pt-6">
          <span>{t.auth.showcaseFooter1}</span>
          <span aria-hidden="true">·</span>
          <span>{t.auth.showcaseFooter2}</span>
          <span aria-hidden="true">·</span>
          <span>{t.auth.showcaseFooter3}</span>
        </div>
      </aside>

      <main className="flex-1 flex flex-col justify-between p-6 sm:p-10 lg:p-16 max-w-lg w-full mx-auto lg:justify-center">
        {/* Compact Mobile Language Bar */}
        <div className="flex items-center justify-between gap-4 pb-4 lg:hidden">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-slate-900 flex items-center justify-center">
              <span className="text-lg font-extrabold text-emerald-400">F</span>
            </div>
            <span className="text-lg font-bold text-slate-900">{t.common.appName}</span>
          </div>
          <div className="flex items-center gap-1 p-1 bg-slate-200/80 rounded-lg">
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`min-h-[34px] px-2.5 rounded-md text-xs font-semibold transition cursor-pointer whitespace-nowrap shrink-0 ${
                lang === 'en' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('vi')}
              className={`min-h-[34px] px-2.5 rounded-md text-xs font-semibold transition cursor-pointer whitespace-nowrap shrink-0 ${
                lang === 'vi' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              VI
            </button>
          </div>
        </div>

        {authStep === 'onboarding' && (
          <div className="flex-1 lg:flex-initial flex flex-col justify-between gap-10 py-4">
            <div className="space-y-6">
              <div className="pt-2 space-y-3">
                <p className="text-xs font-semibold text-emerald-700">
                  {onboardingSlides[slide].kicker}
                </p>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900 leading-tight">
                  {onboardingSlides[slide].title}
                </h1>
                <p className="text-base text-slate-600 leading-relaxed">
                  {onboardingSlides[slide].description}
                </p>
              </div>

              <div className="flex items-center gap-2 pt-2">
                {onboardingSlides.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Slide ${idx + 1}`}
                    onClick={() => setSlide(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      slide === idx ? 'w-7 bg-slate-900' : 'w-2 bg-slate-300'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {slide < onboardingSlides.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setSlide((s) => s + 1)}
                  className="w-full min-h-[48px] rounded-xl bg-slate-900 text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-slate-800 active:scale-[0.99] transition cursor-pointer"
                >
                  <span>{t.common.continue}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setAuthStep('existing-check')}
                  className="w-full min-h-[48px] rounded-xl bg-emerald-600 text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-emerald-700 active:scale-[0.99] transition cursor-pointer"
                >
                  <span>{t.auth.getStarted}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setAuthStep('existing-check')}
                className="w-full min-h-[44px] rounded-xl text-slate-600 font-medium text-sm hover:text-slate-900 transition cursor-pointer"
              >
                {t.auth.skipIntro}
              </button>
            </div>
          </div>
        )}

        {authStep === 'existing-check' && (
          <div className="flex-1 lg:flex-initial flex flex-col justify-between gap-10 py-4">
            <div className="space-y-3 pt-4">
              <p className="text-xs font-semibold text-slate-500">{t.auth.accountAccess}</p>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                {t.auth.existingUserQuestion}
              </h1>
              <p className="text-base text-slate-600 leading-relaxed">{t.auth.existingUserDesc}</p>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => setAuthStep('login')}
                className="w-full min-h-[48px] rounded-xl bg-slate-900 text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-slate-800 transition cursor-pointer"
              >
                <span>{t.auth.yesLogin}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setAuthStep('register')}
                className="w-full min-h-[48px] rounded-xl border border-slate-200 bg-white text-slate-900 font-semibold text-sm hover:bg-slate-100 transition cursor-pointer"
              >
                {t.auth.noRegister}
              </button>
            </div>
          </div>
        )}

        {authStep === 'login' && (
          <div className="space-y-5">
            <button
              type="button"
              onClick={() => setAuthStep('existing-check')}
              className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t.common.back}</span>
            </button>

            <div className="space-y-1.5">
              <h1 className="text-2xl font-bold text-slate-900">{t.auth.loginTitle}</h1>
              <p className="text-sm text-slate-600">
                {biometricEnabled && !requirePinFallback
                  ? t.auth.loginDescBiometric(activeBiometricLabel)
                  : t.auth.loginDescDefault}
              </p>
            </div>

            {biometricEnabled && !requirePinFallback ? (
              <div className="space-y-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col items-center text-center gap-4">
                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-colors ${
                      biometricStatus === 'verified'
                        ? 'bg-emerald-100 text-emerald-700'
                        : biometricStatus === 'failed'
                          ? 'bg-red-100 text-red-700'
                          : biometricStatus === 'scanning'
                            ? 'bg-slate-900 text-emerald-400'
                            : 'bg-slate-100 text-slate-900'
                    }`}
                  >
                    {biometricMethod === 'touchid' ? (
                      <Fingerprint className="w-8 h-8" />
                    ) : (
                      <ScanFace className="w-8 h-8" />
                    )}
                  </div>

                  <div className="space-y-1">
                    <p className="text-base font-bold text-slate-900">
                      {biometricStatus === 'scanning'
                        ? t.auth.scanningBiometric(activeBiometricLabel)
                        : biometricStatus === 'verified'
                          ? t.auth.biometricConfirmed(activeBiometricLabel)
                          : biometricStatus === 'failed'
                            ? t.auth.biometricNotRecognized(activeBiometricLabel)
                            : t.auth.signInWithBiometric(activeBiometricLabel)}
                    </p>
                    <p className="text-xs text-slate-500">{t.auth.storedPrefActive(email)}</p>
                  </div>

                  {loginError && (
                    <div className="w-full flex items-center gap-2 text-left text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
                      <ShieldAlert className="w-4 h-4 shrink-0" />
                      <span>{loginError}</span>
                    </div>
                  )}

                  <div className="w-full space-y-2.5 pt-1">
                    <button
                      type="button"
                      disabled={busy || biometricStatus === 'scanning' || biometricStatus === 'verified'}
                      onClick={() => void triggerBiometricAuth(false)}
                      className="w-full min-h-[48px] rounded-xl bg-emerald-600 text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-emerald-700 disabled:opacity-60 transition cursor-pointer"
                    >
                      {biometricMethod === 'touchid' ? (
                        <Fingerprint className="w-4 h-4" />
                      ) : (
                        <ScanFace className="w-4 h-4" />
                      )}
                      <span>
                        {biometricStatus === 'scanning'
                          ? t.auth.verifying
                          : biometricStatus === 'verified'
                            ? t.auth.signingIn
                            : t.auth.authenticateWith(activeBiometricLabel)}
                      </span>
                    </button>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        disabled={busy || biometricStatus === 'scanning'}
                        onClick={() => void triggerBiometricAuth(true)}
                        className="min-h-[44px] rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                      >
                        {t.auth.simulateFailure}
                      </button>
                      <button
                        type="button"
                        disabled={busy || biometricStatus === 'scanning'}
                        onClick={() => {
                          setLoginError('');
                          setRequirePinFallback(true);
                        }}
                        className="min-h-[44px] rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-900 hover:bg-slate-50 transition cursor-pointer"
                      >
                        {t.auth.usePin}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleLogin} className="space-y-4">
                {biometricEnabled && (
                  <button
                    type="button"
                    onClick={() => {
                      setLoginError('');
                      setBiometricStatus('idle');
                      setRequirePinFallback(false);
                    }}
                    className="w-full min-h-[44px] rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-800 text-xs font-semibold flex items-center justify-center gap-2 hover:bg-emerald-100 transition cursor-pointer"
                  >
                    {biometricMethod === 'touchid' ? (
                      <Fingerprint className="w-4 h-4" />
                    ) : (
                      <ScanFace className="w-4 h-4" />
                    )}
                    <span>{t.auth.useBiometricInstead(activeBiometricLabel)}</span>
                  </button>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {t.auth.emailAddress}
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full min-h-[46px] rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {t.auth.pinLoginLabel(securityPin)}
                  </label>
                  <input
                    type="password"
                    maxLength={4}
                    required
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    className="w-full min-h-[46px] rounded-xl border border-slate-200 bg-white px-3.5 text-sm font-mono tabular-nums text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                </div>

                {!biometricEnabled && (
                  <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-3">
                    <label className="flex items-center justify-between gap-3 cursor-pointer">
                      <span className="text-xs font-semibold text-slate-800">
                        {t.auth.enableBiometricFuture}
                      </span>
                      <input
                        type="checkbox"
                        checked={enrollBiometricOnSubmit}
                        onChange={(e) => setEnrollBiometricOnSubmit(e.target.checked)}
                        className="w-4 h-4 accent-emerald-600 cursor-pointer shrink-0"
                      />
                    </label>
                    {enrollBiometricOnSubmit && (
                      <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-lg">
                        <button
                          type="button"
                          onClick={() => setEnrollMethod('faceid')}
                          className={`min-h-[36px] rounded-md text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer ${
                            enrollMethod === 'faceid'
                              ? 'bg-white text-slate-900 shadow-sm'
                              : 'text-slate-600'
                          }`}
                        >
                          <ScanFace className="w-3.5 h-3.5" />
                          <span>FaceID</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setEnrollMethod('touchid')}
                          className={`min-h-[36px] rounded-md text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer ${
                            enrollMethod === 'touchid'
                              ? 'bg-white text-slate-900 shadow-sm'
                              : 'text-slate-600'
                          }`}
                        >
                          <Fingerprint className="w-3.5 h-3.5" />
                          <span>TouchID</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {loginError && (
                  <div className="flex items-center gap-2 text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
                    <ShieldAlert className="w-4 h-4 shrink-0" />
                    <span>{loginError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={busy}
                  className="w-full min-h-[48px] rounded-xl bg-slate-900 text-white font-semibold text-sm hover:bg-slate-800 disabled:opacity-60 transition cursor-pointer"
                >
                  {busy ? t.auth.signingIn : t.auth.continueToKyc}
                </button>
              </form>
            )}
          </div>
        )}

        {authStep === 'register' && (
          <form onSubmit={handleRegister} className="space-y-5">
            <button
              type="button"
              onClick={() => setAuthStep('existing-check')}
              className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t.common.back}</span>
            </button>

            <div className="space-y-1.5">
              <h1 className="text-2xl font-bold text-slate-900">{t.auth.createAccount}</h1>
              <p className="text-sm text-slate-600">{t.auth.createAccountDesc}</p>
            </div>

            <div className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {t.auth.fullNameLabel}
                </label>
                <input
                  type="text"
                  required
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  className="w-full min-h-[46px] rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {t.auth.emailLabel}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full min-h-[46px] rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {t.auth.phoneLabel}
                </label>
                <input
                  type="tel"
                  required
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  className="w-full min-h-[46px] rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {t.auth.setPinLabel}
                </label>
                <input
                  type="password"
                  maxLength={4}
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  className="w-full min-h-[46px] rounded-xl border border-slate-200 bg-white px-3.5 text-sm font-mono tabular-nums text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-3.5 space-y-3">
                <label className="flex items-center justify-between gap-3 cursor-pointer">
                  <span className="text-xs font-semibold text-slate-800">
                    {t.auth.enableBiometricSignup}
                  </span>
                  <input
                    type="checkbox"
                    checked={enrollBiometricOnSubmit}
                    onChange={(e) => setEnrollBiometricOnSubmit(e.target.checked)}
                    className="w-4 h-4 accent-emerald-600 cursor-pointer shrink-0"
                  />
                </label>
                {enrollBiometricOnSubmit && (
                  <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-lg">
                    <button
                      type="button"
                      onClick={() => setEnrollMethod('faceid')}
                      className={`min-h-[36px] rounded-md text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer ${
                        enrollMethod === 'faceid'
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600'
                      }`}
                    >
                      <ScanFace className="w-3.5 h-3.5" />
                      <span>FaceID</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setEnrollMethod('touchid')}
                      className={`min-h-[36px] rounded-md text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer ${
                        enrollMethod === 'touchid'
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600'
                      }`}
                    >
                      <Fingerprint className="w-3.5 h-3.5" />
                      <span>TouchID</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            <button
              type="submit"
              disabled={busy}
              className="w-full min-h-[48px] rounded-xl bg-emerald-600 text-white font-semibold text-sm hover:bg-emerald-700 disabled:opacity-60 transition cursor-pointer"
            >
              {busy ? t.auth.creatingWallet : t.auth.registerOpenHome}
            </button>
          </form>
        )}

        {authStep === 'kyc' && (
          <div className="space-y-6">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-slate-500">{t.auth.kycStep}</p>
              <h1 className="text-2xl font-bold text-slate-900">{t.auth.kycTitle}</h1>
              <p className="text-sm text-slate-600">{t.auth.kycDesc}</p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {t.auth.kycDocLabel}
                </label>
                <input
                  type="text"
                  value={kycDocId}
                  onChange={(e) => setKycDocId(e.target.value)}
                  className="w-full min-h-[46px] rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-sm font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>
              <div className="flex items-center gap-2.5 text-sm font-medium text-emerald-700 pt-1">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{t.auth.kycReady}</span>
              </div>
            </div>

            <button
              type="button"
              disabled={busy}
              onClick={() => void handleKyc()}
              className="w-full min-h-[48px] rounded-xl bg-slate-900 text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-slate-800 disabled:opacity-60 transition cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{busy ? t.auth.verifying : t.auth.verifyContinue}</span>
            </button>
          </div>
        )}

        {authStep === 'link-funding' && (
          <form onSubmit={(e) => void handleLinkFunding(e)} className="space-y-5">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-slate-500">{t.auth.fundingStep}</p>
              <h1 className="text-2xl font-bold text-slate-900">{t.auth.fundingTitle}</h1>
              <p className="text-sm text-slate-600">{t.auth.fundingDesc}</p>
            </div>

            <div className="grid grid-cols-3 gap-2 p-1 bg-slate-200/70 rounded-xl">
              {(
                [
                  { id: 'bank_account', label: t.auth.bankAccount, defaultName: 'Mercury Checking', Icon: Building2 },
                  { id: 'debit_card', label: t.auth.debitCard, defaultName: 'Mastercard Debit', Icon: CreditCard },
                  { id: 'mobile_wallet', label: t.auth.mobileWallet, defaultName: 'Apple Pay Wallet', Icon: Smartphone },
                ] as const
              ).map(({ id, label, defaultName, Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setSelectedFundingType(id);
                    setFundingLabel(defaultName);
                  }}
                  className={`min-h-[44px] rounded-lg px-2 py-2 text-xs font-semibold flex flex-col items-center justify-center gap-1 transition cursor-pointer whitespace-nowrap ${
                    selectedFundingType === id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate max-w-full">{label}</span>
                </button>
              ))}
            </div>

            <div className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {t.auth.institutionLabel}
                </label>
                <input
                  type="text"
                  required
                  value={fundingLabel}
                  onChange={(e) => setFundingLabel(e.target.value)}
                  className="w-full min-h-[46px] rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {t.auth.last4Label}
                </label>
                <input
                  type="text"
                  maxLength={4}
                  required
                  value={fundingLast4}
                  onChange={(e) => setFundingLast4(e.target.value)}
                  className="w-full min-h-[46px] rounded-xl border border-slate-200 bg-white px-3.5 text-sm font-mono tabular-nums text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>
            </div>

            <div className="space-y-2.5 pt-1">
              <button
                type="submit"
                disabled={busy}
                className="w-full min-h-[48px] rounded-xl bg-emerald-600 text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-emerald-700 disabled:opacity-60 transition cursor-pointer"
              >
                <Wallet className="w-4 h-4" />
                <span>{busy ? t.auth.linking : t.auth.linkGoHome}</span>
              </button>
              <button
                type="button"
                onClick={() => void handleLinkFunding()}
                className="w-full min-h-[44px] rounded-xl text-sm font-medium text-slate-600 hover:text-slate-900 transition cursor-pointer"
              >
                {t.auth.skipForNow}
              </button>
            </div>
          </form>
        )}
      </main>
    </div>
  );
};
