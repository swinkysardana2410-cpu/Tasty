// ===== Tasty App =====

const API = 'https://www.themealdb.com/api/json/v1/1';

const LS = {
  SAVED: 'tasty.saved',
  GROCERY: 'tasty.grocery',
  DARK: 'tasty.dark',
};

const DIET_LABEL = { 'veg': 'Veg', 'non-veg': 'Non-Veg', 'vegan': 'Vegan' };

const PLACEHOLDERS = {
  recipe: "Try 'soup', 'pasta', 'pad thai', 'tiramisu'...",
  plan: "Try 'weekend brunch', 'weeknight dinners', 'lunch bowls'...",
  ingredient: "Try 'chicken', 'tomato', 'shrimp', 'mushroom'...",
  pantry: "e.g. chicken, rice, tomato (comma-separated)",
};

const CHIPS = {
  recipe: ['soup', 'pasta', 'salad', 'dessert', 'breakfast'],
  plan: ['weekend brunch', 'weeknight dinners', 'lunch bowls', 'kids breakfast', 'meal prep'],
  ingredient: ['chicken', 'tomato', 'cheese', 'shrimp', 'mushroom'],
  pantry: [],
};

const SUBS = {
  'butter': ['olive oil', 'coconut oil', 'ghee'],
  'buttermilk': ['1 cup milk + 1 tbsp lemon juice', 'plain yogurt thinned with milk'],
  'sour cream': ['Greek yogurt', 'crème fraîche'],
  'heavy cream': ['whole milk + 2 tbsp butter', 'coconut cream'],
  'egg': ['flax egg (1 tbsp flax + 3 tbsp water)', '¼ cup applesauce'],
  'milk': ['almond milk', 'oat milk', 'soy milk'],
  'flour': ['almond flour', 'whole-wheat flour', 'cornstarch (half, for thickening)'],
  'sugar': ['honey (¾ amount)', 'maple syrup (¾ amount)', 'coconut sugar'],
  'lemon juice': ['lime juice', 'white vinegar'],
  'breadcrumb': ['crushed crackers', 'rolled oats', 'panko'],
  'soy sauce': ['tamari', 'coconut aminos', 'Worcestershire'],
  'wine': ['broth + splash of vinegar', 'grape juice'],
  'onion': ['shallot', 'leek', 'green onion'],
  'garlic': ['garlic powder (⅛ tsp per clove)', 'shallot'],
  'parmesan': ['Grana Padano', 'Pecorino Romano'],
  'cream cheese': ['mascarpone', 'ricotta blended smooth'],
  'mayonnaise': ['Greek yogurt', 'sour cream'],
  'baking powder': ['¼ tsp baking soda + ½ tsp cream of tartar'],
  'honey': ['maple syrup', 'agave nectar'],
};

function detectAisle(ing) {
  const i = ing.toLowerCase();
  if (/chicken|beef|pork|bacon|turkey|sausage|ham|lamb|fish|salmon|tuna|shrimp|prawn|duck|veal/.test(i)) return 'Meat & Seafood';
  if (/milk|cream|cheese|butter|yogurt|yoghurt|egg\b/.test(i)) return 'Dairy & Eggs';
  if (/onion|garlic|tomato|potato|carrot|celery|pepper|spinach|kale|lettuce|cucumber|broccoli|lemon|lime|parsley|cilantro|basil|mint|avocado|apple|banana|berry|cabbage|zucchini|mushroom|ginger|chili|cauliflower|corn|pea\b|herb/.test(i)) return 'Produce';
  if (/flour|sugar|salt|oil|vinegar|rice|pasta|noodle|bean|lentil|oat|spice|cinnamon|paprika|cumin|turmeric|stock|broth|cocoa|chocolate|vanilla|yeast|bread|crumb|panko|honey|syrup|baking|soda/.test(i)) return 'Pantry';
  if (/wine|beer|juice|tea|coffee|cola|water/.test(i)) return 'Beverages';
  return 'Other';
}

// ===== State =====

const state = {
  view: 'search',
  currentDiet: 'all',
  saved: loadJSON(LS.SAVED) || [],
  grocery: loadJSON(LS.GROCERY) || [],
  servings: {},
  currentMeal: null,
  dark: localStorage.getItem(LS.DARK) === '1',
};

function loadJSON(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }
function saveJSON(k, v) { localStorage.setItem(k, JSON.stringify(v)); }

// ===== DOM =====
const form = document.getElementById('searchForm');
const input = document.getElementById('searchInput');
const typeSelect = document.getElementById('searchType');
const results = document.getElementById('results');
const suggestions = document.getElementById('suggestions');
const filterBar = document.getElementById('filterBar');
const hero = document.getElementById('hero');
const navTabs = document.getElementById('navTabs');
const savedCount = document.getElementById('savedCount');
const groceryCount = document.getElementById('groceryCount');
const themeToggle = document.getElementById('themeToggle');
const modal = document.getElementById('modal');
const modalContent = document.getElementById('modalContent');
const modalClose = document.getElementById('modalClose');
const cookmode = document.getElementById('cookmode');
const cookmodeTitle = document.getElementById('cookmodeTitle');
const cookmodeStepText = document.getElementById('cookmodeStepText');
const cookmodeStep = document.getElementById('cookmodeStep');
const cookmodeTotal = document.getElementById('cookmodeTotal');
const cookmodeTimer = document.getElementById('cookmodeTimer');
const cookmodePrev = document.getElementById('cookmodePrev');
const cookmodeNext = document.getElementById('cookmodeNext');
const cookmodeClose = document.getElementById('cookmodeClose');
const subpop = document.getElementById('subpop');

// ===== Tile index =====
const tileIndex = new Map();
Object.values(DATABASE).forEach(category => {
  Object.values(category).forEach(section => {
    section.tiles.forEach(tile => {
      const key = tile.name.toLowerCase();
      if (!tileIndex.has(key)) tileIndex.set(key, tile);
    });
  });
});

// ===== Helpers =====
function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#039;');
}

function debounce(fn, ms) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
}

function matchesDiet(tileDiet, filter) {
  if (filter === 'all') return true;
  if (filter === 'veg') return tileDiet === 'veg' || tileDiet === 'vegan';
  return tileDiet === filter;
}

function dietBadge(diet) {
  if (!diet) return '';
  const cls = diet === 'non-veg' ? 'nonveg' : diet;
  return `<span class="badge diet-${cls}">${escapeHtml(DIET_LABEL[diet] || diet)}</span>`;
}

function updateNavCounts() {
  savedCount.textContent = state.saved.length;
  groceryCount.textContent = state.grocery.length;
}

// ===== View switching =====

function setView(view) {
  state.view = view;
  navTabs.querySelectorAll('.nav-tab').forEach(t =>
    t.classList.toggle('active', t.dataset.view === view)
  );
  const isDiscover = view === 'search';
  hero.style.display = isDiscover ? '' : 'none';
  filterBar.style.display = isDiscover ? '' : 'none';
  if (view === 'saved') renderSavedView();
  else if (view === 'grocery') renderGroceryView();
  else renderSearchView();
}

// ===== Search (recipe/plan/ingredient/pantry) =====

function renderPlaceholder() {
  results.innerHTML = `
    <div class="placeholder">
      Start typing above to discover recipes, meal plans, and ingredient ideas.
    </div>`;
}

function renderNoResults(term, type) {
  results.innerHTML = `
    <div class="no-results">
      <h2>Hmm, no matches for "${escapeHtml(term)}"</h2>
      <p>Try another ${type === 'pantry' ? 'combination of ingredients' : type}.</p>
    </div>`;
}

function renderEmptyFilter(dietLabel) {
  results.innerHTML = `
    <div class="no-results">
      <h2>No ${escapeHtml(dietLabel)} options here</h2>
      <p>Try another diet filter or search for a different recipe.</p>
    </div>`;
}

function renderTile(t) {
  const ratingHtml = t.rating != null
    ? `<div class="tile-rating"><span class="star">★</span>${t.rating.toFixed(1)}</div>` : '';
  const timeBadge = t.time ? `<span class="badge time">⏱ ${escapeHtml(t.time)}</span>` : '';
  const diffBadge = t.difficulty
    ? `<span class="badge diff-${escapeHtml(t.difficulty)}">${escapeHtml(t.difficulty)}</span>` : '';
  return `
    <div class="recipe-tile" data-name="${escapeHtml(t.name)}">
      <div class="tile-image-wrap">
        <img src="${t.img}" alt="${escapeHtml(t.name)}" loading="lazy"
             onerror="this.style.background='#ffe3cc';this.alt='Image unavailable';" />
        ${ratingHtml}
      </div>
      <div class="tile-body">
        <h3>${escapeHtml(t.name)}</h3>
        <p class="desc">${escapeHtml(t.desc)}</p>
        <div class="tile-meta">${timeBadge}${diffBadge}${dietBadge(t.diet)}</div>
      </div>
    </div>`;
}

function renderResult(data) {
  const filtered = data.tiles.filter(t => matchesDiet(t.diet, state.currentDiet));
  if (!filtered.length) { renderEmptyFilter(DIET_LABEL[state.currentDiet] || state.currentDiet); return; }
  results.innerHTML = `
    <article class="result-card">
      <h2>${escapeHtml(data.title)}</h2>
      <p class="blurb">${data.blurb}</p>
      <div class="recipe-grid">${filtered.map(renderTile).join('')}</div>
    </article>`;
}

let latestQuery = 0;

function renderSearchView() {
  const term = input.value.trim();
  const type = typeSelect.value;
  if (!term) { renderPlaceholder(); return; }
  if (type === 'pantry') { doPantrySearch(term); return; }

  // Try curated DATABASE first for a rich blurb experience
  const bucket = DATABASE[type] || {};
  let match = bucket[term.toLowerCase()];
  if (!match) {
    const key = Object.keys(bucket).find(k =>
      k.includes(term.toLowerCase()) || term.toLowerCase().includes(k)
    );
    if (key) match = bucket[key];
  }
  if (match) { renderResult(match); return; }

  // Fall back to live API search for any recipe/ingredient the user types
  if (type === 'recipe') apiSearchRecipes(term);
  else if (type === 'ingredient') apiSearchByIngredient(term);
  else renderNoResults(term, type);
}

async function apiSearchRecipes(term) {
  const myQuery = ++latestQuery;
  results.innerHTML = `<div class="placeholder"><span class="spinner"></span> Searching for "${escapeHtml(term)}"…</div>`;
  try {
    const res = await fetch(`${API}/search.php?s=${encodeURIComponent(term)}`);
    const data = await res.json();
    if (myQuery !== latestQuery) return;
    const meals = data.meals || [];
    if (!meals.length) { renderNoResults(term, 'recipe'); return; }
    renderApiMeals(meals, `Recipes for "${term}"`, `We found <strong>${meals.length}</strong> recipe${meals.length!==1?'s':''} matching "<em>${escapeHtml(term)}</em>". Tap any to see the full recipe, video, and ingredients.`);
  } catch {
    if (myQuery !== latestQuery) return;
    renderNoResults(term, 'recipe');
  }
}

async function apiSearchByIngredient(term) {
  const myQuery = ++latestQuery;
  results.innerHTML = `<div class="placeholder"><span class="spinner"></span> Finding recipes with "${escapeHtml(term)}"…</div>`;
  try {
    const res = await fetch(`${API}/filter.php?i=${encodeURIComponent(term.replace(/\s+/g, '_'))}`);
    const data = await res.json();
    if (myQuery !== latestQuery) return;
    const meals = data.meals || [];
    if (!meals.length) { renderNoResults(term, 'ingredient'); return; }
    renderApiMeals(meals.slice(0, 24), `Cooking with ${term}`, `We found <strong>${meals.length}</strong> recipes that use <em>${escapeHtml(term)}</em>. Showing the top ${Math.min(24, meals.length)}.`);
  } catch {
    if (myQuery !== latestQuery) return;
    renderNoResults(term, 'ingredient');
  }
}

function renderApiMeals(meals, title, blurb) {
  const tiles = meals.map(m => {
    const desc = m.strCategory && m.strArea
      ? `${m.strArea} · ${m.strCategory}`
      : (m.strCategory || m.strArea || 'Tap to view recipe');
    return `
      <div class="recipe-tile" data-name="${escapeHtml(m.strMeal)}">
        <div class="tile-image-wrap">
          <img src="${m.strMealThumb}" alt="${escapeHtml(m.strMeal)}" loading="lazy" />
        </div>
        <div class="tile-body">
          <h3>${escapeHtml(m.strMeal)}</h3>
          <p class="desc">${escapeHtml(desc)}</p>
        </div>
      </div>`;
  }).join('');
  results.innerHTML = `
    <article class="result-card">
      <h2>${escapeHtml(title)}</h2>
      <p class="blurb">${blurb}</p>
      <div class="recipe-grid">${tiles}</div>
    </article>`;
}

async function doPantrySearch(termRaw) {
  const ingredients = termRaw.split(',').map(s => s.trim()).filter(Boolean);
  if (!ingredients.length) { renderPlaceholder(); return; }
  results.innerHTML = `<div class="placeholder"><span class="spinner"></span> Searching recipes with ${ingredients.length} ingredient${ingredients.length>1?'s':''}…</div>`;
  try {
    const lists = await Promise.all(ingredients.map(ing =>
      fetch(`${API}/filter.php?i=${encodeURIComponent(ing.replace(/\s+/g, '_'))}`)
        .then(r => r.json()).then(d => d.meals || []).catch(() => [])
    ));
    const counts = new Map();
    lists.forEach(list => list.forEach(m => {
      if (!counts.has(m.idMeal)) counts.set(m.idMeal, { meal: m, matches: 0 });
      counts.get(m.idMeal).matches++;
    }));
    const sorted = Array.from(counts.values())
      .sort((a, b) => b.matches - a.matches).slice(0, 18);
    if (!sorted.length) { renderNoResults(termRaw, 'pantry'); return; }

    const tiles = sorted.map(({ meal, matches }) => `
      <div class="recipe-tile" data-name="${escapeHtml(meal.strMeal)}">
        <div class="tile-image-wrap">
          <img src="${meal.strMealThumb}" alt="${escapeHtml(meal.strMeal)}" loading="lazy" />
          <div class="tile-rating match"><span class="star">●</span>${matches}/${ingredients.length}</div>
        </div>
        <div class="tile-body">
          <h3>${escapeHtml(meal.strMeal)}</h3>
          <p class="desc">Uses ${matches} of your ${ingredients.length} pantry ingredient${ingredients.length>1?'s':''}.</p>
        </div>
      </div>`).join('');

    results.innerHTML = `
      <article class="result-card">
        <h2>Pantry Matches</h2>
        <p class="blurb">Found <strong>${sorted.length}</strong> recipes using: <em>${ingredients.map(escapeHtml).join(', ')}</em>. Ranked by how much of your pantry they use.</p>
        <div class="recipe-grid">${tiles}</div>
      </article>`;
  } catch {
    results.innerHTML = `<div class="no-results"><h2>Something went wrong</h2><p>Try again in a moment.</p></div>`;
  }
}

// ===== Saved view =====

function renderSavedView() {
  if (!state.saved.length) {
    results.innerHTML = `
      <div class="no-results">
        <h2>Your saved recipes will live here</h2>
        <p>Tap the heart on any recipe to save it for later.</p>
      </div>`;
    return;
  }
  const tiles = state.saved.map(r => `
    <div class="recipe-tile" data-name="${escapeHtml(r.name)}">
      <div class="tile-image-wrap">
        <img src="${r.img || ''}" alt="${escapeHtml(r.name)}" loading="lazy"
             onerror="this.style.background='#ffe3cc';this.alt='';" />
        <button class="tile-unsave" data-unsave="${escapeHtml(r.name)}" aria-label="Remove">×</button>
      </div>
      <div class="tile-body">
        <h3>${escapeHtml(r.name)}</h3>
        <p class="desc">${escapeHtml(r.desc || 'Saved recipe.')}</p>
        <div class="tile-meta">
          ${r.time ? `<span class="badge time">⏱ ${escapeHtml(r.time)}</span>` : ''}
          ${r.difficulty ? `<span class="badge diff-${escapeHtml(r.difficulty)}">${escapeHtml(r.difficulty)}</span>` : ''}
          ${dietBadge(r.diet)}
        </div>
      </div>
    </div>`).join('');
  results.innerHTML = `
    <article class="result-card">
      <h2>Your Saved Recipes</h2>
      <p class="blurb">${state.saved.length} recipe${state.saved.length!==1?'s':''} bookmarked. Tap any to view, or × to remove.</p>
      <div class="recipe-grid">${tiles}</div>
    </article>`;
}

function toggleSaved(name) {
  const idx = state.saved.findIndex(r => r.name.toLowerCase() === name.toLowerCase());
  if (idx >= 0) { state.saved.splice(idx, 1); }
  else {
    const tile = tileIndex.get(name.toLowerCase());
    const entry = tile
      ? { name: tile.name, img: tile.img, desc: tile.desc, time: tile.time,
          difficulty: tile.difficulty, rating: tile.rating, diet: tile.diet }
      : { name, desc: 'Saved from search.' };
    if (!entry.img && state.currentMeal && state.currentMeal.strMealThumb) {
      entry.img = state.currentMeal.strMealThumb;
    }
    state.saved.push(entry);
  }
  saveJSON(LS.SAVED, state.saved);
  updateNavCounts();
}

function isSaved(name) {
  return state.saved.some(r => r.name.toLowerCase() === name.toLowerCase());
}

// ===== Grocery list =====

function addIngredientsToGrocery(recipeName, ingredients) {
  ingredients.forEach(({ ing, qty }) => {
    const existing = state.grocery.find(g => g.ing.toLowerCase() === ing.toLowerCase());
    if (existing) {
      if (qty && !existing.qty.includes(qty)) existing.qty = existing.qty ? `${existing.qty} + ${qty}` : qty;
      existing.fromRecipes = Array.from(new Set([...(existing.fromRecipes || []), recipeName]));
    } else {
      state.grocery.push({
        ing, qty: qty || '', checked: false,
        aisle: detectAisle(ing),
        fromRecipes: [recipeName],
      });
    }
  });
  saveJSON(LS.GROCERY, state.grocery);
  updateNavCounts();
}

function renderGroceryView() {
  if (!state.grocery.length) {
    results.innerHTML = `
      <div class="no-results">
        <h2>Your grocery list is empty</h2>
        <p>Open any recipe and tap "Add to Grocery" to build it.</p>
      </div>`;
    return;
  }
  const groups = {};
  state.grocery.forEach((item, i) => { (groups[item.aisle] ||= []).push({ item, index: i }); });
  const aisleOrder = ['Produce', 'Meat & Seafood', 'Dairy & Eggs', 'Pantry', 'Beverages', 'Other'];
  const ordered = aisleOrder.filter(a => groups[a]);
  Object.keys(groups).forEach(a => { if (!ordered.includes(a)) ordered.push(a); });
  const checkedCount = state.grocery.filter(g => g.checked).length;

  const sectionsHtml = ordered.map(aisle => {
    const items = groups[aisle].map(({ item, index }) => `
      <li class="grocery-item ${item.checked ? 'checked' : ''}">
        <label>
          <input type="checkbox" data-grocery-toggle="${index}" ${item.checked ? 'checked' : ''} />
          <span class="g-ing">${escapeHtml(item.ing)}</span>
          ${item.qty ? `<span class="g-qty">${escapeHtml(item.qty)}</span>` : ''}
        </label>
        <button class="g-remove" data-grocery-remove="${index}" aria-label="Remove">×</button>
      </li>`).join('');
    return `
      <div class="grocery-aisle">
        <h3>${escapeHtml(aisle)} <small>${groups[aisle].length}</small></h3>
        <ul class="grocery-list">${items}</ul>
      </div>`;
  }).join('');

  results.innerHTML = `
    <article class="result-card">
      <div class="grocery-header">
        <h2>Grocery List</h2>
        <div class="grocery-actions">
          ${checkedCount ? `<button class="btn-secondary btn-sm" id="clearChecked">Clear checked (${checkedCount})</button>` : ''}
          <button class="btn-danger btn-sm" id="clearAll">Clear all</button>
        </div>
      </div>
      <p class="blurb">${state.grocery.length} item${state.grocery.length!==1?'s':''} across ${ordered.length} section${ordered.length!==1?'s':''}, auto-grouped by aisle.</p>
      ${sectionsHtml}
    </article>`;
}

function toggleGroceryItem(idx) {
  if (!state.grocery[idx]) return;
  state.grocery[idx].checked = !state.grocery[idx].checked;
  saveJSON(LS.GROCERY, state.grocery);
}

function removeGroceryItem(idx) {
  state.grocery.splice(idx, 1);
  saveJSON(LS.GROCERY, state.grocery);
  updateNavCounts();
}

function clearGrocery() {
  if (!confirm('Clear the entire grocery list?')) return;
  state.grocery = [];
  saveJSON(LS.GROCERY, state.grocery);
  updateNavCounts();
  renderGroceryView();
}

function clearCheckedGrocery() {
  state.grocery = state.grocery.filter(g => !g.checked);
  saveJSON(LS.GROCERY, state.grocery);
  updateNavCounts();
  renderGroceryView();
}

// ===== Modal (recipe detail) =====

const detailCache = new Map();

function cleanRecipeName(name) {
  return name
    .replace(/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*\s*[—\-–:]\s*/i, '') // "Mon — " prefix
    .replace(/\s*\([^)]*\)\s*$/, '')                                    // trailing "(big batch)"
    .trim();
}

async function fetchRecipeDetail(name) {
  const key = name.toLowerCase();
  if (detailCache.has(key)) return detailCache.get(key);
  const cleaned = cleanRecipeName(name);
  try {
    const res = await fetch(`${API}/search.php?s=${encodeURIComponent(cleaned)}`);
    if (!res.ok) throw new Error();
    const data = await res.json();
    const meal = data.meals && data.meals[0];
    detailCache.set(key, meal || null);
    return meal || null;
  } catch { detailCache.set(key, null); return null; }
}

function toYouTubeEmbed(url) {
  if (!url) return null;
  const m = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{11})/);
  return m ? { id: m[1], src: `https://www.youtube-nocookie.com/embed/${m[1]}?rel=0&modestbranding=1` } : null;
}

function extractIngredients(meal) {
  const list = [];
  for (let i = 1; i <= 20; i++) {
    const ing = (meal[`strIngredient${i}`] || '').trim();
    const qty = (meal[`strMeasure${i}`] || '').trim();
    if (ing) list.push({ ing, qty });
  }
  return list;
}

function scaleMeasure(str, factor) {
  if (!str || factor === 1) return str;
  return str.replace(/(\d+\s\d+\/\d+|\d+\/\d+|\d+(?:\.\d+)?)/, (num) => {
    let n;
    if (num.includes(' ') && num.includes('/')) {
      const [w, frac] = num.split(' ');
      const [a, b] = frac.split('/').map(Number);
      n = Number(w) + a / b;
    } else if (num.includes('/')) {
      const [a, b] = num.split('/').map(Number);
      n = a / b;
    } else { n = parseFloat(num); }
    const scaled = n * factor;
    if (Math.abs(scaled - Math.round(scaled)) < 0.01) return String(Math.round(scaled));
    return scaled.toFixed(2).replace(/\.?0+$/, '');
  });
}

function findSub(ing) {
  const i = ing.toLowerCase();
  return Object.keys(SUBS).find(k => i.includes(k));
}

function renderModalShell(name, tile) {
  const key = name.toLowerCase();
  state.servings[key] = state.servings[key] || 4;
  const img = (tile && tile.img) || '';
  const timeBadge = tile && tile.time ? `<span class="badge time">⏱ ${escapeHtml(tile.time)}</span>` : '';
  const diffBadge = tile && tile.difficulty
    ? `<span class="badge diff-${escapeHtml(tile.difficulty)}">${escapeHtml(tile.difficulty)}</span>` : '';
  const diet = tile ? dietBadge(tile.diet) : '';
  const rating = tile && tile.rating != null
    ? `<span class="badge badge-rating">★ ${tile.rating.toFixed(1)}</span>` : '';
  const savedNow = isSaved(name);

  modalContent.innerHTML = `
    <div class="modal-hero">
      ${img ? `<img src="${escapeHtml(img)}" alt="${escapeHtml(name)}" onerror="this.style.display='none';" />` : ''}
      <button class="save-btn ${savedNow ? 'saved' : ''}" id="saveBtn" data-name="${escapeHtml(name)}" aria-label="Save">
        <span class="heart">${savedNow ? '♥' : '♡'}</span>
      </button>
      <div class="modal-hero-overlay">
        <h2>${escapeHtml(name)}</h2>
      </div>
    </div>
    <div class="modal-body">
      <div class="modal-meta">${timeBadge}${diffBadge}${diet}${rating}</div>
      <div id="modalDetail" class="modal-loading">
        <span class="spinner"></span> Gathering the recipe...
      </div>
    </div>`;
}

function renderModalDetail(meal, fallbackDesc, name) {
  const detail = document.getElementById('modalDetail');
  if (!detail) return;
  if (!meal) {
    detail.outerHTML = `
      <div class="modal-section">
        <h3>About this dish</h3>
        <p class="instructions">${escapeHtml(fallbackDesc || 'Full recipe details coming soon. Enjoy the inspiration!')}</p>
      </div>`;
    return;
  }
  state.currentMeal = meal;

  // Ensure hero image is populated — API-searched / blurb-clicked recipes
  // don't have a local tile, so inject the image from the fetched meal.
  const heroEl = document.querySelector('.modal-hero');
  if (heroEl && meal.strMealThumb) {
    const existingImg = heroEl.querySelector('img');
    if (existingImg) {
      if (!existingImg.getAttribute('src')) existingImg.src = meal.strMealThumb;
      existingImg.style.display = '';
    } else {
      const img = document.createElement('img');
      img.src = meal.strMealThumb;
      img.alt = name;
      img.onerror = function () { this.style.display = 'none'; };
      heroEl.insertBefore(img, heroEl.firstChild);
    }
  }

  const key = name.toLowerCase();
  const servings = state.servings[key] || 4;
  const factor = servings / 4;
  const ingredients = extractIngredients(meal);

  const ingHtml = ingredients.length
    ? `<ul class="ingredient-list">
         ${ingredients.map(x => {
           const hasSub = !!findSub(x.ing);
           return `<li class="ingredient${hasSub ? ' has-sub' : ''}" data-ing="${escapeHtml(x.ing)}">
             <span>${escapeHtml(x.ing)}${hasSub ? ' <span class="sub-hint" title="Tap for substitutes">⇄</span>' : ''}</span>
             ${x.qty ? `<span class="qty">${escapeHtml(scaleMeasure(x.qty, factor))}</span>` : ''}
           </li>`;
         }).join('')}
       </ul>`
    : '<p class="instructions">No ingredients listed.</p>';

  const instructions = (meal.strInstructions || '').trim() || 'Instructions coming soon.';
  const embed = toYouTubeEmbed(meal.strYoutube);
  const videoHtml = embed
    ? `<div class="modal-section">
         <h3>Watch it come together</h3>
         <div class="modal-video">
           <iframe src="${embed.src}" title="${escapeHtml(meal.strMeal || 'Recipe video')}"
                   loading="lazy" allowfullscreen
                   allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"></iframe>
         </div>
         <a class="video-fallback" href="https://www.youtube.com/watch?v=${embed.id}" target="_blank" rel="noopener">
           Video not loading? Open in a new tab &rarr;
         </a>
       </div>`
    : '';

  detail.outerHTML = `
    ${videoHtml}
    <div class="modal-section">
      <div class="section-head">
        <h3>Ingredients</h3>
        <button class="btn-secondary btn-sm" id="addGroceryBtn">+ Add to Grocery</button>
      </div>
      <div class="servings-ctrl">
        <button id="servingsDown" aria-label="Fewer servings">−</button>
        <span class="servings-num"><strong id="servingsVal">${servings}</strong> servings</span>
        <button id="servingsUp" aria-label="More servings">+</button>
        <span class="servings-hint">Scales measurements automatically</span>
      </div>
      ${ingHtml}
    </div>
    <div class="modal-section">
      <div class="section-head">
        <h3>How to make it</h3>
        <button class="btn-primary btn-sm" id="cookModeBtn">👨‍🍳 Cook Mode</button>
      </div>
      <p class="instructions">${escapeHtml(instructions)}</p>
    </div>`;
}

async function openRecipe(name) {
  const tile = tileIndex.get(name.toLowerCase()) || null;
  renderModalShell(name, tile);
  modal.hidden = false;
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  const meal = await fetchRecipeDetail(name);
  if (!modal.hidden) renderModalDetail(meal, tile && tile.desc, name);
}

function closeModal() {
  modal.hidden = true;
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  modalContent.innerHTML = '';
  state.currentMeal = null;
  hideSubs();
}

function bumpServings(delta) {
  if (!state.currentMeal) return;
  const name = state.currentMeal.strMeal;
  const key = name.toLowerCase();
  state.servings[key] = Math.max(1, Math.min(20, (state.servings[key] || 4) + delta));
  renderModalDetail(state.currentMeal, null, name);
}

// ===== Substitutions popover =====

function showSubs(ing, rect) {
  const key = findSub(ing);
  if (!key) return;
  const list = SUBS[key];
  subpop.innerHTML = `
    <div class="subpop-header">Substitutes for <strong>${escapeHtml(ing)}</strong></div>
    <ul>${list.map(x => `<li>${escapeHtml(x)}</li>`).join('')}</ul>`;
  subpop.hidden = false;
  const top = rect.bottom + 8;
  const left = Math.min(rect.left, window.innerWidth - 300);
  subpop.style.top = `${top}px`;
  subpop.style.left = `${Math.max(8, left)}px`;
}

function hideSubs() { subpop.hidden = true; }

// ===== Cook Mode =====

let cookSteps = [];
let cookIdx = 0;
let cookTimerId = null;
let cookTimerSec = 0;
let wakeLock = null;

function splitSteps(text) {
  let steps = text.split(/\r?\n\r?\n|\r?\n(?=\d+[\.\)]\s)|\r?\n+/).map(s => s.trim()).filter(Boolean);
  if (steps.length < 2) steps = text.split(/(?<=[.!?])\s+(?=[A-Z])/).map(s => s.trim()).filter(Boolean);
  if (steps.length > 1 && steps.every(s => s.length < 25)) steps = [text];
  return steps.length ? steps : [text];
}

function openCookMode() {
  if (!state.currentMeal) return;
  cookSteps = splitSteps(state.currentMeal.strInstructions || 'No steps available.');
  cookIdx = 0;
  cookmodeTitle.textContent = state.currentMeal.strMeal || 'Recipe';
  cookmodeTotal.textContent = cookSteps.length;
  renderCookStep();
  cookmode.hidden = false;
  document.body.classList.add('modal-open');
  tryWakeLock();
}

function renderCookStep() {
  cookmodeStep.textContent = cookIdx + 1;
  cookmodeStepText.textContent = cookSteps[cookIdx];
  cookmodePrev.disabled = cookIdx === 0;
  cookmodeNext.textContent = cookIdx === cookSteps.length - 1 ? 'Finish ✓' : 'Next →';

  const m = cookSteps[cookIdx].match(/(\d+)\s*(minutes?|mins?|hours?|hrs?|seconds?|secs?)\b/i);
  if (m) {
    const num = parseInt(m[1], 10);
    const unit = m[2].toLowerCase();
    let seconds = num;
    if (unit.startsWith('min')) seconds = num * 60;
    else if (unit.startsWith('hour') || unit.startsWith('hr')) seconds = num * 3600;
    cookmodeTimer.innerHTML = `
      <button id="startTimer" data-secs="${seconds}">⏱ Start ${num} ${m[2]} timer</button>
      <span id="timerDisplay"></span>`;
    document.getElementById('startTimer').addEventListener('click', startTimer, { once: true });
  } else {
    cookmodeTimer.innerHTML = '';
  }
}

function startTimer(e) {
  const secs = parseInt(e.currentTarget.dataset.secs, 10);
  cookTimerSec = secs;
  clearInterval(cookTimerId);
  const display = document.getElementById('timerDisplay');
  e.currentTarget.disabled = true;
  e.currentTarget.textContent = '⏱ Running...';
  cookTimerId = setInterval(() => {
    cookTimerSec--;
    const m = Math.floor(cookTimerSec / 60);
    const s = cookTimerSec % 60;
    display.textContent = ` ${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
    if (cookTimerSec <= 0) {
      clearInterval(cookTimerId);
      display.textContent = ' ⏰ Time!';
      display.classList.add('done');
      beep();
    }
  }, 1000);
}

function beep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    o.frequency.value = 880;
    g.gain.setValueAtTime(0.2, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
    o.start(); o.stop(ctx.currentTime + 0.8);
  } catch {}
}

function closeCookMode() {
  cookmode.hidden = true;
  document.body.classList.remove('modal-open');
  clearInterval(cookTimerId);
  releaseWakeLock();
}

async function tryWakeLock() {
  try { if ('wakeLock' in navigator) wakeLock = await navigator.wakeLock.request('screen'); } catch {}
}
function releaseWakeLock() { if (wakeLock) { wakeLock.release(); wakeLock = null; } }

// ===== Dark mode =====

function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.dark ? 'dark' : 'light');
  themeToggle.textContent = state.dark ? '☀️' : '🌙';
}
function toggleTheme() {
  state.dark = !state.dark;
  localStorage.setItem(LS.DARK, state.dark ? '1' : '0');
  applyTheme();
}

// ===== Event wiring =====

const liveSearch = debounce(() => { if (state.view === 'search') renderSearchView(); }, 200);

form.addEventListener('submit', (e) => { e.preventDefault(); if (state.view !== 'search') setView('search'); else renderSearchView(); });
input.addEventListener('input', liveSearch);

function updateSearchHints() {
  const type = typeSelect.value;
  input.placeholder = PLACEHOLDERS[type] || '';
  const chips = CHIPS[type] || [];
  if (!chips.length) {
    suggestions.innerHTML = `<span class="hint-text">${type === 'pantry' ? 'List what\'s in your fridge — separated by commas.' : ''}</span>`;
    return;
  }
  suggestions.innerHTML =
    '<span>Try:</span>' +
    chips.map(term => `<button type="button" data-term="${escapeHtml(term)}">${escapeHtml(term.replace(/\b\w/g, c => c.toUpperCase()))}</button>`).join('');
}

typeSelect.addEventListener('change', () => {
  input.value = '';
  updateSearchHints();
  if (state.view === 'search') renderSearchView();
});

suggestions.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-term]');
  if (!btn) return;
  input.value = btn.dataset.term;
  // Keep current search type — chips now match the selected dropdown option
  setView('search');
});

filterBar.addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;
  state.currentDiet = btn.dataset.diet;
  filterBar.querySelectorAll('.filter-btn').forEach(b =>
    b.classList.toggle('active', b === btn)
  );
  renderSearchView();
});

navTabs.addEventListener('click', (e) => {
  const btn = e.target.closest('.nav-tab');
  if (!btn) return;
  setView(btn.dataset.view);
});

themeToggle.addEventListener('click', toggleTheme);

results.addEventListener('click', (e) => {
  const gToggle = e.target.closest('[data-grocery-toggle]');
  if (gToggle) {
    toggleGroceryItem(parseInt(gToggle.dataset.groceryToggle, 10));
    e.target.closest('.grocery-item').classList.toggle('checked');
    return;
  }
  const gRemove = e.target.closest('[data-grocery-remove]');
  if (gRemove) { removeGroceryItem(parseInt(gRemove.dataset.groceryRemove, 10)); renderGroceryView(); return; }
  if (e.target.id === 'clearAll') { clearGrocery(); return; }
  if (e.target.id === 'clearChecked') { clearCheckedGrocery(); return; }

  const unsave = e.target.closest('[data-unsave]');
  if (unsave) { e.stopPropagation(); toggleSaved(unsave.dataset.unsave); renderSavedView(); return; }

  const tile = e.target.closest('.recipe-tile');
  if (tile && tile.dataset.name) { openRecipe(tile.dataset.name); return; }

  const hl = e.target.closest('.recipe-highlight');
  if (hl) openRecipe(hl.textContent.trim());
});

modalContent.addEventListener('click', (e) => {
  const saveBtn = e.target.closest('#saveBtn');
  if (saveBtn) {
    const name = saveBtn.dataset.name;
    toggleSaved(name);
    const now = isSaved(name);
    saveBtn.classList.toggle('saved', now);
    saveBtn.querySelector('.heart').textContent = now ? '♥' : '♡';
    return;
  }
  if (e.target.id === 'addGroceryBtn') {
    if (!state.currentMeal) return;
    const ings = extractIngredients(state.currentMeal);
    const name = state.currentMeal.strMeal;
    const factor = (state.servings[name.toLowerCase()] || 4) / 4;
    const scaled = ings.map(x => ({ ing: x.ing, qty: scaleMeasure(x.qty, factor) }));
    addIngredientsToGrocery(name, scaled);
    e.target.textContent = '✓ Added';
    e.target.disabled = true;
    setTimeout(() => { e.target.textContent = '+ Add to Grocery'; e.target.disabled = false; }, 1500);
    return;
  }
  if (e.target.id === 'servingsDown') { bumpServings(-1); return; }
  if (e.target.id === 'servingsUp') { bumpServings(1); return; }
  if (e.target.id === 'cookModeBtn') { openCookMode(); return; }

  const ingEl = e.target.closest('.ingredient.has-sub');
  if (ingEl) {
    const rect = ingEl.getBoundingClientRect();
    showSubs(ingEl.dataset.ing, rect);
    e.stopPropagation();
  }
});

document.addEventListener('click', (e) => {
  if (!subpop.hidden && !e.target.closest('#subpop') && !e.target.closest('.ingredient.has-sub')) hideSubs();
});

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => { if (e.target.dataset.close === '1') closeModal(); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (!cookmode.hidden) closeCookMode();
    else if (!modal.hidden) closeModal();
    else if (!subpop.hidden) hideSubs();
  }
});

cookmodePrev.addEventListener('click', () => { if (cookIdx > 0) { cookIdx--; renderCookStep(); } });
cookmodeNext.addEventListener('click', () => {
  if (cookIdx < cookSteps.length - 1) { cookIdx++; renderCookStep(); } else closeCookMode();
});
cookmodeClose.addEventListener('click', closeCookMode);

// ===== Init =====
updateNavCounts();
applyTheme();
updateSearchHints();
renderPlaceholder();
