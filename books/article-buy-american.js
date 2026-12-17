/**
 * ============================================================================
 * 《Buy American. I Am.》文章内容与 SVG 封面资源文件
 * 配套阅读器框架：reader.html
 *
 * 【代码结构分区说明 — 方便后续单独修改】
 *   [PART 1] ARTICLE_COVER_SVG  —— 独立的文章封面 SVG 矢量图代码（含内部图层注释）
 *   [PART 2] ARTICLE_META       —— 文章标题、刊头、作者、导语等基础信息
 *   [PART 3] ARTICLE_COLUMNS    —— 正文双栏英文与中文对照段落
 *   [PART 4] window.ARTICLE_DATA —— 汇总导出对象（供 reader.html 自动读取）
 * ============================================================================
 */


/* ============================================================================
 * [PART 1] 文章封面 SVG 代码（完全独立，可直接替换或微调内部图层）
 * ============================================================================ */
const ARTICLE_COVER_SVG = `
<svg viewBox="0 0 680 960" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Buy American. I Am. 精装典藏封面">
  <defs>
    <!-- 1. 封面深墨绿精装布纹渐变 -->
    <linearGradient id="coverBoardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1b231e"/>
      <stop offset="50%" stop-color="#141a17"/>
      <stop offset="100%" stop-color="#0f1411"/>
    </linearGradient>

    <!-- 2. 左侧书脊凹槽阴影渐变 -->
    <linearGradient id="spineShadowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#0b0e0c" stop-opacity="0.75"/>
      <stop offset="55%" stop-color="#1c241f" stop-opacity="0.15"/>
      <stop offset="82%" stop-color="#070908" stop-opacity="0.85"/>
      <stop offset="92%" stop-color="#ffffff" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </linearGradient>

    <!-- 3. 烫金文字与边框渐变 -->
    <linearGradient id="goldFoilGrad" x1="0%" y1="0%" x2="100%" y2="15%">
      <stop offset="0%" stop-color="#cfb274"/>
      <stop offset="50%" stop-color="#bfa05e"/>
      <stop offset="100%" stop-color="#d6ba7c"/>
    </linearGradient>

    <!-- 4. 封面布纹质感滤镜 -->
    <filter id="coverClothGrain" x="0%" y="0%" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2" result="grain"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0.8  0 0 0 0 0.8  0 0 0 0 0.75  0 0 0 0.035 0"/>
      <feComposite in2="SourceGraphic" operator="in"/>
    </filter>

    <!-- 5. 插画画框裁剪区域 -->
    <clipPath id="coverArtClip">
      <rect x="91" y="353" width="518" height="494"/>
    </clipPath>

    <!-- 6. 木刻岩石交叉排线纹理 -->
    <pattern id="coverRockHatch" width="8" height="14" patternUnits="userSpaceOnUse">
      <path d="M 1 0 L 1 14 M 4 2 L 3 13 M 7 0 L 6 14" stroke="#161411" stroke-width="1.4" opacity="0.85"/>
      <path d="M 0 5 L 8 7 M 0 11 L 8 10" stroke="#161411" stroke-width="0.7" opacity="0.5"/>
    </pattern>

    <!-- 7. 美元钞票精细雕版线条 -->
    <pattern id="coverBillLines" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)">
      <line x1="0" y1="0" x2="0" y2="4" stroke="#1d1b18" stroke-width="0.85" opacity="0.45"/>
    </pattern>

    <!-- 8. 木刻油墨边缘粗糙质感 -->
    <filter id="coverInkRoughness" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise"/>
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.5" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
  </defs>

  <!-- ==================== [图层 1] 精装封面底板与左侧书脊 ==================== -->
  <g id="cover-layer-background">
    <rect x="0" y="0" width="680" height="960" fill="url(#coverBoardGrad)"/>
    <rect x="0" y="0" width="680" height="960" fill="#ffffff" filter="url(#coverClothGrain)"/>
    <!-- 左侧书脊压痕与立体阴影 -->
    <rect x="0" y="0" width="42" height="960" fill="url(#spineShadowGrad)"/>
    <line x1="33" y1="0" x2="33" y2="960" stroke="#080a09" stroke-width="2.5"/>
    <line x1="36" y1="0" x2="36" y2="960" stroke="#c5a86b" stroke-width="0.6" opacity="0.22"/>
  </g>

  <!-- ==================== [图层 2] 烫金双线装饰边框 ==================== -->
  <g id="cover-layer-borders" fill="none" stroke="url(#goldFoilGrad)">
    <!-- 外层主框 -->
    <rect x="54" y="32" width="592" height="896" stroke-width="2"/>
    <!-- 内层细框 -->
    <rect x="61" y="39" width="578" height="882" stroke-width="0.75" opacity="0.72"/>
    <!-- 四角装饰小方格 -->
    <rect x="54" y="32" width="7" height="7" stroke-width="1"/>
    <rect x="639" y="32" width="7" height="7" stroke-width="1"/>
    <rect x="54" y="921" width="7" height="7" stroke-width="1"/>
    <rect x="639" y="921" width="7" height="7" stroke-width="1"/>
  </g>

  <!-- ==================== [图层 3] 封面标题、作者与引语排版 ==================== -->
  <g id="cover-layer-typography" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif">
    <!-- 顶部报纸日期副标 -->
    <text x="350" y="74" font-size="11.5" letter-spacing="2.4" fill="url(#goldFoilGrad)">
      THE NEW YORK TIMES OP-ED · OCTOBER 17, 2008
    </text>

    <!-- 主标题第一行 -->
    <text x="350" y="152" font-size="54" font-weight="400" letter-spacing="-0.4" fill="#f3efe6">
      Buy American.
    </text>

    <!-- 主标题第二行（烫金斜体） -->
    <text x="350" y="214" font-size="54" font-style="italic" font-weight="400" fill="url(#goldFoilGrad)">
      I Am.
    </text>

    <!-- 作者署名 -->
    <text x="350" y="258" font-size="15.5" letter-spacing="2.6" fill="#ebe6dc">
      BY WARREN E. BUFFETT
    </text>

    <!-- 经典名言导语 -->
    <text x="350" y="300" font-size="12.5" font-style="italic" fill="#c9bfa8">
      “Be fearful when others are greedy, and be greedy when others are fearful.”
    </text>

    <!-- 章节版本说明 -->
    <text x="350" y="326" font-size="10.2" letter-spacing="2.2" fill="url(#goldFoilGrad)">
      SECTION THREE · 2008 FINANCIAL CRISIS EDITION
    </text>

    <!-- 底部典藏系列落款 -->
    <text x="350" y="894" font-size="11.5" letter-spacing="3.2" fill="url(#goldFoilGrad)">
      CLASSIC VALUE INVESTING ARCHIVE
    </text>
  </g>

  <!-- ==================== [图层 4] 中央插画画框与底纹 ==================== -->
  <g id="cover-layer-illustration-frame">
    <!-- 羊皮纸米白底色 + 烫金外框 -->
    <rect x="86" y="348" width="528" height="504" fill="#e8e2d5" stroke="url(#goldFoilGrad)" stroke-width="2.2"/>
    <rect x="91" y="353" width="518" height="494" fill="none" stroke="#1c1a17" stroke-width="0.8" opacity="0.4"/>

    <!-- 画框内部剪裁区：横线底纹 + 木刻插画 + 左下角铭牌 -->
    <g clip-path="url(#coverArtClip)">
      <!-- 背景横向版面细线 -->
      <g stroke="#cfc7b6" stroke-width="0.95">
        <line x1="91" y1="382" x2="609" y2="382"/>
        <line x1="91" y1="410" x2="609" y2="410"/>
        <line x1="91" y1="438" x2="609" y2="438"/>
        <line x1="91" y1="466" x2="609" y2="466"/>
        <line x1="91" y1="494" x2="609" y2="494"/>
        <line x1="91" y1="522" x2="609" y2="522"/>
        <line x1="91" y1="550" x2="609" y2="550"/>
        <line x1="91" y1="578" x2="609" y2="578"/>
        <line x1="91" y1="606" x2="609" y2="606"/>
        <line x1="91" y1="634" x2="609" y2="634"/>
        <line x1="91" y1="662" x2="609" y2="662"/>
        <line x1="91" y1="690" x2="609" y2="690"/>
        <line x1="91" y1="718" x2="609" y2="718"/>
        <line x1="91" y1="746" x2="609" y2="746"/>
        <line x1="91" y1="774" x2="609" y2="774"/>
        <line x1="91" y1="802" x2="609" y2="802"/>
        <line x1="91" y1="830" x2="609" y2="830"/>
      </g>

      <!-- ==================== [图层 5] 核心木刻插画（美元滑翔翼 + 悬崖男子） ==================== -->
      <g id="cover-layer-woodcut-art" transform="translate(278, 355) scale(1.16)">
        <!-- 悬崖右侧微风速度线 -->
        <g stroke="#2a2621" stroke-width="0.85" opacity="0.45">
          <line x1="175" y1="245" x2="290" y2="120"/>
          <line x1="185" y1="265" x2="290" y2="155"/>
          <line x1="195" y1="290" x2="290" y2="195"/>
          <line x1="205" y1="320" x2="290" y2="240"/>
        </g>

        <!-- 巨型弧形美元钞票滑翔翼 -->
        <g filter="url(#coverInkRoughness)">
          <!-- 钞票背面折翼 -->
          <path d="M 122 25 C 94 72, 92 145, 134 218 L 164 205 C 125 142, 128 76, 148 34 Z"
                fill="#cfc6b3" stroke="#1a1815" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M 124 32 C 102 76, 102 142, 138 208" fill="none" stroke="#1a1815" stroke-width="1.2"/>

          <!-- 钞票正面主翼 -->
          <path d="M 98 22 C 62 78, 72 162, 148 225 L 188 188 C 134 134, 126 78, 126 24 Z"
                fill="#dfd7c6" stroke="#181613" stroke-width="2.6" stroke-linejoin="round"/>

          <!-- 钞票内框雕版线 -->
          <path d="M 103 34 C 73 84, 82 156, 150 214 L 178 187 C 130 138, 122 85, 121 34 Z"
                fill="url(#coverBillLines)" stroke="#181613" stroke-width="1.6"/>

          <!-- 钞票角落面额数字 "1" -->
          <ellipse cx="107" cy="46" rx="7" ry="11" transform="rotate(-15 107 46)" fill="#eae3d3" stroke="#181613" stroke-width="1.3"/>
          <text x="103" y="50" font-family="Georgia, serif" font-size="11" font-weight="bold" fill="#181613" transform="rotate(-15 107 46)">1</text>

          <ellipse cx="152" cy="197" rx="8" ry="11" transform="rotate(-38 152 197)" fill="#eae3d3" stroke="#181613" stroke-width="1.3"/>
          <text x="148" y="201" font-family="Georgia, serif" font-size="11" font-weight="bold" fill="#181613" transform="rotate(-38 152 197)">1</text>

          <!-- 钞票中央椭圆形华盛顿头像徽章 -->
          <ellipse cx="122" cy="118" rx="22" ry="34" transform="rotate(-22 122 118)"
                   fill="#24211d" stroke="#181613" stroke-width="2"/>
          <ellipse cx="122" cy="118" rx="17" ry="28" transform="rotate(-22 122 118)"
                   fill="#d8cfbe" stroke="#181613" stroke-width="1.2"/>
          <path d="M 116 112 C 118 102, 128 103, 129 113 C 130 120, 126 125, 132 132 L 113 135 C 116 126, 114 119, 116 112 Z"
                fill="#26231f"/>

          <!-- 钞票弧形文字 -->
          <path id="coverBillCurve" d="M 94 74 C 95 115, 112 158, 146 188" fill="none"/>
          <text font-family="Times New Roman, serif" font-size="7.2" font-weight="bold" letter-spacing="0.8" fill="#181613">
            <textPath href="#coverBillCurve" startOffset="6%">THE UNITED STATES OF AMERICA</textPath>
          </text>

          <!-- 滑翔翼背带 -->
          <path d="M 156 168 L 194 176 M 162 184 L 192 194" stroke="#181613" stroke-width="2.2"/>
        </g>

        <!-- 站在悬崖边缘的西装男子 -->
        <g filter="url(#coverInkRoughness)">
          <ellipse cx="212" cy="142" rx="8.5" ry="10" transform="rotate(14 212 142)" fill="#e2dacb" stroke="#181613" stroke-width="1.8"/>
          <path d="M 204 141 C 203 132, 214 129, 220 135 C 216 136, 211 137, 208 143 Z" fill="#181613"/>
          <path d="M 219 138 L 222 143 L 219 145 L 220 149 L 214 151" fill="none" stroke="#181613" stroke-width="1.5"/>

          <!-- 白衬衫领与领带 -->
          <polygon points="206,152 215,153 212,163" fill="#f2ece0" stroke="#181613" stroke-width="1.2"/>
          <path d="M 212 155 L 217 174 L 213 177 L 210 173 Z" fill="#181613"/>

          <!-- 细条纹西装外套 -->
          <path d="M 192 155 C 201 151, 214 152, 221 160 L 232 186 L 223 190 L 215 174 L 212 214 L 182 212 L 186 172 Z"
                fill="#2b2824" stroke="#141311" stroke-width="2" stroke-linejoin="round"/>
          <path d="M 193 160 L 189 208 M 199 162 L 196 209 M 205 166 L 203 210"
                stroke="#cfc6b3" stroke-width="1.1" opacity="0.55"/>

          <!-- 伸向深渊的右手 -->
          <path d="M 215 164 L 234 192 L 226 196 L 210 174" fill="#2b2824" stroke="#141311" stroke-width="1.8"/>
          <path d="M 232 192 C 237 195, 239 201, 235 204 C 231 205, 227 201, 227 196 Z"
                fill="#e2dacb" stroke="#181613" stroke-width="1.4"/>

          <!-- 西裤与皮鞋 -->
          <path d="M 185 212 L 211 213 L 207 265 L 184 265 Z"
                fill="#23201c" stroke="#141311" stroke-width="2"/>
          <line x1="196" y1="216" x2="195" y2="262" stroke="#cfc6b3" stroke-width="1.2" opacity="0.6"/>
          <line x1="203" y1="216" x2="202" y2="262" stroke="#111" stroke-width="1.5"/>
          <path d="M 184 265 L 209 265 L 214 271 L 183 271 Z" fill="#141311"/>
        </g>

        <!-- 陡峭木刻悬崖主体 -->
        <g filter="url(#coverInkRoughness)">
          <path d="M 38 282
                   C 65 274, 118 276, 165 268
                   C 188 264, 212 267, 219 276
                   C 223 286, 214 302, 202 314
                   C 192 325, 193 355, 192 410
                   L 188 520
                   L 14 520
                   L 24 410
                   Z"
                fill="#26231f" stroke="#141311" stroke-width="2.4"/>

          <!-- 悬崖受光面木刻高光岩层 -->
          <g fill="#cfc6b3" opacity="0.82">
            <path d="M 46 286 C 72 281, 108 282, 134 279 L 122 288 C 92 290, 66 291, 45 294 Z"/>
            <path d="M 155 275 C 176 271, 198 271, 211 276 L 198 284 C 180 282, 164 282, 150 284 Z"/>
            <path d="M 41 304 L 54 302 L 46 518 L 32 518 Z"/>
            <path d="M 68 310 L 78 308 L 70 518 L 60 518 Z"/>
            <path d="M 96 296 L 107 294 L 98 518 L 88 518 Z"/>
            <path d="M 128 292 L 140 290 L 131 518 L 120 518 Z"/>
            <path d="M 158 300 L 169 298 L 160 518 L 150 518 Z"/>
          </g>

          <!-- 岩石垂直深缝与排线阴影 -->
          <rect x="30" y="285" width="160" height="235" fill="url(#coverRockHatch)" opacity="0.65"/>
          <g stroke="#11100e" stroke-linecap="round">
            <path d="M 57 295 L 49 518" stroke-width="3.2" fill="none"/>
            <path d="M 84 288 L 76 518" stroke-width="3.8" fill="none"/>
            <path d="M 114 286 L 106 518" stroke-width="4.2" fill="none"/>
            <path d="M 145 284 L 137 518" stroke-width="3.6" fill="none"/>
            <path d="M 174 288 L 166 518" stroke-width="3.0" fill="none"/>
            <path d="M 34 395 Q 85 404 188 390" stroke-width="2.2" fill="none"/>
          </g>
        </g>
      </g>

      <!-- ==================== [图层 6] 左下角奥马哈铭牌徽标 ==================== -->
      <g id="cover-layer-plaque">
        <rect x="110" y="772" width="168" height="56" fill="#f2ede2" stroke="#2c2823" stroke-width="1.3"/>
        <rect x="113" y="775" width="162" height="50" fill="none" stroke="#2c2823" stroke-width="0.6"/>
        <text x="194" y="795" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="9.5" font-weight="700" letter-spacing="1.4" fill="#1c1a17">
          OMAHA · NEBRASKA
        </text>
        <line x1="124" y1="803" x2="264" y2="803" stroke="#8c8270" stroke-width="0.6"/>
        <text x="194" y="817" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="7.4" font-style="italic" fill="#332e27">
          “My money and my mouth both say equities.”
        </text>
      </g>
    </g>
  </g>
</svg>
`;


/* ============================================================================
 * [PART 2] 文章元数据与版面配置
 * ============================================================================ */
const ARTICLE_META = {
  pageTitle: "Buy American. I Am. — Warren E. Buffett (The New York Times, Oct. 17, 2008)",
  badge: "NYT OP-ED · 2008.10.17",
  toolbarTitle: "《Buy American. I Am.》原版剪报还原阅读器",
  runningHeader: "Section Three",
  mastheadHtml: "THE NEW YORK TIMES <strong>OP-ED</strong> FRIDAY, OCTOBER 17, 2008"
};

const ARTICLE_HEADER = {
  bookCaption: {
    en: "Below: Op-Ed piece written by Warren E. Buffett during the height of the 2008 Financial Crisis.",
    zh: "下方：沃伦·巴菲特在 2008 年金融危机高峰期撰写的《纽约时报》专栏评论原文。"
  },
  headline: {
    en: "Buy American. I Am.",
    zh: "买美国货，我正在买。"
  },
  byline: "By Warren E. Buffett",
  authorBio: {
    en: "Warren E. Buffett is the chief executive of Berkshire Hathaway, a diversified holding company.",
    zh: "沃伦·E·巴菲特是多元化控股公司伯克希尔·哈撒韦的首席执行官。"
  }
};


/* ============================================================================
 * [PART 3] 正文双栏内容数据（英文原版 + 中文翻译）
 * ============================================================================ */
const ARTICLE_COLUMNS = [
  // 左栏（第一栏）
  {
    dateline: "OMAHA",
    blocks: [
      {
        noIndent: true,
        dropCap: "T",
        en: "HE financial world is a mess, both in the United States and abroad. Its problems, moreover, have been leaking into the general economy, and the leaks are now turning into a gusher. In the near term, unemployment will rise, business activity will falter and headlines will continue to be scary.",
        zh: "无论在美国还是海外，金融界都已是一团糟。而且，金融领域的问题一直在向实体经济渗透，如今这种渗漏正演变成喷涌之势。短期内，失业率将会上升，商业活动将陷入停滞，新闻头条仍会令人胆战心惊。"
      },
      {
        en: "So ... I’ve been buying American stocks. This is my personal account I’m talking about, in which I previously owned nothing but United States government bonds. (This",
        zh: "所以……我一直在买入美国股票。我这里说的是我的个人账户——在此之前，我这个账户里除了美国政府债券之外什么都没有。（这一"
      },
      {
        type: "pullQuote",
        en: "History suggests that this<br>is a smart time to invest<br>in U.S. equities.",
        zh: "历史表明，眼下正是投资美国股票的明智时机。"
      },
      {
        noIndent: true,
        en: "description leaves aside my Berkshire Hathaway holdings, which are all committed to philanthropy.) If prices keep looking attractive, my non-Berkshire net worth will soon be 100 percent in United States equities.",
        zh: "描述不包含我持有的伯克希尔·哈撒韦股票，这些股票已全部承诺捐作慈善事业。）如果股价继续保持吸引力，我除伯克希尔之外的个人净资产很快将 100% 配置为美国股票。"
      },
      {
        en: "Why?",
        zh: "为什么？"
      },
      {
        en: "<span class=\"quote-mark\">A simple rule dictates my buying: Be fearful when others are greedy, and be greedy when others are fearful.</span> And most certainly, fear is now widespread, gripping even seasoned investors. To be sure, investors are right to be wary of highly leveraged entities or businesses in weak competitive positions. But fears regarding the long-term prosperity of the nation’s many sound companies make no sense. These businesses will indeed suffer earnings hiccups, as they always have. But most major companies will be setting new profit records 5, 10 and 20 years from now.",
        zh: "一条简单的法则指导着我的买入决策：在别人贪婪时恐惧，在别人恐惧时贪婪。毫无疑问，如今恐惧情绪已然蔓延，甚至连经验丰富的老练投资者也未能幸免。诚然，投资者对高杠杆机构或竞争地位薄弱的企业保持警惕是完全正确的。但对美国众多稳健企业长期繁荣前景的担忧则毫无道理。这些企业短期内确实会像以往一样遭遇盈利阵痛，但大多数大公司将在 5 年、10 年和 20 年后创下新的利润纪录。"
      },
      {
        en: "Let me be clear on one point: I can’t predict the short-term movements of the stock market. I haven’t the faintest idea as to whether stocks will be higher or lower a month — or a year — from now. <span class=\"quote-mark\">What is likely, however, is that the market will move higher, perhaps substantially so, well before either sentiment or the economy turns up. So if you wait for the robins, spring will be over.</span>",
        zh: "有一点我必须说清楚：我无法预测股市的短期波动。对于一个月后或一年后股价是高是低，我毫无头绪。然而，极有可能发生的情况是，早在市场情绪或实体经济好转之前，股市就会率先走高，甚至可能大幅上涨。因此，如果你等到知更鸟出现，春天就已经结束了。"
      },
      {
        en: "A little history here: During the Depression, the Dow hit its low, 41, on July 8, 1932.",
        zh: "不妨回顾一点历史：在大萧条时期，道琼斯工业平均指数于 1932 年 7 月 8 日触及 41 点的低谷。"
      }
    ]
  },

  // 右栏（第二栏）
  {
    blocks: [
      {
        noIndent: true,
        en: "Economic conditions, though, kept deteriorating until Franklin D. Roosevelt took office in March 1933. By that time, the market had already advanced 30 percent. Or think back to the early days of World War II, when things were going badly for the United States in Europe and the Pacific. The market hit bottom in April 1942, well before Allied fortunes turned. Again, in the early 1980s, the time to buy stocks was when inflation raged and the economy was in the tank. <span class=\"quote-mark\">In short, bad news is an investor’s best friend. It lets you buy a slice of America’s future at a marked-down price.</span>",
        zh: "然而，经济状况却一直持续恶化，直到 1933 年 3 月富兰克林·罗斯福宣誓就职才有所好转——但到那时，股市已经上涨了 30%。再回想一下二战初期，当时美国在欧洲和太平洋战场的局势都很不利。股市在 1942 年 4 月便已触底，远早于盟军战局扭转之时。同样，在 20 世纪 80 年代初，最佳的买股时机恰恰出现在通胀肆虐、经济低迷之际。简而言之，坏消息是投资者最好的朋友，它让你能以折扣价买下美国未来的一部分。"
      },
      {
        en: "Over the long term, the stock market news will be good. In the 20th century, the United States endured two world wars and other traumatic and expensive military conflicts; the Depression; a dozen or so recessions and financial panics; oil shocks; a flu epidemic; and the resignation of a disgraced president. Yet the Dow rose from 66 to 11,497.",
        zh: "从长远来看，股市传来的必将是好消息。在 20 世纪，美国经历了两次世界大战及其他创伤深重、耗资巨大的军事冲突；经历了大萧条；经历了十几次经济衰退与金融恐慌；经历了石油危机、流感大流行，以及一位声名狼藉的总统辞职。然而，道琼斯指数依然从 66 点涨到了 11,497 点。"
      },
      {
        en: "You might think it would have been impossible for an investor to lose money during a century marked by such an extraordinary gain. But some investors did. The hapless ones bought stocks only when they felt comfort in doing so and then proceeded to sell when the headlines made them queasy.",
        zh: "你或许会以为，在这样一个涨幅惊人的世纪里，投资者根本不可能亏钱。但确实有人亏了钱。那些倒霉的投资者只在自己感到安心舒适时才买入股票，随后一看到令人心惊肉跳的新闻头条便仓皇抛售。"
      },
      {
        en: "Today people who hold cash equivalents feel comfortable. They shouldn’t. They have opted for a terrible long-term asset, one that pays virtually nothing and is certain to depreciate in value. Indeed, the policies that government will follow in its efforts to alleviate the current crisis will probably prove inflationary and therefore accelerate declines in the real value of cash accounts.",
        zh: "如今，持有现金等价物的人感到很安心。但他们不该如此。他们选择了一种极其糟糕的长期资产——它几乎不产生任何收益，而且注定会贬值。事实上，政府为缓解当前危机而采取的各项政策很可能会引发通货膨胀，从而加速现金账户实际购买力的缩水。"
      },
      {
        en: "Equities will almost certainly outperform cash over the next decade, probably by a substantial degree. Those investors who cling now to cash are betting they can efficiently time their move away from it later. <span class=\"quote-mark\">In waiting for the comfort of good news, they are ignoring Wayne Gretzky’s advice: “I skate to where the puck is going to be, not to where it has been.”</span>",
        zh: "未来十年，股票的表现几乎肯定会跑赢现金，而且很可能是大幅跑赢。那些现在死守现金的投资者，是在赌自己日后能够精准踩点、及时把现金切换出去。在苦等好消息带来心理安慰的过程中，他们忽略了韦恩·格雷茨基的名言：“我滑向冰球将要去的地方，而不是它曾经待过的地方。”"
      },
      {
        endMark: true,
        en: "I don’t like to opine on the stock market, and again I emphasize that I have no idea what the market will do in the short term. Nevertheless, I’ll follow the lead of a restaurant that opened in an empty bank building and then advertised: “Put your mouth where your money was.” <span class=\"quote-mark\">Today my money and my mouth both say equities.</span>",
        zh: "我不喜欢对股市发表高见，而且我再次强调，我完全不知道市场短期内会怎么走。尽管如此，我愿意效仿一家开在空置银行大楼里的餐厅——他们曾打出这样的广告：“把你的嘴放在你放钱的地方（言行一致）。”今天，我的钱和我的嘴都投向了股票。"
      }
    ]
  }
];


/* ============================================================================
 * [PART 4] 汇总导出对象（供 reader.html 阅读器框架调用）
 * ============================================================================ */
window.ARTICLE_DATA = {
  // 封面配置区（SVG 来自 PART 1）
  cover: {
    enabled: true,
    caption: "典藏精装封面 · 2008 年 10 月 17 日《纽约时报》专栏原版插画",
    svg: ARTICLE_COVER_SVG
  },

  // 元信息与标题区（来自 PART 2）
  meta: ARTICLE_META,
  bookCaption: ARTICLE_HEADER.bookCaption,
  headline: ARTICLE_HEADER.headline,
  byline: ARTICLE_HEADER.byline,
  authorBio: ARTICLE_HEADER.authorBio,

  // 正文双栏区（来自 PART 3）
  columns: ARTICLE_COLUMNS
};
