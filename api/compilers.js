export default function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, must-revalidate');
  res.status(200).json({
    c: true,
    cpp: true,
    java: true,
    python: true,
    javascript: true
  });
}
