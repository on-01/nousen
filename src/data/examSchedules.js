/**
 * 施工管理技士の試験日程（ScheduleSekoukanri.vue）で使うデータ
 *
 * ・年度が変わったら、このファイルの年度・日付を書き換えればOKです
 * ・periods … 受付期間。to（締切日）は太字で表示されます
 *             method を入れると「インターネット」「書面」などの申込方法を日付の前に表示します
 * ・note    … 日付の下に小さく表示する補足（願書の販売開始日など）
 */
const KENSHU_CENTER = {
  name: "一般財団法人 全国建設研修センター",
  url: "https://www.jctc.jp/",
  department: "土木試験部",
  tel: "042-300-6860",
};

const KENSETSU_KIKIN = {
  name: "一般財団法人 建設業振興基金",
  url: "https://www.kensetsu-kikin.or.jp/",
  department: "試験研修本部",
  tel: "03-5473-1581",
};

const NOTE_APPLY =
  "※講座とは別に、受検申込みが必要です。必ず受付期間内にご自身でお申し込みください。";
const NOTE_GUIDE =
  "※受検資格や新規・再受検の区分により、申込方法が異なります。必ず試験実施機関の「受検の手引」をご確認ください。";
const NOTE_INTERNET =
  "※第一次検定だけを個人で受ける方は、前期・後期ともインターネットでお申し込みください。";

// 2級建築・2級電気工事は試験日程が共通
const KIKIN_2KYU = {
  application: [
    {
      labels: ["第一次検定のみ（前期）"],
      periods: [
        { method: "インターネット", from: "2月5日（金）", to: "2月26日（金）" },
      ],
    },
    {
      labels: ["第一次検定のみ（後期）"],
      periods: [
        { method: "インターネット", from: "6月29日（火）", to: "7月27日（火）" },
      ],
    },
    {
      labels: ["第一次・第二次検定（同時申込）", "第二次検定のみ"],
      periods: [
        { method: "インターネット", from: "6月29日（火）", to: "7月27日（火）" },
        { method: "書面", from: "7月13日（火）", to: "7月27日（火）" },
      ],
      note: "申請書販売開始　6月29日（火）",
    },
  ],
  exam: [
    { label: "第一次検定（前期）", date: "6月13日（日）" },
    { label: "第一次検定（後期）・第二次検定", date: "11月14日（日）" },
  ],
  result: [
    { label: "第一次検定（前期）", date: "7月13日（火）" },
    { label: "第一次検定（後期）", date: "12月24日（金）" },
    { label: "第二次検定", date: "令和10年2月7日（月）" },
  ],
  organization: KENSETSU_KIKIN,
  notes: [NOTE_APPLY, NOTE_INTERNET, NOTE_GUIDE],
};

export default {
  // 1級土木施工管理技士（dobokuF.vue）
  dobokuF: {
    title: "令和9年度 1級土木施工管理技士 試験日程",
    application: [
      {
        labels: ["第一次検定のみ（インターネットのみ）"],
        periods: [{ from: "3月23日（火）", to: "4月6日（火）" }],
      },
      {
        labels: ["第一次・第二次検定（同時申込）", "第二次検定のみ"],
        periods: [{ from: "3月23日（火）", to: "4月6日（火）" }],
        note: "申込用紙販売開始　3月5日（金）",
      },
    ],
    exam: [
      { label: "第一次検定", date: "7月4日（日）" },
      { label: "第二次検定", date: "10月3日（日）" },
    ],
    result: [
      { label: "第一次検定", date: "8月12日（木）" },
      { label: "第二次検定", date: "令和10年1月7日（金）" },
    ],
    organization: KENSHU_CENTER,
    notes: [
      NOTE_APPLY,
      NOTE_GUIDE,
      "※インターネット申込みでコンビニ払いを選べるのは4月3日（土）までです。払込期限は4月6日（火）です。",
    ],
  },

  // 2級土木施工管理技士（dobokuS.vue）
  dobokuS: {
    title: "令和9年度 2級土木施工管理技士 試験日程",
    application: [
      {
        labels: ["第一次検定のみ（前期）"],
        periods: [{ from: "3月3日（水）", to: "3月17日（水）" }],
      },
      {
        labels: [
          "第一次検定のみ（後期）",
          "第一次・第二次検定（同時申込）",
          "第二次検定のみ",
        ],
        periods: [{ from: "7月7日（水）", to: "7月21日（水）" }],
        note: "申込用紙販売開始　6月22日（火）",
      },
    ],
    exam: [
      { label: "第一次検定（前期）", date: "6月6日（日）" },
      { label: "第一次検定（後期）・第二次検定", date: "10月24日（日）" },
    ],
    result: [
      { label: "第一次検定（前期）", date: "7月6日（火）" },
      { label: "第一次検定（後期）", date: "12月2日（木）" },
      { label: "第二次検定", date: "令和10年2月2日（水）" },
    ],
    organization: KENSHU_CENTER,
    notes: [
      NOTE_APPLY,
      "※前期は種別「土木」に限ります。第一次検定だけを受ける方は、前期・後期ともインターネットでお申し込みください。",
      NOTE_GUIDE,
    ],
  },

  // 1級建築施工管理技士（KenchikuF.vue）
  kenchikuF: {
    title: "令和9年度 1級建築施工管理技士 試験日程",
    application: [
      {
        labels: ["第一次検定のみ（インターネットのみ）"],
        periods: [{ from: "2月12日（金）", to: "4月6日（火）" }],
      },
      {
        labels: ["第一次・第二次検定（同時申込）", "第二次検定のみ"],
        periods: [{ from: "2月12日（金）", to: "2月26日（金）" }],
        note: "申請書販売開始　1月29日（金）",
      },
    ],
    exam: [
      { label: "第一次検定", date: "7月18日（日）" },
      { label: "第二次検定", date: "10月17日（日）" },
    ],
    result: [
      { label: "第一次検定", date: "8月24日（火）" },
      { label: "第二次検定", date: "令和10年1月7日（金）" },
    ],
    organization: KENSETSU_KIKIN,
    notes: [
      NOTE_APPLY,
      NOTE_GUIDE,
      "※同時申込で第一次検定に合格した方は、8月24日（火）～9月7日（火）に第二次検定の受検手数料をお支払いください。",
    ],
  },

  // 2級建築施工管理技士（KenchikuS.vue）
  kenchikuS: {
    title: "令和9年度 2級建築施工管理技士 試験日程",
    ...KIKIN_2KYU,
  },

  // 2級電気工事施工管理技士（DenkikoujiS.vue）
  denkikoujiS: {
    title: "令和9年度 2級電気工事施工管理技士 試験日程",
    ...KIKIN_2KYU,
  },
};
