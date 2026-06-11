import type { Event, RoomInfo, Option, ScheduleItem, Transportation, OptionScheduleItem }  from '@/features/events/model/eventDetail.type'

/**
 * 행사
 */
export const MOCK_EVENTS: Event[] = [
  {
    id: '1',
    name: '2025 제주 썸머 페스티벌',
    schedule: '1/1(목) ~ 1/3(토)',
    location: '제주도 신화월드',
    status: '준비중',
    participationStatus: 'accepted',
    isScheduleShared: true,   // 케이스3: 참여 + 일정 공유 후
  },
  {
    id: '2',
    name: '케이스1:참가미정+일정공유전:행사명이 최대 30자까지인데, 2줄까지만 보이고 말줄임',
    schedule: '1/1(목) ~ 1/3(토)',
    location: '제주신화월드',
    status: '준비중',
    participationStatus: 'pending',
    isScheduleShared: false,  // 케이스1: 참가 미정 + 일정 공유 전
  },
  {
    id: '5',
    name: '케이스2:불참+일정공유전:스프링 개발자 밋업',
    schedule: '1/1(목) ~ 1/3(토)',
    location: '서울 서초구',
    status: '진행중',
    participationStatus: 'declined',
    isScheduleShared: true,  // 케이스2: 불참 + 일정 공유 전
  },
  {
    id: '3',
    name: '푸꾸옥 3박 5일 힐링 패키지',
    schedule: '11/12(목) ~ 11/16(월)',
    location: '푸꾸옥 B호텔 로비',
    status: '종료',
    participationStatus: 'pending',
    isScheduleShared: false,
  },
  {
    id: '4',
    name: '마노르블랑 동백꽃 감귤체험 축제',
    schedule: '2/1(토) ~ 2/2(일)',
    location: '제주 마노르블랑',
    status: '취소',
    participationStatus: 'pending',
    isScheduleShared: false,
  },
]

/**
 * 객실   
 */
export const ROOM_INFORMATION: RoomInfo = {
  type:'스위트',
  num:'B-204',
  mate:['홍길순','고길동']
}

/**
 * 옵션일정
 */
export const MOCK_OPTIONS: Option[] = [
  {
    title:'A옵션세트명',
    option:'바다낚시',
    date:'01/01 (월)',
  },
  {
    title:'B옵션세트명',
    option:'',
    date:'01/08 (월)',
  },
]

/**
 * 단체복 사이즈
 */
export const UNIFORM_SIZE: Option[] = [
  {
  title:'단체복 명',
  option:'XL',
  date:'01/01 (월)',
  },
]

/**
 * 일정
 */

export const MOCK_SCHEDULE: ScheduleItem[] = [
  {
    id:'1',
    title:'버스 탑승',
    startTime:'07:50',
    endTime:'8:40',
    location:'OO 호텔 앞',
    optionNum: 3,
    type : 'move',
    peopleNum:780,
    checkInNum:350,
    adminNoti:'버스 탑승 주의사항 : 탑승시 이름에 체크해주세요',
    eventNoti:'버스이동하면서 점심 미리 주문 할 예정이니 메뉴 말씀해주세요',
    mapNoti:'길 안내 내용 최대 100자 까지 노출됩니다. 길 안내 내용 최대 100자 까지 노출됩니다. 버스로 이동 버스로 이동',
    isCancel:false,
  },
  {
    id:'2',
    title:'제주공항으로 집결',
    startTime:'08:50',
    endTime:'10:00',
    location:'제주 공항',
    optionNum: 2,
    type : 'move',
    peopleNum:780,
    checkInNum:350,
    adminNoti:'운영 스탭은 6시까지 제주공항 3층 하나투어 데스크에 미리 도착해 주세요. 웰컴백은 A팀 OOO님이 가져오실 예정입니다.',
    eventNoti:'제주공항 3층 하나투어 데스크로 와주세요. 체크인 후 웰컴백을 증정해 드립니다.',
    mapNoti:'길 안내 내용 최대 100자 까지 노출됩니다.',
    isCancel:true,
  },
  {
    id:'3',
    title:'점심식사',
    startTime:'09:00',
    endTime:'10:10',
    location:'본부별 자유 식사',
    optionNum: 2,
    type : 'meal',
    peopleNum:120,
    checkInNum:100,
    adminNoti:'',
    eventNoti:'점심식사 후 카페가실 분은 바로 옆 DAE CAFE로 가시면 됩니다. 영수증 보여주시면 10% 할인 가능합니다. ',
    mapNoti:'식당 : 눈오는 갈치, 카페 : DAE CAFE 네이버 검색',
    isCancel:false,
  },
  {
    id:'4',
    title:'자유 시간',
    startTime:'13:30',
    endTime:'15:00',
    location:'OO 호텔',
    optionNum: 2,
    type : 'etc',
    peopleNum:220,
    checkInNum:4,
    adminNoti:'운영 스탭은 6시까지 제주공항 3층 하나투어 데스크에 미리 도착해 주세요. 웰컴백은 A팀 OOO님이 가져오실 예정입니다.',
    eventNoti:'제주공항 3층 하나투어 데스크로 와주세요. 체크인 후 웰컴백을 증정해 드립니다.',
    mapNoti:'길 안내 내용 최대 100자 까지 노출됩니다.',
    isCancel:false,
  },
  {
    id:'5',
    title:'오설록 티 뮤지엄 방문',
    startTime:'15:30',
    endTime:'17:00',
    location:'오설록 티뮤지엄',
    optionNum: 2,
    type : 'tour',
    peopleNum:41,
    checkInNum:7,
    adminNoti:'',
    eventNoti:'제주공항 3층 하나투어 데스크로 와주세요. 체크인 후 웰컴백을 증정해 드립니다.',
    mapNoti:'길 안내 내용 최대 100자 까지 노출됩니다.',
    isCancel:false,
  },
  {
    id:'6',
    title:'저녁 식사',
    startTime:'18:30',
    endTime:'21:00',
    location:'한식당',
    optionNum: 2,
    type : 'meal',
    peopleNum:41,
    checkInNum:7,
    adminNoti:'한식당 예약 최소 3일전까지 하세요',
    eventNoti:'저녁 1인당 4만원 까지 가능 주류는 추가비용 있습니다.',
    mapNoti:'한식당 길안내 최대 100자 한식당 길안내 최대 100자  한식당 길안내 최대 100자 한식당 길안내 최대 100자 ',
    isCancel:false,
  },
  {
    id:'7',
    title:'저녁 식사',
    startTime:'18:30',
    endTime:'21:00',
    location:'일식당',
    optionNum: 2,
    type : 'meal',
    peopleNum:41,
    checkInNum:7,
    adminNoti:'일식당 예약 최소 3일전까지 하세요',
    eventNoti:'저녁 1인당 4만원 까지 가능 주류는 추가비용 있습니다.',
    mapNoti:'일식당 길안내 최대 100자 일식당 길안내 최대 100자  일식당 길안내 최대 100자 일식당 길안내 최대 100자 ',
    isCancel:true,
  },
  {
    id:'8',
    title:'숙소로 이동',
    startTime:'21:00',
    endTime:'21:05',
    location:'OO 호텔 로비',
    optionNum: 2,
    type : 'move',
    peopleNum:41,
    checkInNum:7,
    adminNoti:'',
    eventNoti:'제주공항 3층 하나투어 데스크로 와주세요. 체크인 후 웰컴백을 증정해 드립니다.',
    mapNoti:'길 안내 내용 최대 100자 까지 노출됩니다.',
    isCancel:false,
  }
]

/**
 * 일정
 */

export const MOCK_OPTIONSET: ScheduleItem[] = [
  {
    id:'1',
    title:'버스 탑승',
    startTime:'07:50',
    endTime:'8:40',
    location:'OO 호텔 앞',
    optionNum: 3,
    type : 'move',
    peopleNum:780,
    checkInNum:350,
    adminNoti:'버스 탑승 주의사항 : 탑승시 이름에 체크해주세요',
    eventNoti:'버스이동하면서 점심 미리 주문 할 예정이니 메뉴 말씀해주세요',
    mapNoti:'길 안내 내용 최대 100자 까지 노출됩니다. 길 안내 내용 최대 100자 까지 노출됩니다. 버스로 이동 버스로 이동',
    isCancel:false,
  },
  {
    id:'2',
    title:'제주공항으로 집결',
    startTime:'07:50',
    endTime:'10:00',
    location:'제주 공항',
    optionNum: 2,
    type : 'move',
    peopleNum:780,
    checkInNum:350,
    adminNoti:'운영 스탭은 6시까지 제주공항 3층 하나투어 데스크에 미리 도착해 주세요. 웰컴백은 A팀 OOO님이 가져오실 예정입니다.',
    eventNoti:'제주공항 3층 하나투어 데스크로 와주세요. 체크인 후 웰컴백을 증정해 드립니다.',
    mapNoti:'길 안내 내용 최대 100자 까지 노출됩니다.',
    isCancel:true,
  },
  {
    id:'2',
    title:'제주공항으로 집결',
    startTime:'07:50',
    endTime:'10:00',
    location:'제주 공항',
    optionNum: 2,
    type : 'move',
    peopleNum:780,
    checkInNum:350,
    adminNoti:'운영 스탭은 6시까지 제주공항 3층 하나투어 데스크에 미리 도착해 주세요. 웰컴백은 A팀 OOO님이 가져오실 예정입니다.',
    eventNoti:'제주공항 3층 하나투어 데스크로 와주세요. 체크인 후 웰컴백을 증정해 드립니다.',
    mapNoti:'길 안내 내용 최대 100자 까지 노출됩니다.',
    isCancel:false,
  },
]
/**
 * 교통수단
 */
export const TRANSPORTATION_INFO: Transportation = 
  {
    transportation:'대한항공',
    number:'KE467',
    departure:'ICN',
    destination:'CXR',
    depTime:'08:05',
    arrTime:'10:30'
  }