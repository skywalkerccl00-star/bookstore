/* ============================================================================
 * Bilingual Book Module: Legendary John Bogle Shares the Investment Lessons of a Lifetime
 * Source: Consuelo Mack WealthTrack (November 15, 2012 Historical Interview)
 * Architecture: Strict 4-Part Decoupled Schema for reader.html
 * ============================================================================ */

/* [PART 1] 文章封面 SVG 与内容标签 */
const ARTICLE_TAGS = ["财经", "指数投资", "深度访谈", "金融史"];

const ARTICLE_COVER_SVG = `<svg viewBox="0 0 680 960" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Deep Institutional Navy & Slate Background Gradient -->
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0B192C"/>
      <stop offset="55%" stop-color="#112742"/>
      <stop offset="100%" stop-color="#08121E"/>
    </linearGradient>

    <!-- Warm Parchment Gold Accent Gradient -->
    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#C8A252"/>
      <stop offset="50%" stop-color="#E8CF8E"/>
      <stop offset="100%" stop-color="#B68D3E"/>
    </linearGradient>

    <!-- Compounding Curve Glow Gradient -->
    <linearGradient id="curveFill" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#D9B464" stop-opacity="0.28"/>
      <stop offset="100%" stop-color="#D9B464" stop-opacity="0.0"/>
    </linearGradient>

    <!-- Subtle Editorial Paper Grain Pattern -->
    <pattern id="gridPattern" width="34" height="34" patternUnits="userSpaceOnUse">
      <path d="M 34 0 L 0 0 0 34" fill="none" stroke="#E8CF8E" stroke-width="0.4" stroke-opacity="0.08"/>
    </pattern>
  </defs>

  <!-- Layer 1: Base Canvas & Subtle Financial Grid -->
  <rect width="680" height="960" fill="url(#bgGrad)"/>
  <rect width="680" height="960" fill="url(#gridPattern)"/>

  <!-- Layer 2: Outer Double Architectural Frame -->
  <rect x="28" y="28" width="624" height="904" fill="none" stroke="#C8A252" stroke-width="1.5" stroke-opacity="0.7"/>
  <rect x="38" y="38" width="604" height="884" fill="none" stroke="#C8A252" stroke-width="0.6" stroke-opacity="0.4"/>

  <!-- Layer 3: Top Masthead & Series Badge -->
  <text x="340" y="84" text-anchor="middle" fill="#E8CF8E" font-family="Georgia, 'Times New Roman', serif" font-size="13" letter-spacing="5" font-weight="bold">CONSUELO MACK WEALTHTRACK</text>
  <line x1="150" y1="100" x2="530" y2="100" stroke="url(#goldGrad)" stroke-width="1" stroke-opacity="0.6"/>
  <text x="340" y="122" text-anchor="middle" fill="#9BB0C9" font-family="Georgia, serif" font-size="11" letter-spacing="3">HISTORICAL ARCHIVE EDITION · NOVEMBER 2012</text>

  <!-- Layer 4: Main Typography Title Block -->
  <text x="340" y="198" text-anchor="middle" fill="#F7F3E8" font-family="Georgia, 'Times New Roman', serif" font-size="42" font-weight="bold" letter-spacing="1">JOHN C. BOGLE</text>
  <text x="340" y="242" text-anchor="middle" fill="#E8CF8E" font-family="Georgia, 'Times New Roman', serif" font-size="22" font-style="italic">Investment Lessons of a Lifetime</text>
  <text x="340" y="284" text-anchor="middle" fill="#D6DFEB" font-family="'PingFang SC', 'Noto Serif SC', serif" font-size="20" letter-spacing="4">先锋领航创始人约翰·博格：一生投资智慧</text>

  <!-- Layer 5: Central Symbolic Illustration (Compounding Index Curve vs. Speculative Noise & Compass) -->
  <g transform="translate(0, 30)">
    <!-- Concentric Classical Compass / Fiduciary Halo -->
    <circle cx="340" cy="480" r="155" fill="none" stroke="#C8A252" stroke-width="0.8" stroke-dasharray="3 5" stroke-opacity="0.5"/>
    <circle cx="340" cy="480" r="120" fill="none" stroke="#E8CF8E" stroke-width="1" stroke-opacity="0.35"/>
    <line x1="340" y1="315" x2="340" y2="645" stroke="#C8A252" stroke-width="0.6" stroke-opacity="0.3"/>
    <line x1="175" y1="480" x2="505" y2="480" stroke="#C8A252" stroke-width="0.6" stroke-opacity="0.3"/>

    <!-- Speculative Market Volatility Wave (The Fox / High-Cost Churn) -->
    <path d="M 90 540 Q 130 430, 165 530 T 235 450 T 305 560 T 375 440 T 445 555 T 515 495 T 590 545"
          fill="none" stroke="#5A7696" stroke-width="1.6" stroke-dasharray="6 4" stroke-opacity="0.75"/>

    <!-- Area under Exponential Compounding Curve -->
    <path d="M 90 585 C 210 578, 330 535, 435 445 C 500 390, 548 335, 590 285 L 590 595 L 90 595 Z"
          fill="url(#curveFill)"/>

    <!-- Smooth Low-Cost Index Compounding Curve (The Hedgehog / Stay the Course) -->
    <path d="M 90 585 C 210 578, 330 535, 435 445 C 500 390, 548 335, 590 285"
          fill="none" stroke="url(#goldGrad)" stroke-width="3.5" stroke-linecap="round"/>

    <!-- Milestone Nodes on the Curve -->
    <circle cx="90" cy="585" r="4.5" fill="#E8CF8E"/>
    <text x="90" y="612" text-anchor="middle" fill="#9BB0C9" font-family="Georgia, serif" font-size="10">1951</text>

    <circle cx="295" cy="527" r="4.5" fill="#E8CF8E"/>
    <text x="295" y="612" text-anchor="middle" fill="#9BB0C9" font-family="Georgia, serif" font-size="10">1976 INDEX</text>

    <circle cx="485" cy="396" r="4.5" fill="#E8CF8E"/>
    <text x="485" y="612" text-anchor="middle" fill="#9BB0C9" font-family="Georgia, serif" font-size="10">2012</text>

    <circle cx="590" cy="285" r="5.5" fill="#F7F3E8" stroke="#C8A252" stroke-width="2"/>
  </g>

  <!-- Layer 6: Featured Quote Callout -->
  <line x1="120" y1="712" x2="560" y2="712" stroke="#C8A252" stroke-width="0.8" stroke-opacity="0.5"/>
  <text x="340" y="750" text-anchor="middle" fill="#F7F3E8" font-family="Georgia, 'Times New Roman', serif" font-size="18" font-style="italic">“Forget the needle, buy the haystack.”</text>
  <text x="340" y="780" text-anchor="middle" fill="#C8A252" font-family="'PingFang SC', 'Noto Serif SC', serif" font-size="14" letter-spacing="2">“放弃寻找草垛里的绣花针，买下整个草垛。”</text>
  <line x1="120" y1="806" x2="560" y2="806" stroke="#C8A252" stroke-width="0.8" stroke-opacity="0.5"/>

  <!-- Layer 7: Bottom Colophon -->
  <text x="340" y="856" text-anchor="middle" fill="#D6DFEB" font-family="Georgia, serif" font-size="12" letter-spacing="2.5">THE VANGUARD FOUNDER IN CONVERSATION</text>
  <text x="340" y="882" text-anchor="middle" fill="#8FA6C2" font-family="Georgia, serif" font-size="11" letter-spacing="2">BILINGUAL COLLECTOR'S MONOGRAPH · EN / ZH</text>
</svg>`;

const ARTICLE_BACK_COVER_SVG = `<svg viewBox="0 0 680 960" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="backBgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#08121E"/>
      <stop offset="50%" stop-color="#0F223A"/>
      <stop offset="100%" stop-color="#0B192C"/>
    </linearGradient>
    <linearGradient id="backGoldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#B68D3E"/>
      <stop offset="50%" stop-color="#E8CF8E"/>
      <stop offset="100%" stop-color="#B68D3E"/>
    </linearGradient>
  </defs>

  <!-- Layer 1: Background & Border -->
  <rect width="680" height="960" fill="url(#backBgGrad)"/>
  <rect x="28" y="28" width="624" height="904" fill="none" stroke="#C8A252" stroke-width="1.5" stroke-opacity="0.7"/>
  <rect x="38" y="38" width="604" height="884" fill="none" stroke="#C8A252" stroke-width="0.6" stroke-opacity="0.4"/>

  <!-- Layer 2: Top Header -->
  <text x="340" y="88" text-anchor="middle" fill="#E8CF8E" font-family="Georgia, serif" font-size="13" letter-spacing="4">ABOUT THIS EDITION · 内容提要</text>
  <line x1="90" y1="108" x2="590" y2="108" stroke="url(#backGoldGrad)" stroke-width="1" stroke-opacity="0.55"/>

  <!-- Layer 3: Embedded Content Category Tags -->
  <g transform="translate(88, 134)">
    <rect x="0" y="0" width="96" height="32" rx="16" fill="#173254" stroke="#C8A252" stroke-width="1"/>
    <text x="48" y="21" text-anchor="middle" fill="#E8CF8E" font-family="'PingFang SC', sans-serif" font-size="13" font-weight="bold">财经</text>

    <rect x="112" y="0" width="126" height="32" rx="16" fill="#173254" stroke="#C8A252" stroke-width="1"/>
    <text x="175" y="21" text-anchor="middle" fill="#E8CF8E" font-family="'PingFang SC', sans-serif" font-size="13" font-weight="bold">指数投资</text>

    <rect x="254" y="0" width="126" height="32" rx="16" fill="#173254" stroke="#C8A252" stroke-width="1"/>
    <text x="317" y="21" text-anchor="middle" fill="#E8CF8E" font-family="'PingFang SC', sans-serif" font-size="13" font-weight="bold">深度访谈</text>

    <rect x="396" y="0" width="108" height="32" rx="16" fill="#173254" stroke="#C8A252" stroke-width="1"/>
    <text x="450" y="21" text-anchor="middle" fill="#E8CF8E" font-family="'PingFang SC', sans-serif" font-size="13" font-weight="bold">金融史</text>
  </g>

  <!-- Layer 4: Bilingual Editorial Synopsis -->
  <g font-family="Georgia, 'Times New Roman', serif" font-size="15.5" fill="#E6ECF5">
    <text x="88" y="218">In November 2012, upon publishing The Clash of Cultures: Investment</text>
    <text x="88" y="242">vs. Speculation, Vanguard founder John C. “Jack” Bogle sat down with</text>
    <text x="88" y="266">Consuelo Mack for an uncut retrospective of his six decades on</text>
    <text x="88" y="290">Wall Street. Tracing the mutual fund industry’s shift from fiduciary</text>
    <text x="88" y="314">stewardship to speculative asset-gathering, Bogle distills the math</text>
    <text x="88" y="338">of compounding costs, mean reversion, and his ten timeless rules</text>
    <text x="88" y="362">for individual investors.</text>
  </g>

  <g font-family="'PingFang SC', 'Noto Serif SC', serif" font-size="14.5" fill="#B8C7DC">
    <text x="88" y="412">2012年11月，先锋领航集团创始人约翰·博格携新著《文化的冲突：投资还是</text>
    <text x="88" y="438">投机》做客财经节目 WealthTrack，与主持人康苏埃洛·麦克展开了一场长达</text>
    <text x="88" y="464">46分钟的深度对话。博格回顾了自1951年入行以来共同基金业从“受托专业”向</text>
    <text x="88" y="490">“短期营销”的异化，剖析了复利成本对长期财富的侵蚀，并系统阐释了个人投</text>
    <text x="88" y="516">资者安身立命的十大投资法则。</text>
  </g>

  <!-- Layer 5: Key Metrics Box -->
  <rect x="88" y="560" width="504" height="168" rx="6" fill="#0D2038" stroke="#C8A252" stroke-width="0.9" stroke-opacity="0.65"/>
  <text x="114" y="594" fill="#E8CF8E" font-family="Georgia, serif" font-size="13" letter-spacing="2" font-weight="bold">KEY HIGHLIGHTS IN THIS VOLUME</text>
  <line x1="114" y1="606" x2="566" y2="606" stroke="#C8A252" stroke-width="0.5" stroke-opacity="0.4"/>

  <text x="114" y="634" fill="#F7F3E8" font-family="Georgia, serif" font-size="13.5">• 99.2% Speculation vs. 0.8% Capital Formation on Wall Street</text>
  <text x="114" y="662" fill="#F7F3E8" font-family="Georgia, serif" font-size="13.5">• The Rise, Fall &amp; Renaissance of the Wellington Fund (1951–2012)</text>
  <text x="114" y="690" fill="#F7F3E8" font-family="Georgia, serif" font-size="13.5">• Bogle’s 10 Rules: Reversion to the Mean, Hedgehog vs. Fox &amp; More</text>

  <!-- Layer 6: Bottom Barcode & Publisher Stamp -->
  <line x1="90" y1="780" x2="590" y2="780" stroke="#C8A252" stroke-width="0.8" stroke-opacity="0.45"/>
  <g transform="translate(88, 805)">
    <!-- Minimalist Vector Barcode -->
    <rect x="0" y="0" width="3" height="58" fill="#E8CF8E" fill-opacity="0.8"/>
    <rect x="6" y="0" width="1.5" height="58" fill="#E8CF8E" fill-opacity="0.8"/>
    <rect x="11" y="0" width="4" height="58" fill="#E8CF8E" fill-opacity="0.8"/>
    <rect x="19" y="0" width="2" height="58" fill="#E8CF8E" fill-opacity="0.8"/>
    <rect x="24" y="0" width="1" height="58" fill="#E8CF8E" fill-opacity="0.8"/>
    <rect x="29" y="0" width="3.5" height="58" fill="#E8CF8E" fill-opacity="0.8"/>
    <rect x="36" y="0" width="1.5" height="58" fill="#E8CF8E" fill-opacity="0.8"/>
    <rect x="41" y="0" width="4" height="58" fill="#E8CF8E" fill-opacity="0.8"/>
    <rect x="48" y="0" width="2" height="58" fill="#E8CF8E" fill-opacity="0.8"/>
    <rect x="54" y="0" width="3" height="58" fill="#E8CF8E" fill-opacity="0.8"/>
    <rect x="60" y="0" width="1.5" height="58" fill="#E8CF8E" fill-opacity="0.8"/>
    <rect x="65" y="0" width="3.5" height="58" fill="#E8CF8E" fill-opacity="0.8"/>
    <text x="0" y="74" fill="#9BB0C9" font-family="monospace" font-size="10">ARCHIVE-2012-11-15-BOGLE</text>
  </g>

  <text x="590" y="832" text-anchor="end" fill="#E8CF8E" font-family="Georgia, serif" font-size="13" font-weight="bold" letter-spacing="2">WEALTHTRACK ARCHIVE</text>
  <text x="590" y="854" text-anchor="end" fill="#9BB0C9" font-family="Georgia, serif" font-size="11">PBS Financial Broadcast Series</text>
  <text x="590" y="874" text-anchor="end" fill="#9BB0C9" font-family="'PingFang SC', sans-serif" font-size="11">中英对照典藏版 · 双栏精排</text>
</svg>`;

/* [PART 2] 文章元数据与版面配置 */
const ARTICLE_META = {
  "pageTitle": "Legendary John Bogle Shares the Investment Lessons of a Lifetime — Consuelo Mack WealthTrack (2012)",
  "badge": "WEALTHTRACK ARCHIVE · 2012.11.15",
  "toolbarTitle": "《约翰·博格：一生投资智慧》双语阅读器",
  "runningHeader": "Consuelo Mack WealthTrack · John C. Bogle",
  "mastheadHtml": "CONSUELO MACK <strong>WEALTHTRACK</strong> · HISTORICAL INTERVIEW ARCHIVE (NOV 2012)"
};

const ARTICLE_HEADER = {
  "bookCaption": {
    "en": "An extended, uncut November 2012 conversation with Vanguard founder John C. “Jack” Bogle on fiduciary stewardship, the tyranny of compounding costs, and ten timeless rules for individual investors.",
    "zh": "2012年11月，先锋领航集团创始人约翰·C·“杰克”·博格做客《WealthTrack》完整无删减访谈实录：剖析受托人精神、复利成本的暴政以及给个人投资者的十大法则。"
  },
  "headline": {
    "en": "Legendary John Bogle Shares the Investment Lessons of a Lifetime",
    "zh": "传奇投资者约翰·博格分享一生的投资智慧"
  },
  "byline": "John C. Bogle in Conversation with Consuelo Mack",
  "authorBio": {
    "en": "John C. “Jack” Bogle (1929–2019) founded The Vanguard Group in 1974 and created the world’s first index mutual fund for individual investors in 1976. Consuelo Mack is the anchor and executive producer of the PBS financial television series WealthTrack.",
    "zh": "约翰·C·“杰克”·博格（1929–2019）于1974年创立先锋领航集团（The Vanguard Group），并于1976年推出全球首只面向个人投资者的指数共同基金。康苏埃洛·麦克（Consuelo Mack）是美国公共电视网（PBS）知名财经节目《WealthTrack》的主持人兼执行制片人。"
  }
};

/* [PART 3] 正文双栏内容数据 */
const ARTICLE_COLUMNS = [
  {
    "dateline": "NEW YORK · NOVEMBER 2012",
    "blocks": [
      {
        "noIndent": true,
        "dropCap": "I",
        "en": "n November 2012, shortly after publishing his landmark book <em>The Clash of Cultures: Investment vs. Speculation</em>, John C. “Jack” Bogle joined host Consuelo Mack on <em>WealthTrack</em> for an extended retrospective of his sixty-year career. Founder of The Vanguard Group—now the world’s largest mutual fund organization—and creator of the first index mutual fund in 1976, Bogle built Vanguard as a mutually owned company belonging solely to its fund shareholders rather than outside stockholders. By 2012, his pioneering Vanguard 500 Index Fund and its institutional counterpart each surpassed $100 billion in assets, proving that low-cost, passive index investing could outpace high-fee Wall Street orthodoxy.",
        "zh": "2012年11月，在里程碑式著作《文化的冲突：投资还是投机》出版不久后，约翰·C·“杰克”·博格做客康苏埃洛·麦克主持的财经节目《WealthTrack》，全面回顾了他六十年的华尔街生涯。作为全球最大共同基金公司先锋领航集团的创始人以及1976年首只指数共同基金的缔造者，博格将先锋设计为由基金持有人共同拥有的“互助型”企业，而非服务于外部股东。截至2012年，他首创的先锋500指数基金及其机构版资产规模均已突破1000亿美元，有力印证了低成本被动指数投资足以胜过华尔街的高费率传统。"
      },
      {
        "en": "Mack opened the conversation by quoting Bogle’s 1951 Princeton University senior thesis, in which the twenty-one-year-old student argued that mutual funds could only honor the standard of fiduciary duty by serving investors in “the most economical, efficient, and honest way possible.” Recalling his start in 1951 under Wellington Fund founder Walter L. Morgan, Bogle described a vastly smaller industry: Wellington managed roughly $140 million across a single balanced fund with about forty employees. Management and distribution were cleanly separated—stewardship stood on one side and salesmanship on the other—allowing the firm to focus entirely on prudent, long-term, low-turnover investing.",
        "zh": "麦克在访谈开篇引用了博格1951年撰写于普林斯顿大学的本科毕业论文——年仅21岁的博格当时便提出，共同基金唯有以“最经济、最高效、最诚实的方式”服务个人与机构投资者，才能恪守受托人职责。回忆1951年在威灵顿基金创始人沃尔特·L·摩根麾下入行的情景，博格描绘了一个截然不同的早期行业：当时的威灵顿基金仅管理着约1.4亿美元资产，全公司约40名员工只专注于这一只股债平衡型基金。资产管理与产品销售彼此分离，受托管理与市场推销各守其位，使团队得以全心投入审慎、长期、低换手率的投资。"
      },
      {
        "en": "Over the ensuing six decades, total mutual fund assets surged from $2.5 billion to $12.5 trillion, transforming the industry’s soul. <span class=\"quote-mark\">“In those days, it was a profession with aspects of a business; today, it is a business with aspects—and too few—of a profession,”</span> Bogle observed. Instead of stewarding a single fund, giant financial conglomerates now oversee two hundred or three hundred funds at once, replacing fiduciary duty with product marketing—making whatever hot, leveraged, or short-term fund will sell. Because publicly traded fund managers seek to maximize returns on their own corporate capital while fund investors seek to maximize returns on theirs, Bogle warned that <span class=\"quote-mark\">“no man can serve two masters.”</span>",
        "zh": "然而在随后的六十年间，美国共同基金总规模从25亿美元膨胀至12.5万亿美元，彻底改变了行业的灵魂。博格犀利地指出：<span class=\"quote-mark\">“当年，这是一项带有商业色彩的专业事业；而今天，它变成了一门只剩寥寥几分专业精神的生意。”</span>大型金融集团不再专注管好一只基金，而是同时运作两三百只基金，用“造出好卖的产品”的营销思维取代了“卖好用心管理的产品”的受托责任。由于上市基金公司的目标是让自身股东资本回报最大化，而基民的目标是让基金净值回报最大化，博格警示道：<span class=\"quote-mark\">“人不能同时侍奉两个主人。”</span>"
      },
      {
        "type": "pullQuote",
        "en": "“In 1951, mutual funds were a profession with aspects of a business. Today, it is a business with too few aspects of a profession.”",
        "zh": "“1951年，共同基金业是一项带有商业色彩的专业事业；而今天，它变成了一门只剩寥寥几分专业精神的生意。”"
      },
      {
        "en": "Asked how this flawed structure could be reformed, Bogle outlined two paths, beginning with what he called the “Adam Smith solution”: investors voting with their feet and moving capital to true fiduciaries such as Vanguard, Dodge & Cox, or Longleaf Partners. Across the preceding six years, investors withdrew $800 billion from actively managed equity funds while pouring $600 billion into index funds—a capital shift Bogle called a financial tsunami. The arithmetic behind that exodus is stark: when equity funds yield roughly 2 percent in dividends, an index fund charging 0.05 percent leaves 1.95 percent for the investor, whereas an active fund charging 1.40 percent confiscates roughly 60 to 70 percent of the dividend income. Compounded over 25 to 50 years, giving up two percentage points a year to fees erodes nearly 75 percent of an investor’s ending wealth.",
        "zh": "谈及如何改革这一存在结构性缺陷的体系，博格提出了两条路径，首先是“亚当·斯密式解决方案”——投资者用脚投票，将资金转向先锋领航、道奇考克斯（Dodge & Cox）或长叶合伙人（Longleaf Partners）等真正恪守受托责任的机构。在此前六年间，投资者从主动管理型股票基金撤资8000亿美元，同时向指数基金注入6000亿美元，博格称之为一场金融海啸。这场资金大迁徙背后的算术逻辑冷酷而清晰：当股票基金股息率约为2%时，费率仅0.05%的指数基金能为投资者保留1.95%的收益，而费率高达1.40%的主动基金则抽走了约六到七成的股息收入。在25至50年的复利周期下，每年多付出2个百分点的费率，最终将吞噬投资者近75%的终端财富。"
      },
      {
        "en": "Bogle also dismantled the enduring myth that investors can reliably pick market-beating active managers in advance. Drawing on historical charts comparing major winning funds against the S&P 500, he demonstrated the relentless law of reversion to the mean: funds that outperform in one era almost invariably lag in the next, ending up behind the index after costs. He recalled an April 2000 issue of <em>Money Magazine</em> filled with advertisements boasting five-year annualized returns of 43 percent to 105 percent—virtually all of which collapsed over the following five years. Moreover, roughly half of all mutual funds disappear over a 10- to 15-year span, creating a deceptive illusion of competence through survivorship bias.",
        "zh": "博格还戳破了投资者能够提前精准挑选出跑赢市场的主动基金经理这一迷思。他援引书中将历史上表现最优异的基金与标普500指数对比的图表，揭示了“均值回归”这一铁律：在一个时期傲视群雄的基金，几乎无一例外会在下一阶段陷入平庸甚至落后，扣除费用后最终跑输指数。他回忆起2000年4月的一期《金钱》杂志，版面上充斥着宣称五年年化回报率高达43%至105%的基金广告，而这些明星基金在随后的五年里全线溃败。此外，大约一半的共同基金会在10至15年间清盘消亡，幸存者偏差让整个行业的长期业绩显得比实际更为体面。"
      },
      {
        "en": "To illustrate the danger of abandoning investment discipline for marketing fads, Bogle shared the rise, fall, and renaissance of his own Wellington Fund. In the mid-1960s, amid the speculative “go-go” era, a young and overconfident Bogle merged Wellington with an aggressive Boston investment firm. The new managers turned a conservative balanced fund into a high-turnover speculative vehicle—raising equity exposure from 65 percent to over 82 percent and pushing portfolio beta to 1.03. When the market turned, Wellington’s assets plunged from $2 billion to $400 million. After founding Vanguard in 1974 and launching the first index fund in 1975–1976, Bogle returned as chairman of Wellington Fund’s board in 1978, mandated a return to high-quality income stocks and a 65/35 stock-bond balance, and watched the fund rebound to $64 billion—outpacing average balanced funds by 50 basis points annually (8.2 percent vs. 7.7 percent), 40 basis points of which came directly from lower costs.",
        "zh": "为了说明背离投资纪律、追逐市场潮流的危害，博格坦诚分享了威灵顿基金“崛起、陨落与复兴”的亲身教训。20世纪60年代中期，在狂热的“暴走时代”（Go-Go Era）投机浪潮下，年轻气盛的博格主导威灵顿与一家激进的波士顿投资公司合并。新任基金经理将原本稳健的平衡型基金改造成高换手的投机工具，股票仓位从65%飙升至82%以上，组合贝塔值高达1.03。市场逆转后，威灵顿基金规模从20亿美元暴跌至4亿美元。1974年创立先锋领航并推出首只指数基金后，博格于1978年以威灵顿基金董事会主席的身份力挽狂澜，要求恢复优质股息股配置与65/35股债平衡纪律。此后该基金重振雄风，规模回升至640亿美元，生命周期年化回报率达8.2%，领先同类平衡基金均值50个基点——其中40个基点直接归功于低费率优势。"
      }
    ]
  },
  {
    "blocks": [
      {
        "noIndent": true,
        "en": "Turning from individual funds to the broader financial system, Bogle argued that Wall Street had drifted far from its economic purpose of capital formation—directing savings into productive enterprises through initial and secondary public offerings. While U.S. corporations raise roughly $250 billion a year in new equity capital, Wall Street generates $33 trillion in annual stock trading—meaning that 99.2 percent of market activity is speculative trading among investors, while less than 0.8 percent represents genuine long-term investment. Because <span class=\"quote-mark\">“the tyranny of compounding long-term costs overwhelms the magic of compounding long-term returns,”</span> Bogle called for a second, legislative reform: enacting a binding federal fiduciary standard under the Investment Company Act of 1940 so that every institutional money manager must put client interests first, while eliminating corporate governance conflicts across the 33 percent of U.S. equities controlled by mutual funds.",
        "zh": "将视野从单只基金拓展至整个金融体系，博格指出华尔街已严重偏离“资本形成”这一核心经济使命——即通过IPO和增发将储蓄引导至最具生产力的创新企业。美国企业每年通过股权融资筹集的新资本约为2500亿美元，而华尔街每年的股票交易额却高达33万亿美元——这意味着市场99.2%的活动都是投资者之间互相博弈的投机换手，真正服务于实体资本形成的长期投资不足0.8%。正因<span class=\"quote-mark\">“长期复利成本的暴政终将吞噬长期复利回报的魔力”</span>，博格呼吁推动第二条改革路径：在《1940年投资公司法》框架下确立具有约束力的联邦受托责任标准，强制所有机构资产管理人将客户利益置于首位，并消除共同基金在持有全美33%上市公司股权时存在的公司治理利益冲突。"
      },
      {
        "type": "pullQuote",
        "en": "“The tyranny of compounding long-term costs overwhelms the magic of compounding long-term returns.”",
        "zh": "“长期复利成本的暴政，终将吞噬长期复利回报的魔力。”"
      },
      {
        "en": "In the final segment of the interview, Consuelo Mack walked Bogle through the ten investment rules distilled in <em>The Clash of Cultures</em>. First, <strong>remember reversion to the mean</strong>: never extrapolate past fund performance into the future, because yesterday’s winners routinely become tomorrow’s laggards. Second, <strong>time is your friend</strong>: at a 7 percent annualized return, capital doubles every ten years, turning early patience into extraordinary compounding. Third, <strong>buy right, hold tight</strong>: select sound, low-cost funds and refuse to abandon your plan during inevitable market downturns. Fourth, <strong>have realistic expectations</strong>: fundamental stock returns equal dividend yield (around 2 percent) plus nominal corporate earnings growth (around 5 percent), pointing toward a 7 percent long-term nominal return, while speculative swings in price-to-earnings multiples cancel out to zero over a century. Fifth, <strong>forget the needle, buy the haystack</strong>: eliminate individual stock and manager risk by owning the entire market.",
        "zh": "在访谈的最后部分，麦克引导博格逐一解读了《文化的冲突》中凝练的个人投资者十大法则。<strong>第一，牢记均值回归</strong>：切勿将基金的过往业绩线性外推至未来，昨日的赢家往往会沦为明日的输家。<strong>第二，时间是你的朋友</strong>：按7%的年化收益率计算，资金每十年翻一番，尽早起步并保持耐心将释放惊人的复利威力。<strong>第三，买对并紧握</strong>：选定稳健的低成本基金后，切勿在市场不可避免的低迷期轻言放弃。<strong>第四，保持合理的收益预期</strong>：股票的基本面回报等于股息率（约2%）加上企业名义盈利增速（约5%），即大约7%的长期名义回报；而市盈率倍数波动带来的投机性回报在百年尺度上趋近于零。<strong>第五，放弃寻找草垛里的绣花针，买下整个草垛</strong>：通过持有全市场指数彻底消除个股风险与基金经理风险。"
      },
      {
        "en": "Bogle then completed the remaining five rules. Sixth, <strong>minimize the croupier’s take</strong>: keep investment expenses rock-bottom so Wall Street does not siphon off your compounding gains. Seventh, <strong>there is no escaping risk</strong>: parking all your money in bank certificates of deposit yielding 1.5 percent amid 2.5 percent inflation guarantees a minus 1 percent real return; investors need equities for growth and short- to intermediate-term bonds as a stabilizing anchor. Eighth, <strong>beware fighting the last war</strong>: do not over-engineer portfolios around yesterday’s inflation or crisis headlines at the expense of long-term gross returns. Ninth, <strong>the hedgehog beats the fox</strong>: quoting the ancient Greek poet Archilochus—<em>“The fox knows many things, but the hedgehog knows one great thing”</em>—Bogle contrasted Wall Street’s complex, high-fee “foxes” with the simple index “hedgehog” that captures the market’s full return.",
        "zh": "随后，博格阐释了其余五条法则。<strong>第六，最大限度减少“庄家抽水”</strong>：将投资费用压至最低，不让华尔街蚕食你的复利果实。<strong>第七，风险无处可逃</strong>：在2.5%的通胀环境下把全部资金存入利率仅1.5%的银行存单，等于锁定了每年负1%的实际购买力损失；投资者需要用股票获取长期增长，同时以中短期债券作为压舱石。<strong>第八，警惕“打上一场战争”</strong>：切勿过度围绕上一轮通胀或危机新闻来配置资产，以免牺牲长期总回报。<strong>第九，刺猬胜过狐狸</strong>：博格引用古希腊诗人阿基洛科斯的名言——“狐狸知道许多小事，而刺猬只知道一件大事”——将精通复杂金融技巧却收取高昂费用的华尔街“狐狸”，与只凭“低成本持有全市场”这一条大道至简法则便稳操胜券的指数“刺猬”作了鲜明对比。"
      },
      {
        "noIndent": true,
        "endMark": true,
        "en": "Finally, Bogle emphasized his tenth and overarching rule: <strong>stay the course</strong>. Most investors lose not because of how stocks and bonds perform, but because of self-destructive behavior—buying enthusiastically at market peaks and selling in panic at market bottoms. Establish a sensible asset allocation between stock and bond index funds, gradually tilt toward bonds as retirement approaches, and resist emotional tinkering—or, in Bogle’s memorable phrase, <em>“don’t do something, just stand there.”</em> Asked by Mack to name the single core holding that every investor should own in a long-term diversified portfolio, Bogle answered without hesitation: <span class=\"quote-mark\">“Total U.S. Stock Market Index Fund, period.”</span>",
        "zh": "最后，博格重申了贯穿其一生的第十条核心法则：<strong>坚守航向（Stay the Course）</strong>。大多数投资者之所以亏损，并非因为股债资产本身表现不佳，而是源于追涨杀跌的自我毁灭式行为——在市场狂热顶点盲目冲入，在恐慌谷底仓皇割肉。制定合理的股债指数基金配置比例，随着退休临近逐步提高债券权重，克制情绪化折腾的冲动——用博格的话说，就是<em>“别瞎折腾，稳稳站住就好”</em>。当麦克请他为所有长期多元化投资者推荐唯一的核心基石配置时，博格毫不犹豫地给出了答案：<span class=\"quote-mark\">“美国全市场股票指数基金，仅此而已。”</span>"
      }
    ]
  }
];

/* [PART 4] 汇总导出对象（供 reader.html 调用） */
window.ARTICLE_DATA = {
  cover: {
    enabled: true,
    caption: "John C. Bogle · Consuelo Mack WealthTrack (November 2012)",
    tags: ARTICLE_TAGS,
    svg: ARTICLE_COVER_SVG,
    backSvg: ARTICLE_BACK_COVER_SVG
  },
  meta: ARTICLE_META,
  bookCaption: ARTICLE_HEADER.bookCaption,
  headline: ARTICLE_HEADER.headline,
  byline: ARTICLE_HEADER.byline,
  authorBio: ARTICLE_HEADER.authorBio,
  columns: ARTICLE_COLUMNS
};
