// UI "chrome" strings — navigation labels, buttons, form labels, messages.
// These are conceptually translations too; in Phase 2 they can be migrated
// into a `translations` table keyed by (namespace, key, locale) without any
// change to the component API (components only ever call `dict.xxx`).

export interface Dictionary {
  nav: {
    home: string;
    about: string;
    products: string;
    news: string;
    contact: string;
    languageLabel: string;
  };
  common: {
    viewDetails: string;
    viewProducts: string;
    learnMore: string;
    readMore: string;
    contactSales: string;
    exploreProducts: string;
    sendMessage: string;
    allProducts: string;
    categories: string;
    search: string;
    searchPlaceholder: string;
    clear: string;
    noResultsTitle: string;
    noResultsBody: string;
    loading: string;
    previous: string;
    next: string;
    page: string;
    of: string;
    breadcrumbHome: string;
    relatedNews: string;
    backToProducts: string;
    backToNews: string;
    featured: string;
    specifications: string;
    tryAgain: string;
    somethingWrong: string;
    pageNotFoundTitle: string;
    pageNotFoundBody: string;
    goHome: string;
  };
  home: {
    heroSlideLabel: string;
  };
  form: {
    company: string;
    country: string;
    phone: string;
    whatsapp: string;
    email: string;
    message: string;
    productName: string;
    inquiryAbout: string;
    submit: string;
    submitting: string;
    successTitle: string;
    successBody: string;
    errorTitle: string;
    errorBody: string;
    required: string;
    invalidEmail: string;
    invalidPhone: string;
    tooShort: string;
    messagePlaceholder: string;
    companyPlaceholder: string;
    countryPlaceholder: string;
  };
  footer: {
    description: string;
    quickLinks: string;
    ourProducts: string;
    contactUs: string;
    followUs: string;
    rights: string;
  };
  contactPage: {
    heading: string;
    intro: string;
    addressLabel: string;
    phoneLabel: string;
    emailLabel: string;
    hoursLabel: string;
    mapLabel: string;
    socialLabel: string;
    formHeading: string;
  };
  aboutPage: {
    heading: string;
    missionLabel: string;
  };
  productsPage: {
    heading: string;
    intro: string;
    filterLabel: string;
    resultsCount: string;
  };
  newsPage: {
    heading: string;
    intro: string;
  };
}
