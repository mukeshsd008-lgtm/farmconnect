export const DISTRICTS = [
  "Ariyalur", "Chengalpattu", "Chennai", "Coimbatore", "Cuddalore", "Dharmapuri",
  "Dindigul", "Erode", "Kallakurichi", "Kanchipuram", "Kanniyakumari", "Karur",
  "Krishnagiri", "Madurai", "Mayiladuthurai", "Nagapattinam", "Namakkal", "Nilgiris",
  "Perambalur", "Pudukkottai", "Ramanathapuram", "Ranipet", "Salem", "Sivaganga",
  "Tenkasi", "Thanjavur", "Theni", "Thoothukudi", "Tiruchirappalli", "Tirunelveli",
  "Tirupathur", "Tiruppur", "Tiruvallur", "Tiruvannamalai", "Tiruvarur", "Vellore",
  "Viluppuram", "Virudhunagar",
];

export const UNITS = ["kg", "quintal", "tonne", "nut", "dozen", "bag"];

export const CROP_IMAGES = {
  rice: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=1400&q=80",
  pulse: "https://images.unsplash.com/photo-1515543904379-3d757afe72e1?auto=format&fit=crop&w=1400&q=80",
  sesame: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=80",
  banana: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=1400&q=80",
  turmeric: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=1400&q=80",
  coconut: "https://images.unsplash.com/photo-1580984969071-a8da5656c2fb?auto=format&fit=crop&w=1400&q=80",
  tomato: "https://images.unsplash.com/photo-1592921870789-04563d55041c?auto=format&fit=crop&w=1400&q=80",
  millet: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1400&q=80",
  groundnut: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1400&q=80",
  default: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1400&q=80",
};

export function imageForCrop(crop) {
  const key = String(crop || "").toLowerCase();
  if (key.includes("rice") || key.includes("paddy")) return CROP_IMAGES.rice;
  if (key.includes("banana")) return CROP_IMAGES.banana;
  if (key.includes("turmeric")) return CROP_IMAGES.turmeric;
  if (key.includes("coconut")) return CROP_IMAGES.coconut;
  if (key.includes("tomato")) return CROP_IMAGES.tomato;
  if (key.includes("gram") || key.includes("pulse")) return CROP_IMAGES.pulse;
  if (key.includes("millet") || key.includes("ragi") || key.includes("cumbu")) return CROP_IMAGES.millet;
  if (key.includes("ground")) return CROP_IMAGES.groundnut;
  if (key.includes("sesame") || key.includes("gingelly")) return CROP_IMAGES.sesame;
  return CROP_IMAGES.default;
}

export const MARKET = [
  { id: "m1", crop: "Samba rice", unit: "kg", market: "Thanjavur uzhavar sandhai", price: 38, change: 2.4, demand: "High", series: [34, 35, 35, 36, 37, 37, 38], note: "Delta mills are covering festival and export lots." },
  { id: "m2", crop: "Black gram", unit: "kg", market: "Tiruvarur regulated market", price: 94, change: 1.1, demand: "High", series: [88, 89, 90, 91, 92, 93, 94], note: "Navarai sowing is lifting seed and dal demand." },
  { id: "m3", crop: "Sesame", unit: "kg", market: "Erode market", price: 142, change: -0.8, demand: "Steady", series: [148, 146, 145, 144, 143, 143, 142], note: "Oil mill buying is steady, not urgent." },
  { id: "m4", crop: "Turmeric finger", unit: "kg", market: "Erode turmeric market", price: 162, change: 3.2, demand: "High", series: [148, 150, 152, 154, 157, 160, 162], note: "Polished finger lots with low moisture are clearing first." },
  { id: "m5", crop: "Nendran banana", unit: "dozen", market: "Theni / Koyambedu", price: 56, change: -1.5, demand: "Steady", series: [62, 60, 59, 58, 58, 57, 56], note: "Ripening rooms in Koyambedu prefer uniform bunches." },
  { id: "m6", crop: "Coconut", unit: "nut", market: "Pollachi belt", price: 29, change: 0.6, demand: "Steady", series: [27, 27, 28, 28, 28, 29, 29], note: "Ball copra enquiry is better than tender coconut." },
  { id: "m7", crop: "Tomato", unit: "kg", market: "Oddanchatram", price: 24, change: -6.2, demand: "Soft", series: [36, 34, 32, 30, 28, 26, 24], note: "Arrivals are heavy. Sorted crates still find hotel buyers." },
  { id: "m8", crop: "Groundnut", unit: "kg", market: "Viluppuram", price: 71, change: 1.8, demand: "High", series: [64, 65, 66, 67, 68, 70, 71], note: "Kernel outturn above 70% is earning a premium." },
  { id: "m9", crop: "Ragi", unit: "kg", market: "Krishnagiri", price: 46, change: 0.4, demand: "Steady", series: [44, 44, 45, 45, 45, 46, 46], note: "Institutional millet buying is supporting the floor." },
];

export const SERVICES = [
  { id: "t1", type: "transport", name: "Delta Haul", district: "Thanjavur", area: "Cauvery delta to Chennai", summary: "7-tonne trucks for paddy, pulses and bagged produce. Drivers know mill gates and uzhavar sandhais.", rate: 28, rateLabel: "per km", meta: [["Vehicle", "7-tonne truck"], ["Lead time", "Same day if booked before 10:00"], ["Capacity", "6–7 tonnes"]], tags: ["Bags", "Paddy", "Delta"], phone: "9840010101" },
  { id: "t2", type: "transport", name: "Kongu Coldline", district: "Erode", area: "Erode, Tiruppur, Coimbatore, Chennai", summary: "Reefer vans for turmeric, coconut and vegetables that should not sit in afternoon heat.", rate: 42, rateLabel: "per km", meta: [["Vehicle", "Reefer van"], ["Temperature", "4–16°C"], ["Capacity", "3 tonnes"]], tags: ["Reefer", "Spices"], phone: "9840010102" },
  { id: "t3", type: "transport", name: "Theni Hills Logistics", district: "Theni", area: "Theni to Madurai, Koyambedu and Kerala border", summary: "Pickup and small truck movement for banana bunches, with padding and early morning slots.", rate: 22, rateLabel: "per km", meta: [["Vehicle", "Pickup / 2-tonne"], ["Best for", "Banana and vegetables"], ["Capacity", "1.5–2 tonnes"]], tags: ["Banana", "Morning slot"], phone: "9840010103" },
  { id: "t4", type: "transport", name: "Madurai Market Movers", district: "Madurai", area: "Southern districts", summary: "4-tonne open trucks for millets, chilli and grocery lots heading to urban markets.", rate: 24, rateLabel: "per km", meta: [["Vehicle", "4-tonne truck"], ["Lead time", "Next morning"], ["Capacity", "3.5 tonnes"]], tags: ["Millets", "South TN"], phone: "9840010104" },
  { id: "s1", type: "storage", name: "Orathanadu Cold Hub", district: "Thanjavur", area: "Orathanadu", summary: "Multi-commodity rooms for paddy seed, vegetables and pulses. Farmers can book a few tonnes, not only a full chamber.", rate: 1800, rateLabel: "per tonne / month", meta: [["Temperature", "2–8°C"], ["Free space", "40 of 120 tonnes"], ["Power backup", "Yes"]], tags: ["Cold room", "Small lots"], phone: "9840020201" },
  { id: "s2", type: "storage", name: "Erode Spice Vault", district: "Erode", area: "Erode town", summary: "Dry, shaded storage tuned for turmeric fingers and coconut. Moisture checks twice a week.", rate: 900, rateLabel: "per tonne / month", meta: [["Temperature", "Ambient, ventilated"], ["Free space", "70 tonnes"], ["Best for", "Turmeric, coconut"]], tags: ["Dry store", "Spices"], phone: "9840020202" },
  { id: "s3", type: "storage", name: "Koyambedu Ripening Rooms", district: "Chennai", area: "Koyambedu", summary: "Ethylene-managed banana ripening with crate handling for hotel and retail supply.", rate: 2400, rateLabel: "per tonne / week", meta: [["Temperature", "16–18°C"], ["Free space", "18 tonnes"], ["Best for", "Banana"]], tags: ["Ripening", "City"], phone: "9840020203" },
  { id: "s4", type: "storage", name: "Oddanchatram Veg Cold Store", district: "Dindigul", area: "Oddanchatram market", summary: "Short-stay cold storage beside the vegetable market so soft produce is not dumped overnight.", rate: 1500, rateLabel: "per tonne / month", meta: [["Temperature", "6–10°C"], ["Free space", "25 tonnes"], ["Stay", "From 3 days"]], tags: ["Vegetables", "Market side"], phone: "9840020204" },
  { id: "e1", type: "equipment", name: "Rotavator with operator", district: "Thanjavur", area: "Thanjavur block", summary: "35 HP rotavator and a driver who knows wet delta soils. Fuel charged at pump rate.", rate: 1400, rateLabel: "per day", meta: [["Machine", "Rotavator"], ["Operator", "Included"], ["Min booking", "1 day"]], tags: ["Land prep"], phone: "9840030301" },
  { id: "e2", type: "equipment", name: "Paddy transplanter", district: "Tiruvarur", area: "Tiruvarur and Nagapattinam", summary: "Walk-behind transplanter for Navarai nurseries. Mats should be ready the previous day.", rate: 3200, rateLabel: "per day", meta: [["Machine", "Walk-behind transplanter"], ["Crew", "2 people"], ["Best window", "Morning"]], tags: ["Paddy"], phone: "9840030302" },
  { id: "e3", type: "equipment", name: "Mini tractor", district: "Theni", area: "Cumbum valley", summary: "Compact tractor for banana inter-rows and vegetable beds where a full tractor will not turn.", rate: 1800, rateLabel: "per day", meta: [["Machine", "Mini tractor"], ["Operator", "Included"], ["Attachments", "Trailer, ridger"]], tags: ["Horticulture"], phone: "9840030303" },
  { id: "e4", type: "equipment", name: "Power sprayer", district: "Erode", area: "Erode and Tiruppur", summary: "Knapsack power sprayer set with two machines. Farmer supplies the approved input.", rate: 400, rateLabel: "per day", meta: [["Machine", "Power sprayer ×2"], ["Operator", "Optional"], ["Use", "Field crops"]], tags: ["Spraying"], phone: "9840030304" },
  { id: "e5", type: "equipment", name: "Turmeric boiler", district: "Erode", area: "Kodumudi belt", summary: "Batch boiler for fresh turmeric before drying. Book two days ahead during peak arrival.", rate: 2200, rateLabel: "per day", meta: [["Machine", "Turmeric boiler"], ["Batch", "About 1 tonne"], ["Operator", "Included"]], tags: ["Turmeric"], phone: "9840030305" },
  { id: "l1", type: "labour", name: "Cauvery harvest crew", district: "Thanjavur", area: "Orathanadu", summary: "Twelve-person paddy harvest and bagging crew. Sickles or the farmer’s harvester, plus threshing support.", rate: 750, rateLabel: "per person / day", meta: [["Crew", "12 people"], ["Skill", "Paddy harvest"], ["Lead", "Muthu"]], tags: ["Harvest", "Paddy"], phone: "9840040401" },
  { id: "l2", type: "labour", name: "Banana bunch team", district: "Theni", area: "Cumbum", summary: "Cutting, carrying and crate packing for Nendran and hill banana. Careful with sap and bruising.", rate: 800, rateLabel: "per person / day", meta: [["Crew", "8 people"], ["Skill", "Banana harvest"], ["Lead", "Selvi"]], tags: ["Banana"], phone: "9840040402" },
  { id: "l3", type: "labour", name: "Kongu weeding team", district: "Erode", area: "Bhavani", summary: "Six-person weeding and earthing-up team for turmeric and vegetables.", rate: 650, rateLabel: "per person / day", meta: [["Crew", "6 people"], ["Skill", "Weeding"], ["Lead", "Palanisamy"]], tags: ["Weeding"], phone: "9840040403" },
  { id: "l4", type: "labour", name: "Koyambedu loading gang", district: "Chennai", area: "Koyambedu", summary: "Night and early morning loaders for wholesale crates. Minimum four-hour call.", rate: 700, rateLabel: "per person / day", meta: [["Crew", "10 people"], ["Skill", "Loading"], ["Window", "4:00–10:00"]], tags: ["Market", "Loading"], phone: "9840040404" },
];

export const SERVICE_COPY = {
  transport: {
    kicker: "Movement",
    title: "Transport marketplace",
    lede: "Book trucks and reefers that already run Tamil Nadu farm lanes, instead of calling a broker chain.",
  },
  storage: {
    kicker: "Holding the harvest",
    title: "Cold storage locator",
    lede: "Find space that matches the crop: cold rooms for vegetables, dry vaults for turmeric, ripening rooms for banana.",
  },
  equipment: {
    kicker: "Machines on hire",
    title: "Equipment rental",
    lede: "Reserve tractors, transplanters, sprayers and boilers by the day, with operators where the listing says so.",
  },
  labour: {
    kicker: "People for the season",
    title: "Agricultural labour",
    lede: "Hire crews for harvest, weeding and market loading. Rates are shown per person so the day’s cost is clear.",
  },
};
