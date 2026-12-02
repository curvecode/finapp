export type AppLanguage = 'en' | 'vi';

export interface Translations {
  common: {
    appName: string;
    back: string;
    continue: string;
    skip: string;
    saveChanges: string;
    copyCode: string;
    shareCode: string;
    close: string;
    gotIt: string;
    language: string;
    english: string;
    vietnamese: string;
    onlineSynced: string;
    offlineActive: string;
    offlineBanner: (queued: number) => string;
    pendingSyncBanner: (queued: number) => string;
    categoryFood: string;
    categoryTransport: string;
    categoryUtilities: string;
    categorySubscriptions: string;
    categoryIncome: string;
    categoryCashback: string;
    categorySavings: string;
    categoryTransfers: string;
  };
  nav: {
    home: string;
    send: string;
    savings: string;
    profile: string;
  };
  pwa: {
    installApp: string;
    installIOS: string;
    iosTitle: string;
    iosStep1Prefix: string;
    iosStep1Bold: string;
    iosStep1Suffix: string;
    iosStep2Prefix: string;
    iosStep2Bold: string;
    iosStep3Prefix: string;
    iosStep3Bold: string;
    iosStep3Suffix: string;
  };
  auth: {
    showcaseTagline: string;
    showcaseTitle: string;
    showcaseDesc: string;
    showcaseFooter1: string;
    showcaseFooter2: string;
    showcaseFooter3: string;
    slide1Kicker: string;
    slide1Title: string;
    slide1Desc: string;
    slide2Kicker: string;
    slide2Title: string;
    slide2Desc: string;
    getStarted: string;
    skipIntro: string;
    accountAccess: string;
    existingUserQuestion: string;
    existingUserDesc: string;
    yesLogin: string;
    noRegister: string;
    loginTitle: string;
    loginDescDefault: string;
    loginDescBiometric: (method: string) => string;
    scanningBiometric: (method: string) => string;
    biometricConfirmed: (method: string) => string;
    biometricNotRecognized: (method: string) => string;
    signInWithBiometric: (method: string) => string;
    storedPrefActive: (email: string) => string;
    authenticateWith: (method: string) => string;
    verifying: string;
    signingIn: string;
    simulateFailure: string;
    usePin: string;
    useBiometricInstead: (method: string) => string;
    emailAddress: string;
    emailLabel: string;
    phoneLabel: string;
    fullNameLabel: string;
    pinLoginLabel: (pin: string) => string;
    enableBiometricFuture: string;
    enableBiometricSignup: string;
    continueToKyc: string;
    createAccount: string;
    createAccountDesc: string;
    setPinLabel: string;
    creatingWallet: string;
    registerOpenHome: string;
    kycStep: string;
    kycTitle: string;
    kycDesc: string;
    kycDocLabel: string;
    kycReady: string;
    verifyContinue: string;
    fundingStep: string;
    fundingTitle: string;
    fundingDesc: string;
    bankAccount: string;
    debitCard: string;
    mobileWallet: string;
    institutionLabel: string;
    last4Label: string;
    linking: string;
    linkGoHome: string;
    skipForNow: string;
    biometricMismatchError: (method: string) => string;
    invalidPinError: (pin: string) => string;
  };
  home: {
    welcomeBack: string;
    openNotifications: string;
    totalBalance: string;
    show: string;
    hide: string;
    balanceMeta: (count: number, cashback: string) => string;
    sendMoney: string;
    savingsGoals: string;
    activeCards: string;
    manageCards: string;
    frozen: string;
    active: string;
    freeze: string;
    unfreeze: string;
    freezeCard: string;
    unfreezeCard: string;
    tabOverview: string;
    tabCards: string;
    tabActivity: string;
    tabAlerts: (count: number) => string;
    recentActivity: string;
    seeAllTransactions: string;
    queuedOffline: string;
    filterAll: string;
    filterDeposits: string;
    filterTransfers: string;
    filterBills: string;
    filterStatements: string;
    monthlyStatements: string;
    monthlyStatementsDesc: string;
    downloadCsv: string;
    noTransactions: string;
    offlineQueueTag: string;
    notificationsTitle: string;
    markAllRead: string;
    unreadPrefix: string;
  };
  send: {
    stepMeta: (step: number) => string;
    title: string;
    selectRecipient: string;
    customRecipientLabel: string;
    customRecipientPlaceholder: string;
    nextEnterAmount: string;
    changeRecipient: (recipient: string) => string;
    enterAmount: string;
    available: (balance: string) => string;
    budgetCategory: string;
    noteLabel: string;
    reviewTransfer: string;
    editAmount: string;
    confirmPay: string;
    recipient: string;
    amount: string;
    category: string;
    executionMode: string;
    queueOfflineMode: string;
    instantOnlineMode: string;
    enterPinLabel: (pin: string) => string;
    invalidPin: (pin: string) => string;
    processing: string;
    queueTransferOffline: string;
    confirmPayNow: string;
  };
  savings: {
    kicker: string;
    title: string;
    fundedPct: (pct: number) => string;
    add50: string;
    tabBudgetsInsights: string;
    tabRewardsOffers: string;
    monthlyBudgets: string;
    spendingInsights: string;
    sqliteTotals: string;
    budgetAlerts: string;
    thresholdAlertTitle: string;
    thresholdAlertDesc: (cats: string) => string;
    onTrackTitle: string;
    onTrackDesc: string;
    cashbackBalance: string;
    cashbackSub: string;
    referralsTitle: string;
    referralsDesc: string;
    partnerDealsTitle: string;
    partnerDeal1Desc: string;
    partnerDeal1Value: string;
    partnerDeal2Desc: string;
    partnerDeal2Value: string;
  };
  profile: {
    kicker: string;
    title: string;
    kycVerified: string;
    kycPending: string;
    editProfile: string;
    editProfileSub: string;
    linkedAccounts: (count: number) => string;
    linkedAccountsSub: string;
    securityPin: string;
    securityPinSub: string;
    inviteFriends: string;
    inviteFriendsSub: (code: string) => string;
    notifications: string;
    notificationsSub: string;
    settingsOffline: string;
    settingsOfflineSub: string;
    logOut: string;
    backToProfile: string;
    fullName: string;
    email: string;
    phone: string;
    linkedAccountsTitle: string;
    primary: string;
    addFundingSource: string;
    institutionPlaceholder: string;
    last4Placeholder: string;
    linkFundingBtn: string;
    biometricAuthTitle: string;
    biometricAuthSub: string;
    securityPinTitle: string;
    pinStorageLabel: string;
    updatePin: string;
    inviteFriendsTitle: string;
    inviteFriendsDesc: string;
    notifPrefTitle: string;
    pushSyncAlerts: string;
    pushSyncAlertsSub: string;
    settingsTitle: string;
    localLedgerEngine: string;
    simulateOfflineTitle: string;
    simulateOfflineSub: string;
    languageLabel: string;
    languageSub: string;
    resetBtn: string;
  };
  toasts: {
    syncedCount: (count: number) => string;
    offlineEnabled: string;
    alertsEnabled: string;
    alertsMuted: string;
    biometricEnabled: (method: string) => string;
    biometricDisabled: string;
    pinLengthError: string;
    pinSaved: string;
    sourceLinked: (label: string) => string;
    transferQueued: string;
    transferCompleted: string;
    goalAdded: (amount: number) => string;
    profileSaved: string;
    prototypeReset: string;
    statementExported: string;
    copiedCode: (code: string) => string;
  };
}

export const translations: Record<AppLanguage, Translations> = {
  en: {
    common: {
      appName: 'FinFlow',
      back: 'Back',
      continue: 'Continue',
      skip: 'Skip',
      saveChanges: 'Save Changes',
      copyCode: 'Copy Code',
      shareCode: 'Share Code',
      close: 'Close',
      gotIt: 'Got it',
      language: 'Language',
      english: 'English',
      vietnamese: 'Tiếng Việt',
      onlineSynced: 'Online · SQLite synced',
      offlineActive: 'Offline mode active',
      offlineBanner: (queued) => `Offline Mode · Reads from SQLite · ${queued} queued`,
      pendingSyncBanner: (queued) => `${queued} pending transaction(s) — Tap to sync now`,
      categoryFood: 'Food',
      categoryTransport: 'Transport',
      categoryUtilities: 'Utilities',
      categorySubscriptions: 'Subscriptions',
      categoryIncome: 'Income',
      categoryCashback: 'Cashback',
      categorySavings: 'Savings',
      categoryTransfers: 'Transfers',
    },
    nav: {
      home: 'Home',
      send: 'Send',
      savings: 'Savings',
      profile: 'Profile',
    },
    pwa: {
      installApp: 'Install App',
      installIOS: 'Install on iOS',
      iosTitle: 'Install on iPhone or iPad',
      iosStep1Prefix: 'Tap the ',
      iosStep1Bold: 'Share',
      iosStep1Suffix: ' icon in the Safari toolbar.',
      iosStep2Prefix: 'Scroll down and tap ',
      iosStep2Bold: 'Add to Home Screen',
      iosStep3Prefix: 'Confirm ',
      iosStep3Bold: 'Add',
      iosStep3Suffix: ' to launch FinFlow offline.',
    },
    auth: {
      showcaseTagline: 'Mobile Wallet · Offline Ledger · Real-Time Insights',
      showcaseTitle: 'Everyday money movement, resilient offline or online.',
      showcaseDesc:
        'Built with an isolated SQLite Web Worker ledger so transfers queue safely without connectivity and reconcile automatically once reconnected.',
      showcaseFooter1: '256-bit Local PIN Lock',
      showcaseFooter2: 'SQLite WASM Ledger',
      showcaseFooter3: 'Installable PWA',
      slide1Kicker: 'Offline-first ledger',
      slide1Title: 'Banking that stays ready anywhere',
      slide1Desc:
        'Balances, card controls, and queued transfers run on a local SQLite WASM database inside a dedicated Web Worker.',
      slide2Kicker: 'Clarity & rewards',
      slide2Title: 'Track budgets and earn instant cashback',
      slide2Desc:
        'Review real-time SQL spending breakdowns, allocate savings goals, and unlock partner offers in one place.',
      getStarted: 'Get Started',
      skipIntro: 'Skip introduction',
      accountAccess: 'Account access',
      existingUserQuestion: 'Existing user?',
      existingUserDesc:
        'Returning members complete identity verification and link a funding source. New members register directly to the home wallet.',
      yesLogin: 'Yes, Log In',
      noRegister: 'No, Register New Account',
      loginTitle: 'Log In',
      loginDescDefault: 'Existing users verify identity (KYC) and link a funding source next.',
      loginDescBiometric: (method) =>
        `Biometric preference found in localStorage · Verify with ${method} or fall back to PIN.`,
      scanningBiometric: (method) => `Scanning ${method}...`,
      biometricConfirmed: (method) => `${method} Confirmed`,
      biometricNotRecognized: (method) => `${method} Not Recognized`,
      signInWithBiometric: (method) => `Sign in with ${method}`,
      storedPrefActive: (email) => `Account: ${email} · Stored preference active`,
      authenticateWith: (method) => `Authenticate with ${method}`,
      verifying: 'Verifying...',
      signingIn: 'Signing in...',
      simulateFailure: 'Simulate Failure',
      usePin: 'Use 4-Digit PIN',
      useBiometricInstead: (method) => `Use ${method} instead`,
      emailAddress: 'Email Address',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      fullNameLabel: 'Full Name',
      pinLoginLabel: (pin) => `4-Digit PIN (default ${pin})`,
      enableBiometricFuture: 'Enable FaceID / TouchID for future sign-ins',
      enableBiometricSignup: 'Enable FaceID / TouchID sign-in',
      continueToKyc: 'Continue to KYC Verification',
      createAccount: 'Create Account',
      createAccountDesc: 'Set up your local wallet profile to enter the home dashboard.',
      setPinLabel: 'Set 4-Digit Transfer PIN',
      creatingWallet: 'Creating Wallet...',
      registerOpenHome: 'Register & Open Home',
      kycStep: 'Step 1 of 2 · Identity check',
      kycTitle: 'Verify Identity (KYC)',
      kycDesc: 'Confirm your government ID to unlock outbound transfers and linked accounts.',
      kycDocLabel: 'National ID / Passport Number',
      kycReady: 'Selfie liveness & document match ready',
      verifyContinue: 'Verify & Continue',
      fundingStep: 'Step 2 of 2 · Funding source',
      fundingTitle: 'Link Funding Source',
      fundingDesc: 'Connect a bank account, debit card, or mobile wallet to fund your balance.',
      bankAccount: 'Bank Account',
      debitCard: 'Debit Card',
      mobileWallet: 'Mobile Wallet',
      institutionLabel: 'Institution or Wallet Name',
      last4Label: 'Last 4 Digits',
      linking: 'Linking...',
      linkGoHome: 'Link & Go to Home',
      skipForNow: 'Skip for now',
      biometricMismatchError: (method) =>
        `${method} did not recognize a match. Please verify with your 4-digit PIN.`,
      invalidPinError: (pin) => `Invalid 4-digit PIN (current PIN: ${pin})`,
    },
    home: {
      welcomeBack: 'Welcome back',
      openNotifications: 'Open notifications',
      totalBalance: 'Total Wallet Balance',
      show: 'Show',
      hide: 'Hide',
      balanceMeta: (count, cashback) =>
        `${count} linked funding sources · Cashback earned $${cashback}`,
      sendMoney: 'Send Money',
      savingsGoals: 'Savings & Goals',
      activeCards: 'Active Cards',
      manageCards: 'Manage cards',
      frozen: 'Frozen',
      active: 'Active',
      freeze: 'Freeze',
      unfreeze: 'Unfreeze',
      freezeCard: 'Freeze Card',
      unfreezeCard: 'Unfreeze Card',
      tabOverview: 'Overview',
      tabCards: 'Cards',
      tabActivity: 'Activity',
      tabAlerts: (count) => `Alerts (${count})`,
      recentActivity: 'Recent Activity',
      seeAllTransactions: 'See all transactions',
      queuedOffline: 'Queued offline',
      filterAll: 'All',
      filterDeposits: 'Deposits',
      filterTransfers: 'Transfers',
      filterBills: 'Bills',
      filterStatements: 'Statements',
      monthlyStatements: 'Monthly Ledger Statements',
      monthlyStatementsDesc: 'Export all SQLite ledger entries directly to CSV, even while offline.',
      downloadCsv: 'Download CSV Statement',
      noTransactions: 'No transactions found for this filter.',
      offlineQueueTag: 'Offline queue',
      notificationsTitle: 'Notifications',
      markAllRead: 'Mark all read',
      unreadPrefix: 'Unread',
    },
    send: {
      stepMeta: (step) => `Transfer flow · Step ${step} of 3`,
      title: 'Send Money',
      selectRecipient: '1. Select Recipient',
      customRecipientLabel: 'Or enter a custom recipient',
      customRecipientPlaceholder: 'Name, @handle, or phone number',
      nextEnterAmount: 'Next: Enter Amount',
      changeRecipient: (recipient) => `Change recipient (${recipient})`,
      enterAmount: '2. Enter Amount',
      available: (balance) => `Available: $${balance}`,
      budgetCategory: 'Budget Category',
      noteLabel: 'Note',
      reviewTransfer: 'Review Transfer',
      editAmount: 'Edit amount',
      confirmPay: '3. Confirm & Pay',
      recipient: 'Recipient',
      amount: 'Amount',
      category: 'Category',
      executionMode: 'Execution Mode',
      queueOfflineMode: 'Queue Offline (Sync on reconnect)',
      instantOnlineMode: 'Instant Online Settlement',
      enterPinLabel: (pin) => `Enter 4-Digit Security PIN (default: ${pin})`,
      invalidPin: (pin) => `Invalid security PIN (current PIN: ${pin})`,
      processing: 'Processing...',
      queueTransferOffline: 'Queue Transfer Offline',
      confirmPayNow: 'Confirm & Pay Now',
    },
    savings: {
      kicker: 'Goals, analytics & partner perks',
      title: 'Savings & Goals',
      fundedPct: (pct) => `${pct}% funded`,
      add50: 'Add $50',
      tabBudgetsInsights: 'Budgets & Insights',
      tabRewardsOffers: 'Rewards & Offers',
      monthlyBudgets: 'Monthly Budgets',
      spendingInsights: 'Spending Insights',
      sqliteTotals: 'SQLite category totals',
      budgetAlerts: 'Budget Alerts',
      thresholdAlertTitle: 'Threshold Alert',
      thresholdAlertDesc: (cats) => `${cats} exceeded 75% of monthly budget.`,
      onTrackTitle: 'All Budgets On Track',
      onTrackDesc: 'Every spending category is currently below the 75% alert threshold.',
      cashbackBalance: 'Cashback Balance',
      cashbackSub: '1% automatic cashback earned on every completed transfer',
      referralsTitle: 'Referrals',
      referralsDesc:
        'Share your invite code to earn $15 cashback when a friend completes their first transfer.',
      partnerDealsTitle: 'Partner Deals',
      partnerDeal1Desc: 'In-store & mobile orders',
      partnerDeal1Value: '5% back',
      partnerDeal2Desc: 'Auto-applied on FinFlow cards',
      partnerDeal2Value: '10% off',
    },
    profile: {
      kicker: 'Account & preferences',
      title: 'Profile',
      kycVerified: 'KYC Verified',
      kycPending: 'KYC Pending',
      editProfile: 'Edit Profile',
      editProfileSub: 'Name, email & phone',
      linkedAccounts: (count) => `Linked Accounts (${count})`,
      linkedAccountsSub: 'Bank accounts, debit cards, mobile wallets',
      securityPin: 'Security & PIN',
      securityPinSub: 'Manage biometrics & 4-digit PIN',
      inviteFriends: 'Invite Friends',
      inviteFriendsSub: (code) => `Code ${code}`,
      notifications: 'Notifications',
      notificationsSub: 'Alert & offline sync preferences',
      settingsOffline: 'Settings & Offline Mode',
      settingsOfflineSub: 'Language, SQLite storage, offline & PWA install',
      logOut: 'Log Out',
      backToProfile: 'Back to Profile',
      fullName: 'Full Name',
      email: 'Email',
      phone: 'Phone',
      linkedAccountsTitle: 'Linked Accounts',
      primary: 'Primary',
      addFundingSource: 'Add Funding Source',
      institutionPlaceholder: 'Institution or Wallet Name',
      last4Placeholder: 'Last 4 digits',
      linkFundingBtn: 'Link Funding Source',
      biometricAuthTitle: 'Biometric Authentication',
      biometricAuthSub: 'Checked in localStorage before requiring PIN on sign-in',
      securityPinTitle: 'Security & PIN',
      pinStorageLabel: '4-Digit Transfer PIN (persisted in localStorage)',
      updatePin: 'Update PIN',
      inviteFriendsTitle: 'Invite Friends',
      inviteFriendsDesc:
        'Earn $15 cashback for every friend who activates their FinFlow wallet with your code.',
      notifPrefTitle: 'Notification Preferences',
      pushSyncAlerts: 'Push & Offline Sync Alerts',
      pushSyncAlertsSub: 'Notify when queued offline transfers reconcile',
      settingsTitle: 'Settings & Offline Mode',
      localLedgerEngine: 'Local Ledger Engine',
      simulateOfflineTitle: 'Simulate Offline Mode',
      simulateOfflineSub: 'Queue new transfers in SQLite without disabling device network',
      languageLabel: 'Display Language',
      languageSub: 'Switch between English and Vietnamese',
      resetBtn: 'Reset SQLite & LocalStorage',
    },
    toasts: {
      syncedCount: (count) => `Synced ${count} offline transaction(s).`,
      offlineEnabled: 'Offline Mode enabled. Transfers will queue in SQLite.',
      alertsEnabled: 'Alert notifications enabled.',
      alertsMuted: 'Alert notifications muted.',
      biometricEnabled: (method) => `${method} sign-in enabled.`,
      biometricDisabled: 'Biometric sign-in disabled.',
      pinLengthError: 'PIN must be 4 digits.',
      pinSaved: 'Security PIN saved to localStorage.',
      sourceLinked: (label) => `${label} linked.`,
      transferQueued: 'Saved offline. Will sync automatically.',
      transferCompleted: 'Transfer completed.',
      goalAdded: (amount) => `Added $${amount} to savings goal.`,
      profileSaved: 'Profile saved to SQLite.',
      prototypeReset: 'SQLite ledger & localStorage reset.',
      statementExported: 'Statement CSV exported from SQLite.',
      copiedCode: (code) => `Copied code ${code}`,
    },
  },
  vi: {
    common: {
      appName: 'FinFlow',
      back: 'Quay lại',
      continue: 'Tiếp tục',
      skip: 'Bỏ qua',
      saveChanges: 'Lưu thay đổi',
      copyCode: 'Sao chép mã',
      shareCode: 'Chia sẻ mã',
      close: 'Đóng',
      gotIt: 'Đã hiểu',
      language: 'Ngôn ngữ',
      english: 'English',
      vietnamese: 'Tiếng Việt',
      onlineSynced: 'Trực tuyến · SQLite đã đồng bộ',
      offlineActive: 'Đang bật chế độ ngoại tuyến',
      offlineBanner: (queued) => `Ngoại tuyến · Đọc từ SQLite · ${queued} đang chờ`,
      pendingSyncBanner: (queued) => `${queued} giao dịch đang chờ — Chạm để đồng bộ ngay`,
      categoryFood: 'Ăn uống',
      categoryTransport: 'Di chuyển',
      categoryUtilities: 'Hóa đơn tiện ích',
      categorySubscriptions: 'Gói đăng ký',
      categoryIncome: 'Thu nhập',
      categoryCashback: 'Hoàn tiền',
      categorySavings: 'Tiết kiệm',
      categoryTransfers: 'Chuyển khoản',
    },
    nav: {
      home: 'Trang chủ',
      send: 'Chuyển tiền',
      savings: 'Tiết kiệm',
      profile: 'Cá nhân',
    },
    pwa: {
      installApp: 'Cài đặt ứng dụng',
      installIOS: 'Cài trên iOS',
      iosTitle: 'Cài đặt trên iPhone hoặc iPad',
      iosStep1Prefix: 'Chạm vào biểu tượng ',
      iosStep1Bold: 'Chia sẻ',
      iosStep1Suffix: ' trên thanh công cụ Safari.',
      iosStep2Prefix: 'Cuộn xuống và chọn ',
      iosStep2Bold: 'Thêm vào Màn hình chính',
      iosStep3Prefix: 'Xác nhận ',
      iosStep3Bold: 'Thêm',
      iosStep3Suffix: ' để mở FinFlow ngoại tuyến.',
    },
    auth: {
      showcaseTagline: 'Ví di động · Sổ cái ngoại tuyến · Thống kê tức thì',
      showcaseTitle: 'Giao dịch mỗi ngày, bền bỉ cả khi ngoại tuyến.',
      showcaseDesc:
        'Vận hành trên sổ cái SQLite WASM trong Web Worker riêng biệt giúp lưu hàng đợi giao dịch an toàn khi mất mạng và tự động đồng bộ khi có kết nối lại.',
      showcaseFooter1: 'Khóa mã PIN cục bộ 256-bit',
      showcaseFooter2: 'Sổ cái SQLite WASM',
      showcaseFooter3: 'Ứng dụng PWA cài đặt được',
      slide1Kicker: 'Sổ cái ưu tiên ngoại tuyến',
      slide1Title: 'Ngân hàng luôn sẵn sàng mọi lúc',
      slide1Desc:
        'Số dư, quản lý thẻ và hàng đợi chuyển tiền chạy trực tiếp trên SQLite WASM cục bộ trong Web Worker.',
      slide2Kicker: 'Minh bạch & ưu đãi',
      slide2Title: 'Kiểm soát ngân sách và nhận hoàn tiền ngay',
      slide2Desc:
        'Theo dõi phân tích chi tiêu bằng SQL theo thời gian thực, tích lũy mục tiêu và mở khóa ưu đãi đối tác.',
      getStarted: 'Bắt đầu ngay',
      skipIntro: 'Bỏ qua giới thiệu',
      accountAccess: 'Truy cập tài khoản',
      existingUserQuestion: 'Bạn đã có tài khoản?',
      existingUserDesc:
        'Người dùng cũ sẽ xác minh danh tính (KYC) và liên kết nguồn tiền. Người dùng mới đăng ký vào thẳng màn hình chính.',
      yesLogin: 'Có, Đăng nhập',
      noRegister: 'Chưa, Đăng ký tài khoản mới',
      loginTitle: 'Đăng nhập',
      loginDescDefault: 'Người dùng cũ sẽ xác minh danh tính (KYC) và liên kết nguồn tiền ở bước tiếp theo.',
      loginDescBiometric: (method) =>
        `Đã tìm thấy tùy chọn sinh trắc học trong localStorage · Xác thực bằng ${method} hoặc dùng mã PIN.`,
      scanningBiometric: (method) => `Đang quét ${method}...`,
      biometricConfirmed: (method) => `Đã xác thực ${method}`,
      biometricNotRecognized: (method) => `Không nhận diện được ${method}`,
      signInWithBiometric: (method) => `Đăng nhập bằng ${method}`,
      storedPrefActive: (email) => `Tài khoản: ${email} · Đã bật sinh trắc học`,
      authenticateWith: (method) => `Xác thực bằng ${method}`,
      verifying: 'Đang xác thực...',
      signingIn: 'Đang đăng nhập...',
      simulateFailure: 'Giả lập lỗi',
      usePin: 'Dùng mã PIN 4 số',
      useBiometricInstead: (method) => `Dùng ${method} thay thế`,
      emailAddress: 'Địa chỉ Email',
      emailLabel: 'Email',
      phoneLabel: 'Số điện thoại',
      fullNameLabel: 'Họ và tên',
      pinLoginLabel: (pin) => `Mã PIN 4 số (mặc định ${pin})`,
      enableBiometricFuture: 'Bật FaceID / TouchID cho các lần đăng nhập sau',
      enableBiometricSignup: 'Bật đăng nhập bằng FaceID / TouchID',
      continueToKyc: 'Tiếp tục xác minh KYC',
      createAccount: 'Tạo tài khoản',
      createAccountDesc: 'Thiết lập hồ sơ ví cục bộ để mở bảng điều khiển chính.',
      setPinLabel: 'Đặt mã PIN chuyển tiền 4 số',
      creatingWallet: 'Đang tạo ví...',
      registerOpenHome: 'Đăng ký & Mở Trang chủ',
      kycStep: 'Bước 1 / 2 · Xác minh danh tính',
      kycTitle: 'Xác minh danh tính (KYC)',
      kycDesc: 'Xác nhận giấy tờ tùy thân để mở khóa chuyển tiền và tài khoản liên kết.',
      kycDocLabel: 'Số CCCD / Hộ chiếu',
      kycReady: 'Kiểm tra khuôn mặt & đối chiếu giấy tờ đã sẵn sàng',
      verifyContinue: 'Xác minh & Tiếp tục',
      fundingStep: 'Bước 2 / 2 · Nguồn tiền',
      fundingTitle: 'Liên kết nguồn tiền',
      fundingDesc: 'Kết nối tài khoản ngân hàng, thẻ ghi nợ hoặc ví điện tử để nạp tiền.',
      bankAccount: 'Tài khoản ngân hàng',
      debitCard: 'Thẻ ghi nợ',
      mobileWallet: 'Ví điện tử',
      institutionLabel: 'Tên ngân hàng hoặc ví',
      last4Label: '4 số cuối',
      linking: 'Đang liên kết...',
      linkGoHome: 'Liên kết & Về Trang chủ',
      skipForNow: 'Để sau',
      biometricMismatchError: (method) =>
        `${method} không khớp. Vui lòng xác thực bằng mã PIN 4 số của bạn.`,
      invalidPinError: (pin) => `Mã PIN 4 số không đúng (PIN hiện tại: ${pin})`,
    },
    home: {
      welcomeBack: 'Chào mừng trở lại',
      openNotifications: 'Mở thông báo',
      totalBalance: 'Tổng số dư ví',
      show: 'Hiện',
      hide: 'Ẩn',
      balanceMeta: (count, cashback) =>
        `${count} nguồn tiền liên kết · Hoàn tiền tích lũy $${cashback}`,
      sendMoney: 'Chuyển tiền',
      savingsGoals: 'Tiết kiệm & Mục tiêu',
      activeCards: 'Thẻ đang hoạt động',
      manageCards: 'Quản lý thẻ',
      frozen: 'Đã khóa',
      active: 'Hoạt động',
      freeze: 'Khóa thẻ',
      unfreeze: 'Mở khóa',
      freezeCard: 'Khóa thẻ',
      unfreezeCard: 'Mở khóa thẻ',
      tabOverview: 'Tổng quan',
      tabCards: 'Thẻ',
      tabActivity: 'Hoạt động',
      tabAlerts: (count) => `Thông báo (${count})`,
      recentActivity: 'Giao dịch gần đây',
      seeAllTransactions: 'Xem tất cả',
      queuedOffline: 'Chờ đồng bộ',
      filterAll: 'Tất cả',
      filterDeposits: 'Nạp tiền',
      filterTransfers: 'Chuyển khoản',
      filterBills: 'Hóa đơn',
      filterStatements: 'Sao kê',
      monthlyStatements: 'Sao kê sổ cái hàng tháng',
      monthlyStatementsDesc: 'Xuất toàn bộ giao dịch từ SQLite ra tệp CSV ngay cả khi ngoại tuyến.',
      downloadCsv: 'Tải sao kê CSV',
      noTransactions: 'Không có giao dịch nào phù hợp.',
      offlineQueueTag: 'Hàng đợi ngoại tuyến',
      notificationsTitle: 'Thông báo',
      markAllRead: 'Đánh dấu đã đọc hết',
      unreadPrefix: 'Chưa đọc',
    },
    send: {
      stepMeta: (step) => `Quy trình chuyển tiền · Bước ${step} / 3`,
      title: 'Chuyển tiền',
      selectRecipient: '1. Chọn người nhận',
      customRecipientLabel: 'Hoặc nhập người nhận khác',
      customRecipientPlaceholder: 'Tên, @tên_tài_khoản hoặc số điện thoại',
      nextEnterAmount: 'Tiếp: Nhập số tiền',
      changeRecipient: (recipient) => `Đổi người nhận (${recipient})`,
      enterAmount: '2. Nhập số tiền',
      available: (balance) => `Khả dụng: $${balance}`,
      budgetCategory: 'Danh mục ngân sách',
      noteLabel: 'Ghi chú',
      reviewTransfer: 'Xem lại giao dịch',
      editAmount: 'Sửa số tiền',
      confirmPay: '3. Xác nhận & Thanh toán',
      recipient: 'Người nhận',
      amount: 'Số tiền',
      category: 'Danh mục',
      executionMode: 'Chế độ thực hiện',
      queueOfflineMode: 'Lưu hàng đợi ngoại tuyến (Đồng bộ sau)',
      instantOnlineMode: 'Thanh toán trực tuyến tức thì',
      enterPinLabel: (pin) => `Nhập mã PIN bảo mật 4 số (mặc định: ${pin})`,
      invalidPin: (pin) => `Mã PIN bảo mật không đúng (PIN hiện tại: ${pin})`,
      processing: 'Đang xử lý...',
      queueTransferOffline: 'Lưu chuyển tiền ngoại tuyến',
      confirmPayNow: 'Xác nhận & Chuyển ngay',
    },
    savings: {
      kicker: 'Mục tiêu, phân tích & ưu đãi đối tác',
      title: 'Tiết kiệm & Mục tiêu',
      fundedPct: (pct) => `Đạt ${pct}%`,
      add50: 'Nạp $50',
      tabBudgetsInsights: 'Ngân sách & Phân tích',
      tabRewardsOffers: 'Thưởng & Ưu đãi',
      monthlyBudgets: 'Ngân sách hàng tháng',
      spendingInsights: 'Phân tích chi tiêu',
      sqliteTotals: 'Tổng hợp SQL theo danh mục',
      budgetAlerts: 'Cảnh báo ngân sách',
      thresholdAlertTitle: 'Cảnh báo vượt ngưỡng',
      thresholdAlertDesc: (cats) => `${cats} đã vượt 75% hạn mức tháng.`,
      onTrackTitle: 'Ngân sách ổn định',
      onTrackDesc: 'Mọi danh mục chi tiêu đều đang dưới ngưỡng cảnh báo 75%.',
      cashbackBalance: 'Số dư hoàn tiền',
      cashbackSub: 'Tự động hoàn 1% cho mỗi giao dịch chuyển tiền thành công',
      referralsTitle: 'Giới thiệu bạn bè',
      referralsDesc:
        'Chia sẻ mã mời để nhận ngay $15 hoàn tiền khi bạn bè hoàn tất giao dịch đầu tiên.',
      partnerDealsTitle: 'Ưu đãi đối tác',
      partnerDeal1Desc: 'Mua tại cửa hàng & ứng dụng',
      partnerDeal1Value: 'Hoàn 5%',
      partnerDeal2Desc: 'Tự động áp dụng trên thẻ FinFlow',
      partnerDeal2Value: 'Giảm 10%',
    },
    profile: {
      kicker: 'Tài khoản & tùy chọn',
      title: 'Cá nhân',
      kycVerified: 'Đã xác minh KYC',
      kycPending: 'Chờ xác minh KYC',
      editProfile: 'Chỉnh sửa hồ sơ',
      editProfileSub: 'Tên, email & số điện thoại',
      linkedAccounts: (count) => `Tài khoản liên kết (${count})`,
      linkedAccountsSub: 'Ngân hàng, thẻ ghi nợ, ví điện tử',
      securityPin: 'Bảo mật & Mã PIN',
      securityPinSub: 'Quản lý sinh trắc học & mã PIN 4 số',
      inviteFriends: 'Mời bạn bè',
      inviteFriendsSub: (code) => `Mã mời ${code}`,
      notifications: 'Thông báo',
      notificationsSub: 'Tùy chọn cảnh báo & đồng bộ ngoại tuyến',
      settingsOffline: 'Cài đặt & Ngoại tuyến',
      settingsOfflineSub: 'Ngôn ngữ, SQLite, ngoại tuyến & cài đặt PWA',
      logOut: 'Đăng xuất',
      backToProfile: 'Quay lại Cá nhân',
      fullName: 'Họ và tên',
      email: 'Email',
      phone: 'Số điện thoại',
      linkedAccountsTitle: 'Tài khoản liên kết',
      primary: 'Chính',
      addFundingSource: 'Thêm nguồn tiền',
      institutionPlaceholder: 'Tên ngân hàng hoặc ví',
      last4Placeholder: '4 số cuối',
      linkFundingBtn: 'Liên kết nguồn tiền',
      biometricAuthTitle: 'Xác thực sinh trắc học',
      biometricAuthSub: 'Kiểm tra trong localStorage trước khi yêu cầu mã PIN khi đăng nhập',
      securityPinTitle: 'Bảo mật & Mã PIN',
      pinStorageLabel: 'Mã PIN chuyển tiền 4 số (lưu trong localStorage)',
      updatePin: 'Cập nhật mã PIN',
      inviteFriendsTitle: 'Mời bạn bè',
      inviteFriendsDesc:
        'Nhận $15 hoàn tiền cho mỗi người bạn kích hoạt ví FinFlow bằng mã của bạn.',
      notifPrefTitle: 'Tùy chọn thông báo',
      pushSyncAlerts: 'Thông báo đẩy & Đồng bộ ngoại tuyến',
      pushSyncAlertsSub: 'Báo khi các giao dịch ngoại tuyến được đồng bộ xong',
      settingsTitle: 'Cài đặt & Chế độ ngoại tuyến',
      localLedgerEngine: 'Bộ máy sổ cái cục bộ',
      simulateOfflineTitle: 'Giả lập chế độ ngoại tuyến',
      simulateOfflineSub: 'Lưu giao dịch mới vào hàng đợi SQLite mà không cần tắt mạng',
      languageLabel: 'Ngôn ngữ hiển thị',
      languageSub: 'Chuyển đổi giữa Tiếng Anh và Tiếng Việt',
      resetBtn: 'Đặt lại SQLite & LocalStorage',
    },
    toasts: {
      syncedCount: (count) => `Đã đồng bộ ${count} giao dịch ngoại tuyến.`,
      offlineEnabled: 'Đã bật chế độ ngoại tuyến. Giao dịch sẽ được lưu hàng đợi SQLite.',
      alertsEnabled: 'Đã bật thông báo cảnh báo.',
      alertsMuted: 'Đã tắt thông báo cảnh báo.',
      biometricEnabled: (method) => `Đã bật đăng nhập bằng ${method}.`,
      biometricDisabled: 'Đã tắt đăng nhập sinh trắc học.',
      pinLengthError: 'Mã PIN phải gồm đúng 4 chữ số.',
      pinSaved: 'Đã lưu mã PIN vào localStorage.',
      sourceLinked: (label) => `Đã liên kết ${label}.`,
      transferQueued: 'Đã lưu ngoại tuyến. Sẽ tự động đồng bộ khi có mạng.',
      transferCompleted: 'Chuyển tiền thành công.',
      goalAdded: (amount) => `Đã nạp $${amount} vào mục tiêu tiết kiệm.`,
      profileSaved: 'Đã lưu hồ sơ vào SQLite.',
      prototypeReset: 'Đã đặt lại sổ cái SQLite & localStorage.',
      statementExported: 'Đã xuất sao kê CSV từ SQLite.',
      copiedCode: (code) => `Đã sao chép mã ${code}`,
    },
  },
};

export function translateCategory(category: string, t: Translations): string {
  switch (category) {
    case 'Food':
      return t.common.categoryFood;
    case 'Transport':
      return t.common.categoryTransport;
    case 'Utilities':
      return t.common.categoryUtilities;
    case 'Subscriptions':
      return t.common.categorySubscriptions;
    case 'Income':
      return t.common.categoryIncome;
    case 'Cashback':
      return t.common.categoryCashback;
    case 'Savings':
      return t.common.categorySavings;
    case 'Transfers':
      return t.common.categoryTransfers;
    default:
      return category;
  }
}
