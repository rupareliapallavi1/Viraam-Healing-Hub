# Viraam Healing Hub — Google Form & Google Sheet Setup Guide

This website is built so every appointment booking can be submitted through **Google Forms** and automatically saved as a row inside a **Google Sheet** (Google Excel Sheet).

---

## Option A: Connect a Google Form (Recommended — 2 Minutes)

1. Go to [Google Forms](https://forms.google.com) and create a new form titled **Viraam Healing Hub — Appointment Booking**.
2. Add these **Short answer** questions (exact names optional, order doesn't matter):
   - `Full Name`
   - `Phone Number`
   - `Email`
   - `Healing Therapy`
   - `Session Mode`
   - `Preferred Date`
   - `Preferred Time Slot`
   - `Duration & Charges`
   - `Notes / Intention`
3. Click the **Responses** tab → click **Link to Sheets** → create a new Google Sheet.
   - Every submission will now automatically appear in that Google Sheet! (You can download it as `.xlsx` Excel anytime via **File → Download → Microsoft Excel (.xlsx)**.)

### To show the Google Form inside the "Google Form View" tab:
1. Click **Send** → **`<>` Embed HTML**.
2. Copy the `src="..."` URL ending in `?embedded=true`.
3. Open `script.js` and paste it into:
   ```js
   embedUrl: "https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform?embedded=true",
   ```

### To connect the styled "Quick Booking Form" directly to your Google Sheet:
1. In your Google Form editor, click **⋮ (More)** → **Get pre-filled link**.
2. Fill each question with a test label (like `NAME`, `PHONE`, etc.), click **Get link**, and copy the link.
3. Open that link in Notepad:
   - Replace `/viewform?...` with `/formResponse` to get your `actionUrl`.
   - Copy each `entry.XXXXXXXXX` ID for your fields.
4. Paste them into `CONFIG.googleForm` in `script.js`:
   ```js
   googleForm: {
     actionUrl: "https://docs.google.com/forms/d/e/YOUR_FORM_ID/formResponse",
     embedUrl: "https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform?embedded=true",
     entries: {
       name: "entry.111111111",
       phone: "entry.222222222",
       email: "entry.333333333",
       service: "entry.444444444",
       mode: "entry.555555555",
       date: "entry.666666666",
       time: "entry.777777777",
       charges: "entry.888888888",
       notes: "entry.999999999"
     }
   },
   ```

---

## Option B: Direct Google Sheet via Apps Script (No Form Required)

If you prefer sending data straight to a Google Sheet without creating a Form:

1. Create a Google Sheet with row 1 headers:
   `Submitted At | Name | Phone | Email | Therapy | Duration | Charges | Mode | Date | Time | Notes`
2. Go to **Extensions → Apps Script**, paste:
   ```javascript
   function doPost(e) {
     const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
     const d = JSON.parse(e.postData.contents);
     sheet.appendRow([
       d.submittedAt, d.name, d.phone, d.email, d.service,
       d.duration, d.charges, d.mode, d.date, d.time, d.notes
     ]);
     return ContentService.createTextOutput(JSON.stringify({ ok: true }))
       .setMimeType(ContentService.MimeType.JSON);
   }
   ```
3. Click **Deploy → New deployment → Web app** (`Execute as: Me`, `Who has access: Anyone`).
4. Paste the Web App URL into `CONFIG.googleSheetAppsScriptUrl` inside `script.js`.

---

## Editing Charges, Phone, or Instagram Link

Open `script.js` and edit the `CONFIG` block at the top:
- `instagramUrl`: replace with your exact Instagram page URL (`https://www.instagram.com/yourhandle/`)
- `phone` & `whatsappNumber`: update whenever ready
- `services`: change any healing `duration` or `price` and the entire website + pricing table updates automatically.
