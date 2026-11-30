<template>
  <div class="setCourse">
    <p class="setCourse-title">{{ title }}</p>
    <div class="setCourse-inner">
      <p class="setCourse-text">
        その場で講師の授業を受けながら、オンラインで復習も可能。
        <br />
        より合格に近づきたい方におすすめのプランです！
      </p>
      <figure class="setCourse-image">
        <img
          src="../../assets/img/license_page/setcourse_online70.webp"
          alt="通学＋オンラインセット 共通のテキスト・同じ講義内容で追加する講座が70%割引"
        />
      </figure>

      <div class="scPrice">
        <p class="scPrice-head">料金<span class="scPrice-headSub">（税込）</span></p>

        <div class="scPrice-body">
          <!-- ===== 完全制覇セット ===== -->
          <p class="scSubHead"><span>完全制覇セット</span></p>

          <div v-for="row in setRows" :key="row.label" class="scSet">
            <p class="scSet-name">
              <span class="scSet-label">{{ row.label }}</span>
              <span class="scSet-plan">{{ row.plan }}</span>
            </p>
            <p class="scSet-price">
              <span class="scSet-before">
                <span class="scSet-normal">
                  通常
                  <del class="scDel">{{ num(row.normal) }}<span class="scYen">円</span></del>
                </span>
                <span class="scArrow" aria-hidden="true">▶</span>
              </span>
              <span class="scSet-after">
                <strong class="scNew">{{ num(row.price) }}<span class="scYen">円</span></strong>
                <span class="scBadge">セット割<br />＋追加割</span>
              </span>
            </p>
          </div>

          <!-- ===== 科目別の料金 ===== -->
          <p class="scSubHead"><span>科目別の料金</span></p>

          <div class="scTableWrap">
            <table class="scTable">
              <thead>
                <tr>
                  <th scope="col">科目</th>
                  <th scope="col">受講料（税込）</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="row in subjectRows" :key="row.label">
                  <th scope="row">{{ row.label }}</th>
                  <td>
                    <strong class="scTable-price">
                      <span v-if="row.each" class="scTable-each">各</span>{{ num(row.price) }}<span class="scYen">円</span>
                    </strong>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- ===== 後から追加 ===== -->
          <div class="scAdd">
            <p class="scAdd-title">
              <span class="scAdd-check" aria-hidden="true">
                <svg viewBox="0 0 24 24" class="scAdd-svg">
                  <circle cx="12" cy="12" r="12" fill="#1262b2" />
                  <path
                    d="M6.5 12.5l3.5 3.5 7.5-7.5"
                    fill="none"
                    stroke="#fff"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </span>
              <span class="scAdd-titleText"><span class="scAdd-marker">後からの追加も可能です！</span></span>
            </p>
            <p class="scAdd-desc">
              同じ科目の講座を
              <br />
              通常料金の<strong class="scAdd-rate">{{ discountRate }}%割引</strong>で追加できます。
            </p>
          </div>
        </div>
      </div>

      <ul class="scNotes">
        <li>※表示価格はすべて税込です。</li>
        <li>※教材および添削は共通のため、追加されません。</li>
      </ul>
    </div>
  </div>
</template>

<script>
  /**
   * 料金を変更するときは、ここの数字（税込・円）を書き換えてください
   */
  const PRICES = {
    // 後から追加するときの割引率（%）
    discountRate: 70,
    // 完全制覇セット
    sets: [
      { label: "【全科目】", plan: "完全制覇セット", normal: 276000, price: 175900 },
      { label: "【4科目】", plan: "完全制覇セット", normal: 251900, price: 161040 },
    ],
    // 科目別の料金（each: true で金額の前に「各」を表示）
    subjects: [
      { label: "基礎講座", price: 20350 },
      { label: "理論・電力・機械", price: 38940, each: true },
      { label: "法規", price: 20020 },
      { label: "模擬試験（1科目につき）", price: 8580 },
    ],
  };

  export default {
    props: {
      title: String,
    },
    data() {
      return {
        discountRate: PRICES.discountRate,
        setRows: PRICES.sets,
        subjectRows: PRICES.subjects,
      };
    },
    methods: {
      // 3桁区切り（「円」はテンプレート側で小さく表示）
      num(value) {
        return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      },
    },
  };
</script>

<style lang="scss" scoped>
  $blue: #1262b2;
  $navy: #0b3f80;
  $lightBlue: #e9f3fd;
  $orange: #ef6c00;
  $cream: #fff5dc;
  $gray: #777;
  $tableBorder: $blue;
  $tableHead: #dbeafb;

  .scPrice,
  .scPrice *,
  .scNotes {
    box-sizing: border-box;
  }

  .setCourse {
    width: 100%;
    background-color: #fff;
    z-index: 0;
    position: relative;
    font-family: "Meiryo", sans-serif;
  }
  .setCourse-inner {
    max-width: 1170px;
    margin: 0 auto;
    padding: 20px 40px;
  }
  .setCourse-title {
    line-height: 1.3;
    font-size: 28px;
    font-weight: 700;
    color: #fff;
    background-color: $blue;
    padding: 1rem;
    text-align: center;
    margin: 0;
  }
  .setCourse-text {
    font-size: 18px;
    font-weight: 700;
    line-height: 1.8;
    text-align: center;
    padding-top: 10px;
    margin: 0;
  }
  .setCourse-image {
    max-width: 700px;
    width: 100%;
    margin: 0 auto;
    margin-top: 24px;
    img {
      display: block;
      width: 100%;
      height: auto;
    }
  }

  /* 共通パーツ */
  .scYen {
    font-size: 0.65em;
    margin-left: 1px;
  }
  // 取り消し線は数字と「円」で高さがずれないよう、要素全体に1本で引く
  .scDel {
    position: relative;
    display: inline-block;
    color: $gray;
    text-decoration: none;
    &::after {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      top: 50%;
      height: 2px;
      margin-top: -1px;
      background-color: red;
    }
  }
  .scArrow {
    color: $blue;
    margin: 0 8px;
  }
  .scNew {
    color: $orange;
    font-size: 30px;
    font-weight: 700;
    line-height: 1.2;
  }

  /* 料金ブロック */
  .scPrice {
    max-width: 700px;
    margin: 48px auto 0;
    border: 1px solid #c9dcf2;
    border-radius: 8px;
    overflow: hidden;
  }
  .scPrice-head {
    margin: 0;
    padding: 10px;
    font-size: 24px;
    font-weight: 700;
    line-height: 1.3;
    color: #fff;
    text-align: center;
    background-color: $blue;
  }
  .scPrice-headSub {
    font-size: 16px;
  }
  .scPrice-body {
    padding: 4px 20px 20px;
    background-color: $lightBlue;
  }

  .scSubHead {
    display: flex;
    align-items: center;
    margin: 20px 0 12px;
    font-size: 22px;
    font-weight: 700;
    color: $blue;
    &::before,
    &::after {
      content: "";
      flex: 1;
      height: 2px;
      background-color: $blue;
    }
    span {
      padding: 0 16px;
    }
  }

  /* 完全制覇セット */
  .scSet {
    display: flex;
    align-items: center;
    padding: 10px 12px 10px 0;
    background-color: #fff;
    border-radius: 6px;
    overflow: hidden;
  }
  .scSet + .scSet {
    margin-top: 8px;
  }
  .scSet-name {
    display: flex;
    align-items: center;
    flex-shrink: 0;
    margin: 0;
  }
  .scSet-label {
    position: relative;
    height: 40px;
    margin-right: 26px;
    padding: 0 6px 0 12px;
    font-size: 18px;
    font-weight: 700;
    line-height: 40px;
    color: #fff;
    background-color: $navy;
    white-space: nowrap;
    // 右側の矢印（＞）部分
    &::after {
      content: "";
      position: absolute;
      top: 0;
      right: -12px;
      border-top: 20px solid transparent;
      border-bottom: 20px solid transparent;
      border-left: 12px solid $navy;
    }
  }
  .scSet-plan {
    font-size: 18px;
    font-weight: 700;
    white-space: nowrap;
  }
  .scSet-price {
    display: flex;
    flex-wrap: nowrap;
    white-space: nowrap;
    align-items: center;
    justify-content: flex-end;
    flex: 1;
    margin: 0 0 0 12px;
  }
  .scSet-before,
  .scSet-after {
    display: inline-flex;
    align-items: center;
    white-space: nowrap;
  }
  .scSet-normal {
    font-size: 15px;
    color: $gray;
  }
  .scBadge {
    margin-left: 8px;
    padding: 4px 8px;
    font-size: 12px;
    font-weight: 700;
    line-height: 1.3;
    color: #fff;
    text-align: center;
    background-color: $orange;
    border-radius: 6px;
  }

  /* 科目別の料金 */
  .scTableWrap {
    border: 1px solid $tableBorder;
    border-radius: 8px;
    overflow: hidden;
  }
  .scTable {
    width: 100%;
    border-collapse: collapse;
    th,
    td {
      padding: 8px 10px;
      border-right: 1px solid $tableBorder;
      border-bottom: 1px solid $tableBorder;
      text-align: center;
      vertical-align: middle;
      line-height: 1.4;
      background-color: #fff;
    }
    th:last-child,
    td:last-child {
      border-right: none;
    }
    tbody tr:last-child th,
    tbody tr:last-child td {
      border-bottom: none;
    }
    thead th {
      font-size: 17px;
      color: #333;
      background-color: $tableHead;
    }
    tbody th {
      width: 55%;
      font-size: 17px;
      color: #333;
      background-color: $cream;
    }
  }
  .scTable-price {
    font-size: 24px;
    color: $orange;
  }
  .scTable-each {
    font-size: 0.65em;
    margin-right: 4px;
  }

  /* 後から追加 */
  .scAdd {
    display: flex;
    align-items: center;
    margin-top: 20px;
    padding: 14px 20px;
    background-color: #fff;
    border-radius: 8px;
  }
  .scAdd-title {
    display: flex;
    align-items: center;
    flex-shrink: 0;
    margin: 0 20px 0 0;
    padding-right: 20px;
    border-right: 2px solid #c9dcf2;
  }
  .scAdd-check {
    display: inline-block;
    width: 28px;
    height: 28px;
    margin-right: 8px;
  }
  .scAdd-svg {
    display: block;
    width: 100%;
    height: 100%;
  }
  .scAdd-titleText {
    font-size: 22px;
    font-weight: 700;
    font-style: italic;
    line-height: 1.5;
    color: $blue;
  }
  // 黄色のマーカー線（インライン要素に引くので、折り返しても各行に付く）
  .scAdd-marker {
    padding: 0 2px;
    background: linear-gradient(transparent 65%, #ffe14d 65%);
    -webkit-box-decoration-break: clone;
    box-decoration-break: clone;
  }
  .scAdd-desc {
    margin: 0;
    font-size: 16px;
    line-height: 1.6;
  }
  .scAdd-rate {
    font-size: 24px;
    color: $orange;
  }

  .scNotes {
    max-width: 700px;
    margin: 12px auto 20px;
    padding: 0;
    list-style: none;
    font-size: 13px;
    line-height: 1.7;
    li {
      padding-left: 1em;
      text-indent: -1em;
    }
  }

  @media print, screen and (max-width: 768px) {
    .setCourse-inner {
      padding: 20px;
    }
    .setCourse-title {
      font-size: 20px;
    }
    .setCourse-text {
      font-size: 16px;
    }
    .scPrice {
      margin-top: 32px;
    }
    .scPrice-head {
      font-size: 18px;
    }
    .scPrice-headSub {
      font-size: 13px;
    }
    .scPrice-body {
      padding: 2px 12px 16px;
    }
    .scSubHead {
      margin: 16px 0 10px;
      font-size: 18px;
    }
    .scNew {
      font-size: 24px;
    }
    .scArrow {
      margin: 0 4px;
      font-size: 12px;
    }

    // セット行：上段にラベル＋プラン名、下段に料金
    .scSet {
      flex-direction: column;
      align-items: stretch;
      padding: 0 0 10px;
    }
    .scSet-name {
      margin-bottom: 6px;
    }
    .scSet-label {
      height: 34px;
      margin-right: 20px;
      font-size: 15px;
      line-height: 34px;
      &::after {
        right: -10px;
        border-top-width: 17px;
        border-bottom-width: 17px;
        border-left-width: 10px;
      }
    }
    .scSet-plan {
      font-size: 15px;
    }
    .scSet-price {
      justify-content: center;
      margin: 0;
    }
    .scSet-normal {
      font-size: 12px;
    }
    .scBadge {
      margin-left: 6px;
      padding: 3px 5px;
      font-size: 10px;
    }

    .scTable {
      th,
      td {
        padding: 6px 6px;
      }
      thead th,
      tbody th {
        font-size: 14px;
      }
    }
    .scTable-price {
      font-size: 20px;
    }

    .scAdd {
      flex-direction: column;
      padding: 14px 12px;
      text-align: center;
    }
    .scAdd-title {
      margin: 0 0 10px;
      padding: 0 0 10px;
      border-right: none;
      border-bottom: 2px solid #c9dcf2;
    }
    .scAdd-titleText {
      font-size: 19px;
    }
    .scAdd-desc {
      font-size: 15px;
    }
    .scAdd-rate {
      font-size: 21px;
    }
  }

  // 480px以下：「通常 ○○円 ▶」の下の行に、割引後の料金とバッジを回す
  @media screen and (max-width: 480px) {
    .scSet-price {
      flex-wrap: wrap;
    }
    .scSet-after {
      justify-content: center;
      width: 100%;
    }
  }
</style>
