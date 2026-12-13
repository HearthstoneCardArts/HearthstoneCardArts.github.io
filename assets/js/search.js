let cardsByLocale = {};
let currentLocale = 'enUS';
let currentSearch = '';

// locales with flags
const localeOptions = {
  deDE: { flag: '🇩🇪' },
  enUS: { flag: '🇺🇸' },
  esES: { flag: '🇪🇸' },
  esMX: { flag: '🇲🇽' },
  frFR: { flag: '🇫🇷' },
  itIT: { flag: '🇮🇹' },
  jaJP: { flag: '🇯🇵' },
  koKR: { flag: '🇰🇷' },
  plPL: { flag: '🇵🇱' },
  ptBR: { flag: '🇧🇷' },
  ruRU: { flag: '🇷🇺' },
  zhCN: { flag: '🇨🇳' },
  zhTW: { flag: '🇹🇼' }
};
const supportedLocales = Object.keys(localeOptions);

const setNames = {
  ALTERAC_VALLEY: 'Fractured in Alterac Valley',
  BATTLE_OF_THE_BANDS: 'Festival of Legends',
  BE: 'Reign of the Black Empire',
  BLACK_TEMPLE: 'Ashes of Outland',
  BOOMSDAY: 'The Boomsday Project',
  BRM: 'Blackrock Mountain',
  CATACLYSM: 'Cataclysm',
  CORE: 'Core',
  CORE_HIDDEN: 'Core',
  DALARAN: 'Rise of Shadows',
  DARKMOON_FAIRE: 'Madness at the Darkmoon Faire',
  DEMON_HUNTER_INITIATE: 'Demon Hunter Initiate',
  DRAGONS: 'Descent of Dragons',
  EMERALD_DREAM: 'Into the Emerald Dream',
  ESCAPEFROM_VIOLET_HOLD: 'Escape from Violet Hold',
  EVENT: 'Event',
  EXPERT1: 'Classic',
  GANGS: 'Mean Streets of Gadgetzan',
  GILNEAS: 'The Witchwood',
  GVG: 'Goblins vs Gnomes',
  HERO_SKINS: 'Hero Skins',
  ICECROWN: 'Knights of the Frozen Throne',
  ISLAND_VACATION: 'Perils in Paradise',
  KARA: 'One Night in Karazhan',
  LEGACY: 'Legacy',
  LOE: 'League of Explorers',
  LOOTAPALOOZA: 'Kobolds & Catacombs',
  NAXX: 'Curse of Naxxramas',
  OG: 'Whispers of the Old Gods',
  PATH_OF_ARTHAS: 'Path of Arthas',
  RETURN_OF_THE_LICH_KING: 'March of the Lich King',
  REVENDRETH: 'Murder at Castle Nathria',
  SCHOLOMANCE: 'Scholomance Academy',
  SPACE: 'The Great Dark Beyond',
  STORMWIND: 'United in Stormwind',
  TGT: 'The Grand Tournament',
  THE_BARRENS: 'Forged in the Barrens',
  THE_LOST_CITY: "The Lost City of Un'Goro",
  THE_SUNKEN_CITY: 'Voyage to the Sunken City',
  TIME_TRAVEL: 'Across the Timeways',
  TITANS: 'Titans',
  TROLL: "Rastakhan's Rumble",
  ULDUM: 'Saviors of Uldum',
  UNGORO: "Journey to Un'Goro",
  VANILLA: 'Vanilla',
  WHIZBANGS_WORKSHOP: "Whizbang's Workshop",
  WILD_WEST: 'Showdown in the Badlands',
  WONDERS: 'Twist',
  YEAR_OF_THE_DRAGON: "Galakrond's Awakening"
};

const setLogos = {
  ALTERAC_VALLEY: 'Fractured_in_Alterac_Valley_-_logo.png',
  BATTLE_OF_THE_BANDS: 'FOL_Logo.png',
  BE: 'BE_Logo.png',
  BLACK_TEMPLE: 'Ashes_of_Outland_logo.png',
  BOOMSDAY: 'The_Boomsday_Project_logo.png',
  BRM: 'Blackrock_Mountain_logo.png',
  CATACLYSM: 'CATA_Logo.png',
  CORE: 'Year_of_the_Scarab_-_SVG_logo.svg',
  CORE_HIDDEN: 'Year_of_the_Scarab_-_SVG_logo.svg',
  DALARAN: 'Rise_of_Shadows_logo.png',
  DARKMOON_FAIRE: 'Madness_at_the_Darkmoon_Faire_logo.png',
  DRAGONS: 'Descent_of_Dragons_logo.png',
  EMERALD_DREAM: 'TED_Logo.png',
  ESCAPEFROM_VIOLET_HOLD: 'JAIL_Logo.png',
  EXPERT1: 'Hearthstone_logo.png',
  GANGS: 'Mean_Streets_of_Gadgetzan_logo.png',
  GILNEAS: 'The_Witchwood_logo.png',
  GVG: 'Goblins_vs_Gnomes_logo.png',
  HERO_SKINS: 'Cosmetics_-_PNG_logo.png',
  ICECROWN: 'Knights_of_the_Frozen_Throne_logo.png',
  ISLAND_VACATION: 'VAC_Logo.png',
  KARA: 'One_Night_in_Karazhan_logo.png',
  LEGACY: 'Hall_of_Fame_-_SVG_logo.svg',
  LOE: 'The_League_of_Explorers_logo.png',
  LOOTAPALOOZA: 'Kobolds_and_Catacombs_logo.png',
  NAXX: 'Curse_of_Naxxramas_logo.png',
  OG: 'Whispers_of_the_Old_Gods_logo.png',
  RETURN_OF_THE_LICH_KING: 'MoLK_Logo.png',
  REVENDRETH: 'REV_Logo.png',
  SCHOLOMANCE: 'Scholomance_Academy_logo.png',
  SPACE: 'GDB_Logo.png',
  STORMWIND: 'United_in_Stormwind_logo.png',
  TGT: 'The_Grand_Tournament_logo.png',
  THE_BARRENS: 'Forged_in_the_Barrens_logo.png',
  THE_LOST_CITY: 'TLCOU_Logo.png',
  THE_SUNKEN_CITY: 'VSC_Logo.png',
  TIME_TRAVEL: 'ATT_Logo.png',
  TITANS: 'TTN_Logo.png',
  TROLL: "Rastakhan's_Rumble_logo.png",
  ULDUM: 'Saviors_of_Uldum_logo.png',
  UNGORO: "Journey_to_Un'Goro_logo.png",
  VANILLA: 'Hearthstone_logo.png',
  WHIZBANGS_WORKSHOP: 'TOY_Logo.png',
  WILD_WEST: 'WW_Logo.png',
  WONDERS: 'Caverns_of_Time_-_SVG_logo.svg',
  YEAR_OF_THE_DRAGON: "Descent_of_Dragons_Galakrond's_Awakening_logo2.png"
};

const localePlaceholder = {
  enUS: 'For example',
  deDE: 'Zum Beispiel',
  frFR: 'Par exemple',
  esES: 'Por ejemplo',
  esMX: 'Por ejemplo',
  itIT: 'Per esempio',
  ptBR: 'Por exemplo',
  ruRU: 'Например',
  zhCN: '例如',
  zhTW: '例如',
  jaJP: '例',
  koKR: '예를 들어',
  plPL: 'Na przykład'
};

const rarityMap = {
  '1': 'common',
  '2': 'common',
  '3': 'rare',
  '4': 'epic',
  '5': 'legendary',
  'FREE': 'free',
  'COMMON': 'common',
  'RARE': 'rare',
  'EPIC': 'epic',
  'LEGENDARY': 'legendary'
};

// remove accents, special chars, lowercase
function normalizeString(str) {
  return (str || '')
    .toLocaleLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, '');
}

function getRarityClass(rarity) {
  if (!rarity) return 'common';
  const rarityLower = String(rarity).toUpperCase();
  return rarityMap[rarityLower] || rarityMap[rarity] || 'common';
}

function updateQueryParams(q, locale) {
  const url = new URL(window.location.href);
  if (q) url.searchParams.set('q', q);
  else url.searchParams.delete('q');
  if (locale) url.searchParams.set('locale', locale);
  else url.searchParams.delete('locale');
  window.history.replaceState({}, '', url);
}

function getQueryParam(name) {
  return new URLSearchParams(window.location.search).get(name) || '';
}

async function fetchCardsData(locale = 'enUS') {
  try {
    const response = await fetch((`locales/${locale}/cards.collectible.json`));
    // if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    cardsByLocale[locale] = data;
    return data;
  }
  catch (error) {
    console.error(`Error fetching ${locale}:`, error);
    cardsByLocale[locale] = [];
    return [];
  }
}

async function fetchAllCardsData() {
  await Promise.all(supportedLocales.map(locale => fetchCardsData(locale)));
}

// random card name as placeholder
function setRandomPlaceholder() {
  const cards = cardsByLocale[currentLocale] || [];
  const input = document.getElementById('cardName');
  if (!input) return;
  if (!cards.length) {return;}

  const randomCard = cards[Math.floor(Math.random() * cards.length)];
  const label = localePlaceholder[currentLocale] || 'For example';
  input.placeholder = `${label}: ${randomCard.name}`;
}

// locale dropdown menu
function buildLocaleDropdown() {
  const dropdown = document.getElementById('localeDropdown');
  if (!dropdown) return;

  dropdown.innerHTML = '';

  Object.entries(localeOptions).forEach(([code, info]) => {
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'locale-item';
    item.textContent = info.flag;
    item.title = code;
    item.addEventListener('click', () => {
      currentLocale = code;
      const flag = document.getElementById('localeFlag');
      if (flag) flag.textContent = info.flag;
      dropdown.classList.remove('show');
      const input = document.getElementById('cardName');
      input.value = ''; // clear search field when new locale is set
      document.getElementById('cardSuggestions').innerHTML = '';
      setRandomPlaceholder();
      // Update URL with new locale
      updateQueryParams('', currentLocale);
      // Clear results
      hideArt();
      hideErrorMessage();
    });
    dropdown.appendChild(item);
  });
}

function toggleLocaleDropdown() {
  const dropdown = document.getElementById('localeDropdown');
  if (dropdown) dropdown.classList.toggle('show');
}
function closeLocaleDropdown() {
  const dropdown = document.getElementById('localeDropdown');
  if (dropdown) dropdown.classList.remove('show');
}

// art by exact name match
function findCardArt(cardName, locale = currentLocale) {
  const cardsData = cardsByLocale[locale] || [];
  const normalizedInput = normalizeString(cardName);
  const matches = [];

  for (const card of cardsData) {
    const cardNameStr = card.name || '';
    if (normalizeString(cardNameStr) === normalizedInput) {
      const artType = setNames[card.set] || card.set || 'Unknown set';
      // get artist name from card data, fallback to 'Unknown artist' if not available
      const artist = card.artist || 'Unknown artist';
      // get rarity
      const rarity = getRarityClass(card.rarity);
      // get rarity display name
      const rarityDisplay = rarity.charAt(0).toUpperCase() + rarity.slice(1);
      const englishCard = cardsByLocale.enUS.find(englishCard => englishCard.id === card.id);
      const fullArtName = (englishCard ? englishCard.name : cardNameStr).replace(/:/g, '-').replace(/ /g, '_');
      const fullArtFile = card.set === 'HERO_SKINS' || card.set === 'WONDERS' ? `${card.id}_art.jpg` : `${fullArtName}_full.jpg`;
      const fullArtUrl = `https://hearthstone.wiki.gg/images/${encodeURIComponent(fullArtFile)}?format=original`;
      const fallbackArtUrl = card.set === 'HERO_SKINS'
        ? `https://art.hearthstonejson.com/v1/orig/${card.id}.png`
        : `https://hearthstone.wiki.gg/images/${encodeURIComponent(fullArtName)}_full.jpg?format=original`;
      matches.push({
        previewUrl: fullArtUrl,
        fullUrl: fullArtUrl,
        fallbackArtUrl: fallbackArtUrl,
        setLogoUrl: setLogos[card.set] ? `https://hearthstone.wiki.gg/images/${encodeURIComponent(setLogos[card.set])}?format=original` : '',
        setLogoIsIcon: card.set === 'WONDERS' || card.set === 'HERO_SKINS' || card.set === 'CORE' || card.set === 'CORE_HIDDEN' || card.set === 'LEGACY',
        setTooltip: card.set === 'WONDERS' ? 'Twist' : artType,
        rarityIconUrl: `https://hearthstone.wiki.gg/images/${rarity === 'free' ? 'Common' : rarityDisplay}.png?format=original`,
        actualName: cardNameStr,
        artType: artType,
        artist: artist,
        rarity: rarity,
        rarityDisplay: rarityDisplay,
        locale: locale
      });
    }
  }
  return matches;
}

// suggestions
function findSimilarCards(cardName, locale = currentLocale) {
  const cardsData = cardsByLocale[locale] || [];
  const normalizedInput = normalizeString(cardName);
  const matches = [];

  for (const card of cardsData) {
    const cardNameStr = card.name || '';
    const normalizedCard = normalizeString(cardNameStr);
    if (normalizedCard.includes(normalizedInput) || normalizedInput.includes(normalizedCard)) {
      matches.push(cardNameStr);
      if (matches.length >= 5) break;
    }
  }

  return [...new Set(matches)];  // set to remove duplicates
}

// suggestions as user types
function suggestionMaker(query) {
  const datalist = document.getElementById('cardSuggestions');
  datalist.innerHTML = '';
  if (!query.trim()) return;

  const cardsData = cardsByLocale[currentLocale] || [];
  const normalizedInput = normalizeString(query);
  const seen = new Set();
  const matches = [];

  for (const card of cardsData) {
    const name = card.name || '';
    if (normalizeString(name).includes(normalizedInput) && !seen.has(name)) {
      seen.add(name);
      matches.push(name);
      if (matches.length >= 8) break;
    }
  }

  matches.forEach(name => {
    const option = document.createElement('option');
    option.value = name;
    datalist.appendChild(option);
  });
}

// error message with suggestions
function showErrorMessage(message, similarCards = []) {
  const errorDiv = document.getElementById('errorMessage');
  errorDiv.innerHTML = message;
  errorDiv.style.display = 'block';

  if (similarCards.length > 0) {
    const suggestionsDiv = document.createElement('div');
    suggestionsDiv.className = 'suggestions-list';
    suggestionsDiv.innerHTML = '<div style="margin-top: 10px; font-weight: 600;">Perhaps you meant:</div>';

    similarCards.forEach(cardName => {
      const link = document.createElement('a');
      link.href = '#';
      link.className = 'suggestion-link';
      link.textContent = cardName;
      link.onclick = function(e) {
        e.preventDefault();
        const input = document.getElementById('cardName');
        input.value = cardName;
        input.focus();
        document.getElementById('searchForm').dispatchEvent(new Event('submit'));
      };
      suggestionsDiv.appendChild(link);
    });

    errorDiv.appendChild(suggestionsDiv);
  }

  document.getElementById('artResult').classList.remove('show');
}

function hideErrorMessage() {
  const errorDiv = document.getElementById('errorMessage');
  errorDiv.innerHTML = '';
  errorDiv.style.display = 'none';
}

// displays card art
function showArt(artDataArray) {
  hideErrorMessage();
  const artResult = document.getElementById('artResult');
  artResult.innerHTML = '';
  artResult.classList.add('show');

  artDataArray.forEach(data => {
    const wrapper = document.createElement('div');
    wrapper.className = `art-wrapper rarity-${data.rarity}`;
    wrapper.innerHTML = `
      <img src="${data.previewUrl}" alt="Card Art" class="art-image">
      <div class="art-name">${data.actualName}</div>
      <div class="art-type" title="${data.setTooltip}">
        ${data.setLogoUrl ? `<img src="${data.setLogoUrl}" alt="${data.setTooltip}" class="art-set-image${data.setLogoIsIcon ? ' art-set-icon' : ''}">` : ''}
        <span>${data.artType}</span>
      </div>
      <div class="art-artist">${data.artist}</div>
      <div class="art-rarity rarity-${data.rarity}" title="${data.rarityDisplay}">
        ${data.rarityIconUrl ? `<img src="${data.rarityIconUrl}" alt="${data.rarityDisplay}" class="art-rarity-image">` : ''}
        <span>${data.rarityDisplay}</span>
      </div>
      <a href="${data.fullUrl}" target="_blank" rel="noopener" class="art-link">Open in new tab</a>
    `;
    artResult.appendChild(wrapper);
    const previewImage = wrapper.querySelector('.art-image');
    const useFallbackArt = () => {
      if (previewImage.src === data.fallbackArtUrl) return;
      previewImage.src = data.fallbackArtUrl;
      wrapper.querySelector('.art-link').href = data.fallbackArtUrl;
    };
    previewImage.addEventListener('error', useFallbackArt);
    if (previewImage.complete && previewImage.naturalWidth === 0) useFallbackArt();
    wrapper.querySelectorAll('.art-set-image, .art-rarity-image').forEach(image => {
      const showImage = () => image.parentElement.classList.add('has-image');
      image.addEventListener('load', showImage);
      image.addEventListener('error', () => image.remove());
      if (image.complete) {
        if (image.naturalWidth > 0) showImage();
        else image.remove();
      }
    });
  });
}
function hideArt() {
  document.getElementById('artResult').classList.remove('show');
}

function showLoading() {
  document.getElementById('loading').style.display = 'block';
  document.getElementById('searchBtn').disabled = true;
}
function hideLoading() {
  document.getElementById('loading').style.display = 'none';
  document.getElementById('searchBtn').disabled = false;
}

// initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', async function() {
  buildLocaleDropdown();
  const input = document.getElementById('cardName');
  const form = document.getElementById('searchForm');
  const localeButton = document.getElementById('localeButton');

  const initialQ = getQueryParam('q');
  const initialLocale = getQueryParam('locale');

  // Set locale from URL if present and valid
  if (initialLocale && supportedLocales.includes(initialLocale)) {
    currentLocale = initialLocale;
    const flag = document.getElementById('localeFlag');
    if (flag && localeOptions[initialLocale]) {
      flag.textContent = localeOptions[initialLocale].flag;
    }
  }

  if (initialQ) {
    currentSearch = initialQ;
    input.value = initialQ;
  }

  // toggle locale dropdown on button click
  if (localeButton) {
    localeButton.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      toggleLocaleDropdown();
    });
  }

  // close dropdown when clicking outside
  document.addEventListener('click', (e) => {
    const picker = document.querySelector('.locale-picker');
    if (picker && !picker.contains(e.target)) closeLocaleDropdown();
  });

  // make suggestions on input
  input.addEventListener('input', (e) => {
    suggestionMaker(e.target.value);
    currentSearch = e.target.value.trim();
    updateQueryParams(currentSearch, currentLocale);
  });

  // submit on change (datalist selection)
  input.addEventListener('change', () => {
    if (!input.value.trim()) return;
    form.requestSubmit();
    setTimeout(() => {
      document.getElementById('cardSuggestions').innerHTML = '';
    }, 0);
  });

  // form submission handling stuff
  form.addEventListener('submit', async function(e) {
    e.preventDefault();
    const cardName = input.value.trim();

    if (!cardName) {
      showErrorMessage('Please enter a card name.');
      return;
    }

    currentSearch = cardName;
    updateQueryParams(cardName, currentLocale);

    showLoading();
    hideArt();
    hideErrorMessage();

    if (!Object.keys(cardsByLocale).length) {
      await fetchAllCardsData();
      setRandomPlaceholder();
    }

    setTimeout(() => {
      const results = findCardArt(cardName, currentLocale);

      if (results.length > 0) {
        showArt(results);
      }
      else {
        const similarCards = findSimilarCards(cardName, currentLocale);
        if (similarCards.length > 0) {showErrorMessage(`"${cardName}" not found.`, similarCards);}
        else {showErrorMessage(`"${cardName}" doesn't exist.`);}
      }

      hideLoading();
    }, 200);
  });

  // initial data load + set placeholder
  await fetchAllCardsData();
  setRandomPlaceholder();

  if (initialQ) {
    form.requestSubmit();
  }
});