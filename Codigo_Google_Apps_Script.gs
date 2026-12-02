const FILE_NAME = 'cronos_dados.json';

function getOrCreateFile() {
  const files = DriveApp.getFilesByName(FILE_NAME);
  if (files.hasNext()) return files.next();
  return DriveApp.createFile(FILE_NAME, JSON.stringify({ items: [], deleted: {}, updatedAt: 0 }), MimeType.PLAIN_TEXT);
}

function doGet(e) {
  const file = getOrCreateFile();
  const content = file.getBlob().getDataAsString() || '{"items":[],"deleted":{},"updatedAt":0}';
  return ContentService.createTextOutput(content).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const file = getOrCreateFile();
  const body = e.postData && e.postData.contents ? e.postData.contents : '{"items":[],"deleted":{},"updatedAt":0}';
  file.setContent(body);
  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
}