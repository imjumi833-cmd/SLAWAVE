/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  Thermometer,
  Feather,
  ShieldCheck,
  Check,
  Minus,
  Plus,
  Send,
  Download,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Sparkles,
  HelpCircle,
  FileCode,
  Leaf,
  ArrowRight,
  Wrench,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  Quote,
  RotateCcw,
  MoveVertical
} from 'lucide-react';

// Brand Color Palette Constants with Real Product Photography
export const COLORS = {
  sage: {
    id: 'sage',
    name: '세이지 그린 (Sage Green)',
    shortName: '세이지 그린',
    hex: '#5E6D58',
    image: `${import.meta.env.BASE_URL}assets/images/tumbler_sage_green.png`,
    description: '지친 마음에 편안한 숲의 온기를 주는 대표 그린 톤. 차분한 딥 세이지 컬러와 매트한 분체 도장이 어우러집니다.',
    tone: '편안한 숲의 온기, SLOWAVE의 대표 시그니처 컬러'
  },
  oat: {
    id: 'oat',
    name: '오트 크림 (Oat Cream)',
    shortName: '오트 크림',
    hex: '#E3DDD0',
    image: `${import.meta.env.BASE_URL}assets/images/tumbler_oat_cream.png`,
    description: '귀리와 리넨의 질감을 담은 따뜻한 내추럴 크림 베이지. 어떤 테이블이나 인테리어와도 부드럽게 어우러집니다.',
    tone: '자연광을 머금은 포근한 뉴트럴 톤'
  },
  earth: {
    id: 'earth',
    name: '어스 브라운 (Earth Brown)',
    shortName: '어스 브라운',
    hex: '#7A624E',
    image: `${import.meta.env.BASE_URL}assets/images/tumbler_earth_brown.png`,
    description: '대지의 흙과 나무껍질처럼 안정감을 주는 묵직한 브라운. 오래 보아도 질리지 않는 깊은 차분함을 선사합니다.',
    tone: '깊은 대지의 토양과 고목을 닮은 안정감'
  }
};

type ColorKey = keyof typeof COLORS;

export const REFURBISH_OPTIONS = [
  {
    id: 'packing',
    symptom: '실리콘 패킹 노화 및 누수',
    solution: '패킹 1:1 정밀 교체',
    price: 3000
  },
  {
    id: 'coating',
    symptom: '외관 스크래치 및 코팅 벗겨짐',
    solution: '샌딩 연마 및 자연 톤 재도장',
    price: 8000
  },
  {
    id: 'lid',
    symptom: '입구/뚜껑 파손 및 분실',
    solution: '호환 리드 부품 리퍼브',
    price: 5000
  },
  {
    id: 'steam',
    symptom: '내부 물때 및 착색 심화',
    solution: '고온 스팀 & 구연산 전해 세척',
    price: 4000
  }
] as const;

type RefurbishId = (typeof REFURBISH_OPTIONS)[number]['id'];

export const REVIEWS = [
  {
    id: 'rev-1',
    badge: '세이지 그린 · 사용 312일째',
    badgeType: 'sage',
    quote:
      '출근길 일회용 컵 대신 세이지 그린과 함께한 지 열 달이 넘었습니다. 차분한 무광 질감과 결로 없는 이중벽 덕분에 사무실 책상 위 서류가 젖을 일이 전혀 없어요.',
    author: '김*연님',
    date: '2026.10'
  },
  {
    id: 'rev-2',
    badge: '리퍼브 공방 · 패킹/재도장 복원',
    badgeType: 'refurb',
    quote:
      '2년 넘게 쓰던 텀블러라 버릴까 고민했는데, 리퍼브 공방에서 샌딩 재도장과 패킹 교체를 받으니 새것처럼 단정해졌습니다. 버리지 않고 고쳐 쓰는 만족감이 크네요.',
    author: '이*호님',
    date: '2026.10'
  },
  {
    id: 'rev-3',
    badge: '오트 크림 · 사용 185일째',
    badgeType: 'oat',
    quote:
      '오트 크림 색상이 책상 위 어디에 두어도 차분하게 어우러져 매일 아침 커피를 담는 루틴이 즐거워졌어요. 500mL 용량이 적당하고 가벼워 매일 들고 다닙니다.',
    author: '박*진님',
    date: '2026.09'
  },
  {
    id: 'rev-4',
    badge: '어스 브라운 · 사용 420일째',
    badgeType: 'earth',
    quote:
      '1년 넘게 매일 휴대하며 가방에 넣고 다니는데도 보온·보냉력이 처음과 다름없습니다. 묵직한 어스 브라운 컬러가 오래 볼수록 질리지 않고 편안합니다.',
    author: '정*우님',
    date: '2026.09'
  },
  {
    id: 'rev-5',
    badge: '리퍼브 공방 · 전해 세척/리드 교체',
    badgeType: 'refurb',
    quote:
      '카페 라떼를 자주 담아 내부 착색과 뚜껑 헐거움이 신경 쓰였는데, 고온 스팀 세척과 리드 부품 교체를 받고 완전히 새 숨이 불어넣어진 기분입니다.',
    author: '최*아님',
    date: '2026.08'
  },
  {
    id: 'rev-6',
    badge: '세이지 그린 · 사용 94일째',
    badgeType: 'sage',
    quote:
      '운전 중에도 한 손으로 원터치 플립 캡을 열기 편해 장거리 이동 시 큰 도움이 됩니다. 입술에 닿는 스테인리스 림 마감도 매끄러워 위생적으로 쓰고 있어요.',
    author: '한*민님',
    date: '2026.08'
  },
  {
    id: 'rev-7',
    badge: '오트 크림 · 사용 267일째',
    badgeType: 'oat',
    quote:
      '케어 가이드대로 베이킹소다와 구연산 세척만 지켜주니 냄새 배임 없이 깔끔합니다. 일회용 컵을 사지 않는 습관이 어느새 당연한 일상이 되었어요.',
    author: '윤*서님',
    date: '2026.07'
  },
  {
    id: 'rev-8',
    badge: '리퍼브 공방 · 패킹 1:1 정밀 교체',
    badgeType: 'refurb',
    quote:
      '패킹만 낡았는데 텀블러 전체를 새로 사기 아까웠거든요. 작은 부품만 정밀 교체하고 나니 누수가 싹 사라져서 앞으로 3년은 더 함께할 생각입니다.',
    author: '강*현님',
    date: '2026.07'
  }
] as const;

export const ECO_SYMBOLS = [
  { id: 'leaf', name: '나뭇잎' },
  { id: 'wave', name: '물결' },
  { id: 'sprout', name: '새싹' },
  { id: 'sun', name: '태양' },
  { id: 'moon', name: '초승달' },
  { id: 'drop', name: '물방울' },
  { id: 'recycle', name: '순환' },
  { id: 'heart', name: '온기' },
  { id: 'star', name: '별빛' }
] as const;

type EcoSymbolId = (typeof ECO_SYMBOLS)[number]['id'];
type EngravingFont = 'serif' | 'sans' | 'cursive';
type PatinaPattern = 'none' | 'contour' | 'wave' | 'botanical';

const PATINA_OPTIONS: Array<{ id: PatinaPattern; name: string; desc: string }> = [
  { id: 'none', name: '적용 안 함', desc: '순수한 무광 질감 그대로 유지' },
  { id: 'contour', name: '등고선 (Contour)', desc: '자연의 지형을 닮은 잔잔한 나이테 선' },
  { id: 'wave', name: '느린 파동 (Wave)', desc: 'SLOWAVE의 호흡이 담긴 유려한 물결선' },
  { id: 'botanical', name: '스톤 결 (Grain)', desc: '흙과 돌의 미세한 숨결을 표현한 텍스처' }
];

const HANGUL_CHAR_REGEX = /[ㄱ-ㅎㅏ-ㅣ가-힣\u1100-\u11FF\uAC00-\uD7AF]/;
const CJK_FULLWIDTH_REGEX = /[\u3000-\u303F\u3040-\u30FF\u4E00-\u9FFF\uFF01-\uFF60]/;
let cachedTextMeasureCtx: CanvasRenderingContext2D | null = null;

function getTextMeasureCtx(): CanvasRenderingContext2D | null {
  if (cachedTextMeasureCtx) return cachedTextMeasureCtx;
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  cachedTextMeasureCtx = c.getContext('2d');
  return cachedTextMeasureCtx;
}

function computeCylindricalCharLayout(
  chars: string[],
  fontPx: number,
  fontWeight: number,
  fontFamily: string,
  cylRadius: number
): number[] {
  const mCtx = getTextMeasureCtx();
  if (mCtx) {
    mCtx.font = `${fontWeight} ${fontPx}px ${fontFamily}`;
  }

  const degWidths = chars.map((ch) => {
    const measured = mCtx ? mCtx.measureText(ch).width : 0;
    const isHangul = HANGUL_CHAR_REGEX.test(ch) || CJK_FULLWIDTH_REGEX.test(ch);
    const isSpace = ch === ' ';

    let advancePx: number;
    if (isSpace) {
      advancePx = Math.max(measured, fontPx * 0.34) * 1.08;
    } else if (isHangul) {
      // Natural Hangul typography spacing (~1.07x glyph width) scaled proportionally
      const baseWidth = measured > 0 ? measured : fontPx * 0.92;
      advancePx = baseWidth * 1.07;
    } else {
      const baseWidth = measured > 0 ? measured : fontPx * 0.55;
      advancePx = baseWidth * 1.07;
    }

    return (advancePx / cylRadius) * (180 / Math.PI);
  });

  const totalDeg = degWidths.reduce((sum, d) => sum + d, 0);
  let cursor = -totalDeg / 2;
  return degWidths.map((degW) => {
    const centerDeg = cursor + degW / 2;
    cursor += degW;
    return centerDeg;
  });
}

type LeafVariant = 'olive' | 'teardrop' | 'sprig';

function MinimalLeafSvg({
  variant = 'olive',
  className = ''
}: {
  variant?: LeafVariant;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {variant === 'olive' && (
        <>
          <path
            vectorEffect="non-scaling-stroke"
            d="M24 96 C38 82, 46 64, 54 46 C62 28, 78 18, 96 14 C94 34, 86 52, 72 68 C58 84, 42 88, 28 84"
          />
          <path vectorEffect="non-scaling-stroke" d="M18 102 C36 84, 58 58, 92 18" />
          <path vectorEffect="non-scaling-stroke" d="M51 64 C54 55, 60 50, 68 47" opacity="0.65" />
          <path vectorEffect="non-scaling-stroke" d="M62 50 C59 42, 61 36, 65 30" opacity="0.55" />
        </>
      )}
      {variant === 'teardrop' && (
        <>
          <path
            vectorEffect="non-scaling-stroke"
            d="M30 92 C24 68, 36 40, 62 24 C74 17, 86 16, 94 18 C92 34, 86 52, 74 68 C60 86, 44 92, 30 92 Z"
          />
          <path vectorEffect="non-scaling-stroke" d="M20 104 C38 82, 62 52, 91 20" />
          <path vectorEffect="non-scaling-stroke" d="M46 72 C46 62, 50 56, 56 50" opacity="0.6" />
          <path vectorEffect="non-scaling-stroke" d="M61 55 C66 56, 72 54, 78 49" opacity="0.6" />
        </>
      )}
      {variant === 'sprig' && (
        <>
          <path vectorEffect="non-scaling-stroke" d="M22 104 C38 82, 54 56, 76 22" />
          <path
            vectorEffect="non-scaling-stroke"
            d="M46 70 C36 52, 42 32, 60 22 C60 40, 56 56, 46 70 Z"
          />
          <path
            vectorEffect="non-scaling-stroke"
            d="M56 54 C70 46, 86 46, 98 54 C84 64, 68 64, 56 54 Z"
          />
        </>
      )}
    </svg>
  );
}

export default function App() {
  // Navigation & Active Section Tracking
  const [selectedColor, setSelectedColor] = useState<ColorKey>('sage');
  const [isImgFading, setIsImgFading] = useState<boolean>(false);
  const [orderQty, setOrderQty] = useState<number>(1);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState<boolean>(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState<boolean>(false);
  const [orderNumber, setOrderNumber] = useState<string>('');

  // Refurbish Studio State
  const [selectedRepairs, setSelectedRepairs] = useState<RefurbishId[]>([]);
  const [isRefurbishModalOpen, setIsRefurbishModalOpen] = useState<boolean>(false);
  const [refurbishModalStep, setRefurbishModalStep] = useState<'confirm' | 'complete'>('confirm');
  const [refurbishNumber, setRefurbishNumber] = useState<string>('');

  // CRAFT YOUR SLOWAVE Studio State
  const [engravingText, setEngravingText] = useState<string>('SLOWAVE HABITS');
  const [engravingFont, setEngravingFont] = useState<EngravingFont>('serif');
  const [engravingScale, setEngravingScale] = useState<number>(1);
  const [engravingOffsetY, setEngravingOffsetY] = useState<number>(0);
  const [selectedSymbols, setSelectedSymbols] = useState<EcoSymbolId[]>(['leaf', 'wave']);
  const [symbolLimitNotice, setSymbolLimitNotice] = useState<boolean>(false);
  const [patinaPattern, setPatinaPattern] = useState<PatinaPattern>('none');
  const [isPatinaOpen, setIsPatinaOpen] = useState<boolean>(false);
  const [isCustomSavedForOrder, setIsCustomSavedForOrder] = useState<boolean>(false);
  const [customSavedToast, setCustomSavedToast] = useState<boolean>(false);
  const [isDraggingEngraving, setIsDraggingEngraving] = useState<boolean>(false);
  const [rotationDeg, setRotationDeg] = useState<number>(0);
  const [isDraggingStage, setIsDraggingStage] = useState<boolean>(false);

  const stageDragRef = useRef<{
    active: boolean;
    mode: 'undecided' | 'rotate' | 'vertical';
    startX: number;
    startY: number;
    startRot: number;
    startOffsetY: number;
  }>({ active: false, mode: 'undecided', startX: 0, startY: 0, startRot: 0, startOffsetY: 0 });
  const targetRotationRef = useRef<number>(0);
  const currentRotationRef = useRef<number>(0);
  const selectedColorRef = useRef<ColorKey>('sage');
  const patinaPatternRef = useRef<PatinaPattern>('none');
  const craftCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const craftStageRef = useRef<HTMLDivElement | null>(null);
  const [craftStageWidth, setCraftStageWidth] = useState<number>(360);

  useEffect(() => {
    selectedColorRef.current = selectedColor;
  }, [selectedColor]);

  useEffect(() => {
    patinaPatternRef.current = patinaPattern;
  }, [patinaPattern]);

  const handleColorChange = (key: ColorKey) => {
    if (key === selectedColor) return;
    setIsImgFading(true);
    setTimeout(() => {
      setSelectedColor(key);
      setIsImgFading(false);
    }, 150);
  };
  
  // Eco Habit Tracker Slider
  const [habitDays, setHabitDays] = useState<number>(5);
  const habitDaysRef = useRef<number>(5);
  const ecoCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    habitDaysRef.current = habitDays;
  }, [habitDays]);

  // AI Care Advisor Accordion
  const [openCareId, setOpenCareId] = useState<string>('care-1');

  // AI Care Interactive Q&A State
  const [userQuery, setUserQuery] = useState<string>('');
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'user' | 'ai'; text: string }>>([
    {
      sender: 'ai',
      text: '안녕하세요! SLOWAVE Care Advisor입니다. 텀블러를 버리지 않고 10년 이상 안전하고 깨끗하게 관리할 수 있는 세척 및 유지 팁을 편하게 질문해 주세요.'
    }
  ]);
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);

  // Single HTML Export Modal State
  const [isExportModalOpen, setIsExportModalOpen] = useState<boolean>(false);
  const [isCopied, setIsCopied] = useState<boolean>(false);

  // Canvas Reference for Generative Sine Wave
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Horizontal Reviews Carousel State & Drag Refs
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [isDraggingCarousel, setIsDraggingCarousel] = useState<boolean>(false);
  const dragStartXRef = useRef<number>(0);
  const dragStartScrollLeftRef = useRef<number>(0);

  const handleScrollCarousel = (direction: 'prev' | 'next') => {
    const el = carouselRef.current;
    if (!el) return;
    const cardStep = window.innerWidth >= 640 ? 384 : 324;
    el.scrollBy({
      left: direction === 'next' ? cardStep : -cardStep,
      behavior: 'smooth'
    });
  };

  const handleCarouselMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = carouselRef.current;
    if (!el) return;
    setIsDraggingCarousel(true);
    dragStartXRef.current = e.pageX - el.offsetLeft;
    dragStartScrollLeftRef.current = el.scrollLeft;
  };

  const handleCarouselMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDraggingCarousel) return;
    const el = carouselRef.current;
    if (!el) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const walk = (x - dragStartXRef.current) * 1.25;
    el.scrollLeft = dragStartScrollLeftRef.current - walk;
  };

  const handleCarouselDragEnd = () => {
    setIsDraggingCarousel(false);
  };

  // Algorithmic Eco Ecosystem Canvas (Recursive Organic Branches + Firefly Boids)
  useEffect(() => {
    const canvas = ecoCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let w = 0;
    let h = 0;
    let currentGrowth = habitDaysRef.current / 7;
    let time = 0;

    const pointer = { x: 0, y: 0, active: false };

    interface Boid {
      x: number;
      y: number;
      vx: number;
      vy: number;
      phase: number;
      size: number;
      alpha: number;
    }

    const boids: Boid[] = Array.from({ length: 28 }, (_, i) => ({
      x: 40 + ((i * 73) % 320),
      y: 35 + ((i * 47) % 150),
      vx: (Math.random() - 0.5) * 0.9,
      vy: (Math.random() - 0.5) * 0.7,
      phase: Math.random() * Math.PI * 2,
      size: 1.6 + Math.random() * 1.8,
      alpha: 0
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = window.devicePixelRatio || 1;
      w = parent.clientWidth;
      h = 236;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onPointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 0) return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.touches[0].clientX - rect.left;
      pointer.y = e.touches[0].clientY - rect.top;
      pointer.active = true;
    };

    canvas.addEventListener('mousemove', onPointerMove);
    canvas.addEventListener('mouseleave', onPointerLeave);
    canvas.addEventListener('touchmove', onTouchMove, { passive: true });
    canvas.addEventListener('touchend', onPointerLeave);

    const lerpNum = (a: number, b: number, t: number) => a + (b - a) * t;

    const drawLeaf = (x: number, y: number, angle: number, size: number, toneShift: number) => {
      if (size <= 1.2) return;

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.ellipse(size * 0.55, 0, size, size * 0.42, 0, 0, Math.PI * 2);
      ctx.fillStyle = toneShift > 0.5 ? 'rgb(146, 168, 138)' : 'rgb(117, 136, 112)';
      ctx.globalAlpha = 0.88;
      ctx.fill();
      ctx.restore();
    };

    const drawBranch = (
      x: number,
      y: number,
      len: number,
      angle: number,
      depth: number,
      maxDepth: number,
      seed: number,
      opacityScale: number
    ) => {
      if (depth <= 0 || len < 3) return;

      const sway =
        Math.sin(time * 0.0017 + depth * 0.65 + seed) *
        (0.022 + (maxDepth - depth) * 0.011);
      const curAngle = angle + sway;

      const x2 = x + Math.cos(curAngle) * len;
      const y2 = y + Math.sin(curAngle) * len;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x2, y2);
      ctx.lineCap = 'round';
      ctx.lineWidth = Math.max(1, depth * 1.15);
      ctx.strokeStyle = 'rgb(91, 109, 86)';
      ctx.globalAlpha = opacityScale * (0.72 + (depth / maxDepth) * 0.28);
      ctx.stroke();
      ctx.restore();

      if (depth <= 2) {
        drawLeaf(x2, y2, curAngle - 0.35, 5.5 + (2 - depth) * 1.6, seed % 1);
        drawLeaf(x2, y2, curAngle + 0.4, 5.0 + (2 - depth) * 1.4, (seed * 1.7) % 1);
      }

      if (depth > 1) {
        const shrink = 0.72;
        const spread = 0.36 + (seed % 0.14);
        drawBranch(x2, y2, len * shrink, curAngle - spread, depth - 1, maxDepth, seed + 1.3, opacityScale);
        drawBranch(x2, y2, len * shrink, curAngle + spread * 0.92, depth - 1, maxDepth, seed + 2.7, opacityScale);
      }
    };

    const render = () => {
      time += 16;
      const targetDays = habitDaysRef.current;
      const targetGrowth = targetDays / 7;

      currentGrowth = lerpNum(currentGrowth, targetGrowth, 0.06);

      ctx.clearRect(0, 0, w, h);

      // Background Atmospheric Gradient
      const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
      bgGrad.addColorStop(0, 'rgb(241, 236, 224)');
      bgGrad.addColorStop(1, 'rgb(214, 223, 207)');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Soft Ambient Sun/Forest Glow
      const glowGrad = ctx.createRadialGradient(w * 0.5, h * 0.45, 10, w * 0.5, h * 0.45, w * 0.55);
      glowGrad.addColorStop(0, 'rgba(255, 250, 232, 0.42)');
      glowGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = glowGrad;
      ctx.fillRect(0, 0, w, h);

      // Organic Ground Curve
      ctx.beginPath();
      ctx.moveTo(0, h);
      ctx.lineTo(0, h - 24);
      ctx.quadraticCurveTo(w * 0.5, h - 42, w, h - 22);
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fillStyle = 'rgb(117, 136, 112)';
      ctx.globalAlpha = 0.25;
      ctx.fill();
      ctx.globalAlpha = 1;

      // Algorithm 1: Recursive Organic Branches
      const depthLevel = Math.max(3, Math.min(6, Math.round(2.5 + currentGrowth * 3.5)));
      const mainTrunkLen = 28 + currentGrowth * 30;
      const baseY = h - 22;

      // Central main tree
      drawBranch(w * 0.5, baseY, mainTrunkLen, -Math.PI / 2, depthLevel, depthLevel, 0.4, 1);

      // Side saplings (fade in smoothly for 3+ days)
      if (currentGrowth > 0.3) {
        const sideScale = Math.min(1, (currentGrowth - 0.3) / 0.3);
        const sideLen = (18 + currentGrowth * 18) * sideScale;
        const sideDepth = Math.max(2, depthLevel - 1);
        drawBranch(w * 0.28, baseY + 2, sideLen, -Math.PI / 2 - 0.14, sideDepth, sideDepth, 1.9, sideScale * 0.9);
        drawBranch(w * 0.72, baseY + 2, sideLen, -Math.PI / 2 + 0.14, sideDepth, sideDepth, 3.1, sideScale * 0.9);
      }

      // Outer forest shoots (fade in smoothly for 5+ days)
      if (currentGrowth > 0.62) {
        const outerScale = Math.min(1, (currentGrowth - 0.62) / 0.35);
        const outerLen = (14 + currentGrowth * 13) * outerScale;
        const outerDepth = Math.max(2, depthLevel - 2);
        drawBranch(w * 0.13, baseY + 6, outerLen, -Math.PI / 2 - 0.2, outerDepth, outerDepth, 4.4, outerScale * 0.8);
        drawBranch(w * 0.87, baseY + 6, outerLen, -Math.PI / 2 + 0.2, outerDepth, outerDepth, 5.7, outerScale * 0.8);
      }

      // Algorithm 2: Firefly Boids Particles (4+ days active)
      const activeFireflyCount = targetDays >= 4 ? Math.min(boids.length, 10 + (targetDays - 3) * 4) : 0;

      for (let i = 0; i < boids.length; i++) {
        const b = boids[i];
        const shouldBeAlive = i < activeFireflyCount;
        b.alpha = lerpNum(b.alpha, shouldBeAlive ? 1 : 0, 0.05);

        if (b.alpha < 0.02) continue;

        // Organic wandering boid motion
        b.phase += 0.035;
        b.vx += Math.cos(b.phase) * 0.025;
        b.vy += Math.sin(b.phase * 0.9) * 0.022;

        // Gentle cohesion toward canopy center
        const cx = w * 0.5;
        const cy = h * 0.45;
        b.vx += (cx - b.x) * 0.00045;
        b.vy += (cy - b.y) * 0.00045;

        // Cursor attraction when hovering
        if (pointer.active) {
          const dx = pointer.x - b.x;
          const dy = pointer.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 8 && dist < 170) {
            b.vx += (dx / dist) * 0.085;
            b.vy += (dy / dist) * 0.085;
          }
        }

        // Damping & max speed
        b.vx *= 0.96;
        b.vy *= 0.96;
        const speed = Math.hypot(b.vx, b.vy);
        if (speed > 1.8) {
          b.vx = (b.vx / speed) * 1.8;
          b.vy = (b.vy / speed) * 1.8;
        }

        b.x += b.vx;
        b.y += b.vy;

        // Soft wrap inside canvas bounds
        if (b.x < 10) { b.x = 10; b.vx = Math.abs(b.vx); }
        if (b.x > w - 10) { b.x = w - 10; b.vx = -Math.abs(b.vx); }
        if (b.y < 14) { b.y = 14; b.vy = Math.abs(b.vy); }
        if (b.y > h - 20) { b.y = h - 20; b.vy = -Math.abs(b.vy); }

        if (b.alpha > 0.03) {
          const pulse = 0.65 + 0.35 * Math.sin(time * 0.005 + b.phase * 2);
          const a = b.alpha * pulse;
          const rad = b.size * 3.5;

          const pGrad = ctx.createRadialGradient(b.x, b.y, 0.5, b.x, b.y, rad);
          pGrad.addColorStop(0, `rgba(255, 245, 195, ${a})`);
          pGrad.addColorStop(0.45, `rgba(218, 224, 148, ${a * 0.55})`);
          pGrad.addColorStop(1, 'rgba(117, 136, 112, 0)');
          ctx.fillStyle = pGrad;
          ctx.beginPath();
          ctx.arc(b.x, b.y, rad, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', onPointerMove);
      canvas.removeEventListener('mouseleave', onPointerLeave);
      canvas.removeEventListener('touchmove', onTouchMove);
      canvas.removeEventListener('touchend', onPointerLeave);
    };
  }, []);

  // Generative Canvas Art Coding Effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };
    let step = 0;

    const handleResize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = window.devicePixelRatio || 1;
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.resetTransform?.();
      ctx.scale(dpr, dpr);
      if (targetMouse.x === 0 && targetMouse.y === 0) {
        targetMouse.x = width * 0.5;
        targetMouse.y = height * 0.5;
        currentMouse.x = targetMouse.x;
        currentMouse.y = targetMouse.y;
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      targetMouse.x = e.clientX - rect.left;
      targetMouse.y = e.clientY - rect.top;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const rect = canvas.getBoundingClientRect();
        targetMouse.x = e.touches[0].clientX - rect.left;
        targetMouse.y = e.touches[0].clientY - rect.top;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    // 3 Distinct Sine Waves
    const waves = [
      {
        frequency: 0.0035,
        amplitude: 45,
        speed: 0.015,
        color: 'rgba(117, 136, 112, 0.16)', // Sage Green
        yRatio: 0.58
      },
      {
        frequency: 0.005,
        amplitude: 35,
        speed: -0.018,
        color: 'rgba(215, 197, 167, 0.22)', // Warm Beige
        yRatio: 0.65
      },
      {
        frequency: 0.0028,
        amplitude: 55,
        speed: 0.011,
        color: 'rgba(117, 136, 112, 0.10)', // Light Sage
        yRatio: 0.72
      }
    ];

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Linear Interpolation (Lerp 0.05)
      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.05;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.05;

      const mouseNormX = (currentMouse.x / (width || 1)) - 0.5;
      const mouseNormY = (currentMouse.y / (height || 1)) - 0.5;

      step += 1;

      waves.forEach((w) => {
        ctx.beginPath();
        ctx.fillStyle = w.color;
        const baseY = height * w.yRatio + mouseNormY * 45;

        ctx.moveTo(0, height);

        for (let x = 0; x <= width; x += 6) {
          const distToMouse = Math.abs(x - currentMouse.x) / (width || 1);
          const swell = Math.sin(distToMouse * Math.PI) * (mouseNormY * 20);

          const y =
            baseY +
            Math.sin(x * w.frequency + step * w.speed + mouseNormX * 2) * w.amplitude +
            Math.cos(x * (w.frequency * 0.6) + step * (w.speed * 0.8)) * (w.amplitude * 0.3) +
            swell;

          ctx.lineTo(x, y);
        }

        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  // Close modals on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsConfirmModalOpen(false);
        setIsSuccessModalOpen(false);
        setIsRefurbishModalOpen(false);
        setIsExportModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Calculated Metrics
  const unitPrice = 29000;
  const totalPrice = orderQty * unitPrice;
  const annualSavedCups = habitDays * 52;
  const stackedCupMeters = (annualSavedCups * 0.1).toFixed(1);

  // Refurbish Calculated Metrics & Handlers
  const selectedRepairItems = REFURBISH_OPTIONS.filter((item) => selectedRepairs.includes(item.id));
  const totalRefurbishPrice = selectedRepairItems.reduce((sum, item) => sum + item.price, 0);

  const handleToggleRepair = (id: RefurbishId) => {
    setSelectedRepairs((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleOpenRefurbishModal = () => {
    if (selectedRepairs.length === 0) return;
    setRefurbishModalStep('confirm');
    setIsRefurbishModalOpen(true);
  };

  const handleConfirmRefurbishPayment = () => {
    const randomRefurbNo = '#RF-2026-' + Math.floor(1000 + Math.random() * 9000);
    setRefurbishNumber(randomRefurbNo);
    setRefurbishModalStep('complete');
  };

  const handleCloseRefurbishModal = () => {
    setIsRefurbishModalOpen(false);
  };

  // 1단계: 주문 확인 모달 열기
  const handleOpenConfirm = () => {
    setIsConfirmModalOpen(true);
  };

  // 1단계: 취소하고 돌아가기
  const handleCancelConfirm = () => {
    setIsConfirmModalOpen(false);
  };

  // 1단계 -> 2단계: 확인 및 최종 주문 완료 처리
  const handleProceedOrder = () => {
    const randomNo = '#SW-2026-' + Math.floor(1000 + Math.random() * 9000);
    setOrderNumber(randomNo);
    setIsConfirmModalOpen(false);
    setIsSuccessModalOpen(true);
  };

  // 2단계: 최종 주문 완료 모달 닫기
  const handleCloseSuccess = () => {
    setIsSuccessModalOpen(false);
  };

  // Studio Handlers
  const handleToggleSymbol = (id: EcoSymbolId) => {
    setSymbolLimitNotice(false);
    setSelectedSymbols((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        setSymbolLimitNotice(true);
        return prev;
      }
      return [...prev, id];
    });
  };

  const handleResetCraftStudio = () => {
    setEngravingText('SLOWAVE HABITS');
    setEngravingFont('serif');
    setEngravingScale(1);
    setEngravingOffsetY(0);
    setSelectedSymbols(['leaf', 'wave']);
    setSymbolLimitNotice(false);
    setPatinaPattern('none');
    setIsCustomSavedForOrder(false);
    targetRotationRef.current = 0;
  };

  const handleRotateBy = (deltaDeg: number) => {
    targetRotationRef.current += deltaDeg;
  };

  const handleSetAnglePreset = (deg: number) => {
    // Shortest angular path from current target
    const currentNorm = ((targetRotationRef.current % 360) + 360) % 360;
    let diff = deg - currentNorm;
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;
    targetRotationRef.current += diff;
  };

  const handleSaveCustomToOrder = () => {
    setIsCustomSavedForOrder(true);
    setCustomSavedToast(true);
    setTimeout(() => setCustomSavedToast(false), 3000);
    const shopEl = document.getElementById('shop');
    if (shopEl) {
      shopEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // 360-Degree Cylindrical Tumbler Canvas Renderer & Smooth Rotation Loop
  useEffect(() => {
    const canvas = craftCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 360;
    const H = 480;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;

    // Pre-bake subtle matte powder-coat micro-grain pattern
    const grainCanvas = document.createElement('canvas');
    grainCanvas.width = 64;
    grainCanvas.height = 64;
    const gCtx = grainCanvas.getContext('2d');
    if (gCtx) {
      const imgData = gCtx.createImageData(64, 64);
      for (let i = 0; i < imgData.data.length; i += 4) {
        const v = 128 + Math.floor((Math.random() - 0.5) * 42);
        imgData.data[i] = v;
        imgData.data[i + 1] = v;
        imgData.data[i + 2] = v;
        imgData.data[i + 3] = 16;
      }
      gCtx.putImageData(imgData, 0, 0);
    }
    const grainPattern = ctx.createPattern(grainCanvas, 'repeat');

    const COLOR_PALETTES: Record<
      ColorKey,
      { dark: string; mid: string; light: string; lidDark: string; lidLight: string; patina: string }
    > = {
      sage: {
        dark: '#465441',
        mid: '#5E6D58',
        light: '#768670',
        lidDark: '#4D5B47',
        lidLight: '#6A7963',
        patina: 'rgba(242, 234, 214, 0.36)'
      },
      oat: {
        dark: '#C9C0AF',
        mid: '#E3DDD0',
        light: '#F3EFE6',
        lidDark: '#CFC7B6',
        lidLight: '#EAE4D8',
        patina: 'rgba(72, 60, 46, 0.24)'
      },
      earth: {
        dark: '#5C4837',
        mid: '#7A624E',
        light: '#937862',
        lidDark: '#634E3C',
        lidLight: '#856B56',
        patina: 'rgba(242, 232, 212, 0.34)'
      }
    };

    const normalize180 = (deg: number) => {
      let a = ((deg % 360) + 360) % 360;
      if (a > 180) a -= 360;
      return a;
    };

    let rafId = 0;
    let lastSyncedDeg = -999;

    const drawScene = () => {
      // Smooth spring-like interpolation toward targetRotationRef
      const diff = targetRotationRef.current - currentRotationRef.current;
      if (Math.abs(diff) > 0.04) {
        currentRotationRef.current += diff * 0.14;
      } else {
        currentRotationRef.current = targetRotationRef.current;
      }

      const rotDeg = currentRotationRef.current;
      if (Math.abs(rotDeg - lastSyncedDeg) > 0.12) {
        lastSyncedDeg = rotDeg;
        setRotationDeg(rotDeg);
      }

      const colorKey = selectedColorRef.current;
      const pal = COLOR_PALETTES[colorKey];
      const patina = patinaPatternRef.current;
      const rotRad = (rotDeg * Math.PI) / 180;

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      // 1. Sunlit Studio Backdrop
      const wallGrad = ctx.createLinearGradient(0, 0, W, H);
      wallGrad.addColorStop(0, '#F1E8D9');
      wallGrad.addColorStop(0.55, '#E9DEC9');
      wallGrad.addColorStop(1, '#DFD0B8');
      ctx.fillStyle = wallGrad;
      ctx.fillRect(0, 0, W, H);

      // Soft diagonal natural sunlight shaft
      ctx.save();
      const beamGrad = ctx.createLinearGradient(0, 20, W * 0.9, H * 0.78);
      beamGrad.addColorStop(0, 'rgba(255, 250, 238, 0.42)');
      beamGrad.addColorStop(0.5, 'rgba(255, 248, 232, 0.16)');
      beamGrad.addColorStop(1, 'rgba(255, 248, 232, 0)');
      ctx.fillStyle = beamGrad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(W * 0.68, 0);
      ctx.lineTo(W, H * 0.56);
      ctx.lineTo(W, H * 0.85);
      ctx.lineTo(0, H * 0.35);
      ctx.closePath();
      ctx.fill();

      // Soft botanical shadow silhouette on left wall
      ctx.fillStyle = 'rgba(130, 118, 98, 0.08)';
      for (let i = 0; i < 4; i++) {
        ctx.save();
        ctx.translate(32 + i * 26, 75 + i * 38);
        ctx.rotate(-0.45 + i * 0.14);
        ctx.beginPath();
        ctx.ellipse(0, 0, 38 - i * 4, 14, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();

      // Table surface plane
      const tableGrad = ctx.createLinearGradient(0, 368, 0, H);
      tableGrad.addColorStop(0, '#E2D4BE');
      tableGrad.addColorStop(1, '#D5C3A8');
      ctx.fillStyle = tableGrad;
      ctx.fillRect(0, 368, W, H - 368);

      // 2. Oak Wood Circular Coaster
      const cx = W / 2;
      const coasterY = 406;
      const coasterRx = 122;
      const coasterRy = 23;
      const coasterDepth = 16;

      // Ground drop shadow under coaster
      ctx.save();
      const shadowGrad = ctx.createRadialGradient(cx + 8, coasterY + 18, 20, cx + 8, coasterY + 18, 140);
      shadowGrad.addColorStop(0, 'rgba(55, 45, 32, 0.28)');
      shadowGrad.addColorStop(0.7, 'rgba(55, 45, 32, 0.1)');
      shadowGrad.addColorStop(1, 'rgba(55, 45, 32, 0)');
      ctx.fillStyle = shadowGrad;
      ctx.beginPath();
      ctx.ellipse(cx + 8, coasterY + 18, 134, 28, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Coaster side thickness
      const woodSideGrad = ctx.createLinearGradient(cx - coasterRx, 0, cx + coasterRx, 0);
      woodSideGrad.addColorStop(0, '#AE8456');
      woodSideGrad.addColorStop(0.35, '#CE9F6E');
      woodSideGrad.addColorStop(0.75, '#B88959');
      woodSideGrad.addColorStop(1, '#946C42');
      ctx.fillStyle = woodSideGrad;
      ctx.beginPath();
      ctx.ellipse(cx, coasterY, coasterRx, coasterRy, 0, 0, Math.PI);
      ctx.lineTo(cx - coasterRx, coasterY + coasterDepth);
      ctx.ellipse(cx, coasterY + coasterDepth, coasterRx, coasterRy, 0, Math.PI, 0, true);
      ctx.closePath();
      ctx.fill();

      // Coaster top face
      const woodTopGrad = ctx.createLinearGradient(cx - coasterRx, coasterY - 12, cx + coasterRx, coasterY + 18);
      woodTopGrad.addColorStop(0, '#E6C296');
      woodTopGrad.addColorStop(0.45, '#DAB180');
      woodTopGrad.addColorStop(1, '#C59A68');
      ctx.fillStyle = woodTopGrad;
      ctx.beginPath();
      ctx.ellipse(cx, coasterY, coasterRx, coasterRy, 0, 0, Math.PI * 2);
      ctx.fill();

      // Contact shadow of tumbler on coaster
      ctx.save();
      const bottleShadow = ctx.createRadialGradient(cx + 12, 403, 12, cx + 14, 403, 74);
      bottleShadow.addColorStop(0, 'rgba(42, 34, 24, 0.42)');
      bottleShadow.addColorStop(0.65, 'rgba(42, 34, 24, 0.16)');
      bottleShadow.addColorStop(1, 'rgba(42, 34, 24, 0)');
      ctx.fillStyle = bottleShadow;
      ctx.beginPath();
      ctx.ellipse(cx + 14, 403, 72, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 3. 360-Degree Rotating Tapered Cylindrical Tumbler Body
      const topY = 183;
      const botY = 398;
      const rTop = 62;
      const rBot = 48;

      const traceBodyPath = () => {
        ctx.beginPath();
        ctx.moveTo(cx - rTop, topY);
        ctx.lineTo(cx - rBot, botY - 8);
        ctx.quadraticCurveTo(cx - rBot, botY + 3, cx - rBot + 10, botY + 6);
        ctx.quadraticCurveTo(cx, botY + 12, cx + rBot - 10, botY + 6);
        ctx.quadraticCurveTo(cx + rBot, botY + 3, cx + rBot, botY - 8);
        ctx.lineTo(cx + rTop, topY);
        ctx.closePath();
      };

      // Body base cylindrical Lambertian shading
      ctx.save();
      traceBodyPath();
      ctx.clip();

      const bodyGrad = ctx.createLinearGradient(cx - rTop, 0, cx + rTop, 0);
      bodyGrad.addColorStop(0, pal.dark);
      bodyGrad.addColorStop(0.24, pal.light);
      bodyGrad.addColorStop(0.55, pal.mid);
      bodyGrad.addColorStop(0.84, pal.dark);
      bodyGrad.addColorStop(1, pal.mid);
      ctx.fillStyle = bodyGrad;
      ctx.fillRect(cx - rTop - 4, topY - 4, (rTop + 4) * 2, botY - topY + 24);

      // Matte powder-coat micro-grain overlay
      if (grainPattern) {
        ctx.fillStyle = grainPattern;
        ctx.fillRect(cx - rTop, topY, rTop * 2, botY - topY + 16);
      }

      // Soft bottom curvature vignette
      const botShade = ctx.createLinearGradient(0, botY - 24, 0, botY + 14);
      botShade.addColorStop(0, 'rgba(0,0,0,0)');
      botShade.addColorStop(1, 'rgba(20,18,14,0.22)');
      ctx.fillStyle = botShade;
      ctx.fillRect(cx - rTop, botY - 24, rTop * 2, 42);

      // 3a. Cylindrical Generative Patina (wraps cleanly as cylinder rotates)
      if (patina !== 'none') {
        ctx.save();
        ctx.strokeStyle = pal.patina;
        ctx.lineWidth = 1.05;
        const phase = rotRad;
        if (patina === 'wave') {
          for (let row = 0; row < 9; row++) {
            const baseY = topY + 22 + row * 22;
            ctx.beginPath();
            for (let s = -1; s <= 1; s += 0.05) {
              const theta = Math.asin(s);
              const px = cx + s * (rBot + ((botY - baseY) / (botY - topY)) * (rTop - rBot));
              const py = baseY + Math.sin(theta * 3 + phase * 2 + row * 0.7) * 6.5;
              if (s === -1) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.stroke();
          }
        } else if (patina === 'contour') {
          for (let ring = 1; ring <= 6; ring++) {
            const ry = ring * 17;
            const rx = ring * 9.5;
            ctx.beginPath();
            for (let a = 0; a <= Math.PI * 2 + 0.1; a += 0.12) {
              const worldA = Math.sin(a) * (rx / 60) - phase;
              const cosVis = Math.cos(worldA);
              if (cosVis <= 0) continue;
              const px = cx + Math.sin(worldA) * 56;
              const py = (topY + botY) * 0.5 + Math.cos(a) * ry;
              if (a === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.stroke();
          }
        } else if (patina === 'botanical') {
          for (let lon = 0; lon < 12; lon++) {
            const ang = (lon / 12) * Math.PI * 2 + phase;
            if (Math.cos(ang) <= 0.05) continue;
            const sinA = Math.sin(ang);
            ctx.beginPath();
            ctx.setLineDash([2.5, 4.5]);
            ctx.moveTo(cx + sinA * (rTop - 2), topY + 8);
            ctx.lineTo(cx + sinA * (rBot - 2), botY - 8);
            ctx.stroke();
          }
          ctx.setLineDash([]);
        }
        ctx.restore();
      }

      // 3b. Rotating Recessed Arch Grip Panel (located on front 0° side)
      const frontDeltaDeg = normalize180(rotDeg);
      const frontDeltaRad = (frontDeltaDeg * Math.PI) / 180;
      const frontCos = Math.cos(frontDeltaRad);
      if (frontCos > 0.12) {
        ctx.save();
        const panelTopY = topY + 26;
        const panelBotY = botY - 28;
        const halfAngWidth = 0.34; // ~19.5° half-width on cylinder
        const leftAng = frontDeltaRad - halfAngWidth;
        const rightAng = frontDeltaRad + halfAngWidth;

        const lerpR = (y: number) => rBot + ((botY - y) / (botY - topY)) * (rTop - rBot);
        const lxTop = cx + Math.sin(leftAng) * lerpR(panelTopY);
        const rxTop = cx + Math.sin(rightAng) * lerpR(panelTopY);
        const lxBot = cx + Math.sin(leftAng) * lerpR(panelBotY);
        const rxBot = cx + Math.sin(rightAng) * lerpR(panelBotY);
        const midXTop = cx + Math.sin(frontDeltaRad) * lerpR(panelTopY);

        ctx.globalAlpha = Math.min(1, (frontCos - 0.12) * 1.45);
        ctx.beginPath();
        ctx.moveTo(lxBot, panelBotY);
        ctx.lineTo(lxTop, panelTopY + 14);
        ctx.quadraticCurveTo(midXTop, panelTopY - 4, rxTop, panelTopY + 14);
        ctx.lineTo(rxBot, panelBotY);
        ctx.quadraticCurveTo(cx + Math.sin(frontDeltaRad) * lerpR(panelBotY), panelBotY + 9, lxBot, panelBotY);
        ctx.closePath();

        // Subtle recessed inner shading
        const panelShade = ctx.createLinearGradient(lxTop, 0, rxTop, 0);
        panelShade.addColorStop(0, 'rgba(0, 0, 0, 0.14)');
        panelShade.addColorStop(0.18, 'rgba(0, 0, 0, 0.03)');
        panelShade.addColorStop(0.82, 'rgba(255, 255, 255, 0.06)');
        panelShade.addColorStop(1, 'rgba(255, 255, 255, 0.18)');
        ctx.fillStyle = panelShade;
        ctx.fill();

        // Crisp bevel border
        ctx.lineWidth = 1.1;
        ctx.strokeStyle = colorKey === 'oat' ? 'rgba(95, 84, 68, 0.22)' : 'rgba(20, 26, 18, 0.26)';
        ctx.stroke();
        ctx.restore();
      }

      // 3c. Rear Minimalist Brand Mark ('SLOWAVE' at 180° back)
      const backDeltaDeg = normalize180(rotDeg + 180);
      const backDeltaRad = (backDeltaDeg * Math.PI) / 180;
      const backCos = Math.cos(backDeltaRad);
      if (backCos > 0.28) {
        ctx.save();
        const backX = cx + Math.sin(backDeltaRad) * 50;
        ctx.translate(backX, 368);
        ctx.scale(backCos, 1);
        ctx.globalAlpha = Math.min(0.6, (backCos - 0.28) * 0.9);
        ctx.fillStyle = colorKey === 'oat' ? 'rgba(85, 74, 58, 0.65)' : 'rgba(240, 234, 218, 0.72)';
        ctx.font = '600 8.5px "Noto Serif KR", Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('S L O W A V E', 0, 0);
        ctx.font = '400 6.5px "Noto Sans KR", sans-serif';
        ctx.fillText('500mL · STS 304', 0, 10);
        ctx.restore();
      }

      ctx.restore(); // end body clip

      // 4. Brushed Stainless Steel Rim (STS 304)
      ctx.save();
      const rimGrad = ctx.createLinearGradient(cx - rTop, 0, cx + rTop, 0);
      rimGrad.addColorStop(0, '#9DA19F');
      rimGrad.addColorStop(0.22, '#EFF1EE');
      rimGrad.addColorStop(0.45, '#BFC4C0');
      rimGrad.addColorStop(0.78, '#8E9390');
      rimGrad.addColorStop(1, '#CFD3CF');
      ctx.fillStyle = rimGrad;
      ctx.beginPath();
      ctx.moveTo(cx - rTop, topY + 1);
      ctx.lineTo(cx - rTop - 0.5, topY - 12);
      ctx.quadraticCurveTo(cx, topY - 15, cx + rTop + 0.5, topY - 12);
      ctx.lineTo(cx + rTop, topY + 1);
      ctx.quadraticCurveTo(cx, topY + 4, cx - rTop, topY + 1);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // 5. Rotating One-Touch Flip-Cap Lid
      ctx.save();
      const lidBaseY = topY - 12;
      const lidTopY = lidBaseY - 22;
      const lidRBot = rTop - 2;
      const lidRTop = rTop - 7;

      const lidGrad = ctx.createLinearGradient(cx - lidRBot, 0, cx + lidRBot, 0);
      lidGrad.addColorStop(0, pal.lidDark);
      lidGrad.addColorStop(0.3, pal.lidLight);
      lidGrad.addColorStop(0.72, pal.mid);
      lidGrad.addColorStop(1, pal.lidDark);
      ctx.fillStyle = lidGrad;

      ctx.beginPath();
      ctx.moveTo(cx - lidRBot, lidBaseY);
      ctx.lineTo(cx - lidRTop, lidTopY + 5);
      ctx.quadraticCurveTo(cx, lidTopY - 4, cx + lidRTop, lidTopY + 5);
      ctx.lineTo(cx + lidRBot, lidBaseY);
      ctx.quadraticCurveTo(cx, lidBaseY + 3, cx - lidRBot, lidBaseY);
      ctx.closePath();
      ctx.fill();

      // Top elliptical cap surface
      ctx.fillStyle = pal.lidLight;
      ctx.beginPath();
      ctx.ellipse(cx, lidTopY + 4, lidRTop, 7.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,0.08)';
      ctx.lineWidth = 0.8;
      ctx.stroke();

      // Rotating Raised Flip-Cap Spout Tab (orbits at +20° from front center)
      const spoutAng = frontDeltaRad + 0.32;
      const spoutX = cx + Math.sin(spoutAng) * (lidRTop * 0.62);
      const spoutY = lidTopY + 4 + Math.cos(spoutAng) * 5.2;
      const spoutW = Math.max(10, 26 * (0.45 + 0.55 * Math.abs(Math.cos(spoutAng))));
      const spoutH = 12;

      ctx.fillStyle = Math.cos(spoutAng) >= 0 ? pal.lidLight : pal.lidDark;
      ctx.beginPath();
      ctx.roundRect(spoutX - spoutW / 2, spoutY - spoutH, spoutW, spoutH, [4, 4, 2, 2]);
      ctx.fill();
      ctx.strokeStyle = colorKey === 'oat' ? 'rgba(95,84,68,0.22)' : 'rgba(255,255,255,0.16)';
      ctx.lineWidth = 0.8;
      ctx.stroke();
      ctx.restore();

      ctx.restore();
      rafId = requestAnimationFrame(drawScene);
    };

    rafId = requestAnimationFrame(drawScene);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Track rendered tumbler viewport width so 3D cylindrical engraving scales 1:1 on mobile/desktop
  useEffect(() => {
    const el = craftStageRef.current;
    if (!el) return;
    const syncStageWidth = () => {
      if (el.clientWidth > 0) {
        setCraftStageWidth(el.clientWidth);
      }
    };
    syncStageWidth();
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(syncStageWidth);
      ro.observe(el);
    }
    window.addEventListener('resize', syncStageWidth);
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener('resize', syncStageWidth);
    };
  }, []);

  // Unified 2-Axis Smart Drag on Tumbler Stage (Horizontal -> 360° Rotate, Vertical on center -> Engraving Offset Y)
  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = e.currentTarget.getBoundingClientRect();
    const relY = (e.clientY - rect.top) / rect.height;
    const isNearEngravingBand = relY >= 0.36 && relY <= 0.84;

    stageDragRef.current = {
      active: true,
      mode: isNearEngravingBand ? 'undecided' : 'rotate',
      startX: e.clientX,
      startY: e.clientY,
      startRot: targetRotationRef.current,
      startOffsetY: engravingOffsetY
    };
    setIsDraggingStage(true);
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = stageDragRef.current;
    if (!st.active) return;

    const dx = e.clientX - st.startX;
    const dy = e.clientY - st.startY;

    if (st.mode === 'undecided') {
      if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
        if (Math.abs(dy) > Math.abs(dx) * 1.25) {
          st.mode = 'vertical';
          setIsDraggingEngraving(true);
        } else {
          st.mode = 'rotate';
        }
      } else {
        return;
      }
    }

    if (st.mode === 'rotate') {
      targetRotationRef.current = st.startRot + dx * 0.9;
    } else if (st.mode === 'vertical') {
      const stageW = craftStageRef.current?.clientWidth || craftStageWidth || 360;
      const stageScale = stageW > 0 ? stageW / 360 : 1;
      const nextOffset = Math.max(-44, Math.min(44, Math.round(st.startOffsetY + dy / stageScale)));
      setEngravingOffsetY(nextOffset);
    }
  };

  const handleStagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!stageDragRef.current.active) return;
    stageDragRef.current.active = false;
    stageDragRef.current.mode = 'undecided';
    setIsDraggingStage(false);
    setIsDraggingEngraving(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if already released
    }
  };

  const normalizeAngle180 = (deg: number) => {
    let a = ((deg % 360) + 360) % 360;
    if (a > 180) a -= 360;
    return a;
  };

  const normalizedDisplayDeg = Math.round(((rotationDeg % 360) + 360) % 360);
  const currentViewSideLabel =
    normalizedDisplayDeg <= 35 || normalizedDisplayDeg >= 325
      ? '정면'
      : normalizedDisplayDeg > 35 && normalizedDisplayDeg < 145
      ? '우측면'
      : normalizedDisplayDeg >= 145 && normalizedDisplayDeg <= 215
      ? '후면'
      : '좌측면';

  const renderEcoSymbolSvg = (id: EcoSymbolId, className = 'w-4 h-4') => {
    switch (id) {
      case 'leaf':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
            <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
          </svg>
        );
      case 'wave':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M2 10c2.5-3 5.5-3 8 0s5.5 3 8 0 4-2 4-2" />
            <path d="M2 16c2.5-3 5.5-3 8 0s5.5 3 8 0 4-2 4-2" />
          </svg>
        );
      case 'sprout':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M7 20h10" />
            <path d="M10 20c5.5-2.5.8-6.4 3-10" />
            <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8Z" />
            <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2Z" />
          </svg>
        );
      case 'sun':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
        );
      case 'moon':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
          </svg>
        );
      case 'drop':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7Z" />
          </svg>
        );
      case 'recycle':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5" />
            <path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12" />
            <path d="m14 16-3 3 3 3" />
            <path d="M8.293 13.596 7.196 9.5 3.1 10.598" />
            <path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843" />
            <path d="m13.378 9.633 4.096 1.098 1.097-4.096" />
          </svg>
        );
      case 'heart':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          </svg>
        );
      case 'star':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1" />
          </svg>
        );
    }
  };

  const fontStyleLabel =
    engravingFont === 'serif' ? '명조/세리프' : engravingFont === 'sans' ? '고딕/산세리프' : '필기체';
  const patinaLabel = PATINA_OPTIONS.find((p) => p.id === patinaPattern)?.name || '적용 안 함';
  const selectedSymbolNames = selectedSymbols
    .map((id) => ECO_SYMBOLS.find((s) => s.id === id)?.name)
    .filter(Boolean) as string[];
  const hasAnyEngraving =
    engravingText.trim().length > 0 ||
    selectedSymbols.length > 0 ||
    patinaPattern !== 'none';
  const isEngravingAppliedToOrder = isCustomSavedForOrder && hasAnyEngraving;

  // AI Care Advisor Knowledge Base & Handler
  const handleAskAi = (questionText?: string) => {
    const q = (questionText || userQuery).trim();
    if (!q) return;

    // Add user question
    setChatMessages((prev) => [...prev, { sender: 'user', text: q }]);
    setUserQuery('');
    setIsAiLoading(true);

    setTimeout(() => {
      let reply = '';
      const lower = q.toLowerCase();

      if (lower.includes('보리차') || lower.includes('차') || lower.includes('우유') || lower.includes('유제품')) {
        reply = '🍵 [차/음료 보관 팁] STS 304 스테인리스는 식품 등급으로 차나 커피를 안전하게 담을 수 있습니다. 단, 우유나 두유 등 유제품은 장시간 보관 시 미생물 번식 우려가 있으므로 음용 후 곧바로 미온수로 헹궈주세요. 찻물 착색 시에는 베이킹소다 1큰술을 온수에 풀어 30분간 두시면 말끔히 세척됩니다.';
      } else if (lower.includes('식기세척기') || lower.includes('식세')) {
        reply = '🫧 [식기세척기 사용 여부] 본체 외벽의 친환경 무광 파우더 코팅 및 진공 단열층 보호를 위해 가급적 부드러운 스펀지로 손세척을 권장합니다. 고온/고압의 식기세척기 건조 코스는 분체 도장 수명을 단축시킬 수 있습니다. 뚜껑과 실리콘 패킹은 분리하여 식기세척기 상단 랙에서 세척 가능합니다.';
      } else if (lower.includes('탄산') || lower.includes('사이다') || lower.includes('콜라') || lower.includes('맥주')) {
        reply = '🥤 [탄산음료 보관 가이드] 탄산음료나 맥주는 내부 압력이 발생하여 뚜껑을 열 때 음료가 분출되거나 패킹에 무리를 줄 수 있으므로 장시간 밀폐 보관은 피하시는 것이 좋습니다. 부득이하게 담으실 때는 가볍게 뚜껑을 닫고 빠른 시간 내 섭취해 주세요.';
      } else if (lower.includes('녹') || lower.includes('부식') || lower.includes('얼룩') || lower.includes('물때')) {
        reply = '✨ [붉은 녹/하얀 물때 복원 솔루션] STS 304는 부식에 매우 강합니다. 표면에 생기는 붉은 점이나 하얀 얼룩은 스테인리스 자체 부식이 아닌 수돗물의 철분이나 미네랄(칼슘, 마그네슘) 침착입니다. 온수에 구연산 1스푼(또는 식초 2스푼)을 풀어 1~2시간 두신 후 병 솔로 닦아내면 본래의 매끄러운 표면으로 완벽히 복원됩니다.';
      } else if (lower.includes('연마제') || lower.includes('첫 세척') || lower.includes('처음')) {
        reply = '🧼 [첫 연마제 완벽 세척 3단계] 1) 키친타월에 식용유를 소량 묻혀 내부와 입술이 닿는 림을 닦아냅니다. 2) 베이킹소다 가루로 남은 기름기를 흡착시킨 뒤 주방세제로 헹굽니다. 3) 식초를 탄 미온수에 10분간 소독 후 건조하면 평생 안심하고 쓰실 수 있습니다.';
      } else if (lower.includes('패킹') || lower.includes('고무') || lower.includes('냄새')) {
        reply = '🌿 [패킹 분리 & 냄새 케어] 뚜껑의 실리콘 패킹은 이쑤시개 끝으로 상처 없이 톡 분리한 뒤, 쌀뜨물이나 베이킹소다를 푼 미온수에 15분간 담가두면 찌든 냄새가 날아갑니다. 핵심은 ‘완전 건조’ 후 조립하는 것입니다!';
      } else {
        reply = `💡 [SLOWAVE 전문가 답변] SLOWAVE 데일리 텀블러는 STS 304 식품 등급 스테인리스와 이중벽 진공 구조로 제작되어 어떤 음료든 최적의 온도로 든든하게 지켜줍니다. “${q}”에 관한 가장 중요한 원칙은 거친 철수세미 대신 부드러운 스펀지를 사용하고, 사용 후 바로 물로 가볍게 헹궈 건조하는 것입니다. 작은 관리 습관 하나가 텀블러의 10년 수명을 만듭니다.`;
      }

      setChatMessages((prev) => [...prev, { sender: 'ai', text: reply }]);
      setIsAiLoading(false);
    }, 500);
  };

  // Standalone HTML Download Handler
  const handleDownloadStandaloneHtml = () => {
    fetch(`${import.meta.env.BASE_URL}slowave-single-page.html`)
      .then((res) => res.text())
      .then((content) => {
        const blob = new Blob([content], { type: 'text/html;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'slowave_daily_tumbler.html';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      })
      .catch((err) => {
        console.error('Download error:', err);
      });
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F6F1E7] text-[#373D34] flex flex-col font-sans selection:bg-[#758870] selection:text-white">
      {/* Subtle 1px Outer Margin Frame Lines (Desktop Only, 15~20% Opacity) */}
      <div aria-hidden="true" className="hidden lg:block pointer-events-none fixed inset-y-0 left-3 xl:left-7 w-px bg-[#758870]/20 z-10" />
      <div aria-hidden="true" className="hidden lg:block pointer-events-none fixed inset-y-0 left-5 xl:left-11 w-px bg-[#758870]/15 z-10" />
      <div aria-hidden="true" className="hidden lg:block pointer-events-none fixed inset-y-0 right-3 xl:right-7 w-px bg-[#758870]/20 z-10" />
      <div aria-hidden="true" className="hidden lg:block pointer-events-none fixed inset-y-0 right-5 xl:right-11 w-px bg-[#758870]/15 z-10" />

      {/* ================= GNB Navigation ================= */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#F6F1E7]/85 backdrop-blur-md border-b border-[#373D34]/10 transition-all duration-300">
        <div className="max-w-6xl mx-auto px-6 h-18 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 text-xl font-bold tracking-wider font-serif text-[#373D34] whitespace-nowrap shrink-0 group"
          >
            <svg
              className="w-6 h-6 text-[#758870] transition-transform duration-500 group-hover:rotate-12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2 12c2.5-3 5.5-3 8 0s5.5 3 8 0 5.5-3 8 0" />
              <path d="M2 17c2.5-3 5.5-3 8 0s5.5 3 8 0 5.5-3 8 0" opacity="0.6" />
            </svg>
            <span>SLOWAVE</span>
          </a>

          {/* Zone 2: Navigation Links */}
          <nav className="hidden md:flex items-center gap-3.5 lg:gap-5 text-[13px] lg:text-sm font-medium text-[#373D34]/80">
            <a href="#concept" className="hover:text-[#758870] transition-colors whitespace-nowrap shrink-0">
              단정한 기술
            </a>
            <a href="#colors" className="hover:text-[#758870] transition-colors whitespace-nowrap shrink-0">
              시그니처 컬러
            </a>
            <a href="#craft" className="hover:text-[#758870] transition-colors whitespace-nowrap shrink-0">
              텀블러 꾸미기
            </a>
            <a href="#sustainability" className="hover:text-[#758870] transition-colors whitespace-nowrap shrink-0">
              지속가능성 & 케어
            </a>
            <a href="#refurbish" className="hover:text-[#758870] transition-colors whitespace-nowrap shrink-0">
              리퍼브 공방
            </a>
            <a href="#reviews" className="hover:text-[#758870] transition-colors whitespace-nowrap shrink-0">
              일상 기록
            </a>
            <a href="#location" className="hover:text-[#758870] transition-colors whitespace-nowrap shrink-0">
              찾아오시는 길
            </a>
            <a href="#shop" className="hover:text-[#758870] transition-colors whitespace-nowrap shrink-0">
              제품 주문
            </a>
          </nav>

          {/* Zone 3: Primary Actions */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setIsExportModalOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#373D34]/80 bg-white/70 hover:bg-white border border-[#373D34]/15 rounded-full transition-all whitespace-nowrap shrink-0"
              title="과제 제출용 단일 HTML 파일 코드 확인 및 다운로드"
            >
              <FileCode className="w-3.5 h-3.5 text-[#758870]" />
              <span>단일 HTML 보기</span>
            </button>
            <a
              href="#shop"
              className="px-5 py-2.5 text-xs sm:text-sm font-medium text-white bg-[#758870] hover:bg-[#5B6D56] rounded-full transition-all duration-200 shadow-sm hover:shadow whitespace-nowrap shrink-0"
            >
              제품 보러가기
            </a>
          </div>
        </div>
      </header>

      {/* ================= SECTION 1: HERO & GENERATIVE CANVAS ================= */}
      <section
        id="hero"
        className="relative min-h-[92vh] pt-28 pb-16 flex items-center justify-center overflow-hidden"
      >
        {/* Generative Canvas Art Background */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none opacity-85 z-0"
        />

        {/* Minimal Single-Line Leaf Accent (Background Layer) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
          <MinimalLeafSvg
            variant="olive"
            className="absolute top-24 -right-9 sm:-right-6 xl:right-6 w-[124px] h-[124px] sm:w-[168px] sm:h-[168px] lg:w-[200px] lg:h-[200px] text-[#758870] opacity-[0.09] rotate-[16deg]"
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Copy */}
          <div className="lg:col-span-7 space-y-6 break-keep text-left">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#758870] tracking-widest uppercase">
              <span className="w-2 h-2 rounded-full bg-[#758870]" />
              <span>SLOWAVE Daily Tumbler · 500mL STS 304</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-serif font-bold text-[#373D34] leading-[1.3] tracking-tight">
              오늘의 작은 선택,<br />
              <span className="text-[#758870]">내일의 더 나은 일상</span>
            </h1>

            <p className="text-sm sm:text-base text-[#373D34]/80 leading-relaxed font-light max-w-xl">
              서두르지 않는 삶을 뜻하는 Slow와 잔잔한 물결의 Wave.<br />
              새 제품을 자주 소비하도록 부추기는 유행 대신, 하나의 텀블러를 올바르게 관리하며 평생 함께하는 단정하고
              정직한 라이프스타일을 제안합니다.
            </p>

            {/* Proof Badges */}
            <div className="pt-2 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-[#373D34]/70">
              <span className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#758870]" />
                식품 등급 STS 304 스테인리스
              </span>
              <span aria-hidden="true">·</span>
              <span>이중벽 진공 단열 (보냉 24h / 보온 12h)</span>
              <span aria-hidden="true">·</span>
              <span>결로 방지(No Condensation)</span>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="#shop"
                className="px-7 py-3.5 bg-[#758870] hover:bg-[#5B6D56] text-white text-sm font-medium rounded-full shadow-md hover:shadow-lg transition-all duration-200"
              >
                데일리 텀블러 구매하기 (29,000원)
              </a>
              <a
                href="#sustainability"
                className="px-6 py-3.5 bg-white/75 hover:bg-white text-[#373D34] text-sm font-medium rounded-full border border-[#373D34]/15 transition-all duration-200"
              >
                정직한 습관 계산기
              </a>
            </div>
          </div>

          {/* Hero Visual: Real Product Photograph with Smooth Color Transition */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            <div className="relative w-full max-w-[340px] aspect-[3/4] flex items-center justify-center">
              {/* Background Ambient Glow */}
              <div className="absolute w-72 h-72 rounded-full bg-[#D7C5A7]/35 blur-3xl -z-10" />

              {/* Real Product Image Showcase */}
              <div className="relative w-64 h-[356px] rounded-2xl overflow-hidden shadow-xl border border-white/60 bg-[#F6F1E7] transition-transform duration-500 hover:scale-[1.02]">
                <img
                  src={COLORS[selectedColor].image}
                  alt={`SLOWAVE 데일리 텀블러 ${COLORS[selectedColor].name}`}
                  className={`w-full h-full object-cover max-w-full transition-opacity duration-300 ${
                    isImgFading ? 'opacity-30' : 'opacity-100'
                  }`}
                />
              </div>
            </div>

            {/* Color Chip Selector Under Hero */}
            <div className="mt-4 flex items-center gap-3 bg-white/70 backdrop-blur-sm px-4 py-2 rounded-full border border-[#373D34]/10 shadow-sm">
              <span className="text-xs text-[#373D34]/70 font-medium">색상 선택:</span>
              {(Object.keys(COLORS) as ColorKey[]).map((key) => {
                const c = COLORS[key];
                const isActive = selectedColor === key;
                return (
                  <button
                    key={key}
                    onClick={() => handleColorChange(key)}
                    className={`w-6 h-6 rounded-full transition-transform hover:scale-110 ${
                      isActive ? 'ring-2 ring-offset-2 ring-[#758870]' : 'ring-1 ring-[#373D34]/20'
                    }`}
                    style={{ backgroundColor: c.hex }}
                    title={c.shortName}
                    aria-label={c.name}
                  />
                );
              })}
              <span className="text-xs font-semibold text-[#373D34] ml-1">
                {COLORS[selectedColor].shortName}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 2: CRAFTSMANSHIP & UTILITY ================= */}
      <section id="concept" className="relative py-24 bg-white/50 border-y border-[#373D34]/10">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
          <MinimalLeafSvg
            variant="teardrop"
            className="absolute top-12 -left-10 sm:-left-6 xl:left-4 w-[122px] h-[122px] sm:w-[164px] sm:h-[164px] lg:w-[196px] lg:h-[196px] text-[#758870] opacity-[0.11] -rotate-[18deg]"
          />
          <MinimalLeafSvg
            variant="sprig"
            className="absolute bottom-10 -right-10 sm:-right-6 xl:right-5 w-[128px] h-[128px] sm:w-[172px] sm:h-[172px] lg:w-[208px] lg:h-[208px] text-[#A39278] opacity-[0.12] rotate-[24deg]"
          />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          {/* Section Header */}
          <div className="max-w-2xl mx-auto text-center space-y-4 break-keep mb-16">
            <div className="w-10 h-px bg-[#758870]/25 mx-auto" />
            <span className="block text-xs font-bold text-[#758870] tracking-widest uppercase">
              Craftsmanship & Utility
            </span>
            <h2 className="text-3xl md:text-4xl font-sans font-bold tracking-tight text-[#373D34]">
              일상을 지키는 단정한 기술
            </h2>
            <p className="text-base text-[#373D34]/80 leading-relaxed font-light">
              화려한 과장 대신 매일 손이 닿는 실용성과 내구성에 집중했습니다.<br className="hidden sm:inline" />
              원터치 플립 캡, 스테인리스 림, 안정적인 음각 그립 패널로 오래가는 습관을 만듭니다.
            </p>
          </div>

          {/* 3-Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1: 진공 단열 & 스테인리스 실버 림 */}
            <div className="bg-[#F6F1E7]/90 p-8 rounded-2xl border border-[#373D34]/10 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between break-keep">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#758870]/10 flex items-center justify-center text-[#758870]">
                  <Thermometer className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold font-sans tracking-tight text-[#373D34]">진공 단열 & 정밀 STS 림</h3>
                <p className="text-sm text-[#373D34]/75 leading-relaxed">
                  외벽과 내벽 사이의 완벽한 진공층이 열전도를 차단합니다. 얼음물을 담아도 외벽에 결로(이슬 맺힘)가 없어
                  가방이나 책상이 젖지 않으며, 상단 정밀 가공된 실버 스테인리스 림은 입술이 닿을 때 깔끔하고 위생적인 감촉을 제공합니다.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-[#373D34]/10 flex items-center justify-between text-xs font-semibold text-[#758870]">
                <span>보냉 최대 24시간</span>
                <span className="text-[#373D34]/40">|</span>
                <span>보온 최대 12시간</span>
              </div>
            </div>

            {/* Card 2: 원터치 플립 리드 & 휴대성 */}
            <div className="bg-[#F6F1E7]/90 p-8 rounded-2xl border border-[#373D34]/10 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between break-keep">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#758870]/10 flex items-center justify-center text-[#758870]">
                  <Feather className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold font-sans tracking-tight text-[#373D34]">원터치 플립 리드 & 휴대성</h3>
                <p className="text-sm text-[#373D34]/75 leading-relaxed">
                  차량 운전이나 보행 중에도 한 손으로 가볍게 열고 닫히는 누수 방지 락킹 플립 캡을 장착했습니다.
                  하루 수분 섭취에 최적화된 500mL 표준 규격(카페 톨/그란데 호환)과 약 280g 경량 무게로 어디든 함께합니다.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-[#373D34]/10 flex items-center justify-between text-xs font-semibold text-[#758870]">
                <span>원터치 플립 락</span>
                <span className="text-[#373D34]/40">|</span>
                <span>용량 500mL · 280g</span>
              </div>
            </div>

            {/* Card 3: 인체공학 음각 그립 & 무광 분체 도장 */}
            <div className="bg-[#F6F1E7]/90 p-8 rounded-2xl border border-[#373D34]/10 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between break-keep">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#758870]/10 flex items-center justify-center text-[#758870]">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold font-sans tracking-tight text-[#373D34]">인체공학 음각 그립 패널</h3>
                <p className="text-sm text-[#373D34]/75 leading-relaxed">
                  텀블러 중앙에 유려하게 가공된 아치형 음각 패널이 손가락을 자연스럽게 지지하여 쥐었을 때 미끄러짐을 방지합니다.
                  지문과 스크래치에 강한 천연 스톤웨어 감성 무광 분체 도장으로 10년이 지나도 질리지 않는 촉감을 유지합니다.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-[#373D34]/10 flex items-center justify-between text-xs font-semibold text-[#758870]">
                <span>인체공학 아치 그립</span>
                <span className="text-[#373D34]/40">|</span>
                <span>스톤웨어 무광 코팅</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 3: INTERACTIVE COLOR COLLECTION ================= */}
      <section id="colors" className="relative py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
          <MinimalLeafSvg
            variant="olive"
            className="absolute top-16 -right-9 sm:-right-6 xl:right-5 w-[124px] h-[124px] sm:w-[168px] sm:h-[168px] lg:w-[204px] lg:h-[204px] text-[#758870] opacity-[0.10] rotate-[14deg]"
          />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Real Product Rendering Viewport with 0.3s Opacity Transition */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center bg-white/60 p-8 sm:p-12 rounded-3xl border border-[#373D34]/10 shadow-sm">
              <div className="relative w-full max-w-[340px] aspect-[3/4] rounded-2xl overflow-hidden shadow-xl border border-white/60 bg-[#F6F1E7]">
                <img
                  src={COLORS[selectedColor].image}
                  alt={`SLOWAVE 데일리 텀블러 ${COLORS[selectedColor].name}`}
                  className={`w-full h-full object-cover max-w-full transition-opacity duration-300 ${
                    isImgFading ? 'opacity-30' : 'opacity-100'
                  }`}
                />
              </div>
              <div className="mt-4 text-xs text-[#373D34]/60">
                * 자연광 아래 원목 코스터에 놓인 실물 렌더링 스튜디오 컷
              </div>
            </div>

            {/* Right: Color Palette Cards & Story */}
            <div className="lg:col-span-6 space-y-6 break-keep">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-px bg-[#758870]/25 shrink-0" />
                  <span className="text-xs font-bold text-[#758870] tracking-widest uppercase">
                    Color Collection
                  </span>
                </div>
                <h2 className="text-3xl font-sans font-bold tracking-tight text-[#373D34] mt-1">
                  자연의 숨결을 닮은 3가지 컬러
                </h2>
                <p className="text-sm text-[#373D34]/80 mt-2">
                  인위적인 원색이나 쉽게 질리는 형광빛을 배제하고, 자연광 아래에서 가장 편안한 3가지 내추럴 톤을
                  선별했습니다.
                </p>
              </div>

              {/* Color Option Cards */}
              <div className="space-y-3">
                {(Object.keys(COLORS) as ColorKey[]).map((key) => {
                  const c = COLORS[key];
                  const isActive = selectedColor === key;
                  return (
                    <button
                      key={key}
                      onClick={() => handleColorChange(key)}
                      className={`w-full text-left p-4 rounded-xl transition-all flex items-start gap-4 ${
                        isActive
                          ? 'border-2 border-[#758870] bg-white/85 shadow-sm'
                          : 'border border-[#373D34]/15 bg-white/40 hover:bg-white/80'
                      }`}
                    >
                      <span
                        className="w-10 h-10 rounded-full shrink-0 shadow-inner mt-0.5 border-2 border-white"
                        style={{ backgroundColor: c.hex }}
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-bold text-[#373D34] text-base">{c.name}</h4>
                          <span className="text-xs font-mono font-semibold text-[#5B6D56]">{c.hex}</span>
                        </div>
                        <p className="text-xs text-[#373D34]/75 mt-1">{c.description}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="pt-2 flex items-center justify-between">
                <a
                  href="#shop"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#758870] hover:text-[#5B6D56] underline underline-offset-4"
                >
                  <span>선택한 {COLORS[selectedColor].shortName}으로 주문하러 가기</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 3.5: CRAFT YOUR SLOWAVE STUDIO ================= */}
      <section id="craft" className="relative py-24 bg-[#F6F1E7] border-t border-[#373D34]/10">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
          <MinimalLeafSvg
            variant="sprig"
            className="absolute top-20 -left-10 sm:-left-6 xl:left-4 w-[126px] h-[126px] sm:w-[170px] sm:h-[170px] lg:w-[205px] lg:h-[205px] text-[#A39278] opacity-[0.11] -rotate-[20deg]"
          />
          <MinimalLeafSvg
            variant="teardrop"
            className="absolute bottom-20 -right-10 sm:-right-6 xl:right-4 w-[126px] h-[126px] sm:w-[172px] sm:h-[172px] lg:w-[210px] lg:h-[210px] text-[#758870] opacity-[0.10] rotate-[26deg]"
          />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          {/* Section Header */}
          <div className="max-w-3xl mx-auto text-center space-y-3 break-keep mb-14">
            <div className="w-10 h-px bg-[#758870]/25 mx-auto mb-1" />
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#758870] tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Craft Your SLOWAVE · Bespoke Laser Studio</span>
            </span>
            <h2 className="text-3xl md:text-4xl font-sans font-bold tracking-tight text-[#373D34]">
              CRAFT YOUR SLOWAVE: 나만의 텀블러 꾸미기 스튜디오
            </h2>
            <p className="text-sm sm:text-base text-[#373D34]/80 leading-relaxed font-light">
              오래 곁에 두고 아낄 나만의 텀블러에 이름과 자연의 심볼,<br />
              그리고 일상의 소리 파형을 정교한 레이저 각인으로 새겨보세요.
            </p>
          </div>

          {/* 2-Column Interactive Studio Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Real-time 360° Cylindrical 3D Tumbler Laser Engraving Preview */}
            <div className="lg:col-span-6 lg:sticky lg:top-24 bg-white/65 p-6 sm:p-10 rounded-3xl border border-[#373D34]/10 shadow-sm flex flex-col items-center gap-5">
              {/* Top Mini Bar: Color Sync + 360° Interactive Hint */}
              <div className="w-full flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-[#373D34]/70">바디 컬러:</span>
                  {(Object.keys(COLORS) as ColorKey[]).map((key) => {
                    const c = COLORS[key];
                    const isActive = selectedColor === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handleColorChange(key)}
                        className={`w-5 h-5 rounded-full transition-transform hover:scale-110 cursor-pointer ${
                          isActive ? 'ring-2 ring-offset-2 ring-[#758870]' : 'ring-1 ring-[#373D34]/20'
                        }`}
                        style={{ backgroundColor: c.hex }}
                        title={c.shortName}
                        aria-label={`프리뷰 색상 ${c.shortName}`}
                      />
                    );
                  })}
                  <span className="font-semibold text-[#373D34] ml-0.5">{COLORS[selectedColor].shortName}</span>
                </div>

                <span className="inline-flex items-center gap-1 text-[11px] text-[#5B6D56] bg-[#758870]/10 px-2.5 py-1 rounded-full font-medium">
                  <MoveVertical className="w-3 h-3" />
                  <span>좌우 360° 회전 · 상하 위치 이동</span>
                </span>
              </div>

              {/* 360° 3D Cylindrical Tumbler Viewport (Canvas + CSS 3D Perspective Curved Engraving) */}
              {(() => {
                const stageScale = craftStageWidth > 0 ? craftStageWidth / 360 : 1;
                const perspectivePx = 680 * stageScale;
                const CYL_RADIUS_BASE = 56;
                const CYL_RADIUS = CYL_RADIUS_BASE * stageScale;

                return (
                  <div
                    ref={craftStageRef}
                    onPointerDown={handleStagePointerDown}
                    onPointerMove={handleStagePointerMove}
                    onPointerUp={handleStagePointerUp}
                    onPointerCancel={handleStagePointerUp}
                    className={`relative w-full max-w-[360px] aspect-[3/4] rounded-2xl overflow-hidden shadow-xl border border-white/70 bg-[#F6F1E7] select-none touch-none ${
                      isDraggingStage ? 'cursor-grabbing' : 'cursor-grab'
                    }`}
                    title="좌우로 드래그해 360° 회전, 중앙을 위아래로 드래그해 각인 위치를 조절하세요"
                  >
                    {/* 3D Cylindrical Tumbler Canvas */}
                    <canvas
                      ref={craftCanvasRef}
                      className="w-full h-full block pointer-events-none"
                    />

                    {/* CSS 3D Cylindrical Perspective Stage Locked to Tumbler Surface */}
                    <div
                      className="absolute inset-0 pointer-events-none flex items-center justify-center"
                      style={{ perspective: `${perspectivePx}px` }}
                    >
                      <div
                        className="relative w-full h-full"
                        style={{ transformStyle: 'preserve-3d' }}
                      >
                        {/* Centered Cylindrical Anchor at Mid-Body + Vertical Offset */}
                        <div
                          className={`absolute left-1/2 top-[59%] w-0 h-0 transition-opacity duration-150 ${
                            isDraggingEngraving ? 'opacity-100' : 'opacity-95'
                          }`}
                          style={{
                            transformStyle: 'preserve-3d',
                            transform: `translateY(${engravingOffsetY * stageScale}px)`
                          }}
                        >
                          {(() => {
                            const isOat = selectedColor === 'oat';
                            const getCylindricalStyle = (localDeg: number) => {
                              const worldDeg = normalizeAngle180(rotationDeg + localDeg);
                              const absDeg = Math.abs(worldDeg);
                              if (absDeg > 84) {
                                return {
                                  visible: false,
                                  worldDeg,
                                  opacity: 0,
                                  lightBoost: 0
                                };
                              }
                              const rad = (worldDeg * Math.PI) / 180;
                              const edgeFade = absDeg < 52 ? 1 : Math.max(0, Math.pow(Math.cos(((absDeg - 52) / 32) * (Math.PI / 2)), 0.85));
                              // Sunlight angle comes slightly from top-left (-22°)
                              const lightBoost = Math.max(0, Math.cos(((worldDeg + 22) * Math.PI) / 180));
                              return {
                                visible: true,
                                worldDeg,
                                rad,
                                opacity: edgeFade,
                                lightBoost
                              };
                            };

                            const etchedTextColor = isOat
                              ? 'rgba(66, 54, 41, 0.82)'
                              : 'rgba(241, 232, 206, 0.94)';
                            const etchedTextShadow = isOat
                              ? '0 0.8px 0 rgba(255,255,255,0.75), 0 -0.6px 0.6px rgba(42,32,20,0.32)'
                              : '0 1px 1.4px rgba(18, 22, 16, 0.68), 0 -0.6px 0.6px rgba(255, 246, 218, 0.35)';
                            const etchedSvgFilter = isOat
                              ? 'drop-shadow(0 0.8px 0 rgba(255,255,255,0.7))'
                              : 'drop-shadow(0 1px 1.2px rgba(18, 22, 16, 0.58))';

                            // 1. Curved Eco Symbols Row (y = -24px in 360px reference)
                            const symbolCount = selectedSymbols.length;
                            const symbolStepDeg = 18 * Math.max(0.7, engravingScale);

                            // 2. Curved Per-Character Text Engraving (y = 0) with dynamic Hangul/Latin width & proportional Scale
                            const chars = Array.from(engravingText);
                            const charCount = chars.length;
                            const textFontFamily =
                              engravingFont === 'serif'
                                ? "'Noto Serif KR', Georgia, serif"
                                : engravingFont === 'sans'
                                ? "'Noto Sans KR', sans-serif"
                                : "'Caveat', 'Nanum Pen Script', cursive";
                            const baseTextFontSizePx =
                              (engravingFont === 'cursive'
                                ? 15
                                : charCount > 14
                                ? 10.5
                                : 12) * engravingScale;
                            const textFontSizePx = baseTextFontSizePx * stageScale;
                            const textFontWeight = engravingFont === 'serif' ? 600 : 500;
                            const charCenterDegs =
                              engravingText.trim().length > 0
                                ? computeCylindricalCharLayout(
                                    chars,
                                    baseTextFontSizePx,
                                    textFontWeight,
                                    textFontFamily,
                                    CYL_RADIUS_BASE
                                  )
                                : [];

                            const symbolY = (engravingText.trim().length > 0 ? -24 : 0) * stageScale;
                            const textY = (symbolCount > 0 ? 4 : 0) * stageScale;

                            return (
                              <>
                                {/* Subtle Curved Bounding Guide Arc when Adjusting Vertical Position */}
                                {isDraggingEngraving &&
                                  [-36, -24, -12, 0, 12, 24, 36].map((deg) => {
                                    const cyl = getCylindricalStyle(deg);
                                    if (!cyl.visible) return null;
                                    return (
                                      <span
                                        key={`guide-${deg}`}
                                        className="absolute left-0 top-0 border-y border-dashed border-white/60 pointer-events-none"
                                        style={{
                                          width: `${10 * stageScale}px`,
                                          height: `${44 * stageScale}px`,
                                          transform: `translateZ(-${CYL_RADIUS}px) rotateY(${cyl.worldDeg}deg) translateZ(${CYL_RADIUS + 1.5 * stageScale}px) translate(-50%, -50%)`,
                                          opacity: cyl.opacity * 0.75,
                                          backfaceVisibility: 'hidden'
                                        }}
                                      />
                                    );
                                  })}

                                {/* 1. Curved Eco Symbols */}
                                {selectedSymbols.map((symId, idx) => {
                                  const localDeg = (idx - (symbolCount - 1) / 2) * symbolStepDeg;
                                  const cyl = getCylindricalStyle(localDeg);
                                  if (!cyl.visible) return null;
                                  return (
                                    <span
                                      key={`sym-${symId}-${idx}`}
                                      className="absolute left-0 top-0 inline-flex items-center justify-center"
                                      style={{
                                        color: etchedTextColor,
                                        filter: etchedSvgFilter,
                                        mixBlendMode: isOat ? 'multiply' : 'screen',
                                        opacity: cyl.opacity * (0.86 + cyl.lightBoost * 0.14),
                                        transform: `translateZ(-${CYL_RADIUS}px) rotateY(${cyl.worldDeg}deg) translateZ(${CYL_RADIUS}px) translateY(${symbolY}px) scale(${engravingScale * stageScale}) translate(-50%, -50%)`,
                                        backfaceVisibility: 'hidden'
                                      }}
                                    >
                                      {renderEcoSymbolSvg(symId, 'w-4 h-4')}
                                    </span>
                                  );
                                })}

                                {/* 2. Curved Per-Character Text */}
                                {engravingText.trim().length > 0 &&
                                  chars.map((ch, idx) => {
                                    const localDeg = charCenterDegs[idx] ?? 0;
                                    const cyl = getCylindricalStyle(localDeg);
                                    if (!cyl.visible) return null;
                                    return (
                                      <span
                                        key={`ch-${idx}`}
                                        className="absolute left-0 top-0 leading-none whitespace-pre"
                                        style={{
                                          fontFamily: textFontFamily,
                                          fontSize: `${textFontSizePx}px`,
                                          fontWeight: textFontWeight,
                                          color: etchedTextColor,
                                          textShadow: etchedTextShadow,
                                          mixBlendMode: isOat ? 'multiply' : 'screen',
                                          opacity: cyl.opacity * (0.85 + cyl.lightBoost * 0.15),
                                          transform: `translateZ(-${CYL_RADIUS}px) rotateY(${cyl.worldDeg}deg) translateZ(${CYL_RADIUS}px) translateY(${textY}px) translate(-50%, -50%)`,
                                          backfaceVisibility: 'hidden'
                                        }}
                                      >
                                        {ch}
                                      </span>
                                    );
                                  })}

                                {/* Empty State Prompt */}
                                {engravingText.trim().length === 0 &&
                                  selectedSymbols.length === 0 &&
                                  (() => {
                                    const cyl = getCylindricalStyle(0);
                                    if (!cyl.visible) return null;
                                    return (
                                      <span
                                        className="absolute left-0 top-0 tracking-wider whitespace-nowrap"
                                        style={{
                                          fontSize: `${10 * stageScale}px`,
                                          color: etchedTextColor,
                                          opacity: cyl.opacity * 0.6,
                                          transform: `translateZ(-${CYL_RADIUS}px) rotateY(${cyl.worldDeg}deg) translateZ(${CYL_RADIUS}px) translate(-50%, -50%)`,
                                          backfaceVisibility: 'hidden'
                                        }}
                                      >
                                        각인 요소를 선택하세요
                                      </span>
                                    );
                                  })()}
                              </>
                            );
                          })()}
                        </div>
                      </div>
                    </div>

                    {/* Subtle Live View Angle Badge inside Viewport */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                      <span className="px-2.5 py-1 rounded-full bg-white/80 backdrop-blur-xs text-[10px] font-semibold text-[#373D34] shadow-2xs whitespace-nowrap">
                        {currentViewSideLabel} · {normalizedDisplayDeg}°
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-[#373D34]/75 backdrop-blur-xs text-[10px] font-medium text-white whitespace-nowrap">
                        3D 원통 곡면 각인
                      </span>
                    </div>
                  </div>
                );
              })()}

              {/* 360° Rotation Turntable Controls Bar */}
              <div className="w-full max-w-[360px] flex items-center justify-between gap-1 sm:gap-2 bg-[#F6F1E7] p-1.5 sm:p-2 rounded-2xl border border-[#373D34]/12">
                <button
                  type="button"
                  onClick={() => handleRotateBy(-36)}
                  className="px-2 sm:px-3 py-1.5 sm:py-2 rounded-xl bg-white hover:bg-[#758870] hover:text-white border border-[#373D34]/12 text-[11px] sm:text-xs font-semibold text-[#373D34] flex items-center gap-0.5 sm:gap-1 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  aria-label="왼쪽으로 회전"
                >
                  <ChevronLeft className="w-3.5 h-3.5 shrink-0" />
                  <span>회전</span>
                </button>

                <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
                  {(
                    [
                      { label: '정면', deg: 0 },
                      { label: '측면', deg: 90 },
                      { label: '후면', deg: 180 }
                    ] as const
                  ).map((preset) => {
                    const dist = Math.abs(normalizeAngle180(normalizedDisplayDeg - preset.deg));
                    const isNear = dist <= 22;
                    return (
                      <button
                        key={preset.deg}
                        type="button"
                        onClick={() => handleSetAnglePreset(preset.deg)}
                        className={`px-2 sm:px-2.5 py-1.5 rounded-lg text-[11px] font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                          isNear
                            ? 'bg-[#758870] text-white shadow-2xs'
                            : 'text-[#373D34]/70 hover:bg-white hover:text-[#373D34]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => handleRotateBy(36)}
                  className="px-2 sm:px-3 py-1.5 sm:py-2 rounded-xl bg-white hover:bg-[#758870] hover:text-white border border-[#373D34]/12 text-[11px] sm:text-xs font-semibold text-[#373D34] flex items-center gap-0.5 sm:gap-1 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  aria-label="오른쪽으로 회전"
                >
                  <span>회전</span>
                  <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                </button>
              </div>

              {/* Bottom Live Preview Footer & Reset */}
              <div className="w-full flex items-center justify-between text-xs text-[#373D34]/65 px-1">
                <span>
                  크기 <strong className="text-[#373D34] tabular-nums">{Math.round(engravingScale * 100)}%</strong> · 세로 위치{' '}
                  <strong className="text-[#373D34] tabular-nums">{engravingOffsetY > 0 ? `+${engravingOffsetY}` : engravingOffsetY}px</strong>
                </span>
                <button
                  type="button"
                  onClick={handleResetCraftStudio}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#373D34]/70 hover:text-[#758870] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>초기화</span>
                </button>
              </div>
            </div>

            {/* Right: '오직 나만의 조각을 새기다' Custom Control Panel */}
            <div className="lg:col-span-6 bg-white/90 p-7 sm:p-8 rounded-3xl border border-[#373D34]/12 shadow-lg space-y-6 break-keep">
              <div className="space-y-1 pb-4 border-b border-[#373D34]/10">
                <span className="text-[11px] font-bold text-[#758870] uppercase tracking-wider">
                  Laser Engraving Customizer
                </span>
                <h3 className="text-2xl font-sans font-bold tracking-tight text-[#373D34]">
                  오직 나만의 조각을 새기다
                </h3>
                <p className="text-xs text-[#373D34]/70">
                  무광 파우더 코팅 위에 정밀 레이저로 각인되며, 색상과 각인 위치는 좌측 프리뷰에 즉시 반영됩니다.
                </p>
              </div>

              {/* 1. 텍스트 각인 (Text Engraving) */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label htmlFor="craftTextInput" className="text-sm font-bold text-[#373D34]">
                    1. 텍스트 각인
                  </label>
                  <span className="text-[11px] text-[#373D34]/55 tabular-nums">{engravingText.length} / 20자</span>
                </div>
                <input
                  id="craftTextInput"
                  type="text"
                  maxLength={20}
                  value={engravingText}
                  onChange={(e) => setEngravingText(e.target.value)}
                  placeholder="예: SLOWAVE HABITS, 나만의 문구 (최대 20자)"
                  className="w-full px-4 py-3 rounded-xl border border-[#373D34]/15 bg-[#F6F1E7]/50 text-sm text-[#373D34] placeholder:text-[#373D34]/40 focus:outline-none focus:border-[#758870] focus:bg-white transition-colors"
                />

                {/* Font Selection */}
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'serif', label: '명조 / 세리프', sampleClass: 'font-serif' },
                      { id: 'sans', label: '고딕 / 산세리프', sampleClass: 'font-sans' },
                      { id: 'cursive', label: '필기체 / 스크립트', sampleClass: '' }
                    ] as const
                  ).map((f) => {
                    const isActive = engravingFont === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setEngravingFont(f.id)}
                        className={`py-2.5 px-2 rounded-xl border text-xs transition-all cursor-pointer ${
                          isActive
                            ? 'border-[#758870] bg-[#758870]/12 text-[#373D34] font-bold shadow-2xs'
                            : 'border-[#373D34]/15 bg-white hover:bg-[#F6F1E7]/60 text-[#373D34]/75 font-medium'
                        } ${f.sampleClass}`}
                        style={
                          f.id === 'cursive'
                            ? { fontFamily: "'Caveat', 'Nanum Pen Script', cursive", fontSize: '14px' }
                            : undefined
                        }
                      >
                        {f.label}
                      </button>
                    );
                  })}
                </div>

                {/* Size / Scale Slider */}
                <div className="pt-1 space-y-1.5">
                  <div className="flex items-center justify-between text-xs text-[#373D34]/75">
                    <span>각인 크기 조절 (Scale)</span>
                    <span className="font-semibold text-[#5B6D56] tabular-nums">
                      {Math.round(engravingScale * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0.7"
                    max="1.5"
                    step="0.05"
                    value={engravingScale}
                    onChange={(e) => setEngravingScale(parseFloat(e.target.value))}
                    className="eco-slider w-full"
                    aria-label="각인 크기 조절 슬라이더"
                  />
                </div>
              </div>

              {/* 2. 심볼 스탬프 (Eco Symbols, max 3) */}
              <div className="space-y-3 pt-4 border-t border-[#373D34]/10">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#373D34]">2. 심볼 스탬프 (최대 3개)</span>
                  <span className="text-xs font-semibold text-[#758870] tabular-nums">
                    {selectedSymbols.length} / 3 선택됨
                  </span>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {ECO_SYMBOLS.map((sym) => {
                    const isSelected = selectedSymbols.includes(sym.id);
                    return (
                      <button
                        key={sym.id}
                        type="button"
                        onClick={() => handleToggleSymbol(sym.id)}
                        className={`p-2.5 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${
                          isSelected
                            ? 'border-[#758870] bg-[#758870]/12 text-[#5B6D56] ring-1 ring-[#758870]/30 font-semibold'
                            : 'border-[#373D34]/12 bg-[#F6F1E7]/40 hover:bg-[#F6F1E7] text-[#373D34]/75'
                        }`}
                      >
                        {renderEcoSymbolSvg(sym.id, 'w-4 h-4')}
                        <span className="text-[11px]">{sym.name}</span>
                      </button>
                    );
                  })}
                </div>
                {symbolLimitNotice && (
                  <p className="text-[11px] text-[#7A624E] font-medium">
                    * 심볼은 최대 3개까지 선택할 수 있습니다. 기존 심볼을 한 번 더 눌러 해제한 뒤 선택해 주세요.
                  </p>
                )}
              </div>

              {/* 3. 나만의 패턴 (Generative Patina - Collapsible Accordion) */}
              <div className="pt-4 border-t border-[#373D34]/10">
                <button
                  type="button"
                  onClick={() => setIsPatinaOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between text-left py-1 cursor-pointer group"
                >
                  <div>
                    <span className="text-sm font-bold text-[#373D34] group-hover:text-[#758870] transition-colors">
                      3. 나만의 패턴 (Generative Patina · 선택 옵션)
                    </span>
                    <span className="block text-[11px] text-[#373D34]/60 mt-0.5">
                      현재 선택: {patinaLabel}
                    </span>
                  </div>
                  {isPatinaOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#758870]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#758870]" />
                  )}
                </button>

                {isPatinaOpen && (
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {PATINA_OPTIONS.map((opt) => {
                      const isActive = patinaPattern === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setPatinaPattern(opt.id)}
                          className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                            isActive
                              ? 'border-[#758870] bg-[#758870]/10 shadow-2xs'
                              : 'border-[#373D34]/12 bg-[#F6F1E7]/40 hover:bg-[#F6F1E7]'
                          }`}
                        >
                          <div className="text-xs font-bold text-[#373D34]">{opt.name}</div>
                          <div className="text-[10px] text-[#373D34]/65 mt-0.5">{opt.desc}</div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* 4. 주문 연동 버튼 (Save & Sync to Order) */}
              <div className="pt-4 border-t border-[#373D34]/10 space-y-2.5">
                <button
                  type="button"
                  onClick={handleSaveCustomToOrder}
                  className="w-full py-4 bg-[#758870] hover:bg-[#5B6D56] text-white text-sm sm:text-base font-bold rounded-2xl shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>나만의 각인 저장 및 주문에 반영하기</span>
                </button>

                {customSavedToast && (
                  <p className="text-center text-xs font-semibold text-[#5B6D56]">
                    ✓ 커스텀 각인 디자인이 저장되어 아래 주문 섹션에 반영되었습니다.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 4: SUSTAINABILITY & AI CARE GUIDE ================= */}
      <section id="sustainability" className="relative py-24 bg-white/50 border-y border-[#373D34]/10">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
          <MinimalLeafSvg
            variant="olive"
            className="absolute top-16 -right-10 sm:-right-6 xl:right-5 w-[124px] h-[124px] sm:w-[168px] sm:h-[168px] lg:w-[202px] lg:h-[202px] text-[#758870] opacity-[0.11] rotate-[18deg]"
          />
          <MinimalLeafSvg
            variant="teardrop"
            className="absolute bottom-16 -left-10 sm:-left-6 xl:left-4 w-[124px] h-[124px] sm:w-[168px] sm:h-[168px] lg:w-[204px] lg:h-[204px] text-[#A39278] opacity-[0.11] -rotate-[24deg]"
          />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          {/* Section Header with Anti-Greenwashing Statement */}
          <div className="max-w-3xl mx-auto text-center space-y-4 break-keep mb-16">
            <div className="w-10 h-px bg-[#758870]/25 mx-auto" />
            <span className="block text-xs font-bold text-[#758870] tracking-widest uppercase">Ethics & Care</span>
            <h2 className="text-3xl md:text-4xl font-sans font-bold tracking-tight text-[#373D34]">
              ‘그린워싱’을 배제한 정직한 실천
            </h2>
            <p className="text-base text-[#373D34]/80 leading-relaxed font-light">
              새 텀블러를 매 시즌 사들이는 것은 친환경이 아닙니다.<br className="hidden sm:inline" />
              진짜 환경 보호는 <strong>하나의 텀블러를 올바르게 관리하며 10년 이상 소중히 쓰는 것</strong>에서
              시작됩니다.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left: Eco Habit Tracker (Calculator) */}
            <div className="lg:col-span-5 bg-[#F6F1E7] p-8 rounded-3xl border border-[#373D34]/10 shadow-sm space-y-6 break-keep">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#758870]">
                  <Leaf className="w-4 h-4" />
                  <span>Eco Habit Tracker</span>
                </div>
                <h3 className="text-xl font-bold font-sans tracking-tight text-[#373D34]">정직한 습관 트래커</h3>
                <p className="text-xs text-[#373D34]/70">
                  불투명한 탄소 배출량 수치 대신, 일주일 사용 일수에 따라 1년간 절약되는 일회용 플라스틱 컵의 실제
                  개수를 투명하게 확인하세요.
                </p>
              </div>

              {/* Slider UI */}
              <div className="space-y-3 pt-2">
                <div className="flex justify-between items-center text-sm font-semibold text-[#373D34]">
                  <span>일주일 텀블러 사용 일수</span>
                  <span className="text-base text-[#5B6D56]">
                    <strong className="text-2xl text-[#758870] font-serif">{habitDays}</strong>일 / 주
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="7"
                  value={habitDays}
                  onChange={(e) => setHabitDays(parseInt(e.target.value, 10))}
                  className="eco-slider w-full"
                />
                <div className="flex justify-between text-[11px] text-[#373D34]/50">
                  <span>주 1일</span>
                  <span>주 3일</span>
                  <span>주 5일</span>
                  <span>주 7일 (매일)</span>
                </div>
              </div>

              {/* Calculated Results Box */}
              <div className="p-6 bg-white/80 rounded-2xl border border-[#758870]/20 space-y-4">
                <div className="text-xs text-[#373D34]/70">연간 절약되는 일회용 컵 수량 (52주 기준)</div>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-serif font-bold text-[#758870] tabular-nums">
                    {annualSavedCups.toLocaleString()}
                  </span>
                  <span className="text-base font-medium text-[#373D34]">개의 일회용 컵</span>
                </div>

                {/* Visual Metaphor */}
                <div className="text-xs text-[#373D34]/80 pt-3 border-t border-[#373D34]/10 space-y-1">
                  <p>
                    🌱 <strong>높이 환산:</strong> 컵을 쌓았을 때 약{' '}
                    <span className="font-semibold text-[#5B6D56]">{stackedCupMeters}</span>m (아파트 9층 높이의
                    쓰레기 더미 방지)
                  </p>
                  <p>
                    💧 <strong>정직한 약속:</strong> 무조건적인 텀블러 구매보다 일주일에 3일 이상 꾸준히 쓰는 습관이
                    지구에 훨씬 더 이롭습니다.
                  </p>
                </div>
              </div>

              {/* AI Ecosystem Butterfly Effect Canvas (Added to fill lower tracker card space harmoniously) */}
              <div className="p-4 bg-white/80 rounded-2xl border border-[#758870]/20 space-y-3">
                {/* Canvas Header: Calm Ecosystem Stage Label */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#758870] animate-pulse" />
                    <span className="text-[11px] font-bold text-[#373D34]">
                      {habitDays <= 2
                        ? '새싹 발아기'
                        : habitDays <= 4
                        ? '작은 숲 형성'
                        : '완전한 순환 생태계'}
                    </span>
                  </div>
                </div>

                {/* Generative Botanical & Firefly Boids Canvas */}
                <div className="relative rounded-xl overflow-hidden border border-[#758870]/20 bg-[#EFE9DB]">
                  <canvas
                    ref={ecoCanvasRef}
                    className="block w-full h-[236px] cursor-crosshair"
                  />
                  <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[10px] pointer-events-none">
                    <span className="px-2 py-0.5 rounded-full bg-white/75 backdrop-blur-xs text-[#373D34]/80 font-medium">
                      AI 생태계 공명 캔버스
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-white/75 backdrop-blur-xs text-[#5B6D56] font-medium">
                      {habitDays >= 4
                        ? '커서를 올려 반딧불이 모으기'
                        : '주 4일 이상 시 반딧불이 출현'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: AI Care Advisor (Accordion & Smart Q&A) */}
            <div className="lg:col-span-7 bg-[#F6F1E7] p-8 rounded-3xl border border-[#373D34]/10 shadow-sm space-y-6 break-keep">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#758870] tracking-wider uppercase">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>SLOWAVE Care Advisor</span>
                </div>
                <h3 className="text-xl font-bold font-sans tracking-tight text-[#373D34]">10년을 쓰는 올바른 케어 가이드</h3>
                <p className="text-xs text-[#373D34]/70">
                  텀블러를 버리지 않고 오래 쓰는 비결은 올바른 세척과 패킹 관리입니다. 고민되는 관리법을 확인하세요.
                </p>
              </div>

              {/* Accordion List */}
              <div className="space-y-3">
                {/* Item 1 */}
                <div className="border border-[#373D34]/10 rounded-xl overflow-hidden bg-white/70">
                  <button
                    onClick={() => setOpenCareId(openCareId === 'care-1' ? '' : 'care-1')}
                    className="w-full px-5 py-4 text-left flex items-center justify-between text-sm font-bold text-[#373D34] hover:bg-white/90"
                  >
                    <span className="flex items-center gap-2">
                      <span className="text-[#758870] font-serif">01.</span>
                      <span>첫 사용 시 연마제 제거법 (First Cleanse)</span>
                    </span>
                    {openCareId === 'care-1' ? (
                      <ChevronUp className="w-4 h-4 text-[#758870]" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#758870]" />
                    )}
                  </button>
                  {openCareId === 'care-1' && (
                    <div className="px-5 pb-4 text-xs text-[#373D34]/80 leading-relaxed space-y-1.5 border-t border-[#373D34]/5 pt-3">
                      <p>1. 키친타월에 식용유를 소량 묻혀 스테인리스 내부와 림을 꼼꼼히 닦아냅니다 (연마제 흡착).</p>
                      <p>2. 베이킹소다를 뿌려 남은 기름기를 닦아낸 후 주방세제로 깨끗이 세척합니다.</p>
                      <p>3. 마지막으로 식초를 탄 미온수에 10분간 담근 뒤 헹궈주면 안심하고 사용하실 수 있습니다.</p>
                    </div>
                  )}
                </div>

                {/* Item 2 */}
                <div className="border border-[#373D34]/10 rounded-xl overflow-hidden bg-white/70">
                  <button
                    onClick={() => setOpenCareId(openCareId === 'care-2' ? '' : 'care-2')}
                    className="w-full px-5 py-4 text-left flex items-center justify-between text-sm font-bold text-[#373D34] hover:bg-white/90"
                  >
                    <span className="flex items-center gap-2">
                      <span className="text-[#758870] font-serif">02.</span>
                      <span>커피·차 착색 및 찌든 냄새 제거 (Deodorize)</span>
                    </span>
                    {openCareId === 'care-2' ? (
                      <ChevronUp className="w-4 h-4 text-[#758870]" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#758870]" />
                    )}
                  </button>
                  {openCareId === 'care-2' && (
                    <div className="px-5 pb-4 text-xs text-[#373D34]/80 leading-relaxed space-y-1.5 border-t border-[#373D34]/5 pt-3">
                      <p>1. 텀블러 내부에 따뜻한 물을 가득 채우고 <strong>베이킹소다 1큰술</strong>을 풀어줍니다.</p>
                      <p>2. 뚜껑을 닫지 않은 채로 30분~1시간 방치한 뒤 부드러운 수세미로 가볍게 헹굽니다.</p>
                      <p>
                        3. 냄새가 깊게 배었을 때는 미온수에 <strong>식초 1~2방울</strong>이나 <strong>쌀뜨물</strong>을
                        채워 하룻밤 두면 말끔해집니다.
                      </p>
                    </div>
                  )}
                </div>

                {/* Item 3 */}
                <div className="border border-[#373D34]/10 rounded-xl overflow-hidden bg-white/70">
                  <button
                    onClick={() => setOpenCareId(openCareId === 'care-3' ? '' : 'care-3')}
                    className="w-full px-5 py-4 text-left flex items-center justify-between text-sm font-bold text-[#373D34] hover:bg-white/90"
                  >
                    <span className="flex items-center gap-2">
                      <span className="text-[#758870] font-serif">03.</span>
                      <span>실리콘 패킹 분리 세척 & 곰팡이 방지 (Gasket Care)</span>
                    </span>
                    {openCareId === 'care-3' ? (
                      <ChevronUp className="w-4 h-4 text-[#758870]" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#758870]" />
                    )}
                  </button>
                  {openCareId === 'care-3' && (
                    <div className="px-5 pb-4 text-xs text-[#373D34]/80 leading-relaxed space-y-1.5 border-t border-[#373D34]/5 pt-3">
                      <p>
                        1. 뚜껑 틈새의 실리콘 패킹은 끝이 둥근 이쑤시개나 티스푼으로 상처 나지 않게 조심스럽게
                        분리합니다.
                      </p>
                      <p>2. 베이킹소다를 푼 미온수에 15분간 담가 기름기와 물때를 불린 후 부드럽게 세척합니다.</p>
                      <p>
                        3. <strong>가장 중요한 점:</strong> 반드시 통풍이 잘되는 그늘에서 완전히 건조한 뒤 조립해야
                        곰팡이를 원천 방지합니다.
                      </p>
                    </div>
                  )}
                </div>

                {/* Item 4 */}
                <div className="border border-[#373D34]/10 rounded-xl overflow-hidden bg-white/70">
                  <button
                    onClick={() => setOpenCareId(openCareId === 'care-4' ? '' : 'care-4')}
                    className="w-full px-5 py-4 text-left flex items-center justify-between text-sm font-bold text-[#373D34] hover:bg-white/90"
                  >
                    <span className="flex items-center gap-2">
                      <span className="text-[#758870] font-serif">04.</span>
                      <span>내부 하얀 미네랄 물때(스케일) 제거 (Descaling)</span>
                    </span>
                    {openCareId === 'care-4' ? (
                      <ChevronUp className="w-4 h-4 text-[#758870]" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#758870]" />
                    )}
                  </button>
                  {openCareId === 'care-4' && (
                    <div className="px-5 pb-4 text-xs text-[#373D34]/80 leading-relaxed space-y-1.5 border-t border-[#373D34]/5 pt-3">
                      <p>
                        1. 물속 칼슘·마그네슘 성분으로 인해 생기는 하얀 얼룩은 부식이 아닌 자연스러운 미네랄
                        침착입니다.
                      </p>
                      <p>
                        2. 미온수에 <strong>구연산 1티스푼</strong>을 녹여 텀블러에 붓고 약 1~2시간 불려둡니다.
                      </p>
                      <p>
                        3. 부드러운 병 솔로 가볍게 닦아낸 후 깨끗한 물로 헹궈내면 새 스테인리스처럼 본래의 광택이
                        돌아옵니다.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Interactive AI Care Q&A Box */}
              <div className="mt-6 pt-6 border-t border-[#373D34]/10 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#373D34] flex items-center gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5 text-[#758870]" />
                    <span>추가 관리법 AI 상담실</span>
                  </span>
                  <span className="text-[11px] text-[#373D34]/50">실시간 질의응답</span>
                </div>

                {/* Preset Fast Chips */}
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => handleAskAi('보리차나 우유를 담아도 되나요?')}
                    className="text-[11px] px-2.5 py-1 bg-white/70 hover:bg-white rounded-full border border-[#373D34]/10 text-[#373D34]/80 transition-colors"
                  >
                    보리차/우유 보관법
                  </button>
                  <button
                    onClick={() => handleAskAi('식기세척기 사용 가능한가요?')}
                    className="text-[11px] px-2.5 py-1 bg-white/70 hover:bg-white rounded-full border border-[#373D34]/10 text-[#373D34]/80 transition-colors"
                  >
                    식기세척기 가능 여부
                  </button>
                  <button
                    onClick={() => handleAskAi('탄산음료 넣어도 안전한가요?')}
                    className="text-[11px] px-2.5 py-1 bg-white/70 hover:bg-white rounded-full border border-[#373D34]/10 text-[#373D34]/80 transition-colors"
                  >
                    탄산음료 주의사항
                  </button>
                  <button
                    onClick={() => handleAskAi('붉은 녹이나 얼룩이 생겼어요')}
                    className="text-[11px] px-2.5 py-1 bg-white/70 hover:bg-white rounded-full border border-[#373D34]/10 text-[#373D34]/80 transition-colors"
                  >
                    붉은 얼룩 복원법
                  </button>
                </div>

                {/* Message Log */}
                <div className="max-h-48 overflow-y-auto p-3 bg-white/60 rounded-xl border border-[#373D34]/10 space-y-2 text-xs">
                  {chatMessages.map((msg, i) => (
                    <div
                      key={i}
                      className={`p-2.5 rounded-lg leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-[#758870] text-white ml-8 text-right'
                          : 'bg-white text-[#373D34] mr-4 shadow-2xs'
                      }`}
                    >
                      {msg.text}
                    </div>
                  ))}
                  {isAiLoading && (
                    <div className="p-2 text-xs text-[#758870] italic">
                      SLOWAVE Care Advisor가 친환경 관리법을 정리하고 있습니다...
                    </div>
                  )}
                </div>

                {/* Custom Question Input */}
                <div className="flex items-center gap-2 w-full box-border">
                  <input
                    type="text"
                    value={userQuery}
                    onChange={(e) => setUserQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAskAi()}
                    placeholder="텀블러 관리법을 물어보세요..."
                    className="flex-1 min-w-0 w-full px-3 sm:px-4 py-2.5 sm:py-2 text-xs bg-white rounded-xl border border-[#373D34]/15 focus:outline-none focus:border-[#758870] placeholder:text-[#373D34]/45"
                  />
                  <button
                    onClick={() => handleAskAi()}
                    disabled={isAiLoading || !userQuery.trim()}
                    className="shrink-0 whitespace-nowrap px-3.5 sm:px-4 py-2.5 sm:py-2 bg-[#758870] hover:bg-[#5B6D56] disabled:opacity-50 text-white rounded-xl text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5 shrink-0" />
                    <span>질문</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 4.5: SLOWAVE REFURBISH STUDIO ================= */}
      <section id="refurbish" className="relative py-24 bg-white/55 border-b border-[#373D34]/10">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
          <MinimalLeafSvg
            variant="sprig"
            className="absolute top-20 -left-10 sm:-left-6 xl:left-4 w-[126px] h-[126px] sm:w-[170px] sm:h-[170px] lg:w-[204px] lg:h-[204px] text-[#758870] opacity-[0.10] -rotate-[14deg]"
          />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          {/* Section Header */}
          <div className="max-w-3xl mx-auto text-center space-y-4 break-keep mb-14">
            <div className="w-10 h-px bg-[#758870]/25 mx-auto" />
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#758870] tracking-widest uppercase">
              <RefreshCw className="w-3.5 h-3.5" />
              <span>SLOWAVE Refurbish Studio · Circular Design</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-sans font-bold tracking-tight text-[#373D34] leading-snug">
              버리기 전에, 다시 숨을 불어넣다 — SLOWAVE 리퍼브 공방
            </h2>
            <p className="text-sm sm:text-base text-[#373D34]/80 leading-relaxed font-light">
              새 텀블러를 구매하기 전, 서랍 속에 잠든 낡은 텀블러를 먼저 살펴보세요.
              <br className="hidden sm:inline" /> 작은 부품 교체와 표면 복원만으로도 우리의 일상은 충분히 이어질 수 있습니다.
            </p>
          </div>

          {/* 2-Column Responsive Interactive Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Self Diagnosis & Repair Options Checklist */}
            <div className="lg:col-span-7 space-y-4 break-keep">
              <div className="flex items-center justify-between px-1">
                <h3 className="text-base sm:text-lg font-serif font-bold text-[#373D34] flex items-center gap-2">
                  <Wrench className="w-4 h-4 text-[#758870]" />
                  <span>나의 텀블러 상태 자가 진단 & 수선 옵션 선택</span>
                </h3>
                <span className="text-xs text-[#373D34]/60">복수 선택 가능</span>
              </div>

              <div className="space-y-3">
                {REFURBISH_OPTIONS.map((option) => {
                  const isChecked = selectedRepairs.includes(option.id);
                  return (
                    <label
                      key={option.id}
                      className={`group flex items-center justify-between gap-4 p-5 rounded-2xl border cursor-pointer transition-all duration-200 ${
                        isChecked
                          ? 'bg-[#F6F1E7] border-[#758870] ring-1 ring-[#758870]/40 shadow-sm'
                          : 'bg-white/85 border-[#373D34]/12 hover:bg-white hover:border-[#758870]/45'
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleToggleRepair(option.id)}
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center flex-shrink-0 transition-colors ${
                            isChecked
                              ? 'bg-[#758870] border-[#758870] text-white'
                              : 'bg-white border-[#373D34]/30 group-hover:border-[#758870]'
                          }`}
                        >
                          {isChecked && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                        </span>
                        <div className="space-y-1">
                          <div className="text-sm sm:text-base font-semibold text-[#373D34]">
                            {option.symptom}
                          </div>
                          <div className="text-xs text-[#373D34]/65">
                            {option.solution}
                          </div>
                        </div>
                      </div>

                      <div className="text-right flex-shrink-0">
                        <span className="text-sm sm:text-base font-serif font-bold text-[#758870] tabular-nums">
                          {option.price.toLocaleString()}원
                        </span>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Right: Real-time Estimate & Lifespan Extension Report Card */}
            <div className="lg:col-span-5 bg-[#F6F1E7] p-7 sm:p-8 rounded-3xl border border-[#373D34]/15 shadow-lg space-y-6 break-keep">
              <div className="space-y-1 pb-4 border-b border-[#373D34]/10">
                <span className="text-[11px] font-bold text-[#758870] uppercase tracking-wider">
                  Refurbish Estimate Report
                </span>
                <h3 className="text-xl font-sans font-bold tracking-tight text-[#373D34]">
                  실시간 리퍼브 견적 & 수명 연장 리포트
                </h3>
              </div>

              {/* Selected Items Breakdown */}
              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-[#373D34]/70">선택된 수선 항목</div>
                {selectedRepairItems.length === 0 ? (
                  <div className="p-4 bg-white/60 rounded-2xl border border-dashed border-[#373D34]/20 text-center space-y-1">
                    <p className="text-sm font-medium text-[#373D34]/65">수선 항목을 선택해 주세요</p>
                    <p className="text-[11px] text-[#373D34]/50">
                      좌측 진단 카드에서 필요한 케어를 체크하면 예상 비용이 자동 합산됩니다.
                    </p>
                  </div>
                ) : (
                  <ul className="p-4 bg-white/85 rounded-2xl border border-[#373D34]/10 space-y-2 text-xs">
                    {selectedRepairItems.map((item) => (
                      <li key={item.id} className="flex items-center justify-between gap-2 text-[#373D34]/85">
                        <span className="font-medium">· {item.solution}</span>
                        <span className="font-serif font-semibold text-[#373D34] tabular-nums shrink-0">
                          {item.price.toLocaleString()}원
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Total Repair Cost */}
              <div className="flex items-baseline justify-between pt-2 border-t border-[#373D34]/10">
                <span className="text-sm font-semibold text-[#373D34]/80">예상 수선 비용</span>
                {selectedRepairItems.length === 0 ? (
                  <span className="text-sm font-medium text-[#373D34]/50">수선 항목을 선택해 주세요</span>
                ) : (
                  <span className="text-3xl font-serif font-bold text-[#373D34] tabular-nums">
                    {totalRefurbishPrice.toLocaleString()}원
                  </span>
                )}
              </div>

              {/* Ethical Circular Impact Message */}
              <div className="p-4 bg-[#758870]/10 rounded-2xl border border-[#758870]/25 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#5B6D56]">
                  <Leaf className="w-4 h-4 text-[#758870]" />
                  <span>순환형 디자인(Circular Design) 기대 효과</span>
                </div>
                <p className="text-xs text-[#373D34]/85 leading-relaxed">
                  새 텀블러 생산 대비 <strong className="font-semibold text-[#5B6D56]">약 85%의 자원을 아끼고</strong>,
                  텀블러의 수명을 <strong className="font-semibold text-[#5B6D56]">평균 +3년 연장</strong>할 수 있습니다.
                </p>
              </div>

              {/* Refurbish Application CTA Button */}
              <button
                onClick={handleOpenRefurbishModal}
                disabled={selectedRepairItems.length === 0}
                className="w-full py-4 bg-[#758870] hover:bg-[#5B6D56] disabled:bg-[#373D34]/20 disabled:text-[#373D34]/45 disabled:cursor-not-allowed text-white text-sm sm:text-base font-bold rounded-2xl shadow-md hover:shadow-lg disabled:shadow-none transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Wrench className="w-4 h-4" />
                <span>수선 및 리퍼브 신청하기</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 4.8: REVIEWS & ARCHIVE CAROUSEL ================= */}
      <section id="reviews" className="relative py-24 bg-[#EFE9DC]/65 border-b border-[#373D34]/10 overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
          <MinimalLeafSvg
            variant="teardrop"
            className="absolute top-12 -right-9 sm:-right-6 xl:right-5 w-[122px] h-[122px] sm:w-[164px] sm:h-[164px] lg:w-[196px] lg:h-[196px] text-[#A39278] opacity-[0.11] rotate-[20deg]"
          />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          {/* Header with Right-Top Circular Controls */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 break-keep">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-px bg-[#758870]/25 shrink-0" />
                <span className="text-xs font-bold text-[#758870] tracking-widest uppercase">
                  Reviews & Archive · Slow Habit Stories
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-sans font-bold tracking-tight text-[#373D34]">
                함께 이어가는 일상의 기록
              </h2>
              <p className="text-sm sm:text-base text-[#373D34]/80 leading-relaxed font-light">
                새 텀블러와 함께 시작한 작은 습관부터, 리퍼브 공방을 통해 다시 숨을 불어넣은<br />
                오래된 텀블러의 이야기까지.
              </p>
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center gap-2.5 self-start md:self-end shrink-0">
              <span className="text-[11px] text-[#373D34]/50 mr-1.5 hidden sm:inline">
                좌우 드래그 또는 화살표로 넘겨보세요
              </span>
              <button
                type="button"
                onClick={() => handleScrollCarousel('prev')}
                aria-label="이전 기록 보기"
                className="w-10 h-10 rounded-full border border-[#373D34]/20 bg-white/85 hover:bg-[#758870] hover:border-[#758870] hover:text-white text-[#373D34] flex items-center justify-center shadow-xs transition-all duration-200 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => handleScrollCarousel('next')}
                aria-label="다음 기록 보기"
                className="w-10 h-10 rounded-full border border-[#373D34]/20 bg-white/85 hover:bg-[#758870] hover:border-[#758870] hover:text-white text-[#373D34] flex items-center justify-center shadow-xs transition-all duration-200 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Horizontal Scroll & Drag-to-Scroll Container */}
          <div
            ref={carouselRef}
            onMouseDown={handleCarouselMouseDown}
            onMouseMove={handleCarouselMouseMove}
            onMouseUp={handleCarouselDragEnd}
            onMouseLeave={handleCarouselDragEnd}
            className={`flex gap-6 overflow-x-auto scrollbar-hide pb-4 select-none ${
              isDraggingCarousel ? 'cursor-grabbing' : 'scroll-smooth snap-x snap-mandatory cursor-grab'
            }`}
          >
            {REVIEWS.map((review) => {
              const isRefurb = review.badgeType === 'refurb';
              const dotColor =
                review.badgeType === 'sage'
                  ? '#5E6D58'
                  : review.badgeType === 'oat'
                  ? '#D7C5A7'
                  : review.badgeType === 'earth'
                  ? '#7A624E'
                  : '#758870';

              return (
                <article
                  key={review.id}
                  className="min-w-[300px] sm:min-w-[360px] max-w-[360px] snap-start flex-shrink-0 bg-[#F6F1E7] p-7 rounded-3xl border border-[#373D34]/12 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between gap-6 break-keep"
                >
                  <div className="space-y-4">
                    {/* Top Badge */}
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold ${
                          isRefurb
                            ? 'bg-[#758870]/15 text-[#5B6D56] border border-[#758870]/25'
                            : 'bg-white/90 text-[#373D34]/85 border border-[#373D34]/12'
                        }`}
                      >
                        {isRefurb ? (
                          <RefreshCw className="w-3 h-3 text-[#758870]" />
                        ) : (
                          <span
                            className="w-2.5 h-2.5 rounded-full border border-black/10"
                            style={{ backgroundColor: dotColor }}
                          />
                        )}
                        <span>{review.badge}</span>
                      </span>
                      <Quote className="w-4 h-4 text-[#758870]/40 shrink-0" />
                    </div>

                    {/* Review Body */}
                    <p className="text-sm text-[#373D34]/85 leading-relaxed font-normal">
                      “{review.quote}”
                    </p>
                  </div>

                  {/* Author & Date Footer */}
                  <div className="pt-4 border-t border-[#373D34]/10 flex items-center justify-between text-xs text-[#373D34]/60">
                    <span className="font-semibold text-[#373D34]/85">{review.author}</span>
                    <span className="tabular-nums">{review.date}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= SECTION 4.9: LOCATION & DIRECTIONS ================= */}
      <section id="location" className="relative py-24 bg-[#F6F1E7] border-b border-[#373D34]/10 break-keep">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
          <MinimalLeafSvg
            variant="olive"
            className="absolute top-14 -left-10 sm:-left-6 xl:left-4 w-[122px] h-[122px] sm:w-[166px] sm:h-[166px] lg:w-[198px] lg:h-[198px] text-[#758870] opacity-[0.10] -rotate-[18deg]"
          />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-6 space-y-10">
          <div className="text-center space-y-3">
            <div className="w-10 h-px bg-[#758870]/25 mx-auto mb-1" />
            <span className="block text-xs font-bold text-[#758870] tracking-widest uppercase">
              Location & Directions
            </span>
            <h2 className="text-3xl md:text-4xl font-sans font-bold tracking-tight text-[#373D34]">
              찾아오시는 길 안내
            </h2>
            <p className="text-sm text-[#373D34]/80 max-w-xl mx-auto leading-relaxed font-light">
              텀블러 실물 확인부터 오래된 텀블러의 수선 접수까지,<br />
              차분한 오프라인 공간에서 만나보세요.
            </p>
          </div>

          {/* Responsive Google Maps Embed Container */}
          <div className="w-full max-w-full h-[360px] rounded-2xl overflow-hidden border border-[#373D34]/12 shadow-sm bg-[#EFE9DC]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m5!3m3!1m2!1s0x357b416a0830a03d%3A0x1863da940bb7e82a!2z7ZWc7Iug64yA7ZWZ6rWQIOyEseu5iO2VmeyCrA!5e0!3m2!1sko!2skr!4v1795500072947!5m2!1sko!2skr"
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="SLOWAVE 찾아오시는 길 지도"
              className="w-full h-full block"
            />
          </div>

          {/* Clean Plain-Text Info Rows (No Card Boxes) */}
          <div className="pt-4 border-t border-[#758870]/15 space-y-1.5 text-xs sm:text-sm leading-snug text-[#373D34] break-keep">
            <div className="grid grid-cols-[64px_1fr] sm:grid-cols-[72px_1fr] items-baseline gap-x-1.5">
              <span className="font-semibold text-[#5B6D56] whitespace-nowrap">주소 :</span>
              <span className="text-[#373D34]/90">경기도 오산시 한신대길 137 성빈학사</span>
            </div>

            <div className="grid grid-cols-[64px_1fr] sm:grid-cols-[72px_1fr] items-baseline gap-x-1.5">
              <span className="font-semibold text-[#5B6D56] whitespace-nowrap">대중교통 :</span>
              <span className="text-[#373D34]/90">병점역에서 1550-1번 또는 1550-2번 버스 이용</span>
            </div>

            <div className="grid grid-cols-[64px_1fr] sm:grid-cols-[72px_1fr] items-baseline gap-x-1.5">
              <span className="font-semibold text-[#5B6D56] whitespace-nowrap">운영시간 :</span>
              <span className="text-[#373D34]/90">평일 10:00 – 18:00 (주말 및 공휴일 휴무)</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 5: ORDER & PURCHASE SIMULATION ================= */}
      <section id="shop" className="relative py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
          <MinimalLeafSvg
            variant="sprig"
            className="absolute bottom-14 -right-9 sm:-right-6 xl:right-5 w-[124px] h-[124px] sm:w-[168px] sm:h-[168px] lg:w-[202px] lg:h-[202px] text-[#758870] opacity-[0.11] rotate-[16deg]"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <div className="text-center space-y-3 mb-12 break-keep">
            <div className="w-10 h-px bg-[#758870]/25 mx-auto mb-1" />
            <span className="block text-xs font-bold text-[#758870] tracking-widest uppercase">
              Order & Commitment
            </span>
            <h2 className="text-3xl md:text-4xl font-sans font-bold tracking-tight text-[#373D34]">
              오래가는 좋은 습관의 시작
            </h2>
            <p className="text-sm text-[#373D34]/80">
              하나를 소중히 관리하며 평생 쓰는 정직한 실천, SLOWAVE 데일리 텀블러와 함께하세요.
            </p>
          </div>

          {/* Order Form Card */}
          <div className="bg-white p-8 sm:p-10 rounded-3xl border border-[#373D34]/10 shadow-lg space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center pb-8 border-b border-[#373D34]/10">
              {/* Mini Tumbler Preview */}
              <div className="flex items-center gap-6">
                <div className="w-24 h-32 bg-[#F6F1E7] rounded-2xl overflow-hidden flex items-center justify-center border border-[#373D34]/10 shadow-2xs">
                  <img
                    src={COLORS[selectedColor].image}
                    alt={COLORS[selectedColor].name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <span className="text-xs text-[#758870] font-semibold uppercase tracking-wider">
                    SLOWAVE Daily
                  </span>
                  <h3 className="text-xl font-bold font-serif text-[#373D34]">데일리 텀블러 500mL</h3>
                  <p className="text-xs text-[#373D34]/60 mt-1">STS 304 / 이중벽 진공 보온·보냉</p>
                  <div className="text-lg font-bold text-[#373D34] mt-2 font-serif">
                    {unitPrice.toLocaleString()}원
                  </div>
                </div>
              </div>

              {/* Color Option Selector */}
              <div className="space-y-3">
                <label className="block text-xs font-semibold text-[#373D34]">컬러 선택</label>
                <div className="grid grid-cols-3 gap-2">
                  {(Object.keys(COLORS) as ColorKey[]).map((key) => {
                    const c = COLORS[key];
                    const isActive = selectedColor === key;
                    return (
                      <button
                        key={key}
                        onClick={() => handleColorChange(key)}
                        className={`p-2.5 rounded-xl flex flex-col items-center gap-1.5 transition-all ${
                          isActive
                            ? 'border-2 border-[#758870] bg-[#758870]/10'
                            : 'border border-[#373D34]/15 hover:bg-[#373D34]/5'
                        }`}
                      >
                        <span
                          className="w-5 h-5 rounded-full border border-white"
                          style={{ backgroundColor: c.hex }}
                        />
                        <span className="text-xs font-medium text-[#373D34]">{c.shortName}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Quantity & Pricing Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-[#373D34]">
                  수량 선택 (과도한 대량 구매 지양)
                </label>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setOrderQty(Math.max(1, orderQty - 1))}
                    className="w-10 h-10 rounded-full border border-[#373D34]/20 flex items-center justify-center text-[#373D34] hover:bg-[#373D34]/5 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-xl font-bold font-serif text-[#373D34] w-8 text-center tabular-nums">
                    {orderQty}
                  </span>
                  <button
                    onClick={() => setOrderQty(Math.min(10, orderQty + 1))}
                    className="w-10 h-10 rounded-full border border-[#373D34]/20 flex items-center justify-center text-[#373D34] hover:bg-[#373D34]/5 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                  <span className="text-xs text-[#373D34]/50 ml-2">* 선물용 및 가족용 1인 1개 권장</span>
                </div>
              </div>

              <div className="space-y-1.5 text-right">
                <div className="text-xs text-[#373D34]/60">
                  배송비: <span className="text-[#758870] font-semibold">0원 (전 품목 친환경 종이 완충 무료 배송)</span>
                </div>
                <div className="text-sm text-[#373D34]/80">총 결제 예정 금액:</div>
                <div className="text-3xl font-serif font-bold text-[#373D34]">
                  <span className="tabular-nums">{totalPrice.toLocaleString()}</span>원
                </div>
              </div>
            </div>

            {/* Saved Custom Engraving Summary Banner inside Order Section */}
            {isEngravingAppliedToOrder && (
              <div className="p-4 sm:p-5 rounded-2xl bg-[#F6F1E7] border border-[#758870]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 font-bold text-[#5B6D56]">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>나만의 커스텀 레이저 각인 반영됨 (무료 맞춤 제작)</span>
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-[#373D34]/80">
                    <span>
                      문구: <strong className="text-[#373D34]">{engravingText.trim() || '없음'}</strong> ({fontStyleLabel})
                    </span>
                    <span>
                      심볼:{' '}
                      <strong className="text-[#373D34]">
                        {selectedSymbolNames.length > 0 ? selectedSymbolNames.join(', ') : '없음'}
                      </strong>
                    </span>
                    {patinaPattern !== 'none' && (
                      <span>
                        패턴: <strong className="text-[#373D34]">{patinaLabel}</strong>
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href="#craft"
                    className="px-3 py-1.5 rounded-full border border-[#373D34]/20 bg-white hover:bg-[#FAF7F2] text-[#373D34] font-medium transition-colors"
                  >
                    스튜디오 수정
                  </a>
                  <button
                    type="button"
                    onClick={() => setIsCustomSavedForOrder(false)}
                    className="px-3 py-1.5 rounded-full border border-[#373D34]/15 text-[#373D34]/65 hover:text-[#373D34] transition-colors cursor-pointer"
                  >
                    각인 해제
                  </button>
                </div>
              </div>
            )}

            {/* Order Action Button */}
            <div className="pt-4">
              <button
                onClick={handleOpenConfirm}
                className="w-full py-4 bg-[#758870] hover:bg-[#5B6D56] text-white text-base font-bold rounded-2xl shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>주문 진행하기</span>
                <span className="text-white/70 text-sm font-normal hidden sm:inline">| 지속가능한 습관 시작</span>
                <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="py-12 border-t border-[#373D34]/10 bg-[#F6F1E7] text-[#373D34]/70 text-xs">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <div className="font-serif font-bold text-[#373D34] text-base">SLOWAVE (슬로웨이브)</div>
            <p>“오늘의 작은 선택, 내일의 더 나은 일상” · 가상 친환경 라이프스타일 프로젝트</p>
            <p className="text-[11px] text-[#373D34]/50">
              AI & 아트코딩과 윤리 과제 산출물 · 텀블러 수명 연장 지능형 가이드
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <button
              onClick={() => setIsExportModalOpen(true)}
              className="hover:text-[#758870] transition-colors underline underline-offset-2 flex items-center gap-1"
            >
              <Download className="w-3.5 h-3.5" />
              <span>과제용 단일 HTML 다운로드</span>
            </button>
            <a href="#hero" className="hover:text-[#373D34] transition-colors">
              맨 위로 이동
            </a>
            <a href="#concept" className="hover:text-[#373D34] transition-colors">
              기술 스펙
            </a>
            <a href="#sustainability" className="hover:text-[#373D34] transition-colors">
              습관 계산기
            </a>
            <a href="#shop" className="hover:text-[#373D34] transition-colors">
              주문하기
            </a>
          </div>
        </div>
      </footer>

      {/* ================= 1단계: 주문 확인 모달 (Confirmation Modal) ================= */}
      {isConfirmModalOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) handleCancelConfirm();
          }}
          className="fixed inset-0 z-50 bg-stone-900/40 backdrop-blur-sm flex items-center justify-center p-4 transition-opacity animate-in fade-in duration-200"
        >
          <div className="bg-[#F6F1E7] max-w-md w-full rounded-3xl p-7 sm:p-8 border border-[#373D34]/15 shadow-2xl space-y-6 break-keep relative animate-in fade-in zoom-in-95 duration-200">
            {/* Close Button */}
            <button
              onClick={handleCancelConfirm}
              aria-label="닫기"
              className="absolute top-6 right-6 text-[#373D34]/40 hover:text-[#373D34] text-lg font-bold transition-colors w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#373D34]/5"
            >
              ✕
            </button>

            {/* Modal Header */}
            <div className="text-center space-y-1.5 pt-1">
              <span className="inline-block px-3 py-1 bg-[#758870]/15 text-[#758870] text-xs font-semibold rounded-full mb-1">
                주문 확인 (1단계 / 2단계)
              </span>
              <h3 className="text-2xl font-serif font-bold text-[#373D34]">
                주문을 계속 진행하시겠습니까?
              </h3>
              <p className="text-xs text-[#373D34]/70">
                선택하신 옵션과 주문 내역을 확인해 주세요.
              </p>
            </div>

            {/* Order Summary Card */}
            <div className="p-4 sm:p-5 bg-white/85 rounded-2xl border border-[#373D34]/10 space-y-3.5">
              {/* Product preview */}
              <div className="flex items-center gap-3.5 pb-3 border-b border-[#373D34]/10">
                <div className="w-14 h-18 rounded-xl overflow-hidden bg-[#FAF7F2] border border-[#373D34]/10 flex-shrink-0 shadow-inner">
                  <img
                    src={COLORS[selectedColor].image}
                    alt={COLORS[selectedColor].shortName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-0.5">
                  <div className="text-xs font-bold text-[#373D34]">SLOWAVE Daily Tumbler (500mL)</div>
                  <div className="text-[11px] text-[#373D34]/60">STS 304 이중벽 진공 단열 보온·보냉</div>
                  <div className="text-xs font-serif font-semibold text-[#758870] pt-0.5">
                    단품 29,000원
                  </div>
                </div>
              </div>

              {/* Options Breakdown */}
              <div className="space-y-2 text-xs text-[#373D34]/80">
                <div className="flex items-center justify-between">
                  <span className="text-[#373D34]/60">선택 색상</span>
                  <div className="flex items-center gap-1.5 font-semibold text-[#373D34]">
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-black/10 inline-block"
                      style={{ backgroundColor: COLORS[selectedColor].hex }}
                    />
                    <span>{COLORS[selectedColor].shortName}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[#373D34]/60">주문 수량</span>
                  <span className="font-semibold text-[#373D34]">{orderQty}개</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[#373D34]/60">배송 방법</span>
                  <span className="text-[#758870] font-semibold">친환경 무료 배송 (0원)</span>
                </div>

                {isEngravingAppliedToOrder && (
                  <div className="p-2.5 rounded-xl bg-[#F6F1E7] border border-[#758870]/25 space-y-1 text-[11px]">
                    <div className="flex items-center justify-between font-bold text-[#5B6D56]">
                      <span>커스텀 레이저 각인</span>
                      <span>무료 맞춤 적용</span>
                    </div>
                    <div className="text-[#373D34]/80">
                      {engravingText.trim() ? `“${engravingText.trim()}” (${fontStyleLabel})` : '문구 없음'}
                      {selectedSymbolNames.length > 0 ? ` · 심볼: ${selectedSymbolNames.join(', ')}` : ''}
                      {patinaPattern !== 'none' ? ` · ${patinaLabel}` : ''}
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between pt-2.5 border-t border-[#373D34]/10 text-sm font-bold text-[#373D34]">
                  <span>최종 결제 예정 금액</span>
                  <span className="font-serif text-lg text-[#373D34]">
                    <span className="tabular-nums">{totalPrice.toLocaleString()}</span>원
                  </span>
                </div>
              </div>
            </div>

            {/* Ethical message banner */}
            <div className="p-3 bg-[#758870]/10 rounded-xl text-[11px] text-[#373D34]/80 flex items-start gap-2">
              <Leaf className="w-4 h-4 text-[#758870] flex-shrink-0 mt-0.5" />
              <span>
                SLOWAVE는 불필요한 과소비를 지양하며, 소중한 텀블러 하나를 오래 사용하는 지속 가능한 습관을 권장합니다.
              </span>
            </div>

            {/* Modal Buttons: 취소하고 돌아가기 / 확인 및 주문 완료 */}
            <div className="flex gap-2.5 pt-1">
              <button
                onClick={handleCancelConfirm}
                className="flex-1 py-3.5 px-3 bg-white hover:bg-[#FAF7F2] active:bg-[#F0EBE1] border border-[#373D34]/20 text-[#373D34] text-xs sm:text-sm font-semibold rounded-xl transition-colors cursor-pointer"
              >
                취소하고 돌아가기
              </button>
              <button
                onClick={handleProceedOrder}
                className="flex-1 py-3.5 px-3 bg-[#758870] hover:bg-[#5B6D56] active:bg-[#4C5B48] text-white text-xs sm:text-sm font-bold rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>확인 및 주문 완료</span>
                <Check className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= 2단계: 최종 주문 완료 모달 (Completion Modal) ================= */}
      {isSuccessModalOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) handleCloseSuccess();
          }}
          className="fixed inset-0 z-50 bg-stone-900/40 backdrop-blur-sm flex items-center justify-center p-4 transition-opacity animate-in fade-in duration-200"
        >
          <div className="bg-[#F6F1E7] max-w-md w-full rounded-3xl p-7 sm:p-8 border border-[#373D34]/15 shadow-2xl space-y-6 break-keep relative animate-in fade-in zoom-in-95 duration-200">
            {/* Close Button */}
            <button
              onClick={handleCloseSuccess}
              aria-label="닫기"
              className="absolute top-6 right-6 text-[#373D34]/40 hover:text-[#373D34] text-lg font-bold transition-colors w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#373D34]/5"
            >
              ✕
            </button>

            {/* Modal Header */}
            <div className="text-center space-y-2">
              <div className="w-14 h-14 bg-[#758870]/15 text-[#758870] rounded-full flex items-center justify-center mx-auto mb-1">
                <Check className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-[#373D34]">
                주문이 정상적으로 접수되었습니다
              </h3>
              <p className="text-xs text-[#758870] font-semibold">
                가상 쇼핑몰 주문 시뮬레이션 완료
              </p>
            </div>

            {/* Warm Brand Message */}
            <div className="p-4 bg-[#758870]/10 rounded-2xl border border-[#758870]/20 text-xs text-[#373D34]/85 leading-relaxed space-y-1">
              <p className="font-bold text-[#5B6D56]">
                “SLOWAVE와 함께 오래가는 습관을 시작해 주셔서 감사합니다.”
              </p>
              <p>
                일회용품 없는 지속 가능한 일상을 응원합니다. 하나의 텀블러와 함께 오래도록 편안하고 단정한 하루를 누려보세요.
              </p>
            </div>

            {/* Order Details Card */}
            <div className="p-5 bg-white/85 rounded-2xl border border-[#373D34]/10 space-y-2.5 text-xs text-[#373D34]/80">
              <div className="flex justify-between">
                <span className="text-[#373D34]/60">주문 번호</span>
                <span className="font-mono font-semibold text-[#373D34]">{orderNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#373D34]/60">선택 제품</span>
                <span className="font-semibold text-[#373D34]">SLOWAVE Daily Tumbler (500mL)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#373D34]/60">최종 색상</span>
                <span className="font-bold text-[#758870]">{COLORS[selectedColor].shortName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#373D34]/60">최종 수량</span>
                <span className="font-semibold text-[#373D34]">{orderQty}개</span>
              </div>
              {isEngravingAppliedToOrder && (
                <div className="flex justify-between gap-4">
                  <span className="text-[#373D34]/60 shrink-0">커스텀 각인</span>
                  <span className="font-semibold text-[#5B6D56] text-right">
                    {engravingText.trim() ? `“${engravingText.trim()}”` : '심볼/패턴 각인'}
                    {selectedSymbolNames.length > 0 ? ` (${selectedSymbolNames.join(', ')})` : ''}
                    {patinaPattern !== 'none' ? ` · ${patinaLabel}` : ''}
                  </span>
                </div>
              )}
              <div className="flex justify-between pt-2 border-t border-[#373D34]/10 text-sm font-bold text-[#373D34]">
                <span>최종 결제 금액</span>
                <span className="font-serif text-base text-[#373D34]">
                  <span className="tabular-nums">{totalPrice.toLocaleString()}</span>원
                </span>
              </div>
              <div className="pt-1 text-[11px] text-[#5B6D56]">
                📦 100% 무표백 크라프트 박스 & 종이 테이프로 안전하게 배송됩니다.
              </div>
            </div>

            {/* Close Button */}
            <button
              onClick={handleCloseSuccess}
              className="w-full py-3.5 bg-[#758870] hover:bg-[#5B6D56] text-white text-sm font-bold rounded-xl shadow transition-colors cursor-pointer"
            >
              확인 / 닫기
            </button>
          </div>
        </div>
      )}

      {/* ================= 리퍼브 신청 2단계 최종 확인 및 결제 모달 ================= */}
      {isRefurbishModalOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) handleCloseRefurbishModal();
          }}
          className="fixed inset-0 z-50 bg-stone-900/40 backdrop-blur-sm flex items-center justify-center p-4 transition-opacity animate-in fade-in duration-200"
        >
          <div className="bg-[#F6F1E7] max-w-md w-full rounded-3xl p-7 sm:p-8 border border-[#373D34]/15 shadow-2xl space-y-6 break-keep relative animate-in fade-in zoom-in-95 duration-200">
            {/* Close Button */}
            <button
              onClick={handleCloseRefurbishModal}
              aria-label="닫기"
              className="absolute top-6 right-6 text-[#373D34]/40 hover:text-[#373D34] text-lg font-bold transition-colors w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#373D34]/5 cursor-pointer"
            >
              ✕
            </button>

            {refurbishModalStep === 'confirm' ? (
              <div key="refurb-step-confirm" className="space-y-6 animate-in fade-in duration-200">
                {/* Step 1: Confirmation Header */}
                <div className="text-center space-y-2 pt-1">
                  <div className="w-12 h-12 bg-[#758870]/15 text-[#758870] rounded-full flex items-center justify-center mx-auto mb-1">
                    <Wrench className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-[#373D34]">
                    정말 이렇게 수선하시겠습니까?
                  </h3>
                  <p className="text-xs sm:text-sm text-[#373D34]/75 leading-relaxed">
                    새 제품을 구매하는 대신, 가지고 계신 텀블러에 새로운 숨을 불어넣는 현명한 순환의 선택입니다.
                  </p>
                </div>

                {/* Receipt Style Summary List */}
                <div className="p-5 bg-white/85 rounded-2xl border border-[#373D34]/12 shadow-2xs space-y-3 text-xs text-[#373D34]/85">
                  <div className="flex items-center justify-between pb-2 border-b border-dashed border-[#373D34]/15">
                    <span className="font-bold text-[#373D34] tracking-wide uppercase text-[11px]">
                      Refurbish Receipt
                    </span>
                    <span className="text-[11px] text-[#758870] font-semibold">
                      선택 {selectedRepairItems.length}건
                    </span>
                  </div>

                  <div className="space-y-2">
                    {selectedRepairItems.map((item) => (
                      <div key={item.id} className="flex items-start justify-between gap-3">
                        <div className="space-y-0.5">
                          <div className="font-semibold text-[#373D34]">· {item.solution}</div>
                          <div className="text-[11px] text-[#373D34]/55 pl-2">{item.symptom}</div>
                        </div>
                        <span className="font-serif font-semibold text-[#373D34] tabular-nums shrink-0">
                          {item.price.toLocaleString()}원
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-baseline justify-between pt-3 border-t border-dashed border-[#373D34]/20 text-sm font-bold text-[#373D34]">
                    <span>총 예상 수선 비용</span>
                    <span className="font-serif text-xl text-[#758870] tabular-nums">
                      {totalRefurbishPrice.toLocaleString()}원
                    </span>
                  </div>
                </div>

                {/* Circular Impact Banner */}
                <div className="p-3.5 bg-[#758870]/10 rounded-2xl border border-[#758870]/25 flex items-start gap-2.5 text-xs text-[#373D34]/85 leading-relaxed">
                  <Leaf className="w-4 h-4 text-[#758870] shrink-0 mt-0.5" />
                  <span>
                    이 수선을 통해 <strong className="font-semibold text-[#5B6D56]">약 85%의 자원이 절약</strong>되며,
                    텀블러의 수명이 <strong className="font-semibold text-[#5B6D56]">+3년 연장</strong>됩니다.
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={handleCloseRefurbishModal}
                    className="flex-1 py-3.5 px-3 bg-white hover:bg-[#FAF7F2] active:bg-[#F0EBE1] border border-[#373D34]/20 text-[#373D34] text-xs sm:text-sm font-semibold rounded-xl transition-colors cursor-pointer"
                  >
                    취소 (돌아가기)
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmRefurbishPayment}
                    className="flex-[1.35] py-3.5 px-3 bg-[#758870] hover:bg-[#5B6D56] active:bg-[#4C5B48] text-white text-xs sm:text-sm font-bold rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>네, 수선 및 결제 진행하기</span>
                    <Check className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </div>
            ) : (
              <div key="refurb-step-complete" className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
                {/* Step 2: Completion State */}
                <div className="text-center space-y-2.5 pt-1">
                  <div className="w-14 h-14 bg-[#758870]/15 text-[#758870] rounded-full flex items-center justify-center mx-auto mb-1">
                    <Check className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-[#373D34]">
                    리퍼브 접수 및 결제가 완료되었습니다
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5B6D56] font-medium leading-relaxed">
                    지정하신 주소로 수거 키트가 발송됩니다.
                  </p>
                </div>

                {/* Circular Philosophy Message */}
                <div className="p-4 bg-[#758870]/10 rounded-2xl border border-[#758870]/20 text-xs text-[#373D34]/85 leading-relaxed space-y-1">
                  <p className="font-bold text-[#5B6D56]">
                    “SLOWAVE의 순환 공방과 함께해 주셔서 감사합니다.”
                  </p>
                  <p>
                    이 수선을 통해 약 85%의 자원이 절약되며, 텀블러의 수명이 +3년 연장됩니다. 수거 키트가 도착하면 텀블러를 담아 편하게 보내주세요.
                  </p>
                </div>

                {/* Final Receipt Summary */}
                <div className="p-5 bg-white/85 rounded-2xl border border-[#373D34]/10 space-y-2.5 text-xs text-[#373D34]/80">
                  <div className="flex justify-between">
                    <span className="text-[#373D34]/60">접수 번호</span>
                    <span className="font-mono font-semibold text-[#373D34]">{refurbishNumber}</span>
                  </div>
                  <div className="space-y-1.5 pt-2 border-t border-dashed border-[#373D34]/15">
                    {selectedRepairItems.map((item) => (
                      <div key={item.id} className="flex justify-between text-[#373D34]">
                        <span>· {item.solution}</span>
                        <span className="font-serif font-semibold tabular-nums shrink-0 ml-2">
                          {item.price.toLocaleString()}원
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between pt-2.5 border-t border-[#373D34]/10 text-sm font-bold text-[#373D34]">
                    <span>최종 결제 금액</span>
                    <span className="font-serif text-base text-[#373D34] tabular-nums">
                      {totalRefurbishPrice.toLocaleString()}원
                    </span>
                  </div>
                  <div className="pt-1 text-[11px] text-[#5B6D56]">
                    📦 1~2영업일 내 친환경 크라프트 왕복 수거 키트가 발송됩니다.
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCloseRefurbishModal}
                  className="w-full py-3.5 bg-[#758870] hover:bg-[#5B6D56] text-white text-sm font-bold rounded-xl shadow transition-colors cursor-pointer"
                >
                  확인 / 닫기
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================= SINGLE HTML EXPORT & DOWNLOAD MODAL ================= */}
      {isExportModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#373D34]/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#F6F1E7] max-w-2xl w-full rounded-3xl p-8 border border-[#373D34]/15 shadow-2xl space-y-6 break-keep relative animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setIsExportModalOpen(false)}
              className="absolute top-6 right-6 text-[#373D34]/50 hover:text-[#373D34] text-xl font-bold"
            >
              ✕
            </button>

            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#758870]">
                <FileCode className="w-4 h-4" />
                <span>과제 제출용 단일 HTML 산출물</span>
              </div>
              <h3 className="text-2xl font-serif font-bold text-[#373D34]">
                번들러 없는 완전한 단일 HTML 파일
              </h3>
              <p className="text-xs text-[#373D34]/75">
                요청하신 대로 외부 번들러(Node, Vite 등) 설치 없이 웹 브라우저에서 바로 더블클릭하여 열 수 있는
                HTML + Tailwind CDN + Canvas 바닐라 JS 결합 파일입니다.
              </p>
            </div>

            <div className="bg-white/80 p-5 rounded-2xl border border-[#373D34]/10 space-y-3">
              <div className="text-xs font-semibold text-[#373D34]">포함된 핵심 구현 스펙:</div>
              <ul className="text-xs text-[#373D34]/80 space-y-1.5 list-disc list-inside">
                <li>3중 사인파 캔버스 유기적 파동 애니메이션 (마우스 반응 선형 보간 Lerp 0.05)</li>
                <li>인라인 SVG 텀블러 벡터 그래픽 및 실시간 컬러 바인딩 (0.45s 전환)</li>
                <li>정직한 습관 트래커 (주간 일수 × 52주 연간 절감 컵 환산)</li>
                <li>AI 케어 가이드 4종 아코디언 (연마제, 냄새, 패킹, 스케일링)</li>
                <li>수량 계산 및 따뜻한 윤리적 감사 모달</li>
              </ul>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={handleDownloadStandaloneHtml}
                className="flex-1 min-w-[200px] py-3.5 bg-[#758870] hover:bg-[#5B6D56] text-white text-sm font-bold rounded-xl shadow flex items-center justify-center gap-2 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>slowave_single_page.html 다운로드</span>
              </button>
              <a
                href={`${import.meta.env.BASE_URL}slowave-single-page.html`}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3.5 bg-white hover:bg-[#F6F1E7] border border-[#373D34]/20 text-[#373D34] text-sm font-semibold rounded-xl flex items-center gap-1.5 transition-colors"
              >
                <span>새 탭에서 바로 열기</span>
                <ExternalLink className="w-4 h-4 text-[#758870]" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

