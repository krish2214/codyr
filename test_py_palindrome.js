const fs = require('fs');
const html = fs.readFileSync('c:/Users/lenovo/OneDrive/Documents/Desktop/code-visualizer-prototype/index.html', 'utf8');
const scriptContent = html.match(/<script>([\s\S]*?)<\/script>/)[1];

global.localStorage = { getItem: () => null, setItem: () => {} };
global.document = {
  getElementById: (id) => ({
    value: id === 'customTestInput' ? 's="racecar"' : '',
    innerText: '',
    innerHTML: '',
    style: {},
    dataset: {},
    classList: { add: () => {}, remove: () => {} },
    appendChild: () => {},
    addEventListener: () => {}
  }),
  querySelectorAll: () => [],
  createElement: () => ({ appendChild: () => {}, classList: { add: () => {} } })
};
global.window = global;
global.window.location = { search: '', href: '' };
global.location = global.window.location;

eval(scriptContent);
currentLang = 'python';

const pyCode = `def isPalindrome(s):
    left = 0
    right = len(s) - 1
    while left < right:
        if s[left] != s[right]:
            return False
        left += 1
        right -= 1
    return True

s = "racecar"
isPalindrome(s)`;

try {
  const res = parseAndTrace(pyCode);
  console.log('Steps count:', res.steps.length);
  console.log('Analogy:', res.detectedAnalogy.title);
  for (let s of res.steps) {
    console.log('L' + (s.lineIdx + 1) + ':', s.statement, 'left=' + s.scope.left, 'right=' + s.scope.right, '->', s.explanation);
  }
} catch (e) {
  console.error('CATCH ERROR:', e);
}
