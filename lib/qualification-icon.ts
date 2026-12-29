// 등급과 교시를 합치지 않고, 화면에 표시할 그림만 공유한다.
// 구체적인 분야를 먼저 찾는다. 예를 들어 전기철도는 철도, 소방설비(전기)는 소방이다.
const icons: [RegExp, string][] = [
  // 여러 분야에 걸치는 이름은 핵심 단어로 구분한다.
  [/방사선|원자력/, "emoji/radioactive"],
  [/청소년/, "emoji/school"],
  [/웹디자인|웹개발|CSS/i, "css-badge"],

  // 학습 홈과 문제은행이 공유하는 아이콘
  [/정보처리|프로그래밍|컴퓨터시스템|PC정비|정보기기/, "icon0"],
  [/^전기(?!철도)/, "icon1"],
  [/지게차/, "icon2"],
  [/조리/, "icon3"],
  [/컴퓨터활용능력/, "icon4"],
  [/산업안전|건설안전|농작업안전|방재/, "icon5"],
  [/사회복지사/, "icon6"],

  // 공직 · 법률 · 사무
  // ERP는 세부 과목(인사·회계 등)보다 시험명을 우선한다.
  [/^ERP|인사|직업상담/i, "emoji/briefcase"],
  [/경찰공무원/, "emoji/police_car"],
  [/소방공무원/, "emoji/fire_engine"],
  [/계리직/, "emoji/postbox"],
  [/공무원|PSAT/, "emoji/classical_building"],
  [/경비지도|정보보안|인터넷보안/, "emoji/shield"],
  [/법조|변호사|변리사|노무사|법과정치/, "emoji/balance_scale"],
  [/관세사/, "emoji/customs"],
  [/주택관리|공인중개/, "emoji/house"],
  [/감정평가|손해평가|품질경영|비서/, "emoji/clipboard"],
  [/회계|세무|FAT|TAT/, "emoji/abacus"],
  [/사회조사|경제|경영지도/, "emoji/bar_chart"],
  [/상거래|유통관리|가맹거래/, "emoji/shopping_cart"],
  [/물류/, "emoji/delivery_truck"],
  [/포장|검량사/, "emoji/package"],
  [/관광|여행|컨벤션/, "emoji/luggage"],
  [/텔레마케팅/, "emoji/telephone_receiver"],
  [/상담|수어/, "emoji/speech_balloon"],
  [/심리|인간공학/, "emoji/brain"],
  [/의공|의료|산업보건|산업위생/, "emoji/stethoscope"],

  // 건설 · 교통
  [/굴착기|굴삭기|모터그레이더/, "excavator"],
  [/철도/, "emoji/train"],
  [/교통/, "emoji/vertical_traffic_light"],
  [/자동차|운전면허/, "emoji/automobile"],
  [/농기계|농업기계/, "emoji/tractor"],
  [/항공(?!무선)/, "emoji/airplane"],
  [/선박|선체|조선|항로표지/, "emoji/ship"],
  [/크레인|양화장치|건설기계/, "emoji/building_construction"],
  [/승강기/, "emoji/elevator"],
  [/실내건축|가구제작/, "emoji/couch_and_lamp"],
  [/목공|목재|임산가공/, "emoji/carpentry_saw"],
  [/제도|기계설계|치공구설계/, "emoji/triangular_ruler"],
  [/토목/, "emoji/bridge_at_night"],
  [/측량|지적|지리/, "emoji/world_map"],
  [/도시계획/, "emoji/cityscape"],
  [/건축|건설재료|콘크리트|방수|창호/, "emoji/brick"],

  // 통신 · 전자 · 미디어
  [/무선|통신|네트워크|인터넷정보|IoT|RFID/i, "emoji/satellite_antenna"],
  [/워드프로세서|사무자동화/, "emoji/keyboard"],
  [/인쇄|출판/, "emoji/printer"],
  [/리눅스/, "emoji/penguin"],
  [/반도체|임베디드|표면실장/, "microchip"],
  [/전자|지능형홈/, "emoji/electric_plug"],
  [/영사|영상|멀티미디어/, "emoji/film_projector"],
  [/사진/, "emoji/camera"],
  [/음향|소음진동/, "emoji/headphone"],
  [/무대조명/, "emoji/light_bulb"],
  [/피아노/, "emoji/musical_keyboard"],
  [/패션디자인/, "emoji/dress"],
  [/섬유디자인/, "emoji/yarn"],
  [/제품디자인|모델링/, "design-cube"],
  [/컴퓨터그래픽/, "graphic-cursor"],
  [/디자인|그래픽|컬러리스트/, "emoji/artist_palette"],

  // 안전 · 에너지 · 기계 · 재료
  [/소방|화재/, "emoji/fire_extinguisher"],
  [/위험물|화약|열처리|축로/, "emoji/fire"],
  [/^가스/, "emoji/oil_drum"],
  [/공조냉동/, "emoji/snowflake"],
  [/신재생/, "emoji/sun"],
  [/에너지관리/, "emoji/battery"],
  [/화학|화공|연구실/, "emoji/test_tube"],
  [/자기비파괴/, "emoji/magnet"],
  [/초음파비파괴/, "ultrasound"],
  [/침투비파괴/, "emoji/drop_of_blood"],
  [/누설비파괴/, "emoji/bubbles"],
  [/와전류비파괴/, "eddy-current"],
  [/비파괴|정밀측정|광학/, "emoji/magnifying_glass_tilted_left"],
  [/정비|설비보전|배관|공유압/, "emoji/wrench"],
  [/기계|자동화|컴퓨터응용|연삭/, "emoji/gear"],
  [/금형|주조|원형|판금|용접/, "emoji/hammer_and_wrench"],
  [/금속도장|광고도장|염색/, "emoji/paintbrush"],
  [/귀금속|보석/, "emoji/gem_stone"],
  [/금속|제강|제선|압연|표면처리/, "emoji/factory"],
  [/지질|석공예/, "emoji/hammer_and_pick"],
  [/도자기/, "emoji/amphora"],

  // 환경 · 농림 · 수산 · 식품
  [/조경/, "emoji/deciduous_tree"],
  [/산림|임업/, "emoji/evergreen_tree"],
  [/원예|화훼/, "emoji/bouquet"],
  [/식물|종자|버섯|토양|자연생태|^환경/, "emoji/seedling"],
  [/농산물|유기농업/, "emoji/sheaf_of_rice"],
  [/축산/, "emoji/cow_face"],
  [/^수산|어업|어로/, "emoji/fish"],
  [/해양/, "emoji/water_wave"],
  [/잠수/, "emoji/diving_mask"],
  [/수질|정수시설/, "emoji/droplet"],
  [/기상|대기환경|온실가스/, "emoji/sun_behind_cloud"],
  [/폐기물/, "emoji/recycling_symbol"],
  [/식품/, "emoji/leafy_green"],
  [/식육/, "emoji/cut_of_meat"],
  [/제빵/, "emoji/bread"],
  [/제과/, "emoji/cupcake"],
  [/바리스타/, "emoji/hot_beverage"],
  [/조주/, "emoji/cocktail_glass"],

  // 미용 · 생활 · 학과
  [/미용사\(피부\)/, "emoji/lotion_bottle"],
  [/미용사\(네일\)/, "emoji/nail_polish"],
  [/미용/, "emoji/scissors"],
  [/^이용/, "emoji/barber_pole"],
  [/세탁/, "emoji/soap"],
  [/남성복|여성복|한복|의류|패션/, "emoji/sewing_needle"],
  [/신발/, "emoji/running_shoe"],
  [/스포츠/, "emoji/basketball"],
  [/한국사|세계사|국사|동아시아사|근ᆞ현대사/, "emoji/scroll"],
  [/생물|생명과학/, "emoji/microscope"],
  [/물리/, "emoji/atom_symbol"],
  [/지구과학/, "emoji/globe_showing_asia-australia"],
  [/국어영역|윤리/, "emoji/open_book"],
];

export const defaultQualificationIcon = "/learn/emoji/graduation_cap.svg";

export function qualificationIcon(name: string) {
  const title = name.normalize("NFKC").replace(/\s+/g, "");
  const match = icons.find(([pattern]) => pattern.test(title));
  return match ? `/learn/${match[1]}.svg` : defaultQualificationIcon;
}
