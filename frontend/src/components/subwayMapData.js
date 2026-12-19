export const stations = [
  // =====================================================
  // LINE 1
  // =====================================================

  {
    name: "Seoul Station",
    x: 200,
    y: 450,
    color: "#0052A4",
    labelY: 500,
    transfer: true,
    lineColors: ["#0052A4", "#00A5DE"],
  },
  {
    name: "City Hall",
    x: 500,
    y: 450,
    color: "#0052A4",
    labelY: 500,
    transfer: true,
    lineColors: ["#0052A4", "#00A84D"],
  },
  {
    name: "Jonggak",
    x: 800,
    y: 450,
    color: "#0052A4",
    labelY: 500,
  },
  {
    name: "Jongno 3-ga",
    x: 1100,
    y: 450,
    color: "#0052A4",
    labelY: 500,
    transfer: true,
    lineColors: ["#0052A4", "#EF7C1C", "#996CAC"],
  },
  {
    name: "Dongdaemun",
    x: 1600,
    y: 450,
    color: "#0052A4",
    labelY: 500,
    transfer: true,
    lineColors: ["#0052A4", "#00A5DE"],
  },
  {
    name: "Dongmyo",
    x: 2000,
    y: 450,
    color: "#0052A4",
    labelY: 500,
  },

  // =====================================================
  // LINE 2
  // =====================================================

  {
    name: "Euljiro 1-ga",
    x: 700,
    y: 700,
    color: "#00A84D",
    labelY: 750,
  },
  {
    name: "Euljiro 3-ga",
    x: 1100,
    y: 700,
    color: "#00A84D",
    labelY: 750,
    transfer: true,
    lineColors: ["#00A84D", "#EF7C1C"],
  },
  {
    name: "Euljiro 4-ga",
    x: 1350,
    y: 700,
    color: "#00A84D",
    labelY: 750,
    transfer: true,
    lineColors: ["#00A84D", "#996CAC"],
  },
  {
    name: "Dongdaemun History & Culture Park",
    x: 1600,
    y: 700,
    color: "#00A84D",
    labelY: 750,
    transfer: true,
    lineColors: ["#00A84D", "#00A5DE", "#996CAC"],
    labelLines: [
      "Dongdaemun History",
      "& Culture Park",
    ],
  },
  {
    name: "Sindang",
    x: 1900,
    y: 700,
    color: "#00A84D",
    labelY: 750,
  },
  {
    name: "Wangsimni",
    x: 2100,
    y: 700,
    color: "#00A84D",
    labelY: 750,
    transfer: true,
    lineColors: ["#00A84D", "#F5A200", "#77C4A3"],
  },

  // =====================================================
  // LINE 2 EXTENSION
  // =====================================================

  {
    name: "Hanyang Univ.",
    x: 2275,
    y: 700,
    color: "#00A84D",
    labelY: 750,
  },
  {
    name: "Ttukseom",
    x: 2450,
    y: 700,
    color: "#00A84D",
    labelY: 750,
  },
  {
    name: "Seongsu",
    x: 2650,
    y: 700,
    color: "#00A84D",
    labelY: 750,
  },
  {
    name: "Konkuk Univ.",
    x: 2850,
    y: 700,
    color: "#00A84D",
    labelY: 750,
    transfer: true,
    lineColors: ["#00A84D", "#747F00"],
  },

  // =====================================================
  // LINE 2 EXTENSION TO JAMSIL
  // =====================================================

  {
    name: "Guui",
    x: 3050,
    y: 700,
    color: "#00A84D",
    labelY: 750,
  },
  {
    name: "Gangbyeon",
    x: 3250,
    y: 700,
    color: "#00A84D",
    labelY: 750,
  },
  {
    name: "Jamsillaru",
    x: 3450,
    y: 700,
    color: "#00A84D",
    labelY: 750,
  },
  {
    name: "Jamsil",
    x: 3650,
    y: 700,
    color: "#00A84D",
    labelY: 750,
    transfer: true,
    lineColors: ["#00A84D", "#E6186C"],
  },

  // =====================================================
  // LINE 2 EXTENSION TO GANGNAM
  // =====================================================

  {
    name: "Sports Complex",
    x: 3850,
    y: 700,
    color: "#00A84D",
    labelY: 750,
  },
  {
    name: "Samseong",
    x: 4050,
    y: 700,
    color: "#00A84D",
    labelY: 750,
  },
  {
    name: "Seolleung",
    x: 4250,
    y: 700,
    color: "#00A84D",
    labelY: 750,
    transfer: true,
    lineColors: ["#00A84D", "#F5A200"],
  },
  {
    name: "Yeoksam",
    x: 4450,
    y: 700,
    color: "#00A84D",
    labelY: 750,
  },
  {
    name: "Gangnam",
    x: 4650,
    y: 700,
    color: "#00A84D",
    labelY: 750,
    transfer: true,
    lineColors: ["#00A84D", "#D31145"],
  },

  // =====================================================
  // LINE 3
  // =====================================================

  {
    name: "Anguk",
    x: 1100,
    y: 180,
    color: "#EF7C1C",
    labelY: 230,
  },
  {
    name: "Chungmuro",
    x: 1100,
    y: 900,
    color: "#EF7C1C",
    labelY: 950,
    transfer: true,
    lineColors: ["#EF7C1C", "#00A5DE"],
  },
  {
    name: "Dongguk Univ.",
    x: 1300,
    y: 1150,
    color: "#EF7C1C",
    labelY: 1200,
    labelLines: ["Dongguk", "Univ."],
  },
  {
    name: "Yaksu",
    x: 1500,
    y: 1150,
    color: "#EF7C1C",
    labelY: 1200,
  },
  {
    name: "Geumho",
    x: 1700,
    y: 1150,
    color: "#EF7C1C",
    labelY: 1200,
  },
  {
    name: "Oksu",
    x: 1900,
    y: 1150,
    color: "#EF7C1C",
    labelY: 1200,
    transfer: true,
    lineColors: ["#EF7C1C", "#77C4A3"],
  },
  {
    name: "Apgujeong",
    x: 1900,
    y: 1320,
    color: "#EF7C1C",
    labelY: 1370,
  },
  {
    name: "Sinsa",
    x: 1700,
    y: 1320,
    color: "#EF7C1C",
    labelY: 1370,
    transfer: true,
    lineColors: ["#EF7C1C", "#D31145"],
  },
  {
    name: "Jamwon",
    x: 1500,
    y: 1320,
    color: "#EF7C1C",
    labelY: 1370,
  },
  {
    name: "Express Bus Terminal",
    x: 1300,
    y: 1320,
    color: "#EF7C1C",
    labelY: 1370,
    labelLines: ["Express Bus", "Terminal"],
  },

  // =====================================================
  // LINE 4
  // =====================================================

  {
    name: "Hoehyeon",
    x: 250,
    y: 900,
    color: "#00A5DE",
    labelY: 950,
  },
  {
    name: "Myeong-dong",
    x: 650,
    y: 900,
    color: "#00A5DE",
    labelY: 950,
  },
  {
    name: "Hyehwa",
    x: 1750,
    y: 280,
    color: "#00A5DE",
    labelY: 330,
  },
  {
    name: "Hansung Univ.",
    x: 1900,
    y: 280,
    color: "#00A5DE",
    labelY: 330,
    labelLines: ["Hansung", "Univ."],
  },
  {
    name: "Sungshin Women's Univ.",
    x: 2050,
    y: 280,
    color: "#00A5DE",
    labelY: 330,
    labelLines: ["Sungshin Women's", "Univ."],
  },
  {
    name: "Gireum",
    x: 2200,
    y: 280,
    color: "#00A5DE",
    labelY: 330,
  },
  {
    name: "Miasageori",
    x: 2200,
    y: 100,
    color: "#00A5DE",
    labelY: 150,
  },
  {
    name: "Mia",
    x: 2000,
    y: 100,
    color: "#00A5DE",
    labelY: 150,
  },
  {
    name: "Suyu",
    x: 1800,
    y: 100,
    color: "#00A5DE",
    labelY: 150,
  },
  {
    name: "Ssangmun",
    x: 1600,
    y: 100,
    color: "#00A5DE",
    labelY: 150,
  },

  // =====================================================
  // LINE 5
  // =====================================================

  {
    name: "Yeouido",
    x: 100,
    y: 120,
    color: "#996CAC",
    labelY: 165,
    transfer: true,
    lineColors: ["#996CAC", "#BDB092"],
  },
  {
    name: "Yeouinaru",
    x: 300,
    y: 70,
    color: "#996CAC",
    labelY: 115,
  },
  {
    name: "Mapo",
    x: 500,
    y: 70,
    color: "#996CAC",
    labelY: 115,
  },
  {
    name: "Gongdeok",
    x: 700,
    y: 70,
    color: "#996CAC",
    labelY: 115,
    transfer: true,
    lineColors: ["#996CAC", "#CD7C2F", "#77C4A3"],
  },
  {
    name: "Aeogae",
    x: 900,
    y: 70,
    color: "#996CAC",
    labelY: 115,
  },
  {
    name: "Chungjeongno",
    x: 900,
    y: 160,
    color: "#996CAC",
    labelY: 205,
  },
  {
    name: "Seodaemun",
    x: 900,
    y: 250,
    color: "#996CAC",
    labelY: 295,
  },
  {
    name: "Gwanghwamun",
    x: 900,
    y: 340,
    color: "#996CAC",
    labelY: 380,
  },
  {
    name: "Cheonggu",
    x: 1950,
    y: 900,
    color: "#996CAC",
    labelY: 950,
  },
  {
    name: "Singeumho",
    x: 2200,
    y: 900,
    color: "#996CAC",
    labelY: 950,
  },

  // =====================================================
  // LINE 6
  // =====================================================

  {
    name: "Yeonsinnae",
    x: 150,
    y: 1250,
    color: "#CD7C2F",
    labelY: 1300,
  },
  {
    name: "Dokbawi",
    x: 350,
    y: 1250,
    color: "#CD7C2F",
    labelY: 1300,
  },
  {
    name: "Bulgwang",
    x: 550,
    y: 1250,
    color: "#CD7C2F",
    labelY: 1300,
  },
  {
    name: "Yeokchon",
    x: 750,
    y: 1250,
    color: "#CD7C2F",
    labelY: 1300,
  },
  {
    name: "Eungam",
    x: 950,
    y: 1250,
    color: "#CD7C2F",
    labelY: 1300,
  },
  {
    name: "Saejeol",
    x: 950,
    y: 1120,
    color: "#CD7C2F",
    labelY: 1170,
  },
  {
    name: "Jeungsan",
    x: 750,
    y: 1120,
    color: "#CD7C2F",
    labelY: 1170,
  },
  {
    name: "Digital Media City",
    x: 550,
    y: 1120,
    color: "#CD7C2F",
    labelY: 1170,
    labelLines: ["Digital Media", "City"],
    transfer: true,
    lineColors: ["#CD7C2F", "#77C4A3"],
  },
  {
    name: "World Cup Stadium",
    x: 350,
    y: 1120,
    color: "#CD7C2F",
    labelY: 1170,
    labelLines: ["World Cup", "Stadium"],
  },
  {
    name: "Mapo-gu Office",
    x: 150,
    y: 1120,
    color: "#CD7C2F",
    labelY: 1170,
    labelLines: ["Mapo-gu", "Office"],
  },
  {
    name: "Mangwon",
    x: 150,
    y: 980,
    color: "#CD7C2F",
    labelY: 1030,
  },
  {
    name: "Hapjeong",
    x: 350,
    y: 980,
    color: "#CD7C2F",
    labelY: 1030,
  },
  {
    name: "Sangsu",
    x: 550,
    y: 980,
    color: "#CD7C2F",
    labelY: 1030,
  },
  {
    name: "Gwangheungchang",
    x: 750,
    y: 980,
    color: "#CD7C2F",
    labelY: 1030,
  },
  {
    name: "Daeheung",
    x: 950,
    y: 980,
    color: "#CD7C2F",
    labelY: 1030,
  },

  // =====================================================
  // LINE 7
  // =====================================================

  {
    name: "Dobongsan",
    x: 2850,
    y: 100,
    color: "#747F00",
    labelY: 150,
  },
  {
    name: "Suraksan",
    x: 2850,
    y: 220,
    color: "#747F00",
    labelY: 270,
  },
  {
    name: "Madeul",
    x: 2850,
    y: 340,
    color: "#747F00",
    labelY: 390,
  },
  {
    name: "Nowon",
    x: 2850,
    y: 460,
    color: "#747F00",
    labelY: 510,
  },
  {
    name: "Junggye",
    x: 3050,
    y: 460,
    color: "#747F00",
    labelY: 510,
  },
  {
    name: "Hagye",
    x: 3250,
    y: 460,
    color: "#747F00",
    labelY: 510,
  },
  {
    name: "Gongneung",
    x: 3450,
    y: 460,
    color: "#747F00",
    labelY: 510,
  },
  {
    name: "Taereung",
    x: 3650,
    y: 460,
    color: "#747F00",
    labelY: 510,
  },
  {
    name: "Meokgol",
    x: 3650,
    y: 600,
    color: "#747F00",
    labelY: 650,
  },
  {
    name: "Junghwa",
    x: 3450,
    y: 600,
    color: "#747F00",
    labelY: 650,
  },
  {
    name: "Sangbong",
    x: 3250,
    y: 600,
    color: "#747F00",
    labelY: 650,
  },
  {
    name: "Myeonmok",
    x: 2950,
    y: 600,
    color: "#747F00",
    labelY: 650,
  },
  {
    name: "Sagajeong",
    x: 2950,
    y: 820,
    color: "#747F00",
    labelY: 870,
  },
  {
    name: "Yongmasan",
    x: 3250,
    y: 820,
    color: "#747F00",
    labelY: 870,
  },
  {
    name: "Junggok",
    x: 3450,
    y: 820,
    color: "#747F00",
    labelY: 870,
  },
  {
    name: "Gunja",
    x: 3550,
    y: 820,
    color: "#747F00",
    labelY: 870,
  },
  {
    name: "Children's Grand Park",
    x: 3550,
    y: 1020,
    color: "#747F00",
    labelY: 1070,
    labelLines: ["Children's Grand", "Park"],
  },

  // =====================================================
  // LINE 8
  // =====================================================

  {
    name: "Amsa",
    x: 3650,
    y: 150,
    color: "#E6186C",
    labelY: 200,
  },
  {
    name: "Cheonho",
    x: 3850,
    y: 150,
    color: "#E6186C",
    labelY: 200,
  },
  {
    name: "Gangdong-gu Office",
    x: 4050,
    y: 150,
    color: "#E6186C",
    labelY: 200,
    labelLines: ["Gangdong-gu", "Office"],
  },
  {
    name: "Mongchontoseong",
    x: 4250,
    y: 150,
    color: "#E6186C",
    labelY: 200,
  },
  {
    name: "Seokchon",
    x: 3850,
    y: 900,
    color: "#E6186C",
    labelY: 950,
  },
  {
    name: "Songpa",
    x: 4050,
    y: 900,
    color: "#E6186C",
    labelY: 950,
  },
  {
    name: "Garak Market",
    x: 4250,
    y: 900,
    color: "#E6186C",
    labelY: 950,
  },
  {
    name: "Munjeong",
    x: 4250,
    y: 1080,
    color: "#E6186C",
    labelY: 1130,
  },
  {
    name: "Jangji",
    x: 4050,
    y: 1080,
    color: "#E6186C",
    labelY: 1130,
  },
  {
    name: "Bokjeong",
    x: 3850,
    y: 1080,
    color: "#E6186C",
    labelY: 1130,
    transfer: true,
    lineColors: ["#E6186C", "#F5A200"],
  },

  // =====================================================
  // LINE 9
  // =====================================================

  {
    name: "Gaehwa",
    x: 100,
    y: 1480,
    color: "#BDB092",
    labelY: 1530,
  },
  {
    name: "Gimpo Airport",
    x: 300,
    y: 1480,
    color: "#BDB092",
    labelY: 1530,
    labelLines: ["Gimpo", "Airport"],
  },
  {
    name: "Airport Market",
    x: 500,
    y: 1480,
    color: "#BDB092",
    labelY: 1530,
  },
  {
    name: "Sinbanghwa",
    x: 700,
    y: 1480,
    color: "#BDB092",
    labelY: 1530,
  },
  {
    name: "Magongnaru",
    x: 900,
    y: 1480,
    color: "#BDB092",
    labelY: 1530,
  },
  {
    name: "Yangcheon Hyanggyo",
    x: 1100,
    y: 1480,
    color: "#BDB092",
    labelY: 1530,
    labelLines: ["Yangcheon", "Hyanggyo"],
  },
  {
    name: "Gayang",
    x: 1300,
    y: 1480,
    color: "#BDB092",
    labelY: 1530,
  },
  {
    name: "Jeungmi",
    x: 1500,
    y: 1480,
    color: "#BDB092",
    labelY: 1530,
  },
  {
    name: "Deungchon",
    x: 1700,
    y: 1480,
    color: "#BDB092",
    labelY: 1530,
  },
  {
    name: "Yeomchang",
    x: 1900,
    y: 1480,
    color: "#BDB092",
    labelY: 1530,
  },
  {
    name: "Sinmokdong",
    x: 2100,
    y: 1480,
    color: "#BDB092",
    labelY: 1530,
  },
  {
    name: "Seonyudo",
    x: 2300,
    y: 1480,
    color: "#BDB092",
    labelY: 1530,
  },
  {
    name: "Dangsan",
    x: 2500,
    y: 1480,
    color: "#BDB092",
    labelY: 1530,
  },
  {
    name: "National Assembly",
    x: 2700,
    y: 1480,
    color: "#BDB092",
    labelY: 1530,
    labelLines: ["National", "Assembly"],
  },

  // =====================================================
  // SHINBUNDANG LINE
  // =====================================================

  {
    name: "Nonhyeon",
    x: 4450,
    y: 920,
    color: "#D31145",
    labelY: 970,
  },
  {
    name: "Sinnonhyeon",
    x: 4650,
    y: 920,
    color: "#D31145",
    labelY: 970,
  },
  {
    name: "Yangjae",
    x: 4850,
    y: 920,
    color: "#D31145",
    labelY: 970,
  },
  {
    name: "Yangjae Citizen's Forest",
    x: 5050,
    y: 920,
    color: "#D31145",
    labelY: 970,
    labelLines: ["Yangjae Citizen's", "Forest"],
  },
  {
    name: "Cheonggyesan",
    x: 5250,
    y: 920,
    color: "#D31145",
    labelY: 970,
  },
  {
    name: "Pangyo",
    x: 5450,
    y: 920,
    color: "#D31145",
    labelY: 970,
  },
  {
    name: "Jeongja",
    x: 5650,
    y: 920,
    color: "#D31145",
    labelY: 970,
    transfer: true,
    lineColors: ["#D31145", "#F5A200"],
  },
  {
    name: "Migeum",
    x: 5850,
    y: 920,
    color: "#D31145",
    labelY: 970,
    transfer: true,
    lineColors: ["#D31145", "#F5A200"],
  },
  {
    name: "Dongcheon",
    x: 5850,
    y: 1080,
    color: "#D31145",
    labelY: 1130,
  },
  {
    name: "Suji-gu Office",
    x: 5650,
    y: 1080,
    color: "#D31145",
    labelY: 1130,
  },
  {
    name: "Seongbok",
    x: 5450,
    y: 1080,
    color: "#D31145",
    labelY: 1130,
  },
  {
    name: "Sanghyeon",
    x: 5250,
    y: 1080,
    color: "#D31145",
    labelY: 1130,
  },
  {
    name: "Gwanggyo Jungang",
    x: 5050,
    y: 1080,
    color: "#D31145",
    labelY: 1130,
    labelLines: ["Gwanggyo", "Jungang"],
  },
  {
    name: "Gwanggyo",
    x: 4850,
    y: 1080,
    color: "#D31145",
    labelY: 1130,
  },

  // =====================================================
  // SUIN-BUNDANG LINE
  // =====================================================

  {
    name: "Seoul Forest",
    x: 2250,
    y: 1180,
    color: "#F5A200",
    labelY: 1230,
  },
  {
    name: "Apgujeong Rodeo",
    x: 2450,
    y: 1180,
    color: "#F5A200",
    labelY: 1230,
  },
  {
    name: "Gangnam-gu Office",
    x: 2650,
    y: 1180,
    color: "#F5A200",
    labelY: 1230,
  },
  {
    name: "Seonjeongneung",
    x: 2850,
    y: 1180,
    color: "#F5A200",
    labelY: 1230,
  },
  {
    name: "Hanti",
    x: 3050,
    y: 1180,
    color: "#F5A200",
    labelY: 1230,
  },
  {
    name: "Dogok",
    x: 3250,
    y: 1180,
    color: "#F5A200",
    labelY: 1230,
  },
  {
    name: "Guryong",
    x: 3450,
    y: 1180,
    color: "#F5A200",
    labelY: 1230,
  },
  {
    name: "Gaepo-dong",
    x: 3650,
    y: 1180,
    color: "#F5A200",
    labelY: 1230,
  },
  {
    name: "Daemosan",
    x: 3850,
    y: 1180,
    color: "#F5A200",
    labelY: 1230,
  },
  {
    name: "Suseo",
    x: 4050,
    y: 1180,
    color: "#F5A200",
    labelY: 1230,
  },
  {
    name: "Moran",
    x: 4250,
    y: 1280,
    color: "#F5A200",
    labelY: 1330,
  },
  {
    name: "Yatap",
    x: 4450,
    y: 1280,
    color: "#F5A200",
    labelY: 1330,
  },
  {
    name: "Imae",
    x: 4650,
    y: 1280,
    color: "#F5A200",
    labelY: 1330,
  },
  {
    name: "Seohyeon",
    x: 4850,
    y: 1280,
    color: "#F5A200",
    labelY: 1330,
  },
  {
    name: "Sunae",
    x: 5050,
    y: 1280,
    color: "#F5A200",
    labelY: 1330,
  },

  // =====================================================
  // GYEONGUI-JUNGANG LINE
  // =====================================================

  {
    name: "Gajwa",
    x: 550,
    y: 1050,
    color: "#77C4A3",
    labelY: 1100,
  },
  {
    name: "Hongik Univ.",
    x: 700,
    y: 1050,
    color: "#77C4A3",
    labelY: 1100,
  },
  {
    name: "Seogang Univ.",
    x: 850,
    y: 1050,
    color: "#77C4A3",
    labelY: 1100,
  },
  {
    name: "Hyochang Park",
    x: 1050,
    y: 780,
    color: "#77C4A3",
    labelY: 830,
  },
  {
    name: "Yongsan",
    x: 1250,
    y: 780,
    color: "#77C4A3",
    labelY: 830,
  },
  {
    name: "Ichon",
    x: 1450,
    y: 1050,
    color: "#77C4A3",
    labelY: 1030,
  },
  {
    name: "Seobinggo",
    x: 1650,
    y: 1050,
    color: "#77C4A3",
    labelY: 1030,
  },
  {
    name: "Hannam",
    x: 1850,
    y: 1050,
    color: "#77C4A3",
    labelY: 1030,
  },
];

export const connections = [
  // =====================================================
  // LINE 1
  // =====================================================

  {
    from: "Seoul Station",
    to: "City Hall",
    color: "#0052A4",
  },
  {
    from: "City Hall",
    to: "Jonggak",
    color: "#0052A4",
  },
  {
    from: "Jonggak",
    to: "Jongno 3-ga",
    color: "#0052A4",
  },
  {
    from: "Jongno 3-ga",
    to: "Dongdaemun",
    color: "#0052A4",
  },
  {
    from: "Dongdaemun",
    to: "Dongmyo",
    color: "#0052A4",
  },

  // =====================================================
  // LINE 2
  // =====================================================

  {
    from: "City Hall",
    to: "Euljiro 1-ga",
    color: "#00A84D",
    bends: [
      { x: 500, y: 700 },
    ],
  },
  {
    from: "Euljiro 1-ga",
    to: "Euljiro 3-ga",
    color: "#00A84D",
  },
  {
    from: "Euljiro 3-ga",
    to: "Euljiro 4-ga",
    color: "#00A84D",
  },
  {
    from: "Euljiro 4-ga",
    to: "Dongdaemun History & Culture Park",
    color: "#00A84D",
  },
  {
    from: "Dongdaemun History & Culture Park",
    to: "Sindang",
    color: "#00A84D",
  },
  {
    from: "Sindang",
    to: "Wangsimni",
    color: "#00A84D",
  },

  {
    from: "Wangsimni",
    to: "Hanyang Univ.",
    color: "#00A84D",
  },
  {
    from: "Hanyang Univ.",
    to: "Ttukseom",
    color: "#00A84D",
  },
  {
    from: "Ttukseom",
    to: "Seongsu",
    color: "#00A84D",
  },
  {
    from: "Seongsu",
    to: "Konkuk Univ.",
    color: "#00A84D",
  },

  {
    from: "Konkuk Univ.",
    to: "Guui",
    color: "#00A84D",
  },
  {
    from: "Guui",
    to: "Gangbyeon",
    color: "#00A84D",
  },
  {
    from: "Gangbyeon",
    to: "Jamsillaru",
    color: "#00A84D",
  },
  {
    from: "Jamsillaru",
    to: "Jamsil",
    color: "#00A84D",
  },
  {
    from: "Jamsil",
    to: "Sports Complex",
    color: "#00A84D",
  },
  {
    from: "Sports Complex",
    to: "Samseong",
    color: "#00A84D",
  },
  {
    from: "Samseong",
    to: "Seolleung",
    color: "#00A84D",
  },
  {
    from: "Seolleung",
    to: "Yeoksam",
    color: "#00A84D",
  },
  {
    from: "Yeoksam",
    to: "Gangnam",
    color: "#00A84D",
  },

  // =====================================================
  // LINE 3
  // =====================================================

  {
    from: "Anguk",
    to: "Jongno 3-ga",
    color: "#EF7C1C",
  },
  {
    from: "Jongno 3-ga",
    to: "Euljiro 3-ga",
    color: "#EF7C1C",
  },
  {
    from: "Euljiro 3-ga",
    to: "Chungmuro",
    color: "#EF7C1C",
  },
  {
    from: "Chungmuro",
    to: "Dongguk Univ.",
    color: "#EF7C1C",
    bends: [
      { x: 1100, y: 1150 },
    ],
  },
  {
    from: "Dongguk Univ.",
    to: "Yaksu",
    color: "#EF7C1C",
  },
  {
    from: "Yaksu",
    to: "Geumho",
    color: "#EF7C1C",
  },
  {
    from: "Geumho",
    to: "Oksu",
    color: "#EF7C1C",
  },
  {
    from: "Oksu",
    to: "Apgujeong",
    color: "#EF7C1C",
  },
  {
    from: "Apgujeong",
    to: "Sinsa",
    color: "#EF7C1C",
  },
  {
    from: "Sinsa",
    to: "Jamwon",
    color: "#EF7C1C",
  },
  {
    from: "Jamwon",
    to: "Express Bus Terminal",
    color: "#EF7C1C",
  },

  // =====================================================
  // LINE 4
  // =====================================================

  // Seoul Station → Hoehyeon
  // Goes DOWN on the far-left side, so it does not cross Line 2.
  {
    from: "Seoul Station",
    to: "Hoehyeon",
    color: "#00A5DE",
    bends: [
      { x: 200, y: 900 },
    ],
  },

  // Hoehyeon → Myeong-dong
  {
    from: "Hoehyeon",
    to: "Myeong-dong",
    color: "#00A5DE",
  },

  // Myeong-dong → Chungmuro
  // Entire route stays BELOW Line 2.
  {
    from: "Myeong-dong",
    to: "Chungmuro",
    color: "#00A5DE",
    bends: [
      { x: 800, y: 900 },
      { x: 800, y: 900 },
    ],
  },

  // Chungmuro → Dongdaemun History & Culture Park
  // Travels right in its own corridor, then approaches
  // the transfer station from below.
  {
    from: "Chungmuro",
    to: "Dongdaemun History & Culture Park",
    color: "#00A5DE",
    bends: [
      { x: 1350, y: 900 },
      { x: 1350, y: 900 },
      { x: 1600, y: 900 },
    ],
  },

  // Dongdaemun History & Culture Park → Dongdaemun
  // Straight vertical connection between two real Line 4 transfers.
  {
    from: "Dongdaemun History & Culture Park",
    to: "Dongdaemun",
    color: "#00A5DE",
  },

  // Dongdaemun → Hyehwa
  {
    from: "Dongdaemun",
    to: "Hyehwa",
    color: "#00A5DE",
    bends: [
      { x: 1600, y: 280 },
    ],
  },

  // Hyehwa → Hansung Univ.
  {
    from: "Hyehwa",
    to: "Hansung Univ.",
    color: "#00A5DE",
  },

  // Hansung Univ. → Sungshin Women's Univ.
  {
    from: "Hansung Univ.",
    to: "Sungshin Women's Univ.",
    color: "#00A5DE",
  },

  // Sungshin Women's Univ. → Gireum
  {
    from: "Sungshin Women's Univ.",
    to: "Gireum",
    color: "#00A5DE",
  },

  // Gireum → Miasageori
  {
    from: "Gireum",
    to: "Miasageori",
    color: "#00A5DE",
  },

  // Miasageori → Mia
  {
    from: "Miasageori",
    to: "Mia",
    color: "#00A5DE",
  },

  // Mia → Suyu
  {
    from: "Mia",
    to: "Suyu",
    color: "#00A5DE",
  },

  // Suyu → Ssangmun
  {
    from: "Suyu",
    to: "Ssangmun",
    color: "#00A5DE",
  },

  // =====================================================
  // LINE 5
  // =====================================================

  {
    from: "Yeouido",
    to: "Yeouinaru",
    color: "#996CAC",
  },
  {
    from: "Yeouinaru",
    to: "Mapo",
    color: "#996CAC",
  },
  {
    from: "Mapo",
    to: "Gongdeok",
    color: "#996CAC",
  },
  {
    from: "Gongdeok",
    to: "Aeogae",
    color: "#996CAC",
  },
  {
    from: "Aeogae",
    to: "Chungjeongno",
    color: "#996CAC",
  },
  {
    from: "Chungjeongno",
    to: "Seodaemun",
    color: "#996CAC",
  },
  {
    from: "Seodaemun",
    to: "Gwanghwamun",
    color: "#996CAC",
  },

  // Gwanghwamun → Jongno 3-ga
  {
    from: "Gwanghwamun",
    to: "Jongno 3-ga",
    color: "#996CAC",
    bends: [
      { x: 1000, y: 340 },
      { x: 1000, y: 400 },
      { x: 1080, y: 400 },
    ],
  },

  // Jongno 3-ga → Euljiro 4-ga
  {
    from: "Jongno 3-ga",
    to: "Euljiro 4-ga",
    color: "#996CAC",
    bends: [
      { x: 1220, y: 520 },
      { x: 1220, y: 650 },
    ],
  },

  // Runs BELOW Line 2 instead of overlapping it
  {
    from: "Euljiro 4-ga",
    to: "Dongdaemun History & Culture Park",
    color: "#996CAC",
    bends: [
      { x: 1350, y: 820 },
      { x: 1500, y: 820 },
    ],
  },

  // Leaves DDP toward the right, avoiding Line 4
  {
    from: "Dongdaemun History & Culture Park",
    to: "Cheonggu",
    color: "#996CAC",
    bends: [
      { x: 1700, y: 800 },
      { x: 1700, y: 900 },
    ],
  },

  {
    from: "Cheonggu",
    to: "Singeumho",
    color: "#996CAC",
  },

  // =====================================================
  // LINE 6
  // =====================================================

  {
    from: "Yeonsinnae",
    to: "Dokbawi",
    color: "#CD7C2F",
  },
  {
    from: "Dokbawi",
    to: "Bulgwang",
    color: "#CD7C2F",
  },
  {
    from: "Bulgwang",
    to: "Yeokchon",
    color: "#CD7C2F",
  },
  {
    from: "Yeokchon",
    to: "Eungam",
    color: "#CD7C2F",
  },
  {
    from: "Eungam",
    to: "Saejeol",
    color: "#CD7C2F",
  },
  {
    from: "Saejeol",
    to: "Jeungsan",
    color: "#CD7C2F",
  },
  {
    from: "Jeungsan",
    to: "Digital Media City",
    color: "#CD7C2F",
  },
  {
    from: "Digital Media City",
    to: "World Cup Stadium",
    color: "#CD7C2F",
  },
  {
    from: "World Cup Stadium",
    to: "Mapo-gu Office",
    color: "#CD7C2F",
  },
  {
    from: "Mapo-gu Office",
    to: "Mangwon",
    color: "#CD7C2F",
  },
  {
    from: "Mangwon",
    to: "Hapjeong",
    color: "#CD7C2F",
  },
  {
    from: "Hapjeong",
    to: "Sangsu",
    color: "#CD7C2F",
  },
  {
    from: "Sangsu",
    to: "Gwangheungchang",
    color: "#CD7C2F",
  },
  {
    from: "Gwangheungchang",
    to: "Daeheung",
    color: "#CD7C2F",
  },
  {
    from: "Daeheung",
    to: "Gongdeok",
    color: "#CD7C2F",
    bends: [
      { x: 950, y: 980 },
      { x: 950, y: 850 },
      { x: 700, y: 850 },
      { x: 700, y: 120 },
    ],
  },

  // =====================================================
  // LINE 7
  // =====================================================

  {
    from: "Dobongsan",
    to: "Suraksan",
    color: "#747F00",
  },
  {
    from: "Suraksan",
    to: "Madeul",
    color: "#747F00",
  },
  {
    from: "Madeul",
    to: "Nowon",
    color: "#747F00",
  },
  {
    from: "Nowon",
    to: "Junggye",
    color: "#747F00",
  },
  {
    from: "Junggye",
    to: "Hagye",
    color: "#747F00",
  },
  {
    from: "Hagye",
    to: "Gongneung",
    color: "#747F00",
  },
  {
    from: "Gongneung",
    to: "Taereung",
    color: "#747F00",
  },
  {
    from: "Taereung",
    to: "Meokgol",
    color: "#747F00",
  },
  {
    from: "Meokgol",
    to: "Junghwa",
    color: "#747F00",
  },
  {
    from: "Junghwa",
    to: "Sangbong",
    color: "#747F00",
  },
  {
    from: "Sangbong",
    to: "Myeonmok",
    color: "#747F00",
  },
  {
    from: "Myeonmok",
    to: "Sagajeong",
    color: "#747F00",
  },
  {
    from: "Sagajeong",
    to: "Yongmasan",
    color: "#747F00",
  },
  {
    from: "Yongmasan",
    to: "Junggok",
    color: "#747F00",
  },
  {
    from: "Junggok",
    to: "Gunja",
    color: "#747F00",
  },
  {
    from: "Gunja",
    to: "Children's Grand Park",
    color: "#747F00",
  },
  {
    from: "Children's Grand Park",
    to: "Konkuk Univ.",
    color: "#747F00",
    bends: [
      { x: 3450, y: 1020 },
      { x: 3450, y: 900 },
      { x: 2850, y: 900 },
    ],
  },

  // =====================================================
  // LINE 8
  // =====================================================

  {
    from: "Amsa",
    to: "Cheonho",
    color: "#E6186C",
  },
  {
    from: "Cheonho",
    to: "Gangdong-gu Office",
    color: "#E6186C",
  },
  {
    from: "Gangdong-gu Office",
    to: "Mongchontoseong",
    color: "#E6186C",
  },
  {
    from: "Mongchontoseong",
    to: "Jamsil",
    color: "#E6186C",
    bends: [
      { x: 4250, y: 400 },
      { x: 3750, y: 400 },
      { x: 3750, y: 550 },
      { x: 3750, y: 650 },
    ],
  },
  {
    from: "Jamsil",
    to: "Seokchon",
    color: "#E6186C",
    bends: [
      { x: 3650, y: 900 },
    ],
  },
  {
    from: "Seokchon",
    to: "Songpa",
    color: "#E6186C",
  },
  {
    from: "Songpa",
    to: "Garak Market",
    color: "#E6186C",
  },
  {
    from: "Garak Market",
    to: "Munjeong",
    color: "#E6186C",
    bends: [
      { x: 4170, y: 990 },
    ],
  },
  {
    from: "Munjeong",
    to: "Jangji",
    color: "#E6186C",
  },
  {
    from: "Jangji",
    to: "Bokjeong",
    color: "#E6186C",
  },

  // =====================================================
  // LINE 9
  // =====================================================

  {
    from: "Gaehwa",
    to: "Gimpo Airport",
    color: "#BDB092",
  },
  {
    from: "Gimpo Airport",
    to: "Airport Market",
    color: "#BDB092",
  },
  {
    from: "Airport Market",
    to: "Sinbanghwa",
    color: "#BDB092",
  },
  {
    from: "Sinbanghwa",
    to: "Magongnaru",
    color: "#BDB092",
  },
  {
    from: "Magongnaru",
    to: "Yangcheon Hyanggyo",
    color: "#BDB092",
  },
  {
    from: "Yangcheon Hyanggyo",
    to: "Gayang",
    color: "#BDB092",
  },
  {
    from: "Gayang",
    to: "Jeungmi",
    color: "#BDB092",
  },
  {
    from: "Jeungmi",
    to: "Deungchon",
    color: "#BDB092",
  },
  {
    from: "Deungchon",
    to: "Yeomchang",
    color: "#BDB092",
  },
  {
    from: "Yeomchang",
    to: "Sinmokdong",
    color: "#BDB092",
  },
  {
    from: "Sinmokdong",
    to: "Seonyudo",
    color: "#BDB092",
  },
  {
    from: "Seonyudo",
    to: "Dangsan",
    color: "#BDB092",
  },
  {
    from: "Dangsan",
    to: "National Assembly",
    color: "#BDB092",
  },
  {
    from: "National Assembly",
    to: "Yeouido",
    color: "#BDB092",
    bends: [
      { x: 2850, y: 1480 },
      { x: 2850, y: 1420 },
      { x: 50, y: 1420 },
      { x: 50, y: 120 },
    ],
  },

  // =====================================================
  // SHINBUNDANG LINE
  // =====================================================

  {
    from: "Sinsa",
    to: "Nonhyeon",
    color: "#D31145",
    bends: [
      { x: 1700, y: 1380 },
      { x: 4300, y: 1380 },
      { x: 4300, y: 920 },
    ],
  },
  {
    from: "Nonhyeon",
    to: "Sinnonhyeon",
    color: "#D31145",
  },
  {
    from: "Sinnonhyeon",
    to: "Gangnam",
    color: "#D31145",
  },
  {
    from: "Gangnam",
    to: "Yangjae",
    color: "#D31145",
    bends: [
      { x: 4750, y: 700 },
      { x: 4750, y: 920 },
    ],
  },
  {
    from: "Yangjae",
    to: "Yangjae Citizen's Forest",
    color: "#D31145",
  },
  {
    from: "Yangjae Citizen's Forest",
    to: "Cheonggyesan",
    color: "#D31145",
  },
  {
    from: "Cheonggyesan",
    to: "Pangyo",
    color: "#D31145",
  },
  {
    from: "Pangyo",
    to: "Jeongja",
    color: "#D31145",
  },
  {
    from: "Jeongja",
    to: "Migeum",
    color: "#D31145",
  },
  {
    from: "Migeum",
    to: "Dongcheon",
    color: "#D31145",
  },
  {
    from: "Dongcheon",
    to: "Suji-gu Office",
    color: "#D31145",
  },
  {
    from: "Suji-gu Office",
    to: "Seongbok",
    color: "#D31145",
  },
  {
    from: "Seongbok",
    to: "Sanghyeon",
    color: "#D31145",
  },
  {
    from: "Sanghyeon",
    to: "Gwanggyo Jungang",
    color: "#D31145",
  },
  {
    from: "Gwanggyo Jungang",
    to: "Gwanggyo",
    color: "#D31145",
  },

  // =====================================================
  // SUIN-BUNDANG LINE
  // =====================================================

  {
    from: "Wangsimni",
    to: "Seoul Forest",
    color: "#F5A200",
    bends: [
      { x: 2100, y: 1180 },
    ],
  },
  {
    from: "Seoul Forest",
    to: "Apgujeong Rodeo",
    color: "#F5A200",
  },
  {
    from: "Apgujeong Rodeo",
    to: "Gangnam-gu Office",
    color: "#F5A200",
  },
  {
    from: "Gangnam-gu Office",
    to: "Seonjeongneung",
    color: "#F5A200",
  },
  {
    from: "Seonjeongneung",
    to: "Seolleung",
    color: "#F5A200",
    bends: [
      { x: 2850, y: 1140 },
      { x: 4100, y: 1140 },
    ],
  },
  {
    from: "Seolleung",
    to: "Hanti",
    color: "#F5A200",
    bends: [
      { x: 4370, y: 860 },
      { x: 4370, y: 1160 },
      { x: 3050, y: 1160 },
    ],
  },
  {
    from: "Hanti",
    to: "Dogok",
    color: "#F5A200",
  },
  {
    from: "Dogok",
    to: "Guryong",
    color: "#F5A200",
  },
  {
    from: "Guryong",
    to: "Gaepo-dong",
    color: "#F5A200",
  },
  {
    from: "Gaepo-dong",
    to: "Daemosan",
    color: "#F5A200",
  },
  {
    from: "Daemosan",
    to: "Suseo",
    color: "#F5A200",
  },
  {
    from: "Suseo",
    to: "Bokjeong",
    color: "#F5A200",
    bends: [
      { x: 4150, y: 1180 },
      { x: 4150, y: 1100 },
      { x: 3850, y: 1100 },
    ],
  },
  {
    from: "Bokjeong",
    to: "Moran",
    color: "#F5A200",
    bends: [
      { x: 4050, y: 1280 },
    ],
  },
  {
    from: "Moran",
    to: "Yatap",
    color: "#F5A200",
  },
  {
    from: "Yatap",
    to: "Imae",
    color: "#F5A200",
  },
  {
    from: "Imae",
    to: "Seohyeon",
    color: "#F5A200",
  },
  {
    from: "Seohyeon",
    to: "Sunae",
    color: "#F5A200",
  },
  {
    from: "Sunae",
    to: "Jeongja",
    color: "#F5A200",
    bends: [
      { x: 5650, y: 1280 },
      { x: 5650, y: 920 },
    ],
  },
  {
    from: "Jeongja",
    to: "Migeum",
    color: "#F5A200",
    bends: [
      { x: 5700, y: 940 },
      { x: 5800, y: 940 },
    ],
  },
  
  // =====================================================
  // GYEONGUI-JUNGANG LINE
  // =====================================================

  {
    from: "Digital Media City",
    to: "Gajwa",
    color: "#77C4A3",
    bends: [
      { x: 550, y: 1050 },
    ],
  },
  {
    from: "Gajwa",
    to: "Hongik Univ.",
    color: "#77C4A3",
  },
  {
    from: "Hongik Univ.",
    to: "Seogang Univ.",
    color: "#77C4A3",
  },
  {
    from: "Seogang Univ.",
    to: "Gongdeok",
    color: "#77C4A3",
    bends: [
      { x: 850, y: 870 },
      { x: 730, y: 870 },
      { x: 730, y: 100 },
    ],
  },
  {
    from: "Gongdeok",
    to: "Hyochang Park",
    color: "#77C4A3",
    bends: [
      { x: 670, y: 100 },
      { x: 670, y: 780 },
    ],
  },
  {
    from: "Hyochang Park",
    to: "Yongsan",
    color: "#77C4A3",
  },
  {
    from: "Yongsan",
    to: "Ichon",
    color: "#77C4A3",
    bends: [
      { x: 1250, y: 1050 },
    ],
  },
  {
    from: "Ichon",
    to: "Seobinggo",
    color: "#77C4A3",
  },
  {
    from: "Seobinggo",
    to: "Hannam",
    color: "#77C4A3",
  },
  {
    from: "Hannam",
    to: "Oksu",
    color: "#77C4A3",
    bends: [
      { x: 1850, y: 1070 },
    ],
  },
  {
    from: "Oksu",
    to: "Wangsimni",
    color: "#77C4A3",
    bends: [
      { x: 2050, y: 1150 },
      { x: 2050, y: 850 },
      { x: 2080, y: 850 },
    ],
  },
];