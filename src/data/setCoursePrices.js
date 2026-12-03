/**
 * 通学＋オンライン セット料金（SetCourse2.vue）で使う料金データ
 *
 * ・金額はすべて「税込」の通常料金（円）を数値で入力してください
 * ・割引後の料金（セット料金・追加料金）は自動で計算されます
 *     追加料金   = 通常料金 × (100 - discountRate)%
 *     セット料金 = オンライン講座の通常料金 + 通学講座の追加料金
 * ・料金を変更するときは、このファイルの数字だけ書き換えればOKです
 */
export default {
  // 追加講座の割引率（%）
  discountRate: 70,

  courses: {
    // 2級土木施工管理技士（dobokuS.vue）
    dobokuS: {
      school: { set: 46200, first: 36300, second: 19800 },
      online: { set: 44000, first: 33000, second: 19800 },
    },
    // 1級土木施工管理技士（dobokuF.vue）
    dobokuF: {
      school: { set: 46200, first: 36300, second: 19800 },
      online: { set: 44000, first: 33000, second: 19800 },
    },
    // 2級建築施工管理技士（KenchikuS.vue）
    kenchikuS: {
      school: { set: 46200, first: 36300, second: 18700 },
      online: { set: 44000, first: 33000, second: 19800 },
    },
    // 1級建築施工管理技士（KenchikuF.vue）
    kenchikuF: {
      school: { set: 46200, first: 36300, second: 19800 },
      online: { set: 44000, first: 33000, second: 19800 },
    },
    // 2級電気工事施工管理技士（DenkikoujiS.vue）
    denkikoujiS: {
      school: { set: 46200, first: 37400, second: 18150 },
      online: { set: 44000, first: 34100, second: 19800 },
    },
  },
};
