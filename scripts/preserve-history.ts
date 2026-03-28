import * as fs from 'fs';
import * as path from 'path';

const historyDir = path.join(__dirname, '..', 'allure-report', 'history');
const resultsHistoryDir = path.join(__dirname, '..', 'allure-results', 'history');

if (fs.existsSync(historyDir)) {
  if (!fs.existsSync(resultsHistoryDir)) {
    fs.mkdirSync(resultsHistoryDir, { recursive: true });
  }

  const files = fs.readdirSync(historyDir);
  files.forEach(file => {
    fs.copyFileSync(path.join(historyDir, file), path.join(resultsHistoryDir, file));
  });
}
