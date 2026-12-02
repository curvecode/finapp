import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { registerSW } from 'virtual:pwa-register';
import { dbClient } from '../services/dbClient';
import { translations, type AppLanguage, type Translations } from '../i18n/translations';
import type {
  AuthStep,
  BootstrapPayload,
  BudgetItem,
  CardItem,
  DbSnapshot,
  FundingSource,
  FundingType,
  GoalItem,
  MainTab,
  NotificationItem,
  SpendingInsight,
  TransactionRecord,
  UserProfile,
} from '../types/fintech';

const LS_KEYS = {
  SESSION: 'finflow_session_active',
  PIN: 'finflow_security_pin',
  HIDE_BALANCE: 'finflow_hide_balance',
  SIMULATE_OFFLINE: 'finflow_simulate_offline',
  OFFLINE_OUTBOX: 'finflow_offline_outbox',
  SQLITE_MIRROR: 'finflow_sqlite_mirror_v1',
  PUSH_ALERTS: 'finflow_push_alerts',
  BIOMETRIC_ENABLED: 'finflow_biometric_enabled',
  BIOMETRIC_METHOD: 'finflow_biometric_method',
  LANG: 'finflow_language',
};

export type BiometricMethod = 'faceid' | 'touchid';

interface AppDataState {
  user: UserProfile | null;
  fundingSources: FundingSource[];
  transactions: TransactionRecord[];
  cards: CardItem[];
  budgets: BudgetItem[];
  goals: GoalItem[];
  notifications: NotificationItem[];
  insights: SpendingInsight[];
}

interface AppContextValue {
  authStep: AuthStep;
  setAuthStep: React.Dispatch<React.SetStateAction<AuthStep>>;
  activeTab: MainTab;
  setActiveTab: React.Dispatch<React.SetStateAction<MainTab>>;
  isOffline: boolean;
  simulateOffline: boolean;
  hideBalance: boolean;
  pushAlertsEnabled: boolean;
  biometricEnabled: boolean;
  biometricMethod: BiometricMethod;
  lang: AppLanguage;
  t: Translations;
  securityPin: string;
  queuedCount: number;
  unreadCount: number;
  toastMessage: string;
  storageEngine: string;
  isBooting: boolean;
  data: AppDataState;
  showToast: (msg: string) => void;
  toggleSimulateOffline: () => void;
  toggleHideBalance: () => void;
  togglePushAlerts: () => void;
  setBiometricPreference: (enabled: boolean, method?: BiometricMethod) => void;
  setLang: (lang: AppLanguage) => void;
  updatePin: (newPin: string) => void;
  login: (email: string) => Promise<void>;
  register: (name: string, email: string, phone: string, pin: string) => Promise<void>;
  completeKyc: () => Promise<void>;
  addFunding: (type: FundingType, label: string, last4: string, finishAuth?: boolean) => Promise<void>;
  sendMoney: (recipient: string, amount: number, note: string, category: string) => Promise<void>;
  syncIfOnline: () => Promise<void>;
  toggleCardFreeze: (cardId: number) => Promise<void>;
  contributeToGoal: (goalId: number, amount: number) => Promise<void>;
  saveProfile: (name: string, email: string, phone: string) => Promise<void>;
  readNotification: (notificationId: number) => Promise<void>;
  markAllNotificationsRead: () => Promise<void>;
  resetPrototype: () => Promise<void>;
  logout: () => void;
}

const AppStateContext = createContext<AppContextValue | null>(null);

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authStep, setAuthStep] = useState<AuthStep>('splash');
  const [activeTab, setActiveTab] = useState<MainTab>('home');
  const [browserOnline, setBrowserOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [simulateOffline, setSimulateOffline] = useState<boolean>(
    () => localStorage.getItem(LS_KEYS.SIMULATE_OFFLINE) === 'true'
  );
  const [hideBalance, setHideBalance] = useState<boolean>(
    () => localStorage.getItem(LS_KEYS.HIDE_BALANCE) === 'true'
  );
  const [pushAlertsEnabled, setPushAlertsEnabled] = useState<boolean>(
    () => localStorage.getItem(LS_KEYS.PUSH_ALERTS) !== 'false'
  );
  const [biometricEnabled, setBiometricEnabled] = useState<boolean>(
    () => localStorage.getItem(LS_KEYS.BIOMETRIC_ENABLED) === 'true'
  );
  const [biometricMethod, setBiometricMethod] = useState<BiometricMethod>(() => {
    const stored = localStorage.getItem(LS_KEYS.BIOMETRIC_METHOD);
    return stored === 'touchid' ? 'touchid' : 'faceid';
  });
  const [lang, setLangState] = useState<AppLanguage>(() => {
    const stored = localStorage.getItem(LS_KEYS.LANG);
    return stored === 'vi' ? 'vi' : 'en';
  });
  const [securityPin, setSecurityPin] = useState<string>(
    () => localStorage.getItem(LS_KEYS.PIN) || '1234'
  );
  const t = useMemo(() => translations[lang], [lang]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((nextLang: AppLanguage) => {
    setLangState(nextLang);
    localStorage.setItem(LS_KEYS.LANG, nextLang);
  }, []);
  const [toastMessage, setToastMessage] = useState<string>('');
  const [storageEngine, setStorageEngine] = useState<string>('Initializing SQLite...');
  const [isBooting, setIsBooting] = useState<boolean>(true);
  const [data, setData] = useState<AppDataState>({
    user: null,
    fundingSources: [],
    transactions: [],
    cards: [],
    budgets: [],
    goals: [],
    notifications: [],
    insights: [],
  });

  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage('');
    }, 3200);
  }, []);

  const applyBootstrap = useCallback((payload: BootstrapPayload) => {
    setStorageEngine(payload.storageEngine);
    setData({
      user: payload.user,
      fundingSources: payload.fundingSources,
      transactions: payload.transactions,
      cards: payload.cards,
      budgets: payload.budgets,
      goals: payload.goals,
      notifications: payload.notifications,
      insights: payload.insights,
    });

    const queued = payload.transactions.filter((t) => t.sync_status === 'queued_offline');
    localStorage.setItem(LS_KEYS.OFFLINE_OUTBOX, JSON.stringify(queued));
    if (!payload.usesOpfs && payload.snapshot) {
      localStorage.setItem(LS_KEYS.SQLITE_MIRROR, JSON.stringify(payload.snapshot));
    }
  }, []);

  const isOffline = !browserOnline || simulateOffline;

  const queuedCount = useMemo(
    () => data.transactions.filter((t) => t.sync_status === 'queued_offline').length,
    [data.transactions]
  );

  const unreadCount = useMemo(
    () => data.notifications.filter((n) => n.read === 0).length,
    [data.notifications]
  );

  const syncIfOnline = useCallback(async () => {
    if (!browserOnline || simulateOffline) return;
    const res = await dbClient.call<{ syncedCount: number; state: BootstrapPayload }>(
      'syncOfflineQueue'
    );
    applyBootstrap(res.state);
    if (res.syncedCount > 0) {
      showToast(t.toasts.syncedCount(res.syncedCount));
    }
  }, [applyBootstrap, browserOnline, showToast, simulateOffline, t]);

  useEffect(() => {
    registerSW({ immediate: true });
  }, []);

  useEffect(() => {
    let active = true;

    async function boot() {
      try {
        const initInfo = await dbClient.call<{ storageEngine: string; usesOpfs: boolean }>('init');
        let payload: BootstrapPayload;

        const savedMirror = localStorage.getItem(LS_KEYS.SQLITE_MIRROR);
        if (!initInfo.usesOpfs && savedMirror) {
          try {
            const parsed = JSON.parse(savedMirror) as DbSnapshot;
            payload = await dbClient.call<BootstrapPayload>('hydrateSnapshot', { snapshot: parsed });
          } catch {
            payload = await dbClient.call<BootstrapPayload>('getBootstrapData');
          }
        } else {
          payload = await dbClient.call<BootstrapPayload>('getBootstrapData');
        }

        if (!active) return;
        applyBootstrap(payload);
        setIsBooting(false);

        window.setTimeout(() => {
          if (!active) return;
          const hasSession = localStorage.getItem(LS_KEYS.SESSION) === 'true';
          setAuthStep(hasSession ? 'authenticated' : 'onboarding');
        }, 850);
      } catch (err) {
        if (!active) return;
        setStorageEngine('SQLite Error');
        setIsBooting(false);
        showToast(err instanceof Error ? err.message : 'Failed to initialize database.');
      }
    }

    void boot();

    return () => {
      active = false;
    };
  }, [applyBootstrap, showToast]);

  useEffect(() => {
    const handleOnline = () => {
      setBrowserOnline(true);
    };
    const handleOffline = () => {
      setBrowserOnline(false);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    if (!isOffline && !isBooting && queuedCount > 0) {
      void syncIfOnline();
    }
  }, [isOffline, isBooting, queuedCount, syncIfOnline]);

  const toggleSimulateOffline = useCallback(() => {
    setSimulateOffline((prev) => {
      const next = !prev;
      localStorage.setItem(LS_KEYS.SIMULATE_OFFLINE, String(next));
      if (next) {
        showToast(t.toasts.offlineEnabled);
      }
      return next;
    });
  }, [showToast, t]);

  const toggleHideBalance = useCallback(() => {
    setHideBalance((prev) => {
      const next = !prev;
      localStorage.setItem(LS_KEYS.HIDE_BALANCE, String(next));
      return next;
    });
  }, []);

  const togglePushAlerts = useCallback(() => {
    setPushAlertsEnabled((prev) => {
      const next = !prev;
      localStorage.setItem(LS_KEYS.PUSH_ALERTS, String(next));
      showToast(next ? t.toasts.alertsEnabled : t.toasts.alertsMuted);
      return next;
    });
  }, [showToast, t]);

  const setBiometricPreference = useCallback(
    (enabled: boolean, method?: BiometricMethod) => {
      setBiometricEnabled(enabled);
      localStorage.setItem(LS_KEYS.BIOMETRIC_ENABLED, String(enabled));
      const activeMethod = method ?? biometricMethod;
      if (method) {
        setBiometricMethod(method);
        localStorage.setItem(LS_KEYS.BIOMETRIC_METHOD, method);
      }
      const label = activeMethod === 'touchid' ? 'TouchID' : 'FaceID';
      showToast(enabled ? t.toasts.biometricEnabled(label) : t.toasts.biometricDisabled);
    },
    [biometricMethod, showToast, t]
  );

  const updatePin = useCallback(
    (newPin: string) => {
      if (!/^\d{4}$/.test(newPin)) {
        showToast(t.toasts.pinLengthError);
        return;
      }
      setSecurityPin(newPin);
      localStorage.setItem(LS_KEYS.PIN, newPin);
      showToast(t.toasts.pinSaved);
    },
    [showToast, t]
  );

  const login = useCallback(
    async (email: string) => {
      const payload = await dbClient.call<BootstrapPayload>('loginUser', { email });
      applyBootstrap(payload);
      if (payload.user.kyc_verified) {
        localStorage.setItem(LS_KEYS.SESSION, 'true');
        setAuthStep('authenticated');
        setActiveTab('home');
      } else {
        setAuthStep('kyc');
      }
    },
    [applyBootstrap]
  );

  const register = useCallback(
    async (name: string, email: string, phone: string, pin: string) => {
      const validPin = /^\d{4}$/.test(pin) ? pin : '1234';
      setSecurityPin(validPin);
      localStorage.setItem(LS_KEYS.PIN, validPin);
      const payload = await dbClient.call<BootstrapPayload>('registerUser', { name, email, phone });
      applyBootstrap(payload);
      localStorage.setItem(LS_KEYS.SESSION, 'true');
      setAuthStep('authenticated');
      setActiveTab('home');
    },
    [applyBootstrap]
  );

  const completeKyc = useCallback(async () => {
    const payload = await dbClient.call<BootstrapPayload>('verifyKyc');
    applyBootstrap(payload);
    setAuthStep('link-funding');
  }, [applyBootstrap]);

  const addFunding = useCallback(
    async (type: FundingType, label: string, last4: string, finishAuth = false) => {
      const payload = await dbClient.call<BootstrapPayload>('addFundingSource', {
        type,
        label,
        last4,
      });
      applyBootstrap(payload);
      showToast(t.toasts.sourceLinked(label));
      if (finishAuth) {
        localStorage.setItem(LS_KEYS.SESSION, 'true');
        setAuthStep('authenticated');
        setActiveTab('home');
      }
    },
    [applyBootstrap, showToast, t]
  );

  const sendMoney = useCallback(
    async (recipient: string, amount: number, note: string, category: string) => {
      const payload = await dbClient.call<BootstrapPayload>('sendMoney', {
        recipient,
        amount,
        note,
        category,
        offline: isOffline,
      });
      applyBootstrap(payload);
      showToast(isOffline ? t.toasts.transferQueued : t.toasts.transferCompleted);
    },
    [applyBootstrap, isOffline, showToast, t]
  );

  const toggleCardFreeze = useCallback(
    async (cardId: number) => {
      const payload = await dbClient.call<BootstrapPayload>('toggleCardFreeze', { cardId });
      applyBootstrap(payload);
    },
    [applyBootstrap]
  );

  const contributeToGoal = useCallback(
    async (goalId: number, amount: number) => {
      const payload = await dbClient.call<BootstrapPayload>('addGoalContribution', {
        goalId,
        amount,
      });
      applyBootstrap(payload);
      showToast(t.toasts.goalAdded(amount));
    },
    [applyBootstrap, showToast, t]
  );

  const saveProfile = useCallback(
    async (name: string, email: string, phone: string) => {
      const payload = await dbClient.call<BootstrapPayload>('updateProfile', {
        name,
        email,
        phone,
      });
      applyBootstrap(payload);
      showToast(t.toasts.profileSaved);
    },
    [applyBootstrap, showToast, t]
  );

  const readNotification = useCallback(
    async (notificationId: number) => {
      const payload = await dbClient.call<BootstrapPayload>('markNotificationRead', {
        notificationId,
      });
      applyBootstrap(payload);
    },
    [applyBootstrap]
  );

  const markAllNotificationsRead = useCallback(async () => {
    const payload = await dbClient.call<BootstrapPayload>('markAllNotificationsRead');
    applyBootstrap(payload);
  }, [applyBootstrap]);

  const resetPrototype = useCallback(async () => {
    const payload = await dbClient.call<BootstrapPayload>('resetDb');
    localStorage.clear();
    applyBootstrap(payload);
    setSimulateOffline(false);
    setHideBalance(false);
    setPushAlertsEnabled(true);
    setBiometricEnabled(false);
    setBiometricMethod('faceid');
    setLangState('en');
    setSecurityPin('1234');
    setAuthStep('onboarding');
    setActiveTab('home');
    showToast(translations.en.toasts.prototypeReset);
  }, [applyBootstrap, showToast]);

  const logout = useCallback(() => {
    localStorage.removeItem(LS_KEYS.SESSION);
    setActiveTab('home');
    setAuthStep('existing-check');
  }, []);

  const value: AppContextValue = {
    authStep,
    setAuthStep,
    activeTab,
    setActiveTab,
    isOffline,
    simulateOffline,
    hideBalance,
    pushAlertsEnabled,
    biometricEnabled,
    biometricMethod,
    lang,
    t,
    securityPin,
    queuedCount,
    unreadCount,
    toastMessage,
    storageEngine,
    isBooting,
    data,
    showToast,
    toggleSimulateOffline,
    toggleHideBalance,
    togglePushAlerts,
    setBiometricPreference,
    setLang,
    updatePin,
    login,
    register,
    completeKyc,
    addFunding,
    sendMoney,
    syncIfOnline,
    toggleCardFreeze,
    contributeToGoal,
    saveProfile,
    readNotification,
    markAllNotificationsRead,
    resetPrototype,
    logout,
  };

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
};

export function useAppState(): AppContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used inside AppStateProvider');
  return ctx;
}
