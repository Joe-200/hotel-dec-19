import { Component, AfterViewInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { RouterOutlet } from "@angular/router";
import { RouterLink } from '@angular/router'; // <-- Must be imported
import { NgIf } from '@angular/common';
import { CommonModule } from '@angular/common';
import { OnInit } from '@angular/core';
declare const Swiper: any;

interface TranslationKeys {
  [key: string]: string;
}

interface Translations {
  en: TranslationKeys;
  ar: TranslationKeys;
}

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

@Component({
  selector: 'app-main',
  templateUrl: './main.html',
  styleUrls: ['./main.css'],
  imports: [ RouterOutlet , NgIf, CommonModule, RouterLink]
})
export class Main implements AfterViewInit,OnInit , OnDestroy {
  
  @ViewChild('videoContainer') videoContainer!: ElementRef;
  @ViewChild('heroSection') heroSection!: ElementRef;
  @ViewChild('lookText') lookText!: ElementRef;
  @ViewChild('beyondText') beyondText!: ElementRef;
  @ViewChild('trueText') trueText!: ElementRef;
  @ViewChild('gallery') gallery!: ElementRef;
  @ViewChild('vision') vision!: ElementRef;
  @ViewChild('vision1') vision1!: ElementRef;
  @ViewChild('vision2') vision2!: ElementRef;
    @ViewChild('vision3') vision3!: ElementRef;


  private onScrollHandler = this.onScroll.bind(this);
  private onWindowClickHandler = this.onWindowClick.bind(this);
  private observers: IntersectionObserver[] = [];
  private currentLanguage = 'en';
private readonly FIXED_HEADER_HEIGHT: number = 80;
constructor() { }
ngOnInit(): void {
  }


  scrollToDiv(targetSelector: string): void {
        const targetElement = document.querySelector(targetSelector);
if (targetElement) {
        const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
        const finalScrollPosition = elementPosition - this.FIXED_HEADER_HEIGHT;
        window.scrollTo({
            top: finalScrollPosition,
            behavior: 'smooth'});
        setTimeout(() => {
             if (typeof ScrollTrigger !== 'undefined') {
                ScrollTrigger.refresh(true);
                console.log('Native scroll complete and ScrollTrigger refreshed.');
             }
        }, 400000);
    }
  }




  // Full translations object with proper typing
  private translations: Translations = {
    en: {
      home: "HOME",
      rooms: "Suites",
      dining: "FACILITIES",
      offers: "OFFERS",
      events: "EVENTS",
      gallery: "GALLERY",
      experience:"EXPERIENCE",
      loyality:"LOYALITY",
      activity:"ACTIVITIES",
      faq:"FAQ" ,
      reviews:"REVIEWS",
      contacts:"CONTACT US",
      facilities:"FACILITIES" ,
      about: "ABOUT US",
      login: "Login",
      signup: "Sign Up",
      myProfile: "My Profile",
      bookings: "Bookings",
      logout: "Logout",
      luxuryRedefined: "Luxury Redefined",
      loginTitle: "Login to Your Account",
      emailLabel: "Email Address",
      passwordLabel: "Password",
      loginBtn: "Login",
      noAccount: "Don't have an account?",
      signupLink: "Sign Up",
      signupTitle: "Create Your Account",
      firstNameLabel: "First Name",
      lastNameLabel: "Last Name",
      confirmPasswordLabel: "Confirm Password",
      createAccountBtn: "Create Account",
      hasAccount: "Already have an account?",
      loginLink: "Login",
      heroTitle: "<span>Luxury</span> Redefined",
      heroDesc: "Experience unparalleled elegance and sophistication at Cairo's premier luxury destination",
      discoverWorld: "Discover Our World",
      checkin: "CHECK-IN",
      checkout: "CHECK-OUT",
      guests: "GUESTS",
      guest1a: "1 Adult",
      guest2a: "2 Adults",
      guest2a1c: "2 Adults, 1 Child",
      guest2a2c: "2 Adults, 2 Children",
      promo: "PROMO CODE",
      promoPlaceholder: "Optional",
      checkAvail: "Check Availability",
      checkRates: "Check Rates",
      elegantAccommodations: "Elegant Accommodations",
      elegantDesc: "Discover our collection of meticulously designed rooms and suites",
      deluxeSuite: "Deluxe Suite",
      deluxeSuiteDesc: "Indulge in breathtaking views from your private sanctuary, featuring a spacious living area and premium amenities.",
      exploreSuite: "Explore Suite",
      execKingRoom: "One Bedroom Suite",
      execKingRoomDesc: "Experience refined luxury with our elegantly appointed Executive King Room, featuring a comfortable sitting area and premium amenities.",
      exploreRoom: "Explore Room",
      presidentialSuite: "Two Bedroom Suite",
      presidentialSuiteDesc: "The epitome of luxury, our Presidential Suite offers expansive living spaces, a private dining room, and panoramic views of Cairo.",
      discoverHotel: "Discover Your Hotel",
      discoverHotelDesc: "Experience the exceptional amenities and services at Villa Misk Hotel",
      poolExperience: "Luxury Pool Experience",
      poolExperienceDesc: "Relax by our temperature-controlled outdoor pool with stunning city views and premium service.",
      learnMore: "Learn More",
      spaTitle: "Willow Stream Spa",
      spaDesc: "Escape to our luxurious spa for rejuvenating treatments and therapies designed to restore balance and vitality.",
      fitnessCenterTitle: "Fitness Center",
      fitnessCenterDesc: "Stay active during your stay with our state-of-the-art fitness equipment and personal training services.",
      loyaltyTitle: "Our Loyalty Program",
      loyaltyDesc: "Join our exclusive loyalty program and unlock a world of benefits.",
      silverTier: "Silver",
      coreBenefits: "Core Benefits",
      benefitMemberRates: "Exclusive member rates",
      benefitWifi: "Complimentary Wi-Fi",
      benefitPriorityCheckin: "Priority check-in line",
      benefitLateCheckout: "Late check-out upon availability",
      benefitMemberSupport: "Dedicated member support",
      benefitEarnPoints: "Earn points on stays & dining",
      joinNow: "Join Now",
      goldTier: "Gold",
      allSilverPlus: "All Silver benefits, plus:",
      benefitRoomUpgrade: "Room upgrade upon availability",
      benefitWelcomeAmenity: "Welcome amenity on arrival",
      benefitBonus25: "25% bonus points on all stays",
      benefitEarlyCheckin: "Early check-in upon availability",
      benefitWelcomeDrink: "A complimentary welcome drink",
      benefitPartnerOffers: "Exclusive partner offers",
      platinumTier: "Platinum",
      allGoldPlus: "All Gold benefits, plus:",
      benefitGuaranteedUpgrade: "Guaranteed room upgrade",
      benefitLoungeAccess: "Exclusive access to Executive Lounge",
      benefitBonus50: "50% bonus points on all stays",
      benefitBreakfast: "Complimentary daily breakfast",
      benefitSpaAccess: "Free access to spa facilities",
      benefitConcierge: "Personalized concierge service",
      galleryTitle: "Our Gallery",
      galleryDesc: "Explore the beauty and elegance of Villa Misk Hotel",
      catAll: "All",
      catRooms: "Rooms & Suites",
      catDining: "Dining",
      catAmenities: "Amenities",
      catEvents: "Events",
      grandLobby: "Grand Lobby",
      grandLobbyDesc: "Where elegance meets comfort.",
      deluxeRoom: "Deluxe Room",
      deluxeRoomDesc: "Your private sanctuary.",
      poolside: "Poolside",
      poolsideDesc: "Relax and unwind.",
      hotelExterior: "Hotel Exterior",
      hotelExteriorDesc: "A modern oasis.",
      fitnessCenterDescGallery: "Stay active during your stay.",
      fineDining: "Fine Dining",
      fineDiningDesc: "A culinary journey.",
      suiteBathroom: "Suite Bathroom",
      suiteBathroomDesc: "Luxury in every detail.",
      weddings: "Weddings",
      weddingsDesc: "Unforgettable moments.",
      paymentMethods: "Payment Methods",
      paymentMethodsDesc: "We accept a variety of payment options for your convenience",
      visa: "Visa",
      mastercard: "Mastercard",
      amex: "American Express",
      paypal: "PayPal",
      cash: "Cash",
      partnersTitle: "Our Partners",
      partnersDesc: "We collaborate with world-class brands to enhance your experience",
      guestExperiences: "Guest Experiences",
      guestExperiencesDesc: "Discover what our valued guests have to say about their stay at Villa Misk Hotel",
      review1: "Our stay at Villa Misk Hotel was absolutely exceptional. The attention to detail, impeccable service, and breathtaking views made our anniversary celebration truly unforgettable. We especially enjoyed the world-class dining experiences.",
      reviewer1Name: "Robert Johnson",
      reviewer1Location: "London, UK",
      review2: "The luxury spa experience was beyond compare. The therapists were highly skilled, and the facilities were pristine. Combined with the stunning pool area and attentive staff, this was the rejuvenating getaway we needed.",
      reviewer2Name: "Sarah Williams",
      reviewer2Location: "New York, USA",
      review3: "As a business traveler, I appreciate efficiency combined with luxury. Villa Misk Hotel delivered on both fronts. The executive lounge, meeting facilities, and high-speed internet made working a pleasure amidst the stunning surroundings.",
      reviewer3Name: "James Chen",
      reviewer3Location: "Singapore",
      faqTitle: "Frequently Asked Questions",
      faqDesc: "Find answers to common questions about your stay at Villa Misk Hotel",
      faq1q: "How can I make a reservation?",
      faq1a: "You can book directly through our official website, by phone, or via authorized travel partners.",
      faq2q: "What payment methods do you accept?",
      faq2a: "We accept major credit cards, debit cards, and approved digital payment methods. Some reservations may require a security deposit as guarantee, T&C applied.",
      faq3q: "Can I modify or cancel my reservation?",
      faq3a: "Yes. Policies vary depending on your booking type and rate. Please refer to your confirmation email or contact our reservation team for assistance.",
      faq4q: "Do you offer group bookings?",
      faq4a: "Yes, we offer special rates and services for group bookings. Please contact our sales team for details.",
      faq5q: "What are your check-in and check-out times?",
      faq5a: "Check-in starts at 3:00 PM, and check-out is at 12:00 PM.",
      faq6q: "Do you offer early check-in or late check-out?",
      faq6a: "Yes, subject to availability. Additional fees may apply.",
      faq7q: "Do I need an ID or deposit at check-in?",
      faq7a: "A valid photo ID are required at check-in for verification and security purposes.",
      faq8q: "Are your rooms non-smoking?",
      faq8a: "Yes, all guest rooms and indoor areas are 100% smoke-free. Designated smoking areas are available outdoors.",
      faq9q: "Do you offer Wi-Fi?",
      faq9a: "Complimentary high-speed Wi-Fi is available throughout the property.",
      faq10q: "Are pets allowed?",
      faq10a: "Any pets are not allowed at all times.",
      faq11q: "Do the rooms include a minibar, safe, and TV?",
      faq11a: "Yes, all rooms come equipped with an in-room safe, flat-screen TV, and essential amenities.",
      faq12q: "Do you have a pool, spa, or fitness center?",
      faq12a: "Yes, we offer a fully equipped fitness center and an indoor temperature controlled swimming pool for guests.",
      faq13q: "Do you provide airport shuttle service?",
      faq13a: "Vehicle service are available upon request at scheduled times. Fees applied at an outsourced car services provider.",
      faq14q: "Is parking available?",
      faq14a: "Yes, self-parking are available.",
      faq15q: "Do you offer laundry service?",
      faq15a: "Yes, daily laundry and dry-cleaning services are available outsourced.",
      faq16q: "How far is the hotel from the airport or city center?",
      faq16a: "The hotel is conveniently located within minutes of major landmarks and transportation hubs. Please check our Location page for directions.",
      faq17q: "Are taxis or public transportation easily accessible?",
      faq17a: "Yes, taxis, rideshare services, and public transit options are available nearby.",
      faq18q: "What is your child policy?",
      faq18a: "Children are welcome. Some room types allow free stays for children under a certain age. Please contact us for details.",
      faq19q: "What is your smoking policy?",
      faq19a: "Smoking is not permitted inside the hotel. Fees may apply for violations.",
      faq20q: "What is your lost & found policy?",
      faq20a: "Items left behind are logged and stored for a limited time. Contact the front desk for assistance.",
      highlightTitle: "<span> Luxury</span>, where ancient wonders meet modern comfort.",
      highlightDesc: "Enjoy the upscale position of the magnificent Olaya location, in the heart of Khobar and Dhahran. This luxurious and exclusive hotel, Villa Misk Hotel Suites presents a new concept of upscale living as this luxury hotel strikes the perfect balance between elegance and comfort. The hotel is an ideal base for exploring the city, and is a gateway to the city's best and largest shopping complexes.",
      unforgettableExp: "Unforgettable Experiences",
      unforgettableExpDesc: "Discover the exceptional amenities and services at Villa Misk Hotel",
      outdoorPool: "Outdoor Pool",
      outdoorPoolDesc: "Relax by our temperature-controlled outdoor pool with stunning city views and premium service.",
      journeyTitle: "Embark on a journey of extravagant delights",
      journeyDesc: "Our Villa Misk Hotel Heartists, with their flawless service, pride themselves on making your luxury stay in Cairo truly exceptional. Each of our guest rooms and suites is a private sanctuary, complete with Art Deco design elements and inspiring city views, while thoughtful amenities throughout the hotel range from a beauty salon to a fully equipped fitness center.",
      seeAllPhotos: "See All Photos",
      guestServices: "Guest Services",
      guestServicesDesc: "Exceptional amenities for the discerning traveler",
      guestServicesCardTitle: "INDOOR POOL",
      guestServicesCardDesc: "Immerse yourself in serene elegance with our heated indoor pool, designed for year-round indulgence.",
      mapContactsCardTitle: "GYM",
      mapContactsCardDesc: "Elevate your wellness journey in our state-of-the-art fitness studio.",
      cateringCardTitle: "WI-FI",
      cateringCardDesc: "Stay seamlessly connected with our high-speed, complimentary Wi-Fi.",
      servicecard1:"HANDICAPPED FACILITIES",
      servicecard1p:"Experience exceptional comfort with our fully accessible, thoughtfully designed handicap facilities.",
      servicecard2:"MOSQUE",
      servicecard2p:"Find peace and tranquility with our on-site mosque, offering a serene space for reflection and prayer.",
      servicecard3:"PARKING",
      servicecard3p:"Enjoy effortless convenience with our secure, valet-assisted parking services.",
      servicecard4:"LAUNDRY",
      servicecard4p:"Maintain your pristine appearance with our impeccable laundry and shoe cleaning services, tailored for your comfort.",
      servicecard5:"VAULTS",
      servicecard5p:"Safeguard your valuables with our secure, private vaults for peace of mind during your stay.",
      happeningsTitle: "Happenings at Villa Misk Hotel",
      happeningsDesc: "Villa Misk Hotel is always buzzing with excitement! Our social calendar is packed with extravagant celebrations and community service events to make your holiday truly unforgettable.",
      summerEntertainment: "Summer Entertainment",
      summerEntertainmentDesc: "With daily local entertainment showcasing Egyptian nights with oriental vibes, experience summer on the banks at our 5-star hotel in Cairo.",
      contactUs: "Contact Us",
      contactUsDesc: "Get in touch with our team for reservations and inquiries",
      hotelLocation: "HOTEL LOCATION",
      address: "Address",
      addressValue: "Al Olaya, Al Khobar 34447, Saudi Arabia",
      parkingLot: "Parking Lot",
      parkingDetails: "Details",
      parkingIncluded: "Parking included",
      hotelContact: "HOTEL CONTACT",
      telephone: "Telephone",
      telValue: "+966 053 123 3346",
      email: "Email",
      emailValue: "reservation@villamiskhotels.com",
      tollFree: "TOLL FREE ROOM RESERVATION",
      tollFreeValue: "+966 056 224 6775",
      velvetHotel: "Villa Misk Hotel",
      footerAddr1: "Al Olaya, Al Khobar 34447",
      footerAddr2: "Al Khobar, Saudi",
      footerPhone: "+966 053 123 3346",
      footerEmail: "reservation@villamiskhotels.com",
      explore: "Explore",
      footerAccommodations: "Accommodations",
      footerDining: "Dining",
      footerSpa: "Spa & Wellness",
      footerMeetings: "Meetings & Events",
      footerOffers: "Special Offers",
      connect: "Connect With Us",
      facebook: "Facebook",
      tiktok: "Tiktok",
      snapchat: "Snapchat",
      instagram: "Instagram",
      twitter: "Twitter",
      linkedin: "LinkedIn",
      newsletter: "Newsletter",
      newsletterDesc: "Subscribe to our newsletter for exclusive offers and updates.",
      newsletterPlaceholder: "Your Email Address",
      subscribe: "Subscribe",
      copyright: "© 2025 Villa Misk Hotel. All Rights Reserved.",
      discoverMoments: "Discover Our Moments",
      discoverMomentsDesc: "A glimpse into the experiences that await you",
      sliderTitle1: "Timeless Elegance",
      sliderDesc1: "Discover our historic and beautifully restored lobby",
      sliderTitle2: "Luxury Suites",
      sliderDesc2: "Unmatched comfort and sophisticated design awaits",
      sliderTitle3: "Gourmet Dining",
      sliderDesc3: "A taste of perfection from our world-class chefs",
      sliderTitle4: "Relaxation Redefined",
      sliderDesc4: "Unwind by our serene and luxurious poolside",
      sliderTitle5: "Wellness Center",
      sliderDesc5: "Rejuvenate your body and mind at our fitness center"
    },
    ar: {
      home: "الرئيسية",
      rooms: "الغرف",
      dining: "المطاعم",
      offers: "العروض",
      events: "الفعاليات",
      gallery: "المعرض",
      about: "من نحن",
      login: "تسجيل الدخول",
      signup: "إنشاء حساب",
      myProfile: "ملفي الشخصي",
      bookings: "حجوزاتي",
      logout: "تسجيل الخروج",
      luxuryRedefined: "الفخامة معاد تعريفها",
      loginTitle: "تسجيل الدخول إلى حسابك",
      emailLabel: "البريد الإلكتروني",
      passwordLabel: "كلمة المرور",
      loginBtn: "تسجيل الدخول",
      noAccount: "ليس لديك حساب؟",
      signupLink: "إنشاء حساب",
      signupTitle: "إنشاء حسابك",
      firstNameLabel: "الاسم الأول",
      lastNameLabel: "اسم العائلة",
      confirmPasswordLabel: "تأكيد كلمة المرور",
      createAccountBtn: "إنشاء حساب",
      hasAccount: "هل لديك حساب بالفعل؟",
      loginLink: "تسجيل الدخول",
      heroTitle: "<span>الفخامة</span> مُعاد تعريفها",
      heroDesc: "اختبر أناقة لا مثيل لها في وجهة القاهرة الفاخرة الأولى",
      discoverWorld: "اكتشف عالمنا",
      checkin: "تسجيل الوصول",
      checkout: "تسجيل المغادرة",
      guests: "النزلاء",
      guest1a: "شخص بالغ واحد",
      guest2a: "شخصان بالغان",
      guest2a1c: "شخصان بالغان، طفل واحد",
      guest2a2c: "شخصان بالغان، طفلان",
      promo: "رمز العرض",
      promoPlaceholder: "اختياري",
      checkAvail: "التحقق من التوافر",
      checkRates: "تحقق من الأسعار",
      elegantAccommodations: "إقامات أنيقة",
      elegantDesc: "اكتشف مجموعتنا من الغرف والأجنحة المصممة بعناية",
      deluxeSuite: "جناح ديلوكس",
      deluxeSuiteDesc: "انغمس في إطلالات خلابة من ملاذك الخاص، الذي يضم منطقة معيشة واسعة ووسائل راحة فاخرة.",
      exploreSuite: "استكشف الجناح",
      execKingRoom: "غرفة كينج تنفيذية",
      execKingRoomDesc: "جرب الفخامة الراقية مع غرفتنا الكينج التنفيذية المعينة بأناقة، والتي تتميز بمنطقة جلوس مريحة ووسائل راحة ممتازة.",
      exploreRoom: "استكشف الغرفة",
      presidentialSuite: "الجناح الرئاسي",
      presidentialSuiteDesc: "مثال الفخامة، يوفر جناحنا الرئاسي مساحات معيشة واسعة وغرفة طعام خاصة وإطلالات بانورامية على القاهرة.",
      discoverHotel: "اكتشف فندقك",
      discoverHotelDesc: "جرب وسائل الراحة والخدمات الاستثنائية في فندق فيلفيت",
      poolExperience: "تجربة المسبح الفاخرة",
      poolExperienceDesc: "استرخ بجانب حمام السباحة الخارجي الذي يتم التحكم في درجة حرارته مع إطلالات خلابة على المدينة وخدمة ممتازة.",
      learnMore: "اعرف المزيد",
      spaTitle: "سبا ويلو ستريم",
      spaDesc: "اهرب إلى منتجعنا الصحي الفاخر للاستمتاع بعلاجات وعلاجات تجديد الشباب المصممة لاستعادة التوازن والحيوية.",
      fitnessCenterTitle: "مركز اللياقة البدنية",
      fitnessCenterDesc: "حافظ على نشاطك أثناء إقامتك من خلال أحدث معدات اللياقة البدنية وخدمات التدريب الشخصي.",
      loyaltyTitle: "برنامج الولاء الخاص بنا",
      loyaltyDesc: "انضم إلى برنامج الولاء الحصري الخاص بنا وافتح عالمًا من المزايا.",
      silverTier: "الفضية",
      coreBenefits: "المزايا الأساسية",
      benefitMemberRates: "أسعار حصرية للأعضاء",
      benefitWifi: "واي فاي مجاني",
      benefitPriorityCheckin: "طابور تسجيل وصول ذو أولوية",
      benefitLateCheckout: "تسجيل مغادرة متأخر حسب التوافر",
      benefitMemberSupport: "دعم مخصص للأعضاء",
      benefitEarnPoints: "اكسب نقاطًا على الإقامات وتناول الطعام",
      joinNow: "انضم الآن",
      goldTier: "الذهبية",
      allSilverPlus: "جميع مزايا الفئة الفضية، بالإضافة إلى:",
      benefitRoomUpgrade: "ترقية الغرفة حسب التوافر",
      benefitWelcomeAmenity: "هدية ترحيبية عند الوصول",
      benefitBonus25: "25٪ نقاط إضافية على جميع الإقامات",
      benefitEarlyCheckin: "تسجيل وصول مبكر حسب التوافر",
      benefitWelcomeDrink: "مشروب ترحيبي مجاني",
      benefitPartnerOffers: "عروض حصرية من الشركاء",
      platinumTier: "البلاتينية",
      allGoldPlus: "جميع مزايا الفئة الذهبية، بالإضافة إلى:",
      benefitGuaranteedUpgrade: "ترقية مضمونة للغرفة",
      benefitLoungeAccess: "دخول حصري إلى الصالة التنفيذية",
      benefitBonus50: "50٪ نقاط إضافية على جميع الإقامات",
      benefitBreakfast: "إفطار يومي مجاني",
      benefitSpaAccess: "دخول مجاني لمرافق السبا",
      benefitConcierge: "خدمة كونسيرج شخصية",
      galleryTitle: "معرض الصور",
      galleryDesc: "استكشف جمال وأناقة فندق فيلفيت",
      catAll: "الكل",
      catRooms: "الغرف والأجنحة",
      catDining: "المطاعم",
      catAmenities: "وسائل الراحة",
      catEvents: "الفعاليات",
      grandLobby: "البهو الكبير",
      grandLobbyDesc: "حيث تلتقي الأناقة بالراحة.",
      deluxeRoom: "غرفة ديلوكس",
      deluxeRoomDesc: "ملاذك الخاص.",
      poolside: "بجوار المسبح",
      poolsideDesc: "استرخِ وهدئ أعصابك.",
      hotelExterior: "واجهة الفندق",
      hotelExteriorDesc: "واحة عصرية.",
      fitnessCenterDescGallery: "حافظ على نشاطك أثناء إقامتك.",
      fineDining: "عشاء فاخر",
      fineDiningDesc: "رحلة طهي.",
      suiteBathroom: "حمام الجناح",
      suiteBathroomDesc: "الفخامة في كل تفصيلة.",
      weddings: "حفلات الزفاف",
      weddingsDesc: "لحظات لا تُنسى.",
      paymentMethods: "طرق الدفع",
      paymentMethodsDesc: "نقبل مجموعة متنوعة من خيارات الدفع لراحتك",
      visa: "فيزا",
      mastercard: "ماستركارد",
      amex: "أمريكان إكسبريس",
      paypal: "باي بال",
      cash: "نقداً",
      partnersTitle: "شركاؤنا",
      partnersDesc: "نتعاون مع علامات تجارية عالمية لتعزيز تجربتك",
      guestExperiences: "تجارب الضيوف",
      guestExperiencesDesc: "اكتشف ما يقوله ضيوفنا الكرام عن إقامتهم في فندق فيلفيت",
      review1: "كانت إقامتنا في فندق فيلفيت استثنائية بكل المقاييس. الاهتمام بالتفاصيل والخدمة التي لا تشوبها شائبة والمناظر الخلابة جعلت احتفالنا بالذكرى السنوية لا يُنسى حقًا. لقد استمتعنا بشكل خاص بتجارب تناول الطعام ذات المستوى العالمي.",
      reviewer1Name: "روبرت جونسون",
      reviewer1Location: "لندن، المملكة المتحدة",
      review2: "كانت تجربة السبا الفاخرة لا تضاهى. كان المعالجون على درجة عالية من المهارة، وكانت المرافق نقية. إلى جانب منطقة المسبح المذهلة والموظفين اليقظين، كانت هذه هي الإجازة المجددة التي كنا بحاجة إليها.",
      reviewer2Name: "سارة ويليامز",
      reviewer2Location: "نيويورك، الولايات المتحدة الأمريكية",
      review3: "كمسافر بغرض العمل، أقدر الكفاءة جنبًا إلى جنب مع الفخامة. لقد حقق فندق فيلفيت كلا الأمرين. جعلت الصالة التنفيذية ومرافق الاجتماعات والإنترنت عالي السرعة العمل متعة وسط المناطق المحيطة المذهلة.",
      reviewer3Name: "جيمس تشين",
      reviewer3Location: "سنغافورة",
      faqTitle: "الأسئلة الشائعة",
      faqDesc: "ابحث عن إجابات للأسئلة الشائعة حول إقامتك في فندق فيلفيت",
      faq1q: "ما هو وقت تسجيل الوصول والمغادرة؟",
      faq1a: "وقت تسجيل الوصول هو الساعة 3:00 مساءً وتسجيل المغادرة الساعة 12:00 ظهرًا. قد يكون تسجيل الوصول المبكر وتسجيل المغادرة المتأخر متاحين عند الطلب، حسب التوافر والرسوم الإضافية.",
      faq2q: "هل توفرون خدمة النقل من المطار؟",
      faq2a: "نعم، نحن نقدم خدمات نقل المطار الفاخرة. يرجى الاتصال بفريق الكونسيرج لدينا قبل 24 ساعة على الأقل من وصولك لترتيب هذه الخدمة. تطبق رسوم إضافية.",
      faq3q: "هل الفندق مناسب لفعاليات الأعمال؟",
      faq3a: "بالتأكيد. نحن نقدم أحدث مرافق الاجتماعات والفعاليات التي تتسع لما يصل إلى 500 ضيف. سيضمن فريق الفعاليات المخصص لدينا تنفيذ اجتماع عملك أو مؤتمرك بشكل لا تشوبه شائبة.",
      faq4q: "ما هي خيارات تناول الطعام المتاحة؟",
      faq4a: "نحن نقدم تجارب طعام متعددة بما في ذلك المأكولات العالمية في مطعمنا الرئيسي، والمأكولات الفيتنامية الأصيلة في سايغون، والمأكولات اليابانية المشهورة عالميًا في نوبو، والكوكتيلات المصنوعة يدويًا في بار 88 مع إطلالات خلابة.",
      faq5q: "هل لديكم مرافق للأطفال؟",
      faq5a: "نعم، نحن مناسبون للعائلات. نقدم أنشطة للأطفال، وخدمات مجالسة الأطفال، وقوائم طعام مناسبة للأطفال، وغرف متصلة للعائلات. يرجى إبلاغنا بأي احتياجات محددة عند إجراء الحجز.",
      faq6q: "ما هي إجراءات السلامة المتبعة؟",
      faq6a: "سلامة الضيوف هي أولويتنا. لدينا أمن على مدار 24 ساعة، وأنظمة مراقبة، وخزائن في الغرف، وموظفون مدربون. كما نتبع جميع بروتوكولات الصحة والسلامة الموصى بها لضمان بيئة آمنة لجميع الضيوف.",
      faq7q: "هل أحتاج إلى بطاقة هوية أو وديعة عند تسجيل الوصول",
      faq7a: "هل أحتاج إلى بطاقة هوية أو وديعة عند تسجيل الوصول",
      faq8q: "هل أحتاج إلى بطاقة هوية أو وديعة عند تسجيل الوصول",
      faq8a: "هل أحتاج إلى بطاقة هوية أو وديعة عند تسجيل الوصول",
      faq9q: "هل أحتاج إلى بطاقة هوية أو وديعة عند تسجيل الوصول",
      faq9a: "هل أحتاج إلى بطاقة هوية أو وديعة عند تسجيل الوصول",
      faq10q: "هل أحتاج إلى بطاقة هوية أو وديعة عند تسجيل الوصول",
      faq10a: "هل أحتاج إلى بطاقة هوية أو وديعة عند تسجيل الوصول",
      faq11q: "هل أحتاج إلى بطاقة هوية أو وديعة عند تسجيل الوصول",
      faq11a: "هل أحتاج إلى بطاقة هوية أو وديعة عند تسجيل الوصول",
      faq12q: "هل أحتاج إلى بطاقة هوية أو وديعة عند تسجيل الوصول",
      faq12a: "هل أحتاج إلى بطاقة هوية أو وديعة عند تسجيل الوصول",
      faq13q: "هل أحتاج إلى بطاقة هوية أو وديعة عند تسجيل الوصول",
      faq13a: "هل أحتاج إلى بطاقة هوية أو وديعة عند تسجيل الوصول",
      faq14q: "هل أحتاج إلى بطاقة هوية أو وديعة عند تسجيل الوصول",
      faq14a: "هل أحتاج إلى بطاقة هوية أو وديعة عند تسجيل الوصول",
      faq15q: "هل أحتاج إلى بطاقة هوية أو وديعة عند تسجيل الوصول",
      faq15a: "هل أحتاج إلى بطاقة هوية أو وديعة عند تسجيل الوصول",
      faq16q: "هل أحتاج إلى بطاقة هوية أو وديعة عند تسجيل الوصول",
      faq16a: "هل أحتاج إلى بطاقة هوية أو وديعة عند تسجيل الوصول",
      faq17q: "هل أحتاج إلى بطاقة هوية أو وديعة عند تسجيل الوصول",
      faq17a: "هل أحتاج إلى بطاقة هوية أو وديعة عند تسجيل الوصول",
      faq18q: "هل أحتاج إلى بطاقة هوية أو وديعة عند تسجيل الوصول",
      faq18a: "هل أحتاج إلى بطاقة هوية أو وديعة عند تسجيل الوصول",
      faq19q: "هل أحتاج إلى بطاقة هوية أو وديعة عند تسجيل الوصول",
      faq19a: "هل أحتاج إلى بطاقة هوية أو وديعة عند تسجيل الوصول",
      faq20q: "هل أحتاج إلى بطاقة هوية أو وديعة عند تسجيل الوصول",
      faq20a: "هل أحتاج إلى بطاقة هوية أو وديعة عند تسجيل الوصول",
      highlightTitle: "<span>الفخامة</span>، حيث تلتقي العجائب القديمة بالراحة الحديثة.",
      highlightDesc: "اكتشف قلب القاهرة من المرتفعات المهيبة لغرفنا وأجنحتنا الفخمة البالغ عددها 553، بينما تنغمس في سيمفونية من النكهات العالمية والأطباق المحلية الشهية. انطلق في رحلة لا تُنسى إلى أهرامات الجيزة المذهلة، أو استسلم للهدوء في رحلة بحرية فاخرة.",
      unforgettableExp: "تجارب لا تُنسى",
      unforgettableExpDesc: "اكتشف وسائل الراحة والخدمات الاستثنائية في فندق فيلفيت",
      outdoorPool: "المسبح الخارجي",
      outdoorPoolDesc: "استرخ بجانب حمام السباحة الخارجي الذي يتم التحكم في درجة حرارته مع إطلالات خلابة على المدينة وخدمة ممتازة.",
      journeyTitle: "انطلق في رحلة من المسرات الفخمة",
      journeyDesc: "يفخر فنانو القلب في فندق فيلفيت، بخدمتهم التي لا تشوبها شائبة، بجعل إقامتك الفاخرة في القاهرة استثنائية حقًا. كل غرفة من غرف الضيوف والأجنحة لدينا هي ملاذ خاص، مكتمل بعناصر تصميم آرت ديكو وإطلالات ملهمة على المدينة، بينما تتراوح وسائل الراحة المدروسة في جميع أنحاء الفندق من صالون تجميل إلى مركز لياقة بدنية مجهز بالكامل.",
      seeAllPhotos: "شاهد كل الصور",
      guestServices: "خدمات الضيوف",
      guestServicesDesc: "وسائل راحة استثنائية للمسافر المميز",
      guestServicesCardTitle: "خدمات الضيوف",
      guestServicesCardDesc: "خدمة استثنائية مصممة خصيصًا لاحتياجاتك وتفضيلاتك",
      mapContactsCardTitle: "الخريطة وجهات الاتصال",
      mapContactsCardDesc: "اعثر على طريقك حول القاهرة بإرشاداتنا الشخصية",
      cateringCardTitle: "خدمات التموين",
      cateringCardDesc: "تجارب طعام رائعة لكل مناسبة وتفضيل",
      happeningsTitle: "ما يحدث في فندق فيلفيت",
      happeningsDesc: "فندق فيلفيت يعج دائمًا بالإثارة! تقويمنا الاجتماعي مليء بالاحتفالات الفخمة وفعاليات خدمة المجتمع لجعل عطلتك لا تُنسى حقًا.",
      summerEntertainment: "ترفيه صيفي",
      summerEntertainmentDesc: "مع الترفيه المحلي اليومي الذي يعرض ليالي مصرية بأجواء شرقية، جرب الصيف على ضفاف فندقنا ذي الـ 5 نجوم في القاهرة.",
      contactUs: "اتصل بنا",
      contactUsDesc: "تواصل مع فريقنا للحجوزات والاستفسارات",
      hotelLocation: "موقع الفندق",
      address: "العنوان",
      addressValue: "أبراج 2005 ب، كورنيش النيل، رملة بولاق 2466 القاهرة مصر",
      parkingLot: "موقف السيارات",
      parkingDetails: "تفاصيل",
      parkingIncluded: "يشمل موقف السيارات",
      hotelContact: "الاتصال بالفندق",
      telephone: "الهاتف",
      telValue: "+20 224619494",
      email: "البريد الإلكتروني",
      emailValue: "reservation@villamiskhotels.com",
      tollFree: "حجز الغرف عبر الهاتف المجاني",
      tollFreeValue: "+20 15 01692117",
      velvetHotel: "فندق فيلفيت",
      footerAddr1: "أبراج، 2005ب كورنيش النيل",
      footerAddr2: "القاهرة، مصر",
      footerPhone: "+20 2 2461 9494",
      footerEmail: "reservation@villamiskhotels.com",
      explore: "استكشف",
      footerAccommodations: "الإقامات",
      footerDining: "المطاعم",
      footerSpa: "السبا والعافية",
      footerMeetings: "الاجتماعات والفعاليات",
      footerOffers: "العروض الخاصة",
      connect: "تواصل معنا",
      facebook: "فيسبوك",
      instagram: "انستغرام",
      twitter: "تويتر",
      linkedin: "لينكد إن",
      newsletter: "النشرة الإخبارية",
      newsletterDesc: "اشترك في نشرتنا الإخبارية للحصول على عروض وتحديثات حصرية.",
      newsletterPlaceholder: "عنوان بريدك الإلكتروني",
      subscribe: "اشتراك",
      copyright: "© 2023 فندق فيلفيت. جميع الحقوق محفوظة.",
      discoverMoments: "اكتشف لحظاتنا",
      discoverMomentsDesc: "لمحة عن التجارب التي تنتظرك",
      sliderTitle1: "أناقة خالدة",
      sliderDesc1: "اكتشف ردهتنا التاريخية والمُرممة بشكل جميل",
      sliderTitle2: "أجنحة فاخرة",
      sliderDesc2: "راحة لا مثيل لها وتصميم متطور في انتظارك",
      sliderTitle3: "طعام شهي",
      sliderDesc3: "مذاق الكمال من طهاتنا العالميين",
      sliderTitle4: "استرخاء مُعاد تعريفه",
      sliderDesc4: "استرخ بجانب مسبحنا الهادئ والفاخر",
      sliderTitle5: "مركز العافية",
      sliderDesc5: "جدد شباب جسمك وعقلك في مركز اللياقة البدنية لدينا"
    }
  };



  
  @ViewChild('bgAudio') bgAudio!: ElementRef<HTMLAudioElement>;
  isPlaying = false;


  ngAfterViewInit(): void {

// ... inside ngAfterViewInit()

// --- Vision Section Pinning (1. Scrolling text effect) ---
// Note: This relies on the CSS changes in main.css that set text-section height to 100vh
// and uses flexbox to center its content.
if (this.vision && this.vision.nativeElement) {
    const visionItems = this.vision.nativeElement.querySelectorAll('.vision-item');

    visionItems.forEach((item: HTMLElement) => {
        const textSection = item.querySelector('.text-section');

        if (textSection) {
            ScrollTrigger.create({
                trigger: item,
                start: "top top", // Start pinning when the vision-item's top hits the viewport's top
                end: "bottom top", // End pinning when the vision-item's bottom leaves the viewport's top
                pin: textSection,
                pinSpacing: false, // Prevents extra margin/padding for the pinned element
                // The text is visually centered via the CSS change (justify-content: center).
                // The pin makes it stop at that centered position for the full duration of the media section scroll.
            });
        }
    });
}

// ... rest of ngAfterViewInit()

  ScrollTrigger.refresh();






  this.setupPreloader();
  this.setupHeaderScroll();
  this.setupSmartVideoLoading();
  this.setupOptimizedScrollHandling();
  


  window.scrollTo(0, 0);

  this.setupMinimalSlider(); 
  this.setupHeaderScrollEffect(); 

  this.setupScrollSmoother();
  this.setupLanguageDetection();
  this.setupPreloader();
  this.setupHeaderScroll();
  this.setupScrollToTop();
  this.setupRoomsSlider();
  this.setupFAQ();
  this.setupFadeInObserver();
  this.setupHeroAnimations();
  this.setupDropdownProfile();
  this.setupModals();
  this.setupLanguageSelector();
  this.setupSwiper();
  this.setupGSAPAnimations();
  this.setupBreathingBackground();
  this.setup3DCardEffects();
  this.setupScrollProgress();
  this.setupMenuAnimation();
  this.setupEnhancedPartners();
  this.setupFloatingBooking();
  this.setupRippleEffect();
  this.setupParallaxDepth();
  this.setupTypewriter(); 
  this.setupFloatingElements();
  this.setupMinimalRoomPopup();
  // NEW: Add performance optimizations
  this.setupLazyLoading();
  this.setupVideoOptimization();
  this.optimizeImages();
  this.optimizeCSS();

    this.setupMobileMenu();


     // Try autoplay after any user gesture
    window.addEventListener('click', () => this.tryAutoplay(), { once: true });
  }

  tryAutoplay() {
    const audio = this.bgAudio.nativeElement;

    audio.volume = 0.5; // optional
    audio.play()
      .then(() => this.isPlaying = true)
      .catch(err => console.log('Autoplay blocked until user interacts.'));
  }

  toggleAudio() {
    const audio = this.bgAudio.nativeElement;

    if (audio.paused) {
      audio.play();
      this.isPlaying = true;
    } else {
      audio.pause();
      this.isPlaying = false;
    }


  }






  
private setupLazyLoading(): void {
  const images = document.querySelectorAll('img[data-src]');
  
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target as HTMLImageElement;
        const src = img.getAttribute('data-src');
        if (src) {
          img.src = src;
          img.removeAttribute('data-src');
          imageObserver.unobserve(img);
        }
      }
    });
  }, {
    rootMargin: '50px',
    threshold: 0.01
  });
  
  images.forEach(img => imageObserver.observe(img));
}






// 3. GSAP PERFORMANCE BOOST
private optimizeGSAPAnimations(): void {
  // Disable ScrollTrigger on mobile for better performance
  const isMobile = window.innerWidth < 768;
  
  if (isMobile) {
    // Kill heavy scroll animations
    ScrollTrigger.getAll().forEach(st => {
      if (st.vars.scrub) st.kill();
    });
  }

  // Use will-change sparingly
  gsap.set('.gallery-item, .vision-img', {
    willChange: 'transform',
    force3D: true
  });

  // Simplify animations
  gsap.defaults({
    duration: 0.5,
    ease: 'power2.out',
    force3D: true
  });
}

// 4. VIDEO LOADING STRATEGY
private setupSmartVideoLoading(): void {
  const videos = document.querySelectorAll('video');
  
  videos.forEach((video: HTMLVideoElement) => {
    // Set to lowest quality initially
    video.preload = 'none';
    video.playsInline = true;
    video.muted = true;
    
    // Create observer for each video
    const videoObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Load video when near viewport
          if (video.readyState === 0) {
            video.load();
          }
          
          // Play when fully visible
          if (entry.intersectionRatio > 0.5) {
            video.play().catch(() => {});
          }
        } else {
          // Pause when not visible
          video.pause();
        }
      });
    }, {
      threshold: [0, 0.5],
      rootMargin: '100px'
    });
    
    videoObserver.observe(video);
  });
}

// 5. DEBOUNCED SCROLL HANDLER
private setupOptimizedScrollHandling(): void {
  let ticking = false;
  
  const handleScroll = () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        this.onScroll();
        ticking = false;
      });
      ticking = true;
    }
  };
  
  window.addEventListener('scroll', handleScroll, { passive: true });
}

// 6. REDUCE INITIAL BUNDLE SIZE
private deferNonCriticalAnimations(): void {
  // Delay non-critical animations
  setTimeout(() => {
    this.setupFloatingAnimations();
    this.setupParticleBurst();
    this.setupMorphingBlobs();
  }, 2000);
}

// 7. SIMPLIFIED VISION ANIMATIONS
private setupLightweightVisionAnimations(): void {
  const sections = [this.vision, this.vision1, this.vision2, this.vision3];
  
  sections.forEach(sectionRef => {
    if (!sectionRef) return;
    
    const section = sectionRef.nativeElement;
    const textBlock = section.querySelector('.vision-text-wrapper');
    
    // Simple CSS-based pinning instead of GSAP
    if (textBlock) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            textBlock.classList.add('is-pinned');
          } else {
            textBlock.classList.remove('is-pinned');
          }
        });
      }, { threshold: 0.5 });
      
      observer.observe(textBlock);
    }
    
    // Simplified image animations
    const images = section.querySelectorAll('.vision-img');
    images.forEach((img: HTMLElement, i: number) => {
      img.style.opacity = '0';
      img.style.transform = 'translateY(50px)';
      img.style.transition = 'all 0.6s ease';
      
      setTimeout(() => {
        img.style.opacity = '1';
        img.style.transform = 'translateY(0)';
      }, i * 200);
    });
  });
}


private setupVideoOptimization(): void {
  const videos = document.querySelectorAll('video');
  
  const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const video = entry.target as HTMLVideoElement;
      
      if (entry.isIntersecting) {
        if (video.paused) {
          video.play().catch(e => console.log('Video autoplay prevented'));
        }
      } else {
        if (!video.paused) {
          video.pause();
        }
      }
    });
  }, {
    threshold: 0.25
  });
  
  videos.forEach(video => {
    video.preload = 'metadata';
    video.playsInline = true;
    videoObserver.observe(video);
  });
}


private optimizeCSS(): void {
  const style = document.createElement('style');
  style.textContent = `
    /* GPU Acceleration */
    .gallery-item, .vision-img, .exp-card, .service-card {
      will-change: transform;
      transform: translateZ(0);
      backface-visibility: hidden;
    }
    
    /* Containment */
    .section {
      contain: layout style paint;
    }
    
    /* Reduce repaints */
    video, img {
      content-visibility: auto;
    }
  `;
  document.head.appendChild(style);
}


private setupRippleEffect(): void {
  document.addEventListener('click', (e: MouseEvent) => {
    const ripple = document.createElement('div');
    ripple.className = 'ripple-effect';
    ripple.style.left = `${e.clientX}px`;
    ripple.style.top = `${e.clientY}px`;
    document.body.appendChild(ripple);
    
    gsap.fromTo(ripple,
      {
        scale: 0,
        opacity: 1
      },
      {
        scale: 20,
        opacity: 0,
        duration: 1.2,
        ease: 'power2.out',
        onComplete: () => ripple.remove()
      }
    );
  });
}


private setupBreathingBackground(): void {
  const sections = document.querySelectorAll('.section');
  
  sections.forEach((section: Element, i: number) => {
    const bg = document.createElement('div');
    bg.className = 'breathing-bg';
    (section as HTMLElement).prepend(bg);
    
    gsap.to(bg, {
      scale: 1.05,
      opacity: 0.3,
      duration: 4 + i * 0.5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });
  });
}

  private setupParallaxDepth(): void {
  const elements = [
    { selector: '.hero-content', speed: 0.5 },
    { selector: '.left-content', speed: 0.7 },
    { selector: '.video-wrapper', speed: 0.3 },
    { selector: '.social-icons-left', speed: 0.6 },
    { selector: '.true-perfection', speed: 0.4 }
  ];
  
  elements.forEach(({ selector, speed }) => {
    const element = document.querySelector(selector) as HTMLElement;
    if (!element) return;
    
    gsap.to(element, {
      yPercent: -50 * speed,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero-container',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });
  });
}

private setupSpotlightFollow(): void {
  const spotlight = document.createElement('div');
  spotlight.className = 'spotlight-follow';
  document.body.appendChild(spotlight);
  
  let spotlightX = 0, spotlightY = 0;
  
  document.addEventListener('mousemove', (e) => {
    spotlightX = e.clientX;
    spotlightY = e.clientY;
    
    gsap.to(spotlight, {
      x: spotlightX,
      y: spotlightY,
      duration: 0.8,
      ease: 'power2.out'
    });
  });
  
  // Toggle spotlight on specific sections
  const darkSections = document.querySelectorAll('.faq-section, footer');
  
  darkSections.forEach((section: Element) => {
    ScrollTrigger.create({
      trigger: section,
      start: 'top center',
      end: 'bottom center',
      onEnter: () => gsap.to(spotlight, { opacity: 1, duration: 0.5 }),
      onLeave: () => gsap.to(spotlight, { opacity: 0, duration: 0.5 }),
      onEnterBack: () => gsap.to(spotlight, { opacity: 1, duration: 0.5 }),
      onLeaveBack: () => gsap.to(spotlight, { opacity: 0, duration: 0.5 })
    });
  });
}

private setupFloatingElements(): void {
  // Create floating particles
  for (let i = 0; i < 15; i++) {
    const particle = document.createElement('div');
    particle.className = 'floating-particle';
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    particle.style.animationDelay = `${Math.random() * 5}s`;
    document.body.appendChild(particle);
    
    gsap.to(particle, {
      y: `${-100 - Math.random() * 100}`,
      x: `${Math.random() * 50 - 25}`,
      opacity: 0,
      duration: 8 + Math.random() * 4,
      repeat: -1,
      ease: 'none',
      delay: Math.random() * 5
    });
  }
}

  
private setupTypewriter(): void {
  const descriptions = document.querySelectorAll('.hero p, .section-title p, #typeWriter, #typeWriter1, #typeWriter2, #typeWriter3');
  
  descriptions.forEach((element: Element) => {
    const el = element as HTMLElement;
    const originalText = el.textContent || '';
    
    // Save original text as data attribute
    el.setAttribute('data-original-text', originalText);
    el.textContent = '';
    
    let typingInterval: any;
    let currentIndex = 0;
    let isTyping = false;
    
    const startTyping = () => {
      if (isTyping) return;
      
      isTyping = true;
      currentIndex = 0;
      el.textContent = '';
      
      typingInterval = setInterval(() => {
        if (currentIndex < originalText.length) {
          el.textContent += originalText.charAt(currentIndex);
          currentIndex++;
        } else {
          clearInterval(typingInterval);
          isTyping = false;
        }
      }, 30);
    };
    
    const resetAndStart = () => {
      clearInterval(typingInterval);
      el.textContent = '';
      currentIndex = 0;
      isTyping = false;
      startTyping();
    };
    
    // Create ScrollTrigger for both directions
    ScrollTrigger.create({
      trigger: el,
      start: 'top 50%',
      end: 'bottom 50%',
      onEnter: () => resetAndStart(),
      onEnterBack: () => resetAndStart(), // Triggers when scrolling back up
      onLeave: () => {
        // Optional: Clear text when leaving
        // el.textContent = originalText;
      },
      onLeaveBack: () => {
        // Optional: Clear text when scrolling past top
        // el.textContent = originalText;
      }
    });
  });
}

private setupRoomsSlider(): void {
  this.setupSingleSlider('rooms-slider-1');
  this.setupSingleSlider('rooms-slider-2');
}

private setupSingleSlider(sliderId: string): void {
  const roomsSlider = document.getElementById(sliderId) as HTMLElement | null;
  if (!roomsSlider) return;
  
  const slides = Array.from(roomsSlider.querySelectorAll<HTMLElement>('.slide'));
  const prevBtn = roomsSlider.querySelector<HTMLElement>('.prev-btn');
  const nextBtn = roomsSlider.querySelector<HTMLElement>('.next-btn');
  const dots = Array.from(roomsSlider.querySelectorAll<HTMLElement>('.slider-dot'));
  let currentSlide = 0;

  const showSlide = (n: number) => {
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    currentSlide = (n + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    if (dots[currentSlide]) dots[currentSlide].classList.add('active');
  };

  prevBtn?.addEventListener('click', () => showSlide(currentSlide - 1));
  nextBtn?.addEventListener('click', () => showSlide(currentSlide + 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => showSlide(i)));

  showSlide(0);
}


  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.onScrollHandler);
    document.removeEventListener('click', this.onWindowClickHandler);
    this.observers.forEach(o => o.disconnect());
    ScrollTrigger.getAll().forEach(trigger => trigger.kill());
  }

  private setupScrollSmoother(): void {
    ScrollSmoother.create({
      wrapper: '#smooth-wrapper',
      content: '#smooth-content',
      smooth: 7,
      effects: true,
    });
  }
private setupEnhancedPartners(): void {
  const track = document.querySelector('.partners-slide-track') as HTMLElement;
  if (!track) return;
  
  const animation = gsap.to(track, {
    x: '-50%',
    duration: 40,
    ease: 'none',
    repeat: -1
  });
  
  track.addEventListener('mouseenter', () => {
    gsap.to(animation, { timeScale: 0, duration: 0.5 });
  });
  
  track.addEventListener('mouseleave', () => {
    gsap.to(animation, { timeScale: 1, duration: 0.5 });
  });

}

private setupFloatingBooking(): void {
  const bookingWidget = document.querySelector('.hero-booking-widget') as HTMLElement;
  if (!bookingWidget) return;
  
  gsap.to(bookingWidget, {
    y: -15,
    duration: 3,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  });
  
  gsap.to(bookingWidget, {
    rotationZ: 1,
    duration: 4,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  });
}


  
  @ViewChild('toggleBookingBtn') toggleBookingBtn!: ElementRef;

private setupToggleBookingFade(): void {
  if (this.toggleBookingBtn && this.toggleBookingBtn.nativeElement) {
    gsap.set(this.toggleBookingBtn.nativeElement, { opacity: 1 });
    
    gsap.to(this.toggleBookingBtn.nativeElement, {
      opacity: 0,
      duration: 0.5,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: this.toggleBookingBtn.nativeElement,
        start: 'top 40%',
        end: 'top 30%',
        scrub: true,
        onEnter: () => console.log('Fade started'),
        onLeave: () => console.log('Fade completed'),
      }
    });
  }
}

private setup3DCardEffects(): void {
  const cards = document.querySelectorAll('.exp-card, .review-card, .service-card, .contact-card, .room-card');
  
  cards.forEach((card: Element) => {
    const cardElement = card as HTMLElement;
    
    cardElement.addEventListener('mousemove', (e: MouseEvent) => {
      const rect = cardElement.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 10;
      const rotateY = (centerX - x) / 10;
      
      gsap.to(cardElement, {
        rotationX: rotateX,
        rotationY: 0,
        transformPerspective: 1000,
        duration: 0.5,
        ease: 'power2.out'    });
    });
    
    cardElement.addEventListener('mouseleave', () => {
      gsap.to(cardElement, {
        rotateX: 0, // Reset to flat position
        rotateY: 0,
        duration: 0.5,
        ease: 'power2.out'
      });
    });
  });
}

private setupIrisReveal(): void {
  const images = document.querySelectorAll('.gallery-item,.service-card, .contact-card, .exp-card');
  
  images.forEach((item: Element) => {
    const element = item as HTMLElement;
    const img = element.querySelector('img') as HTMLElement;
    
    if (!img) return;
    
    // Create iris mask
    const iris = document.createElement('div');
    iris.className = 'iris-mask';
    element.appendChild(iris);
    
    gsap.set(iris, { 
      scale: 0,
      borderRadius: '50%'
    });
    
    element.addEventListener('mouseenter', () => {
      gsap.to(iris, {
        scale: 3,
        duration: 0.8,
        ease: 'power3.out'
      });
      
      gsap.to(img, {
        scale: 1.1,
        filter: 'brightness(1.15) contrast(1.1)',
        duration: 0.8,
        ease: 'power2.out'
      });
    });
    
    element.addEventListener('mouseleave', () => {
      gsap.to(iris, {
        scale: 0,
        duration: 0.6,
        ease: 'power3.in'
      });
      
      gsap.to(img, {
        scale: 1,
        filter: 'brightness(1) contrast(1)',
        duration: 0.6,
        ease: 'power2.out'
      });
    });
  });
}

private setupParticleBurst(): void {
  const interactiveElements = document.querySelectorAll('.btn, .exp-card,.service-card, .contact-card, .review-card');
  
  interactiveElements.forEach((element: Element) => {
element.addEventListener('click', (e) => {
  const rect = (element as HTMLElement).getBoundingClientRect();
  const x = (e as MouseEvent).clientX - rect.left;
  const y = (e as MouseEvent).clientY - rect.top;

  for (let i = 0; i < 20; i++) {
    const particle = document.createElement('div');
    particle.className = 'burst-particle';
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    (element as HTMLElement).appendChild(particle);

        const angle = (Math.PI * 2 * i) / 20;
        const velocity = 50 + Math.random() * 50;
        
        gsap.to(particle, {
          x: Math.cos(angle) * velocity,
          y: Math.sin(angle) * velocity,
          opacity: 0,
          scale: 0,
          duration: 0.6 + Math.random() * 0.4,
          ease: 'power2.out',
          onComplete: () => particle.remove()
        });
      }
    });
  });
}





private setupLiquidMorphText(): void {
  const heroTitle = document.querySelector('.hero h1, .ethereal') as HTMLElement;
  if (!heroTitle) return;
  
  const text = heroTitle.textContent || '';
  heroTitle.innerHTML = '';
  
  text.split('').forEach((char, i) => {
    const span = document.createElement('span');
    span.textContent = char === ' ' ? '\u00A0' : char;
    span.className = 'liquid-char';
    span.style.display = 'inline-block';
    heroTitle.appendChild(span);
    
    // Continuous liquid animation
    gsap.to(span, {
      y: Math.sin(i) * 10,
      rotationZ: Math.sin(i) * 5,
      duration: 2 + Math.random(),
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: i * 0.05
    });
    
    // Hover effect
    span.addEventListener('mouseenter', () => {
      gsap.to(span, {
        scale: 1.3,
        color: '#c6ab7d',
        textShadow: '0 0 20px rgba(198, 171, 125, 0.8)',
        duration: 0.3,
        ease: 'back.out(2)'
      });
    });
    
    span.addEventListener('mouseleave', () => {
      gsap.to(span, {
        scale: 1,
        color: 'white',
        textShadow: '2px 2px 20px rgba(0,0,0,0.3)',
        duration: 0.3,
        ease: 'power2.out'
      });
    });
  });
}


private setupGlitchEffect(): void {
  const glitchElements = document.querySelectorAll('.section-title h2, .room-card h3');
  
  glitchElements.forEach((element: Element) => {
    const el = element as HTMLElement;
    
    // Create glitch layers
    const glitch1 = document.createElement('div');
    const glitch2 = document.createElement('div');
    glitch1.className = 'glitch-layer glitch-1';
    glitch2.className = 'glitch-layer glitch-2';
    glitch1.textContent = el.textContent;
    glitch2.textContent = el.textContent;
    
    el.style.position = 'relative';
    el.appendChild(glitch1);
    el.appendChild(glitch2);
    
    el.addEventListener('mouseenter', () => {
      // Random glitch animation
      for (let i = 0; i < 3; i++) {
        setTimeout(() => {
          gsap.to(glitch1, {
            x: Math.random() * 6 - 3,
            duration: 0.05,
            ease: 'none'
          });
          
          gsap.to(glitch2, {
            x: Math.random() * 6 - 3,
            duration: 0.05,
            ease: 'none'
          });
        }, i * 100);
      }
    });
    
    el.addEventListener('mouseleave', () => {
      gsap.to([glitch1, glitch2], {
        x: 0,
        duration: 0.2,
        ease: 'power2.out'
      });
    });
  });
}

private setupMenuAnimation(): void {
  const menuItems = document.querySelectorAll('nav ul li');
  
  gsap.from(menuItems, {
    y: -100,
    opacity: 0,
    duration: 0.8,
    stagger: 0.1,
    ease: 'back.out(1.7)',
    delay: 0.5
  });
  
  // Hover animation
  menuItems.forEach((item: Element) => {
    const link = item.querySelector('a') as HTMLElement;
    
    item.addEventListener('mouseenter', () => {
      gsap.to(link, {
        y: -3,
        color: '#c6ab7d',
        duration: 0.3,
        ease: 'power2.out'
      });
    });
    
    item.addEventListener('mouseleave', () => {
      gsap.to(link, {
        y: 0,
        color: '#ffffff',
        duration: 0.3,
        ease: 'power2.out'
      });
    });
  });
}


private setupMorphingBlobs(): void {
  const hero = document.querySelector('.hero-container') as HTMLElement;
  if (!hero) return;
  
  const blob = document.createElement('div');
  blob.className = 'morph-blob';
  hero.appendChild(blob);
  
  gsap.to(blob, {
    morphSVG: {
      shape: 'M100,200 Q150,100 200,200 T300,200',
    },
    duration: 8,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  });
  
  gsap.to(blob, {
    x: '+=50',
    y: '+=30',
    duration: 10,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  });
}





private setupScrollProgress(): void {
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress';
  document.body.appendChild(progressBar);
  
  ScrollTrigger.create({
    trigger: document.body,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (self) => {
      gsap.to(progressBar, {
        scaleX: self.progress,
        duration: 0.1,
        ease: 'none'
      });
    }
  });
}

  private setupLanguageDetection(): void {
    const userLang = navigator.language || (navigator as any).userLanguage;
    const langCode = userLang?.substring(0, 2);
    
    if (langCode && this.translations[langCode as keyof Translations]) {
      this.currentLanguage = langCode;
      const languageSelect = document.getElementById('language-select') as HTMLSelectElement;
      if (languageSelect) languageSelect.value = this.currentLanguage;
    }

    this.updateUIForLanguage();
  }

  private setupPreloader(): void {
    const preloader = document.querySelector('.preloader') as HTMLElement | null;
    if (preloader) setTimeout(() => preloader.classList.add('hidden'), 2000);
  }

  private setupHeaderScroll(): void {
    window.addEventListener('scroll', this.onScrollHandler);
    this.onScroll();
  }

  private setupScrollToTop(): void {
    const scrollToTopBtn = document.querySelector('.scroll-to-top') as HTMLElement | null;
    scrollToTopBtn?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

 

  private setupFAQ(): void {
    const faqItems = document.querySelectorAll<HTMLElement>('.faq-item');
    faqItems.forEach(item => {
      const question = item.querySelector('.faq-question');
      question?.addEventListener('click', () => {
        const active = document.querySelector('.faq-item.active') as HTMLElement | null;
        if (active && active !== item) active.classList.remove('active');
        item.classList.toggle('active');
      });
    });
  }




  private toggleButton!: HTMLElement | null;
  private scrollTimeout: any;
  

  private setupFadeInObserver(): void {
    const fadeElements = Array.from(document.querySelectorAll<HTMLElement>('.fade-in'));
    if (fadeElements.length) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      }, { threshold: 0.1 });

      fadeElements.forEach(el => observer.observe(el));
      this.observers.push(observer);
    }
  }


  // Add this method to your Main class in main.ts
private setupMobileMenu(): void {
  const hamburger = document.querySelector('.hamburger-menu') as HTMLElement;
  const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay') as HTMLElement;
  const mobileMenuContent = document.querySelector('.mobile-menu-content') as HTMLElement;
  const mobileMenuLinks = document.querySelectorAll('.mobile-menu-list a');
  
  if (!hamburger || !mobileMenuOverlay) return;
  
  // Toggle menu function
  const toggleMobileMenu = (): void => {
    const isOpen = hamburger.classList.contains('active');
    
    if (isOpen) {
      // Close menu
      hamburger.classList.remove('active');
      mobileMenuOverlay.classList.remove('active');
      mobileMenuContent.classList.remove('active');
      document.body.style.overflow = '';
    } else {
      // Open menu
      hamburger.classList.add('active');
      mobileMenuOverlay.classList.add('active');
      mobileMenuContent.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  };
  
  // Hamburger click event
  hamburger.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMobileMenu();
  });
  
  // Close menu when clicking overlay (outside menu content)
  mobileMenuOverlay.addEventListener('click', (e) => {
    if (e.target === mobileMenuOverlay) {
      toggleMobileMenu();
    }
  });
  
  // Close menu when clicking on a link
  mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
      setTimeout(() => {
        toggleMobileMenu();
      }, 300); // Small delay for smooth transition
    });
  });
  
  // Close menu with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && hamburger.classList.contains('active')) {
      toggleMobileMenu();
    }
  });
  
  // Handle window resize - close menu on desktop view
  const handleResize = () => {
    if (window.innerWidth > 768 && hamburger.classList.contains('active')) {
      toggleMobileMenu();
    }
  };
  
  window.addEventListener('resize', handleResize);
}

  private setupHeroAnimations(): void {
    const heroTitle = document.querySelector<HTMLElement>('.hero h1 span');
    heroTitle?.addEventListener('mouseover', () => heroTitle.style.letterSpacing = '3px');
    heroTitle?.addEventListener('mouseout', () => heroTitle.style.letterSpacing = '0.5px');
  }

  private setupDropdownProfile(): void {
    const userProfile = document.querySelector<HTMLElement>('.user-profile');
    userProfile?.addEventListener('click', (e) => {
      e.stopPropagation();
      userProfile.classList.toggle('active');
    });

    document.addEventListener('click', this.onWindowClickHandler);
  }

  private setupEyeBlinkEffect(): void {
  const images = document.querySelectorAll('.gallery-item img, .vision-img img, .exp-card-img, .room-image');
  
  images.forEach((img: Element) => {
    const imgElement = img as HTMLElement;
    const container = imgElement.parentElement as HTMLElement;
    
    // Create top and bottom eyelids
    const topLid = document.createElement('div');
    const bottomLid = document.createElement('div');
    topLid.className = 'eyelid eyelid-top';
    bottomLid.className = 'eyelid eyelid-bottom';
    
    container.style.position = 'relative';
    container.style.overflow = 'hidden';
    container.appendChild(topLid);
    container.appendChild(bottomLid);
    
    // Initial state - eyelids closed
    gsap.set([topLid, bottomLid], { scaleY: 0 });
    
    // Blink animation on hover
    imgElement.addEventListener('mouseenter', () => {
      const tl = gsap.timeline();
      
      // Close eyelids (blink)
      tl.to([topLid, bottomLid], {
        scaleY: 1,
        duration: 0.15,
        ease: 'power2.in'
      })
      // Open eyelids
      .to([topLid, bottomLid], {
        scaleY: 0,
        duration: 0.2,
        ease: 'power2.out'
      }, '+=0.05')
      // Image zoom while blinking
      .to(imgElement, {
        scale: 1.08,
        filter: 'brightness(1.1) saturate(1.2)',
        duration: 0.5,
        ease: 'power2.out'
      }, 0);
    });
    
    imgElement.addEventListener('mouseleave', () => {
      gsap.to(imgElement, {
        scale: 1,
        filter: 'brightness(1) saturate(1)',
        duration: 0.5,
        ease: 'power2.out'
      });
    });
    
    // Random subtle blinks every 4-8 seconds
    const randomBlink = () => {
      gsap.timeline()
        .to([topLid, bottomLid], {
          scaleY: 0.3,
          duration: 0.1,
          ease: 'power1.inOut'
        })
        .to([topLid, bottomLid], {
          scaleY: 0,
          duration: 0.15,
          ease: 'power1.inOut'
        });
      
      const nextBlink = 4000 + Math.random() * 4000;
      setTimeout(randomBlink, nextBlink);
    };
    
    setTimeout(randomBlink, Math.random() * 5000);
  });
}
  private setupModals(): void {
    const loginModal = document.querySelector<HTMLElement>('.login-modal');
    const signupModal = document.querySelector<HTMLElement>('.signup-modal');
    const closeModalButtons = document.querySelectorAll('.close-modal');
    const loginLink = document.querySelector('.login-link');
    const signupLink = document.querySelector('.signup-link');
    const showLoginLinks = document.querySelectorAll('.show-login');
    const showSignupLinks = document.querySelectorAll('.show-signup');

    const openModal = (modal: HTMLElement | null) => modal?.classList.add('active');
    const closeModal = (modal: HTMLElement | null) => modal?.classList.remove('active');

    loginLink?.addEventListener('click', (e) => { e.preventDefault(); openModal(loginModal); });
    signupLink?.addEventListener('click', (e) => { e.preventDefault(); openModal(signupModal); });

    showLoginLinks.forEach(link => link.addEventListener('click', (e) => {
      e.preventDefault();
      closeModal(signupModal);
      openModal(loginModal);
    }));

    showSignupLinks.forEach(link => link.addEventListener('click', (e) => {
      e.preventDefault();
      closeModal(loginModal);
      openModal(signupModal);
    }));

    closeModalButtons.forEach(btn => btn.addEventListener('click', () => {
      closeModal(loginModal);
      closeModal(signupModal);
    }));

    window.addEventListener('click', (ev) => {
      if (ev.target === loginModal) closeModal(loginModal);
      if (ev.target === signupModal) closeModal(signupModal);
    });
  }

  private setupLanguageSelector(): void {
    const languageSelect = document.getElementById('language-select') as HTMLSelectElement | null;
    languageSelect?.addEventListener('change', () => {
      this.currentLanguage = languageSelect.value;
      this.updateUIForLanguage();
    });
  }
private setupSwiper(): void {
  console.log('Setting up Swiper...');
  
  // Check if Swiper is available
  if (typeof Swiper === 'undefined') {
    console.error('Swiper is not loaded. Make sure Swiper is properly imported.');
    return;
  }

  // Wait for DOM to be ready
  setTimeout(() => {
    const sliderElement = document.querySelector('.fairmont-slider');
    if (!sliderElement) {
      console.error('Fairmont slider element not found');
      return;
    }

    console.log('Initializing Swiper...');
    
    try {
      new Swiper('.fairmont-slider', {
        loop: true,
        speed: 1200,
        autoplay: { 
          delay: 4000, 
          disableOnInteraction: false 
        },
        slidesPerView: 'auto',
        centeredSlides: true,
        spaceBetween: 40,
        grabCursor: true,
        resistance: true,
        resistanceRatio: 0.5,
        freeMode: false,
        mousewheel: false,
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        },
        pagination: {
          el: '.swiper-pagination',
          clickable: true,
        },
        breakpoints: {
          320: {
            slidesPerView: 1,
            spaceBetween: 20
          },
          768: {
            slidesPerView: 'auto',
            spaceBetween: 30
          },
          1024: {
            slidesPerView: 'auto',
            spaceBetween: 40
          }
        },
        on: {
          init: () => {
            console.log('Swiper initialized successfully');
          },
          error: (error: any) => {
            console.error('Swiper error:', error);
          }
        }
      });
    } catch (error) {
      console.error('Error initializing Swiper:', error);
    }
  }, 100);
}

  private setupGSAPAnimations(): void {
    if (this.videoContainer && this.videoContainer.nativeElement) {
      const videoWrapper = this.videoContainer.nativeElement;
      const video: HTMLVideoElement = videoWrapper.querySelector('video');
      const hero = this.heroSection.nativeElement;
      const look = this.lookText.nativeElement;
      const beyond = this.beyondText.nativeElement;
      const truePerf = this.trueText.nativeElement;
  
      if (video) {
        video.muted = true;
        video.play().catch(() => {
          video.muted = true;
          video.play();
        });
      }

      this.initialAnimations();
      
      if (hero && look && beyond && truePerf) {
        this.setupMainHeroAnimation(hero, videoWrapper, look, beyond, truePerf);
      }
    }

    if (this.gallery) {
      this.setupGalleryAnimations();
    }

    
      this.setupAllVisionAnimations();
  

    this.setupNavigationAnimations();
    this.setupFloatingAnimations();
  }

  private initialAnimations(): void {
    gsap.fromTo('.ethereal', 
      { 
        opacity: 0, 
        y: 50,
        rotationX: 90 
      },
      { 
        opacity: 1, 
        y: 0, 
        rotationX: 0,
        duration: 1.5,
        ease: 'power3.out',
        delay: 0.5
      }
    );

    gsap.fromTo('.social-icons-left a',
      { opacity: 0, x: -30 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        stagger: 0.2,
        delay: 1,
        ease: 'back.out(1.7)'
      }
    );

    gsap.fromTo('.top-nav > *',
      { opacity: 0, y: -20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        delay: 0.8,
        ease: 'power2.out'
      }
    );
  }

  private setupMainHeroAnimation(hero: HTMLElement, videoWrapper: HTMLElement, look: HTMLElement, beyond: HTMLElement, truePerf: HTMLElement): void {
    const mainTl = gsap.timeline({
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: '+=500',
        scrub: 1,
        pin: true,
      },
    });

    mainTl.to('.center-overlay', {
      opacity: 0,
      duration: 0.3,
      ease: 'power2.in'
    })
    .to(videoWrapper, {
      scaleX: 0.52,
      scaleY: 0.32,
      x: '23.8vw',
      y: '-3vh',
      borderRadius: '0px',
      duration: 1,
      ease: 'power2.inOut'
    }, '-=0.1')
    .fromTo(look, 
      { opacity: 0, x: -100 },
      { opacity: 1, x: 0, duration: 0.5, ease: 'power3.out' },
      '-=0.5'
    )
    .fromTo(beyond,
      { opacity: 0, x: -100 },
      { opacity: 1, x: 0, duration: 0.5, ease: 'power3.out' },
      '-=0.3'
    )
    .fromTo(truePerf,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' },
      '-=0.2'
    );
  }

  private setupGalleryAnimations(): void {
    const gallerySection = this.gallery.nativeElement;
    const galleryTrack = gallerySection.querySelector('.gallery-track');
    const galleryItems = gallerySection.querySelectorAll('.gallery-item');
    const galleryWidth = galleryTrack.scrollWidth - window.innerWidth;

    gsap.to(galleryTrack, {
      x: -galleryWidth,
      ease: 'none',
      scrollTrigger: {
        trigger: gallerySection,
        start: 'top top',
        end: () => `+=${galleryWidth}`,
        scrub: true,
        pin: true,
        anticipatePin: 1,
      },
    });

    galleryItems.forEach((item: HTMLElement, index: number) => {
      const img = item.querySelector('img');
      const title = item.querySelector('.img-title');

      if (title) {
        const text = title.textContent || '';
        title.textContent = '';
        text.split('').forEach((char: string) => {
          const span = document.createElement('span');
          span.textContent = char;
          span.style.display = 'inline-block';
          title.appendChild(span);
        });
      }

      if (title) {
        gsap.fromTo(title.querySelectorAll('span'),
          {
            opacity: 0,
            y: 20,
            rotationX: 90
          },
          {
            opacity: 1,
            y: 0,
            rotationX: 0,
            duration: 0.6,
            stagger: 0.05,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: item,
              start: 'top 70%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }
    });
  }

private setupAllVisionAnimations(): void {
  const sections = [
    this.vision,
    this.vision1,
    this.vision2,
    this.vision3
  ];

  const bgColors = ['#F5F5F1', '#F5F5F1', '#F5F5F1', '#F5F5F1']; // customize per section

  sections.forEach((sectionRef, sectionIndex) => {
    const visionSection = sectionRef.nativeElement;
    const textBlock = visionSection.querySelector('.vision-text-wrapper');
    const visionImages: NodeListOf<HTMLElement> = visionSection.querySelectorAll('.vision-img');
    const imageDescriptions: NodeListOf<HTMLElement> = visionSection.querySelectorAll('.image-description');

    // =========================
    // TOP-HALF PINNED BACKGROUND
    // =========================
    const pinnedBg = document.createElement('div');
    pinnedBg.classList.add('vision-section-bg');
    pinnedBg.style.position = 'absolute';
    pinnedBg.style.top = '0';
    pinnedBg.style.left = '0';
    pinnedBg.style.width = '100%';
    pinnedBg.style.height = '50vh';
    pinnedBg.style.backgroundColor = bgColors[sectionIndex] || '#b8b5ad';
    pinnedBg.style.zIndex = '0';

    visionSection.prepend(pinnedBg);

    ScrollTrigger.create({
      trigger: visionSection,
      start: 'top top',
      end: 'bottom top',
      pin: pinnedBg,
      pinSpacing: false,
      scrub: true,
    });

    // =========================
    // VIDEO HANDLING
    // =========================
    visionImages.forEach((imgWrapper: HTMLElement) => {
      const video = imgWrapper.querySelector('video') as HTMLVideoElement;
      if (!video) return;

      video.preload = 'metadata';
      video.playsInline = true;
      video.muted = true;
      video.loop = true;
      video.setAttribute('webkit-playsinline', '');
      video.setAttribute('playsinline', '');
      imgWrapper.classList.add('video-loading');

      const loadAndPlayVideo = () => {
        video.load();
        const playVideo = () => {
          video.play().then(() => {
            imgWrapper.classList.remove('video-loading');
            imgWrapper.classList.add('video-playing');
          }).catch(e => {
            imgWrapper.classList.remove('video-loading');
            imgWrapper.classList.add('video-play-failed');
            if (e.name === 'NotAllowedError') {
              const playOnInteraction = () => {
                video.play().then(() => {
                  imgWrapper.classList.add('video-playing');
                  imgWrapper.classList.remove('video-play-failed');
                });
                document.removeEventListener('click', playOnInteraction);
              };
              document.addEventListener('click', playOnInteraction, { once: true });
            }
          });
        };

        if (video.readyState >= 3) {
          playVideo();
        } else {
          const readyHandler = () => playVideo();
          video.addEventListener('canplay', readyHandler, { once: true });
          setTimeout(() => {
            video.removeEventListener('canplay', readyHandler);
            if (video.readyState >= 2) playVideo();
          }, 2000);
        }

        setTimeout(() => {
          if (!imgWrapper.classList.contains('video-playing') &&
              !imgWrapper.classList.contains('video-play-failed')) {
            playVideo();
          }
        }, 3000);
      };

      const videoObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            loadAndPlayVideo();
            videoObserver.unobserve(video);
          }
        });
      }, { threshold: 0.1, rootMargin: '50px' });

      videoObserver.observe(video);

      setTimeout(() => {
        if (!imgWrapper.classList.contains('video-playing')) loadAndPlayVideo();
      }, 1000);
    });

    // =========================
    // TEXT BLOCK PINNING
    // =========================
    if (textBlock) {
      ScrollTrigger.create({
        trigger: textBlock,
        start: '-40px top',
        end: "+=2000",
        pin: textBlock,
        pinSpacing: false,
        scrub: true,
      });
    }

    setTimeout(() => ScrollTrigger.refresh(), 300);
    window.addEventListener("load", () => ScrollTrigger.refresh());
    ScrollTrigger.refresh(true);

    // =========================
    // IMAGE DESCRIPTION ANIMATIONS
    // =========================
    imageDescriptions.forEach((desc: HTMLElement) => {
      const originalText = desc.textContent || '';
      desc.textContent = '';
      originalText.split('').forEach(char => {
        const span = document.createElement('span');
        span.textContent = char;
        span.style.display = 'inline-block';
        span.style.opacity = '0';
        span.style.transform = 'translateY(30px)';
        span.style.transition = 'all 0.5s ease';
        desc.appendChild(span);
      });

      const descChars = desc.querySelectorAll('span');
      gsap.to(descChars, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.05,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: desc,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      });
    });

    // =========================
    // VISION IMAGES STAGGERED ENTRANCE
    // =========================
    gsap.fromTo(visionImages,
      { opacity: 0, y: 50, scale: 0.9 },
      { 
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: visionSection,
          start: 'top 70%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  });

  console.log('All vision animations initialized.');
}


private setupVisionAnimations1(): void {
  const visionSection = this.vision1.nativeElement;
  const textBlock = visionSection.querySelector('.vision-text-wrapper');
  const paragraphs: NodeListOf<HTMLElement> = textBlock.querySelectorAll('p');
  const visionImages: NodeListOf<HTMLElement> = visionSection.querySelectorAll('.vision-img');
  const imageDescriptions: NodeListOf<HTMLElement> = visionSection.querySelectorAll('.image-description');

  // ===================================================
  // ENHANCED VIDEO HANDLING WITH THUMBNAIL SUPPORT
  // ===================================================
  visionImages.forEach((imgWrapper: HTMLElement) => {
    const video = imgWrapper.querySelector('video') as HTMLVideoElement;

    if (video) {
      // Set video properties for better loading and thumbnail display
      video.preload = 'metadata';
      video.playsInline = true;
      video.muted = true;
      video.loop = true;
      video.setAttribute('webkit-playsinline', '');
      video.setAttribute('playsinline', '');

      // Add loading state class
      imgWrapper.classList.add('video-loading');

      // Enhanced video loading function
      const loadAndPlayVideo = () => {
        // Force video load to trigger poster/thumbnail display
        video.load();

        const playVideo = () => {
          video.play().then(() => {
            // Video started successfully
            imgWrapper.classList.remove('video-loading');
            imgWrapper.classList.add('video-playing');
            console.log('Video playing successfully');
          }).catch(e => {
            console.log('Video play failed:', e);
            imgWrapper.classList.remove('video-loading');
            imgWrapper.classList.add('video-play-failed');
            
            // If autoplay is blocked, wait for user interaction
            if (e.name === 'NotAllowedError') {
              const playOnInteraction = () => {
                video.play().then(() => {
                  imgWrapper.classList.add('video-playing');
                  imgWrapper.classList.remove('video-play-failed');
                });
                document.removeEventListener('click', playOnInteraction);
              };
              document.addEventListener('click', playOnInteraction, { once: true });
            }
          });
        };

        // Check if video is ready to play
        if (video.readyState >= 3) { // HAVE_FUTURE_DATA
          console.log('Video ready, attempting to play...');
          playVideo();
        } else {
          // Wait for video to be ready
          const readyHandler = () => {
            console.log('Video canplay event fired');
            playVideo();
          };
          
          video.addEventListener('canplay', readyHandler, { once: true });
          
          // Fallback if canplay doesn't fire
          setTimeout(() => {
            video.removeEventListener('canplay', readyHandler);
            if (video.readyState >= 2) { // HAVE_CURRENT_DATA
              console.log('Video fallback ready check');
              playVideo();
            }
          }, 2000);
        }

        // Final fallback
        setTimeout(() => {
          if (!imgWrapper.classList.contains('video-playing') && 
              !imgWrapper.classList.contains('video-play-failed')) {
            console.log('Final fallback video attempt');
            playVideo();
          }
        }, 3000);
      };

      // Use Intersection Observer to load video when in viewport
      const videoObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            console.log('Video in viewport, loading...');
            loadAndPlayVideo();
            videoObserver.unobserve(video);
          }
        });
      }, { 
        threshold: 0.1,
        rootMargin: '50px' // Start loading when 50px away from viewport
      });

      videoObserver.observe(video);

      // Also try immediate load as backup
      setTimeout(() => {
        if (!imgWrapper.classList.contains('video-playing')) {
          loadAndPlayVideo();
        }
      }, 1000);
    }
  });

  // ===================================================
  // TEXT BLOCK PINNING
  // ===================================================
  if (textBlock) {
    ScrollTrigger.create({
      trigger: textBlock,
  start: "center center",  // when the CENTER of the text hits CENTER of screen → pin
  end: "+=1200",           // how long it stays pinned
  pin: true,
  pinSpacing: true,
  anticipatePin: 1,
      onEnter: () => console.log('Text block pinned'),
      onLeave: () => console.log('Text block unpinned')
    });
  }

  

  // ===================================================
  // IMAGE DESCRIPTION ANIMATIONS
  // ===================================================
  imageDescriptions.forEach((desc: HTMLElement, index: number) => {
    // Split description text for character animation
    const originalDesc = desc.textContent || '';
    desc.textContent = '';
    
    originalDesc.split('').forEach((char: string, charIndex: number) => {
      const charSpan = document.createElement('span');
      charSpan.textContent = char;
      charSpan.style.display = 'inline-block';
      charSpan.style.opacity = '0';
      charSpan.style.transform = 'translateY(30px)';
      charSpan.style.transition = 'all 0.5s ease';
      desc.appendChild(charSpan);
    });

    const descChars = desc.querySelectorAll('span');
    
    gsap.to(descChars, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.05,
      ease: 'back.out(1.7)',
      scrollTrigger: {
        trigger: desc,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
        onEnter: () => console.log(`Description ${index + 1} animated`),
        onLeaveBack: () => console.log(`Description ${index + 1} reversed`)
      }
    });
  });

  // ===================================================
  // VISION IMAGES STAGGERED ENTRANCE ANIMATION
  // ===================================================
  gsap.fromTo(visionImages,
    {
      opacity: 0,
      y: 50,
      scale: 0.9
    },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 1,
      stagger: 0.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: visionSection,
        start: 'top 70%',
        toggleActions: 'play none none reverse',
        onEnter: () => console.log('Vision images entrance animation')
      }
    }
  );

  console.log('Vision animations setup completed');
}

private setupVisionAnimations2(): void {
  const visionSection = this.vision2.nativeElement;
  const textBlock = visionSection.querySelector('.vision-text-wrapper');
  const paragraphs: NodeListOf<HTMLElement> = textBlock.querySelectorAll('p');
  const visionImages: NodeListOf<HTMLElement> = visionSection.querySelectorAll('.vision-img');
  const imageDescriptions: NodeListOf<HTMLElement> = visionSection.querySelectorAll('.image-description');

  // ===================================================
  // ENHANCED VIDEO HANDLING WITH THUMBNAIL SUPPORT
  // ===================================================
  visionImages.forEach((imgWrapper: HTMLElement) => {
    const video = imgWrapper.querySelector('video') as HTMLVideoElement;

    if (video) {
      // Set video properties for better loading and thumbnail display
      video.preload = 'metadata';
      video.playsInline = true;
      video.muted = true;
      video.loop = true;
      video.setAttribute('webkit-playsinline', '');
      video.setAttribute('playsinline', '');

      // Add loading state class
      imgWrapper.classList.add('video-loading');

      // Enhanced video loading function
      const loadAndPlayVideo = () => {
        // Force video load to trigger poster/thumbnail display
        video.load();

        const playVideo = () => {
          video.play().then(() => {
            // Video started successfully
            imgWrapper.classList.remove('video-loading');
            imgWrapper.classList.add('video-playing');
            console.log('Video playing successfully');
          }).catch(e => {
            console.log('Video play failed:', e);
            imgWrapper.classList.remove('video-loading');
            imgWrapper.classList.add('video-play-failed');
            
            // If autoplay is blocked, wait for user interaction
            if (e.name === 'NotAllowedError') {
              const playOnInteraction = () => {
                video.play().then(() => {
                  imgWrapper.classList.add('video-playing');
                  imgWrapper.classList.remove('video-play-failed');
                });
                document.removeEventListener('click', playOnInteraction);
              };
              document.addEventListener('click', playOnInteraction, { once: true });
            }
          });
        };

        // Check if video is ready to play
        if (video.readyState >= 3) { // HAVE_FUTURE_DATA
          console.log('Video ready, attempting to play...');
          playVideo();
        } else {
          // Wait for video to be ready
          const readyHandler = () => {
            console.log('Video canplay event fired');
            playVideo();
          };
          
          video.addEventListener('canplay', readyHandler, { once: true });
          
          // Fallback if canplay doesn't fire
          setTimeout(() => {
            video.removeEventListener('canplay', readyHandler);
            if (video.readyState >= 2) { // HAVE_CURRENT_DATA
              console.log('Video fallback ready check');
              playVideo();
            }
          }, 2000);
        }

        // Final fallback
        setTimeout(() => {
          if (!imgWrapper.classList.contains('video-playing') && 
              !imgWrapper.classList.contains('video-play-failed')) {
            console.log('Final fallback video attempt');
            playVideo();
          }
        }, 3000);
      };

      // Use Intersection Observer to load video when in viewport
      const videoObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            console.log('Video in viewport, loading...');
            loadAndPlayVideo();
            videoObserver.unobserve(video);
          }
        });
      }, { 
        threshold: 0.1,
        rootMargin: '50px' // Start loading when 50px away from viewport
      });

      videoObserver.observe(video);

      // Also try immediate load as backup
      setTimeout(() => {
        if (!imgWrapper.classList.contains('video-playing')) {
          loadAndPlayVideo();
        }
      }, 1000);
    }
  });

  // ===================================================
  // TEXT BLOCK PINNING
  // ===================================================
  if (textBlock) {
    ScrollTrigger.create({
     trigger: textBlock,
  start: "top top",  // pin starts when top of text hits top of viewport
  end: () => `${visionSection.offsetHeight - textBlock.offsetHeight}`, // dynamic end
  pin: textBlock,       // explicitly pin the element
  pinSpacing: true,
  pinType: "fixed",     // forces classic fixed positioning
  anticipatePin: 1
    
    });
  }

  
  // ===================================================
  // IMAGE DESCRIPTION ANIMATIONS
  // ===================================================
  imageDescriptions.forEach((desc: HTMLElement, index: number) => {
    // Split description text for character animation
    const originalDesc = desc.textContent || '';
    desc.textContent = '';
    
    originalDesc.split('').forEach((char: string, charIndex: number) => {
      const charSpan = document.createElement('span');
      charSpan.textContent = char;
      charSpan.style.display = 'inline-block';
      charSpan.style.opacity = '0';
      charSpan.style.transform = 'translateY(30px)';
      charSpan.style.transition = 'all 0.5s ease';
      desc.appendChild(charSpan);
    });

    const descChars = desc.querySelectorAll('span');
    
    gsap.to(descChars, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.05,
      ease: 'back.out(1.7)',
      scrollTrigger: {
        trigger: desc,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
        onEnter: () => console.log(`Description ${index + 1} animated`),
        onLeaveBack: () => console.log(`Description ${index + 1} reversed`)
      }
    });
  });

  // ===================================================
  // VISION IMAGES STAGGERED ENTRANCE ANIMATION
  // ===================================================
  gsap.fromTo(visionImages,
    {
      opacity: 0,
      y: 50,
      scale: 0.9
    },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 1,
      stagger: 0.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: visionSection,
        start: 'top 70%',
        toggleActions: 'play none none reverse',
        onEnter: () => console.log('Vision images entrance animation')
      }
    }
  );

  console.log('Vision animations setup completed');
}

private setupVisionAnimations3(): void {
  const visionSection = this.vision3.nativeElement;
  const textBlock = visionSection.querySelector('.vision-text-wrapper');
  const paragraphs: NodeListOf<HTMLElement> = textBlock.querySelectorAll('p');
  const visionImages: NodeListOf<HTMLElement> = visionSection.querySelectorAll('.vision-img');
  const imageDescriptions: NodeListOf<HTMLElement> = visionSection.querySelectorAll('.image-description');

  // ===================================================
  // ENHANCED VIDEO HANDLING WITH THUMBNAIL SUPPORT
  // ===================================================
  visionImages.forEach((imgWrapper: HTMLElement) => {
    const video = imgWrapper.querySelector('video') as HTMLVideoElement;

    if (video) {
      // Set video properties for better loading and thumbnail display
      video.preload = 'metadata';
      video.playsInline = true;
      video.muted = true;
      video.loop = true;
      video.setAttribute('webkit-playsinline', '');
      video.setAttribute('playsinline', '');

      // Add loading state class
      imgWrapper.classList.add('video-loading');

      // Enhanced video loading function
      const loadAndPlayVideo = () => {
        // Force video load to trigger poster/thumbnail display
        video.load();

        const playVideo = () => {
          video.play().then(() => {
            // Video started successfully
            imgWrapper.classList.remove('video-loading');
            imgWrapper.classList.add('video-playing');
            console.log('Video playing successfully');
          }).catch(e => {
            console.log('Video play failed:', e);
            imgWrapper.classList.remove('video-loading');
            imgWrapper.classList.add('video-play-failed');
            
            // If autoplay is blocked, wait for user interaction
            if (e.name === 'NotAllowedError') {
              const playOnInteraction = () => {
                video.play().then(() => {
                  imgWrapper.classList.add('video-playing');
                  imgWrapper.classList.remove('video-play-failed');
                });
                document.removeEventListener('click', playOnInteraction);
              };
              document.addEventListener('click', playOnInteraction, { once: true });
            }
          });
        };

        // Check if video is ready to play
        if (video.readyState >= 3) { // HAVE_FUTURE_DATA
          console.log('Video ready, attempting to play...');
          playVideo();
        } else {
          // Wait for video to be ready
          const readyHandler = () => {
            console.log('Video canplay event fired');
            playVideo();
          };
          
          video.addEventListener('canplay', readyHandler, { once: true });
          
          // Fallback if canplay doesn't fire
          setTimeout(() => {
            video.removeEventListener('canplay', readyHandler);
            if (video.readyState >= 2) { // HAVE_CURRENT_DATA
              console.log('Video fallback ready check');
              playVideo();
            }
          }, 2000);
        }

        // Final fallback
        setTimeout(() => {
          if (!imgWrapper.classList.contains('video-playing') && 
              !imgWrapper.classList.contains('video-play-failed')) {
            console.log('Final fallback video attempt');
            playVideo();
          }
        }, 3000);
      };

      // Use Intersection Observer to load video when in viewport
      const videoObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            console.log('Video in viewport, loading...');
            loadAndPlayVideo();
            videoObserver.unobserve(video);
          }
        });
      }, { 
        threshold: 0.1,
        rootMargin: '50px' // Start loading when 50px away from viewport
      });

      videoObserver.observe(video);

      // Also try immediate load as backup
      setTimeout(() => {
        if (!imgWrapper.classList.contains('video-playing')) {
          loadAndPlayVideo();
        }
      }, 1000);
    }
  });

  // ===================================================
  // TEXT BLOCK PINNING
  // ===================================================
  if (textBlock) {
    ScrollTrigger.create({
    trigger: textBlock,
  start: "top top",  // pin starts when top of text hits top of viewport
  end: () => `${visionSection.offsetHeight - textBlock.offsetHeight}`, // dynamic end
  pin: textBlock,       // explicitly pin the element
  pinSpacing: true,
  pinType: "fixed",     // forces classic fixed positioning
  anticipatePin: 1
    });
  }

  

  // ===================================================
  // IMAGE DESCRIPTION ANIMATIONS
  // ===================================================
  imageDescriptions.forEach((desc: HTMLElement, index: number) => {
    // Split description text for character animation
    const originalDesc = desc.textContent || '';
    desc.textContent = '';
    
    originalDesc.split('').forEach((char: string, charIndex: number) => {
      const charSpan = document.createElement('span');
      charSpan.textContent = char;
      charSpan.style.display = 'inline-block';
      charSpan.style.opacity = '0';
      charSpan.style.transform = 'translateY(30px)';
      charSpan.style.transition = 'all 0.5s ease';
      desc.appendChild(charSpan);
    });

    const descChars = desc.querySelectorAll('span');
    
    gsap.to(descChars, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.05,
      ease: 'back.out(1.7)',
      scrollTrigger: {
        trigger: desc,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
        onEnter: () => console.log(`Description ${index + 1} animated`),
        onLeaveBack: () => console.log(`Description ${index + 1} reversed`)
      }
    });
  });

  // ===================================================
  // VISION IMAGES STAGGERED ENTRANCE ANIMATION
  // ===================================================
  gsap.fromTo(visionImages,
    {
      opacity: 0,
      y: 50,
      scale: 0.9
    },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 1,
      stagger: 0.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: visionSection,
        start: 'top 70%',
        toggleActions: 'play none none reverse',
        onEnter: () => console.log('Vision images entrance animation')
      }
    }
  );

  console.log('Vision animations setup completed');
}


  private setupNavigationAnimations(): void {
    const bookBtn = document.querySelector('.book-btn');
    if (bookBtn) {
      gsap.to(bookBtn, {
        scale: 1.05,
        duration: 0.3,
        ease: 'power2.out',
        paused: true,
        onComplete: () => {
          gsap.to(bookBtn, {
            scale: 1,
            duration: 0.3,
            ease: 'power2.in'
          });
        }
      });
    }

    const navItems = document.querySelectorAll('.lang, .hamburger span');
    navItems.forEach((item: Element) => {
      item.addEventListener('mouseenter', () => {
        gsap.to(item, {
          scale: 1.1,
          duration: 0.2,
          ease: 'power2.out'
        });
      });
      
      item.addEventListener('mouseleave', () => {
        gsap.to(item, {
          scale: 1,
          duration: 0.2,
          ease: 'power2.in'
        });
      });
    });
  }

  private setupFloatingAnimations(): void {
    const floatingIcons = ['.email-icon', '.chat-icon'];
    
    floatingIcons.forEach(selector => {
      gsap.to(selector, {
        y: -10,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    });

    gsap.to('.social-icons-left a', {
      y: -5,
      duration: 2,
      repeat: -1,
      yoyo: true,
      stagger: 0.2,
      ease: 'sine.inOut'
    });
  }

  private updateUIForLanguage(): void {
    document.querySelectorAll('[data-translate]').forEach(element => {
      const key = element.getAttribute('data-translate');
      const translation = this.translate(key);
      if (translation && element.innerHTML !== translation) {
        element.innerHTML = translation;
      }
    });

    document.querySelectorAll('[data-translate-placeholder]').forEach(element => {
      const key = element.getAttribute('data-translate-placeholder');
      const translation = this.translate(key);
      if (translation) {
        (element as HTMLInputElement).placeholder = translation;
      }
    });

    document.documentElement.dir = this.currentLanguage === "ar" ? "rtl" : "ltr";
    
    const headerMain = document.querySelector('.header-main') as HTMLElement;
    if (headerMain) {
      headerMain.style.direction = this.currentLanguage === "ar" ? 'rtl' : 'ltr';
    }
  }

  private translate(key: string | null): string {
    if (!key) return '';
    
    const currentLangTranslations = this.translations[this.currentLanguage as keyof Translations];
    const enTranslations = this.translations.en;
    
    return currentLangTranslations?.[key] || enTranslations?.[key] || key;
  }

  private onScroll(): void {
    const header = document.getElementById('header');
    const scrollToTop = document.querySelector('.scroll-to-top') as HTMLElement | null;

    if (window.scrollY > 50) header?.classList.add('scrolled');
    else header?.classList.remove('scrolled');

    if (window.scrollY > 500) scrollToTop?.classList.add('visible');
    else scrollToTop?.classList.remove('visible');
  }

  private onWindowClick(): void {
    const userProfile = document.querySelector('.user-profile');
    if (userProfile?.classList.contains('active')) userProfile.classList.remove('active');
  }


  showBooking = false;

toggleBooking() {
  this.showBooking = !this.showBooking;

   // Scroll to top when showing booking
    if (this.showBooking) {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
        
        // Optional: Also ensure the hero section is visible
        if (this.heroSection && this.heroSection.nativeElement) {
            this.heroSection.nativeElement.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
}




private setupMinimalRoomPopup(): void {
  const popup = document.querySelector('.minimal-popup') as HTMLElement;
  const overlay = document.querySelector('.minimal-popup-overlay') as HTMLElement;
  const closeBtn = document.querySelector('.minimal-close-btn') as HTMLElement;
  const prevBtn = document.querySelector('.minimal-prev-btn') as HTMLElement;
  const nextBtn = document.querySelector('.minimal-next-btn') as HTMLElement;
  const sliderTrack = document.querySelector('.minimal-slider-track') as HTMLElement;
  const currentIndex = document.querySelector('.minimal-current-index') as HTMLElement;
  const totalCount = document.querySelector('.minimal-total-count') as HTMLElement;
  
  // Define your room images - UPDATE THESE WITH ACTUAL PATHS
  const roomImages = [
    { src: '/24.webp', title: 'Deluxe Suite' },
    { src: '/25.webp', title: 'Deluxe Suite' },
    { src: '/29.webp', title: 'Presidential Suite' },
    { src: '/30.webp', title: 'Suite View' },
    { src: '/31.webp', title: 'Suite Interior' },
    { src: '/32.webp', title: 'Bathroom' }
  ];
  
  let currentSlide = 0;
  
  // Initialize slider
  const initSlider = (startIndex: number = 0) => {
    sliderTrack.innerHTML = '';
    roomImages.forEach((image, index) => {
      const slide = document.createElement('div');
      slide.className = 'minimal-slide';
      slide.innerHTML = `
        <img src="${image.src}" alt="${image.title}" loading="lazy">
      `;
      sliderTrack.appendChild(slide);
    });
    
    if (totalCount) {
      totalCount.textContent = roomImages.length.toString();
    }
    
    showSlide(startIndex);
  };
  
  const showSlide = (index: number) => {
    currentSlide = (index + roomImages.length) % roomImages.length;
    sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    if (currentIndex) {
      currentIndex.textContent = (currentSlide + 1).toString();
    }
  };
  
  const openPopup = (startIndex: number = 0) => {
    initSlider(startIndex);
    popup.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
  };
  
  const closePopup = () => {
    popup.classList.remove('is-open');
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
  };
  
  // Add click handlers to all "Explore Suite" buttons
  document.querySelectorAll('[data-explore-btn]').forEach((button, index) => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      openPopup(index % roomImages.length);
    });
  });
  
  // Close popup
  closeBtn.addEventListener('click', closePopup);
  overlay.addEventListener('click', closePopup);
  
  // Navigation
  prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
  nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
  
  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!popup.classList.contains('is-open')) return;
    
    if (e.key === 'Escape') {
      closePopup();
    } else if (e.key === 'ArrowLeft') {
      showSlide(currentSlide - 1);
    } else if (e.key === 'ArrowRight') {
      showSlide(currentSlide + 1);
    }
  });
  
  // Swipe support for mobile
  let touchStartX = 0;
  let touchEndX = 0;
  
  sliderTrack.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  });
  
  sliderTrack.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  });
  
  const handleSwipe = () => {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        // Swipe left
        showSlide(currentSlide + 1);
      } else {
        // Swipe right
        showSlide(currentSlide - 1);
      }
    }
  };
}

private optimizePerformance(): void {
  // 1. Debounce scroll events
  let scrollTimeout: any;
  window.addEventListener('scroll', () => {
    if (!scrollTimeout) {
      scrollTimeout = setTimeout(() => {
        ScrollTrigger.refresh();
        scrollTimeout = null;
      }, 100);
    }
  });
  
  // 2. Limit GSAP updates
  gsap.ticker.lagSmoothing(1000);
  
  // 3. Optimize animations for mobile
  if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
    // Disable heavy animations on mobile
    ScrollTrigger.getAll().forEach(trigger => {
      if (trigger.vars && trigger.vars.scrub) {
        trigger.kill();
      }
    });
    
    // Simplify animations
    gsap.defaults({
      duration: 0.4,
      ease: "none"
    });
  }
  
  // 4. Optimize images
  this.optimizeImages();
  
  // 5. Reduce reflows
  this.minimizeReflows();
  
  // 6. Memory management
  this.setupMemoryManagement();
}

private optimizeImages(): void {
  // Add loading="lazy" to all images not in viewport
  const images = document.querySelectorAll('img:not([loading])');
  images.forEach((img, index) => {
    // Don't lazy load first 3 images (critical)
    if (index > 2) {
      (img as HTMLImageElement).loading = 'lazy';
    }
  });
  
  // Optimize video loading
  const videos = document.querySelectorAll('video');
  videos.forEach(video => {
    (video as HTMLVideoElement).preload = 'metadata';
    (video as HTMLVideoElement).playsInline = true;
    (video as HTMLVideoElement).muted = true;
  });
}

private minimizeReflows(): void {
  // Batch DOM updates
  const style = document.createElement('style');
  style.textContent = `
    .section, .gallery-item, .vision-img, .exp-card {
      will-change: transform;
      transform: translateZ(0);
      backface-visibility: hidden;
    }
    
    .hero-booking-widget {
      contain: layout style paint;
    }
    
    .gallery-track {
      contain: content;
    }
  `;
  document.head.appendChild(style);
}

private setupMemoryManagement(): void {
  // Clean up unused resources
  window.addEventListener('beforeunload', () => {
    ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    gsap.globalTimeline.clear();
  });
  
  // Garbage collection hints
  if ('requestIdleCallback' in window) {
    (window as any).requestIdleCallback(() => {
      if ('gc' in window) {
        (window as any).gc();
      }
    });
  }
  
  // Monitor memory usage
  if ('memory' in (performance as any)) {
    setInterval(() => {
      const memory = (performance as any).memory;
      if (memory.usedJSHeapSize > 100000000) { // 100MB
        console.warn('High memory usage:', memory.usedJSHeapSize);
        // Clear some caches if needed
        ScrollTrigger.refresh();
      }
    }, 30000);
  }
}

// main.ts (Inside the Main class)

// Add these new properties
suiteImages: string[] = [
    '/path/to/suite/image1.jpg', // REPLACE with your actual image paths
    '/path/to/suite/image2.jpg',
    '/path/to/suite/image3.jpg',
    '/path/to/suite/image4.jpg',
];
currentSlideIndex: number = 0;
isPopupOpen: boolean = false;

// Add this to your existing code, for example, after setupGSAPAnimations() in ngAfterViewInit
private setupMinimalSlider(): void {
    const popup = document.querySelector('.minimal-popup') as HTMLElement;
    const track = document.querySelector('.minimal-slider-track') as HTMLElement;
    const overlay = document.querySelector('.minimal-popup-overlay') as HTMLElement;
    const closeBtn = document.querySelector('.minimal-close-btn') as HTMLElement;
    const prevBtn = document.querySelector('.minimal-prev-btn') as HTMLElement;
    const nextBtn = document.querySelector('.minimal-next-btn') as HTMLElement;

    // Assumed selector for the button that opens the suite
    const exploreBtn = document.querySelector('.explore-suite-btn') as HTMLElement; 
    
    // Dynamically populate slides
    this.suiteImages.forEach(src => {
        const slide = document.createElement('div');
        slide.className = 'minimal-slide';
        const img = document.createElement('img');
        img.src = src;
        img.alt = 'Villa Misk Suite Image';
        slide.appendChild(img);
        track.appendChild(slide);
    });

    // Event Handlers
    exploreBtn?.addEventListener('click', () => this.openPopup());
    closeBtn?.addEventListener('click', () => this.closePopup());
    overlay?.addEventListener('click', () => this.closePopup());
    prevBtn?.addEventListener('click', () => this.changeSlide(-1));
    nextBtn?.addEventListener('click', () => this.changeSlide(1));

    window.addEventListener('keydown', (e) => {
        if (this.isPopupOpen) {
            if (e.key === 'Escape') this.closePopup();
            if (e.key === 'ArrowLeft') this.changeSlide(-1);
            if (e.key === 'ArrowRight') this.changeSlide(1);
        }
    });

    this.updateSlider(); // Initial render
}

openPopup(): void {
    const popup = document.querySelector('.minimal-popup') as HTMLElement;
    if (popup) {
        popup.classList.add('is-open');
        this.isPopupOpen = true;
        document.body.style.overflow = 'hidden'; 
        
        // FIX: Ensure slider positioning is calculated after the container is visible.
        setTimeout(() => {
            this.currentSlideIndex = 0; // Reset to first slide
            this.updateSlider();
        }, 50); // Small delay allows the browser to compute the layout
    }
}

closePopup(): void {
    const popup = document.querySelector('.minimal-popup') as HTMLElement;
    if (popup) {
        popup.classList.remove('is-open');
        this.isPopupOpen = false;
        document.body.style.overflow = ''; // Restore body scroll
    }
}

changeSlide(direction: number): void {
    const newIndex = this.currentSlideIndex + direction;
    if (newIndex >= 0 && newIndex < this.suiteImages.length) {
        this.currentSlideIndex = newIndex;
        this.updateSlider();
    } else if (newIndex < 0) {
        // Loop back to the last slide
        this.currentSlideIndex = this.suiteImages.length - 1;
        this.updateSlider();
    } else if (newIndex >= this.suiteImages.length) {
        // Loop back to the first slide
        this.currentSlideIndex = 0;
        this.updateSlider();
    }
}

updateSlider(): void {
    const track = document.querySelector('.minimal-slider-track') as HTMLElement;
    const slideWidth = (document.querySelector('.minimal-slide') as HTMLElement)?.offsetWidth || 0;
    
    // Use transform for smooth transition (optimized for GPU)
    track.style.transform = `translateX(-${this.currentSlideIndex * slideWidth}px)`;
}




// main.ts (Inside the Main class)

// Add this private method
private setupHeaderScrollEffect(): void {
    const header = document.getElementById('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) { // Scroll threshold of 50px
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }, { passive: true });
    }
}


}