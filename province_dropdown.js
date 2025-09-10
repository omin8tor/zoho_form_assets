/* =========================================================================
   Dynamic Province/State selector (keeps your Country <select> as-is)
   - Watches select[name="Address_Country"]
   - If we have regions for that country, swap Address_Region to a <select>
   - Else keep/restore Address_Region as a free-text <input>
   - Includes alias matching for label variants in your HTML
   ========================================================================= */
(function () {
  // -------- ALIASES (map your HTML labels to canonical keys) --------
  const ALIASES = {
    "Swaziland": "Eswatini",
    "Reunion": "Réunion",
    "Cote D'Ivoire": "Côte d'Ivoire",
    "Cote D&#x27;Ivoire": "Côte d'Ivoire",
    "Ivory Coast": "Côte d'Ivoire",
    "Macedonia": "North Macedonia",
    "Holy See (Vatican City)": "Vatican City",
    "Holy See (Vatican City)": "Vatican City",
    "Saint Barthélemy": "Saint Barthélemy",
    "Saint Barth&Atilde;&copy;lemy": "Saint Barthélemy",
    "Korea, South": "South Korea",
    "Korea, North": "North Korea",
    "United States of America": "United States",
    "UK": "United Kingdom",
    "UAE": "United Arab Emirates"
  };

  // -------- REGION MAP (add more as you need) --------
  const REGION_MAP = {
    /* Southern Africa & close markets */
    "South Africa": [
      "Eastern Cape","Free State","Gauteng","KwaZulu-Natal","Limpopo",
      "Mpumalanga","North West","Northern Cape","Western Cape"
    ],
    "Namibia": [
      "Erongo","Hardap","//Karas","Kavango East","Kavango West","Khomas","Kunene",
      "Ohangwena","Omaheke","Omusati","Oshana","Oshikoto","Otjozondjupa","Zambezi"
    ],
    "Botswana": [
      "Central","Ghanzi","Kgalagadi","Kgatleng","Kweneng","North-East","North-West",
      "South-East","Southern","Chobe","Francistown","Gaborone","Jwaneng","Lobatse",
      "Selibe Phikwe","Sowa Town"
    ],
    "Eswatini": ["Hhohho","Lubombo","Manzini","Shiselweni"],
    "Lesotho": [
      "Berea","Butha-Buthe","Leribe","Mafeteng","Maseru","Mohale's Hoek",
      "Mokhotlong","Qacha's Nek","Quthing","Thaba-Tseka"
    ],
    "Zimbabwe": [
      "Bulawayo","Harare","Manicaland","Mashonaland Central","Mashonaland East",
      "Mashonaland West","Masvingo","Matabeleland North","Matabeleland South","Midlands"
    ],
    "Zambia": [
      "Central","Copperbelt","Eastern","Luapula","Lusaka",
      "Muchinga","Northern","North-Western","Southern","Western"
    ],
    "Mozambique": [
      "Cabo Delgado","Gaza","Inhambane","Manica","Maputo","Maputo City","Nampula",
      "Niassa","Sofala","Tete","Zambezia"
    ],
    "Angola": [
      "Bengo","Benguela","Bie","Cabinda","Cuando Cubango","Cuanza Norte","Cuanza Sul",
      "Cunene","Huambo","Huila","Luanda","Lunda Norte","Lunda Sul","Malanje",
      "Moxico","Namibe","Uige","Zaire"
    ],
    "Nigeria": [
      "Abia","Adamawa","Akwa Ibom","Anambra","Bauchi","Bayelsa","Benue","Borno",
      "Cross River","Delta","Ebonyi","Edo","Ekiti","Enugu","Gombe","Imo","Jigawa",
      "Kaduna","Kano","Katsina","Kebbi","Kogi","Kwara","Lagos","Nasarawa",
      "Niger","Ogun","Ondo","Osun","Oyo","Plateau","Rivers","Sokoto",
      "Taraba","Yobe","Zamfara","FCT (Abuja)"
    ],
    "Ghana": [
      "Ahafo","Ashanti","Bono","Bono East","Central","Eastern","Greater Accra",
      "Northern","North East","Oti","Savannah","Upper East","Upper West",
      "Volta","Western","Western North"
    ],
    "Kenya": [
      "Baringo","Bomet","Bungoma","Busia","Elgeyo-Marakwet","Embu","Garissa","Homa Bay","Isiolo",
      "Kajiado","Kakamega","Kericho","Kiambu","Kilifi","Kirinyaga","Kisii","Kisumu","Kitui",
      "Kwale","Laikipia","Lamu","Machakos","Makueni","Mandera","Marsabit","Meru","Migori",
      "Mombasa","Murang'a","Nairobi City","Nakuru","Nandi","Narok","Nyamira","Nyandarua",
      "Nyeri","Samburu","Siaya","Taita-Taveta","Tana River","Tharaka-Nithi","Trans Nzoia",
      "Turkana","Uasin Gishu","Vihiga","Wajir","West Pokot"
    ],
    "Tanzania": [
      "Arusha","Dar es Salaam","Dodoma","Geita","Iringa","Kagera","Katavi","Kigoma","Kilimanjaro",
      "Lindi","Manyara","Mara","Mbeya","Morogoro","Mtwara","Mwanza","Njombe","Pwani",
      "Rukwa","Ruvuma","Shinyanga","Simiyu","Singida","Songwe","Tabora","Tanga"
    ],
    "Uganda": ["Central","Eastern","Northern","Western"],
    "Rwanda": ["Eastern","Kigali","Northern","Southern","Western"],

    /* Middle East */
    "United Arab Emirates": ["Abu Dhabi","Ajman","Dubai","Fujairah","Ras Al Khaimah","Sharjah","Umm Al Quwain"],
    "Saudi Arabia": [
      "Riyadh","Makkah","Madinah","Qassim","Eastern Province","Asir","Tabuk","Hail",
      "Northern Borders","Jazan","Najran","Al Bahah","Al Jawf"
    ],
    "Qatar": ["Al Daayen","Al Khor","Al Rayyan","Al Shahaniya","Al Wakrah","Doha","Madinat ash Shamal","Umm Salal"],
    "Oman": [
      "Ad Dakhiliyah","Ad Dhahirah","Al Buraimi","Al Wusta","Ash Sharqiyah North","Ash Sharqiyah South",
      "Dhofar","Musandam","Muscat","North Al Batinah","South Al Batinah"
    ],
    "Kuwait": ["Al Asimah","Al Ahmadi","Al Farwaniyah","Al Jahra","Hawalli","Mubarak Al-Kabeer"],
    "Israel": ["Central","Haifa","Jerusalem","Northern","Southern","Tel Aviv"],

    /* Europe (popular) */
    "United Kingdom": ["England","Northern Ireland","Scotland","Wales"],
    "Ireland": [
      "Carlow","Cavan","Clare","Cork","Donegal","Dublin","Galway","Kerry","Kildare","Kilkenny",
      "Laois","Leitrim","Limerick","Longford","Louth","Mayo","Meath","Monaghan","Offaly",
      "Roscommon","Sligo","Tipperary","Waterford","Westmeath","Wexford","Wicklow"
    ],
    "Germany": [
      "Baden-Württemberg","Bavaria","Berlin","Brandenburg","Bremen","Hamburg","Hesse",
      "Lower Saxony","Mecklenburg-Vorpommern","North Rhine-Westphalia","Rhineland-Palatinate",
      "Saarland","Saxony","Saxony-Anhalt","Schleswig-Holstein","Thuringia"
    ],
    "France": [
      "Auvergne-Rhône-Alpes","Bourgogne-Franche-Comté","Bretagne","Centre-Val de Loire","Corse",
      "Grand Est","Hauts-de-France","Île-de-France","Normandie","Nouvelle-Aquitaine",
      "Occitanie","Pays de la Loire","Provence-Alpes-Côte d'Azur",
      "Guadeloupe","Martinique","Guyane","La Réunion","Mayotte"
    ],
    "Spain": [
      "Andalusia","Aragon","Asturias","Balearic Islands","Basque Country","Canary Islands",
      "Cantabria","Castile and León","Castilla-La Mancha","Catalonia","Extremadura","Galicia",
      "La Rioja","Madrid","Murcia","Navarre","Valencian Community","Ceuta","Melilla"
    ],
    "Italy": [
      "Abruzzo","Aosta Valley","Apulia","Basilicata","Calabria","Campania","Emilia-Romagna",
      "Friuli Venezia Giulia","Lazio","Liguria","Lombardy","Marche","Molise","Piedmont",
      "Sardinia","Sicily","Trentino-Alto Adige/Südtirol","Tuscany","Umbria","Veneto"
    ],
    "Portugal": [
      "Aveiro","Beja","Braga","Bragança","Castelo Branco","Coimbra","Évora","Faro","Guarda","Leiria",
      "Lisboa","Portalegre","Porto","Santarém","Setúbal","Viana do Castelo","Vila Real","Viseu",
      "Azores","Madeira"
    ],
    "Netherlands": [
      "Drenthe","Flevoland","Friesland","Gelderland","Groningen","Limburg","North Brabant",
      "North Holland","Overijssel","South Holland","Utrecht","Zeeland"
    ],
    "Belgium": [
      "Antwerp","East Flanders","Flemish Brabant","Limburg","West Flanders",
      "Hainaut","Liège","Luxembourg","Namur","Walloon Brabant","Brussels-Capital Region"
    ],
    "Switzerland": [
      "Aargau","Appenzell Ausserrhoden","Appenzell Innerrhoden","Basel-Landschaft","Basel-Stadt",
      "Bern","Fribourg","Geneva","Glarus","Graubünden","Jura","Lucerne","Neuchâtel","Nidwalden",
      "Obwalden","Schaffhausen","Schwyz","Solothurn","St. Gallen","Thurgau","Ticino","Uri",
      "Valais","Vaud","Zug","Zurich"
    ],
    "Sweden": [
      "Blekinge","Dalarna","Gävleborg","Gotland","Halland","Jämtland","Jönköping","Kalmar",
      "Kronoberg","Norrbotten","Örebro","Östergötland","Skåne","Södermanland","Stockholm",
      "Uppsala","Värmland","Västerbotten","Västernorrland","Västmanland","Västra Götaland"
    ],
    "Norway": [
      "Agder","Akershus","Buskerud","Finnmark","Innlandet","Møre og Romsdal",
      "Nordland","Oslo","Rogaland","Telemark","Troms","Trøndelag","Vestfold","Vestland","Østfold"
    ],
    "Denmark": ["Capital Region","Central Denmark","North Denmark","Zealand","Southern Denmark"],
    "Poland": [
      "Dolnośląskie","Kujawsko-Pomorskie","Lubelskie","Lubuskie","Łódzkie","Małopolskie",
      "Mazowieckie","Opolskie","Podkarpackie","Podlaskie","Pomorskie","Śląskie",
      "Świętokrzyskie","Warmińsko-Mazurskie","Wielkopolskie","Zachodniopomorskie"
    ],
    "Greece": [
      "Attica","Central Greece","Central Macedonia","Crete","East Macedonia and Thrace","Epirus",
      "Ionian Islands","North Aegean","Peloponnese","South Aegean","Thessaly",
      "Western Greece","Western Macedonia"
    ],

    /* Americas */
    "United States": [
      "Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut","Delaware",
      "Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa","Kansas","Kentucky","Louisiana",
      "Maine","Maryland","Massachusetts","Michigan","Minnesota","Mississippi","Missouri","Montana",
      "Nebraska","Nevada","New Hampshire","New Jersey","New Mexico","New York","North Carolina",
      "North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina",
      "South Dakota","Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia",
      "Wisconsin","Wyoming"
    ],
    "Canada": [
      "Alberta","British Columbia","Manitoba","New Brunswick","Newfoundland and Labrador",
      "Northwest Territories","Nova Scotia","Nunavut","Ontario","Prince Edward Island",
      "Quebec","Saskatchewan","Yukon"
    ],
    "Mexico": [
      "Aguascalientes","Baja California","Baja California Sur","Campeche","Chiapas","Chihuahua",
      "Ciudad de México","Coahuila","Colima","Durango","Guanajuato","Guerrero","Hidalgo",
      "Jalisco","México","Michoacán","Morelos","Nayarit","Nuevo León","Oaxaca","Puebla",
      "Querétaro","Quintana Roo","San Luis Potosí","Sinaloa","Sonora","Tabasco","Tamaulipas",
      "Tlaxcala","Veracruz","Yucatán","Zacatecas"
    ],
    "Brazil": [
      "Acre","Alagoas","Amapá","Amazonas","Bahia","Ceará","Distrito Federal","Espírito Santo",
      "Goiás","Maranhão","Mato Grosso","Mato Grosso do Sul","Minas Gerais","Pará","Paraíba",
      "Paraná","Pernambuco","Piauí","Rio de Janeiro","Rio Grande do Norte",
      "Rio Grande do Sul","Rondônia","Roraima","Santa Catarina","São Paulo","Sergipe","Tocantins"
    ],
    "Argentina": [
      "Buenos Aires","Catamarca","Chaco","Chubut","Ciudad Autónoma de Buenos Aires","Córdoba",
      "Corrientes","Entre Ríos","Formosa","Jujuy","La Pampa","La Rioja","Mendoza","Misiones",
      "Neuquén","Río Negro","Salta","San Juan","San Luis","Santa Cruz","Santa Fe","Santiago del Estero","Tierra del Fuego","Tucumán"
    ],
    "Chile": [
      "Arica y Parinacota","Tarapacá","Antofagasta","Atacama","Coquimbo","Valparaíso","Metropolitana de Santiago",
      "O'Higgins","Maule","Ñuble","Biobío","La Araucanía","Los Ríos","Los Lagos","Aysén","Magallanes"
    ],
    "Peru": [
      "Amazonas","Áncash","Apurímac","Arequipa","Ayacucho","Cajamarca","Callao","Cusco","Huancavelica",
      "Huánuco","Ica","Junín","La Libertad","Lambayeque","Lima","Loreto","Madre de Dios","Moquegua",
      "Pasco","Piura","Puno","San Martín","Tacna","Tumbes","Ucayali"
    ],
    "Colombia": [
      "Amazonas","Antioquia","Arauca","Atlántico","Bogotá, D.C.","Bolívar","Boyacá","Caldas","Caquetá","Casanare",
      "Cauca","Cesar","Chocó","Córdoba","Cundinamarca","Guainía","Guaviare","Huila","La Guajira","Magdalena",
      "Meta","Nariño","Norte de Santander","Putumayo","Quindío","Risaralda","San Andrés y Providencia","Santander",
      "Sucre","Tolima","Valle del Cauca","Vaupés","Vichada"
    ],

    /* Asia / Pacific */
    "India": [
      "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat","Haryana",
      "Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur",
      "Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu",
      "Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal",
      "Andaman and Nicobar Islands","Chandigarh","Dadra and Nagar Haveli and Daman and Diu",
      "Delhi","Jammu and Kashmir","Ladakh","Lakshadweep","Puducherry"
    ],
    "Pakistan": ["Azad Jammu and Kashmir","Balochistan","Gilgit-Baltistan","Islamabad Capital Territory","Khyber Pakhtunkhwa","Punjab","Sindh"],
    "Bangladesh": ["Barishal","Chattogram","Dhaka","Khulna","Mymensingh","Rajshahi","Rangpur","Sylhet"],
    "Sri Lanka": ["Central","Eastern","North Central","Northern","North Western","Sabaragamuwa","Southern","Uva","Western"],
    "Nepal": ["Bagmati","Gandaki","Karnali","Koshi","Lumbini","Madhesh","Sudurpashchim"],
    "China": [
      "Anhui","Beijing","Chongqing","Fujian","Gansu","Guangdong","Guangxi","Guizhou","Hainan","Hebei",
      "Heilongjiang","Henan","Hubei","Hunan","Inner Mongolia","Jiangsu","Jiangxi","Jilin","Liaoning",
      "Ningxia","Qinghai","Shaanxi","Shandong","Shanghai","Shanxi","Sichuan","Tianjin","Tibet",
      "Xinjiang","Yunnan","Zhejiang","Hong Kong","Macau"
    ],
    "Japan": [
      "Aichi","Akita","Aomori","Chiba","Ehime","Fukui","Fukuoka","Fukushima","Gifu","Gunma","Hiroshima","Hokkaido",
      "Hyogo","Ibaraki","Ishikawa","Iwate","Kagawa","Kagoshima","Kanagawa","Kochi","Kumamoto","Kyoto","Mie",
      "Miyagi","Miyazaki","Nagano","Nagasaki","Nara","Niigata","Oita","Okayama","Okinawa","Osaka","Saga",
      "Saitama","Shiga","Shimane","Shizuoka","Tochigi","Tokushima","Tokyo","Tottori","Toyama","Wakayama",
      "Yamagata","Yamaguchi","Yamanashi"
    ],
    "South Korea": [
      "Seoul","Busan","Daegu","Incheon","Gwangju","Daejeon","Ulsan","Sejong","Gyeonggi","Gangwon",
      "North Chungcheong","South Chungcheong","North Jeolla","South Jeolla","North Gyeongsang","South Gyeongsang","Jeju"
    ],
    "Indonesia": [
      "Aceh","Bali","Bangka Belitung","Banten","Bengkulu","Central Java","Central Kalimantan","Central Sulawesi","East Java","East Kalimantan",
      "East Nusa Tenggara","Gorontalo","Jakarta","Jambi","Lampung","Maluku","North Kalimantan","North Maluku","North Sulawesi","North Sumatra",
      "Papua","Riau","Riau Islands","Southeast Sulawesi","South Kalimantan","South Sulawesi","South Sumatra","West Java","West Kalimantan",
      "West Nusa Tenggara","West Papua","West Sulawesi","West Sumatra","Yogyakarta"
    ],
    "Malaysia": [
      "Johor","Kedah","Kelantan","Malacca","Negeri Sembilan","Pahang","Penang","Perak","Perlis","Sabah","Sarawak","Selangor","Terengganu",
      "Kuala Lumpur","Labuan","Putrajaya"
    ],
    "Philippines": [
      "Ilocos","Cagayan Valley","Central Luzon","Calabarzon","Mimaropa","Bicol","Western Visayas","Central Visayas",
      "Eastern Visayas","Zamboanga Peninsula","Northern Mindanao","Davao","Soccsksargen","Caraga","Bangsamoro","Cordillera","NCR"
    ],
    "Thailand": ["Bangkok","Central","Eastern","Northern","Northeastern","Southern","Western"],
    "Vietnam": [
      "An Giang","Bà Rịa–Vũng Tàu","Bạc Liêu","Bắc Giang","Bắc Kạn","Bắc Ninh","Bến Tre","Bình Dương","Bình Định","Bình Phước","Bình Thuận",
      "Cà Mau","Cao Bằng","Cần Thơ","Đà Nẵng","Đắk Lắk","Đắk Nông","Điện Biên","Đồng Nai","Đồng Tháp","Gia Lai","Hà Giang","Hà Nam","Hà Nội",
      "Hà Tĩnh","Hải Dương","Hải Phòng","Hậu Giang","Hòa Bình","Hưng Yên","Khánh Hòa","Kiên Giang","Kon Tum","Lai Châu","Lâm Đồng","Lạng Sơn",
      "Lào Cai","Long An","Nam Định","Nghệ An","Ninh Bình","Ninh Thuận","Phú Thọ","Phú Yên","Quảng Bình","Quảng Nam","Quảng Ngãi",
      "Quảng Ninh","Quảng Trị","Sóc Trăng","Sơn La","Tây Ninh","Thái Bình","Thái Nguyên","Thanh Hóa","Thừa Thiên Huế","Tiền Giang",
      "TP. Hồ Chí Minh","Trà Vinh","Tuyên Quang","Vĩnh Long","Vĩnh Phúc","Yên Bái"
    ],
    "Singapore": ["Singapore"],
    "Taiwan": [
      "Chiayi","Hsinchu","Hualien","Kaohsiung","Keelung","Kinmen","Lienchiang","Miaoli","Nantou","New Taipei","Penghu",
      "Pingtung","Taichung","Tainan","Taipei","Taitung","Taoyuan","Yilan","Yunlin"
    ],
    "Hong Kong": ["Hong Kong Island","Kowloon","New Territories"],

    /* Oceania */
    "Australia": [
      "Australian Capital Territory","New South Wales","Northern Territory",
      "Queensland","South Australia","Tasmania","Victoria","Western Australia"
    ],
    "New Zealand": [
      "Auckland","Bay of Plenty","Canterbury","Gisborne","Hawke's Bay","Manawatū-Whanganui","Marlborough",
      "Nelson","Northland","Otago","Southland","Taranaki","Tasman","Waikato","Wellington","West Coast","Chatham Islands"
    ],

    /* One-off French territories that appear in your list */
    "Réunion": ["Réunion"],
    "French Guiana": ["French Guiana"],
    "French Polynesia": ["French Polynesia"],
    "Guadeloupe": ["Guadeloupe"],
    "Martinique": ["Martinique"],
    "Mayotte": ["Mayotte"],

    /* Saint Barthélemy alias target */
    "Saint Barthélemy": ["Saint Barthélemy"]
  };

  // --- helpers ---
  function normalizeCountry(label) {
    // Trim and decode a few common HTML entity patterns we saw
    let s = (label || '').trim();
    if (ALIASES[s]) return ALIASES[s];
    // Light normalization (quotes/entities)
    s = s.replace(/&amp;/g,'&')
         .replace(/&#x27;|&apos;/g,"'")
         .replace(/&quot;/g,'"')
         .replace(/\s+/g,' ').trim();
    return ALIASES[s] || s;
  }

  function makeSelect(name) {
    const sel = document.createElement('select');
    sel.className = 'zf-form-sBox';
    sel.name = name;
    sel.setAttribute('checktype','c1');
    sel.appendChild(new Option('-Select-', '-Select-'));
    return sel;
  }

  function populateSelect(sel, options, currentValue) {
    sel.options.length = 1; // keep placeholder
    options.forEach(v => sel.appendChild(new Option(v, v)));
    if (currentValue) {
      const idx = [...sel.options].findIndex(o => o.value.toLowerCase() === currentValue.toLowerCase());
      if (idx >= 0) sel.selectedIndex = idx;
    }
  }

  function swapToSelect(inputEl, options) {
    if (!inputEl) return null;
    const currentValue = inputEl.value || '';
    if (inputEl.tagName === 'SELECT') {
      populateSelect(inputEl, options, currentValue);
      return inputEl;
    }
    const sel = makeSelect(inputEl.name);
    populateSelect(sel, options, currentValue);
    inputEl.replaceWith(sel);
    return sel;
  }

  function swapToInput(selectEl) {
    if (!selectEl) return null;
    if (selectEl.tagName === 'INPUT') return selectEl;
    const input = document.createElement('input');
    input.type = 'text';
    input.name = selectEl.name;
    input.maxLength = 255;
    input.setAttribute('checktype','c1');
    input.value = (selectEl.value && selectEl.value !== '-Select-') ? selectEl.value : '';
    selectEl.replaceWith(input);
    return input;
  }

  function initRegionBehavior() {
    const countrySel = document.querySelector('select[name="Address_Country"]');
    if (!countrySel) return;

    let regionEl = document.querySelector('input[name="Address_Region"], select[name="Address_Region"]');

    function applyForCountry(rawLabel) {
      const key = normalizeCountry(rawLabel);
      const list = REGION_MAP[key];
      if (list && list.length) {
        regionEl = swapToSelect(regionEl, list);
      } else {
        regionEl = swapToInput(regionEl);
      }
    }

    // Initial apply
    applyForCountry(countrySel.value);

    // On change
    countrySel.addEventListener('change', function () {
      applyForCountry(this.value);
    });
  }

  // Boot
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initRegionBehavior);
  } else {
    initRegionBehavior();
  }
})();