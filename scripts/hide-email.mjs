// Scrambles an email address for src/data/links.yaml. Usage: npm run hide-email -- you@example.com
const email = process.argv[2];
if (!email?.includes('@')) throw new Error('Usage: npm run hide-email -- you@example.com');
console.log([...btoa(email)].reverse().join(''));
