/**
 * Complete literary content for the interactive book edition:
 * 《活出意義來：從集中營說到存在主義》(Man's Search for Meaning)
 * Prepared for Book Club Shared Reading & Presentation.
 */
window.BOOK_SPREADS = [
  // =========================================================================
  // SPREAD 1 (pp. 01 - 02): 目錄 · 卷首扉頁與全書目錄
  // =========================================================================
  {
    id: 'contents',
    shortLabel: '目錄',
    chapterTitle: '卷首扉頁 · 全書目錄',
    enHeader: 'Contents · Collector’s Reading Guide',
    leftPageNum: '01',
    rightPageNum: '02',
    leftHTML: `
      <div class="chapter-kicker">卷首扉頁 · FRONTISPIECE</div>
      <h2 class="page-title">活出意義來</h2>
      <div class="page-subtitle">Man's Search for Meaning · 讀書會共讀典藏版</div>
      <p class="lead-drop">
        一九四六年，奧地利精神科醫師維克多·弗蘭克走出納粹集中營的廢墟，在短短九天內口述完成了這部震撼世界的生命見證。八十年來，它始終提醒著每一位讀者：即使在最幽暗的時刻，人依然保有為生命賦予意義的自由。
      </p>
      <div class="stat-grid" style="margin:14px 0 16px;">
        <div class="stat-card">
          <div class="stat-val">1946</div>
          <div class="stat-lbl">德文初版・作者九天口述完稿</div>
        </div>
        <div class="stat-card">
          <div class="stat-val">1,600 萬+</div>
          <div class="stat-lbl">全球累積銷量・譯成逾 50 種語言</div>
        </div>
        <div class="stat-card">
          <div class="stat-val">Top 10</div>
          <div class="stat-lbl">美國國會圖書館評選十大最具影響力書籍</div>
        </div>
        <div class="stat-card">
          <div class="stat-val">1967</div>
          <div class="stat-lbl">趙可式、沈錦惠合譯・光啟文化初版引進</div>
        </div>
      </div>
      <blockquote class="pull-quote">
        「懂得『為何』而活的人，差不多『任何』痛苦都忍受得住。」
        <span class="quote-source">—— 尼采（弗蘭克於全書核心反覆引用的精神座標）</span>
      </blockquote>
      <p style="font-size:0.82em; color:var(--ink-muted); margin-top:10px;">
        閱讀指引：點擊右頁任一章節、使用上方導覽列，或按鍵盤 <code>←</code> / <code>→</code> 鍵即可自在翻頁。
      </p>
    `,
    rightHTML: `
      <div class="chapter-kicker">全書目錄 · TABLE OF CONTENTS</div>
      <h2 class="page-title">章節導覽</h2>
      <div class="page-subtitle">Select any chapter to turn directly to its pages</div>
      <ul class="toc-list">
        <li class="toc-item" data-goto="2">
          <span class="toc-num">序</span>
          <span class="toc-name">為何這本書歷久彌新、如此重要？</span>
          <span class="toc-pg">03–04</span>
        </li>
        <li class="toc-item" data-goto="3">
          <span class="toc-num">壹</span>
          <span class="toc-name">作者本身：維克多·弗蘭克的傳奇一生</span>
          <span class="toc-pg">05–06</span>
        </li>
        <li class="toc-item" data-goto="4">
          <span class="toc-num">貳</span>
          <span class="toc-name">故事內容（上）：集中營的三階段心理歷程</span>
          <span class="toc-pg">07–08</span>
        </li>
        <li class="toc-item" data-goto="5">
          <span class="toc-num">貳</span>
          <span class="toc-name">故事內容（下）：煉獄中照亮人性的經典時刻</span>
          <span class="toc-pg">09–10</span>
        </li>
        <li class="toc-item" data-goto="6">
          <span class="toc-num">參</span>
          <span class="toc-name">意義治療法（上）：靈魂的第三條道路與三途徑</span>
          <span class="toc-pg">11–12</span>
        </li>
        <li class="toc-item" data-goto="7">
          <span class="toc-num">參</span>
          <span class="toc-name">意義治療法（下）：悲劇性樂觀與臨床技法</span>
          <span class="toc-pg">13–14</span>
        </li>
        <li class="toc-item" data-goto="8">
          <span class="toc-num">肆</span>
          <span class="toc-name">獨特之處：何以超越同類心理與勵志經典？</span>
          <span class="toc-pg">15–16</span>
        </li>
        <li class="toc-item" data-goto="9">
          <span class="toc-num">伍</span>
          <span class="toc-name">照進日常的微光：與此刻生活的對話與反思</span>
          <span class="toc-pg">17–18</span>
        </li>
        <li class="toc-item" data-goto="10">
          <span class="toc-num">陸</span>
          <span class="toc-name">共讀沙龍：幾則提問</span>
          <span class="toc-pg">19–20</span>
        </li>
        <li class="toc-item" data-goto="11">
          <span class="toc-num">跋</span>
          <span class="toc-name">致敬經典・延伸共讀與尾聲</span>
          <span class="toc-pg">21–22</span>
        </li>
      </ul>
    `
  },

  // =========================================================================
  // SPREAD 2 (pp. 03 - 04): 序 · 這本書為何如此重要？
  // =========================================================================
  {
    id: 'why-it-matters',
    shortLabel: '為何重要',
    chapterTitle: '序章 · 為何這本書重要',
    enHeader: 'Prologue · Why This Book Endures',
    leftPageNum: '03',
    rightPageNum: '04',
    leftHTML: `
      <div class="chapter-kicker">時代意義 · SIGNIFICANCE</div>
      <h2 class="page-title">這本書為何如此重要？</h2>
      <div class="page-subtitle">“Trotzdem Ja zum Leben sagen” — 儘管如此，仍對生命說「是」</div>
      <p class="lead-drop">
        如果人類文明的圖書館裡只能留下十本書，用來回答「人在一無所有時為何仍值得活下去」，《活出意義來》無疑會名列其中。它薄如小冊，卻蘊藏著二十世紀最沉重也最澄澈的精神力量。
      </p>
      <div class="section-heading">一、人類精神韌性的極限實證</div>
      <p>
        多數討論幸福與人生意義的著作，誕生於安穩的書齋；但這本書的每一頁，都是在納粹奧斯威辛與達豪集中營的零下酷寒、飢餓與死亡威脅中，以血肉與尊嚴驗證而來。它證明了：即便剝奪了姓名、財產、至親與人身自由，人類內心仍存有一塊極權無法觸及的聖地。
      </p>
      <div class="section-heading">二、直指現代社會最深的隱疾：存在空虛</div>
      <p>
        戰後八十年後的今天，我們身處物質豐裕、演算法餵養、效率至上的時代，卻比以往更容易陷入焦慮、倦怠與無意義感。弗蘭克早在半世紀前便精準預言：人類真正的危機不再只是「活不下去」，而是<strong>「有活下去的手段，卻找不到活下去的意義」</strong>。
      </p>
    `,
    rightHTML: `
      <div class="chapter-kicker">永恆回響 · ENDURING LEGACY</div>
      <h2 class="page-title">跨越時代與生死的燈塔</h2>
      <div class="page-subtitle">Why We Read It Together Today</div>
      <div class="section-heading">三、跨越學科與生死的普世經典</div>
      <p>
        這本書同時撼動了心理治療、存在哲學、安寧療護與組織領導學。在華人世界，台灣安寧療護推手趙可式教授與沈錦惠修女於 1967 年將之譯介出版，數十年來陪伴無數病患、家屬與迷惘的靈魂走過生命幽谷。
      </p>
      <div class="section-heading">四、為何特別適合讀書會共讀？</div>
      <p>
        每個人在不同人生階段翻開這本書，讀到的句子都不盡相同：順境時它提醒我們莫忘初衷，逆境時它托住我們不至崩墜。透過共讀交換彼此的生命映照，更能看見弗蘭克所言——「每個人的意義皆獨一無二，唯有自己能給出答案」。
      </p>
      <blockquote class="pull-quote" style="margin-top:16px;">
        「懂得『為何』而活的人，差不多『任何』痛苦都忍受得住。」
        <span class="quote-source">—— 尼采（弗蘭克於全書核心反覆引用的精神座標）</span>
      </blockquote>
      <div class="scholar-note" style="margin-top:14px;">
        <strong>原書名小典故：</strong>1946 年德文初版原名為 <em>...trotzdem Ja zum Leben sagen</em>（《儘管如此，仍對生命說「是」》），直接取自奧地利集中營囚歌的副歌——這份「儘管如此」的勇氣，正是貫穿全書的靈魂主調。
      </div>
    `
  },

  // =========================================================================
  // SPREAD 2 (pp. 03 - 04): 壹 · 作者本身：維克多·弗蘭克
  // =========================================================================
  {
    id: 'author',
    shortLabel: '壹 · 作者',
    chapterTitle: '壹 · 作者維克多·弗蘭克',
    enHeader: 'Ch. I · Viktor E. Frankl',
    leftPageNum: '05',
    rightPageNum: '06',
    leftHTML: `
      <figure class="photo-plate portrait-plate">
        <img src="assets/images/author.jpg" alt="維也納精神科醫師與哲學家復古肖像意象">
        <figcaption>維克多·弗蘭克（1905–1997）意象肖像<br>維也納精神醫學教授・意義治療創始人</figcaption>
      </figure>
      <div class="timeline">
        <div class="timeline-row"><span class="timeline-year">1905</span>出生於奧地利維也納猶太家庭，少年時期即與佛洛伊德通信，並曾師承阿德勒。</div>
        <div class="timeline-row"><span class="timeline-year">1930s</span>獲醫學博士，創辦維也納青少年自殺防治諮商中心，大幅降低學生自殺率。</div>
        <div class="timeline-row"><span class="timeline-year">1942–45</span>與家人遭納粹逮捕，先後被關押於泰雷津、奧斯威辛、考弗靈與圖爾克海姆四座集中營，雙親、弟弟與懷孕的新婚妻子蒂莉皆罹難。</div>
        <div class="timeline-row"><span class="timeline-year">1946</span>重返維也納後僅花九天口述完稿，初版原名《儘管如此，仍對生命說「是」：一位心理學家在集中營的經歷》。</div>
        <div class="timeline-row"><span class="timeline-year">1955–97</span>任維也納大學教授、出版逾 30 本著作，67 歲考取飛行員執照並熱愛攀登阿爾卑斯山，享壽 92 歲。</div>
      </div>
    `,
    rightHTML: `
      <div class="chapter-kicker">作者素描 · THE AUTHOR</div>
      <h2 class="page-title">在廢墟裡重尋靈魂的醫師</h2>
      <div class="page-subtitle">He Who Practiced What He Preached</div>
      <p class="lead-drop">
        讀懂《活出意義來》，必須先認識弗蘭克這個人。他並非在受難之後才倉促拼湊出一套慰藉理論——相反地，他在入獄前早已構思「意義治療法」，而集中營成了這套思想最殘酷的試煉場。
      </p>
      <div class="moment-box">
        <h4>一塊大理石與放棄的美國簽證 <span>The Marble Fragment</span></h4>
        <p>
          二戰爆發前夕，弗蘭克其實已拿到美國領事館核發的移民簽證，足以獨自逃出生天。在去留天人交戰之際，他在家中桌上看見一塊大理石殘片——那是父親從納粹焚毀的維也納大猶太會堂瓦礫中撿回的十誡石碑碎片，上面殘留著一個希伯來字母。父親告訴他，那正是十誡中的<strong>「當孝敬父母，使你的日子得以長久」</strong>。弗蘭克當下決定放棄簽證，留在維也納陪伴年邁雙親，最終一同走入命運的風暴。
        </p>
      </div>
      <div class="moment-box">
        <h4>縫在大衣襯裡的手稿 <span>The Stolen Manuscript</span></h4>
        <p>
          被送入奧斯威辛時，他將畢生心血《醫師與靈魂》的手稿縫進大衣內襯，卻在入營搜身時連同衣物被無情沒收。後來他在營中感染致命的斑疹傷寒、高燒不退，為了對抗昏迷，他在偷來的納粹辦公廢紙片背面，用速記一字一句重建手稿。他深信：<strong>「這份尚未寫完的書，正在等著我活著出去完成它。」</strong>
        </p>
      </div>
      <div class="moment-box">
        <h4>拒絕仇恨與集體定罪的胸襟 <span>Beyond Bitterness</span></h4>
        <p>
          戰後得知摯親全數罹難，他並未沉溺於復仇，反而公開反對「集體罪責論」，主張罪責只能歸於個人。他畢生熱愛攀登阿爾卑斯峭壁與駕駛滑翔機——在他眼中，直面高度與恐懼，正如直面人生的限度。
        </p>
      </div>
    `
  },

  // =========================================================================
  // SPREAD 3 (pp. 05 - 06): 貳 · 故事內容（上）：集中營三階段心理歷程
  // =========================================================================
  {
    id: 'camp-stages',
    shortLabel: '貳 · 歷程',
    chapterTitle: '貳 · 集中營三階段歷程',
    enHeader: 'Ch. II · Concentration Camp',
    leftPageNum: '07',
    rightPageNum: '08',
    leftHTML: `
      <figure class="photo-plate">
        <img src="assets/images/camp-dawn.jpg" alt="冬日黎明微光穿透寒霧與木樁的黑白暖調攝影">
        <figcaption>「在被剝奪一切外在所有之後，人仍能抬眼望見天際的微光。」</figcaption>
      </figure>
      <div class="chapter-kicker">全書結構 · ARCHITECTURE</div>
      <h2 class="page-title">一部書，雙重視野</h2>
      <p>
        弗蘭克最初甚至打算「匿名出版」此書，只署名「囚犯編號 119104」，因為他無意書寫個人英雄傳記或血淚控訴，而是想回答一個平凡囚犯最切身的問題：<strong>「集中營裡的日常生活，究竟如何在普通人的心靈上留下烙印？」</strong>
      </p>
      <p>
        全書由兩部有機交織而成：<strong>第一部〈集中營的經歷〉</strong>以冷靜、克制而悲憫的精神科醫師之眼，剖析囚徒從入營、煎熬到獲釋的心理演變；<strong>第二部〈意義治療法概要〉</strong>則將煉獄中的領悟，提煉為影響深遠的心理學體系。
      </p>
    `,
    rightHTML: `
      <div class="chapter-kicker">臨床觀察 · THREE PHASES</div>
      <h2 class="page-title">集中營囚犯的三階段心理反應</h2>
      <div class="page-subtitle">Click each stage to explore Frankl's psychological analysis</div>
      <p style="font-size:0.86em; color:var(--ink-secondary); margin-bottom:8px;">
        弗蘭克將極端環境下人類心靈的適應與衝擊，細緻劃分為三個階段（點擊切換閱讀）：
      </p>
      <div class="tab-pills" data-tab-group="stages">
        <button class="tab-pill active" data-tab-target="stage-1">第一階段 · 震驚期</button>
        <button class="tab-pill" data-tab-target="stage-2">第二階段 · 冷漠期</button>
        <button class="tab-pill" data-tab-target="stage-3">第三階段 · 獲釋期</button>
      </div>

      <div class="tab-panel active" id="stage-1">
        <h4 style="color:var(--burgundy); margin-bottom:6px;">一、入營的震驚（Shock & Delusion of Reprieve）</h4>
        <p>
          當火車駛入「奧斯威辛」站牌映入眼簾時，新囚犯普遍產生心理學上的<strong>「緩刑錯覺」</strong>——在最後一刻仍僥倖相信奇蹟會發生。接著是徹底的剝離：剃光毛髮、沒收婚戒與衣物、姓名化為手臂上的編號 119104。一切社會頭銜瞬間蒸發，只剩「赤裸的存在」。
        </p>
        <p style="margin-bottom:0;">
          有趣的是，弗蘭克觀察到此時還伴隨一種冷峻的「好奇心」與「冷酷幽默」，成了心靈避免立即崩潰的第一道緩衝。
        </p>
      </div>

      <div class="tab-panel" id="stage-2">
        <h4 style="color:var(--burgundy); margin-bottom:6px;">二、囚徒生涯的冷漠（Apathy & Emotional Death）</h4>
        <p>
          入營數日後，驚駭迅速讓位於深沉的<strong>「情感麻木」</strong>。看見同伴遭毒打或垂死時不再流淚，只關心那碗稀薄的湯裡有沒有一顆馬鈴薯。弗蘭克指出，冷漠其實是一層必要的心理盔甲，用來阻隔過載的痛苦。
        </p>
        <p style="margin-bottom:0;">
          然而令人驚奇的是：當肉體退化到原始求生狀態，<strong>那些原本內心世界敏銳而豐饒的人</strong>，雖體格未必健壯，卻往往更能「退回靈魂深處」，藉著對藝術、自然、幽默與摯愛的沉思，奇蹟般地撐過漫漫寒冬。
        </p>
      </div>

      <div class="tab-panel" id="stage-3">
        <h4 style="color:var(--burgundy); margin-bottom:6px;">三、獲釋後的失重與調適（Depersonalization）</h4>
        <p>
          當白旗升起、鐵絲網大門敞開，獲釋者並未如外人想像般歡欣鼓舞——他們竟失去了「感受快樂的能力」。弗蘭克以潛水夫的<strong>「減壓病」</strong>比喻：長期承受高壓的心靈若驟然釋壓，極易扭曲失衡。
        </p>
        <p style="margin-bottom:0;">
          此階段潛藏兩種危機：一是<strong>道德反彈</strong>（認為自己受過苦，便有權傷害他人）；二是<strong>返鄉後的幻滅</strong>（發現苦苦等待的親人已不在，世人卻輕描淡寫地說「我們不知情」）。真正的新生，始於重新找回對世界的溫柔與責任。
        </p>
      </div>

      <blockquote class="pull-quote" style="margin-top:14px;">
        「內在生命豐富的人，面對外在環境的殘酷摧殘，反而能從恐怖的周遭退回充滿靈性財富與內在自由的世界。」
        <span class="quote-source">—— 維克多·弗蘭克《活出意義來》</span>
      </blockquote>
    `
  },

  // =========================================================================
  // SPREAD 4 (pp. 07 - 08): 貳 · 故事內容（下）：煉獄中照亮人性的經典時刻
  // =========================================================================
  {
    id: 'camp-moments',
    shortLabel: '貳 · 時刻',
    chapterTitle: '貳 · 照亮人性的經典時刻',
    enHeader: 'Ch. II · Luminous Moments',
    leftPageNum: '09',
    rightPageNum: '10',
    leftHTML: `
      <div class="chapter-kicker">經典場景 · UNFORGETTABLE SCENES</div>
      <h2 class="page-title">在絕境中看見人性的高度</h2>
      <div class="page-subtitle">Four Scenes Every Book Club Remembers</div>
      <div class="moment-box">
        <h4>一、零下冰原中與妻子的靈魂對話 <span>Love as Salvation</span></h4>
        <p>
          清晨頂著刺骨寒風列隊去鋪設鐵軌，身旁囚友低語：「要是我們太太看到我們這副模樣就好了……」那一刻，弗蘭克腦海清晰浮現妻子蒂莉的微笑，比破曉的朝陽更明亮。他突然領悟：<strong>「即使此刻我完全不知道她是否仍在人世，愛已遠遠超越了肉身的存在。」</strong>只要心中還活著所愛之人的影像，沒有任何力量能奪走這份圓滿。
        </p>
      </div>
      <div class="moment-box">
        <h4>二、最後一塊麵包與「最後的自由」 <span>The Last Freedom</span></h4>
        <p>
          環境決定論者認為，人在極度飢餓下必然淪為野獸；但弗蘭克親眼見證，營中仍有人穿過簡陋木屋，輕聲安慰絕望的病友，甚至將自己僅存的一塊乾麵包讓給他人。哪怕數量稀少，他們已足以證明一項顛撲不破的真理：
        </p>
      </div>
      <blockquote class="pull-quote">
        「人可以被剝奪一切，唯獨一件事無法被奪走——人類最後的自由：在任何既定的處境之中，選擇自己態度的自由，選擇自己道路的自由。」
        <span class="quote-source">—— 維克多·弗蘭克（全書最核心宣言）</span>
      </blockquote>
    `,
    rightHTML: `
      <div class="moment-box">
        <h4>三、站在想像中的未來講台 <span>Self-Detachment</span></h4>
        <p>
          一個寒風刺骨的早晨，弗蘭克穿著破洞的鞋，腳趾凍瘡潰爛，幾乎被瑣碎的飢寒擊垮。他突然刻意抽離當下，在腦中想像自己正站在戰後一間溫暖明亮的大講廳裡，面對專注的聽眾，冷靜地講授「集中營的心理學」。就在這個轉念間，他從「受苦的受害者」變成了「觀察苦難的研究者」，痛苦頓時被拉開了距離——這正是人類獨有的<strong>「自我抽離」</strong>能力。
        </p>
      </div>
      <div class="moment-box">
        <h4>四、巴伐利亞森林的夕陽與片刻幽默 <span>Beauty & Humor</span></h4>
        <p>
          某個傍晚，一名囚友衝進營房大喊：「快出來看今天的夕陽！」精疲力竭的人們拖著沉重步伐走出門外，看著燃燒般紅彤彤的晚霞染紅烏雲與樹梢，彼此低聲讚嘆：「這世界竟然可以這麼美！」弗蘭克也常與同伴約定「每天至少編一個笑話」——幽默，是靈魂在絕境裡自我防衛的武器。
        </p>
      </div>
      <div class="moment-box">
        <h4>五、世上只有「兩種人」 <span>Two Races of Men</span></h4>
        <p>
          集中營像一場殘酷的化學檢驗，讓所有偽裝剝落。弗蘭克見過自掏腰包買藥送給囚犯的納粹營長，也見過比看守更冷血的囚犯工頭（Kapo）。他因而寫下震撼人心的結語：
        </p>
      </div>
      <blockquote class="pull-quote">
        「這世上只有兩種人：高尚的人，與卑劣的人。兩者遍布於世上每一個族群之中；沒有任何群體全由高尚者構成，也沒有任何群體全然是卑劣者。」
        <span class="quote-source">—— 維克多·弗蘭克《活出意義來》</span>
      </blockquote>
    `
  },

  // =========================================================================
  // SPREAD 5 (pp. 09 - 10): 參 · 意義治療法（上）：靈魂的第三條道路
  // =========================================================================
  {
    id: 'logotherapy-1',
    shortLabel: '參 · 治療法',
    chapterTitle: '參 · 意義治療法與三途徑',
    enHeader: 'Ch. III · Logotherapy',
    leftPageNum: '11',
    rightPageNum: '12',
    leftHTML: `
      <figure class="photo-plate">
        <img src="assets/images/vienna-desk.jpg" alt="維也納學者木質書桌、手稿筆記本與溫潤黃銅檯燈">
        <figcaption>Logotherapy 源自希臘文 <em>Logos</em>（意義）與 <em>Therapeia</em>（治療）——透過意義來療癒心靈</figcaption>
      </figure>
      <div class="chapter-kicker">核心學說 · LOGOTHERAPY</div>
      <h2 class="page-title">什麼是「意義治療法」？</h2>
      <p>
        弗蘭克創立的意義治療法，被譽為<strong>「維也納心理治療第三學派」</strong>。它認為人類最根本的內在驅動力，是<strong>「求意義的意志」（Will to Meaning）</strong>——人渴望知道自己的存在有其獨特價值與使命。
      </p>
      <p>
        當這份渴望受挫時，人就會掉入<strong>「存在空虛」（Existential Vacuum）</strong>：既沒有動物本能告訴我們該做什麼，也沒有傳統習俗規定我們必須做什麼，結果陷入「星期天神經官能症」——一旦忙碌停止、安靜下來，深層的無聊與虛無便湧上心頭，促使現代人以過度享樂、成癮、追權或盲從來麻痺自己。
      </p>
    `,
    rightHTML: `
      <div class="chapter-kicker">實踐地圖 · THREE PATHWAYS</div>
      <h2 class="page-title">發現生命意義的三條途徑</h2>
      <div class="page-subtitle">Meaning cannot be invented; it must be discovered</div>
      <p style="font-size:0.86em; color:var(--ink-secondary); margin-bottom:8px;">
        弗蘭克強調，意義不是憑空幻想出來的，而是透過與世界互動去「發現」的。點擊下方三條途徑細讀：
      </p>

      <div class="tab-pills" data-tab-group="pathways">
        <button class="tab-pill active" data-tab-target="path-1">① 創造性價值</button>
        <button class="tab-pill" data-tab-target="path-2">② 體驗性價值</button>
        <button class="tab-pill" data-tab-target="path-3">③ 態度性價值</button>
      </div>

      <div class="tab-panel active" id="path-1">
        <h4 style="color:var(--burgundy); margin-bottom:6px;">一、創造性價值（Creative Values）— 透過「給予世界」</h4>
        <p>
          透過完成一項工作、創作一件作品、投入一項志業，或為他人與社會承擔一份具體責任，將內在才華化為對世界的貢獻。
        </p>
        <p style="margin-bottom:0;">
          <strong>生活實例：</strong>不只是驚天動地的偉業，用心準備一頓家常晚餐、把一件小事做到專業妥貼、寫完一本想寫的書，都是「唯有此刻的你能替世界完成的任務」。
        </p>
      </div>

      <div class="tab-panel" id="path-2">
        <h4 style="color:var(--burgundy); margin-bottom:6px;">二、體驗性價值（Experiential Values）— 透過「領受世界」</h4>
        <p>
          透過全身心地體驗真、善、美——聆聽一首直擊靈魂的音樂、凝望一場山谷日落、沉浸於一段真摯的文化與自然之美；以及最崇高的體驗：<strong>深刻地去愛另一個人</strong>。
        </p>
        <p style="margin-bottom:0;">
          <strong>生活實例：</strong>弗蘭克說，真正的愛能看見對方靈魂深處尚未綻放的潛能，並幫助他成為他所應該成為的人。哪怕只是一瞬深沉的感動，也足以回頭照亮整段人生。
        </p>
      </div>

      <div class="tab-panel" id="path-3">
        <h4 style="color:var(--burgundy); margin-bottom:6px;">三、態度性價值（Attitudinal Values）— 面對「無可避免的苦難」</h4>
        <p>
          當我們遭遇無法改變的命運（如絕症、摯愛離世、不可逆的失去），創造與體驗都受到限制時，人類仍保有最高階的意義途徑：<strong>選擇以尊嚴、勇氣與愛去承擔苦難的姿態</strong>。
        </p>
        <p style="margin-bottom:0;">
          <strong>經典案例：</strong>一位喪妻後陷入重度憂鬱的老醫師前來求助。弗蘭克只問了他一句：「如果您比太太先走，她會有多痛苦？」老醫師瞬間紅了眼眶：「那她會承受多大的煎熬啊！」弗蘭克溫柔地說：「您看，正是因為您活下來承受了這份悲傷，才替她免去了那份痛苦。」老醫師默默握手道謝，自此走出了絕望。
        </p>
      </div>

      <div class="scholar-note">
        <strong>讀書會提醒：</strong>弗蘭克特別強調，<strong>苦難本身並不具意義</strong>——任何可以治療的疾病、可以改善的不公都應該盡力消除；唯有在命運確實「無法改變」時，態度的轉化才賦予苦難以神聖的光輝。
      </div>
    `
  },

  // =========================================================================
  // SPREAD 6 (pp. 11 - 12): 參 · 意義治療法（下）：悲劇性樂觀與臨床技法
  // =========================================================================
  {
    id: 'logotherapy-2',
    shortLabel: '參 · 樂觀',
    chapterTitle: '參 · 臨床技法與悲劇性樂觀',
    enHeader: 'Ch. III · Tragic Optimism',
    leftPageNum: '13',
    rightPageNum: '14',
    leftHTML: `
      <div class="chapter-kicker">臨床智慧 · CLINICAL TECHNIQUES</div>
      <h2 class="page-title">意義治療的兩大實戰技法</h2>
      <div class="page-subtitle">Humour, Self-Detachment & Self-Transcendence</div>
      <p>
        意義治療並非抽象空談，弗蘭克在維也納綜合醫院長期臨床實踐中，發展出兩項極具巧思、至今仍廣泛應用於焦慮症與失眠治療的心理技術：
      </p>
      <div class="moment-box">
        <h4>一、矛盾意向法（Paradoxical Intention）<span>Embrace the Fear with Humor</span></h4>
        <p>
          當人越害怕某件事發生（例如害怕失眠、害怕上台發抖、害怕在眾人面前流汗），這種「預期性焦慮」反而會精準製造出我們最怕的症狀。
        </p>
        <p style="margin-top:6px;">
          <strong>破解之道：</strong>反其道而行，以帶著幽默感的態度「故意渴望」症狀發生！失眠者不再逼自己睡著，而是挑戰「今晚我要看自己能保持清醒多久」；易流汗者告訴自己「今天我要讓全場見識什麼叫揮汗如雨」。當恐懼被幽默拉開距離，焦慮的惡性循環便悄然瓦解。
        </p>
      </div>
      <div class="moment-box">
        <h4>二、去反思／減敏法（Dereflection）<span>Shift Focus Outward</span></h4>
        <p>
          現代人常因「過度反思（Hyper-reflection）」而陷入困境——越緊盯著自己「我有沒有快樂？」「我表現夠完美嗎？」，越容易失去自然流暢的狀態。
        </p>
        <p style="margin-top:6px;">
          <strong>破解之道：</strong>將聚光燈從「自我」移開，全心投向外界值得關懷的人或值得完成的事。正如弗蘭克的名言：<strong>「成功與幸福都不能被刻意追逐，它們必須是全心奉獻於超越自我目標之後，自然伴隨而來的副產品。」</strong>
        </p>
      </div>
    `,
    rightHTML: `
      <div class="chapter-kicker">生命哲學 · TRAGIC OPTIMISM</div>
      <h2 class="page-title">悲劇性樂觀：對生命說「是」</h2>
      <div class="page-subtitle">Saying Yes to Life in Spite of the Tragic Triad</div>
      <p class="lead-drop">
        弗蘭克從不鼓吹盲目的「有毒正能量」。他誠實承認，每一位凡人都無法豁免於生命的「悲劇三元素」（Tragic Triad）——<strong>痛苦（Pain）、罪疚（Guilt）與死亡（Death）</strong>。然而，真正的「悲劇性樂觀」是指：在直面這三者之後，依然有能力化暗為明：
      </p>
      <div class="moment-box">
        <h4>一、將「痛苦」轉化為人類的內在成就</h4>
        <p>在無可逃避的挫折裡，鍛造出他人無法掠奪的寬厚、同理與人格高度。</p>
      </div>
      <div class="moment-box">
        <h4>二、從「罪疚」中汲取改過更新的力量</h4>
        <p>人皆有過失，但承擔責任而非自我放逐，能讓昔日懊悔化為「成為更好之人」的轉捩點。</p>
      </div>
      <div class="moment-box">
        <h4>三、從「無常與必死」領悟當下的緊迫感</h4>
        <p>生命正因為有限，每一個此刻才無比珍貴。弗蘭克提醒我們：<strong>「活得像你正在活第二次，而第一次你差點做錯了決定那樣。」</strong></p>
      </div>
      <blockquote class="pull-quote">
        「真正需要改變的，是我們對生命的提問方式：不要再問我們能從生命中期待什麼，而是反過來聆聽——此刻的生命，正在向我們提問什麼？」
        <span class="quote-source">—— 弗蘭克的「哥白尼式思維逆轉」</span>
      </blockquote>
    `
  },

  // =========================================================================
  // SPREAD 7 (pp. 13 - 14): 肆 · 這本書有別於其他類似書籍的獨特之處
  // =========================================================================
  {
    id: 'uniqueness',
    shortLabel: '肆 · 獨特',
    chapterTitle: '肆 · 超越同類的獨特之處',
    enHeader: 'Ch. IV · What Sets It Apart',
    leftPageNum: '15',
    rightPageNum: '16',
    leftHTML: `
      <div class="chapter-kicker">思想座標 · THREE VIENNESE SCHOOLS</div>
      <h2 class="page-title">維也納心理學三巨頭對照</h2>
      <div class="page-subtitle">A Paradigm Shift in Understanding Human Nature</div>
      <p>
        在現代心理學史上，維也納孕育了三個影響深遠的治療學派。透過對照，能清楚看見弗蘭克所開創的思想躍升：
      </p>
      <table class="schools-table">
        <thead>
          <tr>
            <th style="width:24%;">維也納學派</th>
            <th style="width:28%;">核心內在驅力</th>
            <th>看待人性的視角與焦點</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>第一學派</strong><br>佛洛伊德<br><small>Freud</small></td>
            <td><strong>求樂意志</strong><br><small>Will to Pleasure</small></td>
            <td>聚焦於過去創傷、潛意識衝突與本能慾望的滿足；傾向將人視為驅力與環境的產物。</td>
          </tr>
          <tr>
            <td><strong>第二學派</strong><br>阿德勒<br><small>Adler</small></td>
            <td><strong>求權意志</strong><br><small>Will to Power</small></td>
            <td>聚焦於克服自卑感、追求優越與社會歸屬感，強調個體目標對行為的引導。</td>
          </tr>
          <tr class="highlight-row">
            <td><strong>第三學派</strong><br>弗蘭克<br><small>Frankl</small></td>
            <td><strong>求意義的意志</strong><br><small>Will to Meaning</small></td>
            <td><strong>面向未來與自由選擇。</strong>認為享樂與權力往往只是意義受挫後的替代品；人最深的渴望是「自我超越」，去愛一個人或完成一項使命。</td>
          </tr>
        </tbody>
      </table>
      <div class="scholar-note">
        <strong>關鍵洞見：</strong>弗蘭克並非全盤否定前輩，而是指出「當一個人在內在失落意義時，才會退回用感官享樂（求樂）或掌控他人（求權）來填補空洞」。
      </div>
    `,
    rightHTML: `
      <div class="chapter-kicker">獨樹一幟 · DISTINCTION</div>
      <h2 class="page-title">與其他同類書籍的四大不同</h2>
      <div class="page-subtitle">Why It Transcends Self-Help & Holocaust Memoirs</div>
      <div class="moment-box">
        <h4>1. 非紙上談兵的心靈雞湯，而是生死煉獄的實證報告</h4>
        <p>
          坊間許多勵志書要人「正向思考、吸引力法則」，往往在真正的生老病死面前顯得蒼白無力。弗蘭克不否認痛苦的真實與殘酷，而是以自身失去所有至親後的切膚之痛，證明「人在絕望裡依然保有尊嚴與選擇」。這份重量，無可偽造。
        </p>
      </div>
      <div class="moment-box">
        <h4>2. 超越「自我實現」，指向更高的「自我超越」</h4>
        <p>
          不同於當代個人主義流行語「做自己、愛自己、實現自我」，弗蘭克敏銳指出：人越把「自我」當成終極目的，越容易陷入空虛與焦慮；唯有<strong>忘我地投身於高於自己的使命或所愛之人（Self-Transcendence）</strong>，自我實現才會自然完成。
        </p>
      </div>
      <div class="moment-box">
        <h4>3. 極度克制、去仇恨化的敘事美學</h4>
        <p>
          與許多集中營紀實文學不同，本書沒有渲染血腥暴力或民族仇恨，而是以溫厚悲憫的臨床之眼，凝視極端壓力下共通的人性光輝與脆弱，因此能跨越種族、信仰與世代，與每一位讀者產生深度共鳴。
        </p>
      </div>
      <div class="moment-box">
        <h4>4. 文學感染力與心理學實踐工具的罕見結合</h4>
        <p>
          上半部如詩般直擊心靈，下半部提供「三途徑、矛盾意向法、去反思」等具體可練習的思維框架，讓讀者讀完不只是落淚，更能帶著工具回到日常。
        </p>
      </div>
    `
  },

  // =========================================================================
  // SPREAD 8 (pp. 15 - 16): 伍 · 照進日常的微光
  // =========================================================================
  {
    id: 'practical-help',
    shortLabel: '伍 · 微光',
    chapterTitle: '伍 · 照進日常的微光',
    enHeader: 'Ch. V · Reflections for Everyday Life',
    leftPageNum: '17',
    rightPageNum: '18',
    leftHTML: `
      <figure class="photo-plate">
        <img src="assets/images/alps-meaning.jpg" alt="金色晨光中的奧地利阿爾卑斯山脊與雲海">
        <figcaption>弗蘭克一生鍾愛攀登阿爾卑斯山——抬頭望見意義，腳步便生出力量</figcaption>
      </figure>
      <div class="chapter-kicker">日常映照 · REFLECTIONS</div>
      <h2 class="page-title">照進日常的微光</h2>
      <div class="moment-box">
        <h4>① 覺察喧囂背後的倦怠</h4>
        <p>幫我們看見忙碌與資訊喧囂背後的深層疲憊——原來內心發慌不是因為娛樂不夠多，而是因為缺乏真正投入的意義。引導我們從被動消費，轉回主動創造與真實連結。</p>
      </div>
      <div class="moment-box">
        <h4>② 在變動的時代裡，找回獨有的位置</h4>
        <p>當效率與技能不斷被科技改寫，弗蘭克提醒我們：意義存在於「具體的此時此地」。問問自己：在這個團隊、家庭或社群裡，有哪份關懷或責任，是<strong>此刻唯有我能回應的</strong>？</p>
      </div>
    `,
    rightHTML: `
      <div class="moment-box">
        <h4>③ 面對病痛、失落與告別的生死功課</h4>
        <p>當生命迎來無法逆轉的變故（重病、失親、中年低谷），本書陪我們走出「為什麼是我？」的受害者漩渦，溫柔地守住最後的尊嚴，並將思念轉化為延續愛的力量。</p>
      </div>
      <div class="moment-box">
        <h4>④ 在情緒爆發前，建立內在的「選擇空間」</h4>
        <p>面對職場壓力、家庭衝突或他人誤解，我們無法控制外界的刺激，但可以練習深呼吸、暫停三秒，在反應之前行使「最後的自由」，決定要以什麼樣的品格回應。</p>
      </div>
      <div class="moment-box">
        <h4>⑤ 鬆開對「必須時刻快樂」的焦慮執念</h4>
        <p>運用「去反思」與「矛盾意向」：不再每天檢視自己夠不夠快樂、夠不夠成功，而是把目光投向值得傾聽的人與熱愛的事，讓踏實與喜悅自然隨之而來。</p>
      </div>

      <div class="scholar-note" style="margin-top:8px;">
        <strong>小考據（讀書會趣味知識）：</strong>廣為流傳的「刺激與回應之間有一個空間，在那個空間裡，是我們選擇回應的力量」，其實是管理大師史蒂芬·柯維（Stephen Covey）在《與成功有約》中詮釋弗蘭克思想時寫下的精煉名言，而其靈魂源頭正是弗蘭克書中的「人類最後的自由」。
      </div>

      <!-- Interactive Meaning Prompt Oracle -->
      <div class="prompt-oracle">
        <div class="prompt-oracle-header">
          <span>✦ 弗蘭克生命提問卡 · INTERACTIVE REFLECTION</span>
          <button class="prompt-draw-btn" id="drawPromptBtn">抽取一則提問</button>
        </div>
        <div class="prompt-oracle-text" id="oracleText">
          「如果今天是生命正在向你出的一道考題，而不是你在向生命索求答案——此刻它正邀請你拿出哪一種勇氣或溫柔？」
        </div>
      </div>
    `
  },

  // =========================================================================
  // SPREAD 9 (pp. 17 - 18): 陸 · 共讀沙龍：幾則提問
  // =========================================================================
  {
    id: 'book-club',
    shortLabel: '陸 · 沙龍',
    chapterTitle: '陸 · 共讀沙龍',
    enHeader: 'Chapter VI · Book Club Salon',
    leftPageNum: '19',
    rightPageNum: '20',
    leftHTML: `
      <figure class="photo-plate salon-plate">
        <img src="assets/images/bookclub-salon.jpg?v=2" alt="午後暖陽灑落維也納古典文學沙龍木桌、精裝書與瓷杯">
        <figcaption>願這場共讀成為彼此生命中的一盞微光，聽見各自獨特的答案</figcaption>
      </figure>
      <div class="chapter-kicker">沙龍序語 · AN INVITATION</div>
      <h2 class="page-title">在對話裡，聽見彼此的微光</h2>
      <p>
        弗蘭克認為，生命的意義從來沒有標準答案——它不在紙上，而在每一個人對自身處境獨一無二的回應裡。
      </p>
    `,
    rightHTML: `
      <div class="chapter-kicker">共讀沙龍 · SALON</div>
      <h2 class="page-title">幾則提問</h2>
      <div class="page-subtitle">Quiet Questions for Shared Reflection</div>
      <ol class="discussion-list">
        <li>若卸下所有外在的頭銜、身分與社會角色，內心深處仍願支撐你前行的，會是什麼？</li>
        <li>弗蘭克說「幸福不能被追逐，只能隨之而來」。回想一個你「忘我投入，事後卻覺得無比充實」的真實時刻？</li>
        <li>當忙碌驟然停下、獨自安靜下來的時刻，你是否也曾感到一陣莫名的空虛或失落？那時，你是如何安頓自己的？</li>
        <li>在「創造、體驗、態度」三條尋找意義的途徑中，過去的你最擅長哪一條？接下來最想耕耘哪一條？</li>
        <li>回顧生命中一段曾讓你覺得無力的低谷——如今再回頭看，它是否曾悄悄形塑了你身上某份珍貴的溫柔或韌性？</li>
      </ol>
    `
  },

  // =========================================================================
  // SPREAD 10 (pp. 19 - 20): 跋 · 致敬經典、延伸共讀與典藏終章
  // =========================================================================
  {
    id: 'epilogue',
    shortLabel: '跋 · 書單',
    chapterTitle: '跋 · 致敬經典與延伸共讀',
    enHeader: 'Epilogue · Further Reading & Colophon',
    leftPageNum: '21',
    rightPageNum: '22',
    leftHTML: `
      <div class="chapter-kicker">典藏跋文 · FURTHER READING</div>
      <h2 class="page-title">致敬經典・延伸共讀</h2>
      <div class="page-subtitle">A Legacy of Dignity, Freedom & Responsibility</div>

      <div class="section-heading">繁體中文經典譯本致敬</div>
      <p>
        華文讀者最熟悉的版本，是由台灣安寧療護之母<strong>趙可式博士</strong>與<strong>沈錦惠修女</strong>合譯、<strong>光啟文化事業</strong>自 1967 年出版至今的《活出意義來：從集中營說到存在主義》。譯文溫潤典雅、飽含生命關懷，本身就是一段跨越半世紀的文化祝福。
      </p>

      <div class="section-heading">讀書會延伸書單建議</div>
      <p style="font-size:0.8em; color:var(--ink-muted); margin-bottom:7px;">
        點擊以下任一本書，可展開閱讀書籍簡介與共讀亮點：
      </p>
      <div class="moment-box book-card-clickable" role="button" tabindex="0" data-book-id="will-to-meaning">
        <h4>《追求意義的意志》· 維克多·弗蘭克 <span>The Will to Meaning</span></h4>
        <p>系統化深入意義治療法的哲學基礎與臨床對話，適合想進一步探究心理學架構的書友。</p>
        <div class="book-card-cta">點閱藏書簡介 →</div>
      </div>
      <div class="moment-box book-card-clickable" role="button" tabindex="0" data-book-id="doctor-and-soul">
        <h4>《醫生與靈魂》· 維克多·弗蘭克 <span>The Doctor and the Soul</span></h4>
        <p>正是那本曾縫在弗蘭克大衣內襯、在集中營紙片上重寫的傳奇手稿，完整呈現醫療與靈性的交會。</p>
        <div class="book-card-cta">點閱藏書簡介 →</div>
      </div>
      <div class="moment-box book-card-clickable" role="button" tabindex="0" data-book-id="existential-psychotherapy">
        <h4>《存在心理治療》· 歐文·亞隆 <span>Existential Psychotherapy</span></h4>
        <p>從死亡、自由、孤獨與無意義四大終極關懷出發，與弗蘭克形成絕佳的跨世代對話。</p>
        <div class="book-card-cta">點閱藏書簡介 →</div>
      </div>
    `,
    rightHTML: `
      <div class="colophon-page">
        <div class="colophon-fleuron">❦</div>
        <div class="chapter-kicker" style="margin-bottom:10px;">終章祝禱 · COLOPHON</div>
        <h2 class="page-title" style="margin-bottom:14px;">儘管如此，仍對生命說「是」</h2>
        <div class="page-subtitle" style="margin-bottom:18px;">Trotzdem Ja zum Leben sagen</div>

        <blockquote class="pull-quote" style="text-align:left; max-width:460px;">
          「既然奧斯威辛曾真實存在，我們便知道了人有能力犯下何等深淵；但同時，既然聖徒也曾走過這片大地，我們也知道了人有能力抵達何等崇高。所以，請保持警醒！」
          <span class="quote-source">—— 維克多·弗蘭克《活出意義來》終章</span>
        </blockquote>

        <div class="colophon-rule"></div>

        <div class="colophon-meta">
          《活出意義來》讀書會共讀典藏版<br>
          Viktor E. Frankl · <em>Man's Search for Meaning</em>
        </div>

        <div style="margin-top:26px;">
          <button class="tab-pill active" id="backToCoverBtn" style="padding:8px 24px; font-size:0.86rem; letter-spacing:0.12em;">
            ❦ 合上書本・返回典藏封面
          </button>
        </div>
      </div>
    `
  }
];

window.REFLECTION_PROMPTS = [
  '「如果今天是生命正在向你出的一道考題，而不是你在向生命索求答案——此刻它正邀請你拿出哪一種勇氣或溫柔？」',
  '「在『創造（付出工作）』、『體驗（感受美與愛）』與『態度（面對逆境的姿態）』之中，今天你最想為自己點亮哪一盞燈？」',
  '「閉上眼睛想一個你深愛的人——如果像弗蘭克那樣在心底與他對話，你最想告訴他哪一句平時沒說出口的話？」',
  '「最近有哪一件讓你焦慮的事，其實正落入了『越在意越緊繃』的循環？如果試著用一點弗蘭克式的幽默看待它，會發生什麼事？」',
  '「活得彷彿你正在活第二次，而第一次你差點錯過了最重要的選擇——如果重來一次，此刻你會怎麼度過接下來這一個月？」',
  '「在你的生命裡，有沒有哪件事或哪個人，正默默等著『唯有你』才能完成的那一份回應？」',
  '「當你面臨無法立刻改變的難題時，在『刺激』與『回應』的那三秒鐘空隙裡，你想為自己選擇哪一種人格姿態？」'
];

window.RECOMMENDED_BOOKS = {
  'will-to-meaning': {
    id: 'will-to-meaning',
    title: '《追求意義的意志》',
    enTitle: 'The Will to Meaning: Foundations and Applications of Logotherapy',
    author: '維克多·弗蘭克（Viktor E. Frankl）',
    year: '1969 年初版',
    summary:
      '如果說《活出意義來》是從生命現場出發的震撼見證，本書便是弗蘭克親自整理的「意義治療法完整理論地圖」。他以流暢而精闢的演講文集形式，清楚剖析意義治療的三大基石——「意志自由」、「求意義的意志」與「生命的意義」，並針對「存在空虛」、「自我超越」與「良知作為意義的器官」提出極具洞見的闡述。',
    connection:
      '讀完《活出意義來》後，常有書友想進一步追問：「意義治療法究竟如何與現代心理諮商、哲學與日常困頓對話？」本書正是最佳續篇，解答了「為何追求快樂反而容易不快樂」以及「如何在多元變動的價值觀裡聽見內心的召喚」。',
    quote:
      '「人之所以成為人，正是在他忘掉自己、全心投向某項值得奉獻的志業，或某位深愛之人的那一刻。」',
    readerNote:
      '適合對心理學脈絡、存在哲學或自我探索有濃厚興趣的書友，亦非常適合作為讀書會進階共讀選書。'
  },
  'doctor-and-soul': {
    id: 'doctor-and-soul',
    title: '《醫生與靈魂》',
    enTitle: 'The Doctor and the Soul: From Psychotherapy to Logotherapy',
    author: '維克多·弗蘭克（Viktor E. Frankl）',
    year: '1946 年初版（德文原著）',
    summary:
      '這正是弗蘭克當年縫進大衣襯裡帶入奧斯威辛、遭到沒收後又在高燒斑疹傷寒中以速記於廢紙片上重寫的傳奇手稿。本書奠定了「醫學靈性照護」（Medical Ministry）的先河，細膩探討醫師與助人工作者在面對病人的死亡恐懼、不可逆苦難、愛情與工作失落時，如何不只治療身體與症狀，更溫柔地托住對方的靈魂。',
    connection:
      '理解了這本書的誕生故事，再回頭讀《活出意義來》裡「為了完成這本手稿而撐過寒冬」的段落，會產生無比深沉的震撼。它讓抽象的「態度性價值」化為真實診間裡一次次動人的生命對話。',
    quote:
      '「心理治療必須把靈魂重新歸還給醫學——因為在最深的苦難之前，技術或許會走到盡頭，但人的尊嚴與陪伴不會。」',
    readerNote:
      '特別推薦給醫療、護理、諮商、教育等助人工作者，以及正在陪伴親友走過病痛與生命轉折的讀者。'
  },
  'existential-psychotherapy': {
    id: 'existential-psychotherapy',
    title: '《存在心理治療》',
    enTitle: 'Existential Psychotherapy',
    author: '歐文·亞隆（Irvin D. Yalom）',
    year: '1980 年初版',
    summary:
      '美國存在心理治療大師歐文·亞隆的代表鉅作。全書圍繞人類共同面對的四大終極關懷——「死亡、自由、孤獨、無意義」展開，揉合哲學經典、文學作品與數十年真實臨床故事，娓娓道來人們如何因恐懼這四大命題而產生焦慮，又如何透過直視它們而活出更清醒、豐沛的人生。',
    connection:
      '書中第四部「無意義」與弗蘭克的思想遙相呼應，甚至進行了細緻而誠懇的跨世代思辨：弗蘭克相信意義是等待被「發現」的，亞隆則溫柔地探討人如何在無常宇宙裡「投入並創造」屬於自己的意義——兩者並讀，火花四射。',
    quote:
      '「雖然死亡的肉體事實會摧毀我們，但對死亡的領悟，卻往往能拯救我們。」',
    readerNote:
      '篇幅較厚但文字極具故事感與人情味，非常適合讀書會分主題細讀，與《活出意義來》形成絕佳的雙書對照。'
  }
};

