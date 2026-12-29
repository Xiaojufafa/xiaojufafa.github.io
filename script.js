(() => {
  'use strict';

  const STORAGE_KEY = 'work-clock-records-v1';
  const CLOUD_SETTINGS_KEY = 'work-clock-cloud-settings-v1';
  const LANGUAGE_KEY = 'work-clock-language-v1';
  const ACCOUNT_KEY = 'work-clock-account-v1';
  const PAID_MONTHS_KEY = 'work-clock-paid-months-v1';
  const CLIENT_VERSION = '2026.12.28.1';
  const MANAGER_PIN = '0716';
  const DEFAULT_LANGUAGE = 'zh';
  const MAX_HISTORY_ITEMS = 5000;
  const HOURLY_RATE = 17;
  const CLOUD_CRYPTO_SALT = 'work-clock-cloud-sync-v1';
  const FIREBASE_SDK_URLS = [
    'https://www.gstatic.com/firebasejs/10.12.5/firebase-app-compat.js',
    'https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore-compat.js'
  ];
  const TRANSLATIONS = {
    zh: {
      htmlLang: 'zh-CN',
      locale: 'zh-CN',
      documentTitle: '上班打卡',
      metaDescription: '一个极简、离线可用、支持云端同步的工作打卡 PWA。',
      topbarAria: '应用顶部信息',
      languageSwitchAria: '切换语言',
      languageOptionChinese: '切换到中文',
      languageOptionEnglish: '切换到英文',
      appHeading: '公主请上班！',
      todayEyebrow: '今天',
      summaryAria: '今日打卡摘要',
      clockInLabel: '上班',
      clockOutLabel: '下班',
      durationLabel: '今日工时',
      clockInButton: '上班打卡',
      clockOutButton: '下班打卡',
      installHint: '在 iPhone Safari 中点击“分享” → “添加到主屏幕”，即可像 App 一样使用。',
      recordsEyebrow: '记录',
      historyTitle: '历史记录',
      cloudSyncButton: '同步云端',
      exportButton: '导出 CSV',
      exportJsonButton: '导出备份',
      importJsonButton: '导入备份',
      jsonNoRecords: '暂无数据可备份',
      jsonBackupReady: 'JSON 备份已下载',
      jsonImportSuccess: '已导入并合并 {count} 条记录',
      jsonImportFailed: '备份文件格式无效，无法导入',
      cloudTitle: '云端同步',
      syncCodePlaceholder: '同步码',
      syncCodeAria: '云端同步码',
      createSyncCodeButton: '生成同步码',
      copySyncCodeButton: '复制',
      connectButton: '连接',
      disconnectButton: '断开',
      cloudDestinationLabel: '同步位置',
      cloudConsoleLink: '查看数据',
      updateAvailable: '发现新版本',
      reloadButton: '立即更新',
      connectionOffline: '离线可用',
      connectionCloudOn: '云端同步已开启',
      connectionLocalCloudAvailable: '本地存储 · 可连接云端',
      connectionLocalOnly: '本地离线存储',
      cloudNeedsConfig: '需要 cloud-config.js',
      cloudDestinationAfterConnect: '连接后显示 Firestore 位置',
      cloudStatusNotConfigured: '未配置',
      cloudOfflineLater: '离线，稍后同步',
      cloudOffline: '离线',
      cloudInputOrCreateCode: '输入或生成同步码',
      cloudSyncing: '正在同步',
      cloudLastSynced: '上次同步 {time}',
      cloudWaitingFirstSync: '等待首次同步',
      todayStatusDone: '今日已完成',
      todayStatusWorking: '已上班',
      todayStatusPending: '待打卡',
      emptyHistory: '还没有打卡记录。<br>点击“上班打卡”开始记录第一天。',
      historyMeta: '上班 {inTime} · 下班 {outTime}',
      deleteButton: '删除',
      durationZero: '0分钟',
      durationMinutes: '{minutes}分钟',
      durationHours: '{hours}小时',
      durationHoursMinutes: '{hours}小时{minutes}分钟',
      workSummaryEyebrow: '汇总',
      workSummaryTitle: '工时与工资',
      monthlySummaryLabel: '所选月份',
      yearlySummaryLabel: '所选年份',
      totalWorkHoursLabel: '总工时',
      salaryDueLabel: '应付工资',
      salaryTotalLabel: '工资合计',
      amountPaidLabel: '已付金额',
      amountUnpaidLabel: '未付金额',
      actualPaidLabel: '实际已付金额',
      savePaidAmountButton: '保存已付金额',
      paidAmountSaved: '已付金额已保存',
      invalidPaidAmount: '请输入有效的已付金额',
      salaryPartiallyPaid: '部分已付',
      salaryNoneDue: '无需支付',
      viewMonthLabel: '查看月份',
      previousMonthButton: '上个月',
      nextMonthButton: '下个月',
      historyCalendarAria: '工作记录日历',
      selectedDateLabel: '所选日期',
      noRecordForDate: '当天没有工作记录。',
      compareLastMonthLabel: '对比上月',
      compareLastYearLabel: '对比去年',
      workDaysLabel: '{days} 天上班',
      compareMore: '多 {duration}',
      compareLess: '少 {duration}',
      compareSame: '持平',
      salaryPaid: '已发工资',
      salaryUnpaid: '待支付',
      markMonthPaidButton: '标记所选月份已发工资',
      markMonthUnpaidButton: '标记所选月份未发工资',
      salaryMarkedPaid: '所选月份工资已标记为已发',
      salaryMarkedUnpaid: '所选月份工资已标记为未发',
      paidDateLegend: '已付',
      unpaidDateLegend: '未付',
      noWorkLegend: '无记录',
      alreadyClockedIn: '今天已经上班打卡了',
      clockInSuccess: '上班打卡成功：{time}',
      clockInFirst: '请先完成上班打卡',
      alreadyClockedOut: '今天已经下班打卡了',
      clockOutSuccess: '下班打卡成功：{time}',
      recordDeleted: '记录已删除',
      csvDateHeader: '日期',
      csvClockInHeader: '上班时间',
      csvClockOutHeader: '下班时间',
      csvDurationHeader: '工时',
      csvMonthCompareHeader: '当月对比上月',
      csvYearCompareHeader: '当年对比去年',
      csvNoRecords: '暂无记录可导出',
      csvReady: 'CSV 已生成',
      cryptoUnsupported: '当前浏览器不支持加密同步',
      cloudBadSyncCode: '同步码不匹配，无法读取云端记录',
      loadScriptFailed: '无法加载 {src}',
      firebaseNotLoaded: 'Firebase SDK 未加载',
      cloudConfigMissing: '请先配置 cloud-config.js',
      syncCodeRequired: '请输入同步码',
      offlineAutoSync: '当前离线，稍后自动同步',
      cloudSyncComplete: '云端同步完成',
      cloudSyncFailed: '云端同步失败',
      syncCodeCreatedCopied: '同步码已生成 · 已复制',
      syncCodeCreated: '同步码已生成',
      syncCodeCopied: '同步码已复制',
      copyFailedManual: '复制失败，请手动复制',
      syncCodeTooShort: '同步码至少 6 位',
      cloudDisconnected: '已断开云端同步',
      confirmDelete: '确定要删除这条打卡记录吗？',
      serviceWorkerRegisterFailed: 'Service Worker 注册失败：',
      prepareCloudDestinationFailed: '准备云端同步位置失败：',
      localRecordsLoadFailed: '读取本地记录失败：',
      cloudSyncFailedLog: '云端同步失败：',
      languageChanged: '已切换为中文'
      ,
      setupEyebrow: '第一次使用',
      setupTitle: '设置账号',
      setupCopy: '输入用户名和 4 位数字密码。同步码会自动和这个用户名连接。',
      usernameLabel: '用户名',
      passwordLabel: '4 位数字密码',
      usernamePlaceholder: '',
      pinPlaceholder: '••••',
      setupButton: '创建账号',
      loginEyebrow: '欢迎回来',
      loginTitle: '用户名',
      nextButton: '下一步',
      enterPasswordTitle: '输入密码',
      clearButton: '清除',
      backButton: '返回',
      backspaceButton: '删除',
      managerEyebrow: '老赖操控',
      managerCopy: '解锁后可在历史日历中修改或删除记录，并管理工资支付。',
      managerModeButton: '老赖操控',
      managerPasswordPlaceholder: '密码',
      managerPasswordLabel: '老赖操控密码',
      managerUnlockButton: '开启',
      resetClockInButton: '重新上班',
      saveDurationButton: '保存',
      workDateLabel: '日期',
      workStartLabel: '开始',
      workEndLabel: '结束',
      workStartTwoLabel: '第二段开始',
      workEndTwoLabel: '第二段结束',
      hoursLabel: '小时',
      minutesLabel: '分钟',
      accountLabel: '账号',
      signOutButton: '登出',
      accountRequired: '请先完成账号设置',
      usernameRequired: '请输入用户名',
      passwordMustFour: '密码需要 4 位数字',
      usernameMismatch: '用户名不正确',
      passwordWrong: '密码不正确',
      loginSuccess: '已登录',
      signedOut: '已登出',
      managerPasswordPrompt: '请输入老赖操控密码',
      managerPasswordWrong: '老赖操控密码不正确',
      managerModeOn: '老赖操控已开启',
      managerModeOff: '老赖操控已隐藏',
      managerUnlocked: '老赖操控已解锁',
      managerAccountEyebrow: '经理账号',
      managerDashboardTitle: '用户管理',
      managerDashboardCopy: '添加用户、查看工时记录、重置密码或删除账号。',
      addUserEyebrow: '新账号',
      addUserTitle: '添加用户',
      addUserButton: '添加用户',
      usersEyebrow: '账号',
      usersTitle: '用户',
      searchUsersPlaceholder: '搜索用户',
      backToUsersButton: '返回用户列表',
      viewingUserLabel: '正在查看',
      openUserButton: '查看',
      resetPasswordButton: '重置密码',
      deleteUserButton: '删除账号',
      userRecordsMeta: '{count} 条工作记录 · 更新于 {time}',
      noUsers: '还没有普通用户。请在上方添加第一个用户。',
      noMatchingUsers: '没有匹配的用户。',
      userAdded: '用户已添加',
      userDeleted: '用户已删除',
      passwordReset: '密码已重置，该用户的其他登录设备已登出',
      enterNewPassword: '输入新的 4 位数字密码',
      confirmDeleteUser: '确定要删除 {username} 吗？该用户的账号和所有记录都会被永久删除。',
      usernameTaken: '这个用户名已经存在，每个用户名只能属于一个人',
      serverUnavailable: '暂时无法连接账号系统，请检查网络后重试',
      centralSaveFailed: '账号数据保存失败，请检查网络',
      legacyImported: '旧设备账号和记录已安全迁移',
      resetClockInSuccess: '已重新开始上班打卡',
      durationSaved: '工时已修改',
      workDateRequired: '请选择日期',
      noDurationToEdit: '请先完成今天的上班打卡'
      ,
      invalidWorkTimeRange: '请检查开始和结束时间',
      partialWorkTimeRange: '第二段需要同时填写开始和结束'
    },
    en: {
      htmlLang: 'en',
      locale: 'en',
      documentTitle: 'Work Clock',
      metaDescription: 'A minimal offline-ready work clock PWA with optional cloud sync.',
      topbarAria: 'App status and time',
      languageSwitchAria: 'Change language',
      languageOptionChinese: 'Switch to Chinese',
      languageOptionEnglish: 'Switch to English',
      appHeading: "Let's Start Work~",
      todayEyebrow: 'Today',
      summaryAria: "Today's clock summary",
      clockInLabel: 'Clock in',
      clockOutLabel: 'Clock out',
      durationLabel: "Today's hours",
      clockInButton: 'Clock in',
      clockOutButton: 'Clock out',
      installHint: 'In iPhone Safari, tap Share, then Add to Home Screen to use it like an app.',
      recordsEyebrow: 'Records',
      historyTitle: 'History',
      cloudSyncButton: 'Sync cloud',
      exportButton: 'Export CSV',
      exportJsonButton: 'Export JSON',
      importJsonButton: 'Import JSON',
      jsonNoRecords: 'No data to back up',
      jsonBackupReady: 'JSON backup downloaded',
      jsonImportSuccess: 'Imported and merged {count} records',
      jsonImportFailed: 'Invalid backup file format',
      cloudTitle: 'Cloud sync',
      syncCodePlaceholder: 'Sync code',
      syncCodeAria: 'Cloud sync code',
      createSyncCodeButton: 'Generate code',
      copySyncCodeButton: 'Copy',
      connectButton: 'Connect',
      disconnectButton: 'Disconnect',
      cloudDestinationLabel: 'Sync location',
      cloudConsoleLink: 'View data',
      updateAvailable: 'New version available',
      reloadButton: 'Update now',
      connectionOffline: 'Available offline',
      connectionCloudOn: 'Cloud sync on',
      connectionLocalCloudAvailable: 'Local storage · Cloud ready',
      connectionLocalOnly: 'Local offline storage',
      cloudNeedsConfig: 'Needs cloud-config.js',
      cloudDestinationAfterConnect: 'Firestore location appears after connecting',
      cloudStatusNotConfigured: 'Not configured',
      cloudOfflineLater: 'Offline, sync later',
      cloudOffline: 'Offline',
      cloudInputOrCreateCode: 'Enter or generate a sync code',
      cloudSyncing: 'Syncing',
      cloudLastSynced: 'Last synced {time}',
      cloudWaitingFirstSync: 'Waiting for first sync',
      todayStatusDone: 'Done today',
      todayStatusWorking: 'Clocked in',
      todayStatusPending: 'Not clocked in',
      emptyHistory: 'No clock records yet.<br>Tap “Clock in” to start your first day.',
      historyMeta: 'In {inTime} · Out {outTime}',
      deleteButton: 'Delete',
      durationZero: '0 min',
      durationMinutes: '{minutes} min',
      durationHours: '{hours} hr',
      durationHoursMinutes: '{hours} hr {minutes} min',
      workSummaryEyebrow: 'Summary',
      workSummaryTitle: 'Hours & Salary',
      monthlySummaryLabel: 'Selected Month',
      yearlySummaryLabel: 'Selected Year',
      totalWorkHoursLabel: 'Total hours',
      salaryDueLabel: 'Salary due',
      salaryTotalLabel: 'Salary total',
      amountPaidLabel: 'Amount paid',
      amountUnpaidLabel: 'Amount unpaid',
      actualPaidLabel: 'Actual amount paid',
      savePaidAmountButton: 'Save paid amount',
      paidAmountSaved: 'Paid amount saved',
      invalidPaidAmount: 'Enter a valid paid amount',
      salaryPartiallyPaid: 'Partially paid',
      salaryNoneDue: 'Nothing due',
      viewMonthLabel: 'View month',
      previousMonthButton: 'Previous month',
      nextMonthButton: 'Next month',
      historyCalendarAria: 'Work record calendar',
      selectedDateLabel: 'Selected date',
      noRecordForDate: 'No work record for this date.',
      compareLastMonthLabel: 'Vs last month',
      compareLastYearLabel: 'Vs last year',
      workDaysLabel: '{days} work days',
      compareMore: '+ {duration}',
      compareLess: '- {duration}',
      compareSame: 'Same',
      salaryPaid: 'Paid',
      salaryUnpaid: 'Unpaid',
      markMonthPaidButton: 'Mark selected month paid',
      markMonthUnpaidButton: 'Mark selected month unpaid',
      salaryMarkedPaid: 'Selected month is marked paid',
      salaryMarkedUnpaid: 'Selected month is marked unpaid',
      paidDateLegend: 'Paid',
      unpaidDateLegend: 'Unpaid',
      noWorkLegend: 'No work',
      alreadyClockedIn: 'Already clocked in today',
      clockInSuccess: 'Clocked in at {time}',
      clockInFirst: 'Please clock in first',
      alreadyClockedOut: 'Already clocked out today',
      clockOutSuccess: 'Clocked out at {time}',
      recordDeleted: 'Record deleted',
      csvDateHeader: 'Date',
      csvClockInHeader: 'Clock-in time',
      csvClockOutHeader: 'Clock-out time',
      csvDurationHeader: 'Hours',
      csvMonthCompareHeader: 'Month vs last month',
      csvYearCompareHeader: 'Year vs last year',
      csvNoRecords: 'No records to export',
      csvReady: 'CSV generated',
      cryptoUnsupported: 'This browser does not support encrypted sync',
      cloudBadSyncCode: 'Sync code does not match, so cloud records cannot be read',
      loadScriptFailed: 'Could not load {src}',
      firebaseNotLoaded: 'Firebase SDK did not load',
      cloudConfigMissing: 'Please configure cloud-config.js first',
      syncCodeRequired: 'Please enter a sync code',
      offlineAutoSync: 'Currently offline, automatic sync will retry later',
      cloudSyncComplete: 'Cloud sync complete',
      cloudSyncFailed: 'Cloud sync failed',
      syncCodeCreatedCopied: 'Sync code generated and copied',
      syncCodeCreated: 'Sync code generated',
      syncCodeCopied: 'Sync code copied',
      copyFailedManual: 'Copy failed, please copy it manually',
      syncCodeTooShort: 'Sync code must be at least 6 characters',
      cloudDisconnected: 'Cloud sync disconnected',
      confirmDelete: 'Delete this clock record?',
      serviceWorkerRegisterFailed: 'Service Worker registration failed:',
      prepareCloudDestinationFailed: 'Cloud sync location preparation failed:',
      localRecordsLoadFailed: 'Local records load failed:',
      cloudSyncFailedLog: 'Cloud sync failed:',
      languageChanged: 'Switched to English'
      ,
      setupEyebrow: 'First use',
      setupTitle: 'Set Up Account',
      setupCopy: 'Enter a username and 4 digit password. A sync code will be linked to this username.',
      usernameLabel: 'Username',
      passwordLabel: '4 digit Password',
      usernamePlaceholder: '',
      pinPlaceholder: '••••',
      setupButton: 'Create Account',
      loginEyebrow: 'Welcome back',
      loginTitle: 'Username',
      nextButton: 'Next',
      enterPasswordTitle: 'Enter Password',
      clearButton: 'Clear',
      backButton: 'Back',
      backspaceButton: 'Delete',
      managerEyebrow: 'Manager',
      managerCopy: 'Unlock to edit or delete records in the History calendar and manage salary payments.',
      managerModeButton: 'Manager mode',
      managerPasswordPlaceholder: 'Password',
      managerPasswordLabel: 'Manager password',
      managerUnlockButton: 'Unlock',
      resetClockInButton: 'Clock in again',
      saveDurationButton: 'Save',
      workDateLabel: 'Date',
      workStartLabel: 'Start',
      workEndLabel: 'End',
      workStartTwoLabel: 'Second start',
      workEndTwoLabel: 'Second end',
      hoursLabel: 'Hours',
      minutesLabel: 'Minutes',
      accountLabel: 'Account',
      signOutButton: 'Sign Out',
      accountRequired: 'Please set up your account first',
      usernameRequired: 'Please enter a username',
      passwordMustFour: 'Password must be 4 digits',
      usernameMismatch: 'Username does not match',
      passwordWrong: 'Wrong password',
      loginSuccess: 'Logged in',
      signedOut: 'Signed out',
      managerPasswordPrompt: 'Enter Manager password',
      managerPasswordWrong: 'Wrong Manager password',
      managerModeOn: 'Manager mode on',
      managerModeOff: 'Manager mode hidden',
      managerUnlocked: 'Manager mode unlocked',
      managerAccountEyebrow: 'Manager Account',
      managerDashboardTitle: 'User Management',
      managerDashboardCopy: 'Add users, open work records, reset passwords, or remove accounts.',
      addUserEyebrow: 'New Account',
      addUserTitle: 'Add a user',
      addUserButton: 'Add User',
      usersEyebrow: 'Accounts',
      usersTitle: 'Users',
      searchUsersPlaceholder: 'Search users',
      backToUsersButton: 'Back to Users',
      viewingUserLabel: 'Viewing',
      openUserButton: 'View',
      resetPasswordButton: 'Reset Password',
      deleteUserButton: 'Delete Account',
      userRecordsMeta: '{count} work records · Updated {time}',
      noUsers: 'No regular users yet. Add the first user above.',
      noMatchingUsers: 'No matching users.',
      userAdded: 'User added',
      userDeleted: 'User deleted',
      passwordReset: 'Password reset. Other signed-in devices were signed out.',
      enterNewPassword: 'Enter a new 4-digit password',
      confirmDeleteUser: 'Delete {username}? Their account and all records will be permanently deleted.',
      usernameTaken: 'That username already exists. Each username can belong to only one person.',
      serverUnavailable: 'The account system is unavailable. Check your connection and try again.',
      centralSaveFailed: 'Account data could not be saved. Check your connection.',
      legacyImported: 'The account and records from this device were migrated safely.',
      resetClockInSuccess: 'Clock-in reset for another work session',
      durationSaved: 'Work hours updated',
      workDateRequired: 'Please choose a date',
      noDurationToEdit: 'Please clock in first today',
      invalidWorkTimeRange: 'Please check the start and end times',
      partialWorkTimeRange: 'Second range needs both start and end'
    }
  };

  const $ = (selector) => document.querySelector(selector);

  const elements = {
    authShell: $('#authShell'),
    appShell: $('#appShell'),
    managerShell: $('#managerShell'),
    managerSignOutButton: $('#managerSignOutButton'),
    managerCreateUserForm: $('#managerCreateUserForm'),
    managerNewUsername: $('#managerNewUsername'),
    managerNewPassword: $('#managerNewPassword'),
    managerUserCount: $('#managerUserCount'),
    managerUserSearch: $('#managerUserSearch'),
    managerUserList: $('#managerUserList'),
    managerUserBanner: $('#managerUserBanner'),
    managerBackToUsersButton: $('#managerBackToUsersButton'),
    managerViewingUsername: $('#managerViewingUsername'),
    setupAccountView: $('#setupAccountView'),
    loginUsernameView: $('#loginUsernameView'),
    loginPasswordView: $('#loginPasswordView'),
    setupAccountForm: $('#setupAccountForm'),
    setupUsername: $('#setupUsername'),
    setupPassword: $('#setupPassword'),
    loginUsernameForm: $('#loginUsernameForm'),
    loginUsername: $('#loginUsername'),
    loginPasswordEyebrow: $('#loginPasswordEyebrow'),
    loginPassword: $('#loginPassword'),
    pinDots: $('#pinDots'),
    pinBackButton: $('#pinBackButton'),
    pinClearButton: $('#pinClearButton'),
    backToUsernameButton: $('#backToUsernameButton'),
    currentTime: $('#currentTime'),
    todayTitle: $('#todayTitle'),
    todayStatus: $('#todayStatus'),
    todayIn: $('#todayIn'),
    todayOut: $('#todayOut'),
    todayDuration: $('#todayDuration'),
    clockInButton: $('#clockInButton'),
    clockOutButton: $('#clockOutButton'),
    summaryToggleButton: $('#summaryToggleButton'),
    summaryDetails: $('#summaryDetails'),
    summaryArrow: $('#summaryArrow'),
    salaryRate: $('#salaryRate'),
    monthSummaryTitle: $('#monthSummaryTitle'),
    monthlyPayStatus: $('#monthlyPayStatus'),
    monthlyTotalHours: $('#monthlyTotalHours'),
    monthlySalaryDue: $('#monthlySalaryDue'),
    monthlyAmountPaid: $('#monthlyAmountPaid'),
    monthlyAmountUnpaid: $('#monthlyAmountUnpaid'),
    monthlyCalendar: $('#monthlyCalendar'),
    summaryMonthInput: $('#summaryMonthInput'),
    summaryPreviousMonthButton: $('#summaryPreviousMonthButton'),
    summaryNextMonthButton: $('#summaryNextMonthButton'),
    paymentEditor: $('#paymentEditor'),
    actualPaidInput: $('#actualPaidInput'),
    markMonthPaidButton: $('#markMonthPaidButton'),
    yearSummaryTitle: $('#yearSummaryTitle'),
    yearlyTotalHours: $('#yearlyTotalHours'),
    yearlySalaryDue: $('#yearlySalaryDue'),
    yearlyCalendar: $('#yearlyCalendar'),
    historyCalendar: $('#historyCalendar'),
    historyToggleButton: $('#historyToggleButton'),
    historyDetails: $('#historyDetails'),
    historyArrow: $('#historyArrow'),
    historyMonthInput: $('#historyMonthInput'),
    historyPreviousMonthButton: $('#historyPreviousMonthButton'),
    historyNextMonthButton: $('#historyNextMonthButton'),
    selectedRecordPanel: $('#selectedRecordPanel'),
    selectedRecordDate: $('#selectedRecordDate'),
    selectedRecordDuration: $('#selectedRecordDuration'),
    selectedRecordMeta: $('#selectedRecordMeta'),
    selectedRecordEmpty: $('#selectedRecordEmpty'),
    deleteSelectedRecordButton: $('#deleteSelectedRecordButton'),
    exportButton: $('#exportButton'),
    exportJsonButton: $('#exportJsonButton'),
    importJsonButton: $('#importJsonButton'),
    importJsonInput: $('#importJsonInput'),
    installHint: $('#installHint'),
    toast: $('#toast'),
    updateBanner: $('#updateBanner'),
    reloadButton: $('#reloadButton'),
    cloudSyncButton: $('#cloudSyncButton'),
    cloudConnectButton: $('#cloudConnectButton'),
    cloudDisconnectButton: $('#cloudDisconnectButton'),
    cloudCodeInput: $('#cloudCodeInput'),
    cloudCreateButton: $('#cloudCreateButton'),
    copySyncCodeButton: $('#copySyncCodeButton'),
    cloudDestinationText: $('#cloudDestinationText'),
    cloudConsoleLink: $('#cloudConsoleLink'),
    cloudStatus: $('#cloudStatus'),
    cloudDot: $('#cloudDot'),
    cloudSyncPanel: $('#cloudSyncPanel'),
    cloudToggleButton: $('#cloudToggleButton'),
    cloudDetails: $('#cloudDetails'),
    cloudArrow: $('#cloudArrow'),
    accountName: $('#accountName'),
    signOutButton: $('#signOutButton'),
    managerModeButton: $('#managerModeButton'),
    managerPanel: $('#managerPanel'),
    managerUnlockForm: $('#managerUnlockForm'),
    managerPasswordInput: $('#managerPasswordInput'),
    resetClockInButton: $('#resetClockInButton'),
    durationEditor: $('#durationEditor'),
    workDateInput: $('#workDateInput'),
    workStartInput: $('#workStartInput'),
    workEndInput: $('#workEndInput'),
    workStartTwoInput: $('#workStartTwoInput'),
    workEndTwoInput: $('#workEndTwoInput'),
    languageOptions: document.querySelectorAll('[data-language]')
  };

  const cloudConfig = window.WORK_CLOCK_CLOUD_CONFIG || {};
  const savedCloudSettings = loadCloudSettings();
  const cloudState = {
    configured: isCloudConfigured(),
    syncCode: savedCloudSettings.syncCode,
    lastSyncedAt: savedCloudSettings.lastSyncedAt,
    docId: null,
    cryptoKey: null,
    db: null,
    loadingPromise: null,
    syncing: false,
    error: ''
  };

  let records = loadRecords();
  let toastTimer = null;
  let waitingWorker = null;
  let renderedDateKey = getDateKey(new Date());
  let cloudSaveTimer = null;
  let currentLanguage = loadLanguage();
  let account = null;
  let legacyAccount = loadAccount();
  let pendingUsername = '';
  let activeUser = null;
  let managerUsers = [];
  let loginInProgress = false;
  let paidMonthStates = loadPaidMonthStates();
  let authenticated = false;
  let managerModeOpen = false;
  let managerUnlocked = false;
  let cloudDetailsOpen = false;
  let summaryOpen = false;
  let historyOpen = false;
  let summaryViewDate = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  let historyViewDate = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  let selectedHistoryDate = getDateKey(new Date());

  function pad(value) {
    return String(value).padStart(2, '0');
  }

  function t(key, values = {}) {
    const dictionary = TRANSLATIONS[currentLanguage] || TRANSLATIONS[DEFAULT_LANGUAGE];
    const template = Object.prototype.hasOwnProperty.call(dictionary, key)
      ? dictionary[key]
      : (Object.prototype.hasOwnProperty.call(TRANSLATIONS[DEFAULT_LANGUAGE], key)
        ? TRANSLATIONS[DEFAULT_LANGUAGE][key]
        : key);

    return template.replace(/\{(\w+)\}/g, (_, name) => values[name] ?? '');
  }

  function loadLanguage() {
    try {
      const savedLanguage = localStorage.getItem(LANGUAGE_KEY);
      if (TRANSLATIONS[savedLanguage]) return savedLanguage;
    } catch (error) {
      // Keep the default language if storage is unavailable.
    }

    return DEFAULT_LANGUAGE;
  }

  function saveLanguage() {
    try {
      localStorage.setItem(LANGUAGE_KEY, currentLanguage);
    } catch (error) {
      // The UI can still switch languages for the current session.
    }
  }

  function loadAccount() {
    try {
      const raw = localStorage.getItem(ACCOUNT_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed.username !== 'string' || typeof parsed.password !== 'string') return null;
      return {
        username: parsed.username,
        password: parsed.password,
        syncCode: typeof parsed.syncCode === 'string' ? parsed.syncCode : '',
        createdAt: parsed.createdAt || new Date().toISOString()
      };
    } catch (error) {
      return null;
    }
  }

  function saveAccount() {
    if (!account) {
      localStorage.removeItem(ACCOUNT_KEY);
      return;
    }

    localStorage.setItem(ACCOUNT_KEY, JSON.stringify({
      username: account.username,
      role: account.role,
      syncCode: account.syncCode || '',
      createdAt: account.createdAt || new Date().toISOString()
    }));
  }

  function normalizePaidMonthStates(value) {
    const states = {};

    if (Array.isArray(value)) {
      value.filter((item) => typeof item === 'string').forEach((monthKey) => {
        states[monthKey] = { paid: true, paidAmount: null, updatedAt: '' };
      });
      return states;
    }

    const months = value?.months && typeof value.months === 'object' ? value.months : value;
    if (!months || typeof months !== 'object') return states;

    Object.entries(months).forEach(([monthKey, state]) => {
      if (typeof monthKey !== 'string' || !state || typeof state !== 'object') return;
      states[monthKey] = {
        paid: state.paid === true,
        paidAmount: Number.isFinite(state.paidAmount) ? Math.max(0, state.paidAmount) : null,
        updatedAt: typeof state.updatedAt === 'string' ? state.updatedAt : ''
      };
    });

    return states;
  }

  function loadPaidMonthStates() {
    try {
      const raw = localStorage.getItem(PAID_MONTHS_KEY);
      return normalizePaidMonthStates(raw ? JSON.parse(raw) : {});
    } catch (error) {
      return {};
    }
  }

  function savePaidMonths() {
    localStorage.setItem(PAID_MONTHS_KEY, JSON.stringify({
      version: 3,
      months: paidMonthStates
    }));
  }

  function persistPaidMonths() {
    savePaidMonths();
    queueCloudSave();
    saveCentralState();
  }

  function isMonthPaid(monthKey) {
    return paidMonthStates[monthKey]?.paid === true;
  }

  function mergePaidMonthStates(localStates, remoteStates) {
    const merged = { ...localStates };

    Object.entries(remoteStates).forEach(([monthKey, remoteState]) => {
      const localState = merged[monthKey];
      const localUpdatedAt = localState?.updatedAt || '';
      const remoteUpdatedAt = remoteState?.updatedAt || '';

      if (!localState || remoteUpdatedAt >= localUpdatedAt) {
        merged[monthKey] = {
          paid: remoteState.paid === true,
          paidAmount: Number.isFinite(remoteState.paidAmount) ? Math.max(0, remoteState.paidAmount) : null,
          updatedAt: remoteUpdatedAt
        };
      }
    });

    return merged;
  }

  function isFourDigitPassword(value) {
    return /^\d{4}$/.test(value);
  }

  function getDateKey(date) {
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  }

  function getMonthKey(date) {
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}`;
  }

  function parseMonthValue(value) {
    const match = /^(\d{4})-(\d{2})$/.exec(value);
    if (!match) return null;
    const year = Number(match[1]);
    const monthIndex = Number(match[2]) - 1;
    if (monthIndex < 0 || monthIndex > 11) return null;
    return new Date(year, monthIndex, 1);
  }

  function moveMonth(date, offset) {
    return new Date(date.getFullYear(), date.getMonth() + offset, 1);
  }

  function getFirstDateForMonth(date) {
    const monthKey = getMonthKey(date);
    const firstRecord = getVisibleRecords()
      .filter((record) => record.date.startsWith(`${monthKey}-`))
      .sort((a, b) => a.date.localeCompare(b.date))[0];
    return firstRecord?.date || `${monthKey}-01`;
  }

  function parseDateKey(dateKey) {
    const [year, month, day] = dateKey.split('-').map(Number);
    return new Date(year, month - 1, day);
  }

  function formatTime(isoString) {
    if (!isoString) return '--:--';
    return new Date(isoString).toLocaleTimeString(t('locale'), {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  }

  function formatInputTime(isoString) {
    if (!isoString) return '';
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return '';
    return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
  }

  function timeInputToIso(dateKey, timeValue) {
    if (!/^\d{2}:\d{2}$/.test(timeValue)) return null;
    const [hour, minute] = timeValue.split(':').map(Number);
    const date = parseDateKey(dateKey);
    date.setHours(hour, minute, 0, 0);
    return date.toISOString();
  }

  function formatDateTitle(dateKey) {
    return parseDateKey(dateKey).toLocaleDateString(t('locale'), {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long'
    });
  }

  function formatHistoryDate(dateKey) {
    return parseDateKey(dateKey).toLocaleDateString(t('locale'), {
      month: 'long',
      day: 'numeric',
      weekday: 'short'
    });
  }

  function formatMinutesDuration(totalMinutes) {
    if (!Number.isFinite(totalMinutes) || totalMinutes <= 0) return t('durationZero');

    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    if (hours <= 0) return t('durationMinutes', { minutes });
    if (minutes === 0) return t('durationHours', { hours });
    return t('durationHoursMinutes', { hours, minutes });
  }

  function formatDecimalHours(totalMinutes) {
    if (!Number.isFinite(totalMinutes) || totalMinutes <= 0) return '0.00';
    return (totalMinutes / 60).toFixed(2);
  }

  function formatMoney(amount) {
    return new Intl.NumberFormat(t('locale'), {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  }

  function formatCompareMinutes(diffMinutes) {
    if (!Number.isFinite(diffMinutes) || diffMinutes === 0) return t('compareSame');
    const duration = formatMinutesDuration(Math.abs(diffMinutes));
    return diffMinutes > 0 ? t('compareMore', { duration }) : t('compareLess', { duration });
  }

  function formatMonthTitle(year, monthIndex) {
    return new Date(year, monthIndex, 1).toLocaleDateString(t('locale'), {
      year: 'numeric',
      month: 'long'
    });
  }

  function formatYearTitle(year) {
    return new Date(year, 0, 1).toLocaleDateString(t('locale'), {
      year: 'numeric'
    });
  }

  function getRecordSessions(record) {
    if (Array.isArray(record?.sessions) && record.sessions.length > 0) {
      return record.sessions
        .filter((session) => session && (session.clockIn || session.clockOut))
        .map((session) => {
          session.clockIn = session.clockIn || null;
          session.clockOut = session.clockOut || null;
          return session;
        });
    }

    if (record?.clockIn || record?.clockOut) {
      return [{ clockIn: record.clockIn || null, clockOut: record.clockOut || null }];
    }

    return [];
  }

  function getRecordClockIn(record) {
    return getRecordSessions(record)[0]?.clockIn || null;
  }

  function getRecordClockOut(record) {
    const completedSession = [...getRecordSessions(record)].reverse().find((session) => session.clockOut);
    return completedSession?.clockOut || null;
  }

  function getActiveSession(record) {
    return getRecordSessions(record).find((session) => session.clockIn && !session.clockOut) || null;
  }

  function getDurationMinutes(record) {
    if (Number.isFinite(record?.manualDurationMinutes)) return record.manualDurationMinutes;

    return getRecordSessions(record).reduce((total, session) => {
      if (!session.clockIn || !session.clockOut) return total;
      const diff = new Date(session.clockOut).getTime() - new Date(session.clockIn).getTime();
      if (!Number.isFinite(diff) || diff <= 0) return total;
      return total + Math.round(diff / 60000);
    }, 0);
  }

  function formatDuration(recordOrClockIn, clockOut) {
    if (typeof recordOrClockIn === 'object' && recordOrClockIn !== null) {
      const totalMinutes = getDurationMinutes(recordOrClockIn);
      if (totalMinutes > 0) return formatMinutesDuration(totalMinutes);
      const sessions = getRecordSessions(recordOrClockIn);
      if (sessions.length === 0) return '--';
      return formatMinutesDuration(totalMinutes);
    }

    if (!recordOrClockIn || !clockOut) return '--';
    const diff = new Date(clockOut).getTime() - new Date(recordOrClockIn).getTime();
    return formatMinutesDuration(Math.round(diff / 60000));
  }

  function formatSyncTime(isoString) {
    if (!isoString) return '';
    return new Date(isoString).toLocaleTimeString(t('locale'), {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  }

  function normalizeRecord(item) {
    if (!item || typeof item.date !== 'string') return null;

    const now = new Date().toISOString();
    const clockIn = item.clockIn || null;
    const clockOut = item.clockOut || null;
    const sessions = getRecordSessions(item);
    const deletedAt = item.deletedAt || null;
    const updatedAt = item.updatedAt || deletedAt || clockOut || clockIn || now;

    return {
      date: item.date,
      clockIn: deletedAt ? null : (sessions[0]?.clockIn || clockIn),
      clockOut: deletedAt ? null : (getRecordClockOut({ sessions }) || clockOut),
      sessions: deletedAt ? [] : sessions,
      manualDurationMinutes: Number.isFinite(item.manualDurationMinutes) ? item.manualDurationMinutes : null,
      createdAt: item.createdAt || clockIn || updatedAt,
      updatedAt,
      deletedAt
    };
  }

  function loadRecords() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.map(normalizeRecord).filter(Boolean);
    } catch (error) {
      console.warn(t('localRecordsLoadFailed'), error);
      return [];
    }
  }

  function getRecordVersion(record) {
    return record.deletedAt || record.updatedAt || record.clockOut || record.clockIn || record.createdAt || '';
  }

  function saveRecords() {
    const byDate = new Map();

    records.map(normalizeRecord).filter(Boolean).forEach((record) => {
      const current = byDate.get(record.date);
      if (!current || getRecordVersion(record) >= getRecordVersion(current)) {
        byDate.set(record.date, record);
      }
    });

    const activeRecords = [...byDate.values()]
      .filter((record) => !record.deletedAt)
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, MAX_HISTORY_ITEMS);
    const deletedRecords = [...byDate.values()]
      .filter((record) => record.deletedAt)
      .sort((a, b) => getRecordVersion(b).localeCompare(getRecordVersion(a)))
      .slice(0, MAX_HISTORY_ITEMS);

    records = [...activeRecords, ...deletedRecords].sort((a, b) => b.date.localeCompare(a.date));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  }

  function persistRecords() {
    saveRecords();
    queueCloudSave();
    saveCentralState();
  }

  function createEmptyRecord(date) {
    const now = new Date().toISOString();
    return {
      date,
      clockIn: null,
      clockOut: null,
      sessions: [],
      manualDurationMinutes: null,
      createdAt: now,
      updatedAt: now,
      deletedAt: null
    };
  }

  function getTodayRecord(createIfMissing = false) {
    return getRecordForDate(getDateKey(new Date()), createIfMissing);
  }

  function getRecordForDate(date, createIfMissing = false) {
    let record = records.find((item) => item.date === date);

    if (record && record.deletedAt && createIfMissing) {
      Object.assign(record, createEmptyRecord(date));
    }

    if (!record && createIfMissing) {
      record = createEmptyRecord(date);
      records.unshift(record);
    }

    if (!record || record.deletedAt) return createEmptyRecord(date);
    return record;
  }

  function showToast(message) {
    window.clearTimeout(toastTimer);
    elements.toast.textContent = message;
    elements.toast.classList.add('show');
    toastTimer = window.setTimeout(() => {
      elements.toast.classList.remove('show');
    }, 2200);
  }

  function showAuthView(viewName) {
    elements.authShell.hidden = false;
    elements.appShell.hidden = true;
    elements.managerShell.hidden = true;
    elements.setupAccountView.hidden = viewName !== 'setup';
    elements.loginUsernameView.hidden = viewName !== 'username';
    elements.loginPasswordView.hidden = viewName !== 'password';

    window.setTimeout(() => {
      if (viewName === 'setup') elements.setupUsername.focus();
      if (viewName === 'username') elements.loginUsername.focus();
      if (viewName === 'password') elements.loginPassword.focus();
    }, 50);
  }

  function showApp() {
    elements.authShell.hidden = true;
    elements.appShell.hidden = false;
    elements.managerShell.hidden = true;
    authenticated = true;
    const managerViewingUser = account?.role === 'manager' && activeUser;
    elements.managerUserBanner.hidden = !managerViewingUser;
    elements.managerViewingUsername.textContent = managerViewingUser ? activeUser.username : '--';
    renderAccount();
    renderManagerMode();
    render();
  }

  function showManagerDashboard() {
    elements.authShell.hidden = true;
    elements.appShell.hidden = true;
    elements.managerShell.hidden = false;
    authenticated = true;
    activeUser = null;
    managerUnlocked = false;
    managerModeOpen = false;
    loadManagerUsers();
  }

  function renderAccount() {
    if (elements.accountName) {
      const syncText = account?.syncCode ? ` · ${account.syncCode}` : '';
      const displayUsername = activeUser?.username || account?.username;
      elements.accountName.textContent = displayUsername ? `${displayUsername}${syncText}` : '--';
    }

    if (account?.syncCode && cloudState.syncCode !== account.syncCode) {
      cloudState.syncCode = account.syncCode;
      elements.cloudCodeInput.value = account.syncCode;
      saveCloudSettings();
      prepareCloudIdentityForDisplay();
    }
  }

  function renderManagerMode() {
    elements.managerModeButton.hidden = false;
    elements.managerModeButton.classList.toggle('active', managerModeOpen || managerUnlocked);
    elements.managerModeButton.setAttribute('aria-pressed', String(managerModeOpen || managerUnlocked));
    elements.managerPanel.hidden = !managerModeOpen || managerUnlocked;
    elements.managerUnlockForm.hidden = !managerModeOpen || managerUnlocked;
    renderWorkSummary();
    renderHistory();
  }

  function renderCloudDetails() {
    elements.cloudDetails.hidden = !cloudDetailsOpen;
    elements.cloudToggleButton.setAttribute('aria-expanded', String(cloudDetailsOpen));
    elements.cloudArrow.classList.toggle('open', cloudDetailsOpen);
  }

  function toggleCloudDetails() {
    cloudDetailsOpen = !cloudDetailsOpen;
    renderCloudDetails();
  }

  function renderSummaryFold() {
    elements.summaryDetails.hidden = !summaryOpen;
    elements.summaryToggleButton.setAttribute('aria-expanded', String(summaryOpen));
    elements.summaryArrow.classList.toggle('open', summaryOpen);
  }

  function toggleSummaryFold() {
    summaryOpen = !summaryOpen;
    renderSummaryFold();
  }

  function renderHistoryFold() {
    elements.historyDetails.hidden = !historyOpen;
    elements.historyToggleButton.setAttribute('aria-expanded', String(historyOpen));
    elements.historyArrow.classList.toggle('open', historyOpen);
  }

  function toggleHistoryFold() {
    historyOpen = !historyOpen;
    renderHistoryFold();
  }

  function renderAuthGate() {
    if (!account) {
      account = {
        username: legacyAccount?.username || 'Local',
        role: 'user',
        syncCode: cloudState.syncCode || '',
        createdAt: new Date().toISOString()
      };
    }
    activeUser = { id: 1, username: account.username };
    authenticated = true;
    showApp();
  }

  function setupAccount(event) {
    event.preventDefault();
    const username = elements.setupUsername.value.trim();
    const password = elements.setupPassword.value.trim();

    if (!username) {
      showToast(t('usernameRequired'));
      return;
    }

    if (!isFourDigitPassword(password)) {
      showToast(t('passwordMustFour'));
      return;
    }

    const syncCode = cloudState.syncCode || generateSyncCode();
    account = {
      username,
      password,
      syncCode,
      createdAt: new Date().toISOString()
    };
    cloudState.syncCode = syncCode;
    elements.cloudCodeInput.value = syncCode;
    saveAccount();
    saveCloudSettings();
    prepareCloudIdentityForDisplay();
    showApp();
    showToast(t('loginSuccess'));
  }

  function continueLogin(event) {
    event.preventDefault();
    pendingUsername = elements.loginUsername.value.trim();
    if (!pendingUsername) {
      showToast(t('usernameRequired'));
      return;
    }

    elements.loginPasswordEyebrow.textContent = pendingUsername;
    elements.loginPassword.value = '';
    updatePinDots();
    showAuthView('password');
  }

  function updatePinDots() {
    const length = elements.loginPassword.value.length;
    elements.pinDots.querySelectorAll('span').forEach((dot, index) => {
      dot.classList.toggle('filled', index < length);
    });
  }

  function tryPasswordLogin() {
    updatePinDots();
    if (elements.loginPassword.value.length < 4 || loginInProgress) return;

    const password = elements.loginPassword.value;
    const saved = loadAccount();
    if (saved && saved.password && saved.password !== password) {
      elements.loginPassword.value = '';
      updatePinDots();
      vibrate([40, 40, 40]);
      showToast(t('passwordWrong'));
      return;
    }

    account = {
      username: pendingUsername || saved?.username || 'Local',
      role: 'user',
      syncCode: cloudState.syncCode || saved?.syncCode || '',
      createdAt: saved?.createdAt || new Date().toISOString()
    };
    activeUser = { id: 1, username: account.username };
    authenticated = true;
    saveAccount();
    elements.loginPassword.value = '';
    updatePinDots();
    showApp();
    showToast(t('loginSuccess'));
  }

  function signOut() {
    managerModeOpen = false;
    managerUnlocked = false;
    renderManagerMode();
    showToast(t('signedOut'));
  }

  function requireManagerPassword() {
    if (managerUnlocked) return true;
    managerModeOpen = true;
    renderManagerMode();
    showToast(t('managerPasswordPrompt'));
    elements.managerPasswordInput.focus();
    return false;
  }

  function toggleManagerMode() {
    if (managerUnlocked) {
      managerUnlocked = false;
      managerModeOpen = false;
      renderManagerMode();
      showToast(t('managerModeOff'));
      return;
    }
    managerModeOpen = !managerModeOpen;
    renderManagerMode();
    if (managerModeOpen) {
      elements.managerPasswordInput.focus();
      showToast(t('managerModeOn'));
    } else {
      showToast(t('managerModeOff'));
    }
  }

  function unlockManagerMode(event) {
    event.preventDefault();
    const entered = elements.managerPasswordInput.value.trim();
    if (entered !== MANAGER_PIN) {
      elements.managerPasswordInput.value = '';
      vibrate([40, 40, 40]);
      showToast(t('managerPasswordWrong'));
      return;
    }
    managerUnlocked = true;
    managerModeOpen = false;
    elements.managerPasswordInput.value = '';
    renderManagerMode();
    showToast(t('managerUnlocked'));
  }

  function applyCentralState(state) {
    const nextRecords = Array.isArray(state?.records) ? state.records : [];
    records = nextRecords.map(normalizeRecord).filter(Boolean);
    paidMonthStates = normalizePaidMonthStates(state?.paidMonths || {});
    saveRecords();
    savePaidMonths();
  }

  async function saveCentralState() {
    // Static GitHub Pages mode persists locally and syncs via Firebase when connected.
    return false;
  }

  function restoreSession() {
    const saved = loadAccount();
    if (saved) {
      account = {
        username: saved.username,
        role: 'user',
        syncCode: saved.syncCode || cloudState.syncCode || '',
        createdAt: saved.createdAt || new Date().toISOString()
      };
    } else {
      account = {
        username: 'Local',
        role: 'user',
        syncCode: cloudState.syncCode || '',
        createdAt: new Date().toISOString()
      };
    }
    activeUser = { id: 1, username: account.username };
    authenticated = true;
    showApp();
  }

  function formatManagerUpdateTime(value) {
    if (!value) return '--';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '--';
    return date.toLocaleString(t('locale'), {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  function makeManagerAction(label, onClick, danger = false) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `text-button${danger ? ' danger-text-button' : ''}`;
    button.textContent = label;
    button.addEventListener('click', onClick);
    return button;
  }

  function renderManagerUsers() {
    const query = elements.managerUserSearch.value.trim().toLocaleLowerCase();
    const visibleUsers = managerUsers.filter((user) =>
      user.username.toLocaleLowerCase().includes(query)
    );
    elements.managerUserCount.textContent = String(managerUsers.length);
    elements.managerUserList.replaceChildren();

    if (visibleUsers.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'manager-empty';
      empty.textContent = managerUsers.length === 0 ? t('noUsers') : t('noMatchingUsers');
      elements.managerUserList.append(empty);
      return;
    }

    visibleUsers.forEach((user) => {
      const row = document.createElement('article');
      row.className = 'manager-user-row';

      const identity = document.createElement('div');
      identity.className = 'manager-user-identity';
      const name = document.createElement('strong');
      name.textContent = user.username;
      const meta = document.createElement('span');
      meta.className = 'manager-user-meta';
      meta.textContent = t('userRecordsMeta', {
        count: user.recordCount,
        time: formatManagerUpdateTime(user.updatedAt)
      });
      identity.append(name, meta);

      const actions = document.createElement('div');
      actions.className = 'manager-user-actions';
      actions.append(
        makeManagerAction(t('openUserButton'), () => openManagerUser(user)),
        makeManagerAction(t('resetPasswordButton'), () => resetManagerUserPassword(user)),
        makeManagerAction(t('deleteUserButton'), () => deleteManagerUser(user), true)
      );
      row.append(identity, actions);
      elements.managerUserList.append(row);
    });
  }

  function loadManagerUsers() {
    renderManagerUsers();
  }

  function createManagerUser(event) {
    event.preventDefault();
  }

  function openManagerUser() {
    showApp();
  }

  function resetManagerUserPassword() {
    showToast(t('passwordReset'));
  }

  function deleteManagerUser() {
    showToast(t('userDeleted'));
  }

  function backToManagerUsers() {
    showManagerDashboard();
  }

  function renderLanguageControls() {
    elements.languageOptions.forEach((button) => {
      const language = button.dataset.language;
      const active = language === currentLanguage;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
      button.setAttribute(
        'aria-label',
        language === 'zh' ? t('languageOptionChinese') : t('languageOptionEnglish')
      );
    });
  }

  function renderStaticText() {
    document.documentElement.lang = t('htmlLang');
    document.title = t('documentTitle');

    const descriptionMeta = document.querySelector('meta[name="description"]');
    if (descriptionMeta) {
      descriptionMeta.content = t('metaDescription');
    }

    const appleTitleMeta = document.querySelector('meta[name="apple-mobile-web-app-title"]');
    if (appleTitleMeta) {
      appleTitleMeta.content = t('documentTitle');
    }

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      node.textContent = t(node.dataset.i18n);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
      node.placeholder = t(node.dataset.i18nPlaceholder);
    });

    document.querySelectorAll('[data-i18n-aria-label]').forEach((node) => {
      node.setAttribute('aria-label', t(node.dataset.i18nAriaLabel));
    });

    renderLanguageControls();
  }

  function setLanguage(language) {
    if (!TRANSLATIONS[language]) return;

    const changed = currentLanguage !== language;
    currentLanguage = language;
    saveLanguage();
    renderStaticText();
    updateClock();
    updateConnectionStatus();
    if (account?.role === 'manager' && !elements.managerShell.hidden) {
      renderManagerUsers();
    }
    render();

    if (changed) {
      showToast(t('languageChanged'));
    }
  }

  function vibrate(pattern = 18) {
    if ('vibrate' in navigator) navigator.vibrate(pattern);
  }

  function loadCloudSettings() {
    try {
      const raw = localStorage.getItem(CLOUD_SETTINGS_KEY);
      if (!raw) return { syncCode: '', lastSyncedAt: null };

      const parsed = JSON.parse(raw);
      return {
        syncCode: typeof parsed.syncCode === 'string' ? parsed.syncCode : '',
        lastSyncedAt: parsed.lastSyncedAt || null
      };
    } catch (error) {
      return { syncCode: '', lastSyncedAt: null };
    }
  }

  function saveCloudSettings() {
    if (!cloudState.syncCode) {
      localStorage.removeItem(CLOUD_SETTINGS_KEY);
      return;
    }

    localStorage.setItem(CLOUD_SETTINGS_KEY, JSON.stringify({
      syncCode: cloudState.syncCode,
      lastSyncedAt: cloudState.lastSyncedAt
    }));
  }

  function getFirebaseConfig() {
    return cloudConfig.firebase || {};
  }

  function isCloudConfigured() {
    const firebaseConfig = getFirebaseConfig();
    return Boolean(
      firebaseConfig.apiKey &&
      firebaseConfig.authDomain &&
      firebaseConfig.projectId &&
      firebaseConfig.appId
    );
  }

  function getCloudCollectionName() {
    return cloudConfig.collectionName || 'workClockHistories';
  }

  function generateSyncCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const randomValues = new Uint32Array(16);

    if (window.crypto?.getRandomValues) {
      window.crypto.getRandomValues(randomValues);
    } else {
      for (let index = 0; index < randomValues.length; index += 1) {
        randomValues[index] = Math.floor(Math.random() * 4294967296);
      }
    }

    const codeChars = [];
    for (let index = 0; index < randomValues.length; index += 1) {
      if (index > 0 && index % 4 === 0) codeChars.push('-');
      codeChars.push(chars[randomValues[index] % chars.length]);
    }

    return `WC-${codeChars.join('')}`;
  }

  async function copyText(text) {
    if (!text) return false;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (error) {
      // Fall back to a temporary text field.
    }

    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-999px';
    document.body.appendChild(textarea);
    textarea.select();

    try {
      return document.execCommand('copy');
    } catch (error) {
      return false;
    } finally {
      textarea.remove();
    }
  }

  async function sha256Hex(text) {
    const data = new TextEncoder().encode(text);
    const hash = await crypto.subtle.digest('SHA-256', data);
    return [...new Uint8Array(hash)]
      .map((byte) => byte.toString(16).padStart(2, '0'))
      .join('');
  }

  async function deriveCloudIdentity(syncCode) {
    if (!window.crypto?.subtle) {
      throw new Error(t('cryptoUnsupported'));
    }

    const normalizedCode = syncCode.trim();
    const encoder = new TextEncoder();
    const docHash = await sha256Hex(`${CLOUD_CRYPTO_SALT}:doc:${normalizedCode}`);
    const keyMaterial = await crypto.subtle.importKey(
      'raw',
      encoder.encode(normalizedCode),
      'PBKDF2',
      false,
      ['deriveKey']
    );
    const cryptoKey = await crypto.subtle.deriveKey(
      {
        name: 'PBKDF2',
        salt: encoder.encode(`${CLOUD_CRYPTO_SALT}:key:${docHash}`),
        iterations: 150000,
        hash: 'SHA-256'
      },
      keyMaterial,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );

    return {
      docId: docHash.slice(0, 48),
      cryptoKey
    };
  }

  async function initializeCloudIdentity() {
    if (cloudState.docId && cloudState.cryptoKey) return;
    const identity = await deriveCloudIdentity(cloudState.syncCode);
    cloudState.docId = identity.docId;
    cloudState.cryptoKey = identity.cryptoKey;
  }

  function renderCloudDestination() {
    const firebaseConfig = getFirebaseConfig();
    const hasDestination = Boolean(cloudState.configured && cloudState.syncCode && cloudState.docId);

    if (!cloudState.configured) {
      elements.cloudDestinationText.textContent = t('cloudNeedsConfig');
    } else if (!hasDestination) {
      elements.cloudDestinationText.textContent = t('cloudDestinationAfterConnect');
    } else {
      elements.cloudDestinationText.textContent = `Firebase: ${firebaseConfig.projectId} / ${getCloudCollectionName()} / ${cloudState.docId}`;
    }

    elements.cloudConsoleLink.hidden = !hasDestination;
    elements.cloudConsoleLink.href = hasDestination
      ? `https://console.firebase.google.com/project/${encodeURIComponent(firebaseConfig.projectId)}/firestore/data/~2F${encodeURIComponent(getCloudCollectionName())}~2F${encodeURIComponent(cloudState.docId)}`
      : '#';
  }

  async function prepareCloudIdentityForDisplay() {
    if (!cloudState.configured || !cloudState.syncCode) {
      renderCloudDestination();
      return;
    }

    try {
      await initializeCloudIdentity();
    } catch (error) {
      console.warn(t('prepareCloudDestinationFailed'), error);
    } finally {
      renderCloudDestination();
    }
  }

  function updateConnectionStatus() {
    renderCloudControls();
  }

  function renderCloudControls() {
    const connected = Boolean(cloudState.configured && cloudState.syncCode);
    let statusText = t('cloudStatusNotConfigured');
    let state = 'off';

    elements.cloudSyncButton.disabled = true;
    elements.cloudConnectButton.disabled = !cloudState.configured || cloudState.syncing;
    elements.cloudCodeInput.disabled = !cloudState.configured || cloudState.syncing;
    elements.cloudCreateButton.disabled = !cloudState.configured || cloudState.syncing;
    elements.copySyncCodeButton.disabled = !cloudState.syncCode && !elements.cloudCodeInput.value.trim();
    elements.cloudDisconnectButton.hidden = !connected;

    if (!cloudState.configured) {
      statusText = t('cloudNeedsConfig');
    } else if (!navigator.onLine) {
      statusText = connected ? t('cloudOfflineLater') : t('cloudOffline');
      state = 'offline';
    } else if (!connected) {
      statusText = t('cloudInputOrCreateCode');
    } else if (cloudState.syncing) {
      statusText = t('cloudSyncing');
      state = 'syncing';
    } else if (cloudState.error) {
      statusText = cloudState.error;
      state = 'error';
      elements.cloudSyncButton.disabled = false;
    } else {
      statusText = cloudState.lastSyncedAt
        ? t('cloudLastSynced', { time: formatSyncTime(cloudState.lastSyncedAt) })
        : t('cloudWaitingFirstSync');
      state = 'ready';
      elements.cloudSyncButton.disabled = false;
    }

    elements.cloudStatus.textContent = statusText;
    elements.cloudSyncPanel.dataset.state = state;
    elements.cloudDot.className = `cloud-dot ${state}`;
    renderCloudDestination();
  }

  function updateClock() {
    const now = new Date();
    elements.currentTime.textContent = now.toLocaleTimeString(t('locale'), {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });

    const nextDateKey = getDateKey(now);
    if (nextDateKey !== renderedDateKey) {
      renderedDateKey = nextDateKey;
      render();
    }
  }

  function renderToday() {
    const record = getTodayRecord();
    const activeSession = getActiveSession(record);
    elements.todayTitle.textContent = formatDateTitle(record.date);
    elements.todayIn.textContent = formatTime(getRecordClockIn(record));
    elements.todayOut.textContent = formatTime(getRecordClockOut(record));
    elements.todayDuration.textContent = formatDuration(record);

    elements.todayStatus.classList.remove('working', 'done');

    if (getRecordClockIn(record) && getRecordClockOut(record) && !activeSession) {
      elements.todayStatus.textContent = t('todayStatusDone');
      elements.todayStatus.classList.add('done');
    } else if (activeSession) {
      elements.todayStatus.textContent = t('todayStatusWorking');
      elements.todayStatus.classList.add('working');
    } else {
      elements.todayStatus.textContent = t('todayStatusPending');
    }

    elements.clockInButton.disabled = Boolean(activeSession) || Boolean(getRecordClockIn(record));
    elements.clockOutButton.disabled = !activeSession;
  }

  function getVisibleRecords() {
    return records
      .filter((record) => (
        !record.deletedAt &&
        (record.clockIn || record.clockOut || getDurationMinutes(record) > 0)
      ))
      .sort((a, b) => b.date.localeCompare(a.date));
  }

  function getWorkRecords() {
    return getVisibleRecords().filter((record) => getDurationMinutes(record) > 0);
  }

  function getMonthSummary(year, monthIndex) {
    const prefix = `${year}-${pad(monthIndex + 1)}-`;
    const workRecords = getWorkRecords()
      .filter((record) => record.date.startsWith(prefix))
      .sort((a, b) => a.date.localeCompare(b.date));
    const totalMinutes = workRecords.reduce((total, record) => total + getDurationMinutes(record), 0);

    return {
      totalMinutes,
      workDates: new Set(workRecords.map((record) => record.date)),
      workRecords
    };
  }

  function getMonthPaymentDetails(year, monthIndex) {
    const summary = getMonthSummary(year, monthIndex);
    const monthKey = `${year}-${pad(monthIndex + 1)}`;
    const state = paidMonthStates[monthKey] || {};
    const totalSalaryCents = Math.round((summary.totalMinutes / 60) * HOURLY_RATE * 100);
    const storedPaidAmount = Number.isFinite(state.paidAmount) ? state.paidAmount : null;
    const paidAmount = storedPaidAmount === null && state.paid === true
      ? totalSalaryCents / 100
      : Math.max(0, storedPaidAmount || 0);
    const paidCents = Math.round(paidAmount * 100);
    const unpaidCents = Math.max(0, totalSalaryCents - paidCents);
    const dateStatuses = new Map();
    let cumulativeMinutes = 0;

    summary.workRecords.forEach((record) => {
      cumulativeMinutes += getDurationMinutes(record);
      const cumulativeSalaryCents = Math.round((cumulativeMinutes / 60) * HOURLY_RATE * 100);
      dateStatuses.set(record.date, paidCents >= cumulativeSalaryCents ? 'paid' : 'unpaid');
    });

    return {
      ...summary,
      monthKey,
      paidAmount,
      paidCents,
      totalSalaryCents,
      unpaidCents,
      dateStatuses
    };
  }

  function getYearSummary(year) {
    const prefix = `${year}-`;
    const workRecords = getWorkRecords().filter((record) => record.date.startsWith(prefix));
    const totalMinutes = workRecords.reduce((total, record) => total + getDurationMinutes(record), 0);
    const monthDayCounts = Array.from({ length: 12 }, () => 0);

    workRecords.forEach((record) => {
      const [, month] = record.date.split('-').map(Number);
      if (month >= 1 && month <= 12) monthDayCounts[month - 1] += 1;
    });

    return {
      totalMinutes,
      monthDayCounts
    };
  }

  function getWeekdayLabels() {
    return Array.from({ length: 7 }, (_, index) => (
      new Date(2023, 0, index + 1).toLocaleDateString(t('locale'), { weekday: 'narrow' })
    ));
  }

  function renderMonthCalendar(year, monthIndex, dateStatuses) {
    const firstDay = new Date(year, monthIndex, 1);
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
    const leadingDays = firstDay.getDay();
    const cells = getWeekdayLabels().map((label) => (
      `<span class="calendar-weekday" aria-hidden="true">${label}</span>`
    ));

    for (let index = 0; index < leadingDays; index += 1) {
      cells.push('<span class="calendar-day placeholder" aria-hidden="true"></span>');
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      const dateKey = `${year}-${pad(monthIndex + 1)}-${pad(day)}`;
      const status = dateStatuses.get(dateKey) || '';
      cells.push(`<span class="calendar-day ${status}" title="${dateKey}">${day}</span>`);
    }

    elements.monthlyCalendar.innerHTML = cells.join('');
  }

  function renderYearCalendar(year, monthDayCounts) {
    elements.yearlyCalendar.innerHTML = monthDayCounts.map((days, index) => {
      const monthName = new Date(year, index, 1).toLocaleDateString(t('locale'), { month: 'short' });
      return `
        <div class="year-month ${days > 0 ? 'worked' : ''}">
          <span>${monthName}</span>
          <strong>${t('workDaysLabel', { days })}</strong>
        </div>
      `;
    }).join('');
  }

  function renderWorkSummary() {
    const year = summaryViewDate.getFullYear();
    const monthIndex = summaryViewDate.getMonth();
    const selectedMonth = getMonthPaymentDetails(year, monthIndex);
    const selectedYear = getYearSummary(year);
    const fullyPaid = selectedMonth.totalSalaryCents > 0 && selectedMonth.unpaidCents === 0;
    const partiallyPaid = selectedMonth.paidCents > 0 && selectedMonth.unpaidCents > 0;
    const statusKey = selectedMonth.totalSalaryCents === 0
      ? 'salaryNoneDue'
      : (fullyPaid ? 'salaryPaid' : (partiallyPaid ? 'salaryPartiallyPaid' : 'salaryUnpaid'));

    elements.salaryRate.textContent = `${formatMoney(HOURLY_RATE)} / ${t('hoursLabel')}`;
    elements.summaryMonthInput.value = getMonthKey(summaryViewDate);
    elements.monthSummaryTitle.textContent = formatMonthTitle(year, monthIndex);
    elements.monthlyTotalHours.textContent = `${formatDecimalHours(selectedMonth.totalMinutes)} ${t('hoursLabel')}`;
    elements.monthlySalaryDue.textContent = formatMoney(selectedMonth.totalSalaryCents / 100);
    elements.monthlyAmountPaid.textContent = formatMoney(selectedMonth.paidAmount);
    elements.monthlyAmountUnpaid.textContent = formatMoney(selectedMonth.unpaidCents / 100);
    elements.monthlyPayStatus.textContent = t(statusKey);
    elements.monthlyPayStatus.classList.toggle('paid', fullyPaid);
    elements.monthlyPayStatus.classList.toggle('partial', partiallyPaid);
    elements.paymentEditor.hidden = !managerUnlocked;
    elements.markMonthPaidButton.hidden = !managerUnlocked;
    elements.markMonthPaidButton.textContent = t(fullyPaid ? 'markMonthUnpaidButton' : 'markMonthPaidButton');
    if (document.activeElement !== elements.actualPaidInput) {
      elements.actualPaidInput.value = selectedMonth.paidAmount.toFixed(2);
    }

    renderMonthCalendar(year, monthIndex, selectedMonth.dateStatuses);

    elements.yearSummaryTitle.textContent = formatYearTitle(year);
    elements.yearlyTotalHours.textContent = `${formatDecimalHours(selectedYear.totalMinutes)} ${t('hoursLabel')}`;
    elements.yearlySalaryDue.textContent = formatMoney((selectedYear.totalMinutes / 60) * HOURLY_RATE);

    renderYearCalendar(year, selectedYear.monthDayCounts);
  }

  function getRecordMonthCompare(record) {
    const date = parseDateKey(record.date);
    const previousMonthDate = new Date(date.getFullYear(), date.getMonth() - 1, 1);
    const currentMonth = getMonthSummary(date.getFullYear(), date.getMonth());
    const previousMonth = getMonthSummary(previousMonthDate.getFullYear(), previousMonthDate.getMonth());
    return formatCompareMinutes(currentMonth.totalMinutes - previousMonth.totalMinutes);
  }

  function getRecordYearCompare(record) {
    const date = parseDateKey(record.date);
    const currentYear = getYearSummary(date.getFullYear());
    const previousYear = getYearSummary(date.getFullYear() - 1);
    return formatCompareMinutes(currentYear.totalMinutes - previousYear.totalMinutes);
  }

  function renderHistoryCalendar(year, monthIndex, dateStatuses) {
    const firstDay = new Date(year, monthIndex, 1);
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
    const cells = getWeekdayLabels().map((label) => (
      `<span class="calendar-weekday" aria-hidden="true">${label}</span>`
    ));

    for (let index = 0; index < firstDay.getDay(); index += 1) {
      cells.push('<span class="calendar-day placeholder" aria-hidden="true"></span>');
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      const dateKey = `${year}-${pad(monthIndex + 1)}-${pad(day)}`;
      const status = dateStatuses.get(dateKey) || '';
      const selected = dateKey === selectedHistoryDate ? 'selected' : '';
      cells.push(`
        <button class="calendar-day history-calendar-day ${status} ${selected}" type="button" data-date="${dateKey}" aria-pressed="${selected ? 'true' : 'false'}" title="${dateKey}">
          ${day}
        </button>
      `);
    }

    elements.historyCalendar.innerHTML = cells.join('');
  }

  function renderSelectedRecord() {
    const record = getVisibleRecords().find((item) => item.date === selectedHistoryDate);
    const hasRecord = Boolean(record);

    elements.selectedRecordDate.textContent = formatDateTitle(selectedHistoryDate);
    elements.selectedRecordDuration.textContent = hasRecord ? formatDuration(record) : '--';
    elements.selectedRecordMeta.textContent = hasRecord
      ? t('historyMeta', {
        inTime: formatTime(getRecordClockIn(record)),
        outTime: formatTime(getRecordClockOut(record))
      })
      : '';
    elements.selectedRecordMeta.hidden = !hasRecord;
    elements.selectedRecordEmpty.hidden = hasRecord;
    elements.durationEditor.hidden = !managerUnlocked;
    elements.deleteSelectedRecordButton.hidden = !managerUnlocked || !hasRecord;
    elements.resetClockInButton.hidden = !managerUnlocked || selectedHistoryDate !== getDateKey(new Date());
    elements.workDateInput.value = selectedHistoryDate;

    if (managerUnlocked) {
      loadDurationEditorForDate(selectedHistoryDate);
    }
  }

  function renderHistory() {
    const year = historyViewDate.getFullYear();
    const monthIndex = historyViewDate.getMonth();
    const paymentDetails = getMonthPaymentDetails(year, monthIndex);

    elements.historyMonthInput.value = getMonthKey(historyViewDate);
    renderHistoryCalendar(year, monthIndex, paymentDetails.dateStatuses);
    renderSelectedRecord();
  }

  function renderInstallHint() {
    const standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    elements.installHint.hidden = standalone;
  }

  function render() {
    renderToday();
    renderWorkSummary();
    renderHistory();
    renderInstallHint();
    renderCloudControls();
    renderCloudDetails();
    renderSummaryFold();
    renderHistoryFold();
  }

  function clockIn() {
    const now = new Date().toISOString();
    const record = getTodayRecord(true);

    if (getRecordClockIn(record) || getActiveSession(record)) {
      showToast(t('alreadyClockedIn'));
      return;
    }

    record.clockIn = now;
    record.clockOut = null;
    record.sessions = [{ clockIn: now, clockOut: null }];
    record.manualDurationMinutes = null;
    record.updatedAt = now;
    record.deletedAt = null;
    persistRecords();
    render();
    vibrate([18, 30, 18]);
    showToast(t('clockInSuccess', { time: formatTime(now) }));
  }

  function clockOut() {
    const now = new Date().toISOString();
    const record = getTodayRecord(false);
    const activeSession = getActiveSession(record);

    if (!activeSession) {
      showToast(t('clockInFirst'));
      return;
    }

    activeSession.clockOut = now;
    record.clockIn = getRecordClockIn(record);
    record.clockOut = now;
    record.updatedAt = now;
    record.deletedAt = null;
    persistRecords();
    render();
    vibrate([18, 30, 18]);
    showToast(t('clockOutSuccess', { time: formatTime(now) }));
  }

  function deleteHistoryRecord(date) {
    if (!requireManagerPassword()) return;

    const now = new Date().toISOString();
    const record = records.find((item) => item.date === date);

    if (record) {
      record.clockIn = null;
      record.clockOut = null;
      record.sessions = [];
      record.manualDurationMinutes = null;
      record.updatedAt = now;
      record.deletedAt = now;
    }

    persistRecords();
    render();
    showToast(t('recordDeleted'));
  }

  function resetClockInToday() {
    if (!requireManagerPassword()) return;

    const now = new Date().toISOString();
    const record = getTodayRecord(true);
    const sessions = getRecordSessions(record);
    const activeSession = sessions.find((session) => session.clockIn && !session.clockOut);

    if (activeSession) {
      activeSession.clockOut = now;
    }

    sessions.push({ clockIn: now, clockOut: null });
    record.sessions = sessions;
    record.clockIn = sessions[0]?.clockIn || now;
    record.clockOut = getRecordClockOut(record);
    record.manualDurationMinutes = null;
    record.updatedAt = now;
    record.deletedAt = null;
    persistRecords();
    render();
    showToast(t('resetClockInSuccess'));
  }

  function loadDurationEditorForDate(dateKey) {
    const record = getRecordForDate(dateKey, false);
    const sessions = getRecordSessions(record);
    elements.workStartInput.value = formatInputTime(sessions[0]?.clockIn || record.clockIn);
    elements.workEndInput.value = formatInputTime(sessions[0]?.clockOut || record.clockOut);
    elements.workStartTwoInput.value = formatInputTime(sessions[1]?.clockIn);
    elements.workEndTwoInput.value = formatInputTime(sessions[1]?.clockOut);
  }

  function saveManualDuration(event) {
    event.preventDefault();

    const dateKey = elements.workDateInput.value;
    if (!dateKey) {
      showToast(t('workDateRequired'));
      return;
    }

    const record = getRecordForDate(dateKey, true);
    const firstStart = elements.workStartInput.value;
    const firstEnd = elements.workEndInput.value;
    const secondStart = elements.workStartTwoInput.value;
    const secondEnd = elements.workEndTwoInput.value;

    if (!firstStart || !firstEnd) {
      showToast(t('invalidWorkTimeRange'));
      return;
    }

    if ((secondStart && !secondEnd) || (!secondStart && secondEnd)) {
      showToast(t('partialWorkTimeRange'));
      return;
    }

    const sessions = [
      {
        clockIn: timeInputToIso(dateKey, firstStart),
        clockOut: timeInputToIso(dateKey, firstEnd)
      }
    ];

    if (secondStart && secondEnd) {
      sessions.push({
        clockIn: timeInputToIso(dateKey, secondStart),
        clockOut: timeInputToIso(dateKey, secondEnd)
      });
    }

    const invalidSession = sessions.some((session) => {
      const start = new Date(session.clockIn).getTime();
      const end = new Date(session.clockOut).getTime();
      return !Number.isFinite(start) || !Number.isFinite(end) || end <= start;
    });

    if (invalidSession) {
      showToast(t('invalidWorkTimeRange'));
      return;
    }

    record.sessions = sessions;
    record.clockIn = sessions[0].clockIn;
    record.clockOut = sessions[sessions.length - 1].clockOut;
    record.manualDurationMinutes = null;
    record.deletedAt = null;
    record.updatedAt = new Date().toISOString();
    persistRecords();
    render();
    showToast(t('durationSaved'));
  }

  function csvEscape(value) {
    const text = String(value ?? '');
    if (/[,"\n\r]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
    return text;
  }

  function exportCSV() {
    const rows = [
      [
        t('csvDateHeader'),
        t('csvClockInHeader'),
        t('csvClockOutHeader'),
        t('csvDurationHeader'),
        t('csvMonthCompareHeader'),
        t('csvYearCompareHeader')
      ],
      ...getVisibleRecords().map((record) => [
        record.date,
        formatTime(getRecordClockIn(record)),
        formatTime(getRecordClockOut(record)),
        formatDuration(record),
        getRecordMonthCompare(record),
        getRecordYearCompare(record)
      ])
    ];

    if (rows.length === 1) {
      showToast(t('csvNoRecords'));
      return;
    }

    const csv = '\ufeff' + rows.map((row) => row.map(csvEscape).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `work-clock-${getDateKey(new Date())}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast(t('csvReady'));
  }

  function exportJsonBackup() {
    const payload = {
      app: 'work-clock',
      version: 3,
      clientVersion: CLIENT_VERSION,
      savedAt: new Date().toISOString(),
      records: serializeRecordsForCloud(),
      paidMonths: Object.keys(paidMonthStates).filter(isMonthPaid).sort(),
      paidMonthStates: {
        version: 3,
        months: paidMonthStates
      }
    };

    if (payload.records.length === 0 && Object.keys(paidMonthStates).length === 0) {
      showToast(t('jsonNoRecords'));
      return;
    }

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `work-clock-backup-${getDateKey(new Date())}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast(t('jsonBackupReady'));
  }

  async function importJsonBackup(event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const rawRecords = Array.isArray(parsed)
        ? parsed
        : (Array.isArray(parsed?.records) ? parsed.records : null);
      if (!rawRecords) throw new Error('Missing records array');

      const importedRecords = rawRecords.map(normalizeRecord).filter(Boolean);
      const importedPaidMonths = normalizePaidMonthStates(parsed?.paidMonthStates || parsed?.paidMonths || {});
      records = mergeRecords(records, importedRecords);
      paidMonthStates = mergePaidMonthStates(paidMonthStates, importedPaidMonths);
      persistRecords();
      persistPaidMonths();
      render();
      showToast(t('jsonImportSuccess', { count: importedRecords.filter((r) => !r.deletedAt).length }));
    } catch (error) {
      console.warn(t('jsonImportFailed'), error);
      showToast(t('jsonImportFailed'));
    }
  }

  function bytesToBase64(bytes) {
    let binary = '';
    bytes.forEach((byte) => {
      binary += String.fromCharCode(byte);
    });
    return btoa(binary);
  }

  function base64ToBytes(base64) {
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index += 1) {
      bytes[index] = binary.charCodeAt(index);
    }
    return bytes;
  }

  function serializeRecordsForCloud() {
    return records
      .filter((record) => (
        record.clockIn || record.clockOut || record.deletedAt || getDurationMinutes(record) > 0
      ))
      .map(normalizeRecord)
      .filter(Boolean);
  }

  async function encryptCloudRecords() {
    const payload = JSON.stringify({
      version: 3,
      savedAt: new Date().toISOString(),
      records: serializeRecordsForCloud(),
      paidMonths: Object.keys(paidMonthStates).filter(isMonthPaid).sort(),
      paidMonthStates: {
        version: 3,
        months: paidMonthStates
      }
    });
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const encrypted = await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv },
      cloudState.cryptoKey,
      new TextEncoder().encode(payload)
    );

    return {
      iv: bytesToBase64(iv),
      data: bytesToBase64(new Uint8Array(encrypted))
    };
  }

  async function decryptCloudRecords(encryptedPayload) {
    if (!encryptedPayload?.iv || !encryptedPayload?.data) return { records: [], paidMonthStates: {} };

    try {
      const decrypted = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: base64ToBytes(encryptedPayload.iv) },
        cloudState.cryptoKey,
        base64ToBytes(encryptedPayload.data)
      );
      const parsed = JSON.parse(new TextDecoder().decode(decrypted));
      return {
        records: Array.isArray(parsed.records) ? parsed.records.map(normalizeRecord).filter(Boolean) : [],
        paidMonthStates: normalizePaidMonthStates(parsed.paidMonthStates || parsed.paidMonths || [])
      };
    } catch (error) {
      throw new Error(t('cloudBadSyncCode'));
    }
  }

  function chooseRecord(currentRecord, nextRecord) {
    if (!currentRecord) return nextRecord;
    return getRecordVersion(nextRecord) > getRecordVersion(currentRecord) ? nextRecord : currentRecord;
  }

  function mergeRecords(localRecords, remoteRecords) {
    const byDate = new Map();

    [...remoteRecords, ...localRecords].forEach((record) => {
      const normalizedRecord = normalizeRecord(record);
      if (!normalizedRecord) return;
      byDate.set(normalizedRecord.date, chooseRecord(byDate.get(normalizedRecord.date), normalizedRecord));
    });

    return [...byDate.values()].sort((a, b) => b.date.localeCompare(a.date));
  }

  function loadExternalScript(src) {
    return new Promise((resolve, reject) => {
      const existingScript = [...document.scripts].find((script) => script.src === src);
      if (existingScript) {
        existingScript.addEventListener('load', resolve, { once: true });
        existingScript.addEventListener('error', reject, { once: true });
        if (existingScript.dataset.loaded === 'true') resolve();
        return;
      }

      const script = document.createElement('script');
      script.src = src;
      script.async = true;
      script.addEventListener('load', () => {
        script.dataset.loaded = 'true';
        resolve();
      }, { once: true });
      script.addEventListener('error', () => reject(new Error(t('loadScriptFailed', { src }))), { once: true });
      document.head.appendChild(script);
    });
  }

  async function ensureFirebase() {
    if (cloudState.db) return cloudState.db;
    if (cloudState.loadingPromise) return cloudState.loadingPromise;

    cloudState.loadingPromise = (async () => {
      for (const sdkUrl of FIREBASE_SDK_URLS) {
        await loadExternalScript(sdkUrl);
      }

      if (!window.firebase?.firestore) {
        throw new Error(t('firebaseNotLoaded'));
      }

      const appName = 'work-clock-cloud';
      const existingApp = window.firebase.apps.find((app) => app.name === appName);
      const app = existingApp || window.firebase.initializeApp(getFirebaseConfig(), appName);
      cloudState.db = app.firestore();
      return cloudState.db;
    })();

    try {
      return await cloudState.loadingPromise;
    } finally {
      cloudState.loadingPromise = null;
    }
  }

  async function syncCloud({ silent = false } = {}) {
    if (!cloudState.configured) {
      if (!silent) showToast(t('cloudConfigMissing'));
      renderCloudControls();
      return;
    }

    if (!cloudState.syncCode) {
      if (!silent) showToast(t('syncCodeRequired'));
      renderCloudControls();
      return;
    }

    if (!navigator.onLine) {
      if (!silent) showToast(t('offlineAutoSync'));
      renderCloudControls();
      return;
    }

    if (cloudState.syncing) return;

    cloudState.syncing = true;
    cloudState.error = '';
    renderCloudControls();

    try {
      await initializeCloudIdentity();
      const db = await ensureFirebase();
      const documentRef = db.collection(getCloudCollectionName()).doc(cloudState.docId);
      const snapshot = await documentRef.get();
      const remotePayload = snapshot.exists
        ? await decryptCloudRecords(snapshot.data().encrypted)
        : { records: [], paidMonthStates: {} };

      records = mergeRecords(records, remotePayload.records);
      paidMonthStates = mergePaidMonthStates(paidMonthStates, remotePayload.paidMonthStates);
      saveRecords();
      savePaidMonths();
      render();

      await documentRef.set({
        app: 'work-clock',
        version: 1,
        clientUpdatedAt: new Date().toISOString(),
        updatedAt: window.firebase.firestore.FieldValue.serverTimestamp(),
        encrypted: await encryptCloudRecords()
      }, { merge: true });

      cloudState.lastSyncedAt = new Date().toISOString();
      saveCloudSettings();
      updateConnectionStatus();
      if (!silent) showToast(t('cloudSyncComplete'));
    } catch (error) {
      console.warn(t('cloudSyncFailedLog'), error);
      cloudState.error = error.message || t('cloudSyncFailed');
      if (!silent) showToast(cloudState.error);
    } finally {
      cloudState.syncing = false;
      renderCloudControls();
    }
  }

  function queueCloudSave() {
    if (!cloudState.configured || !cloudState.syncCode) return;

    window.clearTimeout(cloudSaveTimer);
    cloudSaveTimer = window.setTimeout(() => {
      syncCloud({ silent: true });
    }, 900);
  }

  async function createSyncCode() {
    if (!cloudState.configured) {
      showToast(t('cloudConfigMissing'));
      return;
    }

    const syncCode = generateSyncCode();
    cloudState.syncCode = syncCode;
    cloudState.docId = null;
    cloudState.cryptoKey = null;
    cloudState.lastSyncedAt = null;
    cloudState.error = '';
    elements.cloudCodeInput.value = syncCode;
    if (account) {
      account.syncCode = syncCode;
      saveAccount();
      renderAccount();
    }
    saveCloudSettings();
    await prepareCloudIdentityForDisplay();
    updateConnectionStatus();

    const copied = await copyText(syncCode);
    showToast(copied ? t('syncCodeCreatedCopied') : t('syncCodeCreated'));
  }

  async function copyCurrentSyncCode() {
    const syncCode = cloudState.syncCode || elements.cloudCodeInput.value.trim();
    const copied = await copyText(syncCode);
    showToast(copied ? t('syncCodeCopied') : t('copyFailedManual'));
  }

  function setVisibleSyncCode(syncCode) {
    elements.cloudCodeInput.value = syncCode;
    renderCloudControls();
  }

  async function connectCloud() {
    if (!cloudState.configured) {
      showToast(t('cloudConfigMissing'));
      return;
    }

    const syncCode = elements.cloudCodeInput.value.trim();
    if (syncCode.length < 6) {
      showToast(t('syncCodeTooShort'));
      return;
    }

    cloudState.syncCode = syncCode;
    cloudState.docId = null;
    cloudState.cryptoKey = null;
    cloudState.lastSyncedAt = null;
    cloudState.error = '';
    if (account) {
      account.syncCode = syncCode;
      saveAccount();
      renderAccount();
    }
    saveCloudSettings();
    setVisibleSyncCode(syncCode);
    await prepareCloudIdentityForDisplay();
    updateConnectionStatus();
    await syncCloud();
  }

  function disconnectCloud() {
    cloudState.syncCode = '';
    cloudState.docId = null;
    cloudState.cryptoKey = null;
    cloudState.lastSyncedAt = null;
    cloudState.error = '';
    elements.cloudCodeInput.value = '';
    if (account) {
      account.syncCode = '';
      saveAccount();
      renderAccount();
    }
    saveCloudSettings();
    updateConnectionStatus();
    showToast(t('cloudDisconnected'));
  }

  function savePaidAmount(event) {
    event.preventDefault();
    if (!requireManagerPassword()) return;

    const paidAmount = Number(elements.actualPaidInput.value);
    if (!Number.isFinite(paidAmount) || paidAmount < 0) {
      showToast(t('invalidPaidAmount'));
      return;
    }

    const details = getMonthPaymentDetails(summaryViewDate.getFullYear(), summaryViewDate.getMonth());
    const paidCents = Math.round(paidAmount * 100);
    paidMonthStates[details.monthKey] = {
      paid: details.totalSalaryCents > 0 && paidCents >= details.totalSalaryCents,
      paidAmount: Math.round(paidAmount * 100) / 100,
      updatedAt: new Date().toISOString()
    };
    persistPaidMonths();
    render();
    showToast(t('paidAmountSaved'));
  }

  function toggleSelectedMonthPaid() {
    if (!requireManagerPassword()) return;

    const details = getMonthPaymentDetails(summaryViewDate.getFullYear(), summaryViewDate.getMonth());
    const fullyPaid = details.totalSalaryCents > 0 && details.unpaidCents === 0;
    paidMonthStates[details.monthKey] = {
      paid: !fullyPaid,
      paidAmount: fullyPaid ? 0 : details.totalSalaryCents / 100,
      updatedAt: new Date().toISOString()
    };
    persistPaidMonths();
    render();
    showToast(t(fullyPaid ? 'salaryMarkedUnpaid' : 'salaryMarkedPaid'));
  }

  function setSummaryViewMonth(value) {
    const date = parseMonthValue(value);
    if (!date) return;
    summaryViewDate = date;
    renderWorkSummary();
  }

  function shiftSummaryViewMonth(offset) {
    summaryViewDate = moveMonth(summaryViewDate, offset);
    renderWorkSummary();
  }

  function setHistoryViewMonth(value) {
    const date = parseMonthValue(value);
    if (!date) return;
    historyViewDate = date;
    selectedHistoryDate = getFirstDateForMonth(date);
    renderHistory();
  }

  function shiftHistoryViewMonth(offset) {
    historyViewDate = moveMonth(historyViewDate, offset);
    selectedHistoryDate = getFirstDateForMonth(historyViewDate);
    renderHistory();
  }

  function bootCloudSync() {
    if (cloudState.syncCode) {
      elements.cloudCodeInput.value = cloudState.syncCode;
      prepareCloudIdentityForDisplay();
    }

    renderCloudControls();

    if (cloudState.configured && cloudState.syncCode && navigator.onLine) {
      window.setTimeout(() => {
        syncCloud({ silent: true });
      }, 500);
    }
  }

  function setupServiceWorker() {
    if (!('serviceWorker' in navigator)) return;

    window.addEventListener('load', async () => {
      try {
        const registration = await navigator.serviceWorker.register('./service-worker.js');
        registration.update();

        registration.addEventListener('updatefound', () => {
          const newWorker = registration.installing;
          if (!newWorker) return;

          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              waitingWorker = newWorker;
              elements.updateBanner.hidden = false;
            }
          });
        });
      } catch (error) {
        console.warn(t('serviceWorkerRegisterFailed'), error);
      }
    });

    navigator.serviceWorker.addEventListener('controllerchange', () => {
      window.location.reload();
    });
  }

  elements.clockInButton.addEventListener('click', clockIn);
  elements.clockOutButton.addEventListener('click', clockOut);
  elements.setupAccountForm.addEventListener('submit', setupAccount);
  elements.loginUsernameForm.addEventListener('submit', continueLogin);
  elements.loginPassword.addEventListener('input', tryPasswordLogin);
  document.querySelectorAll('[data-pin]').forEach((button) => {
    button.addEventListener('click', () => {
      if (elements.loginPassword.value.length >= 4) return;
      elements.loginPassword.value += button.dataset.pin;
      tryPasswordLogin();
    });
  });
  elements.pinBackButton.addEventListener('click', () => {
    elements.loginPassword.value = elements.loginPassword.value.slice(0, -1);
    updatePinDots();
  });
  elements.pinClearButton.addEventListener('click', () => {
    elements.loginPassword.value = '';
    updatePinDots();
  });
  elements.backToUsernameButton.addEventListener('click', () => {
    showAuthView('username');
  });
  elements.signOutButton.addEventListener('click', signOut);
  elements.managerSignOutButton.addEventListener('click', signOut);
  elements.managerCreateUserForm.addEventListener('submit', createManagerUser);
  elements.managerUserSearch.addEventListener('input', renderManagerUsers);
  elements.managerBackToUsersButton.addEventListener('click', backToManagerUsers);
  elements.managerModeButton.addEventListener('click', toggleManagerMode);
  elements.managerUnlockForm.addEventListener('submit', unlockManagerMode);
  elements.resetClockInButton.addEventListener('click', resetClockInToday);
  elements.durationEditor.addEventListener('submit', saveManualDuration);
  elements.summaryToggleButton.addEventListener('click', toggleSummaryFold);
  elements.historyToggleButton.addEventListener('click', toggleHistoryFold);
  elements.summaryMonthInput.addEventListener('change', (event) => setSummaryViewMonth(event.target.value));
  elements.summaryPreviousMonthButton.addEventListener('click', () => shiftSummaryViewMonth(-1));
  elements.summaryNextMonthButton.addEventListener('click', () => shiftSummaryViewMonth(1));
  elements.paymentEditor.addEventListener('submit', savePaidAmount);
  elements.markMonthPaidButton.addEventListener('click', toggleSelectedMonthPaid);
  elements.historyMonthInput.addEventListener('change', (event) => setHistoryViewMonth(event.target.value));
  elements.historyPreviousMonthButton.addEventListener('click', () => shiftHistoryViewMonth(-1));
  elements.historyNextMonthButton.addEventListener('click', () => shiftHistoryViewMonth(1));
  elements.historyCalendar.addEventListener('click', (event) => {
    const dayButton = event.target.closest('[data-date]');
    if (!dayButton) return;
    selectedHistoryDate = dayButton.dataset.date;
    renderHistory();
  });
  elements.deleteSelectedRecordButton.addEventListener('click', () => {
    if (!confirm(t('confirmDelete'))) return;
    deleteHistoryRecord(selectedHistoryDate);
  });
  elements.exportButton.addEventListener('click', exportCSV);
  elements.exportJsonButton?.addEventListener('click', exportJsonBackup);
  elements.importJsonButton?.addEventListener('click', () => elements.importJsonInput?.click());
  elements.importJsonInput?.addEventListener('change', importJsonBackup);
  elements.cloudToggleButton.addEventListener('click', toggleCloudDetails);
  elements.cloudCreateButton.addEventListener('click', createSyncCode);
  elements.copySyncCodeButton.addEventListener('click', copyCurrentSyncCode);
  elements.cloudConnectButton.addEventListener('click', connectCloud);
  elements.cloudDisconnectButton.addEventListener('click', disconnectCloud);
  elements.cloudSyncButton.addEventListener('click', () => syncCloud());
  elements.languageOptions.forEach((button) => {
    button.addEventListener('click', () => {
      setLanguage(button.dataset.language);
    });
  });
  elements.cloudCodeInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') connectCloud();
  });
  elements.cloudCodeInput.addEventListener('input', renderCloudControls);
  elements.reloadButton.addEventListener('click', () => {
    if (waitingWorker) {
      waitingWorker.postMessage({ type: 'SKIP_WAITING' });
    } else {
      window.location.reload();
    }
  });

  window.addEventListener('online', () => {
    updateConnectionStatus();
    syncCloud({ silent: true });
  });
  window.addEventListener('offline', updateConnectionStatus);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') syncCloud({ silent: true });
  });

  renderStaticText();
  updateConnectionStatus();
  updateClock();
  restoreSession();
  bootCloudSync();
  setupServiceWorker();

  window.setInterval(updateClock, 1000);
})();
