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
    email: '[아이디]@seoultech.ac.kr',           // 메일 아이디 정해지면 바꾸기
    labSite: 'https://comb.seoultech.ac.kr',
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
     최신이 위로 오게 적어 주세요.
     논문 예시:
       { title: '논문 제목', authors: 'J. Won, ..., M. Lee', venue: '저널 이름, 2027', link: 'https://doi.org/...' },
     특허 예시:
       { title: { ko: '특허 이름', en: 'Patent title' }, venue: { ko: '출원번호 10-2027-..., 2027.03', en: 'KR application 10-2027-..., Mar 2027' } },
  */
  achievements: {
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
    empty: {   // 비어 있는 탭을 눌렀을 때 보이는 문구
      papers:  { ko: '게재되면 이곳에 추가됩니다.', en: 'Papers will be listed here once published.' },
      patents: { ko: '출원되면 이곳에 추가됩니다.', en: 'Patents will be listed here once filed.' }
    }
  },

  /* ---------------- 연구 ----------------
     순서대로 연구 페이지 버튼과 홈의 '대표 연구'에 나와요.

     media(사진·영상) 적는 법
     - [ ] 한 묶음이 한 줄이에요. 한 줄 안에 넣은 사진·영상은 높이가 같게 나란히 놓여요.
     - 사진: { img: 'images/파일.jpg', cap: { ko: '설명', en: 'Caption' } }
     - 영상: { video: 'videos/파일.mp4', poster: 'images/첫화면.jpg', cap: { ... } }
     - ratio(가로/세로)는 적지 않아도 돼요. 적으면 불러오는 동안 화면이 덜 흔들려요.

     sections를 쓰면 한 연구 안을 여러 덩어리로 나눌 수 있어요 (NCC 과제 참고).
  */
  research: [
    {
      id: 'coaxial',
      thumb: 'images/thumb-coaxial.jpg',
      tab:   { ko: '암모니아 동축 버너', en: 'Ammonia coaxial burner' },
      title: { ko: '암모니아 화염으로 다른 연료를 점화하는 동축 버너', en: 'A coaxial burner whose ammonia flame lights other fuels' },
      points: {
        ko: ['삼중관 동축 접선 버너 설계와 시제품 제작',
             '중심관의 상온·상압 암모니아 화염으로 2차관 프로판 점화',
             '프로판 유량이 변해도 화염 유지',
             '2차관 암모니아도 암모니아 화염으로 점화'],
        en: ['Designed and built a triple-tube coaxial tangential burner',
             'A room-temperature, atmospheric-pressure ammonia flame in the center tube ignites propane in the second tube',
             'The flame holds as the propane flow changes',
             'The ammonia flame also ignites ammonia fed through the second tube']
      },
      media: [
        [ { video: 'videos/coax-propane.mp4', poster: 'images/coax-propane-poster.jpg', ratio: 256 / 480,
            cap: { ko: '암모니아 화염으로 프로판 점화', en: 'Ammonia flame igniting propane' } },
          { video: 'videos/coax-nh3.mp4', poster: 'images/coax-nh3-poster.jpg', ratio: 256 / 480,
            cap: { ko: '암모니아 화염으로 2차관 암모니아 점화', en: 'Ammonia flame igniting ammonia in the second tube' } } ]
      ]
    },

    {
      id: 'pilot',
      thumb: 'images/thumb-pilot.jpg',
      tab:   { ko: '암모니아 파일럿 버너', en: 'Ammonia pilot burner' },
      title: { ko: '상용 파일럿 버너 형태의 암모니아 파일럿 버너', en: 'An ammonia pilot burner in commercial pilot-burner form' },
      points: {
        ko: ['AmmoJet™ 특허 구조를 상용 파일럿 버너 형태로 재설계',
             '암모니아와 공기를 따로 축방향 공급, 노즐 안에서 스월 형성',
             '상용 스파크 로드로 보조연료·예열 없이 점화',
             '스파크를 꺼도, 외부 송풍에도 화염 유지'],
        en: ['Redesigned the AmmoJet™ patented geometry into a commercial pilot-burner form',
             'Ammonia and air fed separately along the axis, with swirl formed inside the nozzle',
             'Lights with a commercial spark rod, with no auxiliary fuel or preheating',
             'The flame holds with the spark off and under external wind']
      },
      media: [
        [ { img: 'images/pilot-burner.jpg', ratio: 290 / 1113, cap: { ko: '완성품', en: 'Finished burner' } },
          { video: 'videos/pilot-wind.mp4', poster: 'images/pilot-wind-poster.jpg', ratio: 256 / 480,
            cap: { ko: '점화 후 외부 송풍 시험', en: 'Wind test after ignition' } } ]
      ]
    },

    {
      id: 'ignition',
      thumb: 'images/thumb-ignition.jpg',
      tab:   { ko: '암모니아 점화', en: 'Ammonia ignition' },
      title: { ko: '방전 조건으로 푼 암모니아 점화 과정', en: 'Ammonia ignition, read through discharge conditions' },
      points: {
        ko: ['방전 조건을 바꿀 수 있는 방전 발생기 CFCL-TDG 설계·제작',
             '고속카메라로 방전과 점화 과정 촬영',
             '방전마다 생긴 화염핵이 살아남아 합쳐지며 자립 화염으로 성장하는 과정 확인',
             '점화기 설계 인자 도출: 방전 지속시간, 방전 전류, 방전 사이 휴식 시간'],
        en: ['Designed and built CFCL-TDG, a discharge generator with adjustable discharge conditions',
             'Filmed discharges and ignition with a high-speed camera',
             'Showed how kernels from each discharge survive, merge and grow into a self-sustaining flame',
             'Identified igniter design factors: discharge duration, discharge current and the rest time between discharges']
      },
      media: [
        [ { img: 'images/tdg-device.jpg', ratio: 1400 / 515,
            cap: { ko: '직접 만든 방전 발생기 CFCL-TDG', en: 'CFCL-TDG, the discharge generator I built' } } ],
        [ { img: 'images/tdg-kernels.jpg', ratio: 1250 / 780,
            cap: { ko: '방전마다 생긴 화염핵이 남아 합쳐지는 과정', en: 'Kernels from successive discharges surviving and merging' } },
          { video: 'videos/tdg-compare.mp4', poster: 'images/tdg-compare-poster.jpg', ratio: 464 / 480,
            cap: { ko: '상용 트랜스포머(왼쪽)와 TDG 방전(오른쪽) 비교', en: 'Commercial transformer (left) vs. TDG discharge (right)' } } ]
      ]
    },

    {
      id: 'aog',
      thumb: 'images/thumb-aog.jpg',
      tab:   { ko: '100 kW 분해 반응기 버너', en: '100 kW cracker burner' },
      title: { ko: '100 kW급 암모니아 분해 반응기 버너 설계', en: 'Burner design for a 100 kW-class ammonia cracking reactor' },
      points: {
        ko: ['연료전지 잔여 가스(AOG)로 분해 반응기에 열을 공급하는 버너 설계와 도면 작성',
             '삼중 동축관, 연료·공기 반대 방향 스월 구조',
             'CFD 담당자와 회의하며 해석 결과를 설계에 반영해 다시 설계하는 과정 반복',
             '최종 설계안으로 협력 업체가 실증용 연소기 제작'],
        en: ['Designed and drew the burner that heats the cracking reactor with fuel-cell anode off-gas (AOG)',
             'Triple coaxial tubes, with fuel and air swirling in opposite directions',
             'Met with the CFD engineer and redesigned around each round of results',
             'A partner company built the demonstration combustor from my final design']
      },
      media: [
        [ { img: 'images/aog-drawing.jpg', ratio: 1026 / 413,
            cap: { ko: '제가 설계한 버너 분해도와 분해 반응기 (흐리게 처리)', en: 'My burner drawing and the cracking reactor (blurred)' } } ],
        [ { img: 'images/aog-cfd.jpg', ratio: 1400 / 505,
            cap: { ko: '설계안별 온도 분포, 공동 연구자의 CFD 해석', en: 'Temperature fields per design, CFD by a co-researcher' } } ],
        [ { img: 'images/aog-demo.jpg', ratio: 1400 / 1050,
            cap: { ko: '제 설계안으로 협력 업체가 제작한 실증용 연소기', en: 'Demonstration combustor built by a partner company from my design' } } ]
      ]
    },

    {
      id: 'ncc',
      thumb: 'images/thumb-ncc.jpg',
      tab:   { ko: 'NCC 수소·암모니아 버너', en: 'NCC H₂/NH₃ burners' },
      title: { ko: '무탄소 연료 NCC 공정을 위한 수소·암모니아 버너', en: 'Hydrogen and ammonia burners for carbon-free naphtha cracking' },
      project: 'Development of Innovative Process Technology for Naphtha Cracking Center Using Carbon-Free Fuels',
      sections: [
        {
          heading: { ko: '벽면 화염 버너 (Wall-fired burner)', en: 'Wall-fired burner' },
          points: {
            ko: ['곡면을 따라 화염이 벽에 붙는 벽면 화염 버너 설계·제작',
                 '암모니아 화염으로 수소 화염을 점화하는 시퀀스 확립',
                 '3중 동축관으로 암모니아를 나눠 넣어 NOx를 줄이는 운전 조건 도출',
                 '벽면 버너와 Hearth 버너를 함께 운전하는 고온 평가 장치 구축'],
            en: ['Designed and built a wall-fired burner whose flame attaches to and follows a curved wall',
                 'Established a sequence in which an ammonia flame lights the hydrogen flame',
                 'Found operating conditions that cut NOx by splitting ammonia across triple coaxial tubes',
                 'Built a high-temperature rig that runs the wall-fired and hearth burners together']
          },
          media: [
            [ { img: 'images/ncc-flames.jpg', ratio: 1154 / 589,
                cap: { ko: '암모니아 비율에 따른 화염: 실제 모습, 310 nm 화학발광, 열화상', en: 'Flames across ammonia fractions: direct view, 310 nm chemiluminescence, IR' } } ]
          ]
        },
        {
          show: false,   // Hearth 버너 내용을 채우고 true로 바꾸면 보여요
          heading: { ko: 'Hearth 버너', en: 'Hearth burner' },
          points: {
            ko: ['[내용 1]', '[내용 2]', '[내용 3]'],
            en: ['[Point 1]', '[Point 2]', '[Point 3]']
          },
          media: [
            [ { img: 'images/ncc-hearth.jpg', cap: { ko: '[사진 설명]', en: '[Caption]' } } ]
          ]
        }
      ]
    }
  ],

  /* ---------------- 장비·셋업 ---------------- */
  lab: {
    intro: { ko: '연소 실험을 위해 직접 구축한 셋업과, 다루는 계측 장비입니다.',
             en: 'Setups I built for combustion experiments, and the instruments I use.' },
    rigs: [
      { photo: 'images/rig-ncc.jpg',
        name: { ko: '고온 연소 평가 장치', en: 'High-temperature combustion rig' },
        text: { ko: '300 × 300 × 1000 mm 연소실에 관찰 창과 열전대 90개를 달아, 벽면 버너 2대와 Hearth 버너 1대를 함께 운전하며 온도장과 배출가스를 측정합니다.',
                en: 'A 300 × 300 × 1000 mm chamber with viewing windows and 90 thermocouples. Two wall-fired burners and one hearth burner run together while temperature fields and emissions are measured.' } },
      { photo: 'images/rig-gt.jpg',
        name: { ko: '가스터빈 가압 연소 장치', en: 'Pressurized gas-turbine combustion rig' },
        text: { ko: '가스터빈 조건을 모사해 압력을 높인 상태에서 연소 시험을 합니다. [압력 범위나 용도 한 줄]',
                en: 'Combustion tests at elevated pressure under simulated gas-turbine conditions. [Pressure range or purpose]' } }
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
