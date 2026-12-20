/* ============================================================
   PORTFOLIO DATA
   Images live in the GitHub repo: images/<folder>/<prefix>-NN.<ext>
   To add images to a brand: upload the next numbered file(s) to its
   folder, then raise that brand's `count`. Files that are not .jpg
   are listed in `ext` by number, e.g. ext: { 5: 'gif', 30: 'png' }.
   To hide an image without deleting it, list its number in `skip`.
   Video files (720p mp4) sit in the same folder, listed in `videos`;
   each needs a poster frame with the same name ending in .jpg.
   ============================================================ */
const BASE = "https://raw.githubusercontent.com/zerolxi/Tanawat.S/main/images";

const CONFIG = {
  owner: {
    name:      "Tanawat Sonpum",
    role:      "Graphic Designer",
    tagline:   "Always learning. Always making.",
    email:     "tanawat00@outlook.com",
    instagram: "https://instagram.com/zerol_xi",
    line:      "https://line.me/ti/p/~darkzero000",
    phone:     "095-934-4239",
  },
  about: {
    bio: "A Graphic Designer with over 10 years of experience in the agency industry, specializing in advertising and social media content. I bring strong expertise in crafting engaging and effective visual communication across campaigns.",
    skills: ["Photoshop", "Illustrator", "After Effects", "Premiere Pro", "CapCut", "AI Tools"],
  },
};

const BRANDS = [
  {
    id: "samsung", name: "Samsung", folder: "01-samsung", prefix: "samsung",
    count: 44, ext: {}, skip: [4],
    cover: "samsung-01.jpg",
    tags: ["Social Media", "Key Visual", "Print Ads"],
    year: "2024",
    youtubeIds: [],
    description: "A 4-year collaboration with Samsung Thailand, covering social media content, key visuals, banners, and print ads across the Galaxy A Series, Tab, Watch, Buds, and home appliance lines. Responsible for translating product launches into clear, on-brand visuals that perform across digital and print channels — building an extensive content library over the years.",
  },
  {
    id: "scb", name: "SCBX Next Tech", folder: "02-scb", prefix: "scb",
    count: 17, ext: {},
    cover: "scb-01.jpg",
    tags: ["Infographic", "Social Media", "Digital"],
    year: "2024",
    youtubeIds: [],
    description: "Social media infographic design for SCBX Next Tech, a knowledge-sharing page covering AI trends, marketing insights, productivity tips, and personal finance. Focused on transforming complex topics into clear, visually engaging content for a broad digital audience.",
  },
  {
    id: "art-dna", name: "ART DNA", folder: "03-art-dna", prefix: "art-dna",
    count: 11, ext: {},
    cover: "art-dna-01.jpg",
    tags: ["Social Media", "Art Direction", "Video"],
    year: "2024",
    youtubeIds: ["9kOEvi64FRw", "5JGEXnMi5YA"],
    description: "Social media content for ART DNA, a premium smart switch brand. Created product-focused posts showcasing switch models, features, and interior styling — helping audiences visualize how each design fits different room aesthetics. Extended into video content showcasing the switches in real interior settings.",
  },
  {
    id: "energea", name: "Energea", folder: "04-energea", prefix: "energea",
    count: 22, ext: {},
    cover: "energea-09.jpg",
    tags: ["Social Media", "Lifestyle", "Minimal"],
    year: "2024",
    youtubeIds: ["TyR8JMLm2h4"],
    description: "Product promotion for Energea, a charging accessories brand. Created lifestyle-driven visuals that integrate the products into everyday moments — keeping the aesthetic clean, minimal, and aspirational.",
  },
  {
    id: "jlab", name: "JLAB", folder: "05-jlab", prefix: "jlab",
    count: 12, ext: {},
    cover: "jlab-01.jpg",
    tags: ["Social Media", "Product Content", "Digital"],
    year: "2024",
    youtubeIds: [],
    description: "Social media content for JLAB, a headphone and audio accessories brand. Designed product-focused posts highlighting features and pricing across the product lineup — making technical specs feel accessible and engaging for everyday consumers.",
  },
  {
    id: "wuling", name: "Wuling", folder: "06-wuling", prefix: "wuling",
    count: 10, ext: {},
    cover: "wuling-01.jpg",
    tags: ["Social Media", "Automotive", "Digital"],
    year: "2024",
    youtubeIds: [],
    description: "Social media content for Wuling Motors Thailand, created during the brand's market entry in Thailand. Produced promotional visuals for the Binguo and Air EV models — introducing the brand to Thai consumers and communicating the appeal of accessible electric vehicles.",
  },
  {
    id: "muse", name: "Muse", folder: "07-muse", prefix: "muse",
    count: 16, ext: {},
    cover: "muse-01.jpg",
    tags: ["Social Media", "Motion Graphics", "Art Direction"],
    year: "2024",
    youtubeIds: ["Z6VjFy-y1s4", "2ZlFGuLPwwg", "VVuMOr10f_8", "T4mloB-NW48", "L48KlahQTzo", "odk6Krc1RGc", "KAVcaxwbgyU", "zX1d8LaQM8c", "CrXUrt-aJ1Q", "kt3UEOmhxfM", "dY9ZKdGAsnU", "khHKX_xuooc", "nn3V8ZZtnfU", "k0M6k6YaKN4"],
    description: "Social media content for Muse, a real-fruit ice cream brand. Created flavor-driven visuals and seasonal lifestyle posts — pairing each flavor with the right season to inspire cravings at the perfect moment. Extended into motion graphics to bring the brand's playful, fresh character to life on social media.",
  },
  {
    id: "super-coffee", name: "Super Coffee", folder: "08-super-coffee", prefix: "super-coffee",
    count: 31, ext: { 5: 'gif', 6: 'gif', 23: 'gif', 25: 'gif', 28: 'gif', 30: 'png' },
    cover: "super-coffee-01.jpg",
    tags: ["Social Media", "Motion Graphics", "Product Content"],
    year: "2024",
    youtubeIds: ["S-QYfLaJCO0", "TF2o5aTxMOM"],
    description: "Social media content for Super Coffee in its early days, targeting blue-collar workers who need a reliable energy boost. Created flavor-focused visuals across the ready-to-drink can and 3-in-1 sachet lines — building brand awareness from the ground up for a new market entry.",
  },
  {
    id: "kamyn", name: "KAMYN", folder: "09-kamyn", prefix: "kamyn",
    count: 6, ext: {},
    cover: "kamyn-02.jpg",
    tags: ["Social Media", "Health & Wellness", "Digital"],
    year: "2024",
    youtubeIds: [],
    description: "Social media content for KAMYN, a health supplement brand. Designed product posts communicating the benefits of the Turmeric Shot line — from health benefits to daily usage — alongside monthly promotional campaigns to drive sales and engagement.",
  },
  {
    id: "bsc-jeans", name: "BSC Jeans", folder: "10-bsc-jeans", prefix: "bsc-jeans",
    count: 46, ext: { 1: 'png', 19: 'gif', 45: 'gif', 46: 'png' },
    cover: "bsc-jeans-33.jpg",
    tags: ["Social Media", "Cosmetics", "Digital"],
    year: "2024",
    youtubeIds: [],
    description: "Social media content for BSC Jeans, a cosmetics brand. Designed promotional posts across the product lineup — incorporating denim fabric as a recurring visual gimmick that ties every piece of content together and makes the brand instantly recognizable.",
  },
  {
    id: "bsc-pananda", name: "BSC Pananda", folder: "11-bsc-pananda", prefix: "bsc-pananda",
    count: 25, ext: { 2: 'gif', 3: 'png', 4: 'gif', 5: 'png', 6: 'png', 15: 'png', 25: 'png' },
    cover: "bsc-pananda-01.jpg",
    tags: ["Social Media", "Editorial", "Premium"],
    year: "2024",
    youtubeIds: [],
    description: "Social media content for BSC Pananda, a premium cosmetics line targeting a more mature audience. Created editorial-style visuals that reflect a fashion magazine aesthetic — sophisticated, refined, and aspirational.",
  },
  {
    id: "anessa", name: "Anessa", folder: "12-anessa", prefix: "anessa",
    count: 4, ext: {},
    cover: "anessa-01.jpg",
    tags: ["Social Media", "Skincare", "Digital"],
    year: "2024",
    youtubeIds: [],
    description: "Social media content for Anessa, promoting the brand's sunscreen product line. Created visuals that communicate sun protection benefits while maintaining the brand's clean and premium aesthetic across digital channels.",
  },
  {
    id: "jrk-expert", name: "JRK Expert", folder: "14-jrk-expert", prefix: "jrk-expert",
    count: 5, ext: {},
    cover: "jrk-expert-01.jpg",
    tags: ["Social Media", "Product Content", "Video"],
    year: "2026",
    youtubeIds: [],
    videos: ["jrk-expert-v01.mp4"],
    description: "Social media content for JRK Expert by Jorakay, a maker of uPVC tile trims and stair nosings with Microban protection. Turned practical product benefits — anti-slip safety, edge protection, and matching trim colours to a room — into clear, home-friendly visuals, extended into short-form video.",
  },
  {
    id: "lamoon-baby", name: "Lamoon Baby", folder: "15-lamoon-baby", prefix: "lamoon-baby",
    count: 0, ext: {},
    cover: "lamoon-baby-v01.jpg",
    tags: ["Video", "Health & Wellness", "Social Media"],
    year: "2026",
    youtubeIds: [],
    videos: ["lamoon-baby-v01.mp4", "lamoon-baby-v02.mp4"],
    description: "Short-form video content for Lamoon Baby and its kids’ vitamin line, Lamoon Vita. Explained the ingredients behind each formula — such as algae-based DHA and Sambucus — in a warm, easy-to-follow way for parents of young children.",
  },
];

/* Build each brand's file list from folder + count + ext */
BRANDS.forEach(b => {
  b.files = Array.from({ length: b.count }, (_, i) => i + 1)
    .filter(n => !(b.skip || []).includes(n))
    .map(n => ({ name: `${b.prefix}-${String(n).padStart(2, '0')}.${b.ext[n] || 'jpg'}`, type: 'image' }));
  b.videos = b.videos || [];
  /* poster frames stand in for images on the home page when a brand has none */
  b.posters = b.videos.map(v => ({ name: v.replace(/\.mp4$/, '.jpg'), type: 'image' }));
});

/* Video files are served by the site itself, not raw GitHub, so they stream */
function videoSrc(folder, file) {
  return `images/${folder}/${file}`;
}
