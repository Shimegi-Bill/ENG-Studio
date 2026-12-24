/* ENG Studio 第十一程教材「看穿」：第 61–66 站、估字第 61–66 招、閱讀 30 篇、字庫 24 組、字的一家 6 課、事實還是看法 6 課、論點圖 6 課
   格式同 route.js 一樣（句型 65–70 喺 data.js）。人名、公司、地方都係虛構；真資料寫之前對過兩個來源（九字尾價錢、閃電、意粉樹、科廷利仙女、Boycott、Nellie Bly、杉原千畝、Adolphe Sax、笑聲研究）
   第 66 站嘅原文係公版書節錄，一字不差（Jacobs 1894、Carroll 1865、Conan Doyle 1891、Baum 1900、Austen 1813），唔好改英文
   文件多咗六款：ad 廣告海報（price [現價, 原價]、burst 星形字、最後一段係細字）、fact 查證卡（vd 判決 t／f／m、heads 三段標題）、duo 正反兩欄（who 兩個人、fa 頭像；第一段正方、第二段反方）、
     bio 人物專頁（sub 年份、cells 年表 [年, 事]）、comic 四格漫畫（pics 每格兩個圖示；每段一格）、page 原著書頁（from 書名、by 作者同年份、play 對白時嘅兩個名）
   一站一個 S(站號, {…})：st、tr、tx、wd 同之前一樣；
     fm 字的一家 { t, tip, s [[[[字, 詞性 n v a d, 中文]×4], '英文 ___ …', 中文, 啱嗰個係第幾, 解釋]×6] }
     fo 事實還是看法 { t, head, from, pic, tip, b 六句（空一行＝另起一段）, s [[類, '記號字', 解釋]×6] }；類：0 查得到的事實、1 作者的看法、2 別人說的
     ag 論點圖 { t, head, from, pic, tip, b 六句, s [[份工, '記號字', 解釋]×6] }；份工：0 主張、1 理由、2 證據、3 反方、4 回應
   ⚠ 進度用編號儲存：可以改字，唔好掉轉次序；改咗英文要補錄音 */
(R => {
  R.family = {}; R.facts = {}; R.args = {};
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.family[n] = m.fm; R.facts[n] = m.fo; R.args[n] = m.ag; };

  /* ═════ 第 61 站 廣告 ═════ */
  S(61, {
    st: { n: '廣告', can: '看得穿廣告：「最多減一半」是多少、小字寫了什麼、誰在幫它說好話。', st: [65], art: 's61',
      more: ['一個字根，認識一家四口', '是事實，還是作者的看法？', '一篇短文怎樣撐起一個主張'] },
    tr: { n: '尾巴保證', idea: '廣告和包裝很愛這四條尾巴：-free 沒有那樣東西，-proof 擋得住，-friendly 對它好，-worthy 值得。先看前面的字，再加上尾巴。',
      ex: ['This dish is *ovenproof*: it can go in at 250 degrees.', 'oven（焗爐）＋ proof（擋得住）：放進焗爐也不怕。', 'can go in at 250 degrees'],
      l: [
        { n: '-free 和 -proof', s: [
          ['These sweets are *sugar-free*, so they will not hurt your teeth.', '這些糖果不含糖，不會傷牙齒。', ['不含糖的', '免費送糖的', '特別甜的'], 'will not hurt your teeth', '-free 是「沒有」，不是「免費」：沒有糖。'],
          ['The jacket is *waterproof*; we stood in the rain for an hour and stayed dry.', '外套防水，我們在雨中站了一小時也沒有濕。', ['防水的', '很輕的', '洗過水的'], 'stayed dry', 'water ＋ proof：水進不去。'],
          ['Every bottle has a *childproof* cap, so little hands cannot open it.', '每個瓶都有防兒童瓶蓋，小手打不開。', ['小孩打不開的', '畫了小孩的', '小孩設計的'], 'little hands cannot open it', '擋住的是小孩：小孩打不開。'],
          ['We took a *traffic-free* path and did not see a single car.', '我們走了一條沒有車的小徑，一輛車也看不見。', ['沒有車輛的', '經常塞車的', '免費停車的'], 'did not see a single car', 'traffic 是車流，-free 是沒有。'],
          ['The music room is *soundproof*, so the neighbours hear nothing.', '音樂室隔音，鄰居什麼也聽不見。', ['隔音的', '很吵鬧的', '光線好的'], 'hear nothing', 'sound ＋ proof：聲音穿不過去。'],
          ['I want a *stress-free* holiday: no plans, no alarm, no emails.', '我想要一個沒有壓力的假期：沒有計劃、鬧鐘和電郵。', ['沒有壓力的', '行程很滿的', '不用付錢的'], 'no plans', '後面一連三個 no，就是在解釋 -free。']] },
        { n: '-friendly 和 -worthy', s: [
          ['The cafe is *child-friendly*, with small chairs and a box of toys.', '這家咖啡店適合小孩，有小椅子和一箱玩具。', ['適合小孩的', '小孩開的', '不准帶小孩的'], 'small chairs|a box of toys', '-friendly：對小孩很友善。'],
          ['This soap is *skin-friendly*, even for a newborn baby.', '這款肥皂很溫和，初生嬰兒也可以用。', ['對皮膚溫和的', '會令皮膚痛的', '用皮造的'], 'even for a newborn baby', 'skin 是皮膚：對皮膚很友善。'],
          ['He never lies and always pays me back. He is completely *trustworthy*.', '他從不說謊，借錢一定還，完全值得信任。', ['值得信任的', '很富有的', '很會說笑的'], 'never lies|always pays me back', 'trust（信任）＋ worthy（值得）。'],
          ['Two broken chairs are not *newsworthy*. Nobody wants to read about that.', '兩張壞椅子不值得報道，沒有人想看。', ['值得報道的', '還可以坐的', '剛剛買的'], 'Nobody wants to read about that', 'news ＋ worthy：值得上新聞。'],
          ['The guide is *user-friendly*: big pictures and short steps.', '這本指南很容易用：圖很大，步驟很短。', ['容易使用的', '又厚又重的', '給朋友寫的'], 'big pictures|short steps', '對使用的人很友善：很容易用。'],
          ['The old boat is no longer *seaworthy*. Water comes in from below.', '那艘舊船不能再出海了，水從下面湧進來。', ['可以安全出海的', '看得見海的', '很漂亮的'], 'Water comes in from below', 'sea ＋ worthy：夠資格出海。']] }] },
    tx: [
      { k: 'ad', t: '外套海報', from: 'NORTHPEAK', head: 'The Last Jacket You Will Ever Buy', price: ['$89', '$180'], burst: 'UP TO 50% OFF', pic: 'jacket', b: `
- Too cold to go out?|- Not any more.=太冷，不想出門？以後不會了。
S The Storm Jacket|V is|C warm enough for a mountain|- and|C light enough for the bus.=Storm 外套夠暖，可以上山；也夠輕，坐巴士也能穿。
S It|V is|C *windproof*, waterproof and almost *weightless*.=它防風、防水，而且輕得幾乎沒有重量。
S Nine out of ten customers|V would buy|O it|M again.=十個顧客有九個會再買。
- Hurry!|S The sale|V ends|M on Sunday.=快！優惠星期日結束。

S The discount|V is|M for *selected* colours only.=折扣只限指定顏色。
S The customer figure|V comes|A from 41 people|D who were given a free jacket.=顧客數字來自四十一個人，他們的外套全部是免費送的。`,
        w: [['windproof', 61, ['防風的', '靠風力的', '很透風的'], 'warm enough', 'wind ＋ proof：風穿不過去。'], ['weightless', 14, ['幾乎沒有重量的', '很殘舊的', '重得拿不起的'], 'light enough', 'weight（重量）＋ less（沒有）。'], ['selected', 5, ['指定的', '全部的', '最便宜的'], 'only', '最後有 only：不是全部，是店選出來的幾款。']],
        q: [['所有顏色都減價嗎？', '不是，只限指定顏色', '是，全部減一半', '只有黑色減價', 5], ['「十個有九個」為什麼不太可信？', '他們免費拿到外套', '只問了一個人', '他們沒有見過外套', 6], ['這件外套的賣點是什麼？', '又暖又輕', '顏色最多', '可以用一世紀', 1]] },
      { k: 'talk', t: '免費的手機套', av: 'boss', pic: 'gift phone', vo: 'mg', b: `
A>- Congratulations!|S You|V have won|O a free phone case.=恭喜！你贏了一個免費手機套。
B>- Really?|S I|V only came in|N to *get out of* the rain.=真的嗎？我只是進來避雨。
A>S It|V is|C completely free.|S You|V just need to buy|O a phone.=完全免費，你只需要買一部手機。
B>- So|S it|V is|C *not exactly* free.=那就不算是免費了。
A>S It|V *comes with*|O our two-year plan.|- Only nine dollars!=它跟兩年計劃一起送。只要九元！
B>- Nine dollars in total?=總共九元？
A>- Nine dollars a week.=每星期九元。
B>S That|V is|C more than nine hundred dollars.=那就是九百多元。
A>- But|S the case|V is|C free!=但是手機套是免費的！
B>S The rain|V has stopped.|- Thank you.|S You|V have been|C a great umbrella.=雨停了，謝謝。你是一把很好的雨傘。`,
        w: [['get out of', 25, ['避開', '走進去', '享受'], 'The rain has stopped', '雨停了就要走：他進來是為了避雨。'], ['not exactly', 10, ['其實不算', '百分之百', '快要'], 'You just need to buy', '有禮貌地說「不是」：要買手機，就不算免費。'], ['comes with', 26, ['連着一起給', '跟人一起來', '比它便宜'], 'our two-year plan', '不能單獨拿，要連計劃一起要。']],
        q: [['手機套真的免費嗎？', '不是，要先買手機', '是，人人都有', '是，要排隊拿', 2], ['兩年總共大約多少錢？', '九百多元', '九元', '一百元', 7], ['客人為什麼走進店裏？', '避雨', '買手機', '修理雨傘', 1]] },
      { k: 'mail', t: '免費試用', from: 'FitBox', sub: 'Your free trial is waiting', b: `
- Hi Sam,=Sam，你好：
S We|V have *saved*|O a place for you.=我們給你留了一個位。
V Try|O FitBox|M free for 14 days|- and|V cancel|M whenever you like.=免費試用 FitBox 十四天，隨時可以取消。
S It|V is|C *risk-free*.=完全沒有風險。

S You|V will be asked|M for your card number,|- but|S nothing|V will be taken|M today.=我們會問你要信用卡號碼，但是今天不會收費。
M After the trial,|S your plan|V *renews itself*|M at $39 a month.=試用完結之後，計劃會自動續期，每月三十九元。
N To cancel,|V call|O us|M between 9 and 10 a.m., Monday to Thursday.=要取消，請在星期一至四早上九時至十時打電話來。

M No matter what you choose,|S you|V are|C a winner!=無論你怎樣選，你都是贏家！
- The FitBox Team=FitBox 團隊`,
        w: [['saved', 8, ['留了', '拯救了', '儲蓄了'], 'a place for you', 'save 有很多意思。後面是「一個位」：預留。'], ['risk-free', 61, ['沒有風險的', '風險很大的', '免費冒險的'], 'cancel whenever you like', 'risk ＋ free：沒有風險。不過看下去就知道是不是真的。'], ['renews itself', 45, ['自動續期', '重新設計', '自動結束'], 'After the trial|a month', 're（再）＋ new（新）：完了又重新開始，不用你開口。']],
        q: [['試用期完了會怎樣？', '自動每月收費', '自動取消', '永遠免費', 5], ['取消容易嗎？', '不容易，時間很短', '很容易，隨時可以', '不可以取消', 6], ['這封信最想你做什麼？', '交出信用卡號碼', '多做運動', '打電話投訴', 4]] },
      { k: 'news', t: '為什麼總是 9 字尾', head: 'Why So Many Prices End in 9', pic: 'money shop', b: `
M In 2003,|S two researchers|V published|O the results of three *field studies*.=2003 年，兩位研究員發表了三項實地研究的結果。
S A clothes catalogue|V let|O them|N change some of its prices.=一本時裝郵購目錄讓他們更改部分價錢。
S The clothes|V stayed|C the same;|S only the last number|V changed.=衣服完全一樣，只是最後一個數字變了。
M In all three studies,|S prices that ended in 9|V sold|O more.=三項研究裏，9 字尾的價錢都賣得更多。

S The effect|V was|C *stronger*|M for new items,|D which nobody had seen before.=新貨的效果更強，因為從來沒有人見過。
S It|V seemed|C weaker|M when the word "Sale" was already there.=旁邊已經寫着「減價」的話，效果似乎比較弱。
S A nine|V seems to whisper|O "*good value*",|- even when|S it|V is|C not.=「9」好像在低聲說「很划算」，就算其實並不划算。

- So|M the next time you see $39,|V say|O "forty"|- and|V ask|O yourself|M again.=所以下次看見 $39，就說「四十」，再問自己一次。`,
        w: [['field studies', 32, ['實地研究', '田野散步', '農場報告'], 'two researchers|results', '不是在實驗室，是走到真實的店鋪去試。'], ['stronger', 27, ['更強', '更奇怪', '更便宜'], 'It seemed weaker when', '下一句剛好相反：weaker 是更弱，這裏就是更強。'], ['good value', 29, ['很划算', '質素很差', '很有名'], 'sold more', '看見就想買：覺得值得。']],
        q: [['研究發現什麼？', '9 字尾賣得更多', '9 字尾賣得更少', '價錢沒有影響', 3], ['哪一種貨品效果最強？', '新貨', '舊貨', '已經減價的貨', 4], ['作者建議你怎樣做？', '把 39 當作 40', '不要再買衣服', '只買減價貨', 7]] },
      { k: 'gov', t: '過關：廣告裁決', from: 'ADVERTISING WATCH', head: 'Ruling: BrightSmile Toothpaste', b: `
S A TV advert|V claimed|O that nine out of ten dentists recommend BrightSmile.=一個電視廣告聲稱，十個牙醫有九個推薦 BrightSmile。
S Three *viewers*|V complained|O that this was *misleading*.=三位觀眾投訴，說這句話誤導別人。

S We|V asked|O the company|M for its evidence.=我們向公司要證據。
S The dentists|V had been asked|O which brands they would recommend,|- and|S they|V could name|O as many as they liked.=那些牙醫被問到會推薦哪些牌子，而且想說多少個都可以。
M On average,|S each dentist|V named|O five.=平均每人說了五個。
S Another brand|V was named|M almost as often.=另一個牌子被提到的次數也差不多。

S Most people|V would think|O that dentists *prefer* BrightSmile to other brands.=大部分人會以為，牙醫喜歡 BrightSmile 多過其他牌子。
S There|V is|O no evidence that this is true.=沒有證據證明這是真的。
S The advert|V must not appear|M again|M in its current form.=這個廣告不可以用現在的樣子再播。`,
        w: [['viewers', 48, ['觀眾', '牙醫', '廣告商'], 'A TV advert', 'view（看）＋ er（人）：看電視的人。'], ['misleading', 45, ['誤導人的', '十分準確的', '太長的'], 'complained', 'mis（錯）＋ lead（帶路）：把人帶錯方向。'], ['prefer', 26, ['比較喜歡', '害怕', '賣給'], 'to other brands', '後面有 to other brands：兩樣比較，更喜歡這個。']],
        q: [['觀眾投訴什麼？', '廣告令人誤會', '牙膏太貴', '牙醫態度差', 1], ['每個牙醫平均說了多少個牌子？', '五個', '一個', '九個', 4], ['最後怎樣？', '廣告不准再這樣播', '公司要賠錢', '廣告沒有問題', 8]] }
    ],
    fm: { t: '買和賣的一家', tip: ['一個字根，四個成員', '名詞、動詞、形容詞、副詞，樣子不同，意思同一家。看空格需要哪一種，就請哪一個出來。'], s: [
      [[['persuade', 'v', '說服'], ['persuasion', 'n', '說服這件事'], ['persuasive', 'a', '有說服力的'], ['persuasively', 'd', '有說服力地']], 'The advert was so ___ that I bought three.', '那個廣告太有說服力，我買了三個。', 2, 'was so 後面說樣子，用形容詞。'],
      [[['attract', 'v', '吸引'], ['attraction', 'n', '吸引力'], ['attractive', 'a', '吸引人的'], ['attractively', 'd', '吸引人地']], 'The shop uses bright lights to ___ customers.', '那家店用明亮的燈光吸引客人。', 0, 'to 後面做事，用動詞。'],
      [[['economy', 'n', '經濟'], ['economic', 'a', '經濟方面的'], ['economical', 'a', '省錢的'], ['economically', 'd', '節省地']], 'A small car is more ___ because it uses less petrol.', '小車比較省錢，因為用油較少。', 2, '-ical 才是「省錢」；economic 是「和經濟有關」。'],
      [[['compete', 'v', '競爭'], ['competition', 'n', '競爭這件事'], ['competitive', 'a', '競爭激烈的'], ['competitively', 'd', '有競爭力地']], 'There is a lot of ___ between the two shops.', '兩家店競爭很激烈。', 1, 'a lot of 後面要一樣東西，用名詞。'],
      [[['succeed', 'v', '成功做到'], ['success', 'n', '成功'], ['successful', 'a', '成功的'], ['successfully', 'd', '成功地']], 'The sale was a great ___.', '那次減價非常成功。', 1, 'a great 後面要名詞：a great success。'],
      [[['safe', 'a', '安全的'], ['safety', 'n', '安全'], ['safely', 'd', '安全地'], ['unsafe', 'a', '不安全的']], 'The seat belt is there for your ___.', '安全帶是為了你的安全。', 1, 'your 後面要名詞：你的安全。']] },
    fo: { t: '一篇餐廳評論', head: 'Pine Street Cafe', from: 'TOWN FOOD BLOG', pic: 'cup star', tip: ['查得到、他覺得、他聽回來', '數字和日期查得到，是事實。「最好、太」是作者的看法。says、according to 是別人說的，作者只是轉述。'], b: `
The cafe opened on 3 March.=那家咖啡店在三月三日開張。
It serves the best soup in town.=它的湯是全鎮最好的。
A bowl costs six dollars.=一碗要六元。

The owner says that everything is made by hand.=店主說，所有東西都是手工做的。
The chairs are far too hard.=椅子實在太硬了。
According to one waiter, the place is full every Sunday.=一位侍應說，這裏每個星期日都坐滿人。`,
      s: [[0, 'on 3 March', '有日期，翻查記錄就知道對不對。'], [1, 'the best', '「最好」沒有辦法查，是作者的口味。'], [0, 'six dollars', '看餐牌就查得到價錢。'], [2, 'The owner says', '這是店主說的，作者沒有說自己查過。'], [1, 'far too', '硬不硬，每個人感覺不同。'], [2, 'According to', '話是侍應說的，作者只是轉述。']] },
    ag: { t: '兒童節目不要廣告', head: "No Adverts During Children's TV", from: 'READERS WRITE', pic: 'film kid', tip: ['先找主張，其他句子都為它工作', 'should 常常帶出主張。because、also 是理由，數字和例子是證據。Some people say 是反方，之後的 But 是回應。'], b: `
We should stop showing adverts during children's programmes.=兒童節目期間，不應該再播廣告。
Young children cannot tell an advert from a story.=年幼的孩子分不清廣告和故事。
In one class I visited, only three out of twenty could.=我去過一班，二十人之中只有三個分得出。

Some people say that adverts pay for the programmes.=有人說，節目靠廣告費支持。
But a small fee from every channel would cover the cost.=但是，每個頻道交一點費用，就夠支付成本。
Children also ask for things their parents cannot afford.=孩子還會要求父母買不起的東西。`,
      s: [[0, 'should', 'should 是「應該」：作者最想你同意的一句。'], [1, 'cannot tell', '說出為什麼：孩子分不清楚。'], [2, 'three out of twenty', '有數字、有例子，用來證明上一句。'], [3, 'Some people say', '有些人說：先讓反對的人說話。'], [4, 'But', 'But 一出現，就是回答反方。'], [1, 'also', 'also 是「還有」：再加一個理由。']] },
    wd: [
      { n: '廣告是誰做的', w: ['advert|O|廣告|I saw the advert on a bus.|我在巴士上看到那個廣告。', 'commercial|S|電視廣告|The commercial lasts ten seconds.|那個電視廣告長十秒。', 'slogan|S|口號|The slogan is only three words.|口號只有三個字。', 'consumer|S|消費者|Consumers want lower prices.|消費者想要更低的價錢。', 'manufacturer|S|製造商|The manufacturer will replace it.|製造商會更換它。', 'sponsor|S|贊助商|The main sponsor is a bank.|主要贊助商是一家銀行。', 'promote|V|宣傳|They promote new films on buses.|他們在巴士上宣傳新電影。', 'endorse|V|公開支持|A famous runner endorses the shoes.|一位著名跑手為這款鞋代言。'] },
      { n: '廣告愛用的形容', w: ['exclusive|C|獨家的|This offer is exclusive to members.|這個優惠只限會員。', 'premium|C|高級的|They only use premium beans.|他們只用高級咖啡豆。', 'genuine|C|真正的|Is this genuine leather?|這是真皮嗎？', 'superior|C|較優質的|The new model is far superior.|新型號好得多。', 'effective|C|有效的|The cream is effective.|這款藥膏很有效。', 'luxurious|C|豪華的|The room was large and luxurious.|房間又大又豪華。', 'irresistible|C|難以抗拒的|The smell of bread is irresistible.|麵包的香味令人難以抗拒。', 'affordable|C|負擔得起的|We need affordable homes.|我們需要負擔得起的房屋。'] },
      { n: '小字裏的陷阱', w: ['asterisk|O|星號|Look for the asterisk next to the price.|留意價錢旁邊的星號。', 'terms and conditions|O|條款及細則|Nobody reads the terms and conditions.|沒有人會看條款及細則。', 'while stocks last|M|售完即止|Free bags while stocks last.|免費贈送袋子，售完即止。', 'temporary|C|暫時的|The low price is temporary.|低價只是暫時的。', 'renew|V|續期|I forgot to renew my card.|我忘了為我的卡續期。', 'hidden|C|隱藏的|Watch out for hidden fees.|小心隱藏收費。', 'restriction|S|限制|Some restrictions apply.|設有部分限制。', 'eligible|C|符合資格的|Are you eligible for the discount?|你符合折扣資格嗎？'] },
      { n: '令你想買', w: ['desire|O|渴望|Adverts create desire.|廣告製造渴望。', 'crave|V|很想吃|I crave chocolate at night.|我晚上很想吃巧克力。', 'impulse|M|衝動|He bought it on impulse.|他一時衝動買了它。', 'packaging|S|包裝|The packaging looks expensive.|包裝看來很貴。', 'catchy|C|容易記住的|The song is short and catchy.|那首歌又短又容易記。', 'appeal to|V|吸引|The colours appeal to children.|那些顏色吸引小孩。', 'impress|V|留下好印象|He wants to impress his friends.|他想令朋友佩服。', 'freebie|O|免費贈品|Everyone loves a freebie.|人人都愛免費贈品。'] }
    ]
  });

  /* ═════ 第 62 站 查證 ═════ */
  S(62, {
    st: { n: '查證', can: '看得出一個消息是真是假：誰說的、有沒有證據、有沒有漏了什麼。', st: [66], art: 's62',
      more: ['真、信、證據，三家字一次認清', '照片、日期、網友的話，逐句分開', '「先讀完再分享」怎樣說服你'] },
    tr: { n: '倒回去', idea: '字頭 un-、de-、dis- 貼着動詞，常常是「把做過的事倒回去」：lock 是鎖上，unlock 是打開。先想那個動作，再倒轉。',
      ex: ['She *unzipped* the bag and took out a towel.', 'zip 是拉上拉鍊，un- 是倒轉：拉開。', 'took out a towel'],
      l: [
        { n: 'un- 倒回去', s: [
          ['He *unlocked* the door with the spare key and went in.', '他用後備鑰匙開了門鎖，走進去。', ['打開了鎖', '鎖上了', '踢開了'], 'went in', 'lock 是鎖，倒轉：開鎖。'],
          ['She *unpacked* her suitcase and hung her clothes up.', '她打開行李箱，把衣服掛好。', ['把行李拿出來', '收拾好行李', '寄出了行李'], 'hung her clothes up', 'pack 是放進去，倒轉：拿出來。'],
          ['I pressed the wrong button. How do I *undo* it?', '我按錯了掣，怎樣還原？', ['還原', '再做一次', '付錢買'], 'the wrong button', 'do 是做，倒轉：當作沒有做過。'],
          ['Old letters *uncovered* the truth about the fire.', '舊信件揭開了火災的真相。', ['揭開了', '蓋住了', '燒掉了'], 'the truth', 'cover 是蓋住，倒轉：揭開。'],
          ['It took an hour to *untangle* the wool after the cat had played with it.', '貓玩過毛線之後，花了一小時才解開。', ['解開', '剪斷', '染色'], 'after the cat had played with it', 'tangle 是纏成一團，倒轉：解開。'],
          ['He posted too many adverts, so I *unfollowed* him.', '他發太多廣告，所以我取消追蹤他。', ['取消了追蹤', '跟着他走', '認識了'], 'too many adverts', 'follow 是追蹤，倒轉：不再追蹤。']] },
        { n: 'de- 和 dis-', s: [
          ['*Defrost* the chicken before you cook it; it is still as hard as ice.', '煮之前先把雞解凍，它還硬得像冰。', ['解凍', '放進冰格', '切成小塊'], 'as hard as ice', 'frost 是結霜，de- 倒轉：解凍。'],
          ['It took experts a year to *decode* the secret message.', '專家花了一年才破解那個密碼訊息。', ['破解', '編成密碼', '寄出'], 'the secret message', 'code 是密碼，de- 倒轉：拆開密碼。'],
          ['New tests *disproved* the old idea, so the books had to be changed.', '新測試證明舊說法是錯的，書本也要改。', ['證明是錯的', '證明是對的', '印了出來'], 'the books had to be changed', 'prove 是證明，dis- 倒轉：證明不成立。'],
          ['The screen was *disconnected*, so nothing appeared on it.', '屏幕沒有接上，所以什麼也沒有顯示。', ['沒有接上的', '接得很緊的', '剛買回來的'], 'nothing appeared on it', 'connect 是連接，dis- 倒轉：斷開。'],
          ['A photo expert *debunked* the story: the monster was a toy boat.', '照片專家拆穿了那個故事：怪物只是玩具船。', ['拆穿了', '相信了', '編造了'], 'was a toy boat', 'bunk 是胡說八道，de- 倒轉：把胡說拆掉。'],
          ['The runner was *disqualified* because she had started too early.', '那位跑手偷步，被取消資格。', ['取消了資格', '頒了獎', '帶去醫院'], 'started too early', 'qualified 是有資格，dis- 倒轉：沒有資格。']] }] },
    tx: [
      { k: 'fact', t: '閃電不會打同一個地方？', from: 'FACT DESK', head: 'Lightning never strikes the same place twice.', vd: 'f', pic: 'light', heads: ['The saying', 'What we found', 'What to do'], b: `
S People|V have said|O this|M for years.=大家說這句話，已經很多年了。
S It|V sounds|C *comforting*.|S It|V is not|C true.=聽起來令人安心，卻不是真的。

S Tall buildings|V are *struck*|M again and again.=高樓大廈一次又一次被擊中。
M According to the US National Weather Service,|S the Empire State Building|V is hit|M about 23 times a year.=美國國家氣象局說，帝國大廈每年大約被閃電擊中二十三次。
S Lightning|V often finds|O things|D that are tall, *pointed* and alone.=閃電經常找上又高又尖、獨自站着的東西。

S No place|V is|C safe|M just because it was hit yesterday.=沒有地方因為昨天被擊中過，今天就安全。
M Whenever you hear thunder,|V go|A inside.=每次聽到雷聲，就進室內。`,
        w: [['comforting', 14, ['令人安心的', '令人害怕的', '十分複雜的'], 'It is not true', 'comfort 是安慰。可惜聽來安心，卻不是真的。'], ['struck', 13, ['被擊中', '被賣掉', '被拆掉'], 'is hit', '下一句換了一個字說同一件事：is hit。'], ['pointed', 14, ['尖的', '圓的', '矮小的'], 'tall', 'point 是尖端：又高又尖。']],
        q: [['「閃電不會打同一個地方兩次」是真的嗎？', '假的', '真的', '沒有人知道', 1], ['閃電最常打中什麼？', '又高又尖的東西', '低窪的地方', '昨天沒有中過的地方', 4], ['聽到雷聲應該怎樣？', '走進室內', '站到大樹下', '留在原地', 6]] },
      { k: 'im', t: '媽媽轉發的消息', from: 'Mum', on: 'online', vo: 'mf', b: `
A>- URGENT!|S Cold water after a meal|V causes|O heart attacks!=緊急！飯後喝冷水會引起心臟病！
A>V *Forward*|O this|A to ten people.=把這個轉發給十個人。
B>- Mum,|S who|V wrote|O this?=媽，這是誰寫的？
A>- A doctor.|S It|V says so|A at the top.=醫生。最上面是這樣寫的。
B>- Which doctor?|- Which hospital?=哪個醫生？哪家醫院？
A>S It|V doesn't say.=沒有寫。
B>S I|V searched for|O it.|S The same message|V has been *going around*|M for years.=我搜尋過了。同一個訊息已經流傳了很多年。
B>S There|V is|O no evidence.|S Health sites|V call|O it|C a *hoax*.=沒有證據。健康網站都說是假消息。
A>- Oh.|S I|V have drunk|O nothing but hot tea|M all week.=噢。我整個星期只喝熱茶。
B>- Tea is fine, Mum.|V Just don't forward|O it.=喝茶沒問題，媽。只是不要轉發。
A>- Too late.|S Your uncle|V has printed|O it|- and|V put|O it|A on his fridge.=太遲了。你舅父已經印出來，貼在雪櫃上。`,
        w: [['Forward', 35, ['轉發', '向前走', '刪除'], 'to ten people', 'forward 平時是「向前」。這裏當動詞：把訊息再送出去。'], ['going around', 25, ['到處流傳', '不停轉圈', '已經停止'], 'The same message|for years', '一個傳一個，傳了很多年。'], ['hoax', 20, ['騙人的假消息', '重要的發現', '藥的名稱'], 'no evidence', '沒有證據，還要到處傳：假消息。']],
        q: [['這個消息可信嗎？', '不可信，沒有證據', '可信，醫生寫的', '可信，有醫院名', 7], ['孩子怎樣查證？', '上網搜尋那個訊息', '打電話問醫生', '自己喝冷水試試', 6], ['舅父做了什麼？', '印出來貼在雪櫃', '罵了媽媽一頓', '刪掉了訊息', 10]] },
      { k: 'news', t: '會長意粉的樹', head: 'The Day Spaghetti Grew on Trees', pic: 'tree bowl', b: `
M On 1 April 1957,|S the BBC|V showed|O a three-minute film|M on a serious news programme.=1957 年 4 月 1 日，BBC 在一個嚴肅的時事節目裏，播出一段三分鐘的影片。
S A family in Switzerland|V was *picking*|O long strings of spaghetti|A from the trees.=一個瑞士家庭正從樹上摘下一條條長長的意粉。
S The harvest,|V said|S the voice,|V was|C large|M after a mild winter.=旁白說，因為冬天不太冷，今年大豐收。

M In those days,|S spaghetti|V was not|C common|A in Britain;|S most people|V knew|O it|A only from a tin.=那個年代，意粉在英國不常見，大部分人只見過罐頭的。
S The voice|V belonged|A to Richard Dimbleby,|D a broadcaster everybody trusted.=旁白是 Richard Dimbleby，一位人人信任的廣播員。

S Hundreds of people|V phoned.=數以百計的人打電話來。
S Some|V *questioned*|O the story;|S others|V asked|O how to grow a spaghetti tree.=有些人質疑這件事，有些人問怎樣種意粉樹。
S The answer|V was|C to put some spaghetti in a tin of tomato sauce and *hope for the best*.=回覆是：把意粉放進一罐茄汁，然後祈求好運。`,
        w: [['picking', 8, ['採摘', '挑選顏色', '煮熟'], 'from the trees', 'pick 可以是「揀」，由樹上拿下來就是「摘」。'], ['questioned', 35, ['質疑', '回答', '相信'], 'others asked how to grow', 'question 由「問題」變成動作：對故事提出疑問。'], ['hope for the best', 17, ['祈求好運', '變成第一名', '馬上放棄'], 'in a tin of tomato sauce', '罐頭茄汁種不出樹，只可以靠運氣。']],
        q: [['這條影片其實是什麼？', '愚人節玩笑', '煮食節目', '瑞士旅遊廣告', 0], ['為什麼很多人相信？', '旁白是可信的人', '真的見過意粉樹', '報紙也這樣說', 4], ['有些觀眾打來問什麼？', '怎樣種意粉樹', '怎樣煮意粉', '怎樣去瑞士', 6]] },
      { k: 'feat', t: '花園裏的仙女', from: 'STORIES THAT FOOLED US', head: 'Fairies at the Bottom of the Garden', sub: 'Two girls, one camera, and sixty-six years of silence.', by: 'Ida Marsh', pic: 'fairy', pull: 'It was just Elsie and I having a bit of fun.', b: `
M In 1917,|S two cousins in an English village|V borrowed|O a camera.=1917 年，英國一條村的兩個表姊妹借了一部相機。
S Elsie|V was|C sixteen;|S Frances|V was|C nine.=Elsie 十六歲，Frances 九歲。
S They|V came back|M with a photo of Frances and four dancing fairies.=她們回來時，帶着一張 Frances 和四個跳舞小仙女的照片。
S Elsie's father|V knew|O that she could draw,|- and|V did not believe|O a word of it.=Elsie 的爸爸知道她會畫畫，一個字也不相信。

S Arthur Conan Doyle, the *creator* of Sherlock Holmes,|V did.=福爾摩斯的作者柯南道爾，卻相信了。
M In 1920|S he|V put|O the pictures|A in a magazine,|- and|S they|V became|C famous.=1920 年他把照片登在雜誌上，照片從此出名。

M In 1983,|S the cousins, now old women,|V finally *owned up*.=1983 年，兩姊妹已經是老婆婆，終於承認了。
S The fairies|V were|C paper *cut-outs*,|V held up|M by hatpins.=那些仙女是剪紙，用帽針撐着。
S Frances|V said|O that she had never thought of it as a lie, only a bit of fun.=Frances 說，她從來沒有覺得這是說謊，只是鬧着玩。`,
        w: [['creator', 48, ['創作者', '讀者', '敵人'], 'of Sherlock Holmes', 'create（創作）＋ or（人）。'], ['owned up', 25, ['承認了', '擁有了', '生氣了'], 'The fairies were paper', 'own 是擁有。own up：承認這件事是自己做的。'], ['cut-outs', 24, ['剪出來的圖', '玩具車', '真的昆蟲'], 'paper|held up by hatpins', 'cut ＋ out：從紙上剪出來。']],
        q: [['照片裏的仙女其實是什麼？', '剪紙', '真的仙女', '小孩扮的', 7], ['誰令照片出名？', '柯南道爾', 'Elsie 的爸爸', 'Frances', 5], ['她們什麼時候才承認？', '1983 年', '1917 年', '1920 年', 6]] },
      { k: 'fact', t: '過關：養貓的人趕不上車', from: 'FACT DESK', head: 'Cat owners are twice as likely to miss the bus.', vd: 'm', pic: 'catbus', heads: ['The claim', 'What we found', 'Before you share'], b: `
S The headline|V comes|A from a survey of 2,000 bus passengers.=標題來自一項訪問二千名巴士乘客的調查。
S It|V has been shared|M more than 40,000 times.=它已經被分享超過四萬次。

S The numbers|V are|C real,|- but|S the headline|V *leaves out*|O the most important ones.=數字是真的，不過標題漏了最重要的幾個。
M Without a cat,|S one passenger in a thousand|V missed|O the bus;|M with a cat,|S two in a thousand|V did.=沒有養貓的，每一千人有一個趕不上車；養貓的，每一千人有兩個。
S "Twice as likely"|V sounds|C huge.|S "One more person in a thousand"|V does not.=「機會多一倍」聽來很驚人，「每一千人多一個」就不會。
M With numbers this small,|S it|V could easily be|C *chance*.=數字這麼小，很可能只是巧合。

S The survey|V never *claimed*|O that cats cause anything.=調查從來沒有說是貓造成的。
V Always ask:|- twice as many as what?=一定要問：比什麼多一倍？`,
        w: [['leaves out', 25, ['漏了', '留在門外', '加進去'], 'The numbers are real, but', 'but 轉彎：有些東西沒有放進標題。'], ['chance', 8, ['巧合', '機會', '比賽'], 'numbers this small', 'chance 平時是機會。這裏說數字太小，可能是碰巧。'], ['claimed', 20, ['聲稱', '忘記', '買下'], 'that cats cause anything', 'claim 是「說是這樣」，未必有證據。']],
        q: [['標題有什麼問題？', '漏了最重要的數字', '數字是假的', '沒有做過調查', 2], ['養貓的人，每千人有多少個趕不上？', '兩個', '二十個', '四萬個', 3], ['調查有沒有說是貓造成的？', '沒有說過', '有，寫得很清楚', '說是狗造成的', 6]] }
    ],
    fm: { t: '真和信的一家', tip: ['家裏也有人唱反調', '有些成員專門唱反調：untrue、disprove、unreliable。先看句子要「是」還是「不是」。'], s: [
      [[['true', 'a', '真的'], ['truth', 'n', '真相'], ['truly', 'd', '真正地'], ['untrue', 'a', '不真實的']], 'Please tell me the ___.', '請告訴我真相。', 1, 'the 後面要一樣東西，用名詞。'],
      [[['doubt', 'v', '懷疑'], ['doubtful', 'a', '很有疑問的'], ['doubter', 'n', '懷疑的人'], ['undoubtedly', 'd', '毫無疑問']], 'It is ___ that the letter is real; the paper is too new.', '那封信是不是真的，很有疑問，因為紙太新。', 1, 'It is 後面說樣子；紙太新，所以有疑問。'],
      [[['prove', 'v', '證明'], ['proof', 'n', '證據'], ['proven', 'a', '已證實的'], ['disprove', 'v', '證明是錯的']], 'One old map was enough to ___ his story: the road did not exist then.', '一張舊地圖就足以推翻他的說法：當時根本沒有那條路。', 3, '路不存在，故事就是錯的：disprove。'],
      [[['believe', 'v', '相信'], ['belief', 'n', '信念'], ['believable', 'a', '可信的'], ['believer', 'n', '相信的人']], 'His excuse was not ___: nobody loses three phones in a day.', '他的藉口不可信：沒有人一天丟失三部電話。', 2, 'was not 後面說樣子，用形容詞。'],
      [[['originate', 'v', '起源'], ['origin', 'n', '來源'], ['original', 'a', '原本的'], ['originally', 'd', '原本']], 'The photo was ___ taken in 1998, not last week.', '那張照片原本是 1998 年拍的，不是上星期。', 3, 'was taken 已經完整，中間加副詞。'],
      [[['rely', 'v', '依靠'], ['reliability', 'n', '可靠程度'], ['reliable', 'a', '可靠的'], ['unreliable', 'a', '不可靠的']], 'This site is ___: half of its stories are wrong.', '這個網站不可靠：一半的報道是錯的。', 3, '一半是錯的，所以要「不可靠」：加 un-。']] },
    fo: { t: '一張大魚照片', head: 'The Photo of the Giant Fish', from: 'HARBOUR NEWS', pic: 'fish photo', tip: ['小心 claim 和 should', 'claims 是「聲稱」：有人這樣說，未必是真的。should、funniest 是作者自己的意見。'], b: `
The photo was posted on 2 June at 9.15 p.m.=那張照片在六月二日晚上九時十五分上載。
It is the funniest fake I have ever seen.=那是我見過最好笑的假照片。
The same fish appears in an advert from 2015.=同一條魚在 2015 年的一個廣告出現過。

A fisherman claims that he saw it jump.=一個漁夫聲稱看見牠跳起來。
According to his wife, he was at home that night.=他太太說，他那晚在家裏。
People should think before they click.=大家按下去之前，應該先想一想。`,
      s: [[0, 'on 2 June at 9.15 p.m.', '網站有時間記錄，查得到。'], [1, 'the funniest', '「最好笑」是作者的感覺。'], [0, 'an advert from 2015', '找出那個廣告，一對就知道。'], [2, 'claims that', 'claim 是聲稱：漁夫說的，未必是真的。'], [2, 'According to', '這次是太太說的，作者也只是轉述。'], [1, 'should', 'should 是「應該」：作者的意見。']] },
    ag: { t: '先讀完，再分享', head: 'Read It Before You Share It', from: 'MEDIA CLASS', pic: 'phone lens', tip: ['主張不一定放第一句', '有時作者先說理由，再用 So 帶出主張。看見 So we should，就是它。'], b: `
Many headlines are written to make us angry.=很多標題是為了令我們生氣而寫的。
Last month a "free train" story was shared 9,000 times, and it was about toys.=上個月，一則「免費火車」的報道被分享九千次，原來說的是玩具。
So we should read the whole story before we share it.=所以，分享之前應該先讀完全文。

Critics say that nobody has the time.=有人批評說，沒有人有這個時間。
Yet reading one page takes only two minutes.=但是，讀一頁只需要兩分鐘。
Reading first also stops us from looking foolish.=先讀完，也不會令自己出醜。`,
      s: [[1, 'to make us angry', '先說原因：標題想你生氣，不是想你明白。'], [2, '9,000 times', '一件真的事、一個數字，用來證明。'], [0, 'So we should', 'So 帶出結論，should 說出主張。'], [3, 'Critics say', 'critics 是批評的人：反方出場。'], [4, 'Yet', 'Yet 等於 But：回應反方。'], [1, 'also', 'also：再加一個理由。']] },
    wd: [
      { n: '假的有很多種', w: ['rumour|S|謠言|The rumour spread in an hour.|謠言在一小時內傳開。', 'hoax|S|騙局|The bomb call was a hoax.|那個炸彈電話是惡作劇。', 'myth|S|誤傳的說法|It is a myth that bats are blind.|蝙蝠是瞎的，這是誤傳。', 'fake|C|假的|The painting is fake.|那幅畫是假的。', 'false|C|錯誤的|He gave a false name.|他用了假名。', 'misleading|C|誤導的|The headline is misleading.|標題誤導人。', 'propaganda|O|政治宣傳|The film was full of propaganda.|那套電影充滿政治宣傳。', 'conspiracy|O|陰謀|He sees a conspiracy everywhere.|他到處都看到陰謀。'] },
      { n: '查證的動作', w: ['verify|V|核實|Please verify your email address.|請核實你的電郵地址。', 'investigate|V|調查|The police investigate every fire.|警方調查每一場火警。', 'trace|V|追查|We traced the photo to a website.|我們追查到照片來自一個網站。', 'identify|V|認出|Can you identify this bird?|你認得出這隻鳥嗎？', 'analyse|V|分析|The team analysed the data.|團隊分析了那些數據。', 'expose|V|揭露|A reporter exposed the lie.|一名記者揭露了謊言。', 'examine|V|仔細檢查|She examined the coin with a lens.|她用放大鏡仔細檢查硬幣。', 'investigation|S|調查工作|The investigation took a year.|調查用了一年。'] },
      { n: '證據可靠嗎', w: ['context|M|上下文|The words were taken out of context.|那句話被斷章取義。', 'coincidence|S|巧合|What a coincidence!|真巧！', 'statistic|O|統計數字|He quoted one statistic.|他引用了一個統計數字。', 'caption|S|圖片說明|The caption gives the wrong date.|圖片說明的日期是錯的。', 'credible|C|可信的|Is the witness credible?|那位證人可信嗎？', 'sceptical|C|抱懷疑態度|Be sceptical of free offers.|對免費優惠要抱懷疑態度。', 'consistent|C|前後一致的|His story is not consistent.|他的說法前後不一致。', 'relevant|C|有關的|Is that relevant to the case?|那和案件有關嗎？'] },
      { n: '消息怎樣傳開', w: ['viral|C|瘋傳的|The clip went viral overnight.|影片一夜之間瘋傳。', 'spread|V|散播|Do not spread lies.|不要散播謊言。', 'headline|O|標題|She only read the headline.|她只看了標題。', 'clickbait|C|騙點擊的標題|That title is pure clickbait.|那個標題純粹騙人點擊。', 'gullible|C|容易受騙的|I was young and gullible.|我當時年輕，容易受騙。', 'widely|M|廣泛地|The story was widely shared.|那個故事被廣泛分享。', 'suspicious|C|可疑的|The link looks suspicious.|那個連結很可疑。', 'mislead|V|誤導|Numbers can mislead us.|數字可以誤導我們。'] }
    ]
  });
})(window.ENG_ROUTE);
/* ENG Studio 第十一程教材（續）：第 63、64 站。格式見上面第 61 站前嘅註解 */
(R => {
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.family[n] = m.fm; R.facts[n] = m.fo; R.args[n] = m.ag; };

  /* ═════ 第 63 站 辯論 ═════ */
  S(63, {
    st: { n: '辯論', can: '讀得懂正反兩面：誰主張什麼、用什麼理由、在哪一句讓步、哪一句反擊。', st: [67], art: 's63',
      more: ['決定、同意、批評，三家字的分工', '校服好不好？先分事實和看法', '看着一篇文章砌出論點圖'] },
    tr: { n: '整套比喻', idea: '英文說「爭論」，會整套借打仗和建築的字：attack、defend、shaky。說「時間」，整套借錢的字：spend、save、waste。認出是哪一套，整串字都會猜。',
      ex: ['Her whole argument *collapsed* when he asked for one example.', '把論點當作一座房子：撐不住，塌了。', 'when he asked for one example'],
      l: [
        { n: '爭論是打仗，也是房子', s: [
          ['He *shot down* my idea before I had finished the sentence.', '我還沒說完，他就否定了我的想法。', ['一口否定', '拿槍指着', '大聲讚好'], 'before I had finished the sentence', '打仗的字：像把飛機打下來。'],
          ['She *defended* her plan against every question.', '面對每一個問題，她都為自己的計劃辯護。', ['為…辯護', '放棄了', '抄下了'], 'against every question', '打仗的字：守住自己的城。'],
          ['Your theory is built on *shaky* ground: one small survey of ten people.', '你的理論根基不穩：只靠訪問十個人的小調查。', ['不穩固的', '十分堅固的', '長滿草的'], 'one small survey of ten people', '建築的字：地基會搖，房子就危險。'],
          ['New evidence *undermined* his story, and people stopped believing him.', '新證據動搖了他的說法，大家不再相信他。', ['動搖了', '支持了', '印出了'], 'people stopped believing him', '建築的字：在地基下面挖洞。'],
          ['That excuse does not *hold water*: the shop was closed that day.', '那個藉口站不住腳：那天店根本沒開。', ['站得住腳', '裝滿清水', '賣得出去'], 'the shop was closed that day', '一個不漏水的桶，才是好道理。'],
          ['His speech was *full of holes*; every fact was wrong.', '他的演講漏洞百出，每個事實都是錯的。', ['漏洞百出的', '十分感人的', '非常短的'], 'every fact was wrong', '也是漏水的桶：到處都是洞。']] },
        { n: '時間是錢，想法是食物', s: [
          ['That one mistake *cost* me three hours.', '那一個錯誤，花了我三個小時。', ['令…損失', '送給', '教懂'], 'mistake|three hours', '錢的字：時間也可以「花掉」。'],
          ['We are *running out of* time, so please be quick.', '我們快沒有時間了，請快一點。', ['快要用完', '跑步離開', '儲起來'], 'please be quick', '錢的字：錢包快空了。'],
          ['I have *invested* ten years in this garden, and now it is beautiful.', '我在這個花園投入了十年，現在它很美。', ['投入了', '賣掉了', '浪費了'], 'now it is beautiful', '錢的字：投資時間，後來有回報。'],
          ['It was a long report, and I needed a week to *digest* it.', '那份報告很長，我花了一星期才消化。', ['慢慢理解', '吃下去', '撕掉'], 'a long report', '食物的字：想法也要慢慢消化。'],
          ['His plan was *half-baked*: he had not even asked about the price.', '他的計劃未想清楚，連價錢也沒有問。', ['未想清楚的', '非常美味的', '減了一半的'], 'had not even asked about the price', '食物的字：只焗了一半，未熟。'],
          ['Her talk gave us plenty of *food for thought*; we discussed it all evening.', '她的講座很值得思考，我們討論了整晚。', ['值得思考的事', '好吃的晚餐', '煮食的方法'], 'we discussed it all evening', '食物的字：給腦袋吃的東西。']] }] },
    tx: [
      { k: 'duo', t: '星期日不准開車？', from: 'THE BIG QUESTION', head: 'Should the town ban cars on Sundays?', who: ['Priya Nair, doctor', 'Ron Decker, shop owner'], fa: ['f1', 'boss'], vt: ['YES', 'NO'], b: `
S Our air|V is|C too dirty for children to play outside.=我們的空氣太髒，孩子不能在外面玩。
M On the one Sunday we tried it,|S visits to my clinic for breathing problems|V *halved*.=試行的那個星期日，因為呼吸問題來診所的人少了一半。
- True,|S some people|V would have to change|O their plans.=沒錯，有些人要更改計劃。
- But|S one quiet day|V is|C a small price|N to pay for clean *lungs*.=但是用安靜的一天換取乾淨的肺，代價很小。

S Nobody|V is|C against clean air.=沒有人反對清新的空氣。
- However,|S Sunday|V is|C the day|D when I earn a third of my money.=不過，星期日是我賺取三分之一收入的日子。
M On that quiet Sunday,|S I|V sold|O nothing but two umbrellas.=在那個安靜的星期日，我只賣出兩把雨傘。
V Give|O us|O buses|D that actually come,|- and|S people|V will leave|O their cars|A at home|M *by themselves*.=給我們真的會來的巴士，大家自然會把車留在家裏。`,
        w: [['halved', 35, ['少了一半', '多了一倍', '完全不變'], 'we tried it|clean', 'half（一半）變成動作：減到一半。'], ['lungs', 5, ['肺', '雙腳', '耳朵'], 'breathing problems', '呼吸有問題，和身體哪裏有關？'], ['by themselves', 7, ['自動地', '孤獨地', '在他們旁邊'], 'Give us buses that actually come', '不用禁止，他們自己會做。']],
        q: [['醫生為什麼支持？', '空氣會變好', '街上更熱鬧', '可以多賺錢', 0], ['試行那天，店主賣了什麼？', '兩把雨傘', '很多雨傘', '什麼都沒有', 6], ['店主認為應該先做什麼？', '改善巴士服務', '禁止開車', '關掉店鋪', 7]] },
      { k: 'letter', t: '讀者來信：圖書館', from: 'Walter Finn, aged 84', sub: 'Save the library', pic: 'book building', b: `
- Dear Editor,=編輯先生／女士：
S Mr Cole|V says|O that nobody uses the library any more.=Cole 先生說，再也沒有人用圖書館了。
S I|V *beg to differ*.=恕我不同意。

M Last Tuesday|S I|V counted|O sixty-one people|A there.=上星期二，我數過那裏有六十一人。
S Some|V were reading,|S some|V were looking|A for work,|- and|S some|V were simply keeping|C warm.=有些人看書，有些人找工作，有些人只是取暖。
- Admittedly,|S it|V costs|O the town|O money.=無可否認，它要花鎮上的錢。
- So|V do|S street lights,|- yet|S nobody|V asks|O them|N to *make a profit*.=街燈也一樣，卻沒有人要求街燈賺錢。

M No matter how you look at it,|S a town that closes its library|V becomes|C *poorer*, not richer.=無論怎樣看，關掉圖書館的鎮只會更貧乏，不會更富有。
M Before he decides,|S Mr Cole|V should visit|O it|M once.=作決定之前，Cole 先生應該去看一次。
S I|V will save|O him|O a chair.=我會給他留一張椅子。`,
        w: [['beg to differ', 46, ['不同意', '求你原諒', '非常感激'], 'I counted sixty-one people', '很有禮貌的反對：beg（請求）＋ differ（不同）。'], ['make a profit', 26, ['賺錢', '發出光', '關掉'], 'costs the town money', '前面說花錢，這裏說相反的事：賺錢。'], ['poorer', 15, ['更貧乏', '更熱鬧', '更安靜'], 'not richer', 'not richer：不是更富有，是更貧乏。']],
        q: [['寫信的人想怎樣？', '保留圖書館', '關掉圖書館', '多裝街燈', 7], ['他怎樣證明有人用圖書館？', '親自去數過人數', '看過報紙', '問過 Cole 先生', 3], ['他為什麼提到街燈？', '街燈也不賺錢', '街燈全壞了', '圖書館太暗', 6]] },
      { k: 'talk', t: '做家務要不要給錢？', av: 'f1', pic: 'money home', vo: 'fm', b: `
A>S I|V pay|O my kids|N to wash the car.|S They|V learn|O that work has value.=我付錢叫孩子洗車。他們會明白，工作是有價值的。
B>- Fair enough.|- But|O what|V happens|M when you run out of coins?=也有道理。但是硬幣用完了怎麼辦？
A>S They|V stop,|- I suppose.=我想，他們會停手。
B>- Exactly.|S They|V have learned|O that help is for sale.=正是。他們學會的是：幫忙可以賣錢。
A>S That|V is|C a bit *harsh*.|S It|V taught|O mine|N to save.=你說得有點苛刻。這件事教會我的孩子儲錢。
B>S I|V *take your point*.|- Still,|S nobody|V pays|O me|N to cook dinner.=你說得有道理。不過，沒有人付錢給我煮晚飯。
A>- Maybe|S they|V should.=也許他們應該付。
B>- Now|S you|V are talking!=這才像話！
A>- So|V do|S we|V agree?=那麼，我們意見一致了？
B>- *On one condition*.|S My kids|V wash|O your car|- and|V keep|O the money.=有一個條件：我的孩子來洗你的車，錢歸他們。`,
        w: [['harsh', 29, ['苛刻的', '準確的', '好笑的'], 'It taught mine to save', '她馬上反駁，因為覺得對方說得太重。'], ['take your point', 39, ['明白你的道理', '拿走你的分數', '完全反對你'], 'Still', '先讓一步，再用 Still（不過）轉彎。'], ['On one condition', 7, ['有一個條件', '開着冷氣', '身體很好'], 'My kids wash your car', '後面馬上說出條件是什麼。']],
        q: [['A 為什麼付錢給孩子？', '想他們知道工作有價值', '自己不想洗車', '孩子要求加錢', 0], ['B 擔心什麼？', '孩子只為錢才幫忙', '車洗不乾淨', '硬幣太重', 3], ['最後 B 的條件是什麼？', '自己的孩子也來賺錢', '洗車不收錢', '以後不准付錢', 9]] },
      { k: 'op', t: '讓孩子悶一下', from: 'WEEKEND PAGES', who: 'Lena Ortiz', head: 'Let Them Be Bored', pic: 'kid box', b: `
M On Saturday|S my son|V said|O the two words every parent fears:|- "I'm bored."=星期六，兒子說出每個家長都害怕的話：「我很悶。」
S I|V did|O nothing.=我什麼都沒有做。
S It|V was|C the best decision of the week.=那是我整個星期最好的決定。

S We|V fill|O every hour|M with classes, screens and trips.=我們用課堂、屏幕和旅行塞滿每一個小時。
- But|S boredom|V is not|C a hole|D that parents must *plug*.=但是，沉悶並不是家長必須堵住的洞。
S It|V is|C *soil*.|S Things|V grow|A in it.=它是泥土，會長出東西來。

- Of course,|S some children|V need|O company,|- and|S not every home|V has|O a garden.=當然，有些孩子需要陪伴，也不是每個家都有花園。
- Even so,|S a cardboard box and two hours|V are|C *within reach* of most of us.=即使這樣，一個紙箱加兩小時，大部分人都做得到。
M By dinner,|S mine|V had built|O a ship,|V lost|O a war|- and|V forgotten|O that I existed.=到了晚飯時間，他已經造了一艘船、打輸了一場仗，連我的存在都忘了。`,
        w: [['plug', 35, ['堵住', '插上電', '挖開'], 'a hole', 'plug 平時是插頭。對着一個洞，就是塞住它。'], ['soil', 28, ['泥土', '石油', '玩具'], 'Things grow in it', '比喻：沉悶像泥土，可以長出創意。'], ['within reach', 7, ['做得到', '伸出手', '非常遙遠'], 'of most of us', '伸手碰得到：大部分人都辦得到。']],
        q: [['作者主要想說什麼？', '讓孩子有空閒時間', '多報興趣班', '多買玩具', 4], ['作者在哪裏讓了一步？', '有些孩子需要陪伴', '她買了一個花園', '兒子說很悶', 6], ['晚飯時，兒子怎樣？', '玩得很投入', '還是很悶', '生媽媽的氣', 8]] },
      { k: 'duo', t: '過關：動物園，開還是關？', from: 'DEBATE PAGE', head: 'Is it time to close our zoos?', who: ['Ivy Stone, wildlife writer', 'Dr Omar Reyes, zoo vet'], fa: ['f2', 'doc'], vt: ['YES', 'NO'], b: `
S A lion|V walks|O thirty steps,|V turns|- and|V walks|O them|M again.=一頭獅子走三十步，轉身，再走三十步。
S That|V is not|C education.|S It|V is|C a life *sentence*.=那不是教育，那是終身監禁。
S Supporters|V claim|O that children learn from zoos.=支持者聲稱，孩子可以從動物園學到東西。
- Yet|S no fence, however wide,|V is|C as big as the *wild*.=但是，無論圍欄多闊，都不及野外那麼大。

S I|V do not deny|O that bad zoos exist.|V Close|O them|M tomorrow.=我不否認有差勁的動物園。明天就把它們關掉吧。
- But|S six of the frogs in my care|V belong|A to a kind|D that no longer lives anywhere else.=但是我照顧的青蛙之中，有六隻屬於別處已經沒有的品種。
M If our gates shut,|S their story|V *ends*,|- too.=如果我們關門，牠們的故事也就完結。
S The question|V is not|C whether we keep zoos,|- but|C what we keep them for.=問題不是要不要保留動物園，而是為了什麼而保留。`,
        w: [['sentence', 8, ['刑期', '一個句子', '一堂課'], 'a life', 'sentence 平時是句子。a life sentence：坐牢坐一輩子。'], ['wild', 8, ['野外', '瘋狂', '籠子'], 'no fence, however wide', '沒有圍欄的地方：動物本來的家。'], ['ends', 30, ['完結', '開始', '出版'], 'no longer lives anywhere else', '別處已經沒有了。這裏也關門，故事就……把字代回去。']],
        q: [['作家為什麼反對動物園？', '動物像坐牢一樣', '門票太貴', '動物太吵', 1], ['獸醫怎樣看差勁的動物園？', '應該關掉', '根本不存在', '也要保留', 4], ['獸醫的青蛙有什麼特別？', '別處已經沒有了', '會唱歌', '非常巨大', 5]] }
    ],
    fm: { t: '贊成和反對的一家', tip: ['-able 前面加 un-，意思倒轉', 'reasonable 合理，unreasonable 不合理。人、事、樣子，看空格前後就知道要哪一個。'], s: [
      [[['decide', 'v', '決定'], ['decision', 'n', '一個決定'], ['decisive', 'a', '果斷的'], ['undecided', 'a', '未決定的']], 'Half of the voters are still ___.', '一半選民還未決定。', 3, 'still 是「仍然」：仍然未決定。'],
      [[['argue', 'v', '爭論'], ['argument', 'n', '論點'], ['arguable', 'a', '有得爭論的'], ['arguably', 'd', '可以說是']], 'It is ___ the best film of the year, though some would disagree.', '它可以說是今年最好的電影，雖然有人不同意。', 3, '整句已經完整，加副詞說「可以這樣說」。'],
      [[['agree', 'v', '同意'], ['agreement', 'n', '協議'], ['agreeable', 'a', '令人愉快的'], ['disagree', 'v', '不同意']], 'The two sides finally reached an ___.', '雙方終於達成協議。', 1, 'an 後面要一樣東西：一份協議。'],
      [[['criticise', 'v', '批評'], ['criticism', 'n', '批評的話'], ['critic', 'n', '評論家'], ['critical', 'a', '愛批評的']], 'A film ___ gave it only one star.', '一位影評人只給它一顆星。', 2, '會給星的是人：critic 是評論家。'],
      [[['reason', 'n', '理由'], ['reasonable', 'a', '合理的'], ['reasonably', 'd', '合理地'], ['unreasonable', 'a', '不合理的']], 'Asking him to work all night is completely ___.', '要他整晚工作，完全不合理。', 3, '整晚工作，當然是「不合理」：加 un-。'],
      [[['strong', 'a', '強的'], ['strength', 'n', '力量'], ['strengthen', 'v', '加強'], ['strongly', 'd', '強烈地']], 'One more example would ___ your argument.', '多一個例子，會加強你的論點。', 2, 'would 後面要動詞：strength ＋ en。']] },
    fo: { t: '校服，要還是不要？', head: 'Uniforms: Yes or No?', from: 'SCHOOL PAPER', pic: 'shirt question', tip: ['很多人相信，不等於事實', 'Many students believe 是別人的想法。作者說的是「有人這樣想」，不是「這是真的」。'], b: `
Our school has had a uniform since 1962.=我們學校自 1962 年起就有校服。
It is the ugliest shade of brown in the world.=那是世上最難看的啡色。
A full set costs forty-five dollars at the school shop.=在學校商店，一整套要四十五元。

Mr Grant says that uniforms save families money.=Grant 先生說，校服替家庭省錢。
Many students believe that they would sleep longer without one.=很多學生相信，沒有校服就可以多睡一會。
Choosing your own clothes is far more important than looking neat.=自己選衣服，比整齊重要得多。`,
      s: [[0, 'since 1962', '有年份，翻查校史就知道。'], [1, 'the ugliest', '好不好看是個人口味。'], [0, 'forty-five dollars', '到商店一看，就知道價錢。'], [2, 'Mr Grant says', '這是 Grant 先生的說法。'], [2, 'Many students believe', '學生相信，不等於真的會這樣。'], [1, 'far more important', '重不重要，是作者自己的意見。']] },
    ag: { t: '圖書館星期日要開', head: 'Open the Library on Sundays', from: 'TOWN VOICES', pic: 'book sun', tip: ['It is true that 是讓步', '先承認對方有道理，however 之後才是真正想說的。讓步的那句，是反方的份工。'], b: `
The library should open on Sundays.=圖書館星期日應該開門。
Most people work or study from Monday to Saturday.=大部分人星期一至六都要上班上學。
A survey in May found that 70% would come on a Sunday.=五月的一項調查發現，七成人星期日會來。

It is true that the staff need a day off.=沒錯，職員需要一天休息。
However, they could rest on Monday, the quietest day.=不過，他們可以在最清靜的星期一休息。
Students, too, need a place to study before exams.=學生考試之前，也需要地方溫習。`,
      s: [[0, 'should', 'should：作者想你同意的事。'], [1, 'Most people work', '說出原因：其他日子沒有空。'], [2, 'A survey', '有調查、有數字：這是證據。'], [3, 'It is true that', '讓步：承認反方有道理。'], [4, 'However', 'However 一轉彎，就是回應。'], [1, 'too', 'too 是「也」：再加一個理由。']] },
    wd: [
      { n: '辯論的人和事', w: ['opponent|S|對手|My opponent did not reply.|我的對手沒有回應。', 'perspective|O|角度|Try to see it from her perspective.|試試從她的角度去看。', 'discussion|S|討論|The discussion went on for hours.|討論進行了幾小時。', 'criticism|O|批評|He cannot take criticism.|他受不了批評。', 'conflict|S|衝突|The conflict lasted ten years.|那場衝突持續了十年。', 'objection|O|反對意見|Are there any objections?|有沒有反對意見？', 'consensus|O|共識|We finally reached a consensus.|我們終於達成共識。', 'motion|S|議題|The motion was passed by one vote.|議題以一票之差通過。'] },
      { n: '說道理的動作', w: ['acknowledge|V|承認|He acknowledged his mistake.|他承認了自己的錯誤。', 'justify|V|說明理由|How can you justify the price?|這個價錢你怎樣解釋？', 'contradict|V|互相矛盾|The two reports contradict each other.|那兩份報告互相矛盾。', 'concede|V|無奈承認|She conceded that he was right.|她無奈承認他是對的。', 'illustrate|V|舉例說明|Can you illustrate your point?|你可以舉例說明嗎？', 'interrupt|V|打斷|Please do not interrupt me.|請不要打斷我。', 'convince|V|說服|You have convinced me.|你說服了我。', 'assert|V|堅稱|He asserted that he was innocent.|他堅稱自己無辜。'] },
      { n: '好道理，壞道理', w: ['positive|C|正面的|The answer was positive.|答覆是正面的。', 'negative|C|負面的|He is always so negative.|他總是那麼負面。', 'essential|C|必要的|Sleep is essential for learning.|睡眠對學習是必要的。', 'reasonable|C|合理的|That is a reasonable request.|那是合理的要求。', 'controversial|C|有爭議的|The new law is controversial.|新法例很有爭議。', 'flawed|C|有漏洞的|The whole plan is flawed.|整個計劃都有漏洞。', 'extreme|C|極端的|His views are extreme.|他的看法很極端。', 'irrelevant|C|無關的|Your age is irrelevant.|你的年紀不是重點。'] },
      { n: '轉彎和收結', w: ['on the contrary|M|恰恰相反|On the contrary, I love it.|恰恰相反，我很喜歡。', 'after all|M|畢竟|After all, he is only six.|畢竟他只有六歲。', 'in theory|M|理論上|In theory, it is simple.|理論上很簡單。', 'in practice|M|實際上|In practice, nobody does it.|實際上沒有人這樣做。', 'provided that|M|只要|You can go, provided that you call.|只要你打電話回來，就可以去。', 'to begin with|M|首先|To begin with, it is too expensive.|首先，它太貴了。', 'regardless of|M|不論|Everyone is welcome, regardless of age.|不論年紀，歡迎任何人。', 'all things considered|M|整體來說|All things considered, it was a good day.|整體來說，今天是美好的一天。'] }
    ]
  });

  /* ═════ 第 64 站 人物 ═════ */
  S(64, {
    st: { n: '人物', can: '讀得懂小傳、專訪和訃聞：先做什麼、後來怎樣、為什麼大家記得這個人。', st: [68], art: 's64',
      more: ['創作、成就、勇氣，一家字寫一個人', '傳記裏，哪句是真、哪句是傳說', '新橋該跟誰的名字？'] },
    tr: { n: '名字變字', idea: '有些字本來是人名或者地名，後來變成普通字。拆不開，也找不到字根，就看看它在句子裏是穿的、吃的，還是一個動作。',
      ex: ['He put cold meat between two slices of bread, like the Earl of *Sandwich*.', '那位伯爵的名號，後來變成食物的名字：三文治。', 'between two slices of bread'],
      l: [
        { n: '穿的和吃的', s: [
          ['It was cold indoors, so she buttoned up her *cardigan*.', '室內很冷，她把開胸毛衣的鈕扣扣上。', ['開胸毛衣', '一把雨傘', '一雙皮鞋'], 'buttoned up', '來自英國軍人 Cardigan 伯爵的名號。'],
          ['The dancer wore a black *leotard* that fitted like a second skin.', '舞者穿着黑色緊身衣，貼身得像第二層皮膚。', ['緊身衣', '厚大衣', '高跟鞋'], 'fitted like a second skin', '來自法國空中飛人 Jules Léotard。'],
          ['We shared a plate of *nachos* covered in melted cheese.', '我們分吃一碟鋪滿溶芝士的粟米片。', ['粟米片', '蔬菜湯', '雪糕'], 'covered in melted cheese', 'Nacho 是一位墨西哥侍應領班的小名。'],
          ['His *denim* jacket is blue and as tough as his jeans.', '他的牛仔布外套是藍色的，和牛仔褲一樣耐穿。', ['牛仔布', '絲綢', '塑膠'], 'as tough as his jeans', 'de Nîmes：來自法國城市尼姆。'],
          ['He ate his *hamburger* with both hands, and sauce ran down his sleeve.', '他用兩隻手拿着漢堡包吃，醬汁流到衣袖上。', ['漢堡包', '一碗魚湯', '一粒糖'], 'with both hands|sauce', '來自德國城市漢堡 Hamburg。'],
          ['She pulled on her *wellingtons* and walked straight through the puddle.', '她穿上長筒水靴，直接走過水窪。', ['長筒水靴', '太陽眼鏡', '睡衣'], 'straight through the puddle', '來自英國的威靈頓公爵。']] },
        { n: '動作、樂器和其他', s: [
          ['People *boycotted* the shop until it paid its workers fairly.', '大家杯葛那家店，直至它公平付工資。', ['一起杯葛', '天天光顧', '合力買下'], 'until it paid its workers fairly', '來自 Boycott 上尉：1880 年，全鎮不理睬他。'],
          ['I could not see her face, only her dark *silhouette* against the window.', '我看不見她的臉，只見到窗前黑色的輪廓。', ['黑色的輪廓', '開心的笑容', '很大的聲音'], 'could not see her face', '來自法國財政大臣 Silhouette。'],
          ['He blew into his *saxophone*, and the whole bar began to dance.', '他吹起色士風，全酒吧的人都跳起舞來。', ['色士風', '一套鼓', '一把結他'], 'blew into', '來自比利時樂器匠 Adolphe Sax。'],
          ['She cannot see, so she reads *braille* with her fingertips.', '她看不見，所以用指尖讀凸字。', ['凸字', '報紙', '地圖'], 'with her fingertips', '來自失明的法國人 Louis Braille。'],
          ['The milk is *pasteurised*: heated for a short time to kill germs.', '牛奶經過巴氏消毒：短時間加熱，殺死細菌。', ['加熱消毒過的', '冰凍過的', '加了糖的'], 'heated|to kill germs', '來自法國科學家 Louis Pasteur。'],
          ['The old bus runs on *diesel*, not petrol.', '那輛舊巴士用柴油，不用汽油。', ['柴油', '電池', '海水'], 'not petrol', '來自德國工程師 Rudolf Diesel。']] }] },
    tx: [
      { k: 'bio', t: '第一個衝出去的記者', from: 'PEOPLE WHO WENT FIRST', head: 'Nellie Bly', sub: '1864–1922 · Reporter', pic: 'bly', cells: [['1885', 'her first article'], ['1887', 'ten days in an asylum'], ['1890', 'round the world in 72 days'], ['1922', 'dies in New York']], b: `
M When a newspaper wrote that girls belonged at home,|S an angry young woman|V wrote back.=有報紙說女孩應該留在家裏，一個憤怒的年輕女子寫信反駁。
S The editor|V liked|O her letter|M so much|M that he gave her a job.=編輯非常喜歡她的信，還請她來工作。
M Having moved to New York,|S she|V *pretended*|N to be ill|- and|V was sent|A to a hospital for the mentally ill.=搬到紐約之後，她假裝有病，被送進精神病院。
S Her report on what she saw|V shocked|O readers|- and|V *led to*|O real changes.=她報道所見所聞，震驚讀者，也帶來真正的改變。

M In 1889|S she|V *set off*|N to beat the hero of a novel,|D who went round the world in eighty days.=1889 年她出發，要打敗小說裏八十日環遊世界的主角。
S She|V was|C back|M in seventy-two.=她七十二日就回來了。
S She|V would later run|O a factory|- and|V go on to report|O a war.=她後來經營工廠，還去採訪戰爭。`,
        w: [['pretended', 18, ['假裝', '害怕', '拒絕'], 'Her report on what she saw', '她是去採訪的，不是真的有病。'], ['led to', 22, ['帶來了', '阻止了', '忘記了'], 'shocked readers', '因果箭嘴：報道之後，發生改變。'], ['set off', 25, ['出發', '爆炸', '放棄'], 'went round the world', '要環遊世界，第一步是出發。']],
        q: [['她怎樣得到第一份工作？', '寫信反駁報紙', '認識老闆', '環遊世界之後', 1], ['她為什麼假裝有病？', '想親眼看醫院裏面', '不想上班', '想休息', 2], ['她環遊世界用了多少天？', '七十二天', '八十天', '十天', 5]] },
      { k: 'wiki', t: '一個人變成一個字', from: 'OPEN PAGES', head: 'Boycott', sub: 'How a man became a verb', pic: 'boyc', box: [['Name', 'Charles Boycott'], ['Born', '1832, England'], ['Job', 'land agent'], ['Meaning today', 'refuse to buy or deal with']], heads: ['The man', 'The autumn of 1880', 'The word'], b: `
S Charles Boycott|V was|C an English land agent|D who worked in Ireland.=Charles Boycott 是在愛爾蘭工作的英國人，替人管理土地。
S He|V *collected*|O rent|M for a rich lord.=他替一位富有的貴族收租。

M In 1880|S farmers there|V asked|M for lower rents.=1880 年，那裏的農民要求減租。
M When some of them were going to be *evicted*,|S the whole area|V *turned its back on*|O him.=有些農民快要被趕走，於是整個地區的人都不理睬他。
S Workers|V left|O his fields,|- and|S shops|V refused to serve|O him.=工人離開他的田，店鋪也拒絕招待他。
S Fifty men, guarded by soldiers,|V had to come|A from far away|N to save his crops.=要由士兵保護五十個人遠道而來，才救得到他的農作物。

M That same autumn,|S people|V began to use|O his name|M as a verb.=就在那個秋天，大家開始把他的名字當作動詞。
S He|V left|O Ireland|M in December.|S His name|V never did.=十二月他離開了愛爾蘭，他的名字卻留了下來。`,
        w: [['collected', 26, ['收取', '拒絕', '發明'], 'rent', '和 rent 做朋友：collect rent 就是收租。'], ['evicted', 5, ['被趕走', '被邀請', '被稱讚'], 'asked for lower rents', '農民付不起租，會有什麼下場？'], ['turned its back on', 17, ['不理睬', '轉身去看', '替他按摩'], 'refused to serve him', '背對着他：不再理會他。']],
        q: [['Boycott 做什麼工作？', '替貴族收租', '開店鋪', '當兵', 1], ['大家怎樣對付他？', '全部不理睬他', '打他', '送他禮物', 3], ['「boycott」今天是什麼意思？', '集體拒絕光顧', '收割農作物', '減租', 6]] },
      { k: 'pod', t: '不肯退休的理髮師', from: 'LONG LIVES', head: 'The Barber Who Would Not Stop', who: ['Nina', 'Mr Abel'], pic: 'mic comb', vo: 'fm', b: `
A>S You|V opened|O this shop|M in 1961.|M Why|V are|S you|M still|V cutting|O hair?=你在 1961 年開這家店。為什麼現在還在剪髮？
B>S I|V tried to retire|M once.|S It|V *lasted*|M nine days.=我試過退休一次，維持了九天。
A>S What|V went|C wrong?=出了什麼問題？
B>S I|V couldn't stop looking|A at my wife's hair.|S She|V sent|O me|A back to work.=我不停看着太太的頭髮，她就趕我回去上班。
A>S Who|V was|C your first customer?=你第一個客人是誰？
B>- A boy|D getting married that morning.|S I|V was|C more nervous than he was.=一個那天早上結婚的男孩。我比他還緊張。
A>V Did|S the wedding|V *go well*?=婚禮順利嗎？
B>S He|V went on to have|O five children.|S I|V have cut|O all their hair.=他後來有五個孩子，全部由我剪髮。
A>O What|V have|S you|V learned|M in all these years?=這麼多年來，你學到什麼？
B>V Listen|M more,|V cut|M less.|S Hair|V *grows back*.|S Words|V don't.=多聽，少剪。頭髮會長回來，話說了就收不回。`,
        w: [['lasted', 8, ['維持了', '最後的', '失去了'], 'nine days', 'last 平時是「最後」。後面有時間，就是「維持了多久」。'], ['go well', 26, ['順利', '走得快', '取消'], 'more nervous', '問婚禮怎樣：go well 就是順順利利。'], ['grows back', 25, ['再長回來', '變成白色', '向後走'], 'cut less', 'grow（長）＋ back（回）：剪了還會長。']],
        q: [['他退休了多久？', '九天', '九年', '從來沒有退休', 1], ['他第一個客人是什麼人？', '當天結婚的男孩', '他的太太', '五個孩子', 5], ['他學到什麼？', '說話要小心', '頭髮要剪短', '退休要趁早', 9]] },
      { k: 'bio', t: '訃聞：教全村游泳的人', from: 'IN MEMORY', head: 'Rosa Quill', sub: '1931–2024 · Swimming teacher', pic: 'rosa', cells: [['1931', 'born by the river'], ['1952', 'her first class'], ['1987', 'swims to France, aged 56'], ['2024', 'her last class']], b: `
S Rosa Quill, who taught four thousand people to swim,|V *passed away*|M peacefully|M last Monday.=教過四千人游泳的 Rosa Quill，上星期一安詳離世。
M Having nearly *drowned*|M as a child,|S she|V decided|O that nobody in her village ever would.=小時候差點遇溺，她決定不讓村裏任何人遇溺。
M For years|S she|V taught|A in the river,|M with a rope around each child.=有很多年，她在河裏教，每個孩子腰間綁着一條繩。

S She|V was|C the first woman|N to run the town pool,|- and|C the last person|N to leave it every night.=她是第一個管理鎮上泳池的女人，也是每晚最後一個離開的人。
S One pupil|V remembers:|S "She|V never said|O 'Don't be afraid'.=一位學生回憶說：「她從來不說『不要怕』。
S She|V said|O 'Be afraid, and kick.'"=她說：『怕就怕吧，腳要踢。』」
S She|V *is survived by*|O two sons, five grandchildren and a village of swimmers.=她留下兩個兒子、五個孫兒，還有一條會游泳的村。`,
        w: [['passed away', 47, ['離世了', '走過了', '考試合格'], 'taught four thousand people|peacefully', '不想直接說「死」，就用這個溫和的說法。'], ['drowned', 5, ['遇溺', '長大', '迷路'], 'taught in the river|with a rope', '為什麼要教人游泳、還要綁繩？'], ['is survived by', 7, ['留下（親人）', '救起了', '打敗了'], 'two sons, five grandchildren', '訃聞的固定說法：還在世的親人。']],
        q: [['她為什麼教人游泳？', '自己小時候差點遇溺', '想參加比賽', '河水很清', 1], ['她怎樣鼓勵學生？', '怕也要踢腳', '叫他們不要怕', '叫他們上岸', 5], ['「a village of swimmers」是什麼意思？', '全村人都會游泳', '她住在水裏', '村被水淹了', 6]] },
      { k: 'feat', t: '過關：停不下來的筆', from: 'PEOPLE', head: 'The Man Who Kept Writing', sub: 'In 1940, a signature could save a life.', by: 'Hana Weiss', pic: 'visa', pull: 'The answer was no. He decided to write them anyway.', b: `
M In the summer of 1940,|S a crowd|V stood|A outside a small office in Lithuania.=1940 年夏天，一群人站在立陶宛一個小辦事處外面。
S They|V were|C Jewish *refugees*,|- and|S they|V needed|O papers|N to get out of Europe.=他們是猶太難民，需要文件才能離開歐洲。
S Chiune Sugihara, the Japanese diplomat inside,|V asked|O his government|M for permission.=裏面的日本外交官杉原千畝，向政府請求批准。
S The answer|V was|C no.|S He|V decided|O to write them *anyway*.=答覆是不准。他決定照樣寫。

M Day after day,|S he|V *filled in*|O visas|M by hand.=日復一日，他親手填寫簽證。
M By the time he had to leave,|S he|V had written|O more than two thousand.=到他不得不離開時，已經寫了二千多張。
S He|V is said to have been still writing|A on the train,|V throwing|O papers|A out of the window.=據說他上了火車還在寫，把文件從窗口拋出去。

M After the war|S he|V lost|O his post|- and|V said|O little|M about those weeks.=戰後他失去職位，也很少提起那幾個星期。
M When people came from around the world to his funeral,|S his neighbours|V learned|O who he was.=世界各地的人來到他的葬禮，鄰居才知道他是誰。`,
        w: [['refugees', 48, ['難民', '遊客', '士兵'], 'needed papers to get out', '要逃出歐洲的人。'], ['anyway', 40, ['照樣', '隨便一條路', '慢慢地'], 'The answer was no', '答覆是不准，他還是做：照樣。'], ['filled in', 25, ['填寫', '裝滿水', '撕掉'], 'by hand', '對着簽證和表格，fill in 就是填寫。']],
        q: [['政府怎樣回覆杉原？', '不准發簽證', '准許他發', '沒有回覆', 3], ['他離開時還在做什麼？', '繼續寫簽證', '在火車上睡覺', '寫信給政府', 6], ['鄰居什麼時候才知道他是誰？', '他的葬禮', '戰爭期間', '他搬來那天', 8]] }
    ],
    fm: { t: '一生的一家', tip: ['看字尾，知道是人還是本領', 'creator 是創作的人，leadership 是帶領的本領。en-、dis- 放在 courage 前面，一個打氣，一個洩氣。'], s: [
      [[['create', 'v', '創作'], ['creator', 'n', '創作者'], ['creative', 'a', '有創意的'], ['creativity', 'n', '創意']], 'She is the ___ of a famous cartoon cat.', '她是一隻著名卡通貓的創作者。', 1, 'She is the 後面要一個人：creator。'],
      [[['achieve', 'v', '達到'], ['achievement', 'n', '成就'], ['achiever', 'n', '有成就的人'], ['achievable', 'a', '做得到的']], 'Winning at seventy was her greatest ___.', '七十歲勝出，是她最大的成就。', 1, 'her greatest 後面要一樣東西：成就。'],
      [[['courage', 'n', '勇氣'], ['courageous', 'a', '勇敢的'], ['encourage', 'v', '鼓勵'], ['discourage', 'v', '令人洩氣']], 'Nothing could ___ him; he tried again the next day.', '沒有事情能令他洩氣，第二天他又再試。', 3, 'Nothing 加上再試：沒有東西令他「洩氣」。'],
      [[['fame', 'n', '名氣'], ['famous', 'a', '著名的'], ['famously', 'd', '出了名地'], ['infamous', 'a', '臭名遠播的']], 'He never wanted ___; he only wanted to paint.', '他從來不想要名氣，只想畫畫。', 0, 'wanted 後面要一樣東西：名氣。'],
      [[['lead', 'v', '帶領'], ['leader', 'n', '領袖'], ['leadership', 'n', '領導'], ['leading', 'a', '最重要的']], 'Under her ___, the tiny team won every match.', '在她的領導下，小小的球隊場場勝出。', 2, 'under her 後面要「領導」這回事。'],
      [[['die', 'v', '死去'], ['death', 'n', '死亡'], ['dead', 'a', '死了的'], ['deadly', 'a', '致命的']], 'The snake is small but ___: one bite can kill.', '那條蛇細小但致命：咬一口就可以奪命。', 3, '-ly 平時是副詞，deadly 卻是形容詞：致命的。']] },
    fo: { t: '發明色士風的人', head: 'The Man Behind the Saxophone', from: 'MUSIC PAGES', pic: 'sax man', tip: ['傳記裏也有「據說」', '年份和專利查得到。最倒霉、最動人是作者的看法。According to 之後，是別人留下的說法。'], b: `
Adolphe Sax was born in Belgium in 1814.=Adolphe Sax 1814 年在比利時出生。
He must have been the unluckiest child in history.=他一定是史上最倒霉的小孩。
According to his first biographer, he once drank acid by mistake.=據他第一位傳記作者說，他曾經誤喝酸液。

He patented the saxophone in 1846.=他在 1846 年為色士風申請專利。
It is the most human sound that metal can make.=那是金屬能發出的、最像人聲的聲音。
Players often say that it feels like singing.=樂手常常說，吹它的感覺就像唱歌。`,
      s: [[0, 'in 1814', '年份和地點，都查得到。'], [1, 'the unluckiest', '「最倒霉」是作者加上去的感覺。'], [2, 'According to', '是傳記作者說的，作者只是轉述。'], [0, 'in 1846', '專利有記錄，查得到。'], [1, 'the most human', '像不像人聲，各人感覺不同。'], [2, 'Players often say', '樂手說的感受，作者轉述。']] },
    ag: { t: '新橋叫什麼名字', head: 'Name the Bridge After a Nurse', from: 'CITY LETTERS', pic: 'bridge heart', tip: ['反方之後，就是回應', 'Opponents argue 帶出反方。That is exactly why 把對方的話接過來，變成自己的理由。'], b: `
Our new bridge should be named after Ada Lim, a nurse.=新橋應該用護士 Ada Lim 的名字命名。
Names show children whom we admire.=名字會告訴孩子，我們敬佩什麼人。
In this city, forty-one streets are named after soldiers and none after a nurse.=這個城市有四十一條街用軍人命名，沒有一條用護士。

She also saved lives in this very part of town.=她也正正在這一區救過很多人。
Opponents argue that nobody outside the city knows her.=反對的人說，城外沒有人認識她。
That is exactly why her name belongs on a sign.=正因如此，她的名字才應該寫在路牌上。`,
      s: [[0, 'should', 'should：作者想做到的事。'], [1, 'Names show children', '說出原因：名字有什麼用。'], [2, 'forty-one streets', '數字是證據：軍人很多，護士沒有。'], [1, 'also', 'also：再加一個理由。'], [3, 'Opponents argue', 'opponents 是反對的人。'], [4, 'That is exactly why', '接住對方的話，再打回去。']] },
    wd: [
      { n: '人生階段', w: ['infant|O|嬰兒|She held the infant in one arm.|她用一隻手抱着嬰兒。', 'teenager|S|青少年|The teenager slept until noon.|那個少年睡到中午。', 'youth|M|年輕時|He was a boxer in his youth.|他年輕時是拳手。', 'adulthood|M|成年|Few of them reached adulthood.|他們之中很少人活到成年。', 'retirement|M|退休|She took up painting in retirement.|她退休後開始學畫畫。', 'lifetime|M|一生|It happens once in a lifetime.|一生只會發生一次。', 'elderly|C|年長的|An elderly couple lives next door.|隔壁住着一對年長的夫婦。', 'widow|S|寡婦|The widow kept his letters.|那位寡婦保存着他的信。'] },
      { n: '留下了什麼', w: ['fame|O|名氣|Fame did not change him.|名氣沒有改變他。', 'reputation|O|名聲|The school has a good reputation.|那所學校名聲很好。', 'legacy|S|留給後人的|His music is his legacy.|他的音樂是他留給後人的。', 'legend|S|傳奇人物|She is a legend in this town.|她是這個鎮的傳奇人物。', 'genius|C|天才|Everyone called her a genius.|人人都說她是天才。', 'contribution|O|貢獻|He made a huge contribution.|他作出了巨大貢獻。', 'accomplish|V|完成|We accomplished a lot today.|我們今天完成了很多事。', 'establish|V|創立|The club was established in 1920.|那個會在 1920 年創立。'] },
      { n: '性情和信念', w: ['passion|S|熱情|Her passion is cooking.|她的熱情在於煮食。', 'belief|O|信念|He never gave up his belief.|他從來沒有放棄信念。', 'faith|O|信心|I have faith in you.|我對你有信心。', 'sacrifice|O|犧牲|His parents made many sacrifices.|他的父母作出了很多犧牲。', 'loyal|C|忠心的|She was a loyal friend.|她是忠心的朋友。', 'independent|C|獨立的|My grandma is very independent.|我婆婆很獨立。', 'fearless|C|無懼的|He looked fearless on stage.|他在台上看來毫無懼色。', 'compassion|O|同情心|She treated everyone with compassion.|她以同情心對待每一個人。'] },
      { n: '身世和紀念', w: ['obituary|O|訃聞|I read his obituary in the paper.|我在報紙上看到他的訃聞。', 'tribute|O|致敬|Fans paid tribute to the singer.|歌迷向那位歌手致敬。', 'mourn|V|哀悼|The whole town mourned her.|全鎮都在哀悼她。', 'orphan|S|孤兒|He was an orphan at six.|他六歲就成為孤兒。', 'immigrant|S|移民|Her parents were immigrants.|她的父母是移民。', 'descendant|S|後代|His descendants still live here.|他的後代仍然住在這裏。', 'inherit|V|繼承|She inherited the farm.|她繼承了農場。', 'memorial|S|紀念碑|The memorial stands by the lake.|紀念碑豎立在湖邊。'] }
    ]
  });
})(window.ENG_ROUTE);
/* ENG Studio 第十一程教材（續）：第 65、66 站。格式見上面第 61 站前嘅註解；第 66 站五篇係公版原文節錄，唔好改英文 */
(R => {
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.family[n] = m.fm; R.facts[n] = m.fo; R.args[n] = m.ag; };

  /* ═════ 第 65 站 幽默 ═════ */
  S(65, {
    st: { n: '幽默', can: '看得懂英文笑話、四格漫畫和假新聞，知道笑點在哪一句。', st: [69], art: 's65',
      more: ['好笑、尷尬、沉悶，三家字不再混淆', '笑的研究：哪句是發現，哪句是感想', '「學校應該教搞笑」，有沒有道理？'] },
    tr: { n: '兩字撞一字', idea: '英文愛把兩個字撞在一起，各留一截：breakfast ＋ lunch ＝ brunch。看看前半像什麼字，後半像什麼字，再合起來想。',
      ex: ['We got up at eleven and went out for *brunch*.', 'breakfast 的 br ＋ lunch 的 unch：早午餐。', 'got up at eleven'],
      l: [
        { n: '生活裏的新字', s: [
          ['The *smog* was so thick that everybody wore a mask.', '煙霧太濃，人人都戴上口罩。', ['煙霧', '大雨', '人羣'], 'so thick|wore a mask', 'smoke（煙）＋ fog（霧）。'],
          ['No flights this year: we are having a *staycation* in our own town.', '今年不坐飛機，我們留在自己的鎮度假。', ['留在本地度假', '坐飛機旅行', '搬到新家'], 'in our own town', 'stay（留下）＋ vacation（假期）。'],
          ['Do not talk to him before lunch; he gets *hangry*.', '午飯前不要跟他說話，他一餓就發脾氣。', ['餓得發脾氣的', '非常害羞的', '很開心的'], 'before lunch', 'hungry（餓）＋ angry（生氣）。'],
          ['We stopped at a *motel* by the motorway and parked outside our room.', '我們在公路旁的汽車旅館停下，把車泊在房門外。', ['汽車旅館', '加油站', '收費亭'], 'parked outside our room', 'motor（汽車）＋ hotel（酒店）。'],
          ['I ate both the soup and the noodles with one *spork*.', '我用同一把叉匙，喝了湯又吃了麵。', ['叉匙', '筷子', '餐刀'], 'both the soup and the noodles', 'spoon（匙）＋ fork（叉）。'],
          ['They went *glamping*, with a real bed and a carpet in the tent.', '他們去豪華露營，帳篷裏有真牀和地毯。', ['豪華露營', '通宵爬山', '出海釣魚'], 'in the tent', 'glamorous（華麗）＋ camping（露營）。']] },
        { n: '人、電視和網絡', s: [
          ['She smiles at me and then steals my ideas. She is my *frenemy*.', '她對我笑，然後偷走我的主意。她亦敵亦友。', ['亦敵亦友的人', '最好的老師', '遠房親戚'], 'smiles at me|steals my ideas', 'friend（朋友）＋ enemy（敵人）。'],
          ['I joined the *webinar* from my kitchen and asked two questions.', '我在廚房參加網上講座，問了兩個問題。', ['網上講座', '煮食比賽', '生日會'], 'from my kitchen|asked two questions', 'web（網）＋ seminar（講座）。'],
          ['The channel shows a thirty-minute *infomercial* for a frying pan.', '那個頻道播放半小時的煎鍋推銷節目。', ['長篇推銷節目', '天氣報告', '動畫片'], 'for a frying pan', 'information（資訊）＋ commercial（廣告）。'],
          ['We laughed at every episode of that *sitcom* about five flatmates.', '那套講五個室友的處境喜劇，每一集都令我們大笑。', ['處境喜劇', '恐怖電影', '新聞節目'], 'We laughed', 'situation（處境）＋ comedy（喜劇）。'],
          ['He ended the message with an *emoticon*, a little smiling face.', '他在訊息最後加上一個小笑臉。', ['表情符號', '電話號碼', '一首詩'], 'a little smiling face', 'emotion（情緒）＋ icon（圖示）。'],
          ['The *chatbot* answers at midnight and never gets tired.', '聊天機械人半夜也會回覆，從來不會累。', ['聊天機械人', '接線生', '夜更護士'], 'never gets tired', 'chat（聊天）＋ robot（機械人）。']] }] },
    tx: [
      { k: 'comic', t: '四格漫畫：第一天跑步', from: 'MILDLY FUNNY', head: 'Day One', pics: ['cm1', 'cm2', 'cm3', 'cm4'], b: `
M Monday, 6 a.m.=星期一，早上六時。
S "Today|V is|C the first day of my new life."=「今天是我新生活的第一天。」

S "I|V ran|A all the way to the end of the street.=「我一口氣跑到街尾。
S My legs|V are *on strike*."=我的腿罷工了。」

S The bakery|V is|A at the end of the street.=麵包店就在街尾。
O "What a *coincidence*!"=「真巧啊！」

S "I|V *burned*|O forty calories|- and|V ate|O four hundred.=「我消耗了四十卡路里，吃了四百。
S My legs|V feel|C much better now."=我的腿現在好多了。」`,
        w: [['on strike', 17, ['罷工', '打人', '在街上'], 'all the way to the end of the street', '跑得太累，雙腿不肯再工作。'], ['coincidence', 36, ['巧合', '意外', '比賽'], 'The bakery is at the end of the street', '說反話：他根本是為了麵包店才跑到街尾。'], ['burned', 8, ['消耗了', '燒焦了', '點着了'], 'forty calories', 'burn 平時是燒。對着卡路里，就是消耗。']],
        q: [['他跑到哪裏？', '街尾', '公園', '公司', 2], ['街尾有什麼？', '麵包店', '醫院', '健身室', 4], ['笑點在哪裏？', '吃的比消耗的多十倍', '他忘了穿鞋', '他跑得太快', 6]] },
      { k: 'chat', t: '爸爸加入羣組', from: 'Family', who: ['Dad', 'Mia', 'Jo', 'You'], me: 'D', heads: ['Sunday 19:40'], b: `
A>- Hello.|S This|V is|C Dad.=你們好。我是爸爸。
B>- Dad!|S We|V can see|O your name.=爸！我們看得見你的名字。
A>- Good.|- How|V do|S I|V *turn off*|O these capital letters?=很好。怎樣關掉大楷字？
C>V Press|O the key|D that says Caps.=按寫着 Caps 的那個鍵。
A>- thank you|- now|S everything|V is|C small=謝謝 現在全部變小了
B>S There|V is|O a *middle ground*,|- Dad.=有中間路線的，爸。
A>S Aunt Rose's cat|V died|M this morning.|- LOL.=Rose 姑媽的貓今早死了。LOL。
D>- Dad!|O What|V do|S you|V think|O LOL means?=爸！你以為 LOL 是什麼意思？
A>- Lots of love.=滿滿的愛。
C>S It|V means|O laughing out loud.=它的意思是「放聲大笑」。
A>- Oh no.|S I|V sent|O it|A to the whole family|- and|A to the *vet*.=糟了。我發給了全家人，還有獸醫。`,
        w: [['turn off', 25, ['關掉', '轉彎', '打開'], 'Press the key', '後面教他按一個鍵：把功能關掉。'], ['middle ground', 17, ['中間路線', '地面中央', '地下室'], 'everything is small', '之前全大楷，之後全小楷：有個中間的方法。'], ['vet', 47, ['獸醫', '老兵', '鄰居'], 'cat', 'veterinary surgeon 的短寫：醫動物的人。']],
        q: [['爸爸以為 LOL 是什麼意思？', '滿滿的愛', '放聲大笑', '貓死了', 8], ['為什麼這樣用 LOL 很糟糕？', '有貓死了，他卻「大笑」', '字母太大', '沒有人看得見', 9], ['他還把訊息發給誰？', '獸醫', '警察', '老師', 10]] },
      { k: 'op', t: '我的雪櫃覺得我有問題', from: 'LIGHT READING', who: 'Barney Cope', fa: 'staff', head: 'My Fridge Thinks I Need Help', pic: 'fridge sad', b: `
S My new fridge|V is|C smart.|S That|V is|C the problem.=我的新雪櫃很聰明，問題就在這裏。
M Last night|S I|V opened|O it|M at midnight,|- and|S it|V *cleared its throat*.=昨晚半夜我打開它，它清了清喉嚨。
S "This|V is|C your third visit,"|S it|V said,|M in the voice of a disappointed teacher.=「這是你第三次來了。」它用失望老師的語氣說。

S I|V could not help|O feeling guilty.=我忍不住覺得內疚。
S I|V took|O a carrot,|V waved|O it|A at the camera,|- and|V ate|O nothing but cheese|M in the dark.=我拿了一條紅蘿蔔，對着鏡頭揮一揮，然後在黑暗中只吃芝士。
M This morning|S it|V had ordered|O four kilos of carrots|M *on my behalf*.=今天早上，它已經替我訂了四公斤紅蘿蔔。

S I|V have read|O the whole manual.|S There|V is|O no button for *mercy*.=我讀完整本說明書，沒有「開恩」這個掣。
S My old fridge|V hummed,|V leaked|- and|V knew|O nothing.|S I|V miss|O it.=我的舊雪櫃會嗡嗡叫、會漏水、什麼都不知道。我很想念它。`,
        w: [['cleared its throat', 51, ['清了清喉嚨', '洗乾淨自己', '關上了門'], 'it said', '開口說話之前，先「咳咳」兩聲。'], ['on my behalf', 46, ['代我', '在我背後', '罵我'], 'had ordered', '不是他自己訂的，是雪櫃替他訂。'], ['mercy', 57, ['憐憫', '音樂', '冷氣'], 'guilty|disappointed', '他想雪櫃放過他：看不見的東西。']],
        q: [['作者為什麼不喜歡新雪櫃？', '它管他吃什麼', '它太吵鬧', '它不夠冷', 2], ['他拿紅蘿蔔做什麼？', '騙過鏡頭', '煮湯', '餵兔子', 4], ['他為什麼想念舊雪櫃？', '它不會管他', '它比較大', '它懂得訂菜', 7]] },
      { k: 'mail', t: '開會討論開會', from: 'Gordon, Head Office', sub: 'Meeting about meetings', b: `
- Dear all,=各位同事：
S Some of you|V feel|O that we have too many meetings.=有同事覺得我們開會太多。
N To discuss this,|S we|V will hold|O a meeting|M every day this week.=為了討論這件事，我們這個星期每天都會開會。

S Monday's meeting|V will decide|O the date of Tuesday's.=星期一的會議會決定星期二會議的日期。
M On Wednesday|S we|V will *look back on*|O Tuesday.=星期三，我們會回顧星期二。
S Thursday|V is *set aside*|M for anyone who fell asleep on Wednesday.=星期四預留給星期三睡着了的同事。

V Please keep|O your *remarks*|C short,|- because|S mine|V will not be.=發言請簡短，因為我的不會。
S Coffee|V will be served|M until hope runs out.=咖啡供應至希望耗盡為止。
- Kind regards, Gordon=Gordon 敬上`,
        w: [['look back on', 25, ['回顧', '回頭看後面', '期待'], 'On Wednesday', '星期三說星期二：回頭看過去的事。'], ['set aside', 7, ['預留', '放到旁邊', '取消'], 'for anyone who', '特別留給某些人的時間。'], ['remarks', 20, ['發言', '外套', '分數'], 'keep your|short', '開會時可長可短的東西：說話。']],
        q: [['這封信好笑在哪裏？', '用更多會議解決會議太多', '會議全部取消', '咖啡太難喝', 2], ['星期四的會議給誰？', '睡着了的人', '新同事', '老闆', 5], ['Gordon 的發言會怎樣？', '很長', '很短', '不發言', 6]] },
      { k: 'news', t: '過關：做完清單的男人', head: 'Man Finishes To-Do List, Does Not Know What to Do', pic: 'list man', b: `
S Local man Derek Pym, 44,|V completed|O every item on his to-do list|M at 3.15 p.m. on Thursday.=本地男子 Derek Pym（44 歲）星期四下午三時十五分，做完待辦清單上每一項。
S Doctors|V are watching|O him|M closely.=醫生正密切觀察他。
S "I|V had never seen|O the bottom of the page,"|V said|S a *shaken* Mr Pym.=「我從來沒有見過那張紙的最底。」驚魂未定的 Pym 先生說。

S His wife|V *raised the alarm*|M when he sat down without looking worried.=他坐下來，一點憂心的樣子都沒有，太太於是馬上求助。
S Experts|V believe|O that the last person to finish a list was a monk in 1704.=專家相信，上一個做完清單的人，是 1704 年的一位修士。
- "Contrary to popular belief,|S lists|V are not *meant* to end,"|V said|S Professor Una Hale.=「跟大家想的相反，清單本來就不應該有盡頭。」Una Hale 教授說。

M By evening,|S Mr Pym|V had recovered.=到了晚上，Pym 先生已經康復。
S He|V had written|O a new list.|S The first item|V was|C "Buy more paper".=他寫了一張新清單，第一項是「多買紙」。`,
        w: [['shaken', 14, ['受驚的', '握過手的', '很有型的'], 'Doctors are watching him closely', 'shake 是搖：整個人都被嚇得搖晃。'], ['raised the alarm', 17, ['馬上求助', '舉起鬧鐘', '升了職'], 'without looking worried', '發現不對勁，叫人來幫忙。'], ['meant', 3, ['本來就要', '平均的', '很小器的'], 'Contrary to popular belief', 'be meant to：本來就是這樣設計的。']],
        q: [['這篇新聞是認真的嗎？', '不是，是搞笑的', '是，他病得很重', '是，發生在 1704 年', 1], ['Pym 先生為什麼受驚？', '他做完了整張清單', '他弄丟了清單', '他被車撞到', 2], ['他晚上做了什麼？', '寫了一張新清單', '買了一個鬧鐘', '去看醫生', 7]] }
    ],
    fm: { t: '好笑和尷尬的一家', tip: ['bored 還是 boring？', 'I am bored：我覺得悶。The film is boring：那套電影令人悶。說錯了，就變成你很悶人。'], s: [
      [[['humour', 'n', '幽默'], ['humorous', 'a', '幽默的'], ['humourless', 'a', '不懂幽默的'], ['humorously', 'd', '幽默地']], 'He told the sad story so ___ that we all laughed.', '他把傷心事說得那麼幽默，我們全都笑了。', 3, 'told（說）怎樣說？動詞後面用副詞。'],
      [[['embarrass', 'v', '令人尷尬'], ['embarrassment', 'n', '尷尬'], ['embarrassed', 'a', '感到尷尬的'], ['embarrassing', 'a', '令人尷尬的']], 'I called my boss "Mum". It was so ___!', '我叫了老闆做「媽媽」，真令人尷尬！', 3, 'It 是那件事：事情「令人」這樣，用 -ing。'],
      [[['laugh', 'v', '笑'], ['laughter', 'n', '笑聲'], ['laughable', 'a', '可笑的'], ['laughably', 'd', '可笑地']], 'We heard loud ___ from the next room.', '我們聽到隔壁傳來響亮的笑聲。', 1, 'loud 後面要一樣東西：笑聲。'],
      [[['comedy', 'n', '喜劇'], ['comedian', 'n', '笑匠'], ['comic', 'a', '搞笑的'], ['comically', 'd', '滑稽地']], 'His hat was ___ large: it covered his whole face.', '他的帽子大得滑稽，遮住整張臉。', 3, 'large 已經是形容詞，前面加副詞說「怎樣大」。'],
      [[['surprise', 'v', '令人驚訝'], ['surprised', 'a', '感到驚訝的'], ['surprising', 'a', '令人驚訝的'], ['surprisingly', 'd', '出乎意料地']], 'The test was ___ easy, so I finished early.', '測驗出乎意料地容易，我提早完成。', 3, 'easy 前面加副詞：出乎意料地容易。'],
      [[['bore', 'v', '令人悶'], ['boredom', 'n', '沉悶'], ['bored', 'a', '感到悶的'], ['boring', 'a', '令人悶的']], 'Half the class fell asleep out of pure ___.', '半班同學純粹因為悶而睡着了。', 1, 'pure 後面要一樣東西：沉悶。']] },
    fo: { t: '我們為什麼會笑？', head: 'Why Do We Laugh?', from: 'SCIENCE IN SHORT', pic: 'smile people', tip: ['研究數得到的，是事實', '研究人員把笑聲逐次記錄，數字查得到。He said 之後是他怎樣解釋，屬於他的說法。'], b: `
Robert Provine studied more than a thousand laughs in public places.=Robert Provine 在公眾地方研究了超過一千次笑聲。
Most of them did not follow a joke.=大部分笑聲之前，並沒有人說笑話。
He said that laughter is about relationships, not jokes.=他說，笑和人際關係有關，不是和笑話有關。

People laugh about thirty times more with others than alone.=人和別人一起時，笑的次數大約是獨處時的三十倍。
Nothing is more beautiful than a baby's laugh.=沒有什麼比嬰兒的笑聲更美。
Laughing alone at your phone is a little sad.=獨個兒對着電話笑，有點可憐。`,
      s: [[0, 'more than a thousand', '研究有記錄，數得到。'], [0, 'did not follow a joke', '逐次記錄下來，就查得到。'], [2, 'He said that', '他怎樣解釋：是研究員的說法。'], [0, 'thirty times', '比較過兩種情況，得出數字。'], [1, 'Nothing is more beautiful', '美不美，是作者的感覺。'], [1, 'a little sad', '可憐不可憐，也是作者的感覺。']] },
    ag: { t: '學校應該教搞笑', head: 'Teach Comedy at School', from: 'CLASS DEBATE', pic: 'mic smile', tip: ['For this reason 帶出主張', '先給你理由和例子，再說 For this reason…ought to。ought to 等於 should。'], b: `
A joke only works if you listen to your audience.=笑話要有用，就要先聆聽你的觀眾。
Last year the shyest boy in my class told one joke, and now he hosts the school radio.=去年班上最害羞的男孩說了一個笑話，現在他主持校園電台。
For this reason, schools ought to teach comedy.=因此，學校應該教喜劇。

Some parents feel that jokes are a waste of time.=有些家長覺得，說笑話是浪費時間。
Even so, nobody says that about football.=即使這樣，也沒有人這樣說足球。
What is more, laughing together makes a class kinder.=而且，一起笑會令班上的人更友善。`,
      s: [[1, 'if you listen', '先說原因：說笑話要學會聆聽。'], [2, 'Last year', '一個真人例子，用來證明。'], [0, 'ought to', 'ought to 是「應該」：主張來了。'], [3, 'Some parents feel', '有些家長覺得：反方。'], [4, 'Even so', 'Even so 是「即使這樣」：回應反方。'], [1, 'What is more', 'What is more：還有一個理由。']] },
    wd: [
      { n: '笑有很多種', w: ['giggle|V|咯咯笑|The children giggled all night.|孩子們整晚咯咯笑。', 'chuckle|V|低聲笑|He chuckled at the letter.|他看着信低聲笑。', 'grin|V|咧嘴笑|She grinned and waved.|她咧嘴笑着揮手。', 'smirk|V|得意地笑|He smirked when I lost.|我輸了，他得意地笑。', 'roar|V|大笑；吼叫|The crowd roared with laughter.|人羣放聲大笑。', 'tease|V|逗弄|My brothers teased me.|我的哥哥常常逗弄我。', 'mock|V|嘲笑|Do not mock his accent.|不要嘲笑他的口音。', 'amuse|V|逗笑|The story amused everyone.|那個故事逗得大家都笑了。'] },
      { n: '笑話的零件', w: ['punchline|O|笑點|She forgot the punchline.|她忘了笑點那句。', 'pun|S|食字笑話|That pun is terrible.|那個食字笑話真差。', 'comedian|S|笑匠|The comedian walked on stage.|那位笑匠走上台。', 'sarcasm|O|挖苦的話|I did not notice his sarcasm.|我沒有察覺他在挖苦。', 'parody|S|惡搞作品|It is a parody of a spy film.|那是惡搞間諜片的作品。', 'prank|S|惡作劇|The prank went wrong.|那個惡作劇出了岔子。', 'comic|O|漫畫|He reads a comic at breakfast.|他吃早餐時看漫畫。', 'timing|S|時機|Good timing is everything.|時機就是一切。'] },
      { n: '出糗的時刻', w: ['awkward|C|尷尬的|There was an awkward silence.|出現了一陣尷尬的沉默。', 'clumsy|C|笨手笨腳的|I am too clumsy to dance.|我笨手笨腳，跳不了舞。', 'ridiculous|C|荒謬的|You look ridiculous in that hat.|你戴着那頂帽很滑稽。', 'absurd|C|荒唐的|What an absurd idea!|多荒唐的主意！', 'speechless|C|說不出話的|I was speechless.|我一句話也說不出來。', 'blush|V|臉紅|He blushes easily.|他很容易臉紅。', 'slip|V|滑倒|She slipped on the ice.|她在冰上滑倒。', 'panic|V|驚慌|Do not panic.|不要驚慌。'] },
      { n: '笑話之後的反應', w: ['just kidding|-|說笑而已|Relax, I am just kidding.|放鬆點，我說笑而已。', 'get it|V|明白笑點|Everyone laughed, but I did not get it.|人人都笑，我卻不明白。', 'no offence|-|無意冒犯|No offence, but it is not funny.|無意冒犯，但這不好笑。', 'big deal|C|了不起的事|It is no big deal.|沒什麼大不了。', 'you wish|-|你想得美|A pay rise? You wish!|加薪？你想得美！', 'oops|-|哎呀|Oops, wrong number.|哎呀，打錯了。', 'tell me about it|-|我也深有體會|Late again? Tell me about it.|又遲到？我也深有體會。', 'laugh out loud|V|放聲大笑|The book made me laugh out loud.|那本書令我放聲大笑。'] }
    ]
  });

  /* ═════ 第 66 站 原著 ═════ */
  S(66, {
    st: { n: '原著', can: '翻開一二百年前的英文原著，一字不改，自己讀得下去。', st: [70], art: 's66',
      more: ['想像、神秘、美麗，故事書愛用的一家', '一本書的事實、讚美和傳聞', '「讀原著」這個主張，你站哪邊？'] },
    tr: { n: '聽字的聲', idea: '有些字一讀出來，就像那個聲音：buzz、sizzle。字頭也有感覺：gl- 常常和光有關，sn- 常常和鼻子有關。未查字典，先讀出聲來聽聽。',
      ex: ['The bacon *sizzled* in the hot pan.', '讀出來就是「滋滋」聲：煎東西的聲音。', 'in the hot pan'],
      l: [
        { n: '讀出來就像', s: [
          ['The dry leaves *rustled* as something moved through them.', '有東西走過，乾葉沙沙作響。', ['沙沙作響', '變成紅色', '被風吹走'], 'dry leaves|something moved', '讀讀看：s-s-s，像乾葉磨擦。'],
          ['The heavy bag hit the floor with a *thud*.', '沉重的袋子「砰」一聲跌在地上。', ['「砰」的一聲', '一道光', '一陣香味'], 'heavy|hit the floor', '短而低沉，像重物落地。'],
          ['The old stairs *creaked* under his feet, and everyone woke up.', '舊樓梯在他腳下吱吱作響，人人都醒了。', ['吱吱作響', '閃閃發光', '往下掉'], 'old stairs|everyone woke up', '拖長的 ea，像舊木被踩。'],
          ['A soft *murmur* went round the church before the bride came in.', '新娘進場之前，教堂裏傳來低聲細語。', ['低聲細語', '大聲歡呼', '急速的腳步'], 'soft', 'm 音要合着嘴巴：細細聲說話。'],
          ['Plates *clattered* in the kitchen while he washed up.', '他洗碗的時候，廚房裏碟子乒乓作響。', ['乒乓作響', '疊得很高', '賣得很快'], 'Plates|washed up', 'cl 和 tt 都很硬，像碟子相撞。'],
          ['The snake *hissed* and lifted its head.', '那條蛇發出嘶嘶聲，抬起頭來。', ['發出嘶嘶聲', '安靜地睡着', '吃飽了'], 'snake', '讀到最後只剩 sss。']] },
        { n: '字頭的感覺', s: [
          ['The lake *glittered* in the sun like a thousand coins.', '湖面在陽光下閃閃發亮，像一千個硬幣。', ['閃閃發亮', '結了冰', '全部乾了'], 'in the sun|a thousand coins', 'gl- 和光有關：glow、glass、glitter。'],
          ['He *sniffed* the milk and made a face.', '他聞了聞牛奶，皺起眉頭。', ['聞了聞', '倒掉了', '買回來'], 'made a face', 'sn- 和鼻子有關：sniff、sneeze。'],
          ['I could not sleep because he *snored* all night.', '他整晚打鼻鼾，令我睡不着。', ['打鼻鼾', '讀報紙', '做運動'], 'could not sleep', 'sn- 又是鼻子：睡着時鼻子發出的聲。'],
          ['The path was wet and *slippery*, and two of us fell.', '小路又濕又滑，我們有兩個人跌倒。', ['很滑的', '很窄的', '很直的'], 'wet|two of us fell', 'sl- 常常是滑：slide、slip。'],
          ['A weak light *glimmered* at the end of the tunnel.', '隧道盡頭有微弱的光在閃。', ['微微發亮', '完全熄滅', '突然爆炸'], 'A weak light', 'gl- 又是光，這次很微弱。'],
          ['Water *trickled* down the wall, drop by drop.', '水一滴一滴沿着牆慢慢流下。', ['慢慢流下', '一下子衝出', '結成冰塊'], 'drop by drop', '讀起來又短又碎，像細水。']] }] },
    tx: [
      { k: 'page', t: '狐狸和葡萄', from: 'The Fables of Aesop', by: 'told by Joseph Jacobs, 1894', head: 'The Fox and the Grapes', pic: 'pfox', b: `
M One hot summer's day|S a Fox|V was *strolling*|A through an orchard|M till he came to a bunch of Grapes just ripening on a vine which had been trained over a lofty branch.=一個炎熱的夏日，狐狸在果園裏漫步，來到一串剛成熟的葡萄前，葡萄藤攀在高高的樹枝上。
C "Just the thing to *quench* my thirst,"|V quoth|S he.=「正好用來解渴。」牠說。
M Drawing back a few paces,|S he|V took|O a run and a jump,|- and|V just missed|O the bunch.=牠退後幾步，一跑一跳，剛剛差了一點。
M Turning round again with a One, Two, Three,|S he|V jumped|A up,|- but|M with no greater success.=牠轉身再來，一、二、三，跳上去，但是結果沒有更好。
M Again and again|S he|V tried|A after the tempting morsel,|- but|M at last|V had to give|O it|A up,|- and|V walked|A away|M with his nose in the air,|V saying:|S "I|V am|C sure they are sour."=牠一次又一次嘗試那可口的美食，最後只好放棄，昂着頭走開，說：「我肯定它們是酸的。」

S It|V is|C easy|N to *despise* what you cannot get.=得不到的東西，很容易看不起。`,
        w: [['strolling', 54, ['漫步', '睡覺', '大叫'], 'through an orchard', '夏天在果園裏，悠閒地走路。'], ['quench', 26, ['解（渴）', '增加', '忘記'], 'my thirst', '和 thirst（口渴）做朋友：把口渴熄滅。'], ['despise', 12, ['看不起', '得到', '買下'], 'what you cannot get', '牠拿不到，就說葡萄酸：看不起它。']],
        q: [['狐狸為什麼放棄？', '跳來跳去都拿不到', '葡萄已經壞了', '主人回來了', 4], ['葡萄真的是酸的嗎？', '牠沒有吃過，不知道', '真的很酸', '農夫說很酸', 4], ['故事想說什麼？', '得不到，就說它不好', '夏天要多喝水', '不要偷東西', 5]] },
      { k: 'page', t: '愛麗絲問路', from: "Alice's Adventures in Wonderland", by: 'Lewis Carroll, 1865', head: 'Chapter VI. Pig and Pepper', pic: 'palice', b: `
V "Would|S you|V tell|O me,|- please,|O which way I *ought* to go from here?"=「請問你可以告訴我，我應該往哪個方向走嗎？」
S "That|V depends|M a good deal|N on where you want to get to,"|V said|S the Cat.=「那很大程度要看你想去哪裏。」貓說。
S "I|V don't much care|O where—"|V said|S Alice.=「我不太在乎去哪裏——」愛麗絲說。
- "Then|S it|V doesn't matter|O which way you go,"|V said|S the Cat.=「那麼，你走哪條路都沒有關係。」貓說。
- "—so long as|S I|V get|A somewhere,"|S Alice|V added|M as an explanation.=「——只要我到得了某個地方。」愛麗絲補充說。
- "Oh,|S you|V 're sure to do|O that,"|V said|S the Cat,|- "if|S you|M only|V walk|M long enough."=「噢，你一定到得了，」貓說，「只要你走得夠久。」

S Alice|V felt|O that this could not be denied,|- so|S she|V tried|O another question.|S "What sort of people|V live|A about here?"=愛麗絲覺得這句話無法反駁，於是試問另一個問題：「這附近住着什麼人？」
A "In that direction,"|S the Cat|V said,|V waving|O its right *paw*|A round,|V "lives|S a Hatter:=「那個方向，」貓揮一揮右爪說，「住着一個帽匠；
- and|A in that direction,"|V waving|O the other paw,|V "lives|S a March Hare.=那個方向，」牠揮一揮另一隻爪，「住着一隻三月兔。
V Visit|O *either*|D you like:|S they|V 're|C both mad."=你喜歡探訪哪一個都可以：他們兩個都是瘋的。」`,
        w: [['ought', 39, ['應該', '害怕', '曾經'], 'which way|to go from here', 'ought to 等於 should：應該。'], ['paw', 5, ['爪', '尾巴', '帽子'], 'the Cat said, waving', '貓用來揮動、指路的，就是爪。'], ['either', 13, ['兩個隨便一個', '兩個都不要', '第三個'], 'they\'re both mad', '有兩個可以選：帽匠或者三月兔。']],
        q: [['愛麗絲想去哪裏？', '她自己也不知道', '回家', '找帽匠', 2], ['貓的回答好笑在哪裏？', '說了等於沒說', '貓不懂得說話', '牠指錯了方向', 5], ['貓怎樣形容那兩個鄰居？', '兩個都是瘋的', '兩個都很友善', '一個好一個壞', 9]] },
      { k: 'page', t: '福爾摩斯和十七級樓梯', from: 'A Scandal in Bohemia', by: 'Arthur Conan Doyle, 1891', head: 'Watson and Holmes', pic: 'pholmes', play: ['WATSON', 'HOLMES'], av: 'doc', vo: 'mg', b: `
B>- Quite so.|S You|V see,|- but|S you|V do not *observe*.|S The distinction|V is|C clear.=正是。你在看，但是你沒有觀察。分別很清楚。
B>- For example,|S you|V have frequently seen|O the steps|D which lead up from the hall to this room.=例如，由大廳上來這個房間的樓梯，你經常看見。
A>- *Frequently*.=經常。
B>- How often?=有多經常？
A>- Well,|M some hundreds of times.=嗯，幾百次吧。
B>- Then|C how many|V are|S there?=那麼，一共有多少級？
A>- How many?|S I|V don't know.=多少級？我不知道。
B>- Quite so!|S You|V have not observed.|- And yet|S you|V have seen.=正是！你沒有觀察，可是你看見過。
B>S That|V is|C just my *point*.=我要說的正是這一點。
B>- Now,|S I|V know|O that there are seventeen steps,|- because|S I|V have both seen and observed.=我就知道一共有十七級，因為我既看見，也觀察了。`,
        w: [['observe', 40, ['留心觀察', '遵守規則', '閉上眼睛'], 'You see, but', 'but 轉彎：只是看見，沒有留心。'], ['Frequently', 9, ['經常', '從來沒有', '昨天'], 'some hundreds of times', '看後面的答案：幾百次，即是經常。'], ['point', 8, ['重點', '尖端', '分數'], 'That is just my', 'my point 是「我想說的重點」。']],
        q: [['華生答不出什麼？', '樓梯有多少級', '房間在哪裏', '福爾摩斯是誰', 6], ['「see」和「observe」有什麼分別？', '看見和留心觀察', '沒有分別', '白天和晚上', 0], ['樓梯有多少級？', '十七級', '幾百級', '七級', 9]] },
      { k: 'page', t: '灰色的大草原', from: 'The Wonderful Wizard of Oz', by: 'L. Frank Baum, 1900', head: 'Chapter I. The Cyclone', pic: 'poz', b: `
S Dorothy|V lived|A in the midst of the great Kansas prairies,|M with Uncle Henry, who was a farmer, and Aunt Em, who was the farmer's wife.=桃樂絲住在堪薩斯大草原的中央，和農夫亨利叔叔、農夫的妻子艾姆嬸嬸一起。

M When Dorothy stood in the doorway and looked around,|S she|V could see|O nothing but the great gray *prairie*|A on every side.=桃樂絲站在門口向四周看，四面八方只見到灰色的大草原。
S Not a tree nor a house|V broke|O the broad sweep of flat country|D that reached to the edge of the sky in all directions.=沒有一棵樹、一間屋打斷這片平地，它向四方伸展到天邊。
S The sun|V had *baked*|O the plowed land|A into a gray mass,|M with little cracks running through it.=太陽把犁過的地曬成灰色一片，上面滿是小裂縫。
S Even the grass|V was|C not green,|- for|S the sun|V had burned|O the tops of the long blades|M until they were the same gray color to be seen everywhere.=連草也不是綠色，因為太陽曬焦了長草的頂端，變成到處都是的灰色。
- Once|S the house|V had been painted,|- but|S the sun|V blistered|O the paint|- and|S the rains|V washed|O it|A away,|- and now|S the house|V was|C as *dull* and gray as everything else.=房子從前上過油漆，但是太陽把油漆曬到起泡，雨水把它沖走，現在房子和其他一切同樣暗淡灰沉。`,
        w: [['prairie', 5, ['大草原', '大海', '城市'], 'flat country|grass', '四面都是平地和草。'], ['baked', 28, ['曬硬了', '焗了麵包', '淋濕了'], 'The sun|little cracks', 'bake 平時是焗麵包。太陽像焗爐，把地焗硬。'], ['dull', 24, ['暗淡的', '全新的', '吵鬧的'], 'gray as everything else', '和 gray（灰）放在一起：沒有光彩。']],
        q: [['桃樂絲在門口看見什麼？', '只有灰色的草原', '很多樹和房子', '綠色的草地', 1], ['草為什麼不是綠色？', '被太陽曬焦', '剛剛下過雪', '給人油了漆', 4], ['這一段給人什麼感覺？', '單調、荒涼', '熱鬧、歡樂', '緊張、驚險', 5]] },
      { k: 'page', t: '過關：最著名的第一句', from: 'Pride and Prejudice', by: 'Jane Austen, 1813', head: 'Chapter I.', pic: 'ppride', b: `
S It|V is|C a truth universally acknowledged,|- that|S a single man in possession of a good *fortune*|V must be|C in want of a wife.=有一個舉世公認的真理：有錢的單身漢，一定需要一位妻子。

- "My dear Mr. Bennet,"|V said|S his lady|A to him|M one day,|V "have|S you|V heard|O that Netherfield Park is *let* at last?"=「親愛的 Bennet 先生，」一天，太太對他說，「你聽說了嗎？Netherfield 莊園終於租出去了。」
S Mr. Bennet|V replied|O that he had not.=Bennet 先生回答說沒有。
- "But|S it|V is,"|V returned|S she;|- "for|S Mrs. Long|V has just been|A here,|- and|S she|V told|O me|O all about it."=「真的租出去了，」她回答，「Long 太太剛剛來過，全部告訴我了。」
S Mr. Bennet|V made|O no answer.=Bennet 先生沒有作聲。
V "Do not|S you|V want to know|O who has taken it?"|V cried|S his wife,|M impatiently.=「你不想知道是誰租了嗎？」太太不耐煩地喊道。
S "You|V want to tell|O me,|- and|S I|V have|O no *objection* to hearing it."=「是你想告訴我，而我不反對聽一聽。」`,
        w: [['fortune', 13, ['財產', '壞脾氣', '大家庭'], 'in possession of a good', '「擁有」一筆好的……：很多錢。'], ['let', 8, ['租出去了', '讓路了', '拆掉了'], 'who has taken it', '後面問誰「拿下」了它：莊園租給人了。'], ['objection', 60, ['反對', '禮物', '時間'], 'You want to tell me', 'object 是反對。no objection：沒有所謂，你說吧。']],
        q: [['第一句其實是什麼語氣？', '一本正經地說笑', '科學報告', '非常傷心', 0], ['Bennet 先生想知道是誰租的嗎？', '不太在乎，但肯聽', '非常想知道', '他一早知道', 6], ['太太為什麼這麼興奮？', '可能有有錢人搬來', '她想租那座莊園', '她要搬走', 0]] }
    ],
    fm: { t: '故事書的一家', tip: ['樣子像，意思不同', 'imaginary 是想像出來的，不存在；imaginative 是很會想像。看主角是「東西」還是「有創意的人」。'], s: [
      [[['imagine', 'v', '想像'], ['imagination', 'n', '想像力'], ['imaginary', 'a', '想像出來的'], ['imaginative', 'a', '想像力豐富的']], 'As a child, she had an ___ friend that nobody else could see.', '她小時候有一個想像出來的朋友，別人都看不見。', 2, '別人看不見：不存在，是想像出來的。'],
      [[['mystery', 'n', '謎'], ['mysterious', 'a', '神秘的'], ['mysteriously', 'd', '神秘地'], ['mystify', 'v', '令人困惑']], 'The ring ___ disappeared during dinner.', '戒指在晚飯期間神秘地消失了。', 2, 'disappeared 是動詞，前面用副詞：怎樣消失。'],
      [[['describe', 'v', '描述'], ['description', 'n', '描寫'], ['descriptive', 'a', '描寫生動的'], ['indescribable', 'a', '難以形容的']], 'The first chapter is a long ___ of the house.', '第一章是對房子的長篇描寫。', 1, 'a long 後面要一樣東西：一段描寫。'],
      [[['beauty', 'n', '美'], ['beautiful', 'a', '美麗的'], ['beautifully', 'd', '優美地'], ['beautify', 'v', '美化']], 'The song was ___ sung.', '那首歌唱得很優美。', 2, 'was sung 已經完整，中間加副詞說怎樣唱。'],
      [[['wonder', 'v', '想知道'], ['wonderful', 'a', '美妙的'], ['wonderfully', 'd', '美妙地'], ['wondrous', 'a', '奇妙的']], 'I ___ who left this letter at my door.', '我想知道是誰把信放在我門前。', 0, 'I 後面要動詞：wonder 是「想知道」。'],
      [[['dark', 'a', '黑暗的'], ['darkness', 'n', '黑暗'], ['darken', 'v', '變暗'], ['darkly', 'd', '陰沉地']], 'The sky began to ___ before the storm.', '風暴之前，天空開始變暗。', 2, 'to 後面要動詞：dark ＋ en ＝ 變暗。']] },
    fo: { t: '一本書的檔案', head: "Alice: A Reader's Note", from: 'BOOK CORNER', pic: 'book cat', tip: ['讀書評，先分三疊', '出版年份、作者真名查得到。No other 和 should 是評論的人自己的看法。Some readers say 是轉述。'], b: `
The book was first published in 1865.=這本書 1865 年首次出版。
Its author, Lewis Carroll, was really called Charles Dodgson.=作者 Lewis Carroll，真名叫 Charles Dodgson。
No other children's book is so strange and so wise.=沒有另一本兒童書，這麼古怪又這麼有智慧。

He first told the story to three sisters on a boat.=他最初在小船上，把故事說給三姊妹聽。
Some readers say that the Cat is the only sane one.=有些讀者說，只有那隻貓才是清醒的。
You should read it twice, once as a child and once as an adult.=你應該讀兩次：小時候一次，長大後一次。`,
      s: [[0, 'in 1865', '翻開版權頁就查得到。'], [0, 'was really called', '作者的真名有記錄可查。'], [1, 'No other', '「沒有另一本」是評論人的讚美。'], [0, 'three sisters on a boat', '作者的日記和信件都有記錄。'], [2, 'Some readers say', '是其他讀者的說法，作者轉述。'], [1, 'should', 'should：作者的建議，不是事實。']] },
    ag: { t: '去讀原著吧', head: 'Read the Original', from: 'THE LAST PAGE', pic: 'book star', tip: ['最後一次：六句，五種份工', '先找 So try，它就是主張。再看 In the book 是證據，worry 是反方，But 是回應。'], b: `
A film shows you one face, but a book lets you imagine your own.=電影只給你一張臉，書卻讓你自己想像。
In the book, Dorothy's magic shoes are silver, not red.=在書裏，桃樂絲的魔法鞋是銀色的，不是紅色。
So try the original, even if your English is not perfect.=所以，就算你的英文不完美，也試試讀原著吧。

Many learners worry that old books are too hard.=很多學習的人擔心，舊書太難。
But you have just read a page of Jane Austen.=但是，你剛剛才讀了一頁 Jane Austen。
Old books also let you hear voices from two hundred years ago.=舊書還讓你聽到二百年前的聲音。`,
      s: [[1, 'lets you imagine', '說出讀書的好處：理由。'], [2, 'In the book', '從書裏拿出來的例子：證據。'], [0, 'So try', 'So 帶出結論：這就是主張。'], [3, 'Many learners worry', '擔心太難：反方的聲音。'], [4, 'But', 'But：用你剛做到的事來回應。'], [1, 'also', 'also：再加一個理由。']] },
    wd: [
      { n: '故事裏的人物和地方', w: ['prince|S|王子|The prince was tired of dancing.|王子厭倦了跳舞。', 'witch|S|女巫|The witch lived in the forest.|女巫住在森林裏。', 'giant|S|巨人|The giant could not find his shoe.|巨人找不到他的鞋。', 'servant|S|僕人|The servant opened the gate.|僕人打開大門。', 'beast|S|野獸|The beast had kind eyes.|那隻野獸有一雙善良的眼睛。', 'palace|O|宮殿|They built a palace of ice.|他們用冰建了一座宮殿。', 'throne|A|王座|A cat was asleep on the throne.|一隻貓睡在王座上。', 'cottage|A|小屋|He lives in a cottage by the sea.|他住在海邊的小屋。'] },
      { n: '寫書的字', w: ['novel|O|長篇小說|She is writing her third novel.|她正在寫第三本小說。', 'fiction|O|虛構故事|I prefer fiction to history.|比起歷史，我更喜歡虛構故事。', 'poetry|O|詩歌|He reads poetry on the train.|他在火車上讀詩。', 'literature|O|文學|She teaches English literature.|她教英國文學。', 'plot|S|情節|The plot is hard to follow.|情節很難跟得上。', 'narrator|S|敍述者|The narrator is a dog.|敍述者是一隻狗。', 'edition|S|版本|This is the first edition.|這是第一版。', 'verse|O|一段詩|I only know the first verse.|我只記得第一段。'] },
      { n: '氣氛', w: ['atmosphere|S|氣氛|The atmosphere was warm.|氣氛很溫暖。', 'mystery|S|謎|His past is a mystery.|他的過去是個謎。', 'shadow|S|影子|A shadow moved behind the curtain.|窗簾後面有影子在動。', 'fate|S|命運|Fate brought them together.|命運把他們帶到一起。', 'magic|O|魔法|Do you believe in magic?|你相信魔法嗎？', 'curse|O|詛咒|Only a song can break the curse.|只有一首歌可以破解詛咒。', 'sorrow|O|悲傷|Her eyes were full of sorrow.|她的眼裏充滿悲傷。', 'delight|O|喜悅|He shouted with delight.|他高興得大叫。'] },
      { n: '老書常見的字', w: ['upon|A|在…上面|She sat upon a rock.|她坐在一塊石頭上。', 'dreadful|C|可怕的|What a dreadful noise!|多可怕的聲音！', 'seldom|M|很少|He seldom spoke.|他很少說話。', 'weary|C|疲倦的|The horse was weary.|那匹馬累了。', 'merry|C|快樂的|They were a merry group.|他們是一羣快樂的人。', 'gaze|V|凝視|She gazed at the sea.|她凝視着大海。', 'wander|V|遊蕩|We wandered through the old town.|我們在舊城遊蕩。', 'indeed|M|的確|It was indeed a long journey.|那的確是漫長的旅程。'] }
    ]
  });
})(window.ENG_ROUTE);
