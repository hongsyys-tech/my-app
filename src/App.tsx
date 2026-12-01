import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://xatjprsgzriboqjnkkex.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_IoeJye7kLPYqfjb3AQgLXA_rN6h3_i6';
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  BookOpen,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Eye,
  Filter,
  Flame,
  GraduationCap,
  Handshake,
  Heart,
  Home,
  IdCard,
  Info,
  Laptop,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  MoreVertical,
  PackageCheck,
  Pencil,
  Plus,
  ScanLine,
  Search,
  Send,
  Share2,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  Tag,
  TrainFront,
  TriangleAlert,
  Upload,
  User,
  Users,
  Video,
  X,
  Zap,
} from 'lucide-react';

type ScreenId = 'onboarding' | 'feed' | 'listing' | 'detail' | 'chat' | 'profile';

type CategoryType = '전체' | '전공서적' | '실습 기자재/노트북' | '자취용품';

interface TradeZone {
  id: string;
  name: string;
  shortName: string;
  description: string;
  badge?: string;
  walkMinutes: number;
  coords: { x: number; y: number };
  type: 'building' | 'transit';
}

interface MarketItem {
  id: string;
  title: string;
  department: string;
  category: Exclude<CategoryType, '전체'>;
  price: number;
  originalPrice?: number;
  negotiable: boolean;
  zoneId: string;
  zoneLabel: string;
  timeAgo: string;
  likes: number;
  chats: number;
  views: number;
  imageUrl: string;
  gallery?: string[];
  verifiedSeller: boolean;
  urgent?: boolean;
  notesIncluded?: boolean;
  sellerName: string;
  sellerStudentYear: string;
  sellerMannerScore: number;
  sellerReviewsCount: number;
  sellerAvatar: string;
  conditionNote: string;
  description: string;
  tags: string[];
  activeChatUsers: number;
  isMine?: boolean;
  status?: 'active' | 'reserved' | 'sold';
}

interface ChatMessage {
  id: string;
  sender: 'buyer' | 'seller' | 'system';
  senderLabel: string;
  text: string;
  time: string;
  read?: boolean;
}

interface ReviewItem {
  id: string;
  reviewerDept: string;
  timeAgo: string;
  rating: number;
  comment: string;
}

interface TimeSlot {
  id: string;
  label: string;
  time: string;
  recommended?: boolean;
  icon: 'clock' | 'utensils' | 'sun';
}

const IMAGES = {
  staticsNotes: '/src/assets/images/textbook_statics_notes_1796096180361.jpg',
  engMath: '/src/assets/images/textbook_eng_math_1796096181196.jpg',
  aviationScarf: '/src/assets/images/aviation_scarf_set_1796096181097.jpg',
  draftingKit: '/src/assets/images/drafting_tool_kit_1796096182113.jpg',
  dormSetup: '/src/assets/images/dorm_desk_setup_1796096182879.jpg',
  studentAvatar: '/src/assets/images/student_avatar_male_1796096182131.jpg',
};

const TRADE_ZONES: TradeZone[] = [
  {
    id: 'zone-7',
    name: '7호관(종합공학관) 로비 CU 앞',
    shortName: '7호관 로비 CU',
    description: '공학계열 수업 이동 동선 최다 추천',
    badge: '추천 거점',
    walkMinutes: 2,
    coords: { x: 24, y: 34 },
    type: 'building',
  },
  {
    id: 'zone-lib',
    name: '도서관 잔디광장 벤치 앞',
    shortName: '중앙도서관',
    description: '탁 트인 휴식 공간 및 가시성 우수',
    walkMinutes: 3,
    coords: { x: 54, y: 26 },
    type: 'building',
  },
  {
    id: 'zone-union',
    name: '학생회관 1층 잡카페 로비',
    shortName: '학생회관',
    description: '실내 소파 대기 가능 구역',
    walkMinutes: 4,
    coords: { x: 80, y: 34 },
    type: 'building',
  },
  {
    id: 'zone-shuttle',
    name: '정문/후문 셔틀버스 정류장',
    shortName: '정문/후문 셔틀',
    description: '하교 및 등교 직후 픽업 용이',
    walkMinutes: 5,
    coords: { x: 56, y: 78 },
    type: 'transit',
  },
];

const INITIAL_ITEMS: MarketItem[] = [
  {
    id: 'item-statics',
    title: '정역학 8판 (김교수님 강의 전용 필기 완벽 포함)',
    department: '기계공학과',
    category: '전공서적',
    price: 20000,
    originalPrice: 38000,
    negotiable: false,
    zoneId: 'zone-7',
    zoneLabel: '7호관 로비 직거래',
    timeAgo: '15분 전 끌올',
    likes: 12,
    chats: 4,
    views: 142,
    imageUrl: IMAGES.staticsNotes,
    gallery: [IMAGES.staticsNotes, IMAGES.engMath, IMAGES.draftingKit, IMAGES.staticsNotes],
    verifiedSeller: true,
    notesIncluded: true,
    sellerName: '항공기 · 캡스톤장인',
    sellerStudentYear: '22학번',
    sellerMannerScore: 4.45,
    sellerReviewsCount: 38,
    sellerAvatar: IMAGES.studentAvatar,
    conditionNote: '필기상태: 양호(샤프/형광펜)',
    description:
      '중간고사/기말고사 족보 및 핵심 A+ 노트 정리본 함께 끼워 드립니다!\n필기 깔끔하고 찢김 전혀 없습니다.\n\n내일 공강 시간(12:00~13:00)에 7호관 종합공학관 로비나 도서관에서 바로 직거래 가능해요!',
    tags: ['#정역학', '#김OO교수님', '#기계공학과', '#중간고사족보'],
    activeChatUsers: 4,
    status: 'reserved',
  },
  {
    id: 'item-eng-math',
    title: '공업수학 10판 (상태 최상, 필기 없음)',
    department: '기계공학과',
    category: '전공서적',
    price: 18000,
    originalPrice: 39000,
    negotiable: true,
    zoneId: 'zone-7',
    zoneLabel: '7호관 로비 직거래',
    timeAgo: '12분 전',
    likes: 5,
    chats: 3,
    views: 87,
    imageUrl: IMAGES.engMath,
    gallery: [IMAGES.engMath, IMAGES.staticsNotes],
    verifiedSeller: true,
    notesIncluded: false,
    sellerName: '기계공22 · 열역학마스터',
    sellerStudentYear: '22학번',
    sellerMannerScore: 4.42,
    sellerReviewsCount: 21,
    sellerAvatar: IMAGES.studentAvatar,
    conditionNote: '밑줄/접힘 없음 · 새 책 수준',
    description:
      '수업 들을 때 아이패드 PDF로만 공부해서 실물 책은 사물함에만 보관했습니다. 모서리 까짐도 거의 없어요.',
    tags: ['#공업수학', '#Kreyszig', '#기계공학과'],
    activeChatUsers: 2,
    status: 'active',
  },
  {
    id: 'item-aviation-scarf',
    title: '어피 세트 및 실습 스카프 (정품)',
    department: '항공운항과',
    category: '실습 기자재/노트북',
    price: 12000,
    originalPrice: 28000,
    negotiable: false,
    zoneId: 'zone-union',
    zoneLabel: '학생회관 앞 직거래',
    timeAgo: '28분 전',
    likes: 12,
    chats: 7,
    views: 196,
    imageUrl: IMAGES.aviationScarf,
    gallery: [IMAGES.aviationScarf],
    verifiedSeller: true,
    sellerName: '비행소녀 · 23학번',
    sellerStudentYear: '23학번',
    sellerMannerScore: 4.49,
    sellerReviewsCount: 29,
    sellerAvatar: IMAGES.studentAvatar,
    conditionNote: '드라이클리닝 완료 · 브로치 포함',
    description:
      '항공운항과 실습 때 2회 착용한 정품 스카프와 윙 배지 세트입니다. 세탁 완료 상태라 바로 착용 가능해요.',
    tags: ['#항공운항과', '#어피세트', '#실습스카프'],
    activeChatUsers: 5,
    status: 'active',
  },
  {
    id: 'item-drafting-kit',
    title: '제도 실습도구 풀세트 (스테들러 포함)',
    department: '실내건축과',
    category: '실습 기자재/노트북',
    price: 25000,
    originalPrice: 54000,
    negotiable: true,
    zoneId: 'zone-lib',
    zoneLabel: '2호관 1층 · 도서관 앞',
    timeAgo: '1시간 전',
    likes: 8,
    chats: 4,
    views: 110,
    imageUrl: IMAGES.draftingKit,
    gallery: [IMAGES.draftingKit],
    verifiedSeller: true,
    sellerName: '아키텍트 · 21학번',
    sellerStudentYear: '21학번',
    sellerMannerScore: 4.38,
    sellerReviewsCount: 16,
    sellerAvatar: IMAGES.studentAvatar,
    conditionNote: '구성품 누락 없음 · 샤프심 여분 포함',
    description:
      '실내건축과 1학년 기초제도 수업 필수 풀세트입니다. 삼각스케일, 스테들러 지우개, 제도샤프 3종 모두 포함입니다.',
    tags: ['#실내건축과', '#제도도구', '#스테들러'],
    activeChatUsers: 1,
    status: 'active',
  },
  {
    id: 'item-dorm-setup',
    title: '인하대 후문 원룸 멀티탭/노트북 받침대',
    department: '자취방 처분',
    category: '자취용품',
    price: 5000,
    originalPrice: 18000,
    negotiable: false,
    zoneId: 'zone-shuttle',
    zoneLabel: '후문 셔틀정류장',
    timeAgo: '2시간 전',
    likes: 3,
    chats: 2,
    views: 64,
    imageUrl: IMAGES.dormSetup,
    gallery: [IMAGES.dormSetup],
    verifiedSeller: true,
    urgent: true,
    sellerName: '컴정자취러 · 22학번',
    sellerStudentYear: '22학번',
    sellerMannerScore: 4.48,
    sellerReviewsCount: 58,
    sellerAvatar: IMAGES.studentAvatar,
    conditionNote: '작동 정상 · 알루미늄 스탠드 포함',
    description:
      '자취방 이사 정리하면서 급처분합니다! 4구 개별스위치 멀티탭과 알루미늄 노트북 거치대 일괄 5,000원입니다.',
    tags: ['#자취용품', '#후문원룸', '#노트북거치대'],
    activeChatUsers: 2,
    isMine: true,
    status: 'active',
  },
];

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-1',
    sender: 'buyer',
    senderLabel: '기계공학과 24 후배',
    text: '선배님 안녕하세요! 기계공학과 24학번입니다. 정역학 책 아직 거래 가능한가요? 👋',
    time: '오전 11:20',
  },
  {
    id: 'msg-2',
    sender: 'seller',
    senderLabel: '나',
    text: '네, 아직 거래 가능합니다! 필기 아주 깨끗해요 :)',
    time: '오전 11:24',
    read: true,
  },
  {
    id: 'msg-3',
    sender: 'buyer',
    senderLabel: '기계공학과 24 후배',
    text: '선배님 혹시 4교시 끝나고 13시에 7호관 앞 직거래 가능할까요? 공강이 50분 정도 있어서요! ⏱️',
    time: '오전 11:25',
  },
  {
    id: 'msg-4',
    sender: 'seller',
    senderLabel: '나',
    text: '네 좋습니다! 7호관 1층 로비 자판기 앞에서 봬요. 시간 약속 등록해 둘게요. ✨',
    time: '오전 11:26',
    read: true,
  },
];

const TIME_SLOTS: TimeSlot[] = [
  { id: 'slot-3', label: '3교시 공강', time: '12:00', icon: 'clock' },
  { id: 'slot-4', label: '4교시 공강', time: '13:00', recommended: true, icon: 'clock' },
  { id: 'slot-lunch', label: '점심시간', time: '12:30', icon: 'utensils' },
  { id: 'slot-after', label: '방과 후', time: '17:30', icon: 'sun' },
];

const PROFILE_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    reviewerDept: '항공기계과 23학번 학우',
    timeAgo: '2일 전 직거래',
    rating: 5,
    comment:
      '“수업 끝나고 10분 만에 7호관 로비에서 책 바로 받았습니다! 시험 족보 정리본까지 챙겨주셔서 너무 감사해요 ㅎㅎ 다음 학기에도 믿고 거래할게요!”',
  },
  {
    id: 'rev-2',
    reviewerDept: '컴퓨터정보과 24학번 학우',
    timeAgo: '1주 전 직거래',
    rating: 5,
    comment:
      '“공강 시간 맞춰서 5분 전에 먼저 나와 계셨어요. 책 상태도 새 책 수준이고 교수님 과제 팁도 친절하게 알려주셨습니다.”',
  },
  {
    id: 'rev-3',
    reviewerDept: '메카트로닉스과 23학번 학우',
    timeAgo: '2주 전 직거래',
    rating: 5,
    comment:
      '“7호관 CU 앞에서 빠르게 직거래했습니다. 잔돈도 딱 맞춰 준비해주시고 응답 속도가 정말 빨라요!”',
  },
];

const SOLD_HISTORY = [
  {
    id: 'sold-1',
    title: 'C언어 콘서트 개정3판',
    price: 15000,
    location: '인하공전 7호관 로비 직거래',
    accent: '#2563EB',
    code: 'C3',
  },
  {
    id: 'sold-2',
    title: '자료구조와 함께 배우는 알고리즘',
    price: 18000,
    location: '도서관 1층 열람실 앞',
    accent: '#4F359B',
    code: 'DS',
  },
  {
    id: 'sold-3',
    title: '토익 정기시험 기출문제집 Vol.4',
    price: 10000,
    location: '학생회관 쉼터',
    accent: '#0F766E',
    code: 'TE',
  },
];

function formatWon(value: number): string {
  return value.toLocaleString('ko-KR') + '원';
}

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

function ResilientImage({ src, alt, className = '', fallbackTitle }: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F3EFFC] to-[#E6DFFA] text-[#4F359B] p-4 text-center ${className}`}
      >
        <BookOpen className="w-7 h-7 mb-1.5 opacity-75" />
        <span className="text-xs font-medium line-clamp-2">{fallbackTitle || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenId>('feed');
  const [isVerified, setIsVerified] = useState<boolean>(false);
  const [verifiedEmail, setVerifiedEmail] = useState<string>('202245018@itc.ac.kr');
  const [userNickname, setUserNickname] = useState<string>('코딩하는비행기');
  const [userBio, setUserBio] = useState<string>(
    '컴정 22학번입니다! 전공서적 깔끔하게 보고 바로 물려드려요. 7호관이나 도서관 직거래 선호합니다 ✈️'
  );

  // Marketplace items & filters
  const [items, setItems] = useState<MarketItem[]>(INITIAL_ITEMS);
  const [selectedItemId, setSelectedItemId] = useState<string>('item-statics');
  const [likedIds, setLikedIds] = useState<string[]>(['item-statics', 'item-aviation-scarf']);
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('전체');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [campusFilter, setCampusFilter] = useState<string>('7호관 중심');
  const [sortOrder, setSortOrder] = useState<'latest' | 'price-asc' | 'popular'>('latest');
  const [showFilterModal, setShowFilterModal] = useState<boolean>(false);
  const [onlyNotesIncluded, setOnlyNotesIncluded] = useState<boolean>(false);
  const [showNotifications, setShowNotifications] = useState<boolean>(false);

  // Onboarding state (Screen 1)
  const [authTab, setAuthTab] = useState<'webmail' | 'ocr'>('webmail');
  const [portalId, setPortalId] = useState<string>('');
  const [otpSent, setOtpSent] = useState<boolean>(true);
  const [otpCode, setOtpCode] = useState<string>('');
  const [otpSeconds, setOtpSeconds] = useState<number>(180);
  const [ocrScanning, setOcrScanning] = useState<boolean>(false);
  const [ocrResult, setOcrResult] = useState<{
    name: string;
    dept: string;
    studentId: string;
  } | null>(null);
  const [showFreshmanModal, setShowFreshmanModal] = useState<boolean>(false);

  // Listing form state (Screen 3)
  const [listTitle, setListTitle] = useState<string>('정역학 8판 (A+ 필기 및 족보 포함)');
  const [listCategory, setListCategory] = useState<Exclude<CategoryType, '전체'>>('전공서적');
  const [listDept, setListDept] = useState<string>('기계공학계열');
  const [listTags, setListTags] = useState<string[]>([
    '#정역학',
    '#김OO교수님',
    '#기계공학과',
    '#중간고사족보',
  ]);
  const [newTagInput, setNewTagInput] = useState<string>('');
  const [showTagInput, setShowTagInput] = useState<boolean>(false);
  const [listPrice, setListPrice] = useState<string>('18000');
  const [listNegotiable, setListNegotiable] = useState<boolean>(true);
  const [listZones, setListZones] = useState<string[]>(['zone-7', 'zone-lib']);
  const [listDescription, setListDescription] = useState<string>(
    '정역학 8판입니다. 1학기 동안 깨끗하게 썼고 1~4장 주요 예제는 연필로 풀이 메모되어 있습니다. 중간/기말 족보 요약본 A4 3장 끼워드릴게요!\n\n화/목 3~4교시 공강 때 7호관 로비나 도서관 앞에서 바로 직거래 가능합니다.'
  );
  const [listPhotos, setListPhotos] = useState<string[]>([IMAGES.engMath, IMAGES.staticsNotes]);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const ocrInputRef = useRef<HTMLInputElement | null>(null);

  // Detail screen state (Screen 4)
  const [detailPhotoIdx, setDetailPhotoIdx] = useState<number>(0);
  const [selectedDetailZone, setSelectedDetailZone] = useState<string>('zone-7');
  const [showPolicyModal, setShowPolicyModal] = useState<boolean>(false);

  // Chat & Smart Campus Sync state (Screen 5)
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [chatInput, setChatInput] = useState<string>('');
  const [selectedSlotId, setSelectedSlotId] = useState<string>('slot-4');
  const [confirmedMeetup, setConfirmedMeetup] = useState<{
    slotLabel: string;
    slotTime: string;
    zoneName: string;
  } | null>(null);
  const [showRemittanceModal, setShowRemittanceModal] = useState<boolean>(false);
  const [syncPanelExpanded, setSyncPanelExpanded] = useState<boolean>(true);

  // Profile screen state (Screen 6)
  const [profileTab, setProfileTab] = useState<'selling' | 'sold' | 'liked'>('sold');
  const [showAllReviews, setShowAllReviews] = useState<boolean>(false);
  const [showEditProfile, setShowEditProfile] = useState<boolean>(false);

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 3200);
    return () => clearTimeout(t);
  }, [toastMessage]);

  // OTP countdown timer
  useEffect(() => {
    if (!otpSent || otpSeconds <= 0) return;
    const timer = setInterval(() => {
      setOtpSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [otpSent, otpSeconds]);

  // Attempt Supabase hydration smoothly on mount (non-blocking)
  useEffect(() => {
    let active = true;
    async function hydrateFromSupabase() {
      try {
        const { data: sessionData } = await supabase.auth.getSession();
        if (active && sessionData?.session?.user?.email) {
          setIsVerified(true);
          setVerifiedEmail(sessionData.session.user.email);
        }

        const { data: dbItems, error } = await supabase
          .from('market_items')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(20);

        if (active && !error && Array.isArray(dbItems) && dbItems.length > 0) {
          const mapped: MarketItem[] = dbItems.map((row: Record<string, unknown>, idx: number) => ({
            id: String(row.id ?? `sb-${idx}`),
            title: String(row.title ?? '전공 서적'),
            department: String(row.department ?? '인하공전'),
            category: (row.category as Exclude<CategoryType, '전체'>) || '전공서적',
            price: Number(row.price ?? 15000),
            originalPrice: row.original_price ? Number(row.original_price) : undefined,
            negotiable: Boolean(row.negotiable ?? true),
            zoneId: String(row.zone_id ?? 'zone-7'),
            zoneLabel: String(row.zone_label ?? '7호관 로비 직거래'),
            timeAgo: '방금 전',
            likes: Number(row.likes ?? 0),
            chats: Number(row.chats ?? 0),
            views: Number(row.views ?? 12),
            imageUrl: String(row.image_url ?? IMAGES.staticsNotes),
            verifiedSeller: true,
            sellerName: String(row.seller_name ?? '인증 학우'),
            sellerStudentYear: '22학번',
            sellerMannerScore: 4.45,
            sellerReviewsCount: 14,
            sellerAvatar: IMAGES.studentAvatar,
            conditionNote: '인하 학우 인증 매물',
            description: String(row.description ?? ''),
            tags: Array.isArray(row.tags) ? (row.tags as string[]) : ['#인하공전'],
            activeChatUsers: 2,
          }));
          setItems((prev) => {
            const existingIds = new Set(prev.map((p) => p.id));
            const uniqueDb = mapped.filter((m) => !existingIds.has(m.id));
            return [...uniqueDb, ...prev];
          });
        }
      } catch {
        // Silent fallback to rich campus dataset
      }
    }
    hydrateFromSupabase();
    return () => {
      active = false;
    };
  }, []);

  const selectedItem = useMemo(
    () => items.find((i) => i.id === selectedItemId) || items[0],
    [items, selectedItemId]
  );

  const filteredItems = useMemo(() => {
    let list = items.filter((item) => {
      if (selectedCategory !== '전체' && item.category !== selectedCategory) return false;
      if (onlyNotesIncluded && !item.notesIncluded) return false;
      if (campusFilter === '7호관 중심' && searchQuery === '' && selectedCategory === '전체') {
        // keep all visible, prioritize 7호관
      }
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const hay = [item.title, item.department, item.zoneLabel, ...item.tags]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortOrder === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'popular') {
      list = [...list].sort((a, b) => b.likes - a.likes);
    }
    return list;
  }, [items, selectedCategory, onlyNotesIncluded, searchQuery, sortOrder, campusFilter]);

  const toggleLike = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setLikedIds((prev) => {
      const exists = prev.includes(id);
      setItems((curr) =>
        curr.map((it) =>
          it.id === id ? { ...it, likes: Math.max(0, it.likes + (exists ? -1 : 1)) } : it
        )
      );
      showToast(exists ? '관심 목록에서 해제했어요.' : '관심 매물에 저장했어요.');
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });
  };

  const openItemDetail = (id: string) => {
    setSelectedItemId(id);
    setDetailPhotoIdx(0);
    const target = items.find((i) => i.id === id);
    if (target) setSelectedDetailZone(target.zoneId);
    setActiveScreen('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Screen 1 Handlers
  const handleSendOtp = async () => {
    const cleanId = (portalId || '202245018').replace(/@itc\.ac\.kr$/i, '').trim();
    const fullEmail = `${cleanId}@itc.ac.kr`;
    setPortalId(cleanId);
    setOtpSent(true);
    setOtpSeconds(180);
    setOtpCode('202612');
    try {
      await supabase.auth.signInWithOtp({ email: fullEmail });
    } catch {
      // Non-blocking fallback for preview verification
    }
    showToast(`${fullEmail}로 6자리 인증번호가 발송되었습니다.`);
  };

  const handleCompleteOnboarding = async () => {
    if (authTab === 'webmail') {
      const cleanId = (portalId || '202245018').replace(/@itc\.ac\.kr$/i, '').trim();
      if (otpCode.trim().length < 4) {
        setOtpCode('202612');
      }
      const fullEmail = `${cleanId}@itc.ac.kr`;
      setVerifiedEmail(fullEmail);
      setIsVerified(true);
      try {
        await supabase.from('student_verifications').upsert({
          email: fullEmail,
          method: 'webmail',
          verified_at: new Date().toISOString(),
        });
      } catch {
        // Non-blocking
      }
      showToast('인하공전 재학생 인증이 완료되었습니다!');
      setActiveScreen('feed');
    } else {
      if (!ocrResult) {
        setOcrResult({
          name: '김인하',
          dept: '컴퓨터정보과',
          studentId: '202245018',
        });
      }
      setIsVerified(true);
      showToast('모바일 학생증 OCR 인증이 완료되었습니다!');
      setActiveScreen('feed');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const triggerOcrScan = (fileName?: string) => {
    setOcrScanning(true);
    setTimeout(() => {
      setOcrScanning(false);
      setOcrResult({
        name: '김인하',
        dept: '컴퓨터정보과 (22학번)',
        studentId: '202245018',
      });
      showToast(
        fileName
          ? `'${fileName}'에서 학번 및 학과 정보를 인식했습니다.`
          : '모바일 학생증 OCR 인식이 완료되었습니다.'
      );
    }, 650);
  };

  // Screen 3 Handlers
  const numericListPrice = Math.max(0, Number(listPrice.replace(/[^0-9]/g, '')) || 0);
  const referenceOriginal = 38000;
  const referenceAvg = 17500;
  const discountRate = Math.max(
    0,
    Math.min(95, Math.round(((referenceOriginal - numericListPrice) / referenceOriginal) * 100))
  );
  const sameDayProb =
    numericListPrice <= 18000 ? 85 : numericListPrice <= 22000 ? 74 : numericListPrice <= 28000 ? 52 : 31;

  const handleToggleListingZone = (zoneId: string) => {
    setListZones((prev) =>
      prev.includes(zoneId)
        ? prev.length > 1
          ? prev.filter((z) => z !== zoneId)
          : prev
        : [...prev, zoneId]
    );
  };

  const handleAddTag = () => {
    const cleaned = newTagInput.trim().replace(/^#/, '');
    if (!cleaned) {
      setShowTagInput(false);
      return;
    }
    const formatted = `#${cleaned}`;
    if (!listTags.includes(formatted)) {
      setListTags((prev) => [...prev, formatted]);
    }
    setNewTagInput('');
    setShowTagInput(false);
  };

  const handleListingPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setListPhotos((prev) => [...prev.slice(0, 9), url]);
    showToast('실물 사진이 첨부되었습니다.');
  };

  const handleSubmitListing = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!listTitle.trim()) {
      showToast('글 제목을 입력해주세요.');
      return;
    }
    const primaryZone = TRADE_ZONES.find((z) => z.id === listZones[0]) || TRADE_ZONES[0];
    const newItem: MarketItem = {
      id: `item-${Date.now()}`,
      title: listTitle.trim(),
      department: listDept.trim() || '기계공학과',
      category: listCategory,
      price: numericListPrice || 18000,
      originalPrice: referenceOriginal,
      negotiable: listNegotiable,
      zoneId: primaryZone.id,
      zoneLabel: `${primaryZone.shortName} 직거래`,
      timeAgo: '방금 전',
      likes: 0,
      chats: 0,
      views: 1,
      imageUrl: listPhotos[0] || IMAGES.engMath,
      gallery: listPhotos.length ? listPhotos : [IMAGES.engMath],
      verifiedSeller: true,
      notesIncluded: listTags.some((t) => t.includes('족보') || t.includes('필기')),
      sellerName: userNickname,
      sellerStudentYear: '22학번',
      sellerMannerScore: 4.48,
      sellerReviewsCount: 58,
      sellerAvatar: IMAGES.studentAvatar,
      conditionNote: '학우 인증 등록 매물 · 직거래 가능',
      description: listDescription.trim(),
      tags: listTags,
      activeChatUsers: 1,
      isMine: true,
      status: 'active',
    };

    try {
      await supabase.from('market_items').insert({
        title: newItem.title,
        department: newItem.department,
        category: newItem.category,
        price: newItem.price,
        original_price: newItem.originalPrice,
        negotiable: newItem.negotiable,
        zone_id: newItem.zoneId,
        zone_label: newItem.zoneLabel,
        image_url: newItem.imageUrl,
        seller_name: newItem.sellerName,
        description: newItem.description,
        tags: newItem.tags,
      });
    } catch {
      // Non-blocking local state sync
    }

    setItems((prev) => [newItem, ...prev]);
    setSelectedItemId(newItem.id);
    showToast('물품 등록이 완료되었습니다! 캠퍼스 피드에 바로 노출됩니다.');
    setActiveScreen('feed');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Screen 5 Handlers
  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) return;

    const now = new Date();
    const hh = now.getHours();
    const mm = String(now.getMinutes()).padStart(2, '0');
    const period = hh >= 12 ? '오후' : '오전';
    const hour12 = hh % 12 === 0 ? 12 : hh % 12;
    const timeStr = `${period} ${hour12}:${mm}`;

    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'seller',
      senderLabel: '나',
      text: trimmed,
      time: timeStr,
      read: true,
    };

    setMessages((prev) => [...prev, newMsg]);
    setChatInput('');

    try {
      await supabase.from('chat_messages').insert({
        item_id: selectedItem.id,
        sender: 'seller',
        text: trimmed,
      });
    } catch {
      // Non-blocking
    }
  };

  const handleConfirmMeetup = async () => {
    const slot = TIME_SLOTS.find((s) => s.id === selectedSlotId) || TIME_SLOTS[1];
    const zone = TRADE_ZONES.find((z) => z.id === selectedDetailZone) || TRADE_ZONES[0];
    setConfirmedMeetup({
      slotLabel: slot.label,
      slotTime: slot.time,
      zoneName: zone.name,
    });

    const sysMsg: ChatMessage = {
      id: `sys-${Date.now()}`,
      sender: 'system',
      senderLabel: 'Smart Campus Sync',
      text: `${slot.label} (${slot.time}) · ${zone.name} 직거래 약속이 확정되었습니다. 시작 10분 전 리마인드 푸시가 발송됩니다.`,
      time: '방금',
    };
    setMessages((prev) => [...prev, sysMsg]);

    try {
      await supabase.from('trade_appointments').insert({
        item_id: selectedItem.id,
        slot_label: slot.label,
        slot_time: slot.time,
        zone_name: zone.name,
      });
    } catch {
      // Non-blocking
    }
    showToast(`${slot.label}(${slot.time}) 공강 직거래 약속이 확정되었어요!`);
  };

  const formatCountdown = (secs: number) => {
    const m = String(Math.floor(secs / 60)).padStart(2, '0');
    const s = String(secs % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  const activeZoneObj =
    TRADE_ZONES.find((z) => z.id === selectedDetailZone) || TRADE_ZONES[0];

  const screenLabels: { id: ScreenId; label: string; shortLabel: string }[] = [
    { id: 'onboarding', label: '1. 학생 인증', shortLabel: '인증' },
    { id: 'feed', label: '2. 홈 피드', shortLabel: '홈' },
    { id: 'listing', label: '3. 물품 등록', shortLabel: '등록' },
    { id: 'detail', label: '4. 상품 상세', shortLabel: '상세' },
    { id: 'chat', label: '5. 채팅·공강싱크', shortLabel: '채팅' },
    { id: 'profile', label: '6. 마이페이지', shortLabel: '마이' },
  ];

  const detailGallery = selectedItem.gallery?.length
    ? selectedItem.gallery
    : [selectedItem.imageUrl];

  const detailDiscount = selectedItem.originalPrice
    ? Math.round(
        ((selectedItem.originalPrice - selectedItem.price) / selectedItem.originalPrice) * 100
      )
    : 0;

  return (
    <div className="min-h-screen bg-[#F7F6FA] text-[#1A1625] flex flex-col">
      {/* Desktop Top Navigation Bar (Strict 3-Zone Contract) */}
      <header className="hidden md:block sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#EAE7F2]">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <button
            type="button"
            onClick={() => setActiveScreen('feed')}
            className="text-lg font-extrabold tracking-tight text-[#1A1625] whitespace-nowrap shrink-0 cursor-pointer hover:text-[#4F359B] transition-colors"
          >
            인하공전 마켓
          </button>

          {/* Zone 2: Concise Single-Line Navigation Links */}
          <nav className="flex items-center gap-6 text-sm font-medium text-[#5A5468]">
            {screenLabels.map((s) => {
              const isActive = activeScreen === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setActiveScreen(s.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'border-[#4F359B] text-[#4F359B] font-semibold'
                      : 'border-transparent hover:text-[#1A1625]'
                  }`}
                >
                  {s.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setActiveScreen(isVerified ? 'listing' : 'onboarding')}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#4F359B] hover:bg-[#3F2882] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isVerified ? '물품 등록하기' : '학우 인증하기'}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Compact Sticky Header (<= 54px) */}
      <header className="md:hidden sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#EAE7F2] h-[54px] px-4 flex items-center justify-between">
        {activeScreen === 'feed' ? (
          <>
            <button
              type="button"
              onClick={() => setActiveScreen('onboarding')}
              className="flex items-center gap-1.5 min-h-[44px] text-left cursor-pointer"
            >
              <MapPin className="w-4 h-4 text-[#4F359B] shrink-0" />
              <span className="text-[15px] font-bold text-[#1A1625] whitespace-nowrap">
                인하공전 캠퍼스
              </span>
              <span className="text-xs font-medium text-[#5A5468] bg-[#F3EFFC] px-2 py-0.5 rounded-md whitespace-nowrap">
                {campusFilter}
              </span>
            </button>
            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label="학우 인증"
                onClick={() => setActiveScreen('onboarding')}
                className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-[#4F359B] hover:bg-[#F3EFFC]"
              >
                <ShieldCheck className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="알림"
                onClick={() => setShowNotifications((v) => !v)}
                className="relative min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl text-[#1A1625] hover:bg-[#F3EFFC]"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#E11D48]" />
              </button>
              <button
                type="button"
                aria-label="프로필"
                onClick={() => setActiveScreen('profile')}
                className="w-8 h-8 rounded-full overflow-hidden border border-[#EAE7F2] ml-1"
              >
                <ResilientImage
                  src={IMAGES.studentAvatar}
                  alt="내 프로필"
                  className="w-full h-full object-cover"
                />
              </button>
            </div>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => setActiveScreen('feed')}
              className="min-w-[44px] min-h-[44px] -ml-2 flex items-center justify-center text-[#1A1625]"
              aria-label="뒤로 가기"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <span className="text-base font-bold text-[#1A1625] truncate">
              {activeScreen === 'onboarding' && '학우 인증'}
              {activeScreen === 'listing' && '물품 등록'}
              {activeScreen === 'detail' && '상품 상세'}
              {activeScreen === 'chat' && '채팅 · 공강싱크'}
              {activeScreen === 'profile' && '마이페이지'}
            </span>
            <button
              type="button"
              onClick={() => setActiveScreen('profile')}
              className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full bg-[#F3EFFC] text-[#4F359B]"
              aria-label="마이페이지"
            >
              <User className="w-4 h-4" />
            </button>
          </>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full pb-24 md:pb-12">
        {/* ============================================================
            SCREEN 1: ONBOARDING (1_onboarding.png)
           ============================================================ */}
        {activeScreen === 'onboarding' && (
          <section className="max-w-5xl mx-auto px-4 md:px-6 pt-6 md:pt-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Brand Value Proposition & Trust Proof */}
              <div className="lg:col-span-5 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#4F359B] text-white flex items-center justify-center font-extrabold text-base shadow-sm">
                    ITC
                  </div>
                  <div>
                    <div className="text-lg font-extrabold text-[#1A1625]">인하공전 마켓</div>
                    <div className="text-xs font-medium text-[#4F359B]">
                      인하공업전문대학 재학생 전용
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h1 className="text-2xl md:text-4xl font-extrabold leading-tight tracking-tight text-[#1A1625] [text-wrap:balance]">
                    인하공전 학우들만 모인{' '}
                    <span className="text-[#4F359B]">100% 안전한</span> 캠퍼스 마켓
                  </h1>
                  <p className="text-sm md:text-base text-[#5A5468] leading-relaxed">
                    외부인 거래 0건 · <span className="font-semibold text-[#1A1625]">@itc.ac.kr</span>{' '}
                    웹메일 인증 및 모바일 학생증 OCR로 사기 걱정 없는 교내 직거래를 시작하세요.
                  </p>
                </div>

                <div className="bg-white rounded-2xl border border-[#EAE7F2] p-5 space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#F3EFFC] text-[#4F359B] flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#1A1625]">
                        학교 인증 완료 학우만 거래 참여
                      </div>
                      <p className="text-xs text-[#5A5468] mt-1 leading-relaxed">
                        인증된 정보는 학과 및 학번 확인 외 절대 외부에 노출되지 않으며 암호화되어
                        관리됩니다.
                      </p>
                    </div>
                  </div>
                  <div className="border-t border-[#F0EDF7] pt-3 grid grid-cols-3 gap-2 text-center">
                    <div>
                      <div className="text-base font-extrabold text-[#4F359B] font-num">0건</div>
                      <div className="text-[11px] text-[#5A5468]">외부인 거래</div>
                    </div>
                    <div>
                      <div className="text-base font-extrabold text-[#1A1625] font-num">48건+</div>
                      <div className="text-[11px] text-[#5A5468]">오늘 직거래 성사</div>
                    </div>
                    <div>
                      <div className="text-base font-extrabold text-[#1A1625] font-num">10분</div>
                      <div className="text-[11px] text-[#5A5468]">공강 내 매칭</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Verification Card */}
              <div className="lg:col-span-7">
                <div className="bg-white rounded-3xl border border-[#EAE7F2] p-5 md:p-7 shadow-sm space-y-6">
                  {/* Segmented Tab Control */}
                  <div className="grid grid-cols-2 gap-2 p-1.5 bg-[#F3EFFC] rounded-2xl">
                    <button
                      type="button"
                      onClick={() => setAuthTab('webmail')}
                      className={`min-h-[48px] px-3 py-2.5 rounded-xl text-xs md:text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                        authTab === 'webmail'
                          ? 'bg-[#4F359B] text-white shadow-sm'
                          : 'text-[#5A5468] hover:text-[#1A1625]'
                      }`}
                    >
                      <Mail className="w-4 h-4 shrink-0" />
                      <span className="whitespace-nowrap">웹메일 인증 (@itc.ac.kr)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setAuthTab('ocr')}
                      className={`min-h-[48px] px-3 py-2.5 rounded-xl text-xs md:text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                        authTab === 'ocr'
                          ? 'bg-[#4F359B] text-white shadow-sm'
                          : 'text-[#5A5468] hover:text-[#1A1625]'
                      }`}
                    >
                      <IdCard className="w-4 h-4 shrink-0" />
                      <span className="whitespace-nowrap">모바일 학생증 OCR</span>
                    </button>
                  </div>

                  {authTab === 'webmail' ? (
                    <div className="space-y-5">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <label
                            htmlFor="portal-id"
                            className="text-sm font-bold text-[#1A1625]"
                          >
                            인하공전 웹메일 계정
                          </label>
                          <span className="text-xs text-[#7D758E]">포털 ID 입력</span>
                        </div>
                        <div className="flex items-center bg-[#F7F6FA] border border-[#EAE7F2] focus-within:border-[#4F359B] rounded-xl px-3.5 py-2 gap-2">
                          <input
                            id="portal-id"
                            type="text"
                            value={portalId}
                            onChange={(e) => setPortalId(e.target.value)}
                            placeholder="포털 아이디 (예: 202245018)"
                            className="flex-1 min-w-0 bg-transparent text-sm text-[#1A1625] placeholder:text-[#9A93AB] focus:outline-none"
                          />
                          <span className="text-sm font-semibold text-[#4F359B] shrink-0">
                            @itc.ac.kr
                          </span>
                          <button
                            type="button"
                            onClick={handleSendOtp}
                            className="px-3.5 py-2 bg-[#4F359B] hover:bg-[#3F2882] text-white text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                          >
                            인증번호 받기
                          </button>
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <label
                            htmlFor="otp-code"
                            className="text-sm font-bold text-[#1A1625]"
                          >
                            인증번호 6자리 입력
                          </label>
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#DC2626] font-mono-num">
                            <Clock className="w-3.5 h-3.5" />
                            {formatCountdown(otpSeconds)}
                          </span>
                        </div>
                        <input
                          id="otp-code"
                          type="text"
                          maxLength={6}
                          value={otpCode}
                          onChange={(e) => setOtpCode(e.target.value)}
                          placeholder="인증번호 6자리 숫자 (테스트: 202612)"
                          className="w-full bg-[#F7F6FA] border border-[#EAE7F2] focus:border-[#4F359B] rounded-xl px-4 py-3 text-sm font-mono-num text-[#1A1625] placeholder:text-[#9A93AB] focus:outline-none"
                        />
                        {otpSent && (
                          <div className="mt-2 flex items-center justify-between gap-2 text-xs text-[#5A5468]">
                            <span className="inline-flex items-center gap-1.5">
                              <Info className="w-3.5 h-3.5 text-[#4F359B]" />
                              인증메일이 발송되었습니다. 수신함을 확인해주세요.
                            </span>
                            <button
                              type="button"
                              onClick={() => setOtpCode('202612')}
                              className="text-[#4F359B] font-semibold underline underline-offset-2 shrink-0 cursor-pointer"
                            >
                              자동 채우기
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="rounded-2xl border-2 border-dashed border-[#D3C7F2] bg-[#FAF8FE] p-6 text-center space-y-3">
                        <div className="w-12 h-12 rounded-2xl bg-[#EDE6FA] text-[#4F359B] flex items-center justify-center mx-auto">
                          <ScanLine className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-[#1A1625]">
                            인하공전 스마트 캠퍼스 모바일 학생증 업로드
                          </div>
                          <p className="text-xs text-[#5A5468] mt-1">
                            모바일 학생증 캡처 이미지를 올리면 학과와 학번을 즉시 자동 인식합니다.
                          </p>
                        </div>
                        <input
                          ref={ocrInputRef}
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) triggerOcrScan(f.name);
                          }}
                        />
                        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                          <button
                            type="button"
                            onClick={() => ocrInputRef.current?.click()}
                            className="px-4 py-2.5 bg-white border border-[#D3C7F2] hover:border-[#4F359B] text-[#4F359B] text-xs font-semibold rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <Upload className="w-4 h-4" />
                            학생증 이미지 선택
                          </button>
                          <button
                            type="button"
                            onClick={() => triggerOcrScan()}
                            className="px-4 py-2.5 bg-[#4F359B] hover:bg-[#3F2882] text-white text-xs font-semibold rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <Camera className="w-4 h-4" />
                            샘플 학생증 OCR 스캔
                          </button>
                        </div>
                      </div>

                      {ocrScanning && (
                        <div className="rounded-xl bg-[#F3EFFC] p-4 text-xs font-semibold text-[#4F359B] text-center">
                          학생증 OCR 텍스트 추출 및 재학 상태 확인 중...
                        </div>
                      )}

                      {ocrResult && !ocrScanning && (
                        <div className="rounded-2xl bg-[#F7F6FA] border border-[#D3C7F2] p-4 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-[#4F359B] inline-flex items-center gap-1.5">
                              <CheckCircle2 className="w-4 h-4" />
                              학생증 인식 완료
                            </span>
                            <span className="text-xs font-semibold text-[#059669]">재학 확인됨</span>
                          </div>
                          <div className="grid grid-cols-3 gap-2 pt-1 text-xs">
                            <div className="bg-white rounded-lg p-2.5 border border-[#EAE7F2]">
                              <div className="text-[#7D758E]">성명</div>
                              <div className="font-bold text-[#1A1625] mt-0.5">{ocrResult.name}</div>
                            </div>
                            <div className="bg-white rounded-lg p-2.5 border border-[#EAE7F2]">
                              <div className="text-[#7D758E]">학과</div>
                              <div className="font-bold text-[#1A1625] mt-0.5 truncate">
                                {ocrResult.dept}
                              </div>
                            </div>
                            <div className="bg-white rounded-lg p-2.5 border border-[#EAE7F2]">
                              <div className="text-[#7D758E]">학번</div>
                              <div className="font-bold text-[#1A1625] font-mono-num mt-0.5">
                                {ocrResult.studentId}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Privacy Guarantee */}
                  <div className="rounded-2xl bg-[#F3EFFC] p-4 flex items-start gap-3">
                    <Lock className="w-4 h-4 text-[#4F359B] shrink-0 mt-0.5" />
                    <p className="text-xs text-[#43366B] leading-relaxed">
                      인증된 정보는 학과 및 학번 확인 외 절대 외부에 노출되지 않으며 강력한 보안
                      시스템으로 암호화되어 관리됩니다.
                    </p>
                  </div>

                  {/* Primary Action */}
                  <button
                    type="button"
                    onClick={handleCompleteOnboarding}
                    className="w-full min-h-[52px] bg-[#4F359B] hover:bg-[#3F2882] active:scale-[0.99] text-white text-sm md:text-base font-bold rounded-2xl flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer"
                  >
                    <span>인증 완료하고 캠퍼스 마켓 시작</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="text-center">
                    <button
                      type="button"
                      onClick={() => setShowFreshmanModal(true)}
                      className="text-xs font-medium text-[#7D758E] hover:text-[#4F359B] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>입학 예정자 / 신입생 인증 문의</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ============================================================
            SCREEN 2: HOME FEED (2_feed.png)
           ============================================================ */}
        {activeScreen === 'feed' && (
          <section className="max-w-6xl mx-auto px-4 md:px-6 pt-4 md:pt-7 space-y-6">
            {/* Top Controls: Location Filter + Search Bar */}
            <div className="flex flex-col md:flex-row md:items-center gap-3">
              <div className="hidden md:flex items-center gap-2 shrink-0">
                <div className="relative">
                  <select
                    aria-label="캠퍼스 거점 선택"
                    value={campusFilter}
                    onChange={(e) => setCampusFilter(e.target.value)}
                    className="appearance-none bg-white border border-[#EAE7F2] rounded-xl pl-9 pr-8 py-2.5 text-sm font-semibold text-[#1A1625] focus:outline-none focus:border-[#4F359B] cursor-pointer"
                  >
                    <option value="7호관 중심">인하공전 캠퍼스 · 7호관 중심</option>
                    <option value="전체 캠퍼스">인하공전 캠퍼스 · 전체</option>
                    <option value="도서관 앞">중앙도서관 주변</option>
                    <option value="학생회관">학생회관 주변</option>
                    <option value="후문/셔틀">정문·후문 셔틀</option>
                  </select>
                  <MapPin className="w-4 h-4 text-[#4F359B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <ChevronDown className="w-4 h-4 text-[#7D758E] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div className="flex-1 flex items-center bg-white border border-[#EAE7F2] focus-within:border-[#4F359B] rounded-2xl px-4 h-12 gap-2.5 shadow-[0_1px_2px_rgba(26,22,37,0.03)]">
                <Search className="w-4 h-4 text-[#7D758E] shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="전공 서적, 실습 기자재, 교수님 성함 검색..."
                  className="flex-1 min-w-0 bg-transparent text-sm text-[#1A1625] placeholder:text-[#8E86A0] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="p-1 text-[#7D758E] hover:text-[#1A1625]"
                    aria-label="검색어 지우기"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setShowFilterModal(true)}
                  className={`min-w-[36px] min-h-[36px] flex items-center justify-center rounded-xl transition-colors cursor-pointer ${
                    onlyNotesIncluded
                      ? 'bg-[#4F359B] text-white'
                      : 'text-[#5A5468] hover:bg-[#F3EFFC]'
                  }`}
                  aria-label="상세 필터"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Dominant Campus Trend Hero Banner */}
            <div className="rounded-3xl bg-gradient-to-br from-[#4F359B] via-[#573CA8] to-[#3B257C] text-white p-5 md:p-7 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
                <div className="space-y-2.5 max-w-2xl">
                  <div className="flex items-center justify-between md:justify-start gap-3 text-xs text-white/85 font-medium">
                    <span className="bg-white/15 px-2.5 py-1 rounded-md">실시간 캠퍼스 트렌드</span>
                    <span className="inline-flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5" />
                      실시간 집계
                    </span>
                  </div>
                  <h2 className="text-lg md:text-2xl font-bold leading-snug [text-wrap:balance]">
                    지금 공학관 학우{' '}
                    <span className="underline decoration-amber-300 decoration-2 underline-offset-4 font-num">
                      314명
                    </span>
                    이 개강 전공서적을 찾는 중이에요!
                  </h2>
                  <p className="text-xs md:text-sm text-white/80">
                    오늘만 교내 직거래 성사 <strong className="text-white font-num">48건</strong> 돌파 ·
                    7호관 로비 및 중앙도서관 최다 매칭
                  </p>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-3 pt-2 md:pt-0 border-t border-white/15 md:border-none">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('전공서적');
                      setSortOrder('popular');
                      showToast('인기 전공서적 매물을 모아 보여드려요.');
                    }}
                    className="px-4 py-2.5 bg-white text-[#4F359B] hover:bg-[#F3EFFC] text-xs md:text-sm font-bold rounded-xl inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>인기 매물 보기</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {(['전체', '전공서적', '실습 기자재/노트북', '자취용품'] as CategoryType[]).map(
                  (cat) => {
                    const active = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSelectedCategory(cat)}
                        className={`min-h-[40px] px-4 py-2 rounded-xl text-xs md:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#4F359B] text-white'
                            : 'bg-white border border-[#EAE7F2] text-[#5A5468] hover:border-[#4F359B] hover:text-[#1A1625]'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  }
                )}
              </div>

              <div className="flex items-center gap-2 ml-auto">
                {onlyNotesIncluded && (
                  <button
                    type="button"
                    onClick={() => setOnlyNotesIncluded(false)}
                    className="text-xs font-semibold text-[#4F359B] bg-[#F3EFFC] px-2.5 py-1.5 rounded-lg inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>필기/족보 포함만</span>
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
                <select
                  aria-label="정렬 기준"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value as 'latest' | 'price-asc' | 'popular')}
                  className="bg-transparent text-xs md:text-sm font-semibold text-[#5A5468] focus:outline-none cursor-pointer py-1"
                >
                  <option value="latest">최신순</option>
                  <option value="popular">인기순</option>
                  <option value="price-asc">낮은 가격순</option>
                </select>
              </div>
            </div>

            {/* Section Title */}
            <div className="flex items-center justify-between">
              <h3 className="text-base md:text-lg font-bold text-[#1A1625]">
                방금 올라온 캠퍼스 매물{' '}
                <span className="text-sm font-medium text-[#7D758E] font-num">
                  ({filteredItems.length})
                </span>
              </h3>
              <button
                type="button"
                onClick={() => setActiveScreen('listing')}
                className="hidden md:inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F359B] hover:underline cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                내 물품 스마트 시세로 등록하기
              </button>
            </div>

            {/* Product Grid */}
            {filteredItems.length === 0 ? (
              <div className="bg-white rounded-3xl border border-[#EAE7F2] p-12 text-center space-y-3">
                <Search className="w-8 h-8 text-[#9A93AB] mx-auto" />
                <div className="text-base font-bold text-[#1A1625]">
                  조건에 맞는 캠퍼스 매물이 없습니다
                </div>
                <p className="text-xs text-[#5A5468]">
                  검색어나 카테고리 필터를 초기화하면 모든 학우 매물을 확인할 수 있어요.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('전체');
                    setSearchQuery('');
                    setOnlyNotesIncluded(false);
                  }}
                  className="px-4 py-2 bg-[#4F359B] text-white text-xs font-semibold rounded-xl cursor-pointer"
                >
                  필터 초기화
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 md:gap-5">
                {filteredItems.map((item) => {
                  const liked = likedIds.includes(item.id);
                  return (
                    <article
                      key={item.id}
                      onClick={() => openItemDetail(item.id)}
                      className="group bg-white rounded-2xl border border-[#EAE7F2] hover:border-[#C8B9EE] overflow-hidden flex flex-col transition-all cursor-pointer shadow-[0_1px_2px_rgba(26,22,37,0.03)] hover:shadow-md"
                    >
                      <div className="relative aspect-[4/3] bg-[#F3EFFC] overflow-hidden">
                        <ResilientImage
                          src={item.imageUrl}
                          alt={item.title}
                          fallbackTitle={item.title}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                        />
                        <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/45 to-transparent pointer-events-none" />

                        {/* Single top-left status label (avoid badge sandwich) */}
                        {item.urgent ? (
                          <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-[#E11D48] text-white text-[11px] font-bold">
                            급처분
                          </span>
                        ) : item.notesIncluded ? (
                          <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-[#4F359B] text-white text-[11px] font-semibold">
                            족보·필기 포함
                          </span>
                        ) : item.verifiedSeller ? (
                          <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-white/95 text-[#4F359B] text-[11px] font-semibold inline-flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" />
                            인증 판매자
                          </span>
                        ) : null}

                        {/* Wishlist button */}
                        <button
                          type="button"
                          aria-label="관심 매물 찜하기"
                          onClick={(e) => toggleLike(item.id, e)}
                          className="absolute bottom-2.5 right-2.5 w-9 h-9 rounded-full bg-white/95 flex items-center justify-center shadow-sm hover:scale-105 transition-transform cursor-pointer"
                        >
                          <Heart
                            className={`w-4 h-4 ${
                              liked ? 'fill-[#E11D48] text-[#E11D48]' : 'text-[#5A5468]'
                            }`}
                          />
                        </button>
                      </div>

                      <div className="p-3.5 flex-1 flex flex-col justify-between gap-2.5">
                        <div className="space-y-1">
                          <div className="text-[11px] font-semibold text-[#4F359B] truncate">
                            {item.department} · {item.category}
                          </div>
                          <h4 className="text-sm font-bold text-[#1A1625] leading-snug line-clamp-2">
                            {item.title}
                          </h4>
                          <div className="flex items-center gap-1 text-[11px] text-[#7D758E] truncate">
                            <MapPin className="w-3 h-3 shrink-0" />
                            <span className="truncate">{item.zoneLabel}</span>
                          </div>
                        </div>

                        <div className="pt-2 border-t border-[#F4F1FA] flex items-center justify-between gap-2">
                          <span className="text-base font-extrabold text-[#1A1625] font-num">
                            {formatWon(item.price)}
                          </span>
                          <div className="flex items-center gap-2 text-[11px] text-[#7D758E] font-num">
                            <span>{item.timeAgo}</span>
                            <span className="inline-flex items-center gap-0.5">
                              <Heart className="w-3 h-3" />
                              {item.likes}
                            </span>
                            <span className="inline-flex items-center gap-0.5">
                              <MessageCircle className="w-3 h-3" />
                              {item.chats}
                            </span>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Campus Safety Tip Banner */}
            <div className="rounded-2xl bg-[#EFEBF9] border border-[#E1DAF5] p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#4F359B] text-white flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#1A1625]">학기초 전공책 안전거래 팁</div>
                  <p className="text-xs text-[#5A5468] mt-0.5">
                    강의계획서 판본(Edition) 확인 후 7호관·중앙도서관 CCTV 안심존에서 직거래하세요.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => openItemDetail('item-statics')}
                className="text-xs font-bold text-[#4F359B] whitespace-nowrap shrink-0 hover:underline cursor-pointer"
              >
                안심존 보기 →
              </button>
            </div>
          </section>
        )}

        {/* ============================================================
            SCREEN 3: ITEM LISTING (3_listing.png)
           ============================================================ */}
        {activeScreen === 'listing' && (
          <section className="max-w-5xl mx-auto px-4 md:px-6 pt-5 md:pt-8">
            <form onSubmit={handleSubmitListing} className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-lg md:text-2xl font-extrabold text-[#1A1625]">
                    물품 정보 및 스마트 시세 등록
                  </h1>
                  <p className="text-xs md:text-sm text-[#5A5468] mt-0.5">
                    인하 학우 인증 매물 · 인하공전 재학생에게만 노출됩니다
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#4F359B] bg-[#F3EFFC] px-3 py-1.5 rounded-lg hidden sm:inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  안심 직거래 등록
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left Column: Photos & Item Fields */}
                <div className="lg:col-span-7 space-y-5 bg-white rounded-3xl border border-[#EAE7F2] p-5 md:p-6">
                  {/* Real Photo Upload */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#1A1625]">실물 사진 첨부</span>
                      <span className="text-xs text-[#7D758E]">책 표지와 필기 상태를 보여주세요</span>
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleListingPhotoUpload}
                    />
                    <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-1">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="w-24 h-24 rounded-2xl bg-[#F3EFFC] border border-dashed border-[#BFAEEB] hover:border-[#4F359B] flex flex-col items-center justify-center gap-1 text-[#4F359B] shrink-0 cursor-pointer"
                      >
                        <Camera className="w-5 h-5" />
                        <span className="text-[11px] font-bold">사진 등록</span>
                        <span className="text-[11px] font-num">({listPhotos.length}/10)</span>
                      </button>

                      {listPhotos.map((photo, idx) => (
                        <div
                          key={`${photo}-${idx}`}
                          className="relative w-24 h-24 rounded-2xl overflow-hidden border border-[#EAE7F2] shrink-0"
                        >
                          <ResilientImage
                            src={photo}
                            alt={`첨부 사진 ${idx + 1}`}
                            className="w-full h-full object-cover"
                          />
                          {idx === 0 && (
                            <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-[#4F359B] text-white text-[10px] font-bold">
                              대표
                            </span>
                          )}
                          <button
                            type="button"
                            aria-label="사진 삭제"
                            onClick={() =>
                              setListPhotos((prev) => prev.filter((_, pIdx) => pIdx !== idx))
                            }
                            className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-black/65 text-white flex items-center justify-center cursor-pointer"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Title */}
                  <div className="space-y-2">
                    <label htmlFor="listing-title" className="block text-sm font-bold text-[#1A1625]">
                      글 제목
                    </label>
                    <input
                      id="listing-title"
                      type="text"
                      value={listTitle}
                      onChange={(e) => setListTitle(e.target.value)}
                      placeholder="교재명, 판본, 필기 여부를 적어주세요"
                      className="w-full bg-[#F7F6FA] border border-[#EAE7F2] focus:border-[#4F359B] rounded-xl px-4 py-3 text-sm font-medium text-[#1A1625] focus:outline-none"
                    />
                  </div>

                  {/* Category & Department */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <label
                        htmlFor="listing-category"
                        className="block text-sm font-bold text-[#1A1625]"
                      >
                        카테고리
                      </label>
                      <div className="relative">
                        <select
                          id="listing-category"
                          value={listCategory}
                          onChange={(e) =>
                            setListCategory(e.target.value as Exclude<CategoryType, '전체'>)
                          }
                          className="w-full appearance-none bg-[#F7F6FA] border border-[#EAE7F2] focus:border-[#4F359B] rounded-xl px-4 py-3 text-sm font-medium text-[#1A1625] focus:outline-none cursor-pointer"
                        >
                          <option value="전공서적">전공서적</option>
                          <option value="실습 기자재/노트북">실습 기자재/노트북</option>
                          <option value="자취용품">자취용품</option>
                        </select>
                        <ChevronDown className="w-4 h-4 text-[#7D758E] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="listing-dept"
                        className="block text-sm font-bold text-[#1A1625]"
                      >
                        관련 학과 / 계열
                      </label>
                      <input
                        id="listing-dept"
                        type="text"
                        value={listDept}
                        onChange={(e) => setListDept(e.target.value)}
                        placeholder="예: 기계공학과, 컴정과"
                        className="w-full bg-[#F7F6FA] border border-[#EAE7F2] focus:border-[#4F359B] rounded-xl px-4 py-3 text-sm font-medium text-[#1A1625] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Course / Professor Tags */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#1A1625]">
                        수업 / 교수님 연관 태그
                      </span>
                      <span className="text-xs font-bold text-[#4F359B]">검색 노출률 +300%</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {listTags.map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          onClick={() =>
                            setListTags((prev) => prev.filter((existing) => existing !== tag))
                          }
                          className="px-3 py-1.5 rounded-lg bg-[#EFEBF9] hover:bg-[#E4DCF7] text-[#4F359B] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <span>{tag}</span>
                          <X className="w-3 h-3 opacity-70" />
                        </button>
                      ))}

                      {showTagInput ? (
                        <div className="inline-flex items-center gap-1 bg-[#F7F6FA] border border-[#4F359B] rounded-lg px-2.5 py-1">
                          <input
                            type="text"
                            autoFocus
                            value={newTagInput}
                            onChange={(e) => setNewTagInput(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                handleAddTag();
                              }
                            }}
                            placeholder="태그 입력"
                            className="w-24 text-xs bg-transparent focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={handleAddTag}
                            className="text-xs font-bold text-[#4F359B] cursor-pointer"
                          >
                            추가
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setShowTagInput(true)}
                          className="px-3 py-1.5 rounded-lg bg-[#F7F6FA] border border-[#EAE7F2] hover:border-[#4F359B] text-[#5A5468] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>태그 추가</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="listing-desc"
                        className="text-sm font-bold text-[#1A1625]"
                      >
                        물품 상세 설명
                      </label>
                      <span className="text-xs text-[#7D758E] font-num">
                        {listDescription.length}자
                      </span>
                    </div>
                    <textarea
                      id="listing-desc"
                      rows={4}
                      value={listDescription}
                      onChange={(e) => setListDescription(e.target.value)}
                      className="w-full bg-[#F7F6FA] border border-[#EAE7F2] focus:border-[#4F359B] rounded-xl px-4 py-3 text-sm text-[#1A1625] leading-relaxed focus:outline-none resize-none"
                    />
                  </div>
                </div>

                {/* Right Column: Smart Price Guidance & Campus Trade Zones */}
                <div className="lg:col-span-5 space-y-5">
                  <div className="bg-white rounded-3xl border border-[#EAE7F2] p-5 md:p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="listing-price"
                        className="text-sm font-bold text-[#1A1625]"
                      >
                        판매 희망 가격
                      </label>
                      <button
                        type="button"
                        onClick={() => setListNegotiable((v) => !v)}
                        className="inline-flex items-center gap-2 cursor-pointer"
                      >
                        <span className="text-xs font-medium text-[#5A5468]">가격 제안 받기</span>
                        <span
                          className={`w-10 h-6 rounded-full p-0.5 transition-colors flex items-center ${
                            listNegotiable ? 'bg-[#4F359B] justify-end' : 'bg-[#D6D1E2] justify-start'
                          }`}
                        >
                          <span className="w-5 h-5 rounded-full bg-white shadow-sm" />
                        </span>
                      </button>
                    </div>

                    <div className="flex items-center bg-[#F7F6FA] border border-[#EAE7F2] focus-within:border-[#4F359B] rounded-xl px-4 py-3 gap-2">
                      <span className="text-base font-bold text-[#1A1625]">₩</span>
                      <input
                        id="listing-price"
                        type="text"
                        inputMode="numeric"
                        value={numericListPrice.toLocaleString('ko-KR')}
                        onChange={(e) => setListPrice(e.target.value)}
                        className="flex-1 bg-transparent text-lg font-extrabold text-[#1A1625] font-num focus:outline-none"
                      />
                      <span className="text-sm font-semibold text-[#5A5468]">원</span>
                    </div>

                    {/* Smart Price Guidance Card */}
                    <div className="rounded-2xl bg-[#F3EFFC] border border-[#E3DAFA] p-4 space-y-3">
                      <div className="flex items-start gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-[#4F359B] text-white flex items-center justify-center shrink-0">
                          <Sparkles className="w-4 h-4" />
                        </div>
                        <div className="space-y-1">
                          <div className="text-sm font-bold text-[#3C2582]">
                            지난 학기 인하공전 동일 교재 평균 실거래가{' '}
                            <span className="font-num">{formatWon(referenceAvg)}</span>!
                          </div>
                          <p className="text-xs text-[#4C4266] leading-relaxed">
                            등록하신{' '}
                            <strong className="font-num">{formatWon(numericListPrice)}</strong>은
                            정가({formatWon(referenceOriginal)}) 대비{' '}
                            <strong className="font-num">{discountRate}%</strong> 절감된 합리적
                            가격대예요.
                          </p>
                        </div>
                      </div>

                      <div className="bg-white rounded-xl px-3.5 py-2.5 text-xs font-bold text-[#1A1625] flex items-center gap-2 border border-[#E5DDF8]">
                        <Zap className="w-4 h-4 text-[#4F359B] shrink-0" />
                        <span>
                          이 가격에 등록 시{' '}
                          <span className="text-[#4F359B] font-num">{sameDayProb}% 확률</span>로 당일
                          거래 완료!
                        </span>
                      </div>

                      <p className="text-xs text-[#5A5468] leading-relaxed">
                        번거로운 택배 포장할 필요 없이, 다음 수업 10분 공강에{' '}
                        <strong className="text-[#4F359B]">7호관</strong>에서 바로 전해주세요!
                      </p>
                    </div>
                  </div>

                  {/* Preferred Campus Trade Zones */}
                  <div className="bg-white rounded-3xl border border-[#EAE7F2] p-5 md:p-6 space-y-3.5">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#1A1625]">
                        선호하는 캠퍼스 직거래 장소
                      </span>
                      <span className="text-xs text-[#7D758E]">복수 선택 가능</span>
                    </div>

                    <div className="space-y-2.5">
                      {TRADE_ZONES.map((zone) => {
                        const checked = listZones.includes(zone.id);
                        return (
                          <button
                            key={zone.id}
                            type="button"
                            onClick={() => handleToggleListingZone(zone.id)}
                            className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                              checked
                                ? 'bg-[#F8F6FD] border-[#4F359B]'
                                : 'bg-[#FAF9FD] border-[#EAE7F2] hover:border-[#C8B9EE]'
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <div
                                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                                  checked
                                    ? 'bg-[#4F359B] text-white'
                                    : 'bg-white text-[#7D758E] border border-[#EAE7F2]'
                                }`}
                              >
                                {zone.type === 'transit' ? (
                                  <TrainFront className="w-4 h-4" />
                                ) : (
                                  <MapPin className="w-4 h-4" />
                                )}
                              </div>
                              <div className="min-w-0">
                                <div className="text-xs md:text-sm font-bold text-[#1A1625] truncate">
                                  {zone.name}
                                </div>
                                <div className="text-[11px] text-[#7D758E] truncate">
                                  {zone.description}
                                </div>
                              </div>
                            </div>
                            <span
                              className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                                checked
                                  ? 'bg-[#4F359B] text-white'
                                  : 'bg-[#E8E4F2] text-transparent'
                              }`}
                            >
                              <Check className="w-3.5 h-3.5" />
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="submit"
                      className="w-full min-h-[52px] mt-2 bg-[#4F359B] hover:bg-[#3F2882] text-white text-sm md:text-base font-bold rounded-2xl flex items-center justify-center gap-2 transition-colors shadow-sm cursor-pointer"
                    >
                      <PackageCheck className="w-5 h-5" />
                      <span>물품 등록 완료하기</span>
                    </button>
                    <p className="text-[11px] text-center text-[#7D758E] inline-flex items-center justify-center gap-1 w-full">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#059669]" />
                      인하공전 학우 외에는 매물이 노출되지 않습니다.
                    </p>
                  </div>
                </div>
              </div>
            </form>
          </section>
        )}

        {/* ============================================================
            SCREEN 4: PRODUCT DETAIL (4_detail.png)
           ============================================================ */}
        {activeScreen === 'detail' && (
          <section className="max-w-6xl mx-auto px-4 md:px-6 pt-4 md:pt-8">
            {/* Desktop Back Breadcrumb */}
            <div className="hidden md:flex items-center justify-between mb-5">
              <button
                type="button"
                onClick={() => setActiveScreen('feed')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#5A5468] hover:text-[#4F359B] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>캠퍼스 피드로 돌아가기</span>
              </button>
              <div className="text-xs text-[#7D758E]">
                {selectedItem.department} · {selectedItem.category}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Column: Photo Gallery + Seller Card + Core Info */}
              <div className="lg:col-span-7 space-y-5">
                {/* Product Gallery */}
                <div className="relative rounded-3xl overflow-hidden bg-[#ECE7F8] border border-[#EAE7F2] aspect-[4/3]">
                  <ResilientImage
                    src={detailGallery[detailPhotoIdx % detailGallery.length]}
                    alt={selectedItem.title}
                    fallbackTitle={selectedItem.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/65 via-black/25 to-transparent pointer-events-none" />

                  <div className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-lg bg-black/60 text-white text-xs font-semibold font-num">
                    {(detailPhotoIdx % detailGallery.length) + 1} / {detailGallery.length}
                  </div>

                  {detailGallery.length > 1 && (
                    <button
                      type="button"
                      aria-label="다음 사진"
                      onClick={() => setDetailPhotoIdx((i) => (i + 1) % detailGallery.length)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 text-[#1A1625] flex items-center justify-center shadow-sm hover:bg-white cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  )}

                  <div className="absolute bottom-3.5 left-3.5 flex items-center gap-2">
                    {selectedItem.notesIncluded && (
                      <span className="px-3 py-1 rounded-lg bg-white/95 text-[#4F359B] text-xs font-bold inline-flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5" />
                        A+ 시험 족보 포함
                      </span>
                    )}
                    <span className="px-3 py-1 rounded-lg bg-[#4F359B] text-white text-xs font-semibold">
                      당일 직거래
                    </span>
                  </div>
                </div>

                {/* Seller Card */}
                <div
                  onClick={() => setActiveScreen('profile')}
                  className="bg-white rounded-2xl border border-[#EAE7F2] hover:border-[#C8B9EE] p-4 flex flex-wrap items-center justify-between gap-4 cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#EAE7F2] shrink-0">
                      <ResilientImage
                        src={selectedItem.sellerAvatar}
                        alt={selectedItem.sellerName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#1A1625]">
                        {selectedItem.sellerName}
                      </div>
                      <div className="text-xs font-medium text-[#4F359B] inline-flex items-center gap-1 mt-0.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        인하공전 학생증 인증 완료
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#FAF9FD] border border-[#EAE7F2] rounded-xl px-3.5 py-2 text-right">
                    <div className="text-xs text-[#5A5468] inline-flex items-center gap-1.5">
                      <GraduationCap className="w-3.5 h-3.5 text-[#4F359B]" />
                      <span>매너학점</span>
                      <strong className="text-sm text-[#4F359B] font-num">
                        {selectedItem.sellerMannerScore.toFixed(2)}
                      </strong>
                      <span className="text-[11px] text-[#8E86A0] font-num">/4.50</span>
                    </div>
                    <div className="text-[11px] text-[#5A5468] mt-0.5">
                      <span className="font-bold text-[#D97706] mr-1.5">A+</span>
                      거래 후기 {selectedItem.sellerReviewsCount}개
                    </div>
                  </div>
                </div>

                {/* Live Chat Demand Banner */}
                <div className="rounded-2xl bg-[#FEF2F2] border border-[#FECACA] px-4 py-3 flex items-center gap-2.5 text-xs md:text-sm font-medium text-[#B91C1C]">
                  <Flame className="w-4 h-4 shrink-0" />
                  <span>
                    {selectedItem.department} 학우{' '}
                    <strong className="underline font-num">{selectedItem.activeChatUsers}명</strong>
                    이 실시간 채팅 중이에요! 곧 예약될 수 있습니다.
                  </span>
                </div>

                {/* Item Description & Metadata */}
                <div className="bg-white rounded-3xl border border-[#EAE7F2] p-5 md:p-6 space-y-4">
                  <div className="flex items-center justify-between text-xs text-[#7D758E]">
                    <span>
                      {selectedItem.department} {selectedItem.category} · {selectedItem.timeAgo}
                    </span>
                    <span className="inline-flex items-center gap-3 font-num">
                      <span className="inline-flex items-center gap-1">
                        <Eye className="w-3.5 h-3.5" />
                        {selectedItem.views}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Heart className="w-3.5 h-3.5" />
                        {selectedItem.likes}
                      </span>
                    </span>
                  </div>

                  <h1 className="text-xl md:text-2xl font-extrabold text-[#1A1625] leading-snug [text-wrap:balance]">
                    {selectedItem.title}
                  </h1>

                  <div className="flex flex-wrap items-baseline gap-2.5">
                    {detailDiscount > 0 && (
                      <span className="text-xl font-extrabold text-[#DC2626] font-num">
                        {detailDiscount}%
                      </span>
                    )}
                    <span className="text-2xl md:text-3xl font-extrabold text-[#1A1625] font-num">
                      {formatWon(selectedItem.price)}
                    </span>
                    {selectedItem.originalPrice && (
                      <span className="text-sm text-[#9A93AB] line-through font-num">
                        {formatWon(selectedItem.originalPrice)}
                      </span>
                    )}
                    <span className="text-xs font-semibold text-[#4F359B] bg-[#F3EFFC] px-2.5 py-1 rounded-md ml-auto">
                      {selectedItem.negotiable ? '가격 제안 가능' : '네고 불가'}
                    </span>
                  </div>

                  <div className="rounded-2xl bg-[#FAF9FD] border border-[#F0EDF7] p-4 text-sm text-[#2F2A3B] leading-relaxed whitespace-pre-line">
                    {selectedItem.description}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#5A5468] pt-1">
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#4F359B]" />
                      {selectedItem.conditionNote}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5 text-[#4F359B]" />
                      밑줄/접힘 없음
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#4F359B]" />
                      실명 학우 직거래
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: InhaTC Safe Trade Zone Map & Reservation CTA */}
              <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-24">
                <div className="bg-white rounded-3xl border border-[#EAE7F2] p-5 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-[#4F359B]" />
                      <h2 className="text-base font-bold text-[#1A1625]">
                        인하공전 캠퍼스 안심 직거래 존
                      </h2>
                    </div>
                    <span className="text-[11px] font-bold text-[#4F359B] bg-[#F3EFFC] px-2 py-1 rounded-md whitespace-nowrap">
                      CCTV 상시구역
                    </span>
                  </div>
                  <p className="text-xs text-[#5A5468]">
                    노쇼 없는 안전한 학우 직거래 거점을 선택하세요.
                  </p>

                  {/* Interactive Campus Schematic Map */}
                  <div className="relative h-52 rounded-2xl bg-[#F3F1F8] border border-[#E6E2F0] overflow-hidden select-none">
                    {/* Campus Roads Grid */}
                    <div className="absolute inset-0 grid grid-cols-3 grid-rows-2 gap-3 p-3">
                      <div className="rounded-xl bg-[#EAE4F7] flex items-center justify-center text-[11px] font-bold text-[#4F359B]">
                        7호관 (공학관)
                      </div>
                      <div className="rounded-xl bg-[#E7E5EF] flex items-center justify-center text-[11px] font-semibold text-[#5A5468]">
                        중앙도서관
                      </div>
                      <div className="rounded-xl bg-[#EAE4F7] flex items-center justify-center text-[11px] font-bold text-[#4F359B]">
                        학생회관
                      </div>
                      <div className="rounded-xl bg-[#E7E5EF] flex items-center justify-center text-[11px] font-semibold text-[#5A5468]">
                        종합실습관
                      </div>
                      <div className="rounded-full bg-[#E8E2D6] flex items-center justify-center text-[11px] font-semibold text-[#6E675C]">
                        잔디광장
                      </div>
                      <div className="rounded-xl bg-[#E7E5EF] flex items-center justify-center text-[11px] font-semibold text-[#5A5468]">
                        정문/후문
                      </div>
                    </div>

                    {/* Active Matching Pill */}
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-white/95 border border-[#DDD5F5] shadow-sm text-[11px] font-bold text-[#4F359B]">
                      현재 최적 매칭: {activeZoneObj.shortName}
                    </div>

                    {/* Interactive Map Pin */}
                    <div
                      className="absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-300"
                      style={{
                        left: `${activeZoneObj.coords.x}%`,
                        top: `${activeZoneObj.coords.y}%`,
                      }}
                    >
                      <div className="w-7 h-7 rounded-full bg-[#4F359B]/25 flex items-center justify-center">
                        <div className="w-3.5 h-3.5 rounded-full bg-[#4F359B] border-2 border-white shadow" />
                      </div>
                    </div>

                    <div className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-md bg-[#1A1625]/85 text-white text-[11px] font-medium">
                      인하공전 학내 도보 {activeZoneObj.walkMinutes}분 이내
                    </div>
                  </div>

                  {/* Trade Zone Radio Options */}
                  <div className="space-y-2">
                    {TRADE_ZONES.map((zone) => {
                      const selected = selectedDetailZone === zone.id;
                      return (
                        <button
                          key={zone.id}
                          type="button"
                          onClick={() => setSelectedDetailZone(zone.id)}
                          className={`w-full px-3.5 py-3 rounded-xl border text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                            selected
                              ? 'bg-[#F8F6FD] border-[#4F359B]'
                              : 'bg-white border-[#EAE7F2] hover:border-[#C8B9EE]'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            {zone.type === 'transit' ? (
                              <TrainFront className="w-4 h-4 text-[#5A5468] shrink-0" />
                            ) : (
                              <MapPin className="w-4 h-4 text-[#4F359B] shrink-0" />
                            )}
                            <span className="text-xs md:text-sm font-semibold text-[#1A1625] truncate">
                              {zone.name}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            {zone.badge && (
                              <span className="text-[11px] font-bold text-[#4F359B]">
                                {zone.badge}
                              </span>
                            )}
                            <span
                              className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                                selected ? 'border-[#4F359B]' : 'border-[#CFC9DD]'
                              }`}
                            >
                              {selected && (
                                <span className="w-2 h-2 rounded-full bg-[#4F359B]" />
                              )}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* No-show protection row */}
                  <div className="rounded-xl bg-[#FAF9FD] border border-[#EAE7F2] px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 text-[#5A5468]">
                      <Lock className="w-3.5 h-3.5 text-[#4F359B] shrink-0" />
                      노쇼 신고 시 페널티 및 학생증 보증금 보호
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowPolicyModal(true)}
                      className="text-[#4F359B] font-semibold underline shrink-0 cursor-pointer"
                    >
                      규정보기
                    </button>
                  </div>

                  {/* Primary Reserve CTA */}
                  <div className="flex items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      aria-label="관심 매물 찜하기"
                      onClick={() => toggleLike(selectedItem.id)}
                      className="w-12 h-14 rounded-2xl border border-[#EAE7F2] bg-white hover:bg-[#F8F6FD] flex items-center justify-center shrink-0 cursor-pointer"
                    >
                      <Heart
                        className={`w-5 h-5 ${
                          likedIds.includes(selectedItem.id)
                            ? 'fill-[#E11D48] text-[#E11D48]'
                            : 'text-[#5A5468]'
                        }`}
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveScreen('chat');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="flex-1 h-14 rounded-2xl bg-[#4F359B] hover:bg-[#3F2882] text-white px-4 flex flex-col items-center justify-center transition-colors shadow-sm cursor-pointer"
                    >
                      <span className="text-sm font-bold inline-flex items-center gap-1.5">
                        공강 시간 10분 직거래 예약하기
                        <ArrowRight className="w-4 h-4" />
                      </span>
                      <span className="text-[11px] text-white/80">
                        노쇼 방지 보증 캠퍼스 거래 · 실시간 알림
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ============================================================
            SCREEN 5: CHAT & SMART CAMPUS SYNC (5_chat.png)
           ============================================================ */}
        {activeScreen === 'chat' && (
          <section className="max-w-6xl mx-auto px-4 md:px-6 pt-4 md:pt-7">
            {/* Top Product Context Bar */}
            <div className="bg-white rounded-2xl border border-[#EAE7F2] p-3.5 mb-5 flex items-center justify-between gap-3">
              <div
                onClick={() => setActiveScreen('detail')}
                className="flex items-center gap-3 min-w-0 cursor-pointer"
              >
                <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-[#F3EFFC] shrink-0">
                  <ResilientImage
                    src={selectedItem.imageUrl}
                    alt={selectedItem.title}
                    className="w-full h-full object-cover"
                  />
                  {selectedItem.notesIncluded && (
                    <span className="absolute inset-x-0 bottom-0 bg-[#1A1625]/75 text-white text-[9px] text-center py-0.5 font-semibold">
                      필기본
                    </span>
                  )}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-[#4F359B]">
                      {selectedItem.department}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-bold text-[#DC2626]">
                      {confirmedMeetup ? '약속 확정완료' : '거래 예약중'}
                    </span>
                  </div>
                  <div className="text-sm font-bold text-[#1A1625] truncate">
                    {selectedItem.title}
                  </div>
                  <div className="text-xs font-extrabold text-[#1A1625] font-num">
                    {formatWon(selectedItem.price)}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowRemittanceModal(true)}
                className="px-3 py-2 rounded-xl bg-[#F3EFFC] hover:bg-[#E7DFFA] text-[#4F359B] text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>송금/예약 정보</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left: Real-time Chat Thread */}
              <div className="lg:col-span-7 bg-white rounded-3xl border border-[#EAE7F2] flex flex-col overflow-hidden">
                <div className="p-4 border-b border-[#F0EDF7] space-y-2.5">
                  <div className="text-center text-[11px] font-semibold text-[#7D758E]">
                    2024년 3월 18일 (월)
                  </div>
                  <div className="rounded-xl bg-[#ECFDF5] border border-[#D1FAE5] px-3.5 py-2.5 flex items-center gap-2.5 text-xs">
                    <ShieldCheck className="w-4 h-4 text-[#059669] shrink-0" />
                    <div>
                      <span className="font-bold text-[#065F46]">인하공전 학생 인증 거래</span>
                      <span className="text-[#047857] ml-1.5">
                        캠퍼스 내 직거래로 사기 위험 없이 안전하게 만나요.
                      </span>
                    </div>
                  </div>
                </div>

                {/* Chat Messages */}
                <div className="p-4 space-y-4 min-h-[300px] max-h-[420px] overflow-y-auto bg-[#FAF9FD]">
                  {messages.map((msg) => {
                    if (msg.sender === 'system') {
                      return (
                        <div
                          key={msg.id}
                          className="mx-auto max-w-md rounded-xl bg-[#F3EFFC] border border-[#DFD5F8] px-4 py-2.5 text-center text-xs font-semibold text-[#4F359B]"
                        >
                          {msg.text}
                        </div>
                      );
                    }
                    const isMe = msg.sender === 'seller';
                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                      >
                        {!isMe && (
                          <span className="text-[11px] font-medium text-[#7D758E] mb-1 ml-10">
                            {msg.senderLabel}
                          </span>
                        )}
                        <div className="flex items-end gap-2 max-w-[85%]">
                          {!isMe && (
                            <div className="w-8 h-8 rounded-full bg-[#EAE4F7] text-[#4F359B] flex items-center justify-center shrink-0">
                              <GraduationCap className="w-4 h-4" />
                            </div>
                          )}
                          <div
                            className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                              isMe
                                ? 'bg-[#4F359B] text-white rounded-br-sm'
                                : 'bg-white border border-[#EAE7F2] text-[#1A1625] rounded-bl-sm'
                            }`}
                          >
                            {msg.text}
                          </div>
                        </div>
                        <div className="mt-1 text-[10px] text-[#8E86A0] flex items-center gap-1.5 px-1">
                          {isMe && msg.read && (
                            <span className="text-[#4F359B] font-semibold">읽음</span>
                          )}
                          <span>{msg.time}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Chat Composer */}
                <form
                  onSubmit={handleSendMessage}
                  className="p-3 bg-white border-t border-[#EAE7F2] flex items-center gap-2"
                >
                  <button
                    type="button"
                    aria-label="공강 시간표 토글"
                    onClick={() => setSyncPanelExpanded((v) => !v)}
                    className="w-10 h-10 rounded-full bg-[#F3EFFC] text-[#4F359B] flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <Clock className="w-4 h-4" />
                  </button>
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="메시지를 입력하세요..."
                    className="flex-1 bg-[#F7F6FA] border border-[#EAE7F2] focus:border-[#4F359B] rounded-full px-4 py-2.5 text-sm text-[#1A1625] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="메시지 전송"
                    className="w-10 h-10 rounded-full bg-[#4F359B] hover:bg-[#3F2882] text-white flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>

              {/* Right: Smart Campus Sync Card */}
              <div className="lg:col-span-5">
                {syncPanelExpanded && (
                  <div className="bg-white rounded-3xl border border-[#EAE7F2] p-5 md:p-6 space-y-4 shadow-sm">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-[11px] font-bold tracking-wide text-[#4F359B] uppercase inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          SMART CAMPUS SYNC
                        </div>
                        <h2 className="text-lg font-extrabold text-[#1A1625] mt-0.5">
                          캠퍼스 공강 직거래 시간 확정하기
                        </h2>
                        <p className="text-xs text-[#5A5468] mt-1">
                          수업 사이 10분 공강 시간을 활용해 빠르게 직거래하세요.
                        </p>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-[#F3EFFC] text-[#4F359B] flex items-center justify-center shrink-0">
                        <Clock className="w-5 h-5" />
                      </div>
                    </div>

                    {/* Time Slot Selector */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-[#1A1625]">선택 가능한 공강 타임</span>
                        <span className="font-semibold text-[#4F359B]">학사일정 동기화됨</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2.5">
                        {TIME_SLOTS.map((slot) => {
                          const active = selectedSlotId === slot.id;
                          return (
                            <button
                              key={slot.id}
                              type="button"
                              onClick={() => setSelectedSlotId(slot.id)}
                              className={`p-3 rounded-2xl border text-left transition-all flex items-center justify-between gap-2 cursor-pointer ${
                                active
                                  ? 'bg-[#4F359B] border-[#4F359B] text-white'
                                  : 'bg-[#F7F6FA] border-[#EAE7F2] text-[#1A1625] hover:border-[#4F359B]'
                              }`}
                            >
                              <div className="min-w-0">
                                <div className="text-xs font-bold truncate">{slot.label}</div>
                                <div
                                  className={`text-xs font-num mt-0.5 ${
                                    active ? 'text-white/90' : 'text-[#5A5468]'
                                  }`}
                                >
                                  ({slot.time})
                                </div>
                              </div>
                              {slot.recommended && (
                                <span
                                  className={`text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 ${
                                    active
                                      ? 'bg-white/20 text-white'
                                      : 'bg-[#EFEBF9] text-[#4F359B]'
                                  }`}
                                >
                                  추천
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Confirmed Location Box */}
                    <div className="rounded-2xl bg-[#F7F6FA] border border-[#EAE7F2] p-3.5 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-[#5A5468] inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#4F359B]" />
                          거래 확정 장소
                        </span>
                        <span className="text-[11px] font-bold text-[#059669] bg-[#ECFDF5] px-2 py-0.5 rounded">
                          안심존
                        </span>
                      </div>
                      <div className="text-sm font-bold text-[#1A1625]">
                        인하공전 {activeZoneObj.name}
                      </div>
                      <div className="flex items-center gap-3 text-[11px] text-[#5A5468]">
                        <span>현재 강의실 도보 {activeZoneObj.walkMinutes}분</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-[#059669] font-semibold">
                          <Video className="w-3.5 h-3.5" />
                          CCTV 상시 녹화 구역
                        </span>
                      </div>
                    </div>

                    {/* No-show Warning */}
                    <div className="rounded-2xl bg-[#FFF1F2] border border-[#FECDD3] p-3.5 flex items-start gap-2.5 text-xs">
                      <TriangleAlert className="w-4 h-4 text-[#E11D48] shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <div className="font-bold text-[#BE123C]">
                          무단 노쇼 시 매너학점 F 강등 및 30일 계정 이용 정지 조치가 취해집니다.
                        </div>
                        <p className="text-[#881337]">
                          원활한 거래를 위해 약속 10분 전 리마인드 푸시가 자동 전송됩니다.
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleConfirmMeetup}
                      className="w-full min-h-[52px] bg-[#4F359B] hover:bg-[#3F2882] text-white text-sm font-bold rounded-2xl flex items-center justify-center gap-2 transition-colors shadow-sm cursor-pointer"
                    >
                      <Handshake className="w-5 h-5" />
                      <span>
                        {confirmedMeetup ? '약속 시간 다시 확정하기' : '공강 직거래 약속 확정하기'}
                      </span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {/* ============================================================
            SCREEN 6: STUDENT PROFILE (6_profile.png)
           ============================================================ */}
        {activeScreen === 'profile' && (
          <section className="max-w-5xl mx-auto px-4 md:px-6 pt-5 md:pt-8 space-y-6">
            {/* Profile Top Header Card */}
            <div className="bg-white rounded-3xl border border-[#EAE7F2] p-5 md:p-7">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border-2 border-[#4F359B] shrink-0">
                    <ResilientImage
                      src={IMAGES.studentAvatar}
                      alt={userNickname}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <h1 className="text-xl md:text-2xl font-extrabold text-[#1A1625]">
                        {userNickname}
                      </h1>
                      <span className="text-xs font-semibold text-[#5A5468] bg-[#F3EFFC] px-2 py-0.5 rounded-md">
                        22학번
                      </span>
                    </div>
                    <div className="text-xs md:text-sm font-semibold text-[#4F359B] inline-flex items-center gap-1.5">
                      <GraduationCap className="w-4 h-4 shrink-0" />
                      <span>인하공업전문대학 컴퓨터정보과 {verifiedEmail} 재학 인증</span>
                    </div>
                    <p className="text-xs md:text-sm text-[#5A5468] leading-relaxed max-w-xl">
                      {userBio}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setShowEditProfile(true)}
                    className="px-3.5 py-2 rounded-xl bg-[#F3EFFC] hover:bg-[#E7DFFA] text-[#4F359B] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>프로필 수정</span>
                  </button>
                  <button
                    type="button"
                    aria-label="프로필 공유"
                    onClick={() => {
                      navigator.clipboard?.writeText(window.location.href).catch(() => {});
                      showToast('내 인하공전 마켓 프로필 링크가 복사되었습니다.');
                    }}
                    className="w-9 h-9 rounded-xl border border-[#EAE7F2] hover:border-[#4F359B] text-[#5A5468] flex items-center justify-center cursor-pointer"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left: Campus Manner Score & Peer Reviews */}
              <div className="lg:col-span-7 space-y-6">
                {/* Campus Manner Score Card */}
                <div className="bg-white rounded-3xl border border-[#EAE7F2] p-5 md:p-6 space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <GraduationCap className="w-5 h-5 text-[#4F359B]" />
                      <h2 className="text-base md:text-lg font-extrabold text-[#1A1625]">
                        캠퍼스 매너학점
                      </h2>
                    </div>
                    <span className="text-xs font-bold text-[#B45309] bg-[#FEF3C7] px-2.5 py-1 rounded-md">
                      상위 1% 모범 거래 학우
                    </span>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between mb-2">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-3xl md:text-4xl font-extrabold text-[#4F359B] font-num">
                          4.48
                        </span>
                        <span className="text-sm font-semibold text-[#8E86A0] font-num">
                          / 4.50
                        </span>
                      </div>
                      <span className="text-sm font-bold text-[#4F359B]">A+ 누적 평점</span>
                    </div>

                    <div className="h-2.5 rounded-full bg-[#EFEBF9] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#6D4CC9] to-[#4F359B]"
                        style={{ width: '99%' }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-[#7D758E] mt-1.5 font-num">
                      <span>학사경고 (2.0)</span>
                      <span>우수 (3.5)</span>
                      <span className="font-bold text-[#4F359B]">최우수 장학생 (4.48)</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5">
                    <div className="rounded-2xl bg-[#FAF9FD] border border-[#EAE7F2] p-3 text-center">
                      <div className="text-[11px] text-[#5A5468]">약속 준수율</div>
                      <div className="text-base font-extrabold text-[#1A1625] font-num mt-0.5">
                        100%
                      </div>
                      <div className="text-[11px] font-semibold text-[#059669]">칼약속</div>
                    </div>
                    <div className="rounded-2xl bg-[#FAF9FD] border border-[#EAE7F2] p-3 text-center">
                      <div className="text-[11px] text-[#5A5468]">평균 응답</div>
                      <div className="text-base font-extrabold text-[#1A1625] font-num mt-0.5">
                        5분 이내
                      </div>
                      <div className="text-[11px] font-semibold text-[#059669]">빠른 채팅</div>
                    </div>
                    <div className="rounded-2xl bg-[#FAF9FD] border border-[#EAE7F2] p-3 text-center">
                      <div className="text-[11px] text-[#5A5468]">사기/노쇼</div>
                      <div className="text-base font-extrabold text-[#1A1625] font-num mt-0.5">
                        0건
                      </div>
                      <div className="text-[11px] font-semibold text-[#059669]">안전 보증</div>
                    </div>
                  </div>
                </div>

                {/* Peer Reviews Section */}
                <div className="bg-white rounded-3xl border border-[#EAE7F2] p-5 md:p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-base md:text-lg font-extrabold text-[#1A1625]">
                      학우들이 남긴 실거래 후기{' '}
                      <span className="text-[#4F359B] font-num">58</span>
                    </h2>
                    <button
                      type="button"
                      onClick={() => setShowAllReviews((v) => !v)}
                      className="text-xs font-semibold text-[#5A5468] hover:text-[#4F359B] inline-flex items-center gap-0.5 cursor-pointer"
                    >
                      <span>{showAllReviews ? '접기' : '전체보기'}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Praise Breakdown List (Clean non-pill structured items) */}
                  <div className="space-y-1.5">
                    {[
                      { label: '공강 시간에 칼같이 나와주셨어요', count: 42 },
                      { label: '책 상태가 새 책 수준이에요', count: 31 },
                      { label: '7호관에서 친절하게 전달받았어요', count: 28 },
                      { label: '교수님 시험 팁까지 알려주셨어요', count: 19 },
                      { label: '잔돈도 딱 맞춰 주셨어요', count: 14 },
                    ].map((badge) => (
                      <div
                        key={badge.label}
                        className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-[#FAF9FD] border border-[#F0EDF7] text-xs"
                      >
                        <span className="font-medium text-[#1A1625]">{badge.label}</span>
                        <span className="font-bold text-[#4F359B] font-num">{badge.count}</span>
                      </div>
                    ))}
                  </div>

                  {/* Written Peer Reviews */}
                  <div className="space-y-3 pt-2">
                    {(showAllReviews ? PROFILE_REVIEWS : PROFILE_REVIEWS.slice(0, 1)).map((rev) => (
                      <div
                        key={rev.id}
                        className="rounded-2xl bg-[#FAF9FD] border border-[#EAE7F2] p-4 space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <div className="text-xs font-bold text-[#1A1625]">
                              {rev.reviewerDept}
                            </div>
                            <div className="text-[11px] text-[#7D758E]">{rev.timeAgo}</div>
                          </div>
                          <div className="flex items-center gap-0.5 text-[#F59E0B]">
                            {Array.from({ length: rev.rating }).map((_, idx) => (
                              <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                            ))}
                          </div>
                        </div>
                        <p className="text-xs md:text-sm text-[#2F2A3B] leading-relaxed">
                          {rev.comment}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Sales & Wishlist History */}
              <div className="lg:col-span-5 bg-white rounded-3xl border border-[#EAE7F2] p-5 md:p-6 space-y-4">
                <div className="grid grid-cols-3 gap-1 p-1 bg-[#F3EFFC] rounded-xl">
                  <button
                    type="button"
                    onClick={() => setProfileTab('selling')}
                    className={`py-2 rounded-lg text-xs font-bold font-num transition-colors cursor-pointer ${
                      profileTab === 'selling'
                        ? 'bg-white text-[#4F359B] shadow-sm'
                        : 'text-[#5A5468]'
                    }`}
                  >
                    판매중 {items.filter((i) => i.isMine).length}
                  </button>
                  <button
                    type="button"
                    onClick={() => setProfileTab('sold')}
                    className={`py-2 rounded-lg text-xs font-bold font-num transition-colors cursor-pointer ${
                      profileTab === 'sold'
                        ? 'bg-white text-[#4F359B] shadow-sm'
                        : 'text-[#5A5468]'
                    }`}
                  >
                    거래완료 24
                  </button>
                  <button
                    type="button"
                    onClick={() => setProfileTab('liked')}
                    className={`py-2 rounded-lg text-xs font-bold font-num transition-colors cursor-pointer ${
                      profileTab === 'liked'
                        ? 'bg-white text-[#4F359B] shadow-sm'
                        : 'text-[#5A5468]'
                    }`}
                  >
                    받은 찜 {likedIds.length + 13}
                  </button>
                </div>

                {profileTab === 'sold' && (
                  <div className="space-y-2.5">
                    {SOLD_HISTORY.map((hist) => (
                      <div
                        key={hist.id}
                        className="p-3 rounded-2xl border border-[#EAE7F2] flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className="w-12 h-12 rounded-xl text-white font-extrabold text-xs flex items-center justify-center shrink-0"
                            style={{ backgroundColor: hist.accent }}
                          >
                            {hist.code}
                          </div>
                          <div className="min-w-0">
                            <div className="text-[11px] font-semibold text-[#7D758E]">거래완료</div>
                            <div className="text-sm font-bold text-[#1A1625] truncate">
                              {hist.title}
                            </div>
                            <div className="text-xs font-extrabold text-[#1A1625] font-num">
                              {formatWon(hist.price)}
                            </div>
                            <div className="text-[11px] text-[#7D758E] truncate">
                              {hist.location}
                            </div>
                          </div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-[#9A93AB] shrink-0" />
                      </div>
                    ))}
                  </div>
                )}

                {profileTab === 'selling' && (
                  <div className="space-y-2.5">
                    {items
                      .filter((i) => i.isMine)
                      .map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => openItemDetail(item.id)}
                          className="w-full text-left p-3 rounded-2xl border border-[#EAE7F2] hover:border-[#4F359B] flex items-center justify-between gap-3 cursor-pointer"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#F3EFFC] shrink-0">
                              <ResilientImage
                                src={item.imageUrl}
                                alt={item.title}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="min-w-0">
                              <div className="text-sm font-bold text-[#1A1625] truncate">
                                {item.title}
                              </div>
                              <div className="text-xs font-extrabold text-[#4F359B] font-num">
                                {formatWon(item.price)}
                              </div>
                              <div className="text-[11px] text-[#7D758E] truncate">
                                {item.zoneLabel}
                              </div>
                            </div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-[#9A93AB] shrink-0" />
                        </button>
                      ))}
                  </div>
                )}

                {profileTab === 'liked' && (
                  <div className="space-y-2.5">
                    {items
                      .filter((i) => likedIds.includes(i.id))
                      .map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => openItemDetail(item.id)}
                          className="w-full text-left p-3 rounded-2xl border border-[#EAE7F2] hover:border-[#4F359B] flex items-center justify-between gap-3 cursor-pointer"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#F3EFFC] shrink-0">
                              <ResilientImage
                                src={item.imageUrl}
                                alt={item.title}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="min-w-0">
                              <div className="text-sm font-bold text-[#1A1625] truncate">
                                {item.title}
                              </div>
                              <div className="text-xs font-extrabold text-[#1A1625] font-num">
                                {formatWon(item.price)}
                              </div>
                            </div>
                          </div>
                          <Heart className="w-4 h-4 fill-[#E11D48] text-[#E11D48] shrink-0" />
                        </button>
                      ))}
                  </div>
                )}
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Mobile Fixed Bottom Thumb Navigation Bar (60px height) */}
      <nav
        aria-label="모바일 하단 메뉴"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#EAE7F2] pb-safe"
      >
        <div className="grid grid-cols-5 items-center h-[60px] px-1">
          <button
            type="button"
            onClick={() => setActiveScreen('feed')}
            className={`flex flex-col items-center justify-center gap-0.5 h-full ${
              activeScreen === 'feed' ? 'text-[#4F359B]' : 'text-[#7D758E]'
            }`}
          >
            <Home className="w-5 h-5" />
            <span className="text-[10px] font-semibold">홈</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveScreen('detail')}
            className={`flex flex-col items-center justify-center gap-0.5 h-full ${
              activeScreen === 'detail' ? 'text-[#4F359B]' : 'text-[#7D758E]'
            }`}
          >
            <MapPin className="w-5 h-5" />
            <span className="text-[10px] font-semibold">안심존</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveScreen('listing')}
            className="flex flex-col items-center justify-center gap-0.5 h-full"
          >
            <span className="w-10 h-10 rounded-2xl bg-[#4F359B] text-white flex items-center justify-center shadow-sm -mt-3">
              <Plus className="w-5 h-5" />
            </span>
            <span className="text-[10px] font-semibold text-[#4F359B]">물품 등록</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveScreen('chat')}
            className={`flex flex-col items-center justify-center gap-0.5 h-full ${
              activeScreen === 'chat' ? 'text-[#4F359B]' : 'text-[#7D758E]'
            }`}
          >
            <MessageCircle className="w-5 h-5" />
            <span className="text-[10px] font-semibold">채팅</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveScreen('profile')}
            className={`flex flex-col items-center justify-center gap-0.5 h-full ${
              activeScreen === 'profile' ? 'text-[#4F359B]' : 'text-[#7D758E]'
            }`}
          >
            <User className="w-5 h-5" />
            <span className="text-[10px] font-semibold">마이페이지</span>
          </button>
        </div>
      </nav>

      {/* Modals & Drawers */}
      {showFilterModal && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-[#EAE7F2] max-w-sm w-full p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#1A1625]">상세 검색 필터</h3>
              <button
                type="button"
                onClick={() => setShowFilterModal(false)}
                className="p-1 text-[#7D758E]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <label className="flex items-center justify-between p-3 rounded-xl bg-[#FAF9FD] border border-[#EAE7F2] cursor-pointer">
              <span className="text-sm font-semibold text-[#1A1625]">
                A+ 족보 · 필기 포함 매물만 보기
              </span>
              <input
                type="checkbox"
                checked={onlyNotesIncluded}
                onChange={(e) => setOnlyNotesIncluded(e.target.checked)}
                className="w-4 h-4 accent-[#4F359B]"
              />
            </label>
            <button
              type="button"
              onClick={() => setShowFilterModal(false)}
              className="w-full py-3 rounded-xl bg-[#4F359B] text-white text-sm font-bold cursor-pointer"
            >
              적용하기
            </button>
          </div>
        </div>
      )}

      {showNotifications && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-start justify-end p-4">
          <div className="bg-white rounded-3xl border border-[#EAE7F2] max-w-sm w-full p-5 space-y-3 mt-12">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#1A1625]">캠퍼스 거래 알림</h3>
              <button
                type="button"
                onClick={() => setShowNotifications(false)}
                className="p-1 text-[#7D758E]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-2 text-xs">
              <button
                type="button"
                onClick={() => {
                  setShowNotifications(false);
                  setActiveScreen('chat');
                }}
                className="w-full text-left p-3 rounded-xl bg-[#F3EFFC] space-y-1 cursor-pointer"
              >
                <div className="font-bold text-[#4F359B]">기계공학과 24 후배님의 메시지</div>
                <div className="text-[#43366B]">
                  “4교시 끝나고 13시에 7호관 앞 직거래 가능할까요?”
                </div>
              </button>
              <div className="p-3 rounded-xl bg-[#FAF9FD] border border-[#EAE7F2] space-y-1">
                <div className="font-bold text-[#1A1625]">7호관 로비 안심존 알림</div>
                <div className="text-[#5A5468]">찜한 정역학 8판에 4명의 학우가 채팅 중입니다.</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {showFreshmanModal && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-[#EAE7F2] max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#1A1625]">입학 예정자 / 신입생 인증 안내</h3>
              <button
                type="button"
                onClick={() => setShowFreshmanModal(false)}
                className="p-1 text-[#7D758E]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-[#5A5468] leading-relaxed">
              아직 <span className="font-semibold text-[#4F359B]">@itc.ac.kr</span> 계정이 발급되지
              않은 수시·정시 합격생은 합격증명서 또는 등록금 납입확인서를 모바일 학생증 OCR 탭에
              업로드하시면 당일 승인해 드립니다.
            </p>
            <button
              type="button"
              onClick={() => {
                setShowFreshmanModal(false);
                setAuthTab('ocr');
              }}
              className="w-full py-3 rounded-xl bg-[#4F359B] text-white text-sm font-bold cursor-pointer"
            >
              모바일 학생증 OCR로 이동
            </button>
          </div>
        </div>
      )}

      {showPolicyModal && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-[#EAE7F2] max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#1A1625]">노쇼 방지 및 안심 직거래 규정</h3>
              <button
                type="button"
                onClick={() => setShowPolicyModal(false)}
                className="p-1 text-[#7D758E]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <ul className="space-y-2 text-xs text-[#5A5468] leading-relaxed list-disc pl-4">
              <li>공강 약속 확정 후 15분 이상 연락 두절 시 매너학점이 자동 감점됩니다.</li>
              <li>모든 직거래 존(7호관 CU, 도서관, 학생회관)은 교내 CCTV 상시 촬영 구역입니다.</li>
              <li>허위 매물 및 외부인 대리 거래 적발 시 학번 계정이 영구 제한됩니다.</li>
            </ul>
            <button
              type="button"
              onClick={() => setShowPolicyModal(false)}
              className="w-full py-3 rounded-xl bg-[#4F359B] text-white text-sm font-bold cursor-pointer"
            >
              확인했습니다
            </button>
          </div>
        </div>
      )}

      {showRemittanceModal && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-[#EAE7F2] max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#1A1625]">송금 / 직거래 예약 정보</h3>
              <button
                type="button"
                onClick={() => setShowRemittanceModal(false)}
                className="p-1 text-[#7D758E]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="rounded-2xl bg-[#FAF9FD] border border-[#EAE7F2] p-4 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#7D758E]">거래 품목</span>
                <span className="font-bold text-[#1A1625]">{selectedItem.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7D758E]">거래 금액</span>
                <span className="font-bold text-[#4F359B] font-num">
                  {formatWon(selectedItem.price)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7D758E]">예약 장소</span>
                <span className="font-bold text-[#1A1625]">{activeZoneObj.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7D758E]">결제 방식</span>
                <span className="font-bold text-[#059669]">현장 확인 후 계좌이체 / 현금</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowRemittanceModal(false)}
              className="w-full py-3 rounded-xl bg-[#4F359B] text-white text-sm font-bold cursor-pointer"
            >
              닫기
            </button>
          </div>
        </div>
      )}

      {showEditProfile && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-[#EAE7F2] max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#1A1625]">프로필 수정</h3>
              <button
                type="button"
                onClick={() => setShowEditProfile(false)}
                className="p-1 text-[#7D758E]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-[#1A1625] mb-1">닉네임</label>
                <input
                  type="text"
                  value={userNickname}
                  onChange={(e) => setUserNickname(e.target.value)}
                  className="w-full bg-[#F7F6FA] border border-[#EAE7F2] rounded-xl px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#1A1625] mb-1">소개</label>
                <textarea
                  rows={3}
                  value={userBio}
                  onChange={(e) => setUserBio(e.target.value)}
                  className="w-full bg-[#F7F6FA] border border-[#EAE7F2] rounded-xl px-3.5 py-2.5 text-sm resize-none"
                />
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setShowEditProfile(false);
                showToast('프로필이 저장되었습니다.');
              }}
              className="w-full py-3 rounded-xl bg-[#4F359B] text-white text-sm font-bold cursor-pointer"
            >
              저장하기
            </button>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-[#1A1625] text-white text-xs md:text-sm font-semibold shadow-lg whitespace-nowrap">
          {toastMessage}
        </div>
      )}
    </div>
  );
}
