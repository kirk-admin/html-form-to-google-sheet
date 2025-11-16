function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    let name = '';
    let email = '';
    let phone = '';
    let department = '';
    
    if (e.postData && e.postData.contents) {
      try {
        const data = JSON.parse(e.postData.contents);
        name = data.name || '';
        email = data.email || '';
        phone = data.phone || '';
        department = data.department || '';
      } catch (jsonError) {
        name = e.parameter.name || '';
        email = e.parameter.email || '';
        phone = e.parameter.phone || '';
        department = e.parameter.department || '';
      }
    } else {
      name = e.parameter.name || '';
      email = e.parameter.email || '';
      phone = e.parameter.phone || '';
      department = e.parameter.department || '';
    }
    
    const timestamp = new Date();
    
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Timestamp', 'Name', 'Email', 'Phone', 'Department']);
      const phoneColumn = sheet.getRange('D:D');
      phoneColumn.setNumberFormat('@');
    }
    
    const lastRow = sheet.getLastRow() + 1;
    
    sheet.getRange(lastRow, 1).setValue(timestamp);
    sheet.getRange(lastRow, 2).setValue(name);
    sheet.getRange(lastRow, 3).setValue(email);
    
    const phoneCell = sheet.getRange(lastRow, 4);
    phoneCell.setNumberFormat('@STRING@');
    phoneCell.setValue(' ' + phone);
    
    sheet.getRange(lastRow, 5).setValue(department);
    
    const output = ContentService
      .createTextOutput(JSON.stringify({
        'status': 'success',
        'message': 'Data saved successfully'
      }))
      .setMimeType(ContentService.MimeType.JSON);
    
    return output;
  } catch (error) {
    const output = ContentService
      .createTextOutput(JSON.stringify({
        'status': 'error',
        'message': error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
    
    return output;
  }
}

function doOptions(e) {
  return ContentService
    .createTextOutput('')
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({
      'status': 'success',
      'message': 'Google Apps Script is running. Use POST method to submit data.'
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

