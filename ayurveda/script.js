/**
 * AyurVeda – Interactive Frontend Logic
 * Vanilla JavaScript powering plant filtering, live search, modal accessibility,
 * SVG botanical image fallbacks, mobile navigation, and PlantNet AI identification.
 */

const PLANTNET_API_KEY = "2b10tm09dE6x46eJX9a9gKXyMu";

document.addEventListener("DOMContentLoaded", () => {
  const ITEMS_PER_PAGE = 12;

  // Application state
  let activeCategory = "All Plants";
  let searchQuery = "";
  let visiblePlantLimit = ITEMS_PER_PAGE;
  let activeMedicineCategory = "All";
  let medicineSearchQuery = "";
  let visibleMedicineLimit = ITEMS_PER_PAGE;
  let selectedImageFile = null;
  let lastFocusedElement = null;

  // DOM References
  const navbar = document.getElementById("navbar");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  const heroBgImg = document.getElementById("heroBgImg");
  const heroSearchForm = document.getElementById("heroSearchForm");
  const heroSearchInput = document.getElementById("heroSearchInput");
  const statPlantsCount = document.getElementById("statPlantsCount");
  const statMedicinesCount = document.getElementById("statMedicinesCount");

  const librarySearchInput = document.getElementById("librarySearchInput");
  const libraryClearSearchBtn = document.getElementById("libraryClearSearchBtn");
  const libraryTotalPlants = document.getElementById("libraryTotalPlants");
  const categoryFilterButtons = document.querySelectorAll("#categoryFilters .filter-chip");
  const resultsCount = document.getElementById("resultsCount");
  const plantGrid = document.getElementById("plantGrid");
  const plantPaginationControls = document.getElementById("plantPaginationControls");
  const plantLoadMoreBtn = document.getElementById("plantLoadMoreBtn");
  const plantShowLessBtn = document.getElementById("plantShowLessBtn");
  const emptyState = document.getElementById("emptyState");
  const clearFiltersBtn = document.getElementById("clearFiltersBtn");

  // Traditional Medicines DOM References
  const medicineSearchInput = document.getElementById("medicineSearchInput");
  const medicineClearSearchBtn = document.getElementById("medicineClearSearchBtn");
  const medicineFilterButtons = document.querySelectorAll("#medicineCategoryFilters .filter-chip");
  const medicineResultsCount = document.getElementById("medicineResultsCount");
  const medicineGrid = document.getElementById("medicineGrid");
  const medicinePaginationControls = document.getElementById("medicinePaginationControls");
  const medicineLoadMoreBtn = document.getElementById("medicineLoadMoreBtn");
  const medicineShowLessBtn = document.getElementById("medicineShowLessBtn");
  const medicineEmptyState = document.getElementById("medicineEmptyState");
  const clearMedicineFiltersBtn = document.getElementById("clearMedicineFiltersBtn");

  // Modal Elements
  const plantModalBackdrop = document.getElementById("plantModalBackdrop");
  const modalCloseX = document.getElementById("modalCloseX");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalImage = document.getElementById("modalImage");
  const modalCategories = document.getElementById("modalCategories");
  const modalCommonName = document.getElementById("modalCommonName");
  const modalScientificName = document.getElementById("modalScientificName");
  const modalDetailLabel = document.getElementById("modalDetailLabel");
  const modalIndianName = document.getElementById("modalIndianName");
  const modalDescription = document.getElementById("modalDescription");
  const modalTraditionalUses = document.getElementById("modalTraditionalUses");
  const modalCulturalSignificance = document.getElementById("modalCulturalSignificance");
  const modalSafetyNote = document.getElementById("modalSafetyNote");
  const modalSafetyNoteText = document.getElementById("modalSafetyNoteText");

  // Identify Upload & PlantNet Elements
  const dropzone = document.getElementById("dropzone");
  const plantImageInput = document.getElementById("plantImageInput");
  const dropzonePlaceholder = document.getElementById("dropzonePlaceholder");
  const previewWrapper = document.getElementById("previewWrapper");
  const imagePreview = document.getElementById("imagePreview");
  const previewFilename = document.getElementById("previewFilename");
  const uploadError = document.getElementById("uploadError");
  const plantOrganSelect = document.getElementById("plantOrganSelect");
  const removeImageBtn = document.getElementById("removeImageBtn");
  const identifyPlantBtn = document.getElementById("identifyPlantBtn");
  const identifyStatusIdle = document.getElementById("identifyStatusIdle");
  const identifyStatusLoading = document.getElementById("identifyStatusLoading");
  const identifyStatusResult = document.getElementById("identifyStatusResult");
  const identifyResultTitle = document.getElementById("identifyResultTitle");
  const identifyResultMessage = document.getElementById("identifyResultMessage");
  const identifyResultDisclaimer = document.getElementById("identifyResultDisclaimer");
  const identifyResultsList = document.getElementById("identifyResultsList");

  // Footer year & dynamic archive stat strip
  const currentYearEl = document.getElementById("currentYear");
  if (currentYearEl) {
    currentYearEl.textContent = new Date().getFullYear();
  }
  if (statPlantsCount) {
    statPlantsCount.textContent = plants.length;
  }
  if (libraryTotalPlants) {
    libraryTotalPlants.textContent = plants.length;
  }
  if (statMedicinesCount && typeof medicines !== "undefined") {
    statMedicinesCount.textContent = medicines.length;
  }

  // Hide hero background image cleanly if missing so CSS gradient shows without broken icon
  if (heroBgImg) {
    heroBgImg.addEventListener("error", () => {
      heroBgImg.style.display = "none";
    });
  }

  /**
   * Builds an inline SVG data-URI placeholder containing a botanical leaf icon
   * and the entry's title on its custom fallback background color.
   * @param {string} title
   * @param {string} bgColor
   * @param {string} [subtitle]
   * @returns {string} Data URI for an <img src>
   */
  function createPlantPlaceholderSVG(
    title,
    bgColor = "#2d5a3d",
    subtitle = "Traditional Indian Medicinal Knowledge"
  ) {
    const safeName = String(title || "AyurVeda Entry")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    const safeSubtitle = String(subtitle)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="600" height="420" viewBox="0 0 600 420">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${bgColor}" />
            <stop offset="100%" stop-color="#1f422b" />
          </linearGradient>
        </defs>
        <rect width="600" height="420" fill="url(#g)" />
        <circle cx="300" cy="175" r="72" fill="rgba(250,246,236,0.14)" />
        <path d="M335 128c-40 0-68 26-68 68 28 0 58-20 68-68Z" fill="#faf6ec" opacity="0.92" />
        <path d="M262 204c16-20 34-36 58-52" stroke="${bgColor}" stroke-width="5" stroke-linecap="round" fill="none" />
        <text x="300" y="295" text-anchor="middle" fill="#faf6ec" font-family="Georgia, serif" font-size="28" font-weight="bold">${safeName}</text>
        <text x="300" y="330" text-anchor="middle" fill="rgba(250,246,236,0.78)" font-family="Arial, sans-serif" font-size="14">${safeSubtitle}</text>
      </svg>
    `.trim();

    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  /**
   * Attaches a resilient onerror handler so any broken image is replaced
   * with a custom botanical SVG placeholder once.
   * @param {HTMLImageElement} imgEl
   * @param {string} title
   * @param {string} fallbackColor
   * @param {string} [subtitle]
   */
  function attachImageFallback(imgEl, title, fallbackColor, subtitle) {
    imgEl.onerror = () => {
      imgEl.onerror = null;
      imgEl.src = createPlantPlaceholderSVG(title, fallbackColor, subtitle);
    };
  }

  /**
   * Updates Load More / Show Less pagination controls for a grid.
   * @param {HTMLElement} container
   * @param {HTMLButtonElement} loadMoreBtn
   * @param {HTMLButtonElement} showLessBtn
   * @param {number} filteredTotal
   * @param {number} visibleLimit
   */
  function updatePaginationUI(container, loadMoreBtn, showLessBtn, filteredTotal, visibleLimit) {
    if (!container || !loadMoreBtn || !showLessBtn) {
      return;
    }

    if (filteredTotal <= ITEMS_PER_PAGE) {
      container.classList.add("hidden");
      loadMoreBtn.classList.add("hidden");
      showLessBtn.classList.add("hidden");
      return;
    }

    container.classList.remove("hidden");
    const remaining = Math.max(0, filteredTotal - visibleLimit);

    if (remaining > 0) {
      loadMoreBtn.textContent = `Load More (${Math.min(ITEMS_PER_PAGE, remaining)} more)`;
      loadMoreBtn.classList.remove("hidden");
    } else {
      loadMoreBtn.classList.add("hidden");
    }

    showLessBtn.classList.toggle("hidden", visibleLimit <= ITEMS_PER_PAGE);
  }

  /**
   * Formats a clear result counter string reflecting pagination and total library size.
   * @param {number} shownCount
   * @param {number} filteredTotal
   * @param {number} libraryTotal
   * @param {string} categoryLabel
   * @param {string} queryText
   * @returns {string}
   */
  function formatResultCountText(shownCount, filteredTotal, libraryTotal, categoryLabel, queryText) {
    const trimmedQuery = queryText.trim();
    const searchSuffix = trimmedQuery ? ` matching "${trimmedQuery}"` : "";
    const totalSuffix = filteredTotal < libraryTotal ? ` (${libraryTotal} total)` : "";
    return `Showing ${shownCount} of ${filteredTotal} ${categoryLabel}${searchSuffix}${totalSuffix}`;
  }

  /**
   * Filters the global `plants` array by the active category and search query
   * (matching commonName, scientificName, or synonyms, case-insensitive).
   * @returns {Array} Matching plant objects
   */
  function getFilteredPlants() {
    const query = searchQuery.trim().toLowerCase();

    return plants.filter((plant) => {
      const matchesCategory =
        activeCategory === "All Plants" || plant.categories.includes(activeCategory);

      const matchesSynonyms =
        Array.isArray(plant.synonyms) &&
        plant.synonyms.some((syn) => syn.toLowerCase().includes(query));

      const matchesSearch =
        query === "" ||
        plant.commonName.toLowerCase().includes(query) ||
        plant.scientificName.toLowerCase().includes(query) ||
        matchesSynonyms;

      return matchesCategory && matchesSearch;
    });
  }

  /**
   * Renders the filtered plant cards (paginated by `visiblePlantLimit`) into the library
   * grid and updates the result counter, pagination controls, and empty state.
   */
  function renderPlants() {
    const filtered = getFilteredPlants();
    plantGrid.innerHTML = "";

    const total = plants.length;
    const filteredCount = filtered.length;
    const visiblePlants = filtered.slice(0, visiblePlantLimit);
    const shownCount = visiblePlants.length;
    const categoryLabel = activeCategory === "All Plants" ? "plants" : activeCategory.toLowerCase();

    resultsCount.textContent = formatResultCountText(
      shownCount,
      filteredCount,
      total,
      categoryLabel,
      searchQuery
    );

    if (filteredCount === 0) {
      emptyState.classList.remove("hidden");
      updatePaginationUI(plantPaginationControls, plantLoadMoreBtn, plantShowLessBtn, 0, visiblePlantLimit);
      return;
    }

    emptyState.classList.add("hidden");
    const fragment = document.createDocumentFragment();

    visiblePlants.forEach((plant) => {
      const card = document.createElement("article");
      card.className = "plant-card";

      const media = document.createElement("div");
      media.className = "plant-card-media";

      const img = document.createElement("img");
      img.className = "plant-card-img";
      img.src = plant.image;
      img.alt = `${plant.commonName} (${plant.scientificName}) medicinal plant`;
      img.loading = "lazy";
      attachImageFallback(img, plant.commonName, plant.fallbackColor);
      media.appendChild(img);

      const body = document.createElement("div");
      body.className = "plant-card-body";

      const badges = document.createElement("div");
      badges.className = "plant-card-badges";
      plant.categories.forEach((cat) => {
        const badge = document.createElement("span");
        badge.className = "category-badge";
        badge.textContent = cat;
        badges.appendChild(badge);
      });

      const title = document.createElement("h3");
      title.className = "plant-card-title";
      title.textContent = plant.commonName;

      const scientific = document.createElement("p");
      scientific.className = "plant-card-scientific";
      scientific.textContent = plant.scientificName;

      const desc = document.createElement("p");
      desc.className = "plant-card-desc";
      desc.textContent = plant.shortDescription;

      const detailsBtn = document.createElement("button");
      detailsBtn.type = "button";
      detailsBtn.className = "btn btn-primary plant-card-btn";
      detailsBtn.textContent = "View Details";
      detailsBtn.addEventListener("click", () => openPlantModal(plant));

      body.append(badges, title, scientific, desc, detailsBtn);
      card.append(media, body);
      fragment.appendChild(card);
    });

    plantGrid.appendChild(fragment);
    updatePaginationUI(
      plantPaginationControls,
      plantLoadMoreBtn,
      plantShowLessBtn,
      filteredCount,
      visiblePlantLimit
    );
  }

  /**
   * Synchronizes both the hero search input and library search input,
   * updates the clear-search button, and re-renders the plant grid.
   * @param {string} value
   */
  function updateSearchQuery(value) {
    searchQuery = value;
    visiblePlantLimit = ITEMS_PER_PAGE;
    if (heroSearchInput.value !== value) {
      heroSearchInput.value = value;
    }
    if (librarySearchInput.value !== value) {
      librarySearchInput.value = value;
    }

    if (value.trim().length > 0) {
      libraryClearSearchBtn.classList.remove("hidden");
    } else {
      libraryClearSearchBtn.classList.add("hidden");
    }

    renderPlants();
  }

  /**
   * Updates the active category filter chip and refreshes the library display.
   * @param {string} category
   */
  function setActiveCategory(category) {
    activeCategory = category;
    visiblePlantLimit = ITEMS_PER_PAGE;
    categoryFilterButtons.forEach((btn) => {
      const isActive = btn.dataset.category === category;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
    renderPlants();
  }

  /**
   * Resets both search inputs and resets category back to "All Plants".
   */
  function resetAllFilters() {
    searchQuery = "";
    visiblePlantLimit = ITEMS_PER_PAGE;
    heroSearchInput.value = "";
    librarySearchInput.value = "";
    libraryClearSearchBtn.classList.add("hidden");
    setActiveCategory("All Plants");
  }

  if (plantLoadMoreBtn) {
    plantLoadMoreBtn.addEventListener("click", () => {
      visiblePlantLimit += ITEMS_PER_PAGE;
      renderPlants();
    });
  }

  if (plantShowLessBtn) {
    plantShowLessBtn.addEventListener("click", () => {
      visiblePlantLimit = ITEMS_PER_PAGE;
      renderPlants();
      document.getElementById("explore").scrollIntoView({ behavior: "smooth" });
    });
  }

  // Search & Filter Event Listeners
  heroSearchInput.addEventListener("input", (event) => {
    updateSearchQuery(event.target.value);
  });

  heroSearchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    updateSearchQuery(heroSearchInput.value);
    document.getElementById("explore").scrollIntoView({ behavior: "smooth" });
  });

  librarySearchInput.addEventListener("input", (event) => {
    updateSearchQuery(event.target.value);
  });

  libraryClearSearchBtn.addEventListener("click", () => {
    updateSearchQuery("");
    librarySearchInput.focus();
  });

  categoryFilterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setActiveCategory(btn.dataset.category);
    });
  });

  clearFiltersBtn.addEventListener("click", () => {
    resetAllFilters();
    librarySearchInput.focus();
  });

  /* ========================
     TRADITIONAL MEDICINES LIBRARY
     ======================== */

  /**
   * Filters the global `medicines` array by selected type and search query
   * (matching name or indianName, case-insensitive).
   * @returns {Array} Matching traditional medicine entries
   */
  function getFilteredMedicines() {
    if (typeof medicines === "undefined") {
      return [];
    }
    const query = medicineSearchQuery.trim().toLowerCase();

    return medicines.filter((item) => {
      const matchesType =
        activeMedicineCategory === "All" || item.type === activeMedicineCategory;

      const matchesSearch =
        query === "" ||
        item.name.toLowerCase().includes(query) ||
        item.indianName.toLowerCase().includes(query);

      return matchesType && matchesSearch;
    });
  }

  /**
   * Renders the filtered traditional medicine cards (paginated by `visibleMedicineLimit`)
   * into the medicines grid and updates its result counter, pagination, and empty state.
   */
  function renderMedicines() {
    if (!medicineGrid || typeof medicines === "undefined") {
      return;
    }

    const filtered = getFilteredMedicines();
    medicineGrid.innerHTML = "";

    const total = medicines.length;
    const filteredCount = filtered.length;
    const visibleMedicines = filtered.slice(0, visibleMedicineLimit);
    const shownCount = visibleMedicines.length;
    const categoryLabel =
      activeMedicineCategory === "All" ? "entries" : activeMedicineCategory.toLowerCase();

    medicineResultsCount.textContent = formatResultCountText(
      shownCount,
      filteredCount,
      total,
      categoryLabel,
      medicineSearchQuery
    );

    if (filteredCount === 0) {
      medicineEmptyState.classList.remove("hidden");
      updatePaginationUI(
        medicinePaginationControls,
        medicineLoadMoreBtn,
        medicineShowLessBtn,
        0,
        visibleMedicineLimit
      );
      return;
    }

    medicineEmptyState.classList.add("hidden");
    const fragment = document.createDocumentFragment();

    visibleMedicines.forEach((item) => {
      const card = document.createElement("article");
      card.className = "plant-card";

      const media = document.createElement("div");
      media.className = "plant-card-media";

      const img = document.createElement("img");
      img.className = "plant-card-img";
      img.src = item.image;
      img.alt = `${item.name} (${item.indianName})`;
      img.loading = "lazy";
      attachImageFallback(img, item.name, item.fallbackColor, item.type);
      media.appendChild(img);

      const body = document.createElement("div");
      body.className = "plant-card-body";

      const badges = document.createElement("div");
      badges.className = "plant-card-badges";
      const badge = document.createElement("span");
      badge.className = "category-badge";
      badge.textContent = item.type;
      badges.appendChild(badge);

      const title = document.createElement("h3");
      title.className = "plant-card-title";
      title.textContent = item.name;

      const indian = document.createElement("p");
      indian.className = "plant-card-scientific";
      indian.textContent = item.indianName;

      const desc = document.createElement("p");
      desc.className = "plant-card-desc";
      desc.textContent = item.shortDescription;

      const detailsBtn = document.createElement("button");
      detailsBtn.type = "button";
      detailsBtn.className = "btn btn-primary plant-card-btn";
      detailsBtn.textContent = "View Details";
      detailsBtn.addEventListener("click", () => openMedicineModal(item));

      body.append(badges, title, indian, desc, detailsBtn);
      card.append(media, body);
      fragment.appendChild(card);
    });

    medicineGrid.appendChild(fragment);
    updatePaginationUI(
      medicinePaginationControls,
      medicineLoadMoreBtn,
      medicineShowLessBtn,
      filteredCount,
      visibleMedicineLimit
    );
  }

  /**
   * Updates the Traditional Medicines search text and refreshes the grid.
   * @param {string} value
   */
  function updateMedicineSearchQuery(value) {
    medicineSearchQuery = value;
    visibleMedicineLimit = ITEMS_PER_PAGE;
    if (medicineSearchInput.value !== value) {
      medicineSearchInput.value = value;
    }
    medicineClearSearchBtn.classList.toggle("hidden", value.trim().length === 0);
    renderMedicines();
  }

  /**
   * Sets the active Traditional Medicines category chip and refreshes cards.
   * @param {string} category
   */
  function setActiveMedicineCategory(category) {
    activeMedicineCategory = category;
    visibleMedicineLimit = ITEMS_PER_PAGE;
    medicineFilterButtons.forEach((btn) => {
      const isActive = btn.dataset.category === category;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
    renderMedicines();
  }

  /**
   * Resets Traditional Medicines search input and sets category back to "All".
   */
  function resetMedicineFilters() {
    medicineSearchQuery = "";
    visibleMedicineLimit = ITEMS_PER_PAGE;
    medicineSearchInput.value = "";
    medicineClearSearchBtn.classList.add("hidden");
    setActiveMedicineCategory("All");
  }

  if (medicineLoadMoreBtn) {
    medicineLoadMoreBtn.addEventListener("click", () => {
      visibleMedicineLimit += ITEMS_PER_PAGE;
      renderMedicines();
    });
  }

  if (medicineShowLessBtn) {
    medicineShowLessBtn.addEventListener("click", () => {
      visibleMedicineLimit = ITEMS_PER_PAGE;
      renderMedicines();
      document.getElementById("medicines").scrollIntoView({ behavior: "smooth" });
    });
  }

  if (medicineSearchInput) {
    medicineSearchInput.addEventListener("input", (event) => {
      updateMedicineSearchQuery(event.target.value);
    });
  }

  if (medicineClearSearchBtn) {
    medicineClearSearchBtn.addEventListener("click", () => {
      updateMedicineSearchQuery("");
      medicineSearchInput.focus();
    });
  }

  medicineFilterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setActiveMedicineCategory(btn.dataset.category);
    });
  });

  if (clearMedicineFiltersBtn) {
    clearMedicineFiltersBtn.addEventListener("click", () => {
      resetMedicineFilters();
      medicineSearchInput.focus();
    });
  }

  /* ========================
     PLANT & MEDICINE DETAILS MODAL
     ======================== */

  /**
   * Shared helper that populates and opens the details modal for either a plant
   * or a traditional medicine entry while locking body scroll.
   * @param {Object} config
   */
  function openDetailModal(config) {
    lastFocusedElement = document.activeElement;

    modalImage.src = config.image;
    modalImage.alt = config.imageAlt;
    attachImageFallback(modalImage, config.title, config.fallbackColor, config.fallbackSubtitle);

    modalCategories.innerHTML = "";
    config.badges.forEach((cat) => {
      const badge = document.createElement("span");
      badge.className = "category-badge";
      badge.textContent = cat;
      modalCategories.appendChild(badge);
    });

    modalCommonName.textContent = config.title;
    modalScientificName.textContent = config.subtitle;
    modalDetailLabel.textContent = config.detailLabel;
    modalIndianName.textContent = config.detailValue;
    modalDescription.textContent = config.description;

    modalTraditionalUses.innerHTML = "";
    config.traditionalUses.forEach((use) => {
      const li = document.createElement("li");
      li.textContent = use;
      modalTraditionalUses.appendChild(li);
    });

    modalCulturalSignificance.textContent = config.culturalSignificance;

    if (config.safetyNote) {
      modalSafetyNoteText.textContent = config.safetyNote;
      modalSafetyNote.classList.remove("hidden");
    } else {
      modalSafetyNoteText.textContent = "";
      modalSafetyNote.classList.add("hidden");
    }

    plantModalBackdrop.classList.remove("hidden");
    document.body.classList.add("modal-open");
    modalCloseX.focus();
  }

  /**
   * Opens the details modal for a medicinal plant.
   * @param {Object} plant
   */
  function openPlantModal(plant) {
    openDetailModal({
      image: plant.image,
      imageAlt: `${plant.commonName} (${plant.scientificName})`,
      title: plant.commonName,
      subtitle: plant.scientificName,
      fallbackColor: plant.fallbackColor,
      fallbackSubtitle: "Traditional Indian Medicinal Plant",
      badges: plant.categories,
      detailLabel: "Traditional Indian Name(s):",
      detailValue: plant.indianName,
      description: plant.description,
      traditionalUses: plant.traditionalUses,
      culturalSignificance: plant.culturalSignificance
    });
  }

  /**
   * Opens the details modal for a traditional medicine entry, adapting labels
   * to show Main Ingredients / Origin and any entry-specific safety note.
   * @param {Object} medicine
   */
  function openMedicineModal(medicine) {
    openDetailModal({
      image: medicine.image,
      imageAlt: `${medicine.name} (${medicine.indianName})`,
      title: medicine.name,
      subtitle: medicine.indianName,
      fallbackColor: medicine.fallbackColor,
      fallbackSubtitle: medicine.type,
      badges: [medicine.type],
      detailLabel: "Main Ingredients / Origin:",
      detailValue: medicine.origin,
      description: medicine.description,
      traditionalUses: medicine.traditionalUses,
      culturalSignificance: medicine.culturalSignificance,
      safetyNote: medicine.safetyNote || ""
    });
  }

  /**
   * Closes the Plant Details Modal and restores body scrolling and focus.
   */
  function closePlantModal() {
    if (plantModalBackdrop.classList.contains("hidden")) {
      return;
    }
    plantModalBackdrop.classList.add("hidden");
    document.body.classList.remove("modal-open");
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  modalCloseX.addEventListener("click", closePlantModal);
  modalCloseBtn.addEventListener("click", closePlantModal);

  plantModalBackdrop.addEventListener("click", (event) => {
    if (event.target === plantModalBackdrop) {
      closePlantModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !plantModalBackdrop.classList.contains("hidden")) {
      closePlantModal();
    }
  });

  /* ========================
     IDENTIFY PLANT (PLANTNET API)
     ======================== */

  /**
   * Normalizes a scientific name for library comparison by removing
   * parenthetical synonyms, author names, and extra whitespace.
   * @param {string} name
   * @returns {string} Lowercase normalized binomial/name
   */
  function normalizeScientificName(name) {
    if (!name) {
      return "";
    }
    const withoutParens = String(name).replace(/\([^)]*\)/g, " ").trim();
    const parts = withoutParens.split(/\s+/).filter(Boolean);
    // Keep genus + species (or genus + "x" + species) and strip author suffixes
    if (parts.length >= 2) {
      return `${parts[0]} ${parts[1]}`.toLowerCase();
    }
    return withoutParens.toLowerCase();
  }

  /**
   * Finds a matching plant in the AyurVeda `plants` array by comparing
   * scientificName, parenthetical synonyms, and the optional `synonyms` array
   * (ignoring author names and letter case).
   * @param {string} scientificName
   * @returns {Object|null} Matching plant object or null
   */
  function findLibraryMatch(scientificName) {
    const target = normalizeScientificName(scientificName);
    if (!target) {
      return null;
    }

    return (
      plants.find((plant) => {
        if (normalizeScientificName(plant.scientificName) === target) {
          return true;
        }
        // Also check parenthetical synonyms such as "(Aloe barbadensis miller)"
        const parenMatch = plant.scientificName.match(/\(([^)]+)\)/);
        if (parenMatch && normalizeScientificName(parenMatch[1]) === target) {
          return true;
        }
        // Check optional botanical synonyms array (e.g., Eclipta alba, Saraca indica)
        if (
          Array.isArray(plant.synonyms) &&
          plant.synonyms.some((syn) => normalizeScientificName(syn) === target)
        ) {
          return true;
        }
        return false;
      }) || null
    );
  }

  /**
   * Sets the visual state of the Identify Plant status panel.
   * @param {"idle"|"loading"|"result"} mode
   * @param {Object} [options]
   */
  function setIdentifyStatus(mode, options = {}) {
    identifyStatusIdle.classList.toggle("hidden", mode !== "idle");
    identifyStatusLoading.classList.toggle("hidden", mode !== "loading");
    identifyStatusResult.classList.toggle("hidden", mode !== "result");

    if (mode !== "result") {
      identifyResultMessage.textContent = "";
      identifyResultMessage.classList.remove("is-error");
      identifyResultDisclaimer.classList.add("hidden");
      identifyResultsList.innerHTML = "";
      identifyResultsList.classList.add("hidden");
      return;
    }

    const { title = "PlantNet Results", message = "", isError = false, results = null } = options;
    identifyResultTitle.textContent = title;
    identifyResultMessage.textContent = message;
    identifyResultMessage.classList.toggle("is-error", Boolean(isError));
    identifyResultMessage.classList.toggle("hidden", !message);

    if (Array.isArray(results) && results.length > 0) {
      identifyResultDisclaimer.classList.remove("hidden");
      renderPlantNetResults(results);
    } else {
      identifyResultDisclaimer.classList.add("hidden");
      identifyResultsList.innerHTML = "";
      identifyResultsList.classList.add("hidden");
    }
  }

  /**
   * Renders the top 3 PlantNet matches as cards and cross-checks the top result
   * against the AyurVeda plant library.
   * @param {Array} results
   */
  function renderPlantNetResults(results) {
    identifyResultsList.innerHTML = "";
    const topResults = results.slice(0, 3);
    const fragment = document.createDocumentFragment();

    topResults.forEach((item, index) => {
      const species = item.species || {};
      const sciName =
        species.scientificNameWithoutAuthor ||
        species.scientificName ||
        "Unknown species";
      const commonList = Array.isArray(species.commonNames) ? species.commonNames : [];
      const commonText =
        commonList.length > 0
          ? commonList.slice(0, 3).join(", ")
          : "No common name listed";
      const confidencePct = Math.max(0, Math.min(100, (item.score || 0) * 100));

      const card = document.createElement("div");
      card.className = `plantnet-result-card${index === 0 ? " is-top" : ""}`;

      const topRow = document.createElement("div");
      topRow.className = "plantnet-card-top";

      const rankBadge = document.createElement("span");
      rankBadge.className = "plantnet-rank";
      rankBadge.textContent = index === 0 ? "#1 Top Match" : `#${index + 1} Match`;

      const scoreEl = document.createElement("span");
      scoreEl.className = "plantnet-score";
      scoreEl.textContent = `${confidencePct.toFixed(1)}% confidence`;

      topRow.append(rankBadge, scoreEl);

      const sciEl = document.createElement("p");
      sciEl.className = "plantnet-scientific";
      sciEl.textContent = sciName;

      const commonEl = document.createElement("p");
      commonEl.className = "plantnet-common";
      commonEl.textContent = commonText;

      const barTrack = document.createElement("div");
      barTrack.className = "plantnet-bar-track";
      const barFill = document.createElement("div");
      barFill.className = "plantnet-bar-fill";
      barFill.style.width = `${confidencePct.toFixed(1)}%`;
      barTrack.appendChild(barFill);

      card.append(topRow, sciEl, commonEl, barTrack);

      // Cross-check the top match with AyurVeda's plants.js library
      if (index === 0) {
        const matchRow = document.createElement("div");
        matchRow.className = "plantnet-library-match";

        const matchedPlant = findLibraryMatch(sciName);
        if (matchedPlant) {
          const matchText = document.createElement("span");
          matchText.className = "plantnet-match-text";
          matchText.textContent = `Matched in AyurVeda Library: ${matchedPlant.commonName}`;

          const detailsBtn = document.createElement("button");
          detailsBtn.type = "button";
          detailsBtn.className = "btn btn-primary btn-sm";
          detailsBtn.textContent = "View Full Details";
          detailsBtn.addEventListener("click", () => openPlantModal(matchedPlant));

          matchRow.append(matchText, detailsBtn);
        } else {
          const unmatchText = document.createElement("span");
          unmatchText.className = "plantnet-unmatched-text";
          unmatchText.textContent = "Identified, but not yet in the AyurVeda library.";
          matchRow.appendChild(unmatchText);
        }

        card.appendChild(matchRow);
      }

      fragment.appendChild(card);
    });

    identifyResultsList.appendChild(fragment);
    identifyResultsList.classList.remove("hidden");
  }

  /**
   * Displays or clears an upload validation error message.
   * @param {string} message
   */
  function showUploadError(message) {
    if (!message) {
      uploadError.textContent = "";
      uploadError.classList.add("hidden");
      return;
    }
    uploadError.textContent = message;
    uploadError.classList.remove("hidden");
  }

  /**
   * Validates that the uploaded file is a JPG, JPEG, or PNG under 5 MB.
   * @param {File} file
   * @returns {{ valid: boolean, error?: string }}
   */
  function validateImageFile(file) {
    if (!file) {
      return { valid: false, error: "Please choose an image file." };
    }

    const allowedMimeTypes = ["image/jpeg", "image/png"];
    const allowedExtensionPattern = /\.(jpe?g|png)$/i;
    const isValidType =
      allowedMimeTypes.includes(file.type) || allowedExtensionPattern.test(file.name);

    if (!isValidType) {
      return {
        valid: false,
        error: "Invalid file type. Please upload only a JPG, JPEG, or PNG image."
      };
    }

    const maxBytes = 5 * 1024 * 1024; // 5 MB
    if (file.size > maxBytes) {
      return {
        valid: false,
        error: "File is too large. Please upload an image smaller than 5 MB."
      };
    }

    return { valid: true };
  }

  /**
   * Reads a validated image file locally via FileReader and displays its preview.
   * @param {File} file
   */
  function handleSelectedImage(file) {
    const check = validateImageFile(file);
    if (!check.valid) {
      resetUploadedImage();
      showUploadError(check.error);
      return;
    }

    showUploadError("");
    selectedImageFile = file;

    const reader = new FileReader();
    reader.onload = (event) => {
      imagePreview.src = event.target.result;
      imagePreview.alt = `Uploaded plant preview: ${file.name}`;
      previewFilename.textContent = `${file.name} (${(file.size / 1024).toFixed(1)} KB)`;

      dropzonePlaceholder.classList.add("hidden");
      previewWrapper.classList.remove("hidden");
      removeImageBtn.classList.remove("hidden");
      identifyPlantBtn.disabled = false;
      setIdentifyStatus("idle");
    };
    reader.readAsDataURL(file);
  }

  /**
   * Clears the uploaded image preview, resets the file input element,
   * and disables the Identify Plant button.
   */
  function resetUploadedImage() {
    selectedImageFile = null;
    plantImageInput.value = "";
    imagePreview.src = "";
    previewFilename.textContent = "";
    previewWrapper.classList.add("hidden");
    dropzonePlaceholder.classList.remove("hidden");
    removeImageBtn.classList.add("hidden");
    identifyPlantBtn.disabled = true;
    showUploadError("");
    setIdentifyStatus("idle");
  }

  /**
   * Resizes an image on an HTML5 canvas so its longest side is at most `maxSide`
   * pixels and exports it as a JPEG File (quality 0.85).
   *
   * @param {File} file - Original JPG/PNG image File
   * @param {number} [maxSide=1000]
   * @param {number} [quality=0.85]
   * @returns {Promise<File>} Resized JPEG File object
   */
  function resizeImageToJpeg(file, maxSide = 1000, quality = 0.85) {
    if (
      typeof document.createElement !== "function" ||
      typeof Image === "undefined" ||
      typeof URL === "undefined" ||
      typeof URL.createObjectURL !== "function"
    ) {
      return Promise.resolve(file);
    }

    return new Promise((resolve, reject) => {
      const objectUrl = URL.createObjectURL(file);
      const img = new Image();

      img.onload = () => {
        try {
          let { width, height } = img;
          const longestSide = Math.max(width, height);
          if (longestSide > maxSide) {
            const scale = maxSide / longestSide;
            width = Math.round(width * scale);
            height = Math.round(height * scale);
          }

          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");

          // Fill white behind transparent PNGs before JPEG encoding
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(img, 0, 0, width, height);

          canvas.toBlob(
            (blob) => {
              URL.revokeObjectURL(objectUrl);
              if (!blob) {
                reject(new Error("Could not encode resized JPEG image."));
                return;
              }
              const baseName = file.name.replace(/\.[^.]+$/, "") || "plant-photo";
              const resizedFile = new File([blob], `${baseName}.jpg`, {
                type: "image/jpeg",
                lastModified: Date.now()
              });
              resolve(resizedFile);
            },
            "image/jpeg",
            quality
          );
        } catch (err) {
          URL.revokeObjectURL(objectUrl);
          reject(err);
        }
      };

      img.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        reject(new Error("Could not load image for resizing."));
      };

      img.src = objectUrl;
    });
  }

  /**
   * Maps a non-OK PlantNet HTTP status code and API message to a clear user-facing error.
   * @param {number} status
   * @param {string} apiMessage
   * @returns {{ title: string, message: string }}
   */
  function formatPlantNetHttpError(status, apiMessage) {
    const detail = apiMessage ? ` — ${apiMessage}` : "";

    switch (status) {
      case 400:
        return {
          title: "Bad Request (HTTP 400)",
          message: `HTTP 400: Bad image or organ parameter${detail}. Please try another JPG/PNG photo.`
        };
      case 401:
        return {
          title: "Invalid API Key (HTTP 401)",
          message: `HTTP 401: Invalid API key${detail}. Please check PLANTNET_API_KEY in script.js.`
        };
      case 403:
        return {
          title: "Key Blocked or Origin Restricted (HTTP 403)",
          message: `HTTP 403: API key blocked or browser origin not allowed${detail}. In your PlantNet API account, allow this domain/origin (e.g. 127.0.0.1 / localhost) or enable browser access.`
        };
      case 404:
        return {
          title: "Plant Not Recognised (HTTP 404)",
          message: `HTTP 404: Plant not recognised${detail}. Please try a clearer, close-up photo of the leaf, flower, fruit, or bark.`
        };
      case 413:
      case 414:
        return {
          title: `File Too Large (HTTP ${status})`,
          message: `HTTP ${status}: File or request size too large${detail}. Please choose a smaller photo.`
        };
      case 429:
        return {
          title: "Quota Exceeded (HTTP 429)",
          message: `HTTP 429: PlantNet quota exceeded${detail}. Please wait and try again later.`
        };
      default:
        return {
          title: `PlantNet Error (HTTP ${status})`,
          message: `HTTP ${status}: Unexpected response from PlantNet${detail}.`
        };
    }
  }

  /**
   * Calls the PlantNet v2 Identification API using multipart FormData
   * (`images` + `organs`) after resizing the image to max 1000px JPEG.
   *
   * @param {File} file - Validated JPG/PNG image File uploaded by the user
   * @returns {Promise<{ connected: boolean, ok: boolean, title?: string, message?: string, results?: Array }>}
   */
  async function identifyPlantWithAI(file) {
    const apiKey = typeof PLANTNET_API_KEY === "string" ? PLANTNET_API_KEY.trim() : "";

    // Fallback to honest prototype message if API key is still a placeholder
    if (
      !apiKey ||
      apiKey === "YOUR_API_KEY_HERE" ||
      apiKey === "YOUR_PLANTNET_API_KEY"
    ) {
      return {
        connected: false,
        ok: true,
        title: "Prototype Response",
        message:
          "AI identification is not connected yet. This prototype is ready for future AI model integration."
      };
    }

    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      return {
        connected: true,
        ok: false,
        title: "Could Not Reach PlantNet",
        message:
          "Could not reach PlantNet: you appear to be offline. Please check your internet connection."
      };
    }

    const allowedOrgans = ["auto", "leaf", "flower", "fruit", "bark"];
    const selectedOrgan = plantOrganSelect ? plantOrganSelect.value : "auto";
    const organ = allowedOrgans.includes(selectedOrgan) ? selectedOrgan : "auto";

    let uploadFile = file;
    try {
      uploadFile = await resizeImageToJpeg(file, 1000, 0.85);
    } catch (resizeErr) {
      console.log("Image resize fallback to original file:", resizeErr);
      uploadFile = file;
    }

    const formData = new FormData();
    formData.append("images", uploadFile);
    formData.append("organs", organ);

    const endpoint = `https://my-api.plantnet.org/v2/identify/all?include-related-images=false&no-reject=false&lang=en&api-key=${encodeURIComponent(
      apiKey
    )}`;

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: formData
      });

      const rawText = await response.text();
      let parsedBody = null;
      try {
        parsedBody = rawText ? JSON.parse(rawText) : null;
      } catch {
        parsedBody = rawText;
      }

      console.log("PlantNet full response:", {
        status: response.status,
        ok: response.ok,
        body: parsedBody
      });

      if (!response.ok) {
        const apiMessage =
          parsedBody && typeof parsedBody === "object" && parsedBody.message
            ? parsedBody.message
            : typeof parsedBody === "string"
            ? parsedBody.slice(0, 160)
            : "";

        const formatted = formatPlantNetHttpError(response.status, apiMessage);
        return {
          connected: true,
          ok: false,
          title: formatted.title,
          message: formatted.message
        };
      }

      const results =
        parsedBody && Array.isArray(parsedBody.results) ? parsedBody.results : [];

      if (results.length === 0) {
        return {
          connected: true,
          ok: false,
          title: "Plant Not Recognised (HTTP 404)",
          message:
            "Plant not recognised from this image. Try selecting the specific plant organ or uploading a closer photo."
        };
      }

      return {
        connected: true,
        ok: true,
        title: "PlantNet Identification Results",
        results
      };
    } catch (err) {
      console.log("PlantNet fetch/CORS error:", err);
      return {
        connected: true,
        ok: false,
        title: "Could Not Reach PlantNet",
        message: `Could not reach PlantNet (${
          err && err.message ? err.message : "network or CORS failure"
        }). Check your internet connection or browser console for details.`
      };
    }
  }

  // Dropzone Click & Keyboard Accessibility
  dropzone.addEventListener("click", () => {
    plantImageInput.click();
  });

  dropzone.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      plantImageInput.click();
    }
  });

  plantImageInput.addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (file) {
      handleSelectedImage(file);
    }
  });

  // Drag & Drop handlers
  ["dragenter", "dragover"].forEach((eventName) => {
    dropzone.addEventListener(eventName, (event) => {
      event.preventDefault();
      event.stopPropagation();
      dropzone.classList.add("drag-over");
    });
  });

  ["dragleave", "drop"].forEach((eventName) => {
    dropzone.addEventListener(eventName, (event) => {
      event.preventDefault();
      event.stopPropagation();
      dropzone.classList.remove("drag-over");
    });
  });

  dropzone.addEventListener("drop", (event) => {
    const file = event.dataTransfer.files[0];
    if (file) {
      handleSelectedImage(file);
    }
  });

  removeImageBtn.addEventListener("click", resetUploadedImage);

  identifyPlantBtn.addEventListener("click", async () => {
    if (!selectedImageFile) {
      return;
    }

    identifyPlantBtn.disabled = true;
    removeImageBtn.disabled = true;
    if (plantOrganSelect) {
      plantOrganSelect.disabled = true;
    }
    setIdentifyStatus("loading");

    const response = await identifyPlantWithAI(selectedImageFile);

    setIdentifyStatus("result", {
      title: response.title,
      message: response.message || "",
      isError: !response.ok,
      results: response.results || null
    });

    identifyPlantBtn.disabled = false;
    removeImageBtn.disabled = false;
    if (plantOrganSelect) {
      plantOrganSelect.disabled = false;
    }
  });

  /* ========================
     NAVIGATION & SCROLLING
     ======================== */

  function closeMobileNav() {
    navMenu.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      closeMobileNav();
    });
  });

  // Highlight active navbar link based on scroll position
  const sections = document.querySelectorAll("main section[id]");
  function updateActiveNavOnScroll() {
    navbar.classList.toggle("scrolled", window.scrollY > 12);

    const scrollPosition = window.scrollY + 130;
    let currentId = "home";

    sections.forEach((sec) => {
      if (scrollPosition >= sec.offsetTop) {
        currentId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.section === currentId);
    });
  }

  window.addEventListener("scroll", updateActiveNavOnScroll, { passive: true });
  updateActiveNavOnScroll();

  // Initial render
  renderPlants();
  renderMedicines();
});
