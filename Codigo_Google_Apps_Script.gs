// Cole este código no Google Apps Script (script.google.com) vinculado ao seu Google Drive
// Depois clique em: Implantar -> Nova implantação -> App da Web
// Executar como: Eu | Quem pode acessar: Qualquer pessoa

const FILE_NAME = 'cronos_dados.json';

function getOrCreateFile() {
  const files = DriveApp.getFilesByName(FILE_NAME);
  if (files.hasNext()) {
    return files.next();
  }
  const initial = JSON.stringify({ items: [], deleted: {}, updatedAt: 0 });
  return DriveApp.createFile(FILE_NAME, initial, MimeType.PLAIN_TEXT);
}

function doGet(e) {
  try {
    const file = getOrCreateFile();
    const content = file.getBlob().getDataAsString() || '{"items":[],"deleted":{},"updatedAt":0}';
    return ContentService.createTextOutput(content).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ error: err.toString(), items: [], deleted: {}, updatedAt: 0 }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doPost(e) {
  try {
    const body = (e && e.postData && e.postData.contents) ? e.postData.contents : '{"items":[],"deleted":{},"updatedAt":0}';
    JSON.parse(body);
    const file = getOrCreateFile();
    file.setContent(body);
    return ContentService.createTextOutput(JSON.stringify({ status: 'ok', savedAt: Date.now() }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ status: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
