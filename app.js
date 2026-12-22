(function () {
  "use strict";

  const STORE_KEY = "karigar.artisans.v1";
  const main = document.querySelector("#main");
  const toast = document.querySelector(".toast");
  let toastTimer;

  function readArtisans() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch (error) {
      console.error("Could not read the local artisan directory.", error);
      return [];
    }
  }

  let artisans = readArtisans();

  function saveArtisans() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(artisans));
      return true;
    } catch (error) {
      console.error("Could not save the local artisan directory.", error);
      artisans = readArtisans();
      showToast("Changes could not be saved in this browser.");
      return false;
    }
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("is-visible"); }, 2800);
  }

  function route() {
    const path = location.hash.replace(/^#\/?/, "").split("?")[0];
    const parts = path.split("/").filter(Boolean);
    return { page: parts[0] || "home", id: parts[1] || "" };
  }

  function setActiveNav(page) {
    document.querySelectorAll(".primary-nav a").forEach(function (link) {
      const target = link.getAttribute("href").slice(2);
      link.classList.toggle("active", page === target || (page === "artisan" && target === "directory"));
    });
  }

  function imageMarkup(src, alt, classes) {
    return '<img class="' + (classes || "") + '" src="' + escapeHtml(src) + '" alt="Illustrative image for ' + escapeHtml(alt) + '" loading="lazy">';
  }

  function craftCard(craft, index) {
    return '<a class="craft-card" href="#/crafts/' + escapeHtml(craft.id) + '" style="--card-index:' + index + '">' +
      '<div class="craft-card-image">' + imageMarkup(craft.image, craft.name, "") +
      '<span class="image-index">0' + (index + 1) + '</span></div>' +
      '<div class="craft-card-meta"><span>' + escapeHtml(craft.category) + '</span><span>' + escapeHtml(craft.region) + '</span></div>' +
      '<h3>' + escapeHtml(craft.name) + '</h3><span class="card-arrow" aria-hidden="true">↗</span></a>';
  }

  function artisanCard(artisan) {
    return '<article class="artisan-card"><div class="artisan-card-top"><span class="avatar">' +
      escapeHtml(initials(artisan.name)) + '</span><span class="verified-badge">' +
      (artisan.verified ? '✓ Verified' : 'Review pending') + '</span></div>' +
      '<h3>' + escapeHtml(artisan.name) + '</h3><p class="artisan-specialty">' +
      escapeHtml(artisan.specialization) + ' <span>·</span> ' + escapeHtml(artisan.region) + '</p>' +
      '<p class="artisan-bio">' + escapeHtml(artisan.description || "A craft practitioner sharing their work and tradition.") + '</p>' +
      '<a class="text-link" href="#/artisan/' + encodeURIComponent(artisan.id) + '">View profile <span aria-hidden="true">↗</span></a></article>';
  }

  function initials(name) {
    return String(name || "?").trim().split(/\s+/).slice(0, 2).map(function (part) {
      return part.charAt(0).toUpperCase();
    }).join("");
  }

  function renderHome() {
    const verifiedCount = artisans.filter(function (artisan) { return artisan.verified; }).length;
    main.innerHTML = '<section class="hero"><div class="hero-copy"><p class="eyebrow"><span class="eyebrow-line"></span> A living directory of Indian craft</p>' +
      '<h1>Meet the hands<br>behind <em>the heritage.</em></h1>' +
      '<p class="hero-intro">Find the people, places and practices keeping India’s traditional crafts alive. No middlemen. Just a more direct way to discover.</p>' +
      '<div class="hero-actions"><a class="button button-dark" href="#/directory">Explore artisans <span aria-hidden="true">↗</span></a>' +
      '<a class="button button-text" href="#/crafts">Browse by craft <span aria-hidden="true">→</span></a></div>' +
      '<div class="hero-stats"><div><strong>' + String(artisans.length).padStart(2, "0") + '</strong><span>artisan profiles</span></div>' +
      '<div><strong>' + String(CRAFTS.length).padStart(2, "0") + '</strong><span>craft traditions</span></div>' +
      '<div><strong>' + String(verifiedCount).padStart(2, "0") + '</strong><span>verified profiles</span></div></div></div>' +
      '<div class="hero-art"><div class="hero-image">' + imageMarkup("https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1300&q=90", "Colorful handwoven Indian textile", "") +
      '</div><div class="image-note"><span class="note-mark">✳</span><span>Every thread carries<br>a story worth finding.</span></div>' +
      '<span class="hero-vertical">PEOPLE · PLACE · PRACTICE</span></div><div class="hero-caption">Craft is not a thing of the past. It is a livelihood, a language, a legacy.</div></section>' +
      '<section class="section section-featured"><div class="section-heading"><div><p class="eyebrow">01 / Discover</p><h2>Traditions with<br><em>deep roots.</em></h2></div>' +
      '<a class="text-link" href="#/crafts">Explore all crafts <span aria-hidden="true">↗</span></a></div>' +
      '<div class="craft-grid">' + CRAFTS.slice(0, 3).map(craftCard).join("") + '</div></section>' +
      '<section class="quote-band"><span class="quote-mark">“</span><blockquote>When a craft survives, it is because a community keeps choosing to make it.</blockquote><span class="quote-caption">A directory built around people, not products.</span></section>' +
      '<section class="section section-bottom-cta"><div><p class="eyebrow">Know a craftsperson?</p><h2>Help their work<br><em>find its people.</em></h2></div>' +
      '<a class="button button-outline" href="#/about">How the directory works <span aria-hidden="true">↗</span></a></section>';
  }

  function renderDirectory() {
    const params = new URLSearchParams(location.hash.split("?")[1] || "");
    const initialCraft = params.get("craft") || "";
    const initialRegion = params.get("region") || "";
    main.innerHTML = '<section class="page-hero page-hero-compact"><p class="eyebrow"><span class="eyebrow-line"></span> Find your connection</p><h1>Artisans, <em>by place.</em></h1>' +
      '<p class="page-intro">Browse independent makers and craft communities. Profiles are published only after a manual review.</p></section>' +
      '<section class="directory-section"><div class="filter-panel"><div class="filter-title"><span>Refine your search</span><button class="filter-reset" type="button" data-action="reset-filters">Reset</button></div>' +
      '<label class="search-field"><span class="sr-only">Search artisans</span><span aria-hidden="true">⌕</span><input id="artisan-search" type="search" placeholder="Name, craft or keyword" autocomplete="off"></label>' +
      '<label class="filter-label" for="craft-filter">Craft tradition</label><select id="craft-filter"><option value="">All crafts</option>' +
      CRAFTS.map(function (craft) { return '<option value="' + escapeHtml(craft.name) + '"' + (craft.name === initialCraft ? " selected" : "") + '>' + escapeHtml(craft.name) + '</option>'; }).join("") +
      '</select><label class="filter-label" for="region-filter">Region</label><select id="region-filter"><option value="">All regions</option>' +
      Array.from(new Set(CRAFTS.map(function (craft) { return craft.region; }))).sort().map(function (region) {
        return '<option value="' + escapeHtml(region) + '"' + (region === initialRegion ? " selected" : "") + '>' + escapeHtml(region) + '</option>';
      }).join("") + '</select><p class="filter-note">Only manually reviewed profiles are shown. Verification is not an endorsement of products or services.</p></div>' +
      '<div class="directory-results"><div class="results-heading"><p class="eyebrow">The directory</p><span id="results-count"></span></div>' +
      '<div id="artisan-results" class="artisan-grid"></div><div id="directory-empty" class="empty-state" hidden><span class="empty-icon">✳</span><h2>No public profiles yet.</h2>' +
      '<p>We’re building this directory carefully. There are no verified artisan profiles to show yet—rather than publish unreviewed names, we’re waiting for reviewed submissions.</p>' +
      '<a class="button button-dark" href="#/about">How verification works <span aria-hidden="true">↗</span></a></div></div></section>';
    filterDirectory();
    ["artisan-search", "craft-filter", "region-filter"].forEach(function (id) {
      document.getElementById(id).addEventListener("input", filterDirectory);
      document.getElementById(id).addEventListener("change", filterDirectory);
    });
  }

  function filterDirectory() {
    const results = document.querySelector("#artisan-results");
    if (!results) return;
    const query = document.querySelector("#artisan-search").value.trim().toLowerCase();
    const craft = document.querySelector("#craft-filter").value;
    const region = document.querySelector("#region-filter").value;
    const filtered = artisans.filter(function (artisan) {
      const text = [artisan.name, artisan.specialization, artisan.region, artisan.description].join(" ").toLowerCase();
      return artisan.verified && (!query || text.includes(query)) && (!craft || artisan.specialization === craft) &&
        (!region || artisan.region === region);
    });
    document.querySelector("#results-count").textContent = filtered.length + (filtered.length === 1 ? " profile" : " profiles");
    document.querySelector("#directory-empty").hidden = filtered.length > 0;
    results.innerHTML = filtered.map(artisanCard).join("");
  }

  function renderCrafts() {
    const craftId = route().id;
    if (craftId) {
      const craft = CRAFTS.find(function (item) { return item.id === craftId; });
      if (!craft) return renderNotFound();
      const matching = artisans.filter(function (artisan) { return artisan.specialization === craft.name; });
      main.innerHTML = '<section class="page-hero page-hero-compact"><a class="back-link" href="#/crafts">← All craft traditions</a>' +
        '<p class="eyebrow">' + escapeHtml(craft.category) + ' / ' + escapeHtml(craft.region) + '</p><h1>' + escapeHtml(craft.name) + '</h1>' +
        '<p class="page-intro">' + escapeHtml(craft.description) + '</p></section><section class="craft-detail">' +
        '<div class="craft-detail-image">' + imageMarkup(craft.image, craft.name, "") + '</div><div class="craft-detail-copy">' +
        '<p class="eyebrow">The tradition</p><h2>Rooted in <em>' + escapeHtml(craft.origin) + '.</em></h2>' +
        '<p>' + escapeHtml(craft.description) + '</p><p><strong>Materials:</strong> ' + escapeHtml(craft.material) + '</p>' +
        '<p class="source-note">Further reading: <a href="' + escapeHtml(craft.sourceUrl) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(craft.source) + ' ↗</a></p>' +
        '<a class="button button-dark" href="#/directory?craft=' + encodeURIComponent(craft.name) + '">Find practitioners <span aria-hidden="true">↗</span></a></div></section>' +
        '<section class="section"><div class="section-heading"><div><p class="eyebrow">People keep traditions alive</p><h2>Practitioners</h2></div></div>' +
        (matching.length ? '<div class="artisan-grid">' + matching.map(artisanCard).join("") + '</div>' :
          '<div class="inline-empty"><p>No reviewed artisan profiles are listed for this craft yet.</p><a href="#/about">Learn about our review process ↗</a></div>') + '</section>';
      return;
    }
    main.innerHTML = '<section class="page-hero page-hero-compact"><p class="eyebrow"><span class="eyebrow-line"></span> A map of making</p><h1>Craft is <em>culture.</em></h1>' +
      '<p class="page-intro">Explore traditions shaped by place, materials and generations of knowledge. Browse by craft, then find the people behind it.</p></section>' +
      '<section class="section craft-catalog"><div class="section-heading"><div><p class="eyebrow">Six traditions / six starting points</p><h2>Explore the <em>catalog.</em></h2></div>' +
      '<span class="catalog-count">' + String(CRAFTS.length).padStart(2, "0") + ' traditions</span></div><div class="craft-grid">' +
      CRAFTS.map(craftCard).join("") + '</div><p class="source-note catalog-source">Overviews are introductory, not definitive; craft knowledge belongs to the communities that sustain it. See the <a href="#/about">sources and review approach</a>.</p></section>';
  }

  function renderRegions() {
    const regions = Array.from(new Set(CRAFTS.map(function (craft) { return craft.region; }))).sort();
    main.innerHTML = '<section class="page-hero page-hero-compact"><p class="eyebrow"><span class="eyebrow-line"></span> Place shapes practice</p><h1>Made in <em>many places.</em></h1>' +
      '<p class="page-intro">Craft traditions are deeply connected to where they come from. Choose a region to discover its documented traditions and directory listings.</p></section>' +
      '<section class="section region-section"><div class="section-heading"><div><p class="eyebrow">Regional index</p><h2>Explore by <em>region.</em></h2></div><span class="catalog-count">' + String(regions.length).padStart(2, "0") + ' regions</span></div>' +
      '<div class="region-list">' + regions.map(function (region, index) {
        const crafts = CRAFTS.filter(function (craft) { return craft.region === region; });
        return '<a class="region-row" href="#/directory?region=' + encodeURIComponent(region) + '"><span class="region-number">0' + (index + 1) + '</span>' +
          '<span class="region-name">' + escapeHtml(region) + '</span><span class="region-crafts">' +
          crafts.map(function (craft) { return escapeHtml(craft.name); }).join(" · ") +
          '</span><span class="region-count">' + artisans.filter(function (a) { return a.region === region; }).length + ' artisans</span><span class="row-arrow" aria-hidden="true">↗</span></a>';
      }).join("") + '</div></section>';
  }

  function renderAbout() {
    main.innerHTML = '<section class="page-hero page-hero-compact"><p class="eyebrow"><span class="eyebrow-line"></span> A directory with care</p><h1>Visibility, with <em>integrity.</em></h1>' +
      '<p class="page-intro">A useful directory should help people find one another without taking ownership of the stories, knowledge or work it documents.</p></section>' +
      '<section class="section about-layout"><div class="about-lead"><p class="eyebrow">Our promise</p><h2>People before<br><em>products.</em></h2><p>Karigar is a discovery directory—not a shop, marketplace or intermediary. It exists to make traditional craft practitioners and their communities easier to find.</p></div>' +
      '<div class="principle-list"><article><span>01</span><div><h3>No invented profiles</h3><p>We do not publish placeholder artisans or unverified contact details. The directory begins empty and grows only through reviewed submissions.</p></div></article>' +
      '<article><span>02</span><div><h3>Review before listing</h3><p>Profile information must be checked against submitted evidence or a trusted craft organization. A verification badge indicates a profile review, not product certification.</p></div></article>' +
      '<article><span>03</span><div><h3>Direct, not transactional</h3><p>Visitors can contact listed practitioners directly. The directory does not process orders, payments or delivery.</p></div></article>' +
      '<article><span>04</span><div><h3>Community knowledge matters</h3><p>Craft summaries are brief starting points, not substitutes for the expertise of the communities who carry these traditions forward.</p></div></article></div></section>' +
      '<section class="source-section"><div><p class="eyebrow">Sources & further reading</p><h2>Start with <em>trusted sources.</em></h2><p>Craft descriptions are introductory and should be checked with practitioners and authoritative records before publication.</p></div>' +
      '<div class="source-links"><a href="https://handicrafts.nic.in/" target="_blank" rel="noopener noreferrer"><span>01</span><div><strong>Office of the Development Commissioner (Handicrafts)</strong><small>Ministry of Textiles, Government of India</small></div><span>↗</span></a>' +
      '<a href="https://texmin.gov.in/" target="_blank" rel="noopener noreferrer"><span>02</span><div><strong>Ministry of Textiles</strong><small>Government of India</small></div><span>↗</span></a>' +
      '<a href="https://www.ipindia.gov.in/" target="_blank" rel="noopener noreferrer"><span>03</span><div><strong>Intellectual Property India</strong><small>Official geographical indication records</small></div><span>↗</span></a>' +
      '<a href="https://www.unifiedmentor.com/" target="_blank" rel="noopener noreferrer"><span>04</span><div><strong>Unified Mentor</strong><small>Project context and brief</small></div><span>↗</span></a></div></section>' +
      '<section class="prototype-note"><span class="note-mark">!</span><p><strong>Prototype notice.</strong> Admin entries are saved only in this browser and are not securely stored or shared with a backend. Do not enter real personal or contact information here. Production use requires authenticated administration, consent, secure storage and a documented verification process.</p></section>';
  }

  function renderAdmin() {
    const verified = artisans.filter(function (artisan) { return artisan.verified; }).length;
    const editingId = new URLSearchParams(location.hash.split("?")[1] || "").get("edit");
    const editing = artisans.find(function (artisan) { return artisan.id === editingId; });
    const formFields = [
      ["name", "Artisan name", "text", true],
      ["specialization", "Craft specialization", "text", true],
      ["region", "Region / state", "text", true],
      ["experience", "Years of experience", "number", false],
      ["workshop", "Workshop address", "text", false],
      ["contact", "Contact email or phone", "text", false],
      ["description", "Background and techniques", "textarea", false]
    ];
    main.innerHTML = '<section class="page-hero page-hero-compact admin-hero"><p class="eyebrow"><span class="eyebrow-line"></span> Directory management</p><h1>Content <em>studio.</em></h1>' +
      '<p class="page-intro">Review submissions and manage directory records. Profiles must be checked before being marked verified.</p></section>' +
      '<section class="admin-notice"><span>!</span><p><strong>Local prototype only.</strong> Records are stored in this browser’s local storage and are not protected by an admin login or a server. Do not enter real people’s personal data.</p></section>' +
      '<section class="admin-section"><div class="admin-stats"><div><span>Total profiles</span><strong>' + String(artisans.length).padStart(2, "0") + '</strong></div>' +
      '<div><span>Verified</span><strong>' + String(verified).padStart(2, "0") + '</strong></div><div><span>Awaiting review</span><strong>' + String(artisans.length - verified).padStart(2, "0") + '</strong></div></div>' +
      '<div class="admin-layout"><div class="admin-form-wrap"><div class="admin-form-heading"><div><p class="eyebrow">' + (editing ? "Update listing" : "New listing") + '</p><h2>' + (editing ? "Edit profile." : "Add an artisan.") + '</h2></div>' +
      (editing ? '<a class="form-cancel" href="#/admin">Cancel</a>' : "") + '</div>' +
      '<form id="artisan-form" class="artisan-form" novalidate><input type="hidden" name="id" value="' + escapeHtml(editing ? editing.id : "") + '">' +
      formFields.map(function (field) {
        const value = editing ? editing[field[0]] || "" : "";
        const required = field[3] ? " required" : "";
        if (field[2] === "textarea") return '<label class="form-field form-full"><span>' + field[1] + (field[3] ? " *" : "") + '</span><textarea name="' + field[0] + '" rows="4" placeholder="Craft background, materials and techniques"' + required + '>' + escapeHtml(value) + '</textarea></label>';
        return '<label class="form-field"><span>' + field[1] + (field[3] ? " *" : "") + '</span><input name="' + field[0] + '" type="' + field[2] + '"' +
          (field[2] === "number" ? ' min="0" max="120" placeholder="e.g. 12"' : ' placeholder="' + escapeHtml(field[1]) + '"') +
          ' value="' + escapeHtml(value) + '"' + required + '></label>';
      }).join("") + '<label class="form-field form-full"><span>Craft in catalog</span><select name="catalogCraft"><option value="">Choose or enter a specialization above</option>' +
      CRAFTS.map(function (craft) { return '<option value="' + escapeHtml(craft.name) + '"' + (editing && editing.specialization === craft.name ? " selected" : "") + '>' + escapeHtml(craft.name) + '</option>'; }).join("") +
      '</select><small>Selecting a catalog craft fills the craft name and region when chosen.</small></label>' +
      '<p class="form-warning form-full">Only add records when you have permission to publish the person’s information and have checked it against reliable evidence.</p>' +
      '<button class="button button-dark form-full" type="submit">' + (editing ? "Save changes" : "Save as pending review") + ' <span aria-hidden="true">↗</span></button></form></div>' +
      '<div class="admin-records"><div class="records-heading"><h2>Directory records <span>' + artisans.length + '</span></h2></div>' +
      (artisans.length ? '<div class="record-list">' + artisans.map(function (artisan) {
        return '<article class="record-row"><div class="record-person"><span class="avatar">' + escapeHtml(initials(artisan.name)) + '</span><div><strong>' + escapeHtml(artisan.name) + '</strong><span>' +
          escapeHtml(artisan.specialization) + ' · ' + escapeHtml(artisan.region) + '</span></div></div>' +
          '<span class="record-status ' + (artisan.verified ? "status-verified" : "status-pending") + '">' + (artisan.verified ? "Verified" : "Pending") + '</span>' +
          '<div class="record-actions"><a href="#/admin?edit=' + encodeURIComponent(artisan.id) + '">Edit</a>' +
          '<button type="button" data-action="toggle-verify" data-id="' + escapeHtml(artisan.id) + '">' + (artisan.verified ? "Unverify" : "Verify") + '</button>' +
          '<button type="button" class="delete-action" data-action="delete-artisan" data-id="' + escapeHtml(artisan.id) + '">Delete</button></div></article>';
      }).join("") + '</div>' : '<div class="admin-empty"><span class="empty-icon">✳</span><p>No profiles have been added. Create a record to start a review.</p></div>') + '</div></div></section>';
    const catalogSelect = document.querySelector('[name="catalogCraft"]');
    catalogSelect.addEventListener("change", function () {
      const craft = CRAFTS.find(function (item) { return item.name === catalogSelect.value; });
      if (craft) {
        document.querySelector('[name="specialization"]').value = craft.name;
        document.querySelector('[name="region"]').value = craft.region;
      }
    });
    document.querySelector("#artisan-form").addEventListener("submit", saveArtisanForm);
  }

  function saveArtisanForm(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const id = String(data.get("id") || "");
    const name = String(data.get("name") || "").trim();
    const specialization = String(data.get("specialization") || "").trim();
    const region = String(data.get("region") || "").trim();
    if (!name || !specialization || !region) {
      showToast("Name, craft and region are required.");
      return;
    }
    const existing = id ? artisans.find(function (artisan) { return artisan.id === id; }) : null;
    const record = {
      id: existing ? existing.id : "artisan-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7),
      name: name,
      specialization: specialization,
      region: region,
      experience: String(data.get("experience") || "").trim(),
      workshop: String(data.get("workshop") || "").trim(),
      contact: String(data.get("contact") || "").trim(),
      description: String(data.get("description") || "").trim(),
      verified: existing ? existing.verified : false,
      updatedAt: new Date().toISOString()
    };
    if (existing) {
      artisans = artisans.map(function (artisan) { return artisan.id === id ? record : artisan; });
    } else {
      artisans.unshift(record);
    }
    if (saveArtisans()) {
      showToast(existing ? "Profile updated." : "Profile saved as pending review.");
      location.hash = "#/admin";
      render();
    }
  }

  function renderProfile(id) {
    const artisan = artisans.find(function (item) { return item.id === id; });
    if (!artisan || !artisan.verified) {
      main.innerHTML = '<section class="page-hero page-hero-compact"><a class="back-link" href="#/directory">← Back to directory</a><p class="eyebrow">Profile unavailable</p>' +
        '<h1>This profile is <em>not public.</em></h1><p class="page-intro">Profiles are visible only after a manual review. Return to the directory to browse public listings.</p><a class="button button-dark" href="#/directory">Explore the directory <span aria-hidden="true">↗</span></a></section>';
      return;
    }
    const craft = CRAFTS.find(function (item) { return item.name === artisan.specialization; });
    const phone = artisan.contact.replace(/[^\d+]/g, "");
    const contactLink = artisan.contact.includes("@") && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(artisan.contact) ?
      '<a class="button button-dark" href="mailto:' + escapeHtml(artisan.contact) + '">Email artisan <span aria-hidden="true">↗</span></a>' :
      phone.length >= 7 ? '<a class="button button-dark" href="tel:' + escapeHtml(phone) + '">Call artisan <span aria-hidden="true">↗</span></a>' : "";
    main.innerHTML = '<section class="profile-page"><a class="back-link" href="#/directory">← All artisans</a><div class="profile-heading"><span class="profile-avatar">' + escapeHtml(initials(artisan.name)) +
      '</span><div><p class="eyebrow">' + escapeHtml(artisan.region) + '</p><h1>' + escapeHtml(artisan.name) + '</h1><p class="profile-craft">' + escapeHtml(artisan.specialization) +
      ' <span class="verified-badge">✓ Verified</span></p></div></div><div class="profile-content"><div><p class="eyebrow">The practitioner</p><h2>A practice shaped<br>by <em>place.</em></h2><p>' + escapeHtml(artisan.description || "Information about this practitioner’s background and techniques has not been added yet.") +
      '</p><div class="profile-facts"><div><span>Experience</span><strong>' + (artisan.experience ? escapeHtml(artisan.experience) + " years" : "Not listed") + '</strong></div>' +
      '<div><span>Craft</span><strong>' + escapeHtml(artisan.specialization) + '</strong></div><div><span>Region</span><strong>' + escapeHtml(artisan.region) + '</strong></div></div></div>' +
      '<aside class="contact-panel"><p class="eyebrow">Get in touch</p><h3>Connect directly.</h3><p>Contact details are shared as provided by the artisan. Please ask permission before sharing them further.</p>' +
      (artisan.workshop ? '<div class="contact-detail"><span>Workshop</span><strong>' + escapeHtml(artisan.workshop) + '</strong></div>' : "") +
      (artisan.contact ? '<div class="contact-detail"><span>Contact</span><strong>' + escapeHtml(artisan.contact) + '</strong></div>' : "") +
      (contactLink || '<p class="muted">No direct contact method is listed.</p>') + '</aside></div>' +
      (craft ? '<div class="profile-craft-note"><span>Craft tradition</span><a href="#/crafts/' + escapeHtml(craft.id) + '">' + escapeHtml(craft.name) + ' · ' + escapeHtml(craft.origin) + ' ↗</a></div>' : "") + '</section>';
  }

  function renderNotFound() {
    main.innerHTML = '<section class="page-hero page-hero-compact"><p class="eyebrow">Not found</p><h1>That page <em>isn’t here.</em></h1><a class="button button-dark" href="#/home">Back to home <span aria-hidden="true">↗</span></a></section>';
  }

  function render() {
    const current = route();
    setActiveNav(current.page);
    document.querySelector(".primary-nav").classList.remove("nav-open");
    document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
    window.scrollTo(0, 0);
    if (current.page === "home") renderHome();
    else if (current.page === "directory") renderDirectory();
    else if (current.page === "crafts") renderCrafts();
    else if (current.page === "regions") renderRegions();
    else if (current.page === "about") renderAbout();
    else if (current.page === "admin") renderAdmin();
    else if (current.page === "artisan") renderProfile(decodeURIComponent(current.id));
    else renderNotFound();
  }

  document.addEventListener("click", function (event) {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    if (button.dataset.action === "reset-filters") {
      document.querySelector("#artisan-search").value = "";
      document.querySelector("#craft-filter").value = "";
      document.querySelector("#region-filter").value = "";
      filterDirectory();
      return;
    }
    const id = button.dataset.id;
    if (button.dataset.action === "toggle-verify") {
      artisans = artisans.map(function (artisan) {
        if (artisan.id !== id) return artisan;
        return Object.assign({}, artisan, { verified: !artisan.verified, updatedAt: new Date().toISOString() });
      });
      if (saveArtisans()) {
        showToast(artisans.find(function (artisan) { return artisan.id === id; }).verified ? "Profile marked verified." : "Profile returned to pending review.");
        render();
      }
    } else if (button.dataset.action === "delete-artisan") {
      const artisan = artisans.find(function (item) { return item.id === id; });
      if (!artisan || !window.confirm("Delete the profile for " + artisan.name + "? This cannot be undone.")) return;
      artisans = artisans.filter(function (item) { return item.id !== id; });
      if (saveArtisans()) {
        showToast("Profile deleted.");
        render();
      }
    }
  });

  document.querySelector(".menu-toggle").addEventListener("click", function (event) {
    const nav = document.querySelector(".primary-nav");
    const open = nav.classList.toggle("nav-open");
    event.currentTarget.setAttribute("aria-expanded", String(open));
  });
  window.addEventListener("hashchange", render);
  window.addEventListener("storage", function (event) {
    if (event.key === STORE_KEY) {
      artisans = readArtisans();
      render();
    }
  });
  if (!location.hash) location.hash = "#/home";
  else render();
})();
