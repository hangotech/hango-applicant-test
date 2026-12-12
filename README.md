# Applicant Test Portal

A camera-monitored MCQ test for job applicants.

- `index.html`: applicant test page (share this link with applicants)
- `admin.html`: admin panel for questions and results (password protected)
- `config.js`: roles, levels, alert sensitivity, and the backend URL
- `apps-script/Code.gs`: Google Apps Script backend. Data goes to a Google Sheet; camera screenshots go to a Google Drive folder.

Applicants do **not** need any account. The site is hosted on GitHub Pages.

## Setup (one time, about 10 minutes)

### 1. Backend (Google Apps Script)
1. Open https://script.google.com and click **New project**.
2. Delete the sample code and paste the whole of `apps-script/Code.gs`. Save.
3. In the function dropdown choose **setup** and click **Run**. Allow the permissions it asks for.
   This creates a Google Sheet "Hiring Test Portal Data" and a Drive folder "Hiring Test Portal Screenshots".
4. Click **Project Settings** (gear icon) → **Script properties** → **Add script property**:
   - Property: `ADMIN_PASSWORD`
   - Value: a strong password for the admin panel
5. Click **Deploy → New deployment** → type **Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**
   Click **Deploy** and copy the **Web app URL** (ends with `/exec`).

### 2. Frontend (GitHub Pages)
1. In `config.js`, set `API_URL` to the Web app URL. Commit.
2. Repo **Settings → Pages** → Source: **Deploy from a branch**, Branch: `main`, folder `/ (root)`. Save.
3. After a minute the site is live at `https://<username>.github.io/<repo>/`.
   - Applicant link: `https://<username>.github.io/<repo>/`
   - Admin link: `https://<username>.github.io/<repo>/admin.html`

### Updating the backend later
If you change `Code.gs`, use **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy**
so the same URL keeps working.

## Tuning alerts
In `config.js`:
- `SOUND_THRESHOLD` (0–100): lower = more sound alerts.
- `MOTION_THRESHOLD_PERCENT`: lower = more movement alerts.
- `SCREENSHOT_INTERVAL_SEC`: how often a camera picture is saved.
- `ALERT_COOLDOWN_SEC`: minimum gap between two alerts of the same kind.

## Notes
- Correct answers never reach the applicant's browser; scoring happens in Apps Script.
- Camera screenshots are stored privately in your Drive. The admin panel loads them through the backend.
- Applicants must agree to camera/mic monitoring before the test starts.
