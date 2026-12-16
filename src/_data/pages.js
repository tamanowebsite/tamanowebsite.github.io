// ==================================================
// MAIN WEBSITE PAGE REGISTRY
// My Life biography records are maintained in my-life.js.
// ==================================================

const myLifePages = require("./my-life");

const otherPages = [
  // SECTION 12: COMPLETE MEMOIR
  {
    url: "/the-road-from-ranao",
    title: "The Road from Ranao",
    heading: "The Road from Ranao",
    description: "A Life of Service, Identity, and Digital Nation Building",
    content:
      "The Road from Ranao is Ashary Tamano's complete memoir, presented as an independent publication. It preserves the original life narrative, family memories and lineage, photographs, reflections, and chronological record of service. The memoir remains the principal source for the online biographical journey.",
  },

  // SECTION 13: FAMILY HERITAGE
  {
    url: "/family",
    title: "Our Family Heritage",
    heading: "The Story of Our Family",
    description: "Preserving our ancestry and family history.",
    content:
      "Explore our family salsila, ancestral narratives, family branches, and generations.",
  },

  // SECTION 14: SALSILA COLLECTION
  {
    url: "/salsila/families",
    title: "Family Genealogies",
    heading: "The Genealogies of Connected Families",
    description:
      "Browse the individual family salsila preserved in this collection.",
    content:
      "This directory will bring together the salsila of each connected family. Each entry will have its own family page, source details, and links to the original genealogical document.",
  },

  {
    url: "/salsila/connected-families",
    title: "Connected Families",
    heading: "Documented Connections Across Families",
    description:
      "Explore relationships among families where the sources establish a connection.",
    content:
      "This section will present documented connections between family lineages. Different family traditions and conflicting accounts will be identified clearly rather than silently combined.",
  },

  {
    url: "/salsila/ancestral-lineages",
    title: "Ancestral Lineages",
    heading: "Ancestors and Generations",
    description:
      "Trace ancestral lineages through the generations recorded in the source materials.",
    content:
      "This section will organize ancestral names, generational sequences, and lineage narratives while preserving original spellings and noting gaps or uncertainties in the records.",
  },

  {
    url: "/salsila/family-branches",
    title: "Family Branches",
    heading: "Branches and Descendant Lines",
    description:
      "Explore the branches that form part of each documented family lineage.",
    content:
      "This section will help readers navigate descendant branches and their relationships to the principal family lineage, based on the available genealogical evidence.",
  },

  {
    url: "/salsila/historical-records",
    title: "Historical Records",
    heading: "Original Salsila and Supporting Records",
    description:
      "Preserving original manuscripts, scans, and references behind the genealogies.",
    content:
      "This section will provide access to original salsila documents and supporting records. Where possible, each item will include its source, date, provenance, and notes about the condition or completeness of the record.",
  },

  // SECTION 15: ARCHIVES
  {
    url: "/archives",
    title: "Family Archives",
    heading: "Memories Preserved Through Time",
    description: "Our photographs, documents, and historical records.",
    content:
      "A digital collection of family photographs, documents, memorabilia, and historical materials.",
  },

  // SECTION 16: WRITINGS
  {
    url: "/writings",
    title: "Writings and Publications",
    heading: "Ideas, Research, and Reflections",
    description: "A collection of writings and published works.",
    content:
      "Articles, essays, historical narratives, research, and selected publications.",
  },

  // SECTION 17: PROJECTS AND REFLECTIONS
  {
    url: "/projects",
    title: "Digital Heritage Projects",
    heading: "Building Digital Legacies",
    description: "Documenting digital initiatives and creative work.",
    content:
      "A record of websites, digital archives, heritage initiatives, and preservation projects.",
  },

  {
    url: "/reflections",
    title: "Culture and Reflections",
    heading: "Faith, Heritage, and Life",
    description: "Personal reflections and enduring values.",
    content:
      "Thoughts on faith, family, culture, identity, community, and the lessons of life.",
  },

  // PHOTO GALLERY
  {
    url: "/biography/photo-gallery/",
    title: "Photo Gallery",
    heading: "Photo Gallery",
    description:
      "Photographs preserving family memories, childhood, and places that shaped the journey from Ranao.",
    chapterNavigation: {
      previousUrl: "/biography/chronological-timeline/",
      previousTitle: "Chronological Timeline of Service",
    },
    sections: [
      {
        heading: "My Parents and my early childhood",
        images: [
          {
            src: "/assets/images/photo-gallery/01-my-parents-and-early-childhood.png",
            alt: "Photographs of my father, mother, and childhood.",
            caption:
              "My father, Hadji Hassan Tamano, stands at the left, while my mother, Hajjah Aspiya Saiben Tamano (Rahimahallah), is at the right. At the center above, Hadjah Rasmia Dangcal Alonto (Rahimahallah), wife of the late Gov. Madki Alonto (Rahimahullah), is shown pinning my graduation ribbon. Below, I am delivering my valedictory address.",
          },
        ],
      },
      {
        heading: "My Family",
        images: [
          {
            src: "/assets/images/photo-gallery/02-my-family.jpg",
            alt: "Family photographs from different gatherings.",
          },
        ],
      },
      {
        heading: "Ashrone & Asliah Family",
        images: [
          {
            src: "/assets/images/photo-gallery/03-ashrone-and-asliah-family.jpg",
            alt: "Photographs of the Ashrone and Asliah family.",
          },
        ],
      },
      {
        heading: "Niya & Wakil Family",
        images: [
          {
            src: "/assets/images/photo-gallery/04-niya-and-wakil-family.jpg",
            alt: "Photographs of the Niya and Wakil family.",
          },
        ],
      },
      {
        heading: "Arsie & Bamba Family",
        images: [
          {
            src: "/assets/images/photo-gallery/05-arsie-and-bamba-family.jpg",
            alt: "Photographs of the Arsie and Bamba family.",
          },
        ],
      },
      {
        heading: "Places and Memories",
        images: [
          {
            src: "/assets/images/photo-gallery/06-bacolod-grande-grand-mosjid.jpg",
            alt: "Bacolod Grande Grand Mosjid.",
          },
          {
            src: "/assets/images/photo-gallery/07-tugaya-central-masjid.jpg",
            alt: "Tugaya Central Masjid.",
          },
          {
            src: "/assets/images/photo-gallery/08-1971-msu-main-campus-aerial.jpg",
            alt: "1971 aerial view of MSU Main Campus.",
          },
          {
            src: "/assets/images/photo-gallery/09-msu-welcome-arch.jpg",
            alt: "MSU Welcome Arch.",
          },
          {
            src: "/assets/images/photo-gallery/10-msu-science-and-engineering-buildings-1973.jpg",
            alt: "MSU Science and Engineering buildings, November 30, 1973.",
          },
          {
            src: "/assets/images/photo-gallery/11-old-msu-administrative-building.jpg",
            alt: "The old MSU administrative building housing the Registrar and Cashier's Office.",
          },
          {
            src: "/assets/images/photo-gallery/12-rajah-indarapatra-hall.jpg",
            alt: "Rajah Indarapatra Hall, where I lived during my student days.",
          },
          {
            src: "/assets/images/photo-gallery/13-msu-campus-before-pines.jpg",
            alt: "A glimpse of the MSU campus before the pines reshaped its horizon.",
          },
          {
            src: "/assets/images/photo-gallery/14-apo-gazebo.jpg",
            alt: "APO Gazebo, Tambayan of Fellowship.",
          },
          {
            src: "/assets/images/photo-gallery/15-sleeping-lady-lake-lanao.jpg",
            alt: "The Sleeping Lady overlooking Lake Lanao.",
          },
        ],
      },
    ],
  },

  // LEGACY OF THREE HOMELANDS
  {
    url: "/salsila/legacy-of-three-homelands",
    title: "Legacy of Three Homelands",
    heading: "Legacy of Three Homelands",
    description:
      "Datu Amoran and the Ancestral Roots of Bacolod-Kalawi, Tugaya, and Taraka",

    sections: [
      {
        heading: "The Ancestral Foundation",
        paragraphs: [
          "The story begins with Datu Amoran sa Bacolod Grande, identified in the surviving descendant chart as the earliest known ancestor of this family lineage. The record names four sons: Salacop, Amai Tibook, Abayol, and Pako.",
          "Of these four sons, Salacop's descendants are the most extensively documented in the surviving record. Through his family lines, the genealogy connects several later branches associated with Bacolod-Kalawi, Tugaya, and Taraka.",
          "The five faces depicted in the accompanying commemorative illustration are not authentic portraits of the ancestors. No photographs or paintings of these men were preserved in the available record. The faces are respectful visual reconstructions, created to give an imagined representation to names remembered through relationships and oral memory.",
        ],
      },
      {
        heading: "Salacop and the Two Family Lines",
        paragraphs: [
          "Salacop's family record identifies two women: Pagayo, an iTarakaan, and Mandi, an iBacolodn. These designations preserve the places with which the family was associated and provide clues to the geographical roots of the descendants.",
          "With Pagayo, Salacop had four children: Dayansiri, Randa, Misil, and Rambai. With Mandi, his children were Maongki, Prang, and Adi.",
          "Salacop therefore occupies a central place in this genealogy. His two family lines, through Pagayo and Mandi, connect the descendants recorded in the succeeding generations.",
        ],
      },
      {
        heading: "The Maongki Branch",
        paragraphs: [
          "Maongki, daughter of Salacop and Mandi, married Capalan, and they had a daughter named Pamoki.",
          "Pamoki later married Sultan Biston. Their union produced three recorded children: H. Mariam Biston Rago; H. Farouk (Pantawagas) Biston, who later served as mayor of Bacolod-Kalawi; and H. Salima (Toronan) Biston Ditucalan.",
          "The recorded descent runs from Salacop to Maongki and Capalan, then to Pamoki and Sultan Biston, and from that union to Mariam Biston Rago, Farouk (Pantawagas) Biston, and Salima (Toronan) Biston Ditucalan.",
          "This branch shows how the descendants of Salacop and Mandi became connected with the Biston, Rago, and Ditucalan family lines.",
        ],
      },
      {
        heading: "The Dayansiri Branch",
        paragraphs: [
          "Dayansiri, daughter of Salacop and Pagayo, married Amai Bitiyara. Their recorded children were Bitiyara, Sheikh Amanoddin, Pandara Qadi, Abdul Quddus, and Pki.",
          "From Bitiyara came a line that would later connect with the Diamla and Macaraya clans. The record identifies Mangtoma (Cali a Diamla sa Tugaya) as the only child of Bitiyara and Macaraya. This line eventually produced the Tamano clan.",
          "From Sheikh Amanoddin came a wider family branch, a line that became connected with other families through marriage and kinship over the generations.",
          "The recorded line of Pandara Qadi begins with Zakiya, whose children were Fatima, Judge Abuali, Nobaisa, Sinawi, and Kharis. Tracing this branch upward connects it to Dayansiri, then to Salacop, and ultimately to Datu Amoran of Bacolod Grande.",
          "Abdul Quddus is also listed among Dayansiri's children. Although the record identifies him as having no children, his name remains part of the documented household and deserves its place in the genealogy.",
          "Pki is another of Dayansiri's recorded children. Her three recorded descendants were Dalapi, Rakma, and Haira. Her inclusion is significant because women are often omitted or forgotten in older genealogical accounts. Here, Pki is remembered by name and recognized as someone who carried the family line forward.",
        ],
      },
      {
        heading: "One Ancestral Root, Many Family Branches",
        paragraphs: [
          "When these branches are traced upward, their relationships become clearer. The Bitiyara, Amanoddin, Cali sa Bacolod, Abdul Quddus, and Pki lines, together with Maongki's Biston descendants, are not simply unrelated surnames appearing in separate family records.",
          "They converge through Salacop and lead back to the same earliest known ancestor: Datu Amoran sa Bacolod Grande.",
          "This shared ancestry provides a point of connection for families whose present-day surnames and places of residence may differ. The descendants became associated with Bacolod-Kalawi, Tugaya, Taraka, and other communities. What may appear to be separate family histories can, when traced through the available genealogical record, be understood as parts of a wider network of kinship.",
        ],
      },
      {
        heading: "The Other Sons of Datu Amoran",
        paragraphs: [
          "The surviving record clearly identifies three other sons of Datu Amoran: Amai Tibook, Abayol, and Pako. However, their descendants have not yet been filled in.",
          "This absence must not be interpreted as proof that their family lines ended. It simply means that the corresponding branches have not yet been recovered or documented in the materials presently available.",
          "Their names remain in the ancestral record, and their descendants may yet be identified through additional genealogical documents and reliable family testimony.",
        ],
      },
      {
        heading: "When Might Datu Amoran Have Lived?",
        paragraphs: [
          "The manuscript offers an estimated period for Datu Amoran's lifetime using a rough generational calculation of twenty-five years per generation.",
          "Based on that method, his birth may have been around 1775, with a possible window between 1745 and 1805. This would place him somewhere between the late eighteenth century and the first half of the nineteenth century.",
          "These dates are estimates, not confirmed historical facts. They remain open to revision should older records or reliable family testimony become available.",
        ],
      },
      {
        heading: "Three Homelands, One Shared Heritage",
        paragraphs: [
          "Rediscovering Datu Amoran is more than adding another name to the top of a family tree. It restores a shared point of origin and helps explain how several family lines associated with Bacolod-Kalawi, Tugaya, and Taraka belong to a wider story of kinship extending across Mindanao.",
          "The descendants may carry different surnames today. Their family histories may have developed in different communities, through different marriages and circumstances. Yet the surviving genealogy brings them back to one ancestral root.",
        ],
        closing:
          "Different branches. Different surnames. Three homelands. One shared ancestry.",
      },
    ],
  },

  // TWO SISTERS, MANY HOMELANDS
  {
    url: "/salsila/two-sisters-many-homelands",
    title: "Two Sisters, Many Homelands",
    heading: "Two Sisters, Many Homelands",
    description:
      "How Dayansiri and Maongki Linked Marawi, Lanao del Sur, and Families Across Mindanao",

    sections: [
      {
        heading: "Two Sisters, One Ancestral Root",
        paragraphs: [
          "Some family stories are carried by rulers and titles. Others travel quietly through the women who married into new households and raised children who, generations later, turn out to be everyone's cousin. That's the story of Dayansiri and Maongki.",
          "Both women trace back to the same root: Amoran, then Salacop. From Salacop's marriage to Pagayo (iTarakaan) came Dayansiri. From his marriage to Mandi (iBacolodn) came Maongki. Two branches from one root, growing in different directions but never really losing the connection.",
          "On their own, the Dayansiri and Maongki lines might look like separate households with separate stories. Put them side by side, though, and a bigger picture appears.",
          "Dayansiri married Amai Bitiyara, and from that union came the Bitiyara, Shiekh Amanoddin, Pandara Qadi, AbdulQuddus and Pki.",
          "Maongki, meanwhile, had a daughter named Pamoki with Capalan. Pamoki married Sultan Biston, and that's where the Rago, Biston, and Ditucalan branches come from.",
          "From there, the descendants spread into Taraka, Tugaya, Bacolod-Kalawi, Marawi City, and other towns across Lanao del Sur and Mindanao. No single event caused this spread; it happened the way most families grow: through marriage, migration, public service, and everyday life across generations.",
          "This is really why Dayansiri and Maongki's story is worth telling. Two daughters from the same ancestral house ended up with descendants scattered across many different homelands. Trace the lines far enough back, and families who think of themselves as unrelated today might discover they share the same great-grandmothers.",
          "A genealogy, in the end, isn't just a list of names. It's a record of belonging. In the branches that grew from Dayansiri and Maongki, you find families, towns, and generations all tied together by two women whose descendants carried their name far past the homes they were born into.",
        ],
      },
      {
        heading: "Generations of Learning, Leadership, and Service",
        paragraphs: [
          "The story doesn't stop at family trees. Over the generations, the descendants of Dayansiri and Maongki went on to make their mark in leadership, scholarship, public service, and just about every other professional field you can name.",
          "Among their descendants: a university president, plus men and women who served in national, regional, provincial, city, and municipal government. Some became men in uniform, elected officials, senior administrators, policymakers, judges, legal officers, and public servants whose work reached communities well beyond their own.",
          "Education runs deep in this family too: school administrators, university officials, professors, researchers, teachers, and scholars, several holding doctoral degrees across different fields.",
          "Others devoted themselves to Islamic learning: ulama who taught religion, studied Shariah, astronomy and science, and guided their communities morally and spiritually. Alongside them came lawyers (including Sharia lawyers), counselors, mediators, and advocates working within both Philippine law and Muslim personal laws.",
          "Then there are the engineers, architects, accountants, auditors, economists, planners, and IT specialists, along with professionals in business and finance. In medicine, the family counts physicians, nurses, pharmacists, dentists, and medical technologists among its ranks, serving in hospitals, clinics, and communities.",
          "Still others built careers in agriculture, development work, social welfare, communications, culture, security, and private enterprise. Some took on the quieter but no less important role of writer, researcher, and heritage advocate, keeping the family's history alive for the generations that come after.",
          "These accomplishments span different eras, professions, and places, but they all trace back to the same extended family. Through their descendants, Dayansiri and Maongki became ancestral links to generations of educators, scholars, professionals, and public servants.",
          "And maybe that's the real lesson in all this: the influence of two women can outlast their own lifetimes by a long, long way. Dayansiri and Maongki never built a single institution themselves, yet their descendants went on to lead institutions, educate communities, run governments, interpret laws, heal the sick, design and build, preserve faith and culture, and serve the public in more ways than anyone could count.",
        ],
      },
    ],
  },
];

// Keep My Life pages first, followed by the remaining website pages.
module.exports = [...myLifePages, ...otherPages];
