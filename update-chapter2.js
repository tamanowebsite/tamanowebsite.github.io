const fs = require("fs");
const path = require("path");

const dataPath = path.join("src", "_data", "pages.js");
let source = fs.readFileSync(dataPath, "utf8");

const marker = 'url: "/biography/awakening-leadership"';
const markerIndex = source.indexOf(marker);
if (markerIndex === -1) {
  throw new Error("Could not find the Awakening Leadership entry in pages.js. No files were changed.");
}

const objectStart = source.lastIndexOf("{", markerIndex);
let depth = 0;
let inString = false;
let stringChar = "";
let escaped = false;
let objectEnd = -1;

for (let i = objectStart; i < source.length; i++) {
  const ch = source[i];
  if (inString) {
    if (escaped) escaped = false;
    else if (ch === "\\") escaped = true;
    else if (ch === stringChar) inString = false;
    continue;
  }
  if (ch === '"' || ch === "'" || ch === "`") {
    inString = true;
    stringChar = ch;
    continue;
  }
  if (ch === "{") depth++;
  if (ch === "}") {
    depth--;
    if (depth === 0) { objectEnd = i + 1; break; }
  }
}
if (objectEnd === -1) throw new Error("Could not safely locate the biography entry.");

const replacement = `{
    url: "/biography/awakening-leadership",
    title: "Awakening Leadership",
    heading: "Awakening Leadership: Malabang and Tugaya (1967–1972)",
    description: "The formative years of independence, responsibility, student leadership, discipline, and the scholarship that opened the way to Mindanao State University.",
    sections: [
      {
        heading: "A New Chapter in Malabang",
        paragraphs: [
          "The boy who once ran barefoot along the quiet paths of Bacolod Grande did not remain a boy for long. In 1967, life shifted once again. My family moved to Malabang, bringing a new environment, a new school, and a wider view of the world around me.",
          "I enrolled for my first year of high school at Jamiatul Philippine Al-Islamia. It was more structured, more outward-looking, and more demanding than anything I had known before. Malabang felt different: wider and busier, closer to the outer currents of Mindanao. The people spoke with a different rhythm, the streets moved faster, and the classrooms expected more.",
          "In that newness, something inside me began to awaken. For the first time, I felt the quiet stirring of independence. I was no longer simply a child of Bacolod Grande. I was becoming a young man who had to walk his own path, earn his own place, and build his own name."
        ]
      },
      {
        heading: "The Return to Tugaya",
        paragraphs: [
          "After a year in Malabang, I returned to Tugaya, this time not as a visiting child but as a student standing on the threshold of maturity. From 1968 to 1972, I continued my high school education at Tugaya Institute, now MSU-Tugaya.",
          "Though the streets were familiar and the faces known, I was no longer the same boy who had once merely observed life. I walked the corridors of Tugaya Institute with a deeper awareness, sensing that I was being prepared for something greater.",
          "I felt it in the quiet mornings as I passed the workshops of craftsmen shaping okir designs. I felt it when the wind from the lake whispered through the trees. Tugaya was no longer just my home. It had become my training ground."
        ]
      },
      {
        heading: "The First Taste of Leadership",
        paragraphs: [
          "Leadership did not come to me with applause. It arrived quietly, almost without announcement, in the form of responsibility. From 1967 to 1968, I was chosen as a Patrol Leader in the Boy Scouts, participating in community activities and regional jamborees.",
          "The uniform I wore and the duties I carried were not merely decorative. They taught me to guide younger members, act with discipline, lead by example, and remain accountable even when no one was watching.",
          "Without knowing it, I was already learning one of the most important lessons of my life: leadership is not about a title. It is about character."
        ]
      },
      {
        heading: "Student Government: Trust Bestowed by Peers",
        paragraphs: [
          "By 1970–1971, my classmates entrusted me with greater responsibility. I was elected Vice President of the Student Government of Tugaya Institute, my first formal leadership role given not by teachers or institutions, but by my own peers.",
          "The following school year, 1971–1972, I was elected again, this time as Student Government President. That trust humbled me. To lead students was not simply to stand before them. It meant listening to their concerns, representing their voices, defending their rights, and balancing order with compassion.",
          "It was here that I came to understand that authority is not domination. Authority is trust given by others, and that trust, once given, must be honored with integrity."
        ]
      },
      {
        heading: "The Discipline of the Uniform",
        paragraphs: [
          "Alongside student leadership was an even sterner teacher: Philippine Military Training, now known as CAT. In 1971, I was appointed Company Commander, entrusted with leading my fellow cadets in drills, discipline, and conduct. In 1972, I was promoted to Corps Commander, carrying responsibility for a larger body of students.",
          "Under the scorching sun and through long hours of formation, I learned clarity in command, composure under pressure, order in the midst of confusion, and courage without arrogance.",
          "The synchronized footsteps of the corps, the sharp commands, and the unwavering stances were more than military exercises. They were shaping my inner backbone. The boy once cooled by the lake breeze was being forged by discipline and structure."
        ]
      },
      {
        heading: "Salutatorian of Tugaya Institute",
        paragraphs: [
          "Through this union of discipline and dedication came a moment of culmination. In 1972, I graduated from Tugaya Institute as Salutatorian.",
          "It was an honor not only for me, but also for my family, my teachers, and the entire community of Tugaya. The small town that had shaped me now looked upon me with pride, and I carried Tugaya in my heart wherever I would go.",
          "Yet, as significant as that moment was, the most unforgettable memory was still to come."
        ]
      },
      {
        heading: "The Day the Air Itself Spoke My Name",
        paragraphs: [
          "After graduation, our batch traveled to Mindanao State University in Marawi City to take the competitive MSU Scholarship Examination. Students from all over Mindanao gathered there, each carrying a different dream and a different prayer.",
          "Then the days passed, and life returned to its normal pace. One afternoon, while I was playing basketball with my friends, I saw someone running toward me, breathless, eyes wide, and hands waving urgently.",
          "“Ashary! Your name... your name was on the radio! You passed the MSU scholarship exam!”",
          "For a moment, the world stood still. Out of all the graduates of Tugaya Institute, I alone had passed. More than that, I had become the first Tugaya Institute graduate to be granted a full scholarship at MSU.",
          "My name had travelled through the airwaves, across the very lands where I had once walked barefoot as a child of Ranao. In that moment, the lake that shaped my childhood, the discipline of Tugaya, the prayers of my parents, the guidance of my teachers, and the quiet will growing within me seemed to come together.",
          "It was more than joy. It was confirmation. A door had opened, and beyond that door was a world larger than I had ever imagined."
        ]
      },
      {
        heading: "The Boy on the Edge of Destiny",
        paragraphs: [
          "I was still standing in Tugaya, still under its sky, still breathing its air. But in my heart, I had already stepped beyond it.",
          "Ahead of me lay Mindanao State University, the wider world of ideas, leadership, and new responsibilities, and eventually Manila, Jeddah, and a life of service to the people I carried in my blood.",
          "For now, I was still a young Maranao son of Ranao. But the path had unfolded, and I was finally ready to walk it."
        ]
      }
    ]
  }`;

source = source.slice(0, objectStart) + replacement + source.slice(objectEnd);
fs.writeFileSync(dataPath, source, "utf8");

const templatePath = path.join("src", "page.njk");
let template = fs.readFileSync(templatePath, "utf8");
const oldPagination = `<nav class="chapter-pagination" aria-label="Chapter navigation">
      <a href="/biography/">← My Life Overview</a>
      <a href="/biography/awakening-leadership/">Next Chapter: Awakening Leadership →</a>
    </nav>`;
const newPagination = `<nav class="chapter-pagination" aria-label="Chapter navigation">
      {% if item.url == "/biography/children-of-ranao" %}
        <a href="/biography/">← My Life Overview</a>
        <a href="/biography/awakening-leadership/">Next Chapter: Awakening Leadership →</a>
      {% elif item.url == "/biography/awakening-leadership" %}
        <a href="/biography/children-of-ranao/">← Previous Chapter: The Children of Ranao</a>
        <a href="/biography/msu-and-manila/">Next Chapter: MSU Years and the Road to Manila →</a>
      {% endif %}
    </nav>`;
if (template.includes(oldPagination)) {
  template = template.replace(oldPagination, newPagination);
  fs.writeFileSync(templatePath, template, "utf8");
} else {
  console.log("Note: chapter pagination block was not changed because its expected original text was not found.");
}
console.log("Chapter 2 content installed in pages.js.");
