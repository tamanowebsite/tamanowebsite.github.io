const fs = require('fs');
const path = require('path');

const pagesPath = path.join(__dirname, 'src', '_data', 'pages.js');
const current = fs.readFileSync(pagesPath, 'utf8');

const oldText = `content: "Born in Tugaya and raised in Bacolod Grande, Ashary Tamano's journey led from the shores of Lake Lanao to Mindanao State University, public service in Manila, nearly two decades in Jeddah, and a return to the Philippines. This biographical account follows the experiences, decisions, and convictions that shaped that journey. It is drawn from his memoir, The Road from Ranao."`;

const newText = `content: "I was born in Tugaya, Lanao del Sur, in 1956, and grew up in Bacolod Grande, in the heart of the Maranao homeland. My early years were shaped by family, faith, education, and the traditions of our people. The shores of Lake Lanao and the communities of Ranao were more than the setting of my childhood. They became the foundation of my identity and the values that would guide my life.\\n\\nMy journey took me from the classrooms of Lanao to Mindanao State University in Marawi, then to Manila, where I began a career in public service. Over the years, I worked in government planning and administration, information systems, and institutional development. My years in the Office on Muslim Affairs became a defining chapter of my professional life and led to my recognition as a Career Executive Service Officer, CESO IV.\\n\\nIn 2000, I moved to Jeddah, Saudi Arabia. There, I entered a new chapter in information technology, working in e-commerce, website and multimedia development, networking, and systems administration. Those years broadened my professional experience and gave me a different perspective on life, service, and the Filipino community abroad.\\n\\nI eventually returned home, bringing with me the knowledge and experience I had gained overseas. My work in digital systems and public service continued, including my involvement in technology initiatives for Muslim Filipino communities and the development of digital heritage platforms.\\n\\nBut this is not simply a record of positions held, places visited, or professional achievements. It is also a story of family, friendships, faith, challenges, decisions, and the people who became part of the journey.\\n\\nI remain a child of Ranao, shaped by its history and culture, and grateful for the opportunities that allowed me to serve, learn, and contribute.\\n\\nThis section of the Tamano Digital Heritage project brings together the different chapters of that journey. It is a personal record for my family, a historical account for future generations, and a reflection on a life that continues to find meaning in service, knowledge, and heritage."`;

if (!current.includes(oldText)) {
  console.error('The original My Life Overview text was not found. No file was changed.');
  console.error('Make sure this package is being run against the current project version.');
  process.exit(1);
}

fs.writeFileSync(pagesPath, current.replace(oldText, newText), 'utf8');
console.log('My Life Overview content updated successfully.');
