import { imageForCrop } from "../catalog";
import { hashPassword } from "./crypto";

function user(partial) {
  return {
    status: "active",
    bio: "",
    village: "",
    createdAt: "2026-11-02T04:30:00.000Z",
    ...partial,
    email: partial.email.toLowerCase(),
    passwordHash: hashPassword(partial.password),
  };
}

export function createSeed() {
  const users = [
    user({ id: "u_selvam", password: "farm123", name: "Selvam Ramasamy", email: "farmer@farmconnect.in", role: "farmer", phone: "9840011122", district: "Thanjavur", village: "Orathanadu", bio: "Third-generation Samba rice and pulse farmer on canal land." }),
    user({ id: "u_murugan", password: "farm123", name: "Murugan P", email: "murugan@farmconnect.in", role: "farmer", phone: "9840011133", district: "Theni", village: "Cumbum", bio: "Nendran and hill banana on a small valley holding." }),
    user({ id: "u_lakshmi", password: "farm123", name: "Lakshmi Devi", email: "lakshmi@farmconnect.in", role: "farmer", phone: "9840011144", district: "Erode", village: "Kodumudi", bio: "Turmeric and coconut, sold after drying at the farm gate." }),
    user({ id: "u_karthik", password: "farm123", name: "Karthik N", email: "karthik@farmconnect.in", role: "farmer", phone: "9840011155", district: "Dindigul", village: "Oddanchatram", bio: "Vegetable grower selling sorted tomato crates." }),
    user({ id: "u_anitha", password: "buy123", name: "Anitha Krishnan", email: "buyer@farmconnect.in", role: "buyer", phone: "9840033344", district: "Chennai", village: "Koyambedu", bio: "Wholesale buyer for Koyambedu traders and city hotels." }),
    user({ id: "u_priya", password: "buy123", name: "Priya Exports", email: "priya@farmconnect.in", role: "buyer", phone: "9840033355", district: "Coimbatore", village: "Town Hall", bio: "Sources turmeric and coconut for a packing unit." }),
    user({ id: "u_admin", password: "admin123", name: "Farm Connect Ops", email: "admin@farmconnect.in", role: "admin", phone: "9840000000", district: "Chennai", village: "Guindy", bio: "Platform operations for the Tamil Nadu pilot." }),
  ].map(({ password, ...rest }) => rest);

  const products = [
    product("p_samba", "u_selvam", "Samba paddy rice", "Rice", "Improved Samba", "Milled Samba from the latest harvest. Moisture checked at the farm before bagging.", 38, "kg", 2400, "Thanjavur", "Orathanadu", "2026-12-14T03:00:00.000Z"),
    product("p_gram", "u_selvam", "Black gram", "Black gram", "Vamban", "Cleaned black gram, machine graded, suitable for dal.", 94, "kg", 600, "Thanjavur", "Orathanadu", "2026-12-15T03:00:00.000Z"),
    product("p_sesame", "u_selvam", "White sesame", "Sesame", "White", "Gingelly from a short Navarai-ready lot. Oil smell is clean.", 142, "kg", 280, "Thanjavur", "Orathanadu", "2026-12-16T03:00:00.000Z"),
    product("p_nendran", "u_murugan", "Nendran banana", "Banana", "Nendran", "Uniform bunches, harvested to order so they travel green.", 56, "dozen", 90, "Theni", "Cumbum", "2026-12-12T03:00:00.000Z"),
    product("p_turmeric", "u_lakshmi", "Erode turmeric finger", "Turmeric", "Finger", "Dried fingers, low moisture, no polish added.", 162, "kg", 900, "Erode", "Kodumudi", "2026-12-10T03:00:00.000Z"),
    product("p_coconut", "u_lakshmi", "Farm coconut", "Coconut", "Tall", "Mature nuts, counted and loaded at the farm.", 29, "nut", 2000, "Erode", "Kodumudi", "2026-12-11T03:00:00.000Z"),
    product("p_tomato", "u_karthik", "Sorted tomato", "Tomato", "Hybrid", "Crates sorted for firm fruit. Best moved the same morning.", 24, "kg", 750, "Dindigul", "Oddanchatram", "2026-12-18T03:00:00.000Z"),
    product("p_ragi", "u_karthik", "Ragi", "Ragi", "Local", "Cleaned ragi from a rainfed plot near the valley.", 46, "kg", 400, "Dindigul", "Oddanchatram", "2026-12-09T03:00:00.000Z"),
  ];

  return {
    users,
    sessions: [],
    products,
    orders: [
      {
        id: "o_rice",
        productId: "p_samba",
        buyerId: "u_anitha",
        sellerId: "u_selvam",
        qty: 100,
        unitPrice: 38,
        total: 3800,
        unit: "kg",
        title: "Samba paddy rice",
        note: "Need 50 kg bags, delivery toward Koyambedu this week.",
        status: "placed",
        payment: "unpaid",
        createdAt: "2026-12-19T06:10:00.000Z",
        updatedAt: "2026-12-19T06:10:00.000Z",
      },
      {
        id: "o_turmeric",
        productId: "p_turmeric",
        buyerId: "u_anitha",
        sellerId: "u_lakshmi",
        qty: 50,
        unitPrice: 158,
        total: 7900,
        unit: "kg",
        title: "Erode turmeric finger",
        note: "Sample lot for a hotel spice vendor.",
        status: "delivered",
        payment: "recorded",
        paidAt: "2026-12-13T08:00:00.000Z",
        createdAt: "2026-12-11T05:00:00.000Z",
        updatedAt: "2026-12-13T09:30:00.000Z",
      },
    ],
    messages: [
      {
        id: "msg_1",
        fromId: "u_anitha",
        toId: "u_selvam",
        productId: "p_samba",
        text: "Can you hold 100 kg of Samba if the moisture is under 14%?",
        createdAt: "2026-12-19T05:40:00.000Z",
      },
      {
        id: "msg_2",
        fromId: "u_selvam",
        toId: "u_anitha",
        productId: "p_samba",
        text: "Yes. It was checked at 13.2% before bagging. I can load on Thursday.",
        createdAt: "2026-12-19T05:55:00.000Z",
      },
    ],
    interests: [
      { id: "i_1", productId: "p_gram", buyerId: "u_anitha", createdAt: "2026-12-18T04:00:00.000Z" },
      { id: "i_2", productId: "p_turmeric", buyerId: "u_priya", createdAt: "2026-12-17T04:00:00.000Z" },
    ],
    requests: [
      {
        id: "r_1",
        userId: "u_selvam",
        serviceType: "transport",
        serviceId: "t1",
        serviceName: "Delta Haul",
        date: "2026-12-22",
        note: "100 kg Samba plus empty bag return, Orathanadu to Koyambedu.",
        status: "open",
        createdAt: "2026-12-19T07:00:00.000Z",
      },
    ],
    tickets: [
      {
        id: "tk_1",
        userId: "u_anitha",
        subject: "How do recorded payments work?",
        message: "I marked the turmeric lot as paid. I want to be sure the farmer sees it.",
        status: "open",
        createdAt: "2026-12-13T10:00:00.000Z",
      },
    ],
    notifications: [
      { id: "n_1", userId: "u_selvam", title: "New order for Samba paddy rice", body: "Anitha Krishnan requested 100 kg.", href: "/orders", read: false, createdAt: "2026-12-19T06:10:00.000Z" },
      { id: "n_2", userId: "u_anitha", title: "Turmeric lot delivered", body: "Erode turmeric finger is marked delivered.", href: "/orders", read: true, createdAt: "2026-12-13T09:30:00.000Z" },
      { id: "n_3", userId: "u_admin", title: "Support ticket open", body: "Anitha Krishnan asked about recorded payments.", href: "/admin", read: false, createdAt: "2026-12-13T10:00:00.000Z" },
    ],
  };
}

function product(id, sellerId, title, crop, variety, description, price, unit, qty, district, village, createdAt) {
  return {
    id,
    sellerId,
    title,
    crop,
    variety,
    description,
    price,
    unit,
    qty,
    district,
    village,
    image: imageForCrop(crop),
    status: "active",
    createdAt,
  };
}
