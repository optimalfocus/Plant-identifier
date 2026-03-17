import { useState, useRef, useEffect } from "react";

// ─── PLANT DATABASE ──────────────────────────────────────────────────────────
const PLANT_DB = [
  { id:"monstera",common:"Swiss Cheese Plant",name:"Monstera Deliciosa",emoji:"🌿",bg:"#d4ead4",tags:["Tropical","Air purifier","Low light ok"],caution:"Toxic to pets & humans if ingested",confidence:97,desc:"A dramatic tropical houseplant prized for its large, fenestrated leaves. Native to Central American rainforests, it thrives in indirect light and can grow 3–5 ft tall indoors.",care:{water:"Every 5–7 days",light:"Bright indirect — avoid direct sun",temp:"65–85°F (18–29°C)",humidity:"50–70% — mist leaves weekly",fertilize:"Monthly with balanced liquid fertilizer (spring/summer)",repot:"Every 2 years or when roots escape drainage holes",pruning:"Trim yellow/dead leaves at the base. Cut aerial roots if unruly.",propagation:"Stem cuttings with a node in water or moist soil"},soil:{mix:"Well-draining aroid mix",recipe:"60% potting soil · 20% perlite · 20% orchid bark",ph:"5.5–7.0",drainage:"Excellent — never let sit in water",notes:"Chunky mix mimics rainforest floor. Add horticultural charcoal to prevent root rot."},pests:["Spider mites","Mealybugs","Scale insects"],signs:{overwater:"Yellow leaves, mushy stems, root rot",underwater:"Curling leaves, crispy edges, drooping",tooMuchSun:"Brown scorch marks on leaves",tooLittleLight:"Leggy growth, small leaves without fenestrations"},waterDays:6,funFact:"Fenestrations (leaf holes) help the plant withstand tropical storms by letting wind pass through."},
  { id:"pothos",common:"Golden Pothos",name:"Epipremnum Aureum",emoji:"🍃",bg:"#c8e6c9",tags:["Trailing","Air purifier","Beginner-friendly"],caution:"Toxic to cats, dogs & children",confidence:94,desc:"One of the most forgiving houseplants on the planet. Thrives in low light, tolerates neglect, and produces cascading vines up to 10 ft long.",care:{water:"Every 7–10 days — let top 2 inches dry out",light:"Low to bright indirect",temp:"60–80°F (15–27°C)",humidity:"40–60%",fertilize:"Every 2 months, balanced liquid fertilizer",repot:"Every 2–3 years",pruning:"Pinch growing tips to encourage bushiness.",propagation:"Cut below a node and place in water — roots in 2–4 weeks"},soil:{mix:"Standard potting mix with added drainage",recipe:"70% all-purpose potting mix · 30% perlite",ph:"6.1–6.8",drainage:"Good — allow partial dry-out",notes:"Avoid heavy, clay-rich mixes. A well-aerated soil prevents root rot."},pests:["Mealybugs","Spider mites","Fungus gnats"],signs:{overwater:"Yellowing lower leaves, wilting despite wet soil",underwater:"Wilting, dry/crispy leaf tips",tooMuchSun:"Washed-out, pale leaves",tooLittleLight:"Loss of variegation, smaller leaves"},waterDays:8,funFact:"Pothos can survive in a vase of plain water for months — no soil needed."},
  { id:"orchid",common:"Moth Orchid",name:"Phalaenopsis Amabilis",emoji:"🌸",bg:"#fce4ec",tags:["Flowering","Elegant","Long blooms"],caution:"Non-toxic — safe for pets & humans",confidence:91,desc:"The world's most popular orchid. Blooms last 2–4 months, and with proper care the plant reblooms yearly.",care:{water:"Every 5–7 days — soak roots, then drain completely",light:"Bright indirect — east or west-facing window ideal",temp:"65–80°F days; 55–65°F nights trigger reblooming",humidity:"50–70%",fertilize:"Weekly with diluted orchid fertilizer during growth",repot:"Every 1–2 years when bark breaks down",pruning:"Cut spike above the 2nd node for rebloom",propagation:"Keikis (baby plants on spike) — detach when roots are 2–3 inches long"},soil:{mix:"Orchid bark mix — never regular potting soil",recipe:"70% medium orchid bark · 20% perlite · 10% sphagnum moss",ph:"5.5–6.5",drainage:"Critical — roots must dry between waterings",notes:"Use a clear pot so you can see root health. Green = hydrated, silver = needs water."},pests:["Scale","Mealybugs","Aphids","Thrips"],signs:{overwater:"Yellow, mushy roots; brown wilting leaves",underwater:"Silvery-white wrinkled roots; limp leaves",tooMuchSun:"Yellow or reddish leaves, leaf scorch",tooLittleLight:"Dark green leaves, no blooms"},waterDays:5,funFact:"Orchid roots photosynthesize — that's why they need a clear or breathable pot."},
  { id:"cactus",common:"San Pedro Cactus",name:"Echinopsis Pachanoi",emoji:"🌵",bg:"#f0f4e8",tags:["Succulent","Drought tolerant","Full sun"],caution:"Sharp spines — handle with thick gloves",confidence:99,desc:"A fast-growing columnar cactus from the Andes. Can grow 12 inches per year indoors.",care:{water:"Every 14–21 days (summer) · Once a month (winter)",light:"Full sun — 6+ hours direct sun daily",temp:"50–90°F (10–32°C)",humidity:"10–30% — dry air preferred",fertilize:"Once in spring, once in summer with cactus fertilizer",repot:"Every 3–4 years",pruning:"Remove offsets (pups) with a sterile blade",propagation:"Cut a 6-inch segment, let callous 1 week, then plant in dry mix"},soil:{mix:"Fast-draining cactus mix",recipe:"40% coarse sand · 30% perlite or pumice · 30% cactus potting mix",ph:"6.0–7.5",drainage:"Critical — must drain within seconds",notes:"Never use regular potting soil alone. Terracotta pot is ideal."},pests:["Mealybugs","Root mealybugs","Scale"],signs:{overwater:"Yellowing, soft mushy base, brown rot",underwater:"Wrinkled, shriveled body",tooMuchSun:"Yellow or white bleaching on skin",tooLittleLight:"Etiolation — thin, pale, leaning growth"},waterDays:18,funFact:"San Pedro cacti can live 100+ years and grow over 20 feet tall in the wild."},
  { id:"fern",common:"Boston Fern",name:"Nephrolepis Exaltata",emoji:"🌱",bg:"#e8f5e9",tags:["Lush","Humidity lover","Classic"],caution:"Non-toxic — safe for pets & humans",confidence:88,desc:"A lush, arching fern with feathery fronds. A Victorian classic that thrives in humid bathrooms.",care:{water:"Every 3–4 days — soil should stay moist",light:"Indirect medium light — north or east-facing window",temp:"60–75°F (15–24°C)",humidity:"60–80% — demands humidity",fertilize:"Monthly with balanced liquid fertilizer",repot:"Every year in spring",pruning:"Remove brown or yellowed fronds at the base",propagation:"Division — split root ball in spring"},soil:{mix:"Moisture-retaining but airy mix",recipe:"50% peat moss or coco coir · 30% potting mix · 20% perlite",ph:"5.0–5.5",drainage:"Moderate — keep moist but never waterlogged",notes:"Avoid purely peat-based mixes. Coco coir is a sustainable alternative."},pests:["Scale","Mealybugs","Fungus gnats"],signs:{overwater:"Brown mushy base of fronds, fungal smell",underwater:"Dry, crispy brown fronds starting at tips",tooMuchSun:"Bleached or scorched fronds",tooLittleLight:"Pale, sparse fronds"},waterDays:3,funFact:"Boston ferns can remove up to 1,863 micrograms of formaldehyde per hour from the air."},
  { id:"snake",common:"Snake Plant",name:"Sansevieria Trifasciata",emoji:"🪴",bg:"#e8f0e2",tags:["Nearly indestructible","Low light","Air purifier"],caution:"Mildly toxic to pets",confidence:99,desc:"One of the toughest houseplants known. Tolerates weeks of neglect, low light, and dry air. Releases oxygen at night.",care:{water:"Every 14–21 days (summer) · Every 4–6 weeks (winter)",light:"Any light — from low to bright indirect",temp:"60–80°F (15–27°C)",humidity:"30–50%",fertilize:"2–3 times during growing season",repot:"Every 3–5 years",pruning:"Remove old leaves at the base",propagation:"Leaf cuttings in water or soil, or division"},soil:{mix:"Succulent / cactus mix with extra drainage",recipe:"50% potting mix · 50% coarse sand or perlite",ph:"5.5–7.5",drainage:"Excellent — root rot is the #1 killer",notes:"Terracotta pots are highly recommended."},pests:["Mealybugs","Spider mites"],signs:{overwater:"Mushy, soft leaves, brown base, foul smell",underwater:"Wrinkled or curling leaves",tooMuchSun:"Pale yellow-brown patches",tooLittleLight:"Loss of variegation, slower growth"},waterDays:16,funFact:"NASA's Clean Air Study found snake plants remove benzene, formaldehyde, and xylene from the air."},
  { id:"spider",common:"Spider Plant",name:"Chlorophytum Comosum",emoji:"🌾",bg:"#f0f7e6",tags:["Pet-safe","Easy care","Fast-growing"],caution:"Non-toxic — completely safe for pets & children",confidence:96,desc:"A cheerful, fast-growing plant producing cascading 'spiderettes'. One of the most adaptable houseplants.",care:{water:"Every 7–10 days",light:"Indirect bright to medium",temp:"65–80°F (18–27°C)",humidity:"40–60%",fertilize:"Every 2 weeks in spring/summer",repot:"Annually",pruning:"Cut off brown tips. Remove spiderettes to keep the parent strong.",propagation:"Pin spiderettes to moist soil or cut and root in water"},soil:{mix:"Versatile, well-draining mix",recipe:"60% all-purpose potting mix · 25% perlite · 15% compost",ph:"6.0–7.2",drainage:"Good — avoid standing water",notes:"Spider plants are sensitive to fluoride in tap water. Use filtered or rainwater."},pests:["Spider mites","Aphids","Whiteflies"],signs:{overwater:"Mushy, rotting base, yellowing leaves",underwater:"Dry, crispy leaf tips",tooMuchSun:"Bleached, pale leaves",tooLittleLight:"Loss of variegation stripes"},waterDays:8,funFact:"A single spider plant can produce dozens of offspring in one season."},
  { id:"zz",common:"ZZ Plant",name:"Zamioculcas Zamiifolia",emoji:"🌳",bg:"#e6eed8",tags:["Ultra low-maintenance","Drought tolerant","Statement plant"],caution:"Toxic to pets & humans — wash hands after handling",confidence:95,desc:"The ultimate low-maintenance plant. Its thick rhizomes store water, allowing it to survive weeks without attention.",care:{water:"Every 2–3 weeks — allow soil to fully dry",light:"Low to bright indirect",temp:"65–85°F (18–29°C)",humidity:"40–60%",fertilize:"2–3 times per year",repot:"Every 2–3 years",pruning:"Remove yellowed stems at the soil level",propagation:"Leaf cuttings in soil (slow) or division of rhizomes"},soil:{mix:"Well-draining succulent-style mix",recipe:"50% potting mix · 30% perlite · 20% coarse sand",ph:"6.0–7.0",drainage:"Excellent — rhizomes rot quickly in soggy soil",notes:"ZZ plants store water in their thick underground rhizomes. Bulging above soil is healthy."},pests:["Mealybugs","Scale"],signs:{overwater:"Yellow leaves, mushy stems, rotting rhizomes",underwater:"Dropping leaflets, wrinkled stems",tooMuchSun:"Yellow, bleached leaves",tooLittleLight:"Slow growth, leaning toward light"},waterDays:18,funFact:"ZZ plants were only introduced to the horticultural trade in 1996, yet became a global bestseller almost instantly."},
];

const INITIAL_COLLECTION = [
  { ...PLANT_DB[0], collectionId:"c1", addedDate:new Date(Date.now()-30*86400000), lastWatered:new Date(Date.now()-5*86400000), nickname:"Monty" },
  { ...PLANT_DB[2], collectionId:"c2", addedDate:new Date(Date.now()-60*86400000), lastWatered:new Date(Date.now()-3*86400000), nickname:"Blossom" },
  { ...PLANT_DB[4], collectionId:"c3", addedDate:new Date(Date.now()-10*86400000), lastWatered:new Date(Date.now()-2*86400000), nickname:"Fernanda" },
];

const TASK_TYPES = [
  { id:"water",label:"Water",emoji:"💧",color:"#1565c0",bg:"#e3f2fd" },
  { id:"fertilize",label:"Fertilize",emoji:"🌱",color:"#2e7d32",bg:"#e8f5e9" },
  { id:"repot",label:"Repot",emoji:"🪴",color:"#6d4c41",bg:"#efebe9" },
  { id:"prune",label:"Prune",emoji:"✂️",color:"#6a1b9a",bg:"#f3e5f5" },
  { id:"check",label:"Health check",emoji:"🔍",color:"#e65100",bg:"#fff3e0" },
  { id:"mist",label:"Mist",emoji:"💨",color:"#00838f",bg:"#e0f7fa" },
  { id:"other",label:"Other",emoji:"📝",color:"#546e7a",bg:"#eceff1" },
];

const NOTE_COLORS = [
  { id:"green",bg:"#e8f5e9",border:"#a5d6a7",text:"#1b5e20" },
  { id:"yellow",bg:"#fffde7",border:"#fff176",text:"#f57f17" },
  { id:"pink",bg:"#fce4ec",border:"#f48fb1",text:"#880e4f" },
  { id:"blue",bg:"#e3f2fd",border:"#90caf9",text:"#0d47a1" },
  { id:"purple",bg:"#f3e5f5",border:"#ce93d8",text:"#4a148c" },
];

const SCAN_FRAMES = ["🌿","🍃","🌸","🌵","🌱","🌺","🎋","🌾","🪴","🌳"];

function daysSince(d) { return Math.floor((Date.now()-new Date(d).getTime())/86400000); }
function fmtDate(d) { return new Date(d).toLocaleDateString("en-US",{month:"short",day:"numeric"}); }
function fmtDateInput(d) { return new Date(d).toISOString().split("T")[0]; }
function getWaterStatus(p) {
  const days=daysSince(p.lastWatered),due=p.waterDays;
  if(days>=due) return {label:"Water now",color:"#e53935",dot:"#e53935"};
  if(days>=due-1) return {label:"Due tomorrow",color:"#f57c00",dot:"#f57c00"};
  return {label:`In ${due-days}d`,color:"#388e3c",dot:"#388e3c"};
}

const INITIAL_TASKS = [
  {id:"t1",type:"water",plantId:"c1",plantNickname:"Monty",plantEmoji:"🌿",date:fmtDateInput(Date.now()),note:"",done:false},
  {id:"t2",type:"fertilize",plantId:"c1",plantNickname:"Monty",plantEmoji:"🌿",date:fmtDateInput(Date.now()+2*86400000),note:"Use balanced liquid fertilizer",done:false},
  {id:"t3",type:"water",plantId:"c2",plantNickname:"Blossom",plantEmoji:"🌸",date:fmtDateInput(Date.now()),note:"Soak roots, then drain completely",done:false},
  {id:"t4",type:"repot",plantId:"c3",plantNickname:"Fernanda",plantEmoji:"🌱",date:fmtDateInput(Date.now()+5*86400000),note:"Move to 2-inch larger pot",done:false},
];

const INITIAL_NOTES = [
  {id:"n1",title:"Boston Fern repotting",body:"Use 50% coco coir + 30% potting mix + 20% perlite. Water lightly after repotting and keep out of direct sun for a week.",color:"green",plantId:"c3",plantNickname:"Fernanda",createdAt:new Date(Date.now()-3*86400000)},
  {id:"n2",title:"Monstera care notes",body:"Monty is thriving near the east window. Leaves developing more fenestrations — sign of a happy plant! Added moss pole last week.",color:"yellow",plantId:"c1",plantNickname:"Monty",createdAt:new Date(Date.now()-7*86400000)},
  {id:"n3",title:"Orchid rebloom trick",body:"Blossom's last bloom lasted 3 months. Moving her to a cooler spot at night (58°F) to trigger next bloom cycle.",color:"pink",plantId:"c2",plantNickname:"Blossom",createdAt:new Date(Date.now()-14*86400000)},
];

// ─── PLANT VISUAL RESOLVER ───────────────────────────────────────────────────
// Maps any identified plant name to the right emoji + card color
const PLANT_VISUALS = [
  // Flowers & blooms
  { keys:["orchid","phalaenopsis","dendrobium","cattleya","oncidium","epidendrum"],    emoji:"🌸", bg:"#fce4ec" },
  { keys:["rose","rosa"],                                                               emoji:"🌹", bg:"#fce4ec" },
  { keys:["tulip","tulipa"],                                                            emoji:"🌷", bg:"#fce4ec" },
  { keys:["sunflower","helianthus"],                                                    emoji:"🌻", bg:"#fff9e6" },
  { keys:["hibiscus","bougainvillea","azalea","gardenia","jasmine","ixora"],           emoji:"🌺", bg:"#fce4ec" },
  { keys:["lily","lilium","peace lily","spathiphyllum","calla"],                       emoji:"💐", bg:"#f8eaf6" },
  { keys:["daisy","chrysanthemum","gerbera","aster","cosmos"],                         emoji:"🌼", bg:"#fffde7" },
  { keys:["lavender","lavendula"],                                                      emoji:"💜", bg:"#f3e5f5" },
  { keys:["anthurium"],                                                                 emoji:"🌺", bg:"#ffebee" },
  { keys:["african violet","saintpaulia"],                                              emoji:"🌸", bg:"#f3e5f5" },
  // Succulents & cacti
  { keys:["cactus","cereus","echinopsis","saguaro","opuntia","prickly","columnar"],    emoji:"🌵", bg:"#f0f4e8" },
  { keys:["aloe","aloe vera"],                                                          emoji:"🌵", bg:"#e8f5e0" },
  { keys:["succulent","echeveria","sedum","haworthia","crassula","jade","agave",
           "sempervivum","lithops","gasteria"],                                         emoji:"🪴", bg:"#eef5e8" },
  // Palms & tropical
  { keys:["palm","areca","majesty palm","kentia","lady palm","parlor palm","livistona"],emoji:"🌴", bg:"#e8f5e9" },
  { keys:["banana","musa","bird of paradise","strelitzia"],                            emoji:"🌴", bg:"#e8f5e9" },
  // Trees & large
  { keys:["fiddle leaf","ficus lyrata","rubber plant","ficus elastica","ficus",
           "weeping fig","benjamin"],                                                   emoji:"🌳", bg:"#e6eed8" },
  { keys:["bonsai"],                                                                    emoji:"🎋", bg:"#e8f5e9" },
  { keys:["zz plant","zamioculcas","zamiifolia"],                                      emoji:"🌳", bg:"#e6eed8" },
  { keys:["dracaena","corn plant","dragon tree","marginata"],                          emoji:"🌳", bg:"#e8f0e2" },
  { keys:["yucca"],                                                                     emoji:"🌴", bg:"#f0f4e8" },
  // Herbs & edibles
  { keys:["basil","ocimum"],                                                            emoji:"🌿", bg:"#e8f5e9" },
  { keys:["mint","mentha"],                                                             emoji:"🌿", bg:"#e0f2e9" },
  { keys:["rosemary","thyme","oregano","sage","cilantro","parsley","dill","chive"],    emoji:"🌿", bg:"#e8f5e9" },
  { keys:["tomato","pepper","chili","capsicum","solanum"],                             emoji:"🍅", bg:"#fbe9e7" },
  { keys:["strawberry","fragaria"],                                                     emoji:"🍓", bg:"#fce4ec" },
  // Vines & trailing
  { keys:["pothos","epipremnum","scindapsus","golden pothos","marble queen"],         emoji:"🍃", bg:"#c8e6c9" },
  { keys:["philodendron"],                                                              emoji:"🍃", bg:"#d4ead4" },
  { keys:["ivy","hedera","english ivy"],                                               emoji:"🍃", bg:"#c8e6c9" },
  { keys:["string of pearls","string of hearts","senecio rowleyanus","ceropegia"],    emoji:"🍃", bg:"#e8f5e9" },
  { keys:["tradescantia","spiderwort","wandering dude"],                               emoji:"🍃", bg:"#f3e5f5" },
  // Ferns & grasses
  { keys:["fern","nephrolepis","boston fern","maidenhair","asparagus fern",
           "bird's nest fern","asplenium","polypodium"],                               emoji:"🌱", bg:"#e8f5e9" },
  { keys:["grass","bamboo","ornamental grass","pampas","liriope"],                    emoji:"🎋", bg:"#e8f5e9" },
  { keys:["sedge","carex"],                                                             emoji:"🌾", bg:"#f0f7e6" },
  // Snake & structural
  { keys:["snake plant","sansevieria","dracaena trifasciata","mother in law"],        emoji:"🪴", bg:"#e8f0e2" },
  { keys:["spider plant","chlorophytum"],                                              emoji:"🌾", bg:"#f0f7e6" },
  // Monstera & aroids
  { keys:["monstera","swiss cheese","split leaf","adansonii"],                        emoji:"🌿", bg:"#d4ead4" },
  { keys:["alocasia","elephant ear","colocasia","caladium","xanthosoma"],             emoji:"🌿", bg:"#d4ead4" },
  { keys:["calathea","maranta","prayer plant","ctenanthe","stromanthe"],              emoji:"🌿", bg:"#d4f0e4" },
  { keys:["dieffenbachia","dumbcane"],                                                 emoji:"🌿", bg:"#d4ead4" },
  { keys:["aglaonema","chinese evergreen"],                                            emoji:"🌿", bg:"#d4ead4" },
  { keys:["peperomia"],                                                                 emoji:"🌿", bg:"#dcefd4" },
  // Air plants & bromeliads
  { keys:["tillandsia","air plant","bromeliad","guzmania","vriesea","neoregelia"],    emoji:"🌺", bg:"#fff3e0" },
  // Carnivorous
  { keys:["venus fly","dionaea","sundew","drosera","pitcher plant","nepenthes",
           "sarracenia"],                                                               emoji:"🪴", bg:"#fce4ec" },
  // Aquatic
  { keys:["water lily","lotus","nelumbo","nymphaea","water hyacinth"],                emoji:"🌸", bg:"#e3f2fd" },
];

const PLANT_BG_FALLBACKS = [
  "#d4ead4","#c8e6c9","#e8f5e9","#d4f0e4","#dcefd4",
  "#fce4ec","#f3e5f5","#e3f2fd","#fff3e0","#fffde7","#efebe9",
];

function resolvePlantVisual(commonName, scientificName) {
  const haystack = `${(commonName||"")} ${(scientificName||"")}`.toLowerCase();
  for (const rule of PLANT_VISUALS) {
    if (rule.keys.some(k => haystack.includes(k))) {
      return { emoji: rule.emoji, bg: rule.bg };
    }
  }
  // Fallback: pick a color based on name hash so the same plant always gets same color
  const hash = haystack.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  return { emoji: "🌿", bg: PLANT_BG_FALLBACKS[hash % PLANT_BG_FALLBACKS.length] };
}

// ─── AI IDENTIFICATION ────────────────────────────────────────────────────────
async function identifyPlantFromImage(base64Data, mimeType) {
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1200,
      messages: [{
        role: "user",
        content: [
          { type:"image", source:{ type:"base64", media_type:mimeType, data:base64Data } },
          { type:"text", text:`You are a professional botanist and plant identification expert. Carefully examine this image and identify the plant species shown.

Return ONLY valid JSON (no markdown fences, no extra text) in exactly this structure:
{
  "isPlant": true,
  "common": "Exact common name",
  "scientific": "Genus species",
  "confidence": 90,
  "desc": "2-3 sentence description",
  "funFact": "One interesting fact",
  "caution": "Toxicity/safety info",
  "tags": ["tag1","tag2","tag3"],
  "waterDays": 7,
  "care": {
    "water": "How often and how to water",
    "light": "Light requirements",
    "temp": "Temperature range in °F",
    "humidity": "Humidity needs",
    "fertilize": "Fertilizing schedule",
    "repot": "Repotting frequency",
    "pruning": "Pruning guidance",
    "propagation": "Propagation method"
  },
  "soil": {
    "mix": "Soil mix name",
    "recipe": "X% ingredient · Y% ingredient · Z% ingredient",
    "ph": "pH range",
    "drainage": "Drainage requirements",
    "notes": "Expert soil tip"
  },
  "pests": ["pest1","pest2","pest3"],
  "signs": {
    "overwater": "Overwatering symptoms",
    "underwater": "Underwatering symptoms",
    "tooMuchSun": "Too much sun symptoms",
    "tooLittleLight": "Too little light symptoms"
  }
}

If the image does NOT show a plant at all, return: {"isPlant":false}
Be precise — identify the exact species if visible, not just the genus.` }
        ]
      }]
    })
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`API ${response.status}: ${err.slice(0,120)}`);
  }

  const data = await response.json();
  const raw = data.content?.[0]?.text || "";
  // Strip any accidental markdown fences
  const clean = raw.replace(/```json|```/gi,"").trim();
  return JSON.parse(clean);
}

// ─── PLANT THUMBNAIL — shows real photo if available, else emoji ──────────────
function PlantThumb({ plant, size = 50, radius = 12, fontSize = 28 }) {
  if (plant.userPhoto) {
    return (
      <div style={{ width: size, height: size, borderRadius: radius, overflow: "hidden", flexShrink: 0 }}>
        <img src={plant.userPhoto} alt={plant.common} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    );
  }
  return (
    <div style={{ width: size, height: size, background: plant.bg, borderRadius: radius, display: "flex", alignItems: "center", justifyContent: "center", fontSize, flexShrink: 0 }}>
      {plant.emoji}
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function LeaflyApp() {
  const [screen,setScreen] = useState("home");
  const [collection,setCollection] = useState(INITIAL_COLLECTION);
  const [identified,setIdentified] = useState(null);
  const [scanning,setScanning] = useState(false);
  const [scanProgress,setScanProgress] = useState(0);
  const [scanEmoji,setScanEmoji] = useState("🌿");
  const [uploadedImage,setUploadedImage] = useState(null);
  const [scanError,setScanError] = useState(null);
  const [scanStatus,setScanStatus] = useState("");
  const [selectedPlant,setSelectedPlant] = useState(null);
  const [plantTab,setPlantTab] = useState("care");
  const [savedMsg,setSavedMsg] = useState(false);
  const [justWatered,setJustWatered] = useState(null);
  const [activeTab,setActiveTab] = useState("home");
  const [tasks,setTasks] = useState(INITIAL_TASKS);
  const [showAddTask,setShowAddTask] = useState(false);
  const [newTask,setNewTask] = useState({type:"water",plantId:"",date:fmtDateInput(Date.now()),note:""});
  const [schedFilter,setSchedFilter] = useState("upcoming");
  const [notes,setNotes] = useState(INITIAL_NOTES);
  const [showAddNote,setShowAddNote] = useState(false);
  const [editNote,setEditNote] = useState(null);
  const [noteForm,setNoteForm] = useState({title:"",body:"",color:"green",plantId:""});
  const [noteSearch,setNoteSearch] = useState("");
  const [browseSearch,setBrowseSearch] = useState("");
  const scanRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(()=>()=>clearInterval(scanRef.current),[]);

  const goHome=()=>{setScreen("home");setActiveTab("home");};
  const goPlants=()=>{setScreen("plants");setActiveTab("plants");};
  const goScan=()=>{setScreen("scan");setScanProgress(0);setScanning(false);setUploadedImage(null);setScanError(null);setScanStatus("");setActiveTab("scan");};
  const goSchedule=()=>{setScreen("schedule");setActiveTab("schedule");};
  const goNotes=()=>{setScreen("notes");setActiveTab("notes");};
  const goBrowse=()=>{setScreen("browse");setActiveTab("browse");};

  // Demo scan — random plant, no image needed
  function startDemoScan() {
    setScanning(true); setScanProgress(0); setScanError(null);
    setScanStatus("Running demo…");
    let p=0,ei=0;
    scanRef.current=setInterval(()=>{
      p+=Math.random()*8+3; ei=(ei+1)%SCAN_FRAMES.length;
      setScanEmoji(SCAN_FRAMES[ei]); setScanProgress(Math.min(p,100));
      if(p>=100){
        clearInterval(scanRef.current);
        setIdentified(PLANT_DB[Math.floor(Math.random()*PLANT_DB.length)]);
        setScanning(false); setScreen("result");
      }
    },110);
  }

  // Real AI scan — sends image to Claude vision
  async function startAIScan(base64Data, mimeType) {
    clearInterval(scanRef.current);
    setScanning(true); setScanProgress(0); setScanError(null);
    setScanStatus("Sending to AI…");

    // Animate progress while waiting
    let p=0,ei=0;
    scanRef.current=setInterval(()=>{
      p=Math.min(p+1.2,88); ei=(ei+1)%SCAN_FRAMES.length;
      setScanEmoji(SCAN_FRAMES[ei]); setScanProgress(p);
    },180);

    try {
      setScanStatus("Analyzing plant…");
      const result = await identifyPlantFromImage(base64Data, mimeType);
      clearInterval(scanRef.current);

      if(!result.isPlant) {
        setScanning(false); setScanProgress(0);
        setScanError("No plant detected in this photo. Please try a clearer, closer shot of the plant.");
        return;
      }

      // Map AI result to app's plant format
      const { emoji, bg } = resolvePlantVisual(result.common, result.scientific);
      const plant = {
        id: "ai_"+Date.now(),
        common: result.common || "Unknown Plant",
        name: result.scientific || result.common || "Unknown",
        emoji,
        bg,
        tags: result.tags || ["Identified plant"],
        caution: result.caution || "Check toxicity before placing near pets or children",
        confidence: result.confidence || 85,
        desc: result.desc || "",
        funFact: result.funFact || "",
        care: {
          water: result.care?.water || "Check species-specific needs",
          light: result.care?.light || "Check species-specific needs",
          temp: result.care?.temp || "Check species-specific needs",
          humidity: result.care?.humidity || "Check species-specific needs",
          fertilize: result.care?.fertilize || "Monthly during growing season",
          repot: result.care?.repot || "Every 2 years",
          pruning: result.care?.pruning || "Remove dead leaves as needed",
          propagation: result.care?.propagation || "Check species-specific method",
        },
        soil: {
          mix: result.soil?.mix || "Well-draining potting mix",
          recipe: result.soil?.recipe || "60% potting mix · 40% perlite",
          ph: result.soil?.ph || "6.0–7.0",
          drainage: result.soil?.drainage || "Good drainage required",
          notes: result.soil?.notes || "Ensure pot has drainage holes",
        },
        pests: result.pests || ["Check for common houseplant pests"],
        signs: {
          overwater: result.signs?.overwater || "Yellow leaves, soggy soil",
          underwater: result.signs?.underwater || "Wilting, dry crispy edges",
          tooMuchSun: result.signs?.tooMuchSun || "Bleached or scorched leaves",
          tooLittleLight: result.signs?.tooLittleLight || "Leggy, pale growth",
        },
        waterDays: result.waterDays || 7,
        fromAI: true,
      };

      setScanProgress(100);
      setScanStatus("Done!");
      setTimeout(()=>{ setIdentified(plant); setScanning(false); setScreen("result"); },400);

    } catch(err) {
      clearInterval(scanRef.current);
      setScanning(false); setScanProgress(0);
      setScanError("Could not identify plant — "+err.message+". Please try again.");
    }
  }

  function handleFileUpload(e) {
    const file=e.target.files[0]; if(!file) return;
    setScanError(null);
    const reader=new FileReader();
    reader.onload=(ev)=>{
      const dataUrl=ev.target.result;
      setUploadedImage(dataUrl);
    };
    reader.readAsDataURL(file);
    e.target.value="";
  }

  function triggerAIScan() {
    if(!uploadedImage) return;
    const [meta,base64]=uploadedImage.split(",");
    const mimeType=meta.match(/:(.*?);/)[1];
    startAIScan(base64, mimeType);
  }

  function addToCollection() {
    if(!collection.find(c=>c.id===identified.id)) {
      setCollection(prev=>[...prev,{
        ...identified,
        collectionId:"c"+Date.now(),
        addedDate:new Date(),
        lastWatered:new Date(),
        nickname:identified.common,
        userPhoto: uploadedImage || null,   // ← save the actual uploaded photo
      }]);
    }
    setSavedMsg(true);
    setTimeout(()=>{setSavedMsg(false);setUploadedImage(null);goPlants();},1000);
  }

  function waterPlant(id) {
    setCollection(prev=>prev.map(p=>p.collectionId===id?{...p,lastWatered:new Date()}:p));
    setJustWatered(id); setTimeout(()=>setJustWatered(null),1500);
  }

  function toggleTask(id){setTasks(prev=>prev.map(t=>t.id===id?{...t,done:!t.done}:t));}
  function deleteTask(id){setTasks(prev=>prev.filter(t=>t.id!==id));}
  function addTask(){
    if(!newTask.plantId||!newTask.date) return;
    const plant=collection.find(c=>c.collectionId===newTask.plantId);
    setTasks(prev=>[...prev,{id:"t"+Date.now(),...newTask,plantNickname:plant?.nickname||"",plantEmoji:plant?.emoji||"🌿",done:false}]);
    setShowAddTask(false); setNewTask({type:"water",plantId:"",date:fmtDateInput(Date.now()),note:""});
  }

  const filteredTasks=tasks.filter(t=>schedFilter==="upcoming"?!t.done:schedFilter==="done"?t.done:true).sort((a,b)=>new Date(a.date)-new Date(b.date));
  const todayTasks=tasks.filter(t=>!t.done&&t.date===fmtDateInput(Date.now()));
  const overdueTasks=tasks.filter(t=>!t.done&&new Date(t.date)<new Date(fmtDateInput(Date.now())));

  function saveNote(){
    if(!noteForm.title.trim()) return;
    const plant=collection.find(c=>c.collectionId===noteForm.plantId);
    if(editNote){
      setNotes(prev=>prev.map(n=>n.id===editNote?{...n,...noteForm,plantNickname:plant?.nickname||n.plantNickname}:n));
      setEditNote(null);
    } else {
      setNotes(prev=>[{id:"n"+Date.now(),...noteForm,plantNickname:plant?.nickname||"",createdAt:new Date()},...prev]);
    }
    setNoteForm({title:"",body:"",color:"green",plantId:""}); setShowAddNote(false);
  }
  function openEditNote(n){setEditNote(n.id);setNoteForm({title:n.title,body:n.body,color:n.color,plantId:n.plantId||""});setShowAddNote(true);}

  const filteredNotes=notes.filter(n=>n.title.toLowerCase().includes(noteSearch.toLowerCase())||n.body.toLowerCase().includes(noteSearch.toLowerCase()));
  const browsePlants=PLANT_DB.filter(p=>p.common.toLowerCase().includes(browseSearch.toLowerCase())||p.name.toLowerCase().includes(browseSearch.toLowerCase()));

  // ── Shared plant detail tabs ──────────────────────────────────────────────
  const PlantTabs=({plant,isInCollection})=>(
    <div style={{flex:1,overflowY:"auto",padding:"13px"}}>
      {plantTab==="info" && (
        <div className="anim-pop">
          <div style={{fontFamily:"Fraunces, serif",fontSize:20,color:"#1c3a20",fontWeight:300,marginBottom:2}}>{plant.nickname||plant.common}</div>
          <div style={{fontFamily:"Fraunces, serif",fontSize:12,color:"#6b7c6d",fontStyle:"italic",marginBottom:9}}>{plant.name}</div>
          <div style={{display:"flex",gap:5,flexWrap:"wrap",marginBottom:10}}>{(plant.tags||[]).map(t=><span key={t} style={{background:"#e8f0e2",color:"#3d6830",fontSize:11,padding:"3px 9px",borderRadius:20,fontWeight:500}}>{t}</span>)}</div>
          <div style={{background:"#fff8e1",borderRadius:10,padding:"8px 11px",marginBottom:10,border:"1px solid #ffe082",fontSize:12,color:"#e65100"}}>⚠ {plant.caution}</div>
          <div style={{fontSize:13,color:"#4a5c4c",lineHeight:1.7,marginBottom:12}}>{plant.desc}</div>
          {plant.funFact&&<div style={{background:"#e8f5e9",borderRadius:11,padding:"11px",border:"1px solid #a5d6a7",marginBottom:12}}><div style={{fontSize:10,fontWeight:500,color:"#2e7d32",marginBottom:4,textTransform:"uppercase",letterSpacing:"0.5px"}}>🌟 Fun fact</div><div style={{fontSize:12,color:"#2e7d32",lineHeight:1.6}}>{plant.funFact}</div></div>}
          {isInCollection&&(()=>{const ws=getWaterStatus(plant);return(
            <div style={{background:ws.dot==="#e53935"?"#fff5f5":ws.dot==="#f57c00"?"#fff8f0":"#f0fff4",borderRadius:12,padding:"11px",border:`1px solid ${ws.dot}30`,display:"flex",alignItems:"center",gap:10}}>
              <div style={{fontSize:24}}>💧</div>
              <div><div style={{fontSize:13,fontWeight:500,color:ws.dot}}>{ws.label}</div><div style={{fontSize:11,color:"#6b7c6d",marginTop:1}}>Last watered {daysSince(plant.lastWatered)===0?"today":`${daysSince(plant.lastWatered)}d ago`}</div></div>
              <button className="lb" onClick={()=>{waterPlant(plant.collectionId);setSelectedPlant(prev=>({...prev,lastWatered:new Date()}));}} style={{marginLeft:"auto",background:"#1c3a20",color:"#c8e6b0",borderRadius:9,padding:"6px 11px",fontSize:11,fontWeight:500}}>Water</button>
            </div>
          );})()}
        </div>
      )}
      {plantTab==="care" && (
        <div className="anim-pop">
          {[["💧","Watering",plant.care?.water],["☀️","Light",plant.care?.light],["🌡️","Temperature",plant.care?.temp],["💨","Humidity",plant.care?.humidity],["🌱","Fertilizing",plant.care?.fertilize],["🪴","Repotting",plant.care?.repot],["✂️","Pruning",plant.care?.pruning],["🔄","Propagation",plant.care?.propagation]].filter(([,,v])=>v).map(([icon,label,val])=>(
            <div key={label} style={{background:"white",borderRadius:11,padding:"11px 12px",marginBottom:7,border:"0.5px solid rgba(0,0,0,0.07)",display:"flex",gap:11,alignItems:"flex-start"}}>
              <div style={{fontSize:18,marginTop:1}}>{icon}</div>
              <div><div style={{fontSize:10,fontWeight:500,color:"#6b7c6d",textTransform:"uppercase",letterSpacing:"0.5px",marginBottom:2}}>{label}</div><div style={{fontSize:13,color:"#1c3a20",lineHeight:1.5}}>{val}</div></div>
            </div>
          ))}
        </div>
      )}
      {plantTab==="soil" && (
        <div className="anim-pop">
          <div style={{background:"#1c3a20",borderRadius:13,padding:"13px",marginBottom:10}}>
            <div style={{fontSize:10,color:"rgba(200,230,176,0.5)",textTransform:"uppercase",letterSpacing:"0.6px",marginBottom:4}}>Recommended mix</div>
            <div style={{fontSize:14,color:"#c8e6b0",fontFamily:"Fraunces, serif",fontWeight:300}}>{plant.soil?.mix}</div>
          </div>
          <div style={{background:"white",borderRadius:12,padding:"12px",marginBottom:8,border:"0.5px solid rgba(0,0,0,0.07)"}}>
            <div style={{fontSize:10,fontWeight:500,color:"#6b7c6d",textTransform:"uppercase",letterSpacing:"0.5px",marginBottom:8}}>🧪 DIY Recipe</div>
            {(plant.soil?.recipe||"").split("·").map((part,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:9,marginBottom:6}}>
                <div style={{width:7,height:7,borderRadius:"50%",background:["#7ec96b","#4a9e5c","#2e7d32","#1b5e20"][i%4],flexShrink:0}}/>
                <div style={{fontSize:13,color:"#1c3a20"}}>{part.trim()}</div>
              </div>
            ))}
          </div>
          {[["⚗️","pH",plant.soil?.ph],["🚰","Drainage",plant.soil?.drainage]].map(([icon,label,val])=>(
            <div key={label} style={{background:"white",borderRadius:11,padding:"10px 12px",marginBottom:7,border:"0.5px solid rgba(0,0,0,0.07)",display:"flex",gap:10}}>
              <div style={{fontSize:17}}>{icon}</div>
              <div><div style={{fontSize:10,fontWeight:500,color:"#6b7c6d",textTransform:"uppercase",letterSpacing:"0.5px",marginBottom:2}}>{label}</div><div style={{fontSize:13,color:"#1c3a20"}}>{val}</div></div>
            </div>
          ))}
          {plant.soil?.notes&&<div style={{background:"#e8f5e9",borderRadius:11,padding:"11px",border:"1px solid #a5d6a7"}}><div style={{fontSize:10,fontWeight:500,color:"#2e7d32",textTransform:"uppercase",letterSpacing:"0.5px",marginBottom:4}}>💡 Pro tip</div><div style={{fontSize:12,color:"#2e7d32",lineHeight:1.6}}>{plant.soil.notes}</div></div>}
        </div>
      )}
      {plantTab==="signs" && (
        <div className="anim-pop">
          {[{icon:"💦",label:"Overwatering",color:"#1565c0",bg:"#e3f2fd",border:"#90caf9",val:plant.signs?.overwater},{icon:"🏜️",label:"Underwatering",color:"#e65100",bg:"#fff3e0",border:"#ffcc80",val:plant.signs?.underwater},{icon:"🔆",label:"Too much sun",color:"#f57f17",bg:"#fffde7",border:"#fff176",val:plant.signs?.tooMuchSun},{icon:"🌑",label:"Too little light",color:"#4a148c",bg:"#f3e5f5",border:"#ce93d8",val:plant.signs?.tooLittleLight}].filter(i=>i.val).map(({icon,label,color,bg,border,val})=>(
            <div key={label} style={{background:bg,borderRadius:12,padding:"12px",marginBottom:8,border:`1px solid ${border}`}}>
              <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:5}}><span style={{fontSize:16}}>{icon}</span><div style={{fontSize:11,fontWeight:500,color,textTransform:"uppercase",letterSpacing:"0.5px"}}>{label}</div></div>
              <div style={{fontSize:12,color,lineHeight:1.55}}>{val}</div>
            </div>
          ))}
          {plant.pests&&<div style={{background:"#eceff1",borderRadius:12,padding:"11px",border:"1px solid #b0bec5"}}><div style={{fontSize:10,fontWeight:500,color:"#455a64",textTransform:"uppercase",letterSpacing:"0.5px",marginBottom:6}}>🐛 Common pests</div><div style={{display:"flex",flexWrap:"wrap",gap:5}}>{plant.pests.map(p=><span key={p} style={{background:"white",color:"#455a64",fontSize:11,padding:"3px 9px",borderRadius:20,border:"1px solid #cfd8dc"}}>{p}</span>)}</div></div>}
        </div>
      )}
    </div>
  );

  return (
    <div style={{minHeight:"100vh",background:"#0f1f10",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'DM Sans',system-ui,sans-serif",padding:"24px 12px"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;1,9..144,300&family=DM+Sans:wght@300;400;500&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        ::-webkit-scrollbar{width:0;}
        .lb{cursor:pointer;border:none;font-family:inherit;transition:all 0.15s;}
        .lb:active{transform:scale(0.96);}
        .phover{transition:transform 0.18s;cursor:pointer;}
        .phover:hover{transform:translateY(-2px);}
        .nhover{cursor:pointer;transition:opacity 0.15s;}
        .nhover:active{opacity:0.6;}
        @keyframes slideUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
        @keyframes popIn{0%{transform:scale(0.85);opacity:0}70%{transform:scale(1.04)}100%{transform:scale(1);opacity:1}}
        @keyframes scanPulse{0%,100%{opacity:0.3}50%{opacity:1}}
        @keyframes scanLine{0%{top:20px;opacity:0}10%{opacity:1}90%{opacity:1}100%{top:220px;opacity:0}}
        @keyframes spin{to{transform:rotate(360deg)}}
        .scan-line{position:absolute;left:10%;width:80%;height:2px;background:linear-gradient(90deg,transparent,#7ec96b,transparent);animation:scanLine 1.6s ease-in-out infinite;}
        .anim-pop{animation:popIn 0.38s ease forwards;}
        .pb{transition:width 0.2s linear;}
        input,textarea,select{font-family:inherit;outline:none;}
        input:focus,textarea:focus,select:focus{border-color:#7ec96b!important;}
        .note-card{transition:transform 0.18s,box-shadow 0.18s;}
        .note-card:hover{transform:translateY(-1px);box-shadow:0 4px 12px rgba(0,0,0,0.08);}
        .upload-zone{transition:all 0.2s;cursor:pointer;}
        .upload-zone:hover{border-color:#7ec96b!important;background:rgba(126,201,107,0.08)!important;}
      `}</style>

      <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileUpload} style={{display:"none"}}/>

      <div style={{width:360,background:"#1a1a1a",borderRadius:52,padding:12,boxShadow:"0 32px 80px rgba(0,0,0,0.7),inset 0 0 0 1px rgba(255,255,255,0.08)"}}>
        <div style={{width:100,height:28,background:"#1a1a1a",borderRadius:"0 0 20px 20px",margin:"0 auto 6px"}}/>
        <div style={{background:"#f5f1ea",borderRadius:40,overflow:"hidden",height:680,display:"flex",flexDirection:"column",position:"relative"}}>

          {/* ── HOME ── */}
          {screen==="home"&&(
            <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
              <div style={{background:"#1c3a20",padding:"18px 18px 16px",flexShrink:0}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                  <div>
                    <div style={{fontFamily:"Fraunces, serif",fontSize:26,color:"#c8e6b0",fontWeight:300,lineHeight:1}}>Leaf<span style={{fontStyle:"italic",color:"#7ec96b"}}>ly</span></div>
                    <div style={{fontSize:11,color:"rgba(200,230,176,0.4)",marginTop:2}}>Your plant companion</div>
                  </div>
                  <div style={{width:36,height:36,borderRadius:"50%",background:"#2d5c33",display:"flex",alignItems:"center",justifyContent:"center",fontSize:17}}>🌿</div>
                </div>
                <div style={{display:"flex",gap:7}}>
                  {[{n:collection.length,l:"Plants",fn:goPlants},{n:todayTasks.length+overdueTasks.length,l:"Tasks today",urgent:(todayTasks.length+overdueTasks.length)>0,fn:goSchedule},{n:notes.length,l:"Notes",fn:goNotes},{n:PLANT_DB.length,l:"Plant DB",fn:goBrowse}].map((s,i)=>(
                    <div key={i} className="nhover" onClick={s.fn} style={{flex:1,background:"rgba(255,255,255,0.07)",borderRadius:10,padding:"8px 0",textAlign:"center"}}>
                      <div style={{fontSize:17,fontWeight:500,color:s.urgent?"#ffb74d":"#c8e6b0"}}>{s.n}</div>
                      <div style={{fontSize:9,color:"rgba(200,230,176,0.4)",marginTop:1}}>{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{flex:1,overflowY:"auto",padding:"13px"}}>
                {/* CTAs */}
                <div style={{display:"flex",gap:8,marginBottom:14}}>
                  <div className="lb" onClick={goScan} style={{flex:1,background:"linear-gradient(135deg,#1c3a20,#2d5c33)",borderRadius:14,padding:"13px 14px",display:"flex",alignItems:"center",gap:10}}>
                    <div style={{fontSize:20,width:36,height:36,background:"rgba(126,201,107,0.15)",borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",border:"1.5px solid rgba(126,201,107,0.25)"}}>🔍</div>
                    <div><div style={{fontFamily:"Fraunces, serif",fontSize:14,color:"#c8e6b0",fontWeight:300}}>Identify</div><div style={{fontSize:10,color:"rgba(200,230,176,0.4)"}}>Scan or upload photo</div></div>
                  </div>
                  <div className="lb" onClick={goBrowse} style={{flex:1,background:"linear-gradient(135deg,#2d3a1c,#3d5c20)",borderRadius:14,padding:"13px 14px",display:"flex",alignItems:"center",gap:10}}>
                    <div style={{fontSize:20,width:36,height:36,background:"rgba(126,201,107,0.1)",borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",border:"1.5px solid rgba(126,201,107,0.2)"}}>📚</div>
                    <div><div style={{fontFamily:"Fraunces, serif",fontSize:14,color:"#c8e6b0",fontWeight:300}}>Browse</div><div style={{fontSize:10,color:"rgba(200,230,176,0.4)"}}>Plant library</div></div>
                  </div>
                </div>
                {/* Today tasks */}
                {(todayTasks.length>0||overdueTasks.length>0)&&(
                  <div style={{marginBottom:14}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                      <div style={{fontSize:10,fontWeight:500,color:"#6b7c6d",letterSpacing:"0.8px",textTransform:"uppercase"}}>Tasks today</div>
                      <div className="nhover" onClick={goSchedule} style={{fontSize:11,color:"#4a8c3a",fontWeight:500}}>See all</div>
                    </div>
                    {[...overdueTasks,...todayTasks].slice(0,3).map(t=>{
                      const tt=TASK_TYPES.find(x=>x.id===t.type);
                      const isOD=new Date(t.date)<new Date(fmtDateInput(Date.now()));
                      return(
                        <div key={t.id} style={{background:"white",borderRadius:11,padding:"9px 11px",display:"flex",alignItems:"center",gap:9,marginBottom:6,border:`0.5px solid ${isOD?"#ffcdd2":"rgba(0,0,0,0.07)"}`}}>
                          <div style={{fontSize:16,width:30,height:30,background:tt.bg,borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center"}}>{tt.emoji}</div>
                          <div style={{flex:1}}><div style={{fontSize:12,fontWeight:500,color:"#1c3a20"}}>{tt.label} · {t.plantEmoji} {t.plantNickname}</div>{isOD&&<div style={{fontSize:10,color:"#e53935"}}>Overdue</div>}</div>
                          <div className="lb" onClick={()=>toggleTask(t.id)} style={{width:22,height:22,borderRadius:"50%",border:"1.5px solid #a5d494",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,color:"#3d8030"}}>✓</div>
                        </div>
                      );
                    })}
                  </div>
                )}
                {/* My Collection card */}
                <div className="lb" onClick={goPlants} style={{background:"white",borderRadius:16,padding:"14px 16px",marginBottom:14,border:"1.5px solid #c8e6b0",display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                  <div style={{display:"flex",alignItems:"center",gap:10}}>
                    <div style={{width:40,height:40,background:"#e8f5e9",borderRadius:12,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20}}>🌿</div>
                    <div>
                      <div style={{fontFamily:"Fraunces, serif",fontSize:16,color:"#1c3a20",fontWeight:300}}>My Collection</div>
                      <div style={{fontSize:11,color:"#6b7c6d",marginTop:1}}>{collection.length} plant{collection.length!==1?"s":""} saved</div>
                    </div>
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:6}}>
                    <div style={{display:"flex"}}>
                      {collection.slice(0,4).map((p,i)=>(
                        <div key={p.collectionId} style={{width:28,height:28,borderRadius:"50%",overflow:"hidden",marginLeft:i===0?0:-8,border:"2px solid white",flexShrink:0}}>
                          {p.userPhoto
                            ? <img src={p.userPhoto} alt={p.common} style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                            : <div style={{width:"100%",height:"100%",background:p.bg,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13}}>{p.emoji}</div>
                          }
                        </div>
                      ))}
                      {collection.length>4&&<div style={{width:28,height:28,borderRadius:"50%",background:"#e8f0e2",display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:500,color:"#4a6840",marginLeft:-8,border:"2px solid white"}}>+{collection.length-4}</div>}
                    </div>
                    <div style={{color:"#7ec96b",fontSize:18}}>›</div>
                  </div>
                </div>
                {/* Recent notes */}
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:7}}>
                  <div style={{fontSize:10,fontWeight:500,color:"#6b7c6d",letterSpacing:"0.8px",textTransform:"uppercase"}}>Recent notes</div>
                  <div className="nhover" onClick={goNotes} style={{fontSize:11,color:"#4a8c3a",fontWeight:500}}>See all</div>
                </div>
                {notes.slice(0,2).map(n=>{
                  const nc=NOTE_COLORS.find(c=>c.id===n.color);
                  return(
                    <div key={n.id} className="note-card nhover" onClick={goNotes} style={{background:nc.bg,border:`1px solid ${nc.border}`,borderRadius:11,padding:"10px 12px",marginBottom:7}}>
                      <div style={{fontSize:12,fontWeight:500,color:nc.text,marginBottom:2}}>{n.title}</div>
                      <div style={{fontSize:11,color:nc.text,opacity:0.7,lineHeight:1.5,overflow:"hidden",display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical"}}>{n.body}</div>
                      {n.plantNickname&&<div style={{fontSize:10,marginTop:5,color:nc.text,opacity:0.55}}>📌 {n.plantNickname}</div>}
                    </div>
                  );
                })}
              </div>
              <NavBar active="home" onHome={goHome} onScan={goScan} onPlants={goPlants} onSchedule={goSchedule} onNotes={goNotes} count={collection.length}/>
            </div>
          )}

          {/* ── SCAN ── */}
          {screen==="scan"&&(
            <div style={{flex:1,background:"#0d1a0f",display:"flex",flexDirection:"column"}}>
              {/* Viewfinder */}
              <div style={{flex:1,position:"relative",display:"flex",alignItems:"center",justifyContent:"center",minHeight:340,overflow:"hidden"}}>
                <button className="lb" onClick={goHome} style={{position:"absolute",top:16,left:16,width:36,height:36,background:"rgba(255,255,255,0.12)",borderRadius:"50%",color:"#c8e6b0",fontSize:18,zIndex:3}}>‹</button>
                <div style={{fontSize:10,color:"rgba(200,230,176,0.4)",position:"absolute",top:22,left:"50%",transform:"translateX(-50%)",letterSpacing:"1px",textTransform:"uppercase",zIndex:3}}>Plant Identifier</div>
                {uploadedImage?(
                  <div style={{position:"relative",width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center"}}>
                    <img src={uploadedImage} alt="uploaded" style={{width:"100%",height:"100%",objectFit:"cover",position:"absolute",inset:0,opacity:scanning?0.6:0.9}}/>
                    {scanning&&<div style={{position:"absolute",inset:0,background:"rgba(0,20,0,0.35)"}}/>}
                    <div style={{position:"relative",zIndex:2,width:200,height:200}}>
                      {[{top:0,left:0,borderTop:"2.5px solid #7ec96b",borderLeft:"2.5px solid #7ec96b"},{top:0,right:0,borderTop:"2.5px solid #7ec96b",borderRight:"2.5px solid #7ec96b"},{bottom:0,left:0,borderBottom:"2.5px solid #7ec96b",borderLeft:"2.5px solid #7ec96b"},{bottom:0,right:0,borderBottom:"2.5px solid #7ec96b",borderRight:"2.5px solid #7ec96b"}].map((s,i)=><div key={i} style={{position:"absolute",width:30,height:30,...s}}/>)}
                      {scanning&&<div className="scan-line" style={{top:20}}/>}
                    </div>
                  </div>
                ):(
                  <div style={{textAlign:"center"}}>
                    <div style={{fontSize:88,lineHeight:1,filter:"drop-shadow(0 0 20px rgba(126,201,107,0.3))",animation:scanning?"scanPulse 0.8s ease-in-out infinite":"none"}}>{scanEmoji}</div>
                    <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",width:200,height:200}}>
                      {[{top:0,left:0,borderTop:"2px solid #7ec96b",borderLeft:"2px solid #7ec96b"},{top:0,right:0,borderTop:"2px solid #7ec96b",borderRight:"2px solid #7ec96b"},{bottom:0,left:0,borderBottom:"2px solid #7ec96b",borderLeft:"2px solid #7ec96b"},{bottom:0,right:0,borderBottom:"2px solid #7ec96b",borderRight:"2px solid #7ec96b"}].map((s,i)=><div key={i} style={{position:"absolute",width:28,height:28,...s}}/>)}
                      {scanning&&<div className="scan-line" style={{top:20}}/>}
                    </div>
                  </div>
                )}
                {scanning&&(
                  <div style={{position:"absolute",bottom:16,left:20,right:20,zIndex:3}}>
                    <div style={{fontSize:12,color:"rgba(200,230,176,0.9)",textAlign:"center",marginBottom:8,fontWeight:500}}>{scanStatus||"Analyzing…"} {Math.round(scanProgress)}%</div>
                    <div style={{height:3,background:"rgba(255,255,255,0.15)",borderRadius:4,overflow:"hidden"}}>
                      <div className="pb" style={{height:"100%",width:`${scanProgress}%`,background:"linear-gradient(90deg,#4a8c3a,#7ec96b)",borderRadius:4}}/>
                    </div>
                  </div>
                )}
              </div>

              {/* Controls */}
              <div style={{padding:"16px 18px 24px",background:"#0d1a0f",flexShrink:0}}>
                {!scanning?(
                  <>
                    <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:20,marginBottom:14}}>
                      {/* Gallery */}
                      <div className="nhover" onClick={()=>fileInputRef.current.click()} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:5}}>
                        <div style={{width:52,height:52,background:"rgba(255,255,255,0.08)",borderRadius:15,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,border:"1.5px solid rgba(126,201,107,0.3)"}}>🖼️</div>
                        <div style={{fontSize:10,color:"rgba(200,230,176,0.5)"}}>Gallery</div>
                      </div>
                      {/* Demo */}
                      <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:5}}>
                        <button className="lb" onClick={startDemoScan} style={{width:66,height:66,background:"#2d5c33",borderRadius:"50%",fontSize:26,display:"flex",alignItems:"center",justifyContent:"center",border:"2px solid rgba(126,201,107,0.4)"}}>📷</button>
                        <div style={{fontSize:10,color:"rgba(200,230,176,0.35)"}}>Demo</div>
                      </div>
                      {/* Reset */}
                      <div className="nhover" onClick={()=>{setUploadedImage(null);setScanError(null);setScanEmoji("🌿");}} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:5}}>
                        <div style={{width:52,height:52,background:"rgba(255,255,255,0.06)",borderRadius:15,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,border:"1.5px solid rgba(200,200,200,0.1)"}}>↺</div>
                        <div style={{fontSize:10,color:"rgba(200,230,176,0.25)"}}>Reset</div>
                      </div>
                    </div>

                    {!uploadedImage?(
                      <>
                        {/* Upload zone */}
                        <div className="upload-zone" onClick={()=>fileInputRef.current.click()} style={{border:"1.5px dashed rgba(126,201,107,0.4)",borderRadius:14,padding:"13px 16px",display:"flex",alignItems:"center",gap:12,marginBottom:10}}>
                          <div style={{fontSize:24}}>📁</div>
                          <div>
                            <div style={{fontSize:13,color:"rgba(200,230,176,0.85)",fontWeight:500}}>Upload a photo from gallery</div>
                            <div style={{fontSize:11,color:"rgba(200,230,176,0.35)",marginTop:2}}>AI reads your actual photo & identifies the plant</div>
                          </div>
                          <div style={{marginLeft:"auto",fontSize:16,color:"#7ec96b"}}>›</div>
                        </div>
                        <div style={{display:"flex",gap:7,justifyContent:"center",marginBottom:4}}>
                          {SCAN_FRAMES.slice(0,6).map((e,i)=><div key={i} className="nhover" onClick={()=>setScanEmoji(e)} style={{fontSize:18,opacity:scanEmoji===e?1:0.3}}>{e}</div>)}
                        </div>
                        <div style={{fontSize:10,color:"rgba(200,230,176,0.18)",textAlign:"center"}}>Tap emoji above + 📷 Demo to test without a photo</div>
                      </>
                    ):(
                      <>
                        {/* Photo loaded — big AI identify button */}
                        <div style={{background:"rgba(126,201,107,0.08)",borderRadius:12,padding:"10px 13px",border:"1px solid rgba(126,201,107,0.2)",display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
                          <img src={uploadedImage} alt="preview" style={{width:42,height:42,borderRadius:9,objectFit:"cover",flexShrink:0}}/>
                          <div style={{flex:1}}>
                            <div style={{fontSize:12,color:"#c8e6b0",fontWeight:500}}>Photo ready ✓</div>
                            <div style={{fontSize:10,color:"rgba(200,230,176,0.45)",marginTop:1}}>Claude AI will look at this image</div>
                          </div>
                          <div className="nhover" onClick={()=>{setUploadedImage(null);setScanError(null);}} style={{fontSize:14,color:"rgba(200,230,176,0.35)"}}>✕</div>
                        </div>
                        <button className="lb" onClick={triggerAIScan} style={{width:"100%",background:"#7ec96b",color:"#1c3a20",borderRadius:13,padding:"14px",fontSize:14,fontWeight:500,display:"flex",alignItems:"center",justifyContent:"center",gap:8,boxShadow:"0 0 0 4px rgba(126,201,107,0.2)"}}>
                          🔍 Identify Plant with AI
                        </button>
                        {scanError&&(
                          <div style={{background:"rgba(255,150,100,0.1)",borderRadius:10,padding:"10px 12px",marginTop:10,border:"1px solid rgba(255,150,100,0.25)",fontSize:12,color:"#ffb74d",lineHeight:1.5}}>
                            ⚠ {scanError}
                          </div>
                        )}
                      </>
                    )}
                  </>
                ):(
                  <div style={{textAlign:"center",padding:"8px 0",fontSize:13,color:"rgba(200,230,176,0.65)",animation:"scanPulse 0.8s infinite"}}>
                    {uploadedImage?"🔬 Claude AI is reading your photo…":"🔬 Scanning…"}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ── RESULT ── */}
          {screen==="result"&&identified&&(
            <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden",animation:"slideUp 0.3s ease"}}>
              <div style={{background: uploadedImage ? "#1c3a20" : identified.bg ? `color-mix(in srgb, ${identified.bg} 60%, #1c3a20)` : "#1c3a20",height:165,display:"flex",alignItems:"center",justifyContent:"center",position:"relative",flexShrink:0,overflow:"hidden"}}>
                {uploadedImage&&<img src={uploadedImage} alt="plant" style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",opacity:0.5}}/>}
                <div style={{fontSize:uploadedImage?60:72,position:"relative",zIndex:1,filter:"drop-shadow(0 2px 8px rgba(0,0,0,0.3))"}}>{identified.emoji}</div>
                <button className="lb" onClick={()=>{setScreen("scan");}} style={{position:"absolute",top:14,left:14,width:34,height:34,background:"rgba(0,0,0,0.3)",borderRadius:"50%",color:"white",fontSize:16,zIndex:2}}>‹</button>
                <div style={{position:"absolute",bottom:-13,left:"50%",transform:"translateX(-50%)",background:identified.fromAI?"#7ec96b":"#5a9e4a",color:"#1c3a20",fontSize:11,fontWeight:500,padding:"4px 13px",borderRadius:20,whiteSpace:"nowrap",zIndex:2}}>
                  {identified.fromAI?"🤖 AI identified":"Demo"} · {identified.confidence}% confidence
                </div>
              </div>

              <div style={{display:"flex",background:"white",borderBottom:"0.5px solid rgba(0,0,0,0.08)",flexShrink:0}}>
                {["care","soil","signs","info"].map(tab=>(
                  <div key={tab} className="nhover" onClick={()=>setPlantTab(tab)} style={{flex:1,textAlign:"center",padding:"10px 0",fontSize:11,fontWeight:500,color:plantTab===tab?"#1c3a20":"#9e9e9e",borderBottom:plantTab===tab?"2px solid #3d8030":"2px solid transparent"}}>{tab==="signs"?"Diagnosis":tab.charAt(0).toUpperCase()+tab.slice(1)}</div>
                ))}
              </div>

              <PlantTabs plant={identified} isInCollection={false}/>

              <div style={{padding:"12px 14px 16px",background:"#f5f1ea",borderTop:"0.5px solid rgba(0,0,0,0.06)",flexShrink:0}}>
                <button className="lb" onClick={addToCollection} style={{width:"100%",background:savedMsg?"#4caf50":"#1c3a20",color:savedMsg?"white":"#c8e6b0",borderRadius:13,padding:"13px",fontSize:14,fontWeight:500}}>
                  {savedMsg?"✓ Added to collection!":"Add to my collection"}
                </button>
              </div>
            </div>
          )}

          {/* ── PLANTS / COLLECTION ── */}
          {screen==="plants"&&(
            <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
              <div style={{background:"#1c3a20",padding:"18px 18px 14px",flexShrink:0}}>
                <div style={{fontFamily:"Fraunces, serif",fontSize:22,color:"#c8e6b0",fontWeight:300,marginBottom:2}}>My Collection</div>
                <div style={{fontSize:11,color:"rgba(200,230,176,0.4)"}}>{collection.length} plant{collection.length!==1?"s":""} saved</div>
              </div>
              <div style={{flex:1,overflowY:"auto",padding:13}}>
                {collection.length===0&&(
                  <div style={{textAlign:"center",padding:"40px 20px",color:"#9baf9b"}}>
                    <div style={{fontSize:40,marginBottom:12}}>🌱</div>
                    <div style={{fontSize:15,fontWeight:500,marginBottom:6}}>No plants yet</div>
                    <div style={{fontSize:13,opacity:0.7,marginBottom:16}}>Upload a photo to identify your first plant</div>
                    <button className="lb" onClick={goScan} style={{background:"#1c3a20",color:"#c8e6b0",borderRadius:12,padding:"12px 20px",fontSize:13,fontWeight:500}}>+ Identify a plant</button>
                  </div>
                )}
                {collection.map((p,i)=>{
                  const ws=getWaterStatus(p);
                  return(
                    <div key={p.collectionId} className="phover" onClick={()=>{setSelectedPlant(p);setPlantTab("care");setScreen("plantDetail");}} style={{background:"white",borderRadius:14,padding:"11px",display:"flex",alignItems:"center",gap:11,marginBottom:8,border:"0.5px solid rgba(0,0,0,0.07)",animation:`slideUp ${0.07+i*0.04}s ease`}}>
                      <PlantThumb plant={p} size={50} radius={12} fontSize={28}/>
                      <div style={{flex:1,minWidth:0}}>
                        <div style={{fontSize:13,fontWeight:500,color:"#1c3a20",marginBottom:1}}>{p.nickname}</div>
                        <div style={{fontSize:10,color:"#6b7c6d",fontStyle:"italic",marginBottom:3,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{p.name}</div>
                        <div style={{fontSize:10,color:ws.color,display:"flex",alignItems:"center",gap:3}}><span style={{width:5,height:5,borderRadius:"50%",background:ws.dot,display:"inline-block"}}/>💧 {ws.label}</div>
                      </div>
                      <div style={{color:"#ccc",fontSize:17}}>›</div>
                    </div>
                  );
                })}
                <div className="phover" onClick={goScan} style={{background:"#eef6e8",borderRadius:14,padding:"14px",display:"flex",alignItems:"center",justifyContent:"center",gap:9,border:"1.5px dashed #a5d494",marginTop:4}}>
                  <div style={{fontSize:18}}>🌿</div>
                  <div style={{fontSize:13,color:"#4a8c3a",fontWeight:500}}>Identify & add a new plant</div>
                </div>
              </div>
              <NavBar active="plants" onHome={goHome} onScan={goScan} onPlants={goPlants} onSchedule={goSchedule} onNotes={goNotes} count={collection.length}/>
            </div>
          )}

          {/* ── PLANT DETAIL ── */}
          {screen==="plantDetail"&&selectedPlant&&(
            <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden",animation:"slideUp 0.28s ease"}}>
              <div style={{background:"#1c3a20",height:175,display:"flex",alignItems:"center",justifyContent:"center",position:"relative",flexShrink:0,overflow:"hidden"}}>
                {selectedPlant.userPhoto
                  ? <>
                      <img src={selectedPlant.userPhoto} alt={selectedPlant.common} style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",opacity:0.85}}/>
                      <div style={{position:"absolute",inset:0,background:"linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 60%)"}}/>
                      <div style={{position:"absolute",bottom:14,left:16,right:16,zIndex:2}}>
                        <div style={{fontFamily:"Fraunces, serif",fontSize:20,color:"white",fontWeight:300,textShadow:"0 1px 4px rgba(0,0,0,0.6)"}}>{selectedPlant.nickname}</div>
                        <div style={{fontSize:11,color:"rgba(255,255,255,0.7)",fontStyle:"italic",textShadow:"0 1px 3px rgba(0,0,0,0.5)"}}>{selectedPlant.name}</div>
                      </div>
                    </>
                  : <div style={{fontSize:65}}>{selectedPlant.emoji}</div>
                }
                <button className="lb" onClick={()=>setScreen("plants")} style={{position:"absolute",top:14,left:14,width:34,height:34,background:"rgba(0,0,0,0.3)",borderRadius:"50%",color:"white",fontSize:16,zIndex:3}}>‹</button>
              </div>
              <div style={{display:"flex",background:"white",borderBottom:"0.5px solid rgba(0,0,0,0.08)",flexShrink:0}}>
                {["care","soil","signs","info"].map(tab=>(
                  <div key={tab} className="nhover" onClick={()=>setPlantTab(tab)} style={{flex:1,textAlign:"center",padding:"10px 0",fontSize:11,fontWeight:500,color:plantTab===tab?"#1c3a20":"#9e9e9e",borderBottom:plantTab===tab?"2px solid #3d8030":"2px solid transparent"}}>{tab==="signs"?"Diagnosis":tab.charAt(0).toUpperCase()+tab.slice(1)}</div>
                ))}
              </div>
              <PlantTabs plant={selectedPlant} isInCollection={true}/>
              <NavBar active="plants" onHome={goHome} onScan={goScan} onPlants={goPlants} onSchedule={goSchedule} onNotes={goNotes} count={collection.length}/>
            </div>
          )}

          {/* ── BROWSE ── */}
          {screen==="browse"&&(
            <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
              <div style={{background:"#1c3a20",padding:"18px 18px 14px",flexShrink:0}}>
                <div style={{fontFamily:"Fraunces, serif",fontSize:22,color:"#c8e6b0",fontWeight:300,marginBottom:10}}>Plant Library</div>
                <div style={{background:"rgba(255,255,255,0.1)",borderRadius:10,padding:"8px 12px",display:"flex",alignItems:"center",gap:8}}>
                  <span style={{fontSize:13}}>🔍</span>
                  <input placeholder="Search plants…" value={browseSearch} onChange={e=>setBrowseSearch(e.target.value)} style={{background:"transparent",border:"none",color:"#c8e6b0",fontSize:12,flex:1,outline:"none"}}/>
                </div>
              </div>
              <div style={{flex:1,overflowY:"auto",padding:13}}>
                {browsePlants.map((p,i)=>{
                  const inCol=collection.some(c=>c.id===p.id);
                  return(
                    <div key={p.id} className="phover" onClick={()=>{setSelectedPlant(p);setPlantTab("care");setScreen("browseDetail");}} style={{background:"white",borderRadius:14,padding:"11px",display:"flex",alignItems:"center",gap:11,marginBottom:8,border:"0.5px solid rgba(0,0,0,0.07)",animation:`slideUp ${0.06+i*0.03}s ease`}}>
                      <PlantThumb plant={p} size={50} radius={12} fontSize={28}/>
                      <div style={{flex:1,minWidth:0}}>
                        <div style={{fontSize:13,fontWeight:500,color:"#1c3a20",marginBottom:1,display:"flex",alignItems:"center",gap:6}}>{p.common}{inCol&&<span style={{fontSize:9,background:"#e8f5e9",color:"#2e7d32",padding:"2px 6px",borderRadius:10}}>In collection</span>}</div>
                        <div style={{fontSize:10,color:"#6b7c6d",fontStyle:"italic",marginBottom:3,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{p.name}</div>
                        <div style={{display:"flex",gap:4}}>{p.tags.slice(0,2).map(t=><span key={t} style={{fontSize:9,background:"#f0f4ee",color:"#4a6840",padding:"2px 6px",borderRadius:10}}>{t}</span>)}</div>
                      </div>
                      <div style={{color:"#ccc",fontSize:17}}>›</div>
                    </div>
                  );
                })}
              </div>
              <NavBar active="browse" onHome={goHome} onScan={goScan} onPlants={goPlants} onSchedule={goSchedule} onNotes={goNotes} count={collection.length}/>
            </div>
          )}

          {screen==="browseDetail"&&selectedPlant&&(
            <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden",animation:"slideUp 0.28s ease"}}>
              <div style={{background:"#1c3a20",height:155,display:"flex",alignItems:"center",justifyContent:"center",position:"relative",flexShrink:0,fontSize:65}}>
                {selectedPlant.emoji}
                <button className="lb" onClick={()=>setScreen("browse")} style={{position:"absolute",top:14,left:14,width:34,height:34,background:"rgba(255,255,255,0.12)",borderRadius:"50%",color:"#c8e6b0",fontSize:16}}>‹</button>
                {!collection.some(c=>c.id===selectedPlant.id)&&(
                  <button className="lb" onClick={()=>setCollection(prev=>[...prev,{...selectedPlant,collectionId:"c"+Date.now(),addedDate:new Date(),lastWatered:new Date(),nickname:selectedPlant.common}])} style={{position:"absolute",top:14,right:14,background:"#7ec96b",color:"#1c3a20",borderRadius:10,padding:"6px 12px",fontSize:11,fontWeight:500}}>+ Add</button>
                )}
              </div>
              <div style={{display:"flex",background:"white",borderBottom:"0.5px solid rgba(0,0,0,0.08)",flexShrink:0}}>
                {["care","soil","signs","info"].map(tab=>(
                  <div key={tab} className="nhover" onClick={()=>setPlantTab(tab)} style={{flex:1,textAlign:"center",padding:"10px 0",fontSize:11,fontWeight:500,color:plantTab===tab?"#1c3a20":"#9e9e9e",borderBottom:plantTab===tab?"2px solid #3d8030":"2px solid transparent"}}>{tab==="signs"?"Diagnosis":tab.charAt(0).toUpperCase()+tab.slice(1)}</div>
                ))}
              </div>
              <PlantTabs plant={selectedPlant} isInCollection={false}/>
              <NavBar active="browse" onHome={goHome} onScan={goScan} onPlants={goPlants} onSchedule={goSchedule} onNotes={goNotes} count={collection.length}/>
            </div>
          )}

          {/* ── SCHEDULE ── */}
          {screen==="schedule"&&(
            <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
              <div style={{background:"#1c3a20",padding:"18px 18px 13px",flexShrink:0}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
                  <div>
                    <div style={{fontFamily:"Fraunces, serif",fontSize:22,color:"#c8e6b0",fontWeight:300}}>Schedule</div>
                    <div style={{fontSize:11,color:"rgba(200,230,176,0.4)",marginTop:1}}>{tasks.filter(t=>!t.done).length} upcoming tasks</div>
                  </div>
                  <button className="lb" onClick={()=>setShowAddTask(true)} style={{background:"#7ec96b",color:"#1c3a20",borderRadius:10,padding:"7px 13px",fontSize:12,fontWeight:500}}>+ Add</button>
                </div>
                <div style={{display:"flex",gap:6}}>
                  {[["upcoming","Upcoming"],["done","Done"],["all","All"]].map(([val,lbl])=>(
                    <div key={val} className="nhover" onClick={()=>setSchedFilter(val)} style={{fontSize:11,padding:"5px 12px",borderRadius:20,fontWeight:500,background:schedFilter===val?"#7ec96b":"rgba(255,255,255,0.1)",color:schedFilter===val?"#1c3a20":"rgba(200,230,176,0.65)"}}>{lbl}</div>
                  ))}
                </div>
              </div>
              <div style={{flex:1,overflowY:"auto",padding:"11px 13px"}}>
                {filteredTasks.length===0&&<div style={{textAlign:"center",padding:"40px 20px",color:"#9baf9b"}}><div style={{fontSize:34,marginBottom:9}}>📅</div><div style={{fontSize:14}}>No tasks here</div><div style={{fontSize:12,marginTop:3,opacity:0.7}}>Tap + Add to create one</div></div>}
                {filteredTasks.map((t,i)=>{
                  const tt=TASK_TYPES.find(x=>x.id===t.type);
                  const isOD=!t.done&&new Date(t.date)<new Date(fmtDateInput(Date.now()));
                  const isTD=t.date===fmtDateInput(Date.now());
                  return(
                    <div key={t.id} style={{background:"white",borderRadius:13,padding:"10px 12px",display:"flex",alignItems:"center",gap:10,marginBottom:7,border:`0.5px solid ${isOD?"#ffcdd2":"rgba(0,0,0,0.07)"}`,opacity:t.done?0.5:1,animation:`slideUp ${0.04+i*0.03}s ease`}}>
                      <div className="nhover" onClick={()=>toggleTask(t.id)} style={{width:24,height:24,borderRadius:"50%",border:`2px solid ${t.done?"#7ec96b":"#cde8c4"}`,background:t.done?"#7ec96b":"white",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,color:"white",flexShrink:0}}>{t.done?"✓":""}</div>
                      <div style={{width:32,height:32,background:tt.bg,borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,flexShrink:0}}>{tt.emoji}</div>
                      <div style={{flex:1,minWidth:0}}>
                        <div style={{fontSize:12,fontWeight:500,color:t.done?"#aaa":"#1c3a20",textDecoration:t.done?"line-through":"none"}}>{tt.label}</div>
                        <div style={{fontSize:10,color:"#6b7c6d",marginTop:1}}>{t.plantEmoji} {t.plantNickname}</div>
                        {t.note?<div style={{fontSize:10,color:"#9baf9b",marginTop:1,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{t.note}</div>:null}
                      </div>
                      <div style={{textAlign:"right",flexShrink:0}}>
                        <div style={{fontSize:10,fontWeight:500,color:isOD?"#e53935":isTD?"#4a8c3a":"#999"}}>{isOD?"Overdue":isTD?"Today":fmtDate(t.date)}</div>
                        <div className="nhover" onClick={()=>deleteTask(t.id)} style={{fontSize:11,color:"#ddd",marginTop:3}}>✕</div>
                      </div>
                    </div>
                  );
                })}
              </div>
              {showAddTask&&(
                <div style={{position:"absolute",inset:0,background:"rgba(0,0,0,0.45)",display:"flex",alignItems:"flex-end",zIndex:50}}>
                  <div style={{background:"#f5f1ea",borderRadius:"22px 22px 40px 40px",padding:"18px 17px 26px",width:"100%",animation:"slideUp 0.22s ease"}}>
                    <div style={{fontFamily:"Fraunces, serif",fontSize:17,color:"#1c3a20",fontWeight:300,marginBottom:12}}>New task</div>
                    <div style={{marginBottom:9}}>
                      <div style={{fontSize:10,color:"#6b7c6d",fontWeight:500,marginBottom:5,textTransform:"uppercase",letterSpacing:"0.5px"}}>Task type</div>
                      <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
                        {TASK_TYPES.map(tt=><div key={tt.id} className="nhover" onClick={()=>setNewTask(p=>({...p,type:tt.id}))} style={{fontSize:11,padding:"5px 10px",borderRadius:20,fontWeight:500,background:newTask.type===tt.id?tt.bg:"white",color:newTask.type===tt.id?tt.color:"#888",border:`1px solid ${newTask.type===tt.id?tt.color+"50":"rgba(0,0,0,0.1)"}`}}>{tt.emoji} {tt.label}</div>)}
                      </div>
                    </div>
                    <div style={{marginBottom:8}}><div style={{fontSize:10,color:"#6b7c6d",fontWeight:500,marginBottom:4,textTransform:"uppercase",letterSpacing:"0.5px"}}>Plant</div><select value={newTask.plantId} onChange={e=>setNewTask(p=>({...p,plantId:e.target.value}))} style={{width:"100%",padding:"8px 11px",borderRadius:9,border:"1px solid rgba(0,0,0,0.14)",background:"white",fontSize:12,color:"#1c3a20"}}><option value="">Select a plant…</option>{collection.map(c=><option key={c.collectionId} value={c.collectionId}>{c.emoji} {c.nickname}</option>)}</select></div>
                    <div style={{marginBottom:8}}><div style={{fontSize:10,color:"#6b7c6d",fontWeight:500,marginBottom:4,textTransform:"uppercase",letterSpacing:"0.5px"}}>Date</div><input type="date" value={newTask.date} onChange={e=>setNewTask(p=>({...p,date:e.target.value}))} style={{width:"100%",padding:"8px 11px",borderRadius:9,border:"1px solid rgba(0,0,0,0.14)",background:"white",fontSize:12,color:"#1c3a20"}}/></div>
                    <div style={{marginBottom:13}}><div style={{fontSize:10,color:"#6b7c6d",fontWeight:500,marginBottom:4,textTransform:"uppercase",letterSpacing:"0.5px"}}>Note (optional)</div><input type="text" placeholder="e.g. Use balanced fertilizer…" value={newTask.note} onChange={e=>setNewTask(p=>({...p,note:e.target.value}))} style={{width:"100%",padding:"8px 11px",borderRadius:9,border:"1px solid rgba(0,0,0,0.14)",background:"white",fontSize:12,color:"#1c3a20"}}/></div>
                    <div style={{display:"flex",gap:8}}>
                      <button className="lb" onClick={()=>setShowAddTask(false)} style={{flex:1,background:"white",color:"#888",borderRadius:11,padding:"11px",fontSize:12,border:"1px solid rgba(0,0,0,0.1)"}}>Cancel</button>
                      <button className="lb" onClick={addTask} style={{flex:2,background:"#1c3a20",color:"#c8e6b0",borderRadius:11,padding:"11px",fontSize:13,fontWeight:500}}>Add task</button>
                    </div>
                  </div>
                </div>
              )}
              <NavBar active="schedule" onHome={goHome} onScan={goScan} onPlants={goPlants} onSchedule={goSchedule} onNotes={goNotes} count={collection.length}/>
            </div>
          )}

          {/* ── NOTES ── */}
          {screen==="notes"&&(
            <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
              <div style={{background:"#1c3a20",padding:"18px 18px 13px",flexShrink:0}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:9}}>
                  <div>
                    <div style={{fontFamily:"Fraunces, serif",fontSize:22,color:"#c8e6b0",fontWeight:300}}>Notes</div>
                    <div style={{fontSize:11,color:"rgba(200,230,176,0.4)",marginTop:1}}>{notes.length} notes saved</div>
                  </div>
                  <button className="lb" onClick={()=>{setEditNote(null);setNoteForm({title:"",body:"",color:"green",plantId:""});setShowAddNote(true);}} style={{background:"#7ec96b",color:"#1c3a20",borderRadius:10,padding:"7px 13px",fontSize:12,fontWeight:500}}>+ New</button>
                </div>
                <div style={{background:"rgba(255,255,255,0.1)",borderRadius:9,padding:"7px 11px",display:"flex",alignItems:"center",gap:7}}>
                  <span style={{fontSize:12}}>🔍</span>
                  <input placeholder="Search notes…" value={noteSearch} onChange={e=>setNoteSearch(e.target.value)} style={{background:"transparent",border:"none",color:"#c8e6b0",fontSize:12,flex:1,outline:"none"}}/>
                </div>
              </div>
              <div style={{flex:1,overflowY:"auto",padding:"11px 13px"}}>
                {filteredNotes.length===0&&<div style={{textAlign:"center",padding:"40px 20px",color:"#9baf9b"}}><div style={{fontSize:34,marginBottom:9}}>📝</div><div style={{fontSize:14}}>{noteSearch?"No notes match":"No notes yet"}</div></div>}
                {filteredNotes.map((n,i)=>{
                  const nc=NOTE_COLORS.find(c=>c.id===n.color);
                  return(
                    <div key={n.id} className="note-card" style={{background:nc.bg,border:`1px solid ${nc.border}`,borderRadius:13,padding:"12px",marginBottom:9,animation:`slideUp ${0.05+i*0.04}s ease`}}>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:5}}>
                        <div style={{fontSize:13,fontWeight:500,color:nc.text,flex:1}}>{n.title}</div>
                        <div style={{display:"flex",gap:7,marginLeft:7}}>
                          <div className="nhover" onClick={()=>openEditNote(n)} style={{fontSize:13}}>✏️</div>
                          <div className="nhover" onClick={()=>setNotes(prev=>prev.filter(x=>x.id!==n.id))} style={{fontSize:12,color:nc.text,opacity:0.45}}>✕</div>
                        </div>
                      </div>
                      <div style={{fontSize:12,color:nc.text,opacity:0.8,lineHeight:1.55,marginBottom:7}}>{n.body}</div>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                        {n.plantNickname?<div style={{fontSize:10,color:nc.text,opacity:0.55,background:`${nc.border}60`,borderRadius:20,padding:"2px 8px"}}>📌 {n.plantNickname}</div>:<div/>}
                        <div style={{fontSize:10,color:nc.text,opacity:0.45}}>{fmtDate(n.createdAt)}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
              {showAddNote&&(
                <div style={{position:"absolute",inset:0,background:"rgba(0,0,0,0.45)",display:"flex",alignItems:"flex-end",zIndex:50}}>
                  <div style={{background:"#f5f1ea",borderRadius:"22px 22px 40px 40px",padding:"18px 17px 26px",width:"100%",animation:"slideUp 0.22s ease"}}>
                    <div style={{fontFamily:"Fraunces, serif",fontSize:17,color:"#1c3a20",fontWeight:300,marginBottom:12}}>{editNote?"Edit note":"New note"}</div>
                    <div style={{display:"flex",gap:7,marginBottom:11}}>{NOTE_COLORS.map(nc=><div key={nc.id} className="nhover" onClick={()=>setNoteForm(p=>({...p,color:nc.id}))} style={{width:24,height:24,borderRadius:"50%",background:nc.bg,border:`2.5px solid ${noteForm.color===nc.id?nc.text:nc.border}`}}/>)}</div>
                    <div style={{marginBottom:8}}><input type="text" placeholder="Note title…" value={noteForm.title} onChange={e=>setNoteForm(p=>({...p,title:e.target.value}))} style={{width:"100%",padding:"8px 11px",borderRadius:9,border:"1px solid rgba(0,0,0,0.14)",background:"white",fontSize:12,color:"#1c3a20"}}/></div>
                    <div style={{marginBottom:8}}><textarea placeholder="Write your note here…" value={noteForm.body} onChange={e=>setNoteForm(p=>({...p,body:e.target.value}))} rows={4} style={{width:"100%",padding:"8px 11px",borderRadius:9,border:"1px solid rgba(0,0,0,0.14)",background:"white",fontSize:12,color:"#1c3a20",resize:"none",lineHeight:1.5}}/></div>
                    <div style={{marginBottom:13}}><select value={noteForm.plantId} onChange={e=>setNoteForm(p=>({...p,plantId:e.target.value}))} style={{width:"100%",padding:"8px 11px",borderRadius:9,border:"1px solid rgba(0,0,0,0.14)",background:"white",fontSize:12,color:"#1c3a20"}}><option value="">Link to a plant (optional)…</option>{collection.map(c=><option key={c.collectionId} value={c.collectionId}>{c.emoji} {c.nickname}</option>)}</select></div>
                    <div style={{display:"flex",gap:8}}>
                      <button className="lb" onClick={()=>{setShowAddNote(false);setEditNote(null);}} style={{flex:1,background:"white",color:"#888",borderRadius:11,padding:"11px",fontSize:12,border:"1px solid rgba(0,0,0,0.1)"}}>Cancel</button>
                      <button className="lb" onClick={saveNote} style={{flex:2,background:"#1c3a20",color:"#c8e6b0",borderRadius:11,padding:"11px",fontSize:13,fontWeight:500}}>Save note</button>
                    </div>
                  </div>
                </div>
              )}
              <NavBar active="notes" onHome={goHome} onScan={goScan} onPlants={goPlants} onSchedule={goSchedule} onNotes={goNotes} count={collection.length}/>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

function NavBar({active,onHome,onScan,onPlants,onSchedule,onNotes,count}) {
  const items=[
    {id:"home",emoji:"🏠",label:"Home",fn:onHome},
    {id:"scan",emoji:"🔍",label:"Scan",fn:onScan},
    {id:"plants",emoji:"🌿",label:"Collection",fn:onPlants,badge:count},
    {id:"schedule",emoji:"📅",label:"Schedule",fn:onSchedule},
    {id:"notes",emoji:"📝",label:"Notes",fn:onNotes},
  ];
  return(
    <div style={{display:"flex",background:"white",paddingTop:7,paddingBottom:13,borderTop:"0.5px solid rgba(0,0,0,0.08)",flexShrink:0}}>
      {items.map(n=>(
        <div key={n.id} className="nhover" onClick={n.fn} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:2}}>
          <div style={{position:"relative",display:"inline-flex"}}>
            <div style={{fontSize:17}}>{n.emoji}</div>
            {n.badge>0&&<div style={{position:"absolute",top:-4,right:-7,background:"#3d8030",color:"white",fontSize:8,fontWeight:600,borderRadius:20,minWidth:14,height:14,display:"flex",alignItems:"center",justifyContent:"center",padding:"0 3px"}}>{n.badge}</div>}
          </div>
          <div style={{fontSize:9,fontWeight:500,color:active===n.id?"#3d8030":"#9e9e9e"}}>{n.label}</div>
          {active===n.id&&<div style={{width:16,height:2,background:"#3d8030",borderRadius:2}}/>}
        </div>
      ))}
    </div>
  );
}
