
import { defineConfig } from "allure";

export default defineConfig({
  name: "OrangeHRM Automation",
  output: "./allure-report",
  resultsDir: "./allure-results",

  historyPath: "./allure-history/history.jsonl",
  appendHistory: true,
  historyLimit: 1,

  plugins: {
    awesome: {
      options: {
        reportName: "OrangeHRM Automation",
        singleFile: false,
        reportLanguage: "en",
        groupBy: ["epic", "feature", "story"],
      },
    },
  },
});
