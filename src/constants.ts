import { SiteContent } from './types';

export const INITIAL_CONTENT: SiteContent = {
  brandName: "홈앤뚝딱집수리",
  phoneNumber: "010-6360-3577",
  pointColor: "#26C6DA",
  hero: {
    title: "출장전문 홈앤뚝딱 집수리",
    subtitle: "인테리어 경력 20년, 정직하게! 내 집처럼!",
    description: "서울 도봉, 노원, 강북, 성북, 중랑 출장 가능! 못 하나도 박아드립니다. 작은 수리부터 큰 공사까지 믿고 맡겨주세요.",
    imageUrl: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=1920",
  },
  services: [
    { id: '1', title: "디지털도어락", icon: "Lock", description: "최신 디지털 도어락 설치 및 교체", imageUrl: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=800" },
    { id: '2', title: "각종 수전 교체", icon: "Droplets", description: "주방, 욕실 수도꼭지 및 수전 교체", imageUrl: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800" },
    { id: '3', title: "LED 조명 교체", icon: "Lightbulb", description: "집안 전체 LED 조명 및 스위치 교체", imageUrl: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800" },
    { id: '4', title: "방충망 교체", icon: "Grid", description: "미세 방충망 및 일반 방충망 교체", imageUrl: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800" },
    { id: '5', title: "변기/세면대 교체", icon: "Bath", description: "욕실 도기 교체 및 부속 수리", imageUrl: "https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&q=80&w=800" },
    { id: '6', title: "각종 문 수리", icon: "DoorOpen", description: "방문, 현관문, 경첩 및 도어클로저 수리", imageUrl: "https://images.unsplash.com/photo-1506377585622-bedcbb027afc?auto=format&fit=crop&q=80&w=800" },
  ],
  detailedServices: [
    "수도꼭지 교체", "도어클로저 설치", "악취 차단", "배수통 교체", "블라인드 설치",
    "전기/조명 공사", "페인트 시공", "데코타일 시공", "실리콘 재시공", "환풍기 교체",
    "빨래건조대 설치", "선반 설치", "가구 조립", "못 박기", "문고리 교체"
  ],
  detailedImageUrl: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=1000",
  socialLinks: {
    danggeun: "https://www.daangn.com",
    soomgo: "https://soomgo.com",
    naver: "https://map.naver.com",
  },
  footer: {
    address: "서울 도봉, 노원, 강북, 성북, 중랑 출장 가능",
    businessNumber: "123-45-67890",
    owner: "홍길동",
  }
};
