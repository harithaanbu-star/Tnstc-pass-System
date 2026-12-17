// DATA DICTIONARIES & MOCK SEEDING (ALL 38 TN DISTRICTS & MAJOR TERMINALS)
const TN_BUS_STOPS = [
    { name: "Chennai CMBT (Koyambedu)", lat: 13.0674, lng: 80.2057, nameTa: "சென்னை CMBT (கோயம்பேடு)" },
    { name: "Chennai Kilambakkam (KCBT)", lat: 12.8712, lng: 80.0708, nameTa: "சென்னை கிளாம்பாக்கம் (KCBT)" },
    { name: "Chennai Tambaram Bus Stand", lat: 12.9249, lng: 80.1000, nameTa: "சென்னை தாம்பரம் பேருந்து நிலையம்" },
    { name: "Chennai Broadway Bus Stand", lat: 13.0897, lng: 80.2838, nameTa: "சென்னை பிராட்வே பேருந்து நிலையம்" },
    { name: "Chennai Madhavaram Mofussil", lat: 13.1488, lng: 80.2306, nameTa: "சென்னை மாதவரம் பேருந்து நிலையம்" },
    { name: "Avadi Bus Terminus", lat: 13.1143, lng: 80.1018, nameTa: "ஆவடி பேருந்து நிலையம்" },
    { name: "Poonamallee Bus Stand", lat: 13.0473, lng: 80.0945, nameTa: "பூந்தமல்லி பேருந்து நிலையம்" },
    { name: "Sriperumbudur Bus Stand", lat: 12.9674, lng: 79.9419, nameTa: "ஸ்ரீபெரும்புதூர் பேருந்து நிலையம்" },
    { name: "Tiruvallur Bus Stand", lat: 13.1438, lng: 79.9089, nameTa: "திருவள்ளூர் பேருந்து நிலையம்" },
    { name: "Chengalpattu New Bus Stand", lat: 12.6921, lng: 79.9757, nameTa: "செங்கல்பட்டு புதிய பேருந்து நிலையம்" },
    { name: "Mahabalipuram Bus Stand", lat: 12.6269, lng: 80.1927, nameTa: "மாமல்லபுரம் பேருந்து நிலையம்" },
    { name: "Kanchipuram Bus Stand", lat: 12.8342, lng: 79.7036, nameTa: "காஞ்சிபுரம் பேருந்து நிலையம்" },
    { name: "Vellore New Bus Stand", lat: 12.9165, lng: 79.1325, nameTa: "வேலூர் புதிய பேருந்து நிலையம்" },
    { name: "Ranipet Bus Stand", lat: 12.9277, lng: 79.3330, nameTa: "ராணிப்பேட்டை பேருந்து நிலையம்" },
    { name: "Arcot Bus Stand", lat: 12.9056, lng: 79.3191, nameTa: "ஆற்காடு பேருந்து நிலையம்" },
    { name: "Tirupattur Bus Stand", lat: 12.4965, lng: 78.5730, nameTa: "திருப்பத்தூர் பேருந்து நிலையம்" },
    { name: "Ambur Bus Stand", lat: 12.7905, lng: 78.7167, nameTa: "ஆம்பூர் பேருந்து நிலையம்" },
    { name: "Vaniyambadi Bus Stand", lat: 12.6819, lng: 78.6208, nameTa: "வாணியம்பாடி பேருந்து நிலையம்" },
    { name: "Tiruvannamalai Bus Stand", lat: 12.2282, lng: 79.0734, nameTa: "திருவண்ணாமலை பேருந்து நிலையம்" },
    { name: "Arni Bus Stand", lat: 12.6698, lng: 79.2855, nameTa: "ஆரணி பேருந்து நிலையம்" },
    { name: "Polur Bus Stand", lat: 12.5125, lng: 79.1243, nameTa: "போளூர் பேருந்து நிலையம்" },
    { name: "Villupuram New Bus Stand", lat: 11.9401, lng: 79.4861, nameTa: "விழுப்புரம் புதிய பேருந்து நிலையம்" },
    { name: "Tindivanam Bus Stand", lat: 12.2330, lng: 79.6517, nameTa: "திண்டிவனம் பேருந்து நிலையம்" },
    { name: "Kallakurichi Bus Stand", lat: 11.7384, lng: 78.9639, nameTa: "கள்ளக்குறிச்சி பேருந்து நிலையம்" },
    { name: "Cuddalore Bus Stand", lat: 11.7480, lng: 79.7680, nameTa: "கடலூர் பேருந்து நிலையம்" },
    { name: "Chidambaram Bus Stand", lat: 11.3982, lng: 79.6954, nameTa: "சிதம்பரம் பேருந்து நிலையம்" },
    { name: "Neyveli Township Bus Stand", lat: 11.5476, lng: 79.4760, nameTa: "நெய்வேலி டவுன்ஷிப் பேருந்து நிலையம்" },
    { name: "Vriddhachalam Bus Stand", lat: 11.5190, lng: 79.3264, nameTa: "விருத்தாசலம் பேருந்து நிலையம்" },
    { name: "Krishnagiri Bus Stand", lat: 12.5250, lng: 78.2146, nameTa: "கிருஷ்ணகிரி பேருந்து நிலையம்" },
    { name: "Hosur Bus Stand", lat: 12.7409, lng: 77.8253, nameTa: "ஓசூர் பேருந்து நிலையம்" },
    { name: "Dharmapuri Bus Stand", lat: 12.1211, lng: 78.1582, nameTa: "தர்மபுரி பேருந்து நிலையம்" },
    { name: "Salem New Bus Stand", lat: 11.6643, lng: 78.1460, nameTa: "சேலம் புதிய பேருந்து நிலையம்" },
    { name: "Salem Old Bus Stand", lat: 11.6538, lng: 78.1610, nameTa: "சேலம் பழைய பேருந்து நிலையம்" },
    { name: "Mettur Bus Stand", lat: 11.7863, lng: 77.8008, nameTa: "மேட்டூர் பேருந்து நிலையம்" },
    { name: "Attur Bus Stand", lat: 11.5948, lng: 78.5974, nameTa: "ஆத்தூர் பேருந்து நிலையம்" },
    { name: "Namakkal Bus Stand", lat: 11.2189, lng: 78.1674, nameTa: "நாமக்கல் பேருந்து நிலையம்" },
    { name: "Rasipuram Bus Stand", lat: 11.4628, lng: 78.1856, nameTa: "ராசிபுரம் பேருந்து நிலையம்" },
    { name: "Tiruchengode Bus Stand", lat: 11.3802, lng: 77.8944, nameTa: "திருச்செங்கோடு பேருந்து நிலையம்" },
    { name: "Erode Bus Stand", lat: 11.3410, lng: 77.7172, nameTa: "ஈரோடு பேருந்து நிலையம்" },
    { name: "Gobichettipalayam Bus Stand", lat: 11.4548, lng: 77.4384, nameTa: "கோபிசெட்டிபாளையம் பேருந்து நிலையம்" },
    { name: "Sathyamangalam Bus Stand", lat: 11.5048, lng: 77.2377, nameTa: "சத்தியமங்கலம் பேருந்து நிலையம்" },
    { name: "Tiruppur New Bus Stand", lat: 11.1085, lng: 77.3411, nameTa: "திருப்பூர் புதிய பேருந்து நிலையம்" },
    { name: "Udumalpet Bus Stand", lat: 10.5881, lng: 77.2478, nameTa: "உடுமலைப்பேட்டை பேருந்து நிலையம்" },
    { name: "Coimbatore Gandhipuram", lat: 11.0168, lng: 76.9558, nameTa: "கோயம்புத்தூர் காந்திபுரம்" },
    { name: "Coimbatore Ukkadam", lat: 10.9902, lng: 76.9614, nameTa: "கோயம்புத்தூர் உக்கடம்" },
    { name: "Coimbatore Singanallur", lat: 10.9985, lng: 77.0285, nameTa: "கோயம்புத்தூர் சிங்காநல்லூர்" },
    { name: "Pollachi Bus Stand", lat: 10.6583, lng: 77.0087, nameTa: "பொள்ளாச்சி பேருந்து நிலையம்" },
    { name: "Mettupalayam Bus Stand", lat: 11.2994, lng: 76.9351, nameTa: "மேட்டுப்பாளையம் பேருந்து நிலையம்" },
    { name: "Ooty (Udhagamandalam)", lat: 11.4102, lng: 76.6950, nameTa: "ஊட்டி (உதகமண்டலம்)" },
    { name: "Coonoor Bus Stand", lat: 11.3530, lng: 76.7959, nameTa: "குன்னூர் பேருந்து நிலையம்" },
    { name: "Karur Bus Stand", lat: 10.9601, lng: 78.0766, nameTa: "கரூர் பேருந்து நிலையம்" },
    { name: "Trichy Central Stand", lat: 10.7905, lng: 78.7047, nameTa: "திருச்சி மத்திய நிலையம்" },
    { name: "Trichy Chathiram Stand", lat: 10.8340, lng: 78.6932, nameTa: "திருச்சி சத்திரம் பேருந்து நிலையம்" },
    { name: "Perambalur Bus Stand", lat: 11.2342, lng: 78.8807, nameTa: "பெரம்பலூர் பேருந்து நிலையம்" },
    { name: "Ariyalur Bus Stand", lat: 11.1401, lng: 79.0786, nameTa: "அரியலூர் பேருந்து நிலையம்" },
    { name: "Thanjavur New Bus Stand", lat: 10.7870, lng: 79.1378, nameTa: "தஞ்சாவூர் புதிய பேருந்து நிலையம்" },
    { name: "Kumbakonam Bus Stand", lat: 10.9602, lng: 79.3844, nameTa: "கும்பகோணம் பேருந்து நிலையம்" },
    { name: "Pattukkottai Bus Stand", lat: 10.4271, lng: 79.3193, nameTa: "பட்டுக்கோட்டை பேருந்து நிலையம்" },
    { name: "Mayiladuthurai Bus Stand", lat: 11.1018, lng: 79.6520, nameTa: "மயிலாடுதுறை பேருந்து நிலையம்" },
    { name: "Thiruvarur Bus Stand", lat: 10.7727, lng: 79.6368, nameTa: "திருவாரூர் பேருந்து நிலையம்" },
    { name: "Nagapattinam Bus Stand", lat: 10.7656, lng: 79.8424, nameTa: "நாகப்பட்டினம் பேருந்து நிலையம்" },
    { name: "Velankanni Bus Stand", lat: 10.6819, lng: 79.8437, nameTa: "வேளாங்கண்ணி பேருந்து நிலையம்" },
    { name: "Pudukkottai Bus Stand", lat: 10.3797, lng: 78.8208, nameTa: "புதுக்கோட்டை பேருந்து நிலையம்" },
    { name: "Dindigul Bus Stand", lat: 10.3673, lng: 77.9803, nameTa: "திண்டுக்கல் பேருந்து நிலையம்" },
    { name: "Palani Bus Stand", lat: 10.4500, lng: 77.5161, nameTa: "பழனி பேருந்து நிலையம்" },
    { name: "Kodaikanal Bus Stand", lat: 10.2381, lng: 77.4892, nameTa: "கொடைக்கானல் பேருந்து நிலையம்" },
    { name: "Theni New Bus Stand", lat: 10.0104, lng: 77.4768, nameTa: "தேனி புதிய பேருந்து நிலையம்" },
    { name: "Periyakulam Bus Stand", lat: 10.1235, lng: 77.5471, nameTa: "பெரியகுளம் பேருந்து நிலையம்" },
    { name: "Madurai Mattuthavani MIBT", lat: 9.9252, lng: 78.1198, nameTa: "மதுரை மாட்டுத்தாவணி MIBT" },
    { name: "Madurai Arapalayam", lat: 9.9288, lng: 78.0972, nameTa: "மதுரை ஆரப்பாளையம்" },
    { name: "Madurai Periyar Bus Stand", lat: 9.9154, lng: 78.1128, nameTa: "மதுரை பெரியார் பேருந்து நிலையம்" },
    { name: "Sivaganga Bus Stand", lat: 9.8433, lng: 78.4809, nameTa: "சிவகங்கை பேருந்து நிலையம்" },
    { name: "Karaikudi Bus Stand", lat: 10.0735, lng: 78.7732, nameTa: "காரைக்குடி பேருந்து நிலையம்" },
    { name: "Ramanathapuram Bus Stand", lat: 9.3639, lng: 78.8395, nameTa: "ராமநாதபுரம் பேருந்து நிலையம்" },
    { name: "Rameswaram Bus Stand", lat: 9.2881, lng: 79.3129, nameTa: "ராமேஸ்வரம் பேருந்து நிலையம்" },
    { name: "Virudhunagar Bus Stand", lat: 9.5680, lng: 77.9624, nameTa: "விருதுநகர் பேருந்து நிலையம்" },
    { name: "Sivakasi Bus Stand", lat: 9.4533, lng: 77.8024, nameTa: "சிவகாசி பேருந்து நிலையம்" },
    { name: "Rajapalayam Bus Stand", lat: 9.4515, lng: 77.5543, nameTa: "ராஜபாளையம் பேருந்து நிலையம்" },
    { name: "Tenkasi New Bus Stand", lat: 8.9594, lng: 77.3161, nameTa: "தென்காசி புதிய பேருந்து நிலையம்" },
    { name: "Sankarankovil Bus Stand", lat: 9.1726, lng: 77.5425, nameTa: "சங்கரன்கோவில் பேருந்து நிலையம்" },
    { name: "Tirunelveli Junction Stand", lat: 8.7139, lng: 77.7567, nameTa: "திருநெல்வேலி சந்திப்பு நிலையம்" },
    { name: "Tuticorin (Thoothukudi) Stand", lat: 8.7642, lng: 78.1348, nameTa: "தூத்துக்குடி பேருந்து நிலையம்" },
    { name: "Tiruchendur Bus Stand", lat: 8.4960, lng: 78.1268, nameTa: "திருச்செந்தூர் பேருந்து நிலையம்" },
    { name: "Nagercoil Christopher Stand", lat: 8.1833, lng: 77.4119, nameTa: "நாகர்கோவில் கிறிஸ்டோபர் நிலையம்" },
    { name: "Kanyakumari Bus Stand", lat: 8.0883, lng: 77.5385, nameTa: "கன்னியாகுமரி பேருந்து நிலையம்" },
    { name: "Marthandam Bus Stand", lat: 8.3065, lng: 77.2244, nameTa: "மார்த்தாண்டம் பேருந்து நிலையம்" }
];

const TRANSLATIONS = {
    en: {
        title_main: "Tamil Nadu State Transport Corporation",
        title_sub: "Government of Tamil Nadu",
        title_dept: "Employee Pass Management Portal",
        select_employee: "Employee Portal",
        select_conductor: "Conductor Verification Portal",
        login_heading: "Sign In",
        login_subheading: "Access restricted to active transport employees & conductors",
        login_id_label: "Employee ID (Emp ID)",
        login_pass_label: "Password",
        login_btn: "Verify & Enter",
        card_emp_details: "Employee Profile",
        label_emp_id: "Emp ID:",
        label_branch: "Branch Name:",
        label_branch_code: "Branch Code:",
        label_gender_age: "Gender & Age:",
        card_available_km: "Available Travel Balance",
        km_helper_text: "Quota balances are shared among registered family members.",
        quota_max: "Total Annual Quota: 8,500 KM",
        card_family_details: "Registered Family Members",
        family_photo_label: "🏠 Employee Family Portrait",
        card_generate_pass: "Generate Dynamic Travel Pass",
        step_1_label: "1. Select Traveling Family Members",
        label_from: "From Bus Terminal",
        label_to: "To Bus Terminal",
        label_travel_date: "Travel Date",
        label_return_date: "Return Date",
        label_include_return: "🔄 Include Return Journey (Book Going & Return Tickets)",
        sub_include_return: "Optional: Leave unchecked for one-way pass only. Check to book both Going & Return passes.",
        label_book_bus: "🚌 Convert Pass Directly into TNSTC Bus Ticket?",
        sub_book_bus: "Book seat directly in TNSTC App with zero-fare employee quota & instant PNR.",
        label_bus_type: "Bus Service Type",
        label_bus_time: "Departure Time",
        label_seat_pref: "Seat Preference",
        label_distance: "Route Distance",
        label_passengers: "Travelers",
        label_kms_to_deduct: "Total KM Deduction",
        btn_request_pass: "Request Secure OTP & Book Pass",
        card_pass_history: "Pass Issuance Log",
        th_pass_no: "Pass No.",
        th_travelers: "Travelers",
        th_route: "Travel Route",
        th_kms: "KMs Deducted",
        th_status: "Status",
        th_action: "Action",
        card_conductor_portal: "Conductor Validation Terminal",
        verify_search_heading: "Validate Active Employee Passes",
        verify_search_sub: "Query pass number to confirm travel status & issue tickets",
        btn_verify: "Scan & Verify",
        modal_otp_title: "TNSTC Two-Factor Verification",
        modal_otp_desc: "Enter the 6-digit OTP sent to",
        otp_expires_in: "Expires in",
        btn_resend_otp: "Resend OTP",
        label_enter_otp: "Enter 6-Digit SMS Verification Code",
        invalid_otp: "Invalid or expired OTP code. Please check your SMS notification.",
        btn_cancel: "Cancel",
        btn_verify_confirm: "Verify & Confirm",
        btn_close: "Close",
        driver: "Driver",
        conductor: "Conductor",
        active: "Active",
        cancelled: "Cancelled",
        verified: "Verified & Used",
        expired: "Expired / Used",
        invalid: "Invalid/Not Found"
    },
    ta: {
        title_main: "தமிழ்நாடு அரசுப் போக்குவரத்துக் கழகம்",
        title_sub: "தமிழ்நாடு அரசு",
        title_dept: "பணியாளர் பயண அட்டை மேலாண்மை போர்டல்",
        select_employee: "பணியாளர் தளம்",
        select_conductor: "நடத்துனர் சரிபார்ப்பு தளம்",
        login_heading: "உள்நுழைக",
        login_subheading: "போக்குவரத்து பணியாளர்கள் மற்றும் நடத்துனர்களுக்கு மட்டுமே அனுமதி",
        login_id_label: "பணியாளர் எண் (Emp ID)",
        login_pass_label: "கடவுச்சொல் (Password)",
        login_btn: "சரிபார்த்து உள்நுழைக",
        card_emp_details: "பணியாளர் விபரம்",
        label_emp_id: "பணியாளர் எண்:",
        label_branch: "கிளைப் பெயர்:",
        label_branch_code: "கிளைக் குறியீடு:",
        label_gender_age: "பாலினம் & வயது:",
        card_available_km: "மீதமுள்ள கிலோமீட்டர்",
        km_helper_text: "அனுமதி கிலோமீட்டர்கள் குடும்ப உறுப்பினர்களால் பகிர்ந்து கொள்ளப்படும்.",
        quota_max: "வருடாந்திர வரம்பு: 8,500 கி.மீ",
        card_family_details: "பதிவுசெய்யப்பட்ட குடும்ப உறுப்பினர்கள்",
        family_photo_label: "🏠 பணியாளர் குடும்பப் புகைப்படம்",
        card_generate_pass: "பயண அட்டை உருவாக்குதல்",
        step_1_label: "1. பயணம் செய்யும் குடும்ப உறுப்பினர்களைத் தேர்ந்தெடுக்கவும்",
        label_from: "புறப்படும் பேருந்து நிலையம்",
        label_to: "சென்றடையும் பேருந்து நிலையம்",
        label_travel_date: "பயணத் தேதி",
        label_return_date: "திரும்பும் தேதி",
        label_include_return: "🔄 திரும்பும் பயணம் சேர்க்க (செல்லும் & திரும்பும் டிக்கெட்)",
        sub_include_return: "விருப்பத்தேர்வு: ஒரு வழி பயணத்திற்கு இதைத் தேர்ந்தெடுக்க வேண்டாம்.",
        label_book_bus: "🚌 TNSTC செயலியில் நேரடியாக பேருந்து டிக்கெட் முன்பதிவு செய்யவா?",
        sub_book_bus: "உடனடி PNR மற்றும் இருக்கை எண்ணுடன் TNSTC பேருந்து டிக்கெட்டாக மாற்றவும்.",
        label_bus_type: "பேருந்து வகை",
        label_bus_time: "புறப்படும் நேரம்",
        label_seat_pref: "இருக்கை விருப்பம்",
        label_distance: "பயணத் தூரம்",
        label_passengers: "பயணிகள் எண்ணிக்கை",
        label_kms_to_deduct: "கழிக்கப்படும் கிலோமீட்டர்",
        btn_request_pass: "பாதுகாப்பான OTP கோரி பாஸ் உருவாக்கவும்",
        card_pass_history: "வழங்கப்பட்ட அட்டைப் பதிவுகள்",
        th_pass_no: "அட்டை எண்",
        th_travelers: "பயணிகள்",
        th_route: "பயண வழித்தடம்",
        th_kms: "கழித்த கி.மீ",
        th_status: "நிலை",
        th_action: "நடவடிக்கை",
        card_conductor_portal: "நடத்துனர் சரிபார்ப்பு தளம்",
        verify_search_heading: "பணியாளர் பயண அட்டை சரிபார்த்தல்",
        verify_search_sub: "பயண அட்டை எண்ணைக் கொண்டு அதன் நிலையைச் சரிபார்த்து டிக்கெட் வழங்கவும்",
        btn_verify: "சரிபார்",
        modal_otp_title: "TNSTC இரு-கட்ட பாதுகாப்பு சரிபார்ப்பு",
        modal_otp_desc: "6-இலக்க OTP அனுப்பப்பட்ட எண்:",
        otp_expires_in: "காலாவதி நேரம்",
        btn_resend_otp: "OTP மீண்டும் அனுப்பு",
        label_enter_otp: "6-இலக்க OTP குறியீட்டை உள்ளிடவும்",
        invalid_otp: "தவறான அல்லது காலாவதியான OTP குறியீடு.",
        btn_cancel: "ரத்து செய்",
        btn_verify_confirm: "சரிபார்த்து உறுதி செய்",
        btn_close: "மூடு",
        driver: "ஓட்டுநர்",
        conductor: "நடத்துனர்",
        active: "செயலில் உள்ளது",
        cancelled: "ரத்து செய்யப்பட்டது",
        verified: "பயன்படுத்தப்பட்டது",
        expired: "காலாவதியானது",
        invalid: "தவறான பாஸ் எண் / இல்லை"
    }
};

// DEFAULT DATA SEEDING SETUP
const DEFAULT_EMPLOYEE = {
    id: "EMP12345",
    name: "Saravanan K.",
    role: "driver",
    branch: "Chennai Central Depot",
    branchCode: "CC-01",
    gender: "Male",
    age: 44,
    mobile: "+91 9840X XX412",
    availableKms: 7950,
    maxKms: 8500,
    family: [
        { id: "fam1", name: "Deivanai S.", relation: "Wife", relationTa: "மனைவி", age: 40, gender: "Female", photo: "👩" },
        { id: "fam2", name: "Karthikeyan S.", relation: "Son", relationTa: "மகன்", age: 18, gender: "Male", photo: "👦" },
        { id: "fam3", name: "Maragatham K.", relation: "Mother", relationTa: "தாய்", age: 68, gender: "Female", photo: "👵" }
    ]
};

const DEFAULT_CONDUCTOR = {
    id: "COND98765",
    name: "Muthuvel P.",
    role: "conductor",
    branch: "Madurai Junction Depot",
    branchCode: "MJ-04"
};

// APP STATE MANAGEMENT
let state = {
    currentLanguage: "en",
    currentUser: null,
    employeeData: null,
    passHistory: [],
    tempPassPending: null,
    generatedOtp: null,
    otpExpiresAt: null,
    otpTimerInterval: null,
    otpResendCooldown: 0,
    otpAttempts: 0
};

// TNSTC EMBLEM SVG TEMPLATE (FOR TICKETS)
const TNSTC_TICKET_LOGO_SVG = `
<svg class="ticket-tnstc-logo" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <circle cx="60" cy="60" r="56" fill="#004d2a" stroke="#ff9933" stroke-width="4"/>
    <path d="M60 18 L43 72 L77 72 Z" fill="#ffc107"/>
    <path d="M60 28 L49 72 L71 72 Z" fill="#ffffff"/>
    <path d="M60 38 L54 72 L66 72 Z" fill="#ff9933"/>
    <circle cx="60" cy="76" r="9" fill="#004d2a" stroke="#ffffff" stroke-width="2"/>
    <circle cx="60" cy="76" r="3" fill="#ff9933"/>
    <rect x="24" y="88" width="72" height="16" rx="4" fill="#ff9933"/>
    <text x="60" y="99.5" font-family="Outfit, sans-serif" font-size="11" font-weight="800" fill="#00331b" text-anchor="middle" letter-spacing="1">TNSTC</text>
</svg>`;

// HAVERSINE DISTANCE COMPUTATION WITH DRIVING COEFFICIENT
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const straightDistance = R * c;
    return Math.round(straightDistance * 1.25);
}

// DATABASE INITIALIZATION & SYNC (IndexedDB: TNSTC_Pass_DB + localStorage)
async function initDatabaseAndLoadState() {
    await tnstcDB.init();

    const storedEmp = localStorage.getItem("tnstc_employee_data");
    const storedHistory = localStorage.getItem("tnstc_pass_history");
    const storedLang = localStorage.getItem("tnstc_lang");

    if (storedEmp) {
        state.employeeData = JSON.parse(storedEmp);
        // Auto-upgrade legacy 3000 KM quota to 8500 KM annual limit
        if (state.employeeData.maxKms < 8500) {
            const diff = 8500 - state.employeeData.maxKms;
            state.employeeData.maxKms = 8500;
            state.employeeData.availableKms += diff;
        }
        if (!state.employeeData.mobile) {
            state.employeeData.mobile = DEFAULT_EMPLOYEE.mobile;
        }
    } else {
        state.employeeData = JSON.parse(JSON.stringify(DEFAULT_EMPLOYEE));
    }

    const dbPasses = await tnstcDB.getAll("passes");
    if (dbPasses && dbPasses.length > 0) {
        // Sort newest first by createdAt or fallback
        state.passHistory = dbPasses.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    } else if (storedHistory) {
        state.passHistory = JSON.parse(storedHistory);
    } else {
        state.passHistory = [
            {
                passNo: "TN-8B4E12",
                tripType: "Going",
                date: "2026-08-01",
                expiryDate: "2026-08-01",
                validityDays: 1,
                from: "Chennai CMBT (Koyambedu)",
                fromTa: "சென்னை CMBT (கோயம்பேடு)",
                to: "Trichy Central Stand",
                toTa: "திருச்சி மத்திய நிலையம்",
                distance: 330,
                passengers: [{ name: "Deivanai S.", relation: "Wife", age: 40 }],
                totalKms: 330,
                status: "active",
                availableKmsAtGen: 8280,
                remainingKmsAtGen: 7950,
                createdAt: Date.now() - 86400000
            }
        ];
    }

    if (storedLang) {
        state.currentLanguage = storedLang;
    }

    await saveStateToDatabase();
}

async function saveStateToDatabase() {
    localStorage.setItem("tnstc_employee_data", JSON.stringify(state.employeeData));
    localStorage.setItem("tnstc_pass_history", JSON.stringify(state.passHistory));
    localStorage.setItem("tnstc_lang", state.currentLanguage);

    await tnstcDB.put("employees", state.employeeData);
    for (const pass of state.passHistory) {
        await tnstcDB.put("passes", pass);
        if (pass.busBooking) {
            await tnstcDB.put("bus_bookings", pass.busBooking);
        }
    }
}

// BILINGUAL TRANSLATION HANDLER
function applyLanguage(lang) {
    state.currentLanguage = lang;
    document.documentElement.setAttribute("lang", lang);
    localStorage.setItem("tnstc_lang", lang);

    document.querySelectorAll("[data-key]").forEach(el => {
        const key = el.getAttribute("data-key");
        if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
            el.textContent = TRANSLATIONS[lang][key];
        }
    });

    const fromInput = document.getElementById("fromStopInput");
    const toInput = document.getElementById("toStopInput");
    const condSearch = document.getElementById("conductorPassSearchInput");

    if (fromInput && toInput) {
        fromInput.placeholder = lang === "ta" ? "பேருந்து நிலையத்தின் பெயர்..." : "Type TN Bus Stop...";
        toInput.placeholder = lang === "ta" ? "பேருந்து நிலையத்தின் பெயர்..." : "Type TN Bus Stop...";
    }

    if (condSearch) {
        condSearch.placeholder = lang === "ta" ? "பயண அட்டை எண்..." : "Enter Pass Number (e.g. TN-8B4E12)";
    }

    const langLabel = document.getElementById("langLabel");
    if (langLabel) {
        langLabel.textContent = lang === "en" ? "தமிழ்" : "English";
    }

    if (state.currentUser) {
        if (state.currentUser.role === "employee") renderEmployeeDashboard();
        else renderConductorDashboard();
    }
}

// NOTIFICATION DISPLAY (TOAST)
function showToast(message, isSuccess = true) {
    const toast = document.getElementById("toastNotification");
    const toastMsg = document.getElementById("toastMessage");
    const icon = toast.querySelector(".toast-icon");

    toastMsg.textContent = message;
    if (isSuccess) {
        toast.style.borderLeftColor = "var(--success-green)";
        icon.textContent = "✓";
        icon.style.color = "var(--success-green)";
    } else {
        toast.style.borderLeftColor = "var(--danger-red)";
        icon.textContent = "⚠";
        icon.style.color = "var(--danger-red)";
    }

    toast.classList.remove("hidden");
    toast.style.transform = "translateY(-20px)";

    setTimeout(() => {
        toast.style.transform = "translateY(0)";
        toast.classList.add("hidden");
    }, 4000);
}

// DASHBOARD RENDERING: EMPLOYEE VIEW
function renderEmployeeDashboard() {
    const lang = state.currentLanguage;
    const emp = state.employeeData;

    document.getElementById("empName").textContent = emp.name;
    document.getElementById("empIdDisplay").textContent = emp.id;
    document.getElementById("empBranchDisplay").textContent = emp.branch;
    document.getElementById("empBranchCodeDisplay").textContent = emp.branchCode;

    const roleBadge = document.getElementById("empRoleBadge");
    roleBadge.textContent = TRANSLATIONS[lang][emp.role];
    roleBadge.className = emp.role === "driver" ? "role-badge badge-driver" : "role-badge badge-conductor";

    document.getElementById("empGenderAge").textContent = lang === "ta"
        ? `${emp.gender === "Male" ? "ஆண்" : "பெண்"}, ${emp.age} வயது`
        : `${emp.gender}, ${emp.age} Years`;

    document.getElementById("kmCount").textContent = emp.availableKms;

    const progressCircle = document.getElementById("kmProgressCircle");
    const radius = progressCircle.r.baseVal.value;
    const circumference = 2 * Math.PI * radius;
    progressCircle.style.strokeDasharray = circumference;

    const percentage = Math.min(100, Math.max(0, (emp.availableKms / emp.maxKms) * 100));
    progressCircle.style.strokeDashoffset = circumference - (percentage / 100) * circumference;

    const familyContainer = document.getElementById("familyListContainer");
    familyContainer.innerHTML = "";

    emp.family.forEach(member => {
        const relText = lang === "ta" ? member.relationTa : member.relation;
        const genderText = lang === "ta" ? (member.gender === "Male" ? "ஆண்" : "பெண்") : member.gender;

        const item = document.createElement("div");
        item.className = "family-member-item";
        item.innerHTML = `
            <div class="family-avatar-svg">
                <svg viewBox="0 0 50 50" width="48" height="48">
                    <circle cx="25" cy="25" r="23" fill="#e8f5e9" stroke="var(--accent-blue)" stroke-width="1.5"/>
                    <text x="50%" y="60%" font-size="24" text-anchor="middle" dominant-baseline="middle">${member.photo}</text>
                </svg>
            </div>
            <div class="family-info-block">
                <h5>${member.name}</h5>
                <div class="family-meta-tags">
                    <span class="meta-pill pill-relation">${relText}</span>
                    <span class="meta-pill pill-age">${member.age} ${lang === "ta" ? "வயது" : "Yrs"}</span>
                    <span class="meta-pill pill-age" style="background:#f1f5f9">${genderText}</span>
                </div>
            </div>
        `;
        familyContainer.appendChild(item);
    });

    const checklistContainer = document.getElementById("familyPassChecklist");
    checklistContainer.innerHTML = "";

    emp.family.forEach(member => {
        const relText = lang === "ta" ? member.relationTa : member.relation;

        const checkboxLabel = document.createElement("label");
        checkboxLabel.className = "family-checkbox-label";
        checkboxLabel.innerHTML = `
            <input type="checkbox" name="passTraveler" value="${member.id}">
            <span>${member.name} (${relText})</span>
        `;

        checkboxLabel.querySelector("input").addEventListener("change", function() {
            checkboxLabel.classList.toggle("checked", this.checked);
            updateCostPreview();
        });

        checklistContainer.appendChild(checkboxLabel);
    });

    renderHistoryTable();
}

function renderHistoryTable() {
    const lang = state.currentLanguage;
    const tbody = document.getElementById("historyTableBody");
    tbody.innerHTML = "";

    if (state.passHistory.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center" style="padding:2rem;color:var(--text-muted)">
                    ${lang === "ta" ? "பதிவுகள் எதுவும் இல்லை" : "No pass issuance history found."}
                </td>
            </tr>
        `;
        return;
    }

    state.passHistory.forEach((pass, index) => {
        const routeText = lang === "ta"
            ? `${pass.fromTa} ➔ ${pass.toTa}`
            : `${pass.from} ➔ ${pass.to}`;

        const namesList = pass.passengers.map(p => p.name).join(", ");

        let statusBadgeClass = "status-active";
        if (pass.status === "cancelled") statusBadgeClass = "status-cancelled";
        if (pass.status === "verified") statusBadgeClass = "status-verified";

        const statusLabel = TRANSLATIONS[lang][pass.status] || pass.status;

        const tripBadge = pass.tripType === "Return"
            ? `<span style="background:#dbeafe;color:#1d4ed8;font-size:0.68rem;padding:0.1rem 0.35rem;border-radius:4px;font-weight:700;">RETURN</span>`
            : `<span style="background:#f1f5f9;color:#475569;font-size:0.68rem;padding:0.1rem 0.35rem;border-radius:4px;font-weight:700;">GOING</span>`;

        const busBadge = pass.busBooking
            ? `<span style="background:#dcfce7;color:#15803d;font-size:0.68rem;padding:0.1rem 0.35rem;border-radius:4px;font-weight:700;">🚌 TNSTC E-TICKET</span>`
            : "";

        let actionBtn = "";
        if (pass.status === "active") {
            actionBtn = `
                <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                    <button class="btn btn-danger" onclick="initiatePassCancel(${index})">${lang === "ta" ? "ரத்து செய்" : "Cancel"}</button>
                    <button class="btn" style="background:#475569; color:white; padding:0.4rem 0.8rem; font-size:0.8rem;" onclick="viewPassDetails('${pass.passNo}')">${lang === "ta" ? "பார்க்க" : "View/Print"}</button>
                </div>
            `;
        } else if (pass.status === "verified") {
            actionBtn = `
                <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
                    <span style="color:var(--primary-green);font-weight:700;font-size:0.8rem;">🔒 ${lang === "ta" ? "பயன்படுத்தப்பட்டது" : "Verified / Locked"}</span>
                    <button class="btn" style="background:#475569; color:white; padding:0.4rem 0.8rem; font-size:0.8rem;" onclick="viewPassDetails('${pass.passNo}')">${lang === "ta" ? "பார்க்க" : "View/Print"}</button>
                </div>
            `;
        } else {
            actionBtn = `<span style="color:var(--text-muted);font-style:italic">${lang === "ta" ? "ரத்து செய்யப்பட்டது" : "Cancelled"}</span>`;
        }

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>
                <span class="pass-no-badge">${pass.passNo}</span>
                <div style="margin-top:0.25rem;display:flex;gap:0.25rem;flex-wrap:wrap;">${tripBadge} ${busBadge}</div>
            </td>
            <td><strong>${namesList}</strong></td>
            <td>
                <div>${routeText}</div>
                <small style="color:var(--text-muted)">
                    ${lang === "ta" ? "தேதி:" : "Date:"} ${pass.date}
                </small>
            </td>
            <td>${pass.totalKms} KM</td>
            <td><span class="status-badge ${statusBadgeClass}">${statusLabel}</span></td>
            <td>${actionBtn}</td>
        `;
        tbody.appendChild(tr);
    });
}

// DASHBOARD RENDERING: CONDUCTOR VIEW
function renderConductorDashboard() {
    document.getElementById("validationResultBox").classList.add("hidden");
    document.getElementById("conductorPassSearchInput").value = "";
}

// AUTOCOMPLETE BUS STOPS IMPLEMENTATION (SHOWS ALL MATCHING STOPS UP TO 12)
function setupAutocomplete(inputId, listId) {
    const input = document.getElementById(inputId);
    const list = document.getElementById(listId);

    const renderMatches = (val) => {
        list.innerHTML = "";
        const query = val.trim().toLowerCase();
        const matches = query
            ? TN_BUS_STOPS.filter(stop => stop.name.toLowerCase().includes(query) || stop.nameTa.toLowerCase().includes(query))
            : TN_BUS_STOPS;

        if (matches.length === 0) {
            list.classList.add("hidden");
            return;
        }

        list.classList.remove("hidden");
        matches.slice(0, 15).forEach(stop => {
            const item = document.createElement("div");
            item.className = "suggestion-item";
            item.textContent = state.currentLanguage === "ta" ? `${stop.nameTa} (${stop.name})` : stop.name;
            item.addEventListener("click", function() {
                input.value = state.currentLanguage === "ta" ? stop.nameTa : stop.name;
                input.setAttribute("data-stop-name", stop.name);
                list.classList.add("hidden");
                updateCostPreview();
            });
            list.appendChild(item);
        });
    };

    input.addEventListener("input", function() {
        input.removeAttribute("data-stop-name");
        renderMatches(this.value);
    });

    input.addEventListener("focus", function() {
        renderMatches(this.value);
    });

    document.addEventListener("click", function(e) {
        if (e.target !== input && e.target !== list) {
            list.classList.add("hidden");
        }
    });
}

// DYNAMIC TARIFF PREVIEW & CALCULATOR
function updateCostPreview() {
    const lang = state.currentLanguage;
    const fromVal = document.getElementById("fromStopInput").getAttribute("data-stop-name") || document.getElementById("fromStopInput").value;
    const toVal = document.getElementById("toStopInput").getAttribute("data-stop-name") || document.getElementById("toStopInput").value;
    const travelDate = document.getElementById("travelDateInput").value;
    const includeReturn = document.getElementById("includeReturnCheck").checked;
    const returnDate = document.getElementById("returnDateInput").value;

    const checkboxes = document.querySelectorAll('input[name="passTraveler"]:checked');
    const passengerCount = checkboxes.length;

    const fromStopObj = TN_BUS_STOPS.find(s => s.name === fromVal || s.nameTa === fromVal);
    const toStopObj = TN_BUS_STOPS.find(s => s.name === toVal || s.nameTa === toVal);

    const costPreview = document.getElementById("costPreviewPanel");
    const ruleWarning = document.getElementById("ruleWarning");
    const warningMsg = document.getElementById("warningMessage");
    const submitBtn = document.getElementById("generatePassBtn");

    if (!fromStopObj || !toStopObj || passengerCount === 0 || !travelDate || (includeReturn && !returnDate)) {
        costPreview.classList.add("hidden");
        ruleWarning.classList.add("hidden");
        submitBtn.disabled = true;
        return;
    }

    if (fromStopObj.name === toStopObj.name) {
        costPreview.classList.add("hidden");
        ruleWarning.classList.remove("hidden");
        warningMsg.textContent = lang === "ta"
            ? "புறப்படும் இடமும் சேரும் இடமும் வெவ்வேறாக இருக்க வேண்டும்."
            : "From Stop and To Stop cannot be the same.";
        submitBtn.disabled = true;
        return;
    }

    if (includeReturn && returnDate < travelDate) {
        costPreview.classList.add("hidden");
        ruleWarning.classList.remove("hidden");
        warningMsg.textContent = lang === "ta"
            ? "திரும்பும் தேதி பயணத் தேதிக்கு முந்தையதாக இருக்கக் கூடாது."
            : "Return Date cannot be before Travel Date.";
        submitBtn.disabled = true;
        return;
    }

    const distance = calculateDistance(fromStopObj.lat, fromStopObj.lng, toStopObj.lat, toStopObj.lng);
    const tripMultiplier = includeReturn ? 2 : 1;
    const totalKmsToDeduct = distance * passengerCount * tripMultiplier;

    costPreview.classList.remove("hidden");
    document.getElementById("previewDistance").textContent = `${distance} KM`;
    document.getElementById("previewPassengers").textContent = includeReturn ? `${passengerCount} (×2 Trips)` : `${passengerCount}`;
    document.getElementById("previewTotalKms").textContent = `${totalKmsToDeduct} KM`;

    const labelDeduct = document.querySelector("#costPreviewPanel .preview-metric.highlight .label");
    labelDeduct.innerHTML = `${TRANSLATIONS[lang]["label_kms_to_deduct"]} ${includeReturn ? '<br><span style="color:var(--accent-blue)">(Going + Return)</span>' : ""}`;

    if (distance < 10) {
        ruleWarning.classList.remove("hidden");
        warningMsg.textContent = lang === "ta"
            ? "குறைந்தது 10 கி.மீ தூரப் பயணத்திற்கு மட்டுமே அட்டை வழங்கப்படலாம்."
            : "Passes can only be generated for a minimum of 10km travel distance.";
        submitBtn.disabled = true;
        return;
    }

    if (totalKmsToDeduct > state.employeeData.availableKms) {
        ruleWarning.classList.remove("hidden");
        warningMsg.textContent = lang === "ta"
            ? "போதிய அனுமதி கிலோமீட்டர்கள் இல்லை! மாற்று வழியைத் தேர்ந்தெடுக்கவும்."
            : "Insufficient travel balance! Please select a shorter route.";
        submitBtn.disabled = true;
        return;
    }

    ruleWarning.classList.add("hidden");
    submitBtn.disabled = false;
}

// REALISTIC OTP GENERATOR & SMS PUSH DISPATCHER
function dispatchRealStyleOtp() {
    state.generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
    state.otpExpiresAt = Date.now() + 120000; // Valid for 2 minutes
    state.otpResendCooldown = 30;
    state.otpAttempts = 0;

    // Clear 6 OTP digit boxes
    const boxes = document.querySelectorAll(".otp-box");
    boxes.forEach(b => { b.value = ""; });
    document.getElementById("otpErrorMsg").classList.add("hidden");

    // Show masked mobile
    document.getElementById("maskedMobileDisplay").textContent = state.employeeData.mobile || "+91 9840X XX412";

    // Trigger realistic Mobile SMS Push Notification Banner
    const smsBanner = document.getElementById("smsPushBanner");
    document.getElementById("smsPushOtpCode").textContent = state.generatedOtp;
    smsBanner.classList.remove("hidden");

    // Optional Browser Notification if permitted
    if ("Notification" in window && Notification.permission === "granted") {
        new Notification("VM-TNSTCE SMS", {
            body: `Your TNSTC Pass/Ticket OTP is ${state.generatedOtp}. Valid for 2 mins.`
        });
    } else if ("Notification" in window && Notification.permission === "default") {
        Notification.requestPermission();
    }

    // Start 2-minute & 30s resend countdown
    if (state.otpTimerInterval) clearInterval(state.otpTimerInterval);
    const countdownEl = document.getElementById("otpCountdownText");
    const resendBtn = document.getElementById("resendOtpBtn");

    const updateTimer = () => {
        const remainingMs = Math.max(0, state.otpExpiresAt - Date.now());
        const totalSec = Math.ceil(remainingMs / 1000);
        const mins = String(Math.floor(totalSec / 60)).padStart(2, "0");
        const secs = String(totalSec % 60).padStart(2, "0");
        countdownEl.textContent = `${mins}:${secs}`;

        if (state.otpResendCooldown > 0) {
            state.otpResendCooldown--;
            resendBtn.disabled = true;
            resendBtn.textContent = `${TRANSLATIONS[state.currentLanguage]["btn_resend_otp"]} (${state.otpResendCooldown}s)`;
        } else {
            resendBtn.disabled = false;
            resendBtn.textContent = TRANSLATIONS[state.currentLanguage]["btn_resend_otp"];
        }

        if (remainingMs <= 0) {
            clearInterval(state.otpTimerInterval);
            state.generatedOtp = null;
        }
    };

    updateTimer();
    state.otpTimerInterval = setInterval(updateTimer, 1000);
    setTimeout(() => boxes[0].focus(), 150);
}

// PASS GENERATION FLOW (OTP MODAL CHALLENGE)
function triggerPassGenerationFlow(e) {
    e.preventDefault();

    const fromVal = document.getElementById("fromStopInput").getAttribute("data-stop-name") || document.getElementById("fromStopInput").value;
    const toVal = document.getElementById("toStopInput").getAttribute("data-stop-name") || document.getElementById("toStopInput").value;
    const travelDate = document.getElementById("travelDateInput").value;
    const includeReturn = document.getElementById("includeReturnCheck").checked;
    const returnDate = includeReturn ? document.getElementById("returnDateInput").value : null;
    const bookBus = document.getElementById("bookBusCheck").checked;

    const fromStopObj = TN_BUS_STOPS.find(s => s.name === fromVal || s.nameTa === fromVal);
    const toStopObj = TN_BUS_STOPS.find(s => s.name === toVal || s.nameTa === toVal);

    const checkedBoxes = document.querySelectorAll('input[name="passTraveler"]:checked');
    const travelers = [];
    checkedBoxes.forEach(box => {
        const member = state.employeeData.family.find(f => f.id === box.value);
        if (member) travelers.push({ name: member.name, relation: member.relation, relationTa: member.relationTa, age: member.age });
    });

    const distance = calculateDistance(fromStopObj.lat, fromStopObj.lng, toStopObj.lat, toStopObj.lng);
    const perTripKms = distance * travelers.length;

    let busConfig = null;
    if (bookBus) {
        busConfig = {
            serviceType: document.getElementById("busServiceType").value,
            departureTime: document.getElementById("busDepartureSlot").value,
            seatPref: document.getElementById("busSeatPref").value
        };
    }

    state.tempPassPending = {
        from: fromStopObj.name,
        fromTa: fromStopObj.nameTa,
        to: toStopObj.name,
        toTa: toStopObj.nameTa,
        travelDate,
        includeReturn,
        returnDate,
        distance,
        passengers: travelers,
        perTripKms,
        totalKms: perTripKms * (includeReturn ? 2 : 1),
        busConfig
    };

    document.getElementById("otpModal").classList.remove("hidden");
    dispatchRealStyleOtp();
}

function createBusBookingObject(busConfig, passengerCount, passNo, travelDate) {
    const pnr = "TNSTC-" + Math.random().toString(36).substring(2, 8).toUpperCase();
    const busNum = `TN-01-N-${Math.floor(1000 + Math.random() * 8999)}`;
    const startSeat = Math.floor(4 + Math.random() * 25);
    const suffix = busConfig.seatPref === "Window" ? "W" : (busConfig.seatPref === "Aisle" ? "A" : "");
    const seats = [];
    for (let i = 0; i < passengerCount; i++) {
        seats.push(`${startSeat + i}${suffix}`);
    }
    return {
        pnr,
        passNo,
        travelDate,
        busNo: busNum,
        serviceType: busConfig.serviceType,
        departureTime: busConfig.departureTime,
        seats: seats.join(", "),
        fare: "₹0 (Employee Pass Quota)"
    };
}

async function verifyAndBookPass() {
    const boxes = document.querySelectorAll(".otp-box");
    const entered = Array.from(boxes).map(b => b.value.trim()).join("");
    const errorEl = document.getElementById("otpErrorMsg");

    if (!state.generatedOtp || Date.now() > state.otpExpiresAt) {
        errorEl.textContent = state.currentLanguage === "ta" ? "OTP காலாவதியாகிவிட்டது. மீண்டும் அனுப்பவும்." : "OTP expired. Please click Resend OTP.";
        errorEl.classList.remove("hidden");
        return;
    }

    if (entered !== state.generatedOtp) {
        state.otpAttempts++;
        errorEl.textContent = state.currentLanguage === "ta"
            ? `தவறான OTP குறியீடு (${state.otpAttempts}/3 முயற்சி).`
            : `Invalid OTP code (Attempt ${state.otpAttempts}/3).`;
        errorEl.classList.remove("hidden");
        return;
    }

    clearInterval(state.otpTimerInterval);
    document.getElementById("smsPushBanner").classList.add("hidden");

    const pending = state.tempPassPending;
    const nowTs = Date.now();
    const createdPassNumbers = [];

    // 1. Going Pass
    const goingPassNo = "TN-" + Math.random().toString(36).substring(2, 8).toUpperCase();
    const availBeforeGoing = state.employeeData.availableKms;
    const availAfterGoing = availBeforeGoing - pending.perTripKms;

    const goingPass = {
        passNo: goingPassNo,
        tripType: "Going",
        from: pending.from,
        fromTa: pending.fromTa,
        to: pending.to,
        toTa: pending.toTa,
        date: pending.travelDate,
        expiryDate: pending.travelDate,
        validityDays: 1,
        distance: pending.distance,
        passengers: pending.passengers,
        totalKms: pending.perTripKms,
        status: "active",
        availableKmsAtGen: availBeforeGoing,
        remainingKmsAtGen: availAfterGoing,
        busBooking: pending.busConfig ? createBusBookingObject(pending.busConfig, pending.passengers.length, goingPassNo, pending.travelDate) : null,
        createdAt: nowTs
    };

    state.employeeData.availableKms = availAfterGoing;
    state.passHistory.unshift(goingPass);
    createdPassNumbers.push(goingPassNo);

    // 2. Optional Return Pass (To -> From on Return Date)
    if (pending.includeReturn && pending.returnDate) {
        const returnPassNo = "TN-" + Math.random().toString(36).substring(2, 8).toUpperCase();
        const availBeforeReturn = state.employeeData.availableKms;
        const availAfterReturn = availBeforeReturn - pending.perTripKms;

        const returnPass = {
            passNo: returnPassNo,
            tripType: "Return",
            from: pending.to,
            fromTa: pending.toTa,
            to: pending.from,
            toTa: pending.fromTa,
            date: pending.returnDate,
            expiryDate: pending.returnDate,
            validityDays: 1,
            distance: pending.distance,
            passengers: pending.passengers,
            totalKms: pending.perTripKms,
            status: "active",
            availableKmsAtGen: availBeforeReturn,
            remainingKmsAtGen: availAfterReturn,
            busBooking: pending.busConfig ? createBusBookingObject(pending.busConfig, pending.passengers.length, returnPassNo, pending.returnDate) : null,
            createdAt: nowTs + 1
        };

        state.employeeData.availableKms = availAfterReturn;
        state.passHistory.unshift(returnPass);
        createdPassNumbers.push(returnPassNo);
    }

    await saveStateToDatabase();

    document.getElementById("otpModal").classList.add("hidden");
    const msg = pending.busConfig
        ? (state.currentLanguage === "ta"
            ? `TNSTC பேருந்து டிக்கெட் முன்பதிவு செய்யப்பட்டது! (${createdPassNumbers.join(", ")})`
            : `TNSTC Bus Ticket & Pass Booked! (${createdPassNumbers.join(", ")})`)
        : (state.currentLanguage === "ta"
            ? `பயண அட்டை உருவாக்கப்பட்டது! (${createdPassNumbers.join(", ")})`
            : `Pass generated successfully! (${createdPassNumbers.join(", ")})`);
    showToast(msg, true);

    // Reset Form
    document.getElementById("passGeneratorForm").reset();
    document.getElementById("returnDateGroup").classList.add("hidden");
    document.getElementById("returnDateInput").required = false;
    document.getElementById("busBookingOptions").classList.add("hidden");
    document.querySelectorAll(".family-checkbox-label").forEach(l => l.classList.remove("checked"));
    document.getElementById("fromStopInput").removeAttribute("data-stop-name");
    document.getElementById("toStopInput").removeAttribute("data-stop-name");
    updateCostPreview();

    renderEmployeeDashboard();
}

// CANCELLATION FLOW
window.initiatePassCancel = async function(index) {
    const lang = state.currentLanguage;
    const pass = state.passHistory[index];

    if (pass.status !== "active") {
        showToast(lang === "ta" ? "இந்த பயண அட்டை பயன்படுத்தப்பட்டது, ரத்து செய்ய முடியாது." : "This pass has been verified and cannot be cancelled.", false);
        return;
    }

    const confirmMsg = lang === "ta"
        ? `இந்த பயண அட்டையை (${pass.passNo}) ரத்து செய்ய விரும்புகிறீர்களா? கழிக்கப்பட்ட ${pass.totalKms} கிலோமீட்டர்கள் திரும்ப வழங்கப்படும்.`
        : `Are you sure you want to cancel pass ${pass.passNo}? Your ${pass.totalKms} KMs will be renewed back immediately.`;

    if (confirm(confirmMsg)) {
        state.employeeData.availableKms += pass.totalKms;
        pass.status = "cancelled";

        await saveStateToDatabase();
        renderEmployeeDashboard();
        showToast(lang === "ta" ? "பயண அட்டை வெற்றிகரமாக ரத்து செய்யப்பட்டு கிலோமீட்டர் திரும்ப வழங்கப்பட்டது." : "Pass cancelled and KMs refunded successfully.", true);
    }
};

// GLOBAL PRINT METHOD FOR TICKETS
window.printTicket = function(passNo) {
    const ticketRenders = document.querySelectorAll(".ticket-render");
    let matched = false;

    ticketRenders.forEach(ticket => {
        const titleEl = ticket.querySelector(".ticket-pass-no");
        if (titleEl && titleEl.textContent.trim() === passNo) {
            ticket.classList.add("printable-ticket-active");
            matched = true;
        }
    });

    if (matched) {
        window.print();
        setTimeout(() => {
            ticketRenders.forEach(ticket => ticket.classList.remove("printable-ticket-active"));
        }, 500);
    }
};

// GENERATE DYNAMIC TICKET CARD HTML RENDERER (WITH TNSTC LOGO & BUS E-TICKET)
function makeTicketHtml(pass) {
    const lang = state.currentLanguage;

    const statusBadgeClass = pass.status === "active" ? "badge-valid" :
        (pass.status === "verified" ? "badge-valid" : "badge-invalid");

    const statusText = pass.status === "active" ? (lang === "ta" ? "செல்லுபடியாகும் / செயலில்" : "VALID PASS") :
        (pass.status === "verified" ? (lang === "ta" ? "சரிபார்க்கப்பட்டது / பயன்படுத்தப்பட்டது" : "VERIFIED & USED") :
            (lang === "ta" ? "ரத்து செய்யப்பட்டது / செல்லாது" : "CANCELLED PASS"));

    const fromText = lang === "ta" ? pass.fromTa : pass.from;
    const toText = lang === "ta" ? pass.toTa : pass.to;

    let passengersHtml = "";
    pass.passengers.forEach(p => {
        const relText = lang === "ta" ? TRANSLATIONS[lang][p.relation.toLowerCase()] || p.relation : p.relation;
        passengersHtml += `
            <div class="ticket-passenger-item">
                <span>${p.name}</span>
                <span class="ticket-passenger-relation">${relText} (${p.age} ${lang === "ta" ? "வயது" : "Yrs"})</span>
            </div>
        `;
    });

    const busBookingHtml = pass.busBooking ? `
        <div class="bus-booking-box">
            <div class="bus-booking-box-title">
                <span>🚌 TNSTC E-TICKET CONFIRMED</span>
                <span>PNR: ${pass.busBooking.pnr}</span>
            </div>
            <div class="bus-booking-grid">
                <div><strong>Bus No:</strong> ${pass.busBooking.busNo}</div>
                <div><strong>Service:</strong> ${pass.busBooking.serviceType}</div>
                <div><strong>Departure:</strong> ${pass.busBooking.departureTime}</div>
                <div><strong>Seats:</strong> ${pass.busBooking.seats}</div>
            </div>
        </div>
    ` : "";

    return `
        <div class="ticket-render">
            <div class="ticket-body">
                <div class="ticket-header-block">
                    <div class="ticket-tnstc-brand">
                        ${TNSTC_TICKET_LOGO_SVG}
                        <div style="text-align:left;">
                            <span class="ticket-title" style="display:block;">Tamil Nadu State Transport Corp.</span>
                            <small style="color:#005f34;font-weight:700;">${pass.busBooking ? "TNSTC APP E-TICKET" : "EMPLOYEE TRAVEL PASS"} (${pass.tripType || "Going"})</small>
                        </div>
                    </div>
                    <div class="ticket-pass-no">${pass.passNo}</div>
                    <span class="ticket-status-badge ${statusBadgeClass}">${statusText}</span>
                </div>

                <div class="ticket-row route-row">
                    <div class="route-point">
                        <span class="city">${fromText.split(" ")[0]}</span>
                        <span class="stop-title">${fromText}</span>
                    </div>
                    <div class="route-arrow">➔</div>
                    <div class="route-point" style="text-align: right;">
                        <span class="city">${toText.split(" ")[0]}</span>
                        <span class="stop-title">${toText}</span>
                    </div>
                </div>

                ${busBookingHtml}

                <div class="ticket-row passengers-row">
                    <label>${lang === "ta" ? "அனுமதிக்கப்பட்ட பயணிகள்" : "Authorized Passengers"}</label>
                    <div class="ticket-passengers-list">
                        ${passengersHtml}
                    </div>
                </div>

                <div class="ticket-row" style="margin-top: 1rem;">
                    <span class="ticket-meta-label">${lang === "ta" ? "பயணத் தேதி" : "Journey Date"}:</span>
                    <span class="ticket-meta-val">${pass.date}</span>
                </div>
                <div class="ticket-row">
                    <span class="ticket-meta-label">${lang === "ta" ? "பயண தூரம்" : "Trip Distance"}:</span>
                    <span class="ticket-meta-val">${pass.distance} KM</span>
                </div>
                <div class="ticket-row">
                    <span class="ticket-meta-label">${lang === "ta" ? "வழங்கும் முன் இருந்த கி.மீ" : "Available KMs at Gen"}:</span>
                    <span class="ticket-meta-val">${pass.availableKmsAtGen} KM</span>
                </div>
                <div class="ticket-row">
                    <span class="ticket-meta-label">${lang === "ta" ? "தற்போதைய பயன்படுத்திய கி.மீ" : "KMs Deducted"}:</span>
                    <span class="ticket-meta-val color-red">${pass.totalKms} KM</span>
                </div>
                <div class="ticket-row" style="border-top: 1.5px dashed rgba(255, 153, 51, 0.2); padding-top: 0.75rem; margin-top: 0.75rem;">
                    <span class="ticket-meta-label" style="font-size:1rem;color:var(--dark-charcoal);">${lang === "ta" ? "மீதமுள்ள அனுமதி கி.மீ" : "Remaining Quota"}:</span>
                    <span class="ticket-meta-val" style="font-size:1.1rem;color:#d97706">${pass.remainingKmsAtGen} KM</span>
                </div>

                <button class="download-ticket-btn" onclick="printTicket('${pass.passNo}')">
                    📥 ${lang === "ta" ? "பயண அட்டை பதிவிறக்கு (PDF)" : "Download Pass / Ticket (PDF)"}
                </button>
            </div>
        </div>
    `;
}

// ACTION VIEW TICKET DETAILS FROM EMPLOYEE PORTAL
window.viewPassDetails = function(passNo) {
    const pass = state.passHistory.find(p => p.passNo === passNo);
    if (!pass) return;

    document.getElementById("ticketModalContent").innerHTML = makeTicketHtml(pass);
    document.getElementById("ticketModal").classList.remove("hidden");
};

// CONDUCTOR TICKET SEARCH ENGINE
async function verifyPassForConductor() {
    const lang = state.currentLanguage;
    const searchVal = document.getElementById("conductorPassSearchInput").value.trim().toUpperCase();
    const resultBox = document.getElementById("validationResultBox");

    if (!searchVal) {
        showToast(lang === "ta" ? "பாஸ் எண்ணை உள்ளிடவும்!" : "Please enter a pass number!", false);
        return;
    }

    const pass = state.passHistory.find(p => p.passNo === searchVal);
    resultBox.classList.remove("hidden");

    if (!pass) {
        resultBox.innerHTML = `
            <div class="feedback-msg error-msg-banner text-center" style="border-radius: var(--radius-md)">
                <strong>${TRANSLATIONS[lang]["invalid"]}</strong>
                <p style="font-size: 0.8rem; margin-top: 0.25rem;">
                    ${lang === "ta" ? "உள்ளிடப்பட்ட அட்டை எண் கண்டறியப்படவில்லை." : "The entered pass number does not exist in the state registry."}
                </p>
            </div>
        `;
        return;
    }

    if (pass.status === "active") {
        pass.status = "verified";
        await saveStateToDatabase();
        renderEmployeeDashboard();
        showToast(lang === "ta" ? "பயண அட்டை சரிபார்க்கப்பட்டு டிக்கெட் வழங்கப்பட்டது!" : "Pass verified and status locked!", true);
    }

    resultBox.innerHTML = makeTicketHtml(pass);
}

// PORTAL PAGE TABS SWITCH
function handlePortalSwitch() {
    const role = document.getElementById("portalRoleSelector").value;
    const loginSection = document.getElementById("loginSection");
    const empSection = document.getElementById("employeePortal");
    const condSection = document.getElementById("conductorPortal");

    empSection.classList.add("hidden");
    condSection.classList.add("hidden");

    if (state.currentUser && state.currentUser.role === role) {
        loginSection.classList.add("hidden");
        if (role === "employee") {
            empSection.classList.remove("hidden");
            renderEmployeeDashboard();
        } else {
            condSection.classList.remove("hidden");
            renderConductorDashboard();
        }
    } else {
        loginSection.classList.remove("hidden");
        document.getElementById("loginForm").reset();
        document.getElementById("loginFeedback").classList.add("hidden");

        const idLabel = document.querySelector('label[for="empIdInput"]');
        idLabel.textContent = role === "employee"
            ? (state.currentLanguage === "ta" ? "பணியாளர் எண் (Emp ID)" : "Employee ID (Emp ID)")
            : (state.currentLanguage === "ta" ? "நடத்துனர் எண் (Cond ID)" : "Conductor ID (Cond ID)");
    }
}

// AUTHENTICATION LOGIN HANDLER
function handleLogin(e) {
    e.preventDefault();
    const idVal = document.getElementById("empIdInput").value.trim().toUpperCase();
    const passVal = document.getElementById("passwordInput").value;
    const roleSelected = document.getElementById("portalRoleSelector").value;
    const feedback = document.getElementById("loginFeedback");

    feedback.classList.add("hidden");

    if (roleSelected === "employee" && idVal === DEFAULT_EMPLOYEE.id && passVal === "password123") {
        state.currentUser = { id: DEFAULT_EMPLOYEE.id, role: "employee" };
        showToast(state.currentLanguage === "ta" ? "வெற்றிகரமாக உள்நுழைந்தீர்கள்!" : "Login successful!", true);
        handlePortalSwitch();
    } else if (roleSelected === "conductor" && idVal === DEFAULT_CONDUCTOR.id && passVal === "password123") {
        state.currentUser = { id: DEFAULT_CONDUCTOR.id, role: "conductor" };
        showToast(state.currentLanguage === "ta" ? "நடத்துனர் உள்நுழைவு வெற்றிகரமாக முடிந்தது!" : "Conductor login successful!", true);
        handlePortalSwitch();
    } else {
        feedback.classList.remove("hidden");
        feedback.className = "feedback-msg error-msg-banner text-center";
        feedback.textContent = state.currentLanguage === "ta"
            ? "தவறான குறியீடு அல்லது கடவுச்சொல்! மீண்டும் முயற்சிக்கவும்."
            : "Invalid credentials! Check your ID and password and try again.";
    }
}

// INITIALIZER LISTENERS
document.addEventListener("DOMContentLoaded", async function() {
    await initDatabaseAndLoadState();

    setupAutocomplete("fromStopInput", "fromAutocompleteList");
    setupAutocomplete("toStopInput", "toAutocompleteList");

    document.getElementById("langToggleBtn").addEventListener("click", () => {
        applyLanguage(state.currentLanguage === "en" ? "ta" : "en");
    });

    document.getElementById("portalRoleSelector").addEventListener("change", handlePortalSwitch);
    document.getElementById("loginForm").addEventListener("submit", handleLogin);
    document.getElementById("passGeneratorForm").addEventListener("submit", triggerPassGenerationFlow);
    document.getElementById("verifyPassBtn").addEventListener("click", verifyPassForConductor);

    // Travel & Optional Return Date Listeners
    const today = new Date().toISOString().split("T")[0];
    const travelDateInput = document.getElementById("travelDateInput");
    const returnDateInput = document.getElementById("returnDateInput");
    const includeReturnCheck = document.getElementById("includeReturnCheck");
    const returnDateGroup = document.getElementById("returnDateGroup");

    travelDateInput.setAttribute("min", today);
    returnDateInput.setAttribute("min", today);

    includeReturnCheck.addEventListener("change", function() {
        if (this.checked) {
            returnDateGroup.classList.remove("hidden");
            returnDateInput.required = true;
            if (travelDateInput.value) {
                returnDateInput.setAttribute("min", travelDateInput.value);
                if (!returnDateInput.value || returnDateInput.value < travelDateInput.value) {
                    returnDateInput.value = travelDateInput.value;
                }
            }
        } else {
            returnDateGroup.classList.add("hidden");
            returnDateInput.required = false;
            returnDateInput.value = "";
        }
        updateCostPreview();
    });

    travelDateInput.addEventListener("change", function() {
        returnDateInput.setAttribute("min", this.value);
        if (returnDateInput.value && returnDateInput.value < this.value) {
            returnDateInput.value = this.value;
        }
        updateCostPreview();
    });
    returnDateInput.addEventListener("change", updateCostPreview);

    // Optional TNSTC Bus Booking toggle
    document.getElementById("bookBusCheck").addEventListener("change", function() {
        document.getElementById("busBookingOptions").classList.toggle("hidden", !this.checked);
    });

    // 6-box OTP Auto-Advance, Backspace & Paste Handling
    const otpBoxes = document.querySelectorAll(".otp-box");
    otpBoxes.forEach((box, idx) => {
        box.addEventListener("input", (e) => {
            box.value = box.value.replace(/\D/g, "").slice(0, 1);
            if (box.value && idx < otpBoxes.length - 1) {
                otpBoxes[idx + 1].focus();
            }
        });
        box.addEventListener("keydown", (e) => {
            if (e.key === "Backspace" && !box.value && idx > 0) {
                otpBoxes[idx - 1].focus();
            } else if (e.key === "Enter") {
                verifyAndBookPass();
            }
        });
        box.addEventListener("paste", (e) => {
            const pasted = (e.clipboardData || window.clipboardData).getData("text").replace(/\D/g, "").slice(0, 6);
            if (pasted.length > 0) {
                e.preventDefault();
                pasted.split("").forEach((ch, i) => {
                    if (otpBoxes[i]) otpBoxes[i].value = ch;
                });
                const nextFocus = Math.min(pasted.length, otpBoxes.length - 1);
                otpBoxes[nextFocus].focus();
            }
        });
    });

    // Modal OTP Buttons
    document.getElementById("cancelOtpBtn").addEventListener("click", () => {
        clearInterval(state.otpTimerInterval);
        document.getElementById("otpModal").classList.add("hidden");
        document.getElementById("smsPushBanner").classList.add("hidden");
        state.tempPassPending = null;
    });

    document.getElementById("resendOtpBtn").addEventListener("click", dispatchRealStyleOtp);
    document.getElementById("confirmOtpBtn").addEventListener("click", verifyAndBookPass);

    document.getElementById("closeTicketModalBtn").addEventListener("click", () => {
        document.getElementById("ticketModal").classList.add("hidden");
    });

    document.getElementById("fromStopInput").addEventListener("input", updateCostPreview);
    document.getElementById("toStopInput").addEventListener("input", updateCostPreview);

    applyLanguage(state.currentLanguage);
    handlePortalSwitch();
});
