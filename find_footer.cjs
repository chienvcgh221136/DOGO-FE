
const fs = require('fs');
const lines = fs.readFileSync('C:/Users/Admin/.gemini/antigravity-ide/brain/d2aa8274-486f-40de-9b53-10b2c427fcc9/.system_generated/logs/transcript.jsonl', 'utf8').split('\n');

for(let line of lines) {
  if(line.includes('Footer.tsx') && line.includes('function Footer')) {
     const data = JSON.parse(line);
     // it could be in data.content or inside tool_calls
     const str = JSON.stringify(data);
     const match = str.match(/export default function Footer[\\s\\S]*?}\\n/g);
     if (match) {
         console.log(match[0].substring(0, 1500));
         break;
     }
  }
}

