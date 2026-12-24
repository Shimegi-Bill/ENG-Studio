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
    st: { n: '廣告', can: '睇得穿廣告：「最多減一半」係幾多、細字寫咗乜嘢、邊個喺幫佢講好話。', st: [65], art: 's61',
      more: ['一個字根，認識一家四口', '係事實，定係作者嘅睇法？', '一篇短文點樣撐起一個主張'] },
    tr: { n: '尾保證', idea: '廣告同包裝好鍾意用呢四條尾：-free 冇嗰樣嘢，-proof 擋得住，-friendly 對佢好，-worthy 值得。先睇前面嘅字，再加上尾。',
      ex: ['This dish is *ovenproof*: it can go in at 250 degrees.', 'oven（焗爐）＋ proof（擋得住）：放入焗爐都唔驚。', 'can go in at 250 degrees'],
      l: [
        { n: '-free 同 -proof', s: [
          ['These sweets are *sugar-free*, so they will not hurt your teeth.', '呢啲糖唔含糖，唔會傷牙。', ['唔含糖嘅', '免費送糖嘅', '特別甜嘅'], 'will not hurt your teeth', '-free 係「冇」，唔係「免費」：冇糖。'],
          ['The jacket is *waterproof*; we stood in the rain for an hour and stayed dry.', '外套防水，我哋喺雨中企咗一個鐘都冇濕。', ['防水嘅', '好輕嘅', '洗過水嘅'], 'stayed dry', 'water ＋ proof：水入唔到。'],
          ['Every bottle has a *childproof* cap, so little hands cannot open it.', '每個樽都有防兒童樽蓋，細手打唔開。', ['細路打唔開嘅', '畫咗細路嘅', '細路設計嘅'], 'little hands cannot open it', '擋住嘅係細路：細路打唔開。'],
          ['We took a *traffic-free* path and did not see a single car.', '我哋走咗一條冇車嘅細徑，一架車都見唔到。', ['冇車輛嘅', '成日塞車嘅', '免費泊車嘅'], 'did not see a single car', 'traffic 係車流，-free 係冇。'],
          ['The music room is *soundproof*, so the neighbours hear nothing.', '音樂室隔音，鄰居乜嘢都聽唔到。', ['隔音嘅', '好嘈嘅', '光線好嘅'], 'hear nothing', 'sound ＋ proof：聲穿唔過去。'],
          ['I want a *stress-free* holiday: no plans, no alarm, no emails.', '我想要一個冇壓力嘅假期：冇計劃、鬧鐘同電郵。', ['冇壓力嘅', '行程好滿嘅', '唔使俾錢嘅'], 'no plans', '後面一連三個 no，就係喺解釋 -free。']] },
        { n: '-friendly 同 -worthy', s: [
          ['The cafe is *child-friendly*, with small chairs and a box of toys.', '呢間咖啡舖頭適合細路，有細櫈同一箱玩具。', ['適合細路嘅', '細路開嘅', '唔准帶細路嘅'], 'small chairs|a box of toys', '-friendly：對細路好友善。'],
          ['This soap is *skin-friendly*, even for a newborn baby.', '呢款肥皂好溫和，初生BB都可以用。', ['對皮膚溫和嘅', '會令皮膚痛嘅', '用皮造嘅'], 'even for a newborn baby', 'skin 係皮膚：對皮膚好友善。'],
          ['He never lies and always pays me back. He is completely *trustworthy*.', '佢從來唔講大話，借錢一定還，完全值得信任。', ['值得信任嘅', '好富有嘅', '好識講笑嘅'], 'never lies|always pays me back', 'trust（信任）＋ worthy（值得）。'],
          ['Two broken chairs are not *newsworthy*. Nobody wants to read about that.', '兩張壞櫈唔值得報道，冇人想睇。', ['值得報道嘅', '仲可以坐嘅', '啱啱買嘅'], 'Nobody wants to read about that', 'news ＋ worthy：值得上新聞。'],
          ['The guide is *user-friendly*: big pictures and short steps.', '呢本指南好容易用：圖好大，步驟好短。', ['容易使用嘅', '又厚又重嘅', '俾朋友寫嘅'], 'big pictures|short steps', '對使用嘅人好友善：好容易用。'],
          ['The old boat is no longer *seaworthy*. Water comes in from below.', '嗰艘舊船唔可以再出海咗，水由下面湧入嚟。', ['可以安全出海嘅', '睇到海嘅', '好靚嘅'], 'Water comes in from below', 'sea ＋ worthy：夠資格出海。']] }] },
    tx: [
      { k: 'ad', t: '外套海報', from: 'NORTHPEAK', head: 'The Last Jacket You Will Ever Buy', price: ['$89', '$180'], burst: 'UP TO 50% OFF', pic: 'jacket', b: `
- Too cold to go out?|- Not any more.=太凍，唔想出門？以後唔會喇。
S The Storm Jacket|V is|C warm enough for a mountain|- and|C light enough for the bus.=Storm 外套夠暖，可以上山；都夠輕，搭巴士都可以着。
S It|V is|C *windproof*, waterproof and almost *weightless*.=佢防風、防水，而且輕得差唔多冇重量。
S Nine out of ten customers|V would buy|O it|M again.=十個顧客有九個會再買。
- Hurry!|S The sale|V ends|M on Sunday.=快！優惠星期日完咗。

S The discount|V is|M for *selected* colours only.=摺扣只限指定顏色。
S The customer figure|V comes|A from 41 people|D who were given a free jacket.=顧客數字嚟自四十一個人，佢哋嘅外套全部係免費送嘅。`,
        w: [['windproof', 61, ['防風嘅', '靠風力嘅', '好透風嘅'], 'warm enough', 'wind ＋ proof：風穿唔過去。'], ['weightless', 14, ['差唔多冇重量嘅', '好殘舊嘅', '重得攞唔起嘅'], 'light enough', 'weight（重量）＋ less（冇）。'], ['selected', 5, ['指定嘅', '全部嘅', '最平嘅'], 'only', '最後有 only：唔係全部，係舖頭揀出嚟嘅幾款。']],
        q: [['所有顏色都減價嗎？', '唔係，只限指定顏色', '係，全部減一半', '得黑色減價', 5], ['「十個有九個」點解唔太可信？', '佢哋免費攞到外套', '只問咗一個人', '佢哋冇見過外套', 6], ['呢件外套嘅賣點係乜嘢？', '又暖又輕', '顏色最多', '可以用一世紀', 1]] },
      { k: 'talk', t: '免費嘅手機套', av: 'boss', pic: 'gift phone', vo: 'mg', b: `
A>- Congratulations!|S You|V have won|O a free phone case.=恭喜！你贏咗一個免費手機套。
B>- Really?|S I|V only came in|N to *get out of* the rain.=真係嗎？我只係入嚟避雨。
A>S It|V is|C completely free.|S You|V just need to buy|O a phone.=完全免費，你只需要買一部手機。
B>- So|S it|V is|C *not exactly* free.=咁就唔算免費喇。
A>S It|V *comes with*|O our two-year plan.|- Only nine dollars!=佢跟兩年計劃一齊送。只要九元！
B>- Nine dollars in total?=總共九元？
A>- Nine dollars a week.=每星期九元。
B>S That|V is|C more than nine hundred dollars.=咁就係九百幾元。
A>- But|S the case|V is|C free!=但係手機套係免費嘅！
B>S The rain|V has stopped.|- Thank you.|S You|V have been|C a great umbrella.=雨停咗，多謝。你係一把好好嘅遮。`,
        w: [['get out of', 25, ['避開', '行入去', '享受'], 'The rain has stopped', '雨停咗就要走：佢入嚟係為咗避雨。'], ['not exactly', 10, ['其實唔算', '百分之百', '就快'], 'You just need to buy', '有禮貌地講「唔係」：要買手機，就唔算免費。'], ['comes with', 26, ['連住一齊俾', '跟人一齊嚟', '比佢平'], 'our two-year plan', '唔可以單獨攞，要連計劃一齊要。']],
        q: [['手機套真係免費嗎？', '唔係，要先買手機', '係，人人都有', '係，要排隊攞', 2], ['兩年總共大約幾多錢？', '九百多元', '九元', '一百元', 7], ['客人點解行入舖頭？', '避雨', '買手機', '整返遮', 1]] },
      { k: 'mail', t: '免費試用', from: 'FitBox', sub: 'Your free trial is waiting', b: `
- Hi Sam,=Sam，你好：
S We|V have *saved*|O a place for you.=我哋俾你留咗一個位。
V Try|O FitBox|M free for 14 days|- and|V cancel|M whenever you like.=免費試用 FitBox 十四日，隨時可以取消。
S It|V is|C *risk-free*.=完全冇風險。

S You|V will be asked|M for your card number,|- but|S nothing|V will be taken|M today.=我哋會問你要信用卡號碼，但係今日唔會收費。
M After the trial,|S your plan|V *renews itself*|M at $39 a month.=試用完結之後，計劃會自動續期，每月三十九元。
N To cancel,|V call|O us|M between 9 and 10 a.m., Monday to Thursday.=要取消，請喺星期一至四朝早九時至十時打電話嚟。

M No matter what you choose,|S you|V are|C a winner!=無論你點樣揀，你都係贏家！
- The FitBox Team=FitBox 團隊`,
        w: [['saved', 8, ['留咗', '拯救咗', '儲蓄咗'], 'a place for you', 'save 有好多意思。後面係「一個位」：預留。'], ['risk-free', 61, ['冇風險嘅', '風險好大嘅', '免費冒險嘅'], 'cancel whenever you like', 'risk ＋ free：冇風險。不過望落去就知係咪真嘅。'], ['renews itself', 45, ['自動續期', '重新設計', '自動完咗'], 'After the trial|a month', 're（再）＋ new（新）：完咗又重新開始，唔使你開口。']],
        q: [['試用期完咗會點樣？', '自動每月收費', '自動取消', '永遠免費', 5], ['取消容易嗎？', '唔容易，時間好短', '好容易，隨時可以', '唔可以取消', 6], ['呢封信最想你做乜嘢？', '交出信用卡號碼', '多做運動', '打電話投訴', 4]] },
      { k: 'news', t: '點解成日 9 字尾', head: 'Why So Many Prices End in 9', pic: 'money shop', b: `
M In 2003,|S two researchers|V published|O the results of three *field studies*.=2003 年，兩位研究員發表咗三項實地研究嘅結果。
S A clothes catalogue|V let|O them|N change some of its prices.=一本時裝郵購目錄俾佢們更改部分價錢。
S The clothes|V stayed|C the same;|S only the last number|V changed.=衫完全一樣，只係最後一個數字變咗。
M In all three studies,|S prices that ended in 9|V sold|O more.=三項研究入面，9 字尾嘅價錢都賣得更多。

S The effect|V was|C *stronger*|M for new items,|D which nobody had seen before.=新貨嘅效果更加強，因為從來冇人見過。
S It|V seemed|C weaker|M when the word "Sale" was already there.=隔籬已經寫住「減價」嘅話，效果好似比較弱。
S A nine|V seems to whisper|O "*good value*",|- even when|S it|V is|C not.=「9」好似喺細細聲講「好划算」，就算其實並唔划算。

- So|M the next time you see $39,|V say|O "forty"|- and|V ask|O yourself|M again.=所以下次見到 $39，就話「四十」，再問自己一次。`,
        w: [['field studies', 32, ['實地研究', '田野散步', '農場報告'], 'two researchers|results', '唔係喺實驗室，係行到真實嘅舖頭去試。'], ['stronger', 27, ['更加強', '更加奇怪', '更加平'], 'It seemed weaker when', '下一句啱啱好相反：weaker 係更加弱，呢度就係更加強。'], ['good value', 29, ['好划算', '質素好差', '好有名'], 'sold more', '見到就想買：覺得值得。']],
        q: [['研究發現乜嘢？', '9 字尾賣得更多', '9 字尾賣得更加少', '價錢冇影響', 3], ['邊一種貨品效果最強？', '新貨', '舊貨', '已經減價嘅貨', 4], ['作者建議你點樣做？', '將 39 當作 40', '唔好再買衫', '只買減價貨', 7]] },
      { k: 'gov', t: '過閂：廣告裁決', from: 'ADVERTISING WATCH', head: 'Ruling: BrightSmile Toothpaste', b: `
S A TV advert|V claimed|O that nine out of ten dentists recommend BrightSmile.=一個電視廣告聲稱，十個牙醫有九個推薦 BrightSmile。
S Three *viewers*|V complained|O that this was *misleading*.=三位觀眾投訴，話呢句話誤導人哋。

S We|V asked|O the company|M for its evidence.=我哋向公司要證據。
S The dentists|V had been asked|O which brands they would recommend,|- and|S they|V could name|O as many as they liked.=嗰啲牙醫俾問到會推薦邊啲牌子，而且想講幾多個都可以。
M On average,|S each dentist|V named|O five.=平均每人話咗五個。
S Another brand|V was named|M almost as often.=另一個牌子俾提到嘅次數都差唔多。

S Most people|V would think|O that dentists *prefer* BrightSmile to other brands.=大部分人會以為，牙醫鍾意 BrightSmile 多過其他牌子。
S There|V is|O no evidence that this is true.=冇證據證明呢個係真嘅。
S The advert|V must not appear|M again|M in its current form.=呢個廣告唔可以用而家嘅樣再播。`,
        w: [['viewers', 48, ['觀眾', '牙醫', '廣告商'], 'A TV advert', 'view（睇）＋ er（人）：睇電視嘅人。'], ['misleading', 45, ['誤導人嘅', '十分準確嘅', '太長嘅'], 'complained', 'mis（錯）＋ lead（帶路）：將人帶錯方向。'], ['prefer', 26, ['比較鍾意', '驚', '賣俾'], 'to other brands', '後面有 to other brands：兩樣比較，更加鍾意呢個。']],
        q: [['觀眾投訴乜嘢？', '廣告令人誤會', '牙膏太貴', '牙醫態度差', 1], ['每個牙醫平均講咗幾多個牌子？', '五個', '一個', '九個', 4], ['最後點樣？', '廣告唔准再咁樣播', '公司要賠錢', '廣告冇問題', 8]] }
    ],
    fm: { t: '買同賣嘅一家', tip: ['一個字根，四個成員', '名詞、動詞、形容詞、副詞，樣唔同，意思係一家人。睇空格需要邊一種，就請邊一個出嚟。'], s: [
      [[['persuade', 'v', '說服'], ['persuasion', 'n', '說服呢件事'], ['persuasive', 'a', '有說服力嘅'], ['persuasively', 'd', '有說服力地']], 'The advert was so ___ that I bought three.', '嗰個廣告太有說服力，我買咗三個。', 2, 'was so 後面講樣，用形容詞。'],
      [[['attract', 'v', '吸引'], ['attraction', 'n', '吸引力'], ['attractive', 'a', '吸引人嘅'], ['attractively', 'd', '吸引人地']], 'The shop uses bright lights to ___ customers.', '嗰間舖頭用明亮嘅燈光吸引客人。', 0, 'to 後面做事，用動詞。'],
      [[['economy', 'n', '經濟'], ['economic', 'a', '經濟方面嘅'], ['economical', 'a', '慳錢嘅'], ['economically', 'd', '節省地']], 'A small car is more ___ because it uses less petrol.', '車仔比較慳錢，因為用油較少。', 2, '-ical 先係「慳錢」；economic 係「同經濟有關」。'],
      [[['compete', 'v', '競爭'], ['competition', 'n', '競爭呢件事'], ['competitive', 'a', '競爭激烈嘅'], ['competitively', 'd', '有競爭力地']], 'There is a lot of ___ between the two shops.', '兩間舖頭競爭好激烈。', 1, 'a lot of 後面要一樣嘢，用名詞。'],
      [[['succeed', 'v', '成功做到'], ['success', 'n', '成功'], ['successful', 'a', '成功嘅'], ['successfully', 'd', '成功地']], 'The sale was a great ___.', '嗰次減價非常成功。', 1, 'a great 後面要名詞：a great success。'],
      [[['safe', 'a', '安全嘅'], ['safety', 'n', '安全'], ['safely', 'd', '安全地'], ['unsafe', 'a', '不安全嘅']], 'The seat belt is there for your ___.', '安全帶係為咗你嘅安全。', 1, 'your 後面要名詞：你嘅安全。']] },
    fo: { t: '一篇餐廳評論', head: 'Pine Street Cafe', from: 'TOWN FOOD BLOG', pic: 'cup star', tip: ['查得到、佢覺得、佢聽返嚟', '數字同日期查得到，係事實。「最好、太」係作者嘅睇法。says、according to 係人哋講嘅，作者只係轉述。'], b: `
The cafe opened on 3 March.=嗰間咖啡舖頭喺三月三日開張。
It serves the best soup in town.=佢嘅湯係全鎮最好嘅。
A bowl costs six dollars.=一碗要六元。

The owner says that everything is made by hand.=店主講，所有嘢都係手工做嘅。
The chairs are far too hard.=櫈實在太硬喇。
According to one waiter, the place is full every Sunday.=一位侍應講，呢度每個星期日都坐滿人。`,
      s: [[0, 'on 3 March', '有日期，翻查記錄就知啱唔啱。'], [1, 'the best', '「最好」冇辦法查，係作者嘅口味。'], [0, 'six dollars', '睇餐牌就查得到價錢。'], [2, 'The owner says', '呢個係店主講嘅，作者冇講自己查過。'], [1, 'far too', '硬唔硬，每個人感覺唔同。'], [2, 'According to', '話係侍應講嘅，作者只係轉述。']] },
    ag: { t: '兒童節目唔好廣告', head: "No Adverts During Children's TV", from: 'READERS WRITE', pic: 'film kid', tip: ['先搵主張，其他句子都為佢工作', 'should 成日帶出主張。because、also 係理由，數字同例子係證據。Some people say 係反方，之後嘅 But 係回應。'], b: `
We should stop showing adverts during children's programmes.=兒童節目期間，唔應該再播廣告。
Young children cannot tell an advert from a story.=年幼嘅細路分唔清廣告同故事。
In one class I visited, only three out of twenty could.=我去過一班，二十人之中得三個分得出。

Some people say that adverts pay for the programmes.=有人話，節目靠廣告費支持。
But a small fee from every channel would cover the cost.=但係，每個頻道交少少費用，就夠支付成本。
Children also ask for things their parents cannot afford.=細路仲會要求父母買唔起嘅嘢。`,
      s: [[0, 'should', 'should 係「應該」：作者最想你同意嘅一句。'], [1, 'cannot tell', '講出點解：細路分唔清楚。'], [2, 'three out of twenty', '有數字、有例子，用嚟證明上一句。'], [3, 'Some people say', '有啲人話：先俾反對嘅人講嘢。'], [4, 'But', 'But 一出現，就係答反方。'], [1, 'also', 'also 係「仲有」：再加一個理由。']] },
    wd: [
      { n: '廣告係邊個做嘅', w: ['advert|O|廣告|I saw the advert on a bus.|我喺巴士上見到嗰個廣告。', 'commercial|S|電視廣告|The commercial lasts ten seconds.|嗰個電視廣告長十秒。', 'slogan|S|口號|The slogan is only three words.|口號得三個字。', 'consumer|S|消費者|Consumers want lower prices.|消費者想要更加低嘅價錢。', 'manufacturer|S|製造商|The manufacturer will replace it.|製造商會更換佢。', 'sponsor|S|贊助商|The main sponsor is a bank.|主要贊助商係一家銀行。', 'promote|V|宣傳|They promote new films on buses.|佢哋喺巴士上宣傳新電影。', 'endorse|V|公開支持|A famous runner endorses the shoes.|一位著名跑手為呢款鞋代言。'] },
      { n: '廣告愛用嘅形容', w: ['exclusive|C|獨家嘅|This offer is exclusive to members.|呢個優惠只限會員。', 'premium|C|高級嘅|They only use premium beans.|佢哋只用高級咖啡豆。', 'genuine|C|真正嘅|Is this genuine leather?|呢個係真皮嗎？', 'superior|C|較優質嘅|The new model is far superior.|新型號好得多。', 'effective|C|有效嘅|The cream is effective.|呢款藥膏好有效。', 'luxurious|C|豪華嘅|The room was large and luxurious.|房又大又豪華。', 'irresistible|C|難以抗拒嘅|The smell of bread is irresistible.|麵包嘅香味令人難以抗拒。', 'affordable|C|負擔得起嘅|We need affordable homes.|我哋需要負擔得起嘅屋。'] },
      { n: '細字入面嘅陷阱', w: ['asterisk|O|星號|Look for the asterisk next to the price.|留意價錢隔籬嘅星號。', 'terms and conditions|O|條款同細則|Nobody reads the terms and conditions.|冇人會睇條款同細則。', 'while stocks last|M|售完即止|Free bags while stocks last.|免費贈送袋，售完即止。', 'temporary|C|暫時嘅|The low price is temporary.|低價只係暫時嘅。', 'renew|V|續期|I forgot to renew my card.|我唔記得咗幫張卡續期。', 'hidden|C|隱藏嘅|Watch out for hidden fees.|小心隱藏收費。', 'restriction|S|限制|Some restrictions apply.|設有部分限制。', 'eligible|C|符合資格嘅|Are you eligible for the discount?|你符合摺扣資格嗎？'] },
      { n: '令你想買', w: ['desire|O|渴望|Adverts create desire.|廣告製造渴望。', 'crave|V|好想食|I crave chocolate at night.|我夜晚好想食朱古力。', 'impulse|M|衝動|He bought it on impulse.|佢一時衝動買咗佢。', 'packaging|S|包裝|The packaging looks expensive.|包裝睇嚟好貴。', 'catchy|C|容易記住嘅|The song is short and catchy.|嗰首歌又短又容易記。', 'appeal to|V|吸引|The colours appeal to children.|嗰啲顏色吸引細路。', 'impress|V|留低好印象|He wants to impress his friends.|佢想令朋友佩服。', 'freebie|O|免費贈品|Everyone loves a freebie.|人人都愛免費贈品。'] }
    ]
  });

  /* ═════ 第 62 站 查證 ═════ */
  S(62, {
    st: { n: '查證', can: '睇得出一個消息係真定假：邊個講嘅、有冇證據、有冇漏咗乜嘢。', st: [66], art: 's62',
      more: ['真、信、證據，三家字一次認清', '照片、日期、網友嘅話，逐句分開', '「先讀完再分享」點樣說服你'] },
    tr: { n: '倒返去', idea: '字頭 un-、de-、dis- 貼住動詞，成日係「將做過嘅事倒返去」：lock 係鎖上，unlock 係打開。先想嗰個動作，再倒轉。',
      ex: ['She *unzipped* the bag and took out a towel.', 'zip 係拉上拉鍊，un- 係倒轉：拉開。', 'took out a towel'],
      l: [
        { n: 'un- 倒返去', s: [
          ['He *unlocked* the door with the spare key and went in.', '佢用後備鎖匙開咗門鎖，行入去。', ['打開咗鎖', '鎖上咗', '踢開咗'], 'went in', 'lock 係鎖，倒轉：開鎖。'],
          ['She *unpacked* her suitcase and hung her clothes up.', '佢打開行李箱，將衫掛好。', ['將行李攞出嚟', '收拾好行李', '寄出咗行李'], 'hung her clothes up', 'pack 係放入去，倒轉：攞出嚟。'],
          ['I pressed the wrong button. How do I *undo* it?', '我撳錯咗掣，點樣還原？', ['還原', '再做一次', '俾錢買'], 'the wrong button', 'do 係做，倒轉：當作冇做過。'],
          ['Old letters *uncovered* the truth about the fire.', '舊信件揭開咗火災嘅真相。', ['揭開咗', '冚住咗', '燒咗'], 'the truth', 'cover 係冚住，倒轉：揭開。'],
          ['It took an hour to *untangle* the wool after the cat had played with it.', '貓玩過毛線之後，用咗一個鐘先解開。', ['解開', '剪斷', '染色'], 'after the cat had played with it', 'tangle 係纏成一團，倒轉：解開。'],
          ['He posted too many adverts, so I *unfollowed* him.', '佢發太多廣告，所以我取消追蹤佢。', ['取消咗追蹤', '跟住佢走', '認識咗'], 'too many adverts', 'follow 係追蹤，倒轉：唔再追蹤。']] },
        { n: 'de- 同 dis-', s: [
          ['*Defrost* the chicken before you cook it; it is still as hard as ice.', '煮之前先將雞解凍，佢仲硬得好似冰。', ['解凍', '放入冰格', '切成細嚿'], 'as hard as ice', 'frost 係結霜，de- 倒轉：解凍。'],
          ['It took experts a year to *decode* the secret message.', '專家用咗一年先破解嗰個密碼訊息。', ['破解', '編成密碼', '寄出'], 'the secret message', 'code 係密碼，de- 倒轉：拆開密碼。'],
          ['New tests *disproved* the old idea, so the books had to be changed.', '新測試證明舊講法係錯嘅，書本都要改。', ['證明係錯嘅', '證明係啱嘅', '印咗出嚟'], 'the books had to be changed', 'prove 係證明，dis- 倒轉：證明唔成立。'],
          ['The screen was *disconnected*, so nothing appeared on it.', '屏幕冇接上，所以乜嘢都冇顯示。', ['冇接上嘅', '接得好緊嘅', '啱啱買返嚟嘅'], 'nothing appeared on it', 'connect 係連接，dis- 倒轉：斷開。'],
          ['A photo expert *debunked* the story: the monster was a toy boat.', '照片專家拆穿咗嗰個故事：怪物只係玩具船。', ['拆穿咗', '相信咗', '編造咗'], 'was a toy boat', 'bunk 係亂噏，de- 倒轉：將亂噏嘅嘢拆穿。'],
          ['The runner was *disqualified* because she had started too early.', '嗰位跑手偷步，俾取消資格。', ['取消咗資格', '頒咗獎', '帶去醫院'], 'started too early', 'qualified 係有資格，dis- 倒轉：冇資格。']] }] },
    tx: [
      { k: 'fact', t: '閃電唔會打同一個地方？', from: 'FACT DESK', head: 'Lightning never strikes the same place twice.', vd: 'f', pic: 'light', heads: ['The saying', 'What we found', 'What to do'], b: `
S People|V have said|O this|M for years.=大家話呢句話，已經好多年喇。
S It|V sounds|C *comforting*.|S It|V is not|C true.=聽起嚟令人安心，但唔係真嘅。

S Tall buildings|V are *struck*|M again and again.=高樓大廈一次又一次俾擊中。
M According to the US National Weather Service,|S the Empire State Building|V is hit|M about 23 times a year.=美國國家氣象局講，帝國大廈每年大約俾閃電擊中二十三次。
S Lightning|V often finds|O things|D that are tall, *pointed* and alone.=閃電成日搵上又高又尖、獨自企喺度嘅嘢。

S No place|V is|C safe|M just because it was hit yesterday.=冇地方因為尋日俾擊中過，今日就安全。
M Whenever you hear thunder,|V go|A inside.=每次聽到雷聲，就入室內。`,
        w: [['comforting', 14, ['令人安心嘅', '令人驚嘅', '十分複雜嘅'], 'It is not true', 'comfort 係安慰。可惜聽嚟安心，但唔係真嘅。'], ['struck', 13, ['俾擊中', '俾賣咗', '俾拆咗'], 'is hit', '下一句換咗一個字講同一件事：is hit。'], ['pointed', 14, ['尖嘅', '圓嘅', '矮細嘅'], 'tall', 'point 係尖端：又高又尖。']],
        q: [['「閃電唔會打同一個地方兩次」係真嘅嗎？', '假嘅', '真嘅', '冇人知', 1], ['閃電最常打中乜嘢？', '又高又尖嘅嘢', '低窪嘅地方', '尋日冇中過嘅地方', 4], ['聽到雷聲應該點樣？', '行入室內', '站到大樹下', '留喺原地', 6]] },
      { k: 'im', t: '媽媽轉發嘅消息', from: 'Mum', on: 'online', vo: 'mf', b: `
A>- URGENT!|S Cold water after a meal|V causes|O heart attacks!=緊急！飯後飲凍水會引起心臟病！
A>V *Forward*|O this|A to ten people.=將呢個轉發俾十個人。
B>- Mum,|S who|V wrote|O this?=媽，呢個係邊個寫嘅？
A>- A doctor.|S It|V says so|A at the top.=醫生。最上面係咁樣寫嘅。
B>- Which doctor?|- Which hospital?=邊個醫生？邊間醫院？
A>S It|V doesn't say.=冇寫。
B>S I|V searched for|O it.|S The same message|V has been *going around*|M for years.=我搜尋過咗。同一個訊息已經流傳咗好多年。
B>S There|V is|O no evidence.|S Health sites|V call|O it|C a *hoax*.=冇證據。健康網站都話係假消息。
A>- Oh.|S I|V have drunk|O nothing but hot tea|M all week.=噢。我成個星期只飲熱茶。
B>- Tea is fine, Mum.|V Just don't forward|O it.=飲茶冇問題，媽。只係唔好轉發。
A>- Too late.|S Your uncle|V has printed|O it|- and|V put|O it|A on his fridge.=太遲喇。你舅父已經印出嚟，貼喺雪櫃上。`,
        w: [['Forward', 35, ['轉發', '向前走', '刪除'], 'to ten people', 'forward 平時係「向前」。呢度當動詞：將訊息再送出去。'], ['going around', 25, ['周圍流傳', '不停轉圈', '已經停止'], 'The same message|for years', '一個傳一個，傳咗好多年。'], ['hoax', 20, ['呃人嘅假消息', '重要嘅發現', '藥嘅名稱'], 'no evidence', '冇證據，仲要周圍傳：假消息。']],
        q: [['呢個消息可信嗎？', '唔可以信，冇證據', '可信，醫生寫嘅', '可信，有醫院名', 7], ['細路點樣查證？', '上網搜尋嗰個訊息', '打電話問醫生', '自己飲凍水試吓', 6], ['舅父做咗乜嘢？', '印出嚟貼喺雪櫃', '鬧咗媽媽一頓', '刪咗訊息', 10]] },
      { k: 'news', t: '會長意粉嘅樹', head: 'The Day Spaghetti Grew on Trees', pic: 'tree bowl', b: `
M On 1 April 1957,|S the BBC|V showed|O a three-minute film|M on a serious news programme.=1957 年 4 月 1 日，BBC 喺一個嚴肅嘅時事節目入面，播出一段三分鐘嘅影片。
S A family in Switzerland|V was *picking*|O long strings of spaghetti|A from the trees.=一個瑞士家庭正由樹上摘下一條條長長嘅意粉。
S The harvest,|V said|S the voice,|V was|C large|M after a mild winter.=旁白講，因為冬天唔太凍，今年大豐收。

M In those days,|S spaghetti|V was not|C common|A in Britain;|S most people|V knew|O it|A only from a tin.=嗰個年代，意粉喺英國唔常見，大部分人只見過罐頭嘅。
S The voice|V belonged|A to Richard Dimbleby,|D a broadcaster everybody trusted.=旁白係 Richard Dimbleby，一位人人信任嘅廣播員。

S Hundreds of people|V phoned.=數以百計嘅人打電話嚟。
S Some|V *questioned*|O the story;|S others|V asked|O how to grow a spaghetti tree.=有啲人質疑呢件事，有啲人問點樣種意粉樹。
S The answer|V was|C to put some spaghetti in a tin of tomato sauce and *hope for the best*.=回覆係：將意粉放入一罐茄汁，跟住祈求好運。`,
        w: [['picking', 8, ['採摘', '揀顏色', '煮熟'], 'from the trees', 'pick 可以係「揀」，由樹上攞落嚟就係「摘」。'], ['questioned', 35, ['質疑', '答', '相信'], 'others asked how to grow', 'question 由「問題」變成動作：對故事提出疑問。'], ['hope for the best', 17, ['祈求好運', '變成第一名', '即刻放棄'], 'in a tin of tomato sauce', '罐頭茄汁種唔出樹，只可以靠運氣。']],
        q: [['呢條影片其實係乜嘢？', '愚人節玩笑', '煮食節目', '瑞士旅遊廣告', 0], ['點解好多人相信？', '旁白係可信嘅人', '真係見過意粉樹', '報紙都咁樣講', 4], ['有啲觀眾打嚟問乜嘢？', '點樣種意粉樹', '點樣煮意粉', '點樣去瑞士', 6]] },
      { k: 'feat', t: '花園入面嘅仙女', from: 'STORIES THAT FOOLED US', head: 'Fairies at the Bottom of the Garden', sub: 'Two girls, one camera, and sixty-six years of silence.', by: 'Ida Marsh', pic: 'fairy', pull: 'It was just Elsie and I having a bit of fun.', b: `
M In 1917,|S two cousins in an English village|V borrowed|O a camera.=1917 年，英國一條村嘅兩個表姊妹借咗一部相機。
S Elsie|V was|C sixteen;|S Frances|V was|C nine.=Elsie 十六歲，Frances 九歲。
S They|V came back|M with a photo of Frances and four dancing fairies.=佢哋返嚟時，帶住一張 Frances 同四個跳舞細仙女嘅照片。
S Elsie's father|V knew|O that she could draw,|- and|V did not believe|O a word of it.=Elsie 嘅爸爸知佢會畫畫，一個字都唔相信。

S Arthur Conan Doyle, the *creator* of Sherlock Holmes,|V did.=福爾摩斯嘅作者柯南道爾，就相信咗。
M In 1920|S he|V put|O the pictures|A in a magazine,|- and|S they|V became|C famous.=1920 年佢將照片登喺雜誌上，照片從此出名。

M In 1983,|S the cousins, now old women,|V finally *owned up*.=1983 年，兩姊妹已經係老婆婆，終於承認咗。
S The fairies|V were|C paper *cut-outs*,|V held up|M by hatpins.=嗰啲仙女係剪紙，用帽針撐住。
S Frances|V said|O that she had never thought of it as a lie, only a bit of fun.=Frances 講，佢從來冇覺得呢個係講大話，只係玩吓。`,
        w: [['creator', 48, ['創作者', '讀者', '敵人'], 'of Sherlock Holmes', 'create（創作）＋ or（人）。'], ['owned up', 25, ['承認咗', '擁有咗', '嬲咗'], 'The fairies were paper', 'own 係擁有。own up：承認呢件事係自己做嘅。'], ['cut-outs', 24, ['剪出嚟嘅圖', '玩具車', '真係昆蟲'], 'paper|held up by hatpins', 'cut ＋ out：由紙上剪出嚟。']],
        q: [['照片入面嘅仙女其實係乜嘢？', '剪紙', '真係仙女', '細路扮嘅', 7], ['邊個令照片出名？', '柯南道爾', 'Elsie 嘅爸爸', 'Frances', 5], ['佢哋幾時先承認？', '1983 年', '1917 年', '1920 年', 6]] },
      { k: 'fact', t: '過閂：養貓嘅人趕唔到車', from: 'FACT DESK', head: 'Cat owners are twice as likely to miss the bus.', vd: 'm', pic: 'catbus', heads: ['The claim', 'What we found', 'Before you share'], b: `
S The headline|V comes|A from a survey of 2,000 bus passengers.=標題嚟自一項訪問二千名巴士搭客嘅調查。
S It|V has been shared|M more than 40,000 times.=佢已經俾分享超過四萬次。

S The numbers|V are|C real,|- but|S the headline|V *leaves out*|O the most important ones.=數字係真嘅，不過標題漏咗最重要嘅幾個。
M Without a cat,|S one passenger in a thousand|V missed|O the bus;|M with a cat,|S two in a thousand|V did.=冇養貓嘅，每一千人有一個趕唔到車；養貓嘅，每一千人有兩個。
S "Twice as likely"|V sounds|C huge.|S "One more person in a thousand"|V does not.=「機會多一倍」聽嚟好驚人，「每一千人多一個」就唔會。
M With numbers this small,|S it|V could easily be|C *chance*.=數字咁細，好可能只係巧合。

S The survey|V never *claimed*|O that cats cause anything.=調查從來冇話係貓造成嘅。
V Always ask:|- twice as many as what?=一定要問：比乜嘢多一倍？`,
        w: [['leaves out', 25, ['漏咗', '留喺門外', '加入去'], 'The numbers are real, but', 'but 轉彎：有啲嘢冇放入標題。'], ['chance', 8, ['巧合', '機會', '比賽'], 'numbers this small', 'chance 平時係機會。呢度講數字太細，可能係碰巧。'], ['claimed', 20, ['聲稱', '唔記得', '買下'], 'that cats cause anything', 'claim 係「話係咁樣」，未必有證據。']],
        q: [['標題有乜嘢問題？', '漏咗最重要嘅數字', '數字係假嘅', '冇做過調查', 2], ['養貓嘅人，每千人有幾多個趕唔到？', '兩個', '二十個', '四萬個', 3], ['調查有冇講係貓造成嘅？', '冇講過', '有，寫得好清楚', '話係狗造成嘅', 6]] }
    ],
    fm: { t: '真同信嘅一家', tip: ['屋企都有人唱反調', '有啲成員專門唱反調：untrue、disprove、unreliable。先睇句子要「係」定係「唔係」。'], s: [
      [[['true', 'a', '真嘅'], ['truth', 'n', '真相'], ['truly', 'd', '真正地'], ['untrue', 'a', '唔真實嘅']], 'Please tell me the ___.', '請話俾我知真相。', 1, 'the 後面要一樣嘢，用名詞。'],
      [[['doubt', 'v', '懷疑'], ['doubtful', 'a', '好有疑問嘅'], ['doubter', 'n', '懷疑嘅人'], ['undoubtedly', 'd', '毫無疑問']], 'It is ___ that the letter is real; the paper is too new.', '嗰封信係咪真嘅，好有疑問，因為紙太新。', 1, 'It is 後面講樣；紙太新，所以有疑問。'],
      [[['prove', 'v', '證明'], ['proof', 'n', '證據'], ['proven', 'a', '已經證實嘅'], ['disprove', 'v', '證明係錯嘅']], 'One old map was enough to ___ his story: the road did not exist then.', '一張舊地圖就足以推翻佢嘅講法：當時根本冇嗰條路。', 3, '路唔存在，故事就係錯嘅：disprove。'],
      [[['believe', 'v', '相信'], ['belief', 'n', '信念'], ['believable', 'a', '可信嘅'], ['believer', 'n', '相信嘅人']], 'His excuse was not ___: nobody loses three phones in a day.', '佢嘅藉口唔可以信：冇人一日唔見咗三部電話。', 2, 'was not 後面講樣，用形容詞。'],
      [[['originate', 'v', '起源'], ['origin', 'n', '來源'], ['original', 'a', '原本嘅'], ['originally', 'd', '原本']], 'The photo was ___ taken in 1998, not last week.', '嗰張照片原本係 1998 年拍嘅，唔係上星期。', 3, 'was taken 已經完整，中間加副詞。'],
      [[['rely', 'v', '靠'], ['reliability', 'n', '可靠程度'], ['reliable', 'a', '可靠嘅'], ['unreliable', 'a', '唔可以靠嘅']], 'This site is ___: half of its stories are wrong.', '呢個網站唔可以靠：一半嘅報道係錯嘅。', 3, '一半係錯嘅，所以要「唔可以靠」：加 un-。']] },
    fo: { t: '一張大魚照片', head: 'The Photo of the Giant Fish', from: 'HARBOUR NEWS', pic: 'fish photo', tip: ['小心 claim 同 should', 'claims 係「聲稱」：有人咁樣講，未必係真嘅。should、funniest 係作者自己嘅意見。'], b: `
The photo was posted on 2 June at 9.15 p.m.=嗰張照片喺六月二日夜晚九時十五分上載。
It is the funniest fake I have ever seen.=嗰個係我見過最好笑嘅假照片。
The same fish appears in an advert from 2015.=同一條魚喺 2015 年嘅一個廣告出現過。

A fisherman claims that he saw it jump.=一個漁夫聲稱見到佢跳起嚟。
According to his wife, he was at home that night.=佢太太講，佢嗰晚喺屋企。
People should think before they click.=大家撳下去之前，應該先諗一諗。`,
      s: [[0, 'on 2 June at 9.15 p.m.', '網站有時間記錄，查得到。'], [1, 'the funniest', '「最好笑」係作者嘅感覺。'], [0, 'an advert from 2015', '搵出嗰個廣告，一對就知。'], [2, 'claims that', 'claim 係聲稱：漁夫講嘅，未必係真嘅。'], [2, 'According to', '今次係太太講嘅，作者都只係轉述。'], [1, 'should', 'should 係「應該」：作者嘅意見。']] },
    ag: { t: '先讀完，再分享', head: 'Read It Before You Share It', from: 'MEDIA CLASS', pic: 'phone lens', tip: ['主張唔一定放第一句', '有時作者先講理由，再用 So 帶出主張。見到 So we should，就係佢。'], b: `
Many headlines are written to make us angry.=好多標題係為咗令我哋嬲而寫嘅。
Last month a "free train" story was shared 9,000 times, and it was about toys.=上個月，一則「免費火車」嘅報道俾分享九千次，原來講嘅係玩具。
So we should read the whole story before we share it.=所以，分享之前應該先讀完全文。

Critics say that nobody has the time.=有人批評講，冇人有呢個時間。
Yet reading one page takes only two minutes.=但係，讀一頁只需要兩分鐘。
Reading first also stops us from looking foolish.=先讀完，都唔會令自己出醜。`,
      s: [[1, 'to make us angry', '先講原因：標題想你嬲，唔係想你明白。'], [2, '9,000 times', '一件真係事、一個數字，用嚟證明。'], [0, 'So we should', 'So 帶出結論，should 講出主張。'], [3, 'Critics say', 'critics 係批評嘅人：反方出場。'], [4, 'Yet', 'Yet 等於 But：回應反方。'], [1, 'also', 'also：再加一個理由。']] },
    wd: [
      { n: '假嘅有好多種', w: ['rumour|S|謠言|The rumour spread in an hour.|謠言喺一個鐘內傳開。', 'hoax|S|騙局|The bomb call was a hoax.|嗰個炸彈電話係惡作劇。', 'myth|S|誤傳嘅講法|It is a myth that bats are blind.|蝙蝠係盲嘅，呢個係誤傳。', 'fake|C|假嘅|The painting is fake.|嗰幅畫係假嘅。', 'false|C|錯誤嘅|He gave a false name.|佢用咗假名。', 'misleading|C|誤導嘅|The headline is misleading.|標題誤導人。', 'propaganda|O|政治宣傳|The film was full of propaganda.|嗰套電影充滿政治宣傳。', 'conspiracy|O|陰謀|He sees a conspiracy everywhere.|佢周圍都見到陰謀。'] },
      { n: '查證嘅動作', w: ['verify|V|核實|Please verify your email address.|請核實你嘅電郵地址。', 'investigate|V|調查|The police investigate every fire.|警方調查每一場火警。', 'trace|V|追查|We traced the photo to a website.|我哋追查到照片嚟自一個網站。', 'identify|V|認出|Can you identify this bird?|你認得出呢隻雀嗎？', 'analyse|V|分析|The team analysed the data.|團隊分析咗嗰啲數據。', 'expose|V|揭露|A reporter exposed the lie.|一名記者揭露咗謊言。', 'examine|V|仔細檢查|She examined the coin with a lens.|佢用放大鏡仔細檢查硬幣。', 'investigation|S|調查工作|The investigation took a year.|調查用咗一年。'] },
      { n: '證據可靠嗎', w: ['context|M|上下文|The words were taken out of context.|嗰句話俾斷章取義。', 'coincidence|S|巧合|What a coincidence!|真巧！', 'statistic|O|統計數字|He quoted one statistic.|佢引用咗一個統計數字。', 'caption|S|圖片說明|The caption gives the wrong date.|圖片說明嘅日期係錯嘅。', 'credible|C|可信嘅|Is the witness credible?|嗰位證人可信嗎？', 'sceptical|C|抱懷疑態度|Be sceptical of free offers.|對免費優惠要抱懷疑態度。', 'consistent|C|前後一致嘅|His story is not consistent.|佢嘅講法前後唔一致。', 'relevant|C|有關嘅|Is that relevant to the case?|嗰件事同案件有關嗎？'] },
      { n: '消息點樣傳開', w: ['viral|C|瘋傳嘅|The clip went viral overnight.|影片一夜之間瘋傳。', 'spread|V|散播|Do not spread lies.|唔好散播謊言。', 'headline|O|標題|She only read the headline.|佢淨係睇咗標題。', 'clickbait|C|呃點擊嘅標題|That title is pure clickbait.|嗰個標題純粹呃人點擊。', 'gullible|C|容易受呃嘅|I was young and gullible.|我當時後生，容易受呃。', 'widely|M|廣泛地|The story was widely shared.|嗰個故事俾廣泛分享。', 'suspicious|C|可疑嘅|The link looks suspicious.|嗰個連結好可疑。', 'mislead|V|誤導|Numbers can mislead us.|數字可以誤導我哋。'] }
    ]
  });
})(window.ENG_ROUTE);
/* ENG Studio 第十一程教材（續）：第 63、64 站。格式見上面第 61 站前嘅註解 */
(R => {
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.family[n] = m.fm; R.facts[n] = m.fo; R.args[n] = m.ag; };

  /* ═════ 第 63 站 辯論 ═════ */
  S(63, {
    st: { n: '辯論', can: '讀得明正反兩面：邊個主張乜嘢、用乜嘢理由、喺邊一句讓步、邊一句反擊。', st: [67], art: 's63',
      more: ['決定、同意、批評，三家字嘅分工', '校服好唔好？先分事實同睇法', '望住一篇文章砌出論點圖'] },
    tr: { n: '成套比喻', idea: '英文講「爭論」，會成套借打仗同建築嘅字：attack、defend、shaky。講「時間」，成套借錢嘅字：spend、save、waste。認出係邊一套，成串字都會估。',
      ex: ['Her whole argument *collapsed* when he asked for one example.', '將論點當作一座屋：撐唔住，冧咗。', 'when he asked for one example'],
      l: [
        { n: '爭論係打仗，亦係一座屋', s: [
          ['He *shot down* my idea before I had finished the sentence.', '我仲未講完，佢就否定咗我嘅諗法。', ['一口否定', '攞槍指住', '大聲讚好'], 'before I had finished the sentence', '打仗嘅字：好似將飛機打落嚟。'],
          ['She *defended* her plan against every question.', '面對每一個問題，佢都為自己嘅計劃辯護。', ['為…辯護', '放棄咗', '抄下咗'], 'against every question', '打仗嘅字：守住自己嘅城。'],
          ['Your theory is built on *shaky* ground: one small survey of ten people.', '你嘅理論根基唔穩：只靠訪問十個人嘅細調查。', ['唔穩固嘅', '十分堅固嘅', '長滿草嘅'], 'one small survey of ten people', '建築嘅字：地基會搖，屋就危險。'],
          ['New evidence *undermined* his story, and people stopped believing him.', '新證據動搖咗佢嘅講法，大家唔再相信佢。', ['動搖咗', '支持咗', '印出咗'], 'people stopped believing him', '建築嘅字：喺地基下面掘洞。'],
          ['That excuse does not *hold water*: the shop was closed that day.', '嗰個藉口站唔住腳：嗰日舖頭根本冇開。', ['站得住腳', '裝滿清水', '賣得出去'], 'the shop was closed that day', '一個唔漏水嘅桶，先係好道理。'],
          ['His speech was *full of holes*; every fact was wrong.', '佢嘅演講漏洞百出，每個事實都係錯嘅。', ['漏洞百出嘅', '十分感人嘅', '非常短嘅'], 'every fact was wrong', '都係漏水嘅桶：周圍都係洞。']] },
        { n: '時間係錢，諗法係食物', s: [
          ['That one mistake *cost* me three hours.', '嗰一個錯誤，用咗我三個鐘。', ['令…損失', '送俾', '教明'], 'mistake|three hours', '錢嘅字：時間都可以「使咗」。'],
          ['We are *running out of* time, so please be quick.', '我哋快冇時間咗，請快少少。', ['就快用完', '跑步離開', '儲起嚟'], 'please be quick', '錢嘅字：銀包快空咗。'],
          ['I have *invested* ten years in this garden, and now it is beautiful.', '我喺呢個花園投入咗十年，而家佢好靚。', ['投入咗', '賣咗', '浪費咗'], 'now it is beautiful', '錢嘅字：投資時間，後來有回報。'],
          ['It was a long report, and I needed a week to *digest* it.', '嗰份報告好長，我用咗一星期先消化。', ['慢慢理解', '食下去', '撕掉'], 'a long report', '食物嘅字：諗法都要慢慢消化。'],
          ['His plan was *half-baked*: he had not even asked about the price.', '佢嘅計劃未諗清楚，連價錢都冇問。', ['未諗清楚嘅', '非常美味嘅', '減咗一半嘅'], 'had not even asked about the price', '食物嘅字：只焗咗一半，未熟。'],
          ['Her talk gave us plenty of *food for thought*; we discussed it all evening.', '佢嘅講座好值得思考，我哋討論咗成晚。', ['值得思考嘅事', '好食嘅晚餐', '煮食嘅方法'], 'we discussed it all evening', '食物嘅字：俾腦袋食嘅嘢。']] }] },
    tx: [
      { k: 'duo', t: '星期日唔准揸車？', from: 'THE BIG QUESTION', head: 'Should the town ban cars on Sundays?', who: ['Priya Nair, doctor', 'Ron Decker, shop owner'], fa: ['f1', 'boss'], vt: ['YES', 'NO'], b: `
S Our air|V is|C too dirty for children to play outside.=我哋嘅空氣太污糟，細路唔可以喺出面玩。
M On the one Sunday we tried it,|S visits to my clinic for breathing problems|V *halved*.=試行嘅嗰個星期日，因為呼吸問題嚟診所嘅人少咗一半。
- True,|S some people|V would have to change|O their plans.=冇錯，有啲人要更改計劃。
- But|S one quiet day|V is|C a small price|N to pay for clean *lungs*.=但係用靜嘅一日換取乾淨嘅肺，代價好細。

S Nobody|V is|C against clean air.=冇人反對清新嘅空氣。
- However,|S Sunday|V is|C the day|D when I earn a third of my money.=不過，星期日係我賺取三分之一收入嘅日子。
M On that quiet Sunday,|S I|V sold|O nothing but two umbrellas.=喺嗰個靜嘅星期日，我只賣出兩把遮。
V Give|O us|O buses|D that actually come,|- and|S people|V will leave|O their cars|A at home|M *by themselves*.=俾我哋真係會嚟嘅巴士，大家自然會將車留喺屋企。`,
        w: [['halved', 35, ['少咗一半', '多咗一倍', '完全唔變'], 'we tried it|clean', 'half（一半）變成動作：減到一半。'], ['lungs', 5, ['肺', '雙腳', '耳仔'], 'breathing problems', '呼吸有問題，同身體邊度有關？'], ['by themselves', 7, ['自動地', '孤獨地', '喺佢哋隔籬'], 'Give us buses that actually come', '唔使禁止，佢哋自己會做。']],
        q: [['醫生點解支持？', '空氣會變好', '街上更加熱鬧', '可以多賺錢', 0], ['試行嗰日，店主賣咗乜嘢？', '兩把遮', '好多遮', '乜嘢都冇', 6], ['店主覺得應該先做乜嘢？', '改善巴士服務', '禁止揸車', '閂咗舖頭', 7]] },
      { k: 'letter', t: '讀者來信：圖書館', from: 'Walter Finn, aged 84', sub: 'Save the library', pic: 'book building', b: `
- Dear Editor,=編輯先生／女士：
S Mr Cole|V says|O that nobody uses the library any more.=Cole 先生話，冇人再用圖書館喇。
S I|V *beg to differ*.=恕我唔同意。

M Last Tuesday|S I|V counted|O sixty-one people|A there.=上星期二，我數過嗰度有六十一人。
S Some|V were reading,|S some|V were looking|A for work,|- and|S some|V were simply keeping|C warm.=有啲人睇書，有啲人搵工作，有啲人只係取暖。
- Admittedly,|S it|V costs|O the town|O money.=無可否認，佢要花鎮上嘅錢。
- So|V do|S street lights,|- yet|S nobody|V asks|O them|N to *make a profit*.=街燈都一樣，但冇人要求街燈賺錢。

M No matter how you look at it,|S a town that closes its library|V becomes|C *poorer*, not richer.=無論點樣睇，閂咗圖書館嘅鎮只會更加貧乏，唔會更加富有。
M Before he decides,|S Mr Cole|V should visit|O it|M once.=作決定之前，Cole 先生應該去睇一次。
S I|V will save|O him|O a chair.=我會俾佢留一張櫈。`,
        w: [['beg to differ', 46, ['唔同意', '求你原諒', '非常感激'], 'I counted sixty-one people', '好有禮貌嘅反對：beg（請求）＋ differ（唔同）。'], ['make a profit', 26, ['賺錢', '發出光', '熄咗'], 'costs the town money', '前面講使錢，呢度講相反嘅事：賺錢。'], ['poorer', 15, ['更加貧乏', '更加熱鬧', '更加靜'], 'not richer', 'not richer：唔係更加富有，係更加貧乏。']],
        q: [['寫信嘅人想點樣？', '保留圖書館', '閂咗圖書館', '多裝街燈', 7], ['佢點樣證明有人用圖書館？', '親自去數過人數', '睇過報紙', '問過 Cole 先生', 3], ['佢點解提到街燈？', '街燈都唔賺錢', '街燈全壞咗', '圖書館太暗', 6]] },
      { k: 'talk', t: '做家務要唔要俾錢？', av: 'f1', pic: 'money home', vo: 'fm', b: `
A>S I|V pay|O my kids|N to wash the car.|S They|V learn|O that work has value.=我俾錢叫細路洗車。佢哋會明白，工作係有價值嘅。
B>- Fair enough.|- But|O what|V happens|M when you run out of coins?=都有道理。但係硬幣用完咗點算？
A>S They|V stop,|- I suppose.=我想，佢哋會停手。
B>- Exactly.|S They|V have learned|O that help is for sale.=冇錯。佢哋學識嘅係：幫手可以賣錢。
A>S That|V is|C a bit *harsh*.|S It|V taught|O mine|N to save.=你講得有啲苛刻。呢件事教會我嘅細路儲錢。
B>S I|V *take your point*.|- Still,|S nobody|V pays|O me|N to cook dinner.=你講得有道理。不過，冇人俾錢俾我煮晚飯。
A>- Maybe|S they|V should.=可能佢哋應該俾。
B>- Now|S you|V are talking!=咁先似話！
A>- So|V do|S we|V agree?=咁我哋意見一致喇？
B>- *On one condition*.|S My kids|V wash|O your car|- and|V keep|O the money.=有一個條件：我嘅細路嚟洗你嘅車，錢歸佢哋。`,
        w: [['harsh', 29, ['苛刻嘅', '準確嘅', '好笑嘅'], 'It taught mine to save', '佢即刻反駁，因為覺得對方講得太重。'], ['take your point', 39, ['明白你嘅道理', '攞走你嘅分數', '完全反對你'], 'Still', '先俾一步，再用 Still（不過）轉彎。'], ['On one condition', 7, ['有一個條件', '開住冷氣', '身體好好'], 'My kids wash your car', '後面即刻講出條件係乜嘢。']],
        q: [['A 點解俾錢俾細路？', '想佢哋知工作有價值', '自己唔想洗車', '細路要求加錢', 0], ['B 擔心乜嘢？', '細路只為錢先幫手', '車洗唔乾淨', '硬幣太重', 3], ['最後 B 嘅條件係乜嘢？', '自己嘅細路都嚟賺錢', '洗車唔收錢', '以後唔准俾錢', 9]] },
      { k: 'op', t: '俾細路悶一下', from: 'WEEKEND PAGES', who: 'Lena Ortiz', head: 'Let Them Be Bored', pic: 'kid box', b: `
M On Saturday|S my son|V said|O the two words every parent fears:|- "I'm bored."=星期六，仔講出每個家長都驚嘅話：「我好悶。」
S I|V did|O nothing.=我乜嘢都冇做。
S It|V was|C the best decision of the week.=嗰個係我成個星期最好嘅決定。

S We|V fill|O every hour|M with classes, screens and trips.=我哋用課堂、屏幕同旅行塞滿每一個鐘。
- But|S boredom|V is not|C a hole|D that parents must *plug*.=但係，沉悶並唔係家長一定要堵住嘅洞。
S It|V is|C *soil*.|S Things|V grow|A in it.=佢係泥土，會長出嘢嚟。

- Of course,|S some children|V need|O company,|- and|S not every home|V has|O a garden.=梗係，有啲細路需要陪伴，都唔係每個屋企都有花園。
- Even so,|S a cardboard box and two hours|V are|C *within reach* of most of us.=就算咁樣，一個紙箱加兩個鐘，大部分人都做得到。
M By dinner,|S mine|V had built|O a ship,|V lost|O a war|- and|V forgotten|O that I existed.=到咗晚飯時間，佢已經造咗一艘船、打輸咗一場仗，連我嘅存在都唔記得咗。`,
        w: [['plug', 35, ['堵住', '插上電', '掘開'], 'a hole', 'plug 平時係插頭。對住一個洞，就係塞住佢。'], ['soil', 28, ['泥土', '石油', '玩具'], 'Things grow in it', '比喻：沉悶好似泥土，可以長出創意。'], ['within reach', 7, ['做得到', '伸出手', '非常遙遠'], 'of most of us', '伸手碰得到：大部分人都辦得到。']],
        q: [['作者主要想講乜嘢？', '俾細路有空閒時間', '多報興趣班', '多買玩具', 4], ['作者喺邊度俾咗一步？', '有啲細路需要陪伴', '佢買咗一個花園', '仔講好悶', 6], ['晚飯時，仔點樣？', '玩得好投入', '都係好悶', '嬲媽媽', 8]] },
      { k: 'duo', t: '過閂：動物園，開定係閂？', from: 'DEBATE PAGE', head: 'Is it time to close our zoos?', who: ['Ivy Stone, wildlife writer', 'Dr Omar Reyes, zoo vet'], fa: ['f2', 'doc'], vt: ['YES', 'NO'], b: `
S A lion|V walks|O thirty steps,|V turns|- and|V walks|O them|M again.=一頭獅子走三十步，轉身，再走三十步。
S That|V is not|C education.|S It|V is|C a life *sentence*.=嗰啲唔係教育，嗰個係終身監禁。
S Supporters|V claim|O that children learn from zoos.=支持者聲稱，細路可以由動物園學到嘢。
- Yet|S no fence, however wide,|V is|C as big as the *wild*.=但係，無論圍欄多闊，都唔同野外咁大。

S I|V do not deny|O that bad zoos exist.|V Close|O them|M tomorrow.=我唔否認有差勁嘅動物園。聽日就將佢哋閂咗啦。
- But|S six of the frogs in my care|V belong|A to a kind|D that no longer lives anywhere else.=但係我照顧嘅青蛙之中，有六隻屬於別處已經冇嘅品種。
M If our gates shut,|S their story|V *ends*,|- too.=如果我哋閂門，佢哋嘅故事都就完結。
S The question|V is not|C whether we keep zoos,|- but|C what we keep them for.=問題唔係要唔要保留動物園，而係為咗乜嘢而保留。`,
        w: [['sentence', 8, ['刑期', '一個句子', '一堂課'], 'a life', 'sentence 平時係句子。a life sentence：坐牢坐一世。'], ['wild', 8, ['野外', '瘋狂', '籠子'], 'no fence, however wide', '冇圍欄嘅地方：動物本來嘅屋企。'], ['ends', 30, ['完結', '開始', '出版'], 'no longer lives anywhere else', '別處已經冇喇。呢度都閂門，故事就……將字代返去。']],
        q: [['作家點解反對動物園？', '動物好似坐牢一樣', '門票太貴', '動物太嘈', 1], ['獸醫點樣睇差勁嘅動物園？', '應該閂咗', '根本唔存在', '都要保留', 4], ['獸醫嘅青蛙有乜嘢特別？', '別處已經冇喇', '會唱歌', '非常巨大', 5]] }
    ],
    fm: { t: '贊成同反對嘅一家', tip: ['-able 前面加 un-，意思倒轉', 'reasonable 合理，unreasonable 唔合理。人、事、樣，睇空格前後就知要邊一個。'], s: [
      [[['decide', 'v', '決定'], ['decision', 'n', '一個決定'], ['decisive', 'a', '果斷嘅'], ['undecided', 'a', '未決定嘅']], 'Half of the voters are still ___.', '一半選民仲未決定。', 3, 'still 係「仍然」：仍然未決定。'],
      [[['argue', 'v', '爭論'], ['argument', 'n', '論點'], ['arguable', 'a', '有得爭論嘅'], ['arguably', 'd', '可以話係']], 'It is ___ the best film of the year, though some would disagree.', '佢可以話係今年最好嘅電影，雖然有人唔同意。', 3, '成句已經完整，加副詞講「可以咁樣講」。'],
      [[['agree', 'v', '同意'], ['agreement', 'n', '協議'], ['agreeable', 'a', '令人愉快嘅'], ['disagree', 'v', '唔同意']], 'The two sides finally reached an ___.', '雙方終於達成協議。', 1, 'an 後面要一樣嘢：一份協議。'],
      [[['criticise', 'v', '批評'], ['criticism', 'n', '批評嘅話'], ['critic', 'n', '評論家'], ['critical', 'a', '愛批評嘅']], 'A film ___ gave it only one star.', '一位影評人只俾佢一顆星。', 2, '會俾星嘅係人：critic 係評論家。'],
      [[['reason', 'n', '理由'], ['reasonable', 'a', '合理嘅'], ['reasonably', 'd', '合理地'], ['unreasonable', 'a', '唔合理嘅']], 'Asking him to work all night is completely ___.', '要佢成晚工作，完全唔合理。', 3, '成晚工作，梗係「唔合理」：加 un-。'],
      [[['strong', 'a', '強嘅'], ['strength', 'n', '力量'], ['strengthen', 'v', '加強'], ['strongly', 'd', '強烈地']], 'One more example would ___ your argument.', '多一個例子，會加強你嘅論點。', 2, 'would 後面要動詞：strength ＋ en。']] },
    fo: { t: '校服，要定唔要？', head: 'Uniforms: Yes or No?', from: 'SCHOOL PAPER', pic: 'shirt question', tip: ['好多人相信，唔等於事實', 'Many students believe 係人哋嘅諗法。作者講嘅係「有人咁樣想」，唔係「呢個係真嘅」。'], b: `
Our school has had a uniform since 1962.=我哋學校自 1962 年起就有校服。
It is the ugliest shade of brown in the world.=嗰個係世上最肉酸嘅啡色。
A full set costs forty-five dollars at the school shop.=喺學校商店，一成套要四十五元。

Mr Grant says that uniforms save families money.=Grant 先生話，校服幫家庭慳錢。
Many students believe that they would sleep longer without one.=好多學生相信，冇校服就可以多瞓一會。
Choosing your own clothes is far more important than looking neat.=自己揀衫，比整齊重要得多。`,
      s: [[0, 'since 1962', '有年份，翻查校史就知。'], [1, 'the ugliest', '好唔好睇係個人口味。'], [0, 'forty-five dollars', '到商店一睇，就知價錢。'], [2, 'Mr Grant says', '呢個係 Grant 先生嘅講法。'], [2, 'Many students believe', '學生相信，唔等於真係會咁樣。'], [1, 'far more important', '重唔重要，係作者自己嘅意見。']] },
    ag: { t: '圖書館星期日要開', head: 'Open the Library on Sundays', from: 'TOWN VOICES', pic: 'book sun', tip: ['It is true that 係讓步', '先承認對方有道理，however 之後先係真正想講嘅。讓步嘅嗰句，係反方嘅份工。'], b: `
The library should open on Sundays.=圖書館星期日應該開門。
Most people work or study from Monday to Saturday.=大部分人星期一至六都要返工返學。
A survey in May found that 70% would come on a Sunday.=五月嘅一項調查發現，七成人星期日會嚟。

It is true that the staff need a day off.=冇錯，職員需要一日休息。
However, they could rest on Monday, the quietest day.=不過，佢哋可以喺最清靜嘅星期一休息。
Students, too, need a place to study before exams.=學生考試之前，都需要地方溫習。`,
      s: [[0, 'should', 'should：作者想你同意嘅事。'], [1, 'Most people work', '講出原因：其他日子冇空。'], [2, 'A survey', '有調查、有數字：呢個係證據。'], [3, 'It is true that', '讓步：承認反方有道理。'], [4, 'However', 'However 一轉彎，就係回應。'], [1, 'too', 'too 係「都」：再加一個理由。']] },
    wd: [
      { n: '辯論嘅人同事', w: ['opponent|S|對手|My opponent did not reply.|我嘅對手冇回應。', 'perspective|O|角度|Try to see it from her perspective.|試吓由佢嘅角度去睇。', 'discussion|S|討論|The discussion went on for hours.|討論進行咗幾個鐘。', 'criticism|O|批評|He cannot take criticism.|佢頂唔順批評。', 'conflict|S|衝突|The conflict lasted ten years.|嗰場衝突持續咗十年。', 'objection|O|反對意見|Are there any objections?|有冇反對意見？', 'consensus|O|共識|We finally reached a consensus.|我哋終於達成共識。', 'motion|S|議題|The motion was passed by one vote.|議題以一票之差通過。'] },
      { n: '講道理嘅動作', w: ['acknowledge|V|承認|He acknowledged his mistake.|佢承認咗自己嘅錯誤。', 'justify|V|說明理由|How can you justify the price?|呢個價錢你點樣解釋？', 'contradict|V|互相矛盾|The two reports contradict each other.|嗰兩份報告互相矛盾。', 'concede|V|無奈承認|She conceded that he was right.|佢無奈承認佢係啱嘅。', 'illustrate|V|舉例說明|Can you illustrate your point?|你可以舉例說明嗎？', 'interrupt|V|打斷|Please do not interrupt me.|請唔好打斷我。', 'convince|V|說服|You have convinced me.|你話服咗我。', 'assert|V|堅稱|He asserted that he was innocent.|佢堅稱自己無辜。'] },
      { n: '好道理，壞道理', w: ['positive|C|正面嘅|The answer was positive.|答覆係正面嘅。', 'negative|C|負面嘅|He is always so negative.|佢成日咁負面。', 'essential|C|必要嘅|Sleep is essential for learning.|睡眠對學習係必要嘅。', 'reasonable|C|合理嘅|That is a reasonable request.|嗰個係合理嘅要求。', 'controversial|C|有爭議嘅|The new law is controversial.|新法例好有爭議。', 'flawed|C|有漏洞嘅|The whole plan is flawed.|成個計劃都有漏洞。', 'extreme|C|極端嘅|His views are extreme.|佢嘅睇法好極端。', 'irrelevant|C|無關嘅|Your age is irrelevant.|你嘅年紀唔係重點。'] },
      { n: '轉彎同收結', w: ['on the contrary|M|恰恰相反|On the contrary, I love it.|恰恰相反，我好鍾意。', 'after all|M|畢竟|After all, he is only six.|畢竟佢得六歲。', 'in theory|M|理論上|In theory, it is simple.|理論上好簡單。', 'in practice|M|實際上|In practice, nobody does it.|實際上冇人咁樣做。', 'provided that|M|只要|You can go, provided that you call.|只要你打電話返嚟，就可以去。', 'to begin with|M|首先|To begin with, it is too expensive.|首先，佢太貴喇。', 'regardless of|M|無論|Everyone is welcome, regardless of age.|無論年紀，歡迎任何人。', 'all things considered|M|成體嚟講|All things considered, it was a good day.|成體嚟講，今日係美好嘅一日。'] }
    ]
  });

  /* ═════ 第 64 站 人物 ═════ */
  S(64, {
    st: { n: '人物', can: '讀得明小傳、專訪同訃聞：先做乜嘢、後來點樣、點解大家記得呢個人。', st: [68], art: 's64',
      more: ['創作、成就、勇氣，一家字寫一個人', '傳記入面，邊句係真、邊句係傳說', '新橋該跟邊個嘅名字？'] },
    tr: { n: '名字變字', idea: '有啲字本來係人名或者地名，後來變成普通字。拆唔開，都搵唔到字根，就睇吓佢喺句子入面係着嘅、食嘅，定係一個動作。',
      ex: ['He put cold meat between two slices of bread, like the Earl of *Sandwich*.', '嗰位伯爵嘅名號，後來變成食物嘅名字：三文治。', 'between two slices of bread'],
      l: [
        { n: '着嘅同食嘅', s: [
          ['It was cold indoors, so she buttoned up her *cardigan*.', '室內好凍，佢將開胸冷衫嘅鈕扣上。', ['開胸冷衫', '一把遮', '一雙皮鞋'], 'buttoned up', '嚟自英國軍人 Cardigan 伯爵嘅名號。'],
          ['The dancer wore a black *leotard* that fitted like a second skin.', '舞者着住黑色緊身衣，貼身得好似第二層皮膚。', ['緊身衣', '厚大衣', '高跟鞋'], 'fitted like a second skin', '嚟自法國空中飛人 Jules Léotard。'],
          ['We shared a plate of *nachos* covered in melted cheese.', '我哋分食一碟鋪滿溶芝士嘅粟米片。', ['粟米片', '蔬菜湯', '雪糕'], 'covered in melted cheese', 'Nacho 係一位墨西哥侍應領班嘅細名。'],
          ['His *denim* jacket is blue and as tough as his jeans.', '佢嘅牛仔布外套係藍色嘅，同牛仔褲一樣耐着。', ['牛仔布', '絲綢', '塑膠'], 'as tough as his jeans', 'de Nîmes：嚟自法國城市尼姆。'],
          ['He ate his *hamburger* with both hands, and sauce ran down his sleeve.', '佢用兩隻手攞住漢堡包食，醬汁流到衣袖上。', ['漢堡包', '一碗魚湯', '一粒糖'], 'with both hands|sauce', '嚟自德國城市漢堡 Hamburg。'],
          ['She pulled on her *wellingtons* and walked straight through the puddle.', '佢着上長筒水靴，直接行過水窪。', ['長筒水靴', '太陽眼鏡', '瞓衣'], 'straight through the puddle', '嚟自英國嘅威靈頓公爵。']] },
        { n: '動作、樂器同其他', s: [
          ['People *boycotted* the shop until it paid its workers fairly.', '大家杯葛嗰間舖頭，直至佢公平俾工資。', ['一齊杯葛', '日日光顧', '合力買下'], 'until it paid its workers fairly', '嚟自 Boycott 上尉：1880 年，全鎮唔理睬佢。'],
          ['I could not see her face, only her dark *silhouette* against the window.', '我睇唔到佢塊面，只見到窗前黑色嘅輪廓。', ['黑色嘅輪廓', '開心嘅笑容', '好大嘅聲'], 'could not see her face', '嚟自法國財政大臣 Silhouette。'],
          ['He blew into his *saxophone*, and the whole bar began to dance.', '佢吹起色士風，成間酒吧嘅人都跳起舞嚟。', ['色士風', '一套鼓', '一把結他'], 'blew into', '嚟自比利時樂器匠 Adolphe Sax。'],
          ['She cannot see, so she reads *braille* with her fingertips.', '佢睇唔到，所以用指尖讀凸字。', ['凸字', '報紙', '地圖'], 'with her fingertips', '嚟自失明嘅法國人 Louis Braille。'],
          ['The milk is *pasteurised*: heated for a short time to kill germs.', '牛奶經過巴氏消毒：短時間加熱，殺死細菌。', ['加熱消毒過嘅', '冰凍過嘅', '加咗糖嘅'], 'heated|to kill germs', '嚟自法國科學家 Louis Pasteur。'],
          ['The old bus runs on *diesel*, not petrol.', '嗰架舊巴士用柴油，唔使汽油。', ['柴油', '電池', '海水'], 'not petrol', '嚟自德國工程師 Rudolf Diesel。']] }] },
    tx: [
      { k: 'bio', t: '第一個衝出去嘅記者', from: 'PEOPLE WHO WENT FIRST', head: 'Nellie Bly', sub: '1864–1922 · Reporter', pic: 'bly', cells: [['1885', 'her first article'], ['1887', 'ten days in an asylum'], ['1890', 'round the world in 72 days'], ['1922', 'dies in New York']], b: `
M When a newspaper wrote that girls belonged at home,|S an angry young woman|V wrote back.=有報紙講女仔應該留喺屋企，一個嬲嘅後生女子寫信反駁。
S The editor|V liked|O her letter|M so much|M that he gave her a job.=編輯非常鍾意佢嘅信，仲請佢嚟工作。
M Having moved to New York,|S she|V *pretended*|N to be ill|- and|V was sent|A to a hospital for the mentally ill.=搬去紐約之後，佢假裝有病，俾送入精神病院。
S Her report on what she saw|V shocked|O readers|- and|V *led to*|O real changes.=佢報道所見所聞，震驚讀者，都帶嚟真正嘅改變。

M In 1889|S she|V *set off*|N to beat the hero of a novel,|D who went round the world in eighty days.=1889 年佢出發，要打敗小說入面八十日環遊世界嘅主角。
S She|V was|C back|M in seventy-two.=佢七十二日就返嚟咗。
S She|V would later run|O a factory|- and|V go on to report|O a war.=佢後來經營工廠，仲去採訪戰爭。`,
        w: [['pretended', 18, ['假裝', '驚', '拒絕'], 'Her report on what she saw', '佢係去採訪嘅，唔係真係有病。'], ['led to', 22, ['帶嚟咗', '阻止咗', '唔記得咗'], 'shocked readers', '因果箭咀：報道之後，發生改變。'], ['set off', 25, ['出發', '爆炸', '放棄'], 'went round the world', '要環遊世界，第一步係出發。']],
        q: [['佢點樣得到第一份工作？', '寫信反駁報紙', '認識老細', '環遊世界之後', 1], ['佢點解假裝有病？', '想親眼睇醫院入面', '唔想返工', '想休息', 2], ['佢環遊世界用咗幾多日？', '七十二天', '八十日', '十日', 5]] },
      { k: 'wiki', t: '一個人變成一個字', from: 'OPEN PAGES', head: 'Boycott', sub: 'How a man became a verb', pic: 'boyc', box: [['Name', 'Charles Boycott'], ['Born', '1832, England'], ['Job', 'land agent'], ['Meaning today', 'refuse to buy or deal with']], heads: ['The man', 'The autumn of 1880', 'The word'], b: `
S Charles Boycott|V was|C an English land agent|D who worked in Ireland.=Charles Boycott 係喺愛爾蘭工作嘅英國人，替人管理土地。
S He|V *collected*|O rent|M for a rich lord.=佢替一位富有嘅貴族收租。

M In 1880|S farmers there|V asked|M for lower rents.=1880 年，嗰度嘅農民要求減租。
M When some of them were going to be *evicted*,|S the whole area|V *turned its back on*|O him.=有啲農民就快俾趕走，於是成個地區嘅人都唔理睬佢。
S Workers|V left|O his fields,|- and|S shops|V refused to serve|O him.=工人離開佢嘅田，舖頭都拒絕招待佢。
S Fifty men, guarded by soldiers,|V had to come|A from far away|N to save his crops.=要由士兵保護五十個人遠道而嚟，先救得到佢嘅農作物。

M That same autumn,|S people|V began to use|O his name|M as a verb.=就喺嗰個秋天，大家開始將佢嘅名字當作動詞。
S He|V left|O Ireland|M in December.|S His name|V never did.=十二月佢離開咗愛爾蘭，佢嘅個名就留低咗。`,
        w: [['collected', 26, ['收取', '拒絕', '發明'], 'rent', '同 rent 做朋友：collect rent 就係收租。'], ['evicted', 5, ['俾趕走', '俾邀請', '俾稱讚'], 'asked for lower rents', '農民俾唔起租，會有乜嘢下場？'], ['turned its back on', 17, ['唔理睬', '轉身去睇', '幫佢按摩'], 'refused to serve him', '背對住佢：唔再理會佢。']],
        q: [['Boycott 做乜嘢工作？', '替貴族收租', '開舖鋪', '當兵', 1], ['大家點樣對佢？', '全部唔理睬佢', '打佢', '送佢禮物', 3], ['「boycott」今日係乜嘢意思？', '集體拒絕光顧', '收割農作物', '減租', 6]] },
      { k: 'pod', t: '唔肯退休嘅理髮師', from: 'LONG LIVES', head: 'The Barber Who Would Not Stop', who: ['Nina', 'Mr Abel'], pic: 'mic comb', vo: 'fm', b: `
A>S You|V opened|O this shop|M in 1961.|M Why|V are|S you|M still|V cutting|O hair?=你喺 1961 年開呢間舖頭。點解而家仲剪緊頭髮？
B>S I|V tried to retire|M once.|S It|V *lasted*|M nine days.=我試過退休一次，維持咗九日。
A>S What|V went|C wrong?=出咗乜嘢問題？
B>S I|V couldn't stop looking|A at my wife's hair.|S She|V sent|O me|A back to work.=我不停望住太太嘅頭髮，佢就趕我返去返工。
A>S Who|V was|C your first customer?=你第一個客人係邊個？
B>- A boy|D getting married that morning.|S I|V was|C more nervous than he was.=一個嗰日朝早結婚嘅男仔。我比佢仲緊張。
A>V Did|S the wedding|V *go well*?=婚禮順利嗎？
B>S He|V went on to have|O five children.|S I|V have cut|O all their hair.=佢後來有五個細路，全部由我剪髮。
A>O What|V have|S you|V learned|M in all these years?=咁多年嚟，你學到乜嘢？
B>V Listen|M more,|V cut|M less.|S Hair|V *grows back*.|S Words|V don't.=多聽，少剪。頭髮會長返嚟，話講咗就收唔返。`,
        w: [['lasted', 8, ['維持咗', '最後嘅', '失去咗'], 'nine days', 'last 平時係「最後」。後面有時間，就係「維持咗幾耐」。'], ['go well', 26, ['順利', '行得快', '取消'], 'more nervous', '問婚禮點樣：go well 就係順順利利。'], ['grows back', 25, ['再長返嚟', '變成白色', '向後走'], 'cut less', 'grow（長）＋ back（返）：剪咗仲會長。']],
        q: [['佢退休咗幾耐？', '九日', '九年', '從來冇退休', 1], ['佢第一個客人係咩人？', '當日結婚嘅男仔', '佢嘅太太', '五個細路', 5], ['佢學到乜嘢？', '講嘢要小心', '頭髮要剪短', '退休要趁早', 9]] },
      { k: 'bio', t: '訃聞：教全村游水嘅人', from: 'IN MEMORY', head: 'Rosa Quill', sub: '1931–2024 · Swimming teacher', pic: 'rosa', cells: [['1931', 'born by the river'], ['1952', 'her first class'], ['1987', 'swims to France, aged 56'], ['2024', 'her last class']], b: `
S Rosa Quill, who taught four thousand people to swim,|V *passed away*|M peacefully|M last Monday.=教過四千人游水嘅 Rosa Quill，上星期一安詳離世。
M Having nearly *drowned*|M as a child,|S she|V decided|O that nobody in her village ever would.=細個嗰陣差啲遇溺，佢決定唔俾村入面任何人遇溺。
M For years|S she|V taught|A in the river,|M with a rope around each child.=有好多年，佢喺河入面教，每個細路腰間綁住一條繩。

S She|V was|C the first woman|N to run the town pool,|- and|C the last person|N to leave it every night.=佢係第一個管理鎮上泳池嘅女人，都係每晚最後一個離開嘅人。
S One pupil|V remembers:|S "She|V never said|O 'Don't be afraid'.=一位學生回憶講：「佢從來唔講『唔好驚』。
S She|V said|O 'Be afraid, and kick.'"=佢話：『驚就驚啦，腳要踢。』」
S She|V *is survived by*|O two sons, five grandchildren and a village of swimmers.=佢留低兩個仔、五個孫兒，仲有一條識游水嘅村。`,
        w: [['passed away', 47, ['離世咗', '行過咗', '考試合格'], 'taught four thousand people|peacefully', '唔想直接講「死」，就用呢個溫和嘅講法。'], ['drowned', 5, ['遇溺', '長大', '迷路'], 'taught in the river|with a rope', '點解要教人游水、仲要綁繩？'], ['is survived by', 7, ['留低（親人）', '救起咗', '打敗咗'], 'two sons, five grandchildren', '訃聞嘅固定講法：仲喺世嘅親人。']],
        q: [['佢點解教人游水？', '自己細個嗰陣差啲遇溺', '想參加比賽', '河水好清', 1], ['佢點樣鼓勵學生？', '驚都要踢腳', '叫佢哋唔好驚', '叫佢哋上岸', 5], ['「a village of swimmers」係乜嘢意思？', '全村人都識游水', '佢住喺水入面', '村俾水淹咗', 6]] },
      { k: 'feat', t: '過閂：停唔到嘅筆', from: 'PEOPLE', head: 'The Man Who Kept Writing', sub: 'In 1940, a signature could save a life.', by: 'Hana Weiss', pic: 'visa', pull: 'The answer was no. He decided to write them anyway.', b: `
M In the summer of 1940,|S a crowd|V stood|A outside a small office in Lithuania.=1940 年夏天，一群人企喺立陶宛一個細辦事處出面。
S They|V were|C Jewish *refugees*,|- and|S they|V needed|O papers|N to get out of Europe.=佢哋係猶太難民，需要文件先可以離開歐洲。
S Chiune Sugihara, the Japanese diplomat inside,|V asked|O his government|M for permission.=入面嘅日本外交官杉原千畝，向政府請求批准。
S The answer|V was|C no.|S He|V decided|O to write them *anyway*.=答覆係唔准。佢決定照樣寫。

M Day after day,|S he|V *filled in*|O visas|M by hand.=日復一日，佢親手填寫簽證。
M By the time he had to leave,|S he|V had written|O more than two thousand.=到佢要離開嗰陣，已經寫咗二千多張。
S He|V is said to have been still writing|A on the train,|V throwing|O papers|A out of the window.=聽講佢上咗火車仲寫緊，將文件由窗口拋出去。

M After the war|S he|V lost|O his post|- and|V said|O little|M about those weeks.=戰後佢失去職位，都好少提起嗰幾個星期。
M When people came from around the world to his funeral,|S his neighbours|V learned|O who he was.=世界各地嘅人嚟到佢嘅葬禮，鄰居先知佢係邊個。`,
        w: [['refugees', 48, ['難民', '遊客', '士兵'], 'needed papers to get out', '要逃出歐洲嘅人。'], ['anyway', 40, ['照樣', '是但一條路', '慢慢地'], 'The answer was no', '答覆係唔准，佢都係做：照樣。'], ['filled in', 25, ['填寫', '裝滿水', '撕掉'], 'by hand', '對住簽證同表格，fill in 就係填寫。']],
        q: [['政府點樣回覆杉原？', '唔准發簽證', '准許佢發', '冇回覆', 3], ['佢離開時仲做緊乜嘢？', '繼續寫簽證', '喺火車上瞓覺', '寫信俾政府', 6], ['鄰居幾時先知佢係邊個？', '佢嘅葬禮', '戰爭期間', '佢搬嚟嗰日', 8]] }
    ],
    fm: { t: '一生嘅一家', tip: ['睇字尾，知係人定係本領', 'creator 係創作嘅人，leadership 係帶領嘅本領。en-、dis- 放喺 courage 前面，一個打氣，一個洩氣。'], s: [
      [[['create', 'v', '創作'], ['creator', 'n', '創作者'], ['creative', 'a', '有創意嘅'], ['creativity', 'n', '創意']], 'She is the ___ of a famous cartoon cat.', '佢係一隻著名卡通貓嘅創作者。', 1, 'She is the 後面要一個人：creator。'],
      [[['achieve', 'v', '達到'], ['achievement', 'n', '成就'], ['achiever', 'n', '有成就嘅人'], ['achievable', 'a', '做得到嘅']], 'Winning at seventy was her greatest ___.', '七十歲勝出，係佢最大嘅成就。', 1, 'her greatest 後面要一樣嘢：成就。'],
      [[['courage', 'n', '勇氣'], ['courageous', 'a', '勇敢嘅'], ['encourage', 'v', '鼓勵'], ['discourage', 'v', '令人洩氣']], 'Nothing could ___ him; he tried again the next day.', '冇嘢可以令佢洩氣，第二日佢又再試。', 3, 'Nothing 加上再試：冇嘢令佢「洩氣」。'],
      [[['fame', 'n', '名氣'], ['famous', 'a', '著名嘅'], ['famously', 'd', '出咗名地'], ['infamous', 'a', '臭名遠播嘅']], 'He never wanted ___; he only wanted to paint.', '佢從來唔想要名氣，只想畫畫。', 0, 'wanted 後面要一樣嘢：名氣。'],
      [[['lead', 'v', '帶領'], ['leader', 'n', '領袖'], ['leadership', 'n', '領導'], ['leading', 'a', '最重要嘅']], 'Under her ___, the tiny team won every match.', '喺佢嘅領導下，細細嘅球隊場場勝出。', 2, 'under her 後面要「領導」呢回事。'],
      [[['die', 'v', '死咗'], ['death', 'n', '死亡'], ['dead', 'a', '死咗嘅'], ['deadly', 'a', '致命嘅']], 'The snake is small but ___: one bite can kill.', '嗰條蛇細細但致命：咬一口就可以奪命。', 3, '-ly 平時係副詞，deadly 就係形容詞：致命嘅。']] },
    fo: { t: '發明色士風嘅人', head: 'The Man Behind the Saxophone', from: 'MUSIC PAGES', pic: 'sax man', tip: ['傳記入面都有「聽講」', '年份同專利查得到。最倒霉、最動人係作者嘅睇法。According to 之後，係人哋留低嘅講法。'], b: `
Adolphe Sax was born in Belgium in 1814.=Adolphe Sax 1814 年喺比利時出世。
He must have been the unluckiest child in history.=佢一定係史上最倒霉嘅細路。
According to his first biographer, he once drank acid by mistake.=據佢第一位傳記作者講，佢曾經誤飲酸液。

He patented the saxophone in 1846.=佢喺 1846 年為色士風申請專利。
It is the most human sound that metal can make.=嗰個係金屬可以發出嘅、最似人聲嘅聲音。
Players often say that it feels like singing.=樂手成日講，吹佢嘅感覺就好似唱歌。`,
      s: [[0, 'in 1814', '年份同地點，都查得到。'], [1, 'the unluckiest', '「最倒霉」係作者加上去嘅感覺。'], [2, 'According to', '係傳記作者講嘅，作者只係轉述。'], [0, 'in 1846', '專利有記錄，查得到。'], [1, 'the most human', '似唔似人聲，各人感覺唔同。'], [2, 'Players often say', '樂手講嘅感受，作者轉述。']] },
    ag: { t: '新橋叫乜嘢名字', head: 'Name the Bridge After a Nurse', from: 'CITY LETTERS', pic: 'bridge heart', tip: ['反方之後，就係回應', 'Opponents argue 帶出反方。That is exactly why 將對方嘅話接過嚟，變成自己嘅理由。'], b: `
Our new bridge should be named after Ada Lim, a nurse.=新橋應該用護士 Ada Lim 嘅名字命名。
Names show children whom we admire.=名字會話俾細路，我哋敬佩咩人。
In this city, forty-one streets are named after soldiers and none after a nurse.=呢個城市有四十一條街用軍人命名，冇一條用護士。

She also saved lives in this very part of town.=佢亦正正喺呢一區救過好多人。
Opponents argue that nobody outside the city knows her.=反對嘅人話，城外冇人認識佢。
That is exactly why her name belongs on a sign.=正因咁，佢嘅名字先應該寫喺路牌上。`,
      s: [[0, 'should', 'should：作者想做到嘅事。'], [1, 'Names show children', '講出原因：名字有乜嘢用。'], [2, 'forty-one streets', '數字係證據：軍人好多，護士冇。'], [1, 'also', 'also：再加一個理由。'], [3, 'Opponents argue', 'opponents 係反對嘅人。'], [4, 'That is exactly why', '接住對方嘅話，再打返去。']] },
    wd: [
      { n: '人生階段', w: ['infant|O|BB|She held the infant in one arm.|佢用一隻手攬住BB。', 'teenager|S|青少年|The teenager slept until noon.|嗰個少年瞓到中午。', 'youth|M|後生時|He was a boxer in his youth.|佢後生時係拳手。', 'adulthood|M|成年|Few of them reached adulthood.|佢哋之中好少人活到成年。', 'retirement|M|退休|She took up painting in retirement.|佢退休後開始學畫畫。', 'lifetime|M|一生|It happens once in a lifetime.|一生只會發生一次。', 'elderly|C|年長嘅|An elderly couple lives next door.|隔籬住咗一對年長嘅夫婦。', 'widow|S|寡婦|The widow kept his letters.|嗰位寡婦保儲咗佢嘅信。'] },
      { n: '留低咗乜嘢', w: ['fame|O|名氣|Fame did not change him.|名氣冇改變佢。', 'reputation|O|名聲|The school has a good reputation.|嗰所學校名聲好好。', 'legacy|S|留俾後人嘅|His music is his legacy.|佢嘅音樂係佢留俾後人嘅。', 'legend|S|傳奇人物|She is a legend in this town.|佢係呢個鎮嘅傳奇人物。', 'genius|C|天才|Everyone called her a genius.|人人都話佢係天才。', 'contribution|O|貢獻|He made a huge contribution.|佢作出咗巨大貢獻。', 'accomplish|V|完成|We accomplished a lot today.|我哋今日完成咗好多事。', 'establish|V|創立|The club was established in 1920.|嗰個會喺 1920 年創立。'] },
      { n: '性情同信念', w: ['passion|S|熱情|Her passion is cooking.|佢嘅熱情在於煮食。', 'belief|O|信念|He never gave up his belief.|佢從來冇放棄信念。', 'faith|O|信心|I have faith in you.|我對你有信心。', 'sacrifice|O|犧牲|His parents made many sacrifices.|佢嘅父母作出咗好多犧牲。', 'loyal|C|忠心嘅|She was a loyal friend.|佢係忠心嘅朋友。', 'independent|C|獨立嘅|My grandma is very independent.|我婆婆好獨立。', 'fearless|C|無懼嘅|He looked fearless on stage.|佢喺台上睇嚟毫無懼色。', 'compassion|O|同情心|She treated everyone with compassion.|佢以同情心對待每一個人。'] },
      { n: '身世同紀念', w: ['obituary|O|訃聞|I read his obituary in the paper.|我喺報紙上見到佢嘅訃聞。', 'tribute|O|致敬|Fans paid tribute to the singer.|歌迷向嗰位歌手致敬。', 'mourn|V|哀悼|The whole town mourned her.|全鎮都哀悼緊佢。', 'orphan|S|孤兒|He was an orphan at six.|佢六歲就變成孤兒。', 'immigrant|S|移民|Her parents were immigrants.|佢嘅父母係移民。', 'descendant|S|後代|His descendants still live here.|佢嘅後代仍然住喺呢度。', 'inherit|V|繼承|She inherited the farm.|佢繼承咗農場。', 'memorial|S|紀念碑|The memorial stands by the lake.|紀念碑豎立喺湖邊。'] }
    ]
  });
})(window.ENG_ROUTE);
/* ENG Studio 第十一程教材（續）：第 65、66 站。格式見上面第 61 站前嘅註解；第 66 站五篇係公版原文節錄，唔好改英文 */
(R => {
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.family[n] = m.fm; R.facts[n] = m.fo; R.args[n] = m.ag; };

  /* ═════ 第 65 站 幽默 ═════ */
  S(65, {
    st: { n: '幽默', can: '睇得明英文笑話、四格漫畫同假新聞，知笑點喺邊一句。', st: [69], art: 's65',
      more: ['好笑、尷尬、沉悶，三家字唔再混淆', '笑嘅研究：邊句係發現，邊句係感想', '「學校應該教搞笑」，有冇道理？'] },
    tr: { n: '兩字撞一字', idea: '英文鍾意將兩個字撞喺一齊，各留一截：breakfast ＋ lunch ＝ brunch。睇吓前半好似乜嘢字，後半好似乜嘢字，再合起嚟想。',
      ex: ['We got up at eleven and went out for *brunch*.', 'breakfast 嘅 br ＋ lunch 嘅 unch：早午餐。', 'got up at eleven'],
      l: [
        { n: '生活入面嘅新字', s: [
          ['The *smog* was so thick that everybody wore a mask.', '煙霧太濃，人人都戴上口罩。', ['煙霧', '大雨', '人羣'], 'so thick|wore a mask', 'smoke（煙）＋ fog（霧）。'],
          ['No flights this year: we are having a *staycation* in our own town.', '今年唔搭飛機，我哋留喺自己嘅鎮度假。', ['留喺本地度假', '搭飛機旅行', '搬去新屋企'], 'in our own town', 'stay（留低）＋ vacation（假期）。'],
          ['Do not talk to him before lunch; he gets *hangry*.', '午飯前唔好跟佢講嘢，佢一餓就發脾氣。', ['餓得發脾氣嘅', '非常怕醜嘅', '好開心嘅'], 'before lunch', 'hungry（餓）＋ angry（嬲）。'],
          ['We stopped at a *motel* by the motorway and parked outside our room.', '我哋喺公路旁嘅車旅館停低，將車泊喺房門外。', ['車旅館', '加油站', '收費亭'], 'parked outside our room', 'motor（車）＋ hotel（酒店）。'],
          ['I ate both the soup and the noodles with one *spork*.', '我用同一把叉匙，飲咗湯又食咗麵。', ['叉匙', '筷子', '餐刀'], 'both the soup and the noodles', 'spoon（匙）＋ fork（叉）。'],
          ['They went *glamping*, with a real bed and a carpet in the tent.', '佢哋去豪華露營，帳篷入面有真牀同地毯。', ['豪華露營', '通宵行山', '出海釣魚'], 'in the tent', 'glamorous（華麗）＋ camping（露營）。']] },
        { n: '人、電視同網絡', s: [
          ['She smiles at me and then steals my ideas. She is my *frenemy*.', '佢對我笑，跟住偷走我嘅主意。佢亦敵亦友。', ['亦敵亦友嘅人', '最好嘅老師', '遠房親戚'], 'smiles at me|steals my ideas', 'friend（朋友）＋ enemy（敵人）。'],
          ['I joined the *webinar* from my kitchen and asked two questions.', '我喺廚房參加網上講座，問咗兩個問題。', ['網上講座', '煮食比賽', '生日會'], 'from my kitchen|asked two questions', 'web（網）＋ seminar（講座）。'],
          ['The channel shows a thirty-minute *infomercial* for a frying pan.', '嗰個頻道播放半個鐘嘅煎鍋推銷節目。', ['長篇推銷節目', '天氣報告', '動畫片'], 'for a frying pan', 'information（資訊）＋ commercial（廣告）。'],
          ['We laughed at every episode of that *sitcom* about five flatmates.', '嗰套講五個室友嘅處境喜劇，每一集都令我哋大笑。', ['處境喜劇', '恐怖電影', '新聞節目'], 'We laughed', 'situation（處境）＋ comedy（喜劇）。'],
          ['He ended the message with an *emoticon*, a little smiling face.', '佢喺訊息最後加上一個細細嘅笑臉。', ['表情符號', '電話號碼', '一首詩'], 'a little smiling face', 'emotion（情緒）＋ icon（圖示）。'],
          ['The *chatbot* answers at midnight and never gets tired.', '傾偈機械人半夜都會回覆，從來唔會攰。', ['傾偈機械人', '接線生', '夜更護士'], 'never gets tired', 'chat（傾偈）＋ robot（機械人）。']] }] },
    tx: [
      { k: 'comic', t: '四格漫畫：第一日跑步', from: 'MILDLY FUNNY', head: 'Day One', pics: ['cm1', 'cm2', 'cm3', 'cm4'], b: `
M Monday, 6 a.m.=星期一，朝早六時。
S "Today|V is|C the first day of my new life."=「今日係我新生活嘅第一日。」

S "I|V ran|A all the way to the end of the street.=「我一口氣跑到街尾。
S My legs|V are *on strike*."=我嘅腳罷工咗。」

S The bakery|V is|A at the end of the street.=麵包舖頭就喺街尾。
O "What a *coincidence*!"=「真巧呀！」

S "I|V *burned*|O forty calories|- and|V ate|O four hundred.=「我消耗咗四十卡路里，食咗四百。
S My legs|V feel|C much better now."=我嘅腳而家好多咗。」`,
        w: [['on strike', 17, ['罷工', '打人', '喺街上'], 'all the way to the end of the street', '跑得太攰，雙腳唔肯再工作。'], ['coincidence', 36, ['巧合', '意外', '比賽'], 'The bakery is at the end of the street', '講反話：佢根本係為咗麵包舖頭先跑到街尾。'], ['burned', 8, ['消耗咗', '燒焦咗', '點住咗'], 'forty calories', 'burn 平時係燒。對住卡路里，就係消耗。']],
        q: [['佢跑到邊度？', '街尾', '公園', '公司', 2], ['街尾有乜嘢？', '麵包舖頭', '醫院', '健身室', 4], ['笑點喺邊度？', '食嘅比消耗嘅多十倍', '佢唔記得咗着鞋', '佢跑得太快', 6]] },
      { k: 'chat', t: '爸爸加入羣組', from: 'Family', who: ['Dad', 'Mia', 'Jo', 'You'], me: 'D', heads: ['Sunday 19:40'], b: `
A>- Hello.|S This|V is|C Dad.=你哋好。我係爸爸。
B>- Dad!|S We|V can see|O your name.=爸！我哋睇到你嘅名字。
A>- Good.|- How|V do|S I|V *turn off*|O these capital letters?=好好。點樣熄咗大楷字？
C>V Press|O the key|D that says Caps.=撳寫住 Caps 嘅嗰個鍵。
A>- thank you|- now|S everything|V is|C small=多謝 而家全部變細咗
B>S There|V is|O a *middle ground*,|- Dad.=有中間路線嘅，爸。
A>S Aunt Rose's cat|V died|M this morning.|- LOL.=Rose 姑媽嘅貓今朝死咗。LOL。
D>- Dad!|O What|V do|S you|V think|O LOL means?=爸！你以為 LOL 係乜嘢意思？
A>- Lots of love.=滿滿嘅愛。
C>S It|V means|O laughing out loud.=佢嘅意思係「放聲大笑」。
A>- Oh no.|S I|V sent|O it|A to the whole family|- and|A to the *vet*.=弊咗。我發俾咗全屋企人，仲有獸醫。`,
        w: [['turn off', 25, ['熄咗', '轉彎', '打開'], 'Press the key', '後面教佢撳一個鍵：將功能熄咗。'], ['middle ground', 17, ['中間路線', '地面中央', '地下室'], 'everything is small', '之前全大楷，之後全細楷：有個中間嘅方法。'], ['vet', 47, ['獸醫', '老兵', '鄰居'], 'cat', 'veterinary surgeon 嘅短寫：醫動物嘅人。']],
        q: [['爸爸以為 LOL 係乜嘢意思？', '滿滿嘅愛', '放聲大笑', '貓死咗', 8], ['點解咁樣用 LOL 好弊？', '有貓死咗，佢就「大笑」', '字母太大', '冇人睇到', 9], ['佢仲將訊息發俾邊個？', '獸醫', '警察', '老師', 10]] },
      { k: 'op', t: '我嘅雪櫃覺得我有問題', from: 'LIGHT READING', who: 'Barney Cope', fa: 'staff', head: 'My Fridge Thinks I Need Help', pic: 'fridge sad', b: `
S My new fridge|V is|C smart.|S That|V is|C the problem.=我嘅新雪櫃好聰明，問題就喺呢度。
M Last night|S I|V opened|O it|M at midnight,|- and|S it|V *cleared its throat*.=尋晚半夜我打開佢，佢清咗清喉嚨。
S "This|V is|C your third visit,"|S it|V said,|M in the voice of a disappointed teacher.=「呢個係你第三次嚟咗。」佢用失望老師嘅語氣講。

S I|V could not help|O feeling guilty.=我忍唔住覺得內疚。
S I|V took|O a carrot,|V waved|O it|A at the camera,|- and|V ate|O nothing but cheese|M in the dark.=我攞咗一條紅蘿蔔，對住鏡頭揮一揮，跟住喺黑暗中只食芝士。
M This morning|S it|V had ordered|O four kilos of carrots|M *on my behalf*.=今朝，佢已經替我訂咗四公斤紅蘿蔔。

S I|V have read|O the whole manual.|S There|V is|O no button for *mercy*.=我讀完整本說明書，冇「開恩」呢個掣。
S My old fridge|V hummed,|V leaked|- and|V knew|O nothing.|S I|V miss|O it.=我嘅舊雪櫃會嗡嗡叫、會漏水、乜嘢都唔知。我好想念佢。`,
        w: [['cleared its throat', 51, ['清咗清喉嚨', '洗乾淨自己', '閂上咗門'], 'it said', '開口講嘢之前，先「咳咳」兩聲。'], ['on my behalf', 46, ['代我', '喺我背後', '罵我'], 'had ordered', '唔係佢自己訂嘅，係雪櫃替佢訂。'], ['mercy', 57, ['憐憫', '音樂', '冷氣'], 'guilty|disappointed', '佢想雪櫃放過佢：睇唔到嘅嘢。']],
        q: [['作者點解唔鍾意新雪櫃？', '佢管佢食乜嘢', '佢太嘈', '佢唔夠凍', 2], ['佢攞紅蘿蔔做乜嘢？', '呃過鏡頭', '煮湯', '餵兔子', 4], ['佢點解想念舊雪櫃？', '佢唔會管佢', '佢比較大', '佢識得訂菜', 7]] },
      { k: 'mail', t: '開會討論開會', from: 'Gordon, Head Office', sub: 'Meeting about meetings', b: `
- Dear all,=各位同事：
S Some of you|V feel|O that we have too many meetings.=有同事覺得我哋開會太多。
N To discuss this,|S we|V will hold|O a meeting|M every day this week.=為咗討論呢件事，我哋呢個星期每日都會開會。

S Monday's meeting|V will decide|O the date of Tuesday's.=星期一嘅會議會決定星期二會議嘅日期。
M On Wednesday|S we|V will *look back on*|O Tuesday.=星期三，我哋會回顧星期二。
S Thursday|V is *set aside*|M for anyone who fell asleep on Wednesday.=星期四預留俾星期三瞓着咗嘅同事。

V Please keep|O your *remarks*|C short,|- because|S mine|V will not be.=發言請簡短，因為我嘅唔會。
S Coffee|V will be served|M until hope runs out.=咖啡供應至希望耗盡為止。
- Kind regards, Gordon=Gordon 敬上`,
        w: [['look back on', 25, ['回顧', '望返後面', '期待'], 'On Wednesday', '星期三講星期二：望返過去嘅事。'], ['set aside', 7, ['預留', '放到隔籬', '取消'], 'for anyone who', '特別留俾某啲人嘅時間。'], ['remarks', 20, ['發言', '外套', '分數'], 'keep your|short', '開會時可長可短嘅嘢：講嘢。']],
        q: [['呢封信好笑喺邊度？', '用更多會議解決會議太多', '會議全部取消', '咖啡太難飲', 2], ['星期四嘅會議俾邊個？', '瞓着咗嘅人', '新同事', '老細', 5], ['Gordon 嘅發言會點樣？', '好長', '好短', '唔發言', 6]] },
      { k: 'news', t: '過閂：做完清單嘅男人', head: 'Man Finishes To-Do List, Does Not Know What to Do', pic: 'list man', b: `
S Local man Derek Pym, 44,|V completed|O every item on his to-do list|M at 3.15 p.m. on Thursday.=本地男子 Derek Pym（44 歲）星期四下晝三時十五分，做完待辦清單上每一項。
S Doctors|V are watching|O him|M closely.=醫生正密切觀察佢。
S "I|V had never seen|O the bottom of the page,"|V said|S a *shaken* Mr Pym.=「我從來冇見過嗰張紙嘅最底。」驚魂未定嘅 Pym 先生話。

S His wife|V *raised the alarm*|M when he sat down without looking worried.=佢坐低，少少憂心嘅樣都冇，太太於是即刻求助。
S Experts|V believe|O that the last person to finish a list was a monk in 1704.=專家相信，上一個做完清單嘅人，係 1704 年嘅一位修士。
- "Contrary to popular belief,|S lists|V are not *meant* to end,"|V said|S Professor Una Hale.=「跟大家想嘅相反，清單本來就唔應該有盡頭。」Una Hale 教授講。

M By evening,|S Mr Pym|V had recovered.=到咗夜晚，Pym 先生已經康復。
S He|V had written|O a new list.|S The first item|V was|C "Buy more paper".=佢寫咗一張新清單，第一項係「多買紙」。`,
        w: [['shaken', 14, ['受驚嘅', '握過手嘅', '好有型嘅'], 'Doctors are watching him closely', 'shake 係搖：成個人都嚇到震。'], ['raised the alarm', 17, ['即刻求助', '舉起鬧鐘', '升咗職'], 'without looking worried', '發現唔妥，叫人嚟幫手。'], ['meant', 3, ['本來就要', '平均嘅', '好細器嘅'], 'Contrary to popular belief', 'be meant to：本來就係咁樣設計嘅。']],
        q: [['呢篇新聞係認真嘅嗎？', '唔係，係搞笑嘅', '係，佢病得好重', '係，發生喺 1704 年', 1], ['Pym 先生點解受驚？', '佢做完咗成張清單', '佢整唔見咗清單', '佢俾車撞到', 2], ['佢夜晚做咗乜嘢？', '寫咗一張新清單', '買咗一個鬧鐘', '去睇醫生', 7]] }
    ],
    fm: { t: '好笑同尷尬嘅一家', tip: ['bored 定係 boring？', 'I am bored：我覺得悶。The film is boring：嗰套電影令人悶。講錯咗，就變成你好悶人。'], s: [
      [[['humour', 'n', '幽默'], ['humorous', 'a', '幽默嘅'], ['humourless', 'a', '唔明幽默嘅'], ['humorously', 'd', '幽默地']], 'He told the sad story so ___ that we all laughed.', '佢將傷心事講得咁幽默，我哋全部都笑咗。', 3, 'told（講）點樣講？動詞後面用副詞。'],
      [[['embarrass', 'v', '令人尷尬'], ['embarrassment', 'n', '尷尬'], ['embarrassed', 'a', '感到尷尬嘅'], ['embarrassing', 'a', '令人尷尬嘅']], 'I called my boss "Mum". It was so ___!', '我叫咗老細做「媽媽」，真令人尷尬！', 3, 'It 係嗰件事：件事「令人」咁樣，用 -ing。'],
      [[['laugh', 'v', '笑'], ['laughter', 'n', '笑聲'], ['laughable', 'a', '可笑嘅'], ['laughably', 'd', '可笑地']], 'We heard loud ___ from the next room.', '我哋聽到隔籬傳嚟響亮嘅笑聲。', 1, 'loud 後面要一樣嘢：笑聲。'],
      [[['comedy', 'n', '喜劇'], ['comedian', 'n', '笑匠'], ['comic', 'a', '搞笑嘅'], ['comically', 'd', '滑稽地']], 'His hat was ___ large: it covered his whole face.', '佢嘅帽大得滑稽，遮住成塊面。', 3, 'large 已經係形容詞，前面加副詞講「點樣大」。'],
      [[['surprise', 'v', '令人驚訝'], ['surprised', 'a', '感到驚訝嘅'], ['surprising', 'a', '令人驚訝嘅'], ['surprisingly', 'd', '出乎意料地']], 'The test was ___ easy, so I finished early.', '測驗出乎意料地容易，我提早完成。', 3, 'easy 前面加副詞：出乎意料地容易。'],
      [[['bore', 'v', '令人悶'], ['boredom', 'n', '沉悶'], ['bored', 'a', '感到悶嘅'], ['boring', 'a', '令人悶嘅']], 'Half the class fell asleep out of pure ___.', '半班同學純粹因為悶而瞓着咗。', 1, 'pure 後面要一樣嘢：沉悶。']] },
    fo: { t: '我哋點解會笑？', head: 'Why Do We Laugh?', from: 'SCIENCE IN SHORT', pic: 'smile people', tip: ['研究數得到嘅，係事實', '研究人員將笑聲逐次記錄，數字查得到。He said 之後係佢點樣解釋，屬於佢嘅講法。'], b: `
Robert Provine studied more than a thousand laughs in public places.=Robert Provine 喺公眾地方研究咗超過一千次笑聲。
Most of them did not follow a joke.=大部分笑聲之前，並冇人講笑話。
He said that laughter is about relationships, not jokes.=佢話，笑同人際關係有關，唔係同笑話有關。

People laugh about thirty times more with others than alone.=人同人哋一齊時，笑嘅次數大約係獨處時嘅三十倍。
Nothing is more beautiful than a baby's laugh.=冇乜嘢比BB嘅笑聲更加美。
Laughing alone at your phone is a little sad.=獨個兒對住電話笑，有啲可憐。`,
      s: [[0, 'more than a thousand', '研究有記錄，數得到。'], [0, 'did not follow a joke', '逐次記錄落嚟，就查得到。'], [2, 'He said that', '佢點樣解釋：係研究員嘅講法。'], [0, 'thirty times', '比較過兩種情況，得出數字。'], [1, 'Nothing is more beautiful', '美唔美，係作者嘅感覺。'], [1, 'a little sad', '可唔可憐，都係作者嘅感覺。']] },
    ag: { t: '學校應該教搞笑', head: 'Teach Comedy at School', from: 'CLASS DEBATE', pic: 'mic smile', tip: ['For this reason 帶出主張', '先俾你理由同例子，再講 For this reason…ought to。ought to 等於 should。'], b: `
A joke only works if you listen to your audience.=笑話要有用，就要先聆聽你嘅觀眾。
Last year the shyest boy in my class told one joke, and now he hosts the school radio.=舊年班上最怕醜嘅男仔講咗一個笑話，而家佢主持校園電台。
For this reason, schools ought to teach comedy.=所以，學校應該教喜劇。

Some parents feel that jokes are a waste of time.=有啲家長覺得，講笑話係浪費時間。
Even so, nobody says that about football.=就算咁樣，都冇人咁樣講足球。
What is more, laughing together makes a class kinder.=而且，一齊笑會令班上嘅人更加友善。`,
      s: [[1, 'if you listen', '先講原因：講笑話要學識聆聽。'], [2, 'Last year', '一個真人例子，用嚟證明。'], [0, 'ought to', 'ought to 係「應該」：主張嚟咗。'], [3, 'Some parents feel', '有啲家長覺得：反方。'], [4, 'Even so', 'Even so 係「就算咁樣」：回應反方。'], [1, 'What is more', 'What is more：仲有一個理由。']] },
    wd: [
      { n: '笑有好多種', w: ['giggle|V|咯咯笑|The children giggled all night.|班細路成晚咯咯笑。', 'chuckle|V|細細聲笑|He chuckled at the letter.|佢望住信細細聲笑。', 'grin|V|咧口笑|She grinned and waved.|佢咧口笑住揮手。', 'smirk|V|得意地笑|He smirked when I lost.|我輸咗，佢得意地笑。', 'roar|V|大笑；吼叫|The crowd roared with laughter.|人羣放聲大笑。', 'tease|V|捉弄|My brothers teased me.|我嘅哥哥成日捉弄我。', 'mock|V|嘲笑|Do not mock his accent.|唔好嘲笑佢嘅口音。', 'amuse|V|逗笑|The story amused everyone.|嗰個故事逗得大家都笑咗。'] },
      { n: '笑話嘅零件', w: ['punchline|O|笑點|She forgot the punchline.|佢唔記得咗笑點嗰句。', 'pun|S|食字笑話|That pun is terrible.|嗰個食字笑話真差。', 'comedian|S|笑匠|The comedian walked on stage.|嗰位笑匠行上台。', 'sarcasm|O|挖苦嘅話|I did not notice his sarcasm.|我冇察覺佢挖苦緊人。', 'parody|S|惡搞作品|It is a parody of a spy film.|嗰個係惡搞間諜片嘅作品。', 'prank|S|惡作劇|The prank went wrong.|嗰個惡作劇出咗岔子。', 'comic|O|漫畫|He reads a comic at breakfast.|佢食早餐時睇漫畫。', 'timing|S|時機|Good timing is everything.|時機就係一切。'] },
      { n: '出糗嘅時刻', w: ['awkward|C|尷尬嘅|There was an awkward silence.|出現咗一陣尷尬嘅沉默。', 'clumsy|C|蠢手蠢腳嘅|I am too clumsy to dance.|我蠢手蠢腳，跳唔到舞。', 'ridiculous|C|荒謬嘅|You look ridiculous in that hat.|你戴住嗰頂帽好滑稽。', 'absurd|C|荒唐嘅|What an absurd idea!|幾荒唐嘅主意！', 'speechless|C|講唔出話嘅|I was speechless.|我一句話都講唔出嚟。', 'blush|V|面紅|He blushes easily.|佢好容易面紅。', 'slip|V|滑倒|She slipped on the ice.|佢喺冰上滑倒。', 'panic|V|驚慌|Do not panic.|唔好驚慌。'] },
      { n: '笑話之後嘅反應', w: ['just kidding|-|講笑啫|Relax, I am just kidding.|放鬆點，我講笑啫。', 'get it|V|明白笑點|Everyone laughed, but I did not get it.|人人都笑，我就唔明白。', 'no offence|-|無意冒犯|No offence, but it is not funny.|無意冒犯，但呢樣唔好笑。', 'big deal|C|犀利嘅事|It is no big deal.|冇乜大不了。', 'you wish|-|你想得美|A pay rise? You wish!|加薪？你想得美！', 'oops|-|哎呀|Oops, wrong number.|哎呀，打錯咗。', 'tell me about it|-|我都深有體會|Late again? Tell me about it.|又遲到？我都深有體會。', 'laugh out loud|V|放聲大笑|The book made me laugh out loud.|嗰本書令我放聲大笑。'] }
    ]
  });

  /* ═════ 第 66 站 原著 ═════ */
  S(66, {
    st: { n: '原著', can: '翻開一二百年前嘅英文原著，一字唔改，自己讀得下去。', st: [70], art: 's66',
      more: ['想像、神秘、靚，故事書愛用嘅一家', '一本書嘅事實、讚美同傳聞', '「讀原著」呢個主張，你企邊邊？'] },
    tr: { n: '聽字嘅聲', idea: '有啲字一讀出嚟，就好似嗰個聲：buzz、sizzle。字頭都有感覺：gl- 成日同光有關，sn- 成日同鼻有關。未查字典，先讀出聲嚟聽聽。',
      ex: ['The bacon *sizzled* in the hot pan.', '讀出嚟就係「滋滋」聲：煎嘢嘅聲。', 'in the hot pan'],
      l: [
        { n: '讀出嚟就好似', s: [
          ['The dry leaves *rustled* as something moved through them.', '有嘢行過，乾葉沙沙作響。', ['沙沙作響', '變成紅色', '俾風吹走'], 'dry leaves|something moved', '讀讀睇：s-s-s，好似乾葉磨抹。'],
          ['The heavy bag hit the floor with a *thud*.', '沉重嘅袋「砰」一聲跌喺地下。', ['「砰」嘅一聲', '一道光', '一陣香味'], 'heavy|hit the floor', '短而低沉，好似重物落地。'],
          ['The old stairs *creaked* under his feet, and everyone woke up.', '舊樓梯喺佢腳下吱吱作響，人人都醒咗。', ['吱吱作響', '閃閃發光', '往下掉'], 'old stairs|everyone woke up', '拖長嘅 ea，好似舊木俾踩。'],
          ['A soft *murmur* went round the church before the bride came in.', '新娘入場之前，教堂入面傳嚟細細聲細語。', ['細細聲細語', '大聲歡呼', '急速嘅腳步'], 'soft', 'm 音要合住口：細細聲講嘢。'],
          ['Plates *clattered* in the kitchen while he washed up.', '佢洗碗嗰陣，廚房入面碟子乒乓作響。', ['乒乓作響', '疊得好高', '賣得好快'], 'Plates|washed up', 'cl 同 tt 都好硬，好似碟子相撞。'],
          ['The snake *hissed* and lifted its head.', '嗰條蛇發出嘶嘶聲，抬起頭嚟。', ['發出嘶嘶聲', '靜靜地瞓着', '食飽咗'], 'snake', '讀到最後淨返 sss。']] },
        { n: '字頭嘅感覺', s: [
          ['The lake *glittered* in the sun like a thousand coins.', '湖面喺陽光下閃閃發亮，好似一千個硬幣。', ['閃閃發亮', '結咗冰', '全部乾咗'], 'in the sun|a thousand coins', 'gl- 同光有關：glow、glass、glitter。'],
          ['He *sniffed* the milk and made a face.', '佢聞咗聞牛奶，皺起眉頭。', ['聞咗聞', '倒咗', '買返嚟'], 'made a face', 'sn- 同鼻有關：sniff、sneeze。'],
          ['I could not sleep because he *snored* all night.', '佢成晚打鼻鼾，令我瞓唔着。', ['打鼻鼾', '讀報紙', '做運動'], 'could not sleep', 'sn- 又係鼻：瞓着時鼻發出嘅聲。'],
          ['The path was wet and *slippery*, and two of us fell.', '條路又濕又滑，我哋有兩個人跌低。', ['好滑嘅', '好窄嘅', '好直嘅'], 'wet|two of us fell', 'sl- 成日係滑：slide、slip。'],
          ['A weak light *glimmered* at the end of the tunnel.', '隧道盡頭有微弱嘅光閃緊。', ['微微發亮', '完全熄滅', '突然爆炸'], 'A weak light', 'gl- 又係光，今次好微弱。'],
          ['Water *trickled* down the wall, drop by drop.', '水一滴一滴沿住牆慢慢流下。', ['慢慢流下', '一下子衝出', '結成冰塊'], 'drop by drop', '讀起嚟又短又碎，好似細水。']] }] },
    tx: [
      { k: 'page', t: '狐狸同葡萄', from: 'The Fables of Aesop', by: 'told by Joseph Jacobs, 1894', head: 'The Fox and the Grapes', pic: 'pfox', b: `
M One hot summer's day|S a Fox|V was *strolling*|A through an orchard|M till he came to a bunch of Grapes just ripening on a vine which had been trained over a lofty branch.=一個好熱嘅夏日，狐狸喺果園入面漫步，嚟到一串啱啱成熟嘅葡萄前，葡萄藤攀喺高高嘅樹枝上。
C "Just the thing to *quench* my thirst,"|V quoth|S he.=「正好用嚟解渴。」佢講。
M Drawing back a few paces,|S he|V took|O a run and a jump,|- and|V just missed|O the bunch.=佢退後幾步，一跑一跳，啱啱差咗少少。
M Turning round again with a One, Two, Three,|S he|V jumped|A up,|- but|M with no greater success.=佢轉身再嚟，一、二、三，跳上去，但係結果冇更好。
M Again and again|S he|V tried|A after the tempting morsel,|- but|M at last|V had to give|O it|A up,|- and|V walked|A away|M with his nose in the air,|V saying:|S "I|V am|C sure they are sour."=佢一次又一次嘗試嗰可口嘅美食，最後唯有放棄，昂住頭行開，講：「我肯定佢哋係酸嘅。」

S It|V is|C easy|N to *despise* what you cannot get.=得唔到嘅嘢，好容易睇唔起。`,
        w: [['strolling', 54, ['漫步', '瞓覺', '大叫'], 'through an orchard', '夏天喺果園入面，悠閒咁行路。'], ['quench', 26, ['解（渴）', '增加', '唔記得'], 'my thirst', '同 thirst（口渴）做朋友：將口渴熄滅。'], ['despise', 12, ['睇唔起', '得到', '買下'], 'what you cannot get', '佢攞唔到，就話葡萄酸：睇唔起佢。']],
        q: [['狐狸點解放棄？', '跳嚟跳去都攞唔到', '葡萄已經壞喇', '主人返嚟咗', 4], ['葡萄真係係酸嘅嗎？', '佢冇食過，唔知', '真係好酸', '農夫講好酸', 4], ['故事想講乜嘢？', '得唔到，就話佢唔好', '夏天要多飲水', '唔好偷嘢', 5]] },
      { k: 'page', t: '愛麗絲問路', from: "Alice's Adventures in Wonderland", by: 'Lewis Carroll, 1865', head: 'Chapter VI. Pig and Pepper', pic: 'palice', b: `
V "Would|S you|V tell|O me,|- please,|O which way I *ought* to go from here?"=「請問你可以話俾我知，我應該行邊個方向嗎？」
S "That|V depends|M a good deal|N on where you want to get to,"|V said|S the Cat.=「咁好大程度要睇你想去邊度。」貓講。
S "I|V don't much care|O where—"|V said|S Alice.=「我唔太在乎去邊度——」愛麗絲講。
- "Then|S it|V doesn't matter|O which way you go,"|V said|S the Cat.=「咁，你行邊條路都冇關係。」貓講。
- "—so long as|S I|V get|A somewhere,"|S Alice|V added|M as an explanation.=「——只要我去到某個地方。」愛麗絲補充講。
- "Oh,|S you|V 're sure to do|O that,"|V said|S the Cat,|- "if|S you|M only|V walk|M long enough."=「噢，你一定去到，」貓話，「只要你行得夠久。」

S Alice|V felt|O that this could not be denied,|- so|S she|V tried|O another question.|S "What sort of people|V live|A about here?"=愛麗絲覺得呢句話無法反駁，於是試問另一個問題：「呢附近住咗咩人？」
A "In that direction,"|S the Cat|V said,|V waving|O its right *paw*|A round,|V "lives|S a Hatter:=「嗰個方向，」貓揮一揮右爪話，「住咗一個帽匠；
- and|A in that direction,"|V waving|O the other paw,|V "lives|S a March Hare.=嗰個方向，」佢揮一揮另一隻爪，「住咗一隻三月兔。
V Visit|O *either*|D you like:|S they|V 're|C both mad."=你鍾意探訪邊一個都可以：佢哋兩個都係瘋嘅。」`,
        w: [['ought', 39, ['應該', '驚', '曾經'], 'which way|to go from here', 'ought to 等於 should：應該。'], ['paw', 5, ['爪', '尾', '帽'], 'the Cat said, waving', '貓用嚟揮動、指路嘅，就係爪。'], ['either', 13, ['兩個是但一個', '兩個都唔好', '第三個'], 'they\'re both mad', '有兩個可以揀：帽匠或者三月兔。']],
        q: [['愛麗絲想去邊度？', '佢自己都唔知', '返屋企', '搵帽匠', 2], ['貓嘅回答好笑喺邊度？', '講咗等於冇講', '貓唔識講嘢', '佢指錯咗方向', 5], ['貓點樣形容嗰兩個鄰居？', '兩個都係瘋嘅', '兩個都好友善', '一個好一個壞', 9]] },
      { k: 'page', t: '福爾摩斯同十七級樓梯', from: 'A Scandal in Bohemia', by: 'Arthur Conan Doyle, 1891', head: 'Watson and Holmes', pic: 'pholmes', play: ['WATSON', 'HOLMES'], av: 'doc', vo: 'mg', b: `
B>- Quite so.|S You|V see,|- but|S you|V do not *observe*.|S The distinction|V is|C clear.=冇錯。你睇咗，但係你冇觀察。分別好清楚。
B>- For example,|S you|V have frequently seen|O the steps|D which lead up from the hall to this room.=例如，由大廳上嚟呢個房嘅樓梯，你成日見到。
A>- *Frequently*.=成日。
B>- How often?=幾成日？
A>- Well,|M some hundreds of times.=嗯，幾百次啦。
B>- Then|C how many|V are|S there?=咁，一共有幾多級？
A>- How many?|S I|V don't know.=幾多級？我唔知。
B>- Quite so!|S You|V have not observed.|- And yet|S you|V have seen.=冇錯！你冇觀察，不過你見到過。
B>S That|V is|C just my *point*.=我想講嘅就係呢點。
B>- Now,|S I|V know|O that there are seventeen steps,|- because|S I|V have both seen and observed.=我就知一共有十七級，因為我既見到，都觀察咗。`,
        w: [['observe', 40, ['留心觀察', '遵守規則', '閉上眼'], 'You see, but', 'but 轉彎：只係見到，冇留心。'], ['Frequently', 9, ['成日', '從來冇', '尋日'], 'some hundreds of times', '睇後面嘅答案：幾百次，即係成日。'], ['point', 8, ['重點', '尖端', '分數'], 'That is just my', 'my point 係「我想講嘅重點」。']],
        q: [['華生答唔出乜嘢？', '樓梯有幾多級', '房喺邊度', '福爾摩斯係邊個', 6], ['「see」同「observe」有乜嘢分別？', '見到同留心觀察', '冇分別', '日頭同夜晚', 0], ['樓梯有幾多級？', '十七級', '幾百級', '七級', 9]] },
      { k: 'page', t: '灰色嘅大草原', from: 'The Wonderful Wizard of Oz', by: 'L. Frank Baum, 1900', head: 'Chapter I. The Cyclone', pic: 'poz', b: `
S Dorothy|V lived|A in the midst of the great Kansas prairies,|M with Uncle Henry, who was a farmer, and Aunt Em, who was the farmer's wife.=桃樂絲住喺堪薩斯大草原嘅中央，同農夫亨利叔叔、農夫嘅老婆艾姆嬸嬸一齊。

M When Dorothy stood in the doorway and looked around,|S she|V could see|O nothing but the great gray *prairie*|A on every side.=桃樂絲企喺門口向四周睇，四面八方只見到灰色嘅大草原。
S Not a tree nor a house|V broke|O the broad sweep of flat country|D that reached to the edge of the sky in all directions.=冇一棵樹、一間屋打斷呢片平地，佢向四方伸展到天邊。
S The sun|V had *baked*|O the plowed land|A into a gray mass,|M with little cracks running through it.=太陽將犁過嘅地曬成灰色一片，上面滿係細裂縫。
S Even the grass|V was|C not green,|- for|S the sun|V had burned|O the tops of the long blades|M until they were the same gray color to be seen everywhere.=連草都唔係綠色，因為太陽曬焦咗長草嘅頂端，變成周圍都係嘅灰色。
- Once|S the house|V had been painted,|- but|S the sun|V blistered|O the paint|- and|S the rains|V washed|O it|A away,|- and now|S the house|V was|C as *dull* and gray as everything else.=屋以前上過油漆，但係太陽將油漆曬到起泡，雨水將佢沖走，而家間屋同其他一切同樣暗淡灰沉。`,
        w: [['prairie', 5, ['大草原', '大海', '城市'], 'flat country|grass', '四面都係平地同草。'], ['baked', 28, ['曬硬咗', '焗咗麵包', '淋濕咗'], 'The sun|little cracks', 'bake 平時係焗麵包。太陽好似焗爐，將地焗硬。'], ['dull', 24, ['暗淡嘅', '全新嘅', '嘈嘅'], 'gray as everything else', '同 gray（灰）放喺一齊：冇光彩。']],
        q: [['桃樂絲喺門口見到乜嘢？', '得灰色嘅草原', '好多樹同屋', '綠色嘅草地', 1], ['草點解唔係綠色？', '俾太陽曬焦', '啱啱下過雪', '俾人油咗漆', 4], ['呢段俾人乜嘢感覺？', '單調、荒涼', '熱鬧、歡樂', '緊張、驚險', 5]] },
      { k: 'page', t: '過閂：最著名嘅第一句', from: 'Pride and Prejudice', by: 'Jane Austen, 1813', head: 'Chapter I.', pic: 'ppride', b: `
S It|V is|C a truth universally acknowledged,|- that|S a single man in possession of a good *fortune*|V must be|C in want of a wife.=有一個舉世公認嘅真理：有錢嘅單身漢，一定需要一位太太。

- "My dear Mr. Bennet,"|V said|S his lady|A to him|M one day,|V "have|S you|V heard|O that Netherfield Park is *let* at last?"=「親愛嘅 Bennet 先生，」一日，太太對佢話，「你聽講咗未？Netherfield 莊園終於租出去咗。」
S Mr. Bennet|V replied|O that he had not.=Bennet 先生答話冇。
- "But|S it|V is,"|V returned|S she;|- "for|S Mrs. Long|V has just been|A here,|- and|S she|V told|O me|O all about it."=「真係租出去咗，」佢答，「Long 太太啱啱嚟過，全部話晒俾我知。」
S Mr. Bennet|V made|O no answer.=Bennet 先生冇作聲。
V "Do not|S you|V want to know|O who has taken it?"|V cried|S his wife,|M impatiently.=「你唔想知係邊個租咗咩？」太太唔耐煩地大叫。
S "You|V want to tell|O me,|- and|S I|V have|O no *objection* to hearing it."=「係你想話俾我知，而我唔反對聽一聽。」`,
        w: [['fortune', 13, ['財產', '壞脾氣', '大家庭'], 'in possession of a good', '「擁有」一筆好嘅……：好多錢。'], ['let', 8, ['租出去咗', '讓咗路', '拆咗'], 'who has taken it', '後面問邊個「攞下」咗佢：莊園租俾人咗。'], ['objection', 60, ['反對', '禮物', '時間'], 'You want to tell me', 'object 係反對。no objection：冇所謂，你話啦。']],
        q: [['第一句其實係乜嘢語氣？', '一本正經地講笑', '科學報告', '非常傷心', 0], ['Bennet 先生想知係邊個租嘅嗎？', '唔太在乎，但肯聽', '非常想知', '佢一早知', 6], ['太太點解咁興奮？', '可能有有錢人搬嚟', '佢想租嗰座莊園', '佢要搬走', 0]] }
    ],
    fm: { t: '故事書嘅一家', tip: ['樣好似，意思唔同', 'imaginary 係想像出嚟嘅，唔存在；imaginative 係好會想像。睇主角係「嘢」定係「有創意嘅人」。'], s: [
      [[['imagine', 'v', '想像'], ['imagination', 'n', '想像力'], ['imaginary', 'a', '想像出嚟嘅'], ['imaginative', 'a', '想像力豐富嘅']], 'As a child, she had an ___ friend that nobody else could see.', '佢細個嗰陣有一個想像出嚟嘅朋友，人哋都睇唔到。', 2, '人哋睇唔到：唔存在，係想像出嚟嘅。'],
      [[['mystery', 'n', '謎'], ['mysterious', 'a', '神秘嘅'], ['mysteriously', 'd', '神秘地'], ['mystify', 'v', '令人困惑']], 'The ring ___ disappeared during dinner.', '戒指喺晚飯期間神秘地消失咗。', 2, 'disappeared 係動詞，前面用副詞：點樣消失。'],
      [[['describe', 'v', '描述'], ['description', 'n', '描寫'], ['descriptive', 'a', '描寫生動嘅'], ['indescribable', 'a', '難以形容嘅']], 'The first chapter is a long ___ of the house.', '第一章係對屋嘅長篇描寫。', 1, 'a long 後面要一樣嘢：一段描寫。'],
      [[['beauty', 'n', '美'], ['beautiful', 'a', '靚嘅'], ['beautifully', 'd', '優美地'], ['beautify', 'v', '美化']], 'The song was ___ sung.', '嗰首歌唱得好優美。', 2, 'was sung 已經完整，中間加副詞講點樣唱。'],
      [[['wonder', 'v', '想知'], ['wonderful', 'a', '美妙嘅'], ['wonderfully', 'd', '美妙地'], ['wondrous', 'a', '奇妙嘅']], 'I ___ who left this letter at my door.', '我想知係邊個將信放喺我門前。', 0, 'I 後面要動詞：wonder 係「想知」。'],
      [[['dark', 'a', '黑暗嘅'], ['darkness', 'n', '黑暗'], ['darken', 'v', '變暗'], ['darkly', 'd', '陰沉地']], 'The sky began to ___ before the storm.', '風暴之前，天空開始變暗。', 2, 'to 後面要動詞：dark ＋ en ＝ 變暗。']] },
    fo: { t: '一本書嘅檔案', head: "Alice: A Reader's Note", from: 'BOOK CORNER', pic: 'book cat', tip: ['讀書評，先分三疊', '出版年份、作者真名查得到。No other 同 should 係評論嘅人自己嘅睇法。Some readers say 係轉述。'], b: `
The book was first published in 1865.=呢本書 1865 年首次出版。
Its author, Lewis Carroll, was really called Charles Dodgson.=作者 Lewis Carroll，真名叫 Charles Dodgson。
No other children's book is so strange and so wise.=冇另一本兒童書，咁古怪又咁有智慧。

He first told the story to three sisters on a boat.=佢最初喺細船上，將故事講俾三姊妹聽。
Some readers say that the Cat is the only sane one.=有啲讀者講，得嗰隻貓先係清醒嘅。
You should read it twice, once as a child and once as an adult.=你應該讀兩次：細個嗰陣一次，長大後一次。`,
      s: [[0, 'in 1865', '翻開版權頁就查得到。'], [0, 'was really called', '作者嘅真名有記錄可查。'], [1, 'No other', '「冇另一本」係評論人嘅讚美。'], [0, 'three sisters on a boat', '作者嘅日記同信件都有記錄。'], [2, 'Some readers say', '係其他讀者嘅講法，作者轉述。'], [1, 'should', 'should：作者嘅建議，唔係事實。']] },
    ag: { t: '去讀原著啦', head: 'Read the Original', from: 'THE LAST PAGE', pic: 'book star', tip: ['最後一次：六句，五種份工', '先搵 So try，佢就係主張。再睇 In the book 係證據，worry 係反方，But 係回應。'], b: `
A film shows you one face, but a book lets you imagine your own.=電影只俾你一張面，書就俾你自己想像。
In the book, Dorothy's magic shoes are silver, not red.=喺書入面，桃樂絲嘅魔法鞋係銀色嘅，唔係紅色。
So try the original, even if your English is not perfect.=所以，就算你嘅英文唔完美，都試吓讀原著啦。

Many learners worry that old books are too hard.=好多學習嘅人擔心，舊書太難。
But you have just read a page of Jane Austen.=但係，你啱啱先讀咗一頁 Jane Austen。
Old books also let you hear voices from two hundred years ago.=舊書仲俾你聽到二百年前嘅聲。`,
      s: [[1, 'lets you imagine', '講出讀書嘅好處：理由。'], [2, 'In the book', '由書入面攞出嚟嘅例子：證據。'], [0, 'So try', 'So 帶出結論：呢個就係主張。'], [3, 'Many learners worry', '擔心太難：反方嘅聲。'], [4, 'But', 'But：用你啱啱做到嘅事嚟回應。'], [1, 'also', 'also：再加一個理由。']] },
    wd: [
      { n: '故事入面嘅人物同地方', w: ['prince|S|王子|The prince was tired of dancing.|王子厭倦咗跳舞。', 'witch|S|女巫|The witch lived in the forest.|女巫住喺森林入面。', 'giant|S|巨人|The giant could not find his shoe.|巨人搵唔到佢嘅鞋。', 'servant|S|僕人|The servant opened the gate.|僕人打開大門。', 'beast|S|野獸|The beast had kind eyes.|嗰隻野獸有一雙善良嘅眼。', 'palace|O|宮殿|They built a palace of ice.|佢哋用冰建咗一座宮殿。', 'throne|A|王座|A cat was asleep on the throne.|一隻貓瞓喺王座上。', 'cottage|A|細屋|He lives in a cottage by the sea.|佢住喺海邊嘅細屋。'] },
      { n: '寫書嘅字', w: ['novel|O|長篇小說|She is writing her third novel.|佢寫緊第三本小說。', 'fiction|O|虛構故事|I prefer fiction to history.|比起歷史，我更加鍾意虛構故事。', 'poetry|O|詩歌|He reads poetry on the train.|佢喺火車上讀詩。', 'literature|O|文學|She teaches English literature.|佢教英國文學。', 'plot|S|情節|The plot is hard to follow.|情節好難跟得上。', 'narrator|S|敍述者|The narrator is a dog.|敍述者係一隻狗。', 'edition|S|版本|This is the first edition.|呢個係第一版。', 'verse|O|一段詩|I only know the first verse.|我只記得第一段。'] },
      { n: '氣氛', w: ['atmosphere|S|氣氛|The atmosphere was warm.|氣氛好暖。', 'mystery|S|謎|His past is a mystery.|佢嘅過去係個謎。', 'shadow|S|影|A shadow moved behind the curtain.|窗簾後面有影郁緊。', 'fate|S|命運|Fate brought them together.|命運將佢哋帶到一齊。', 'magic|O|魔法|Do you believe in magic?|你相信魔法嗎？', 'curse|O|詛咒|Only a song can break the curse.|得一首歌可以破解詛咒。', 'sorrow|O|悲傷|Her eyes were full of sorrow.|佢嘅眼入面充滿悲傷。', 'delight|O|喜悅|He shouted with delight.|佢開心得大叫。'] },
      { n: '老書常見嘅字', w: ['upon|A|喺…上面|She sat upon a rock.|佢坐喺一嚿石頭上。', 'dreadful|C|得人驚嘅|What a dreadful noise!|幾得人驚嘅聲音！', 'seldom|M|好少|He seldom spoke.|佢好少講嘢。', 'weary|C|攰嘅|The horse was weary.|嗰匹馬攰咗。', 'merry|C|快樂嘅|They were a merry group.|佢哋係一羣快樂嘅人。', 'gaze|V|望實|She gazed at the sea.|佢望實住大海。', 'wander|V|遊蕩|We wandered through the old town.|我哋喺舊城遊蕩。', 'indeed|M|的確|It was indeed a long journey.|嗰的確係漫長嘅旅程。'] }
    ]
  });
})(window.ENG_ROUTE);
