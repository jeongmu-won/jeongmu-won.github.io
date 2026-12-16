/* =====================================================================
   포트폴리오 내용 파일 (content.js)

   사이트에 보이는 글, 사진, 영상은 전부 이 파일에서 바꿉니다.
   index.html(틀)은 건드리지 않아도 돼요.

   고칠 때 지킬 것
   - 작은따옴표 '...' 안의 글자만 바꾸세요.
     글 안에 작은따옴표를 쓰려면 \' 처럼 앞에 \ 를 붙이세요.
   - 항목과 항목 사이의 쉼표(,)를 지우지 마세요.
   - ko는 한국어, en은 영어 화면에 보이는 글이에요.
   - [대괄호]로 감싼 글은 화면에서 주황색으로 표시돼요. 아직 채울 곳 표시용이에요.
   - 사진은 images 폴더, 영상은 videos 폴더에 올리고 파일 이름을 적으면 돼요.
   - show: false 를 붙이면 그 항목은 화면에서 숨겨져요. true로 바꾸면 다시 보여요.
   - 저장했는데 화면이 하얗게 나오면 쉼표나 따옴표가 빠진 거예요.
   ===================================================================== */

window.SITE = {

  /* ---------------- 프로필 (홈 왼쪽 카드) ---------------- */
  profile: {
    name:   { ko: '원정무', en: 'Jeongmu Won' },
    role:   { ko: '석박사통합과정', en: 'Integrated M.S.–Ph.D. Student' },
    school: { ko: '서울과학기술대학교', en: 'Seoul National University of Science and Technology' },
    dept:   { ko: '미래에너지융합학과', en: 'Dept. of Future Energy Convergence' },
    lab:    { ko: 'CFCL 연구실', en: 'Carbon-free Combustion Lab (CFCL)' },
    photo: 'images/profile.jpg',
    email: 'jmwon@seoultech.ac.kr',
    labSite: 'https://comb.seoultech.ac.kr',
    saveContact: false,                          // true로 바꾸면 '연락처 저장(vcf)' 버튼이 다시 생겨요
    links: {                                     // 주소를 넣으면 버튼이 켜져요
      scholar: '',                               // 예: 'https://scholar.google.com/citations?user=...'
      orcid: ''                                  // 예: 'https://orcid.org/0000-0000-0000-0000'
    }
  },

  /* ---------------- 학력 ---------------- */
  education: [
    { school: { ko: '서울과학기술대학교', en: 'Seoul National University of Science and Technology' },
      degree: { ko: '미래에너지융합학과 석박사통합과정', en: 'Integrated M.S.–Ph.D., Future Energy Convergence' },
      period: { ko: '2025.03 – 현재', en: 'Mar 2025 – Present' } },
    { school: { ko: '서울과학기술대학교', en: 'Seoul National University of Science and Technology' },
      degree: { ko: '기계자동차공학과 학사', en: 'B.S., Mechanical and Automotive Engineering' },
      period: { ko: '2018.03 – 2025.02', en: 'Mar 2018 – Feb 2025' } }
  ],

  /* ---------------- 연구 성과 (홈의 논문 · 특허 · 학회 발표 탭) ----------------
     홈을 열면 논문 탭이 먼저 열려요. 최신이 위로 오게 적어 주세요.
     논문 예시:
       { title: '논문 제목', authors: 'J. Won, ..., M. Lee', venue: '저널 이름, 2027', link: 'https://doi.org/...' },
     특허 예시:
       { title: { ko: '특허 이름', en: 'Patent title' }, venue: { ko: '출원번호 10-2027-..., 2027.03', en: 'KR application 10-2027-..., Mar 2027' } },
  */
  achievements: {
    first: 'papers',            // 처음 열릴 탭: 'papers'(논문), 'patents'(특허), 'talks'(학회 발표)
    papers: [],
    patents: [],
    talks: [
      { title: { ko: '방전 조건에 따른 암모니아-공기 예혼합 화염의 점화 거동에 대한 실험적 연구',
                 en: 'Experimental study on the ignition behavior of ammonia–air premixed flames under varying discharge conditions' },
        venue: { ko: '한국연소학회 추계 학술대회, 2026.11, 구두 발표', en: 'KOSCO Fall Conference, Nov 2026, oral' } },
      { title: { ko: '잔류 암모니아 농도에 따른 스월 화염의 NOx 배출 특성',
                 en: 'NOx emission characteristics of swirl flames with varying residual ammonia' },
        venue: { ko: '한국연소학회 춘계 학술대회, 2026.05, 구두 발표', en: 'KOSCO Spring Conference, May 2026, oral' } }
    ],
    empty: {   // 비어 있는 탭에 보이는 문구
      papers:  { ko: '게재되면 이곳에 추가됩니다.', en: 'Papers will be listed here once published.' },
      patents: { ko: '출원되면 이곳에 추가됩니다.', en: 'Patents will be listed here once filed.' }
    }
  },

  /* ---------------- 연구 ----------------
     순서대로 연구 페이지 버튼과 홈의 '대표 연구'에 나와요.
       card  : 홈 '대표 연구' 카드에 보이는 이름
       tab   : 연구 페이지 위쪽 버튼 이름 (짧게)
       title : 연구 페이지 제목

     rows (한 줄씩 위에서 아래로)
     - 한 줄은 왼쪽(left)과 오른쪽(right) 두 칸이에요. 휴대폰에서는 왼쪽 → 오른쪽 순서로 아래로 쌓여요.
     - split: 왼쪽 칸이 차지하는 비율 (0.4 = 40%). 안 적으면 0.45예요.
     - 칸 안에 넣을 수 있는 것 (위에서 아래로 쌓여요)
         { bullets: { ko: [...], en: [...] } }     블릿 목록
         { lines:   { ko: [...], en: [...] } }     블릿 없이 줄만 나눈 글
         { heading: { ko: '...', en: '...' } }     작은 제목
         { img: 'images/파일.jpg', ratio: 가로/세로, alt: { ko, en } }      사진
         { video: 'videos/파일.mp4', poster: 'images/첫화면.jpg', ratio, alt }  영상
         { pair: [ 왼쪽 것, 오른쪽 것 ], split: 0.4 }   칸 안에서 다시 둘로 나란히
       사진·영상에 width: 0.6 을 붙이면 칸 너비의 60%만 차지해요.
     - alt는 화면에는 안 보이고, 검색과 음성 읽기에 쓰이는 사진 설명이에요.
  */
  research: [
    {
      id: 'coaxial',
      thumb: 'images/thumb-coaxial.jpg',
      card:  { ko: '암모니아 동축 버너', en: 'Ammonia coaxial burner' },
      tab:   { ko: '암모니아 동축 버너', en: 'Ammonia coaxial burner' },
      title: { ko: 'Applicable as a pilot flame for other fuels', en: 'Applicable as a pilot flame for other fuels' },
      rows: [
        { split: 0.42,
          left:  [ { video: 'videos/coax-propane.mp4', poster: 'images/coax-propane-poster.jpg', ratio: 3 / 2,
                     alt: { ko: '암모니아 파일럿 화염으로 프로판 점화', en: 'Ammonia pilot flame igniting propane' } } ],
          right: [ { bullets: {
                     ko: ['삼중관 동축 접선 버너 설계와 시제품 제작',
                          '상온·상압 암모니아 화염으로 다른 연료 점화',
                          '암모니아 파일럿으로 메인 화염 안정화 범위 증가',
                          '주연료 및 공기 유량·압력 변동 대응 가능'],
                     en: ['Designed and prototyped a triple-tube coaxial tangential burner',
                          'A room-temperature, atmospheric-pressure ammonia flame ignites other fuels',
                          'The ammonia pilot widens the stable range of the main flame',
                          'Copes with swings in main-fuel and air flow and pressure'] } } ] },
        { left: [ { img: 'images/coax-sequence.png', ratio: 862 / 306, width: 0.67,
                    alt: { ko: '점화 순서: 공기, 점화기, 암모니아, 프로판', en: 'Ignition sequence: air, igniter, ammonia, propane' } } ] },
        { split: 0.42,
          left:  [ { video: 'videos/coax-nh3.mp4', poster: 'images/coax-nh3-poster.jpg', ratio: 3 / 2,
                     alt: { ko: '암모니아 파일럿 화염으로 메인 암모니아 점화', en: 'Ammonia pilot flame igniting the main ammonia flame' } } ],
          right: [ { lines: {
                     ko: ['보조 연료 및 추가 에너지 없이', '암모니아 셀프 파일럿 구조로', '메인 암모니아 점화 및 유지'],
                     en: ['With no auxiliary fuel or extra energy,', 'a self-piloting ammonia design', 'ignites and holds the main ammonia flame'] } } ] }
      ]
    },

    {
      id: 'pilot',
      thumb: 'images/thumb-pilot.jpg',
      card:  { ko: '암모니아 파일럿 버너', en: 'Ammonia pilot burner' },
      tab:   { ko: '암모니아 파일럿 버너', en: 'Ammonia pilot burner' },
      title: { ko: 'AmmoJet™ 암모니아 파일럿 버너', en: 'AmmoJet™ ammonia pilot burner' },
      rows: [
        { split: 0.30,
          left:  [ { video: 'videos/pilot-wind.mp4', poster: 'images/pilot-wind-poster.jpg', ratio: 256 / 310,
                     alt: { ko: '점화 후 외부 송풍 시험', en: 'Wind test after ignition' } } ],
          right: [ { bullets: {
                     ko: ['AmmoJet™ 특허 구조를 상용 파일럿 버너 형태로 재설계',
                          '상용 스파크 로드로 보조연료·예열 없이 점화',
                          '스파크 제거 및 외부 송풍에도 화염 유지'],
                     en: ['Redesigned the patented AmmoJet™ geometry into a commercial pilot-burner form',
                          'Lights with a commercial spark rod, with no auxiliary fuel or preheating',
                          'Holds the flame with the spark removed and under external wind'] } },
                   { pair: [ { img: 'images/pilot-drawing.png', ratio: 498 / 682,
                               alt: { ko: '파일럿 버너 구조: 스월 유동 발생부', en: 'Pilot burner structure with the swirl flow generator' } },
                             { bullets: {
                               ko: ['암모니아와 공기 축방향 공급 후 노즐 내부 스월 형성 구조'],
                               en: ['Ammonia and air fed axially, with swirl formed inside the nozzle'] } } ],
                     split: 0.36 } ] },
        { left: [ { img: 'images/pilot-burner-wide.jpg', ratio: 1113 / 290, width: 0.64,
                    alt: { ko: '완성된 암모니아 파일럿 버너', en: 'The finished ammonia pilot burner' } } ] }
      ]
    },

    {
      id: 'ignition',
      thumb: 'images/thumb-ignition.jpg',
      card:  { ko: '암모니아 점화', en: 'Ammonia ignition' },
      tab:   { ko: '암모니아 점화', en: 'Ammonia ignition' },
      title: { ko: '암모니아 점화 과정 분석', en: 'Analyzing how ammonia ignites' },
      rows: [
        { split: 0.40,
          left:  [ { img: 'images/tdg-kernels.jpg', ratio: 1250 / 780,
                     alt: { ko: '방전마다 생긴 화염핵이 남아 합쳐지는 과정', en: 'Kernels from successive discharges surviving and merging' } } ],
          right: [ { bullets: {
                     ko: ['고속카메라로 방전과 점화 과정 촬영',
                          '방전마다 생긴 화염핵이 살아남아 합쳐지는 성장 과정 확인'],
                     en: ['Filmed discharge and ignition with a high-speed camera',
                          'Showed kernels from each discharge surviving, merging and growing'] } } ] },
        { split: 0.40,
          left:  [ { video: 'videos/tdg-compare.mp4', poster: 'images/tdg-compare-poster.jpg', ratio: 464 / 480,
                     alt: { ko: '상용 트랜스포머(왼쪽)와 TDG 방전(오른쪽) 비교', en: 'Commercial transformer (left) vs. TDG discharge (right)' } } ],
          right: [ { bullets: {
                     ko: ['Frequency, Duty, Current, Voltage 설정 가능 방전 발생기 제작 및 시험',
                          '점화기 설계 인자 도출: 방전 지속시간, 방전 사이 시간, 점화 최소 에너지'],
                     en: ['Built and tested a discharge generator with adjustable frequency, duty, current and voltage',
                          'Igniter design factors: discharge duration, time between discharges, minimum ignition energy'] } },
                   { img: 'images/tdg-device.jpg', ratio: 1400 / 515, width: 0.85,
                     alt: { ko: '직접 만든 방전 발생기 CFCL-TDG', en: 'CFCL-TDG, the discharge generator I built' } } ] }
      ]
    },

    {
      id: 'aog',
      thumb: 'images/thumb-aog.jpg',
      card:  { ko: '선박용 PEMFC 반응기 버너', en: 'Marine PEMFC reactor burner' },
      tab:   { ko: 'AOG 버너', en: 'AOG burner' },
      title: { ko: '100 kW급 암모니아 분해 반응기 버너 설계', en: 'Burner design for a 100 kW-class ammonia cracking reactor' },
      rows: [
        { split: 0.53,
          left:  [ { img: 'images/aog-drawing.jpg', ratio: 1026 / 413,
                     alt: { ko: '버너 분해도와 분해 반응기 (흐리게 처리)', en: 'Burner drawing and the cracking reactor (blurred)' } },
                   { img: 'images/aog-cfd.jpg', ratio: 1400 / 505,
                     alt: { ko: '설계안별 온도 분포, 공동 연구자의 CFD 해석', en: 'Temperature fields per design, CFD by a co-researcher' } },
                   { img: 'images/aog-demo.jpg', ratio: 1400 / 1050,
                     alt: { ko: '설계안으로 협력 업체가 제작한 실증용 연소기', en: 'Demonstration combustor built by a partner company from the design' } } ],
          right: [ { bullets: {
                     ko: ['연료전지 잔여 가스(AOG)로 분해 반응기에 열을 공급하는 버너',
                          '삼중 동축관, 연료·공기 Counter-Swirl 구조',
                          'CFD 해석 결과 반영 설계',
                          '실증용 연소기 제작·시험'],
                     en: ['A burner that heats the cracking reactor with fuel-cell anode off-gas (AOG)',
                          'Triple coaxial tubes with counter-swirling fuel and air',
                          'Design refined with CFD results',
                          'Demonstration combustor built and tested'] } } ] }
      ]
    },

    {
      id: 'ncc',
      thumb: 'images/thumb-ncc.jpg',
      card:  { ko: 'NCC 수소·암모니아 버너', en: 'NCC H₂/NH₃ burners' },
      tab:   { ko: 'NCC 버너', en: 'NCC burners' },
      title: { ko: '무탄소 NCC 공정을 위한 수소·암모니아 버너', en: 'Hydrogen and ammonia burners for carbon-free naphtha cracking' },
      rows: [
        { split: 0.53,
          left:  [ { img: 'images/ncc-flames.jpg', ratio: 1154 / 589,
                     alt: { ko: '암모니아 비율에 따른 화염: 실제 모습, 310 nm 화학발광, 열화상', en: 'Flames across ammonia fractions: direct view, 310 nm chemiluminescence, IR' } } ],
          right: [ { heading: { ko: '벽면 화염 버너 (Wall-fired burner)', en: 'Wall-fired burner' } },
                   { bullets: {
                     ko: ['곡면을 따라 화염이 벽에 붙는 버너 설계·제작',
                          '암모니아 100%부터 수소 혼소 화염 시퀀스 확립',
                          '벽면 버너와 Hearth 버너를 함께 운전하는 고온 평가 장치 구축'],
                     en: ['Designed and built a burner whose flame attaches to and follows a curved wall',
                          'Established a firing sequence from 100% ammonia to hydrogen co-firing',
                          'Built a high-temperature rig that runs the wall-fired and hearth burners together'] } } ] },
        { show: false,   // Hearth 버너 내용을 채우고 true로 바꾸면 보여요
          split: 0.53,
          left:  [ { img: 'images/ncc-hearth.jpg', ratio: 4 / 3, alt: { ko: '[사진 설명]', en: '[Caption]' } } ],
          right: [ { heading: { ko: 'Hearth 버너', en: 'Hearth burner' } },
                   { bullets: { ko: ['[내용 1]', '[내용 2]', '[내용 3]'], en: ['[Point 1]', '[Point 2]', '[Point 3]'] } } ] }
      ]
    }
  ],

  /* ---------------- 장비·셋업 ----------------
     text에 [ ] 목록으로 적으면 한 줄씩 나눠서 보여요.
  */
  lab: {
    intro: { ko: '연소 실험을 위해 직접 구축한 셋업과, 다루는 계측 장비입니다.',
             en: 'Setups I built for combustion experiments, and the instruments I use.' },
    rigs: [
      { photo: 'images/rig-ncc.jpg',
        name: { ko: '고온 연소 평가 장치', en: 'High-temperature combustion rig' },
        text: { ko: ['300 × 300 × 1000 mm 연소실', '열전대 90개', '온도장 및 배출가스 측정'],
                en: ['300 × 300 × 1000 mm chamber', '90 thermocouples', 'Temperature-field and emission measurements'] } },
      { photo: 'images/rig-gt.jpg',
        name: { ko: '가스터빈 가압 연소 장치', en: 'Pressurized gas-turbine combustion rig' },
        text: { ko: ['가스터빈 조건 모사', '상압부터 3.5 bar까지 가압 연소 시험 수행'],
                en: ['Simulates gas-turbine conditions', 'Pressurized combustion tests from atmospheric to 3.5 bar'] } }
    ],
    equipment: [   // photo: '' 이면 동그라미 표시가 대신 나와요. 사진을 올리면 파일 이름을 적어 주세요.
      { photo: '', name: { ko: '고속카메라', en: 'High-speed camera' },
        text: { ko: '점화와 화염핵을 초당 수천 장으로 촬영', en: 'Films ignition and flame kernels at thousands of frames per second' } },
      { photo: '', name: { ko: 'UV 카메라', en: 'UV camera' },
        text: { ko: 'OH*, NH₂* 화학발광으로 반응 영역 촬영', en: 'Images the reaction zone through OH* and NH₂* chemiluminescence' } },
      { photo: '', name: { ko: '분광기', en: 'Spectrometer' },
        text: { ko: '화염 빛을 파장별로 나눠 라디칼 비교', en: 'Splits flame light by wavelength to compare radicals' } },
      { photo: '', name: { ko: '열화상 카메라', en: 'IR camera' },
        text: { ko: '버너와 벽면의 온도 분포 측정', en: 'Measures temperature on burners and walls' } },
      { photo: '', name: { ko: '배출가스 분석기', en: 'Gas analyzer' },
        text: { ko: 'NO, NO₂, O₂ 농도 측정 (Testo 350)', en: 'Measures NO, NO₂ and O₂ (Testo 350)' } },
      { photo: '', name: { ko: '가스 공급·제어', en: 'Gas supply and control' },
        text: { ko: 'MFC, LabVIEW·DAQ로 유량과 점화 순서 제어', en: 'Controls flows and the ignition sequence with MFCs and LabVIEW/DAQ' } }
    ]
  }
};
