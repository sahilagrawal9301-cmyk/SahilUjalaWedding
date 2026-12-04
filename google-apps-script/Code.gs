function doPost(e) {
  try {
    const payload = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const props = PropertiesService.getScriptProperties();
    const expected = props.getProperty("RSVP_WEBHOOK_TOKEN");
    const spreadsheetId = props.getProperty("RSVP_SPREADSHEET_ID");
    if (!expected || !spreadsheetId || payload.token !== expected) {
      return output({ ok: false, error: "Unauthorized or not configured" });
    }
    if (payload.choice !== "Attending" && payload.choice !== "Unable to attend") {
      return output({ ok: false, error: "Invalid response" });
    }
    const sheet = SpreadsheetApp.openById(spreadsheetId).getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(["Submitted At", "Response"]);
    sheet.appendRow([payload.submittedAt || new Date().toISOString(), payload.choice]);
    return output({ ok: true });
  } catch (err) {
    return output({ ok: false, error: "Unable to save response" });
  }
}
function output(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}