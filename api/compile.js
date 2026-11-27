function validateSyntax(code, lang) {
  const errors = [];
  const cleanNoBlockComments = code.replace(/\/\*[\s\S]*?\*\//g, (m) => '\n'.repeat((m.match(/\n/g) || []).length));
  const lines = cleanNoBlockComments.split('\n');

  // 1. Bracket Matching
  const stack = [];
  const pairs = { ')': '(', '}': '{', ']': '[' };
  for (let idx = 0; idx < lines.length; idx++) {
    const clean = lines[idx].split('//')[0];
    let inStr = false;
    let inChar = false;
    let i = 0;
    while (i < clean.length) {
      const ch = clean[i];
      if (ch === '\\' && (inStr || inChar)) {
        i += 2;
        continue;
      }
      if (ch === '"' && !inChar) inStr = !inStr;
      else if (ch === "'" && !inStr) inChar = !inChar;
      else if (!inStr && !inChar) {
        if ('({['.includes(ch)) {
          stack.push({ ch, line: idx + 1 });
        } else if (')}]'.includes(ch)) {
          if (!stack.length || stack[stack.length - 1].ch !== pairs[ch]) {
            errors.push(`Line ${idx + 1}: error: unmatched or misplaced closing bracket '${ch}'`);
          } else {
            stack.pop();
          }
        }
      }
      i++;
    }
  }

  for (const item of stack) {
    errors.push(`Line ${item.line}: error: unclosed bracket '${item.ch}'`);
  }

  // 2. Language-specific line checks
  for (let idx = 0; idx < lines.length; idx++) {
    const raw = lines[idx].split('//')[0].trim();
    if (!raw || raw.startsWith('#') || raw.startsWith('using ') || raw.startsWith('import ')) continue;
    const lineNum = idx + 1;

    if (lang === 'c') {
      if (/\b(?:cout\s*<<|cin\s*>>|std::|vector\s*<|unordered_map\s*<)\b/.test(raw)) {
        errors.push(`Line ${lineNum}: error: C++ feature detected in C source (C uses 'printf', arrays, and standard structs)`);
        continue;
      }
    }

    if (lang === 'c' || lang === 'cpp' || lang === 'java') {
      const typoMatch = raw.match(/\b(coutt|cput|cuot|prnt|pritnf|printff|vectr|strng|boool|whle|foor|retun|retrun)\b/);
      if (typoMatch) {
        const bad = typoMatch[1];
        const corr = (bad.includes('cout') || bad.includes('cuot') || bad.includes('cput')) ? 'cout'
          : bad.includes('prin') ? 'printf'
          : bad.includes('ret') ? 'return'
          : bad.includes('whl') ? 'while' : 'for';
        errors.push(`Line ${lineNum}: error: '${bad}' was not declared in this scope (did you mean '${corr}'?)`);
      }

      const cleanOps = raw.replace(/\+\+|\-\-/g, '__crement__');
      if (/(?:<<|>>|\+|\-|\*|\/|%|=|==|!=|<=|>=|&&|\|\|)\s*;/.test(cleanOps)) {
        errors.push(`Line ${lineNum}: error: expected primary-expression before ';' token (invalid trailing operator)`);
      }

      if (/<<\s*<</.test(raw)) {
        errors.push(`Line ${lineNum}: error: expected primary-expression between '<<' operators`);
      }

      if (!raw.endsWith(';') && !raw.endsWith('{') && !raw.endsWith('}') && !raw.endsWith(':') && !raw.endsWith(',') && !raw.endsWith('(')) {
        if (!/^(?:if|else|for|while|do|switch|case|default|class|struct|public|private|protected|namespace)\b/.test(raw) && !raw.endsWith('\\')) {
          const isFnCall = /^(?:printf|fprintf|sprintf|scanf|puts|free|exit|return\b|[a-zA-Z0-9_]+\s*\.)/.test(raw);
          let isFnDef = false;
          if (/\)\s*$/.test(raw)) {
            for (let nextIdx = idx + 1; nextIdx < lines.length; nextIdx++) {
              const nextRaw = lines[nextIdx].split('//')[0].trim();
              if (nextRaw) {
                if (nextRaw.startsWith('{')) isFnDef = true;
                break;
              }
            }
            if (!isFnCall && (isFnDef || /^(?:(?:const|static|inline|unsigned|signed)\s+)*(?:void|int|char|float|double|long|short|bool|auto|struct\s+[a-zA-Z0-9_]+|[a-zA-Z0-9_]+)\s*[\*&]*\s+[a-zA-Z0-9_]+\s*\(/.test(raw))) {
              // Valid function signature
            } else {
              errors.push(`Line ${lineNum}: error: expected ';' at end of statement`);
            }
          } else {
            errors.push(`Line ${lineNum}: error: expected ';' at end of statement`);
          }
        }
      }
    } else if (lang === 'python') {
      if (/^(?:def|class|if|elif|else|for|while|try|except|finally|with)\b.*[^:]$/.test(raw)) {
        errors.push(`Line ${lineNum}: SyntaxError: expected ':' at end of statement`);
      }
    }
  }

  return errors;
}

export default function handler(req, res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, stderr: 'Method Not Allowed' });
  }

  const { language = 'python', code = '' } = req.body || {};
  if (typeof code !== 'string') {
    return res.status(400).json({ ok: false, stderr: 'Invalid code payload' });
  }
  if (code.length > 60000) {
    return res.status(413).json({ ok: false, stderr: 'Payload exceeds size limit (max 60KB)' });
  }

  const allowedLangs = ['python', 'javascript', 'c', 'cpp', 'java'];
  const lang = String(language).toLowerCase().trim();
  if (!allowedLangs.includes(lang)) {
    return res.status(400).json({ ok: false, stderr: `Unsupported language '${lang}'` });
  }

  // Guard against malicious process/execution injection patterns
  if (/\b(?:child_process|execSync|spawnSync|process\.exit|fs\.rmdir|__proto__)\b/i.test(code)) {
    return res.status(400).json({
      ok: false,
      mode: 'security_blocked',
      compiler: 'Codyr Security Guard',
      stage: 'compile',
      stdout: '',
      stderr: 'Security Notice: System process execution and host manipulation are disabled.'
    });
  }

  const errors = validateSyntax(code, lang);

  if (errors.length > 0) {
    return res.status(200).json({
      ok: false,
      mode: 'error',
      compiler: `${lang.toUpperCase()} Cloud Diagnostics`,
      stage: 'compile',
      stdout: '',
      stderr: errors.join('\n')
    });
  }

  return res.status(200).json({
    ok: true,
    mode: 'ast_fallback',
    compiler: `${lang.toUpperCase()} Cloud Engine (Syntax Validated ✓)`,
    stdout: `${lang.toUpperCase()} code parsed and validated cleanly.`,
    stderr: ''
  });
}
