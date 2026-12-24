<template>
  <div class="lecture">
    <div class="lecture-inner -noPaddingTop">
      <!-- <div class="lecture-section">
        <figure class="lecture-image">
          <g-image :src="imagePath" :alt="altText" />
        </figure>
        <div class="lecture-description">
          <p class="lecture-title" v-html="title"></p>
          <p class="lecture-line"></p>
          <p class="lecture-bold" v-html="bold"></p>
          <p class="lecture-text">{{ text }}</p>
        </div>
      </div> -->
      <!-- <div class="lecture-section -bottom">
        <div class="lecture-book-images">
          <figure class="lecture-book-image">
            <g-image :src="imageBook1" :alt="altBook1" />
          </figure>
          <figure class="lecture-book-image">
            <g-image :src="imageBook2" :alt="altBook2" />
          </figure>
          <figure class="lecture-book-image">
            <g-image :src="imageBook3" :alt="altBook3" />
          </figure>
        </div>
        <div class="lecture-description">
          <p class="lecture-teacher" v-html="teacher"></p>
          <p class="lecture-profile" v-html="profile"></p>
        </div>
      </div> -->
      <div class="lecture-movie-wrap" v-if="movie">
        <p class="lecture-movie-description">{{ movieDescription }}</p>
        <div class="lecture-movie">
          <iframe
            width="560"
            height="315"
            :src="`https://www.youtube.com/embed/${movie}`"
            title="YouTube video player"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>
      </div>
      <div class="lecture-section">
        <figure class="lecture-image">
          <g-image :src="imagePath3" :alt="altText3" />
        </figure>
        <div class="lecture-description">
          <p class="lecture-title" v-html="title4"></p>
          <p class="lecture-line"></p>
          <p class="lecture-bold" v-html="bold"></p>
          <p class="lecture-text">{{ text3 }}</p>
          <div class="lecture-Wrapper">
            <p class="lecture-ito">
              <span>伊東秀紀 先生</span>
              <br />
              趣味：スポーツ観戦(小〜高校までサッカーを続けてました)
              <br />
              好きな食べ物：そば(特に駅中のそば屋が好きです)
              <br />
              <span>【受講生へ一言】</span>
              <br />
              如何に効率よく勉強し、端的に説明出来るかを意識して講義に臨んでいます。楽しく、真剣に勉強していきましょう。
            </p>
          </div>
        </div>
      </div>
      <!-- <div class="lecture-section -center">
        <figure class="lecture-image">
          <g-image :src="imagePath2" :alt="altText2" />
        </figure>
        <div class="lecture-description">
          <p class="lecture-title" v-html="title2"></p>
          <p class="lecture-line"></p>
          <p class="lecture-text">{{ text2 }}</p>
          <p class="lecture-title -small" v-html="title3"></p>
        </div>
      </div> -->
      <!-- <div class="lecture-section -center">
        <figure class="lecture-image">
          <img
            src="../../assets/img/license_page/doboku_s/doboku_lecture2.jpg"
            alt="2級建築施工管理技士 講習会 通信講座 web講座"
          />
        </figure>
        <div class="lecture-description">
          <p class="lecture-title">勉強計画を立てて最短合格へ</p>
          <p class="lecture-line"></p>
          <p class="lecture-text">
            勉強の計画を立てることは、勉強をスムーズに進めるために、とても効果的な方法だと言われています。
            <br />
            能センでは計画に沿った勉強で最短合格ができるように、勉強計画表をお渡ししています。
          </p>
          <p class="lecture-title -small">
            能センの教材、副教材全てが合格へと通じています！
          </p>
        </div>
      </div> -->
    </div>

    <div class="exam">
      <p class="exam-title">📚 合格サポートプログラム</p>
      <div class="exam-inner">
        <p class="exam-topHead">🟦 合格サポートプログラムとは？</p>
        <p class="exam-topText">
          はじめて受験される方でも安心して学習を進められるよう、計画的な学習支援・副教材・添削サポートを一体化したオリジナルプログラムです。
          <br />
          独学では難しい「短期合格の為の出題ポイント」や「経験記述の添削指導」なども含まれており、実力を着実に伸ばしながら合格を目指せます。
        </p>
        <!-- <ul>
          <li>
            <img
              src="../../assets/img/license_page/denken3/denken3_campaign_3.jpg"
              alt="2級建築施工管理技士 講習会 通信講座 web講座"
            />
            <div class="exam-textWrap">
              <p class="exam-head">
                Program①｜過去10年分の本試験問題で合格力を養成
              </p>
              <p class="exam-text">
                電験三種の試験突破には、過去の本試験問題を数多く解くことが極めて重要です。
                <br />
                本プログラムでは、実際に出題された過去10年分の本試験問題を進呈いたします。
                <br />
                通学・オンライン・通信講座すべての受講者が対象です。
                <br />
                実際の出題形式・難易度を体感しながら学習できるため、出題傾向の把握、頻出分野の分析、実戦力の強化に直結します。
                <br />
                ※本試験問題の提供には、メールアドレスのご登録が必要です。
              </p>
            </div>
          </li>
          <li>
            <img
              src="../../assets/img/license_page/denken3/denken3_campaign_4.jpg"
              alt="2級建築施工管理技士 講習会 通信講座 web講座"
            />
            <div class="exam-textWrap">
              <p class="exam-head">
                Program②｜出題傾向を分析し、効率的な学習を実現
              </p>
              <p class="exam-text">
                合格への近道は、「どこが出やすいか」を知ることから始まります。
                <br />
                本プログラムでは、過去10回分の本試験問題をもとに、出題傾向・出題形式の特徴を徹底分析。
                <br />
                科目ごと・分野ごとに出題内容を分類し、どこを重点的に学ぶべきかが一目でわかる資料をご提供します。
                <br />
                これにより、限られた時間でも効率よく合格に近づく戦略的な学習が可能になります。
                <br />
                <br />
                独学では見えづらい「試験の傾向」をつかみ、確実に得点源を増やしましょう。
              </p>
            </div>
          </li>
          <li>
            <img
              src="../../assets/img/license_page/denken3/denken3_exam_8.png"
              alt="2級建築施工管理技士 講習会 通信講座 web講座"
            />
            <div class="exam-textWrap">
              <p class="exam-head">Program③｜提出課題と終了試験で実力を可視化</p>
              <p class="exam-text">
                本プログラムでは、全4科目分の提出課題（通学・オンライン講座）および終了試験問題（通信講座）を通じて、学習の到達度を客観的に評価することが可能です。
                <br />
                これらの課題・試験問題は、各科目の理解度や知識の深さを測るように設計されており、ご自身の弱点や改善点を明確に把握できます。
                <br />
                <br />
                学習の進捗を確認しながら、着実に力をつけていける内容となっており、効果的な学習計画の立案にも役立つ構成です。
              </p>
            </div>
          </li>
          <li>
            <img
              src="../../assets/img/license_page/denken3/denken3_exam_9.png"
              alt="2級建築施工管理技士 講習会 通信講座 web講座"
            />
            <div class="exam-textWrap">
              <p class="exam-head">
                Program④｜最新の予想模擬試験＋ポイント解説で総仕上げ
              </p>
              <p class="exam-text">
                試験本番を想定した最新の予想模擬試験（全4科目対応）で、合格への最終確認を行います。
                <br />
                出題傾向を分析し、本試験で狙われるテーマに絞って作成した能センオリジナル模試です。
                <br />
                <br />
                <span>■ 模擬試験（問題）</span>
                <br />
                ・最新傾向を反映した実践的な予想問題
                <br />
                ・オンライン講座では、過去2年分の模試も受験可能
                <br />
                ・本番前の実力チェック・総仕上げに最適
                <br />
                <br />
                <span>■ 模擬試験（解答・解説）</span>
                <br />
                ・全問題に丁寧な解説つき解答を付属
                <br />
                ・各科目ごとに30分程度のポイント解説講座あり
                <br />
                ・オンライン講座では動画形式で視聴可能
                <br />
                ・弱点補強と理解定着を効率的にサポート
                <br>
                <br>
                <span>※オンライン講座では、問題・解答解説のPDFをダウンロード</span>
              </p>
            </div>
          </li>
        </ul> -->
      </div>
    </div>

    <div class="lecture-inner">
      <p class="book-title">最新の人気テキストを使用</p>
      <div class="lecture-section -book">
        <div class="book-wrap -left">
          <img
            src="../../assets/img/license_page/kenchiku_s/lecture-book1.png"
            alt="2級建築施工管理技士 講習会 通信講座 web講座"
          />
          <p class="book-text700 -first">【一次・二次コース】</p>
          <p class="book-text700">
            ２級建築施工管理技士 第一次・第二次検定合格ガイド
          </p>
          <p class="book-text">
            ２級建築施工管理技士のテキストランキングなどで常に上位を占めている翔泳社さんの参考書です。
            <br />
            「よく出るところだけを」という受験者のリクエストに応え、短時間で効率よく学習できるよう、必須の知識にポイントを絞ってコンパクトにまとめています。
            <br />
            そして、文章だけではポイントが理解しづらい項目について、構造などがイメージしやすいイラストや、現場感が伝わる写真を豊富に使って解説しています。
          </p>
        </div>
        <div class="book-wrap -right">
          <img
            src="../../assets/img/license_page/kenchiku_s/lecture-book2.webp"
            alt="2級建築施工管理技士 講習会 通信講座 web講座"
          />
          <p class="book-text700 -first">🎁 旧版テキストを無料プレゼント！</p>
          <p class="book-text">
            受講生の方には、最新テキストに加えて、以前の講座で使用していた実地試験対策テキストを無料進呈いたします。
            <br />
            ※学科テキストは在庫終了のため配布を終了しました。
          </p>
          <p class="book-text700">📘 プレゼント内容</p>
          <p class="book-text">
            1・2級 建築施工管理技士 実地編（第二次検定）
            <br />
            ・第1編　施工経験記述（1級・2級対応）
            <br />
            ・第2編　施工管理
            <br />
            ・第3編　法規
          </p>
          <p class="book-text700">✨ ここがポイント</p>
          <p class="book-text">
            ✅ 記述対策の演習量を増やせる
            <br />
            ✅ 視点の異なる解説で理解が深まる
            <br />
            ✅ 実質「教材2冊分」の内容
          </p>
        </div>
      </div>

      <h2 class="counterplan-title -top">第一次検定 試験対策</h2>
      <p class="prep-lead">
        <span>2級建築施工管理技士の第一次検定合格に向け、基礎学習から本試験対策まで充実した教材をご用意しています。</span>
      </p>
      <div class="prep-list">
        <div class="prep-item">
          <h3 class="prep-head">第一次検定 1日1問</h3>
          <div class="prep-body">
            <img
              class="prep-img"
              src="../../assets/img/license_page/kenchiku_s/ichiji_1nichi1mon_2kyu.webp"
              alt="2級建築施工管理技士 第一次検定 1日1問"
            />
            <div class="prep-info">
              <p class="prep-catch">
                <span>毎日の1問</span>で、合格に必要な<br class="prep-br-pc" /><span>基礎力</span>を身につける！
              </p>
              <ul class="prep-spec">
                <li><span class="prep-mark">◆</span> 問題数：全90問</li>
                <li><span class="prep-mark">◆</span> 解答解説付き</li>
              </ul>
            </div>
          </div>
          <p class="prep-text">
            2級建築施工管理技士の第一次検定対策として、能センが独自に作成した問題集です。毎日1問ずつ取り組むことで、重要知識の理解と定着を図ります。スキマ時間の学習や過去問演習前の基礎トレーニングにもおすすめです。
          </p>
        </div>
        <div class="prep-item">
          <h3 class="prep-head">過去問5年分</h3>
          <div class="prep-body">
            <img
              class="prep-img"
              src="../../assets/img/license_page/doboku_s/ichiji_kakomon.webp"
              alt="2級建築施工管理技士 第一次検定 過去問5年分"
            />
            <div class="prep-info">
              <p class="prep-catch">
                <span>過去問演習</span>で出題傾向と<br class="prep-br-pc" /><span>重要ポイント</span>を把握！
              </p>
              <ul class="prep-spec">
                <li><span class="prep-mark">◆</span> 過去問：5年分</li>
                <li><span class="prep-mark">◆</span> 解答解説付き</li>
              </ul>
            </div>
          </div>
          <p class="prep-text">
            2級建築施工管理技士の第一次検定対策として、過去5年分の試験問題と解答解説を受講生に進呈します。繰り返し問題を解くことで、出題傾向を把握し、重要分野の理解を深めます。
          </p>
        </div>
        <div class="prep-item">
          <h3 class="prep-head">第一次検定 提出課題</h3>
          <div class="prep-body">
            <img
              class="prep-img"
              src="../../assets/img/license_page/doboku_s/ichiji_teishutsu_kadai.webp"
              alt="2級建築施工管理技士 第一次検定 提出課題"
            />
            <div class="prep-info">
              <p class="prep-catch">
                <span>100点満点で</span><br class="prep-br-pc" /><span>QUOカード</span>を<span>プレゼント！</span>
              </p>
              <ul class="prep-spec">
                <li><span class="prep-mark">◆</span> 試験時間：50分</li>
                <li><span class="prep-mark">◆</span> 問題数：全20問</li>
                <li><span class="prep-mark">◆</span> 解答解説付き</li>
              </ul>
            </div>
          </div>
          <p class="prep-text">
            第一次検定の学習成果を確認し、現在の理解度や苦手分野を把握するための実力診断課題です。解答をご提出いただき、全問正解された方にはQUOカードをプレゼントします。
          </p>
        </div>
        <div class="prep-item">
          <h3 class="prep-head">第一次検定 予想模擬試験（2回分）</h3>
          <div class="prep-body">
            <img
              class="prep-img"
              src="../../assets/img/license_page/kenchiku_s/ichiji_mogi_2kyu.webp"
              alt="2級建築施工管理技士 第一次検定 予想模擬試験（2回分）"
            />
            <div class="prep-info">
              <p class="prep-catch">
                🟨 <span>第1回</span>で<span>弱点</span>を発見！<br class="prep-br-pc" />🟨 <span>第2回</span>で<span>成果</span>を確認！
              </p>
              <ul class="prep-spec">
                <li><span class="prep-mark">◆</span> 試験時間：150分</li>
                <li><span class="prep-mark">◆</span> 問題数：各回50問（40問解答）</li>
                <li><span class="prep-mark">◆</span> 解答解説付き</li>
              </ul>
            </div>
          </div>
          <p class="prep-text">
            2級建築施工管理技士の第一次検定対策として、過去の出題傾向を分析し、能セン独自の予想模擬試験を2回分ご用意しました。本試験を想定した時間配分の練習や、実力の最終確認にご活用ください。
          </p>
        </div>
      </div>
      <h2 class="counterplan-title">第二次検定 試験対策</h2>
      <p class="prep-lead">
        <span>2級建築施工管理技士の第二次検定合格に向け、記述問題の演習から施工経験記述対策までサポートします。</span>
      </p>
      <div class="prep-list">
        <div class="prep-item">
          <h3 class="prep-head">第二次検定 1日1問</h3>
          <div class="prep-body">
            <img
              class="prep-img"
              src="../../assets/img/license_page/kenchiku_s/niji_1nichi1mon_2kyu.webp"
              alt="2級建築施工管理技士 第二次検定 1日1問 全60問 解答解説付き"
            />
            <div class="prep-info">
              <p class="prep-catch">
                <span>毎日の1問</span>で、第二次検定の<br class="prep-br-pc" /><span>実践力</span>を身につける！
              </p>
              <ul class="prep-spec">
                <li><span class="prep-mark">◆</span> 問題数：全60問</li>
                <li><span class="prep-mark">◆</span> 解答解説付き</li>
              </ul>
            </div>
          </div>
          <p class="prep-text">
            2級建築施工管理技士の第二次検定対策として、能センが独自に作成した問題集です。記述・語句・計算問題を毎日1問ずつ演習することで、知識の定着と実践力の向上を図ります。
          </p>
        </div>
        <div class="prep-item">
          <h3 class="prep-head">過去問5年分</h3>
          <div class="prep-body">
            <img
              class="prep-img"
              src="../../assets/img/license_page/kenchiku_s/niji_kakomon5_2kyu.webp"
              alt="2級建築施工管理技士 第二次検定 過去問5年分 解答解説付き"
            />
            <div class="prep-info">
              <p class="prep-catch">
                <span>過去問演習</span>で出題傾向と<br class="prep-br-pc" /><span>記述のポイント</span>を把握！
              </p>
              <ul class="prep-spec">
                <li><span class="prep-mark">◆</span> 過去問：5年分</li>
                <li><span class="prep-mark">◆</span> 解答解説付き</li>
              </ul>
            </div>
          </div>
          <p class="prep-text">
            2級建築施工管理技士の第二次検定対策として、過去5年分の試験問題と解答解説を受講生に進呈します。出題傾向や重要ポイントを把握し、知識問題や記述問題の対策にご活用いただけます。
          </p>
        </div>
        <div class="prep-item -wide">
          <h3 class="prep-head">最短1日！施工経験記述の通信添削</h3>
          <div class="prep-body">
            <img
              class="prep-img"
              src="../../assets/img/license_page/doboku_s/keikenkijutsu_tensaku.webp"
              alt="2級建築施工管理技士 第二次検定 施工経験記述の通信添削 PDF提出で最短1日返却"
            />
            <div class="prep-info">
              <p class="prep-catch">
                <span>専門講師</span>が<span>施工経験記述</span>を添削指導します！
              </p>
              <div class="prep-cols">
                <div class="prep-col">
                  <p class="prep-subhead">二次コースの特長</p>
                  <ul class="prep-spec">
                    <li><span class="prep-mark">◆</span> 講座料金に添削1回分を含む</li>
                    <li><span class="prep-mark">◆</span> 追加添削：1回2,750円（税込）</li>
                    <li><span class="prep-mark">◆</span> 専用プリントで簡単に提出</li>
                    <li><span class="prep-mark">◆</span> PDF提出なら最短1日で返却可能</li>
                  </ul>
                </div>
                <div class="prep-col">
                  <p class="prep-subhead">経験記述添削のみのサービス</p>
                  <ul class="prep-spec">
                    <li><span class="prep-mark">◆</span> 料金：4,180円（税込）</li>
                    <li><span class="prep-mark">◆</span> 内容：添削1回＋二次試験対応テキスト</li>
                    <li><span class="prep-mark">◆</span> 講座受講なしでも利用可能</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <p class="prep-text">
            専門講師による丁寧な個別添削とアドバイスで、施工経験記述対策をサポートします。<b>建築・躯体・仕上げの全3種別に対応しています。</b>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    props: {
      title: String,
      title2: String,
      title3: String,
      title4: String,
      text: String,
      text2: String,
      text3: String,
      bold: String,
      imagePath: String,
      imagePath2: String,
      imagePath3: String,
      teacher: String,
      profile: String,
      imageBook1: String,
      imageBook2: String,
      imageBook3: String,
      altText: String,
      altText2: String,
      altText3: String,
      altBook1: String,
      altBook2: String,
      altBook3: String,
      movie: String,
      movieDescription: String,
    },
  };
</script>

<style lang="scss" scoped>
  .lecture {
    width: 100%;
    background-color: #fff;
    margin: 0 auto;
    font-family: "メイリオ", sans-serif;
  }
  .lecture-inner {
    max-width: 1170px;
    width: 100%;
    padding: 30px 0 0;
    margin: 0 auto;
    &.-noPaddingTop {
      padding-top: 0;
      // 子要素の上マージンが外にはみ出し下地が見えるのを防ぐ
      .lecture-movie-description {
        margin-top: 0;
        padding-top: 1em;
      }
    }
  }

  .lecture-movie-wrap {
    width: 800px;
    margin: 0 auto;
    padding: 0 3em 5rem;
    @media print, screen and (max-width: 1001px) {
      width: 90%;
      padding: 0rem 0rem 2rem;
    }
  }
  .lecture-movie-description {
    line-height: 1.3;
    font-size: 20px;
    font-weight: 700;
    text-align: center;
    @media print, screen and (max-width: 560px) {
      font-size: 16px;
    }
  }
  .lecture-movie {
    position: relative;
    width: 100%;
    height: 0px;
    padding-top: 56.25%;
  }
  .lecture-movie iframe {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
  }

  .lecture-section {
    display: flex;
    justify-content: space-between;
  }
  .lecture-section.-center {
    flex-direction: row-reverse;
    margin-top: 40px;
    .lecture-description {
      margin-left: 40px;
      padding-right: 0;
    }
    .lecture-image {
      width: 38%;
      img {
        width: 50%;
        margin-left: 100px;
      }
    }
  }
  .lecture-section.-bottom {
    margin-top: 18px;
    padding-bottom: 40px;
  }

  .lecture-section.-book {
    column-gap: 20px;
    row-gap: 50px;
    margin-top: 80px;
    padding-left: 20px;
    padding-right: 20px;

    @media print, screen and (max-width: 1000px) {
      width: 90%;
      margin: 40px auto 0;
    }
  }

  .book-title {
    font-size: 28px;
    font-weight: 700;
    text-align: center;
    margin: 30px 20px 0;
    border-bottom: solid 3px #1262b2;
  }

  .book-wrap {
    width: 50%;
    @media print, screen and (max-width: 1000px) {
      width: 100%;
    }
    p {
      margin: 0;
    }
    img {
      display: block;
      margin: 0 auto;
    }
  }

  .book-wrap.-left {
    img {
      width: 40%;
      @media print, screen and (max-width: 1000px) {
        width: 50%;
      }
    }
  }
  .book-wrap.-right {
    img {
      width: 87%;
      @media print, screen and (max-width: 1000px) {
        width: 80%;
      }
    }
  }

  .book-text700 {
    font-weight: 700;
  }

  .book-text700.-first {
    font-weight: 700;
    margin-top: 10px;

    @media print, screen and (max-width: 1000px) {
      margin-top: 30px;
    }
  }

  .lecture-section.-counterplan {
    padding: 0 20px;
    column-gap: 20px;
    @media print, screen and (max-width: 1000px) {
      flex-direction: column;
      width: 90%;
      margin: 0 auto;
    }
    .counterplan-wrap {
      width: calc(100% / 2);
      @media print, screen and (max-width: 1000px) {
        width: 100%;
      }
    }
  }

  .lecture-section.-counterplan2 {
    padding: 0 20px;
    column-gap: 20px;
    @media print, screen and (max-width: 1000px) {
      flex-direction: column;
      width: 90%;
      margin: 0 auto;
    }
    .counterplan-wrap {
      width: calc(100% / 2);
      img {
        display: block;
        margin: 0 auto;
      }
      @media print, screen and (max-width: 1000px) {
        width: 100%;
      }
    }
    .counterplan-img.-first {
      width: 63%;
    }
    .counterplan-img.-second {
      width: 63%;
    }
  }

  .prep-lead {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    font-weight: 700;
    line-height: 1.6;
    margin: 19px 20px 0;
    &::before,
    &::after {
      content: "";
      flex: 0 0 60px;
      height: 2px;
      background: #1262b2;
    }
    &::before {
      margin-right: 16px;
    }
    &::after {
      margin-left: 16px;
    }
    @media print, screen and (max-width: 1000px) {
      width: 90%;
      margin: 19px auto 0;
      &::before,
      &::after {
        flex-basis: 20px;
      }
      &::before {
        margin-right: 10px;
      }
      &::after {
        margin-left: 10px;
      }
    }
  }

  .prep-list {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    padding: 0 20px;
    margin-top: -8px;
    @media print, screen and (max-width: 1000px) {
      display: block;
      width: 90%;
      padding: 0;
      margin: -8px auto 0;
    }
  }

  .prep-item {
    width: calc((100% - 20px) / 2);
    box-sizing: border-box;
    border: 1px solid #ddd;
    border-radius: 12px;
    overflow: hidden;
    padding: 20px;
    margin-top: 20px;
    @media print, screen and (max-width: 1000px) {
      width: 100%;
      padding: 16px;
    }
  }

  .prep-head {
    font-size: 22px;
    font-weight: 700;
    color: #1262b2;
    text-align: center;
    line-height: 1.5;
    background: #f2f7fb;
    padding: 10px 20px;
    margin: -20px -20px 16px;
    @media print, screen and (max-width: 1000px) {
      font-size: 20px;
      padding: 10px 16px;
      margin: -16px -16px 16px;
    }
  }

  .prep-body {
    display: flex;
    align-items: flex-start;
    @media print, screen and (max-width: 1000px) {
      display: block;
    }
  }

  .prep-img {
    display: block;
    width: 60%;
    height: auto;
    flex-shrink: 0;
    @media print, screen and (max-width: 1000px) {
      width: 100%;
      max-width: 460px;
      margin: 0 auto;
    }
  }

  .prep-info {
    flex: 1;
    min-width: 0;
    padding-left: 16px;
    @media print, screen and (max-width: 1000px) {
      padding-left: 0;
      margin-top: 12px;
    }
  }

  .prep-catch {
    font-size: 16px;
    font-weight: 700;
    line-height: 1.6;
    display: inline-block;
    vertical-align: top;
    color: #000;
    background: #ffff8d;
    border-radius: 8px;
    padding: 10px 12px 7px;
    margin: 0;
    span {
      color: red;
    }
    .prep-br-pc {
      @media print, screen and (max-width: 1000px) {
        display: none;
      }
    }
  }

  .prep-list .prep-spec {
    list-style: none;
    padding: 0;
    margin: 8px 0 0;
    li {
      display: block;
      font-size: 16px;
      font-weight: 700;
      line-height: 1.5;
      margin: 0;
      padding: 0;
    }
    .prep-mark {
      color: #1262b2;
    }
  }

  .prep-item.-wide {
    width: 100%;
    .prep-img {
      width: calc((100% - 60px) * 0.3);
      @media print, screen and (max-width: 1000px) {
        width: 100%;
      }
    }
  }

  .prep-cols {
    display: flex;
    margin-top: 12px;
    @media print, screen and (max-width: 1000px) {
      display: block;
    }
  }

  .prep-col {
    flex: 1;
    min-width: 0;
    & + & {
      border-left: 1px solid #ddd;
      padding-left: 20px;
      margin-left: 20px;
      @media print, screen and (max-width: 1000px) {
        border-left: none;
        padding-left: 0;
        margin-left: 0;
        margin-top: 12px;
      }
    }
    .prep-spec {
      margin-top: 4px;
    }
  }

  .prep-subhead {
    font-size: 16px;
    font-weight: 700;
    line-height: 1.5;
    color: #1262b2;
    margin: 0;
  }

  .prep-text {
    font-size: 16px;
    line-height: 1.6;
    margin: 14px 0 0;
  }
  .prep-text b {
    font-weight: 700;
  }

  .counterplan-title {
    font-size: 28px;
    font-weight: 700;
    text-align: center;
    margin: 30px 20px 0;
    background-color: #1262b2;
    color: white;
    box-shadow: 0 5px 1px #1262b2;
  }

  .counterplan-title.-top {
    margin-top: 60px;
  }

  .counterplan-wrap {
    width: calc(100% / 3);
    img {
      display: block;
      margin: 0 auto;
    }
    @media print, screen and (max-width: 1000px) {
      width: 100%;
    }
  }

  .counterplan-head {
    font-weight: 700;
    font-size: 20px;
    // padding-bottom: 10px;
    // border-bottom: 2px solid #249ef0;
    text-align: center;
    margin: 40px 0 5px;
  }

  .counterplan-text-wrap {
    width: 100%;
    margin: 0 auto;
    max-width: 400px;
  }

  .counterplan-text {
    margin: 0;
    line-height: 1.5;
    span {
      font-weight: 700;
    }
  }

  .counterplan-text.-bold {
    font-weight: 700;
    margin-top: 30px;
  }

  .counterplan-text.-yellow {
    background: #ffff8d;
    font-weight: 700;
    display: inline-block;
    line-height: 1;
    margin-top: 20px;
  }

  .counterplan-img.-first {
    width: 63%;
  }

  .counterplan-img.-second {
    width: 51%;
  }

  .counterplan-img.-third {
    width: 57%;
  }

  .lecture-image {
    width: 48%;
  }
  .lecture-description {
    width: 48%;
    padding-right: 20px;
  }

  .lecture-title {
    font-size: 28px;
    font-weight: bold;
    text-align: center;
    margin-top: 0;
    margin-bottom: 0;
  }
  .lecture-title.-small {
    font-size: 16px;
    line-height: 1.6;
    text-align: left;
  }
  .lecture-line {
    width: 20%;
    height: 4px;
    background: #ff843a;
    margin: 20px auto 20px;
    border-radius: 8px;
  }
  .lecture-text,
  .lecture-bold {
    font-size: 16px;
    line-height: 2;
  }

  .lecture-text {
    margin-top: 0;
  }

  .lecture-bold {
    font-weight: bold;
    margin-bottom: 0;
  }

  .lecture-book-images {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 48%;
    margin-block-start: 1em;
    margin-block-end: 1em;
    margin-inline-start: 40px;
    margin-inline-end: 40px;
  }
  .lecture-book-image {
    width: 28%;
    margin: 0;
  }
  .lecture-teacher {
    font-size: 18px;
    font-weight: 700;
    margin: 0;
  }
  .lecture-profile {
    font-size: 16px;
    line-height: 1.6;
    margin: 0;
  }
  .add {
    padding: 10px 30px 40px;
  }
  .add-wrapper {
    max-width: 755px;
    margin: 0 auto;
  }
  .add-text1 {
    font-size: 18px;
    font-weight: 700;
    margin: 0;
  }
  .add-text2 {
    font-size: 16px;
    line-height: 1.6;
    margin: 0;
  }

  .add-title {
    font-size: 28px;
    font-weight: 700;
    line-height: 1;
    text-align: center;
    color: #000;
    border: 2px solid #1da1f2;
    padding: 8px 0;
    margin: 36px 0 12px;
  }

  @media print, screen and (max-width: 1000px) {
    .lecture-section {
      flex-wrap: wrap;
    }

    .lecture-section.-center {
      justify-content: center;
      .lecture-description {
        margin-left: auto;
      }
      .lecture-image {
        width: 50%;
        img {
          width: 100%;
          margin-left: 0;
        }
      }
    }

    .lecture-image {
      width: 100%;
    }
    .lecture-description {
      width: 90%;
      margin-top: 20px;
      padding-right: 0;
      margin: 18px auto;
    }
    .lecture-book-images {
      width: 90%;
      margin: 0 auto;
    }

    .lecture-title {
      font-size: 24px;
    }
    .lecture-text,
    .lecture-bold {
      font-size: 16px;
      line-height: 1.6;
    }
    .add {
      padding: 0 20px 30px;
    }
  }

  .lecture-wrapper {
    margin-top: 20px;
  }
  .lecture-ito {
    span {
      font-weight: 700;
    }
  }
  .exam {
    background-color: #fff;
    margin: 50px auto 0;
    z-index: 0;
    position: relative;
    font-family: "メイリオ", sans-serif;
  }
  .exam-inner {
    max-width: 1110px;
    padding: 30px 30px 0;
    margin: 0 auto;
    @media print, screen and (max-width: 1000px) {
      padding-left: 20px;
      padding-right: 20px;
    }
  }

  .exam-title {
    font-size: 28px;
    font-weight: 700;
    line-height: 1;
    text-align: center;
    color: #fff;
    background-color: #1262b2;
    padding: 16px 0;
    margin: 50px 0 0;
  }

  .exam-topHead {
    margin: 0 0 20px;
    line-height: 1.5;
    font-weight: 700;
    font-size: 18px;
  }
  .exam-topText {
    margin: 0;
    line-height: 1.5;
  }

  ul {
    list-style: none;
  }

  li {
    display: flex;
    column-gap: 20px;
    @media print, screen and (max-width: 1000px) {
      flex-direction: column;
    }
    img {
      width: 40%;
      object-fit: cover;
      height: 308px;
      @media print, screen and (max-width: 1000px) {
        width: 100%;
        height: auto;
        display: block;
        margin-bottom: 20px;
      }
    }
  }

  li:not(:first-of-type) {
    margin-top: 40px;
  }

  .exam-textWrap {
    width: 60%;
    @media print, screen and (max-width: 1000px) {
      width: 100%;
    }
  }

  .exam-head {
    font-size: 18px;
    font-weight: 700;
    margin: 0;
  }
  .exam-text {
    margin: 10px 0 0;
    line-height: 1.5;

    span {
      font-size: 18px;
      font-weight: 700;
    }
  }
</style>
