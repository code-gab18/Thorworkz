// ============================================================
// Thorworkz Autoparts — Main JavaScript
// ============================================================
// Sections:
//   1. DATA         — Brand logos, sub-brand images, car part items
//   2. STATE        — Tracks which brand/subbrand is active
//   3. NAVIGATION   — Show/hide page sections
//   4. BRANDS       — Render brand cards
//   5. SUBBRANDS    — Render model cards for a selected brand
//   6. ITEMS        — Render part cards for a selected model
//   7. CART         — Add to cart via PHP API
//   8. NOTIFICATION — Toast popup helper
//   9. INIT         — Boot the home page
// ============================================================


// ============================================================
// 1. DATA
// ============================================================

// Brand logo images (keyed by brand name)
const brandImgs = {
    "Toyota":     "https://cdn.worldvectorlogo.com/logos/toyota-1.svg",
    "Honda":      "https://cdn.worldvectorlogo.com/logos/honda-4.svg",
    "Hyundai":    "https://cdn.worldvectorlogo.com/logos/hyundai-motor-company-logo-1.svg",
    "Ford":       "https://cdn.worldvectorlogo.com/logos/ford-8.svg",
    "Mitsubishi": "https://cdn.worldvectorlogo.com/logos/mitsubishi-motors-1.svg"
};

// Sub-brand (model) images per brand
const allSubbrandsData = {
    "Honda": [
        { name: "Honda Civic", img: "https://images.dealer.com/ddc/vehicles/2025/Honda/Civic/Sedan/trim_Sport_c419ec/color/Platinum%20White%20Pearl-WX-235%2C234%2C231-640-en_US.jpg?impolicy=resize&w=640" },
        { name: "Honda City",  img: "https://www.autoindustriya.com/cdn-cgi/image/width=720,quality=60,format=auto/images/new-cars/Honda/2024_City-1.jpg" },
        { name: "Honda Brio",  img: "https://www.autoindustriya.com/cdn-cgi/image/width=720,quality=60,format=auto/images/new-cars/Honda/2024_Brio-1.jpg" },
        { name: "Honda CRV",   img: "https://www.greenncap.com/wp-content/uploads/honda-cr-v-2024-0188.png" }
    ],
    "Toyota": [
        { name: "Toyota Vios",     img: "https://toyotalucena.com/storage/app/uploads/public/60c/082/fa3/60c082fa3ecd3306318258.jpg" },
        { name: "Toyota Innova",   img: "https://toyotasantarosa.com.ph/wp-content/uploads/2020/08/002_605_1613812238409_000.jpg" },
        { name: "Toyota Fortuner", img: "https://img-ik.cars.co.za/news-site-za/images/2025/01/fortuner-gr-s-black-lead.jpg" },
        { name: "Toyota Hilux",    img: "https://cimg0.ibsrv.net/ibimg/hgm/1920x1080-1/100/748/2021-toyota-hilux_100748684.jpg" },
        { name: "Toyota Wigo",     img: "https://images.topgear.com.ph/topgear/images/2023/07/14/toyota-wigo-2024-main-1689343307.jpg" }
    ],
    "Hyundai": [
        { name: "Hyundai Elantra",    img: "https://cka-dash.s3.amazonaws.com/112-0919-CH146/model2.png" },
        { name: "Hyundai Stargazer",  img: "https://www.hyundai.com/content/dam/hyundai/ph/en/images/find-a-car/pip/Stargazer/exterior/qtr/1-DragonRedPearl.jpg" },
        { name: "Hyundai Eon",        img: "https://www.hyundai.com/content/dam/hyundai/template_en/en/images/find-a-car/pip/eon/exterior/eon-design-right-front-yellow-original.jpg" }
    ],
    "Ford": [
        { name: "Ford Everest",  img: "https://www.ford.com.ph/content/dam/Ford/ph/nameplate/everest/overview/modelwalk/ph-titanium-equinox-bronze-01.webp" },
        { name: "Ford Ranger",   img: "https://carsales.pxcrush.net/general/car/spec/S000FGKI.jpg?width=618&height=412&watermark=2048975106" },
        { name: "Ford Raptor",   img: "https://live.dealer-asset.co/images/br1167/product/paintSwatch/vehicle/ford-chile-nueva-f-150-raptor-color-rojo.png?s=1024" },
        { name: "Ford Ecosport", img: "https://imgd.aeplcdn.com/642x336/cw/ec/40369/Ford-EcoSport-Right-Front-Three-Quarter-159249.jpg?wm=0&q=80" }
    ],
    "Mitsubishi": [
        { name: "Mitsubishi Mirage",         img: "https://www.mitsubishi-motors.com.ph/content/dam/mitsubishi-motors-ph/images/cars/mirage/2019/primary/exterior/a03axnmhlp-ge-ph-opt/U17_135_20EL-CVT-Front-R.png" },
        { name: "Mitsubishi Montero Sport",  img: "https://www.autoindustriya.com/cdn-cgi/image/width=720,quality=60,format=auto/images/new-cars/Mitsubishi/2024_Montero-Sport-Black-Series-1.jpg" },
        { name: "Mitsubishi Strada",         img: "https://imgcdnblog.carmudi.com.ph/wp-content/uploads/2021/09/15163342/mitsubishi-strada.png" },
        { name: "Mitsubishi Xpander",        img: "https://mitsubishimelrose.co.za/wp-content/uploads/2025/03/xpander.png" }
    ]
};

// Car parts per sub-brand model
// Each item: { id, name, price (PHP), image }
const itemsBySubbrand = {

    // ── Honda ────────────────────────────────────────────────
    "Honda Civic": [
        { id: "civic1",  name: "CIVIC Headlight LH",        price: 6500, image: "https://cdn.worldvectorlogo.com/logos/civic-1.svg" },
        { id: "civic2",  name: "CIVIC Headlight RH",        price: 6500, image: "https://cdn.worldvectorlogo.com/logos/civic-1.svg" },
        { id: "civic3",  name: "CIVIC Taillight LH",        price: 5500, image: "https://cdn.worldvectorlogo.com/logos/civic-1.svg" },
        { id: "civic4",  name: "CIVIC Taillight RH",        price: 5500, image: "https://cdn.worldvectorlogo.com/logos/civic-1.svg" },
        { id: "civic5",  name: "CIVIC Foglight LH",         price: 3500, image: "https://cdn.worldvectorlogo.com/logos/civic-1.svg" },
        { id: "civic6",  name: "CIVIC Foglight RH",         price: 3500, image: "https://cdn.worldvectorlogo.com/logos/civic-1.svg" },
        { id: "civic7",  name: "CIVIC Foglight Cover LH",   price: 2500, image: "https://cdn.worldvectorlogo.com/logos/civic-1.svg" },
        { id: "civic8",  name: "CIVIC Foglight Cover RH",   price: 2500, image: "https://cdn.worldvectorlogo.com/logos/civic-1.svg" },
        { id: "civic9",  name: "CIVIC Bumper Shell Front",  price: 4500, image: "https://cdn.worldvectorlogo.com/logos/civic-1.svg" },
        { id: "civic10", name: "CIVIC Bumper Shell Rear",   price: 4500, image: "https://cdn.worldvectorlogo.com/logos/civic-1.svg" },
        { id: "civic11", name: "CIVIC Bumper Screen",       price: 3500, image: "https://cdn.worldvectorlogo.com/logos/civic-1.svg" },
        { id: "civic12", name: "CIVIC Grill",               price: 4000, image: "https://cdn.worldvectorlogo.com/logos/civic-1.svg" },
        { id: "civic13", name: "CIVIC Fender LH",           price: 3500, image: "https://cdn.worldvectorlogo.com/logos/civic-1.svg" },
        { id: "civic14", name: "CIVIC Fender RH",           price: 3500, image: "https://cdn.worldvectorlogo.com/logos/civic-1.svg" },
        { id: "civic15", name: "CIVIC Fender Liner",        price: 2500, image: "https://cdn.worldvectorlogo.com/logos/civic-1.svg" },
        { id: "civic16", name: "CIVIC Hood",                price: 7000, image: "https://cdn.worldvectorlogo.com/logos/civic-1.svg" },
        { id: "civic17", name: "CIVIC Door Shell LS Front", price: 5500, image: "https://cdn.worldvectorlogo.com/logos/civic-1.svg" },
        { id: "civic18", name: "CIVIC Door Shell RS Front", price: 5500, image: "https://cdn.worldvectorlogo.com/logos/civic-1.svg" },
        { id: "civic19", name: "CIVIC Door Shell LS Rear",  price: 5500, image: "https://cdn.worldvectorlogo.com/logos/civic-1.svg" },
        { id: "civic20", name: "CIVIC Door Shell RS Rear",  price: 5500, image: "https://cdn.worldvectorlogo.com/logos/civic-1.svg" },
        { id: "civic21", name: "CIVIC Backdoor",            price: 4500, image: "https://cdn.worldvectorlogo.com/logos/civic-1.svg" },
        { id: "civic22", name: "CIVIC Windshield",          price: 3500, image: "https://cdn.worldvectorlogo.com/logos/civic-1.svg" }
    ],
    "Honda City": [
        { id: "city1",  name: "CITY Headlight LH",        price: 6500, image: "https://natalex-images.s3.eu-north-1.amazonaws.com/medium_817f711b-6216-43bd-a66e-33fef175ef53.webp" },
        { id: "city2",  name: "CITY Headlight RH",        price: 6500, image: "https://natalex-images.s3.eu-north-1.amazonaws.com/medium_817f711b-6216-43bd-a66e-33fef175ef53.webp" },
        { id: "city3",  name: "CITY Taillight LH",        price: 5500, image: "https://natalex-images.s3.eu-north-1.amazonaws.com/medium_817f711b-6216-43bd-a66e-33fef175ef53.webp" },
        { id: "city4",  name: "CITY Taillight RH",        price: 5500, image: "https://natalex-images.s3.eu-north-1.amazonaws.com/medium_817f711b-6216-43bd-a66e-33fef175ef53.webp" },
        { id: "city5",  name: "CITY Foglight LH",         price: 3500, image: "https://natalex-images.s3.eu-north-1.amazonaws.com/medium_817f711b-6216-43bd-a66e-33fef175ef53.webp" },
        { id: "city6",  name: "CITY Foglight RH",         price: 3500, image: "https://natalex-images.s3.eu-north-1.amazonaws.com/medium_817f711b-6216-43bd-a66e-33fef175ef53.webp" },
        { id: "city7",  name: "CITY Foglight Cover LH",   price: 2500, image: "https://natalex-images.s3.eu-north-1.amazonaws.com/medium_817f711b-6216-43bd-a66e-33fef175ef53.webp" },
        { id: "city8",  name: "CITY Foglight Cover RH",   price: 2500, image: "https://natalex-images.s3.eu-north-1.amazonaws.com/medium_817f711b-6216-43bd-a66e-33fef175ef53.webp" },
        { id: "city9",  name: "CITY Bumper Shell Front",  price: 4500, image: "https://natalex-images.s3.eu-north-1.amazonaws.com/medium_817f711b-6216-43bd-a66e-33fef175ef53.webp" },
        { id: "city10", name: "CITY Bumper Shell Rear",   price: 4500, image: "https://natalex-images.s3.eu-north-1.amazonaws.com/medium_817f711b-6216-43bd-a66e-33fef175ef53.webp" },
        { id: "city11", name: "CITY Bumper Screen",       price: 3500, image: "https://natalex-images.s3.eu-north-1.amazonaws.com/medium_817f711b-6216-43bd-a66e-33fef175ef53.webp" },
        { id: "city12", name: "CITY Grill",               price: 4000, image: "https://natalex-images.s3.eu-north-1.amazonaws.com/medium_817f711b-6216-43bd-a66e-33fef175ef53.webp" },
        { id: "city13", name: "CITY Fender LH",           price: 3500, image: "https://natalex-images.s3.eu-north-1.amazonaws.com/medium_817f711b-6216-43bd-a66e-33fef175ef53.webp" },
        { id: "city14", name: "CITY Fender RH",           price: 3500, image: "https://natalex-images.s3.eu-north-1.amazonaws.com/medium_817f711b-6216-43bd-a66e-33fef175ef53.webp" },
        { id: "city15", name: "CITY Fender Liner",        price: 2500, image: "https://natalex-images.s3.eu-north-1.amazonaws.com/medium_817f711b-6216-43bd-a66e-33fef175ef53.webp" },
        { id: "city16", name: "CITY Hood",                price: 7000, image: "https://natalex-images.s3.eu-north-1.amazonaws.com/medium_817f711b-6216-43bd-a66e-33fef175ef53.webp" },
        { id: "city17", name: "CITY Door Shell LS Front", price: 5500, image: "https://natalex-images.s3.eu-north-1.amazonaws.com/medium_817f711b-6216-43bd-a66e-33fef175ef53.webp" },
        { id: "city18", name: "CITY Door Shell RS Front", price: 5500, image: "https://natalex-images.s3.eu-north-1.amazonaws.com/medium_817f711b-6216-43bd-a66e-33fef175ef53.webp" },
        { id: "city19", name: "CITY Door Shell LS Rear",  price: 5500, image: "https://natalex-images.s3.eu-north-1.amazonaws.com/medium_817f711b-6216-43bd-a66e-33fef175ef53.webp" },
        { id: "city20", name: "CITY Door Shell RS Rear",  price: 5500, image: "https://natalex-images.s3.eu-north-1.amazonaws.com/medium_817f711b-6216-43bd-a66e-33fef175ef53.webp" },
        { id: "city21", name: "CITY Backdoor",            price: 4500, image: "https://natalex-images.s3.eu-north-1.amazonaws.com/medium_817f711b-6216-43bd-a66e-33fef175ef53.webp" },
        { id: "city22", name: "CITY Windshield",          price: 3500, image: "https://natalex-images.s3.eu-north-1.amazonaws.com/medium_817f711b-6216-43bd-a66e-33fef175ef53.webp" }
    ],
    "Honda Brio": [
        { id: "brio1",  name: "BRIO Headlight LH",        price: 6500, image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//100/MTA-3280896/honda_brio-emblem-mobil_full02.jpg" },
        { id: "brio2",  name: "BRIO Headlight RH",        price: 6500, image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//100/MTA-3280896/honda_brio-emblem-mobil_full02.jpg" },
        { id: "brio3",  name: "BRIO Taillight LH",        price: 5500, image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//100/MTA-3280896/honda_brio-emblem-mobil_full02.jpg" },
        { id: "brio4",  name: "BRIO Taillight RH",        price: 5500, image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//100/MTA-3280896/honda_brio-emblem-mobil_full02.jpg" },
        { id: "brio5",  name: "BRIO Foglight LH",         price: 3500, image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//100/MTA-3280896/honda_brio-emblem-mobil_full02.jpg" },
        { id: "brio6",  name: "BRIO Foglight RH",         price: 3500, image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//100/MTA-3280896/honda_brio-emblem-mobil_full02.jpg" },
        { id: "brio7",  name: "BRIO Foglight Cover LH",   price: 2500, image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//100/MTA-3280896/honda_brio-emblem-mobil_full02.jpg" },
        { id: "brio8",  name: "BRIO Foglight Cover RH",   price: 2500, image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//100/MTA-3280896/honda_brio-emblem-mobil_full02.jpg" },
        { id: "brio9",  name: "BRIO Bumper Shell Front",  price: 4500, image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//100/MTA-3280896/honda_brio-emblem-mobil_full02.jpg" },
        { id: "brio10", name: "BRIO Bumper Shell Rear",   price: 4500, image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//100/MTA-3280896/honda_brio-emblem-mobil_full02.jpg" },
        { id: "brio11", name: "BRIO Bumper Screen",       price: 3500, image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//100/MTA-3280896/honda_brio-emblem-mobil_full02.jpg" },
        { id: "brio12", name: "BRIO Grill",               price: 4000, image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//100/MTA-3280896/honda_brio-emblem-mobil_full02.jpg" },
        { id: "brio13", name: "BRIO Fender LH",           price: 3500, image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//100/MTA-3280896/honda_brio-emblem-mobil_full02.jpg" },
        { id: "brio14", name: "BRIO Fender RH",           price: 3500, image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//100/MTA-3280896/honda_brio-emblem-mobil_full02.jpg" },
        { id: "brio15", name: "BRIO Fender Liner",        price: 2500, image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//100/MTA-3280896/honda_brio-emblem-mobil_full02.jpg" },
        { id: "brio16", name: "BRIO Hood",                price: 7000, image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//100/MTA-3280896/honda_brio-emblem-mobil_full02.jpg" },
        { id: "brio17", name: "BRIO Door Shell LS Front", price: 5500, image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//100/MTA-3280896/honda_brio-emblem-mobil_full02.jpg" },
        { id: "brio18", name: "BRIO Door Shell RS Front", price: 5500, image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//100/MTA-3280896/honda_brio-emblem-mobil_full02.jpg" },
        { id: "brio19", name: "BRIO Door Shell LS Rear",  price: 5500, image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//100/MTA-3280896/honda_brio-emblem-mobil_full02.jpg" },
        { id: "brio20", name: "BRIO Door Shell RS Rear",  price: 5500, image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//100/MTA-3280896/honda_brio-emblem-mobil_full02.jpg" },
        { id: "brio21", name: "BRIO Backdoor",            price: 4500, image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//100/MTA-3280896/honda_brio-emblem-mobil_full02.jpg" },
        { id: "brio22", name: "BRIO Windshield",          price: 3500, image: "https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full//100/MTA-3280896/honda_brio-emblem-mobil_full02.jpg" }
    ],
    "Honda CRV": [
        { id: "crv1",  name: "CRV Headlight LH",        price: 6500, image: "https://logowik.com/content/uploads/images/honda-crv.jpg" },
        { id: "crv2",  name: "CRV Headlight RH",        price: 6500, image: "https://logowik.com/content/uploads/images/honda-crv.jpg" },
        { id: "crv3",  name: "CRV Taillight LH",        price: 5500, image: "https://logowik.com/content/uploads/images/honda-crv.jpg" },
        { id: "crv4",  name: "CRV Taillight RH",        price: 5500, image: "https://logowik.com/content/uploads/images/honda-crv.jpg" },
        { id: "crv5",  name: "CRV Foglight LH",         price: 3500, image: "https://logowik.com/content/uploads/images/honda-crv.jpg" },
        { id: "crv6",  name: "CRV Foglight RH",         price: 3500, image: "https://logowik.com/content/uploads/images/honda-crv.jpg" },
        { id: "crv7",  name: "CRV Foglight Cover LH",   price: 2500, image: "https://logowik.com/content/uploads/images/honda-crv.jpg" },
        { id: "crv8",  name: "CRV Foglight Cover RH",   price: 2500, image: "https://logowik.com/content/uploads/images/honda-crv.jpg" },
        { id: "crv9",  name: "CRV Bumper Shell Front",  price: 4500, image: "https://logowik.com/content/uploads/images/honda-crv.jpg" },
        { id: "crv10", name: "CRV Bumper Shell Rear",   price: 4500, image: "https://logowik.com/content/uploads/images/honda-crv.jpg" },
        { id: "crv11", name: "CRV Bumper Screen",       price: 3500, image: "https://logowik.com/content/uploads/images/honda-crv.jpg" },
        { id: "crv12", name: "CRV Grill",               price: 4000, image: "https://logowik.com/content/uploads/images/honda-crv.jpg" },
        { id: "crv13", name: "CRV Fender LH",           price: 3500, image: "https://logowik.com/content/uploads/images/honda-crv.jpg" },
        { id: "crv14", name: "CRV Fender RH",           price: 3500, image: "https://logowik.com/content/uploads/images/honda-crv.jpg" },
        { id: "crv15", name: "CRV Fender Liner",        price: 2500, image: "https://logowik.com/content/uploads/images/honda-crv.jpg" },
        { id: "crv16", name: "CRV Hood",                price: 7000, image: "https://logowik.com/content/uploads/images/honda-crv.jpg" },
        { id: "crv17", name: "CRV Door Shell LS Front", price: 5500, image: "https://logowik.com/content/uploads/images/honda-crv.jpg" },
        { id: "crv18", name: "CRV Door Shell RS Front", price: 5500, image: "https://logowik.com/content/uploads/images/honda-crv.jpg" },
        { id: "crv19", name: "CRV Door Shell LS Rear",  price: 5500, image: "https://logowik.com/content/uploads/images/honda-crv.jpg" },
        { id: "crv20", name: "CRV Door Shell RS Rear",  price: 5500, image: "https://logowik.com/content/uploads/images/honda-crv.jpg" },
        { id: "crv21", name: "CRV Backdoor",            price: 4500, image: "https://logowik.com/content/uploads/images/honda-crv.jpg" },
        { id: "crv22", name: "CRV Windshield",          price: 3500, image: "https://logowik.com/content/uploads/images/honda-crv.jpg" }
    ],

    // ── Toyota ───────────────────────────────────────────────
    "Toyota Vios": [
        { id: "vios1",  name: "VIOS Headlight LH",        price: 6500, image: "https://i.pinimg.com/474x/40/c6/de/40c6de45115174b9fcd99be0ec74da21.jpg" },
        { id: "vios2",  name: "VIOS Headlight RH",        price: 6500, image: "https://i.pinimg.com/474x/40/c6/de/40c6de45115174b9fcd99be0ec74da21.jpg" },
        { id: "vios3",  name: "VIOS Taillight LH",        price: 5500, image: "https://i.pinimg.com/474x/40/c6/de/40c6de45115174b9fcd99be0ec74da21.jpg" },
        { id: "vios4",  name: "VIOS Taillight RH",        price: 5500, image: "https://i.pinimg.com/474x/40/c6/de/40c6de45115174b9fcd99be0ec74da21.jpg" },
        { id: "vios5",  name: "VIOS Foglight LH",         price: 3500, image: "https://i.pinimg.com/474x/40/c6/de/40c6de45115174b9fcd99be0ec74da21.jpg" },
        { id: "vios6",  name: "VIOS Foglight RH",         price: 3500, image: "https://i.pinimg.com/474x/40/c6/de/40c6de45115174b9fcd99be0ec74da21.jpg" },
        { id: "vios7",  name: "VIOS Foglight Cover LH",   price: 2500, image: "https://i.pinimg.com/474x/40/c6/de/40c6de45115174b9fcd99be0ec74da21.jpg" },
        { id: "vios8",  name: "VIOS Foglight Cover RH",   price: 2500, image: "https://i.pinimg.com/474x/40/c6/de/40c6de45115174b9fcd99be0ec74da21.jpg" },
        { id: "vios9",  name: "VIOS Bumper Shell Front",  price: 4500, image: "https://i.pinimg.com/474x/40/c6/de/40c6de45115174b9fcd99be0ec74da21.jpg" },
        { id: "vios10", name: "VIOS Bumper Shell Rear",   price: 4500, image: "https://i.pinimg.com/474x/40/c6/de/40c6de45115174b9fcd99be0ec74da21.jpg" },
        { id: "vios11", name: "VIOS Bumper Screen",       price: 3500, image: "https://i.pinimg.com/474x/40/c6/de/40c6de45115174b9fcd99be0ec74da21.jpg" },
        { id: "vios12", name: "VIOS Grill",               price: 4000, image: "https://i.pinimg.com/474x/40/c6/de/40c6de45115174b9fcd99be0ec74da21.jpg" },
        { id: "vios13", name: "VIOS Fender LH",           price: 3500, image: "https://i.pinimg.com/474x/40/c6/de/40c6de45115174b9fcd99be0ec74da21.jpg" },
        { id: "vios14", name: "VIOS Fender RH",           price: 3500, image: "https://i.pinimg.com/474x/40/c6/de/40c6de45115174b9fcd99be0ec74da21.jpg" },
        { id: "vios15", name: "VIOS Fender Liner",        price: 2500, image: "https://i.pinimg.com/474x/40/c6/de/40c6de45115174b9fcd99be0ec74da21.jpg" },
        { id: "vios16", name: "VIOS Hood",                price: 7000, image: "https://i.pinimg.com/474x/40/c6/de/40c6de45115174b9fcd99be0ec74da21.jpg" },
        { id: "vios17", name: "VIOS Door Shell LS Front", price: 5500, image: "https://i.pinimg.com/474x/40/c6/de/40c6de45115174b9fcd99be0ec74da21.jpg" },
        { id: "vios18", name: "VIOS Door Shell RS Front", price: 5500, image: "https://i.pinimg.com/474x/40/c6/de/40c6de45115174b9fcd99be0ec74da21.jpg" },
        { id: "vios19", name: "VIOS Door Shell LS Rear",  price: 5500, image: "https://i.pinimg.com/474x/40/c6/de/40c6de45115174b9fcd99be0ec74da21.jpg" },
        { id: "vios20", name: "VIOS Door Shell RS Rear",  price: 5500, image: "https://i.pinimg.com/474x/40/c6/de/40c6de45115174b9fcd99be0ec74da21.jpg" },
        { id: "vios21", name: "VIOS Backdoor",            price: 4500, image: "https://i.pinimg.com/474x/40/c6/de/40c6de45115174b9fcd99be0ec74da21.jpg" },
        { id: "vios22", name: "VIOS Windshield",          price: 3500, image: "https://i.pinimg.com/474x/40/c6/de/40c6de45115174b9fcd99be0ec74da21.jpg" }
    ],
    "Toyota Innova": [
        { id: "innova1",  name: "INNOVA Headlight LH",        price: 6500, image: "https://www.vectorkhazana.com/assets/images/products/Toyota_innova_logo,.jpg" },
        { id: "innova2",  name: "INNOVA Headlight RH",        price: 6500, image: "https://www.vectorkhazana.com/assets/images/products/Toyota_innova_logo,.jpg" },
        { id: "innova3",  name: "INNOVA Taillight LH",        price: 5500, image: "https://www.vectorkhazana.com/assets/images/products/Toyota_innova_logo,.jpg" },
        { id: "innova4",  name: "INNOVA Taillight RH",        price: 5500, image: "https://www.vectorkhazana.com/assets/images/products/Toyota_innova_logo,.jpg" },
        { id: "innova5",  name: "INNOVA Foglight LH",         price: 3500, image: "https://www.vectorkhazana.com/assets/images/products/Toyota_innova_logo,.jpg" },
        { id: "innova6",  name: "INNOVA Foglight RH",         price: 3500, image: "https://www.vectorkhazana.com/assets/images/products/Toyota_innova_logo,.jpg" },
        { id: "innova7",  name: "INNOVA Foglight Cover LH",   price: 2500, image: "https://www.vectorkhazana.com/assets/images/products/Toyota_innova_logo,.jpg" },
        { id: "innova8",  name: "INNOVA Foglight Cover RH",   price: 2500, image: "https://www.vectorkhazana.com/assets/images/products/Toyota_innova_logo,.jpg" },
        { id: "innova9",  name: "INNOVA Bumper Shell Front",  price: 4500, image: "https://www.vectorkhazana.com/assets/images/products/Toyota_innova_logo,.jpg" },
        { id: "innova10", name: "INNOVA Bumper Shell Rear",   price: 4500, image: "https://www.vectorkhazana.com/assets/images/products/Toyota_innova_logo,.jpg" },
        { id: "innova11", name: "INNOVA Bumper Screen",       price: 3500, image: "https://www.vectorkhazana.com/assets/images/products/Toyota_innova_logo,.jpg" },
        { id: "innova12", name: "INNOVA Grill",               price: 4000, image: "https://www.vectorkhazana.com/assets/images/products/Toyota_innova_logo,.jpg" },
        { id: "innova13", name: "INNOVA Fender LH",           price: 3500, image: "https://www.vectorkhazana.com/assets/images/products/Toyota_innova_logo,.jpg" },
        { id: "innova14", name: "INNOVA Fender RH",           price: 3500, image: "https://www.vectorkhazana.com/assets/images/products/Toyota_innova_logo,.jpg" },
        { id: "innova15", name: "INNOVA Fender Liner",        price: 2500, image: "https://www.vectorkhazana.com/assets/images/products/Toyota_innova_logo,.jpg" },
        { id: "innova16", name: "INNOVA Hood",                price: 7000, image: "https://www.vectorkhazana.com/assets/images/products/Toyota_innova_logo,.jpg" },
        { id: "innova17", name: "INNOVA Door Shell LS Front", price: 5500, image: "https://www.vectorkhazana.com/assets/images/products/Toyota_innova_logo,.jpg" },
        { id: "innova18", name: "INNOVA Door Shell RS Front", price: 5500, image: "https://www.vectorkhazana.com/assets/images/products/Toyota_innova_logo,.jpg" },
        { id: "innova19", name: "INNOVA Door Shell LS Rear",  price: 5500, image: "https://www.vectorkhazana.com/assets/images/products/Toyota_innova_logo,.jpg" },
        { id: "innova20", name: "INNOVA Door Shell RS Rear",  price: 5500, image: "https://www.vectorkhazana.com/assets/images/products/Toyota_innova_logo,.jpg" },
        { id: "innova21", name: "INNOVA Backdoor",            price: 4500, image: "https://www.vectorkhazana.com/assets/images/products/Toyota_innova_logo,.jpg" },
        { id: "innova22", name: "INNOVA Windshield",          price: 3500, image: "https://www.vectorkhazana.com/assets/images/products/Toyota_innova_logo,.jpg" }
    ],
    "Toyota Fortuner": [
        { id: "fortuner1",  name: "FORTUNER Headlight LH",        price: 6500, image: "https://logoeps.com/wp-content/uploads/2012/12/toyota-fortuner-logo-vector.png" },
        { id: "fortuner2",  name: "FORTUNER Headlight RH",        price: 6500, image: "https://logoeps.com/wp-content/uploads/2012/12/toyota-fortuner-logo-vector.png" },
        { id: "fortuner3",  name: "FORTUNER Taillight LH",        price: 5500, image: "https://logoeps.com/wp-content/uploads/2012/12/toyota-fortuner-logo-vector.png" },
        { id: "fortuner4",  name: "FORTUNER Taillight RH",        price: 5500, image: "https://logoeps.com/wp-content/uploads/2012/12/toyota-fortuner-logo-vector.png" },
        { id: "fortuner5",  name: "FORTUNER Foglight LH",         price: 3500, image: "https://logoeps.com/wp-content/uploads/2012/12/toyota-fortuner-logo-vector.png" },
        { id: "fortuner6",  name: "FORTUNER Foglight RH",         price: 3500, image: "https://logoeps.com/wp-content/uploads/2012/12/toyota-fortuner-logo-vector.png" },
        { id: "fortuner7",  name: "FORTUNER Foglight Cover LH",   price: 2500, image: "https://logoeps.com/wp-content/uploads/2012/12/toyota-fortuner-logo-vector.png" },
        { id: "fortuner8",  name: "FORTUNER Foglight Cover RH",   price: 2500, image: "https://logoeps.com/wp-content/uploads/2012/12/toyota-fortuner-logo-vector.png" },
        { id: "fortuner9",  name: "FORTUNER Bumper Shell Front",  price: 4500, image: "https://logoeps.com/wp-content/uploads/2012/12/toyota-fortuner-logo-vector.png" },
        { id: "fortuner10", name: "FORTUNER Bumper Shell Rear",   price: 4500, image: "https://logoeps.com/wp-content/uploads/2012/12/toyota-fortuner-logo-vector.png" },
        { id: "fortuner11", name: "FORTUNER Bumper Screen",       price: 3500, image: "https://logoeps.com/wp-content/uploads/2012/12/toyota-fortuner-logo-vector.png" },
        { id: "fortuner12", name: "FORTUNER Grill",               price: 4000, image: "https://logoeps.com/wp-content/uploads/2012/12/toyota-fortuner-logo-vector.png" },
        { id: "fortuner13", name: "FORTUNER Fender LH",           price: 3500, image: "https://logoeps.com/wp-content/uploads/2012/12/toyota-fortuner-logo-vector.png" },
        { id: "fortuner14", name: "FORTUNER Fender RH",           price: 3500, image: "https://logoeps.com/wp-content/uploads/2012/12/toyota-fortuner-logo-vector.png" },
        { id: "fortuner15", name: "FORTUNER Fender Liner",        price: 2500, image: "https://logoeps.com/wp-content/uploads/2012/12/toyota-fortuner-logo-vector.png" },
        { id: "fortuner16", name: "FORTUNER Hood",                price: 7000, image: "https://logoeps.com/wp-content/uploads/2012/12/toyota-fortuner-logo-vector.png" },
        { id: "fortuner17", name: "FORTUNER Door Shell LS Front", price: 5500, image: "https://logoeps.com/wp-content/uploads/2012/12/toyota-fortuner-logo-vector.png" },
        { id: "fortuner18", name: "FORTUNER Door Shell RS Front", price: 5500, image: "https://logoeps.com/wp-content/uploads/2012/12/toyota-fortuner-logo-vector.png" },
        { id: "fortuner19", name: "FORTUNER Door Shell LS Rear",  price: 5500, image: "https://logoeps.com/wp-content/uploads/2012/12/toyota-fortuner-logo-vector.png" },
        { id: "fortuner20", name: "FORTUNER Door Shell RS Rear",  price: 5500, image: "https://logoeps.com/wp-content/uploads/2012/12/toyota-fortuner-logo-vector.png" },
        { id: "fortuner21", name: "FORTUNER Backdoor",            price: 4500, image: "https://logoeps.com/wp-content/uploads/2012/12/toyota-fortuner-logo-vector.png" },
        { id: "fortuner22", name: "FORTUNER Windshield",          price: 3500, image: "https://logoeps.com/wp-content/uploads/2012/12/toyota-fortuner-logo-vector.png" }
    ],
    "Toyota Hilux": [
        { id: "hilux1",  name: "HILUX Headlight LH",        price: 6500, image: "https://i.pinimg.com/474x/89/22/ab/8922ab80bf240d1ccb88b439d34ea8b0.jpg" },
        { id: "hilux2",  name: "HILUX Headlight RH",        price: 6500, image: "https://i.pinimg.com/474x/89/22/ab/8922ab80bf240d1ccb88b439d34ea8b0.jpg" },
        { id: "hilux3",  name: "HILUX Taillight LH",        price: 5500, image: "https://i.pinimg.com/474x/89/22/ab/8922ab80bf240d1ccb88b439d34ea8b0.jpg" },
        { id: "hilux4",  name: "HILUX Taillight RH",        price: 5500, image: "https://i.pinimg.com/474x/89/22/ab/8922ab80bf240d1ccb88b439d34ea8b0.jpg" },
        { id: "hilux5",  name: "HILUX Foglight LH",         price: 3500, image: "https://i.pinimg.com/474x/89/22/ab/8922ab80bf240d1ccb88b439d34ea8b0.jpg" },
        { id: "hilux6",  name: "HILUX Foglight RH",         price: 3500, image: "https://i.pinimg.com/474x/89/22/ab/8922ab80bf240d1ccb88b439d34ea8b0.jpg" },
        { id: "hilux7",  name: "HILUX Foglight Cover LH",   price: 2500, image: "https://i.pinimg.com/474x/89/22/ab/8922ab80bf240d1ccb88b439d34ea8b0.jpg" },
        { id: "hilux8",  name: "HILUX Foglight Cover RH",   price: 2500, image: "https://i.pinimg.com/474x/89/22/ab/8922ab80bf240d1ccb88b439d34ea8b0.jpg" },
        { id: "hilux9",  name: "HILUX Bumper Shell Front",  price: 4500, image: "https://i.pinimg.com/474x/89/22/ab/8922ab80bf240d1ccb88b439d34ea8b0.jpg" },
        { id: "hilux10", name: "HILUX Bumper Shell Rear",   price: 4500, image: "https://i.pinimg.com/474x/89/22/ab/8922ab80bf240d1ccb88b439d34ea8b0.jpg" },
        { id: "hilux11", name: "HILUX Bumper Screen",       price: 3500, image: "https://i.pinimg.com/474x/89/22/ab/8922ab80bf240d1ccb88b439d34ea8b0.jpg" },
        { id: "hilux12", name: "HILUX Grill",               price: 4000, image: "https://i.pinimg.com/474x/89/22/ab/8922ab80bf240d1ccb88b439d34ea8b0.jpg" },
        { id: "hilux13", name: "HILUX Fender LH",           price: 3500, image: "https://i.pinimg.com/474x/89/22/ab/8922ab80bf240d1ccb88b439d34ea8b0.jpg" },
        { id: "hilux14", name: "HILUX Fender RH",           price: 3500, image: "https://i.pinimg.com/474x/89/22/ab/8922ab80bf240d1ccb88b439d34ea8b0.jpg" },
        { id: "hilux15", name: "HILUX Fender Liner",        price: 2500, image: "https://i.pinimg.com/474x/89/22/ab/8922ab80bf240d1ccb88b439d34ea8b0.jpg" },
        { id: "hilux16", name: "HILUX Hood",                price: 7000, image: "https://i.pinimg.com/474x/89/22/ab/8922ab80bf240d1ccb88b439d34ea8b0.jpg" },
        { id: "hilux17", name: "HILUX Door Shell LS Front", price: 5500, image: "https://i.pinimg.com/474x/89/22/ab/8922ab80bf240d1ccb88b439d34ea8b0.jpg" },
        { id: "hilux18", name: "HILUX Door Shell RS Front", price: 5500, image: "https://i.pinimg.com/474x/89/22/ab/8922ab80bf240d1ccb88b439d34ea8b0.jpg" },
        { id: "hilux19", name: "HILUX Door Shell LS Rear",  price: 5500, image: "https://i.pinimg.com/474x/89/22/ab/8922ab80bf240d1ccb88b439d34ea8b0.jpg" },
        { id: "hilux20", name: "HILUX Door Shell RS Rear",  price: 5500, image: "https://i.pinimg.com/474x/89/22/ab/8922ab80bf240d1ccb88b439d34ea8b0.jpg" },
        { id: "hilux21", name: "HILUX Backdoor",            price: 4500, image: "https://i.pinimg.com/474x/89/22/ab/8922ab80bf240d1ccb88b439d34ea8b0.jpg" },
        { id: "hilux22", name: "HILUX Windshield",          price: 3500, image: "https://i.pinimg.com/474x/89/22/ab/8922ab80bf240d1ccb88b439d34ea8b0.jpg" }
    ],
    "Toyota Wigo": [
        { id: "wigo1",  name: "WIGO Headlight LH",        price: 6500, image: "https://toyotalucena.com/storage/app/uploads/public/60b/f4a/794/60bf4a7940b9c845473740.png" },
        { id: "wigo2",  name: "WIGO Headlight RH",        price: 6500, image: "https://toyotalucena.com/storage/app/uploads/public/60b/f4a/794/60bf4a7940b9c845473740.png" },
        { id: "wigo3",  name: "WIGO Taillight LH",        price: 5500, image: "https://toyotalucena.com/storage/app/uploads/public/60b/f4a/794/60bf4a7940b9c845473740.png" },
        { id: "wigo4",  name: "WIGO Taillight RH",        price: 5500, image: "https://toyotalucena.com/storage/app/uploads/public/60b/f4a/794/60bf4a7940b9c845473740.png" },
        { id: "wigo5",  name: "WIGO Foglight LH",         price: 3500, image: "https://toyotalucena.com/storage/app/uploads/public/60b/f4a/794/60bf4a7940b9c845473740.png" },
        { id: "wigo6",  name: "WIGO Foglight RH",         price: 3500, image: "https://toyotalucena.com/storage/app/uploads/public/60b/f4a/794/60bf4a7940b9c845473740.png" },
        { id: "wigo7",  name: "WIGO Foglight Cover LH",   price: 2500, image: "https://toyotalucena.com/storage/app/uploads/public/60b/f4a/794/60bf4a7940b9c845473740.png" },
        { id: "wigo8",  name: "WIGO Foglight Cover RH",   price: 2500, image: "https://toyotalucena.com/storage/app/uploads/public/60b/f4a/794/60bf4a7940b9c845473740.png" },
        { id: "wigo9",  name: "WIGO Bumper Shell Front",  price: 4500, image: "https://toyotalucena.com/storage/app/uploads/public/60b/f4a/794/60bf4a7940b9c845473740.png" },
        { id: "wigo10", name: "WIGO Bumper Shell Rear",   price: 4500, image: "https://toyotalucena.com/storage/app/uploads/public/60b/f4a/794/60bf4a7940b9c845473740.png" },
        { id: "wigo11", name: "WIGO Bumper Screen",       price: 3500, image: "https://toyotalucena.com/storage/app/uploads/public/60b/f4a/794/60bf4a7940b9c845473740.png" },
        { id: "wigo12", name: "WIGO Grill",               price: 4000, image: "https://toyotalucena.com/storage/app/uploads/public/60b/f4a/794/60bf4a7940b9c845473740.png" },
        { id: "wigo13", name: "WIGO Fender LH",           price: 3500, image: "https://toyotalucena.com/storage/app/uploads/public/60b/f4a/794/60bf4a7940b9c845473740.png" },
        { id: "wigo14", name: "WIGO Fender RH",           price: 3500, image: "https://toyotalucena.com/storage/app/uploads/public/60b/f4a/794/60bf4a7940b9c845473740.png" },
        { id: "wigo15", name: "WIGO Fender Liner",        price: 2500, image: "https://toyotalucena.com/storage/app/uploads/public/60b/f4a/794/60bf4a7940b9c845473740.png" },
        { id: "wigo16", name: "WIGO Hood",                price: 7000, image: "https://toyotalucena.com/storage/app/uploads/public/60b/f4a/794/60bf4a7940b9c845473740.png" },
        { id: "wigo17", name: "WIGO Door Shell LS Front", price: 5500, image: "https://toyotalucena.com/storage/app/uploads/public/60b/f4a/794/60bf4a7940b9c845473740.png" },
        { id: "wigo18", name: "WIGO Door Shell RS Front", price: 5500, image: "https://toyotalucena.com/storage/app/uploads/public/60b/f4a/794/60bf4a7940b9c845473740.png" },
        { id: "wigo19", name: "WIGO Door Shell LS Rear",  price: 5500, image: "https://toyotalucena.com/storage/app/uploads/public/60b/f4a/794/60bf4a7940b9c845473740.png" },
        { id: "wigo20", name: "WIGO Door Shell RS Rear",  price: 5500, image: "https://toyotalucena.com/storage/app/uploads/public/60b/f4a/794/60bf4a7940b9c845473740.png" },
        { id: "wigo21", name: "WIGO Backdoor",            price: 4500, image: "https://toyotalucena.com/storage/app/uploads/public/60b/f4a/794/60bf4a7940b9c845473740.png" },
        { id: "wigo22", name: "WIGO Windshield",          price: 3500, image: "https://toyotalucena.com/storage/app/uploads/public/60b/f4a/794/60bf4a7940b9c845473740.png" }
    ],

    // ── Hyundai ──────────────────────────────────────────────
    "Hyundai Elantra": [
        { id: "elantra1",  name: "ELANTRA Headlight LH",        price: 6500, image: "https://cdn.worldvectorlogo.com/logos/elantra-1.svg" },
        { id: "elantra2",  name: "ELANTRA Headlight RH",        price: 6500, image: "https://cdn.worldvectorlogo.com/logos/elantra-1.svg" },
        { id: "elantra3",  name: "ELANTRA Taillight LH",        price: 5500, image: "https://cdn.worldvectorlogo.com/logos/elantra-1.svg" },
        { id: "elantra4",  name: "ELANTRA Taillight RH",        price: 5500, image: "https://cdn.worldvectorlogo.com/logos/elantra-1.svg" },
        { id: "elantra5",  name: "ELANTRA Foglight LH",         price: 3500, image: "https://cdn.worldvectorlogo.com/logos/elantra-1.svg" },
        { id: "elantra6",  name: "ELANTRA Foglight RH",         price: 3500, image: "https://cdn.worldvectorlogo.com/logos/elantra-1.svg" },
        { id: "elantra7",  name: "ELANTRA Foglight Cover LH",   price: 2500, image: "https://cdn.worldvectorlogo.com/logos/elantra-1.svg" },
        { id: "elantra8",  name: "ELANTRA Foglight Cover RH",   price: 2500, image: "https://cdn.worldvectorlogo.com/logos/elantra-1.svg" },
        { id: "elantra9",  name: "ELANTRA Bumper Shell Front",  price: 4500, image: "https://cdn.worldvectorlogo.com/logos/elantra-1.svg" },
        { id: "elantra10", name: "ELANTRA Bumper Shell Rear",   price: 4500, image: "https://cdn.worldvectorlogo.com/logos/elantra-1.svg" },
        { id: "elantra11", name: "ELANTRA Bumper Screen",       price: 3500, image: "https://cdn.worldvectorlogo.com/logos/elantra-1.svg" },
        { id: "elantra12", name: "ELANTRA Grill",               price: 4000, image: "https://cdn.worldvectorlogo.com/logos/elantra-1.svg" },
        { id: "elantra13", name: "ELANTRA Fender LH",           price: 3500, image: "https://cdn.worldvectorlogo.com/logos/elantra-1.svg" },
        { id: "elantra14", name: "ELANTRA Fender RH",           price: 3500, image: "https://cdn.worldvectorlogo.com/logos/elantra-1.svg" },
        { id: "elantra15", name: "ELANTRA Fender Liner",        price: 2500, image: "https://cdn.worldvectorlogo.com/logos/elantra-1.svg" },
        { id: "elantra16", name: "ELANTRA Hood",                price: 7000, image: "https://cdn.worldvectorlogo.com/logos/elantra-1.svg" },
        { id: "elantra17", name: "ELANTRA Door Shell LS Front", price: 5500, image: "https://cdn.worldvectorlogo.com/logos/elantra-1.svg" },
        { id: "elantra18", name: "ELANTRA Door Shell RS Front", price: 5500, image: "https://cdn.worldvectorlogo.com/logos/elantra-1.svg" },
        { id: "elantra19", name: "ELANTRA Door Shell LS Rear",  price: 5500, image: "https://cdn.worldvectorlogo.com/logos/elantra-1.svg" },
        { id: "elantra20", name: "ELANTRA Door Shell RS Rear",  price: 5500, image: "https://cdn.worldvectorlogo.com/logos/elantra-1.svg" },
        { id: "elantra21", name: "ELANTRA Backdoor",            price: 4500, image: "https://cdn.worldvectorlogo.com/logos/elantra-1.svg" },
        { id: "elantra22", name: "ELANTRA Windshield",          price: 3500, image: "https://cdn.worldvectorlogo.com/logos/elantra-1.svg" }
    ],
    "Hyundai Stargazer": [
        { id: "stargazer1",  name: "STARGAZER Headlight LH",        price: 6500, image: "https://halohyundaijakarta.com/assets/img/logo/hyundai-stargazer.png" },
        { id: "stargazer2",  name: "STARGAZER Headlight RH",        price: 6500, image: "https://halohyundaijakarta.com/assets/img/logo/hyundai-stargazer.png" },
        { id: "stargazer3",  name: "STARGAZER Taillight LH",        price: 5500, image: "https://halohyundaijakarta.com/assets/img/logo/hyundai-stargazer.png" },
        { id: "stargazer4",  name: "STARGAZER Taillight RH",        price: 5500, image: "https://halohyundaijakarta.com/assets/img/logo/hyundai-stargazer.png" },
        { id: "stargazer5",  name: "STARGAZER Foglight LH",         price: 3500, image: "https://halohyundaijakarta.com/assets/img/logo/hyundai-stargazer.png" },
        { id: "stargazer6",  name: "STARGAZER Foglight RH",         price: 3500, image: "https://halohyundaijakarta.com/assets/img/logo/hyundai-stargazer.png" },
        { id: "stargazer7",  name: "STARGAZER Foglight Cover LH",   price: 2500, image: "https://halohyundaijakarta.com/assets/img/logo/hyundai-stargazer.png" },
        { id: "stargazer8",  name: "STARGAZER Foglight Cover RH",   price: 2500, image: "https://halohyundaijakarta.com/assets/img/logo/hyundai-stargazer.png" },
        { id: "stargazer9",  name: "STARGAZER Bumper Shell Front",  price: 4500, image: "https://halohyundaijakarta.com/assets/img/logo/hyundai-stargazer.png" },
        { id: "stargazer10", name: "STARGAZER Bumper Shell Rear",   price: 4500, image: "https://halohyundaijakarta.com/assets/img/logo/hyundai-stargazer.png" },
        { id: "stargazer11", name: "STARGAZER Bumper Screen",       price: 3500, image: "https://halohyundaijakarta.com/assets/img/logo/hyundai-stargazer.png" },
        { id: "stargazer12", name: "STARGAZER Grill",               price: 4000, image: "https://halohyundaijakarta.com/assets/img/logo/hyundai-stargazer.png" },
        { id: "stargazer13", name: "STARGAZER Fender LH",           price: 3500, image: "https://halohyundaijakarta.com/assets/img/logo/hyundai-stargazer.png" },
        { id: "stargazer14", name: "STARGAZER Fender RH",           price: 3500, image: "https://halohyundaijakarta.com/assets/img/logo/hyundai-stargazer.png" },
        { id: "stargazer15", name: "STARGAZER Fender Liner",        price: 2500, image: "https://halohyundaijakarta.com/assets/img/logo/hyundai-stargazer.png" },
        { id: "stargazer16", name: "STARGAZER Hood",                price: 7000, image: "https://halohyundaijakarta.com/assets/img/logo/hyundai-stargazer.png" },
        { id: "stargazer17", name: "STARGAZER Door Shell LS Front", price: 5500, image: "https://halohyundaijakarta.com/assets/img/logo/hyundai-stargazer.png" },
        { id: "stargazer18", name: "STARGAZER Door Shell RS Front", price: 5500, image: "https://halohyundaijakarta.com/assets/img/logo/hyundai-stargazer.png" },
        { id: "stargazer19", name: "STARGAZER Door Shell LS Rear",  price: 5500, image: "https://halohyundaijakarta.com/assets/img/logo/hyundai-stargazer.png" },
        { id: "stargazer20", name: "STARGAZER Door Shell RS Rear",  price: 5500, image: "https://halohyundaijakarta.com/assets/img/logo/hyundai-stargazer.png" },
        { id: "stargazer21", name: "STARGAZER Backdoor",            price: 4500, image: "https://halohyundaijakarta.com/assets/img/logo/hyundai-stargazer.png" },
        { id: "stargazer22", name: "STARGAZER Windshield",          price: 3500, image: "https://halohyundaijakarta.com/assets/img/logo/hyundai-stargazer.png" }
    ],
    "Hyundai Eon": [
        { id: "eon1",  name: "EON Headlight LH",        price: 6500, image: "https://d1yjjnpx0p53s8.cloudfront.net/styles/logo-thumbnail/s3/092013/untitled-1_35.png?itok=u7L9laLs" },
        { id: "eon2",  name: "EON Headlight RH",        price: 6500, image: "https://d1yjjnpx0p53s8.cloudfront.net/styles/logo-thumbnail/s3/092013/untitled-1_35.png?itok=u7L9laLs" },
        { id: "eon3",  name: "EON Taillight LH",        price: 5500, image: "https://d1yjjnpx0p53s8.cloudfront.net/styles/logo-thumbnail/s3/092013/untitled-1_35.png?itok=u7L9laLs" },
        { id: "eon4",  name: "EON Taillight RH",        price: 5500, image: "https://d1yjjnpx0p53s8.cloudfront.net/styles/logo-thumbnail/s3/092013/untitled-1_35.png?itok=u7L9laLs" },
        { id: "eon5",  name: "EON Foglight LH",         price: 3500, image: "https://d1yjjnpx0p53s8.cloudfront.net/styles/logo-thumbnail/s3/092013/untitled-1_35.png?itok=u7L9laLs" },
        { id: "eon6",  name: "EON Foglight RH",         price: 3500, image: "https://d1yjjnpx0p53s8.cloudfront.net/styles/logo-thumbnail/s3/092013/untitled-1_35.png?itok=u7L9laLs" },
        { id: "eon7",  name: "EON Foglight Cover LH",   price: 2500, image: "https://d1yjjnpx0p53s8.cloudfront.net/styles/logo-thumbnail/s3/092013/untitled-1_35.png?itok=u7L9laLs" },
        { id: "eon8",  name: "EON Foglight Cover RH",   price: 2500, image: "https://d1yjjnpx0p53s8.cloudfront.net/styles/logo-thumbnail/s3/092013/untitled-1_35.png?itok=u7L9laLs" },
        { id: "eon9",  name: "EON Bumper Shell Front",  price: 4500, image: "https://d1yjjnpx0p53s8.cloudfront.net/styles/logo-thumbnail/s3/092013/untitled-1_35.png?itok=u7L9laLs" },
        { id: "eon10", name: "EON Bumper Shell Rear",   price: 4500, image: "https://d1yjjnpx0p53s8.cloudfront.net/styles/logo-thumbnail/s3/092013/untitled-1_35.png?itok=u7L9laLs" },
        { id: "eon11", name: "EON Bumper Screen",       price: 3500, image: "https://d1yjjnpx0p53s8.cloudfront.net/styles/logo-thumbnail/s3/092013/untitled-1_35.png?itok=u7L9laLs" },
        { id: "eon12", name: "EON Grill",               price: 4000, image: "https://d1yjjnpx0p53s8.cloudfront.net/styles/logo-thumbnail/s3/092013/untitled-1_35.png?itok=u7L9laLs" },
        { id: "eon13", name: "EON Fender LH",           price: 3500, image: "https://d1yjjnpx0p53s8.cloudfront.net/styles/logo-thumbnail/s3/092013/untitled-1_35.png?itok=u7L9laLs" },
        { id: "eon14", name: "EON Fender RH",           price: 3500, image: "https://d1yjjnpx0p53s8.cloudfront.net/styles/logo-thumbnail/s3/092013/untitled-1_35.png?itok=u7L9laLs" },
        { id: "eon15", name: "EON Fender Liner",        price: 2500, image: "https://d1yjjnpx0p53s8.cloudfront.net/styles/logo-thumbnail/s3/092013/untitled-1_35.png?itok=u7L9laLs" },
        { id: "eon16", name: "EON Hood",                price: 7000, image: "https://d1yjjnpx0p53s8.cloudfront.net/styles/logo-thumbnail/s3/092013/untitled-1_35.png?itok=u7L9laLs" },
        { id: "eon17", name: "EON Door Shell LS Front", price: 5500, image: "https://d1yjjnpx0p53s8.cloudfront.net/styles/logo-thumbnail/s3/092013/untitled-1_35.png?itok=u7L9laLs" },
        { id: "eon18", name: "EON Door Shell RS Front", price: 5500, image: "https://d1yjjnpx0p53s8.cloudfront.net/styles/logo-thumbnail/s3/092013/untitled-1_35.png?itok=u7L9laLs" },
        { id: "eon19", name: "EON Door Shell LS Rear",  price: 5500, image: "https://d1yjjnpx0p53s8.cloudfront.net/styles/logo-thumbnail/s3/092013/untitled-1_35.png?itok=u7L9laLs" },
        { id: "eon20", name: "EON Door Shell RS Rear",  price: 5500, image: "https://d1yjjnpx0p53s8.cloudfront.net/styles/logo-thumbnail/s3/092013/untitled-1_35.png?itok=u7L9laLs" },
        { id: "eon21", name: "EON Backdoor",            price: 4500, image: "https://d1yjjnpx0p53s8.cloudfront.net/styles/logo-thumbnail/s3/092013/untitled-1_35.png?itok=u7L9laLs" },
        { id: "eon22", name: "EON Windshield",          price: 3500, image: "https://d1yjjnpx0p53s8.cloudfront.net/styles/logo-thumbnail/s3/092013/untitled-1_35.png?itok=u7L9laLs" }
    ],

    // ── Ford ─────────────────────────────────────────────────
    "Ford Everest": [
        { id: "everest1",  name: "EVEREST Headlight LH",        price: 6500, image: "https://seeklogo.com/images/F/ford-everest-logo-201C12BD56-seeklogo.com.png" },
        { id: "everest2",  name: "EVEREST Headlight RH",        price: 6500, image: "https://seeklogo.com/images/F/ford-everest-logo-201C12BD56-seeklogo.com.png" },
        { id: "everest3",  name: "EVEREST Taillight LH",        price: 5500, image: "https://seeklogo.com/images/F/ford-everest-logo-201C12BD56-seeklogo.com.png" },
        { id: "everest4",  name: "EVEREST Taillight RH",        price: 5500, image: "https://seeklogo.com/images/F/ford-everest-logo-201C12BD56-seeklogo.com.png" },
        { id: "everest5",  name: "EVEREST Foglight LH",         price: 3500, image: "https://seeklogo.com/images/F/ford-everest-logo-201C12BD56-seeklogo.com.png" },
        { id: "everest6",  name: "EVEREST Foglight RH",         price: 3500, image: "https://seeklogo.com/images/F/ford-everest-logo-201C12BD56-seeklogo.com.png" },
        { id: "everest7",  name: "EVEREST Foglight Cover LH",   price: 2500, image: "https://seeklogo.com/images/F/ford-everest-logo-201C12BD56-seeklogo.com.png" },
        { id: "everest8",  name: "EVEREST Foglight Cover RH",   price: 2500, image: "https://seeklogo.com/images/F/ford-everest-logo-201C12BD56-seeklogo.com.png" },
        { id: "everest9",  name: "EVEREST Bumper Shell Front",  price: 4500, image: "https://seeklogo.com/images/F/ford-everest-logo-201C12BD56-seeklogo.com.png" },
        { id: "everest10", name: "EVEREST Bumper Shell Rear",   price: 4500, image: "https://seeklogo.com/images/F/ford-everest-logo-201C12BD56-seeklogo.com.png" },
        { id: "everest11", name: "EVEREST Bumper Screen",       price: 3500, image: "https://seeklogo.com/images/F/ford-everest-logo-201C12BD56-seeklogo.com.png" },
        { id: "everest12", name: "EVEREST Grill",               price: 4000, image: "https://seeklogo.com/images/F/ford-everest-logo-201C12BD56-seeklogo.com.png" },
        { id: "everest13", name: "EVEREST Fender LH",           price: 3500, image: "https://seeklogo.com/images/F/ford-everest-logo-201C12BD56-seeklogo.com.png" },
        { id: "everest14", name: "EVEREST Fender RH",           price: 3500, image: "https://seeklogo.com/images/F/ford-everest-logo-201C12BD56-seeklogo.com.png" },
        { id: "everest15", name: "EVEREST Fender Liner",        price: 2500, image: "https://seeklogo.com/images/F/ford-everest-logo-201C12BD56-seeklogo.com.png" },
        { id: "everest16", name: "EVEREST Hood",                price: 7000, image: "https://seeklogo.com/images/F/ford-everest-logo-201C12BD56-seeklogo.com.png" },
        { id: "everest17", name: "EVEREST Door Shell LS Front", price: 5500, image: "https://seeklogo.com/images/F/ford-everest-logo-201C12BD56-seeklogo.com.png" },
        { id: "everest18", name: "EVEREST Door Shell RS Front", price: 5500, image: "https://seeklogo.com/images/F/ford-everest-logo-201C12BD56-seeklogo.com.png" },
        { id: "everest19", name: "EVEREST Door Shell LS Rear",  price: 5500, image: "https://seeklogo.com/images/F/ford-everest-logo-201C12BD56-seeklogo.com.png" },
        { id: "everest20", name: "EVEREST Door Shell RS Rear",  price: 5500, image: "https://seeklogo.com/images/F/ford-everest-logo-201C12BD56-seeklogo.com.png" },
        { id: "everest21", name: "EVEREST Backdoor",            price: 4500, image: "https://seeklogo.com/images/F/ford-everest-logo-201C12BD56-seeklogo.com.png" },
        { id: "everest22", name: "EVEREST Windshield",          price: 3500, image: "https://seeklogo.com/images/F/ford-everest-logo-201C12BD56-seeklogo.com.png" }
    ],
    "Ford Ranger": [
        { id: "ranger1",  name: "RANGER Headlight LH",        price: 6500, image: "https://cdn.freebiesupply.com/logos/thumbs/2x/ford-ranger-xlt-logo.png" },
        { id: "ranger2",  name: "RANGER Headlight RH",        price: 6500, image: "https://cdn.freebiesupply.com/logos/thumbs/2x/ford-ranger-xlt-logo.png" },
        { id: "ranger3",  name: "RANGER Taillight LH",        price: 5500, image: "https://cdn.freebiesupply.com/logos/thumbs/2x/ford-ranger-xlt-logo.png" },
        { id: "ranger4",  name: "RANGER Taillight RH",        price: 5500, image: "https://cdn.freebiesupply.com/logos/thumbs/2x/ford-ranger-xlt-logo.png" },
        { id: "ranger5",  name: "RANGER Foglight LH",         price: 3500, image: "https://cdn.freebiesupply.com/logos/thumbs/2x/ford-ranger-xlt-logo.png" },
        { id: "ranger6",  name: "RANGER Foglight RH",         price: 3500, image: "https://cdn.freebiesupply.com/logos/thumbs/2x/ford-ranger-xlt-logo.png" },
        { id: "ranger7",  name: "RANGER Foglight Cover LH",   price: 2500, image: "https://cdn.freebiesupply.com/logos/thumbs/2x/ford-ranger-xlt-logo.png" },
        { id: "ranger8",  name: "RANGER Foglight Cover RH",   price: 2500, image: "https://cdn.freebiesupply.com/logos/thumbs/2x/ford-ranger-xlt-logo.png" },
        { id: "ranger9",  name: "RANGER Bumper Shell Front",  price: 4500, image: "https://cdn.freebiesupply.com/logos/thumbs/2x/ford-ranger-xlt-logo.png" },
        { id: "ranger10", name: "RANGER Bumper Shell Rear",   price: 4500, image: "https://cdn.freebiesupply.com/logos/thumbs/2x/ford-ranger-xlt-logo.png" },
        { id: "ranger11", name: "RANGER Bumper Screen",       price: 3500, image: "https://cdn.freebiesupply.com/logos/thumbs/2x/ford-ranger-xlt-logo.png" },
        { id: "ranger12", name: "RANGER Grill",               price: 4000, image: "https://cdn.freebiesupply.com/logos/thumbs/2x/ford-ranger-xlt-logo.png" },
        { id: "ranger13", name: "RANGER Fender LH",           price: 3500, image: "https://cdn.freebiesupply.com/logos/thumbs/2x/ford-ranger-xlt-logo.png" },
        { id: "ranger14", name: "RANGER Fender RH",           price: 3500, image: "https://cdn.freebiesupply.com/logos/thumbs/2x/ford-ranger-xlt-logo.png" },
        { id: "ranger15", name: "RANGER Fender Liner",        price: 2500, image: "https://cdn.freebiesupply.com/logos/thumbs/2x/ford-ranger-xlt-logo.png" },
        { id: "ranger16", name: "RANGER Hood",                price: 7000, image: "https://cdn.freebiesupply.com/logos/thumbs/2x/ford-ranger-xlt-logo.png" },
        { id: "ranger17", name: "RANGER Door Shell LS Front", price: 5500, image: "https://cdn.freebiesupply.com/logos/thumbs/2x/ford-ranger-xlt-logo.png" },
        { id: "ranger18", name: "RANGER Door Shell RS Front", price: 5500, image: "https://cdn.freebiesupply.com/logos/thumbs/2x/ford-ranger-xlt-logo.png" },
        { id: "ranger19", name: "RANGER Door Shell LS Rear",  price: 5500, image: "https://cdn.freebiesupply.com/logos/thumbs/2x/ford-ranger-xlt-logo.png" },
        { id: "ranger20", name: "RANGER Door Shell RS Rear",  price: 5500, image: "https://cdn.freebiesupply.com/logos/thumbs/2x/ford-ranger-xlt-logo.png" },
        { id: "ranger21", name: "RANGER Backdoor",            price: 4500, image: "https://cdn.freebiesupply.com/logos/thumbs/2x/ford-ranger-xlt-logo.png" },
        { id: "ranger22", name: "RANGER Windshield",          price: 3500, image: "https://cdn.freebiesupply.com/logos/thumbs/2x/ford-ranger-xlt-logo.png" }
    ],
    "Ford Raptor": [
        { id: "raptor1",  name: "RAPTOR Headlight LH",        price: 6500, image: "https://i.ebayimg.com/images/g/fm8AAOSwR3dlqBik/s-l1200.jpg" },
        { id: "raptor2",  name: "RAPTOR Headlight RH",        price: 6500, image: "https://i.ebayimg.com/images/g/fm8AAOSwR3dlqBik/s-l1200.jpg" },
        { id: "raptor3",  name: "RAPTOR Taillight LH",        price: 5500, image: "https://i.ebayimg.com/images/g/fm8AAOSwR3dlqBik/s-l1200.jpg" },
        { id: "raptor4",  name: "RAPTOR Taillight RH",        price: 5500, image: "https://i.ebayimg.com/images/g/fm8AAOSwR3dlqBik/s-l1200.jpg" },
        { id: "raptor5",  name: "RAPTOR Foglight LH",         price: 3500, image: "https://i.ebayimg.com/images/g/fm8AAOSwR3dlqBik/s-l1200.jpg" },
        { id: "raptor6",  name: "RAPTOR Foglight RH",         price: 3500, image: "https://i.ebayimg.com/images/g/fm8AAOSwR3dlqBik/s-l1200.jpg" },
        { id: "raptor7",  name: "RAPTOR Foglight Cover LH",   price: 2500, image: "https://i.ebayimg.com/images/g/fm8AAOSwR3dlqBik/s-l1200.jpg" },
        { id: "raptor8",  name: "RAPTOR Foglight Cover RH",   price: 2500, image: "https://i.ebayimg.com/images/g/fm8AAOSwR3dlqBik/s-l1200.jpg" },
        { id: "raptor9",  name: "RAPTOR Bumper Shell Front",  price: 4500, image: "https://i.ebayimg.com/images/g/fm8AAOSwR3dlqBik/s-l1200.jpg" },
        { id: "raptor10", name: "RAPTOR Bumper Shell Rear",   price: 4500, image: "https://i.ebayimg.com/images/g/fm8AAOSwR3dlqBik/s-l1200.jpg" },
        { id: "raptor11", name: "RAPTOR Bumper Screen",       price: 3500, image: "https://i.ebayimg.com/images/g/fm8AAOSwR3dlqBik/s-l1200.jpg" },
        { id: "raptor12", name: "RAPTOR Grill",               price: 4000, image: "https://i.ebayimg.com/images/g/fm8AAOSwR3dlqBik/s-l1200.jpg" },
        { id: "raptor13", name: "RAPTOR Fender LH",           price: 3500, image: "https://i.ebayimg.com/images/g/fm8AAOSwR3dlqBik/s-l1200.jpg" },
        { id: "raptor14", name: "RAPTOR Fender RH",           price: 3500, image: "https://i.ebayimg.com/images/g/fm8AAOSwR3dlqBik/s-l1200.jpg" },
        { id: "raptor15", name: "RAPTOR Fender Liner",        price: 2500, image: "https://i.ebayimg.com/images/g/fm8AAOSwR3dlqBik/s-l1200.jpg" },
        { id: "raptor16", name: "RAPTOR Hood",                price: 7000, image: "https://i.ebayimg.com/images/g/fm8AAOSwR3dlqBik/s-l1200.jpg" },
        { id: "raptor17", name: "RAPTOR Door Shell LS Front", price: 5500, image: "https://i.ebayimg.com/images/g/fm8AAOSwR3dlqBik/s-l1200.jpg" },
        { id: "raptor18", name: "RAPTOR Door Shell RS Front", price: 5500, image: "https://i.ebayimg.com/images/g/fm8AAOSwR3dlqBik/s-l1200.jpg" },
        { id: "raptor19", name: "RAPTOR Door Shell LS Rear",  price: 5500, image: "https://i.ebayimg.com/images/g/fm8AAOSwR3dlqBik/s-l1200.jpg" },
        { id: "raptor20", name: "RAPTOR Door Shell RS Rear",  price: 5500, image: "https://i.ebayimg.com/images/g/fm8AAOSwR3dlqBik/s-l1200.jpg" },
        { id: "raptor21", name: "RAPTOR Backdoor",            price: 4500, image: "https://i.ebayimg.com/images/g/fm8AAOSwR3dlqBik/s-l1200.jpg" },
        { id: "raptor22", name: "RAPTOR Windshield",          price: 3500, image: "https://i.ebayimg.com/images/g/fm8AAOSwR3dlqBik/s-l1200.jpg" }
    ],
    "Ford Ecosport": [
        { id: "ecosport1",  name: "ECOSPORT Headlight LH",        price: 6500, image: "https://vectorseek.com/wp-content/uploads/2023/11/Ford-EcoSport-Logo-Vector.svg-.png" },
        { id: "ecosport2",  name: "ECOSPORT Headlight RH",        price: 6500, image: "https://vectorseek.com/wp-content/uploads/2023/11/Ford-EcoSport-Logo-Vector.svg-.png" },
        { id: "ecosport3",  name: "ECOSPORT Taillight LH",        price: 5500, image: "https://vectorseek.com/wp-content/uploads/2023/11/Ford-EcoSport-Logo-Vector.svg-.png" },
        { id: "ecosport4",  name: "ECOSPORT Taillight RH",        price: 5500, image: "https://vectorseek.com/wp-content/uploads/2023/11/Ford-EcoSport-Logo-Vector.svg-.png" },
        { id: "ecosport5",  name: "ECOSPORT Foglight LH",         price: 3500, image: "https://vectorseek.com/wp-content/uploads/2023/11/Ford-EcoSport-Logo-Vector.svg-.png" },
        { id: "ecosport6",  name: "ECOSPORT Foglight RH",         price: 3500, image: "https://vectorseek.com/wp-content/uploads/2023/11/Ford-EcoSport-Logo-Vector.svg-.png" },
        { id: "ecosport7",  name: "ECOSPORT Foglight Cover LH",   price: 2500, image: "https://vectorseek.com/wp-content/uploads/2023/11/Ford-EcoSport-Logo-Vector.svg-.png" },
        { id: "ecosport8",  name: "ECOSPORT Foglight Cover RH",   price: 2500, image: "https://vectorseek.com/wp-content/uploads/2023/11/Ford-EcoSport-Logo-Vector.svg-.png" },
        { id: "ecosport9",  name: "ECOSPORT Bumper Shell Front",  price: 4500, image: "https://vectorseek.com/wp-content/uploads/2023/11/Ford-EcoSport-Logo-Vector.svg-.png" },
        { id: "ecosport10", name: "ECOSPORT Bumper Shell Rear",   price: 4500, image: "https://vectorseek.com/wp-content/uploads/2023/11/Ford-EcoSport-Logo-Vector.svg-.png" },
        { id: "ecosport11", name: "ECOSPORT Bumper Screen",       price: 3500, image: "https://vectorseek.com/wp-content/uploads/2023/11/Ford-EcoSport-Logo-Vector.svg-.png" },
        { id: "ecosport12", name: "ECOSPORT Grill",               price: 4000, image: "https://vectorseek.com/wp-content/uploads/2023/11/Ford-EcoSport-Logo-Vector.svg-.png" },
        { id: "ecosport13", name: "ECOSPORT Fender LH",           price: 3500, image: "https://vectorseek.com/wp-content/uploads/2023/11/Ford-EcoSport-Logo-Vector.svg-.png" },
        { id: "ecosport14", name: "ECOSPORT Fender RH",           price: 3500, image: "https://vectorseek.com/wp-content/uploads/2023/11/Ford-EcoSport-Logo-Vector.svg-.png" },
        { id: "ecosport15", name: "ECOSPORT Fender Liner",        price: 2500, image: "https://vectorseek.com/wp-content/uploads/2023/11/Ford-EcoSport-Logo-Vector.svg-.png" },
        { id: "ecosport16", name: "ECOSPORT Hood",                price: 7000, image: "https://vectorseek.com/wp-content/uploads/2023/11/Ford-EcoSport-Logo-Vector.svg-.png" },
        { id: "ecosport17", name: "ECOSPORT Door Shell LS Front", price: 5500, image: "https://vectorseek.com/wp-content/uploads/2023/11/Ford-EcoSport-Logo-Vector.svg-.png" },
        { id: "ecosport18", name: "ECOSPORT Door Shell RS Front", price: 5500, image: "https://vectorseek.com/wp-content/uploads/2023/11/Ford-EcoSport-Logo-Vector.svg-.png" },
        { id: "ecosport19", name: "ECOSPORT Door Shell LS Rear",  price: 5500, image: "https://vectorseek.com/wp-content/uploads/2023/11/Ford-EcoSport-Logo-Vector.svg-.png" },
        { id: "ecosport20", name: "ECOSPORT Door Shell RS Rear",  price: 5500, image: "https://vectorseek.com/wp-content/uploads/2023/11/Ford-EcoSport-Logo-Vector.svg-.png" },
        { id: "ecosport21", name: "ECOSPORT Backdoor",            price: 4500, image: "https://vectorseek.com/wp-content/uploads/2023/11/Ford-EcoSport-Logo-Vector.svg-.png" },
        { id: "ecosport22", name: "ECOSPORT Windshield",          price: 3500, image: "https://vectorseek.com/wp-content/uploads/2023/11/Ford-EcoSport-Logo-Vector.svg-.png" }
    ],

    // ── Mitsubishi ───────────────────────────────────────────
    "Mitsubishi Mirage": [
        { id: "mirage1",  name: "MIRAGE Headlight LH",        price: 6500, image: "https://cdn.worldvectorlogo.com/logos/mitsubishi-mirage.svg" },
        { id: "mirage2",  name: "MIRAGE Headlight RH",        price: 6500, image: "https://cdn.worldvectorlogo.com/logos/mitsubishi-mirage.svg" },
        { id: "mirage3",  name: "MIRAGE Taillight LH",        price: 5500, image: "https://cdn.worldvectorlogo.com/logos/mitsubishi-mirage.svg" },
        { id: "mirage4",  name: "MIRAGE Taillight RH",        price: 5500, image: "https://cdn.worldvectorlogo.com/logos/mitsubishi-mirage.svg" },
        { id: "mirage5",  name: "MIRAGE Foglight LH",         price: 3500, image: "https://cdn.worldvectorlogo.com/logos/mitsubishi-mirage.svg" },
        { id: "mirage6",  name: "MIRAGE Foglight RH",         price: 3500, image: "https://cdn.worldvectorlogo.com/logos/mitsubishi-mirage.svg" },
        { id: "mirage7",  name: "MIRAGE Foglight Cover LH",   price: 2500, image: "https://cdn.worldvectorlogo.com/logos/mitsubishi-mirage.svg" },
        { id: "mirage8",  name: "MIRAGE Foglight Cover RH",   price: 2500, image: "https://cdn.worldvectorlogo.com/logos/mitsubishi-mirage.svg" },
        { id: "mirage9",  name: "MIRAGE Bumper Shell Front",  price: 4500, image: "https://cdn.worldvectorlogo.com/logos/mitsubishi-mirage.svg" },
        { id: "mirage10", name: "MIRAGE Bumper Shell Rear",   price: 4500, image: "https://cdn.worldvectorlogo.com/logos/mitsubishi-mirage.svg" },
        { id: "mirage11", name: "MIRAGE Bumper Screen",       price: 3500, image: "https://cdn.worldvectorlogo.com/logos/mitsubishi-mirage.svg" },
        { id: "mirage12", name: "MIRAGE Grill",               price: 4000, image: "https://cdn.worldvectorlogo.com/logos/mitsubishi-mirage.svg" },
        { id: "mirage13", name: "MIRAGE Fender LH",           price: 3500, image: "https://cdn.worldvectorlogo.com/logos/mitsubishi-mirage.svg" },
        { id: "mirage14", name: "MIRAGE Fender RH",           price: 3500, image: "https://cdn.worldvectorlogo.com/logos/mitsubishi-mirage.svg" },
        { id: "mirage15", name: "MIRAGE Fender Liner",        price: 2500, image: "https://cdn.worldvectorlogo.com/logos/mitsubishi-mirage.svg" },
        { id: "mirage16", name: "MIRAGE Hood",                price: 7000, image: "https://cdn.worldvectorlogo.com/logos/mitsubishi-mirage.svg" },
        { id: "mirage17", name: "MIRAGE Door Shell LS Front", price: 5500, image: "https://cdn.worldvectorlogo.com/logos/mitsubishi-mirage.svg" },
        { id: "mirage18", name: "MIRAGE Door Shell RS Front", price: 5500, image: "https://cdn.worldvectorlogo.com/logos/mitsubishi-mirage.svg" },
        { id: "mirage19", name: "MIRAGE Door Shell LS Rear",  price: 5500, image: "https://cdn.worldvectorlogo.com/logos/mitsubishi-mirage.svg" },
        { id: "mirage20", name: "MIRAGE Door Shell RS Rear",  price: 5500, image: "https://cdn.worldvectorlogo.com/logos/mitsubishi-mirage.svg" },
        { id: "mirage21", name: "MIRAGE Backdoor",            price: 4500, image: "https://cdn.worldvectorlogo.com/logos/mitsubishi-mirage.svg" },
        { id: "mirage22", name: "MIRAGE Windshield",          price: 3500, image: "https://cdn.worldvectorlogo.com/logos/mitsubishi-mirage.svg" }
    ],
    "Mitsubishi Montero Sport": [
        { id: "monterosport1",  name: "MONTERO SPORT Headlight LH",        price: 6500, image: "https://cdn.worldvectorlogo.com/logos/montero-sport.svg" },
        { id: "monterosport2",  name: "MONTERO SPORT Headlight RH",        price: 6500, image: "https://cdn.worldvectorlogo.com/logos/montero-sport.svg" },
        { id: "monterosport3",  name: "MONTERO SPORT Taillight LH",        price: 5500, image: "https://cdn.worldvectorlogo.com/logos/montero-sport.svg" },
        { id: "monterosport4",  name: "MONTERO SPORT Taillight RH",        price: 5500, image: "https://cdn.worldvectorlogo.com/logos/montero-sport.svg" },
        { id: "monterosport5",  name: "MONTERO SPORT Foglight LH",         price: 3500, image: "https://cdn.worldvectorlogo.com/logos/montero-sport.svg" },
        { id: "monterosport6",  name: "MONTERO SPORT Foglight RH",         price: 3500, image: "https://cdn.worldvectorlogo.com/logos/montero-sport.svg" },
        { id: "monterosport7",  name: "MONTERO SPORT Foglight Cover LH",   price: 2500, image: "https://cdn.worldvectorlogo.com/logos/montero-sport.svg" },
        { id: "monterosport8",  name: "MONTERO SPORT Foglight Cover RH",   price: 2500, image: "https://cdn.worldvectorlogo.com/logos/montero-sport.svg" },
        { id: "monterosport9",  name: "MONTERO SPORT Bumper Shell Front",  price: 4500, image: "https://cdn.worldvectorlogo.com/logos/montero-sport.svg" },
        { id: "monterosport10", name: "MONTERO SPORT Bumper Shell Rear",   price: 4500, image: "https://cdn.worldvectorlogo.com/logos/montero-sport.svg" },
        { id: "monterosport11", name: "MONTERO SPORT Bumper Screen",       price: 3500, image: "https://cdn.worldvectorlogo.com/logos/montero-sport.svg" },
        { id: "monterosport12", name: "MONTERO SPORT Grill",               price: 4000, image: "https://cdn.worldvectorlogo.com/logos/montero-sport.svg" },
        { id: "monterosport13", name: "MONTERO SPORT Fender LH",           price: 3500, image: "https://cdn.worldvectorlogo.com/logos/montero-sport.svg" },
        { id: "monterosport14", name: "MONTERO SPORT Fender RH",           price: 3500, image: "https://cdn.worldvectorlogo.com/logos/montero-sport.svg" },
        { id: "monterosport15", name: "MONTERO SPORT Fender Liner",        price: 2500, image: "https://cdn.worldvectorlogo.com/logos/montero-sport.svg" },
        { id: "monterosport16", name: "MONTERO SPORT Hood",                price: 7000, image: "https://cdn.worldvectorlogo.com/logos/montero-sport.svg" },
        { id: "monterosport17", name: "MONTERO SPORT Door Shell LS Front", price: 5500, image: "https://cdn.worldvectorlogo.com/logos/montero-sport.svg" },
        { id: "monterosport18", name: "MONTERO SPORT Door Shell RS Front", price: 5500, image: "https://cdn.worldvectorlogo.com/logos/montero-sport.svg" },
        { id: "monterosport19", name: "MONTERO SPORT Door Shell LS Rear",  price: 5500, image: "https://cdn.worldvectorlogo.com/logos/montero-sport.svg" },
        { id: "monterosport20", name: "MONTERO SPORT Door Shell RS Rear",  price: 5500, image: "https://cdn.worldvectorlogo.com/logos/montero-sport.svg" },
        { id: "monterosport21", name: "MONTERO SPORT Backdoor",            price: 4500, image: "https://cdn.worldvectorlogo.com/logos/montero-sport.svg" },
        { id: "monterosport22", name: "MONTERO SPORT Windshield",          price: 3500, image: "https://cdn.worldvectorlogo.com/logos/montero-sport.svg" }
    ],
    "Mitsubishi Strada": [
        { id: "strada1",  name: "STRADA Headlight LH",        price: 6500, image: "https://png.pngitem.com/pimgs/s/319-3194016_the-explanations-about-warranty-on-mitsubishi-vehicle-hd.png" },
        { id: "strada2",  name: "STRADA Headlight RH",        price: 6500, image: "https://png.pngitem.com/pimgs/s/319-3194016_the-explanations-about-warranty-on-mitsubishi-vehicle-hd.png" },
        { id: "strada3",  name: "STRADA Taillight LH",        price: 5500, image: "https://png.pngitem.com/pimgs/s/319-3194016_the-explanations-about-warranty-on-mitsubishi-vehicle-hd.png" },
        { id: "strada4",  name: "STRADA Taillight RH",        price: 5500, image: "https://png.pngitem.com/pimgs/s/319-3194016_the-explanations-about-warranty-on-mitsubishi-vehicle-hd.png" },
        { id: "strada5",  name: "STRADA Foglight LH",         price: 3500, image: "https://png.pngitem.com/pimgs/s/319-3194016_the-explanations-about-warranty-on-mitsubishi-vehicle-hd.png" },
        { id: "strada6",  name: "STRADA Foglight RH",         price: 3500, image: "https://png.pngitem.com/pimgs/s/319-3194016_the-explanations-about-warranty-on-mitsubishi-vehicle-hd.png" },
        { id: "strada7",  name: "STRADA Foglight Cover LH",   price: 2500, image: "https://png.pngitem.com/pimgs/s/319-3194016_the-explanations-about-warranty-on-mitsubishi-vehicle-hd.png" },
        { id: "strada8",  name: "STRADA Foglight Cover RH",   price: 2500, image: "https://png.pngitem.com/pimgs/s/319-3194016_the-explanations-about-warranty-on-mitsubishi-vehicle-hd.png" },
        { id: "strada9",  name: "STRADA Bumper Shell Front",  price: 4500, image: "https://png.pngitem.com/pimgs/s/319-3194016_the-explanations-about-warranty-on-mitsubishi-vehicle-hd.png" },
        { id: "strada10", name: "STRADA Bumper Shell Rear",   price: 4500, image: "https://png.pngitem.com/pimgs/s/319-3194016_the-explanations-about-warranty-on-mitsubishi-vehicle-hd.png" },
        { id: "strada11", name: "STRADA Bumper Screen",       price: 3500, image: "https://png.pngitem.com/pimgs/s/319-3194016_the-explanations-about-warranty-on-mitsubishi-vehicle-hd.png" },
        { id: "strada12", name: "STRADA Grill",               price: 4000, image: "https://png.pngitem.com/pimgs/s/319-3194016_the-explanations-about-warranty-on-mitsubishi-vehicle-hd.png" },
        { id: "strada13", name: "STRADA Fender LH",           price: 3500, image: "https://png.pngitem.com/pimgs/s/319-3194016_the-explanations-about-warranty-on-mitsubishi-vehicle-hd.png" },
        { id: "strada14", name: "STRADA Fender RH",           price: 3500, image: "https://png.pngitem.com/pimgs/s/319-3194016_the-explanations-about-warranty-on-mitsubishi-vehicle-hd.png" },
        { id: "strada15", name: "STRADA Fender Liner",        price: 2500, image: "https://png.pngitem.com/pimgs/s/319-3194016_the-explanations-about-warranty-on-mitsubishi-vehicle-hd.png" },
        { id: "strada16", name: "STRADA Hood",                price: 7000, image: "https://png.pngitem.com/pimgs/s/319-3194016_the-explanations-about-warranty-on-mitsubishi-vehicle-hd.png" },
        { id: "strada17", name: "STRADA Door Shell LS Front", price: 5500, image: "https://png.pngitem.com/pimgs/s/319-3194016_the-explanations-about-warranty-on-mitsubishi-vehicle-hd.png" },
        { id: "strada18", name: "STRADA Door Shell RS Front", price: 5500, image: "https://png.pngitem.com/pimgs/s/319-3194016_the-explanations-about-warranty-on-mitsubishi-vehicle-hd.png" },
        { id: "strada19", name: "STRADA Door Shell LS Rear",  price: 5500, image: "https://png.pngitem.com/pimgs/s/319-3194016_the-explanations-about-warranty-on-mitsubishi-vehicle-hd.png" },
        { id: "strada20", name: "STRADA Door Shell RS Rear",  price: 5500, image: "https://png.pngitem.com/pimgs/s/319-3194016_the-explanations-about-warranty-on-mitsubishi-vehicle-hd.png" },
        { id: "strada21", name: "STRADA Backdoor",            price: 4500, image: "https://png.pngitem.com/pimgs/s/319-3194016_the-explanations-about-warranty-on-mitsubishi-vehicle-hd.png" },
        { id: "strada22", name: "STRADA Windshield",          price: 3500, image: "https://png.pngitem.com/pimgs/s/319-3194016_the-explanations-about-warranty-on-mitsubishi-vehicle-hd.png" }
    ],
    "Mitsubishi Xpander": [
        { id: "xpander1",  name: "XPANDER Headlight LH",        price: 6500, image: "https://mitsubishimelrose.co.za/wp-content/uploads/2025/03/xpander.png" },
        { id: "xpander2",  name: "XPANDER Headlight RH",        price: 6500, image: "https://mitsubishimelrose.co.za/wp-content/uploads/2025/03/xpander.png" },
        { id: "xpander3",  name: "XPANDER Taillight LH",        price: 5500, image: "https://mitsubishimelrose.co.za/wp-content/uploads/2025/03/xpander.png" },
        { id: "xpander4",  name: "XPANDER Taillight RH",        price: 5500, image: "https://mitsubishimelrose.co.za/wp-content/uploads/2025/03/xpander.png" },
        { id: "xpander5",  name: "XPANDER Foglight LH",         price: 3500, image: "https://mitsubishimelrose.co.za/wp-content/uploads/2025/03/xpander.png" },
        { id: "xpander6",  name: "XPANDER Foglight RH",         price: 3500, image: "https://mitsubishimelrose.co.za/wp-content/uploads/2025/03/xpander.png" },
        { id: "xpander7",  name: "XPANDER Foglight Cover LH",   price: 2500, image: "https://mitsubishimelrose.co.za/wp-content/uploads/2025/03/xpander.png" },
        { id: "xpander8",  name: "XPANDER Foglight Cover RH",   price: 2500, image: "https://mitsubishimelrose.co.za/wp-content/uploads/2025/03/xpander.png" },
        { id: "xpander9",  name: "XPANDER Bumper Shell Front",  price: 4500, image: "https://mitsubishimelrose.co.za/wp-content/uploads/2025/03/xpander.png" },
        { id: "xpander10", name: "XPANDER Bumper Shell Rear",   price: 4500, image: "https://mitsubishimelrose.co.za/wp-content/uploads/2025/03/xpander.png" },
        { id: "xpander11", name: "XPANDER Bumper Screen",       price: 3500, image: "https://mitsubishimelrose.co.za/wp-content/uploads/2025/03/xpander.png" },
        { id: "xpander12", name: "XPANDER Grill",               price: 4000, image: "https://mitsubishimelrose.co.za/wp-content/uploads/2025/03/xpander.png" },
        { id: "xpander13", name: "XPANDER Fender LH",           price: 3500, image: "https://mitsubishimelrose.co.za/wp-content/uploads/2025/03/xpander.png" },
        { id: "xpander14", name: "XPANDER Fender RH",           price: 3500, image: "https://mitsubishimelrose.co.za/wp-content/uploads/2025/03/xpander.png" },
        { id: "xpander15", name: "XPANDER Fender Liner",        price: 2500, image: "https://mitsubishimelrose.co.za/wp-content/uploads/2025/03/xpander.png" },
        { id: "xpander16", name: "XPANDER Hood",                price: 7000, image: "https://mitsubishimelrose.co.za/wp-content/uploads/2025/03/xpander.png" },
        { id: "xpander17", name: "XPANDER Door Shell LS Front", price: 5500, image: "https://mitsubishimelrose.co.za/wp-content/uploads/2025/03/xpander.png" },
        { id: "xpander18", name: "XPANDER Door Shell RS Front", price: 5500, image: "https://mitsubishimelrose.co.za/wp-content/uploads/2025/03/xpander.png" },
        { id: "xpander19", name: "XPANDER Door Shell LS Rear",  price: 5500, image: "https://mitsubishimelrose.co.za/wp-content/uploads/2025/03/xpander.png" },
        { id: "xpander20", name: "XPANDER Door Shell RS Rear",  price: 5500, image: "https://mitsubishimelrose.co.za/wp-content/uploads/2025/03/xpander.png" },
        { id: "xpander21", name: "XPANDER Backdoor",            price: 4500, image: "https://mitsubishimelrose.co.za/wp-content/uploads/2025/03/xpander.png" },
        { id: "xpander22", name: "XPANDER Windshield",          price: 3500, image: "https://mitsubishimelrose.co.za/wp-content/uploads/2025/03/xpander.png" }
    ]
};


// ============================================================
// 2. STATE
// ============================================================

let currentBrand    = null; // Currently selected brand (e.g. "Toyota")
let currentSubbrand = null; // Currently selected sub-brand (e.g. "Toyota Vios")


// ============================================================
// 3. NAVIGATION — hide/show page sections
// ============================================================

/**
 * Hides all main content sections.
 * Called before showing a new section to avoid overlaps.
 */
function hideAllMainSections() {
    const sections = ['hero-section', 'brands-section', 'subbrands-section', 'items-section', 'cart-page'];
    sections.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
    });
}

/**
 * Returns to the hero + brands home view.
 * Attached to the "Home" nav link via the home-link id.
 */
function goHome(event) {
    if (event) event.preventDefault();
    hideAllMainSections();
    document.getElementById('hero-section').style.display  = '';
    document.getElementById('brands-section').style.display = '';
    renderBrandsRow();
}

/**
 * Shows only the brands grid (skips hero).
 * Called by the "Shop Now" button on the hero.
 */
function showBrandCollections() {
    hideAllMainSections();
    document.getElementById('brands-section').style.display = '';
    renderBrandsRow();
}


// ============================================================
// 4. BRANDS — render brand logo cards
// ============================================================

/**
 * Renders one card per brand inside #brands-row.
 */
function renderBrandsRow() {
    const brandsRow = document.getElementById('brands-row');
    brandsRow.innerHTML = '';

    Object.entries(brandImgs).forEach(([brand, img]) => {
        const card     = document.createElement('div');
        card.className = 'brand-card';
        card.innerHTML = `<img src="${img}" alt="${brand} logo"><span>${brand}</span>`;
        card.onclick   = () => showSubbrands(brand);
        brandsRow.appendChild(card);
    });
}


// ============================================================
// 5. SUBBRANDS — render model cards for a selected brand
// ============================================================

/**
 * Shows the sub-brands (models) for the given brand.
 * @param {string} brand — e.g. "Honda"
 */
function showSubbrands(brand) {
    currentBrand = brand;
    hideAllMainSections();

    document.getElementById('subbrands-section').style.display = '';
    document.getElementById('subbrands-title').innerText       = `Choose ${brand} Model`;

    const row = document.getElementById('subbrands-row');
    row.innerHTML = '';

    (allSubbrandsData[brand] || []).forEach(sb => {
        const card     = document.createElement('div');
        card.className = 'subbrand-card';
        card.innerHTML = `<img src="${sb.img}" alt="${sb.name}"><span>${sb.name}</span>`;
        card.onclick   = () => showItemsForSubbrand(sb.name);
        row.appendChild(card);
    });
}

/**
 * "Back" button handler — returns to the current brand's model list.
 */
function backToSubbrands() {
    showSubbrands(currentBrand);
}


// ============================================================
// 6. ITEMS — render part cards for a selected model
// ============================================================

/**
 * Renders all available parts for the given sub-brand.
 * @param {string} subbrand — e.g. "Honda Civic"
 */
function showItemsForSubbrand(subbrand) {
    currentSubbrand = subbrand;
    hideAllMainSections();

    document.getElementById('items-section').style.display = '';
    document.getElementById('items-title').innerText       = `${currentBrand} — ${subbrand} Parts`;

    const itemsRow = document.getElementById('items-row');
    itemsRow.innerHTML = '';

    const items = itemsBySubbrand[subbrand] || [];
    if (items.length === 0) {
        itemsRow.innerHTML = "<div style='padding:2rem;text-align:center;'>No items available for this model.</div>";
        return;
    }

    items.forEach(item => {
        const qtyId    = `qty-${item.id}`;
        const buttonId = `btn-${item.id}`;

        const card     = document.createElement('div');
        card.className = 'item-card';
        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <h3>${item.name}</h3>
            <div class="price">&#8369;${item.price.toFixed(2)}</div>
            <div class="qty-row">
                <label for="${qtyId}">Qty:</label>
                <input type="number" id="${qtyId}" value="1" min="1" max="99">
            </div>
            <button id="${buttonId}" class="add-to-basket">
                <i class="fas fa-cart-plus"></i> Add to Basket
            </button>`;

        itemsRow.appendChild(card);

        // Attach event listener (avoids inline onclick)
        card.querySelector(`#${buttonId}`).addEventListener('click', () => {
            const quantity = parseInt(card.querySelector(`#${qtyId}`).value) || 1;
            addToCart(item.id, item.name, item.price, quantity, item.image);
            card.querySelector(`#${qtyId}`).value = 1; // reset qty after adding
        });
    });
}


// ============================================================
// 7. CART — send item to server via PHP API
// ============================================================

/**
 * POSTs an item to add_to_cart.php and shows a toast notification.
 * @param {string} id       — Item ID
 * @param {string} name     — Item name
 * @param {number} price    — Unit price (PHP)
 * @param {number} quantity — Quantity to add
 * @param {string} image    — Image URL
 */
function addToCart(id, name, price, quantity, image) {
    fetch('add_to_cart.php', {
        method : 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body   : `item_id=${encodeURIComponent(id)}&name=${encodeURIComponent(name)}&price=${price}&quantity=${quantity}&image=${encodeURIComponent(image)}`
    })
    .then(res  => res.json())
    .then(data => {
        if (data.success) {
            showNotification(`${quantity}x ${name} added to basket!`);
        } else {
            showNotification(`Error: ${data.message}`);
        }
    })
    .catch(err => {
        console.error('Cart error:', err);
        showNotification('Error adding to basket. Please try again.');
    });
}


// ============================================================
// 8. NOTIFICATION — animated toast popup
// ============================================================

/**
 * Displays a floating toast message for 3 seconds.
 * Creates the element on first call if it doesn't yet exist in the DOM.
 * @param {string} message — Text to display
 */
function showNotification(message) {
    let notif = document.getElementById('successNotification');
    if (!notif) {
        notif            = document.createElement('div');
        notif.id         = 'successNotification';
        notif.className  = 'notification';
        document.body.appendChild(notif);
    }
    notif.textContent = message;
    notif.classList.add('active');
    setTimeout(() => notif.classList.remove('active'), 3000);
}


// ============================================================
// 9. INIT — wire up the Home link and load the default view
// ============================================================

// Attach Home link to goHome() (prevents full page reload)
const homeLink = document.getElementById('home-link');
if (homeLink) {
    homeLink.addEventListener('click', goHome);
}

// Boot the home page view
goHome();
