/**
 * HRC L&D · Decision Making And Problem Solving (ELGP) · Learner Tracker
 *
 * Setup (once):
 *   1. Create a new Google Sheet. Name it "ELGP Problem Solving Tracker".
 *   2. Extensions > Apps Script. Delete everything in Code.gs and paste this whole file. Save.
 *   3. Deploy > New deployment > gear icon > Web app.
 *      Execute as: Me.  Who has access: Anyone.  Deploy, then Authorize access.
 *   4. Copy the Web app URL (ends in /exec) and paste it into dmps-course-data.js as sheetUrl.
 * Updating later: Deploy > Manage deployments > pencil > Version: New version > Deploy. The URL stays the same.
 *
 * Tabs it creates and keeps up to date:
 *   Progress        one row per learner (by Employee ID): progress, time, screen breaks, quiz, status
 *   Activity Log    sign-ins, module changes, leaving the screen, save and exit, quiz attempts
 *   Quiz Attempts   one row per attempt, with each answer marked right or wrong
 *   Resume Data     saved progress so learners can continue on any computer (hidden, do not edit)
 */
const NAVY = '#0B1E3A';

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.action === 'load' && p.id) {
    const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Resume Data');
    let state = null;
    if (sh && sh.getLastRow() > 1) {
      const rows = sh.getRange(2, 1, sh.getLastRow() - 1, 2).getValues();
      const hit = rows.find(r => String(r[0]).toLowerCase() === String(p.id).toLowerCase());
      if (hit) state = hit[1];
    }
    return ContentService.createTextOutput(JSON.stringify({ ok: true, state: state })).setMimeType(ContentService.MimeType.JSON);
  }
  return ContentService.createTextOutput('HRC ELGP Problem Solving tracker is running.');
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents);
    if (!d.id) return out('missing id');
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    writeProgress(ss, d);
    writeResume(ss, d);
    if (['heartbeat', 'page', 'autosave'].indexOf(d.event) < 0) writeLog(ss, d);
    if (d.event === 'quiz') writeQuiz(ss, d);
    return out('ok');
  } catch (err) {
    return out('error: ' + err);
  } finally {
    lock.releaseLock();
  }
}

function sheet(ss, name) { return ss.getSheetByName(name) || ss.insertSheet(name); }

function header(sh, cols) {
  if (sh.getLastRow() === 0) {
    sh.appendRow(cols);
    sh.getRange(1, 1, 1, cols.length).setFontWeight('bold').setBackground(NAVY).setFontColor('#FFFFFF').setWrap(true).setVerticalAlignment('middle');
    sh.setFrozenRows(1);
  }
}

function findRow(sh, id) {
  if (sh.getLastRow() < 2) return -1;
  const ids = sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues().map(r => String(r[0]).toLowerCase());
  const i = ids.indexOf(String(id).toLowerCase());
  return i < 0 ? -1 : i + 2;
}

function writeProgress(ss, d) {
  const sh = sheet(ss, 'Progress');
  const cols = ['Employee ID', 'Full Name', 'HRC Email', 'Started', 'Last Seen', 'Status', 'Overall %', 'Modules Done', 'Current Module', 'Time Invested', 'Times Left Screen', 'Quiz Attempts', 'Best Score', 'Last Score', 'Result', 'Completed'];
  header(sh, cols);
  sh.setFrozenColumns(2);
  const result = d.passed ? 'Passed' : (d.attempts >= 2 ? 'Not passed (2 attempts used)' : (d.attempts ? 'Retake pending' : 'Not attempted'));
  const row = [d.id, d.name, d.email, d.started ? new Date(d.started) : '', new Date(), '', (d.overall || 0) / 100, d.modulesDone || '', d.module || '',
    (d.seconds || 0) / 86400, d.breaks || 0, d.attempts || 0, d.attempts ? (d.quizBest || 0) / 100 : '', d.quizLast === '' || d.quizLast == null ? '' : d.quizLast / 100, result, d.completed ? 'Yes' : 'No'];
  let r = findRow(sh, d.id);
  if (r < 0) { sh.appendRow(row); r = sh.getLastRow(); } else sh.getRange(r, 1, 1, row.length).setValues([row]);
  sh.getRange(r, 4, 1, 2).setNumberFormat('mmm d, yyyy h:mm am/pm');
  sh.getRange(r, 7).setNumberFormat('0%');
  sh.getRange(r, 10).setNumberFormat('[h]:mm');
  sh.getRange(r, 13, 1, 2).setNumberFormat('0%');
  sh.getRange(r, 6).setFormula('=IF(E' + r + '="","",IF(NOW()-E' + r + '<5/1440,"Active now",IF(NOW()-E' + r + '<60/1440,"Idle","Offline")))');
}

function writeResume(ss, d) {
  if (!d.state) return;
  const sh = sheet(ss, 'Resume Data');
  header(sh, ['Employee ID', 'Saved Progress (do not edit)', 'Updated']);
  const r = findRow(sh, d.id);
  const row = [d.id, d.state, new Date()];
  if (r < 0) sh.appendRow(row); else sh.getRange(r, 1, 1, 3).setValues([row]);
  if (!sh.isSheetHidden()) sh.hideSheet();
}

function writeLog(ss, d) {
  const sh = sheet(ss, 'Activity Log');
  header(sh, ['Time', 'Employee ID', 'Full Name', 'Event', 'Detail', 'Overall %', 'Time Invested', 'Times Left Screen']);
  const labels = { signin: 'Signed in', module: 'Opened module', away: 'Left the screen', 'save-exit': 'Save and exit', quiz: 'Quiz attempt', reset: 'Reset progress' };
  sh.appendRow([new Date(), d.id, d.name, labels[d.event] || d.event, d.detail || '', (d.overall || 0) / 100, (d.seconds || 0) / 86400, d.breaks || 0]);
  const n = sh.getLastRow();
  sh.getRange(n, 1).setNumberFormat('mmm d, yyyy h:mm am/pm');
  sh.getRange(n, 6).setNumberFormat('0%');
  sh.getRange(n, 7).setNumberFormat('[h]:mm');
}

function writeQuiz(ss, d) {
  const sh = sheet(ss, 'Quiz Attempts');
  const ans = d.answers || [];
  header(sh, ['Time', 'Employee ID', 'Full Name', 'Attempt', 'Score', 'Result'].concat(ans.map(a => 'Q' + a.n)));
  sh.appendRow([new Date(), d.id, d.name, d.quizAttempt, (d.quizScore || 0) / 100, (d.quizScore || 0) >= 80 ? 'Pass' : 'Not yet']
    .concat(ans.map(a => (a.pick || '-') + (a.ok ? ' ✓' : ' ✗'))));
  const n = sh.getLastRow();
  sh.getRange(n, 1).setNumberFormat('mmm d, yyyy h:mm am/pm');
  sh.getRange(n, 5).setNumberFormat('0%');
}

function out(s) { return ContentService.createTextOutput(s); }
