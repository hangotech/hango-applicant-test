// ===== Portal settings — edit these =====
window.PORTAL_CONFIG = {
  // Paste your Google Apps Script Web app URL here (ends with /exec)
  API_URL: 'https://script.google.com/macros/s/AKfycbySWoaSe1EMRLg1Ou3UE7IAwoggYc9hdU7sEIk-o7GsKL9M4g0STUOkyE97f5t6SKZUrg/exec',

  COMPANY_NAME: 'Hango Tech',

  ROLES: ['Designer', 'Video Editor', 'Data Analytics Intern', 'Content Writer', 'Social Media Manager'],
  LEVELS: ['Fresher', 'Intermediate', 'Experienced'],

  // Seconds between camera screenshots
  SCREENSHOT_INTERVAL_SEC: 15,

  // Sound alert: 0–100. Lower = more sensitive (more alerts).
  SOUND_THRESHOLD: 25,

  // Movement alert: % of the camera picture that must change. Lower = more sensitive.
  MOTION_THRESHOLD_PERCENT: 18,

  // Minimum gap between two alerts of the same type, in seconds
  ALERT_COOLDOWN_SEC: 10
};
