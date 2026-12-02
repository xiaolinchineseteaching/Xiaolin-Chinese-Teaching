// Daily featured Chinese word. The sequence uses the Singapore calendar day (UTC+8).
// Words are curated from the 2026 popular-language list and current Chinese internet usage.
(() => {
  const words = [
    { word: "词元", pinyin: "cíyuán", meaning: "token (AI / language processing)", source: "2026 popular word list", url: "https://finance.sina.com.cn/wm/2026-12-02/doc-inkatexn9370443.shtml" },
    { word: "手搓", pinyin: "shǒucuō", meaning: "to make something by hand", source: "2026 popular word list", url: "https://finance.sina.com.cn/wm/2026-12-02/doc-inkatexn9370443.shtml" },
    { word: "夯爆了", pinyin: "hāng bào le", meaning: "extremely impressive; awesome", source: "2026 popular word list", url: "https://finance.sina.com.cn/wm/2026-12-02/doc-inkatexn9370443.shtml" },
    { word: "不烧心", pinyin: "bù shāoxīn", meaning: "reliable; reassuring; no nasty surprises", source: "2026 popular word list", url: "https://finance.sina.com.cn/wm/2026-12-02/doc-inkatexn9370443.shtml" },
    { word: "大结果", pinyin: "dà jiéguǒ", meaning: "a satisfying little win", source: "2026 popular word list", url: "https://finance.sina.com.cn/wm/2026-12-02/doc-inkatexn9370443.shtml" },
    { word: "一人公司", pinyin: "yī rén gōngsī", meaning: "one-person company", source: "2026 popular word list", url: "https://finance.sina.com.cn/wm/2026-12-02/doc-inkatexn9370443.shtml" },
    { word: "中式DNA觉醒", pinyin: "zhōngshì DNA juéxǐng", meaning: "rediscovering Chinese cultural tastes", source: "2026 popular word list", url: "https://finance.sina.com.cn/wm/2026-12-02/doc-inkatexn9370443.shtml" },
    { word: "中国购物开箱", pinyin: "Zhōngguó gòuwù kāixiāng", meaning: "China shopping haul / unboxing", source: "2026 popular word list", url: "https://finance.sina.com.cn/wm/2026-12-02/doc-inkatexn9370443.shtml" },
    { word: "爱你老己", pinyin: "ài nǐ lǎojǐ", meaning: "love yourself; treat yourself kindly", source: "2026 Chinese internet slang", url: "https://dengdeng.app/blog/chinese-internet-slang-of-2026" },
    { word: "从夯到拉", pinyin: "cóng hāng dào lā", meaning: "ranking from excellent to terrible", source: "2026 Chinese internet slang", url: "https://dengdeng.app/blog/chinese-internet-slang-of-2026" }
  ];

  const now = new Date();
  const singaporeDate = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Singapore" }));
  const dayNumber = Math.floor(Date.UTC(singaporeDate.getFullYear(), singaporeDate.getMonth(), singaporeDate.getDate()) / 86400000);
  const startDay = Math.floor(Date.UTC(2026, 11, 3) / 86400000);
  const index = ((dayNumber - startDay) % words.length + words.length) % words.length;
  const item = words[index];

  const chinese = document.getElementById("dailyWordChinese");
  const meaning = document.getElementById("dailyWordMeaning");
  const source = document.getElementById("dailyWordSource");
  if (!chinese || !meaning || !source) return;

  chinese.textContent = item.word;
  meaning.textContent = item.pinyin + " · " + item.meaning;
  source.textContent = "Source: " + item.source;
  source.title = item.source;
  source.style.cursor = "pointer";
  source.addEventListener("click", () => window.open(item.url, "_blank", "noopener,noreferrer"));
  source.setAttribute("role", "link");
  source.setAttribute("tabindex", "0");
  source.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      window.open(item.url, "_blank", "noopener,noreferrer");
    }
  });
})();
