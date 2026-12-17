/**
 * ============================================================================
 * 《Bitcoin: A Peer-to-Peer Electronic Cash System》双语内容与 SVG 封面资源文件
 * 配套阅读器框架：reader.html
 *
 * 【代码结构分区说明 — 方便后续单独修改】
 *   [PART 1] ARTICLE_COVER_SVG / ARTICLE_BACK_COVER_SVG / ARTICLE_TAGS —— 独立封面区块
 *   [PART 2] ARTICLE_META / ARTICLE_HEADER —— 文章标题、刊头、作者、导语等元信息
 *   [PART 3] ARTICLE_COLUMNS —— 纯双栏英文与中文对照段落（增删段落、调整金句仅改此处）
 *   [PART 4] window.ARTICLE_DATA —— 汇总导出对象（供 reader.html 自动读取）
 * ============================================================================
 */

/* ============================================================================
 * [PART 1] 文章封面 SVG 与内容标签（完全独立，修改正文不会误触）
 * ============================================================================ */
const ARTICLE_TAGS = ["财经", "密码学", "分布式系统", "金融科技", "经典论文"];

const ARTICLE_COVER_SVG = `
<svg viewBox="0 0 680 960" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bitcoin: A Peer-to-Peer Electronic Cash System 精装典藏封面">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0B0F19"/>
      <stop offset="55%" stop-color="#111827"/>
      <stop offset="100%" stop-color="#1E293B"/>
    </linearGradient>
    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FBBF24"/>
      <stop offset="100%" stop-color="#D97706"/>
    </linearGradient>
    <pattern id="hashGrid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#334155" stroke-width="0.6" stroke-opacity="0.35"/>
    </pattern>
  </defs>

  <rect width="680" height="960" fill="url(#bgGrad)"/>
  <rect width="680" height="960" fill="url(#hashGrid)"/>
  <rect x="34" y="34" width="612" height="892" fill="none" stroke="#F59E0B" stroke-width="1.4" stroke-opacity="0.5"/>
  <rect x="44" y="44" width="592" height="872" fill="none" stroke="#94A3B8" stroke-width="0.6" stroke-opacity="0.25"/>

  <text x="68" y="88" fill="#94A3B8" font-family="Georgia, serif" font-size="13" letter-spacing="3">GENESIS PAPER · OCTOBER 31, 2008</text>
  <line x1="68" y1="104" x2="612" y2="104" stroke="#F59E0B" stroke-width="1.5" stroke-opacity="0.6"/>

  <g transform="translate(340, 340)">
    <circle cx="0" cy="0" r="132" fill="none" stroke="#F59E0B" stroke-width="1" stroke-dasharray="6 6" stroke-opacity="0.5"/>
    <circle cx="0" cy="0" r="102" fill="#0F172A" stroke="url(#goldGrad)" stroke-width="2.5"/>
    <line x1="-195" y1="0" x2="-102" y2="0" stroke="#38BDF8" stroke-width="1.5" stroke-opacity="0.6"/>
    <line x1="102" y1="0" x2="195" y2="0" stroke="#38BDF8" stroke-width="1.5" stroke-opacity="0.6"/>
    <rect x="-219" y="-12" width="24" height="24" rx="4" fill="#1E293B" stroke="#38BDF8" stroke-width="1.5"/>
    <rect x="195" y="-12" width="24" height="24" rx="4" fill="#1E293B" stroke="#38BDF8" stroke-width="1.5"/>
    <line x1="0" y1="-185" x2="0" y2="-132" stroke="#F59E0B" stroke-width="1.2" stroke-opacity="0.5"/>
    <line x1="0" y1="132" x2="0" y2="185" stroke="#F59E0B" stroke-width="1.2" stroke-opacity="0.5"/>
    <text x="0" y="28" text-anchor="middle" fill="url(#goldGrad)" font-family="Georgia, serif" font-size="88" font-weight="bold">₿</text>
  </g>

  <text x="340" y="575" text-anchor="middle" fill="#F8FAFC" font-family="Georgia, serif" font-size="58" font-weight="bold" letter-spacing="8">BITCOIN</text>
  <text x="340" y="616" text-anchor="middle" fill="#FBBF24" font-family="Georgia, serif" font-size="18" letter-spacing="4">A PEER-TO-PEER ELECTRONIC CASH SYSTEM</text>
  <line x1="180" y1="646" x2="500" y2="646" stroke="#475569" stroke-width="1"/>
  <text x="340" y="690" text-anchor="middle" fill="#E2E8F0" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="26" font-weight="600" letter-spacing="2">比特币：一种点对点的电子现金系统</text>
  <text x="340" y="726" text-anchor="middle" fill="#94A3B8" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="14" letter-spacing="1">中英双语对照典藏版 · 全十二章完整收录</text>

  <line x1="68" y1="836" x2="612" y2="836" stroke="#334155" stroke-width="1"/>
  <text x="68" y="872" fill="#F8FAFC" font-family="Georgia, serif" font-size="17" font-weight="bold">Satoshi Nakamoto (中本聪)</text>
  <text x="68" y="896" fill="#94A3B8" font-family="monospace" font-size="12">satoshin@gmx.com · www.bitcoin.org</text>
  <text x="612" y="886" text-anchor="end" fill="#F59E0B" font-family="monospace" font-size="12">SHA-256 · PoW</text>
</svg>
`;

const ARTICLE_BACK_COVER_SVG = `
<svg viewBox="0 0 680 960" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bitcoin Whitepaper 背封与内容标签">
  <defs>
    <linearGradient id="backBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0F172A"/>
      <stop offset="100%" stop-color="#090D16"/>
    </linearGradient>
  </defs>
  <rect width="680" height="960" fill="url(#backBg)"/>
  <rect x="34" y="34" width="612" height="892" fill="none" stroke="#475569" stroke-width="1"/>
  <text x="68" y="92" fill="#F59E0B" font-family="monospace" font-size="14" letter-spacing="2">BACK COVER · 内容提要与分类标签</text>
  <line x1="68" y1="110" x2="612" y2="110" stroke="#334155" stroke-width="1"/>
  <text x="68" y="168" fill="#F8FAFC" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="22" font-weight="bold">关于本书 · About This Paper</text>
  <text x="68" y="216" fill="#CBD5E1" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="15">2008 年 10 月 31 日，化名为中本聪（Satoshi Nakamoto）的作者发布这篇</text>
  <text x="68" y="246" fill="#CBD5E1" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="15">仅 9 页的划时代论文，首次提出基于密码学证明而非第三方信任的点对点</text>
  <text x="68" y="276" fill="#CBD5E1" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="15">电子现金系统，以工作量证明（PoW）与最长链共识彻底解决了“双花”难题。</text>
  <line x1="68" y1="440" x2="612" y2="440" stroke="#334155" stroke-width="1"/>
  <text x="68" y="484" fill="#F8FAFC" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="18" font-weight="bold">内容分类标签 · Content Tags</text>
  <g transform="translate(68, 514)">
    <rect x="0" y="0" width="90" height="36" rx="18" fill="#1E293B" stroke="#F59E0B" stroke-width="1.2"/>
    <text x="45" y="23" text-anchor="middle" fill="#FBBF24" font-family="PingFang SC, sans-serif" font-size="14">财经</text>
    <rect x="104" y="0" width="102" height="36" rx="18" fill="#1E293B" stroke="#38BDF8" stroke-width="1.2"/>
    <text x="155" y="23" text-anchor="middle" fill="#7DD3FC" font-family="PingFang SC, sans-serif" font-size="14">密码学</text>
    <rect x="220" y="0" width="126" height="36" rx="18" fill="#1E293B" stroke="#34D399" stroke-width="1.2"/>
    <text x="283" y="23" text-anchor="middle" fill="#6EE7B7" font-family="PingFang SC, sans-serif" font-size="14">分布式系统</text>
    <rect x="360" y="0" width="114" height="36" rx="18" fill="#1E293B" stroke="#A78BFA" stroke-width="1.2"/>
    <text x="417" y="23" text-anchor="middle" fill="#C4B5FD" font-family="PingFang SC, sans-serif" font-size="14">金融科技</text>
    <rect x="0" y="52" width="114" height="36" rx="18" fill="#1E293B" stroke="#FB7185" stroke-width="1.2"/>
    <text x="57" y="75" text-anchor="middle" fill="#FDA4AF" font-family="PingFang SC, sans-serif" font-size="14">经典论文</text>
  </g>
</svg>
`;


/* ============================================================================
 * [PART 2] 文章元数据与版面配置
 * ============================================================================ */
const ARTICLE_META = {
  "pageTitle": "Bitcoin: A Peer-to-Peer Electronic Cash System — Satoshi Nakamoto (Oct. 31, 2008)",
  "badge": "WHITEPAPER · 2008.10.31",
  "toolbarTitle": "《Bitcoin: A Peer-to-Peer Electronic Cash System》双语典藏阅读器",
  "runningHeader": "Bitcoin Whitepaper",
  "mastheadHtml": "BITCOIN.ORG <strong>GENESIS PAPER</strong> OCTOBER 31, 2008"
};

const ARTICLE_HEADER = {
  "bookCaption": {
    "en": "Abstract. A purely peer-to-peer version of electronic cash would allow online payments to be sent directly from one party to another without going through a financial institution. Digital signatures provide part of the solution, but the main benefits are lost if a trusted third party is still required to prevent double-spending.",
    "zh": "摘要：一种纯粹的点对点电子现金系统，将允许在线支付直接从一方发送给另一方，而无需经过金融机构。数字签名提供了部分解决方案，但如果仍然需要可信第三方来防止双重支付（双花），主要优势就会丧失。"
  },
  "headline": {
    "en": "Bitcoin: A Peer-to-Peer Electronic Cash System",
    "zh": "比特币：一种点对点的电子现金系统"
  },
  "byline": "By Satoshi Nakamoto (satoshin@gmx.com · www.bitcoin.org)",
  "authorBio": {
    "en": "Satoshi Nakamoto is the pseudonymous author who published the Bitcoin whitepaper on October 31, 2008, and released the original Bitcoin reference client in January 2009.",
    "zh": "中本聪（Satoshi Nakamoto）是于 2008 年 10 月 31 日发表比特币白皮书、并于 2009 年 1 月发布首个比特币开源客户端的化名作者。"
  }
};


/* ============================================================================
 * [PART 3] 正文双栏内容数据（英文原版 + 中文翻译）
 * ============================================================================ */
const ARTICLE_COLUMNS = [
  {
    "dateline": "OCTOBER 31, 2008",
    "blocks": [
      {
        "noIndent": true,
        "dropCap": "W",
        "en": "E propose a solution to the double-spending problem using a peer-to-peer network. The network timestamps transactions by hashing them into an ongoing chain of hash-based proof-of-work, forming a record that cannot be changed without redoing the proof-of-work. The longest chain not only serves as proof of the sequence of events witnessed, but proof that it came from the largest pool of CPU power.",
        "zh": "我们提出了一种使用点对点网络来解决双重支付问题的方案。该网络通过将交易哈希并纳入一条不断延伸的基于哈希的工作量证明链条中来为交易加盖时间戳，从而形成一条除非重做工作量证明否则无法更改的记录。最长的链条不仅作为所见证事件顺序的证明，而且证明了它来自最大的 CPU 算力池。"
      },
      {
        "en": "<strong>1. Introduction.</strong> Commerce on the Internet has come to rely almost exclusively on financial institutions serving as trusted third parties to process electronic payments. While the system works well enough for most transactions, it still suffers from the inherent weaknesses of the trust based model. Completely non-reversible transactions are not really possible, since financial institutions cannot avoid mediating disputes.",
        "zh": "<strong>1. 引言。</strong>互联网上的商业活动几乎完全依赖金融机构作为可信第三方来处理电子支付。尽管这套体系在大多数交易中运转得足够好，但它仍然受制于基于信任模型的固有弱点。完全不可逆的交易实际上是不可能的，因为金融机构无法避免调解争议。"
      },
      {
        "type": "pullQuote",
        "en": "What is needed is an electronic payment system<br>based on cryptographic proof instead of trust.",
        "zh": "我们需要的是一种基于密码学证明而非信任的电子支付系统。"
      },
      {
        "noIndent": true,
        "en": "<span class=\"quote-mark\">What is needed is an electronic payment system based on cryptographic proof instead of trust, allowing any two willing parties to transact directly with each other without the need for a trusted third party.</span> Transactions that are computationally impractical to reverse would protect sellers from fraud, and routine escrow mechanisms could easily be implemented to protect buyers.",
        "zh": "我们需要的是一种基于密码学证明而非信任的电子支付系统，允许任何两个有交易意愿的双方直接进行交易，而无需可信第三方。在计算上不可行撤销的交易将保护卖家免受欺诈，而常规的托管机制也可以轻松实现以保护买家。"
      },
      {
        "en": "<strong>2. Transactions.</strong> <span class=\"quote-mark\">We define an electronic coin as a chain of digital signatures.</span> Each owner transfers the coin to the next by digitally signing a hash of the previous transaction and the public key of the next owner and adding these to the end of the coin. A payee can verify the signatures to verify the chain of ownership.",
        "zh": "<strong>2. 交易。</strong>我们将一枚电子货币定义为一条数字签名链。每一位所有者通过对前一次交易的哈希值与下一位所有者的公钥进行数字签名，并将这些签名附加到这枚货币的末尾，从而将其转移给下一位所有者。收款人可以通过验证这些签名来确认所有权链条。"
      },
      {
        "en": "The problem of course is the payee can’t verify that one of the owners did not double-spend the coin. To accomplish this without a trusted party, transactions must be publicly announced[1], and we need a system for participants to agree on a single history of the order in which they were received. The payee needs proof that at the time of each transaction, the majority of nodes agreed it was the first received.",
        "zh": "当然，问题在于收款人无法验证之前的所有者中是否有人对该货币进行过双重支付。要在没有可信方的情况下实现这一点，交易必须公开宣布[1]，并且我们需要一个系统让参与者对交易接收顺序的单一历史记录达成一致。收款人需要证明：在每笔交易发生时，大多数节点都同意它是最先收到的。"
      },
      {
        "en": "<strong>3. Timestamp Server.</strong> The solution we propose begins with a timestamp server. A timestamp server works by taking a hash of a block of items to be timestamped and widely publishing the hash, such as in a newspaper or Usenet post[2-5]. Each timestamp includes the previous timestamp in its hash, forming a chain, with each additional timestamp reinforcing the ones before it.",
        "zh": "<strong>3. 时间戳服务器。</strong>我们提出的解决方案从时间戳服务器开始。时间戳服务器的工作原理是：对一组需要加盖时间戳的数据区块取哈希值，并将该哈希值广泛公布，例如发表在报纸或 Usenet 帖子上[2-5]。每个时间戳在其哈希中都包含前一个时间戳，从而形成一条链，每一个新增的时间戳都会进一步加固之前的时间戳。"
      },
      {
        "en": "<strong>4. Proof-of-Work.</strong> To implement a distributed timestamp server on a peer-to-peer basis, we will need to use a proof-of-work system similar to Adam Back’s Hashcash[6]. <span class=\"quote-mark\">Proof-of-work is essentially one-CPU-one-vote.</span> The majority decision is represented by the longest chain, which has the greatest proof-of-work effort invested in it.",
        "zh": "<strong>4. 工作量证明。</strong>为了在点对点基础上实现分布式时间戳服务器，我们需要使用类似于 Adam Back 的 Hashcash[6] 的工作量证明系统。工作量证明本质上是“一 CPU 一票”。多数决定由最长的链来代表，因为其中投入了最大的工作量证明努力。"
      },
      {
        "en": "<strong>5. Network.</strong> The steps to run the network are: (1) New transactions are broadcast to all nodes. (2) Each node collects new transactions into a block. (3) Each node works on finding a difficult proof-of-work for its block. (4) When a node finds a proof-of-work, it broadcasts the block to all nodes. (5) Nodes accept the block only if all transactions in it are valid and not already spent. (6) Nodes express their acceptance of the block by working on creating the next block in the chain, using the hash of the accepted block as the previous hash.",
        "zh": "<strong>5. 网络。</strong>运行网络的步骤如下：（1）新交易广播到所有节点。（2）每个节点将新交易收集到一个区块中。（3）每个节点致力于为其区块寻找高难度的工作量证明。（4）当节点找到工作量证明时，将该区块广播给所有节点。（5）仅当区块中的所有交易有效且未被花费时，节点才接受该区块。（6）节点通过使用已接受区块的哈希作为前一个哈希来创建下一个区块，以此表达接受。"
      },
      {
        "en": "<strong>6. Incentive.</strong> By convention, the first transaction in a block is a special transaction that starts a new coin owned by the creator of the block. Once a predetermined number of coins have entered circulation, the incentive can transition entirely to transaction fees and be completely inflation free. <span class=\"quote-mark\">He ought to find it more profitable to play by the rules, such rules that favour him with more new coins than everyone else combined, than to undermine the system and the validity of his own wealth.</span>",
        "zh": "<strong>6. 激励。</strong>按照惯例，区块中的第一笔交易是一笔特殊交易，生成一枚由该区块创建者所有的新货币。一旦预定数量的货币进入流通，激励机制就可以完全过渡到交易手续费，从而实现完全无通胀。攻击者应当会发现遵守规则更有利可图——这样的规则能让他获得比其他所有人总和还要多的新货币，远胜于破坏整个系统以及自身财富的有效性。"
      }
    ]
  },
  {
    "blocks": [
      {
        "noIndent": true,
        "en": "<strong>7. Reclaiming Disk Space.</strong> Once the latest transaction in a coin is buried under enough blocks, the spent transactions before it can be discarded to save disk space. To facilitate this without breaking the block’s hash, transactions are hashed in a Merkle Tree[7][2][5], with only the root included in the block’s hash. A block header with no transactions would be about 80 bytes (4.2MB per year at 10-minute intervals).",
        "zh": "<strong>7. 回收磁盘空间。</strong>一旦一枚货币的最新交易被埋在足够多的区块之下，它之前的已花费交易就可以被丢弃以节省磁盘空间。为此，交易被哈希成一棵默克尔树（Merkle Tree）[7][2][5]，只有树根被包含在区块的哈希中。不包含交易的区块头大小约为 80 字节（按每 10 分钟一个区块计算，每年仅 4.2MB）。"
      },
      {
        "en": "<strong>8. Simplified Payment Verification.</strong> It is possible to verify payments without running a full network node. A user only needs to keep a copy of the block headers of the longest proof-of-work chain, and obtain the Merkle branch linking the transaction to the block it’s timestamped in.",
        "zh": "<strong>8. 简化支付验证。</strong>在不运行完整网络节点的情况下验证支付是可行的。用户只需保留最长工作量证明链的区块头副本，并获取将该交易链接到其加盖时间戳所在区块的默克尔分支即可。"
      },
      {
        "en": "<strong>9. Combining and Splitting Value.</strong> To allow value to be split and combined, transactions contain multiple inputs and outputs. Normally there will be either a single input from a larger previous transaction or multiple inputs combining smaller amounts, and at most two outputs: one for the payment, and one returning the change, if any, back to the sender.",
        "zh": "<strong>9. 价值的组合与拆分。</strong>为了允许价值进行拆分和组合，交易包含多个输入和输出。通常要么是来自先前较大交易的单个输入，要么是组合较小金额的多个输入；而输出最多有两个：一个用于支付，另一个（如果有找零）将零钱退还给发送方。"
      },
      {
        "en": "<strong>10. Privacy.</strong> The traditional banking model achieves a level of privacy by limiting access to information to the parties involved and the trusted third party. <span class=\"quote-mark\">Privacy can still be maintained by breaking the flow of information in another place: by keeping public keys anonymous.</span> As an additional firewall, a new key pair should be used for each transaction.",
        "zh": "<strong>10. 隐私。</strong>传统银行模型通过限制只有交易相关方和可信第三方才能访问信息来实现隐私保护。在比特币中，仍然可以通过在另一处切断信息流来维护隐私：即保持公钥匿名。作为额外的防火墙，每笔交易都应使用一对新的密钥。"
      },
      {
        "en": "<strong>11. Calculations.</strong> We consider the scenario of an attacker trying to generate an alternate chain faster than the honest chain. Characterized as a Binomial Random Walk, the probability of an attacker catching up from z blocks behind is q_z = (q/p)^z when p > q. Using Poisson distribution lambda = z*(q/p), for P < 0.001: q=0.10 requires z=5; q=0.15 requires z=8; q=0.20 requires z=11; q=0.25 requires z=15; q=0.30 requires z=24; q=0.35 requires z=41; q=0.40 requires z=89; q=0.45 requires z=340.",
        "zh": "<strong>11. 计算。</strong>我们考虑攻击者试图以比诚实链更快的速度生成替代链的情景。作为二项随机游走，当 p > q 时，攻击者从落后 z 个区块追上的概率为 q_z = (q/p)^z。结合泊松分布 lambda = z*(q/p)，求解使攻击成功概率 P < 0.1% 所需的确认区块数：q=0.10 时 z=5；q=0.15 时 z=8；q=0.20 时 z=11；q=0.25 时 z=15；q=0.30 时 z=24；q=0.35 时 z=41；q=0.40 时 z=89；q=0.45 时 z=340。"
      },
      {
        "type": "pullQuote",
        "en": "The network is robust in its<br>unstructured simplicity.",
        "zh": "这个网络在其非结构化的简洁性中展现出强大的鲁棒性。"
      },
      {
        "noIndent": true,
        "en": "<strong>12. Conclusion.</strong> We have proposed a system for electronic transactions without relying on trust. <span class=\"quote-mark\">The network is robust in its unstructured simplicity.</span> Nodes work all at once with little coordination. They vote with their CPU power, expressing their acceptance of valid blocks by working on extending them and rejecting invalid blocks by refusing to work on them. Any needed rules and incentives can be enforced with this consensus mechanism.",
        "zh": "<strong>12. 结论。</strong>我们提出了一种不依赖信任的电子交易系统。这个网络在其非结构化的简洁性中展现出强大的鲁棒性。节点只需极少协调即可同时工作。它们用自己的 CPU 算力投票，通过致力于延长有效区块来表达接受，通过拒绝在无效区块上工作来表达拒绝。任何所需的规则和激励都可以通过这一共识机制来强制执行。"
      },
      {
        "endMark": true,
        "en": "<strong>References.</strong> [1] W. Dai, “b-money,” 1998. [2] H. Massias, X.S. Avila, and J.-J. Quisquater, 1999. [3] S. Haber, W.S. Stornetta, 1991. [4] D. Bayer, S. Haber, W.S. Stornetta, 1993. [5] S. Haber, W.S. Stornetta, 1997. [6] A. Back, “Hashcash,” 2002. [7] R.C. Merkle, “Protocols for public key cryptosystems,” 1980. [8] W. Feller, “An introduction to probability theory and its applications,” 1957.",
        "zh": "<strong>参考文献。</strong>[1] W. Dai，《b-money》，1998。[2] H. Massias 等，1999。[3] S. Haber, W.S. Stornetta，1991。[4] D. Bayer 等，1993。[5] S. Haber, W.S. Stornetta，1997。[6] A. Back，《Hashcash》，2002。[7] R.C. Merkle，《公钥密码系统协议》，1980。[8] W. Feller，《概率论及其应用导论》，1957。"
      }
    ]
  }
];


/* ============================================================================
 * [PART 4] 汇总导出对象（供 reader.html 阅读器框架调用）
 * ============================================================================ */
window.ARTICLE_DATA = {
  cover: {
    enabled: true,
    caption: "创世典藏封面 · 2008 年 10 月 31 日比特币白皮书（含 AI 内容标签背封）",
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