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
];

// Keep My Life pages first, followed by the remaining website pages.
module.exports = [...myLifePages, ...otherPages];
