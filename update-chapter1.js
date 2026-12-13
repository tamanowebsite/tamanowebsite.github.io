const fs = require('fs');
const path = require('path');
const dataPath = path.join('src', '_data', 'pages.js');
const templatePath = path.join('src', 'page.njk');

let data = fs.readFileSync(dataPath, 'utf8');
const start = data.indexOf('    url: "/biography/children-of-ranao",');
if (start < 0) throw new Error('Could not find the existing Children of Ranao entry in pages.js.');
const next = data.indexOf('\n  },\n  {', start);
if (next < 0) throw new Error('Could not locate the end of the existing chapter entry.');
const replacement = `    url: "/biography/children-of-ranao",
    title: "The Children of Ranao",
    heading: "The Children of Ranao",
    description: "Tugaya, Bacolod Grande, family roots, salsila, childhood, and the values of home.",
    sections: [
      {
        heading: "A Childhood by the Lake",
        paragraphs: [
          "I was born in 1956 in the artisan town of Tugaya, a place where history is not only remembered but carved. The rhythm of daily life rose and fell with the tapping of chisels, the hum of hand-turned lathes, and the quiet concentration of craftsmen shaping okir designs into wood and brass. Every curve and pattern carried a story older than memory itself.",
          "My father was born of two lineages, half Tugayan and half Grandean, while my mother was fully Grandean. Their marriage brought together two communities bound by the same lake, the same faith, and a shared understanding of dignity, honor, and belonging.",
          "Although Tugaya was my birthplace, it was not where I spent my childhood. My earliest memories come from Bacolod Grande, the neighboring town where my parents chose to raise their children. The road between Tugaya and Bacolod was short, yet to a child they felt like two different worlds: Tugaya, alive with craft and trade, and Bacolod Grande, quieter and rooted in community life beside the lake.",
          "In Bacolod Grande, the world was smaller and more intimate. Everyone felt familiar. Everyone felt connected. In many ways, everyone was family.",
          "We played barefoot on dusty paths, climbed mango trees under the afternoon sun, and raced through narrow streets until sunset. Even when Lake Lanao was not in sight, its presence could be felt in the breeze and in the rhythm of our days.",
          "Each morning, the call to prayer from the masjid drifted through the community as the sun rose over East Masiu. Faith was not something taught only in words. It was part of the air we breathed, the ground we walked upon, and the silence we respected.",
          "In Bacolod Grande, a child did not belong only to a family. A child belonged to the whole community. The elders watched over us because the conduct of one child reflected upon the honor of the wider family and clan. Respect was observed, discipline was modeled, and values were lived."
        ]
      },
      {
        heading: "Salsila: My Father's Lineage",
        paragraphs: [
          "In Maranao life, to know one's salsila is to know one's roots. It is more than a family record: it is identity, duty, and living memory. It connects the past to the present and the present to those yet unborn.",
          "I carry the lineage of Cali a Diamla of Bacolod Grande and Zaalik Salisip of Tugaya. Their names form part of the family history that shaped my sense of belonging and responsibility."
        ],
        generations: [
          { label: "First Generation", names: "Cali a Diamla ↔ Zaalik Salisip" },
          { label: "Second Generation", names: "Abdulwahab • Habib • Kobra • Hassan ↔ Aspiya • Salipada • Sahraman • Anuar • Bukhari" },
          { label: "Third Generation", names: "Children of Hassan and Aspiya: Ashimah • Ashary ↔ Rocaya • Ashary ↔ Sohra • Abdulbasit • Nurhanna • Zohria • Socrie" },
          { label: "Fourth Generation", names: "My children: Ashrone ↔ Ashliya; Roseniya ↔ Abdulwakil; Arshad ↔ Najerah; Sahara (Batabor line from Rorogagus, Marawi City)." },
          { label: "Fifth Generation", names: "My grandchildren: Nur Ashiyah • Ashriya; Sittie Waniya • Waliya • Walid • Wakila • Washim; Nureen Zayna • Zuhayr." }
        ],
        closing: "This genealogy is not preserved for pride alone. It is preserved for remembrance, so that those who follow may know whose faith runs in their veins, whose prayers echo behind them, and whose footsteps silently prepared their path forward."
      },
      {
        heading: "The Rhythm of Home",
        paragraphs: [
          "Our home in Bacolod Grande was filled with the honest music of simple living: rice being pounded in wooden mortars, children laughing from yard to yard, mothers calling their sons home before the Maghrib adhan, and gas lamps flickering when night embraced the land.",
          "There was no electricity and no television. Yet life was full in ways that machines could never provide. Meals were shared with neighbors who entered our home as naturally as sunlight. Weddings were community celebrations, sometimes lasting for days, with kulintang music echoing into the night.",
          "Ramadan brought sacred discipline and collective joy. After the day's fast, the nights came alive with tarawi prayers. Before dawn, men walked through the streets striking bamboo poles to wake the faithful for suhoor.",
          "These were more than customs. They were foundations. Without my knowing it, they shaped a quiet strength that would later support me in Manila, in Jeddah, and in the demanding work of public service."
        ]
      },
      {
        heading: "Bacolod Grande Central Elementary School: The First Calling",
        paragraphs: [
          "In 1961, I entered Bacolod Grande Central Elementary School, a small institution at the heart of our community. Our classrooms were simple, with wooden desks worn by time, chalkboards that had seen better days, and teachers whose discipline was firm but whose hearts were kind.",
          "We studied English and Filipino, and also learned to read and write Arabic. We memorized multiplication tables and verses of the Qur'an side by side. Education was not a choice between the modern and the sacred. It gave space to both.",
          "Even at that young age, something inside me stirred. Before I fully understood what leadership meant, I was beginning to learn its responsibilities. The lessons of school were joined by the example of family and community."
        ]
      },
      {
        heading: "A Shared Childhood, A Quiet Forming",
        paragraphs: [
          "What stands out now is not only what I achieved, but what we shared. We grew up listening to stories told by elders, including stories from the Darangen, accounts of distant lands, and tales of ancient heroes.",
          "We were taught the meaning of maratabat, not as arrogance, but as the responsibility to guard one's name through integrity. Unspoken rules guided us: bow to elders, speak with restraint, work early, and behave in a way that reflects the honor of one's family.",
          "In every action, discipline was quietly present. Without knowing it, our character was being formed."
        ]
      },
      {
        heading: "The Child Who Would One Day Serve",
        paragraphs: [
          "Many Maranao children of my generation grew into women and men shaped by duty, not simply because it was demanded, but because service to family, community, and faith was woven into everyday life.",
          "Before I entered a government office, before I sat in meetings, and before I left for foreign lands, I was already learning leadership at home, by the lake, in the shadow of the masjid, and under the watchful eyes of elders I respected.",
          "I was, and always will be, a child of Ranao, shaped by its waters, grounded in its culture, and guided by my faith. The road ahead would be long and demanding, but its beginning was quiet and rooted in Lanao soil and in the values that would define every chapter of my life."
        ]
      }
    ]`;
data = data.slice(0, start) + replacement + data.slice(next);
fs.writeFileSync(dataPath, data, 'utf8');

const template = `---
layout: base.njk
pagination:
  data: pages
  size: 1
  alias: item
permalink: "{{ item.url }}/index.html"
eleventyComputed:
  title: "{{ item.title }}"
---

<section class="legacy-section">
  <div class="container">
    <p class="section-label">ASHARY TAMANO DIGITAL HERITAGE</p>
    <h2>{{ item.heading }}</h2>
    <p>{{ item.description }}</p>
  </div>
</section>

<section class="intro-section container">
  {% if item.sections %}
    <article class="chapter-content">
      {% for section in item.sections %}
        <section class="chapter-section">
          <h2>{{ section.heading }}</h2>
          {% for paragraph in section.paragraphs %}
            <p>{{ paragraph }}</p>
          {% endfor %}
          {% if section.generations %}
            <div class="genealogy-list">
              {% for generation in section.generations %}
                <div class="genealogy-generation">
                  <h3>{{ generation.label }}</h3>
                  <p>{{ generation.names }}</p>
                </div>
              {% endfor %}
            </div>
          {% endif %}
          {% if section.closing %}<p>{{ section.closing }}</p>{% endif %}
        </section>
      {% endfor %}
    </article>
    <nav class="chapter-pagination" aria-label="Chapter navigation">
      <a href="/biography/">← My Life Overview</a>
      <a href="/biography/awakening-leadership/">Next Chapter: Awakening Leadership →</a>
    </nav>
  {% else %}
    <h2>{{ item.title }}</h2>
    {% for paragraph in item.content | split("\\n\\n") %}
      <p>{{ paragraph }}</p>
    {% endfor %}
    <p style="margin-top:25px;">This section is being developed as part of our ongoing family digital heritage project.</p>
  {% endif %}
</section>
`;
fs.writeFileSync(templatePath, template, 'utf8');
console.log('Chapter 1 content and page template updated.');
