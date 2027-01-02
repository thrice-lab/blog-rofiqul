export const site = {
  name: "কৃষিবিদ মোহাম্মদ রফিকুল ইসলাম",
  tagline: "মুক্তচিন্তক · সত্যসন্ধানী · সংকলক",
  copyright: "© ২০২৬ কৃষিবিদ মোহাম্মদ রফিকুল ইসলাম। সর্বস্বত্ব সংরক্ষিত।",
};

export const navItems = [
  { key: "nav_home", label: "হোম", href: "/" },
  { key: "nav_about", label: "সংকলক পরিচিতি", href: "/about" },
  { key: "nav_articles", label: "সংকলিত গ্রন্থসমূহ", href: "/books" },
  { key: "nav_movies", label: "প্রবন্ধ ও ভাবনা", href: "/essays" },
  { key: "nav_multimedia", label: "মাল্টিমিডিয়া", href: "/multimedia" },
  { key: "nav_contact", label: "যোগাযোগ", href: "/contact" },
];

export const searchItems = [
  ...navItems.map((item) => ({ title: item.label, subtitle: "পৃষ্ঠা", href: item.href })),
  { title: "পরিবর্তনের সময়ে ধারণার শক্তি", subtitle: "প্রবন্ধ ও ভাবনা", href: "/essays" },
  { title: "জটিল আখ্যান বোঝা", subtitle: "প্রবন্ধ ও ভাবনা", href: "/essays" },
  { title: "সম্প্রদায়ে পৌঁছানো গল্প", subtitle: "প্রবন্ধ ও ভাবনা", href: "/essays" },
  { title: "কৃষি, মাটি ও মানুষ", subtitle: "সংকলিত গ্রন্থসমূহ", href: "/books" },
  { title: "গ্রামীণ জীবনের চিত্র", subtitle: "সংকলিত গ্রন্থসমূহ", href: "/books" },
  { title: "ইতিহাসের ছায়ায়", subtitle: "সংকলিত গ্রন্থসমূহ", href: "/books" },
];
