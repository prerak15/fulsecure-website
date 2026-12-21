// Saves website form submissions to this Google Sheet and emails an alert for each one.
// This runs in Google, not in the website. Setup steps: README.md, "Website forms".

const DEFAULT_ALERT_EMAIL = 'consult@fulsecure.com';
const TIME_ZONE = 'Asia/Kolkata';
const MAX_LENGTH = 2000;

// One tab per form. The names in `fields` must match what the website sends.
// Rows are written in this order, so do not move these columns in the Sheet.
// Staff can add their own columns to the right of them.
const FORMS = {
  'Customer enquiry': {
    tab: 'Enquiries',
    alertEmail: 'consult@fulsecure.com',
    fields: ['Name', 'Mobile', 'City', 'Email', 'Cover', 'Message', 'Page'],
  },
  'POSP registration': {
    tab: 'POSP registrations',
    alertEmail: 'posp@fulsecure.com',
    fields: ['Name', 'Mobile', 'Email', 'City', 'State', 'PIN code', 'Qualification', 'Occupation', 'Experience',
      'Wants to sell', 'Existing appointment', 'Referred by', 'Message', 'Eligibility', 'Page'],
  },
};

// Run this once from the editor. It asks for permission, creates the tabs and sends a test email.
function setup() {
  Object.keys(FORMS).forEach((name) => getTab(FORMS[name]));
  MailApp.sendEmail(DEFAULT_ALERT_EMAIL, 'FulSecure website forms: test email',
    'Form alerts are working. Submissions are saved here:\n' + SpreadsheetApp.getActiveSpreadsheet().getUrl());
}

// Opening the web app URL in a browser shows this, which confirms it is deployed.
function doGet() {
  return reply({ ok: true, message: 'FulSecure form receiver is running.' });
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const form = Object.prototype.hasOwnProperty.call(FORMS, data.Form) ? FORMS[data.Form] : null;
    if (!form) return reply({ ok: false, error: 'Unknown form' });

    const values = form.fields.map((field) => clean(data[field]));
    const get = (field) => values[form.fields.indexOf(field)];
    if (!get('Name') || !get('Mobile')) return reply({ ok: false, error: 'Missing details' });

    // People cannot see the trap field, so a filled one is probably a bot.
    // The row is still saved, in case it is a real person, but no alert is sent.
    const spam = Boolean(clean(data.Trap));
    save(form, values, spam);

    if (!spam) {
      // The row is already saved, so a failed alert must not show the visitor an error.
      try {
        sendAlert(data.Form, form, values, get);
      } catch (err) {
        console.error('Saved, but the alert email failed: ' + err);
      }
    }
    return reply({ ok: true });
  } catch (err) {
    console.error('Submission failed: ' + err);
    return reply({ ok: false, error: 'Could not save' });
  }
}

function save(form, values, spam) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const received = Utilities.formatDate(new Date(), TIME_ZONE, 'yyyy-MM-dd HH:mm:ss');
    // The leading apostrophe makes Sheets store text as typed, so nobody can submit a formula.
    const cells = values.map((v) => (v ? "'" + v : ''));
    getTab(form).appendRow([received, spam ? 'Yes' : ''].concat(cells));
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }
}

function sendAlert(formName, form, values, get) {
  const lines = form.fields.map((field, i) => field + ': ' + (values[i] || '-'));
  const message = {
    to: form.alertEmail || DEFAULT_ALERT_EMAIL,
    subject: (formName + ': ' + get('Name')).replace(/\s+/g, ' ').slice(0, 150),
    body: lines.join('\n') + '\n\nAll submissions: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl(),
    name: 'FulSecure website',
  };
  const email = get('Email');
  if (/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]{2,}$/.test(email)) message.replyTo = email;
  MailApp.sendEmail(message);
}

function getTab(form) {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  const tab = book.getSheetByName(form.tab) || book.insertSheet(form.tab);
  if (tab.getLastRow() === 0) {
    tab.appendRow(['Received (IST)', 'Possible spam'].concat(form.fields));
    tab.setFrozenRows(1);
  }
  return tab;
}

function clean(value) {
  return value === undefined || value === null ? '' : String(value).trim().slice(0, MAX_LENGTH);
}

function reply(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
