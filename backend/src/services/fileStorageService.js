function fileToUrl(file) {
  return '/uploads/' + file.filename;
}

function filesToUrls(files) {
  if (!files) return [];
  return files.map(fileToUrl);
}

module.exports = { fileToUrl, filesToUrls };
