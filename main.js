/* ═══════════════════════════════════════════════
   OSHI ZAMBIA NOW TRAVEL — Shared JavaScript
═══════════════════════════════════════════════ */

// ── TRANSLATIONS ──
const T = {
  en: {
    nav_discover:"Discover", nav_destinations:"Destinations",
    nav_plan:"Plan", nav_story:"Story", nav_contact:"Contact", nav_cta:"Plan Your Safari",
    footer_tagline:"The Interior of Africa · Experienced Now",
    footer_col1:"Quick Links", footer_col2:"Destinations", footer_col3:"Get In Touch",
    footer_link_home:"Home", footer_link_destinations:"Destinations",
    footer_link_story:"Our Story", footer_link_faq:"FAQ",
    footer_link_travel:"Travel Info", footer_link_contact:"Contact",
    footer_dest_vic:"Victoria Falls", footer_dest_luangwa:"South Luangwa",
    footer_dest_zambezi:"Lower Zambezi", footer_dest_custom:"Custom Safari",
    footer_copy:"© 2026 Oshi Zambia Now Travel. All rights reserved.",
    toast:"Welcome! We speak your language 🇬🇧",

    /* HOME */
    hero_headline:"Discover the <em>Interior</em> of Africa",
    cta_plan:"Plan Your Safari", cta_explore:"Explore Experiences", scroll_label:"Scroll",
    stat1:"World-Class Destinations", stat2:"Tailor Made Journeys", stat3:"Country Worth Knowing",
    intro_label:"Our Vision",
    intro_text:"Zambia remains one of Africa's most extraordinary—and most misunderstood—destinations. <span class='hl-green'>We are here to change that.</span> Through local expertise, curated itineraries, and deeply personal service, we bring you the <span class='hl-orange'>real Africa.</span>",
    dest_title:"Our <span>Destinations</span>", dest_all:"View all →",
    dest1_tag:"Wonder of the World", dest1_name:"Victoria Falls",
    dest1_desc:"The smoke that thunders. Africa's most iconic natural wonder.",
    dest2_tag:"Wildlife Paradise", dest2_name:"South Luangwa",
    dest2_desc:"The birthplace of the walking safari. Legendary leopard sightings.",
    dest3_tag:"River Wilderness", dest3_name:"Lower Zambezi",
    dest3_desc:"Canoe safaris beneath dramatic escarpments. Remote and pristine.",
    why_label:"Why Choose Us",
    why_title:"Where local knowledge meets <em>world-class</em> service",
    pillar1_title:"Local Expertise", pillar1_text:"Founded by a Zambian with deep roots in hospitality. Every detail guided by authentic local knowledge and genuine passion.",
    pillar2_title:"Tailor Made", pillar2_text:"No two journeys are alike. Your safari is designed around your interests, pace, and sense of discovery.",
    pillar3_title:"Trusted Partners", pillar3_text:"Handpicked lodges, guides, and operators who share our commitment to exceptional, responsible experiences.",
    pillar4_title:"Personal Service", pillar4_text:"From first enquiry to final farewell—dedicated, attentive care every step of the way.",
    story_label:"Our Story",
    story_title:"Born from a conversation.<br><em>Built on a calling.</em>",
    story_body1:"A Dutch mentor with 20 years across Africa said: <em>\"If you are going to start something, call it Zambia Now.\"</em> That moment confirmed what I already knew.",
    story_body2:"As a Zambian with a background in hospitality, I had spent years watching international guests arrive surprised—by the wildlife, the landscapes, the depth of what Zambia truly is.",
    story_cta:"Read Our Full Story",
    cta_eyebrow:"Begin Your Journey",
    cta_heading:"Zambia is <em>waiting</em><br>for you. Now.",
    cta_start:"Start Planning", cta_whatsapp:"WhatsApp Us",

    /* DESTINATIONS */
    dpage_eyebrow:"Explore Zambia",
    dpage_title:"Our <em>Destinations</em>",
    dpage_intro:"Three extraordinary wilderness areas. One unforgettable country.",
    d1_overview:"The mightiest waterfall on earth. Victoria Falls straddles the border of Zambia and Zimbabwe, producing a roar and spray visible for miles. The Zambian side offers intimate access, adventurous activities, and a genuine sense of natural wonder.",
    d1_wildlife:"Buffalo, elephant, hippo and crocodile in the Zambezi National Park nearby. Spectacular birdlife year round. The falls themselves are a UNESCO World Heritage Site.",
    d1_itinerary:"Day 1: Arrive, sundowner at the falls viewpoint. Day 2: Guided spray walk and Devil's Pool (seasonal). Day 3: White-water rafting or Zambezi canoe. Day 4: Departure or continue to Livingstone town.",
    d1_accommodation:"A range of lodges from intimate boutique properties to larger luxury camps — all within walking distance or a short transfer from the falls.",
    d1_besttime:"Year-round destination. Maximum spray and drama: February to May. Clearest views and Devil's Pool access: August to January.",
    d2_overview:"South Luangwa is considered one of Africa's greatest wildlife sanctuaries. It is the birthplace of the walking safari, and its density of predators — particularly leopard — is legendary worldwide.",
    d2_wildlife:"Leopard, lion, wild dog, elephant, hippo, giraffe, buffalo, zebra and over 400 bird species. The Luangwa Valley is one of the last truly wild places in Africa.",
    d2_itinerary:"Day 1: Fly-in and afternoon game drive. Day 2: Morning walk, lunch, sunset drive. Day 3: Full day walking safari with specialist guide. Day 4: Night drive, final morning drive. Day 5: Departure.",
    d2_accommodation:"Intimate bush camps of 6–12 guests, run by expert guides. Simple luxury — close to nature, far from crowds.",
    d2_besttime:"June to October: dry season, excellent game viewing. November to April: lush green season, spectacular birdlife and newborn animals.",
    d3_overview:"The Lower Zambezi National Park sits along the mighty Zambezi River, beneath dramatic escarpments. It offers some of the most spectacular and remote safari experiences in Africa — accessible only to those who seek it out.",
    d3_wildlife:"Elephant, buffalo, hippo, lion, leopard and wild dog. The river is exceptional for tiger fish and enormous crocodile. Canoeing among elephant is an unforgettable experience.",
    d3_itinerary:"Day 1: Boat transfer to camp and afternoon canoe. Day 2: Dawn canoe safari, afternoon game drive. Day 3: Full day canoeing the river corridor. Day 4: Tiger fishing (optional), sunset boat cruise. Day 5: Departure.",
    d3_accommodation:"Remote, eco-conscious camps with 6–8 tents. Elevated platforms overlooking the river. Complete wilderness immersion.",
    d3_besttime:"May to November. The dry season concentrates wildlife at the river's edge. Camps close during peak rains (January to March).",
    d_overview:"Overview", d_wildlife:"Wildlife", d_itinerary:"Sample Itinerary",
    d_accommodation:"Accommodation", d_besttime:"Best Time to Visit",
    d_enquire:"Enquire About This Destination",
    custom_title:"Custom <em>Multi-Park</em> Safari",
    custom_text:"Can't choose just one? Our most popular option combines two or three parks into one seamless journey. We handle every detail — flights, transfers, accommodation, and guiding — so you simply arrive and experience.",

    /* STORY */
    story_page_eyebrow:"The Founder",
    story_page_title:"My <em>Story</em>",
    story_page_intro:"How Oshi Zambia Now Travel came to be.",
    s_origin_label:"The Origin",
    s_origin_title:"A conversation that confirmed everything",
    s_origin_body1:"Oshi Zambia Now Travel was born from a conversation with a Dutch mentor who has been traveling across Africa for the past 20 years. During one discussion, he said: <em>\"Zambia is considered one of the most exclusive and expensive safari destinations, yet it remains largely unexplored by international travelers. If you are going to start something, call it Zambia Now.\"</em>",
    s_origin_body2:"That moment stayed with me. Not because it planted a new seed — but because it confirmed one that was already growing.",
    s_journey_label:"The Journey",
    s_journey_title:"Years of meeting the world in Zambia",
    s_journey_body1:"As a Zambian with a background in hospitality, I spent years meeting and serving guests from many different nationalities. Time and again, people were surprised to meet someone from Zambia and even more surprised by how little they knew about our country's extraordinary wildlife, vast landscapes, and rich cultural heritage.",
    s_journey_body2:"I often found myself explaining Zambia's beauty — from the power of Victoria Falls to the wildlife richness of South Luangwa and the river landscapes of the Lower Zambezi. That conversation did not create the vision. It confirmed it.",
    s_vision_label:"The Vision",
    s_vision_title:"Redefining how <em>Zambia</em> is experienced",
    s_vision_body1:"Oshi Zambia Now Travel exists to redefine how Zambia is experienced. Not as an expensive mystery. Not as a hidden secret. But as an immersive and authentic safari destination shaped by local knowledge and professional service.",
    s_vision_body2:"The goal is to bridge two worlds — the depth of African heritage and the expectations of modern international explorers. Every journey is designed to feel intentional, personal, and deeply connected to place.",
    s_experience_label:"The Experience",
    s_experience_body:"Oshi Zambia Now Travel combines local expertise, carefully curated itineraries, tailor made safari design, and personalised guest service. From walking safaris and canoe expeditions in the Lower Zambezi to big game encounters in South Luangwa and the dramatic landscapes surrounding Victoria Falls — each itinerary is crafted with precision and purpose. This is not mass tourism. This is the Interior of Africa experienced now.",

    /* FAQ */
    faq_title:"Frequently Asked <em>Questions</em>",
    faq_intro:"Everything you need to plan your Zambia safari with confidence.",
    faq_g1:"Travel & Entry", faq_g2:"Safari Experience", faq_g3:"Booking & Planning", faq_g4:"Practical Information",

    /* TRAVEL INFO */
    ti_title:"Travel <em>Information</em>",
    ti_intro:"Everything you need to know before you go.",

    /* CONTACT */
    contact_title:"Let's Plan Your <em>Safari</em>",
    contact_intro:"Tell us about your dream journey. We'll do the rest.",
    form_name:"Full Name", form_email:"Email Address", form_country:"Country",
    form_dates:"Preferred Travel Dates", form_people:"Number of Travellers",
    form_parks:"Destinations of Interest", form_message:"Tell us about your dream safari",
    form_submit:"Send Enquiry",
    contact_or:"Or reach us directly",
  },

  nl: {
    nav_discover:"Ontdekken", nav_destinations:"Bestemmingen",
    nav_plan:"Plannen", nav_story:"Verhaal", nav_contact:"Contact", nav_cta:"Plan Uw Safari",
    footer_tagline:"Het Binnenland van Afrika · Nu Beleven",
    footer_col1:"Snelle Links", footer_col2:"Bestemmingen", footer_col3:"Contact",
    footer_link_home:"Home", footer_link_destinations:"Bestemmingen",
    footer_link_story:"Ons Verhaal", footer_link_faq:"FAQ",
    footer_link_travel:"Reisinformatie", footer_link_contact:"Contact",
    footer_dest_vic:"Victoria Falls", footer_dest_luangwa:"South Luangwa",
    footer_dest_zambezi:"Lower Zambezi", footer_dest_custom:"Maatwerk Safari",
    footer_copy:"© 2026 Oshi Zambia Now Travel. Alle rechten voorbehouden.",
    toast:"Welkom! We spreken uw taal 🇳🇱",
    hero_headline:"Ontdek het <em>Binnenland</em> van Afrika",
    cta_plan:"Plan Uw Safari", cta_explore:"Bekijk Ervaringen", scroll_label:"Scroll",
    stat1:"Wereldklasse Bestemmingen", stat2:"Reizen op Maat", stat3:"Land dat U Moet Kennen",
    intro_label:"Onze Visie",
    intro_text:"Zambia blijft een van Afrika's meest bijzondere bestemmingen. <span class='hl-green'>Wij zijn hier om dat te veranderen.</span> Met lokale expertise en persoonlijke service brengen wij u het <span class='hl-orange'>echte Afrika.</span>",
    dest_title:"Onze <span>Bestemmingen</span>", dest_all:"Bekijk alle →",
    dest1_tag:"Wereldwonder", dest1_name:"Victoria Falls", dest1_desc:"De donderende rook. Het meest iconische natuurwonder van Afrika.",
    dest2_tag:"Wildparadijs", dest2_name:"South Luangwa", dest2_desc:"De geboorteplaats van de wandelsafari. Legendarische luipaardwaarnemingen.",
    dest3_tag:"Rivierwilderness", dest3_name:"Lower Zambezi", dest3_desc:"Kano-safaris onder dramatische kliffen. Afgelegen en ongerept.",
    why_label:"Waarom Wij", why_title:"Lokale kennis ontmoet <em>wereldklasse</em> service",
    pillar1_title:"Lokale Expertise", pillar1_text:"Opgericht door een Zambiaan met diepe wortels in gastvrijheid.",
    pillar2_title:"Op Maat Gemaakt", pillar2_text:"Geen twee reizen zijn hetzelfde. Uw safari is ontworpen rond uw interesses.",
    pillar3_title:"Betrouwbare Partners", pillar3_text:"Zorgvuldig geselecteerde lodges, gidsen en operators.",
    pillar4_title:"Persoonlijke Service", pillar4_text:"Van eerste aanvraag tot laatste vaarwel—toegewijde zorg bij elke stap.",
    story_label:"Ons Verhaal", story_title:"Geboren uit een gesprek.<br><em>Gebouwd op een roeping.</em>",
    story_body1:"Een Nederlandse mentor met 20 jaar door Afrika zei: <em>\"Als je iets gaat starten, noem het dan Zambia Now.\"</em>",
    story_body2:"Als Zambiaan met een achtergrond in gastvrijheid, zag ik hoe internationale gasten verrast aankwamen door alles wat Zambia te bieden heeft.",
    story_cta:"Lees Ons Verhaal",
    cta_eyebrow:"Begin Uw Reis", cta_heading:"Zambia <em>wacht</em><br>op u. Nu.",
    cta_start:"Begin met Plannen", cta_whatsapp:"WhatsApp Ons",
    form_name:"Volledige Naam", form_email:"E-mailadres", form_country:"Land",
    form_dates:"Gewenste Reisdata", form_people:"Aantal Reizigers",
    form_parks:"Bestemmingen van Interesse", form_message:"Vertel ons over uw droomsafari",
    form_submit:"Aanvraag Versturen", contact_or:"Of bereik ons direct",
    faq_g1:"Reis & Toegang", faq_g2:"Safaribeleving", faq_g3:"Boeking & Planning", faq_g4:"Praktische Info",
  },

  de: {
    nav_discover:"Entdecken", nav_destinations:"Reiseziele",
    nav_plan:"Planen", nav_story:"Geschichte", nav_contact:"Kontakt", nav_cta:"Safari Planen",
    footer_tagline:"Das Innere Afrikas · Jetzt Erleben",
    footer_col1:"Schnelllinks", footer_col2:"Reiseziele", footer_col3:"Kontakt",
    footer_link_home:"Startseite", footer_link_destinations:"Reiseziele",
    footer_link_story:"Unsere Geschichte", footer_link_faq:"FAQ",
    footer_link_travel:"Reiseinfos", footer_link_contact:"Kontakt",
    footer_dest_vic:"Victoria Falls", footer_dest_luangwa:"South Luangwa",
    footer_dest_zambezi:"Lower Zambezi", footer_dest_custom:"Individuelle Safari",
    footer_copy:"© 2026 Oshi Zambia Now Travel. Alle Rechte vorbehalten.",
    toast:"Willkommen! Wir sprechen Ihre Sprache 🇩🇪",
    hero_headline:"Entdecken Sie das <em>Innere</em> Afrikas",
    cta_plan:"Safari Planen", cta_explore:"Erlebnisse Entdecken", scroll_label:"Scrollen",
    stat1:"Weltklasse-Reiseziele", stat2:"Maßgeschneiderte Reisen", stat3:"Ein Land, das Sie kennen müssen",
    intro_label:"Unsere Vision",
    intro_text:"Sambia bleibt eines der außergewöhnlichsten Reiseziele Afrikas. <span class='hl-green'>Wir sind hier, um das zu ändern.</span> Durch lokales Fachwissen bringen wir Ihnen das <span class='hl-orange'>echte Afrika.</span>",
    dest_title:"Unsere <span>Reiseziele</span>", dest_all:"Alle ansehen →",
    dest1_tag:"Weltwunder", dest1_name:"Victoria Falls", dest1_desc:"Der donnernde Rauch. Afrikas bekanntestes Naturwunder.",
    dest2_tag:"Wildlife-Paradies", dest2_name:"South Luangwa", dest2_desc:"Die Wiege der Fußsafari. Legendäre Leopardensichtungen.",
    dest3_tag:"Fluss-Wildnis", dest3_name:"Lower Zambezi", dest3_desc:"Kanu-Safaris unter dramatischen Steilhängen.",
    why_label:"Warum Wir", why_title:"Lokales Wissen trifft <em>weltklasse</em> Service",
    pillar1_title:"Lokale Expertise", pillar1_text:"Gegründet von einem Sambier mit tiefen Wurzeln in der Gastfreundschaft.",
    pillar2_title:"Maßgeschneidert", pillar2_text:"Keine zwei Reisen sind gleich. Ihre Safari ist auf Sie zugeschnitten.",
    pillar3_title:"Vertrauensvolle Partner", pillar3_text:"Handverlesene Lodges, Guides und Betreiber.",
    pillar4_title:"Persönlicher Service", pillar4_text:"Von der ersten Anfrage bis zum letzten Abschied.",
    story_label:"Unsere Geschichte", story_title:"Aus einem Gespräch geboren.<br><em>Auf einer Berufung aufgebaut.</em>",
    story_body1:"Ein niederländischer Mentor sagte: <em>„Wenn du etwas gründen willst, nenn es Zambia Now."</em>",
    story_body2:"Als Sambier mit Hintergrund in der Gastronomie sah ich, wie internationale Gäste von allem überrascht ankamen, was Sambia zu bieten hat.",
    story_cta:"Unsere Geschichte lesen",
    cta_eyebrow:"Beginnen Sie Ihre Reise", cta_heading:"Sambia <em>wartet</em><br>auf Sie. Jetzt.",
    cta_start:"Planung starten", cta_whatsapp:"WhatsApp uns",
    form_name:"Vollständiger Name", form_email:"E-Mail-Adresse", form_country:"Land",
    form_dates:"Gewünschte Reisedaten", form_people:"Anzahl der Reisenden",
    form_parks:"Interessante Reiseziele", form_message:"Erzählen Sie uns von Ihrer Traumsafari",
    form_submit:"Anfrage senden", contact_or:"Oder kontaktieren Sie uns direkt",
    faq_g1:"Reise & Einreise", faq_g2:"Safarierlebnis", faq_g3:"Buchung & Planung", faq_g4:"Praktische Infos",
  },

  fr: {
    nav_discover:"Découvrir", nav_destinations:"Destinations",
    nav_plan:"Planifier", nav_story:"Histoire", nav_contact:"Contact", nav_cta:"Planifier Votre Safari",
    footer_tagline:"L'Intérieur de l'Afrique · Vécu Maintenant",
    footer_col1:"Liens Rapides", footer_col2:"Destinations", footer_col3:"Contact",
    footer_link_home:"Accueil", footer_link_destinations:"Destinations",
    footer_link_story:"Notre Histoire", footer_link_faq:"FAQ",
    footer_link_travel:"Infos Voyage", footer_link_contact:"Contact",
    footer_dest_vic:"Victoria Falls", footer_dest_luangwa:"South Luangwa",
    footer_dest_zambezi:"Lower Zambezi", footer_dest_custom:"Safari Sur Mesure",
    footer_copy:"© 2026 Oshi Zambia Now Travel. Tous droits réservés.",
    toast:"Bienvenue ! Nous parlons votre langue 🇫🇷",
    hero_headline:"Découvrez l'<em>Intérieur</em> de l'Afrique",
    cta_plan:"Planifier Votre Safari", cta_explore:"Explorer les Expériences", scroll_label:"Défiler",
    stat1:"Destinations de Classe Mondiale", stat2:"Voyages Sur Mesure", stat3:"Un Pays à Découvrir",
    intro_label:"Notre Vision",
    intro_text:"La Zambie reste une des destinations les plus extraordinaires d'Afrique. <span class='hl-green'>Nous sommes là pour changer cela.</span> Grâce à une expertise locale, nous vous apportons la <span class='hl-orange'>vraie Afrique.</span>",
    dest_title:"Nos <span>Destinations</span>", dest_all:"Voir tout →",
    dest1_tag:"Merveille du Monde", dest1_name:"Victoria Falls", dest1_desc:"La fumée qui gronde. La merveille naturelle la plus emblématique d'Afrique.",
    dest2_tag:"Paradis Sauvage", dest2_name:"South Luangwa", dest2_desc:"Le berceau du safari pédestre. Observations légendaires de léopards.",
    dest3_tag:"Wilderness Fluviale", dest3_name:"Lower Zambezi", dest3_desc:"Safaris en canoë sous des escarpements spectaculaires.",
    why_label:"Pourquoi Nous", why_title:"Expertise locale et service <em>d'exception</em>",
    pillar1_title:"Expertise Locale", pillar1_text:"Fondé par un Zambien avec des racines dans l'hospitalité.",
    pillar2_title:"Sur Mesure", pillar2_text:"Chaque voyage est unique. Votre safari est conçu autour de vous.",
    pillar3_title:"Partenaires de Confiance", pillar3_text:"Des lodges et guides sélectionnés avec soin.",
    pillar4_title:"Service Personnalisé", pillar4_text:"De la première demande jusqu'aux derniers adieux.",
    story_label:"Notre Histoire", story_title:"Née d'une conversation.<br><em>Bâtie sur une vocation.</em>",
    story_body1:"Un mentor néerlandais a dit : <em>« Si tu vas créer quelque chose, appelle-le Zambia Now. »</em>",
    story_body2:"En tant que Zambien dans l'hôtellerie, j'ai vu des voyageurs arriver surpris par tout ce que la Zambie a à offrir.",
    story_cta:"Lire Notre Histoire",
    cta_eyebrow:"Commencez Votre Voyage", cta_heading:"La Zambie <em>vous attend</em>.<br>Maintenant.",
    cta_start:"Commencer à Planifier", cta_whatsapp:"WhatsApp",
    form_name:"Nom Complet", form_email:"Adresse E-mail", form_country:"Pays",
    form_dates:"Dates de Voyage Souhaitées", form_people:"Nombre de Voyageurs",
    form_parks:"Destinations d'Intérêt", form_message:"Parlez-nous de votre safari de rêve",
    form_submit:"Envoyer la Demande", contact_or:"Ou contactez-nous directement",
    faq_g1:"Voyage & Entrée", faq_g2:"Expérience Safari", faq_g3:"Réservation & Planification", faq_g4:"Informations Pratiques",
  }
};

// ── LANGUAGE ENGINE ──
let currentLang = 'en';

function setLang(lang, auto=false) {
  currentLang = lang;
  const t = T[lang] || T.en;
  document.querySelectorAll('[data-key]').forEach(el => {
    const k = el.getAttribute('data-key');
    if (t[k] !== undefined) el.innerHTML = t[k];
  });
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
  const ab = document.getElementById('btn-'+lang);
  if (ab) ab.classList.add('active');
  document.documentElement.lang = lang;
  if (auto && t.toast) {
    const toast = document.getElementById('lang-toast');
    if (toast) { toast.textContent = t.toast; toast.classList.add('show'); setTimeout(()=>toast.classList.remove('show'),4000); }
  }
}

async function detectLang() {
  try {
    const r = await fetch('https://ipapi.co/json/');
    const d = await r.json();
    const m = { NL:'nl', BE:'nl', DE:'de', AT:'de', CH:'de', FR:'fr', LU:'fr', MC:'fr' };
    setLang(m[d.country_code] || 'en', true);
  } catch { setLang('en', false); }
}

// ── NAV SCROLL BEHAVIOUR ──
function initNav() {
  const nav = document.getElementById('main-nav');
  const banner = document.getElementById('lang-banner');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      nav.classList.add('scrolled');
      if (banner) banner.classList.add('hidden');
    } else {
      nav.classList.remove('scrolled');
      if (banner) banner.classList.remove('hidden');
    }
  });
  // hamburger — only activate on mobile
  const burger = document.getElementById('nav-burger');
  const mobileMenu = document.getElementById('nav-mobile');
  if (burger && mobileMenu) {
    burger.addEventListener('click', (e) => {
      e.stopPropagation();
      burger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });
    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        burger.classList.remove('open');
        mobileMenu.classList.remove('open');
      });
    });
    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!burger.contains(e.target) && !mobileMenu.contains(e.target)) {
        burger.classList.remove('open');
        mobileMenu.classList.remove('open');
      }
    });
  }
}

// ── SCROLL REVEAL ──
function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal, .reveal-left').forEach(el => obs.observe(el));

  // Hard fallback: if elements still hidden after 1 second, force show all
  setTimeout(() => {
    document.querySelectorAll('.reveal, .reveal-left').forEach(el => {
      el.classList.add('visible');
    });
  }, 1000);
}

// ── FAQ ACCORDION ──
function initFaq() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
}

// ── INIT ──
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initReveal();
  initFaq();
  detectLang();
});
