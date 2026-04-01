export interface ServiceItem {
  id: string;
  title: string;
  icon: string;
  description: string;
  imageUrl: string;
}

export interface SiteContent {
  brandName: string;
  phoneNumber: string;
  pointColor: string;
  hero: {
    title: string;
    subtitle: string;
    description: string;
    imageUrl: string;
  };
  services: ServiceItem[];
  detailedServices: string[];
  detailedImageUrl: string;
  socialLinks: {
    danggeun: string;
    soomgo: string;
    naver: string;
  };
  footer: {
    address: string;
    businessNumber: string;
    owner: string;
  };
}
