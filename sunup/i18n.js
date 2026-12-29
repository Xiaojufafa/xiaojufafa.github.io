const zh = {
  team: '成员', teamLead: '大家的工时', noMembers: '还没有其他人注册。把网址发给他们，注册后会自动出现在这里。', inviteLink: '把网址发给成员，对方注册后会自动出现在这里', copyLink: '复制网址', copied: '已复制',
  viewing: '正在看 {name} 的记录', back: '返回成员', hide: '隐藏', hideUser: '从列表隐藏', hideQ: '把 {name} 从成员列表隐藏？记录不会删除。', showHidden: '显示已隐藏的 {n} 人', unhide: '恢复显示',
  admin: '管理员', askAdmin: '要改时间，请找管理员', rateByBoss: '时薪由管理员设置', paidByBoss: '已付金额由管理员更新', hintCal: '点一天可以补卡或修改',
  long: '这次打卡已经超过 16 小时，是不是忘了下班？', longAsk: '这次打卡已经超过 16 小时。先按“下班”，再请管理员改成正确的时间。',
  ePunchNet: '打卡需要联网，连上网络后再按一次', ePunchDeny: '云端没有接受这次打卡。检查手机时间是不是自动设置，再试一次', ePunchChanged: '另一台设备刚刚打过卡，已经更新',
  verifyLead: '邮箱还没有验证', verifySend: '发送验证邮件', verifySent: '验证邮件已发到 {email}。点开邮件里的链接，再回到这里', verifyDone: '我验证好了', verifyNot: '还没有验证成功，先点开邮件里的链接', verified: '邮箱验证好了',
  importOld: '导入旧版备份', importHint: '选择旧版“导出备份”的 JSON 文件，导入到 {name} 的记录', importLocal: '导入到 {name}', importLocalHint: '这台设备上有旧版打卡留下的 {n} 天记录', oldAsk: '这台设备上有旧版打卡留下的 {n} 天记录。先导出，再发给管理员导入。', oldSave: '导出旧记录',
  app: '向阳打卡', login: '登录', register: '注册', name: '名字', email: '邮箱', password: '密码',
  namePh: '大家怎么称呼你', emailPh: 'you@example.com', passPh: '至少 8 位', show: '显示', hidePw: '隐藏',
  doLogin: '登录', doRegister: '创建账号', forgot: '忘记密码', wait: '请稍等…',
  authLead: '每一天，从日出开始', authSub: '记下工时，算好工资，换台设备接着用。',
  resetSent: '重置邮件已发到 {email}，记得看看垃圾邮件', needEmail: '先填好邮箱，再点“忘记密码”',
  eEmail: '邮箱格式不对，检查一下有没有打错', ePass: '密码至少要 8 位', eName: '写个名字吧，团队里的人靠它认出你',
  eUsed: '这个邮箱注册过了，直接登录就好', eWrong: '邮箱或密码不对', eMany: '试得太频繁了，过几分钟再来',
  eNet: '连不上网络，检查后再试', eSetup: '云端还没开通邮箱登录，请管理员完成 Firebase 设置', eRules: '云端拒绝了这次读写，请管理员更新 Firestore 规则', eOther: '没有成功（{code}），再试一次', eNoMail: '试用版不能发邮件，正式版可以',
  demo: '试用版：账号和记录只存在这个浏览器里，不会同步',
  today: '今天', records: '记录', pay: '收入', me: '我的',
  hiAm: '早上好，{name}', hiNoon: '中午好，{name}', hiPm: '下午好，{name}', hiEve: '晚上好，{name}',
  stIdle: '太阳等你叫醒', stWork: '{t} 开始，正在发光', stGoal: '今天的目标达成了', stDone: '今天辛苦了，好好休息', stRest: '休息中，回来接着发光',
  clockIn: '上班', clockOut: '下班', again: '继续上班',
  segs: '今天的时段', noSegs: '还没有打卡。按下“上班”，太阳就升起来。', now: '进行中', week: '这一周', weekSum: '{h}，出勤 {d} 天', edit: '修改', goalLeft: '离目标还有 {h}', goalOver: '超过目标 {h}',
  sumTitle: '收工！', sumBody: '今天工作了', sumEarn: '赚到 {m}', ok: '好的',
  fix: '改时间',
  prev: '上个月', next: '下个月', monthHours: '本月工时', monthDays: '出勤', days: '{n} 天', avg: '平均每天', noRec: '这个月还没有记录',
  editDay: '{d} 的时段', start: '开始', end: '结束', addSeg: '加一段', del: '删除', save: '保存', cancel: '取消', nextDay: '次日',
  vStart: '每一段都要填开始时间', vEnd: '填上结束时间', vOverlap: '时段之间有重叠，检查一下', vFuture: '结束时间不能晚于现在', edited: '手动改过',
  saved: '已保存', earned: '本月收入', rate: '时薪', perHour: '/ 小时', setRate: '设置时薪', rateNone: '设好时薪，就能看到收入',
  paid: '已付', unpaid: '待付', overpaid: '多付', markPaid: '更新已付金额', paidQ: '{m} 一共已付多少？', fillAll: '填入全额', byDay: '每天的收入', full: '已结清',
  
  
  
  working: '上班中', notWorking: '未上班', thisMonth: '本月 {h}', 
  goal: '每日目标', hours: '小时', language: '语言', account: '账号', data: '数据', imported: '导入了 {n} 天，跳过已有的 {s} 天', importBad: '这个文件不是打卡备份', exportJson: '导出备份', exportCsv: '导出表格 CSV',
  logout: '退出登录', logoutWait: '还有记录没同步完，联网后再退出', sync: '已同步', syncing: '同步中', offline: '离线，联网后自动同步', local: '仅本机',
  csv: '日期,开始,结束,小时,收入', update: '有新版本', reload: '更新', h: '小时', m: '分'
};
const en = {
  team: 'People', teamLead: 'Everyone’s hours', noMembers: 'No one else has signed up yet. Send them the link and they’ll appear here.', inviteLink: 'Send people the link. They appear here once they sign up', copyLink: 'Copy link', copied: 'Copied',
  viewing: 'Viewing {name}’s records', back: 'Back to people', hide: 'Hide', hideUser: 'Hide from list', hideQ: 'Hide {name} from the list? No records are deleted.', showHidden: 'Show {n} hidden', unhide: 'Show again',
  admin: 'Admin', askAdmin: 'To change times, ask the admin', rateByBoss: 'The admin sets your rate', paidByBoss: 'The admin updates payments', hintCal: 'Choose a day to add or edit shifts',
  long: 'This shift has run over 16 hours. Forgot to clock out?', longAsk: 'This shift has run over 16 hours. Clock out, then ask the admin to correct the time.',
  ePunchNet: 'Clocking needs a connection. Reconnect and press again', ePunchDeny: 'The cloud didn’t accept that. Check that your device sets its time automatically, then try again', ePunchChanged: 'Another device just clocked. This one is now up to date',
  verifyLead: 'Your email isn’t verified yet', verifySend: 'Send verification email', verifySent: 'Email sent to {email}. Open the link in it, then come back here', verifyDone: 'I’ve verified', verifyNot: 'Not verified yet. Open the link in the email first', verified: 'Email verified',
  importOld: 'Import old backup', importHint: 'Choose a JSON backup from the old app to add to {name}’s records', importLocal: 'Import to {name}', importLocalHint: 'This device has {n} days from the old app', oldAsk: 'This device has {n} days from the old app. Export them and send the file to the admin.', oldSave: 'Export old records',
  app: 'Sunup', login: 'Log in', register: 'Sign up', name: 'Name', email: 'Email', password: 'Password',
  namePh: 'What people call you', emailPh: 'you@example.com', passPh: 'At least 8 characters', show: 'Show', hidePw: 'Hide',
  doLogin: 'Log in', doRegister: 'Create account', forgot: 'Forgot password', wait: 'One moment…',
  authLead: 'Every day starts with a sunrise', authSub: 'Track hours, see your pay, pick up on any device.',
  resetSent: 'Reset email sent to {email}. Check spam too', needEmail: 'Enter your email first, then choose Forgot password',
  eEmail: 'That email doesn’t look right. Check for typos', ePass: 'Use at least 8 characters', eName: 'Add a name so your team can recognise you',
  eUsed: 'That email already has an account. Log in instead', eWrong: 'Email or password is incorrect', eMany: 'Too many attempts. Try again in a few minutes',
  eNet: 'No connection. Check your network and try again', eSetup: 'Email login isn’t turned on yet. Ask the admin to finish Firebase setup', eRules: 'The cloud refused that request. Ask the admin to update the Firestore rules', eOther: 'That didn’t work ({code}). Try again', eNoMail: 'The trial version can’t send email. The full version can',
  demo: 'Trial version: accounts and records stay in this browser and don’t sync',
  today: 'Today', records: 'Records', pay: 'Pay', me: 'Me',
  hiAm: 'Good morning, {name}', hiNoon: 'Good afternoon, {name}', hiPm: 'Good afternoon, {name}', hiEve: 'Good evening, {name}',
  stIdle: 'The sun is waiting for you', stWork: 'Shining since {t}', stGoal: 'You reached today’s goal', stDone: 'Great work today. Rest well', stRest: 'On a break. Come back and shine',
  clockIn: 'Clock in', clockOut: 'Clock out', again: 'Clock in again',
  segs: 'Today’s shifts', noSegs: 'No shifts yet. Clock in and the sun comes up.', now: 'now', week: 'This week', weekSum: '{h} over {d} days', edit: 'Edit', goalLeft: '{h} to go', goalOver: '{h} past your goal',
  sumTitle: 'That’s a wrap!', sumBody: 'You worked', sumEarn: 'and earned {m}', ok: 'Done',
  fix: 'Fix time',
  prev: 'Previous month', next: 'Next month', monthHours: 'Hours this month', monthDays: 'Days worked', days: '{n} days', avg: 'Daily average', noRec: 'No records this month',
  editDay: 'Shifts on {d}', start: 'Start', end: 'End', addSeg: 'Add shift', del: 'Delete', save: 'Save', cancel: 'Cancel', nextDay: 'next day',
  vStart: 'Every shift needs a start time', vEnd: 'Add an end time', vOverlap: 'Two shifts overlap. Check the times', vFuture: 'End time can’t be in the future', edited: 'edited',
  saved: 'Saved', earned: 'Earned this month', rate: 'Hourly rate', perHour: '/ hour', setRate: 'Set hourly rate', rateNone: 'Set your hourly rate to see your pay',
  paid: 'Paid', unpaid: 'Still owed', overpaid: 'Overpaid', markPaid: 'Update amount paid', paidQ: 'How much has been paid in total for {m}?', fillAll: 'Fill full amount', byDay: 'Pay by day', full: 'Fully paid',
  
  
  
  working: 'Working', notWorking: 'Off', thisMonth: '{h} this month', 
  goal: 'Daily goal', hours: 'hours', language: 'Language', account: 'Account', data: 'Data', imported: 'Imported {n} days, skipped {s} already here', importBad: 'That file isn’t a clock backup', exportJson: 'Export backup', exportCsv: 'Export CSV',
  logout: 'Log out', logoutWait: 'Some records haven’t synced. Reconnect before logging out', sync: 'Synced', syncing: 'Syncing', offline: 'Offline. Syncs when you reconnect', local: 'This device only',
  csv: 'Date,Start,End,Hours,Pay', update: 'New version ready', reload: 'Update', h: 'h', m: 'm'
};
const dict = { zh, en };
// 每个版本可以换掉自己的文案
export const extend = (o) => { Object.assign(zh, o.zh); Object.assign(en, o.en); };
export let lang = 'zh';
try { lang = localStorage.getItem('xy-lang') || (navigator.language.startsWith('zh') ? 'zh' : 'en'); } catch { /* 默认中文 */ }
// 只有一种语言的版本用它固定，不改动另一个版本保存的语言
export const lockLang = (l) => { lang = l; };
export const setLang = (l) => { lang = l; try { localStorage.setItem('xy-lang', l); } catch { /* 忽略 */ } };
export const t = (k, v = {}) => (dict[lang][k] ?? k).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? '');
