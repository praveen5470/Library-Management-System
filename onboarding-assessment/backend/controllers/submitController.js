const fs = require('fs');
const path = require('path');

const SUBMISSIONS_FILE = path.join(__dirname, '..', 'data', 'submissions.json');

function ensureFileExists() {
  try {
    if (!fs.existsSync(SUBMISSIONS_FILE)) {
      fs.writeFileSync(SUBMISSIONS_FILE, JSON.stringify([]), 'utf-8');
    }
  } catch (err) {
    console.error('Failed to ensure submissions file exists', err);
  }
}

function readSubmissions() {
  ensureFileExists();
  const raw = fs.readFileSync(SUBMISSIONS_FILE, 'utf-8');
  try {
    return JSON.parse(raw);
  } catch (_err) {
    return [];
  }
}

function writeSubmissions(list) {
  fs.writeFileSync(SUBMISSIONS_FILE, JSON.stringify(list, null, 2), 'utf-8');
}

const submitForm = (req, res, next) => {
  try {
    const { name, email, company, message, consent } = req.body || {};

    // Basic validation
    const errors = {};
    if (!name || String(name).trim().length < 2) errors.name = 'Name is required';
    const emailRegex = /[^@\s]+@[^@\s]+\.[^@\s]+/;
    if (!email || !emailRegex.test(String(email))) errors.email = 'Valid email is required';
    if (consent !== true && consent !== 'true') errors.consent = 'Consent is required';

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ error: 'Validation failed', errors });
    }

    const submissions = readSubmissions();

    const record = {
      id: `sub_${Date.now()}`,
      name: String(name).trim(),
      email: String(email).trim().toLowerCase(),
      company: company ? String(company).trim() : '',
      message: message ? String(message).trim() : '',
      consent: true,
      createdAt: new Date().toISOString(),
    };

    submissions.push(record);
    writeSubmissions(submissions);

    return res.status(201).json({ success: true, record });
  } catch (error) {
    next(error);
  }
};

module.exports = { submitForm };