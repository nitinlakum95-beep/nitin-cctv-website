/* ==========================================================================
   Nitin CCTV — Rajkot, Gujarat
   Interactive Bilingual (Gujarati / English) Website Logic
   To change WhatsApp number, update BUSINESS_CONFIG.whatsappNumber below.
   ========================================================================== */

const BUSINESS_CONFIG = {
  brandName: 'Nitin CCTV',
  phoneDisplay: '+91 95865 66874',
  whatsappNumber: '919586566874', // Country code + digits only (no + or spaces)
  city: 'Rajkot, Gujarat',
};

/* ---------------- Translation Dictionary (GU / EN) ---------------- */
const I18N = {
  gu: {
    nav_services: 'સર્વિસ',
    nav_products: 'પ્રોડક્ટ્સ',
    nav_planner: 'સિસ્ટમ પ્લાનર',
    nav_about: 'અમારા વિશે',
    nav_faq: 'FAQ',
    nav_contact: 'સંપર્ક',
    nav_quote_list: 'લિસ્ટ',
    nav_whatsapp: 'WhatsApp કરો',
    hero_kicker: 'રાજકોટમાં CCTV અને Networking સર્વિસ',
    hero_title: 'તમારી સુરક્ષા માટે સ્માર્ટ CCTV સોલ્યુશન',
    hero_subtitle: 'ઘર, ઓફિસ, દુકાન અને ગોડાઉન માટે CCTV કેમેરા, NVR/DVR, CAT6 Networking અને સ્વચ્છ Installation સર્વિસ — ઇન્સ્ટોલેશન પછી સપોર્ટ સાથે.',
    hero_cta_primary: 'ફ્રી કન્સલ્ટેશન મેળવો',
    hero_cta_secondary: 'કેમેરા સિસ્ટમ પ્લાન કરો',
    hero_call_label: 'સીધો સંપર્ક / WhatsApp:',
    hero_location: 'રાજકોટ, ગુજરાત',
    strip_1_title: 'યોગ્ય સલાહ',
    strip_1_desc: 'જરૂરિયાત મુજબ યોગ્ય સોલ્યુશન',
    strip_2_title: 'સ્વચ્છ ફિટિંગ',
    strip_2_desc: 'વ્યવસ્થિત CAT6 કેબલિંગ',
    strip_3_title: 'રિમોટ સેટઅપ',
    strip_3_desc: 'મોબાઇલ લાઇવ વ્યૂ કન્ફિગરેશન',
    strip_4_title: 'સપોર્ટ',
    strip_4_desc: 'ઇન્સ્ટોલેશન પછી વિશ્વસનીય મદદ',
    services_eyebrow: 'અમારી સર્વિસ',
    services_title: 'તમારી જરૂરિયાત પ્રમાણે સુરક્ષા અને નેટવર્કિંગ સોલ્યુશન',
    services_desc: 'સાઇટ વિઝિટથી લઈને કેમેરા પોઝિશનિંગ, સ્વચ્છ કેબલિંગ, DVR/NVR રેકોર્ડિંગ અને મોબાઇલ લાઇવ વ્યૂ સેટઅપ સુધીનું સંપૂર્ણ કામ અમે કરીએ છીએ.',
    services_cta: 'સર્વિસ માટે પૂછો',
    products_eyebrow: 'કેમેરા અને સાધનો',
    products_title: 'દરેક જગ્યા અને બજેટ માટે યોગ્ય હાર્ડવેર',
    products_desc: 'IP કેમેરા, HD/AHD કેમેરા, DVR/NVR, PoE સ્વિચ, Surveillance HDD અને તમામ જરૂરી કેબલ તથા એસેસરીઝ ઉપલબ્ધ છે.',
    filter_all: 'બધું',
    filter_camera: 'કેમેરા',
    filter_networking: 'નેટવર્કિંગ',
    filter_storage: 'સ્ટોરેજ',
    specialty_eyebrow: 'ખાસ સોલ્યુશન',
    specialty_title: 'મોટા કેમ્પસ અને વાયર-ફ્રી જગ્યા માટે',
    btn_specs: 'વિગતો',
    btn_add_quote: '+ લિસ્ટ',
    btn_ask_price: 'ભાવ પૂછો',
    planner_eyebrow: 'સિસ્ટમ પ્લાનર',
    planner_title: 'તમારી જગ્યા માટે યોગ્ય CCTV સેટઅપ પ્લાન કરો',
    planner_desc: 'કેમેરાની સંખ્યા, ટેકનોલોજી અને રેકોર્ડિંગ દિવસો પસંદ કરો — તરત જાણો કેટલી ચેનલનું DVR/NVR, કેટલા TB HDD અને કેટલો અંદાજિત કેબલ લાગશે.',
    est_property: 'જગ્યાનો પ્રકાર',
    prop_home: 'ઘર / વિલા',
    prop_shop: 'દુકાન',
    prop_office: 'ઓફિસ',
    prop_warehouse: 'ગોડાઉન',
    est_cam_count: 'કેમેરાની સંખ્યા',
    est_system_type: 'કેમેરા સિસ્ટમ પ્રકાર',
    sys_hd: 'HD / AHD (DVR)',
    sys_ip: 'IP Camera (NVR)',
    sys_4k: '4K IP Ultra',
    est_days: 'રેકોર્ડિંગ બેકઅપ દિવસો',
    days_7: '7 દિવસ',
    days_15: '15 દિવસ',
    days_30: '30 દિવસ',
    est_extras: 'વધારાની જરૂરિયાત',
    addon_mobile: 'મોબાઇલ લાઇવ વ્યૂ',
    addon_color: 'કલર નાઇટ વિઝન',
    addon_audio: 'ઓડિયો માઇક',
    addon_lan: 'CAT6 / Wi-Fi નેટવર્કિંગ',
    sum_eyebrow: 'ભલામણ કરેલ સેટઅપ',
    sum_note: 'સચોટ ભાવ માટે નીચેની વિગત સીધી Nitin CCTV ને WhatsApp કરો.',
    spec_recorder: 'રેકોર્ડર',
    spec_hdd: 'સ્ટોરેજ (HDD)',
    spec_cable: 'અંદાજિત કેબલ',
    spec_poe: 'PoE / પાવર',
    btn_wa_quote: 'WhatsApp પર ભાવ પૂછો',
    btn_add_form: 'ફોર્મમાં આ વિગત ઉમેરો',
    about_eyebrow: 'Nitin CCTV શા માટે?',
    about_title: 'સારી ક્વોલિટી, યોગ્ય માર્ગદર્શન અને કામ પછી સપોર્ટ',
    about_desc: 'રાજકોટ અને આસપાસના વિસ્તારોમાં ઘર, દુકાન, ઓફિસ અને ગોડાઉન માટે અમે સાચું માર્ગદર્શન અને વ્યવસ્થિત ઇન્સ્ટોલેશન કરીએ છીએ.',
    why_1_t: 'યોગ્ય સલાહ',
    why_1_d: 'તમારી સાઇટ અને બજેટ પ્રમાણે કયા કેમેરા અને કેટલા કેમેરા જરૂરી છે તેની સાચી સમજણ.',
    why_2_t: 'સ્વચ્છ ફિટિંગ',
    why_2_d: 'દિવાલો અને છત પર વ્યવસ્થિત CAT6 / કોએક્સિયલ કેબલિંગ અને મજબૂત માઉન્ટિંગ.',
    why_3_t: 'રિમોટ સેટઅપ',
    why_3_d: 'ઇન્ટરનેટ દ્વારા તમારા મોબાઇલમાં લાઇવ કેમેરા જોવા અને પ્લેબેક જોવાની સંપૂર્ણ તાલીમ.',
    why_4_t: 'ઇન્સ્ટોલેશન પછી સપોર્ટ',
    why_4_d: 'કેમેરા બંધ થવા, હાર્ડ ડિસ્ક, પાવર સપ્લાય કે નેટવર્ક સમસ્યા માટે ઝડપી મદદ.',
    faq_eyebrow: 'વારંવાર પૂછાતા પ્રશ્નો',
    faq_title: 'બુક કરતા પહેલા જરૂરી માહિતી',
    faq_desc: 'કોઈપણ પ્રશ્ન હોય તો +91 95865 66874 પર સીધો ફોન અથવા WhatsApp કરો.',
    contact_eyebrow: 'સંપર્ક કરો',
    contact_title: 'તમારા CCTV કામની વિગતો મોકલો',
    contact_desc: 'ફોર્મ ભરીને WhatsApp પર મેસેજ મોકલો. અમે ઝડપથી તમને યોગ્ય સલાહ અને ભાવ જણાવીશું.',
    lbl_phone: 'ફોન / WhatsApp',
    lbl_location: 'સ્થળ',
    val_location: 'રાજકોટ, ગુજરાત',
    lbl_time: 'સર્વિસ સમય',
    val_time: 'સર્વિસ માટે સમય નક્કી કરવા ફોન કરો',
    btn_clear: 'સાફ કરો',
    f_name: 'તમારું નામ *',
    f_phone: 'મોબાઇલ નંબર *',
    f_service: 'કઈ સર્વિસ જોઈએ છે? *',
    f_message: 'વધુ માહિતી',
    f_submit: 'WhatsApp પર પૂછપરછ મોકલો',
    f_note: 'આ ફોર્મ WhatsApp ખોલશે અને તમારો મેસેજ તૈયાર કરશે. કોઈ માહિતી વેબસાઇટના સર્વર પર સ્ટોર થતી નથી.',
    footer_desc: 'રાજકોટ, ગુજરાતમાં ઘર, ઓફિસ, દુકાન અને ગોડાઉન માટે CCTV કેમેરા, DVR/NVR, Networking અને Installation સર્વિસ.',
    footer_links: 'મેનુ',
    footer_services: 'સર્વિસ',
    footer_note: 'CCTV Camera · DVR/NVR · Networking',
    modal_wa: 'WhatsApp પર ભાવ પૂછો',
    modal_add: '+ લિસ્ટમાં ઉમેરો',
    name_ph: 'તમારું નામ લખો',
    msg_ph: 'તમારી જરૂરિયાત લખો (જેમ કે 4 કેમેરા ઘર માટે)',
    srv_placeholder: 'સર્વિસ પસંદ કરો',
    selected_prefix: 'પસંદ કરેલ:',
    toast_added: 'લિસ્ટમાં ઉમેર્યું:',
    toast_exists: 'પહેલેથી લિસ્ટમાં છે:',
    toast_cleared: 'લિસ્ટ સાફ થઈ ગયું.',
    err_name: 'કૃપા કરીને તમારું નામ લખો.',
    err_phone: 'કૃપા કરીને સાચો 10 અંકનો મોબાઇલ નંબર લખો.',
    err_service: 'કૃપા કરીને સર્વિસ પસંદ કરો.',
    ok_wa: 'WhatsApp ખુલી રહ્યું છે — તમે સીધો મેસેજ મોકલી શકો છો.',
    cam_unit: 'કેમેરા',
    days_unit: 'દિવસ',
  },
  en: {
    nav_services: 'Services',
    nav_products: 'Products',
    nav_planner: 'System Planner',
    nav_about: 'About',
    nav_faq: 'FAQ',
    nav_contact: 'Contact',
    nav_quote_list: 'List',
    nav_whatsapp: 'WhatsApp Us',
    hero_kicker: 'CCTV & Networking Services in Rajkot',
    hero_title: 'Smart CCTV solutions for your security',
    hero_subtitle: 'Reliable CCTV cameras, NVR/DVR setup, CAT6 networking, and clean installation for homes, offices, shops, and godowns — backed by post-install support.',
    hero_cta_primary: 'Get Free Consultation',
    hero_cta_secondary: 'Plan Your System',
    hero_call_label: 'Direct Call / WhatsApp:',
    hero_location: 'Rajkot, Gujarat',
    strip_1_title: 'Right Guidance',
    strip_1_desc: 'Tailored camera layout & advice',
    strip_2_title: 'Clean Fitting',
    strip_2_desc: 'Neat CAT6 & coaxial cabling',
    strip_3_title: 'Remote Setup',
    strip_3_desc: 'Mobile live view configuration',
    strip_4_title: 'Local Support',
    strip_4_desc: 'Help after installation',
    services_eyebrow: 'Our Services',
    services_title: 'Complete security & networking tailored to your site',
    services_desc: 'From site consultation and camera placement to tidy cabling, DVR/NVR recording, and mobile live view setup — we handle everything end to end.',
    services_cta: 'Ask About Service',
    products_eyebrow: 'Cameras & Equipment',
    products_title: 'Right hardware for every property and budget',
    products_desc: 'IP cameras, HD/AHD cameras, DVR/NVR recorders, PoE switches, surveillance HDDs, and installation accessories available.',
    filter_all: 'All',
    filter_camera: 'Cameras',
    filter_networking: 'Networking',
    filter_storage: 'Storage',
    specialty_eyebrow: 'Specialty Solutions',
    specialty_title: 'Built for wide yards & wire-free locations',
    btn_specs: 'Specs',
    btn_add_quote: '+ List',
    btn_ask_price: 'Ask Price',
    planner_eyebrow: 'System Planner',
    planner_title: 'Plan the right CCTV setup in 30 seconds',
    planner_desc: 'Pick camera count, system type, and recording days to see the recommended DVR/NVR channels, HDD storage, PoE switch, and estimated cabling.',
    est_property: 'Property Type',
    prop_home: 'Home / Villa',
    prop_shop: 'Shop',
    prop_office: 'Office',
    prop_warehouse: 'Godown / Warehouse',
    est_cam_count: 'Number of Cameras',
    est_system_type: 'Camera System Type',
    sys_hd: 'HD / AHD (DVR)',
    sys_ip: 'IP Camera (NVR)',
    sys_4k: '4K IP Ultra',
    est_days: 'Recording Backup Days',
    days_7: '7 Days',
    days_15: '15 Days',
    days_30: '30 Days',
    est_extras: 'Additional Needs',
    addon_mobile: 'Mobile Live View',
    addon_color: 'Color Night Vision',
    addon_audio: 'Audio Microphone',
    addon_lan: 'CAT6 / Wi-Fi Networking',
    sum_eyebrow: 'Recommended Setup',
    sum_note: 'Send this configuration directly to Nitin CCTV on WhatsApp for exact pricing.',
    spec_recorder: 'Recorder',
    spec_hdd: 'Storage (HDD)',
    spec_cable: 'Est. Cable',
    spec_poe: 'PoE / Power',
    btn_wa_quote: 'Ask Price on WhatsApp',
    btn_add_form: 'Add Details to Inquiry Form',
    about_eyebrow: 'Why Nitin CCTV?',
    about_title: 'Quality hardware, honest guidance & after-sales support',
    about_desc: 'Serving homes, shops, offices, and godowns in Rajkot with practical camera planning and neat, dependable installation.',
    why_1_t: 'Honest Advice',
    why_1_d: 'Clear guidance on camera count, placement, and the right system for your budget.',
    why_2_t: 'Neat Fitting',
    why_2_d: 'Tidy CAT6 and coaxial cable routing with secure wall and ceiling mounting.',
    why_3_t: 'Remote Viewing',
    why_3_d: 'Complete smartphone setup for live viewing and playback alerts from anywhere.',
    why_4_t: 'After-Sales Support',
    why_4_d: 'Fast troubleshooting for camera outages, HDD, power supply, and network issues.',
    faq_eyebrow: 'FAQ',
    faq_title: 'Quick answers before you book',
    faq_desc: 'Have a specific site requirement? Call or WhatsApp +91 95865 66874 directly.',
    contact_eyebrow: 'Contact Us',
    contact_title: 'Send your CCTV requirement',
    contact_desc: 'Fill in the form below to open a pre-filled WhatsApp message directly to Nitin CCTV for quick pricing and scheduling.',
    lbl_phone: 'Phone / WhatsApp',
    lbl_location: 'Location',
    val_location: 'Rajkot, Gujarat',
    lbl_time: 'Service Hours',
    val_time: 'Call to schedule site visit & installation',
    btn_clear: 'Clear',
    f_name: 'Your Name *',
    f_phone: 'Mobile Number *',
    f_service: 'Service Needed *',
    f_message: 'More Details',
    f_submit: 'Send Inquiry on WhatsApp',
    f_note: 'This form prepares a WhatsApp message directly on your device. No data is stored on any server.',
    footer_desc: 'CCTV camera sales, DVR/NVR setup, networking, and installation services for homes, offices, shops, and godowns in Rajkot, Gujarat.',
    footer_links: 'Menu',
    footer_services: 'Services',
    footer_note: 'CCTV Camera · DVR/NVR · Networking',
    modal_wa: 'Ask Price on WhatsApp',
    modal_add: '+ Add to List',
    name_ph: 'Enter your name',
    msg_ph: 'Describe your need (e.g., 4 cameras for home)',
    srv_placeholder: 'Select a service',
    selected_prefix: 'Selected:',
    toast_added: 'Added to list:',
    toast_exists: 'Already in list:',
    toast_cleared: 'Selection list cleared.',
    err_name: 'Please enter your name.',
    err_phone: 'Please enter a valid 10-digit mobile number.',
    err_service: 'Please select a service.',
    ok_wa: 'Opening WhatsApp with your message ready to send.',
    cam_unit: 'Cameras',
    days_unit: 'Days',
  },
};

/* ---------------- Services Data (exact 6 from Nitin CCTV zip) ---------------- */
const SERVICES = [
  {
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>`,
    title: { gu: 'CCTV Installation', en: 'CCTV Installation' },
    desc: {
      gu: 'ઘર, ઓફિસ, દુકાન અને ઇન્ડસ્ટ્રિયલ જગ્યા માટે કેમેરા ફિટિંગ અને સંપૂર્ણ સેટઅપ.',
      en: 'Clean camera mounting, cable routing, and setup for homes, offices, shops, and industrial sites.',
    },
  },
  {
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>`,
    title: { gu: 'DVR / NVR Setup', en: 'DVR / NVR Setup' },
    desc: {
      gu: 'DVR, NVR, Surveillance HDD અને રેકોર્ડિંગ સેટિંગ સાથે કેમેરા સિસ્ટમનું કન્ફિગરેશન.',
      en: 'Full recorder setup with surveillance HDD formatting, motion schedules, and playback testing.',
    },
  },
  {
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line></svg>`,
    title: { gu: 'Mobile Live View', en: 'Mobile Live View' },
    desc: {
      gu: 'ઇન્ટરનેટ દ્વારા મોબાઇલમાં લાઇવ કેમેરા જોવા અને પ્લેબેક માટે રિમોટ એક્સેસ સેટઅપ.',
      en: 'Secure remote viewing on Android & iPhone with live multi-camera grid and playback access.',
    },
  },
  {
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="16" y="16" width="6" height="6" rx="1"></rect><rect x="2" y="16" width="6" height="6" rx="1"></rect><rect x="9" y="2" width="6" height="6" rx="1"></rect><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"></path><path d="M12 12V8"></path></svg>`,
    title: { gu: 'Networking', en: 'Networking' },
    desc: {
      gu: 'LAN, CAT6 કેબલિંગ, PoE સ્વિચ, રાઉટર અને સ્થિર નેટવર્ક કનેક્શન સેટઅપ.',
      en: 'Structured LAN, CAT6 cabling, PoE switch mounting, router setup, and network troubleshooting.',
    },
  },
  {
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>`,
    title: { gu: 'Repair & Maintenance', en: 'Repair & Maintenance' },
    desc: {
      gu: 'કેમેરા બંધ થવા, કેબલ, પાવર સપ્લાય, HDD અને નેટવર્ક સંબંધિત સમસ્યાનું ઝડપી નિદાન.',
      en: 'Quick fault diagnosis for offline cameras, cable cuts, power adapters, HDD, and network drops.',
    },
  },
  {
    icon: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"></path><path d="M5 21V7l8-4v18"></path><path d="M19 21V11l-6-4"></path><line x1="9" y1="9" x2="9" y2="9.01"></line><line x1="9" y1="13" x2="9" y2="13.01"></line></svg>`,
    title: { gu: 'Site Consultation', en: 'Site Consultation' },
    desc: {
      gu: 'સાઇટ પ્રમાણે કેમેરાની સંખ્યા, યોગ્ય જગ્યા અને બજેટ મુજબ સિસ્ટમ અંગે માર્ગદર્શન.',
      en: 'On-site inspection to plan camera angles, eliminate blind spots, and pick the best recorder.',
    },
  },
];

/* ---------------- Product Catalog Data ---------------- */
const PRODUCTS = [
  {
    id: 'ip-camera',
    category: 'camera',
    image: 'images/cam-dome.jpg',
    badge: 'IP / PoE',
    catLabel: { gu: 'IP કેમેરા', en: 'IP Camera' },
    name: { gu: 'IP Dome / Network Camera', en: 'IP Dome / Network Camera' },
    summary: {
      gu: 'નેટવર્ક આધારિત સ્પષ્ટ વિડિયો, PoE સપોર્ટ અને આધુનિક સિક્યુરિટી ફીચર્સ.',
      en: 'Network-based crisp HD/4K video with single-cable PoE support and smart motion alerts.',
    },
    chips: ['2MP / 4MP / 8MP', 'PoE', 'IR / Color'],
    specs: {
      'Type': 'Indoor / Outdoor Vandal Dome',
      'Resolution Options': '2MP, 4MP, 8MP (4K)',
      'Connectivity': 'CAT6 Ethernet (PoE)',
      'Night Vision': 'Smart IR / Full-Color Options',
      'Audio': 'Optional Built-in Mic',
      'Best For': 'Homes, Offices, Retail Stores',
    },
  },
  {
    id: 'hd-ahd-camera',
    category: 'camera',
    image: 'images/cam-bullet.jpg',
    badge: 'HD / AHD',
    catLabel: { gu: 'HD / AHD કેમેરા', en: 'HD / AHD Camera' },
    name: { gu: 'HD / AHD Outdoor Bullet', en: 'HD / AHD Outdoor Bullet' },
    summary: {
      gu: 'ઘર, દુકાન અને બહારના દરવાજા માટે વિવિધ રિઝોલ્યુશનના વિશ્વસનીય કેમેરા.',
      en: 'Dependable weatherproof bullet cameras ideal for gates, shops, parking, and exterior walls.',
    },
    chips: ['HD / 5MP', 'Weatherproof', 'Long-Range IR'],
    specs: {
      'Type': 'Outdoor Bullet Camera',
      'Compatibility': 'Standard Coaxial DVR Systems',
      'Night Vision': 'Up to 20–40 m IR / Dual Light',
      'Enclosure': 'Weather-Resistant Metal / ABS',
      'Power': '12V DC Power Supply',
      'Best For': 'Gates, Shops & Existing Cabling Upgrades',
    },
  },
  {
    id: 'color-night-turret',
    category: 'camera',
    image: 'images/cam-turret.jpg',
    badge: 'Color Night',
    catLabel: { gu: 'નાઇટ વિઝન કેમેરા', en: 'Night Vision Camera' },
    name: { gu: 'Color Night Vision Turret', en: 'Color Night Vision Turret' },
    summary: {
      gu: 'રાત્રે પણ સ્પષ્ટ રંગીન વિડિયો અને ચહેરા/વાહનની સારી ઓળખ માટે.',
      en: 'Low-light warm-LED optics for clear color details around entrances and streets at night.',
    },
    chips: ['Color 24/7', 'Wide Angle', 'Mic Option'],
    specs: {
      'Type': 'Eyeball Turret Camera',
      'Night Mode': 'Full-Color LED in Low Light',
      'Audio': 'Built-in Microphone Options',
      'Format': 'Available in IP & HD/AHD',
      'Mounting': 'Wall or Ceiling Mount',
      'Best For': 'Driveways, Entrances & Showrooms',
    },
  },
  {
    id: 'dvr-nvr',
    category: 'recorder',
    image: 'images/cam-nvr.jpg',
    badge: '4 / 8 / 16 / 32 Ch',
    catLabel: { gu: 'DVR / NVR', en: 'DVR / NVR' },
    name: { gu: 'DVR / NVR Recorder Systems', en: 'DVR / NVR Recorder Systems' },
    summary: {
      gu: 'વિડિયો રેકોર્ડિંગ, HDD સ્ટોરેજ, HDMI TV વ્યૂ અને મોબાઇલ રિમોટ એક્સેસ માટે.',
      en: 'Central recording appliances with H.265 compression, HDMI monitor output, and mobile viewing.',
    },
    chips: ['DVR & NVR', 'H.265+', 'Mobile App'],
    specs: {
      'Channel Options': '4, 8, 16 & 32 Channels',
      'Video Output': 'HDMI & VGA for TV / Monitor',
      'Storage Bays': 'Single or Dual SATA HDD',
      'Remote Access': 'Android, iOS & Desktop Apps',
      'Recording Modes': '24/7 Continuous / Motion Trigger',
      'Best For': 'All Wired CCTV Installations',
    },
  },
  {
    id: 'poe-switch',
    category: 'networking',
    image: 'images/poe-switch.jpg',
    badge: 'Networking',
    catLabel: { gu: 'PoE સ્વિચ', en: 'PoE Switch' },
    name: { gu: 'PoE Network Switch & CAT6', en: 'PoE Network Switch & CAT6' },
    summary: {
      gu: 'IP કેમેરા માટે એક જ CAT6 કેબલમાં નેટવર્ક અને પાવર કનેક્શન તથા એસેસરીઝ.',
      en: 'Powers and connects IP cameras over a single CAT6 run—paired with connectors, boxes & racks.',
    },
    chips: ['4 / 8 / 16 Port', 'CAT6 Cable', 'Junction Box'],
    specs: {
      'Port Options': '4, 8, 16 Port PoE + Uplink',
      'Supported Cable': 'Pure Copper CAT6 LAN Cable',
      'Accessories': 'RJ45/BNC, PVC Boxes, Power Supply',
      'Protection': 'Built-in Surge Stability Options',
      'Use Case': 'IP CCTV & Office LAN Networks',
    },
  },
  {
    id: 'surveillance-hdd',
    category: 'storage',
    image: 'images/hdd.jpg',
    badge: '24/7 Storage',
    catLabel: { gu: 'Surveillance HDD', en: 'Surveillance HDD' },
    name: { gu: 'Surveillance Hard Disk (HDD)', en: 'Surveillance Hard Disk (HDD)' },
    summary: {
      gu: 'CCTV ના સતત 24/7 રેકોર્ડિંગ માટે યોગ્ય ક્ષમતાના સ્ટોરેજ વિકલ્પો.',
      en: 'Purpose-built 24/7 surveillance drives sized to match your camera count and backup days.',
    },
    chips: ['1 TB – 8 TB+', '24/7 Duty', 'SATA 3.5"'],
    specs: {
      'Capacity Options': '1 TB, 2 TB, 4 TB, 6 TB, 8 TB',
      'Drive Class': '24/7 Surveillance Rated SATA',
      'Compatibility': 'All DVR & NVR Recorders',
      'Backup Planning': '7 / 15 / 30+ Days Retention',
      'Best For': 'Reliable Continuous Playback',
    },
  },
];

const SPECIALTY_PRODUCTS = [
  {
    id: 'ptz-camera',
    image: 'images/cam-ptz.jpg',
    badge: '360° Zoom',
    catLabel: { gu: 'PTZ કેમેરા', en: 'PTZ Camera' },
    name: { gu: 'PTZ Speed Dome Camera', en: 'PTZ Speed Dome Camera' },
    summary: {
      gu: 'મોટા ગોડાઉન, ફેક્ટરી યાર્ડ અને પાર્કિંગ માટે 360° ફરતો અને ઝૂમ થતો કેમેરા.',
      en: 'Motorized pan-tilt-zoom coverage for wide factory yards, godowns, and parking areas.',
    },
    specs: {
      'Movement': '360° Pan · Tilt · Optical Zoom',
      'Ideal Locations': 'Warehouses, Societies & Yards',
      'Control': 'Mobile App & NVR Joystick',
      'Housing': 'Outdoor Weather-Protected',
    },
  },
  {
    id: 'solar-camera',
    image: 'images/cam-solar.jpg',
    badge: 'Wire-Free',
    catLabel: { gu: 'સોલાર / Wi-Fi', en: 'Solar / Wi-Fi' },
    name: { gu: 'Solar & Wireless Camera', en: 'Solar & Wireless Camera' },
    summary: {
      gu: 'ફાર્મહાઉસ, કન્સ્ટ્રક્શન સાઇટ અને જ્યાં કેબલ શક્ય ન હોય તેવી જગ્યા માટે.',
      en: 'Ideal for farms, construction sites, rooftops, and gates where running cables is difficult.',
    },
    specs: {
      'Power': 'Solar Panel + Built-in Battery',
      'Connectivity': 'Wi-Fi or 4G SIM Variants',
      'Storage': 'Memory Card / Cloud Options',
      'Installation': 'Quick Wall or Pole Mount',
    },
  },
];

/* ---------------- FAQ Data (GU / EN) ---------------- */
const FAQS = [
  {
    q: {
      gu: 'શું ઇન્ટરનેટ બંધ થાય તો પણ CCTV રેકોર્ડિંગ ચાલુ રહે છે?',
      en: 'Do CCTV cameras keep recording if the internet goes down?',
    },
    a: {
      gu: 'હા. બધી DVR/NVR સિસ્ટમ ઇન્ટરનેટ વગર પણ હાર્ડ ડિસ્કમાં 24/7 રેકોર્ડિંગ કરે છે. ઇન્ટરનેટ ફક્ત બહારથી મોબાઇલમાં લાઇવ જોવા માટે જરૂરી છે.',
      en: 'Yes. Wired DVR/NVR systems record 24/7 directly to the local hard disk without internet. Internet is only needed for remote viewing on your phone from outside.',
    },
  },
  {
    q: {
      gu: 'મોબાઇલમાં લાઇવ કેમેરા કેવી રીતે જોઈ શકાય?',
      en: 'How can I watch live cameras on my mobile phone?',
    },
    a: {
      gu: 'ઇન્સ્ટોલેશન સમયે અમે તમારા Android અથવા iPhone માં ઓફિશિયલ એપ સેટઅપ કરી આપીએ છીએ અને લાઇવ વ્યૂ તથા જૂનું રેકોર્ડિંગ જોવાની રીત સમજાવીએ છીએ.',
      en: 'During installation we configure the official viewing app on your Android or iPhone and walk you through live view and playback export.',
    },
  },
  {
    q: {
      gu: 'HD/AHD અને IP કેમેરામાં શું તફાવત છે?',
      en: 'What is the difference between HD/AHD and IP cameras?',
    },
    a: {
      gu: 'HD/AHD કેમેરા બજેટ ફ્રેન્ડલી છે અને કોએક્સિયલ કેબલથી DVR સાથે જોડાય છે. IP કેમેરા CAT6 કેબલ અને NVR/PoE પર ચાલે છે અને વધુ સ્પષ્ટ ક્લેરિટી તથા સ્માર્ટ ફીચર્સ આપે છે.',
      en: 'HD/AHD cameras are budget-friendly and connect to a DVR via coaxial cable. IP cameras run on CAT6 with an NVR/PoE switch, delivering sharper clarity and flexible network expansion.',
    },
  },
  {
    q: {
      gu: 'જૂના કેમેરા બંધ હોય કે કેબલ તૂટી ગયો હોય તો રિપેરિંગ થાય છે?',
      en: 'Do you repair existing cameras, cables, or power issues?',
    },
    a: {
      gu: 'હા. કેમેરા બંધ થવા, DVR/NVR બીપ થવું, હાર્ડ ડિસ્કની સમસ્યા, પાવર સપ્લાય અને કેબલ ફોલ્ટ જેવા રિપેરિંગ કામ અમે રાજકોટમાં કરીએ છીએ.',
      en: 'Yes. We diagnose and fix offline cameras, recorder issues, failed hard disks, power adapters, and damaged cables across Rajkot.',
    },
  },
  {
    q: {
      gu: 'કેમેરા સિવાય CAT6 નેટવર્કિંગ અને Wi-Fi કામ પણ કરો છો?',
      en: 'Do you also handle CAT6 networking and Wi-Fi setup?',
    },
    a: {
      gu: 'હા. ઘર, દુકાન અને ઓફિસ માટે LAN, CAT6 કેબલિંગ, PoE સ્વિચ અને રાઉટર સેટઅપ સર્વિસ ઉપલબ્ધ છે.',
      en: 'Yes. We handle structured LAN, CAT6 cabling, PoE switches, and router setup for homes, retail stores, and offices.',
    },
  },
];

/* ---------------- State ---------------- */
const state = {
  lang: 'gu',
  activeFilter: 'all',
  quoteItems: [],
  activeModalId: null,
  planner: {
    property: 'home',
    cameras: 4,
    system: 'ip',
    days: 15,
    mobile: true,
    colorNight: false,
    audio: false,
    lan: false,
  },
};

/* ---------------- Helpers ---------------- */
const t = (key) => I18N[state.lang][key] || key;

function buildWhatsAppURL(text) {
  return `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

function getAllItems() {
  return [...PRODUCTS, ...SPECIALTY_PRODUCTS];
}

/* ---------------- Apply Language Translations ---------------- */
function applyLanguage(lang) {
  state.lang = lang;
  document.documentElement.lang = lang;

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (I18N[lang][key]) el.textContent = I18N[lang][key];
  });

  document.getElementById('customerName').placeholder = t('name_ph');
  document.getElementById('message').placeholder = t('msg_ph');
  const firstOpt = document.querySelector('#service option[value=""]');
  if (firstOpt) firstOpt.textContent = t('srv_placeholder');

  renderServices();
  renderProducts();
  renderSpecialty();
  renderFAQs();
  updatePlanner();
  updateQuoteUI();
}

/* ---------------- Render Sections ---------------- */
function renderServices() {
  const grid = document.getElementById('servicesGrid');
  grid.innerHTML = SERVICES.map(
    (srv) => `
    <article class="service-card">
      <div class="service-card-icon" aria-hidden="true">${srv.icon}</div>
      <h3>${srv.title[state.lang]}</h3>
      <p>${srv.desc[state.lang]}</p>
    </article>
  `
  ).join('');
}

function renderProducts() {
  const grid = document.getElementById('productGrid');
  const filtered =
    state.activeFilter === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === state.activeFilter);

  grid.innerHTML = filtered
    .map((p) => {
      const title = p.name[state.lang];
      const waMsg =
        state.lang === 'gu'
          ? `નમસ્તે ${BUSINESS_CONFIG.brandName}, મને "${title}" નો ભાવ અને માહિતી જણાવશો.`
          : `Hi ${BUSINESS_CONFIG.brandName}, please share the price and availability for "${title}".`;
      return `
      <article class="product-card" data-product-id="${p.id}">
        <div class="product-media">
          <img src="${p.image}" alt="${title}" loading="lazy" />
        </div>
        <div class="product-body">
          <div class="product-meta">
            <span class="product-category">${p.catLabel[state.lang]}</span>
            <span class="product-rating">${p.badge}</span>
          </div>
          <h3 class="product-title">${title}</h3>
          <p class="product-summary">${p.summary[state.lang]}</p>
          <div class="product-specs">
            ${p.chips.map((c) => `<span class="spec-chip">${c}</span>`).join('')}
          </div>
          <div class="product-footer">
            <a href="${buildWhatsAppURL(waMsg)}" target="_blank" rel="noopener noreferrer" class="link-btn" style="text-decoration:none;">
              ${t('btn_ask_price')} →
            </a>
            <div class="product-actions">
              <button type="button" class="btn btn--secondary btn--sm" data-action="specs" data-id="${p.id}">${t('btn_specs')}</button>
              <button type="button" class="btn btn--primary btn--sm" data-action="add-quote" data-id="${p.id}">${t('btn_add_quote')}</button>
            </div>
          </div>
        </div>
      </article>
    `;
    })
    .join('');
}

function renderSpecialty() {
  const grid = document.getElementById('specialtyGrid');
  grid.innerHTML = SPECIALTY_PRODUCTS.map((item) => {
    const title = item.name[state.lang];
    return `
      <article class="specialty-card">
        <div class="specialty-media">
          <img src="${item.image}" alt="${title}" loading="lazy" />
        </div>
        <div class="specialty-body">
          <div class="product-meta">
            <span class="product-category">${item.catLabel[state.lang]}</span>
            <span class="product-rating">${item.badge}</span>
          </div>
          <h4 class="product-title">${title}</h4>
          <p class="product-summary" style="margin-bottom:14px;">${item.summary[state.lang]}</p>
          <div class="product-actions">
            <button type="button" class="btn btn--secondary btn--sm" data-action="specs" data-id="${item.id}">${t('btn_specs')}</button>
            <button type="button" class="btn btn--primary btn--sm" data-action="add-quote" data-id="${item.id}">${t('btn_add_quote')}</button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function renderFAQs() {
  const list = document.getElementById('faqList');
  list.innerHTML = FAQS.map(
    (faq, idx) => `
    <div class="faq-item ${idx === 0 ? 'is-open' : ''}">
      <button type="button" class="faq-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}">
        <span>${faq.q[state.lang]}</span>
        <svg class="faq-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
      </button>
      <div class="faq-panel">
        <div class="faq-panel-inner">
          <p class="faq-answer">${faq.a[state.lang]}</p>
        </div>
      </div>
    </div>
  `
  ).join('');
}

/* ---------------- Quote List Management ---------------- */
function updateQuoteUI() {
  document.getElementById('quoteCount').textContent = String(state.quoteItems.length);
  const bar = document.getElementById('selectedItemsBar');
  const text = document.getElementById('selectedItemsText');
  if (state.quoteItems.length > 0) {
    bar.hidden = false;
    text.textContent = `${t('selected_prefix')} ${state.quoteItems.join(', ')}`;
  } else {
    bar.hidden = true;
    text.textContent = '';
  }
}

function addItemToQuote(label) {
  if (!state.quoteItems.includes(label)) {
    state.quoteItems.push(label);
    updateQuoteUI();
    showToast(`${t('toast_added')} ${label}`);
  } else {
    showToast(`${t('toast_exists')} ${label}`);
  }
}

/* ---------------- Spec Modal ---------------- */
function openSpecModal(id) {
  const item = getAllItems().find((p) => p.id === id);
  if (!item) return;

  state.activeModalId = id;
  const title = item.name[state.lang];
  document.getElementById('modalImage').src = item.image;
  document.getElementById('modalImage').alt = title;
  document.getElementById('modalCategory').textContent = item.catLabel[state.lang];
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalDescription').textContent = item.summary[state.lang];

  document.getElementById('modalSpecsTable').innerHTML = Object.entries(item.specs)
    .map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`)
    .join('');

  const waMsg =
    state.lang === 'gu'
      ? `નમસ્તે ${BUSINESS_CONFIG.brandName}, મને "${title}" નો ભાવ અને વધુ માહિતી જોઈએ છે.`
      : `Hi ${BUSINESS_CONFIG.brandName}, please share price and details for "${title}".`;
  document.getElementById('modalWaBtn').href = buildWhatsAppURL(waMsg);

  document.getElementById('specModal').hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeSpecModal() {
  document.getElementById('specModal').hidden = true;
  document.body.style.overflow = '';
  state.activeModalId = null;
}

/* ---------------- Interactive System Planner ---------------- */
function updatePlanner() {
  const { property, cameras, system, days, mobile, colorNight, audio, lan } = state.planner;

  const isIP = system !== 'hd';
  let channels = 4;
  if (cameras > 4 && cameras <= 8) channels = 8;
  else if (cameras > 8 && cameras <= 16) channels = 16;
  else if (cameras > 16) channels = 32;

  const recorderLabel = `${channels}-Ch ${isIP ? 'NVR' : 'DVR'}`;
  const poeLabel = isIP ? `${channels}-Port PoE` : `12V SMPS`;

  // Storage sizing estimate (GB/camera/day H.265)
  const gbPerDay = system === 'hd' ? 16 : system === 'ip' ? 24 : 42;
  const rawTB = (cameras * gbPerDay * days) / 1000;
  const tiers = [1, 2, 4, 6, 8, 12, 16];
  const hddTB = tiers.find((tier) => tier >= rawTB) || 16;

  // Cabling allowance estimate
  const metersPerCam = { home: 18, shop: 15, office: 20, warehouse: 26 }[property];
  const cableMeters = Math.round((cameras * metersPerCam) / 10) * 10;
  const cableType = isIP ? 'CAT6' : '3+1 Coax';

  const sysTitle = system === 'hd' ? 'HD/AHD' : system === 'ip' ? 'IP' : '4K IP';
  document.getElementById('estCameraCountVal').textContent = `${cameras} ${t('cam_unit')}`;
  document.getElementById('estHeadline').textContent = `${cameras}-Cam ${sysTitle}`;
  document.getElementById('estRecorderSpec').textContent = recorderLabel;
  document.getElementById('estStorageSpec').textContent = `${hddTB} TB HDD`;
  document.getElementById('estCableSpec').textContent = `~${cableMeters} m`;
  document.getElementById('estPoeSpec').textContent = poeLabel;

  const checklist = [
    { label: state.lang === 'gu' ? 'કેમેરા' : 'Cameras', value: `${cameras} × ${sysTitle}` },
    { label: state.lang === 'gu' ? 'કેબલ પ્રકાર' : 'Cable Type', value: `${cableType} (~${cableMeters} m)` },
    { label: state.lang === 'gu' ? 'રેકોર્ડિંગ' : 'Recording', value: `${days} ${t('days_unit')}` },
  ];

  const extras = [];
  if (mobile) extras.push(t('addon_mobile'));
  if (colorNight) extras.push(t('addon_color'));
  if (audio) extras.push(t('addon_audio'));
  if (lan) extras.push(t('addon_lan'));
  if (extras.length) {
    checklist.push({ label: state.lang === 'gu' ? 'વધારાનું' : 'Add-ons', value: extras.join(', ') });
  }

  document.getElementById('estChecklist').innerHTML = checklist
    .map((r) => `<div class="breakdown-row"><span>${r.label}</span><strong>${r.value}</strong></div>`)
    .join('');

  const propMap = {
    home: state.lang === 'gu' ? 'ઘર / વિલા' : 'Home / Villa',
    shop: state.lang === 'gu' ? 'દુકાન' : 'Shop',
    office: state.lang === 'gu' ? 'ઓફિસ' : 'Office',
    warehouse: state.lang === 'gu' ? 'ગોડાઉન' : 'Warehouse / Godown',
  };

  const waMessage =
    state.lang === 'gu'
      ? `નમસ્તે ${BUSINESS_CONFIG.brandName},\nમારે આ CCTV સેટઅપ માટે ભાવ જોઈએ છે:\n• જગ્યા: ${propMap[property]}\n• કેમેરા: ${cameras} × ${sysTitle}\n• રેકોર્ડર: ${recorderLabel}\n• સ્ટોરેજ: ${hddTB} TB HDD (${days} દિવસ)\n• અંદાજિત કેબલ: ~${cableMeters} m ${cableType}\n• જરૂરિયાત: ${extras.length ? extras.join(', ') : 'સ્ટાન્ડર્ડ'}\nકૃપા કરીને સચોટ ક્વોટેશન આપશો.`
      : `Hi ${BUSINESS_CONFIG.brandName},\nI need a quote for this CCTV setup:\n• Property: ${propMap[property]}\n• Cameras: ${cameras} × ${sysTitle}\n• Recorder: ${recorderLabel}\n• Storage: ${hddTB} TB HDD (${days} days)\n• Est. Cable: ~${cableMeters} m ${cableType}\n• Needs: ${extras.length ? extras.join(', ') : 'Standard'}\nPlease share the exact quotation.`;

  document.getElementById('whatsappEstimateBtn').href = buildWhatsAppURL(waMessage);
  return { propLabel: propMap[property], cameras, sysTitle, recorderLabel, hddTB, days, cableMeters, cableType, extras };
}

/* ---------------- Init ---------------- */
function init() {
  document.getElementById('currentYear').textContent = String(new Date().getFullYear());
  applyLanguage('gu');

  // Language switcher buttons
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  // Sticky header elevation & active nav highlight
  const header = document.getElementById('siteHeader');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = navLinks.map((l) => document.querySelector(l.getAttribute('href'))).filter(Boolean);

  window.addEventListener(
    'scroll',
    () => {
      header.classList.toggle('is-scrolled', window.scrollY > 20);
      const pos = window.scrollY + 130;
      let activeId = '';
      for (const s of sections) {
        if (pos >= s.offsetTop) activeId = s.id;
      }
      navLinks.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === `#${activeId}`));
    },
    { passive: true }
  );

  // Mobile Menu Drawer
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  const closeMobile = () => {
    mobileNav.classList.remove('is-open');
    mobileNav.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  menuToggle.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('is-open');
    mobileNav.setAttribute('aria-hidden', String(!open));
    menuToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });

  mobileNav.addEventListener('click', (e) => {
    if (e.target === mobileNav || e.target.closest('a')) closeMobile();
  });

  // Product Filter Tabs
  document.querySelectorAll('.filter-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach((tEl) => {
        tEl.classList.remove('is-active');
        tEl.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      state.activeFilter = tab.dataset.filter;
      renderProducts();
    });
  });

  // Delegated click handler for product & specialty cards
  const handleCardAction = (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const item = getAllItems().find((p) => p.id === btn.dataset.id);
    if (!item) return;
    if (btn.dataset.action === 'specs') openSpecModal(item.id);
    if (btn.dataset.action === 'add-quote') addItemToQuote(item.name[state.lang]);
  };
  document.getElementById('productGrid').addEventListener('click', handleCardAction);
  document.getElementById('specialtyGrid').addEventListener('click', handleCardAction);

  // Modal Controls
  document.getElementById('modalCloseBtn').addEventListener('click', closeSpecModal);
  document.getElementById('specModal').addEventListener('click', (e) => {
    if (e.target.id === 'specModal') closeSpecModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !document.getElementById('specModal').hidden) closeSpecModal();
  });
  document.getElementById('modalAddQuoteBtn').addEventListener('click', () => {
    const item = getAllItems().find((p) => p.id === state.activeModalId);
    if (item) addItemToQuote(item.name[state.lang]);
    closeSpecModal();
  });

  // Header quote pill scrolls to contact
  document.getElementById('headerQuoteBtn').addEventListener('click', () => {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('clearQuoteItemsBtn').addEventListener('click', () => {
    state.quoteItems = [];
    updateQuoteUI();
    showToast(t('toast_cleared'));
  });

  // Planner option buttons
  const bindGroup = (id, dataKey, stateKey, transform = (v) => v) => {
    const el = document.getElementById(id);
    el.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      el.querySelectorAll('button').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      state.planner[stateKey] = transform(btn.dataset[dataKey]);
      updatePlanner();
    });
  };
  bindGroup('estPropertyOptions', 'property', 'property');
  bindGroup('estSystemOptions', 'system', 'system');
  bindGroup('estDaysOptions', 'days', 'days', Number);

  document.getElementById('estCameraCount').addEventListener('input', (e) => {
    state.planner.cameras = Number(e.target.value);
    updatePlanner();
  });

  const addonMap = {
    addonMobile: 'mobile',
    addonColorNight: 'colorNight',
    addonAudio: 'audio',
    addonLan: 'lan',
  };
  Object.entries(addonMap).forEach(([id, key]) => {
    document.getElementById(id).addEventListener('change', (e) => {
      state.planner[key] = e.target.checked;
      updatePlanner();
    });
  });

  document.getElementById('applyEstimateBtn').addEventListener('click', () => {
    const p = updatePlanner();
    document.getElementById('service').value = 'CCTV Installation';
    document.getElementById('message').value =
      `${p.propLabel} — ${p.cameras} × ${p.sysTitle}, ${p.recorderLabel}, ${p.hddTB} TB HDD (${p.days} ${t('days_unit')}), ~${p.cableMeters} m ${p.cableType}` +
      (p.extras.length ? ` | ${p.extras.join(', ')}` : '');
    addItemToQuote(`${p.cameras}-Cam ${p.sysTitle}`);
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  });

  // FAQ Accordion
  document.getElementById('faqList').addEventListener('click', (e) => {
    const trigger = e.target.closest('.faq-trigger');
    if (!trigger) return;
    const item = trigger.closest('.faq-item');
    const willOpen = !item.classList.contains('is-open');

    document.querySelectorAll('.faq-item').forEach((other) => {
      other.classList.remove('is-open');
      other.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
    });

    if (willOpen) {
      item.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
    }
  });

  // WhatsApp Lead Form (no backend required, matching README.txt)
  const form = document.getElementById('leadForm');
  const feedback = document.getElementById('formFeedback');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('customerName').value.trim();
    const phone = document.getElementById('customerPhone').value.trim();
    const service = document.getElementById('service').value;
    const message = document.getElementById('message').value.trim();

    if (name.length < 2) {
      feedback.className = 'form-feedback is-error';
      feedback.textContent = t('err_name');
      feedback.hidden = false;
      document.getElementById('customerName').focus();
      return;
    }

    if (phone.replace(/\D/g, '').length < 10) {
      feedback.className = 'form-feedback is-error';
      feedback.textContent = t('err_phone');
      feedback.hidden = false;
      document.getElementById('customerPhone').focus();
      return;
    }

    if (!service) {
      feedback.className = 'form-feedback is-error';
      feedback.textContent = t('err_service');
      feedback.hidden = false;
      document.getElementById('service').focus();
      return;
    }

    const lines =
      state.lang === 'gu'
        ? [
            `નમસ્તે ${BUSINESS_CONFIG.brandName},`,
            `મારું નામ: ${name}`,
            `મોબાઇલ: ${phone}`,
            `સર્વિસ: ${service}`,
            state.quoteItems.length ? `પસંદ કરેલ: ${state.quoteItems.join(', ')}` : null,
            message ? `વિગત: ${message}` : null,
          ].filter(Boolean)
        : [
            `Hi ${BUSINESS_CONFIG.brandName},`,
            `Name: ${name}`,
            `Mobile: ${phone}`,
            `Service: ${service}`,
            state.quoteItems.length ? `Selected: ${state.quoteItems.join(', ')}` : null,
            message ? `Details: ${message}` : null,
          ].filter(Boolean);

    feedback.className = 'form-feedback is-success';
    feedback.textContent = t('ok_wa');
    feedback.hidden = false;
    window.open(buildWhatsAppURL(lines.join('\n')), '_blank', 'noopener,noreferrer');
  });
}

document.addEventListener('DOMContentLoaded', init);
