/**
 * Cloudflare Worker entry point for the VOLTERRA ENERGY concept site
 * (Soltects Case Study 02).
 *
 * DEMO ENDPOINT — NOT REAL LEAD CAPTURE. This function does not log,
 * store, persist, or send anywhere any field from a submission. Every
 * valid submission is discarded the instant this function returns and
 * always receives the same simulated-success response, disclosed to the
 * visitor in the response message and on /contact.html itself.
 */

const DEMO_MESSAGE = "Demo submission successful. No information was transmitted or stored.";

function isNonEmptyString(v) {
  return typeof v === "string" && v.trim().length > 0;
}

function isValidEmail(v) {
  return typeof v === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

function validateConsultation(data) {
  const errors = [];
  if (!isNonEmptyString(data.name)) errors.push("name is required");
  if (!isValidEmail(data.email)) errors.push("a valid email is required");
  if (data.propertyType !== undefined && !["residential", "commercial"].includes(data.propertyType)) {
    errors.push("propertyType must be residential or commercial when provided");
  }
  return errors;
}

function jsonResponse(body, status, extraHeaders) {
  const headers = Object.assign({ "Content-Type": "application/json", "X-Volterra-Demo": "true" }, extraHeaders || {});
  return new Response(JSON.stringify(body), { status: status, headers: headers });
}

async function handleDemoForm(request, validate) {
  if (request.method !== "POST") {
    return jsonResponse(
      { ok: false, error: "Method not allowed. This is a demo endpoint; see /about.html." },
      405,
      { Allow: "POST" }
    );
  }

  let data = {};
  try {
    const parsed = await request.json();
    if (parsed && typeof parsed === "object") data = parsed;
  } catch (e) {
    // Malformed/absent JSON body — treat as empty payload.
  }

  // Honeypot: a real visitor never fills in this hidden field. Respond as
  // if successful so a simple bot learns nothing, but never validate or
  // look at the rest of the payload.
  if (isNonEmptyString(data.company)) {
    return jsonResponse({ ok: true, demo: true, message: DEMO_MESSAGE }, 200);
  }

  const errors = validate(data);
  if (errors.length) {
    return jsonResponse({ ok: false, errors: errors, message: "Please check the highlighted fields and try again." }, 422);
  }

  // `data` is discarded here — no logging, no storage, no outbound call
  // of any kind.
  return jsonResponse({ ok: true, demo: true, message: DEMO_MESSAGE }, 200);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/contact") return handleDemoForm(request, validateConsultation);

    return env.ASSETS.fetch(request);
  },
};
