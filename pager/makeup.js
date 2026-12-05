/* =========================================
   LAYCONIC — MAKEUP EDIT
========================================= */

// ELEMENTS

const html = document.getElementById("html") || document.documentElement;

const productSection = document.getElementById("productSection");
const undertoneSection = document.getElementById("undertoneSection");
const shadesSection = document.getElementById("shadesSection");

const productCards = document.querySelectorAll(".product-card");
const undertoneCards = document.querySelectorAll(".undertone-card");

const backToProducts = document.getElementById("backToProducts");
const backToUndertones = document.getElementById("backToUndertones");

const shadesGrid = document.getElementById("shadesGrid");

// STATE

let currentLanguage = localStorage.getItem("siteLang") || "ar";
if (!["ar", "en"].includes(currentLanguage)) {
    currentLanguage = "ar";
}

let selectedProduct = null;
let selectedUndertone = null;

// =========================================
// DIRECT IMAGE LINKS
// =========================================

const nyxFoundationImage =
    "https://www.nyxcosmetics.com/dw/image/v2/AANG_PRD/on/demandware.static/-/Sites-cpd-nyxusa-master-catalog/default/dw5df17490/ProductImages/2018/Face/Cant_Stop_Wont_Stop_Full_Coverage_Foundation/800897157289_cantstopwontstopfullcoveragefoundation_beige_main.jpg?q=70&sfrm=jpg&sh=340&sm=cut&sw=340";

const nyxConcealerImage =
    "https://www.nordicfeel.com/storage/F5ECE1A703F8314038A9526C034605267CA7492A1E85D3057A853C8458C9070B/94bf65c623424fde954b8b1632ff4155/jpg/media/69d8851eb0594bc49e533cdb6e245391/X-77100.jpg?fit=bounds&height=1120&quality=75&width=1120";

// =========================================
// TRANSLATIONS
// =========================================

const translations = {

    ar: {
        eyebrow: "THE BEAUTY EDIT",
        pageTitle: "اختاري جمالك",
        pageSubtitle: "اكتشفي درجات المكياج التي تنسجم مع أندرتون بشرتك.",

        productHeading: "اختاري المنتج",
        productDescription: "ابدئي باختيار نوع المنتج الذي تبحثين عنه.",

        foundationTitle: "فاونديشن",
        foundationText: "اكتشفي الفاونديشن المناسب لبشرتك.",
        foundationCategory: "مكياج البشرة",
        foundationExplore: "اكتشفي المجموعة ↗",

        concealerTitle: "كونسيلر",
        concealerText: "اختاري الكونسيلر الأقرب للون بشرتك.",
        concealerCategory: "إطلالة البشرة",
        concealerExplore: "اكتشفي المجموعة ↗",

        undertoneHeading: "اختاري الأندرتون",
        undertoneDescription: "اختاري الأندرتون الخاص ببشرتك لعرض الدرجات المناسبة.",

        coolName: "بارد",
        warmName: "دافئ",
        neutralName: "محايد",
        oliveName: "زيتوني",

        backProductsText: "العودة للمنتجات",
        backUndertonesText: "العودة للأندرتونات",

        shadeEyebrow: "YOUR SHADE SELECTION",
        shadesTitle: "الدرجات المناسبة لك",
        shadesDescription: "هذه مجموعة من الدرجات المقترحة حسب الأندرتون المختار.",

        shadeNote: "الدرجات المعروضة أمثلة توضيحية. يُفضّل تجربة المنتج على البشرة قبل الشراء.",

        footerText: "THE BEAUTY EDIT — FIND YOUR PERFECT SHADE",

        home: "الرئيسية",
        test: "اختبار الأندرتون",
        porosity: "مسامية الشعر",
        colors: "لوحة الألوان",
        hair: "ألوان الشعر",
        makeup: "المكياج",

        productNameFoundation: "Foundation",
        productNameConcealer: "Concealer",

        undertones: {
            Cool: "بارد",
            Warm: "دافئ",
            Neutral: "محايد",
            Olive: "زيتوني"
        },

        shadeWord: "الدرجة",
        currency: "ريال"
    },

    en: {
        eyebrow: "THE BEAUTY EDIT",
        pageTitle: "Find Your Perfect Shade",
        pageSubtitle: "Discover makeup shades that complement your skin undertone.",

        productHeading: "Choose Your Product",
        productDescription: "Select the product you would like to explore.",

        foundationTitle: "Foundation",
        foundationText: "Discover a foundation shade that complements your skin.",
        foundationCategory: "BASE MAKEUP",
        foundationExplore: "EXPLORE COLLECTION ↗",

        concealerTitle: "Concealer",
        concealerText: "Find a concealer shade that suits your complexion.",
        concealerCategory: "COMPLEXION",
        concealerExplore: "EXPLORE COLLECTION ↗",

        undertoneHeading: "Choose Your Undertone",
        undertoneDescription: "Select your undertone to explore the suggested shades.",

        coolName: "Cool",
        warmName: "Warm",
        neutralName: "Neutral",
        oliveName: "Olive",

        backProductsText: "Back to Products",
        backUndertonesText: "Back to Undertones",

        shadeEyebrow: "YOUR SHADE SELECTION",
        shadesTitle: "Your Suggested Shades",
        shadesDescription: "Explore shades suggested for your selected undertone.",

        shadeNote: "These shades are illustrative examples. Always test a product on your skin before purchasing.",

        footerText: "THE BEAUTY EDIT — FIND YOUR PERFECT SHADE",

        home: "Home",
        test: "Find Your Undertone",
        porosity: "Hair Porosity",
        colors: "Color Palette",
        hair: "Hair Colors",
        makeup: "Makeup",

        productNameFoundation: "Foundation",
        productNameConcealer: "Concealer",

        undertones: {
            Cool: "Cool",
            Warm: "Warm",
            Neutral: "Neutral",
            Olive: "Olive"
        },

        shadeWord: "Shade",
        currency: "SAR"
    }

};

// =========================================
// PRODUCTS AND SHADE DATA
// =========================================

const products = {

    foundation: {
        shades: {

            Cool: [
                {
                    number: "1",
                    name: "Cool Rosy",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dw76acd4e2/Y0000149/Y0000149_E000001126_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    number: "2",
                    name: "Cool Rosy",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dw8cc8cb6b/Y0000149/Y0000149_E000001105_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    number: "3",
                    name: "Cool",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dwff4ccbae/Y0000149/Y0000149_E000001157_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    number: "LA SERENA",
                    name: "Cool",
                    description: "™Light Reflecting",
                    image: "",
                    price: 291
                },
                {
                    number: "ORTO",
                    name: "Cool",
                    description: "™Light Reflecting",
                    image: "",
                    price: 291
                }
            ],

            Warm: [
                {
                    number: "1",
                    name: "Warm",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dw45fac54e/Y0000149/Y0000149_E000001129_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    number: "2.5",
                    name: "Warm",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dw1e2a29bc/Y0000149/Y0000149_E000001127_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    number: "2",
                    name: "Warm Peach",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dw2a8d40b2/Y0000149/Y0000149_E000001128_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    number: "3",
                    name: "Warm Peach",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dw04e7478f/Y0000149/Y0000149_E000001113_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    number: "4.5",
                    name: "Warm",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dw20752cd2/Y0000149/Y0000149_E000001159_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    number: "4",
                    name: "Warm",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dw06fa0a0b/Y0000149/Y0000149_E000001122_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    number: "5",
                    name: "Warm",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dwc0698d93/Y0000149/Y0000149_E000001161_E01_selectorPanelMobile.png",
                    price: 320
                },
                {
                    number: "01",
                    name: "Latte",
                    description: "LOCA foundation",
                    color: "#e4c1a8",
                    image: "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/2f1be50a-8810-441d-8800-62549282a15b/d583d46e-7a5a-47ab-ab3d-4105405dd13f.png",
                    price: 59.98
                },
                {
                    number: "02",
                    name: "Capuccino",
                    description: "LOCA foundation",
                    color: "#e4c1a8",
                    image: "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/2f1be50a-8810-441d-8800-62549282a15b/d583d46e-7a5a-47ab-ab3d-4105405dd13f.png",
                    price: 59.98
                },
                {
                    number: "03",
                    name: "Macchiato",
                    description: "LOCA foundation",
                    color: "#e4c1a8",
                    image: "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/2f1be50a-8810-441d-8800-62549282a15b/d583d46e-7a5a-47ab-ab3d-4105405dd13f.png",
                    price: 59.98
                },
                {
                    number: "06",
                    name: "Honey Glazed",
                    description: "LOCA foundation",
                    color: "#e4c1a8",
                    image: "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/2f1be50a-8810-441d-8800-62549282a15b/149990fb-1715-4464-ae17-9baeee94f578.png",
                    price: 59.98
                },
                {
                    number: "07",
                    name: "Creme Brulee",
                    description: "LOCA foundation",
                    image: "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/2f1be50a-8810-441d-8800-62549282a15b/781185fa-5b52-4edc-ac26-a50831635ae8.png",
                    price: 59.98
                },
                {
                    number: "08",
                    name: "Cacoa",
                    description: "LOCA foundation",
                    image: "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/2f1be50a-8810-441d-8800-62549282a15b/e04db4bd-80ee-4a68-9100-da7499728510.png",
                    price: 59.98
                }
            ],

            Neutral: [
                {
                    number: "0.5",
                    name: "Neutral",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dwf5fa8c5d/Y0000149/Y0000149_E000001117_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    number: "1.5",
                    name: "Neutral",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dwc49e3fa5/Y0000149/Y0000149_E000001125_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    number: "1",
                    name: "Neutral",
                    description: "Dior Forever Skin Glow",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dw63092661/Y0000149/Y0000149_E000001098_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    number: "2.5",
                    name: "Neutral",
                    description: "Dior Forever Skin Glow",
                    color: "#e4c1a8",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dwae59546c/Y0000149/Y0000149_E000001135_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    number: "2",
                    name: "Neutral",
                    description: "Dior Forever Skin Glow",
                    color: "#e4c1a8",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dw5704ca4f/Y0000149/Y0000149_E000001130_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    number: "3.5",
                    name: "Neutral",
                    description: "Dior Forever Skin Glow",
                    color: "#e4c1a8",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dwb2e73f20/Y0000149/Y0000149_E000001116_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    number: "3",
                    name: "Neutral",
                    description: "Dior Forever Skin Glow",
                    color: "#e4c1a8",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dwf93f7263/Y0000149/Y0000149_E000001121_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    number: "4.5",
                    name: "Neutral",
                    description: "Dior Forever Skin Glow",
                    color: "#e4c1a8",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dwd0adf6f7/Y0000149/Y0000149_E000001110_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    number: "4",
                    name: "Neutral",
                    description: "Dior Forever Skin Glow",
                    color: "#e4c1a8",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dw07e96c09/Y0000149/Y0000149_E000001118_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    number: "5",
                    name: "Neutral",
                    description: "Dior Forever Skin Glow",
                    color: "#e4c1a8",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dw42430b96/Y0000149/Y0000149_E000001114_E01_selectorPanelMobile.png",
                    price: 320
                },
                {
                    number: "6.5",
                    name: "Neutral",
                    description: "Dior Forever Skin Glow",
                    color: "#e4c1a8",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dw9849b0d6/Y0000149/Y0000149_E000001141_E01_selectorPanelMobile.png",
                    price: 320
                },
                {
                    number: "6",
                    name: "Neutral",
                    description: "Dior Forever Skin Glow",
                    color: "#e4c1a8",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dwdc5c95f1/Y0000149/Y0000149_E000001156_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    number: "7.5",
                    name: "Neutral",
                    description: "Dior Forever Skin Glow",
                    color: "#e4c1a8",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dwcc314dc0/Y0000149/Y0000149_E000001152_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    number: "7",
                    name: "Neutral",
                    description: "Dior Forever Skin Glow",
                    color: "#e4c1a8",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dw9d863645/Y0000149/Y0000149_E000001154_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    number: "8",
                    name: "Neutral",
                    description: "Dior Forever Skin Glow",
                    color: "#e4c1a8",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dwc2dd052d/Y0000149/Y0000149_E000001153_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    number: "9",
                    name: "Neutral",
                    description: "Dior Forever Skin Glow",
                    color: "#e4c1a8",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dw7c9df43e/Y0000149/Y0000149_E000001155_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    number: "04",
                    name: "Mocha",
                    description: "LOCA foundation",
                    color: "#e4c1a8",
                    image: "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/2f1be50a-8810-441d-8800-62549282a15b/0545e539-f841-4464-b58d-1fcccca02c36.png",
                    price: 59.98
                },
                {
                    number: "05",
                    name: "Espresso",
                    description: "LOCA foundation",
                    color: "#e4c1a8",
                    image: "https://img.zid.store/img/fit=scale-down,width=1000,height=1000/https://media.zid.store/2f1be50a-8810-441d-8800-62549282a15b/d583d46e-7a5a-47ab-ab3d-4105405dd13f.png",
                    price: 59.98
                }
            ],

            Olive: [
                {
                    number: "2",
                    name: "Warm Olive",
                    description: "Dior Forever Skin Glow",
                    color: "#c9a77e",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dw6d8314a8/Y0000149/Y0000149_E000001131_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    number: "3",
                    name: "Warm Olive",
                    description: "Dior Forever Skin Glow",
                    color: "#c9a77e",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dw21fcd4c7/Y0000149/Y0000149_E000001115_E01_selectorPanelMobile.jpg",
                    price: 320
                },
                {
                    number: "4",
                    name: "Warm Olive",
                    description: "Dior Forever Skin Glow",
                    color: "#c9a77e",
                    image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dwc415250b/Y0000149/Y0000149_E000001109_E01_selectorPanelMobile.jpg",
                    price: 320
                }
            ]

        }
    },

    concealer: {
        shades: {

            Cool: [
                {
                    number: "0.7C",
                    name: "Cool",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_0.7_vessel.jpg?v=1770932034&width=1240",
                    color: "#edc9bd",
                    price: 155
                },
                {
                    number: "1.5C",
                    name: "Cool",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_1.5_vessel.jpg?v=1770932035&width=1240",
                    color: "#edc9bd",
                    price: 155
                },
                {
                    number: "2.5C",
                    name: "Cool",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_2.5_vessel.jpg?v=1770932035&width=1240",
                    color: "#edc9bd",
                    price: 155
                },
                {
                    number: "2.6C",
                    name: "Cool",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_2.6_vessel.jpg?v=1770932034&width=1240",
                    color: "#edc9bd",
                    price: 155
                },
                {
                    number: "3.6C",
                    name: "Cool",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_3.6_vessel.jpg?v=1770932035&width=1240",
                    color: "#edc9bd",
                    price: 155
                },
                {
                    number: "5.3C",
                    name: "Cool",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_5.3_vessel.jpg?v=1770932035&width=1240",
                    color: "#edc9bd",
                    price: 155
                },
                {
                    number: "8.5C",
                    name: "Cool",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_8.5_vessel.jpg?v=1770932034&width=1240",
                    color: "#edc9bd",
                    price: 155
                },
                {
                    number: "Light Ivory",
                    name: "Light Ivory",
                    description: "NYX Can't Stop Won't Stop Concealer",
                    image: nyxConcealerImage,
                    price: 65
                },
                {
                    number: "Soft Beige",
                    name: "Soft Beige",
                    description: "NYX Can't Stop Won't Stop Concealer",
                    image: nyxConcealerImage,
                    price: 65
                }
            ],

            Warm: [
                {
                    number: "02W",
                    name: "Warm",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_02_vessel.jpg?v=1770932034&width=1240",
                    color: "#edc9bd",
                    price: 155
                },
                {
                    number: "03W",
                    name: "Warm",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_03_vessel.jpg?v=1770932035&width=1240",
                    color: "#edc9bd",
                    price: 155
                },
                {
                    number: "3.5W",
                    name: "Warm",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_3.5_vessel.jpg?v=1770932035&width=1240",
                    color: "#edc9bd",
                    price: 155
                },
                {
                    number: "05W",
                    name: "Warm",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_05_vessel.jpg?v=1770932035&width=1240",
                    color: "#edc9bd",
                    price: 155
                },
                {
                    number: "6.8W",
                    name: "Warm",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_6.8_vessel.jpg?v=1770932035&width=1240",
                    color: "#edc9bd",
                    price: 155
                },
                {
                    number: "7.5W",
                    name: "Warm",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_7.5_vessel.jpg?v=1770932035&width=1240",
                    color: "#edc9bd",
                    price: 155
                },
                {
                    number: "8.2W",
                    name: "Warm",
                    description: "KOSAS Revealer Concealer",
                    color: "#edc9bd",
                    image: "https://kosas.com/cdn/shop/files/RC2024_8.2_vessel.jpg?v=1770932035&width=1240",
                    price: 155
                },
                {
                    number: "10W",
                    name: "Warm",
                    description: "KOSAS Revealer Concealer",
                    image: "https://kosas.com/cdn/shop/files/RC2024_10_vessel.jpg?v=1770932035&width=1240",
                    color: "#edc9bd",
                    price: 155
                },
                {
                    number: "True Beige",
                    name: "True Beige",
                    description: "NYX Can't Stop Won't Stop Concealer",
                    image: nyxConcealerImage,
                    price: 65
                },
                {
                    number: "Beige",
                    name: "Beige",
                    description: "NYX Can't Stop Won't Stop Concealer",
                    image: nyxConcealerImage,
                    price: 65
                },
                {
                    number: "Golden",
                    name: "Golden",
                    description: "NYX Can't Stop Won't Stop Concealer",
                    image: nyxConcealerImage,
                    price: 65
                }
            ],

            Neutral: [
                {
                    number: "0.5N",
                    name: "Neutral",
                    description: "KOSAS Revealer Concealer",
                    color: "#e6c0a7",
                    image: "https://kosas.com/cdn/shop/files/RC2024_0.5_vessel.jpg?v=1770932034&width=1240",
                    price: 155
                },
                {
                    number: "01N",
                    name: "Neutral",
                    description: "KOSAS Revealer Concealer",
                    color: "#e6c0a7",
                    image: "https://kosas.com/cdn/shop/files/RC2024_01_vessel.jpg?v=1770932034&width=1240",
                    price: 155
                },
                {
                    number: "2.3N",
                    name: "Neutral",
                    description: "KOSAS Revealer Concealer",
                    color: "#e6c0a7",
                    image: "https://kosas.com/cdn/shop/files/RC2024_2.3_vessel.jpg?v=1770932034&width=1240",
                    price: 155
                },
                {
                    number: "3.8N",
                    name: "Neutral",
                    description: "KOSAS Revealer Concealer",
                    color: "#e6c0a7",
                    image: "https://kosas.com/cdn/shop/files/RC2024_04_vessel.jpg?v=1770932035&width=1240",
                    price: 155
                },
                {
                    number: "04N",
                    name: "Neutral",
                    description: "KOSAS Revealer Concealer",
                    color: "#e6c0a7",
                    image: "https://kosas.com/cdn/shop/files/RC2024_04_vessel.jpg?v=1770932035&width=1240",
                    price: 155
                },
                {
                    number: "4.5N",
                    name: "Neutral",
                    description: "KOSAS Revealer Concealer",
                    color: "#e6c0a7",
                    image: "https://kosas.com/cdn/shop/files/RC2024_4.5_vessel.jpg?v=1770932035&width=1240",
                    price: 155
                },
                {
                    number: "5.8N",
                    name: "Neutral",
                    description: "KOSAS Revealer Concealer",
                    color: "#e6c0a7",
                    image: "https://kosas.com/cdn/shop/files/RC2024_5.8_vessel.jpg?v=1770932035&width=1240",
                    price: 155
                },
                {
                    number: "6.2N",
                    name: "Neutral",
                    description: "KOSAS Revealer Concealer",
                    color: "#e6c0a7",
                    image: "https://kosas.com/cdn/shop/files/RC2024_6.2_vessel.jpg?v=1770932035&width=1240",
                    price: 155
                },
                {
                    number: "6.3N",
                    name: "Neutral",
                    description: "KOSAS Revealer Concealer",
                    color: "#e6c0a7",
                    image: "https://kosas.com/cdn/shop/files/RC2024_6.3_vessel.jpg?v=1770932035&width=1240",
                    price: 155
                },
                {
                    number: "07N",
                    name: "Neutral",
                    description: "KOSAS Revealer Concealer",
                    color: "#e6c0a7",
                    image: "https://kosas.com/cdn/shop/files/RC2024_07_vessel.jpg?v=1770932035&width=1240",
                    price: 155
                },
                {
                    number: "7.3N",
                    name: "Neutral",
                    description: "KOSAS Revealer Concealer",
                    color: "#e6c0a7",
                    image: "https://kosas.com/cdn/shop/files/RC2024_7.3_vessel.jpg?v=1770932035&width=1240",
                    price: 155
                },
                {
                    number: "8.7N",
                    name: "Neutral",
                    description: "KOSAS Revealer Concealer",
                    color: "#e6c0a7",
                    image: "https://kosas.com/cdn/shop/files/RC2024_8.7_vessel.jpg?v=1770932035&width=1240",
                    price: 155
                }
            ],

            Olive: [
                {
                    number: "01O",
                    name: "Olive",
                    description: "KOSAS Revealer Concealer",
                    color: "#d6b892",
                    image: nyxConcealerImage,
                    price: 155
                },
                {
                    number: "03O",
                    name: "Olive",
                    description: "KOSAS Revealer Concealer",
                    color: "#c5a27a",
                    image: nyxConcealerImage,
                    price: 155
                }
            ]

        }
    }

};

// =========================================
// RENDER SHADES
// =========================================

function renderShades() {
    if (!shadesGrid || !selectedProduct || !selectedUndertone) return;

    const t = translations[currentLanguage];
    const items = products[selectedProduct]?.shades?.[selectedUndertone] || [];

    const selectedProductEl = document.getElementById("selectedProduct");
    const selectedUndertoneEl = document.getElementById("selectedUndertone");

    if (selectedProductEl) {
        selectedProductEl.textContent =
            selectedProduct === "foundation" ? t.productNameFoundation : t.productNameConcealer;
    }

    if (selectedUndertoneEl) {
        selectedUndertoneEl.textContent = t.undertones[selectedUndertone] || selectedUndertone;
    }

    shadesGrid.innerHTML = items.map(item => {
        const imgSrc = item.image || item.iamge || item.Image || "";
        return `
            <article class="shade-card">
                ${imgSrc ? `
                    <div class="shade-product-image">
                        <img src="${imgSrc}" alt="${item.name} ${item.number}">
                    </div>
                ` : ""}
                <span class="shade-number">${t.shadeWord} ${item.number}</span>
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <span class="shade-price">${item.price} ${t.currency}</span>
            </article>
        `;
    }).join("");
}

// =========================================
// LANGUAGE & NAVIGATION WIRING
// =========================================

function applyMakeupLanguage(nextLang) {
    currentLanguage = nextLang === "en" ? "en" : "ar";
    localStorage.setItem("siteLang", currentLanguage);

    const t = translations[currentLanguage];
    const rootHtml = html || document.documentElement;
    rootHtml.lang = currentLanguage;
    rootHtml.dir = currentLanguage === "ar" ? "rtl" : "ltr";
    rootHtml.className = `lang-${currentLanguage}`;

    const btn = document.getElementById("langBtn");
    if (btn) {
        btn.textContent = currentLanguage === "ar" ? "E" : "ع";
    }

    const navMap = {
        "link-test": t.test,
        "link-porosity": t.porosity,
        "link-products": t.makeup,
        "link-palette": t.colors,
        "link-hair": t.hair
    };

    Object.entries(navMap).forEach(([id, label]) => {
        const el = document.getElementById(id);
        if (el) el.textContent = label;
    });

    const textIds = [
        "eyebrow", "pageTitle", "pageSubtitle",
        "productHeading", "productDescription",
        "foundationTitle", "foundationText", "foundationCategory", "foundationExplore",
        "concealerTitle", "concealerText", "concealerCategory", "concealerExplore",
        "undertoneHeading", "undertoneDescription",
        "coolName", "warmName", "neutralName", "oliveName",
        "backProductsText", "backUndertonesText",
        "shadeEyebrow", "shadesTitle", "shadesDescription",
        "shadeNote", "footer-text"
    ];

    textIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el && t[id] !== undefined) {
            el.textContent = t[id];
        }
    });

    if (selectedProduct && selectedUndertone) {
        renderShades();
    }
}

// =========================================
// SECTION NAVIGATION & EVENTS
// =========================================

productCards.forEach(card => {
    card.addEventListener("click", () => {
        selectedProduct = card.dataset.product;
        productSection?.classList.add("hidden-section");
        undertoneSection?.classList.remove("hidden-section");
        shadesSection?.classList.add("hidden-section");
    });
});

undertoneCards.forEach(card => {
    card.addEventListener("click", () => {
        selectedUndertone = card.dataset.undertone;
        undertoneSection?.classList.add("hidden-section");
        shadesSection?.classList.remove("hidden-section");
        renderShades();
    });
});

backToProducts?.addEventListener("click", () => {
    selectedUndertone = null;
    undertoneSection?.classList.add("hidden-section");
    shadesSection?.classList.add("hidden-section");
    productSection?.classList.remove("hidden-section");
});

backToUndertones?.addEventListener("click", () => {
    shadesSection?.classList.add("hidden-section");
    undertoneSection?.classList.remove("hidden-section");
});

document.addEventListener("click", (event) => {
    const clickedLang = event.target.closest("#langBtn");
    if (clickedLang) {
        applyMakeupLanguage(currentLanguage === "ar" ? "en" : "ar");
        return;
    }

    const clickedMenu = event.target.closest("#menuBtn");
    const navEl = document.getElementById("mainNav") || document.getElementById("nav");
    const menuEl = document.getElementById("menuBtn");
    if (clickedMenu && navEl && menuEl) {
        navEl.classList.toggle("active");
        navEl.classList.toggle("open");
        menuEl.classList.toggle("active");
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const saved = localStorage.getItem("siteLang");
    applyMakeupLanguage(saved === "en" || saved === "ar" ? saved : currentLanguage);
});