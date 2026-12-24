<template>
  <div class="schedule">
    <p class="schedule-title">{{ schedule.title }}</p>
    <div class="schedule-inner">
      <table class="schedule-table">
        <tbody>
          <tr
            v-for="(row, index) in schedule.application"
            :key="`application-${index}`"
          >
            <th v-if="index === 0" :rowspan="schedule.application.length">
              受検申込み
              <br />
              受付期間
            </th>
            <td class="schedule-label">
              <p v-for="label in row.labels" :key="label">{{ label }}</p>
            </td>
            <td>
              <p v-for="(period, i) in row.periods" :key="i">
                <span v-if="period.method" class="schedule-method">
                  {{ period.method }}
                </span>
                <span class="schedule-period">
                  {{ period.from }}～<b>{{ period.to }}</b>
                </span>
              </p>
              <p v-if="row.note" class="schedule-sub">{{ row.note }}</p>
            </td>
          </tr>
          <tr v-for="(row, index) in schedule.exam" :key="`exam-${index}`">
            <th v-if="index === 0" :rowspan="schedule.exam.length">試験日</th>
            <td class="schedule-label">{{ row.label }}</td>
            <td>{{ row.date }}</td>
          </tr>
          <tr v-for="(row, index) in schedule.result" :key="`result-${index}`">
            <th v-if="index === 0" :rowspan="schedule.result.length">
              合格発表
            </th>
            <td class="schedule-label">{{ row.label }}</td>
            <td>{{ row.date }}</td>
          </tr>
          <tr>
            <th>実施機関</th>
            <td colspan="2">
              <p>
                <a :href="schedule.organization.url">
                  {{ schedule.organization.name }}
                </a>
              </p>
              <p class="schedule-sub">
                {{ schedule.organization.department }}　TEL
                <b>{{ schedule.organization.tel }}</b>
              </p>
            </td>
          </tr>
        </tbody>
      </table>
      <p v-for="note in schedule.notes" :key="note" class="schedule-note">
        {{ note }}
      </p>
    </div>
  </div>
</template>

<script>
  import examSchedules from "@/data/examSchedules.js";

  export default {
    props: {
      course: {
        type: String,
        required: true,
      },
    },
    computed: {
      schedule() {
        return examSchedules[this.course];
      },
    },
  };
</script>

<style lang="scss" scoped>
  .schedule {
    max-width: 1027px;
    width: 100%;
    background-color: #fff;
    margin: 0 auto;
    z-index: 0;
    position: relative;
    font-family: "Meiryo", sans-serif;
    font-size: 16px;
    color: #000;
    @media print, screen and (max-width: 1000px) {
      width: 90%;
    }
    p {
      margin: 0;
    }
    b {
      font-weight: 700;
    }
  }

  .schedule .schedule-title {
    line-height: 1.3;
    font-size: 28px;
    font-weight: 700;
    color: #fff;
    background-color: #1262b2;
    padding: 1rem;
    text-align: center;
    box-shadow: 0 5px 1px #006bad;
    @media print, screen and (max-width: 1110px) {
      font-size: 20px;
    }
  }

  .schedule-inner {
    padding: 40px 10px 60px;
    max-width: 950px;
    margin: 0 auto;
    box-sizing: border-box;
    @media print, screen and (max-width: 1110px) {
      padding: 20px;
    }
    @media print, screen and (max-width: 560px) {
      padding: 20px 8px;
    }
  }

  .schedule-table {
    width: 100%;
    margin-bottom: 14px;
    border-collapse: collapse;
    line-height: 1.6;
    th,
    td {
      border: 1px solid #000;
      vertical-align: middle;
    }
    th {
      width: 17%;
      padding: 12px 8px;
      background: #1262b2;
      color: #fff;
      font-size: 18px;
      font-weight: 700;
      text-align: center;
    }
    td {
      padding: 12px 14px;
      text-align: left;
    }
    .schedule-label {
      width: 36%;
    }
    @media print, screen and (max-width: 768px) {
      font-size: 14px;
      th {
        width: 22%;
        padding: 10px 4px;
        font-size: 14px;
      }
      td {
        padding: 10px 8px;
      }
    }
    @media print, screen and (max-width: 560px) {
      font-size: 13px;
      th {
        font-size: 12px;
      }
      td {
        padding: 8px 6px;
      }
    }
  }

  .schedule-method {
    display: inline-block;
    min-width: 8em;
    color: #2b4560;
    font-size: 14px;
    @media print, screen and (max-width: 768px) {
      display: block;
      font-size: 12px;
    }
  }

  .schedule-period {
    display: inline-block;
    b {
      display: inline-block;
    }
  }

  .schedule-sub {
    color: #2b4560;
    font-size: 14px;
    @media print, screen and (max-width: 768px) {
      font-size: 12px;
    }
  }

  .schedule-note {
    font-size: 14px;
    line-height: 1.7;
    &:first-of-type {
      font-size: 16px;
      font-weight: 700;
    }
    @media print, screen and (max-width: 560px) {
      font-size: 13px;
      &:first-of-type {
        font-size: 14px;
      }
    }
  }
</style>
