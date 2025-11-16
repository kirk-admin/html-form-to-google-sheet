# Google Apps Script Setup Instructions

This guide will walk you through setting up Google Apps Script to receive form submissions and save them to a Google Sheet.

## Step 1: Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Click on "Blank" to create a new spreadsheet
3. Name your spreadsheet (e.g., "User Information Form Data")
4. Keep this sheet open - you'll need it in the next steps

## Step 2: Create Google Apps Script Project

1. In your Google Sheet, click on **Extensions** → **Apps Script**
2. A new tab will open with the Apps Script editor
3. Delete any default code in the editor
4. Copy and paste the code from `Code.gs` file into the editor
5. Click **File** → **Save** (or press Ctrl+S / Cmd+S)
6. Name your project (e.g., "Form Submission Handler")

## Step 3: Deploy as Web App

1. In the Apps Script editor, click on **Deploy** → **New deployment**
2. Click the gear icon (⚙️) next to "Select type" and choose **Web app**
3. Configure the deployment:
   - **Description**: Enter a description (e.g., "Form Submission Handler v1")
   - **Execute as**: Select **Me** (your email address)
   - **Who has access**: Select **Anyone** (important for form submissions)
4. Click **Deploy**
5. You may be prompted to authorize the app:
   - Click **Authorize access**
   - Choose your Google account
   - Click **Advanced** → **Go to [Project Name] (unsafe)**
   - Click **Allow** to grant permissions
6. After authorization, you'll see a deployment dialog with a **Web app URL**
7. **Copy this URL** - you'll need it for the HTML form

## Step 4: Update HTML Form with Script URL

1. Open `index.html` in a text editor
2. Find this line:
   ```javascript
   const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';
   ```
3. Replace `'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE'` with your actual Web app URL (keep the quotes)
4. Save the file

## Step 5: Test the Setup

1. Open `index.html` in a web browser
2. Fill out the form with test data
3. Click Submit
4. Go back to your Google Sheet
5. You should see the data appear in the sheet with a timestamp

## Troubleshooting

### Form submission not working

- **Check the URL**: Make sure the Google Apps Script URL is correctly pasted in `index.html`
- **Check permissions**: Ensure the web app is deployed with "Anyone" access
- **Check browser console**: Open browser developer tools (F12) and check for any error messages

### Data not appearing in sheet

- **Check the sheet**: Make sure you're looking at the correct Google Sheet
- **Check script execution**: In Apps Script editor, go to **Executions** to see if there are any errors
- **Check permissions**: The script needs permission to edit the sheet

### CORS errors

- Google Apps Script handles CORS automatically when deployed as a web app
- If you see CORS errors, make sure you're using the deployed web app URL, not the script editor URL

## Updating the Script

If you need to update the script code:

1. Make changes in the Apps Script editor
2. Click **Deploy** → **Manage deployments**
3. Click the edit icon (pencil) next to your deployment
4. Update the version number or create a new version
5. Click **Deploy**
6. The URL will remain the same, but it will use the updated code

## Security Notes

- The web app URL allows anyone with the link to submit data to your sheet
- Consider adding additional validation or authentication if handling sensitive data
- Regularly review the data in your Google Sheet
- You can revoke access by deleting the deployment in Apps Script

