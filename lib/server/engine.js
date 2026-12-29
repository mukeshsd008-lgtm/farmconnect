import { DISTRICTS, MARKET, SERVICES, UNITS, imageForCrop } from "../catalog";
import { createSeed } from "./seed";
import { hashPassword, newToken, uid } from "./crypto";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function fail(error, status = 400) {
  return { error, status, write: false };
}

function clip(value, max) {
  return String(value || "").trim().slice(0, max);
}

function sessionUser(db, token) {
  const session = db.sessions.find((item) => item.token === token);
  if (!session) return null;
  const user = db.users.find((item) => item.id === session.userId);
  if (!user || user.status !== "active") return null;
  return user;
}

function publicUser(user) {
  if (!user) return null;
  const { passwordHash, ...rest } = user;
  return rest;
}

function notify(db, userId, title, body, href) {
  db.notifications.unshift({
    id: uid("n"),
    userId,
    title,
    body,
    href,
    read: false,
    createdAt: new Date().toISOString(),
  });
}

export function view(db, token) {
  const user = sessionUser(db, token);
  const byId = Object.fromEntries(db.users.map((item) => [item.id, item]));
  const visibleProducts = db.products.filter((item) => item.status === "active").map((item) => decorateProduct(item, byId));
  const mine = user ? db.products.filter((item) => item.sellerId === user.id && item.status !== "removed").map((item) => decorateProduct(item, byId)) : [];

  const orderVisible = db.orders.filter((order) => {
    if (!user) return false;
    if (user.role === "admin") return true;
    return order.buyerId === user.id || order.sellerId === user.id;
  });

  const orders = orderVisible.map((order) => {
    const buyer = byId[order.buyerId];
    const seller = byId[order.sellerId];
    return {
      ...order,
      buyerName: buyer?.name || "Buyer",
      sellerName: seller?.name || "Farmer",
      buyerPhone: user && (user.role === "admin" || user.id === order.sellerId) ? buyer?.phone : undefined,
      sellerPhone: user && (user.role === "admin" || user.id === order.buyerId) ? seller?.phone : undefined,
    };
  }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const messages = db.messages.filter((message) => {
    if (!user) return false;
    if (user.role === "admin") return true;
    return message.fromId === user.id || message.toId === user.id;
  }).map((message) => ({
    ...message,
    fromName: byId[message.fromId]?.name || "Member",
    toName: byId[message.toId]?.name || "Member",
    productTitle: db.products.find((item) => item.id === message.productId)?.title || "",
    threadKey: `${[message.fromId, message.toId].sort().join(":")}:${message.productId || ""}`,
  }));

  const interests = db.interests.filter((interest) => {
    if (!user) return false;
    if (user.role === "admin") return true;
    if (interest.buyerId === user.id) return true;
    const product = db.products.find((item) => item.id === interest.productId);
    return product && product.sellerId === user.id;
  }).map((interest) => ({
    ...interest,
    buyerName: byId[interest.buyerId]?.name || "Buyer",
    productTitle: db.products.find((item) => item.id === interest.productId)?.title || "Listing",
  }));

  const requests = db.requests.filter((request) => {
    if (!user) return false;
    if (user.role === "admin") return true;
    return request.userId === user.id;
  }).map((request) => ({
    ...request,
    requesterName: byId[request.userId]?.name || "Member",
  }));

  const tickets = db.tickets.filter((ticket) => {
    if (!user) return false;
    if (user.role === "admin") return true;
    return ticket.userId === user.id;
  }).map((ticket) => ({
    ...ticket,
    requesterName: byId[ticket.userId]?.name || "Member",
  }));

  const notifications = user ? db.notifications.filter((item) => item.userId === user.id) : [];

  return {
    user: publicUser(user),
    products: visibleProducts,
    myProducts: mine,
    market: MARKET,
    services: SERVICES,
    orders,
    messages,
    interests,
    requests,
    tickets,
    notifications,
    users: user?.role === "admin" ? db.users.map(publicUser) : [],
    directory: db.users.filter((item) => item.status === "active" && item.role !== "admin").map((item) => ({
      id: item.id,
      name: item.name,
      role: item.role,
      district: item.district,
      village: item.village,
    })),
    stats: {
      farmers: db.users.filter((item) => item.role === "farmer" && item.status === "active").length,
      buyers: db.users.filter((item) => item.role === "buyer" && item.status === "active").length,
      listings: visibleProducts.length,
      orders: db.orders.length,
    },
  };
}

function decorateProduct(product, byId) {
  const seller = byId[product.sellerId];
  return {
    ...product,
    sellerName: seller?.name || "Farmer",
    sellerDistrict: seller?.district || product.district,
    sellerVillage: seller?.village || product.village,
  };
}

export function handle(db, type, payload, token) {
  const actor = sessionUser(db, token);

  if (type === "auth.register") return register(db, payload);
  if (type === "auth.login") return login(db, payload);
  if (type === "auth.logout") return logout(db, token);
  if (type === "demo.reset") return reset(db);

  if (!actor) return fail("Sign in to continue.", 401);

  if (type === "profile.update") return updateProfile(db, actor, payload);
  if (type === "profile.password") return changePassword(actor, payload);
  if (type === "product.create") return createProduct(db, actor, payload);
  if (type === "product.update") return updateProduct(db, actor, payload);
  if (type === "product.delete") return removeProduct(db, actor, payload);
  if (type === "interest.add") return addInterest(db, actor, payload);
  if (type === "order.create") return createOrder(db, actor, payload);
  if (type === "order.status") return setOrderStatus(db, actor, payload);
  if (type === "order.pay") return payOrder(db, actor, payload);
  if (type === "message.send") return sendMessage(db, actor, payload);
  if (type === "notification.read") return readNotification(db, actor, payload);
  if (type === "notification.readAll") return readAll(db, actor);
  if (type === "request.create") return createRequest(db, actor, payload);
  if (type === "request.close") return closeRequest(db, actor, payload);
  if (type === "ticket.create") return createTicket(db, actor, payload);
  if (type === "ticket.close") return closeTicket(db, actor, payload);
  if (type === "admin.userStatus") return setUserStatus(db, actor, payload);
  if (type === "admin.productRemove") return adminRemoveProduct(db, actor, payload);

  return fail("Unknown action.");
}

function register(db, payload) {
  const name = clip(payload.name, 80);
  const email = clip(payload.email, 120).toLowerCase();
  const password = String(payload.password || "");
  const role = payload.role === "buyer" ? "buyer" : payload.role === "farmer" ? "farmer" : "";
  const phone = clip(payload.phone, 10);
  const district = clip(payload.district, 40);
  const village = clip(payload.village, 80);
  if (!name || !EMAIL.test(email) || password.length < 6 || !role) return fail("Enter a name, valid email, role and a password of at least 6 characters.");
  if (!/^[6-9]\d{9}$/.test(phone)) return fail("Enter a 10-digit mobile number.");
  if (!DISTRICTS.includes(district)) return fail("Choose a Tamil Nadu district.");
  if (db.users.some((item) => item.email === email)) return fail("An account with that email already exists.");
  const user = {
    id: uid("u"),
    name,
    email,
    passwordHash: hashPassword(password),
    role,
    phone,
    district,
    village,
    bio: "",
    status: "active",
    createdAt: new Date().toISOString(),
  };
  db.users.push(user);
  const sessionToken = newToken();
  db.sessions.push({ token: sessionToken, userId: user.id });
  notify(db, user.id, "Welcome to Farm Connect", "Your account is ready. List a crop or browse the marketplace.", role === "buyer" ? "/marketplace" : "/farmer");
  return { write: true, sessionToken };
}

function login(db, payload) {
  const email = clip(payload.email, 120).toLowerCase();
  const password = String(payload.password || "");
  const user = db.users.find((item) => item.email === email);
  if (!user || user.passwordHash !== hashPassword(password)) return fail("Email or password does not match.");
  if (user.status !== "active") return fail("This account is suspended. Contact support.");
  const sessionToken = newToken();
  db.sessions.push({ token: sessionToken, userId: user.id });
  return { write: true, sessionToken };
}

function logout(db, token) {
  db.sessions = db.sessions.filter((item) => item.token !== token);
  return { write: true, clearSession: true };
}

function reset(db) {
  const fresh = createSeed();
  Object.keys(db).forEach((key) => delete db[key]);
  Object.assign(db, fresh);
  return { write: true, clearSession: true };
}

function updateProfile(db, actor, payload) {
  const district = clip(payload.district, 40);
  if (!DISTRICTS.includes(district)) return fail("Choose a Tamil Nadu district.");
  const phone = clip(payload.phone, 10);
  if (!/^[6-9]\d{9}$/.test(phone)) return fail("Enter a 10-digit mobile number.");
  actor.name = clip(payload.name, 80) || actor.name;
  actor.phone = phone;
  actor.district = district;
  actor.village = clip(payload.village, 80);
  actor.bio = clip(payload.bio, 280);
  return { write: true };
}

function changePassword(actor, payload) {
  if (hashPassword(String(payload.current || "")) !== actor.passwordHash) return fail("Current password is wrong.");
  const next = String(payload.next || "");
  if (next.length < 6) return fail("Use at least 6 characters.");
  actor.passwordHash = hashPassword(next);
  return { write: true };
}

function createProduct(db, actor, payload) {
  if (actor.role !== "farmer") return fail("Only farmer accounts can list produce.");
  const title = clip(payload.title, 80);
  const crop = clip(payload.crop, 40);
  const price = Number(payload.price);
  const qty = Number(payload.qty);
  const unit = UNITS.includes(payload.unit) ? payload.unit : "";
  const district = clip(payload.district, 40);
  if (!title || !crop || !unit || !DISTRICTS.includes(district)) return fail("Add a crop, unit, district and title.");
  if (!(price > 0) || !(qty > 0)) return fail("Price and quantity need to be greater than zero.");
  const image = clip(payload.image, 600000);
  if (payload.image && image.length < String(payload.image).length) return fail("That image is too large. Use a photo under 450 KB.");
  db.products.unshift({
    id: uid("p"),
    sellerId: actor.id,
    title,
    crop,
    variety: clip(payload.variety, 40),
    description: clip(payload.description, 600),
    price,
    unit,
    qty,
    district,
    village: clip(payload.village, 80) || actor.village,
    image: image || imageForCrop(crop),
    status: "active",
    createdAt: new Date().toISOString(),
  });
  return { write: true };
}

function updateProduct(db, actor, payload) {
  const product = db.products.find((item) => item.id === payload.id && item.status !== "removed");
  if (!product) return fail("Listing not found.");
  if (product.sellerId !== actor.id && actor.role !== "admin") return fail("You cannot edit this listing.");
  if (payload.status && !["active", "paused"].includes(payload.status)) return fail("Unknown listing status.");
  if (payload.title) product.title = clip(payload.title, 80);
  if (payload.crop) product.crop = clip(payload.crop, 40);
  if (payload.variety !== undefined) product.variety = clip(payload.variety, 40);
  if (payload.description !== undefined) product.description = clip(payload.description, 600);
  if (payload.price !== undefined) {
    const price = Number(payload.price);
    if (!(price > 0)) return fail("Price needs to be greater than zero.");
    product.price = price;
  }
  if (payload.qty !== undefined) {
    const qty = Number(payload.qty);
    if (qty < 0) return fail("Quantity cannot be negative.");
    product.qty = qty;
  }
  if (payload.unit && UNITS.includes(payload.unit)) product.unit = payload.unit;
  if (payload.district) {
    if (!DISTRICTS.includes(payload.district)) return fail("Choose a Tamil Nadu district.");
    product.district = payload.district;
  }
  if (payload.village !== undefined) product.village = clip(payload.village, 80);
  if (payload.image) {
    const image = clip(payload.image, 600000);
    if (image.length < String(payload.image).length) return fail("That image is too large. Use a photo under 450 KB.");
    product.image = image;
  }
  if (payload.status) product.status = payload.status;
  return { write: true };
}

function removeProduct(db, actor, payload) {
  const product = db.products.find((item) => item.id === payload.id);
  if (!product) return fail("Listing not found.");
  if (product.sellerId !== actor.id && actor.role !== "admin") return fail("You cannot remove this listing.");
  product.status = "removed";
  return { write: true };
}

function addInterest(db, actor, payload) {
  if (actor.role !== "buyer") return fail("Buyer accounts can register interest.");
  const product = db.products.find((item) => item.id === payload.productId && item.status === "active");
  if (!product) return fail("Listing not found.");
  if (product.sellerId === actor.id) return fail("That is your own listing.");
  if (db.interests.some((item) => item.productId === product.id && item.buyerId === actor.id)) return fail("You have already registered interest.");
  db.interests.unshift({ id: uid("i"), productId: product.id, buyerId: actor.id, createdAt: new Date().toISOString() });
  notify(db, product.sellerId, "A buyer is interested", `${actor.name} is interested in ${product.title}.`, "/products");
  return { write: true };
}

function createOrder(db, actor, payload) {
  if (actor.role !== "buyer") return fail("Sign in as a buyer to place an order.");
  const product = db.products.find((item) => item.id === payload.productId && item.status === "active");
  if (!product) return fail("That listing is not available.");
  if (product.sellerId === actor.id) return fail("You cannot order your own listing.");
  const qty = Number(payload.qty);
  if (!(qty > 0) || qty > product.qty) return fail("Quantity is above the available stock.");
  const order = {
    id: uid("o"),
    productId: product.id,
    buyerId: actor.id,
    sellerId: product.sellerId,
    qty,
    unitPrice: product.price,
    total: Math.round(qty * product.price),
    unit: product.unit,
    title: product.title,
    note: clip(payload.note, 280),
    status: "placed",
    payment: "unpaid",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  db.orders.unshift(order);
  notify(db, product.sellerId, `New order for ${product.title}`, `${actor.name} requested ${qty} ${product.unit}.`, "/orders");
  return { write: true };
}

function setOrderStatus(db, actor, payload) {
  const order = db.orders.find((item) => item.id === payload.id);
  if (!order) return fail("Order not found.");
  const next = payload.status;
  const seller = actor.id === order.sellerId;
  const buyer = actor.id === order.buyerId;
  const allowed = {
    placed: seller ? ["accepted", "rejected"] : buyer ? ["cancelled"] : [],
    accepted: seller ? ["packed"] : [],
    packed: seller ? ["shipped"] : [],
    shipped: seller ? ["delivered"] : [],
  };
  if (!(allowed[order.status] || []).includes(next)) return fail("That status change is not available.");
  if (next === "accepted") {
    const product = db.products.find((item) => item.id === order.productId);
    if (!product || product.qty < order.qty) return fail("Not enough stock left to accept this order.");
    product.qty = Math.round((product.qty - order.qty) * 100) / 100;
  }
  order.status = next;
  order.updatedAt = new Date().toISOString();
  const target = seller ? order.buyerId : order.sellerId;
  notify(db, target, `Order ${next}`, `${order.title} is now ${next}.`, "/orders");
  return { write: true };
}

function payOrder(db, actor, payload) {
  const order = db.orders.find((item) => item.id === payload.id);
  if (!order) return fail("Order not found.");
  if (actor.id !== order.buyerId) return fail("Only the buyer can record a payment.");
  if (["rejected", "cancelled", "placed"].includes(order.status)) return fail("Record payment after the farmer accepts the order.");
  if (order.payment === "recorded") return fail("Payment is already recorded.");
  order.payment = "recorded";
  order.paidAt = new Date().toISOString();
  order.updatedAt = order.paidAt;
  notify(db, order.sellerId, "Payment recorded", `${actor.name} recorded a demo UPI payment for ${order.title}. No money has moved.`, "/orders");
  return { write: true };
}

function sendMessage(db, actor, payload) {
  const text = clip(payload.text, 1000);
  const to = db.users.find((item) => item.id === payload.toId && item.status === "active");
  if (!to || to.id === actor.id) return fail("Choose someone to message.");
  if (!text) return fail("Write a message first.");
  db.messages.push({
    id: uid("m"),
    fromId: actor.id,
    toId: to.id,
    productId: clip(payload.productId, 40),
    text,
    createdAt: new Date().toISOString(),
  });
  notify(db, to.id, `Message from ${actor.name}`, text.slice(0, 120), "/messages");
  return { write: true };
}

function readNotification(db, actor, payload) {
  const note = db.notifications.find((item) => item.id === payload.id && item.userId === actor.id);
  if (note) note.read = true;
  return { write: true };
}

function readAll(db, actor) {
  db.notifications.forEach((item) => {
    if (item.userId === actor.id) item.read = true;
  });
  return { write: true };
}

function createRequest(db, actor, payload) {
  const service = SERVICES.find((item) => item.id === payload.serviceId && item.type === payload.serviceType);
  if (!service) return fail("That service is not listed.");
  const date = clip(payload.date, 20);
  if (!date) return fail("Choose a date.");
  db.requests.unshift({
    id: uid("r"),
    userId: actor.id,
    serviceType: service.type,
    serviceId: service.id,
    serviceName: service.name,
    date,
    note: clip(payload.note, 400),
    status: "open",
    createdAt: new Date().toISOString(),
  });
  const admins = db.users.filter((item) => item.role === "admin");
  admins.forEach((admin) => notify(db, admin.id, "New service request", `${actor.name} requested ${service.name}.`, "/admin"));
  notify(db, actor.id, "Request recorded", `${service.name} for ${date}. The provider confirms by phone in this pilot.`, "/notifications");
  return { write: true };
}

function closeRequest(db, actor, payload) {
  const request = db.requests.find((item) => item.id === payload.id);
  if (!request) return fail("Request not found.");
  if (request.userId !== actor.id && actor.role !== "admin") return fail("You cannot close this request.");
  request.status = "closed";
  return { write: true };
}

function createTicket(db, actor, payload) {
  const subject = clip(payload.subject, 120);
  const message = clip(payload.message, 1000);
  if (!subject || !message) return fail("Add a subject and a message.");
  db.tickets.unshift({
    id: uid("tk"),
    userId: actor.id,
    subject,
    message,
    status: "open",
    createdAt: new Date().toISOString(),
  });
  db.users.filter((item) => item.role === "admin").forEach((admin) => {
    notify(db, admin.id, "New support ticket", subject, "/admin");
  });
  return { write: true };
}

function closeTicket(db, actor, payload) {
  if (actor.role !== "admin") return fail("Only operations can close tickets.");
  const ticket = db.tickets.find((item) => item.id === payload.id);
  if (!ticket) return fail("Ticket not found.");
  ticket.status = "closed";
  notify(db, ticket.userId, "Support ticket closed", ticket.subject, "/help");
  return { write: true };
}

function setUserStatus(db, actor, payload) {
  if (actor.role !== "admin") return fail("Only operations can change accounts.");
  const user = db.users.find((item) => item.id === payload.userId);
  if (!user) return fail("Account not found.");
  if (user.id === actor.id) return fail("You cannot suspend your own account.");
  if (!["active", "suspended"].includes(payload.status)) return fail("Unknown account status.");
  user.status = payload.status;
  if (payload.status === "suspended") db.sessions = db.sessions.filter((item) => item.userId !== user.id);
  return { write: true };
}

function adminRemoveProduct(db, actor, payload) {
  if (actor.role !== "admin") return fail("Only operations can moderate listings.");
  const product = db.products.find((item) => item.id === payload.id);
  if (!product) return fail("Listing not found.");
  product.status = "removed";
  notify(db, product.sellerId, "Listing removed", `${product.title} was removed by operations.`, "/products");
  return { write: true };
}
