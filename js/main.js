function setGroupFilter(group, filter) {
  const buttons = group.querySelectorAll("[data-filter]");
  const itemContainer = document.querySelector(group.dataset.filterGroup);
  const items = itemContainer?.querySelectorAll("[data-skill], [data-type]") || [];

  buttons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.filter === filter)));
  items.forEach((item) => {
    const itemFilter = item.dataset.skill || item.dataset.type;
    item.hidden = filter !== "All" && itemFilter !== filter;
  });
}

window.applyTalentFilter = (filter, options = {}) => {
  const selectedFilter = filter === "More" ? "All" : filter;
  window.TALENTBRIDGE_SELECTED_FILTER = selectedFilter;
  const talentSection = document.querySelector("#talents");

  if (talentSection) {
    const group = talentSection.querySelector("[data-filter-group]");
    if (group) setGroupFilter(group, selectedFilter);
    talentSection.querySelectorAll("[data-filter]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.filter === selectedFilter));
    });
    talentSection.querySelectorAll("[data-skill]").forEach((item) => {
      item.hidden = selectedFilter !== "All" && item.dataset.skill !== selectedFilter;
    });
  }

  document.querySelectorAll("[data-talent-filter]").forEach((button) => {
    const buttonFilter = button.dataset.talentFilter === "More" ? "All" : button.dataset.talentFilter;
    button.setAttribute("aria-pressed", String(buttonFilter === selectedFilter));
  });

  if (options.updateHash !== false) window.location.hash = `filter=${encodeURIComponent(selectedFilter)}`;
  if (options.scroll !== false) talentSection?.scrollIntoView({ behavior: "smooth", block: "start" });
};

function renderTalentCards() {
  const grid = document.querySelector("#talents-grid");
  const talents = window.TALENTBRIDGE_DATA?.talents;
  if (!grid || !Array.isArray(talents)) return;

  const cards = document.createDocumentFragment();
  talents.forEach((talent, index) => {
    const card = document.createElement("article");
    card.className = `talent-card talent-tone-${index % 6}`;
    card.dataset.skill = talent.skill;

    const photoWrap = document.createElement("div");
    photoWrap.className = "talent-photo-wrap";
    const photo = document.createElement("img");
    photo.src = talent.photo;
    photo.alt = talent.photoAlt || `${talent.name}, ${talent.skill} talent`;
    photo.loading = "lazy";
    photoWrap.append(photo);

    if (talent.featured) {
      const badge = document.createElement("span");
      badge.className = "featured-badge";
      badge.innerHTML = '<span class="material-symbols-outlined" aria-hidden="true">star</span><span>Featured</span>';
      photoWrap.append(badge);
    }

    const heading = document.createElement("div");
    heading.className = "talent-card-heading";
    const name = document.createElement("h2");
    name.className = "talent-name";
    name.textContent = talent.name;
    const skill = document.createElement("span");
    skill.className = "talent-skill";
    skill.textContent = talent.skill;
    heading.append(name, skill);

    const city = document.createElement("p");
    city.className = "talent-city";
    city.textContent = talent.city;
    const bio = document.createElement("p");
    bio.className = "talent-bio";
    bio.textContent = talent.bio;

    const workLink = document.createElement("a");
    workLink.className = "talent-work-link";
    workLink.href = talent.workLink;
    workLink.target = "_blank";
    workLink.rel = "noopener noreferrer";
    workLink.textContent = "View work";

    card.append(photoWrap, heading, city, bio, workLink);
    cards.append(card);
  });

  grid.replaceChildren(cards);
}

function formatOpportunityDate(value) {
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric" }).format(date);
}

function formatOpportunityTime(value) {
  if (!value) return "";
  const [hours, minutes] = value.split(":").map(Number);
  if (!Number.isInteger(hours) || !Number.isInteger(minutes)) return value;
  return new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" }).format(new Date(2000, 0, 1, hours, minutes));
}

function updatePageMetadata(title, description) {
  document.title = title;
  const descriptionMeta = document.querySelector('meta[name="description"]');
  const ogTitleMeta = document.querySelector('meta[property="og:title"]');
  const ogDescriptionMeta = document.querySelector('meta[property="og:description"]');
  if (descriptionMeta) descriptionMeta.content = description;
  if (ogTitleMeta) ogTitleMeta.content = title;
  if (ogDescriptionMeta) ogDescriptionMeta.content = description;
}

function sortOpportunitiesNewestFirst(opportunities) {
  return [...opportunities].sort((first, second) => new Date(`${second.date}T00:00:00`) - new Date(`${first.date}T00:00:00`));
}

function appendOpportunityList(list, items, className) {
  list.replaceChildren();
  items.forEach((text, index) => {
    const item = document.createElement("li");
    item.className = className;
    if (className === "numbered-rule") {
      const number = document.createElement("span");
      number.className = `rule-number rule-number-${index % 6}`;
      number.textContent = String(index + 1);
      const copy = document.createElement("span");
      copy.textContent = text;
      item.append(number, copy);
    } else if (className === "apply-step") {
      const number = document.createElement("span");
      number.className = "apply-step-number";
      number.textContent = String(index + 1);
      const copy = document.createElement("p");
      copy.className = "apply-step-copy";
      copy.textContent = text;
      item.append(number, copy);
    } else {
      item.textContent = text;
    }
    list.append(item);
  });
}

function configureApplyControl(placeholder, opportunity, applyHref) {
  const isClosed = opportunity.status === "closed";
  const control = isClosed ? document.createElement("button") : document.createElement("a");
  control.className = `detail-button detail-button-primary${isClosed ? " is-disabled" : ""}`;
  control.setAttribute("data-apply-control", "");
  if (isClosed) {
    control.type = "button";
    control.disabled = true;
    control.setAttribute("aria-disabled", "true");
  } else {
    control.href = applyHref;
  }
  const label = document.createElement("span");
  label.textContent = "Apply now";
  const arrow = document.createElement("span");
  arrow.className = "material-symbols-outlined";
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "arrow_forward";
  control.append(label, arrow);
  placeholder.replaceWith(control);
}

function renderMoreOpportunities(container, opportunities, currentId) {
  const related = sortOpportunitiesNewestFirst(opportunities.filter((item) => item.id !== currentId)).slice(0, 3);
  container.replaceChildren();
  related.forEach((item, index) => {
    const link = document.createElement("a");
    link.className = `more-opportunity more-opportunity-${index}`;
    link.href = `opportunity.html?id=${encodeURIComponent(item.id)}`;
    const type = document.createElement("span");
    type.className = "more-opportunity-type";
    type.textContent = item.type;
    const title = document.createElement("h3");
    title.textContent = item.title;
    const meta = document.createElement("p");
    meta.textContent = `${item.city} · ${formatOpportunityDate(item.date)}`;
    link.append(type, title, meta);
    container.append(link);
  });
}

function createOpportunityMeta(iconName, value) {
  const item = document.createElement("span");
  item.className = "opportunity-meta-item";
  const icon = document.createElement("span");
  icon.className = "material-symbols-outlined";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = iconName;
  const text = document.createElement("span");
  text.textContent = value;
  item.append(icon, text);
  return item;
}

function renderOpportunityCards() {
  const list = document.querySelector("#opportunities-list");
  const opportunities = window.TALENTBRIDGE_DATA?.opportunities;
  if (!list || !Array.isArray(opportunities)) return;

  const sortedOpportunities = sortOpportunitiesNewestFirst(opportunities);
  const cards = document.createDocumentFragment();

  sortedOpportunities.forEach((opportunity) => {
    const card = document.createElement("article");
    card.className = `opportunity-card${opportunity.status === "closed" ? " is-closed" : ""}`;
    card.dataset.type = opportunity.type;
    card.dataset.status = opportunity.status;

    const content = document.createElement("div");
    content.className = "opportunity-card-content";
    const tags = document.createElement("div");
    tags.className = "opportunity-tags";
    const typeTag = document.createElement("span");
    typeTag.className = `opportunity-type-tag type-${opportunity.type.toLowerCase()}`;
    typeTag.textContent = opportunity.type;
    tags.append(typeTag);

    if (opportunity.status === "closed") {
      const closedTag = document.createElement("span");
      closedTag.className = "opportunity-status-tag";
      closedTag.textContent = "Closed";
      tags.append(closedTag);
    }

    const deadlineTag = document.createElement("span");
    deadlineTag.className = "opportunity-deadline-tag";
    const deadlineIcon = document.createElement("span");
    deadlineIcon.className = "material-symbols-outlined";
    deadlineIcon.setAttribute("aria-hidden", "true");
    deadlineIcon.textContent = "schedule";
    const deadlineLabel = opportunity.status === "closed" ? "Closed:" : "Deadline:";
    deadlineTag.append(deadlineIcon, document.createTextNode(`${deadlineLabel} ${formatOpportunityDate(opportunity.deadline)}`));
    tags.append(deadlineTag);

    const title = document.createElement("h2");
    title.textContent = opportunity.title;
    const metadata = document.createElement("div");
    metadata.className = "opportunity-metadata";
    metadata.append(
      createOpportunityMeta("groups", opportunity.organiser),
      createOpportunityMeta("calendar_today", formatOpportunityDate(opportunity.date)),
      createOpportunityMeta("location_on", opportunity.city)
    );
    const description = document.createElement("p");
    description.className = "opportunity-description";
    description.textContent = opportunity.shortDescription;
    content.append(tags, title, metadata, description);

    const action = opportunity.status === "closed" ? document.createElement("button") : document.createElement("a");
    action.className = "opportunity-action";
    action.textContent = "View details";
    if (opportunity.status === "closed") {
      action.type = "button";
      action.disabled = true;
      action.setAttribute("aria-disabled", "true");
    } else {
      action.href = `opportunity.html?id=${encodeURIComponent(opportunity.id)}`;
    }

    card.append(content, action);
    cards.append(card);
  });

  list.replaceChildren(cards);
}

document.addEventListener("DOMContentLoaded", () => {
  renderTalentCards();
  renderOpportunityCards();

  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
      menuToggle.querySelector(".material-symbols-outlined").textContent = isOpen ? "menu" : "close";
      navLinks.classList.toggle("is-open", !isOpen);
    });

    navLinks.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open menu");
        menuToggle.querySelector(".material-symbols-outlined").textContent = "menu";
        navLinks.classList.remove("is-open");
      }
    });

    navLinks.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open menu");
      menuToggle.querySelector(".material-symbols-outlined").textContent = "menu";
      navLinks.classList.remove("is-open");
      menuToggle.focus();
    });
  }

  document.querySelectorAll("[data-filter-group]").forEach((group) => {
    const initialFilter = group.closest("#talents")
      ? new URLSearchParams(window.location.hash.slice(1)).get("filter") || new URLSearchParams(window.location.search).get("skill") || "All"
      : "All";
    setGroupFilter(group, initialFilter);
    group.querySelectorAll("[data-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        if (group.closest("#talents")) {
          window.applyTalentFilter(button.dataset.filter, { scroll: false });
        } else {
          setGroupFilter(group, button.dataset.filter);
        }
      });
    });
  });

  document.querySelectorAll("[data-talent-filter]").forEach((button) => {
    button.addEventListener("click", () => window.applyTalentFilter(button.dataset.talentFilter));
  });

  const hashFilter = new URLSearchParams(window.location.hash.slice(1)).get("filter");
  if (hashFilter) window.applyTalentFilter(hashFilter, { updateHash: false });

  document.querySelectorAll("[data-faq-accordion]").forEach((accordion) => {
    const toggles = [...accordion.querySelectorAll("[data-faq-toggle]")];

    const setExpanded = (toggle, expanded) => {
      toggle.setAttribute("aria-expanded", String(expanded));
      const panel = document.getElementById(toggle.getAttribute("aria-controls"));
      if (panel) panel.hidden = !expanded;
      toggle.closest(".faq-item")?.classList.toggle("is-open", expanded);
    };

    toggles.forEach((toggle) => {
      setExpanded(toggle, toggle.getAttribute("aria-expanded") === "true");
      toggle.addEventListener("click", () => {
        const shouldExpand = toggle.getAttribute("aria-expanded") !== "true";
        if (shouldExpand) toggles.forEach((otherToggle) => setExpanded(otherToggle, false));
        setExpanded(toggle, shouldExpand);
      });
    });
  });

  const detailPage = document.querySelector("[data-opportunity-page]");
  if (!detailPage) return;

  const opportunityId = new URLSearchParams(window.location.search).get("id");
  const opportunities = window.TALENTBRIDGE_DATA?.opportunities || [];
  const opportunity = opportunities.find((item) => String(item.id) === opportunityId)
    || (/^\d+$/.test(opportunityId || "") ? opportunities[Number(opportunityId) - 1] : undefined);
  const content = detailPage.querySelector("[data-opportunity-content]");
  const notFound = detailPage.querySelector("[data-opportunity-not-found]");

  if (!opportunity) {
    content.hidden = true;
    notFound.hidden = false;
    detailPage.querySelector("[data-opportunity-field='type']").hidden = true;
    updatePageMetadata("Opportunity not found | TalentBridge", "This TalentBridge opportunity could not be found. Browse current opportunities instead.");
    return;
  }

  content.hidden = false;
  notFound.hidden = true;
  const isClosed = opportunity.status === "closed";
  detailPage.querySelector("[data-opportunity-closed]").hidden = !isClosed;
  const typeTag = detailPage.querySelector(".detail-type-tag");
  typeTag.className = `detail-type-tag type-${opportunity.type.toLowerCase()}`;
  detailPage.querySelectorAll("[data-opportunity-field]").forEach((field) => {
    const fieldName = field.dataset.opportunityField;
    const aliases = { organizer: "organiser", location: "city", description: "shortDescription" };
    let value = opportunity[fieldName] ?? opportunity[aliases[fieldName]];
    if ((fieldName === "date" || fieldName === "deadline") && value) value = formatOpportunityDate(value);
    if ((fieldName === "startTime" || fieldName === "endTime") && value) value = formatOpportunityTime(value);
    field.textContent = value || "";
    field.hidden = !value;
  });

  const mandatoryRule = "Under 18? Parent or guardian consent is required";
  const rules = Array.isArray(opportunity.rules) ? [...opportunity.rules] : [];
  if (!rules.some((rule) => rule.includes(mandatoryRule))) rules.push(mandatoryRule);
  appendOpportunityList(detailPage.querySelector("[data-opportunity-rules]"), rules, "numbered-rule");

  const prizes = Array.isArray(opportunity.prizes) ? opportunity.prizes : opportunity.prizes ? [opportunity.prizes] : [];
  detailPage.querySelector("[data-prizes-card]").hidden = prizes.length === 0;
  detailPage.querySelector("[data-benefit-type]").textContent = prizes.length ? "Prize + Recognition" : "Recognition only";
  appendOpportunityList(detailPage.querySelector("[data-opportunity-prizes]"), prizes, "prize-item");
  appendOpportunityList(detailPage.querySelector("[data-recognition-benefits]"), [opportunity.recognition, opportunity.benefits].filter(Boolean), "recognition-item");
  appendOpportunityList(detailPage.querySelector("[data-how-to-apply]"), opportunity.howToApply || [], "apply-step");

  const email = opportunity.email || "";
  const phone = opportunity.phone || "";
  const whatsapp = opportunity.whatsappNumber || "";
  const applyHref = `mailto:${email}?subject=${encodeURIComponent(`Application: ${opportunity.title}`)}`;
  detailPage.querySelectorAll("[data-apply-control]").forEach((placeholder) => configureApplyControl(placeholder, opportunity, applyHref));
  const phoneLink = detailPage.querySelector("[data-contact-phone]");
  phoneLink.textContent = phone;
  phoneLink.href = phone ? `tel:${phone.replace(/[^+\d]/g, "")}` : "#apply-contact";
  const emailLink = detailPage.querySelector("[data-contact-email]");
  emailLink.textContent = email;
  emailLink.href = email ? `mailto:${email}` : "#apply-contact";
  const whatsappDigits = whatsapp.replace(/\D/g, "");
  const whatsappLink = detailPage.querySelector("[data-contact-whatsapp]");
  whatsappLink.textContent = whatsapp;
  whatsappLink.href = whatsappDigits ? `https://wa.me/${whatsappDigits}` : "#apply-contact";
  detailPage.querySelector("[data-whatsapp-button]").href = whatsappDigits ? `https://wa.me/${whatsappDigits}` : "#apply-contact";
  detailPage.querySelector("[data-email-button]").href = email ? `mailto:${email}` : "#apply-contact";
  detailPage.querySelector("[data-map-link]").href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${opportunity.venue}, ${opportunity.city}`)}`;
  detailPage.querySelector("[data-mobile-apply-bar]").hidden = false;
  renderMoreOpportunities(detailPage.querySelector("[data-more-opportunities]"), opportunities, opportunity.id);

  updatePageMetadata(`${opportunity.title} | TalentBridge`, `${opportunity.title}. ${opportunity.shortDescription}`);
});