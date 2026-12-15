// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  mineral: { n: "Minerals", count: 798, min: 8, person: 0, f: ["Formula", "Crystal system", "Named after"] },
  rock: { n: "Rocks", count: 405, min: 8, person: 0, f: ["Made of"] },
  gem: { n: "Gemstones", count: 75, min: 6, person: 0, f: ["Formula"] },
  famousgem: { n: "Famous diamonds and crown jewels", count: 105, min: 3, person: 0, f: ["Owner", "Location"] },
  fossil: { n: "Famous fossils", count: 144, min: 4, person: 0, f: ["Taxon", "Found by", "Location"] },
  meteorite: { n: "Meteorites and craters", count: 500, min: 6, person: 0, f: ["Location"] }
};
