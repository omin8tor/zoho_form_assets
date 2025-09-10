/* =========================================================================
   Zoho phone prefix (flags + dial code) with SEARCH
   - No changes to Zoho HTML
   - Works with your existing validation & submission
   - Flags from FlagCDN (SVG); no extra libraries needed
   - Keyboard nav: ↑/↓ to move, Enter to select, Esc to close
   ========================================================================= */
(function () {
  // ===== 1) Full ISO list (common countries + territories) =====
  const COUNTRIES = [
    {c:"AF",name:"Afghanistan",dial:"+93"},
    {c:"AL",name:"Albania",dial:"+355"},
    {c:"DZ",name:"Algeria",dial:"+213"},
    {c:"AS",name:"American Samoa",dial:"+1684"},
    {c:"AD",name:"Andorra",dial:"+376"},
    {c:"AO",name:"Angola",dial:"+244"},
    {c:"AI",name:"Anguilla",dial:"+1264"},
    {c:"AG",name:"Antigua and Barbuda",dial:"+1268"},
    {c:"AR",name:"Argentina",dial:"+54"},
    {c:"AM",name:"Armenia",dial:"+374"},
    {c:"AW",name:"Aruba",dial:"+297"},
    {c:"AU",name:"Australia",dial:"+61"},
    {c:"AT",name:"Austria",dial:"+43"},
    {c:"AZ",name:"Azerbaijan",dial:"+994"},
    {c:"BS",name:"Bahamas",dial:"+1242"},
    {c:"BH",name:"Bahrain",dial:"+973"},
    {c:"BD",name:"Bangladesh",dial:"+880"},
    {c:"BB",name:"Barbados",dial:"+1246"},
    {c:"BY",name:"Belarus",dial:"+375"},
    {c:"BE",name:"Belgium",dial:"+32"},
    {c:"BZ",name:"Belize",dial:"+501"},
    {c:"BJ",name:"Benin",dial:"+229"},
    {c:"BM",name:"Bermuda",dial:"+1441"},
    {c:"BT",name:"Bhutan",dial:"+975"},
    {c:"BO",name:"Bolivia",dial:"+591"},
    {c:"BA",name:"Bosnia and Herzegovina",dial:"+387"},
    {c:"BW",name:"Botswana",dial:"+267"},
    {c:"BR",name:"Brazil",dial:"+55"},
    {c:"IO",name:"British Indian Ocean Territory",dial:"+246"},
    {c:"VG",name:"British Virgin Islands",dial:"+1284"},
    {c:"BN",name:"Brunei",dial:"+673"},
    {c:"BG",name:"Bulgaria",dial:"+359"},
    {c:"BF",name:"Burkina Faso",dial:"+226"},
    {c:"BI",name:"Burundi",dial:"+257"},
    {c:"KH",name:"Cambodia",dial:"+855"},
    {c:"CM",name:"Cameroon",dial:"+237"},
    {c:"CA",name:"Canada",dial:"+1"},
    {c:"CV",name:"Cape Verde",dial:"+238"},
    {c:"KY",name:"Cayman Islands",dial:"+1345"},
    {c:"CF",name:"Central African Republic",dial:"+236"},
    {c:"TD",name:"Chad",dial:"+235"},
    {c:"CL",name:"Chile",dial:"+56"},
    {c:"CN",name:"China",dial:"+86"},
    {c:"CO",name:"Colombia",dial:"+57"},
    {c:"KM",name:"Comoros",dial:"+269"},
    {c:"CK",name:"Cook Islands",dial:"+682"},
    {c:"CR",name:"Costa Rica",dial:"+506"},
    {c:"HR",name:"Croatia",dial:"+385"},
    {c:"CU",name:"Cuba",dial:"+53"},
    {c:"CW",name:"Curaçao",dial:"+599"},
    {c:"CY",name:"Cyprus",dial:"+357"},
    {c:"CZ",name:"Czech Republic",dial:"+420"},
    {c:"CD",name:"DR Congo",dial:"+243"},
    {c:"DK",name:"Denmark",dial:"+45"},
    {c:"DJ",name:"Djibouti",dial:"+253"},
    {c:"DM",name:"Dominica",dial:"+1767"},
    {c:"DO",name:"Dominican Republic",dial:"+1"},
    {c:"EC",name:"Ecuador",dial:"+593"},
    {c:"EG",name:"Egypt",dial:"+20"},
    {c:"SV",name:"El Salvador",dial:"+503"},
    {c:"GQ",name:"Equatorial Guinea",dial:"+240"},
    {c:"ER",name:"Eritrea",dial:"+291"},
    {c:"EE",name:"Estonia",dial:"+372"},
    {c:"ET",name:"Ethiopia",dial:"+251"},
    {c:"FJ",name:"Fiji",dial:"+679"},
    {c:"FI",name:"Finland",dial:"+358"},
    {c:"FR",name:"France",dial:"+33"},
    {c:"GF",name:"French Guiana",dial:"+594"},
    {c:"PF",name:"French Polynesia",dial:"+689"},
    {c:"GA",name:"Gabon",dial:"+241"},
    {c:"GM",name:"Gambia",dial:"+220"},
    {c:"GE",name:"Georgia",dial:"+995"},
    {c:"DE",name:"Germany",dial:"+49"},
    {c:"GH",name:"Ghana",dial:"+233"},
    {c:"GI",name:"Gibraltar",dial:"+350"},
    {c:"GR",name:"Greece",dial:"+30"},
    {c:"GL",name:"Greenland",dial:"+299"},
    {c:"GD",name:"Grenada",dial:"+1473"},
    {c:"GP",name:"Guadeloupe",dial:"+590"},
    {c:"GU",name:"Guam",dial:"+1671"},
    {c:"GT",name:"Guatemala",dial:"+502"},
    {c:"GG",name:"Guernsey",dial:"+44"},
    {c:"GN",name:"Guinea",dial:"+224"},
    {c:"GW",name:"Guinea-Bissau",dial:"+245"},
    {c:"GY",name:"Guyana",dial:"+592"},
    {c:"HT",name:"Haiti",dial:"+509"},
    {c:"HN",name:"Honduras",dial:"+504"},
    {c:"HK",name:"Hong Kong",dial:"+852"},
    {c:"HU",name:"Hungary",dial:"+36"},
    {c:"IS",name:"Iceland",dial:"+354"},
    {c:"IN",name:"India",dial:"+91"},
    {c:"ID",name:"Indonesia",dial:"+62"},
    {c:"IR",name:"Iran",dial:"+98"},
    {c:"IQ",name:"Iraq",dial:"+964"},
    {c:"IE",name:"Ireland",dial:"+353"},
    {c:"IM",name:"Isle of Man",dial:"+44"},
    {c:"IL",name:"Israel",dial:"+972"},
    {c:"IT",name:"Italy",dial:"+39"},
    {c:"JM",name:"Jamaica",dial:"+1876"},
    {c:"JP",name:"Japan",dial:"+81"},
    {c:"JE",name:"Jersey",dial:"+44"},
    {c:"JO",name:"Jordan",dial:"+962"},
    {c:"KZ",name:"Kazakhstan",dial:"+7"},
    {c:"KE",name:"Kenya",dial:"+254"},
    {c:"KI",name:"Kiribati",dial:"+686"},
    {c:"XK",name:"Kosovo",dial:"+383"},
    {c:"KW",name:"Kuwait",dial:"+965"},
    {c:"KG",name:"Kyrgyzstan",dial:"+996"},
    {c:"LA",name:"Laos",dial:"+856"},
    {c:"LV",name:"Latvia",dial:"+371"},
    {c:"LB",name:"Lebanon",dial:"+961"},
    {c:"LS",name:"Lesotho",dial:"+266"},
    {c:"LR",name:"Liberia",dial:"+231"},
    {c:"LY",name:"Libya",dial:"+218"},
    {c:"LI",name:"Liechtenstein",dial:"+423"},
    {c:"LT",name:"Lithuania",dial:"+370"},
    {c:"LU",name:"Luxembourg",dial:"+352"},
    {c:"MO",name:"Macau",dial:"+853"},
    {c:"MK",name:"North Macedonia",dial:"+389"},
    {c:"MG",name:"Madagascar",dial:"+261"},
    {c:"MW",name:"Malawi",dial:"+265"},
    {c:"MY",name:"Malaysia",dial:"+60"},
    {c:"MV",name:"Maldives",dial:"+960"},
    {c:"ML",name:"Mali",dial:"+223"},
    {c:"MT",name:"Malta",dial:"+356"},
    {c:"MH",name:"Marshall Islands",dial:"+692"},
    {c:"MQ",name:"Martinique",dial:"+596"},
    {c:"MR",name:"Mauritania",dial:"+222"},
    {c:"MU",name:"Mauritius",dial:"+230"},
    {c:"YT",name:"Mayotte",dial:"+262"},
    {c:"MX",name:"Mexico",dial:"+52"},
    {c:"FM",name:"Micronesia",dial:"+691"},
    {c:"MD",name:"Moldova",dial:"+373"},
    {c:"MC",name:"Monaco",dial:"+377"},
    {c:"MN",name:"Mongolia",dial:"+976"},
    {c:"ME",name:"Montenegro",dial:"+382"},
    {c:"MS",name:"Montserrat",dial:"+1664"},
    {c:"MA",name:"Morocco",dial:"+212"},
    {c:"MZ",name:"Mozambique",dial:"+258"},
    {c:"MM",name:"Myanmar",dial:"+95"},
    {c:"NA",name:"Namibia",dial:"+264"},
    {c:"NR",name:"Nauru",dial:"+674"},
    {c:"NP",name:"Nepal",dial:"+977"},
    {c:"NL",name:"Netherlands",dial:"+31"},
    {c:"NC",name:"New Caledonia",dial:"+687"},
    {c:"NZ",name:"New Zealand",dial:"+64"},
    {c:"NI",name:"Nicaragua",dial:"+505"},
    {c:"NE",name:"Niger",dial:"+227"},
    {c:"NG",name:"Nigeria",dial:"+234"},
    {c:"NU",name:"Niue",dial:"+683"},
    {c:"KP",name:"North Korea",dial:"+850"},
    {c:"MP",name:"Northern Mariana Islands",dial:"+1670"},
    {c:"NO",name:"Norway",dial:"+47"},
    {c:"OM",name:"Oman",dial:"+968"},
    {c:"PK",name:"Pakistan",dial:"+92"},
    {c:"PW",name:"Palau",dial:"+680"},
    {c:"PS",name:"Palestine",dial:"+970"},
    {c:"PA",name:"Panama",dial:"+507"},
    {c:"PG",name:"Papua New Guinea",dial:"+675"},
    {c:"PY",name:"Paraguay",dial:"+595"},
    {c:"PE",name:"Peru",dial:"+51"},
    {c:"PH",name:"Philippines",dial:"+63"},
    {c:"PL",name:"Poland",dial:"+48"},
    {c:"PT",name:"Portugal",dial:"+351"},
    {c:"PR",name:"Puerto Rico",dial:"+1"},
    {c:"QA",name:"Qatar",dial:"+974"},
    {c:"RE",name:"Réunion",dial:"+262"},
    {c:"RO",name:"Romania",dial:"+40"},
    {c:"RU",name:"Russia",dial:"+7"},
    {c:"RW",name:"Rwanda",dial:"+250"},
    {c:"BL",name:"Saint Barthélemy",dial:"+590"},
    {c:"SH",name:"Saint Helena",dial:"+290"},
    {c:"KN",name:"Saint Kitts and Nevis",dial:"+1869"},
    {c:"LC",name:"Saint Lucia",dial:"+1758"},
    {c:"MF",name:"Saint Martin",dial:"+590"},
    {c:"PM",name:"Saint Pierre and Miquelon",dial:"+508"},
    {c:"VC",name:"Saint Vincent and the Grenadines",dial:"+1784"},
    {c:"WS",name:"Samoa",dial:"+685"},
    {c:"SM",name:"San Marino",dial:"+378"},
    {c:"ST",name:"Sao Tome and Principe",dial:"+239"},
    {c:"SA",name:"Saudi Arabia",dial:"+966"},
    {c:"SN",name:"Senegal",dial:"+221"},
    {c:"RS",name:"Serbia",dial:"+381"},
    {c:"SC",name:"Seychelles",dial:"+248"},
    {c:"SL",name:"Sierra Leone",dial:"+232"},
    {c:"SG",name:"Singapore",dial:"+65"},
    {c:"SX",name:"Sint Maarten",dial:"+1721"},
    {c:"SK",name:"Slovakia",dial:"+421"},
    {c:"SI",name:"Slovenia",dial:"+386"},
    {c:"SB",name:"Solomon Islands",dial:"+677"},
    {c:"SO",name:"Somalia",dial:"+252"},
    {c:"ZA",name:"South Africa",dial:"+27"},
    {c:"KR",name:"South Korea",dial:"+82"},
    {c:"SS",name:"South Sudan",dial:"+211"},
    {c:"ES",name:"Spain",dial:"+34"},
    {c:"LK",name:"Sri Lanka",dial:"+94"},
    {c:"SD",name:"Sudan",dial:"+249"},
    {c:"SR",name:"Suriname",dial:"+597"},
    {c:"SZ",name:"Eswatini",dial:"+268"},
    {c:"SE",name:"Sweden",dial:"+46"},
    {c:"CH",name:"Switzerland",dial:"+41"},
    {c:"SY",name:"Syria",dial:"+963"},
    {c:"TW",name:"Taiwan",dial:"+886"},
    {c:"TJ",name:"Tajikistan",dial:"+992"},
    {c:"TZ",name:"Tanzania",dial:"+255"},
    {c:"TH",name:"Thailand",dial:"+66"},
    {c:"TL",name:"Timor-Leste",dial:"+670"},
    {c:"TG",name:"Togo",dial:"+228"},
    {c:"TO",name:"Tonga",dial:"+676"},
    {c:"TT",name:"Trinidad and Tobago",dial:"+1868"},
    {c:"TN",name:"Tunisia",dial:"+216"},
    {c:"TR",name:"Turkey",dial:"+90"},
    {c:"TM",name:"Turkmenistan",dial:"+993"},
    {c:"TC",name:"Turks and Caicos Islands",dial:"+1649"},
    {c:"TV",name:"Tuvalu",dial:"+688"},
    {c:"UG",name:"Uganda",dial:"+256"},
    {c:"UA",name:"Ukraine",dial:"+380"},
    {c:"AE",name:"United Arab Emirates",dial:"+971"},
    {c:"GB",name:"United Kingdom",dial:"+44"},
    {c:"US",name:"United States",dial:"+1"},
    {c:"UY",name:"Uruguay",dial:"+598"},
    {c:"UZ",name:"Uzbekistan",dial:"+998"},
    {c:"VU",name:"Vanuatu",dial:"+678"},
    {c:"VA",name:"Vatican City",dial:"+39"},
    {c:"VE",name:"Venezuela",dial:"+58"},
    {c:"VN",name:"Vietnam",dial:"+84"},
    {c:"VI",name:"U.S. Virgin Islands",dial:"+1340"},
    {c:"YE",name:"Yemen",dial:"+967"},
    {c:"ZM",name:"Zambia",dial:"+260"},
    {c:"ZW",name:"Zimbabwe",dial:"+263"}
  ];

  // ===== 2) Utilities =====
  function flagSrc(iso2){ return `https://flagcdn.com/${(iso2||"").toLowerCase()}.svg`; }

  // Inject CSS (includes search UI + flag sizing)
  (function injectCSS(){
    const css = `
      input[valType="code"][phoneFormat="1"] + label{display:none!important}

      .cc-prefix{position:absolute;top:32%;left:10px;transform:translateY(-50%);
        display:inline-flex;align-items:center;gap:6px;padding:4px 8px;
        border-right:1px solid #d9d9d9;cursor:pointer;user-select:none;
        font-size:14px;line-height:1;background:transparent}
      .cc-prefix::after{content:"▾";margin-left:0;font-size:12px}

      input[valType="number"][phoneFormat="1"].cc-padded{padding-left:96px!important}
      .cc-visually-hidden{position:absolute!important;left:-9999px!important;width:1px!important;height:1px!important;opacity:0!important;pointer-events:none!important}

      .cc-menu{position:absolute;z-index:999999;min-width:280px;max-height:320px;overflow:hidden;
        background:#fff;border:1px solid #d9d9d9;border-radius:8px;box-shadow:0 10px 24px rgba(0,0,0,.16);display:none}
      .cc-menu.open{display:block}

      .cc-search{position:sticky;top:0;left:0;right:0;background:#fff;padding:8px;border-bottom:1px solid #eee;z-index:1}
      .cc-search input{width:100%;box-sizing:border-box;padding:8px 10px;border:1px solid #ddd;border-radius:6px;font-size:13px;outline:none}
      .cc-search input:focus{border-color:#999}

      .cc-list{max-height:270px;overflow:auto;padding:6px 0}

      .cc-item{display:flex;align-items:center;gap:10px;padding:8px 12px;cursor:pointer;font-size:14px}
      .cc-item:hover,.cc-item.active{background:#f5f5f5}

      .cc-flag{width:22px;text-align:center;display:inline-flex;align-items:center;justify-content:center}
      .cc-flagimg{height:13px!important;width:20px!important;object-fit:cover;display:inline-block;vertical-align:middle}

      .cc-name{flex:1}
      .cc-dial{font-weight:600}
    `;
    const tag = document.createElement('style');
    tag.appendChild(document.createTextNode(css));
    document.head.appendChild(tag);
  })();

  // Create the shared (body-ported) menu
  const menu = document.createElement('div');
  menu.className = 'cc-menu';

  let currentItems = [];
  let activeIndex = -1;
  let onPickRef = null;

  function makeItem(c, onPick){
    const el = document.createElement('div');
    el.className = 'cc-item';
    el.innerHTML = `
      <span class="cc-flag"><img class="cc-flagimg" alt="" src="${flagSrc(c.c)}"></span>
      <span class="cc-name">${c.name}</span>
      <span class="cc-dial">${c.dial}</span>`;
    el.addEventListener('click', ()=> onPick(c));
    return el;
  }

  function renderMenu(onPick){
    onPickRef = onPick;
    menu.innerHTML = '';

    // Search bar
    const searchWrap = document.createElement('div');
    searchWrap.className = 'cc-search';
    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = 'Search country or code…';
    searchWrap.appendChild(input);
    menu.appendChild(searchWrap);

    // Scrollable list
    const list = document.createElement('div');
    list.className = 'cc-list';
    menu.appendChild(list);

    function applyFilter(q){
      const query = (q||'').trim().toLowerCase();
      currentItems = COUNTRIES.filter(c => {
        if (!query) return true;
        return (
          c.name.toLowerCase().includes(query) ||
          c.c.toLowerCase().includes(query) ||
          c.dial.replace('+','').includes(query.replace('+',''))
        );
      });
      list.innerHTML = '';
      currentItems.forEach((c,i)=>{
        const node = makeItem(c, onPick);
        if (i===activeIndex) node.classList.add('active');
        list.appendChild(node);
      });
      if (activeIndex >= currentItems.length) activeIndex = currentItems.length - 1;
    }

    function moveActive(delta){
      if (!currentItems.length) return;
      activeIndex = (activeIndex + delta + currentItems.length) % currentItems.length;
      [...list.children].forEach((el,i)=> el.classList.toggle('active', i===activeIndex));
      const activeEl = list.children[activeIndex];
      if (activeEl) {
        const r = activeEl.getBoundingClientRect();
        const lr = list.getBoundingClientRect();
        if (r.top < lr.top) list.scrollTop += r.top - lr.top;
        if (r.bottom > lr.bottom) list.scrollTop += r.bottom - lr.bottom;
      }
    }

    input.addEventListener('input', ()=>{ activeIndex = -1; applyFilter(input.value); });
    input.addEventListener('keydown', (e)=>{
      if (e.key === 'ArrowDown') { e.preventDefault(); moveActive(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); moveActive(-1); }
      else if (e.key === 'Enter') {
        if (activeIndex >= 0 && currentItems[activeIndex]) {
          onPick(currentItems[activeIndex]);
          menu.classList.remove('open');
        }
      } else if (e.key === 'Escape') {
        menu.classList.remove('open');
      }
    });

    applyFilter('');
    setTimeout(()=> input.focus({preventScroll:true}), 0);
  }

  function positionMenu(anchor){
    const r = anchor.getBoundingClientRect();
    const y = window.scrollY || document.documentElement.scrollTop;
    const x = window.scrollX || document.documentElement.scrollLeft;
    const belowTop = r.bottom + 6 + y;
    const aboveTop = r.top - 6 - 280 + y; // list max height ~270 + padding
    const fitsBelow = (r.bottom + 6 + 300) < window.innerHeight;
    menu.style.left = (r.left + x) + 'px';
    menu.style.top  = (fitsBelow ? belowTop : aboveTop) + 'px';
    menu.style.minWidth = Math.max(280, r.width) + 'px';
  }

  // Close menu on outside click / scroll / resize
  document.addEventListener('click', (e)=>{
    if (!menu.contains(e.target) && !menu.__anchor?.contains(e.target)) menu.classList.remove('open');
  });
  window.addEventListener('scroll', ()=>{ if (menu.classList.contains('open') && menu.__anchor) positionMenu(menu.__anchor); }, true);
  window.addEventListener('resize', ()=>{ if (menu.classList.contains('open') && menu.__anchor) positionMenu(menu.__anchor); });

  function guessInitial(codeInput){
    const val = (codeInput.value || '').trim();
    if (/^\+\d{1,4}$/.test(val)) return val;
    const addr = document.querySelector('select[name="Address_Country"]');
    if (addr && addr.value && addr.value !== '-Select-') {
      const m = COUNTRIES.find(c => c.name === addr.value);
      if (m) return m.dial;
    }
    const cc = (navigator.language || '').split('-').pop();
    const loc = COUNTRIES.find(c => c.c === (cc||'').toUpperCase());
    return (loc && loc.dial) || '+27';
  }

  function enhancePair(codeInput, numberInput){
    const wrap = codeInput.closest('.zf-phwrapper') || numberInput.parentElement;
    if (!wrap || wrap.classList.contains('cc-done')) return;

    // Keep Zoho inputs intact
    codeInput.classList.add('cc-visually-hidden');
    numberInput.classList.add('cc-padded');
    wrap.style.position = 'relative';

    // Prefix overlay
    const prefix = document.createElement('div');
    prefix.className = 'cc-prefix';
    wrap.appendChild(prefix);

    const setDial = (c) => {
      codeInput.value = c.dial; // write into Zoho code input
      prefix.innerHTML = `<span class="cc-flag"><img class="cc-flagimg" alt="" src="${flagSrc(c.c)}"></span> <strong>${c.dial}</strong>`;
    };

    // Initial dial
    const initialDial = guessInitial(codeInput);
    const initial = COUNTRIES.find(k=>k.dial===initialDial) || COUNTRIES[0];
    setDial(initial);

    // Open dropdown
    prefix.addEventListener('click', (e)=>{
      e.stopPropagation();
      document.body.appendChild(menu);
      renderMenu((chosen)=>{ setDial(chosen); menu.classList.remove('open'); });
      menu.__anchor = prefix;
      positionMenu(prefix);
      menu.classList.add('open');
    });

    wrap.classList.add('cc-done');
  }

  function tryEnhanceAll(){
    const blocks = document.querySelectorAll('.zf-phwrapper');
    let changed = 0;
    blocks.forEach(wrap=>{
      const code   = wrap.querySelector('input[valType="code"][phoneFormat="1"]');
      const number = wrap.querySelector('input[valType="number"][phoneFormat="1"]');
      if (code && number) { enhancePair(code, number); changed++; }
    });
    return changed>0;
  }

  // Ready + late-loaded safety (Zoho sometimes injects fields later)
  const observer = new MutationObserver(()=>{ if (tryEnhanceAll()) observer.disconnect(); });
  (document.readyState === 'loading'
    ? document.addEventListener('DOMContentLoaded', boot)
    : boot());
  function boot(){ tryEnhanceAll() || observer.observe(document.body, {childList:true,subtree:true}); }
})();