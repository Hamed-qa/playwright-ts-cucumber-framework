import * as fs from 'fs';
import * as path from 'path';
import * as nodemailer from 'nodemailer';
import * as dotenv from 'dotenv';

dotenv.config();

const summaryPath = path.join(__dirname, '..', 'allure-report', 'widgets', 'summary.json');
const summary = JSON.parse(fs.readFileSync(summaryPath, 'utf-8'));

const { failed, broken, skipped, passed, total } = summary.statistic;
const duration = (summary.time.duration / 1000).toFixed(1);
const passRate = total > 0 ? ((passed / total) * 100).toFixed(1) : '0';
const status = failed > 0 || broken > 0 ? '❌ FAILED' : '✅ PASSED';
const date = new Date().toLocaleDateString('en-GB');

const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family: Arial, sans-serif; padding: 20px; background: #f5f5f5;">
  <div style="max-width: 600px; margin: auto; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
    <div style="background: ${failed > 0 || broken > 0 ? '#e53935' : '#43a047'}; padding: 20px; color: white;">
      <h2 style="margin: 0;">Test Execution Report ${status}</h2>
      <p style="margin: 4px 0 0;">${date}</p>
    </div>
    <div style="padding: 24px;">
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
        <tr>
          <td style="padding: 12px; text-align: center; background: #e8f5e9; border-radius: 6px;">
            <div style="font-size: 28px; font-weight: bold; color: #43a047;">${passed}</div>
            <div style="color: #555;">Passed</div>
          </td>
          <td style="width: 8px;"></td>
          <td style="padding: 12px; text-align: center; background: #ffebee; border-radius: 6px;">
            <div style="font-size: 28px; font-weight: bold; color: #e53935;">${failed}</div>
            <div style="color: #555;">Failed</div>
          </td>
          <td style="width: 8px;"></td>
          <td style="padding: 12px; text-align: center; background: #fff3e0; border-radius: 6px;">
            <div style="font-size: 28px; font-weight: bold; color: #fb8c00;">${broken}</div>
            <div style="color: #555;">Broken</div>
          </td>
          <td style="width: 8px;"></td>
          <td style="padding: 12px; text-align: center; background: #f5f5f5; border-radius: 6px;">
            <div style="font-size: 28px; font-weight: bold; color: #757575;">${skipped}</div>
            <div style="color: #555;">Skipped</div>
          </td>
        </tr>
      </table>
      <p style="margin: 8px 0;"><strong>Total Tests:</strong> ${total}</p>
      <p style="margin: 8px 0;"><strong>Pass Rate:</strong> ${passRate}%</p>
      <p style="margin: 8px 0;"><strong>Duration:</strong> ${duration}s</p>
    </div>
  </div>
</body>
</html>`;

async function sendEmail() {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });

  await transporter.sendMail({
    from: process.env.SMTP_USER,
    to: process.env.EMAIL_TO,
    subject: `[Test Report] ${status} - ${passed}/${total} passed (${date})`,
    html
  });

  console.log(`📧 Report email sent to ${process.env.EMAIL_TO}`);
}

sendEmail().catch(err => {
  console.error('Failed to send email:', err.message);
  process.exit(1);
});
