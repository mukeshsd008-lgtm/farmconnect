import { MARKET } from "./catalog";

export const SEASONS = ["Navarai (Dec–Mar)", "Samba (Aug–Jan)", "Kuruvai (Jun–Sep)", "Summer (Apr–May)"];

const REGIONS = [
  { name: "Cauvery delta", districts: ["Thanjavur", "Tiruvarur", "Nagapattinam", "Mayiladuthurai", "Tiruchirappalli"], crops: ["Samba or Navarai paddy", "Black gram", "Green gram", "Sesame", "Vegetables on garden land"] },
  { name: "Kongu belt", districts: ["Coimbatore", "Erode", "Tiruppur", "Salem", "Namakkal"], crops: ["Turmeric", "Coconut", "Maize", "Banana", "Vegetables"] },
  { name: "Hill and valley", districts: ["Nilgiris", "Theni", "Dindigul"], crops: ["Banana", "Vegetables", "Potato and carrot on the hills", "Coffee shade where it is already established"] },
  { name: "Southern plains", districts: ["Madurai", "Virudhunagar", "Ramanathapuram", "Sivaganga", "Thoothukudi", "Tenkasi", "Tirunelveli", "Kanniyakumari"], crops: ["Millets", "Chilli", "Cotton", "Groundnut", "Coconut on the coast"] },
  { name: "Northern plains", districts: ["Viluppuram", "Cuddalore", "Kallakurichi", "Vellore", "Tiruvannamalai", "Ranipet", "Tirupathur", "Krishnagiri", "Dharmapuri"], crops: ["Groundnut", "Rice where canals reach", "Sugarcane", "Millets", "Pulses"] },
];

export function regionFor(district) {
  return REGIONS.find((region) => region.districts.includes(district)) || {
    name: "Tamil Nadu plains",
    districts: [],
    crops: ["Rice where water is assured", "Pulses", "Millets", "Vegetables near a market"],
  };
}

export function analyzeSoil({ ph, n, p, k, crop, district }) {
  const notes = [];
  const phValue = Number(ph);
  const nitrogen = Number(n);
  const phosphorus = Number(p);
  const potassium = Number(k);
  if (phValue < 5.5) notes.push("Soil is strongly acidic. Lime is usually discussed before a heavy fertilizer spend, after a proper soil test.");
  else if (phValue < 6.5) notes.push("Soil is slightly acidic. Most field crops will still grow. Compost and a lime decision can wait on the full soil health card.");
  else if (phValue <= 7.5) notes.push("pH is in a comfortable band for rice, pulses, banana and most vegetables.");
  else if (phValue <= 8.2) notes.push("Soil is alkaline. Gypsum and regular organic matter are the usual first conversation, especially before turmeric or vegetables.");
  else notes.push("Soil is very alkaline. Get a lab test before investing in a sensitive crop.");

  const lows = [];
  if (nitrogen < 280) lows.push("nitrogen");
  if (phosphorus < 11) lows.push("phosphorus");
  if (potassium < 110) lows.push("potassium");
  if (lows.length) notes.push(`Available ${lows.join(", ")} tests low against common Indian soil-test bands. A split application beats one heavy dose.`);
  else notes.push("NPK levels are not in the low band. Keep the rate modest and put the savings into organic matter and timing.");

  const region = regionFor(district);
  if (district) notes.push(`${district} sits in the ${region.name}. Nearby farmers commonly run ${region.crops.slice(0, 3).join(", ")}.`);
  if (crop) notes.push(`For ${crop}, match the nutrient split to the crop stage on the fertilizer page, then confirm with a local agriculture officer.`);
  return notes;
}

export function recommendCrops({ district, water, season }) {
  const region = regionFor(district);
  const picks = [];
  const wet = water === "canal" || water === "well-assured";
  const rainfed = water === "rainfed";
  const navarai = String(season).startsWith("Navarai");
  const samba = String(season).startsWith("Samba");

  if (wet && (navarai || samba)) {
    picks.push({ crop: "Paddy", why: "Assured water still justifies a short or medium paddy if the nursery date is realistic.", fit: "Strong" });
    picks.push({ crop: "Black gram", why: "A strong Navarai pulse after paddy, and the mandi price is firm.", fit: "Strong" });
  }
  if (rainfed) {
    picks.push({ crop: "Ragi or cumbu", why: "Millets forgive a missed irrigation better than paddy.", fit: "Strong" });
    picks.push({ crop: "Groundnut", why: "Fits lighter soils in the northern and southern plains when the stand is not waterlogged.", fit: "Good" });
  }
  if (water === "well-limited") {
    picks.push({ crop: "Sesame", why: "A short crop that can finish on one or two irrigations.", fit: "Strong" });
    picks.push({ crop: "Vegetables on a small area", why: "Put scarce water on a plot you can actually harvest and sell, not on a full paddy extent.", fit: "Good" });
  }
  region.crops.forEach((crop) => {
    if (!picks.some((item) => crop.toLowerCase().includes(item.crop.toLowerCase().slice(0, 5)))) {
      picks.push({ crop, why: `Widely grown in the ${region.name}.`, fit: "Local" });
    }
  });
  return picks.slice(0, 6);
}

const SCHEDULES = {
  Paddy: [
    ["Basal", "Farmyard manure plus phosphorus and potash before transplanting."],
    ["Tillering", "First nitrogen split, about three weeks after planting. Skip the extra urea if the leaf is already dark."],
    ["Panicle", "Second nitrogen split with the remaining potash. This is the split that protects grain filling."],
  ],
  Banana: [
    ["Planting", "Wide pits with compost. Do not pile fresh fertilizer against the sucker."],
    ["Monthly", "Small, frequent nitrogen and potash feeds. Banana is a heavy potash crop."],
    ["Bunch", "Stop nitrogen once the bunch is out. Keep potash and water steady."],
  ],
  Turmeric: [
    ["Planting", "Compost or well-rotted manure in the beds, with phosphorus."],
    ["Earthing up", "Nitrogen and potash when you earth up, usually twice in the season."],
    ["Late season", "Do not chase leaf colour late. Fingers size up with water control and potash."],
  ],
  Tomato: [
    ["Basal", "Compost and a phosphorus-rich basal dose in the bed."],
    ["Flowering", "A light nitrogen and potash feed. Excess nitrogen makes leaf, not fruit."],
    ["Picking", "Potash and calcium-rich organic matter help fruit hold. Confirm any spray locally."],
  ],
  Millets: [
    ["Sowing", "A modest basal dose. Millets rarely reward luxury nitrogen."],
    ["Top dress", "One nitrogen split if rain or irrigation is reliable."],
    ["Grain fill", "Leave the crop. Extra urea this late mostly lodges the stand."],
  ],
  Coconut: [
    ["Pre-monsoon", "Split the annual feed into two applications, with compost in the basin."],
    ["Post-monsoon", "Second split of nitrogen and potash, kept in the basin and covered with mulch."],
    ["All year", "Magnesium deficiency shows as yellow older leaves. Confirm before buying a special mix."],
  ],
};

export function recommendFertilizer({ crop, stageNote, ph, n, p, k }) {
  const schedule = SCHEDULES[crop] || SCHEDULES.Paddy;
  const soil = analyzeSoil({ ph, n, p, k, crop, district: "" });
  return { schedule, soil, stageNote };
}

export const PESTS = [
  { crop: "Paddy", name: "Blast", scientific: "Magnaporthe oryzae", symptoms: ["Diamond-shaped leaf spots", "Grey centre with a brown margin", "Neck rot near the panicle"], about: "Blast likes cool humid mornings and a crop pushed with too much nitrogen.", action: "Drain excess standing water if the field is soft, hold back the next urea, and remove badly hit tillers. A fungicide decision belongs with a KVK or agriculture officer who has seen the field." },
  { crop: "Paddy", name: "Leaf folder", scientific: "Cnaphalocrocis medinalis", symptoms: ["Leaves folded along the midrib", "White scraped patches", "Caterpillars inside the fold"], about: "Larvae scrape the leaf from inside a fold. Early patches look worse than they yield-loss.", action: "Open a few folds to confirm a live larva. Avoid an immediate blanket spray on the first patch. Ask for an economic-threshold check before any insecticide." },
  { crop: "Paddy", name: "Stem borer", scientific: "Scirpophaga incertulas", symptoms: ["Dead heart in young tillers", "White ear with empty grain", "Tiny holes at the stem base"], about: "The larva feeds inside the stem, so a contact spray on the leaf often misses it.", action: "Pull a dead heart and split the stem. Clip and destroy egg masses if they are visible. Confirm the product and timing locally." },
  { crop: "Paddy", name: "Bacterial leaf blight", scientific: "Xanthomonas oryzae", symptoms: ["Water-soaked streaks from the leaf tip", "Yellow wavy margins", "Milky ooze in the morning"], about: "This is a bacterium. Fungicides do not fix it.", action: "Stop excess nitrogen, avoid walking through a wet infected field, and keep seed for next season from a clean source." },
  { crop: "Banana", name: "Sigatoka leaf spot", scientific: "Mycosphaerella spp.", symptoms: ["Yellow streaks on older leaves", "Brown spots with a yellow halo", "Leaves drying from the edge"], about: "Common in humid valleys. It reduces the leaf area that fills the bunch.", action: "Remove the worst leaves and keep the clump open to air. A spray programme should be set by someone who can see how far the spots have moved." },
  { crop: "Banana", name: "Rhizome weevil", scientific: "Cosmopolites sordidus", symptoms: ["Tunnels in the rhizome", "Wilting despite moisture", "Weak suckers"], about: "The weevil breeds in old corms and neglected residue.", action: "Chop and dry old corms. Do not leave harvested stumps as a nursery for the next generation. Use clean planting material." },
  { crop: "Tomato", name: "Early blight", scientific: "Alternaria solani", symptoms: ["Brown target spots on lower leaves", "Yellow halo around spots", "Leaf drop from the bottom"], about: "Starts on older leaves and climbs when the canopy stays wet.", action: "Stake or open the rows, water the soil rather than the leaf, and remove the first badly spotted leaves. Confirm any fungicide locally." },
  { crop: "Tomato", name: "Fruit borer", scientific: "Helicoverpa armigera", symptoms: ["Round holes in green fruit", "Frass near the calyx", "Caterpillars on the truss"], about: "The larva enters the fruit, so late sprays do little.", action: "Pick bored fruit and bury it. Check the crop twice a week at flowering. Ask a local officer about the current recommended control before buying a bottle." },
  { crop: "Coconut", name: "Rhinoceros beetle", scientific: "Oryctes rhinoceros", symptoms: ["V-shaped cuts on opened fronds", "Chewed spindle leaf", "Holes in the crown"], about: "Beetles breed in rotting trunks, manure heaps and palm waste.", action: "Clean breeding sites. Hook beetles out of the crown only if you can do it without damaging the growing point. Pheromone traps are a local extension tool, not a cure by themselves." },
  { crop: "Turmeric", name: "Leaf spot", scientific: "Colletotrichum / Taphrina", symptoms: ["Brown oval spots on leaves", "Spots joining along the veins", "Early leaf drying"], about: "Spreads in prolonged leaf wetness.", action: "Improve drainage between beds and avoid working the field while foliage is wet. Get a leaf sample identified before a multi-spray programme." },
  { crop: "Turmeric", name: "Rhizome rot", scientific: "Pythium / Fusarium complex", symptoms: ["Yellowing from the base", "Soft foul rhizomes", "Plants collapsing in a patch"], about: "A soil problem, usually where water stands.", action: "Stop irrigation on that patch, lift and destroy rotten clumps, and do not replant turmeric there next round without a rotation and a cleaner seed rhizome." },
  { crop: "Groundnut", name: "Tikka leaf spot", scientific: "Cercospora spp.", symptoms: ["Small dark spots on leaflets", "Yellowing around spots", "Early defoliation"], about: "The common late leaf spot that cuts pod fill when it arrives early.", action: "Remove volunteer plants, avoid saving seed from a badly hit field, and confirm the spray threshold with the local agriculture office." },
];

export function identifyPest({ crop, symptoms }) {
  const selected = new Set(symptoms || []);
  const ranked = PESTS.filter((item) => item.crop === crop).map((item) => {
    const hits = item.symptoms.filter((symptom) => selected.has(symptom));
    const union = new Set([...item.symptoms, ...selected]);
    const score = union.size ? hits.length / union.size : 0;
    return { ...item, hits, score };
  }).sort((a, b) => b.score - a.score);
  return ranked;
}

export function assist(question, { products = [], district = "Tamil Nadu" } = {}) {
  const q = question.toLowerCase().trim();
  const priceHit = MARKET.find((item) => q.includes(item.crop.toLowerCase().split(" ")[0]) || q.includes(item.crop.toLowerCase()));
  if (q.includes("price") || q.includes("rate") || q.includes("mandi") || priceHit && (q.includes("sell") || q.includes("price") || q.includes("market"))) {
    const rows = (priceHit ? [priceHit] : MARKET.slice(0, 4)).map((item) => `${item.crop} is about ${item.price} INR per ${item.unit} at ${item.market} (${item.demand.toLowerCase()} demand).`);
    return {
      paragraphs: ["These are sample mandi references loaded with the demo, useful for a listing price, not a guaranteed buyer bid.", ...rows],
      actions: [{ href: "/insights", label: "Open price board" }, { href: "/marketplace", label: "See live listings" }],
    };
  }
  if (q.includes("pest") || q.includes("disease") || q.includes("spot") || q.includes("worm") || q.includes("insect")) {
    return {
      paragraphs: ["Match the crop and the symptoms you can actually see. A photo guess without a symptom check is how the wrong bottle gets bought.", "The pest library covers common Tamil Nadu problems in paddy, banana, tomato, coconut, turmeric and groundnut. It will not name a pesticide dose."],
      actions: [{ href: "/pest", label: "Identify from symptoms" }],
    };
  }
  if (q.includes("fertilizer") || q.includes("urea") || q.includes("nutrient") || q.includes("npk")) {
    return {
      paragraphs: ["Split nitrogen, put phosphorus in the soil early, and do not chase a dark green leaf late in the crop.", "If you have pH and NPK numbers from a soil health card, the fertilizer page will read them against common Indian test bands."],
      actions: [{ href: "/fertilizer", label: "Open fertilizer guide" }, { href: "/soil", label: "Read a soil test" }],
    };
  }
  if (q.includes("what") && (q.includes("sow") || q.includes("plant") || q.includes("crop") || q.includes("grow")) || q.includes("recommend")) {
    const region = regionFor(district);
    return {
      paragraphs: [`Around ${district}, the ${region.name} pattern is ${region.crops.join(", ")}.`, "December is Navarai country: pulses, sesame and a short paddy only where water is actually assured."],
      actions: [{ href: "/crops", label: "Crop recommendations" }],
    };
  }
  if (q.includes("cold") || q.includes("storage") || q.includes("godown")) {
    return {
      paragraphs: ["Cold storage pays when the crop is perishable and the price dip is short. Turmeric usually wants a dry vault, banana a ripening room, vegetables a cold room.", "Book a few tonnes if that is all you hold. The listings show free space."],
      actions: [{ href: "/storage", label: "Find storage" }],
    };
  }
  if (q.includes("transport") || q.includes("truck") || q.includes("lorry")) {
    return {
      paragraphs: ["Book the vehicle for the lane you actually run. Delta bagged grain and Theni banana should not be on the same kind of truck.", "A request on Farm Connect records the date and the listing. The provider confirms by phone in this demo."],
      actions: [{ href: "/transport", label: "Transport marketplace" }],
    };
  }
  if (q.includes("buyer") || q.includes("sell") || q.includes("list") || q.includes("order")) {
    const count = products.length;
    return {
      paragraphs: [`There are ${count} active listings on the marketplace right now.`, "List a grade, a moisture note if it matters, a real village and a price near the mandi board. Buyers on this platform message you before they place an order."],
      actions: [{ href: "/products", label: "Manage products" }, { href: "/marketplace", label: "Browse the market" }],
    };
  }
  return {
    paragraphs: ["I can help with listing prices, Navarai crop choice, a soil-test reading, symptom matching, storage and transport on Farm Connect.", "I will not invent a spray dose. For anything that goes on the crop, take the symptom or the soil card to a Krishi Vigyan Kendra or the block agriculture office."],
    actions: [{ href: "/soil", label: "Soil analysis" }, { href: "/pest", label: "Pest library" }, { href: "/insights", label: "Prices" }],
  };
}
