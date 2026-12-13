const fs = require('fs');
const path = require('path');

const pagesPath = path.join('src', '_data', 'pages.js');
let pages = fs.readFileSync(pagesPath, 'utf8');
const marker = '    url: "/biography/awakening-leadership",';
const start = pages.indexOf(marker);
if (start === -1) throw new Error('Could not find the Chapter 2 entry in src/_data/pages.js. No files were changed.');
const nextEntry = pages.indexOf('\n  {\n    url:', start + marker.length);
if (nextEntry === -1) throw new Error('Could not locate the entry following Chapter 2. No files were changed.');

const chapter3 = `    url: "/biography/msu-and-manila",
    title: "MSU Years and the Road to Manila",
    heading: "MSU Years, Brotherhood, and the Road to Manila (1972–1978)",
    description: "University life, campus leadership, brotherhood, graduation, and the first steps toward a career in public service.",
    chapterNavigation: {
      previousUrl: "/biography/awakening-leadership/",
      previousTitle: "Chapter 2: Awakening Leadership",
      nextUrl: "/biography/public-service/",
      nextTitle: "Chapter 4: First Steps in Public Service"
    },
    sections: [
      {
        heading: "MSU: Entering a Wider World (1972–1977)",
        paragraphs: [
          "In 1972, after hearing that I had passed the MSU scholarship examination, I stepped into a new world: Mindanao State University in Marawi City. I arrived as a first-year college student and as the first graduate of Tugaya Institute to receive a full scholarship at MSU. I carried the pride of my family, the hopes of my community, and the determination to make the most of an opportunity that had opened before me.",
          "MSU was larger than anything I had known. Its dormitories and classrooms brought together students from different parts of Mindanao. Conversations moved across languages and experiences, and ideas were exchanged beyond the lessons in the classroom. The lake was still nearby, but the world had widened. Childhood was behind me. Adulthood had begun.",
          "I enrolled in the College of Business Administration and eventually majored in Economics. The classrooms were demanding. Our professors did not simply ask what we knew; they encouraged us to ask why things were the way they were. We studied markets, development, and institutions in a Mindanao still wrestling with inequality and unrest. Education began to feel less like abstract theory and more like a tool for understanding, and eventually transforming, the realities around us.",
          "My education at MSU did not happen only inside the classroom. It also took shape on parade grounds and drill fields, on debate stages and in contest halls, inside student organizations, and within a brotherhood that would stay with me for life."
        ]
      },
      {
        heading: "Beyond Books: The Life of a Campus Leader",
        paragraphs: [
          "My college years were not confined to academics and drills. During my first years at MSU, from 1972 to 1973, I took an active part in extracurricular activities. The campus offered many opportunities for students to develop their abilities and confidence.",
          "I joined oration and declamation contests, where words had to be carefully chosen and delivered with conviction. Quiz bees and the Battle of the Brains tested our knowledge and quick thinking. Indoor games and activities at the old MSU Social Hall gave students opportunities to build camaraderie and confidence.",
          "These experiences taught me to think on my feet, speak before an audience, and represent more than myself whenever I stood on stage. They were early rehearsals for the public life that awaited me."
        ]
      },
      {
        heading: "OBAS: Organizing the Business Administration Students",
        paragraphs: [
          "By 1976, my involvement in student life took a more formal path. I was elected Vice President of the MSU Organization of Business Administration Students (OBAS). It was an opportunity to help shape the academic and organizational life of business students on campus.",
          "In OBAS, we organized activities that strengthened academic excellence, fostered unity among business students, and represented our college in broader university affairs.",
          "Serving as OBAS Vice President sharpened my skills in coordination, planning, and negotiation. It showed me that leadership within an institution is about making systems work, not only for oneself but for many."
        ]
      },
      {
        heading: "Alpha Phi Omega: Brotherhood in Service",
        paragraphs: [
          "Also in 1976, I made a decision that would influence not only my college life but the rest of my journey. I joined Alpha Phi Omega (APO), a service fraternity built on three cardinal principles: Leadership, Friendship, and Service.",
          "It was in APO that much of my earlier training in Scouting, student government, ROTC, and organizational work found a spiritual home. APO called for more than fellowship. It called for serving communities, helping organize events, supporting university and civic activities, and learning to work with people of different backgrounds while upholding a shared code of honor.",
          "APO was not simply a social group. It was a formative brotherhood. Through it, I saw how leadership, friendship, and service could be blended into one continuous way of life. That pattern would echo throughout my later years in government and development work."
        ]
      },
      {
        heading: "Graduation: Ready and Not Ready (1977)",
        paragraphs: [
          "By 1977, my years at MSU drew to a close. I completed my degree in Business Administration, major in Economics.",
          "At graduation, I felt two things at once. I was ready because MSU had given me a strong academic foundation, leadership experience, and a deeper understanding of society. Yet I was not fully ready, because I knew that the world beyond Marawi moved differently: faster, harsher, and with less familiarity.",
          "I carried with me the values of my Maranao upbringing: respect, restraint, faith, and dignity. I also carried the skills developed through student leadership and fraternity life. Still, I knew that the real testing ground lay ahead."
        ]
      },
      {
        heading: "First Steps into the Professional World: PNB MSU Marawi Branch",
        paragraphs: [
          "After graduation, I took my first job at the Philippine National Bank (PNB), MSU Marawi Branch. For a young graduate, it was a respectable and promising beginning.",
          "Inside the bank, I encountered a different kind of discipline: the discipline of numbers, records, and procedures. Each day demanded precision. I learned that a misplaced figure could undo an entire day's work, that processes mattered as much as results, and that customers remembered not only how efficiently they were served but also how sincerely.",
          "Banking trained me in accuracy, consistency, and accountability. The experience was valuable. Yet, as the days passed, something inside me grew restless. I respected the work, but my heart was being drawn toward planning, development, and public service. I wanted to take part in decisions that could shape communities, not only balance accounts.",
          "PNB taught me an important truth: sometimes, the first job is not the destination. It is the mirror that shows us where we truly belong."
        ]
      },
      {
        heading: "A Bold Decision: Leaving Lanao for Manila (1978)",
        paragraphs: [
          "After only a few months at the bank, I made a difficult but decisive choice. I resigned from PNB. I left Marawi and Lanao, and traveled to Manila.",
          "Manila seemed, in many ways, the opposite of the world I had known: noisy, crowded, and relentlessly moving, with glaring contrasts between wealth and poverty. It was a place where anonymity was the norm, and no one knew your name or story unless you proved yourself.",
          "For someone raised in Bacolod Grande, Tugaya, Malabang, and Marawi, Manila was unsettling. But it was also rich with possibilities."
        ]
      },
      {
        heading: "Manila and the MBA: Learning a New Language of Power",
        paragraphs: [
          "In 1978, I enrolled in the Master of Business Administration (MBA) program at Philippine Christian University (PCU). The classroom was different from MSU. I studied alongside young professionals from the private sector, people already working in government agencies, and ambitious individuals seeking to advance in corporate and public institutions.",
          "The environment pushed me to expand my thinking. Discussions moved beyond theory into the realities of policy, management, and governance. I learned to think in systems, seeing how different parts of an institution affect one another. I began to understand policy analysis and how decisions ripple through communities, as well as the dynamic relationship between public institutions and economic development.",
          "I also came to understand that leadership is not only technical. It carries a moral responsibility. Manila was no longer just a physical place. It became a training ground for a new kind of service."
        ]
      },
      {
        heading: "SPDA: Finding Purpose in Public Service",
        paragraphs: [
          "Later in 1978, while continuing my MBA studies, I joined the Southern Philippines Development Administration (SPDA), initially as a Researcher. For the first time, I was part of an organization directly involved in the socioeconomic development of Mindanao. It felt as if the road had curved and brought me back to my roots, this time from the vantage point of policy and planning.",
          "Within six months, I was promoted to Research Assistant. The promotion affirmed that I was moving in the right direction.",
          "Those early years at SPDA taught me that public service required both competence and integrity; research must not end on paper but should inform real decisions; development work demanded an understanding of the people affected by policies; and leadership often began long before anyone received a formal title.",
          "In Manila, far from Lanao, I found my calling more clearly: to serve in government, help build institutions, and bring the voice and perspective of Muslim Filipinos into spaces where they were often forgotten or misunderstood."
        ]
      },
      {
        heading: "Looking Back: From Campus to Capital",
        paragraphs: [
          "Looking back, the years from MSU to Manila, from 1972 to 1978, were not simply a sequence of events. They were a turning point.",
          "I entered MSU as a young scholar from Tugaya, shaped by the lake, my clan, and my faith. I left as a graduate seasoned by student leadership, the brotherhood of APO, and the demands of campus life.",
          "I arrived in Manila as an outsider. But through MBA studies and work at SPDA, I began to see how I could contribute to nation-building. The road from Ranao had only begun to unfold. Ahead lay a deeper immersion into the machinery of government, where policy, politics, and personal conviction would test not only what I had learned, but who I had become."
        ]
      }
    ]`;
pages = pages.slice(0, start) + chapter3 + pages.slice(nextEntry);
fs.writeFileSync(pagesPath, pages, 'utf8');

const templatePath = path.join('src', 'page.njk');
let template = fs.readFileSync(templatePath, 'utf8');
const oldNav = `    <nav class="chapter-pagination" aria-label="Chapter navigation">
      <a href="/biography/">← My Life Overview</a>
      <a href="/biography/awakening-leadership/">Next Chapter: Awakening Leadership →</a>
    </nav>`;
const newNav = `    <nav class="chapter-pagination" aria-label="Chapter navigation">
      {% if item.chapterNavigation %}
        <a href="{{ item.chapterNavigation.previousUrl }}">← {{ item.chapterNavigation.previousTitle }}</a>
        <a href="{{ item.chapterNavigation.nextUrl }}">{{ item.chapterNavigation.nextTitle }} →</a>
      {% else %}
        <a href="/biography/">← My Life Overview</a>
        <a href="/biography/awakening-leadership/">Next Chapter: Awakening Leadership →</a>
      {% endif %}
    </nav>`;
if (!template.includes(oldNav)) throw new Error('Could not find the existing chapter navigation block in src/page.njk. Chapter data was updated; template was not changed.');
template = template.replace(oldNav, newNav);
fs.writeFileSync(templatePath, template, 'utf8');

console.log('Chapter 3 content and chapter navigation installed successfully.');
console.log('Next run: npm run build');
