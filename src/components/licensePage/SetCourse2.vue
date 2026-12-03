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

      <!-- ===== セット料金 ===== -->
      <div class="scPrice">
        <p class="scPrice-head">通学＋オンライン セット料金</p>

        <div class="scSet">
          <p class="scSet-label">{{ setRow.label }}</p>
          <div class="scSet-body">
            <p class="scSet-note">通学・オンラインの通常料金合計</p>
            <p class="scSet-price">
              <del class="scDel">{{ num(setRow.normal) }}<span class="scYen">円</span></del>
              <span class="scArrow" aria-hidden="true">▶</span>
              <span class="scSet-after">
                <strong class="scNew -large">{{ num(setRow.price) }}<span class="scYen">円</span></strong>
                <span class="scBadge">追加割</span>
              </span>
            </p>
          </div>
        </div>

        <p class="scSubHead"><span>コース別の料金</span></p>

        <div v-for="row in courseRows" :key="row.key" class="scCourse">
          <p class="scCourse-label">{{ row.label }}</p>
          <p class="scCourse-price">
            <span class="scCourse-normal">
              通常
              <del class="scDel">{{ num(row.normal) }}<span class="scYen">円</span></del>
            </span>
            <span class="scArrow" aria-hidden="true">▶</span>
            <strong class="scNew">{{ num(row.price) }}<span class="scYen">円</span></strong>
          </p>
        </div>

        <p class="scInfo">
          ※ セット料金は、<span class="-blue">オンライン講座に通学講座を追加した場合</span>の料金です。
        </p>
      </div>

      <!-- ===== 後から追加 ===== -->
      <div class="scAdd">
        <div class="scAdd-icons" aria-hidden="true">
          <div class="scAdd-icon">
            <svg viewBox="0 0 64 48" class="scAdd-svg">
              <rect x="10" y="4" width="44" height="30" rx="3" fill="#1262b2" />
              <rect x="14" y="8" width="36" height="22" fill="#fff" />
              <path d="M4 38h56l-4 6H8z" fill="#1262b2" />
            </svg>
            <span class="scAdd-chip">オンライン</span>
          </div>
          <span class="scAdd-plus">＋</span>
          <div class="scAdd-icon">
            <svg viewBox="0 0 64 48" class="scAdd-svg">
              <rect x="22" y="2" width="40" height="24" rx="2" fill="#1262b2" />
              <rect x="25" y="5" width="34" height="18" fill="#fff" />
              <circle cx="12" cy="9" r="5" fill="#1262b2" />
              <path d="M4 30c0-7 4-12 8-12s8 5 8 12z" fill="#1262b2" />
              <path d="M17 20l10-6" stroke="#1262b2" stroke-width="2.5" />
              <circle cx="30" cy="35" r="4" fill="#1262b2" />
              <circle cx="42" cy="35" r="4" fill="#1262b2" />
              <circle cx="54" cy="35" r="4" fill="#1262b2" />
              <path
                d="M24 47c0-5 3-7 6-7s6 2 6 7zM36 47c0-5 3-7 6-7s6 2 6 7zM48 47c0-5 3-7 6-7s6 2 6 7z"
                fill="#1262b2"
              />
            </svg>
            <span class="scAdd-chip">通 学</span>
          </div>
        </div>
        <div class="scAdd-text">
          <p class="scAdd-title">後からの追加も可能です！</p>
          <p class="scAdd-desc">
            同じコースを通常料金の<strong class="scAdd-rate">{{ rate }}%割引</strong>で追加できます。
          </p>
        </div>
      </div>

      <div class="scTableWrap">
        <table class="scTable">
          <thead>
            <tr>
              <th scope="col">コース</th>
              <th scope="col">通学追加</th>
              <th scope="col">オンライン追加</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in addRows" :key="row.key">
              <th scope="row">{{ row.label }}</th>
              <td>
                <strong class="scTable-price">{{ num(row.school.price) }}<span class="scYen">円</span></strong>
                <span class="scTable-normal">
                  (通常 {{ num(row.school.normal) }}<span class="scYen">円</span>)
                </span>
              </td>
              <td>
                <strong class="scTable-price">{{ num(row.online.price) }}<span class="scYen">円</span></strong>
                <span class="scTable-normal">
                  (通常 {{ num(row.online.normal) }}<span class="scYen">円</span>)
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <ul class="scNotes">
        <li>※表示価格はすべて税込です。</li>
        <li>※教材・添削は共通のため、追加提供はありません。</li>
        <li>
          ※通学講座とオンライン講座の内容は原則同じですが、会場によって講師や一部の講習内容が異なる場合があります。
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
  import PRICES from "../../data/setCoursePrices.js";

  const COURSE_KEYS = [
    { key: "set", label: "一次・二次セット" },
    { key: "first", label: "一次コース" },
    { key: "second", label: "二次コース" },
  ];

  export default {
    props: {
      title: String,
      // src/data/setCoursePrices.js の courses のキー（dobokuS など）
      course: {
        type: String,
        default: "dobokuS",
      },
    },
    computed: {
      rate() {
        return PRICES.discountRate;
      },
      prices() {
        return PRICES.courses[this.course] || PRICES.courses.dobokuS;
      },
      // 通学・オンラインそれぞれの追加料金
      addRows() {
        const p = this.prices;
        return COURSE_KEYS.map((c) => ({
          key: c.key,
          label: c.label,
          school: { normal: p.school[c.key], price: this.discount(p.school[c.key]) },
          online: { normal: p.online[c.key], price: this.discount(p.online[c.key]) },
        }));
      },
      // セット料金 = オンライン通常料金 + 通学追加料金
      rows() {
        return this.addRows.map((r) => ({
          key: r.key,
          label: r.label,
          normal: r.school.normal + r.online.normal,
          price: r.online.normal + r.school.price,
        }));
      },
      setRow() {
        return this.rows[0];
      },
      courseRows() {
        return this.rows.slice(1);
      },
    },
    methods: {
      discount(price) {
        return Math.round((price * (100 - this.rate)) / 100);
      },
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
  $cream: #fff8cc;
  $gray: #555;
  $tableBorder: $blue;
  $tableHead: #dbeafb;
  $tableRowHead: #fff5dc;

  .scPrice,
  .scPrice *,
  .scAdd,
  .scAdd *,
  .scTableWrap,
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
    margin: 0 12px;
  }
  .scYen {
    font-size: 0.65em;
    margin-left: 1px;
  }
  .scNew {
    color: $orange;
    font-size: 32px;
    font-weight: 700;
    line-height: 1.2;
  }
  .scNew.-large {
    font-size: 40px;
  }

  /* セット料金 */
  .scPrice {
    max-width: 700px;
    margin: 48px auto 0;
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
    border-radius: 8px 8px 0 0;
  }
  .scSet {
    display: flex;
    align-items: center;
    padding: 16px;
    background-color: $lightBlue;
    border-radius: 0 0 8px 8px;
  }
  .scSet-label {
    position: relative;
    flex-shrink: 0;
    height: 48px;
    margin: 0 28px 0 0;
    padding: 0 8px 0 16px;
    font-size: 20px;
    font-weight: 700;
    line-height: 48px;
    color: #fff;
    background-color: $navy;
    border-radius: 6px 0 0 6px;
    white-space: nowrap;
    // 右側の矢印（＞）部分
    &::after {
      content: "";
      position: absolute;
      top: 0;
      right: -14px;
      border-top: 24px solid transparent;
      border-bottom: 24px solid transparent;
      border-left: 14px solid $navy;
    }
  }
  .scSet-body {
    flex: 1;
  }
  .scSet-note {
    margin: 0;
    font-size: 14px;
  }
  .scSet-price {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    margin: 0;
    font-size: 24px;
  }
  // 割引後料金と「追加割」はセットで改行させる
  .scSet-after {
    display: inline-flex;
    align-items: center;
    white-space: nowrap;
  }
  .scBadge {
    margin-left: 12px;
    padding: 4px 10px;
    font-size: 28px;
    font-weight: 700;
    color: #fff;
    background-color: $orange;
    border-radius: 6px;
  }

  .scSubHead {
    display: flex;
    align-items: center;
    margin: 28px 0 12px;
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

  .scCourse + .scCourse {
    margin-top: 8px;
  }
  .scCourse {
    display: flex;
    align-items: stretch;
    border: 1px solid #c9dcf2;
    border-radius: 6px;
    overflow: hidden;
  }
  .scCourse-label {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 32%;
    margin: 0;
    padding: 8px;
    font-size: 20px;
    font-weight: 700;
    color: $navy;
    background-color: $lightBlue;
  }
  .scCourse-price {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    flex: 1;
    margin: 0;
    padding: 8px 16px;
    font-size: 18px;
  }
  .scCourse-normal {
    font-size: 20px;
  }

  .scInfo {
    margin: 24px 0 0;
    padding: 10px 16px;
    font-size: 15px;
    line-height: 1.6;
    text-align: center;
    background-color: $cream;
    border-radius: 8px;
    .-blue {
      color: $blue;
      font-weight: 700;
    }
  }

  /* 後から追加 */
  .scAdd {
    display: flex;
    align-items: center;
    max-width: 700px;
    margin: 24px auto 0;
    padding: 16px 20px;
    background-color: $lightBlue;
    border-radius: 8px;
  }
  .scAdd-icons {
    display: flex;
    align-items: center;
    flex-shrink: 0;
    padding-right: 20px;
    margin-right: 20px;
    border-right: 2px solid #c9dcf2;
  }
  .scAdd-icon {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .scAdd-svg {
    width: 64px;
    height: 48px;
  }
  .scAdd-chip {
    margin-top: 4px;
    padding: 2px 10px;
    font-size: 13px;
    font-weight: 700;
    color: #fff;
    background-color: $blue;
    border-radius: 4px;
    white-space: nowrap;
  }
  .scAdd-plus {
    margin: 0 8px 20px;
    font-size: 28px;
    font-weight: 700;
    color: $blue;
  }
  .scAdd-title {
    margin: 0 0 4px;
    font-size: 24px;
    font-weight: 700;
    color: $blue;
  }
  .scAdd-desc {
    margin: 0;
    font-size: 17px;
    line-height: 1.6;
  }
  .scAdd-rate {
    font-size: 26px;
    color: $orange;
  }

  /* 追加料金表 */
  .scTableWrap {
    max-width: 700px;
    margin: 16px auto 0;
    border: 1px solid $tableBorder;
    border-radius: 8px;
    overflow: hidden;
  }
  .scTable {
    width: 100%;
    border-collapse: collapse;
    th,
    td {
      padding: 8px 6px;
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
      font-size: 17px;
      color: #333;
      background-color: $tableRowHead;
    }
  }
  .scTable-price {
    display: block;
    font-size: 22px;
    color: $orange;
  }
  .scTable-normal {
    display: block;
    font-size: 14px;
    color: $gray;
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
    .scSet {
      flex-direction: column;
      align-items: stretch;
      padding: 12px;
      text-align: center;
    }
    .scSet-label {
      align-self: center;
      height: 36px;
      margin: 0 12px 8px 0;
      padding: 0 6px 0 12px;
      font-size: 17px;
      line-height: 36px;
      &::after {
        right: -12px;
        border-top-width: 18px;
        border-bottom-width: 18px;
        border-left-width: 12px;
      }
    }
    .scSet-after {
      display: flex;
      justify-content: center;
      width: 100%;
    }
    .scSet-price {
      justify-content: center;
      font-size: 17px;
    }
    .scNew {
      font-size: 24px;
    }
    .scNew.-large {
      font-size: 30px;
    }
    .scArrow {
      margin: 0 6px;
    }
    .scBadge {
      margin-left: 8px;
      font-size: 14px;
    }
    .scSubHead {
      font-size: 18px;
    }
    .scCourse-label {
      width: 34%;
      font-size: 15px;
      padding: 6px 4px;
    }
    .scCourse-price {
      padding: 6px 10px;
      font-size: 15px;
    }
    .scCourse-normal {
      font-size: 13px;
    }
    .scInfo {
      font-size: 13px;
      text-align: left;
    }
    .scAdd {
      flex-direction: column;
      padding: 16px;
      text-align: center;
    }
    .scAdd-icons {
      padding: 0 0 12px;
      margin: 0 0 12px;
      border-right: none;
      border-bottom: 2px solid #c9dcf2;
    }
    .scAdd-title {
      font-size: 19px;
    }
    .scAdd-desc {
      font-size: 15px;
    }
    .scAdd-rate {
      font-size: 21px;
    }
    .scTable {
      th,
      td {
        padding: 6px 3px;
      }
      thead th,
      tbody th {
        font-size: 13px;
      }
    }
    .scTable-price {
      font-size: 17px;
    }
    .scTable-normal {
      font-size: 11px;
    }
  }
</style>
