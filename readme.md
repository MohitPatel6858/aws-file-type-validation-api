# AWS File Validation API — Frontend

A clean, minimal, professional frontend for an AWS Serverless File Validation pipeline (**API Gateway → Lambda → S3**). Built with plain HTML, CSS, and JavaScript — no frameworks, no build tools.

Inspired by the visual language of Stripe, Linear, and Vercel: lots of white space, restrained color, and typography that does the work instead of decoration.

---

## Files

```
aws-file-validation-minimal/
├── index.html      # Page structure
├── style.css       # Visual design
├── script.js       # Upload logic, validation, fetch calls
└── README.md       # This file
```

Each concern lives in its own file by design — no inline styles or scripts.

---

## Configuration

Open **`script.js`** and set your API Gateway invoke URL at the top of the file. This is the only line you need to change:

```js
const API_BASE_URL = "https://your-api-id.execute-api.your-region.amazonaws.com";
```

The app sends requests to `POST {API_BASE_URL}/upload`.

---

## API contract

**Request**

```http
POST /upload
Content-Type: application/json
```

```json
{
  "filename": "resume.pdf",
  "fileContent": "<base64 string>"
}
```

**Expected response**

```json
{
  "filename": "resume.pdf",
  "message": "File validated and stored successfully.",
  "region": "ap-south-1",
  "accepted": true
}
```

- `accepted` (boolean) drives the Accepted / Rejected badge. If your Lambda omits it, the frontend falls back to checking whether `message` contains the word "reject".
- Any non-2xx response, or a network error, triggers an error toast using `message` from the response body when available.

---

## Running locally

No build step required.

```bash
# option 1
open index.html

# option 2 — serve over http (recommended if your API enforces CORS from a specific origin)
npx serve .
# or
python3 -m http.server 8080
```

---

## Design decisions

- **Color** is used sparingly and with intent: blue for the primary action, green/red only for accepted/rejected states. Everything else is neutral gray on a near-white background.
- **Typography** (Inter) and spacing carry the hierarchy — section titles, labels, and values are differentiated by weight and size, not by extra borders or boxes.
- **Motion** is limited to short fades and hover states. Nothing spins, glows, or auto-plays.
- **Layout** is a single centered column (max-width 900px) so the eye never has to search for what's next.

---

## Validation rules

- Accepted file types: `.pdf`, `.txt` (enforced both via the file picker's `accept` attribute and a JavaScript check).
- Maximum file size: 10 MB client-side (`MAX_FILE_SIZE_BYTES` in `script.js`) — adjust to match your API Gateway payload limit.
- History table shows the 10 most recent uploads, newest first.

---

## Accessibility

- Dropzone is keyboard-operable (`Tab` to focus, `Enter`/`Space` to open the file picker).
- All interactive elements have visible focus states.
- Toasts are announced via `aria-live="polite"`.
- Color choices meet standard contrast guidelines for body text and UI labels.

---

## License

Free to use and adapt for your own project.