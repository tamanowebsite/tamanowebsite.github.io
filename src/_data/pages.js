// ==================================================
// MAIN WEBSITE PAGE REGISTRY
// My Life biography records are maintained in my-life.js.
// ==================================================

const myLifePages = require("./my-life");

const otherPages = [
  // SECTION 12: COMPLETE MEMOIR
  {
    "url": "/the-road-from-ranao",
    "title": "The Road from Ranao",
    "heading": "The Road from Ranao",
    "description": "A Life of Service, Identity, and Digital Nation Building",
    "content": "The Road from Ranao is Ashary Tamano's complete memoir, presented as an independent publication. It preserves the original life narrative, family memories and lineage, photographs, reflections, and chronological record of service. The memoir remains the principal source for the online biographical journey."
  },

  // SECTION 13: FAMILY HERITAGE
  {
    "url": "/family",
    "title": "Our Family Heritage",
    "heading": "The Story of Our Family",
    "description": "Preserving our ancestry and family history.",
    "content": "Explore our family salsila, ancestral narratives, family branches, and generations."
  },

  // SECTION 14: SALSILA COLLECTION
  {
    "url": "/salsila/families",
    "title": "Family Genealogies",
    "heading": "The Genealogies of Connected Families",
    "description": "Browse the individual family salsila preserved in this collection.",
    "content": "This directory will bring together the salsila of each connected family. Each entry will have its own family page, source details, and links to the original genealogical document."
  },

  {
    "url": "/salsila/connected-families",
    "title": "Connected Families",
    "heading": "Documented Connections Across Families",
    "description": "Explore relationships among families where the sources establish a connection.",
    "content": "This section will present documented connections between family lineages. Different family traditions and conflicting accounts will be identified clearly rather than silently combined."
  },

  {
    "url": "/salsila/ancestral-lineages",
    "title": "Ancestral Lineages",
    "heading": "Ancestors and Generations",
    "description": "Trace ancestral lineages through the generations recorded in the source materials.",
    "content": "This section will organize ancestral names, generational sequences, and lineage narratives while preserving original spellings and noting gaps or uncertainties in the records."
  },

  {
    "url": "/salsila/family-branches",
    "title": "Family Branches",
    "heading": "Branches and Descendant Lines",
    "description": "Explore the branches that form part of each documented family lineage.",
    "content": "This section will help readers navigate descendant branches and their relationships to the principal family lineage, based on the available genealogical evidence."
  },

  {
    "url": "/salsila/historical-records",
    "title": "Historical Records",
    "heading": "Original Salsila and Supporting Records",
    "description": "Preserving original manuscripts, scans, and references behind the genealogies.",
    "content": "This section will provide access to original salsila documents and supporting records. Where possible, each item will include its source, date, provenance, and notes about the condition or completeness of the record."
  },

  // SECTION 15: ARCHIVES
  {
    "url": "/archives",
    "title": "Family Archives",
    "heading": "Memories Preserved Through Time",
    "description": "Our photographs, documents, and historical records.",
    "content": "A digital collection of family photographs, documents, memorabilia, and historical materials."
  },

  // SECTION 16: WRITINGS
  {
    "url": "/writings",
    "title": "Writings and Publications",
    "heading": "Ideas, Research, and Reflections",
    "description": "A collection of writings and published works.",
    "content": "Articles, essays, historical narratives, research, and selected publications."
  },

  // SECTION 17: PROJECTS AND REFLECTIONS
  {
    "url": "/projects",
    "title": "Digital Heritage Projects",
    "heading": "Building Digital Legacies",
    "description": "Documenting digital initiatives and creative work.",
    "content": "A record of websites, digital archives, heritage initiatives, and preservation projects."
  },

  {
    "url": "/reflections",
    "title": "Culture and Reflections",
    "heading": "Faith, Heritage, and Life",
    "description": "Personal reflections and enduring values.",
    "content": "Thoughts on faith, family, culture, identity, community, and the lessons of life."
  }

];

// Keep My Life pages first, followed by the remaining website pages.
module.exports = [...myLifePages, ...otherPages];
