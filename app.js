// app.js

const ALL_COUNTRIES = [
  { name: "India", code: "+91", flag: "🇮🇳", regex: /^[6-9]\d{9}$/, message: "Must be 10 digits starting with 6, 7, 8, or 9." },
  { name: "United States", code: "+1", flag: "🇺🇸", regex: /^[2-9]\d{9}$/, message: "Must be 10 digits starting with 2-9." },
  { name: "United Kingdom", code: "+44", flag: "🇬🇧", regex: /^7\d{9}$/, message: "Must be 10 digits starting with 7." },
  { name: "United Arab Emirates", code: "+971", flag: "🇦🇪", regex: /^5\d{8}$/, message: "Must be 9 digits starting with 5." },
  { name: "Australia", code: "+61", flag: "🇦🇺", regex: /^[45]\d{8}$/, message: "Must be 9 digits starting with 4 or 5." },
  { name: "Singapore", code: "+65", flag: "🇸🇬", regex: /^[89]\d{7}$/, message: "Must be 8 digits starting with 8 or 9." },
  { name: "Germany", code: "+49", flag: "🇩🇪", regex: /^1[567]\d{8,9}$/, message: "Must be 10-11 digits starting with 15, 16, or 17." }
];

const INDIAN_BANKS = [
  { name: "State Bank of India (SBI)", code: "SBI" },
  { name: "HDFC Bank", code: "HDFC" },
  { name: "ICICI Bank", code: "ICICI" },
  { name: "Axis Bank", code: "AXIS" },
  { name: "Kotak Mahindra Bank", code: "KOTAK" },
  { name: "Punjab National Bank (PNB)", code: "PNB" },
  { name: "Bank of Baroda (BOB)", code: "BOB" },
  { name: "Canara Bank", code: "CANARA" },
  { name: "Union Bank of India", code: "UNION" },
  { name: "IndusInd Bank", code: "INDUSIND" },
  { name: "Yes Bank", code: "YES" },
  { name: "IDFC First Bank", code: "IDFC" },
  { name: "Federal Bank", code: "FEDERAL" },
  { name: "Indian Bank", code: "INDIAN" },
  { name: "Bank of India", code: "BOI" },
  { name: "Central Bank of India", code: "CBI" },
  { name: "UCO Bank", code: "UCO" },
  { name: "Indian Overseas Bank", code: "IOB" }
];

// Multilingual Translations Dictionary
const TRANSLATIONS = {
  en: {
    tagline_gradient: "client connections",
    tagline_desc: "Automate birthday wishes, scheduling sequences, purchase triggers, and remarks. A classy dashboard designed for the next generation of business owners.",
    welcome: "Welcome back, boss.",
    login_subtitle: "Sign in to your automation hub.",
    email_or_phone_label: "Registered Email or Phone *",
    email_or_phone_placeholder: "boss@zeva.app or +9199...",
    password_label: "Password *",
    password_placeholder: "••••••••",
    forgot: "Forgot Password?",
    signin_btn: "Sign In",
    no_account: "New to Zeva?",
    join: "Join the flow.",
    signup_subtitle: "Start automating your business campaigns.",
    full_name_label: "Full Name *",
    full_name_placeholder: "e.g. Ritu Shah",
    email_label: "Email Address *",
    email_placeholder: "ritu@zeva.app",
    phone_number_label: "Phone Number *",
    phone_placeholder: "9876543210",
    choose_password_label: "Choose Password *",
    password_strength_err: "⚠️ Must be 8+ chars with uppercase, lowercase, digit & symbol.",
    get_started_btn: "Get Started",
    already_member: "Already have an account?",
    login: "Sign in",
    forgot_title: "Recover Account.",
    forgot_subtitle: "Find your credentials in seconds.",
    forgot_input_label: "Registered Email or Phone Number",
    forgot_input_placeholder: "Enter email or phone number",
    verify_identity: "Verify Identity",
    remember_password: "Remember your password?",
    otp_verify_title: "OTP Verification",
    otp_verify_subtitle: "We have simulated a 4-digit code. Enter it below to proceed.",
    otp_input_label: "4-Digit Verification Code *",
    otp_error_msg: "⚠️ Incorrect OTP code. Try again.",
    confirm_verify: "Confirm Verification",
    otp_no_code: "Didn't receive code?",
    otp_resend: "Resend OTP",
    update_password: "Update Password",
    dashboard: "Dashboard",
    clients: "Client Directory",
    automations: "Automations",
    calendar: "Scheduler Calendar",
    visits: "Customer Visits",
    admin: "Owner Access",
    settings: "Settings",
    active_workspace: "Active workspace",
    logout: "Logout",
    workspace_overview: "Workspace Overview",
    system_date: "System Date",
    welcome_boss: "Welcome back, boss.",
    dashboard_desc: "All systems are functioning in operational green status. Below are real-time simulation dispatches and quick stats updates.",
    stat_clients_label: "Client Directory",
    stat_clients_meta: "Active clients profile list",
    stat_birthday_label: "Active Wishes",
    stat_birthday_meta: "Client campaign dates set",
    stat_visits_label: "Total Visits",
    stat_visits_meta: "Visits greetings sent",
    stat_scheduled_label: "Scheduled Runs",
    stat_scheduled_meta: "Automations set to delay",
    activity_logs_title: "⚡ Zeva Automation Terminal Activity Logs",
    operational_badge: "SYSTEM OPERATIONAL",
    channels_status_title: "🔌 Connected Communication Pipelines",
    add_profile_btn: "Add Profile",
    col_name: "Client Name",
    col_phone: "Phone Number",
    col_birthday: "Birthday",
    col_anniversary: "Anniversary",
    col_purchase: "Date of Purchase",
    col_address: "Address",
    col_frequency: "Follow-up Frequency",
    col_remarks: "Remarks",
    col_actions: "Actions",
    flows_panel_title: "🚀 Zapier/Pabbly Style Automation Workflows",
    flows_panel_desc: "Click on any workflow card to customize timing thresholds, delivery channels, and message templates.",
    bday_campaigns_title: "Birthday Campaigns",
    bday_campaigns_desc: "Manage automated greeting wishes for client birthdays.",
    active: "Active",
    enable_bday_label: "Enable Birthday Campaigns",
    delivery_channel_label: "Delivery Channel",
    send_prior_bday: "Send Prior to Birthday",
    days_prior_label: "Days Prior",
    pre_bday_template_label: "Pre-Birthday Message Template",
    template_hint: "Use [Name] to auto-inject client name.",
    send_dday_bday: "Send on actual Birthday (D-Day)",
    dday_bday_template_label: "Birthday D-Day Message Template",
    save_bday_btn: "Save Birthday Campaign",
    anniv_campaigns_title: "Anniversary Campaigns",
    anniv_campaigns_desc: "Manage automated greeting wishes for client anniversaries.",
    enable_anniv_label: "Enable Anniversary Campaigns",
    send_prior_anniv: "Send Prior to Anniversary",
    pre_anniv_template_label: "Pre-Anniversary Message Template",
    send_dday_anniv: "Send on actual Anniversary (D-Day)",
    dday_anniv_template_label: "Anniversary D-Day Message Template",
    save_anniv_btn: "Save Anniversary Campaign",
    purchase_followups_title: "Purchase Delayed Follow-ups",
    purchase_followups_desc: "Schedule review triggers and followup messages automatically.",
    enable_purchase_label: "Enable Delayed Follow-ups",
    followup_template_label: "Follow-up Greeting Copy Message",
    purchase_template_hint: "Use [Name] for name and [Date] for purchase date.",
    save_purchase_btn: "Save Purchase Workflow",
    calendar_panel_title: "📅 Automation Broadcast Calendar",
    calendar_panel_desc: "View which days have automatic campaigns scheduled for your clients. Click a client record in the Directory to modify dates.",
    visits_panel_title: "📋 Customer Visit Logs & Immediate Thanks",
    visits_panel_desc: "When a client visits your store, find their record in the directory and click + Record Visit to trigger an instant personalized thank-you greeting.",
    client_name_label: "Client Full Name *",
    opt_immediate: "Immediate follow-up",
    opt_15d: "15 days after purchase",
    opt_30d: "30 days after purchase",
    opt_90d: "90 days after purchase",
    opt_180d: "180 days after purchase",
    opt_1y: "1 year after purchase",
    save_client_btn: "Save Client Record",
    visit_modal_title: "Record Customer Visit",
    record_visit_for: "RECORD VISIT FOR:",
    personalize_greeting_label: "Personalize Instant Greeting Message",
    visit_template_hint: "* Editable every time. Use [Name] to auto-personalize client names.",
    send_via_channel_label: "Send Via Channel",
    log_visit_btn: "Log Visit & Dispatch Message",
    new_broadcast_title: "New Bulk Broadcast",
    broadcast_desc: "This drafts a simulated bulk broadcast campaign and sends it immediately to all clients in the directory.",
    broadcast_draft_label: "Broadcast Draft Message",
    broadcasting_pipeline_label: "Broadcasting Pipeline",
    send_broadcast_btn: "Send Broadcast To All Clients",
    close_btn: "Back",
    add_client_here_btn: "Add Client here",
    change_theme_label: "Change Theme",
    opt_theme_dark: "Default Dark Glow",
    opt_theme_light: "Sleek Light Mode",
    opt_theme_obsidian: "Midnight Obsidian",
    choose_lang_label: "Choose Language",
    user_profile_title: "👤 User Business Profile Details",
    biz_name_label: "Business / Store Name",
    industry_label: "Industry Type",
    opt_retail: "Retail Store",
    opt_fashion: "Fashion & Lifestyle",
    opt_salon: "Salon & Spa",
    opt_fitness: "Fitness & Gym",
    opt_agency: "Creative Agency",
    logo_url_label: "Brand Logo URL",
    dispatch_time_label: "Default Dispatch Time",
    enable_2fa_label: "Enable simulated Two-Factor Verification",
    save_close_btn: "Save & Close",
    search_placeholder: "Search by name, phone, address or remarks...",
    search_visits_placeholder: "Search visit history...",
    client_name_placeholder: "e.g. John Doe",
    date_format_placeholder: "DD-MM-YYYY",
    address_placeholder: "Street, City, Zip",
    remarks_placeholder: "e.g. VIP client, remarks...",
    broadcast_placeholder: "Hi [Name]! Check out our new arrivals...",
    biz_name_placeholder: "e.g. Ritu Boutique",
    logo_url_placeholder: "https://...",
    dispatch_time_desc_hint: "* Dispatch Time: The hour when automated campaign runs are executed daily."
  },
  hi: {
    tagline_gradient: "ग्राहक कनेक्शन",
    tagline_desc: "जन्मदिन की शुभकामनाएं, अनुक्रमों, खरीद ट्रिगर्स और टिप्पणियों को स्वचालित करें। व्यापार मालिकों के लिए शानदार डैशबोर्ड।",
    welcome: "वापसी पर स्वागत है, बॉस।",
    login_subtitle: "अपने स्वचालन हब में लॉगिन करें।",
    email_or_phone_label: "पंजीकृत ईमेल या फोन *",
    email_or_phone_placeholder: "boss@zeva.app या +9199...",
    password_label: "पासवर्ड *",
    password_placeholder: "••••••••",
    forgot: "पासवर्ड भूल गए?",
    signin_btn: "साइन इन करें",
    no_account: "नया खाता?",
    join: "फ्लो में शामिल हों।",
    signup_subtitle: "अपने व्यापार अभियानों को स्वचालित करना शुरू करें।",
    full_name_label: "पूरा नाम *",
    full_name_placeholder: "जैसे: रितु शाह",
    email_label: "ईमेल पता *",
    email_placeholder: "ritu@zeva.app",
    phone_number_label: "फ़ोन नंबर *",
    phone_placeholder: "9876543210",
    choose_password_label: "पासवर्ड चुनें *",
    password_strength_err: "⚠️ पासवर्ड में अपरकेस, लोअरकेस, अंक और प्रतीक होना चाहिए।",
    get_started_btn: "शुरू करें",
    already_member: "पहले से खाता है?",
    login: "साइन इन",
    forgot_title: "खाता पुनर्प्राप्त करें।",
    forgot_subtitle: "सेकंड में अपने क्रेडेंशियल खोजें।",
    forgot_input_label: "पंजीकृत ईमेल या फोन नंबर",
    forgot_input_placeholder: "ईमेल या फोन नंबर दर्ज करें",
    verify_identity: "पहचान सत्यापित करें",
    remember_password: "अपना पासवर्ड याद है?",
    otp_verify_title: "ओटीपी सत्यापन",
    otp_verify_subtitle: "हमने 4-अंकीय कोड सिम्युलेट किया है। आगे बढ़ने के लिए इसे भरें।",
    otp_input_label: "4-अंकीय सत्यापन कोड *",
    otp_error_msg: "⚠️ गलत ओटीपी कोड। पुनः प्रयास करें।",
    confirm_verify: "सत्यापन की पुष्टि करें",
    otp_no_code: "कोड प्राप्त नहीं हुआ?",
    otp_resend: "ओटीपी पुनः भेजें",
    update_password: "पासवर्ड बदलें",
    dashboard: "डैशबोर्ड",
    clients: "ग्राहक सूची",
    automations: "स्वचालन",
    calendar: "अनुसूची कैलेंडर",
    visits: "ग्राहक मुलाकातें",
    admin: "मालिक एक्सेस",
    settings: "सेटिंग्स",
    active_workspace: "सक्रिय कार्यक्षेत्र",
    logout: "लॉगआउट",
    workspace_overview: "कार्यक्षेत्र का विवरण",
    system_date: "सिस्टम तिथि",
    welcome_boss: "वापसी पर स्वागत है, बॉस।",
    dashboard_desc: "सभी सिस्टम चालू हैं। नीचे रीयल-टाइम सिम्युलेटेड गतिविधि देख सकते हैं।",
    stat_clients_label: "ग्राहक निर्देशिका",
    stat_clients_meta: "सक्रिय ग्राहक प्रोफ़ाइल सूची",
    stat_birthday_label: "सक्रिय शुभकामनाएं",
    stat_birthday_meta: "ग्राहक अभियान तिथियां सेट हैं",
    stat_visits_label: "कुल मुलाकातें",
    stat_visits_meta: "मुलाकात शुभकामनाएं भेजी गईं",
    stat_scheduled_label: "अनुसूचित रन",
    stat_scheduled_meta: "स्वचालन अनुसूची सेट है",
    activity_logs_title: "⚡ ज़ेवा स्वचालन टर्मिनल गतिविधि लॉग",
    operational_badge: "सिस्टम चालू है",
    channels_status_title: "🔌 कनेक्टेड कम्युनिकेशन पाइपलाइन्स",
    add_profile_btn: "प्रोफ़ाइल जोड़ें",
    col_name: "ग्राहक का नाम",
    col_phone: "फ़ोन नंबर",
    col_birthday: "जन्मदिन",
    col_anniversary: "वर्षगांठ",
    col_purchase: "खरीद तिथि",
    col_address: "पता",
    col_frequency: "अनुवर्ती आवृत्ति",
    col_remarks: "टिप्पणी/Remarks",
    col_actions: "क्रियाएं",
    flows_panel_title: "🚀 स्वचालन वर्कफ़्लो",
    flows_panel_desc: "सेटिंग्स बदलने के लिए कार्ड पर क्लिक करें।",
    bday_campaigns_title: "जन्मदिन अभियान",
    bday_campaigns_desc: "ग्राहक जन्मदिन की शुभकामनाएं प्रबंधित करें।",
    active: "सक्रिय",
    enable_bday_label: "जन्मदिन अभियान चालू करें",
    delivery_channel_label: "वितरण चैनल",
    send_prior_bday: "जन्मदिन से पहले भेजें",
    days_prior_label: "दिन पहले",
    pre_bday_template_label: "जन्मदिन पूर्व संदेश टेम्पलेट",
    template_hint: "नाम बदलने के लिए [Name] लिखें।",
    send_dday_bday: "वास्तविक जन्मदिन पर भेजें (D-Day)",
    dday_bday_template_label: "जन्मदिन D-Day संदेश टेम्पलेट",
    save_bday_btn: "अभियान सहेजें",
    anniv_campaigns_title: "वर्षगांठ अभियान",
    anniv_campaigns_desc: "ग्राहक वर्षगांठ की शुभकामनाएं प्रबंधित करें।",
    enable_anniv_label: "वर्षगांठ अभियान चालू करें",
    send_prior_anniv: "वर्षगांठ से पहले भेजें",
    pre_anniv_template_label: "वर्षगांठ पूर्व संदेश टेम्पलेट",
    send_dday_anniv: "वास्तविक वर्षगांठ पर भेजें (D-Day)",
    dday_anniv_template_label: "वर्षगांठ D-Day संदेश टेम्पलेट",
    save_anniv_btn: "अभियान सहेजें",
    purchase_followups_title: "खरीद अनुवर्ती",
    purchase_followups_desc: "खरीद के बाद समीक्षा संदेश अनुसूची करें।",
    enable_purchase_label: "अनुवर्ती सक्षम करें",
    followup_template_label: "अनुवर्ती संदेश टेम्पलेट",
    purchase_template_hint: "[Name] और [Date] का उपयोग करें।",
    save_purchase_btn: "वर्कफ़्लो सहेजें",
    calendar_panel_title: "📅 स्वचालन प्रसारण कैलेंडर",
    calendar_panel_desc: "अनुसूचित अभियान कैलेंडर देखें।",
    visits_panel_title: "📋 ग्राहक मुलाकात लॉग",
    visits_panel_desc: "+ Record Visit पर क्लिक करके त्वरित धन्यवाद भेजें।",
    client_name_label: "ग्राहक का पूरा नाम *",
    opt_immediate: "तत्काल अनुवर्ती",
    opt_15d: "खरीद के 15 दिन बाद",
    opt_30d: "खरीद के 30 दिन बाद",
    opt_90d: "खरीद के 90 दिन बाद",
    opt_180d: "खरीद के 180 दिन बाद",
    opt_1y: "खरीद के 1 वर्ष बाद",
    save_client_btn: "सहेजें",
    visit_modal_title: "मुलाकात रिकॉर्ड करें",
    record_visit_for: "के लिए मुलाकात रिकॉर्ड करें:",
    personalize_greeting_label: "त्वरित ग्रीटिंग कस्टमाइज़ करें",
    visit_template_hint: "* प्रति बार संपादन योग्य।",
    send_via_channel_label: "चैनल द्वारा भेजें",
    log_visit_btn: "लॉग करें और भेजें",
    new_broadcast_title: "नया प्रसारण",
    broadcast_desc: "एक ही बार में सभी ग्राहकों को संदेश भेजें.",
    broadcast_draft_label: "प्रसारण ड्राफ्ट",
    broadcasting_pipeline_label: "प्रसारण पाइपलाइन",
    send_broadcast_btn: "सभी को भेजें",
    close_btn: "पीछे",
    add_client_here_btn: "यहाँ ग्राहक जोड़ें",
    change_theme_label: "थीम बदलें",
    opt_theme_dark: "डिफ़ॉल्ट डार्क ग्लो",
    opt_theme_light: "लाइट मोड",
    opt_theme_obsidian: "ऑब्सिडियन",
    choose_lang_label: "भाषा चुनें",
    user_profile_title: "👤 व्यावसायिक प्रोफ़ाइल विवरण",
    biz_name_label: "व्यवसाय / स्टोर का नाम",
    industry_label: "उद्योग प्रकार",
    opt_retail: "खुदra दुकान",
    opt_fashion: "फैशन और लाइफस्टाइल",
    opt_salon: "सैलून और स्पा",
    opt_fitness: "फिटनेस और जिम",
    opt_agency: "रचनात्मक एजेंसी",
    logo_url_label: "ब्रांड लोगो URL",
    dispatch_time_label: "डिफ़ॉल्ट भेजने का समय",
    enable_2fa_label: "सिम्युलेटेड 2FA सुरक्षा चालू करें",
    save_close_btn: "सहेजें और बंद करें",
    search_placeholder: "नाम, फोन, पता या टिप्पणी से खोजें...",
    search_visits_placeholder: "इतिहास खोजें...",
    client_name_placeholder: "उदा. जॉन डो",
    date_format_placeholder: "DD-MM-YYYY",
    address_placeholder: "गली, शहर, पिनकोड",
    remarks_placeholder: "उदा. वीआईपी ग्राहक, टिप्पणी...",
    broadcast_placeholder: "नमस्ते [Name]! हमारे नए कलेक्शन देखें...",
    biz_name_placeholder: "जैसे: रितु बुटीक",
    logo_url_placeholder: "https://...",
    dispatch_time_desc_hint: "* प्रेषण समय: वह समय जब दैनिक रूप से स्वचालित अभियान चलाए जाते हैं।"
  },
  gu: {
    tagline_gradient: "ગ્રાહક જોડાણો",
    tagline_desc: "જન્મદિવસની શુભેચ્છાઓ, સુનિશ્ચિત અનુક્રમો, ખરીદીના ટ્રિગર્સ અને વિશેષ નોંધો સ્વચાલિત કરો. બિઝનેસ માલિકો માટે ક્લાસી ડેશબોર્ડ.",
    welcome: "સ્વાગત છે, બોસ.",
    login_subtitle: "તમારા ઓટોમેશન હબમાં લોગઇન કરો.",
    email_or_phone_label: "નોંધાયેલ ઇમેઇલ અથવા ફોન *",
    email_or_phone_placeholder: "boss@zeva.app અથવા +9199...",
    password_label: "પાસવર્ડ *",
    password_placeholder: "પાસવર્ડ દાખલ કરો",
    forgot: "પાસવર્ડ ભૂલી ગયા છો?",
    signin_btn: "સાઇન ઇન કરો",
    no_account: "નવું એકાઉન્ટ?",
    join: "જોડાઓ.",
    signup_subtitle: "અભિયાન શરૂ કરવા એકાઉન્ટ બનાવો.",
    full_name_label: "પૂરું નામ *",
    full_name_placeholder: "જ્હોન ડો",
    email_label: "ઇમેઇલ એડ્રેસ *",
    email_placeholder: "example@zeva.app",
    phone_number_label: "ફોન નંબર *",
    phone_placeholder: "9988776655",
    choose_password_label: "પાસવર્ડ પસંદ કરો *",
    password_strength_err: "⚠️ પાસવર્ડમાં અક્ષર, સંખ્યા અને સંજ્ઞા હોવા આવશ્યક છે.",
    get_started_btn: "શરૂ કરો",
    already_member: "પહેલેથી એકાઉન્ટ છે?",
    login: "સાઇન ઇન",
    forgot_title: "એકાઉન્ટ પુનઃપ્રાપ્ત કરો.",
    forgot_subtitle: "સેકન્ડોમાં ક્રેડેન્શિયલ્સ શોધો.",
    forgot_input_label: "નોંધાયેલ ઇમેઇલ અથવા ફોન",
    forgot_input_placeholder: "દાખલ કરો",
    verify_identity: "ઓળખ ચકાસો",
    remember_password: "પાસવર્ડ યાદ છે?",
    otp_verify_title: "OTP વેરિફિકેશન",
    otp_verify_subtitle: "અમે વેરિફિકેશન કોડ મોકલ્યો છે. ચાલુ રાખવા માટે નીચે દાખલ કરો.",
    otp_input_label: "4-અંકનો વેરિફિકેશન કોડ *",
    otp_error_msg: "⚠️ ખોટો OTP કોડ. ફરીથી પ્રયાસ કરો.",
    confirm_verify: "ચકાસણીની ખાતરી કરો",
    otp_no_code: "કોડ નથી મળ્યો?",
    otp_resend: "OTP ફરી મોકલો",
    update_password: "પાસવર્ડ અપડેટ કરો",
    dashboard: "ડેશબોર્ડ",
    clients: "ગ્રાહક ડિરેક્ટરી",
    automations: "ઓટોમેશન",
    calendar: "અનુસૂચિ કેલેન્ડર",
    visits: "ગ્રાહક મુલાકાતો",
    admin: "માલિકી પ્રવેશ",
    settings: "સેટિંગ્સ",
    active_workspace: "સક્રિય કાર્યક્ષેત્ર",
    logout: "લોગઆઉટ",
    workspace_overview: "કાર્યક્ષેત્ર વિહંગાવલોકન",
    system_date: "સિસ્ટમ તારીખ",
    welcome_boss: "સ્વાગત છે, બોસ.",
    dashboard_desc: "બધી સિસ્ટમો ઓપરેશનલ ગ્રીન સ્ટેટસમાં છે.",
    stat_clients_label: "ગ્રાહક ડિરેક્ટરી",
    stat_clients_meta: "સક્રિય ગ્રાહકોની પ્રોફાઇલ સૂચિ",
    stat_birthday_label: "સક્રિય શુભેચ્છાઓ",
    stat_birthday_meta: "અભિયાન તારીખો સેટ છે",
    stat_visits_label: "કુલ મુલાકાતો",
    stat_visits_meta: "મુલાકાત શુભેચ્છાઓ મોકલેલ",
    stat_scheduled_label: "સુનિશ્ચિત રન",
    stat_scheduled_meta: "ઓટોમેશન સેટ છે",
    activity_logs_title: "⚡ Zeva Terminal પ્રવૃત્તિ લૉગ્સ",
    operational_badge: "સિસ્ટમ ઓપરેશનલ",
    channels_status_title: "જોડાયેલ કોમ્યુનિકેશન પાઇપલાઇન્સ",
    add_profile_btn: "પ્રોફાઇલ ઉમેરો",
    col_name: "ગ્રાહકનું નામ",
    col_phone: "ફોન નંબર",
    col_birthday: "જન્મદિવસ",
    col_anniversary: "લગ્ન વર્ષગાંઠ",
    col_purchase: "ખરીદીની તારીખ",
    col_address: "સરનામું",
    col_frequency: "અનુવર્તી આવર્તન",
    col_remarks: "નોંધ/Remarks",
    col_actions: "ક્રિયાઓ",
    flows_panel_title: "ઓટોમેશન વર્કફ્લો",
    flows_panel_desc: "સેટિંગ્સ કસ્ટમાઇઝ કરવા માટે કાર્ડ પર ક્લિક કરો.",
    bday_campaigns_title: "જન્મદિવસ અભિયાન",
    bday_campaigns_desc: "જન્મદિવસની શુભેચ્છાઓ મેનેજ કરો.",
    active: "સક્રિય",
    enable_bday_label: "જન્મદિવસ અભિયાન સક્રિય કરો",
    delivery_channel_label: "વિતરણ ચેનલ",
    send_prior_bday: "જન્મદિવસ પહેલા મોકલો",
    days_prior_label: "દિવસો પહેલા",
    pre_bday_template_label: "જન્મદિવસ પૂર્વ મેસેજ ટેમ્પલેટ",
    template_hint: "નામ માટે [Name] નો ઉપયોગ કરો.",
    send_dday_bday: "જન્મદિવસના દિવસે મોકલો (D-Day)",
    dday_bday_template_label: "જન્મદિવસ D-Day મેસેજ ટેમ્પલેટ",
    save_bday_btn: "અભિયાન સાચવો",
    anniv_campaigns_title: "લગ્ન વર્ષગાંઠ અભિયાન",
    anniv_campaigns_desc: "વર્ષગાંઠની શુભેચ્છાઓ મેનેજ કરો.",
    enable_anniv_label: "વર્ષગાંઠ અભિયાન સક્રિય કરો",
    send_prior_anniv: "વર્ષગાંઠ પહેલા મોકલો",
    pre_anniv_template_label: "વર્ષગાંઠ પૂર્વ મેસેજ ટેમ્પલેટ",
    send_dday_anniv: "વર્ષગાંઠના દિવસે મોકલો (D-Day)",
    dday_anniv_template_label: "વર્ષગાંઠ D-Day મેસેજ ટેમ્પલેટ",
    save_anniv_btn: "અભિયાન સાચવો",
    purchase_followups_title: "ખરીદી અનુવર્તી ફોલો-અપ",
    purchase_followups_desc: "ખરીદી પછી રીવ્યુ મેસેજ શેડ્યૂલ કરો.",
    enable_purchase_label: "અનુવર્તી સક્રિય કરો",
    followup_template_label: "ફોલો-અપ મેસેજ કોપી",
    purchase_template_hint: "નામ માટે [Name] અને તારીખ માટે [Date] વાપરો.",
    save_purchase_btn: "વર્કફ્લો સાચવો",
    calendar_panel_title: "બ્રોડકાસ્ટ કેલેન્ડર",
    calendar_panel_desc: "શેડ્યૂલ કરેલ ઓટોમેશન જુઓ.",
    visits_panel_title: "ગ્રાહક મુલાકાત લૉગ્સ",
    visits_panel_desc: "+ Record Visit પર ક્લિક કરીને ઇન્સ્ટન્ટ થેન્ક યુ મોકલો.",
    client_name_label: "ગ્રાહક પૂરું નામ *",
    opt_immediate: "તાત્કાલિક અનુવર્તી",
    opt_15d: "ખરીદીના ૧૫ દિવસ પછી",
    opt_30d: "ખરીદીના ૩૦ દિવસ પછી",
    opt_90d: "ખરીદીના ૧૯૦ દિવસ પછી",
    opt_180d: "ખરીદીના ૧૮૦ દિવસ પછી",
    opt_1y: "ખરીદીના ૧ વર્ષ પછી",
    save_client_btn: "સાચવો",
    visit_modal_title: "મુલાકાત લૉગ કરો",
    record_visit_for: "માટે મુલાકાત લૉગ:",
    personalize_greeting_label: "શુભેચ્છા મેસેજ કસ્ટમાઇઝ કરો",
    visit_template_hint: "* દર વખતે બદલી શકાય છે.",
    send_via_channel_label: "ચેનલ પસંદ કરો",
    log_visit_btn: "લૉગ અને મોકલો",
    new_broadcast_title: "નવું બ્રોડકાસ્ટ",
    broadcast_desc: "બધા ગ્રાહકોને એકસાથે મેસેજ મોકલો.",
    broadcast_draft_label: "ડ્રાફ્ટ મેસેજ",
    broadcasting_pipeline_label: "પાઇપલાઇન પસંદ કરો",
    send_broadcast_btn: "બધાને મોકલો",
    close_btn: "પાછા",
    add_client_here_btn: "અહીં ગ્રાહક ઉમેરો",
    change_theme_label: "થીમ બદલો",
    opt_theme_dark: "ડિફોલ્ટ ડાર્ક ગ્લો",
    opt_theme_light: "સ્લીક લાઇટ મોડ",
    opt_theme_obsidian: "મિડનાઇટ ઓબ્સિડિયન",
    choose_lang_label: "ભાષા પસંદ કરો",
    user_profile_title: "યુઝર બિઝનેસ પ્રોફાઇલ વિગતો",
    biz_name_label: "બિઝનેસ / સ્ટોર નામ",
    industry_label: "ઉદ્યોગ પ્રકાર",
    opt_retail: "રિટેલ સ્ટોર",
    opt_fashion: "ફેશન અને જીવનશૈલી",
    opt_salon: "સલૂન અને સ્પા",
    opt_fitness: "ફિટનેસ અને જીમ",
    opt_agency: "ક્રિએટિવ એજન્સી",
    logo_url_label: "બ્રાન્ડ લોગો URL",
    dispatch_time_label: "મેસેજ મોકલવાનો સમય",
    enable_2fa_label: "2-Factor સિક્યોરિટી ચાલુ કરો",
    save_close_btn: "સાચવો અને બંધ કરો",
    search_placeholder: "નામ, ફોન, સરનામું અથવા નોંધ દ્વારા શોધો...",
    search_visits_placeholder: "ઇતિહાસ શોધો...",
    client_name_placeholder: "જ્હોન ડો",
    date_format_placeholder: "DD-MM-YYYY",
    address_placeholder: "શેરી, શહેર, જીપ",
    remarks_placeholder: "નોંધ દાખલ કરો...",
    broadcast_placeholder: "નમસ્તે [Name]! અમારા નવા મોડલ જુઓ...",
    biz_name_placeholder: "દા.ત. રિતુ બુટીક",
    logo_url_placeholder: "https://...",
    dispatch_time_desc_hint: "* મોકલવાનો સમય: તે કલાક જ્યારે ઓટોમેટેડ રન દરરોજ કરવામાં આવે છે."
  }
};

// State management
let state = {
  clients: [],
  visits: [],
  accounts: [],
  paymentRequests: [],
  currentUser: null,
  activeTab: 'dashboard',
  logs: [],
  trialDaysLeft: 3,
  recoveryOTP: '',
  recoveryEmail: '',
  currentTheme: 'dark',
  currentLang: 'en',
  activeCheckoutTab: 'upi',
  scheduledTasks: [] // Dynamic queue of tasks Ritu can review/edit/stop
};

// Default Mock Clients
const MOCK_CLIENTS = [
  { id: 'c1', name: 'Aarav Mehta', phone: '+919876543210', birthday: '2026-07-15', anniversary: '2026-10-20', purchaseDate: '2026-07-01', address: 'Bandra, Mumbai', frequency: '15', remarks: 'VIP Client, prefers WhatsApp contact' },
  { id: 'c2', name: 'Zoya Sen', phone: '+919988776655', birthday: '2026-07-09', anniversary: '2026-12-05', purchaseDate: '2026-06-25', address: 'Indiranagar, Bangalore', frequency: '30', remarks: 'Needs regular payment followups' },
  { id: 'c3', name: 'Kabir Kapoor', phone: '+919123456789', birthday: '2026-08-02', anniversary: '2026-05-18', purchaseDate: '2026-07-07', address: 'Saket, New Delhi', frequency: '0', remarks: 'Friend of the boutique owner' }
];

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  loadConfig();
  initStorage();
  populateCountryDropdowns();
  checkAccessAndTrial();
  setupEventListeners();
  renderApp();
  addLog("Zeva Automation Engine Initialized.", "success");
  if (state.currentUser) {
    runAutomationSweep();
    updateAdminNotificationBadge();
  }
});

// Load Config from external admin override
function loadConfig() {
  if (window.ZEVA_CONFIG) {
    const savedGlobal = localStorage.getItem('zeva_global_config');
    if (savedGlobal) {
      window.ZEVA_CONFIG = JSON.parse(savedGlobal);
    }
    addLog(`System configurations loaded. Status: ${window.ZEVA_CONFIG.isPaymentCompleted ? 'PAID' : 'TRIAL'}`, 'info');
  } else {
    window.ZEVA_CONFIG = {
      trialStartDate: '2026-07-08',
      trialDurationDays: 3,
      isPaymentCompleted: false,
      ownerAllowed: true,
      isPaymentRequired: true,
      globalWarningText: '',
      ownerAdminPasscode: 'ritu_admin_2026',
      expiryChannel: 'WhatsApp Business', // Default warning alerts channel
      paymentPlans: [
        { name: 'Starter Kit', price: '₹999 / mo', features: ['Up to 500 Clients', 'Automated Birthday/Anniversary Campaigns', 'Standard Visit Logs Pipeline'], ctaText: 'Activate Starter' },
        { name: 'Growth Rocket', price: '₹2,499 / mo', features: ['Unlimited Clients Directory', 'Instant Visit Greeting Automation', 'Multi-channel Broadcast campaigns', 'Pre & Post Event Delay Schedulers'], ctaText: 'Go Growth Pro' }
      ]
    };
    addLog("Default local configuration initialized.", "warning");
  }
}

// Storage setup
function initStorage() {
  const savedAccounts = localStorage.getItem('zeva_accounts');
  if (savedAccounts) {
    state.accounts = JSON.parse(savedAccounts);
    let updated = false;
    state.accounts.forEach(acc => {
      if (acc.loginAlertMessage === undefined) {
        acc.loginAlertMessage = '';
        updated = true;
      }
    });
    if (updated) {
      localStorage.setItem('zeva_accounts', JSON.stringify(state.accounts));
    }
  } else {
    state.accounts = [
      { email: 'demo@zeva.app', phone: '+911234567890', password: 'demo', name: 'Demo Client', isPaid: false, profile: { bizName: '', industry: 'retail', logoUrl: '', dispatchTime: '09:00', enable2FA: false }, loginAlertMessage: '' }
    ];
    localStorage.setItem('zeva_accounts', JSON.stringify(state.accounts));
  }

  const savedRequests = localStorage.getItem('zeva_payment_requests');
  if (savedRequests) {
    state.paymentRequests = JSON.parse(savedRequests);
  } else {
    state.paymentRequests = [];
  }

  const savedUser = localStorage.getItem('zeva_current_user');
  if (savedUser) {
    state.currentUser = JSON.parse(savedUser);
  }

  const userKey = state.currentUser ? state.currentUser.email : 'guest';
  
  // Load tenants client data
  const savedClients = localStorage.getItem(`zeva_clients_${userKey}`);
  if (savedClients) {
    state.clients = JSON.parse(savedClients);
  } else {
    state.clients = JSON.parse(JSON.stringify(MOCK_CLIENTS));
    localStorage.setItem(`zeva_clients_${userKey}`, JSON.stringify(state.clients));
  }

  const savedVisits = localStorage.getItem(`zeva_visits_${userKey}`);
  if (savedVisits) {
    state.visits = JSON.parse(savedVisits);
  } else {
    state.visits = [
      { id: 'v1', clientName: 'Kabir Kapoor', phone: '+919123456789', timestamp: '2026-07-08T10:15:00', message: 'Hello Kabir, thanks for visiting us today!' }
    ];
    localStorage.setItem(`zeva_visits_${userKey}`, JSON.stringify(state.visits));
  }

  // Load Flows configurations
  const savedFlows = localStorage.getItem('zeva_flows_v2');
  if (savedFlows) {
    state.flows = JSON.parse(savedFlows);
  } else {
    state.flows = {
      birthday: {
        active: true,
        channel: 'WhatsApp Personal',
        prior: {
          active: true,
          days: 7,
          template: "Hi [Name]! ⏳ Your birthday is coming up soon! We have a special gift waiting for you! 🎁"
        },
        dday: {
          active: true,
          template: "Hey [Name]! 🎉 Wishing you a very Happy Birthday! Have an amazing day ahead! ⚡"
        }
      },
      anniversary: {
        active: true,
        channel: 'WhatsApp Personal',
        prior: {
          active: true,
          days: 7,
          template: "Hi [Name]! ⏳ Happy early Anniversary! Wishing you an amazing week of celebrations! ✨"
        },
        dday: {
          active: true,
          template: "Hi [Name]! 💍 Happy Anniversary! Wishing you both a lifetime of love and happiness. ✨"
        }
      },
      purchase: {
        active: true,
        channel: 'WhatsApp Business',
        template: "Hey [Name]! 🛍️ Thanks for shopping with us on [Date]. We hope you are loving your purchase! Let us know if you need anything else. ⚡"
      }
    };
    localStorage.setItem('zeva_flows_v2', JSON.stringify(state.flows));
  }

  // Load scheduled tasks
  const savedTasks = localStorage.getItem('zeva_scheduled_tasks');
  if (savedTasks) {
    state.scheduledTasks = JSON.parse(savedTasks);
  } else {
    state.scheduledTasks = [];
  }

  state.currentTheme = localStorage.getItem('zeva_theme') || 'dark';
  changeTheme(state.currentTheme);
  state.currentLang = localStorage.getItem('zeva_lang') || 'en';
  applyTranslations(state.currentLang);
}

// Gatekeeper: Check Payments & Trials & Dynamic Warning Modals
function checkAccessAndTrial() {
  const config = window.ZEVA_CONFIG;

  if (config.ownerAllowed === false) {
    showLockedScreen("Blocked by Owner", "This application has been suspended by the administrator/owner. Please contact Ritu.");
    return;
  }

  if (state.currentUser && state.currentUser.isAdmin) {
    const barrier = document.getElementById('payment-barrier');
    if (barrier) barrier.classList.add('hide');
    return;
  }

  let userIsPaid = false;
  if (state.currentUser) {
    const acc = state.accounts.find(a => a.email === state.currentUser.email);
    if (acc && acc.isPaid) {
      userIsPaid = true;
    }
  }

  const start = new Date(config.trialStartDate);
  const today = new Date();
  const timeDiff = today.getTime() - start.getTime();
  const daysElapsed = Math.floor(timeDiff / (1000 * 3600 * 24));
  state.trialDaysLeft = config.trialDurationDays - daysElapsed;

  let alertShownThisSession = sessionStorage.getItem(`zeva_expiry_alert_shown_${state.currentUser ? state.currentUser.email : 'guest'}`);

  if (config.isPaymentRequired !== false && !userIsPaid) {
    // If trial is negative by more than 5 days, lockout completely
    if (state.trialDaysLeft < -5) {
      showLockedScreen("Account Locked", "Your 5-day grace period has expired. Please complete payment to unlock Zeva.", false);
    } else if (state.trialDaysLeft <= 0) {
      // Grace period active
      showLockedScreen("Trial Expired", `Your trial has ended. Active grace period: ${5 + state.trialDaysLeft} days remaining. Complete payment to unlock.`, false);
    } else {
      // Regular trial warning badge
      updateTrialBanner(state.trialDaysLeft);
      const barrier = document.getElementById('payment-barrier');
      if (barrier) barrier.classList.add('hide');

      // Pop-up warning modals inside 30 days
      if (state.trialDaysLeft <= 30 && !alertShownThisSession) {
        sessionStorage.setItem(`zeva_expiry_alert_shown_${state.currentUser.email}`, 'true');
        showExpiryAlertModal(state.trialDaysLeft);
      }
    }
  } else {
    // Paid or Payment requirement disabled: remove lockouts
    const barrier = document.getElementById('payment-barrier');
    if (barrier) barrier.classList.add('hide');
    const banner = document.getElementById('sidebar-trial-banner');
    if (banner) banner.classList.add('hide');
    
    // Close modal warnings if they were showing
    const modal = document.getElementById('expiry-alert-modal');
    if (modal) modal.classList.add('hide');
  }
}

window.showExpiryAlertModal = function(daysLeft) {
  const modal = document.getElementById('expiry-alert-modal');
  const title = document.getElementById('expiry-alert-title');
  const body = document.getElementById('expiry-alert-body');
  if (modal && title && body) {
    title.textContent = "⚠️ Trial Expiry Warning";
    body.innerHTML = `Your Zeva trial subscription will expire in <b>${daysLeft} days</b>. Please upgrade to prevent service interruption.`;
    modal.classList.remove('hide');
  }
};

function updateTrialBanner(daysLeft) {
  const banner = document.getElementById('sidebar-trial-banner');
  if (banner) {
    banner.classList.remove('hide');
    banner.innerHTML = `⚠️ Trial Mode: ${daysLeft} days remaining. Unlock Zeva`;
  }
}

function showLockedScreen(title, message, allowClose = true) {
  const container = document.body;
  
  let barrier = document.getElementById('payment-barrier');
  if (!barrier) {
    barrier = document.createElement('div');
    barrier.id = 'payment-barrier';
    barrier.className = 'payment-barrier';
    container.appendChild(barrier);
  } else {
    barrier.classList.remove('hide');
  }

  const plans = window.ZEVA_CONFIG.paymentPlans;

  barrier.innerHTML = `
    <div class="payment-barrier-card">
      <div style="font-size: 48px; margin-bottom: 12px;">⚡</div>
      <h1 class="outfit-font" style="font-size: 36px; margin-bottom: 8px;">${title}</h1>
      <p style="color: var(--text-secondary); max-width: 600px; margin: 0 auto 24px auto;">${message}</p>
      
      ${allowClose ? `<button class="btn btn-secondary" onclick="document.getElementById('payment-barrier').classList.add('hide')" style="margin-bottom: 20px;">Keep Testing Trial</button>` : ''}
      
      <div class="payment-plans-grid">
        ${plans.map((plan, idx) => `
          <div class="payment-plan-card ${idx === 1 ? 'popular' : ''}">
            <div>
              <div class="plan-name">${plan.name}</div>
              <div class="plan-price">${plan.price}</div>
              <ul class="plan-features">
                ${plan.features.map(f => `<li>${f}</li>`).join('')}
              </ul>
            </div>
            <div>
              <div class="owner-indicator">// ritu edit this: Plan ${idx + 1} button</div>
              <button class="btn ${idx === 1 ? 'btn-accent' : 'btn-primary'}" onclick="simulatePayment('${plan.name}')" style="width: 100%; justify-content: center;">
                ${plan.ctaText}
              </button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// Payment Checkout Gateway with Luhn algorithm & UPI validators
window.simulatePayment = function(planName) {
  const barrier = document.getElementById('payment-barrier');
  if (!barrier) return;

  const plan = window.ZEVA_CONFIG.paymentPlans.find(p => p.name === planName) || { name: planName, price: '₹2,499 / mo' };
  state.activeCheckoutTab = 'upi';

  barrier.innerHTML = `
    <div class="payment-barrier-card" style="max-width: 480px; text-align: left;">
      <div class="flex-between" style="margin-bottom: 20px; border-bottom: 1px solid var(--border-color); padding-bottom: 12px;">
        <h2 class="outfit-font" style="font-size: 20px;"><i class="fas fa-shopping-cart"></i> Zeva Secure Checkout</h2>
        <span class="badge badge-whatsapp-biz" style="font-size: 12px;">${plan.name}</span>
      </div>

      <div style="background: rgba(255,255,255,0.02); padding: 12px; border-radius: 12px; margin-bottom: 20px; display: flex; justify-content: space-between;">
        <span style="font-size: 13px; color: var(--text-secondary);">Subscription Total:</span>
        <span style="font-weight: 700; color: var(--accent-cyan);">${plan.price}</span>
      </div>

      <!-- Payment Tabs -->
      <div class="checkout-tabs">
        <button class="checkout-tab-btn active" onclick="switchCheckoutTab('upi')" id="tab-upi-btn"><i class="fas fa-mobile-alt"></i> UPI / GPay</button>
        <button class="checkout-tab-btn" onclick="switchCheckoutTab('card')" id="tab-card-btn"><i class="fas fa-credit-card"></i> Cards</button>
        <button class="checkout-tab-btn" onclick="switchCheckoutTab('bank')" id="tab-bank-btn"><i class="fas fa-university"></i> Net Banking</button>
      </div>

      <!-- UPI Pane -->
      <div class="checkout-pane active" id="pane-upi">
        <div style="text-align: center; margin: 15px 0;">
          <div style="background: white; display: inline-block; padding: 8px; border-radius: 8px; margin-bottom: 8px;">
            <div style="width: 110px; height: 110px; background: repeating-conic-gradient(black 0% 25%, white 0% 50%) 50% / 15px 15px; border: 4px solid white;"></div>
          </div>
          <div style="font-size: 11px; color: var(--text-muted); margin-bottom: 12px;">Scan QR to pay securely via Google Pay / UPI</div>
        </div>
        <div class="form-group">
          <label style="font-size: 12px; display: block; margin-bottom: 6px;">Enter UPI ID / VPA *</label>
          <input type="text" id="checkout-upi-vpa" class="input-ctrl" placeholder="e.g. name@okhdfcbank" required>
          <span style="font-size: 10px; color: var(--text-muted); display: block; margin-top: 4px;">* VPA must contain @ bank extension handle.</span>
        </div>
      </div>

      <!-- Cards Pane -->
      <div class="checkout-pane" id="pane-card">
        <div class="form-group" style="margin-bottom: 12px;">
          <label style="font-size: 12px; display: block; margin-bottom: 6px;">Cardholder Name *</label>
          <input type="text" id="checkout-card-name" class="input-ctrl" placeholder="e.g. Ritu Shah">
        </div>
        <div class="form-group" style="margin-bottom: 12px;">
          <label style="font-size: 12px; display: block; margin-bottom: 6px;">Card Number (Luhn Validated) *</label>
          <input type="text" id="checkout-card-number" class="input-ctrl" placeholder="XXXX XXXX XXXX XXXX" maxlength="19" oninput="formatCardNumber(this)">
        </div>
        <div style="display: flex; gap: 12px;">
          <div class="form-group" style="flex: 1;">
            <label style="font-size: 12px; display: block; margin-bottom: 6px;">Expiry Date (MM/YY) *</label>
            <input type="text" id="checkout-card-expiry" class="input-ctrl" placeholder="MM/YY" maxlength="5" oninput="formatCardExpiry(this)">
          </div>
          <div class="form-group" style="flex: 1;">
            <label style="font-size: 12px; display: block; margin-bottom: 6px;">CVV *</label>
            <input type="password" id="checkout-card-cvv" class="input-ctrl" placeholder="123" maxlength="3">
          </div>
        </div>
      </div>

      <!-- Net Banking Pane -->
      <div class="checkout-pane" id="pane-bank">
        <div class="form-group">
          <label style="font-size: 12px; display: block; margin-bottom: 6px;">Select Indian Bank *</label>
          <select id="checkout-bank-select" class="input-ctrl">
            <option value="">-- Choose Indian Bank --</option>
            ${INDIAN_BANKS.map(bank => `<option value="${bank.code}">${bank.name}</option>`).join('')}
          </select>
        </div>
      </div>

      <!-- Checkout Actions -->
      <div id="checkout-status-area" style="margin-top: 24px;">
        <div style="display: flex; gap: 12px;">
          <button class="btn btn-secondary" onclick="showLockedScreen('Trial Expired', 'Please complete payment to unlock Zeva.', false)" style="flex: 1; justify-content: center;">Back</button>
          <button class="btn btn-primary" onclick="processCheckoutPayment('${plan.name}')" style="flex: 1.5; justify-content: center;">Pay Now & Request Activation <i class="fas fa-lock"></i></button>
        </div>
      </div>
    </div>
  `;
};

window.switchCheckoutTab = function(tabName) {
  state.activeCheckoutTab = tabName;
  document.querySelectorAll('.checkout-tab-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.checkout-pane').forEach(pane => pane.classList.remove('active'));

  document.getElementById(`tab-${tabName}-btn`).classList.add('active');
  document.getElementById(`pane-${tabName}`).classList.add('active');
};

window.formatCardNumber = function(input) {
  let val = input.value.replace(/\D/g, '');
  let formatted = val.match(/.{1,4}/g);
  input.value = formatted ? formatted.join(' ') : val;
};

window.formatCardExpiry = function(input) {
  let val = input.value.replace(/\D/g, '');
  if (val.length >= 2) {
    input.value = val.substring(0, 2) + '/' + val.substring(2, 4);
  } else {
    input.value = val;
  }
};

window.validateCardNumberLuhn = function(cardNumberStr) {
  const cleanNum = cardNumberStr.replace(/\D/g, '');
  if (cleanNum.length < 13 || cleanNum.length > 19) return false;
  
  let sum = 0;
  let shouldDouble = false;
  for (let i = cleanNum.length - 1; i >= 0; i--) {
    let digit = parseInt(cleanNum.charAt(i));
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  return (sum % 10 === 0);
};

window.validateCardExpiry = function(expiryStr) {
  const parts = expiryStr.split('/');
  if (parts.length !== 2) return false;
  const month = parseInt(parts[0]);
  const yearStr = parts[1];
  if (isNaN(month) || month < 1 || month > 12) return false;
  
  const currentYear = 26; // system date year is 2026
  const currentMonth = 7;
  const year = parseInt(yearStr);
  if (isNaN(year) || year < currentYear) return false;
  if (year === currentYear && month < currentMonth) return false;
  return true;
};

window.processCheckoutPayment = function(planName) {
  if (state.activeCheckoutTab === 'upi') {
    const vpa = document.getElementById('checkout-upi-vpa').value.trim();
    const upiRegex = /^[\w.-]+@[\w.-]+$/;
    if (!vpa || !upiRegex.test(vpa)) {
      alert("Invalid UPI Address! VPA must match name@handle format.");
      return;
    }
  } else if (state.activeCheckoutTab === 'card') {
    const name = document.getElementById('checkout-card-name').value.trim();
    const num = document.getElementById('checkout-card-number').value;
    const exp = document.getElementById('checkout-card-expiry').value;
    const cvv = document.getElementById('checkout-card-cvv').value;

    if (!name) {
      alert("Please enter Cardholder Name.");
      return;
    }
    if (!window.validateCardNumberLuhn(num)) {
      alert("Invalid credit card number failed Luhn audit (Mod 10 Check)!");
      return;
    }
    if (!window.validateCardExpiry(exp)) {
      alert("Invalid expiration format or expired card details (MM/YY)!");
      return;
    }
    if (!/^\d{3}$/.test(cvv)) {
      alert("CVV must be exactly 3 digits!");
      return;
    }
  } else if (state.activeCheckoutTab === 'bank') {
    const bank = document.getElementById('checkout-bank-select').value;
    if (!bank) {
      alert("Please select a banking institution.");
      return;
    }
  }

  const area = document.getElementById('checkout-status-area');
  area.innerHTML = `
    <div style="text-align: center; color: var(--text-secondary); font-size: 13px;">
      <div class="loading-spinner"></div>
      Communicating with banking servers... Please wait.
    </div>
  `;

  setTimeout(() => {
    if (!state.paymentRequests) state.paymentRequests = [];
    if (!state.paymentRequests.some(r => r.email === state.currentUser.email)) {
      state.paymentRequests.push({
        email: state.currentUser.email,
        name: state.currentUser.name,
        phone: state.currentUser.phone || '-',
        plan: planName,
        timestamp: new Date().toISOString()
      });
      localStorage.setItem('zeva_payment_requests', JSON.stringify(state.paymentRequests));
    }

    addLog(`Sent subscription activation request for ${state.currentUser.name} (${planName})`, "warning");
    updateAdminNotificationBadge();

    const card = document.querySelector('.payment-barrier-card');
    card.innerHTML = `
      <div style="text-align: center; padding: 20px 0;">
        <div style="color: var(--success); font-size: 54px; margin-bottom: 16px;"><i class="fas fa-check-circle"></i></div>
        <h2 class="outfit-font" style="font-size: 24px; margin-bottom: 8px;">Payment Simulated Successfully!</h2>
        <p style="color: var(--text-secondary); font-size: 13px; max-width: 400px; margin: 0 auto 24px auto;">
          Your request to activate the <b>${planName}</b> plan has been sent to Ritu. Click below to continue testing your workspace in Trial Mode.
        </p>
        <button class="btn btn-primary" onclick="document.getElementById('payment-barrier').classList.add('hide')" style="margin: 0 auto; display: flex; justify-content: center;">Return to Workspace</button>
      </div>
    `;
  }, 1500);
};

// Event Listeners setup
function setupEventListeners() {
  document.querySelectorAll('.menu-item[data-tab]').forEach(item => {
    item.addEventListener('click', (e) => {
      const targetTab = e.currentTarget.getAttribute('data-tab');
      switchTab(targetTab);
    });
  });

  const clientSearch = document.getElementById('client-search');
  if (clientSearch) {
    clientSearch.addEventListener('input', renderClients);
  }

  const visitSearch = document.getElementById('visit-search');
  if (visitSearch) {
    visitSearch.addEventListener('input', renderVisits);
  }
}

// Switching tab logic for SPA
function switchTab(tabName) {
  state.activeTab = tabName;
  
  document.querySelectorAll('.menu-item[data-tab]').forEach(item => {
    if (item.getAttribute('data-tab') === tabName) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  document.querySelectorAll('.tab-panel').forEach(panel => {
    if (panel.id === `${tabName}-panel`) {
      panel.classList.remove('hide');
    } else {
      panel.classList.add('hide');
    }
  });

  if (tabName === 'dashboard') {
    renderDashboardStats();
    renderActivityLogs();
  } else if (tabName === 'clients') {
    renderClients();
  } else if (tabName === 'flows') {
    populateFlowsSettings();
  } else if (tabName === 'calendar') {
    renderCalendar();
  } else if (tabName === 'visits') {
    renderVisits();
  } else if (tabName === 'admin') {
    renderAdminPanel();
  }

  applyTranslations(state.currentLang);
}

// Logging Engine
function addLog(message, type = 'info') {
  const timestamp = new Date().toLocaleTimeString();
  state.logs.unshift({ timestamp, message, type });
  if (state.logs.length > 50) state.logs.pop();
  renderActivityLogs();
}

function renderActivityLogs() {
  const terminal = document.getElementById('dashboard-terminal');
  if (!terminal) return;
  
  terminal.innerHTML = state.logs.map(log => `
    <div class="log-entry ${log.type}">
      <span style="color: var(--text-muted)">[${log.timestamp}]</span> ${log.message}
    </div>
  `).join('');
  terminal.scrollTop = 0;
}

// Dashboard stats
function renderDashboardStats() {
  document.getElementById('stat-total-clients').textContent = state.clients.length;
  document.getElementById('stat-visits').textContent = state.visits.length;
  const wishes = state.clients.filter(c => c.birthday || c.anniversary).length;
  document.getElementById('stat-active-wishes').textContent = wishes;
  const scheduled = state.clients.filter(c => c.frequency && c.frequency !== '0').length;
  document.getElementById('stat-scheduled-messages').textContent = scheduled;
}

// Auth Actions
window.handleLogin = function(e) {
  e.preventDefault();
  const emailVal = document.getElementById('login-email').value.trim();
  const pass = document.getElementById('login-password').value;

  if (emailVal === 'admin' && pass === window.ZEVA_CONFIG.ownerAdminPasscode) {
    state.currentUser = { email: 'admin@zeva.app', name: 'Ritu (Owner Admin)', isAdmin: true };
    localStorage.setItem('zeva_current_user', JSON.stringify(state.currentUser));
    addLog("Admin (Ritu) logged in.", "success");
    showMainApp();
    return;
  }

  const account = state.accounts.find(a => (a.email === emailVal || a.phone === emailVal) && a.password === pass);
  if (account) {
    state.currentUser = { ...account, isAdmin: false };
    localStorage.setItem('zeva_current_user', JSON.stringify(state.currentUser));
    addLog(`User ${account.name} logged in.`, "success");
    showMainApp();
  } else {
    alert("Invalid credentials. Try using admin / ritu_admin_2026 or signup!");
  }
};

window.handleSignup = function(e) {
  e.preventDefault();
  const name = document.getElementById('signup-name').value.trim();
  const email = document.getElementById('signup-email').value.trim();
  const country = document.getElementById('signup-phone-country').value;
  const rawPhone = document.getElementById('signup-phone').value.replace(/\D/g, '');
  const pass = document.getElementById('signup-password').value;

  if (!isValidEmail(email)) {
    alert("Invalid email format!");
    return;
  }

  const phoneValResult = validatePhoneInputRealtime(rawPhone, country, 'signup-phone-err');
  if (!phoneValResult) {
    alert("Phone number format incorrect for selected country!");
    return;
  }

  if (!isPasswordStrong(pass)) {
    alert("Choose a stronger password.");
    return;
  }

  const phone = country + rawPhone;

  if (state.accounts.some(a => a.email === email)) {
    alert("Account with this email already exists!");
    return;
  }

  const newAccount = { email, phone, password: pass, name, isPaid: false, profile: { bizName: '', industry: 'retail', logoUrl: '', dispatchTime: '09:00', enable2FA: false }, loginAlertMessage: '' };
  state.accounts.push(newAccount);
  localStorage.setItem('zeva_accounts', JSON.stringify(state.accounts));
  addLog(`New account created: ${name} (${email})`, "success");
  
  state.currentUser = { ...newAccount, isAdmin: false };
  localStorage.setItem('zeva_current_user', JSON.stringify(state.currentUser));
  showMainApp();
};

window.logout = function() {
  if (confirm("Are you sure you want to logout?")) {
    state.currentUser = null;
    localStorage.removeItem('zeva_current_user');
    showAuthPage();
    addLog("Logged out.", "info");
  }
};

// Client Profiles Save/Edit/Delete
window.renderClients = function() {
  const tableBody = document.getElementById('clients-table-body');
  if (!tableBody) return;

  const searchQuery = document.getElementById('client-search').value.toLowerCase();
  const filtered = state.clients.filter(c => 
    c.name.toLowerCase().includes(searchQuery) ||
    c.phone.includes(searchQuery) ||
    (c.address && c.address.toLowerCase().includes(searchQuery)) ||
    (c.remarks && c.remarks.toLowerCase().includes(searchQuery))
  );

  tableBody.innerHTML = filtered.map(c => `
    <tr>
      <td style="font-weight: 600;">${c.name}</td>
      <td>${c.phone}</td>
      <td>${c.birthday ? formatDate(c.birthday) : '-'}</td>
      <td>${c.anniversary ? formatDate(c.anniversary) : '-'}</td>
      <td>${c.purchaseDate ? formatDate(c.purchaseDate) : '-'}</td>
      <td>${c.address || '-'}</td>
      <td>
        <span class="badge ${c.frequency !== '0' ? 'badge-whatsapp-biz' : 'badge-sms'}">
          ${c.frequency === '0' ? 'Immediate Only' : c.frequency ? `${c.frequency} Days Delay` : 'No Auto'}
        </span>
      </td>
      <td style="max-width: 150px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${c.remarks || ''}">${c.remarks || '-'}</td>
      <td>
        <div style="display: flex; gap: 8px;">
          <button class="btn btn-secondary" onclick="openVisitModal('${c.id}')" style="padding: 6px 12px; font-size: 12px;">+ Record Visit</button>
          <button class="btn btn-secondary" onclick="editClient('${c.id}')" style="padding: 6px 12px; font-size: 12px; border-color: rgba(255,255,255,0.05);"><i class="fas fa-edit"></i> Edit</button>
          <button class="btn btn-danger" onclick="deleteClient('${c.id}')" style="padding: 6px 12px; font-size: 12px;"><i class="fas fa-trash"></i></button>
        </div>
      </td>
    </tr>
  `).join('');
};

window.openAddClientModal = function() {
  document.getElementById('client-form-id').value = '';
  document.getElementById('client-form').reset();
  document.getElementById('client-birthday-picker').value = '';
  document.getElementById('client-anniversary-picker').value = '';
  document.getElementById('client-purchase-picker').value = '';
  document.getElementById('client-phone-country').value = '+91';
  document.getElementById('client-remarks-input').value = '';
  
  document.getElementById('client-modal-title').textContent = 'Add New Client';
  document.getElementById('client-modal').classList.remove('hide');
};

window.closeClientModal = function() {
  document.getElementById('client-modal').classList.add('hide');
};

window.saveClient = function(e) {
  e.preventDefault();
  const id = document.getElementById('client-form-id').value;
  const name = document.getElementById('client-name-input').value;
  
  const country = document.getElementById('client-phone-country').value;
  const rawPhone = document.getElementById('client-phone-input').value;
  const cleanPhone = rawPhone.replace(/\D/g, '');
  
  const valResult = validatePhoneInputRealtime(cleanPhone, country, 'client-phone-err');
  if (!valResult) {
    alert("Save Failed: Phone number format incorrect!");
    return;
  }
  const phone = country + cleanPhone;

  const birthdayText = document.getElementById('client-birthday-input').value;
  const anniversaryText = document.getElementById('client-anniversary-input').value;
  const purchaseText = document.getElementById('client-purchase-input').value;

  const birthday = convertTextDateToISO(birthdayText);
  const anniversary = convertTextDateToISO(anniversaryText);
  const purchaseDate = convertTextDateToISO(purchaseText);

  const address = document.getElementById('client-address-input').value;
  const frequency = document.getElementById('client-frequency-select').value;
  const remarks = document.getElementById('client-remarks-input').value;

  if (id) {
    const idx = state.clients.findIndex(c => c.id === id);
    if (idx !== -1) {
      state.clients[idx] = { id, name, phone, birthday, anniversary, purchaseDate, address, frequency, remarks };
      addLog(`Updated client profile for ${name}`, 'info');
    }
  } else {
    const newId = 'c_' + Date.now();
    state.clients.push({ id: newId, name, phone, birthday, anniversary, purchaseDate, address, frequency, remarks });
    addLog(`Created new client profile: ${name}`, 'success');
  }

  const userKey = state.currentUser ? state.currentUser.email : 'guest';
  localStorage.setItem(`zeva_clients_${userKey}`, JSON.stringify(state.clients));
  closeClientModal();
  renderClients();
  renderDashboardStats();
};

window.editClient = function(id) {
  const client = state.clients.find(c => c.id === id);
  if (!client) return;

  document.getElementById('client-form-id').value = client.id;
  document.getElementById('client-name-input').value = client.name;
  
  const clientPhone = client.phone || '';
  let country = '+91';
  let phonePart = clientPhone;
  for (let c of ALL_COUNTRIES) {
    if (clientPhone.startsWith(c.code)) {
      country = c.code;
      phonePart = clientPhone.substring(c.code.length);
      break;
    }
  }
  document.getElementById('client-phone-country').value = country;
  document.getElementById('client-phone-input').value = phonePart;

  const birthdayText = convertISOToTextDate(client.birthday || '');
  const anniversaryText = convertISOToTextDate(client.anniversary || '');
  const purchaseText = convertISOToTextDate(client.purchaseDate || '');

  document.getElementById('client-birthday-input').value = birthdayText;
  document.getElementById('client-birthday-picker').value = client.birthday || '';
  
  document.getElementById('client-anniversary-input').value = anniversaryText;
  document.getElementById('client-anniversary-picker').value = client.anniversary || '';
  
  document.getElementById('client-purchase-input').value = purchaseText;
  document.getElementById('client-purchase-picker').value = client.purchaseDate || '';

  document.getElementById('client-address-input').value = client.address || '';
  document.getElementById('client-frequency-select').value = client.frequency || '0';
  document.getElementById('client-remarks-input').value = client.remarks || '';

  document.getElementById('client-modal-title').textContent = 'Edit Client Details';
  document.getElementById('client-modal').classList.remove('hide');
};

window.deleteClient = function(id) {
  if (confirm("Delete this client record?")) {
    state.clients = state.clients.filter(c => c.id !== id);
    const userKey = state.currentUser ? state.currentUser.email : 'guest';
    localStorage.setItem(`zeva_clients_${userKey}`, JSON.stringify(state.clients));
    addLog("Deleted client profile.", "warning");
    renderClients();
    renderDashboardStats();
  }
};

// Scheduler Calendar Renderer
function renderCalendar() {
  const calendarContainer = document.getElementById('calendar-view-container');
  if (!calendarContainer) return;

  const year = 2026;
  const month = 6; // July
  const monthName = "July 2026";

  const calendarHeader = `
    <div class="flex-between" style="margin-bottom: 20px;">
      <h3 class="outfit-font">${monthName}</h3>
      <div style="font-size: 12px; color: var(--text-secondary); display: flex; gap: 12px;">
        <span><span style="color: var(--accent-gold)">●</span> Birthday Wish</span>
        <span><span style="color: var(--accent-cyan)">●</span> Anniversary</span>
        <span><span style="color: rgba(157, 78, 221, 1)">●</span> Purchase Followup</span>
      </div>
    </div>
    <div class="calendar-grid">
      <div class="calendar-day-header">SUN</div>
      <div class="calendar-day-header">MON</div>
      <div class="calendar-day-header">TUE</div>
      <div class="calendar-day-header">WED</div>
      <div class="calendar-day-header">THU</div>
      <div class="calendar-day-header">FRI</div>
      <div class="calendar-day-header">SAT</div>
  `;

  let calendarDaysHTML = '';
  for (let i = 0; i < 3; i++) {
    calendarDaysHTML += `<div class="calendar-day empty"></div>`;
  }

  const daysInJuly = 31;
  const todayDate = new Date();
  
  for (let day = 1; day <= daysInJuly; day++) {
    const isToday = todayDate.getDate() === day && todayDate.getMonth() === month && todayDate.getFullYear() === year;
    const events = [];

    state.clients.forEach(c => {
      // Birthday Checks
      if (state.flows.birthday && state.flows.birthday.active && c.birthday) {
        const bDay = new Date(c.birthday);
        
        if (state.flows.birthday.dday.active && bDay.getMonth() === month && bDay.getDate() === day) {
          events.push({ type: 'birthday', label: `🎂 ${c.name} Bday (D-Day)` });
        }
        if (state.flows.birthday.prior.active) {
          const prior = new Date(year, bDay.getMonth(), bDay.getDate());
          prior.setDate(prior.getDate() - state.flows.birthday.prior.days);
          if (prior.getMonth() === month && prior.getDate() === day) {
            events.push({ type: 'birthday', label: `🎂 ${c.name} Bday (${state.flows.birthday.prior.days}d prior)` });
          }
        }
      }

      // Anniversary Checks
      if (state.flows.anniversary && state.flows.anniversary.active && c.anniversary) {
        const aDay = new Date(c.anniversary);
        
        if (state.flows.anniversary.dday.active && aDay.getMonth() === month && aDay.getDate() === day) {
          events.push({ type: 'anniversary', label: `💍 ${c.name} Anniv (D-Day)` });
        }
        if (state.flows.anniversary.prior.active) {
          const prior = new Date(year, aDay.getMonth(), aDay.getDate());
          prior.setDate(prior.getDate() - state.flows.anniversary.prior.days);
          if (prior.getMonth() === month && prior.getDate() === day) {
            events.push({ type: 'anniversary', label: `💍 ${c.name} Anniv (${state.flows.anniversary.prior.days}d prior)` });
          }
        }
      }

      // Purchase followups
      if (state.flows.purchase && state.flows.purchase.active && c.purchaseDate && c.frequency && c.frequency !== '0') {
        const pDate = new Date(c.purchaseDate);
        const offset = parseInt(c.frequency);
        const target = new Date(pDate);
        target.setDate(target.getDate() + offset);

        if (target.getFullYear() === year && target.getMonth() === month && target.getDate() === day) {
          events.push({ type: 'purchase', label: `🛍️ ${c.name} (${c.frequency}d Followup)` });
        }
      }
    });

    calendarDaysHTML += `
      <div class="calendar-day ${isToday ? 'today' : ''}" onclick="openCalendarDayModal(${day})" style="cursor: pointer;">
        <span class="calendar-day-num">${day}</span>
        <div class="calendar-events">
          ${events.map(ev => `<div class="event-dot event-${ev.type}" title="${ev.label}">${ev.label}</div>`).join('')}
        </div>
      </div>
    `;
  }

  const totalCells = 3 + daysInJuly;
  const remaining = 35 - totalCells;
  for (let i = 0; i < (remaining > 0 ? remaining : remaining + 7); i++) {
    calendarDaysHTML += `<div class="calendar-day empty"></div>`;
  }

  calendarContainer.innerHTML = calendarHeader + calendarDaysHTML + '</div>';
}

// Visits Logs
window.renderVisits = function() {
  const visitList = document.getElementById('visit-log-container');
  if (!visitList) return;

  const searchQuery = document.getElementById('visit-search').value.toLowerCase();
  const filtered = state.visits.filter(v => 
    v.clientName.toLowerCase().includes(searchQuery) ||
    v.phone.includes(searchQuery) ||
    v.message.toLowerCase().includes(searchQuery)
  );

  visitList.innerHTML = filtered.map(v => `
    <div class="glass-card" style="margin-bottom: 16px; padding: 16px; position: relative;">
      <div class="flex-between" style="margin-bottom: 8px;">
        <span style="font-weight: 700; color: var(--accent-purple);">${v.clientName}</span>
        <span style="font-size: 11px; color: var(--text-muted);">${new Date(v.timestamp).toLocaleString()}</span>
      </div>
      <div style="font-size: 12px; color: var(--text-secondary); margin-bottom: 6px;">Phone: ${v.phone}</div>
      <div style="font-size: 13px; font-style: italic; background-color: rgba(255,255,255,0.02); padding: 10px; border-radius: 8px; border-left: 3px solid var(--accent-cyan);">
        "${v.message}"
      </div>
    </div>
  `).join('');
};

window.openVisitModal = function(clientId) {
  const client = state.clients.find(c => c.id === clientId);
  if (!client) return;

  document.getElementById('visit-client-id').value = client.id;
  document.getElementById('visit-client-name').textContent = client.name;
  document.getElementById('visit-client-phone').textContent = client.phone;

  const templates = [
    "Hey [Name]! ✨ Thank you for dropping by today. It was absolute vibes having you! Can't wait to see you again. Have a killer day! ⚡",
    "Hello [Name], thanks for visiting us today! We appreciate your support. Let us know how we can make your next visit even better! 🙌",
    "Hi [Name]! 🌟 Thanks for stopping by. Here is a special 10% coupon for your next visit: ZEVA10. See you soon! 🛍️"
  ];
  const randomTemplate = templates[Math.floor(Math.random() * templates.length)];
  const personalizedMessage = randomTemplate.replace('[Name]', client.name);

  document.getElementById('visit-msg-textarea').value = personalizedMessage;
  document.getElementById('visit-modal').classList.remove('hide');
};

window.closeVisitModal = function() {
  document.getElementById('visit-modal').classList.add('hide');
};

window.logCustomerVisit = function(e) {
  e.preventDefault();
  const clientId = document.getElementById('visit-client-id').value;
  const client = state.clients.find(c => c.id === clientId);
  if (!client) return;

  const finalMessage = document.getElementById('visit-msg-textarea').value;
  const channel = document.getElementById('visit-channel-select').value;

  const newVisit = {
    id: 'v_' + Date.now(),
    clientId: client.id,
    clientName: client.name,
    phone: client.phone,
    timestamp: new Date().toISOString(),
    message: finalMessage,
    channel
  };

  state.visits.unshift(newVisit);
  const userKey = state.currentUser ? state.currentUser.email : 'guest';
  localStorage.setItem(`zeva_visits_${userKey}`, JSON.stringify(state.visits));

  addLog(`Recorded visit for ${client.name}. Dispatching Greeting [${channel}].`, "success");
  setTimeout(() => {
    addLog(`[Simulator] Message delivered to ${client.name} via ${channel}!`, "success");
  }, 1000);
  closeVisitModal();
  renderDashboardStats();
  if (state.activeTab === 'visits') renderVisits();
};

window.openBroadcastModal = function() {
  document.getElementById('broadcast-modal').classList.remove('hide');
};

window.closeBroadcastModal = function() {
  document.getElementById('broadcast-modal').classList.add('hide');
};

window.sendBroadcast = function(e) {
  e.preventDefault();
  const template = document.getElementById('broadcast-msg-textarea').value;
  const channel = document.getElementById('broadcast-channel-select').value;

  if (!template) return;

  addLog(`Initiating bulk broadcast using channel: [${channel}]`, "info");
  
  let sentCount = 0;
  state.clients.forEach(c => {
    const msg = template.replace('[Name]', c.name);
    setTimeout(() => {
      addLog(`[Broadcast] Simulated deliver to ${c.name} (${c.phone})`, "success");
    }, sentCount * 300);
    sentCount++;
  });

  alert(`🚀 Zeva Broadcaster:\nBulk campaign initiated for ${state.clients.length} clients! Check activity terminal logs for real-time delivery.`);
  closeBroadcastModal();
};

// Owner Settings dashboard panels
window.renderAdminPanel = function() {
  const container = document.getElementById('admin-settings-container');
  if (!container) return;

  const config = window.ZEVA_CONFIG;
  const pendingRequests = state.paymentRequests || [];
  const clientTasks = state.scheduledTasks || [];

  container.innerHTML = `
    <!-- Payment Requests Notifications -->
    <div class="glass-card" style="margin-bottom: 24px; border-color: ${pendingRequests.length > 0 ? 'var(--accent-purple)' : 'var(--border-color)'};">
      <div class="flex-between" style="margin-bottom: 16px;">
        <h3 class="outfit-font" style="color: var(--accent-purple);"><i class="fas fa-bell"></i> Payment Request Notifications</h3>
        ${pendingRequests.length > 0 ? `<span class="badge badge-sms" style="background: red; color: white;">${pendingRequests.length} PENDING</span>` : '<span class="badge badge-whatsapp">NO NEW REQUESTS</span>'}
      </div>
      
      ${pendingRequests.length === 0 ? `
        <p style="font-size: 13px; color: var(--text-secondary);">No pending activation requests from users.</p>
      ` : `
        <div class="table-container">
          <table>
            <thead>
              <tr>
                <th>User Name</th>
                <th>Email</th>
                <th>Phone Number</th>
                <th>Selected Plan</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              ${pendingRequests.map(req => `
                <tr>
                  <td style="font-weight:600;">${req.name}</td>
                  <td>${req.email}</td>
                  <td>${req.phone}</td>
                  <td><span class="badge badge-whatsapp-biz">${req.plan}</span></td>
                  <td>
                    <button class="btn btn-primary" onclick="approveUserPayment('${req.email}')" style="padding: 6px 12px; font-size: 12px;">Approve & Allow</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `}
    </div>

    <!-- secret dropdown alert builder for Ritu -->
    <div class="glass-card" style="margin-bottom: 24px;">
      <h3 class="outfit-font" style="margin-bottom: 16px; color: var(--accent-purple);"><i class="fas fa-comment-medical"></i> Dispatch Custom Message to Users</h3>
      <p style="font-size: 12px; color: var(--text-secondary); margin-bottom: 16px;">Select a user account to send them a custom message modal alert upon their next login.</p>
      
      <div class="form-group" style="margin-bottom: 12px;">
        <label>Select User Account</label>
        <select id="admin-client-select" class="input-ctrl">
          <option value="">-- Choose User --</option>
          ${state.accounts.map(acc => `<option value="${acc.email}">${acc.name} (${acc.email})</option>`).join('')}
        </select>
      </div>

      <div class="form-group" style="margin-bottom: 16px;">
        <label>Message Content</label>
        <textarea id="admin-client-alert-msg" class="input-ctrl" rows="2" placeholder="e.g. Please update your brand logo!"></textarea>
      </div>

      <button class="btn btn-primary" onclick="saveUserAlertMessage()">Save User Alert Message</button>
    </div>

    <!-- Client Automation Task Logs Queue -->
    <div class="glass-card" style="margin-bottom: 24px;">
      <h3 class="outfit-font" style="margin-bottom: 8px; color: var(--accent-cyan);"><i class="fas fa-tasks"></i> Client-wise Automation Logs & Task Controls</h3>
      <p style="font-size: 12px; color: var(--text-secondary); margin-bottom: 20px;">Review simulated outgoing greetings. You can edit messages or click <b>Stop Task</b> to cancel them before delivery.</p>
      
      ${clientTasks.length === 0 ? `
        <p style="font-size: 13px; color: var(--text-secondary); text-align: center; padding: 20px;">No scheduled tasks in automation logs queue.</p>
      ` : `
        <div style="display: flex; flex-direction: column; gap: 12px;">
          ${clientTasks.map(task => `
            <div class="glass-card" style="padding: 16px; border-color: rgba(255,255,255,0.05); background: ${task.active ? 'rgba(255,255,255,0.01)' : 'rgba(255,0,0,0.02)'}">
              <div class="flex-between" style="margin-bottom: 10px;">
                <div>
                  <span style="font-weight: 700; font-size: 14px;">${task.clientName}</span>
                  <span class="badge badge-whatsapp-biz" style="font-size: 10px; margin-left: 8px;">${task.eventType}</span>
                </div>
                <span style="font-size: 11px; color: var(--text-muted);">Status: ${task.active ? '<span style="color: var(--success)">ACTIVE</span>' : '<span style="color: var(--danger)">STOPPED</span>'}</span>
              </div>
              <div class="form-group" style="margin-bottom: 10px;">
                <textarea class="input-ctrl" id="task-text-${task.id}" style="font-size: 12px; line-height: 1.4;" rows="2">${task.messageText}</textarea>
              </div>
              <div style="display: flex; justify-content: flex-end; gap: 8px;">
                <button class="btn btn-secondary" onclick="updateTaskMessage('${task.id}')" style="padding: 6px 12px; font-size: 11px;">Update Message</button>
                <button class="btn ${task.active ? 'btn-danger' : 'btn-primary'}" onclick="toggleTaskActiveState('${task.id}')" style="padding: 6px 12px; font-size: 11px;">
                  ${task.active ? 'Stop Task' : 'Activate'}
                </button>
                <button class="btn btn-accent" onclick="dispatchTaskManually('${task.id}')" style="padding: 6px 12px; font-size: 11px; color: black;" ${!task.active ? 'disabled' : ''}>Dispatch Now</button>
              </div>
            </div>
          `).join('')}
        </div>
      `}
    </div>

    <!-- Global settings configuration widget -->
    <div class="glass-card" style="margin-bottom: 24px;">
      <h3 class="outfit-font" style="margin-bottom: 16px; color: var(--accent-purple);"><i class="fas fa-cogs"></i> Owner Configuration Panel</h3>
      
      <div class="form-group" style="margin-bottom: 12px;">
        <label>System-wide Alert Marquee Warning Message</label>
        <input type="text" id="admin-warning-marquee-text" class="input-ctrl" placeholder="e.g. Scheduled Maintenance tonight" value="${config.globalWarningText || ''}">
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
        <div class="form-group">
          <label>Global Trial Duration (Days)</label>
          <input type="number" id="admin-trial-days" class="input-ctrl" value="${config.trialDurationDays || 3}">
        </div>
        <div class="form-group">
          <label>Expiry warning alerts dispatch channel</label>
          <select id="admin-expiry-channel" class="input-ctrl">
            <option value="WhatsApp Business" ${config.expiryChannel === 'WhatsApp Business' ? 'selected' : ''}>WhatsApp Business</option>
            <option value="WhatsApp Personal" ${config.expiryChannel === 'WhatsApp Personal' ? 'selected' : ''}>WhatsApp Personal</option>
            <option value="SMS" ${config.expiryChannel === 'SMS' ? 'selected' : ''}>Carrier SMS</option>
            <option value="None" ${config.expiryChannel === 'None' ? 'selected' : ''}>None</option>
          </select>
        </div>
      </div>

      <div class="form-group">
        <label class="flex-align" style="cursor: pointer; gap: 8px; margin-bottom: 16px;">
          <input type="checkbox" id="admin-payment-req-toggle" ${config.isPaymentRequired !== false ? 'checked' : ''}>
          <span>Enforce Trial Expiration Lockout</span>
        </label>
      </div>

      <button class="btn btn-primary" onclick="saveGlobalAdminSettings()">Save Global System Settings</button>
    </div>

    <div class="glass-card" style="margin-bottom: 24px;">
      <h3 class="outfit-font" style="margin-bottom: 16px; color: var(--accent-gold);">⚡ Owner Global Toggles Status</h3>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px;">
        <div>
          <div class="stat-label">Is Payment Complete?</div>
          <div class="stat-value" style="color: ${config.isPaymentCompleted ? 'var(--success)' : 'var(--danger)'}">
            ${config.isPaymentCompleted ? 'TRUE' : 'FALSE'}
          </div>
        </div>
        <div>
          <div class="stat-label">Owner Access Permitted?</div>
          <div class="stat-value" style="color: ${config.ownerAllowed ? 'var(--success)' : 'var(--danger)'}">
            ${config.ownerAllowed ? 'YES' : 'NO'}
          </div>
        </div>
        <div>
          <div class="stat-label">Trial Duration</div>
          <div class="stat-value">${config.trialDurationDays} Days</div>
        </div>
      </div>
    </div>

    <div class="glass-card">
      <h3 class="outfit-font" style="margin-bottom: 16px;">👤 User Registrations & Payment Controls</h3>
      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone Number</th>
              <th>Password</th>
              <th>Allow Access (Paid Status)</th>
            </tr>
          </thead>
          <tbody>
            ${state.accounts.map(acc => `
              <tr>
                <td style="font-weight: 600;">${acc.name}</td>
                <td>${acc.email}</td>
                <td>${acc.phone || '-'}</td>
                <td style="font-family: monospace; font-size: 12px;">${acc.password}</td>
                <td>
                  <div style="display: flex; align-items: center; gap: 8px;">
                    <label class="switch">
                      <input type="checkbox" onchange="toggleAccountPayment('${acc.email}', this.checked)" ${acc.isPaid ? 'checked' : ''}>
                      <span class="slider"></span>
                    </label>
                    <span style="font-size: 12px; font-weight: 600; color: ${acc.isPaid ? 'var(--success)' : 'var(--text-secondary)'}">
                      ${acc.isPaid ? 'PAID' : 'UNPAID'}
                    </span>
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
};

window.saveUserAlertMessage = function() {
  const email = document.getElementById('admin-client-select').value;
  const msg = document.getElementById('admin-client-alert-msg').value.trim();
  if (!email) {
    alert("Please select a user account first.");
    return;
  }
  
  const idx = state.accounts.findIndex(a => a.email === email);
  if (idx !== -1) {
    state.accounts[idx].loginAlertMessage = msg;
    localStorage.setItem('zeva_accounts', JSON.stringify(state.accounts));
    addLog(`Saved alert message for ${email}: "${msg}"`, "warning");
    alert("Saved successfully! User will see this message upon their next login.");
    renderAdminPanel();
  }
};

window.saveGlobalAdminSettings = function() {
  const warningText = document.getElementById('admin-warning-marquee-text').value;
  const trialDays = parseInt(document.getElementById('admin-trial-days').value);
  const paymentReq = document.getElementById('admin-payment-req-toggle').checked;
  const expiryChan = document.getElementById('admin-expiry-channel').value;

  window.ZEVA_CONFIG.globalWarningText = warningText;
  window.ZEVA_CONFIG.trialDurationDays = trialDays;
  window.ZEVA_CONFIG.isPaymentRequired = paymentReq;
  window.ZEVA_CONFIG.expiryChannel = expiryChan;

  localStorage.setItem('zeva_global_config', JSON.stringify(window.ZEVA_CONFIG));
  
  const marquee = document.getElementById('global-warning-marquee');
  if (marquee) {
    if (warningText) {
      marquee.textContent = "📢 " + warningText;
      marquee.style.display = 'block';
    } else {
      marquee.style.display = 'none';
    }
  }

  addLog("Owner global configurations saved.", "success");
  checkAccessAndTrial();
  renderAdminPanel();
};

// Client task logs controls
window.updateTaskMessage = function(taskId) {
  const msg = document.getElementById(`task-text-${taskId}`).value;
  const idx = state.scheduledTasks.findIndex(t => t.id === taskId);
  if (idx !== -1) {
    state.scheduledTasks[idx].messageText = msg;
    localStorage.setItem('zeva_scheduled_tasks', JSON.stringify(state.scheduledTasks));
    addLog(`Updated scheduled message details for task [${taskId}].`, 'info');
    alert("Message updated successfully!");
  }
};

window.toggleTaskActiveState = function(taskId) {
  const idx = state.scheduledTasks.findIndex(t => t.id === taskId);
  if (idx !== -1) {
    state.scheduledTasks[idx].active = !state.scheduledTasks[idx].active;
    localStorage.setItem('zeva_scheduled_tasks', JSON.stringify(state.scheduledTasks));
    addLog(`Set task [${taskId}] active status to: ${state.scheduledTasks[idx].active}`, 'warning');
    renderAdminPanel();
  }
};

window.dispatchTaskManually = function(taskId) {
  const idx = state.scheduledTasks.findIndex(t => t.id === taskId);
  if (idx !== -1) {
    const task = state.scheduledTasks[idx];
    addLog(`[Manual Dispatch] Campaign dispatched to client ${task.clientName} via ${task.channel}`, 'success');
    simulateDelivery(task.clientName, task.messageText, task.channel);
    
    // Remove task from pending queue after sending
    state.scheduledTasks = state.scheduledTasks.filter(t => t.id !== taskId);
    localStorage.setItem('zeva_scheduled_tasks', JSON.stringify(state.scheduledTasks));
    renderAdminPanel();
    alert("Dispatched message successfully!");
  }
};

// Expandable Workflow Cards
window.toggleWorkflowCard = function(cardId) {
  const card = document.getElementById(cardId);
  if (card) {
    const wasOpen = card.classList.contains('open');
    document.querySelectorAll('.workflow-card').forEach(c => c.classList.remove('open'));
    document.querySelectorAll('.collapse-icon i').forEach(i => i.className = 'fas fa-chevron-down');
    
    if (!wasOpen) {
      card.classList.add('open');
      const icon = card.querySelector('.collapse-icon i');
      if (icon) icon.className = 'fas fa-chevron-up';
    }
  }
};

window.toggleSmartTemplateDisplay = function(containerId, isChecked) {
  const container = document.getElementById(containerId);
  if (container) {
    container.style.display = isChecked ? 'block' : 'none';
  }
};

// Populate Workflow inputs from State
window.populateFlowsSettings = function() {
  if (!state.flows) return;
  
  // Birthday Campaigns
  document.getElementById('flow-bday-active').checked = state.flows.birthday.active;
  document.getElementById('flow-bday-channel').value = state.flows.birthday.channel;
  
  document.getElementById('flow-bday-prior-enable').checked = state.flows.birthday.prior.active;
  document.getElementById('flow-bday-prior-days').value = state.flows.birthday.prior.days || 7;
  document.getElementById('flow-bday-template-prior').value = state.flows.birthday.prior.template || '';
  
  document.getElementById('flow-bday-dday-enable').checked = state.flows.birthday.dday.active;
  document.getElementById('flow-bday-template-dday').value = state.flows.birthday.dday.template || '';

  toggleSmartTemplateDisplay('flow-bday-prior-container', state.flows.birthday.prior.active);
  toggleSmartTemplateDisplay('flow-bday-dday-container', state.flows.birthday.dday.active);
  
  const bdayBadge = document.getElementById('bday-flow-badge-status');
  if (bdayBadge) {
    bdayBadge.textContent = state.flows.birthday.active ? 'Active' : 'Inactive';
    bdayBadge.className = state.flows.birthday.active ? 'badge badge-whatsapp' : 'badge badge-sms';
  }

  // Anniversary Campaigns
  document.getElementById('flow-anniv-active').checked = state.flows.anniversary.active;
  document.getElementById('flow-anniv-channel').value = state.flows.anniversary.channel;
  
  document.getElementById('flow-anniv-prior-enable').checked = state.flows.anniversary.prior.active;
  document.getElementById('flow-anniv-prior-days').value = state.flows.anniversary.prior.days || 7;
  document.getElementById('flow-anniv-template-prior').value = state.flows.anniversary.prior.template || '';
  
  document.getElementById('flow-anniv-dday-enable').checked = state.flows.anniversary.dday.active;
  document.getElementById('flow-anniv-template-dday').value = state.flows.anniversary.dday.template || '';

  toggleSmartTemplateDisplay('flow-anniv-prior-container', state.flows.anniversary.prior.active);
  toggleSmartTemplateDisplay('flow-anniv-dday-container', state.flows.anniversary.dday.active);

  const annivBadge = document.getElementById('anniv-flow-badge-status');
  if (annivBadge) {
    annivBadge.textContent = state.flows.anniversary.active ? 'Active' : 'Inactive';
    annivBadge.className = state.flows.anniversary.active ? 'badge badge-whatsapp' : 'badge badge-sms';
  }

  // Purchase follow-up
  document.getElementById('flow-purchase-active').checked = state.flows.purchase.active;
  document.getElementById('flow-purchase-channel').value = state.flows.purchase.channel;
  document.getElementById('flow-purchase-template').value = state.flows.purchase.template;
  
  const purchaseBadge = document.getElementById('purchase-flow-badge-status');
  if (purchaseBadge) {
    purchaseBadge.textContent = state.flows.purchase.active ? 'Active' : 'Inactive';
    purchaseBadge.className = state.flows.purchase.active ? 'badge badge-whatsapp-biz' : 'badge badge-sms';
  }
};

window.saveWorkflow = function(e, type) {
  if (e) e.preventDefault();
  
  if (type === 'birthday') {
    state.flows.birthday.active = document.getElementById('flow-bday-active').checked;
    state.flows.birthday.channel = document.getElementById('flow-bday-channel').value;
    state.flows.birthday.prior = {
      active: document.getElementById('flow-bday-prior-enable').checked,
      days: parseInt(document.getElementById('flow-bday-prior-days').value),
      template: document.getElementById('flow-bday-template-prior').value
    };
    state.flows.birthday.dday = {
      active: document.getElementById('flow-bday-dday-enable').checked,
      template: document.getElementById('flow-bday-template-dday').value
    };
    addLog("Birthday Campaign automation configs updated.", "success");
  } else if (type === 'anniversary') {
    state.flows.anniversary.active = document.getElementById('flow-anniv-active').checked;
    state.flows.anniversary.channel = document.getElementById('flow-anniv-channel').value;
    state.flows.anniversary.prior = {
      active: document.getElementById('flow-anniv-prior-enable').checked,
      days: parseInt(document.getElementById('flow-anniv-prior-days').value),
      template: document.getElementById('flow-anniv-template-prior').value
    };
    state.flows.anniversary.dday = {
      active: document.getElementById('flow-anniv-dday-enable').checked,
      template: document.getElementById('flow-anniv-template-dday').value
    };
    addLog("Anniversary Campaign automation configs updated.", "success");
  } else if (type === 'purchase') {
    state.flows.purchase = {
      active: document.getElementById('flow-purchase-active').checked,
      channel: document.getElementById('flow-purchase-channel').value,
      template: document.getElementById('flow-purchase-template').value
    };
    addLog("Purchase delayed follow-up configs updated.", "success");
  }

  localStorage.setItem('zeva_flows_v2', JSON.stringify(state.flows));
  populateFlowsSettings();
  renderCalendar();
  alert("⚡ Zeva Flows: Campaign configuration saved!");
};

// Automation Campaign Sweep Engine
window.runAutomationSweep = function() {
  if (!state.flows) return;
  addLog("Running automated campaign sweeps for scheduled events...", "info");
  
  const today = new Date("2026-07-08"); // Current mockup date
  const todayMonth = today.getMonth();
  const todayDay = today.getDate();
  const todayYear = today.getFullYear();
  
  let sweepCount = 0;

  // Clear pending queue and populate new sweeps tasks for owner preview
  state.scheduledTasks = [];

  state.clients.forEach(c => {
    // 1. Birthday checks
    if (state.flows.birthday && state.flows.birthday.active && c.birthday) {
      const bDay = new Date(c.birthday);
      
      // D-Day Check
      if (state.flows.birthday.dday.active && bDay.getMonth() === todayMonth && bDay.getDate() === todayDay) {
        const msg = state.flows.birthday.dday.template.replace('[Name]', c.name);
        state.scheduledTasks.push({
          id: 'task_bday_dday_' + c.id,
          clientId: c.id,
          clientName: c.name,
          eventType: 'Birthday Wish (D-Day)',
          messageText: msg,
          channel: state.flows.birthday.channel,
          active: true
        });
        sweepCount++;
      }
      
      // Prior Check
      if (state.flows.birthday.prior.active) {
        const priorDate = new Date(todayYear, bDay.getMonth(), bDay.getDate());
        priorDate.setDate(priorDate.getDate() - state.flows.birthday.prior.days);
        if (priorDate.getMonth() === todayMonth && priorDate.getDate() === todayDay) {
          const msg = state.flows.birthday.prior.template.replace('[Name]', c.name);
          state.scheduledTasks.push({
            id: 'task_bday_prior_' + c.id,
            clientId: c.id,
            clientName: c.name,
            eventType: `Birthday Reminder (${state.flows.birthday.prior.days}d prior)`,
            messageText: msg,
            channel: state.flows.birthday.channel,
            active: true
          });
          sweepCount++;
        }
      }
    }

    // 2. Anniversary checks
    if (state.flows.anniversary && state.flows.anniversary.active && c.anniversary) {
      const aDay = new Date(c.anniversary);
      
      // D-Day Check
      if (state.flows.anniversary.dday.active && aDay.getMonth() === todayMonth && aDay.getDate() === todayDay) {
        const msg = state.flows.anniversary.dday.template.replace('[Name]', c.name);
        state.scheduledTasks.push({
          id: 'task_anniv_dday_' + c.id,
          clientId: c.id,
          clientName: c.name,
          eventType: 'Anniversary greeting (D-Day)',
          messageText: msg,
          channel: state.flows.anniversary.channel,
          active: true
        });
        sweepCount++;
      }
      
      // Prior Check
      if (state.flows.anniversary.prior.active) {
        const priorDate = new Date(todayYear, aDay.getMonth(), aDay.getDate());
        priorDate.setDate(priorDate.getDate() - state.flows.anniversary.prior.days);
        if (priorDate.getMonth() === todayMonth && priorDate.getDate() === todayDay) {
          const msg = state.flows.anniversary.prior.template.replace('[Name]', c.name);
          state.scheduledTasks.push({
            id: 'task_anniv_prior_' + c.id,
            clientId: c.id,
            clientName: c.name,
            eventType: `Anniversary reminder (${state.flows.anniversary.prior.days}d prior)`,
            messageText: msg,
            channel: state.flows.anniversary.channel,
            active: true
          });
          sweepCount++;
        }
      }
    }

    // 3. Purchase follow-up frequency delays
    if (state.flows.purchase && state.flows.purchase.active && c.purchaseDate && c.frequency && c.frequency !== '0') {
      const pDate = new Date(c.purchaseDate);
      const daysOffset = parseInt(c.frequency);
      const targetDate = new Date(pDate);
      targetDate.setDate(targetDate.getDate() + daysOffset);
      
      if (targetDate.getFullYear() === todayYear && targetDate.getMonth() === todayMonth && targetDate.getDate() === todayDay) {
        const formattedPDate = formatDate(c.purchaseDate);
        const msg = state.flows.purchase.template.replace('[Name]', c.name).replace('[Date]', formattedPDate);
        state.scheduledTasks.push({
          id: 'task_purchase_' + c.id,
          clientId: c.id,
          clientName: c.name,
          eventType: `Purchase follow-up (${c.frequency} Days Delay)`,
          messageText: msg,
          channel: state.flows.purchase.channel,
          active: true
        });
        sweepCount++;
      }
    }
  });

  // Save populated tasks to storage
  localStorage.setItem('zeva_scheduled_tasks', JSON.stringify(state.scheduledTasks));

  // Run alert checks for trial user expiration notices
  runTrialExpirationAutomationAlerts();

  if (sweepCount === 0) {
    addLog("Automated Sweep complete. No actions scheduled for today (July 8, 2026).", "info");
  } else {
    addLog(`Automated Sweep complete. Registered ${sweepCount} tasks in owner logs queue.`, "success");
  }
};

function runTrialExpirationAutomationAlerts() {
  const config = window.ZEVA_CONFIG;
  const channel = config.expiryChannel;
  if (!channel || channel === 'None') return;

  const today = new Date();
  
  state.accounts.forEach(user => {
    if (user.isPaid) return; // Skip paid users

    const start = new Date(config.trialStartDate);
    const timeDiff = today.getTime() - start.getTime();
    const daysElapsed = Math.floor(timeDiff / (1000 * 3600 * 24));
    const daysLeft = config.trialDurationDays - daysElapsed;

    // Send notifications at 15d prior, 7d prior, 1d prior, on D-day
    // Since trial is 3 days: let's map them to 15, 7, 1, 0 days remaining
    if (daysLeft === 15 || daysLeft === 7 || daysLeft === 1 || daysLeft === 0) {
      const label = daysLeft === 0 ? "at D-Day" : `${daysLeft} days prior`;
      const msg = `Hi ${user.name}, your Zeva Trial subscription expires in ${daysLeft} days (${label}). Please update payment to continue using Zeva.`;
      
      addLog(`[Trial Automated Expiry] Dispatch warning warning (${label}) to ${user.name} via ${channel}`, "warning");
      simulateDelivery(user.name, msg, channel);
    }
  });
}

function simulateDelivery(clientName, message, channel) {
  setTimeout(() => {
    addLog(`[Simulator] Message delivered to ${clientName} via ${channel}!`, "success");
  }, 1000);
}

// User Profile Details saving
window.saveUserProfileDetails = function() {
  if (!state.currentUser) return;
  
  const bizName = document.getElementById('profile-biz-name').value;
  const industry = document.getElementById('profile-industry').value;
  const logoUrl = document.getElementById('profile-logo-url').value;
  const dispatchTime = document.getElementById('profile-dispatch-time').value;
  const enable2FA = document.getElementById('profile-enable-2fa').checked;

  state.currentUser.profile = { bizName, industry, logoUrl, dispatchTime, enable2FA };
  localStorage.setItem('zeva_current_user', JSON.stringify(state.currentUser));

  const idx = state.accounts.findIndex(a => a.email === state.currentUser.email);
  if (idx !== -1) {
    state.accounts[idx].profile = state.currentUser.profile;
    localStorage.setItem('zeva_accounts', JSON.stringify(state.accounts));
  }

  if (bizName) {
    document.querySelector('.logo-text').textContent = bizName;
  } else {
    document.querySelector('.logo-text').textContent = 'Zeva';
  }

  addLog(`User business profile details updated.`, 'success');
};

// Date Format Syncing
window.formatDateTextInput = function(input) {
  let val = input.value.replace(/\D/g, '');
  if (val.length > 8) val = val.substring(0, 8);
  
  let formatted = '';
  if (val.length > 0) {
    formatted += val.substring(0, 2);
    if (val.length > 2) {
      formatted += '-' + val.substring(2, 4);
      if (val.length > 4) {
        formatted += '-' + val.substring(4, 8);
      }
    }
  }
  input.value = formatted;
};

window.syncDatePickerToText = function(textInputId, pickerValue) {
  if (!pickerValue) return;
  const parts = pickerValue.split('-');
  if (parts.length === 3) {
    document.getElementById(textInputId).value = `${parts[2]}-${parts[1]}-${parts[0]}`;
  }
};

window.syncTextDatePicker = function(textInputId, pickerId) {
  const textVal = document.getElementById(textInputId).value;
  const parsedISO = convertTextDateToISO(textVal);
  if (parsedISO) {
    document.getElementById(pickerId).value = parsedISO;
  }
};

function convertTextDateToISO(textVal) {
  if (!textVal) return '';
  const regex4 = /^(\d{2})-(\d{2})-(\d{4})$/;
  const regex2 = /^(\d{2})-(\d{2})-(\d{2})$/;
  
  let match = textVal.match(regex4);
  if (match) return `${match[3]}-${match[2]}-${match[1]}`;
  
  match = textVal.match(regex2);
  if (match) {
    const year = parseInt(match[3]) < 50 ? '20' + match[3] : '19' + match[3];
    return `${year}-${match[2]}-${match[1]}`;
  }
  return '';
}

function convertISOToTextDate(isoVal) {
  if (!isoVal) return '';
  const parts = isoVal.split('-');
  if (parts.length === 3) return `${parts[2]}-${parts[1]}-${parts[0]}`;
  return isoVal;
}

// Password OTP Recovery Workflow
window.showForgotPasswordCard = function() {
  document.getElementById('login-card').classList.add('hide');
  document.getElementById('signup-card').classList.add('hide');
  document.getElementById('forgot-card').classList.remove('hide');
  document.getElementById('otp-card').classList.add('hide');
  document.getElementById('reset-card').classList.add('hide');
};

window.handleForgotPassword = function(e) {
  e.preventDefault();
  const ident = document.getElementById('forgot-identifier').value.trim();
  
  const account = state.accounts.find(a => a.email === ident || a.phone === ident || (a.phone && a.phone.replace(/\D/g, '').endsWith(ident.replace(/\D/g, ''))));
  if (account) {
    state.recoveryOTP = Math.floor(1000 + Math.random() * 9000).toString();
    state.recoveryEmail = account.email;
    
    addLog(`[Gateway] Recovery OTP simulated for ${account.name}: ${state.recoveryOTP}`, "warning");
    alert(`[SIMULATED SMS/EMAIL OTP]\n\nYour 4-digit code is: ${state.recoveryOTP}`);
    
    document.getElementById('forgot-card').classList.add('hide');
    document.getElementById('otp-card').classList.remove('hide');
    document.getElementById('otp-subtitle').innerHTML = `Verification code sent to <b>${ident}</b>`;
    document.getElementById('otp-input').value = '';
    document.getElementById('otp-err-msg').style.display = 'none';
  } else {
    alert("Error: No account found matching this email or phone number.");
  }
};

window.resendMockOTP = function() {
  state.recoveryOTP = Math.floor(1000 + Math.random() * 9000).toString();
  addLog(`[Gateway] New recovery OTP: ${state.recoveryOTP}`, "warning");
  alert(`[SIMULATED SMS/EMAIL OTP - RESEND]\n\nNew 4-digit code is: ${state.recoveryOTP}`);
};

window.handleVerifyOTP = function(e) {
  e.preventDefault();
  const entered = document.getElementById('otp-input').value.trim();
  const errDiv = document.getElementById('otp-err-msg');

  if (entered === state.recoveryOTP) {
    errDiv.style.display = 'none';
    document.getElementById('otp-card').classList.add('hide');
    document.getElementById('reset-card').classList.remove('hide');
    document.getElementById('reset-user-email').value = state.recoveryEmail;
    
    const account = state.accounts.find(a => a.email === state.recoveryEmail);
    document.getElementById('reset-subtitle').textContent = `Resetting password for ${account ? account.name : 'User'}`;
  } else {
    errDiv.style.display = 'block';
  }
};

window.handleResetPassword = function(e) {
  e.preventDefault();
  const email = document.getElementById('reset-user-email').value;
  const newPass = document.getElementById('reset-new-password').value;
  const confirmPass = document.getElementById('reset-confirm-password').value;

  if (newPass !== confirmPass) {
    alert("Passwords do not match!");
    return;
  }

  if (!isPasswordStrong(newPass)) {
    alert("Error: New password is not strong enough.");
    return;
  }

  const idx = state.accounts.findIndex(a => a.email === email);
  if (idx !== -1) {
    state.accounts[idx].password = newPass;
    localStorage.setItem('zeva_accounts', JSON.stringify(state.accounts));
    addLog(`Password reset successfully for ${state.accounts[idx].name}`, "success");
    alert("Success! Your password has been updated. Please sign in now.");
    showLoginCard();
  }
};

window.checkPasswordStrength = function(inputEl, errId) {
  const errDiv = document.getElementById(errId);
  if (isPasswordStrong(inputEl.value)) {
    errDiv.style.display = 'none';
  } else {
    errDiv.style.display = 'block';
  }
};

window.isPasswordStrong = function(password) {
  const minLength = 8;
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasDigit = /[0-9]/.test(password);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
  return password.length >= minLength && hasUpper && hasLower && hasDigit && hasSpecial;
};

// General Validators
window.isValidEmail = function(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

window.togglePasswordVisibility = function(inputId, iconEl) {
  const input = document.getElementById(inputId);
  if (input) {
    const isPassword = input.type === 'password';
    input.type = isPassword ? 'text' : 'password';
    const icon = iconEl.querySelector('i');
    if (icon) icon.className = isPassword ? 'fas fa-eye-slash' : 'fas fa-eye';
  }
};

window.populateCountryDropdowns = function() {
  const dropdowns = ['signup-phone-country', 'client-phone-country'];
  dropdowns.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.innerHTML = ALL_COUNTRIES.map(c => `
        <option value="${c.code}" ${c.code === '+91' ? 'selected' : ''}>${c.flag} ${c.name} (${c.code})</option>
      `).join('');
    }
  });
};

// Real-time validations
window.validateEmailInputRealtime = function(emailVal, errorId) {
  const errDiv = document.getElementById(errorId);
  if (!errDiv) return;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const isValid = emailRegex.test(emailVal);
  if (isValid || emailVal.length === 0) {
    errDiv.style.display = 'none';
    errDiv.textContent = "";
  } else {
    errDiv.style.display = 'block';
    errDiv.textContent = "⚠️ Invalid email format.";
    errDiv.style.color = "var(--danger)";
  }
  return isValid;
};

window.validatePhoneInputRealtime = function(phoneVal, countryCode, errorId) {
  const errDiv = document.getElementById(errorId);
  if (!errDiv) return;
  const digits = phoneVal.replace(/\D/g, '');
  
  const rules = ALL_COUNTRIES.find(c => c.code === countryCode);
  let isValid = true;
  let message = "";

  if (digits.length === 0) {
    isValid = false;
    message = "Phone number digits are required.";
  } else if (rules) {
    isValid = rules.regex.test(digits);
    message = rules.message;
  } else {
    if (digits.length < 7 || digits.length > 15) {
      isValid = false;
      message = "International numbers must be between 7 and 15 digits.";
    }
  }

  if (isValid) {
    errDiv.style.display = 'none';
    errDiv.textContent = "";
  } else {
    errDiv.style.display = 'block';
    errDiv.textContent = "⚠️ " + message;
    errDiv.style.color = "var(--danger)";
  }
  return isValid;
};

// Owner approvals
window.toggleAccountPayment = function(email, isChecked) {
  const idx = state.accounts.findIndex(a => a.email === email);
  if (idx !== -1) {
    state.accounts[idx].isPaid = isChecked;
    localStorage.setItem('zeva_accounts', JSON.stringify(state.accounts));
    addLog(`Owner updated payment status for ${state.accounts[idx].name} to: ${isChecked ? 'PAID' : 'UNPAID'}`, "warning");
    
    if (state.currentUser && state.currentUser.email === email) {
      state.currentUser.isPaid = isChecked;
      localStorage.setItem('zeva_current_user', JSON.stringify(state.currentUser));
      checkAccessAndTrial();
    }
    renderAdminPanel();
  }
};

window.approveUserPayment = function(email) {
  const idx = state.accounts.findIndex(a => a.email === email);
  if (idx !== -1) {
    state.accounts[idx].isPaid = true;
    localStorage.setItem('zeva_accounts', JSON.stringify(state.accounts));
  }
  
  state.paymentRequests = state.paymentRequests.filter(r => r.email !== email);
  localStorage.setItem('zeva_payment_requests', JSON.stringify(state.paymentRequests));
  
  addLog(`Approved subscription for ${email}.`, "success");
  
  if (state.currentUser && state.currentUser.email === email) {
    state.currentUser.isPaid = true;
    localStorage.setItem('zeva_current_user', JSON.stringify(state.currentUser));
  }
  
  renderAdminPanel();
  updateAdminNotificationBadge();
  checkAccessAndTrial();
  alert(`User ${email} payment approved. Account unlocked!`);
};

window.updateAdminNotificationBadge = function() {
  const badgeId = 'admin-sidebar-notification-badge';
  let badgeEl = document.getElementById(badgeId);
  const pendingCount = (state.paymentRequests || []).length;
  const adminTab = document.getElementById('sidebar-admin-tab');
  if (!adminTab) return;
  
  if (pendingCount > 0 && state.currentUser && state.currentUser.isAdmin) {
    if (!badgeEl) {
      badgeEl = document.createElement('span');
      badgeEl.id = badgeId;
      badgeEl.style = "background: red; color: white; font-size: 10px; font-weight: 700; border-radius: 10px; padding: 2px 6px; margin-left: 8px;";
      adminTab.appendChild(badgeEl);
    }
    badgeEl.textContent = pendingCount;
  } else {
    if (badgeEl) badgeEl.remove();
  }
};

// Scheduler click actions
window.openCalendarDayModal = function(day) {
  const year = 2026;
  const month = 6;
  const dateStr = `${year}-${(month+1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
  const formattedHeaderDate = formatDate(dateStr);
  
  document.getElementById('calendar-day-title').textContent = `Schedules for ${formattedHeaderDate}`;
  const listContainer = document.getElementById('calendar-day-events-list');
  listContainer.innerHTML = '';
  
  const events = [];
  state.clients.forEach(c => {
    if (state.flows.birthday && state.flows.birthday.active && c.birthday) {
      const bDay = new Date(c.birthday);
      if (state.flows.birthday.dday.active && bDay.getMonth() === month && bDay.getDate() === day) {
        events.push({ client: c, label: `🎂 ${c.name} - Birthday D-Day` });
      }
      if (state.flows.birthday.prior.active) {
        const prior = new Date(year, bDay.getMonth(), bDay.getDate());
        prior.setDate(prior.getDate() - state.flows.birthday.prior.days);
        if (prior.getMonth() === month && prior.getDate() === day) {
          events.push({ client: c, label: `🎂 ${c.name} - Birthday ${state.flows.birthday.prior.days}d Prior` });
        }
      }
    }
    if (state.flows.anniversary && state.flows.anniversary.active && c.anniversary) {
      const aDay = new Date(c.anniversary);
      if (state.flows.anniversary.dday.active && aDay.getMonth() === month && aDay.getDate() === day) {
        events.push({ client: c, label: `💍 ${c.name} - Anniversary D-Day` });
      }
      if (state.flows.anniversary.prior.active) {
        const prior = new Date(year, aDay.getMonth(), aDay.getDate());
        prior.setDate(prior.getDate() - state.flows.anniversary.prior.days);
        if (prior.getMonth() === month && prior.getDate() === day) {
          events.push({ client: c, label: `💍 ${c.name} - Anniversary ${state.flows.anniversary.prior.days}d Prior` });
        }
      }
    }
    if (state.flows.purchase && state.flows.purchase.active && c.purchaseDate && c.frequency && c.frequency !== '0') {
      const pDate = new Date(c.purchaseDate);
      const offset = parseInt(c.frequency);
      const target = new Date(pDate);
      target.setDate(target.getDate() + offset);

      if (target.getFullYear() === year && target.getMonth() === month && target.getDate() === day) {
        events.push({ client: c, label: `🛍️ ${c.name} - Purchase Followup` });
      }
    }
  });

  if (events.length === 0) {
    listContainer.innerHTML = `<p style="color: var(--text-secondary); text-align: center; padding: 10px;">No automated actions scheduled for this date.</p>`;
  } else {
    listContainer.innerHTML = events.map(ev => `
      <div class="glass-card" style="padding: 12px; display: flex; justify-content: space-between; align-items: center; border-color: rgba(255,255,255,0.05); margin-bottom: 8px;">
        <div>
          <div style="font-weight: 600; font-size: 13px;">${ev.label}</div>
          <div style="font-size: 11px; color: var(--text-secondary); margin-top: 2px;">Phone: ${ev.client.phone}</div>
          ${ev.client.remarks ? `<div style="font-size: 10px; color: var(--accent-cyan); margin-top: 2px;">Remarks: ${ev.client.remarks}</div>` : ''}
        </div>
        <button class="btn btn-secondary" onclick="closeCalendarDayModal(); editClient('${ev.client.id}')" style="padding: 6px 10px; font-size: 11px;"><i class="fas fa-edit"></i> Edit</button>
      </div>
    `).join('');
  }

  const addBtn = document.getElementById('calendar-add-client-btn');
  addBtn.onclick = () => {
    closeCalendarDayModal();
    openAddClientModal();
    const textDate = `${day.toString().padStart(2, '0')}-07-2026`;
    document.getElementById('client-purchase-input').value = textDate;
    document.getElementById('client-purchase-picker').value = dateStr;
  };

  document.getElementById('calendar-day-modal').classList.remove('hide');
};

window.closeCalendarDayModal = function() {
  document.getElementById('calendar-day-modal').classList.add('hide');
};

// Settings & Translation Engine
window.openSettingsModal = function() {
  document.getElementById('settings-theme-select').value = state.currentTheme || 'dark';
  document.getElementById('settings-lang-select').value = state.currentLang || 'en';
  document.getElementById('settings-modal').classList.remove('hide');
};

window.closeSettingsModal = function() {
  document.getElementById('settings-modal').classList.add('hide');
};

window.changeTheme = function(theme) {
  state.currentTheme = theme;
  localStorage.setItem('zeva_theme', theme);
  document.body.classList.remove('theme-light', 'theme-obsidian');
  if (theme === 'light') {
    document.body.classList.add('theme-light');
  } else if (theme === 'obsidian') {
    document.body.classList.add('theme-obsidian');
  }
};

window.applyTranslations = function(lang) {
  state.currentLang = lang || 'en';
  localStorage.setItem('zeva_lang', state.currentLang);
  
  const authLangSelect = document.getElementById('auth-lang-select');
  if (authLangSelect) authLangSelect.value = state.currentLang;
  const settingsLangSelect = document.getElementById('settings-lang-select');
  if (settingsLangSelect) settingsLangSelect.value = state.currentLang;

  const trans = TRANSLATIONS[state.currentLang] || TRANSLATIONS.en;
  
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (trans[key]) {
      const icon = el.querySelector('i');
      if (icon) {
        el.innerHTML = '';
        el.appendChild(icon);
        el.appendChild(document.createTextNode(' ' + trans[key]));
      } else {
        el.textContent = trans[key];
      }
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (trans[key]) {
      el.placeholder = trans[key];
    }
  });

  const headerTitle = document.getElementById('workspace-title-display');
  if (headerTitle) {
    if (state.activeTab === 'dashboard') headerTitle.textContent = trans.workspace_overview;
    else if (state.activeTab === 'clients') headerTitle.textContent = trans.clients;
    else if (state.activeTab === 'flows') headerTitle.textContent = trans.automations;
    else if (state.activeTab === 'calendar') headerTitle.textContent = trans.calendar;
    else if (state.activeTab === 'visits') headerTitle.textContent = trans.visits;
    else if (state.activeTab === 'admin') headerTitle.textContent = trans.admin;
  }
};

function showMainApp() {
  document.getElementById('auth-section').classList.add('hide');
  document.getElementById('app-container').classList.remove('hide');
  
  const userKey = state.currentUser ? state.currentUser.email : 'guest';
  
  const savedClients = localStorage.getItem(`zeva_clients_${userKey}`);
  if (savedClients) {
    state.clients = JSON.parse(savedClients);
  } else {
    state.clients = JSON.parse(JSON.stringify(MOCK_CLIENTS));
    localStorage.setItem(`zeva_clients_${userKey}`, JSON.stringify(state.clients));
  }

  const savedVisits = localStorage.getItem(`zeva_visits_${userKey}`);
  if (savedVisits) {
    state.visits = JSON.parse(savedVisits);
  } else {
    state.visits = [
      { id: 'v1', clientName: 'Kabir Kapoor', phone: '+919123456789', timestamp: '2026-07-08T10:15:00', message: 'Hello Kabir, thanks for visiting us today!' }
    ];
    localStorage.setItem(`zeva_visits_${userKey}`, JSON.stringify(state.visits));
  }

  // Set Profile inputs
  if (state.currentUser && state.currentUser.profile) {
    document.getElementById('profile-biz-name').value = state.currentUser.profile.bizName || '';
    document.getElementById('profile-industry').value = state.currentUser.profile.industry || 'retail';
    document.getElementById('profile-logo-url').value = state.currentUser.profile.logoUrl || '';
    document.getElementById('profile-dispatch-time').value = state.currentUser.profile.dispatchTime || '09:00';
    document.getElementById('profile-enable-2fa').checked = state.currentUser.profile.enable2FA || false;

    if (state.currentUser.profile.bizName) {
      document.querySelector('.logo-text').textContent = state.currentUser.profile.bizName;
    } else {
      document.querySelector('.logo-text').textContent = 'Zeva';
    }
  }

  // Display custom owner-broadcast message pop-up if loaded
  if (state.currentUser && state.currentUser.loginAlertMessage) {
    const acknowledged = sessionStorage.getItem(`zeva_owner_alert_ack_${state.currentUser.email}`);
    if (!acknowledged) {
      const modal = document.getElementById('owner-message-modal');
      const body = document.getElementById('owner-message-body');
      if (modal && body) {
        body.textContent = state.currentUser.loginAlertMessage;
        modal.classList.remove('hide');
        sessionStorage.setItem(`zeva_owner_alert_ack_${state.currentUser.email}`, 'true');
      }
    }
  }

  document.getElementById('user-badge-name').textContent = state.currentUser ? state.currentUser.name : 'Guest User';
  document.getElementById('user-avatar-letters').textContent = state.currentUser ? state.currentUser.name.substring(0, 2).toUpperCase() : 'GU';

  const adminSidebarTab = document.getElementById('sidebar-admin-tab');
  if (adminSidebarTab) {
    if (state.currentUser && state.currentUser.isAdmin) {
      adminSidebarTab.classList.remove('hide');
    } else {
      adminSidebarTab.classList.add('hide');
    }
  }

  // Marquee configurations
  const marquee = document.getElementById('global-warning-marquee');
  if (marquee) {
    if (window.ZEVA_CONFIG.globalWarningText) {
      marquee.textContent = "📢 " + window.ZEVA_CONFIG.globalWarningText;
      marquee.style.display = 'block';
    } else {
      marquee.style.display = 'none';
    }
  }

  state.currentTheme = localStorage.getItem('zeva_theme') || 'dark';
  changeTheme(state.currentTheme);
  state.currentLang = localStorage.getItem('zeva_lang') || 'en';
  applyTranslations(state.currentLang);

  switchTab('dashboard');
  runAutomationSweep();
  updateAdminNotificationBadge();
}

function showAuthPage() {
  document.getElementById('app-container').classList.add('hide');
  document.getElementById('auth-section').classList.remove('hide');
  showLoginCard();
}

window.showSignupCard = function() {
  document.getElementById('login-card').classList.add('hide');
  document.getElementById('signup-card').classList.remove('hide');
  document.getElementById('otp-card').classList.add('hide');
};

window.showLoginCard = function() {
  document.getElementById('signup-card').classList.add('hide');
  document.getElementById('login-card').classList.remove('hide');
  document.getElementById('otp-card').classList.add('hide');
};

function renderApp() {
  if (state.currentUser) {
    showMainApp();
  } else {
    showAuthPage();
  }
}

function formatDate(dateStr) {
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
