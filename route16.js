/* ENG Studio 第十六程教材「大人的世界」：第 91–96 站、估字第 91–96 招、閱讀 30 篇、字庫 24 組、強弱尺 6 課、二合一 6 課、重音 6 課
   格式同 route.js 一樣（句型 95–100 喺 data.js）。人名、公司、地方都係虛構；真資料寫之前對過兩個來源（金剛組、寄錯咗嘅離職電郵、一萬步、Fauja Singh、新郎橡樹、1477 年情人節信、ELIZA、律師同假案例、Toy Story 2、巴黎聖母院蜜蜂、聖墓教堂嘅梯同鎖匙、哥斯達黎加冇軍隊、廣島被爆樹木、Wojtek 熊）；第 95 站第 3 篇係 King James 版聖經原文，英文一字都唔好改
   第十六程字庫揀字：用 wordfreq 最常用 5,000 字對返 App，揀「最常用但未教」嘅先
   文件多咗六款：orgc 公司架構圖（tree 三層 [職位, 人名]，人名空＝未有人）、gymc 訓練卡（cells [動作, 份量]）、lovep 交友檔案（no 年紀同職業、tags、heads 三段）、
     aibot AI 助手（五段：指令、草稿、再指令、草稿、細字）、holyv 參觀須知（heads 三個地方）、fcard 戰地明信片（cut 劃咗嘅句子編號）
   一站一個 S(站號, {…})：st、tr、tx、wd 同之前一樣；
     gd 強弱尺 { t, tip, s [[量乜, [[英,中]×3 由弱到強], 邊個啱（由 0 起）, 英文 *字*, 中文, 解釋]×6] }
     jn 二合一 { t, tip, s [[[英,中] 短句一, [英,中] 短句二, [[合成句 *連接*, 中文]×3（第一個啱）], 解釋]×6] }
     hv 重音 { t, tip, s [[字, 'pro-duc-tion', 邊截大聲（由 0 起）, 中文, 英文 *字*, 中文, 解釋]×6] }
   ⚠ 進度用編號儲存：可以改字，唔好掉轉次序；改咗英文要補錄音 */
(R => {
  R.scales = {}; R.joins = {}; R.beats = {};
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.scales[n] = m.gd; R.joins[n] = m.jn; R.beats[n] = m.hv; };

  /* ═════ 第 91 站 大公司 ═════ */
  S(91, {
    st: { n: '大公司', can: '看得懂公司架構圖、內部通告和年報裏的大詞；知道誰管誰、公司發生了什麼事', st: [95], art: 's91',
      more: ['三個字意思相近，哪個最強', '兩句短的，合成一句長的', '長字不用怕，找最大聲那一截'] },
    tr: { n: '兩頭剝開', idea: '長字多數是一個熟字，前後各加一塊。先拿走前面的 un-、re-、mis-，再拿走後面的 -ment、-ation、-able，中間那個就是你認得的字。',
      ex: ['Two hundred people face *unemployment* when the factory closes.', 'employ 是僱用，前面 un- 是「不」，後面 -ment 變名詞：沒有人僱用，即是失業。', 'when the factory closes'],
      l: [
        { n: '公司裏的長字', s: [
          ['The *reorganisation* means new teams, new desks and new bosses.', '重組之後，會有新的團隊、新的座位和新的上司。', ['重組', '年會', '罷工'], 'new teams, new desks and new bosses', 'organise 是組織，re- 是再一次：重新組織。'],
          ['Because of *mismanagement*, nobody knew where the money went.', '因為管理不善，沒有人知道錢去了哪裏。', ['管理不善', '天氣太差', '加了人工'], 'nobody knew where the money went', 'manage 是管理，mis- 是做錯，-ment 變名詞。'],
          ['We are a *multinational*, with offices in forty countries.', '我們是跨國公司，在四十個國家有辦公室。', ['跨國公司', '小店', '政府部門'], 'offices in forty countries', 'nation 是國家，multi- 是很多：很多國家。'],
          ['She was *overqualified*: a doctor of science does not need to make coffee.', '她資歷太高：理學博士不用來泡咖啡。', ['資歷太高', '年紀太小', '遲到了'], 'a doctor of science', 'qualify 是合資格，over- 是太多：好得過了頭。'],
          ['The two offices work *independently*. Neither asks the other for help.', '兩間辦公室各自運作，誰也不找誰幫忙。', ['各自獨立地', '整晚不停地', '客客氣氣地'], 'Neither asks the other', 'depend 是依靠，in- 是不，-ly 是怎樣做：不靠別人。'],
          ['There was a *disagreement* about money, and they stopped talking.', '他們為了錢意見不合，從此不說話。', ['意見不合', '簽了合約', '一起慶祝'], 'they stopped talking', 'agree 是同意，dis- 是不：不同意。']] },
        { n: '報告裏的長字', s: [
          ['Sales were *unpredictable*: up on Monday, down on Tuesday.', '銷情無法預測：星期一升，星期二跌。', ['無法預測的', '非常好的', '沒有人看的'], 'up on Monday, down on Tuesday', 'predict 是預測，un- 是不，-able 是可以：不可以預測。'],
          ['The new plan was *unsuccessful*, so we went back to the old one.', '新計劃失敗了，所以我們用回舊的。', ['失敗的', '很貴的', '祕密的'], 'we went back to the old one', 'success 是成功，un- 是不：不成功。'],
          ['The *underpayment* was found in May, and staff got the missing money in June.', '五月發現少付了工資，六月員工收到欠他們的錢。', ['付少了錢', '付多了錢', '忘了簽名'], 'got the missing money', 'pay 是付錢，under- 是不夠：付得不夠。'],
          ['Please stop the *unnecessary* printing. We all have screens.', '請不要再做不必要的列印，我們人人都有屏幕。', ['不必要的', '彩色的', '免費的'], 'We all have screens', 'necessary 是必要，un- 是不：可以不做。'],
          ['His *irresponsible* joke cost the company a million dollars.', '他那個不負責任的笑話，令公司損失一百萬。', ['不負責任的', '很好笑的', '很長的'], 'cost the company a million dollars', 'responsible 是負責任，ir- 是不。'],
          ['Ann leaves on Friday, and her *replacement* starts on Monday.', 'Ann 星期五離開，接替她的人星期一上班。', ['接替的人', '新的座位', '告別會'], 'Ann leaves on Friday', 'place 是位置，re- 是再：再填滿那個位置的人。']] }] },
    tx: [
      { k: 'orgc', t: '公司架構圖', from: 'GREENWAVE GROUP', head: 'Who Reports to Whom', no: 'From 1 March', tree: [['Chief Executive', 'Rosa Lind'], ['Deputy', 'Sam Okoro'], [['Finance', 'Ivy Chan'], ['Sales', 'Leo Marsh'], ['Personnel', '']]], b: `
M From the first of March,|S our four *divisions*|V will become|C three.=由三月一日起，我們四個部門會變成三個。
S Marketing and Sales|V are joining together|A under Leo Marsh.=市場部和銷售部會合併，由 Leo Marsh 帶領。

S The three heads|V will *report to*|O Sam, the new deputy.=三位部門主管，會向新任副手 Sam 匯報。
S Sam|V reports|- to Rosa.|S Rosa|V reports|- to nobody,|M except perhaps her mother.=Sam 向 Rosa 匯報。Rosa 不用向誰匯報，也許除了她媽媽。

S The head of Personnel|V retires|M in April,|- so|S that box|V is|C empty.=人事部主管四月退休，所以那一格是空的。
V Could|S it|V be|C you?|V Send|O your name|A to Rosa|M by Friday.=會是你嗎？星期五前，把你的名字交給 Rosa。

S No jobs|V will be lost.|S Only the lines|V are moving.=不會有人失去工作，只是那些線移動了。
S Your desk, your pay and the bad coffee|V will *remain*|C the same.=你的座位、你的人工和那難喝的咖啡，都會維持不變。`,
        w: [['divisions', 5, ['部門', '數學題', '分店'], 'Marketing and Sales', '下一句舉了例子：市場部、銷售部，都是公司的部門。'], ['report to', 8, ['向他匯報，由他管', '寫報告', '投訴他'], 'the new deputy', '在公司裏，你向誰匯報，誰就是你的上司。'], ['remain', 15, ['維持', '離開', '提醒'], 'the same|No jobs will be lost', '前面說沒有人失去工作，座位、人工也一樣：不變。']],
        q: [['三月之後有多少個部門？', '三個', '四個', '兩個', 0], ['Leo 的上司是誰？', 'Sam', 'Rosa', 'Ivy', 2], ['哪個職位未有人做？', '人事部主管', '副手', '財務部主管', 4]] },
      { k: 'talk', t: '有蛋糕的會議', av: 'staff', pic: 'cake', vo: 'mf', b: `
A>- Excuse me.|V Is|S this|C the *management* meeting?=請問，這裏是管理層會議嗎？
B>S I|V think so.|V Sit down.|S They|V have|O cake.=我想是吧。坐下吧，有蛋糕吃。
A>S I|V 'm|C new.|S I|V work|A in Finance.|- And you?=我是新來的，在財務部工作。你呢？
B>S I|V 'm not|C sure.|S My department|V has changed|O its name|M three times|M this year.=我不太肯定。我的部門今年改了三次名。
A>C Who|V is|S your boss?=你的上司是誰？
B>S He|V *resigned*|M in May.|S Nobody|V has noticed.=他五月辭職了，沒有人發現。
A>- So|O what|V do|S you|V do|M all day?=那你整天做什麼？
B>S I|V go|A to meetings.|S I|V *nod*.|S I|V write|O things|V down.=我去開會。我點頭。我把東西寫下來。
A>- Careful!|S That woman|V is looking|A at us.=小心！那個女人在看着我們。
B>S She|V 's|C the chief executive.|V Smile|- and|V write|O "cake".=她是行政總裁。微笑，然後寫下「蛋糕」。`,
        w: [['management', 14, ['管理層', '電話', '經紀'], 'the chief executive|meeting', '連行政總裁都在：這是上司們的會議。'], ['resigned', 22, ['辭職', '升職', '簽了名'], 'Nobody has noticed', '人走了，也沒有人發現。re- 加 sign（簽名）：簽紙不做了。'], ['nod', 72, ['點頭', '睡覺', '唱歌'], 'go to meetings', '開會時不說話，最常做的動作：上下點頭。']],
        q: [['女同事為什麼來開會？', '有蛋糕吃', '她是上司', '她要發言', 1], ['她的上司去了哪裏？', '五月辭職了', '去了買蛋糕', '在房間裏', 5], ['最後那個女人是誰？', '行政總裁', '新同事', '蛋糕店的人', 9]] },
      { k: 'mail', t: '我們要合併了', from: 'Rosa Lind, Chief Executive', sub: 'We are joining with Northgate', pic: 'building hand', b: `
- Dear colleagues,=各位同事：
S You|V may have seen|O the news|M this morning.|S It|V is|C true.=你們今早可能看到新聞了。是真的。
M On the first of June,|S Greenwave and Northgate|V will *merge*|- and|V become|C one company.=六月一日，Greenwave 和 Northgate 會合併成一間公司。
S The new *headquarters*|V will be|A in Lisbon,|- but|S nobody|V has to move.=新總部會在里斯本，但沒有人需要搬。
S I|V know|O the first question in your mind:|- "Is|S my job|C safe?"=我知道你們心裏第一個問題：「我的工作保得住嗎？」
S Most jobs|V will not change.|S About thirty|V will.=大部分職位不變，大約三十個會變。
S We|V will speak|- to those people|M this week, face to face.=這個星期，我們會當面跟那些同事談。
M Until then,|V please do not talk|- to the *press*.=在此之前，請不要向記者說話。
S Personnel|V will hold|O an open meeting|M on Thursday at three.=人事部星期四三點會舉行公開會議。
V Bring|O your hardest questions.=把最難的問題帶來。
- Rosa=Rosa`,
        w: [['merge', 5, ['合併', '關門', '搶先'], 'become one company', '兩間變成一間：合併。'], ['headquarters', 24, ['總部', '四分一', '頭痛'], 'The new|in Lisbon', 'head 是頭，quarters 是地方：公司的頭在那裏。'], ['press', 8, ['記者、傳媒', '按鈕', '熨斗'], 'talk to|seen the news', '不要跟誰說話？寫新聞的人。']],
        q: [['多少個職位會變？', '大約三十個', '全部', '沒有', 5], ['受影響的人怎樣知道？', '公司當面告訴他們', '看新聞', '收到電郵', 6], ['星期四三點有什麼？', '公開會議', '告別會', '搬去里斯本', 8]] },
      { k: 'news', t: '寄給所有人的離職電郵', head: 'The Goodbye Email That Went to Everyone', pic: 'wrongmail', b: `
M One Friday in April 2012,|S a worker|V was leaving|O a big investment company.=2012 年 4 月一個星期五，一間大型投資公司有一位員工要離開。
S *Personnel*|V wrote|O the usual goodbye email.=人事部寫了一封例行的離職電郵。
S It|V told|O the reader|N to give back company property and to keep company secrets.=電郵叫收件人交還公司的東西，又要守住公司的祕密。
S It|V was meant|- for one person.|S It|V went|A to all 1,300 staff,|A around the world.=它本來只給一個人，結果去了全球一千三百名員工那裏。

M For twenty-five minutes,|S people|V wondered|N if they still had a job.=有二十五分鐘，大家都在想自己還有沒有工作。
M Then|S a second email|V arrived.|S The company|V *apologised*:|S it|V was|C a mistake in the office.=然後第二封電郵來了。公司道歉：是辦公室弄錯了。
S The first email|V never *actually* said|N "you are fired", the company explained.=公司解釋，第一封電郵其實從沒說過「你被解僱了」。
S It|V only said|N what people must do when they go.=它只說了離職的人要做什麼。

V Read|O an email|M twice|M before you panic.=收到電郵，看兩次才驚慌。
V Read|O the "To" line|M twice|M before you send.=寄出電郵，先看兩次「收件人」。`,
        w: [['Personnel', 5, ['人事部', '私人的事', '郵差'], 'goodbye email|a worker was leaving', '有人離職，由哪個部門寫信？管員工的那個。'], ['apologised', 22, ['道歉', '恭喜', '生氣'], 'it was a mistake', '公司弄錯了，所以要說對不起。'], ['actually', 41, ['其實', '立即', '大聲地'], 'the company explained', '大家以為是這樣，公司出來解釋真相：其實沒有說過。']],
        q: [['那封電郵本來給多少人？', '一個人', '二十五人', '一千三百人', 3], ['第一封電郵說了什麼？', '離職的人要做的事', '所有人被解僱', '公司要關門', 7], ['作者最後勸你什麼？', '看清楚才驚慌，才寄出', '不要用電郵', '早點辭職', 8]] },
      { k: 'feat', t: '過關：一千四百歲的公司', from: 'WORK & PEOPLE', head: 'The Company That Lived for 1,400 Years', sub: 'It built one temple. Then it built it again, and again, and again.', by: 'Alma Reyes', pic: 'kongo', pull: 'Do one thing, and do it for a very long time.', b: `
M In the year 578,|S a prince in Japan|V wanted|N to build a great temple.=公元 578 年，日本一位王子想建一座宏偉的寺廟。
S Nobody there|V knew how,|- so|S three *carpenters*|V were brought|A from across the sea.=當地沒有人懂得怎樣做，於是從海的另一邊請來三位木匠。
S One of them|V stayed.|S His company, Kongo Gumi,|V is often called|C the oldest in the world.=其中一位留了下來。他的公司「金剛組」，常被稱為世上最古老的公司。

S The temple|V burned down|M again and again.|M Each time,|S the same family|V built|O it|A back up.=寺廟一次又一次燒毀，每次都由同一個家族重建。
S The eldest son|V did not always lead the company.|S The family|V chose|O the best person.=帶領公司的不一定是長子，家族會選最合適的人。
S The business|V lived through|O wars, earthquakes and some forty *generations*.=這門生意，經歷過戰爭、地震，傳了大約四十代。
M In the Second World War,|S nobody|V ordered|O temples.|S They|V made|O wooden boxes for the dead.=第二次世界大戰時，沒有人要建寺廟，他們就替死者造木箱。

M Then,|M in the 1980s,|S the company|V made|O a very modern mistake.=然後，在八十年代，公司犯了一個很現代的錯誤。
S It|V *borrowed*|O a mountain of money|- and|V bought|O land.=它借了一大筆錢買地。
S The price of land|V fell.|S The debt|V did not.=地價跌了，債卻沒有跌。
M In 2006,|S a larger company|V took over|O the business.=2006 年，一間更大的公司接管了這門生意。

S The name|V is|A still there,|- and|S its carpenters|V still build|O temples|M today.=名字仍然在，那些木匠今天也仍然在建寺廟。
S Perhaps|S the lesson|V is|C old too.=也許，這個教訓也很古老。
V Do|O one thing,|- and|V do|O it|M for a very long time.=只做一件事，並且做很久很久。`,
        w: [['carpenters', 48, ['木匠', '地毯商人', '軍人'], 'build a great temple', '要建木造的寺廟，就要找造木的人。'], ['generations', 21, ['代（人）', '發電機', '分店'], 'some forty|wars, earthquakes', '一千四百年，父傳子，傳了四十多次。'], ['borrowed', 22, ['借了', '賺了', '埋了'], 'The debt did not', '後面有 debt（債）：錢是借回來的。']],
        q: [['公司為什麼成立？', '王子要建寺廟', '家族想賣地', '戰爭要造船', 0], ['誰可以帶領這間公司？', '最合適的人', '一定是長子', '王子', 4], ['公司為什麼出事？', '借錢買地，地價跌了', '寺廟燒毀了', '木匠都走了', 8]] }
    ],
    wd: [
      { n: '公司的部分', w: ['management|S|管理層；管理|Management wants a word with you.|管理層想跟你談談。', 'division|O|部門；分開|She runs a regional division.|她管理一個地區部門。', 'headquarters|A|總部|She was called to headquarters.|她被叫去總部。', 'administration|S|行政；政府|Regional administration will send you a pass.|地區行政部會寄通行證給你。', 'personnel|C|人事部；人員|This is an internal personnel question.|這是內部的人事問題。', 'finance|S|財務；金融|Finance says no again.|財務部又說不行。', 'corporate|C|公司的|I do not own an appropriate corporate suit.|我沒有合適的上班西裝。', 'organisation|S|機構；組織|It is a small organisation with a big heart.|這是個很有心的小機構。'] },
      { n: '誰高誰低', w: ['senior|C|高級的；年長的|Two senior people have left.|兩位高層離開了。', 'junior|C|初級的|A typical junior clerk knows everything.|典型的初級文員，什麼都知道。', 'deputy|S|副手|His deputy does all the work.|工作全由他的副手做。', 'secretary|S|祕書；部長|Leave it with my secretary.|交給我的祕書就可以。', 'commissioner|S|專員；處長|The police commissioner took the bus.|警務處長坐了巴士。', 'fellow|C|同伴的；傢伙|She thanked her dedicated fellow workers.|她多謝盡心盡力的同事。', 'professional|C|專業的|He is a dedicated professional.|他是位盡心盡力的專業人士。', 'assistant|S|助理|My most recent assistant was a parrot.|我最近一任助理是隻鸚鵡。'] },
      { n: '公司會做的事', w: ['appoint|V|委任|They will appoint a new boss.|他們會委任新上司。', 'acquire|V|收購；取得|He acquired great wealth from tea.|他靠茶葉得到巨大財富。', 'operate|V|營運；操作；做手術|They must operate now. It needs immediate action.|他們現在就要做手術，這要立即行動。', 'extend|V|延長|They want to extend the introduction.|他們想把引言加長。', 'implement|V|執行|They will implement the new legislation in June.|他們六月會執行新法例。', 'participate|V|參與|Prepare before you participate.|參加之前要先準備。', 'contribute|V|貢獻；捐出|Everyone can contribute to the task.|每個人都可以為這件工作出力。', 'merge|V|合併|It is an internal matter until we merge.|合併之前，這是內部事務。'] },
      { n: '年報裏的大詞', w: ['development|S|發展|Development in this sector is slow.|這個行業發展緩慢。', 'production|S|生產|Domestic production of rice is down.|國內的米產量下跌。', 'performance|S|表現；演出|Your recent performance was excellent.|你最近的表現非常好。', 'output|O|產量；輸出|Our initial output was small.|我們最初的產量很小。', 'range|O|範圍；系列|They sell a wide range of tea.|他們賣很多種茶。', 'standard|O|標準；標準的|We test it to ensure a high standard.|我們會測試，確保水準。', 'overall|C|整體的|Her overall wealth is a secret.|她的總財富是個祕密。', 'primary|C|主要的；最初的|Our primary goal is sleep.|我們的主要目標是睡覺。'] }
    ],
    gd: { t: '上班的一天', tip: ['看情況，再選強弱', '意思相近的字，力度可以差很遠。fine、good、excellent 都是好，但你聽得出哪個最好。看看句子裏發生了什麼事，就知道要用多強的字。'], s: [
      ['房間有多滿', [['empty', '空的'], ['half full', '半滿'], ['packed', '擠滿了']], 1, 'There were ten chairs and five people, so the room was *half full*.', '有十張椅、五個人，所以房間半滿。', '十張坐了五張：正好一半。'],
      ['有多常發生', [['rarely', '很少'], ['often', '經常'], ['constantly', '不停地']], 2, 'The phone rings *constantly*. I cannot finish one sentence.', '電話響個不停，我連一句話也說不完。', '連一句話也說不完：一直響，沒有停過。'],
      ['有多滿意', [['satisfied', '滿意'], ['pleased', '高興'], ['delighted', '非常高興']], 0, 'The work is correct, so she is *satisfied*. She did not smile.', '工作沒有錯，所以她滿意。她沒有笑。', '沒有錯，但也沒有笑：只是合格的滿意。'],
      ['有多重要', [['useful', '有用'], ['important', '重要'], ['essential', '必不可少']], 2, 'A pass is *essential*: without it, no door will open.', '通行證必不可少：沒有它，一道門也打不開。', '沒有就什麼都做不到：最強的那個。'],
      ['升了多少', [['edged up', '微升'], ['rose', '上升'], ['soared', '急升']], 0, 'Sales *edged up* from 1,000 to 1,004.', '銷量由 1,000 微升至 1,004。', '只多了四件：edge 是邊，移了一點點。'],
      ['有多忙', [['free', '有空'], ['busy', '忙'], ['swamped', '忙得透不過氣']], 1, 'I am *busy* until three, but I can see you at four.', '我三點前都忙，但四點可以見你。', '三點前忙，四點就有空：還未忙到透不過氣。']] },
    jn: { t: '兩張便條', tip: ['先想兩句有什麼關係', '長句多數是兩句短句合成的：因為、雖然、之後、那個。先問自己兩件事有什麼關係，再看長句用哪個小字。拆得開，又合得回，長句就難不到你。'], s: [
      [['The manager was ill.', '經理病了。'], ['Her deputy ran the meeting.', '她的副手主持會議。'], [['The manager was ill, *so* her deputy ran the meeting.', '經理病了，所以由副手主持會議。'], ['The manager was ill *because* her deputy ran the meeting.', '經理病了，因為副手主持了會議。'], ['The manager ran the meeting *although* her deputy was ill.', '雖然副手病了，經理仍主持會議。']], '先病，才要別人代替：so 帶出結果。'],
      [['Sales went up.', '銷量升了。'], ['Profits went down.', '利潤跌了。'], [['*Although* sales went up, profits went down.', '雖然銷量升了，利潤卻跌了。'], ['Sales went up *because* profits went down.', '銷量升了，因為利潤跌了。'], ['Sales *and* profits both went down.', '銷量和利潤都跌了。']], '一升一跌，不是你預計的：although。'],
      [['We have an office in Porto.', '我們在波圖有辦公室。'], ['It opened in May.', '它在五月開張。'], [['We have an office in Porto *that* opened in May.', '我們在波圖有一間五月開張的辦公室。'], ['We will open an office in Porto *before* May.', '我們五月前會在波圖開辦公室。'], ['We closed our office in Porto *in* May.', '我們五月關了波圖的辦公室。']], 'It 就是 office：用 that 把後面那句掛上去。'],
      [['Leo is an engineer.', 'Leo 是工程師。'], ['Leo runs the factory.', 'Leo 管理工廠。'], [['Leo, *an engineer*, runs the factory.', '工程師 Leo 管理工廠。'], ['Leo runs the factory *for* an engineer.', 'Leo 替一位工程師管理工廠。'], ['Leo wants an engineer *to* run the factory.', 'Leo 想找工程師管理工廠。']], '同一個人，不用說兩次：夾在兩個逗號中間。'],
      [['He finished the report.', '他寫完報告。'], ['Then he went home.', '然後他回家。'], [['*After* finishing the report, he went home.', '寫完報告後，他就回家了。'], ['He went home *before* finishing the report.', '他未寫完報告就回家了。'], ['He finished the report *at* home.', '他在家裏寫完報告。']], '先寫完，後回家：after 加 ing。'],
      [['Do not come to the office.', '不要來辦公室。'], ['Join us by phone.', '打電話參加。'], [['*Instead of* coming to the office, join us by phone.', '不用來辦公室，打電話參加就可以。'], ['*After* coming to the office, join us by phone.', '來到辦公室之後，再打電話參加。'], ['Come to the office *and* join us by phone.', '來辦公室，並且打電話參加。']], '不做這樣，改做那樣：instead of。']] },
    hv: { t: '看尾巴，找聲音', tip: ['每個長字，只有一截最大聲', '英文長字不是每截一樣大聲。有一截會讀得長、讀得清楚，其他的又短又輕。尾巴是 -tion 的字，最大聲那截就在它前面。聽不清楚整個字也不要緊，捉住那一截就認得出。'], s: [
      ['production', 'pro-duc-tion', 1, '生產', 'The *production* line has stopped.', '生產線停了。', '-tion 前一截最大聲：DUC。'],
      ['administration', 'ad-min-is-tra-tion', 3, '行政', 'Ask *administration* for a new key.', '向行政部拿一條新鑰匙。', '再長也一樣，看 -tion 前面：TRA。'],
      ['management', 'man-age-ment', 0, '管理', 'Good *management* is quiet.', '好的管理是安靜的。', '-ment 不會搶聲。manage 的 MAN 最大聲。'],
      ['development', 'de-vel-op-ment', 1, '發展', 'We are waiting for the next *development*.', '我們在等下一步發展。', '跟 develop 一樣：VEL 最大聲。'],
      ['corporation', 'cor-po-ra-tion', 2, '大公司', 'A *corporation* bought our street.', '一間大公司買下了我們整條街。', '-tion 前一截：RA。'],
      ['deputy', 'dep-u-ty', 0, '副手', 'The *deputy* has the only key.', '唯一的鑰匙在副手那裏。', '三截的名詞，很多時第一截最大聲：DEP。']] }
  });

  /* ═════ 第 92 站 健身 ═════ */
  S(92, {
    st: { n: '健身', can: '看得懂訓練卡、動作說明和健身文章；知道做幾組、每組幾次、姿勢要怎樣', st: [96], art: 's92',
      more: ['由有點累，到累得站不起來', '把兩個動作合成一句', '長字的尾巴 -ical、-ity，聽前面那截'] },
    tr: { n: '看動作，猜感覺', idea: '說身體感覺的字很難查得明白，但前後總有動作。先問：做完這件事，身體會怎樣？走不動、按著不放、睡不着，都已經把感覺告訴你。',
      ex: ['My legs were so *sore* that I walked downstairs backwards.', '下樓梯都要倒着走：雙腿一定很痛。', 'walked downstairs backwards'],
      l: [
        { n: '做完會怎樣', s: [
          ['I slept on a bad pillow. Now my neck is *stiff* and I can only look left.', '我睡了一個不好的枕頭，現在脖子僵硬，只能向左看。', ['僵硬的', '很長的', '乾淨的'], 'can only look left', '脖子轉不動，只能看一邊：僵硬。'],
          ['He ran up nine floors and could not speak. He was *out of breath*.', '他跑上九樓，說不出話來，上氣不接下氣。', ['喘不過氣', '迷了路', '沒有錢'], 'could not speak', '一口氣跑九層，說不出話：在喘氣。'],
          ['Two days after her first class, she still *ached* all over.', '上完第一堂兩天後，她仍然渾身酸痛。', ['酸痛', '發光', '出汗'], 'Two days after her first class', '第一次做運動，兩天後仍有感覺：酸痛。'],
          ['His hands were *shaking* so much that he spilled the tea.', '他雙手抖得厲害，把茶也灑了。', ['發抖', '發熱', '拍手'], 'spilled the tea', '拿着茶也會灑：手在抖。'],
          ['She was *exhausted*. She fell asleep with one shoe on.', '她累透了，還穿着一隻鞋就睡着了。', ['累透了', '很興奮', '很餓'], 'fell asleep with one shoe on', '鞋也未脫完就睡着：累到極點。'],
          ['After a swim and a hot shower, I felt *refreshed* and ready to work.', '游過泳、洗過熱水澡，我覺得精神一振，可以開始工作。', ['精神一振', '頭很痛', '很生氣'], 'ready to work', 'fresh 是新鮮，re- 是再：整個人像新的一樣。']] },
        { n: '身體在說話', s: [
          ['His face went *pale*, so we made him sit down with his head low.', '他臉色發白，我們就叫他坐下，把頭放低。', ['發白', '發紅', '變胖'], 'made him sit down with his head low', '快要暈倒的人，臉上沒有血色。'],
          ['She *limped* home with one hand on her bad knee.', '她一手按着痛的膝蓋，一拐一拐地走回家。', ['一拐一拐地走', '跳舞', '開車'], 'one hand on her bad knee', '膝蓋痛，走路就會一高一低。'],
          ['His cheeks were *flushed*, as if he had run all the way.', '他雙頰通紅，好像一路跑過來。', ['通紅的', '冰冷的', '乾的'], 'as if he had run all the way', '跑完步，臉會怎樣？又熱又紅。'],
          ['The bag *strained* her back, and she could not stand up straight for a week.', '那個袋令她拉傷背部，整個星期都站不直。', ['拉傷', '保護', '弄濕'], 'could not stand up straight for a week', '拿太重的東西，之後站不直：拉傷了。'],
          ['He *winced* when the doctor touched his foot.', '醫生碰他的腳時，他痛得皺了一下眉。', ['痛得皺眉', '笑出聲', '睡着了'], 'touched his foot', '碰到痛的地方，臉會縮一縮。'],
          ['By the last mile she was *drained*, like a phone with no power left.', '到最後一里，她力氣全用光了，像一部沒電的電話。', ['力氣用光', '全身濕透', '非常高興'], 'like a phone with no power left', '作者自己打了比喻：沒有電。']] }] },
    tx: [
      { k: 'gymc', t: '第一個月訓練卡', from: 'IRON & TEA GYM', head: 'Your First Month', by: 'Coach Dee', on: '3 days a week · 40 minutes', cells: [['Warm-up walk', '5 min'], ['Squat', '3 × 10'], ['Push-up on the wall', '3 × 8'], ['Plank', '20 sec × 2'], ['Stretch', '5 min']], b: `
- "3 × 10"|V means|O three *sets* of ten:|V do|O ten,|V rest,|V do|O ten more,|V rest,|- and|V do|O the last ten.=「3 × 10」即是三組、每組十次：做十次，休息，再做十次，休息，然後做最後十次。
V Rest|M for one minute|M between sets.|V Do not look|- at your phone.|S It|V is never|C one minute.=每組之間休息一分鐘。不要看電話，一看就不止一分鐘。

- Squat:|V sit|A down and back,|A as if there were a chair behind you.=深蹲：向下、向後坐，好像後面有張椅子。
V Keep|O your *heels*|A on the floor|- and|O your back|C straight.=腳跟貼着地面，背要挺直。

- Plank:|V hold|O your body|C straight,|A like a table.|V Do not forget|N to breathe.=平板撐：身體像桌子一樣平直。不要忘記呼吸。

S Your *muscles*|V will be|C sore|M on day two.|S That|V is|C normal.=第二天肌肉會酸痛，這是正常的。
S Sharp pain|V is not.|V Stop|- and|V tell|O me.=尖銳的刺痛就不正常。停下來，告訴我。
- Goal:|M by the end of the month,|V feel|N that the last two are hard, not the first two.=目標：到月底，覺得難的是最後兩次，不是頭兩次。`,
        w: [['sets', 28, ['組', '椅子', '日落'], 'do ten, rest, do ten more', '做完休息，再做一輪：每一輪叫一組。'], ['heels', 71, ['腳跟', '手肘', '頭髮'], 'on the floor', '蹲下時，身體哪部分要貼着地面？'], ['muscles', 92, ['肌肉', '電話', '同學'], 'will be sore', '做完運動第二天，身體哪裏會酸？']],
        q: [['「3 × 10」要做多少次？', '三十次', '十三次', '三次', 0], ['哪種感覺要停下來？', '尖銳的刺痛', '第二天酸痛', '出汗', 6], ['組與組之間可以做什麼？', '休息一分鐘', '看電話', '回家', 1]] },
      { k: 'talk', t: '取消會籍', av: 'staff', pic: 'dumbx', vo: 'fm', b: `
A>- Hello.|S I|V 'd like to cancel|O my *membership*.=你好，我想取消會籍。
B>- Oh no!|M How often|V do|S you|V come?=哎呀！你多久來一次？
A>S I|V came|M once,|M in January.=我來過一次，一月的時候。
B>- And|S how|V did|S it|V feel?=感覺怎樣？
A>- Terrible.|S I|V lifted|O one thing|- and|V hurt|O my *elbow*.=很差。我舉了一樣東西，就弄傷了手肘。
B>O Which machine|V was|S it?=是哪部機器？
A>- The one|A by the door.=門口旁邊那部。
B>S That|V is|C the drinks machine, madam.=那部是汽水機，女士。
A>- Oh.|- Well,|S it|V was|C very *heavy*.=噢。嗯，它很重。
B>V Come back|M on Tuesday.|S Your first lesson|V is|C free.=星期二再來吧，第一堂免費。
A>V Does|S it|V include|O a drink?=包一杯飲品嗎？`,
        w: [['membership', 14, ['會籍', '船票', '記憶'], 'cancel my|How often do you come', 'member 是會員，-ship 變成一種身份：會員身份。'], ['elbow', 92, ['手肘', '彩虹', '眼鏡'], 'lifted one thing and hurt', '舉東西會弄傷哪裏？手臂中間彎的那個位置。'], ['heavy', 6, ['重', '輕', '冷'], 'the drinks machine', '想把汽水機舉起，當然很重。']],
        q: [['她去過健身室幾次？', '一次', '每星期', '從來沒有', 2], ['她弄傷手肘的原因是什麼？', '想舉起汽水機', '跑步跌倒', '教練太嚴', 7], ['星期二有什麼？', '免費第一堂', '免費飲品', '機器維修', 9]] },
      { k: 'news', t: '一萬步從哪裏來？', head: 'Who Told You to Walk 10,000 Steps?', pic: 'steps', b: `
S Ten thousand steps a day.|S Everyone|V knows|O the number.=每天一萬步，人人都知道這個數字。
- But|S who|V chose|O it?|- A doctor?=但是，是誰選的？醫生嗎？
- No.|S It|V came|A from an *advertisement*.=不是。它來自一個廣告。
M In 1965,|S a Japanese company|V sold|O a small machine that counted your steps.=1965 年，一間日本公司賣一部會數步的小機器。
S Its name|V meant|O "the ten-thousand-step meter".=它的名字，意思是「萬步計」。
S It|V was|C a nice round number,|- and|S the world|V never forgot|O it.=這是個好記的整數，全世界從此都記住了。

M In 2019,|S scientists|V studied|O about 16,700 older women, with an average age of 72.=2019 年，科學家研究了大約 16,700 位年長女士，平均 72 歲。
S Women who walked 4,400 steps a day|V lived|M longer|- than women who walked 2,700.=每天走 4,400 步的，比走 2,700 步的活得更久。
S More steps|V helped|- too,|- but|M after about 7,500,|S the line|V went|C *flat*.=多走一點也有幫助，但去到大約 7,500 步，線就變平了。
S A study like this|V shows|O a *link*,|- not a cause.=這類研究只說明有關連，不等於誰導致誰。
S Healthy people|V may simply walk|M more.=健康的人，也許本來就走得多。
- Still,|S the news|V is|C good:|S you|V can stop feeling|C bad|A about 6,000.=不過這是個好消息：走了 6,000 步，不用再內疚。`,
        w: [['advertisement', 14, ['廣告', '冒險', '法律'], 'a Japanese company sold', '賣東西的公司想出來的數字：廣告。'], ['flat', 6, ['平的，不再升', '斷了', '急升的'], 'after about 7,500|More steps helped too, but', '線一直升，去到 7,500 就不再升：平了。'], ['link', 15, ['關連', '鎖鏈', '原因'], 'not a cause', '後面說「不是原因」：只是有關係。']],
        q: [['一萬步這個數字從哪裏來？', '一部計步機的名字', '醫生的研究', '日本法律', 4], ['走多少步之後，效果不再增加？', '大約 7,500', '大約 2,700', '10,000', 8], ['為什麼不可以說「走路令人長壽」？', '也可能是健康的人才走得多', '研究的人太少', '沒有年長的人參加', 10]] },
      { k: 'faq', t: '膝蓋痛還可以運動嗎？', from: 'Dr Mina Park', head: 'Your Knees: Five Honest Answers', pic: 'gearbox run', b: `
A>S My knee|V *clicks*|M when I stand up.|V Is|S that|C bad?=我站起來時，膝蓋會「咔」一聲，嚴重嗎？
B>- Usually not.|M If there is no pain,|S a noise|V is only|C a noise.=多數不嚴重。沒有痛，聲音就只是聲音。

A>S I|V am|C sixty.|V Is|S it|C too late to start?=我六十歲了，現在開始太遲嗎？
B>- No.|S People of ninety|V can still build|O muscle.|V Begin|C *gently*.=不遲。九十歲的人仍然可以長肌肉。慢慢開始。

A>S My joints|V hurt|M in the morning.|V Should|S I|V rest|M all day?=我早上關節痛，應該整天休息嗎？
B>S Too much rest|V makes|O them|C *stiffer*.|V Try|O a short walk first.=休息太多，關節反而更僵。先試試走一小段路。

A>S Which|V is|C better:|- running or swimming?=哪樣好，跑步還是游泳？
B>S The one|- that|S you|V will do|M next week|- too.=你下星期還會做的那樣。

A>M When|V should|S I|V see|O a doctor?=什麼時候要看醫生？
B>M If the knee is hot, red, or suddenly the size of a melon.=如果膝蓋又熱又紅，或者突然腫得像個瓜。`,
        w: [['clicks', 27, ['發出「咔」聲', '流血', '變紅'], 'a noise is only a noise', '答案說它只是一種聲音。'], ['gently', 20, ['輕柔地，慢慢來', '快速地', '停下來'], 'People of ninety|Begin', '年紀大才開始，當然由輕的做起。'], ['stiffer', 92, ['更僵硬', '更強壯', '更長'], 'Too much rest|Try a short walk', '不動得太久，關節會怎樣？所以要走一走。']],
        q: [['膝蓋有聲音但不痛，要擔心嗎？', '多數不用', '要立即做手術', '不可以再走路', 1], ['跑步還是游泳，她怎樣答？', '做得長久的那樣', '一定要跑步', '兩樣都不好', 7], ['什麼時候要看醫生？', '又熱又紅，或突然腫起', '早上有點僵', '走路時有聲音', 9]] },
      { k: 'feat', t: '過關：一百歲跑馬拉松', from: 'THE LONG RUN', head: 'He Started at 89', sub: 'Some people stop running at forty. Fauja Singh had not begun.', by: 'Tom Ade', pic: 'fauja', pull: 'You do not need to run a marathon.', b: `
S Fauja Singh|V was|C a farmer in India.=Fauja Singh 本來是印度的農夫。
S He|V lost|O his wife,|- and then|O a son.|S He|V moved|A to London|N to live with family.=他失去了妻子，之後又失去一個兒子。他搬到倫敦跟家人同住。
S He|V was|C in his eighties|- and very sad.|S Running|V got|O him|A out of the house.=他八十多歲，非常傷心。跑步令他肯走出家門。

M In the year 2000,|S he|V ran|O the London Marathon.|S It|V was|C his first.|S He|V was|C 89.=2000 年，他跑了倫敦馬拉松。那是他第一次，當時他 89 歲。
S He|V had thought|N it was about twenty-six kilometres.|S It|V is|C twenty-six *miles*.=他以為全程大約二十六公里，其實是二十六英里。
M In October 2011,|A in Toronto,|S he|V crossed|O another finish line|M after eight hours and eleven minutes.=2011 年 10 月，在多倫多，他用了 8 小時 11 分，又衝過一條終點線。
S He|V was|C one hundred years old.|S The workers|V had already begun|N to take down the *barriers*.=他一百歲。工作人員已經開始拆圍欄了。

S Record books|V did not accept|O it:|S India|V kept|O no birth papers|M in 1911.=紀錄冊不承認這項紀錄：1911 年的印度，沒有出生紙留下來。
S He|V did not *mind*.|S He|V had|O a passport, new shoes and a cup of tea.=他不介意。他有護照、新鞋和一杯茶。
S His last race|V was|C ten kilometres, in Hong Kong, at 101.=他最後一場比賽是香港的十公里賽，當時 101 歲。

- "The first twenty miles|V are not|C difficult,"|S he|V liked to say.=他常說：「頭二十里並不難。」
- "The last six,|S I|V run|A while talking to God."=「最後六里，我一邊跟上帝聊天一邊跑。」
S He|V walked|M every day|M until the end of his life.=他一生到最後，仍然每天走路。
S You|V do not need to run|O a marathon.|V Just go|A out of the house.=你不用跑馬拉松，走出家門就可以。`,
        w: [['miles', 15, ['英里', '米', '分鐘'], 'twenty-six kilometres', '他以為是公里，原來是另一種更長的單位。'], ['barriers', 2, ['圍欄', '獎牌', '跑鞋'], 'take down|finish line', '比賽快完，工作人員要拆走路邊的東西。'], ['mind', 6, ['介意', '頭腦', '記得'], 'did not accept it', '紀錄不承認，他有沒有不高興？後面說他有茶喝。']],
        q: [['他為什麼開始跑步？', '傷心，想走出家門', '醫生要他跑', '想破紀錄', 2], ['紀錄冊為什麼不承認？', '沒有出生紙', '他跑得太慢', '他中途坐車', 7], ['最後一場比賽在哪裏？', '香港', '倫敦', '多倫多', 9]] }
    ],
    wd: [
      { n: '身體的零件', w: ['muscle|S|肌肉|Your core muscles hold you up.|核心肌肉支撐着你。', 'hip|A|髖部；屁股兩側|Put your hands on your hips.|雙手叉腰。', 'chest|A|胸口|I felt a severe pain in my chest.|我胸口劇痛。', 'joint|S|關節|My joints know when it will rain.|我的關節知道什麼時候下雨。', 'spine|A|脊骨；書脊|The pain is in my upper spine.|我脊骨上段很痛。', 'thigh|S|大腿|My upper thighs hurt after the stairs.|走完樓梯，我大腿上面很痛。', 'wrist|O|手腕|She broke her wrist on the ice.|她在冰上跌斷了手腕。', 'elbow|O|手肘|Take your elbows off the table.|手肘不要放在桌上。'] },
      { n: '身體的動作', w: ['bend|V|彎|Bend your knees, not your back.|要彎膝蓋，不要彎腰。', 'squat|V|蹲下|Squat down slowly.|慢慢蹲下。', 'lean|V|靠；傾斜|Do not lean on that door.|不要靠着那道門。', 'swing|V|擺動；鞦韆|Swing your arms as you walk.|走路時擺動雙手。', 'kick|V|踢|Babies kick at three in the morning.|嬰兒會在凌晨三點踢人。', 'punch|V|出拳打|He punched the pillow.|他打了枕頭一拳。', 'breathe|V|呼吸|Breathe slowly through your nose.|用鼻子慢慢呼吸。', 'grip|V|握緊|Grip the bar with both hands.|雙手握緊橫桿。'] },
      { n: '訓練的說法', w: ['fitness|S|體能；健康|Mental fitness matters too.|精神上的健康同樣重要。', 'session|S|一節；一堂|Each session is forty minutes.|每節四十分鐘。', 'technique|S|技巧|Good technique beats strong arms.|好技巧勝過粗手臂。', 'maximum|S|最多；上限|The maximum is eight people.|上限是八個人。', 'interval|O|間隔|We learned the importance of short intervals.|我們學會了短暫休息的重要。', 'frequency|S|次數；頻率|The frequency of her visits surprised us.|她來得那麼頻密，令我們驚訝。', 'intensity|O|強度|Raise the intensity slowly.|慢慢加強度。', 'posture|O|姿勢|Use a mirror to ensure good posture.|用鏡子確保姿勢正確。'] },
      { n: '身體的狀態', w: ['physical|C|身體的；實物的|Physical and mental health are friends.|身體和精神的健康是一對朋友。', 'active|C|活躍的|She is active in the public sector.|她在公營部門很活躍。', 'stable|C|穩定的|The two countries have stable relations.|兩國關係穩定。', 'intense|C|強烈的|The heat was intense.|熱得厲害。', 'rapid|C|急速的|His breathing was rapid.|他呼吸急促。', 'capable|C|有能力的|She is capable of anything.|她什麼都做得到。', 'slight|C|輕微的|The pain is slight, not severe.|痛楚輕微，不嚴重。', 'constant|C|不停的|The noise is constant throughout the night.|噪音整晚不停。'] }
    ],
    gd: { t: '身體的感覺', tip: ['看做完動作之後怎樣', '同樣是累，有人說一聲就算，有人連鞋都脫不到。看看句子裏的人還做得到什麼：做得到越少，字就要越強。'], s: [
      ['有多累', [['a bit tired', '有點累'], ['worn out', '很累'], ['exhausted', '累透了']], 2, 'She was *exhausted* and fell asleep on the stairs.', '她累透了，在樓梯上睡着了。', '連回到牀上的力氣也沒有：最強。'],
      ['有多痛', [['uncomfortable', '不舒服'], ['painful', '痛'], ['unbearable', '痛得受不了']], 0, 'The new shoes are *uncomfortable*, but I can wear them all day.', '新鞋不太舒服，但我可以穿一整天。', '還可以穿一整天：只是不舒服。'],
      ['有多快', [['steady', '平穩'], ['quick', '快'], ['rapid', '急速']], 0, 'Keep a *steady* pace. You should be able to chat as you run.', '保持平穩的速度，跑的時候應該還可以聊天。', '一邊跑一邊聊天：不快不慢。'],
      ['有多冷', [['cool', '清涼'], ['cold', '冷'], ['freezing', '冷得結冰']], 2, 'The pool was *freezing*. My lips turned blue.', '泳池冷得要命，我嘴唇都變藍了。', '嘴唇變藍：不是一般的冷。'],
      ['有多強壯', [['weak', '虛弱'], ['fit', '健康有力'], ['powerful', '強而有力']], 1, 'He is *fit*: he takes the stairs, but he cannot lift the piano.', '他體能不錯：會走樓梯，但舉不起鋼琴。', '走得動樓梯，但未去到力大無窮。'],
      ['有多餓', [['peckish', '有點想吃'], ['hungry', '餓'], ['starving', '餓壞了']], 1, 'I am *hungry*, but I can wait until dinner.', '我餓了，但可以等到晚飯。', '餓，但還可以等：中間那個。']] },
    jn: { t: '動作說明', tip: ['同一個人，第二個主角可以不說', '「她拿起袋。她弄傷了背。」主角一樣，英文就把其中一句變成 -ing，例如 while lifting。見到 -ing，先問：是誰在做？'], s: [
      [['Lift the box.', '搬起箱子。'], ['Do not bend your back.', '不要彎背。'], [['Lift the box *without* bending your back.', '搬箱子時不要彎背。'], ['Lift the box *by* bending your back.', '用彎背的方法搬箱子。'], ['Bend your back *before* lifting the box.', '搬箱子之前先彎背。']], '做一件、不做另一件：without 加 ing。'],
      [['She was lifting a sofa.', '她正在搬沙發。'], ['She hurt her back.', '她弄傷了背。'], [['She hurt her back *while* lifting a sofa.', '她搬沙發時弄傷了背。'], ['She hurt her back *so* she could lift a sofa.', '她弄傷了背，好讓自己可以搬沙發。'], ['She lifted a sofa *with* her hurt back.', '她帶着背傷去搬沙發。']], '兩件事同時發生：while 加 ing。'],
      [['Drink some water.', '喝點水。'], ['You will get a headache if you do not.', '不喝的話會頭痛。'], [['Drink some water, *or* you will get a headache.', '喝點水，否則會頭痛。'], ['Drink some water, *and* you will get a headache.', '喝點水，你就會頭痛。'], ['Drink some water *if* you want a headache.', '想頭痛就喝點水。']], '「不做就會」：or 是否則。'],
      [['The gym is cheap.', '那間健身室便宜。'], ['It is far away.', '它很遠。'], [['The gym is cheap *but* far away.', '那間健身室便宜，但很遠。'], ['The gym is cheap *because* it is near.', '那間健身室便宜，因為它很近。'], ['The gym is far away *and* expensive.', '那間健身室又遠又貴。']], '一好一壞：but。主角一樣，不用再說 it is。'],
      [['Coach Dee is seventy.', 'Dee 教練七十歲。'], ['She can still do fifty push-ups.', '她仍然做得到五十下掌上壓。'], [['*Even at* seventy, Coach Dee can do fifty push-ups.', '就算七十歲，Dee 教練仍做得到五十下掌上壓。'], ['Coach Dee did seventy push-ups *at* fifty.', 'Dee 教練五十歲時做了七十下掌上壓。'], ['*Until* seventy, Coach Dee could not do push-ups.', '到七十歲為止，Dee 教練都做不到掌上壓。']], '想不到的事：even at，就算在這個歲數。'],
      [['Do this every day.', '每天做這個。'], ['Your back will feel better.', '你的背會舒服一點。'], [['*If* you do this every day, your back will feel better.', '如果每天做，你的背會舒服一點。'], ['Your back will feel better *unless* you do this every day.', '除非你每天做，否則背會舒服一點。'], ['Do this every day *until* your back hurts.', '每天做，直到背痛為止。']], '做了才有結果：if。']] },
    hv: { t: '尾巴會搬聲音', tip: ['這三條尾巴，都看前一截', '-ic、-ical、-ity 跟 -tion 一樣，最大聲那截就在它前面。active 本來第一截大聲，變成 activity 就走到第二截。'], s: [
      ['physical', 'phys-i-cal', 0, '身體的', 'It is *physical* work, but I love it.', '這是花體力的工作，但我喜歡。', '-ical 前一截最大聲：PHYS。'],
      ['activity', 'ac-tiv-i-ty', 1, '活動', 'Choose one *activity* a day.', '每天選一項活動。', 'active 是 AC，加了 -ity 就搬到 TIV。'],
      ['intensity', 'in-ten-si-ty', 1, '強度', 'The *intensity* goes up in week three.', '第三週強度會提高。', '-ity 前一截：TEN。'],
      ['maximum', 'max-i-mum', 0, '最多', 'Four people is the *maximum*.', '最多四個人。', '不是那三條尾巴，第一截最大聲：MAX。'],
      ['recovery', 're-cov-er-y', 1, '恢復', 'Sleep is part of *recovery*.', '睡覺是恢復的一部分。', '跟 recover 一樣：COV 最大聲。'],
      ['technique', 'tech-nique', 1, '技巧', 'Watch her *technique*.', '看看她的技巧。', '-ique 是法文來的尾巴，自己最大聲：NIQUE。']] }
  });
})(window.ENG_ROUTE);
/* 第 93、94 站 */
(R => {
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.scales[n] = m.gd; R.joins[n] = m.jn; R.beats[n] = m.hv; };

  /* ═════ 第 93 站 約會 ═════ */
  S(93, {
    st: { n: '約會', can: '看得懂交友檔案、約會短訊和感情騙局的警告；聽得出對方是認真還是客氣', st: [97], art: 's93',
      more: ['由有好感，到愛得很深', '「雖然」「除非」，一個小字就差很遠', '最大聲那截搬一搬，意思也會變'] },
    tr: { n: '想那件東西會做什麼', idea: '網上的新字，多數用一件你認得的東西打比喻：ghost 是鬼，red flag 是紅旗。查字典只會查到鬼。先想那件東西平時會做什麼，再放回句子裏。',
      ex: ['We had three dates, then he *ghosted* me. No calls, no texts, nothing.', '鬼會突然不見。約會三次之後，他不打電話，也不回訊息，好像消失了一樣。', 'No calls, no texts, nothing'],
      l: [
        { n: '約會的新字', s: [
          ['He shouted at the waiter. For me, that was a *red flag*.', '他向侍應大喊大叫。對我來說，這是個危險信號。', ['危險信號', '國家的旗', '生日裝飾'], 'shouted at the waiter', '海灘掛紅旗，叫你不要下水：要小心。'],
          ['I could forgive the socks. The seven cats were a *deal-breaker*.', '襪子我可以原諒。那七隻貓就完全不能接受。', ['不能接受的事', '最喜歡的事', '一份合約'], 'I could forgive', 'deal 是交易，break 是打破：一有這件事就談不成。'],
          ['The two of them held hands, and I walked behind. I was the *third wheel*.', '他們兩個手牽手，我跟在後面，成了電燈膽。', ['多餘的第三個人', '三輪車', '司機'], 'The two of them held hands', '單車只要兩個輪：第三個輪就是多出來的。'],
          ['She said he was a pilot. He was a *catfish*: no plane, no uniform, not even his own photo.', '她以為他是機師，其實是個用假身份的人：沒有飛機，沒有制服，連照片也不是他的。', ['網上用假身份的人', '一種魚', '養貓的人'], "not even his own photo", '照片也是別人的：整個人是假的。'],
          ['I was nervous, so Ben came as my *wingman* and told her all my good points.', '我很緊張，所以 Ben 來幫忙，把我的好處全告訴她。', ['在旁幫忙的朋友', '機師', '哥哥'], 'told her all my good points', '戰機旁邊總有另一架掩護：在旁邊幫你的人。'],
          ['He sent fifty roses on day one and a ring on day three. That is *love-bombing*.', '第一天送五十枝玫瑰，第三天送戒指：這叫糖衣轟炸。', ['短時間拼命示好', '戰爭', '分手'], 'fifty roses on day one and a ring on day three', 'bomb 是炸彈：愛像炸彈一樣，一下子掉下來。']] },
        { n: '生活裏的比喻', s: [
          ['Tell them the truth in one go. Just *rip off the plaster*.', '一次過說出真相吧，長痛不如短痛。', ['快快做完痛苦的事', '去看醫生', '貼上膠布'], 'in one go', '膠布慢慢撕更痛：一下子撕掉。'],
          ['My phone is my *lifeline*: my whole family is overseas.', '電話就是我的命脈：我的家人全都在海外。', ['生命線，不可以沒有', '一條繩', '手掌的紋'], 'my whole family is overseas', '掉進海裏的人，靠一條繩活命。'],
          ['His office is a *goldfish bowl*: glass walls, and everyone looking in.', '他的辦公室像個金魚缸：四面玻璃，人人都看進去。', ['人人都看得見的地方', '養魚的房間', '很小的廚房'], 'glass walls, and everyone looking in', '金魚住在哪裏？四面都是玻璃。'],
          ['Two weeks before the exam, she went into *hibernation*. We saw only her light.', '考試前兩星期，她閉關了，我們只看見她房裏的燈。', ['像動物冬眠一樣躲起來', '去滑雪', '搬家'], 'We saw only her light', '熊冬天會睡在洞裏，不出來。'],
          ['One bad review *snowballed* into a thousand by morning.', '一個差評到早上就滾成一千個。', ['越滾越大', '融化了', '結了冰'], 'into a thousand by morning', '雪球由山上滾下來，會怎樣？'],
          ['The two shops are *neck and neck*. One sold 201 cakes, the other 200.', '兩間店不相上下，一間賣了 201 個蛋糕，另一間 200 個。', ['非常接近', '互相擁抱', '都關了門'], 'One sold 201 cakes, the other 200', '賽馬時，兩匹馬的頸並排：分不出誰贏。']] }] },
    tx: [
      { k: 'lovep', t: '交友檔案', from: 'Slowly', head: 'Noor', no: '34 · Pastry chef', tags: ['early riser', 'two cats', 'no hiking'], heads: ['About me', 'A perfect Sunday', 'We will get along if'], pic: 'cup cat', b: `
S I|V 'm|C a pastry chef,|- so|S I|V get up|M at four|- and|V smell|C of butter.=我是糕點師傅，所以四點起床，渾身牛油味。
S I|V laugh|M at my own jokes.|S Someone|V has to.=我會被自己的笑話逗笑。總要有人笑。

M In the morning, bread.|M In the afternoon, a long walk|- with|N no *destination*.=早上：麵包。下午：散步很久，不設目的地。
M In the evening,|S a film|C so bad that we talk through it.=晚上：看一齣很爛的電影，爛得我們可以一邊看一邊聊天。

S You|V are|C kind to waiters,|- and|S you|V can *tolerate*|O cat hair.=你對侍應有禮貌，又受得了貓毛。
S You|V would rather call|- than|V send|O forty messages.=你寧願打電話，也不想傳四十個訊息。
V Please do not write|O "hey".|V Tell|O me|- about the best thing you ate this week.=請不要只寫「嗨」。告訴我，你這星期吃過最好吃的是什麼。
S I|V am looking for|O something *serious*,|- but|S we|V can be|C silly|M on the way.=我想找一段認真的關係，不過路上可以傻一點。`,
        w: [['destination', 14, ['目的地', '命運', '同伴'], 'a long walk with no', '走路走很久，但沒有決定去哪裏：沒有目的地。'], ['tolerate', 7, ['忍受', '收集', '清洗'], 'You are kind|cat hair', '她養兩隻貓。要合得來，貓毛你要受得了。'], ['serious', 2, ['認真的', '好笑的', '嚴重的'], 'but we can be silly', 'but 後面是「傻一點」：前面就是相反的。']],
        q: [['她為什麼有牛油味？', '她做糕點', '她不洗澡', '她養貓', 0], ['第一個訊息應該寫什麼？', '這星期吃過的好東西', '一句「嗨」', '自己的薪金', 6], ['她想找什麼？', '一段認真的關係', '一起做麵包的人', '行山的朋友', 7]] },
      { k: 'sms', t: '第一次約會之後', who: 'Dan', pic: 'phone heart', b: `
A>- Hi Dan!|- Thanks for dinner.|S I|V had|O a lovely time.=嗨 Dan！多謝你的晚飯，我過得很開心。
B>- Me too!|S The soup|V was|C *incredible*.=我也是！那碗湯好喝得難以置信。
A>S You|V ate|O mine|- as well.=你連我那碗也喝了。
B>- Sorry.|S I|V get|C hungry|M when I'm nervous.=對不起。我一緊張就會餓。
A>S That|V is|C *cute*.|S I|V drop|O things.=真可愛。我一緊張就會掉東西。
B>S I|V noticed.|S My trousers|V are drying|M now.=我留意到了。我的褲子正在晾乾。
A>- So…|V would|S you|V like to do|O it|M again?=那麼……你想再約一次嗎？
B>- Yes!|- Saturday?|S I|V 'll bring|O a *spare* pair of trousers.=想！星期六？我會多帶一條褲子。`,
        w: [['incredible', 86, ['好得難以置信', '很難喝', '很便宜'], 'a lovely time|You ate mine as well', '好喝得連對方那碗也喝掉。'], ['cute', 2, ['可愛', '討厭', '聰明'], 'would you like to do it again', '後面她還想再約他：這是稱讚。'], ['spare', 77, ['後備的', '昂貴的', '黑色的'], 'My trousers are drying', '上次被弄濕了，今次多帶一條。']],
        q: [['Dan 緊張時會怎樣？', '肚餓', '掉東西', '說笑話', 3], ['他的褲子為什麼要晾乾？', '她把東西掉在上面', '下雨了', '他自己洗衣服', 5], ['他們會再見面嗎？', '會，約星期六', '不會', '未決定', 7]] },
      { k: 'notice', t: '這是愛，還是騙局？', from: 'City Police', head: 'Is It Love, or Is It a Scam?', by: 'City Police · Report line 5550 118', pic: 'phone warn', b: `
S You|V have never met|O him.|S He|V already calls|O you|C his *soulmate*.=你從未見過他，他已經叫你做「靈魂伴侶」。
S He|V is|C an army doctor, an engineer at sea, or a widower with one sweet child.=他是軍醫、海上的工程師，或者帶着一個可愛孩子的鰥夫。
S His camera|V is always broken.=他的鏡頭永遠壞了。
M Then|S something terrible|V happens,|- and|S he|V needs|O money *immediately*.=然後發生了可怕的事，他立即需要錢。

V Search for|O his photo|A online.|S The face|V may belong to|O a stranger|A in another country.=上網搜尋他的照片。那張臉，可能屬於另一個國家的陌生人。
V Tell|O a friend.|S People in love|V are|C bad detectives.=告訴一位朋友。戀愛中的人，做不了好偵探。
V Never send|O money, gift cards or *copies* of your passport.=不要寄錢、禮物卡或護照副本。
S You|V are not|C stupid.|S These people|V do|O this|M all day long.=你不是笨。這些人整天都在做這件事。`,
        w: [['soulmate', 14, ['靈魂伴侶', '鞋店', '老同學'], 'You have never met him', 'soul 是靈魂，mate 是伴。未見過面就這樣叫你：太快了。'], ['immediately', 18, ['立即', '慢慢地', '明年'], 'something terrible happens', '騙子總說很急，不給你時間想。'], ['copies', 11, ['副本', '咖啡', '封面'], 'of your passport', '護照影印出來的那份。']],
        q: [['他的鏡頭為什麼永遠壞了？', '不想你見到真人', '他沒有錢', '海上太濕', 2], ['為什麼要告訴朋友？', '戀愛中的人看不清楚', '朋友可以借錢給他', '朋友也想認識他', 5], ['哪樣東西不可以寄？', '護照副本', '自己的歌', '一首詩', 6]] },
      { k: 'news', t: '會收信的樹', head: 'The Tree That Finds You a Partner', pic: 'oaktree', b: `
A In a forest in the north of Germany,|S there|V stands|S an oak that is over five hundred years old.=德國北部的森林裏，有一棵五百多歲的橡樹。
S It|V has|O a hole|A in its *trunk*,|- a ladder,|- and an address.=它的樹幹有個洞，旁邊有梯子，還有地址。
M Six days a week,|S the post office|V brings|O it|O letters.=一星期六天，郵局會把信送給它。

M About 1890,|S two young people|V were|C in love,|- but|S her father|V did not *approve*.=大約 1890 年，兩個年輕人相愛，但女方父親不贊成。
S They|V left|O secret letters|A in the hole.|M In the end|S he|V gave in,|- and|S they|V married|A under the tree.=他們把祕密的信放進樹洞。最後父親讓步了，他們就在樹下結婚。
S People|V heard|O the story|- and|V began to write.=人們聽到這個故事，也開始寫信來。

S Anyone|V may climb|A up,|V open|O the letters|- and|V answer|O one.=任何人都可以爬上去，拆開信，挑一封來回。
M When you do not want a letter,|V put|O it|A back|- for the next person.=如果你不想要那封信，就放回去，留給下一個人。
S More than a hundred couples, people say,|V have met|A this way.=據說已經有過百對情侶這樣認識。
S One postman who climbed the ladder|V found|O his own wife|A there.=有一位爬梯子的郵差，也在那裏找到了自己的太太。

M In 2009,|S the tree itself|V got married|- to a *chestnut* tree in another city.=2009 年，這棵樹自己也結婚了，對象是另一個城市的一棵栗子樹。
S The chestnut|V died|M six years later.|S The oak|V still gets|O mail.=六年後，栗子樹死了。橡樹仍然收到信。`,
        w: [['trunk', 48, ['樹幹', '大象的鼻', '行李箱'], 'an oak|a hole', '說的是一棵樹：洞在樹的哪裏？'], ['approve', 7, ['贊成', '證明', '改善'], 'but her father|secret letters', '要偷偷寫信，因為父親不贊成。'], ['chestnut', 14, ['栗子', '胸口', '椰子'], 'tree in another city', '跟橡樹結婚的，是另一種樹：後面有 tree。']],
        q: [['兩個年輕人為什麼用樹洞？', '父親不贊成', '沒有錢買郵票', '住在森林裏', 3], ['不想要的信要怎樣做？', '放回去給下一個人', '帶回家', '寄回給寄信人', 7], ['橡樹後來怎樣了？', '仍然收到信', '跟栗子樹一起死了', '被斬了', 11]] },
      { k: 'feat', t: '過關：最老的情人節信', from: 'LETTERS THROUGH TIME', head: 'The Oldest Valentine', sub: 'In 1477 a young woman was in love. There was one problem: money.', by: 'Priya Nair', pic: 'margery', pull: 'The prices have changed. The worry has not.', b: `
M In February 1477,|S a young woman named Margery|V sat down|N to write to a man named John.=1477 年 2 月，一位叫 Margery 的年輕女子坐下來，寫信給一位叫 John 的男子。
S She|V called|O him|C her "right well *beloved* Valentine".=她叫他「我最親愛的情人」。
S It|V is|C the oldest letter in English|- that|S we|V know|- with that word for a sweetheart.=在我們知道的英文信裏，這是最早用這個字來叫心上人的。

S The two of them|V wanted to *marry*.|S Their families|V were arguing|- about money.=兩個人想結婚，兩家人卻在為錢爭執。
M In those days,|S the bride's father|V had to pay|O a sum called a *dowry*.=那個年代，新娘的父親要付一筆錢，叫做嫁妝。
S John|V wanted|O more.|S Her father|V had|O three daughters,|- and|V said|- no.=John 想要多一點。她父親有三個女兒，所以說不行。

S Margery|V wrote|N that her heart was heavy.=Margery 寫道，她的心很沉重。
S Her mother|V had asked|O her father|N to give more, but he would not.=母親求過父親多付一點，但他不肯。
M If John loved her,|S she|V hoped|N he would not leave her for that.=如果 John 愛她，她希望他不要因為這樣就離開。
M If he had only half his land,|S she|V would still choose|O him.=就算他只剩一半土地，她仍然會選他。

S John|V kept|O the letter.|S They|V married|M later that year.=John 把信留了下來。同一年稍後，他們結婚了。
S The letter|V is|A in the British Library|M now, more than five hundred years later.=五百多年後，這封信收藏在大英圖書館。
S The prices|V have changed.|S The worry|V has not.=價錢變了，擔心的事沒有變。`,
        w: [['beloved', 14, ['最親愛的', '生氣的', '陌生的'], 'Valentine|sweetheart', '中間藏着 love：be-love-d，被愛的。'], ['marry', 9, ['結婚', '搬家', '做生意'], "the bride's father", '後面有新娘：他們想結婚。'], ['dowry', 4, ['嫁妝', '門票', '房租'], "the bride's father had to pay a sum", '句子已經解釋：新娘父親要付的一筆錢。']],
        q: [['兩家人為什麼爭執？', '嫁妝不夠多', '不喜歡對方', '住得太遠', 3], ['Margery 說就算怎樣也會選他？', '他只剩一半土地', '他沒有工作', '他搬到倫敦', 9], ['後來怎樣？', '同年結婚', '分手了', 'John 燒了信', 10]] }
    ],
    wd: [
      { n: '這個人是誰', w: ['boyfriend|S|男朋友|Her boyfriend is afraid of cats.|她男朋友怕貓。', 'girlfriend|S|女朋友|His girlfriend drives a bus.|他女朋友是巴士司機。', 'crush|O|暗戀；暗戀的人|I had a crush on the guy next door.|我暗戀過隔壁的男生。', 'soulmate|C|靈魂伴侶|My soulmate is probably asleep.|我的靈魂伴侶大概在睡覺。', 'buddy|S|好朋友；老友|My buddy carried all my stuff.|好友替我搬所有東西。', 'couple|S|一對；夫婦|The couple next door never argue.|隔壁那對夫婦從不吵架。', 'ex|O|前度|My ex still has my stuff.|前度還拿着我的東西。', 'female|C|女的；雌性|The female bird is bigger than the male.|雌鳥比雄鳥大。'] },
      { n: '怎樣形容人', w: ['attractive|C|吸引人的|He is attractive, and he knows it.|他很有魅力，自己也知道。', 'handsome|C|英俊的|The male bird is the handsome one.|雄鳥才是英俊的那隻。', 'cute|C|可愛的|Your style of handwriting is cute.|你的字體很可愛。', 'pleasant|C|令人愉快的|We had a pleasant evening.|我們度過了愉快的晚上。', 'romantic|C|浪漫的|It was a typical romantic film.|那是一齣典型的愛情片。', 'desperate|C|拚命的；絕望的|He was desperate for an immediate reply.|他急着要立即的回覆。', 'incredible|C|好得難以置信的|The view is amazing, simply incredible.|景色美極了，簡直難以置信。', 'fantastic|C|好極了|What a fantastic, creative idea!|多好、多有創意的主意！'] },
      { n: '心裏的事', w: ['personal|C|私人的；個人的|That is a personal question.|這是私人問題。', 'emotional|C|情感的；激動的|Weddings make him emotional.|他一到婚禮就很激動。', 'appearance|S|外表；出現|Her actual appearance surprised him.|她真正的樣子令他吃了一驚。', 'impression|O|印象|Your profile makes a good impression.|你的檔案給人很好的印象。', 'expectation|S|期望|My only expectation is soap.|我唯一的期望是肥皂。', 'affair|O|婚外情；事件|She found out about the affair.|她發現了那段婚外情。', 'possibility|C|可能|Marriage is always a possibility.|結婚總是有可能的。', 'compatible|C|合得來；相容的|Are cats and dogs compatible?|貓和狗合得來嗎？'] },
      { n: '話要說多重', w: ['especially|M|尤其|I love rain, especially at night.|我喜歡雨，尤其是晚上。', 'absolutely|M|絕對；非常|You are absolutely right.|你說得對極了。', 'somehow|M|不知怎的|Somehow we got home.|不知怎的，我們回到家了。', 'somewhat|M|有點|I was somewhat surprised.|我有點驚訝。', 'hopefully|M|希望|Hopefully he will call.|希望他會打來。', 'personally|M|就我來說；親自|Personally, I prefer tea.|就我來說，我較喜歡茶。', 'ultimately|M|到最後|Ultimately, she chose the job.|到最後，她選了工作。', 'immediately|M|立即|I liked him immediately.|我一見到他就喜歡。'] }
    ],
    gd: { t: '感情的溫度', tip: ['看他會為對方做到什麼', '喜歡一個人，由淺到深有很多字。不要看字面，看他做到什麼地步：肯喝杯咖啡，跟肯搬去另一個國家，差很遠。'], s: [
      ['有多喜歡', [['like', '喜歡'], ['love', '愛'], ['adore', '愛極了']], 0, 'I *like* him, but I would not cancel my haircut for him.', '我喜歡他，但不會為他取消剪髮。', '連剪髮也不肯改期：只是喜歡。'],
      ['有多緊張', [['calm', '平靜'], ['nervous', '緊張'], ['terrified', '嚇壞了']], 1, 'She was *nervous* and checked her hair twice.', '她有點緊張，看了兩次頭髮。', '看看頭髮就算：未去到害怕。'],
      ['有多好看', [['okay', '還可以'], ['pretty', '漂亮'], ['stunning', '美得驚人']], 2, 'She looked *stunning*. The whole room stopped talking.', '她美得驚人，整個房間都靜下來。', '全場停止說話：最強。'],
      ['有多傷心', [['disappointed', '失望'], ['upset', '難過'], ['heartbroken', '心碎']], 2, 'He was *heartbroken*. He did not leave his bed for a week.', '他心碎了，一個星期沒有下牀。', '一星期不下牀：不只是失望。'],
      ['有多肯定', [['maybe', '也許'], ['probably', '很可能'], ['definitely', '一定']], 1, 'He will *probably* come. He bought a ticket, but he is often ill.', '他很可能會來。他買了票，但他經常病。', '票買了，但有變數：很可能，不是一定。'],
      ['有多生氣', [['annoyed', '有點煩'], ['angry', '生氣'], ['furious', '暴怒']], 0, 'I was a little *annoyed* that he was five minutes late.', '他遲了五分鐘，我有一點點煩。', '前面有 a little，又只是五分鐘：最輕那個。']] },
    jn: { t: '說清楚關係', tip: ['小字不同，關係就不同', '兩句話之間的小字，會決定整件事。although 是「雖然」，because 是「因為」，unless 是「除非」。寫短訊時用錯一個小字，對方可能會難過一整晚。'], s: [
      [['He is funny.', '他很有趣。'], ['He never calls.', '他從不打電話。'], [['He is funny, *but* he never calls.', '他很有趣，但從不打電話。'], ['He is funny *because* he never calls.', '他很有趣，因為他從不打電話。'], ['He never calls, *so* he is funny.', '他從不打電話，所以很有趣。']], '一個優點、一個缺點：but。'],
      [['I met a man.', '我認識了一個男人。'], ['His mother owns a zoo.', '他母親擁有一間動物園。'], [['I met a man *whose* mother owns a zoo.', '我認識了一個男人，他母親擁有一間動物園。'], ['I met a man *who* owns a zoo.', '我認識了一個擁有動物園的男人。'], ['I met a man *in* his mother\'s zoo.', '我在他母親的動物園認識了一個男人。']], '「他的」母親：用 whose。動物園是母親的。'],
      [['She will not marry him.', '她不會嫁給他。'], ['She will if he learns to cook.', '他學會煮飯，她就會。'], [['She will not marry him *unless* he learns to cook.', '除非他學會煮飯，否則她不會嫁給他。'], ['She will not marry him *if* he learns to cook.', '如果他學會煮飯，她就不會嫁給他。'], ['She will marry him *although* he cannot cook.', '雖然他不會煮飯，她也會嫁給他。']], '「除非」：unless。'],
      [['They met online.', '他們在網上認識。'], ['They got married two years later.', '他們兩年後結婚。'], [['They got married two years *after* meeting online.', '他們在網上認識兩年後結婚。'], ['They met online two years *after* getting married.', '他們結婚兩年後在網上認識。'], ['They got married online *for* two years.', '他們在網上結婚結了兩年。']], '先認識，後結婚：after 後面放先發生的事。'],
      [['He was shy.', '他很害羞。'], ['He wrote her a letter.', '他寫了一封信給她。'], [['He was *too* shy to speak, so he wrote her a letter.', '他害羞得說不出口，所以寫了一封信給她。'], ['He was *not* shy, so he wrote her a letter.', '他不害羞，所以寫了一封信給她。'], ['He wrote her a letter *until* he was shy.', '他一直給她寫信，直到害羞為止。']], 'too … to：太害羞，說不出口。'],
      [['She likes tea.', '她喜歡茶。'], ['He likes tea.', '他喜歡茶。'], [['*Both* of them like tea.', '他們兩個都喜歡茶。'], ['*Neither* of them likes tea.', '他們兩個都不喜歡茶。'], ['*Only* she likes tea.', '只有她喜歡茶。']], '兩個都是：both。neither 是兩個都不是。']] },
    hv: { t: '聲音一搬，意思就變', tip: ['同一個字，兩種讀法', '有些字，最大聲在前面是一樣東西，在後面就是一個動作：a PRE-sent 是禮物，to pre-SENT 是送上。先看句子裏它是東西還是動作，再決定哪截大聲。'], s: [
      ['present', 'pres-ent', 0, '禮物', 'He brought a *present* for my cat.', '他帶了禮物給我的貓。', '東西：前面大聲，PRES。'],
      ['object', 'ob-ject', 1, '反對', 'Her parents *object* to the wedding.', '她父母反對這場婚禮。', '動作：後面大聲，JECT。做名詞是「物件」，就讀 OB。'],
      ['record', 'rec-ord', 0, '唱片；紀錄', 'They danced to an old *record*.', '他們隨着舊唱片跳舞。', '東西：前面大聲，REC。'],
      ['refuse', 're-fuse', 1, '拒絕', 'I *refuse* to wear a tie.', '我拒絕打領帶。', '動作：後面大聲，FUSE。'],
      ['romantic', 'ro-man-tic', 1, '浪漫的', 'It was a *romantic* evening until it rained.', '本來是個浪漫的晚上，直到下雨。', '-ic 前一截最大聲：MAN。'],
      ['personality', 'per-son-al-i-ty', 2, '性格', 'His *personality* is bigger than his car.', '他的性格比他的車還要大。', '-ity 前一截：AL。']] }
  });

  /* ═════ 第 94 站 人工智能 ═════ */
  S(94, {
    st: { n: '人工智能', can: '看得懂 AI 的回覆和提示；懂得寫清楚指令，也知道哪些答案要自己查', st: [98], art: 's94',
      more: ['由可能，到一定', '長句子拆開看：哪句是真的', '長字的頭和尾，哪截最大聲'] },
    tr: { n: 'this 指剛才的事', idea: '文章說完一件事，下一句常常用 this 加一個大字把它包起來：this process、such mistakes、this approach。大字不用查，回頭看上一句說了什麼就可以。',
      ex: ['The program reads millions of pages. This *process* takes months.', 'process 就是剛才那件事：讀幾百萬頁。這個過程要幾個月。', 'reads millions of pages'],
      l: [
        { n: 'this 加大字', s: [
          ['The machine named three books that do not exist. Such *errors* are common.', '機器說出三本不存在的書。這種錯誤很常見。', ['錯誤', '書店', '作家'], 'do not exist', '上一句說了什麼？說出不存在的書：就是錯誤。'],
          ['Ask one small question, read the answer, then ask the next. This *approach* works best.', '問一個小問題，看完答案，再問下一個。這個做法最有效。', ['做法', '機場', '價錢'], 'Ask one small question, read the answer, then ask the next', '上一句是三個步驟：即是一個做法。'],
          ['Robots will drive the trains from May. This *decision* was made without the drivers.', '五月起由機械人開列車。作這個決定時，沒有問過司機。', ['決定', '意外', '車票'], 'will drive the trains from May', '上一句是有人定下來的事：決定。'],
          ['Half the class gave the same wrong answer. This *pattern* made the teacher look at their phones.', '半班學生寫了同一個錯答案。這個規律，令老師看了看他們的電話。', ['規律', '衣服花紋', '校服'], 'the same wrong answer', '很多人都一樣：不是巧合，是規律。'],
          ['It can write, draw and sing. These *abilities* appeared in only five years.', '它會寫、會畫、會唱。這些能力，五年內就出現了。', ['能力', '歌手', '價錢'], 'can write, draw and sing', '上一句有三個 can：即是能力。'],
          ['Your phone knows where you sleep, eat and shop. This *information* is worth money.', '你的電話知道你在哪裏睡、吃和購物。這些資料很值錢。', ['資料', '電池', '食物'], 'knows where you sleep, eat and shop', '電話知道的一切：資料。']] },
        { n: '前面那個、後面那個', s: [
          ['We tested a person and a program. *The latter* never got tired.', '我們測試了一個人和一個程式。後者從不會累。', ['後面那個（程式）', '前面那個（人）', '兩個都是'], 'a person and a program|never got tired', 'latter 是後面那個：程式。而且只有程式不會累。'],
          ['I can pay by card or by phone. *The former* works even when my battery is dead.', '我可以用卡或電話付款。就算電話沒電，前者也用得到。', ['前面那個（卡）', '後面那個（電話）', '現金'], 'by card or by phone|when my battery is dead', 'former 是前面那個：卡。沒電仍用得到的，不會是電話。'],
          ['The new version is faster. The *previous* one was at least polite.', '新版本比較快。之前那個，至少有禮貌。', ['之前的', '更貴的', '最快的'], 'The new version', '新的對面，就是之前那個。'],
          ['Turn it off and on again. If *this* fails, call us.', '關了再開。如果這樣也不行，就打給我們。', ['關了再開', '打電話', '買新的'], 'Turn it off and on again', 'this 就是剛才叫你做的事。'],
          ['She types with two fingers. *Even so*, she is the fastest writer in the office.', '她只用兩隻手指打字。就算這樣，她仍是辦公室裏寫得最快的。', ['就算這樣', '因為這樣', '例如'], 'two fingers|the fastest', '前面是壞處，後面是好事：就算這樣。'],
          ['Do not share passwords. *Likewise*, never send a photo of your card.', '不要告訴別人密碼。同樣，也不要傳你張卡的照片。', ['同樣', '相反', '最後'], 'Do not share passwords|never send', '兩句都是「不要」：同樣的道理。']] }] },
    tx: [
      { k: 'aibot', t: '叫 AI 寫封信', from: 'Scribble', head: 'New chat', no: 'v4', pic: 'spark', b: `
- Act|A as a *polite* tenant.|V Write|O a short email|A to my landlord.|S The heating|V has been|C broken|M for nine days.|V Use|O no more than fifty words.=扮演一個有禮貌的租客。寫一封短電郵給我的業主。暖氣壞了九天。不要超過五十個字。

- Subject:|- Heating at Flat 5=主題：5 號單位的暖氣
- Dear Mr Wong,|S the heating in Flat 5|V has not worked|M for nine days,|- and|S the nights|V are|C very cold.=黃先生：5 號單位的暖氣已經九天不能用，晚上非常冷。
V Could|S you|V please send|O someone|M this week?|- Many thanks.=可以請你本週內派人來嗎？非常感謝。

V Make|O it|C *stronger*,|- but still polite.=寫得強硬一點，但仍要有禮貌。

- Dear Mr Wong,|S I|V wrote|M on the 3rd and the 7th,|- and|S nobody|V came.=黃先生：我 3 日和 7 日寫過信，但沒有人來。
V Please have|O the heating|C repaired|M by Friday.|- Otherwise|S I|V will have to contact|O the housing office.=請在星期五前修好暖氣，否則我只好聯絡房屋處。

S Scribble|V can make|O mistakes.|S It|V *invented*|O the two dates above.|V Check|O them|M before you press Send.=Scribble 可能會出錯。上面兩個日期是它編出來的。寄出之前，請先核對。`,
        w: [['polite', 22, ['有禮貌的', '警察的', '有錢的'], 'Could you please|Many thanks', '看它寫出來的信：請、多謝，都很客氣。'], ['stronger', 91, ['更強硬', '更強壯', '更短'], 'but still polite', '後面說「但仍要有禮貌」：前面就是相反的方向。'], ['invented', 21, ['編造了', '發明了', '找到了'], 'can make mistakes|Check them before you press Send', '你沒有告訴它日期，它自己作了出來。']],
        q: [['暖氣壞了多久？', '九天', '三天', '七天', 0], ['第二封信為什麼更強硬？', '用家叫它這樣寫', '業主罵了人', 'AI 自己決定', 4], ['寄出之前要核對什麼？', '兩個日期', '業主的名字', '字數', 7]] },
      { k: 'talk', t: '我要找真人', av: 'staff', pic: 'phone gearbox', vo: 'mf', b: `
A>- Hello!|S I|V am|C Sunny, your *virtual* assistant.|M How|V can|S I|V help?=你好！我是你的虛擬助理 Sunny。有什麼可以幫你？
B>S My washing machine|V is walking|A across the kitchen.=我的洗衣機在廚房裏走來走去。
A>- Great!|V Would|S you|V like to buy|O walking shoes?=太好了！你想買步行鞋嗎？
B>- No.|S I|V want to talk|- to a human.=不想。我想跟真人說話。
A>S I|V understand.|S You|V want|O a hoover.=明白。你想要一部吸塵機。
B>- A human.|- H, U, M…=真人。真、人……
A>S I|V am|C sorry you feel that way.|V Please *rate*|O this chat|A from one to five.=很抱歉你有這種感覺。請為這次對話評分，一至五分。
B>- Zero.=零分。
A>- Thank you!|S A human|V will *contact*|O you|M in three working days.=多謝！真人會在三個工作天內聯絡你。
B>- Hello?|- Oh.|S The machine|V has just left|O the house.=喂？噢，洗衣機剛剛出門了。`,
        w: [['virtual', 86, ['虛擬的', '有禮貌的', '貴的'], 'I want to talk to a human', '他說想找真人：這個助理不是真人。'], ['rate', 2, ['評分', '價錢', '遲到'], 'from one to five', '一至五：給分數。'], ['contact', 22, ['聯絡', '合約', '拆走'], 'in three working days', '真人會在三日內找你：聯絡。']],
        q: [['他的洗衣機有什麼問題？', '會移動', '不出水', '着火了', 1], ['Sunny 聽懂他的話嗎？', '完全聽不懂', '全部聽懂', '只聽懂「洗衣機」', 4], ['什麼時候有真人找他？', '三個工作天內', '立即', '不會有', 8]] },
      { k: 'news', t: '電腦給律師的假案例', head: 'The Six Cases That Never Happened', pic: 'aicase', b: `
M In 2023,|S a lawyer in New York|V was preparing|O a case against an airline.=2023 年，紐約一位律師正在準備一宗控告航空公司的案件。
S He|V asked|O a chatbot|N to find older cases like his.=他叫聊天機械人替他找類似的舊案。
S It|V *gave* him six,|- with names, dates and even the judges' words.=它給了他六宗，有名稱、有日期，連法官的話也有。
S He|V put|O them|A in his papers|- and|V sent|O them|A to the court.=他把它們寫進文件，交給法庭。
S The airline's lawyers|V could not find|O them.|- Neither could the judge.=航空公司的律師找不到這些案。法官也找不到。
S None of the six|V *existed*.=六宗全部不存在。

S He|V had been|C careful,|- in his own way.|S He|V had asked|O the chatbot|N if the cases were real.=他以自己的方法小心過了：他問過聊天機械人，這些案是不是真的。
S It|V said|N yes.=它說是。

S The judge|V ordered|O the two lawyers and their firm|N to pay $5,000.=法官命令兩位律師和他們的公司付 5,000 美元。
S Using the tool|V was not|C wrong,|S he|V explained.|S Not checking|V was.=他解釋，用這個工具沒有錯，錯在沒有核對。
S A chatbot|V is trained to write|O what sounds right.|S That|V is not|C the same as what is *true*.=聊天機械人學的，是寫出聽起來對的東西。這跟真的東西不是同一回事。`,
        w: [['gave', 1, ['給了', '拿走了', '忘記了'], 'asked a chatbot to find|with names, dates', '他叫它找，它就給了他六宗。'], ['existed', 8, ['存在', '離開', '過關'], 'could not find them', '誰也找不到：根本不存在。'], ['true', 1, ['真的', '新的', '長的'], 'what sounds right|not the same', '「聽起來對」的對面：是真的。']],
        q: [['那六宗案有什麼問題？', '全部是假的', '太舊了', '法官不喜歡', 5], ['他怎樣核對過？', '問同一個聊天機械人', '去圖書館找', '問另一位律師', 6], ['法官認為錯在哪裏？', '沒有核對', '用了機械人', '文件太長', 9]] },
      { k: 'wiki', t: 'ELIZA', from: 'OPEN PAGES', head: 'ELIZA', sub: 'an early chat program', pic: 'eliza', box: [['Year', '1966'], ['Made by', 'Joseph Weizenbaum'], ['Place', 'MIT, USA'], ['Its part', 'a doctor']], heads: ['How it talked', 'A closed door', 'A warning'], b: `
S ELIZA|V was|C one of the first computer programs|- that|V could "chat"|- with people.=ELIZA 是最早能跟人「聊天」的電腦程式之一。
S It|V had|O no *knowledge*|- and|V understood|O nothing.=它沒有任何知識，也完全不明白你說什麼。
S It|V looked for|O certain words|- and|V turned|O your sentence|C into a question.=它會找出某些字，把你的句子變成問題。
- "I am sad about my mother."|- "Tell me more about your family."=「我為了母親而難過。」「多說一點你的家人。」

S Joseph Weizenbaum|V built|O it|N to show how *shallow* such talk was.=Joseph Weizenbaum 造它，是想證明這種對話有多膚淺。
S The result|V surprised|O him.|S People|V told|O it|O their secrets.=結果令他很意外。人們把祕密都告訴它。
M One day|S his own *secretary*|V was typing|- to ELIZA.|S She|V knew|N it was only a program.=有一天，他自己的祕書正在跟 ELIZA 打字聊天。她知道那只是個程式。
S She|V asked|O him|N to leave the room.=她叫他離開房間。

S Weizenbaum|V spent|O years|- warning others|N that a machine should not do every human job.=Weizenbaum 之後多年一直提醒別人：機器不應該做人的所有工作。
S Listening, he thought,|V was|C one of them.=他認為，聆聽就是其中一種。`,
        w: [['knowledge', 14, ['知識', '膝蓋', '祕密'], 'understood nothing', '後面說它什麼都不明白：沒有知識。'], ['shallow', 7, ['膚淺', '有趣', '寶貴'], 'It had no|understood nothing|surprised him', '它什麼都不懂，他想證明這種對話沒有深度。'], ['secretary', 91, ['祕書', '祕密', '女兒'], 'his own|was typing', '替他打字、做文件的人。']],
        q: [['ELIZA 怎樣「聊天」？', '找出某些字，變成問題', '真的明白你', '由真人在後面打字', 2], ['祕書為什麼叫他離開？', '想單獨跟程式說話', '不喜歡他', '房間太小', 7], ['Weizenbaum 後來做什麼？', '提醒人機器不應做所有工作', '賣很多部 ELIZA', '做了醫生', 8]] },
      { k: 'feat', t: '過關：一按就不見了', from: 'SAVED!', head: 'The Day the Toys Disappeared', sub: 'One short command deleted most of a film. A baby saved it.', by: 'Kit Moreno', pic: 'toydel', pull: 'Copy your work. Then check the copy.', b: `
M One day in 1998,|S a man at a film studio|V was looking|A at a computer *screen*.=1998 年的一天，一間電影公司裏，有個人正看着電腦屏幕。
S The studio|V was making|O a cartoon about toys.|S Hundreds of people|V had worked|A on it|M for months.=公司正在製作一套關於玩具的動畫，幾百人已經做了好幾個月。
M Suddenly|S a hat|V was gone.|M Then|S the boots.|M Then|S whole rooms.=突然，一頂帽不見了，然後是靴，然後是整個房間。
S Somebody|V had typed|O a command that *deletes* everything.=有人輸入了一個會刪除一切的指令。
S They|V pulled out|O the plug,|- but|S about ninety per cent of the film|V had vanished.=他們拔掉插頭，但電影大約九成已經消失了。

- "Do not worry,"|S they|V said.|- "We|V have|O *backups*."=他們說：「不用擔心，我們有備份。」
S They|V checked.|S The backups|V had not been working|M for a month.=他們一查，備份原來已經壞了一個月。

M Then|S one woman|V put up|O her hand.=這時，有一位女士舉起手。
S Galyn Susman|V had just had|O a baby,|- and|S she|V was working|A from home.=Galyn Susman 剛生了孩子，正在家工作。
S Her home computer|V copied|O the film|M every week or so.=她家裏的電腦，差不多每星期都會複製一次電影。
S They|V drove|A to her house,|V wrapped|O the computer|- in blankets,|- and|V drove|A back|M very slowly.=他們開車去她家，用毛毯包好電腦，再非常慢地開車回來。

S The film|V was saved.|S People|V checked|O thousands of files by hand,|M day and night.=電影得救了。大家日日夜夜，逐個檢查幾千個檔案。
S It|V came out|M in 1999|- and|V was|C a huge success.=電影 1999 年上映，非常成功。
V Copy|O your work.|M Then|V check|O the copy.|- And|V be|C nice|- to the people who work from home.=要複製你的工作，然後檢查那份副本。還有，對在家工作的人好一點。`,
        w: [['screen', 48, ['屏幕', '尖叫', '雪糕'], 'computer', '看電腦時，看的是哪裏？'], ['deletes', 22, ['刪除', '延遲', '送出'], 'a hat was gone|had vanished', '東西一件件不見：被刪掉了。'], ['backups', 14, ['備份', '背脊', '後門'], 'Do not worry', 'back 是後面，up：後面還有一份。所以說不用擔心。']],
        q: [['電影為什麼不見了？', '有人輸入刪除指令', '電腦着火', '被人偷了', 3], ['公司的備份怎樣了？', '壞了一個月', '完全正常', '放在另一個國家', 6], ['Galyn 為什麼有副本？', '她在家工作', '她偷偷帶走', '她是老闆', 8]] }
    ],
    wd: [
      { n: '電腦的字', w: ['software|S|軟件|Check the software requirements first.|先看看軟件要求。', 'hardware|S|硬件|The hardware needs maintenance.|硬件要維修。', 'database|A|資料庫|Your mobile number is not in our database.|你的手機號碼不在資料庫裏。', 'network|S|網絡|The mobile network is down.|手機網絡斷了。', 'user|S|用家|Every user likes dark mode.|每個用家都喜歡深色模式。', 'input|S|輸入；意見|Your creative input is important.|你的創意很重要。', 'download|V|下載|You cannot download in flight mode.|飛行模式下不可以下載。', 'digital|C|數碼的|My favourite map is not digital.|我最喜歡的地圖不是數碼的。'] },
      { n: 'AI 會做的事', w: ['generate|V|產生；生成|It can generate a description of any photo.|它可以為任何照片寫出描述。', 'determine|V|確定；決定|One question will determine the contest.|一條問題會決定比賽結果。', 'define|V|下定義|How do you define success?|你怎樣定義成功？', 'modify|V|修改|You can modify the image later.|你可以遲些再改圖像。', 'upgrade|V|升級|The phone upgrades automatically.|電話會自動升級。', 'edit|V|修改（文字、片）|Please edit my profile.|請替我修改個人檔案。', 'capture|V|捕捉；捉住|The camera automatically captures every smile.|相機會自動拍下每個笑容。', 'convert|V|轉換|Convert the file to PDF.|把檔案轉成 PDF。'] },
      { n: '新聞裏的科技', w: ['algorithm|S|演算法|The algorithm thinks I like goats.|演算法以為我喜歡羊。', 'chatbot|S|聊天機械人|The chatbot can draw any image.|聊天機械人什麼圖像都畫得到。', 'prompt|O|提示；指令|Change your initial prompt.|改一改你最初的指令。', 'accuracy|S|準確度|A lack of accuracy costs money.|不夠準確，就要賠錢。', 'source|S|來源|What is the actual source?|真正的來源是什麼？', 'format|S|格式|Choose the appropriate format.|選擇合適的格式。', 'virtual|C|虛擬的|We held a worldwide virtual party.|我們辦了一場全球網上派對。', 'server|S|伺服器|The server has lost its connection.|伺服器斷了連線。'] },
      { n: '分析用的字', w: ['analysis|S|分析|Her financial analysis was simple and right.|她的財務分析簡單而正確。', 'element|C|元素；部分|Variety is a key element.|多變化是關鍵的一部分。', 'aspect|O|方面|The description covers every aspect.|那段描述每一方面都說到了。', 'complex|C|複雜的|It was a complex task.|那是個複雜的任務。', 'category|S|類別|Each category has a variety of prices.|每個類別都有多種價錢。', 'multiple|C|多個的|There are multiple answers.|答案不止一個。', 'specifically|M|特別地；明確地|I specifically said no onions.|我明明說過不要洋葱。', 'equivalent|C|相等的|One hour here is equivalent to three there.|這裏一小時等於那裏三小時。'] }
    ],
    gd: { t: '機器有多肯定', tip: ['它說得肯定，不等於是真的', '看 AI 的答案，先看它用哪個字：could 只是有可能，will 是一定會。字越強，你就越要問：有什麼證據？'], s: [
      ['有多可能', [['might', '也許會'], ['will probably', '很可能會'], ['will certainly', '一定會']], 0, 'It *might* rain. I would not cancel the picnic yet.', '也許會下雨，我暫時不會取消野餐。', '還不用取消野餐：機會不大。'],
      ['有多準確', [['a rough guess', '大概猜猜'], ['a good estimate', '不錯的估計'], ['the exact figure', '準確數字']], 2, 'I counted them twice, so 314 is *the exact figure*.', '我數了兩次，所以 314 是準確數字。', '數了兩次，連個位都有：準確。'],
      ['改了多少', [['tweaked', '微調'], ['changed', '改動'], ['transformed', '徹底改變']], 0, 'We only *tweaked* the design: the blue is a little darker.', '我們只是微調設計：藍色深了一點點。', '只深了一點點：最小的改動。'],
      ['有多難', [['tricky', '有點難'], ['difficult', '困難'], ['impossible', '不可能']], 1, 'The test was *difficult*, but twelve people passed.', '測驗很難，但有十二個人合格。', '有人合格：難，但不是不可能。'],
      ['有多大錯', [['a small slip', '小錯'], ['a mistake', '錯誤'], ['a disaster', '大災難']], 2, 'It was *a disaster*: every customer\'s file was gone.', '那是大災難：每個客戶的檔案都不見了。', '全部不見：最嚴重。'],
      ['有多聰明', [['simple', '簡單'], ['clever', '聰明'], ['brilliant', '出色極了']], 1, 'It is a *clever* tool, but it still cannot count the letters in a word.', '這是個聰明的工具，但它仍然數不清一個字有多少個字母。', '有用，但有缺點：中間那個。']] },
    jn: { t: '說清楚條件', tip: ['給機器的句子，最怕兩個意思', '寫指令時，把兩件事合成一句，就要說明哪件是條件、哪件是目的。so that 說目的，as long as 說條件，even though 說意外。'], s: [
      [['Write it in simple English.', '用簡單英文寫。'], ['My mother must understand it.', '我媽媽要看得懂。'], [['Write it in simple English *so that* my mother can understand it.', '用簡單英文寫，好讓我媽媽看得懂。'], ['Write it in simple English *although* my mother understands it.', '雖然我媽媽看得懂，也用簡單英文寫。'], ['Write it in simple English *until* my mother understands it.', '一直用簡單英文寫，直到我媽媽看得懂。']], '說目的：so that，好讓。'],
      [['The answer sounded right.', '答案聽起來對。'], ['It was wrong.', '它是錯的。'], [['*Even though* the answer sounded right, it was wrong.', '雖然答案聽起來對，其實是錯的。'], ['The answer sounded right *because* it was wrong.', '答案聽起來對，因為它是錯的。'], ['The answer was wrong, *so* it sounded right.', '答案是錯的，所以聽起來對。']], '想不到的：even though。'],
      [['You can use the photo.', '你可以用這張相。'], ['You must say who took it.', '你要說明是誰拍的。'], [['You can use the photo *as long as* you say who took it.', '只要說明是誰拍的，你就可以用這張相。'], ['You can use the photo *without* saying who took it.', '你可以用這張相，不用說是誰拍的。'], ['You can say who took it *after* using the photo for years.', '用了很多年之後，才說是誰拍的也可以。']], '有條件：as long as，只要。'],
      [['The program reads a photo.', '程式讀一張照片。'], ['Then it names the bird.', '然後它說出鳥的名字。'], [['The program names the bird *by* reading a photo.', '程式靠讀照片，說出鳥的名字。'], ['The program reads the name of the bird *in* a photo.', '程式讀出照片裏寫着的鳥名。'], ['The program names a photo *after* the bird.', '程式用鳥的名字替照片改名。']], '用什麼方法：by 加 ing。'],
      [['The robot is slow.', '那個機械人很慢。'], ['It never makes a mistake.', '它從不出錯。'], [['The robot is slow, *yet* it never makes a mistake.', '那個機械人很慢，卻從不出錯。'], ['The robot is slow, *so* it always makes mistakes.', '那個機械人很慢，所以總是出錯。'], ['The robot never makes a mistake *unless* it is slow.', '除非很慢，否則那個機械人從不出錯。']], '一個缺點，一個優點：yet 等於 but。'],
      [['Do not paste your bank details.', '不要貼上銀行資料。'], ['Other people may read them.', '其他人可能會看到。'], [['Do not paste your bank details, *as* other people may read them.', '不要貼上銀行資料，因為其他人可能會看到。'], ['Paste your bank details *where* other people may read them.', '把銀行資料貼在其他人看得到的地方。'], ['Do not read other people\'s bank details *unless* you paste them.', '除非你貼上，否則不要看別人的銀行資料。']], '說原因：as 在這裏等於 because。']] },
    hv: { t: '科技的長字', tip: ['兩個字黏成一個，前面那個大聲', 'software、database、network、download，都是兩個小字黏在一起。做名詞時，前面那個最大聲。聽到 DA-ta-base，就捉住 DA。'], s: [
      ['software', 'soft-ware', 0, '軟件', 'New *software* arrives tomorrow.', '新軟件明天到。', '兩個字黏成一個，前面大聲：SOFT。'],
      ['database', 'da-ta-base', 0, '資料庫', 'The *database* is asleep again.', '資料庫又睡着了。', '前面那個字最大聲：DA。'],
      ['category', 'cat-e-gor-y', 0, '類別', 'Every photo needs a *category*.', '每張照片都要歸一個類別。', '不是 -tion 那類，第一截最大聲：CAT。'],
      ['analysis', 'a-nal-y-sis', 1, '分析', 'We need a quick *analysis*.', '我們需要快速分析一下。', 'analyse 是第一截，analysis 就搬到 NAL。'],
      ['information', 'in-for-ma-tion', 2, '資料', 'This *information* is private.', '這些資料是私人的。', '-tion 前一截：MA。'],
      ['computer', 'com-pu-ter', 1, '電腦', 'My *computer* needs a nap.', '我的電腦要小睡一會。', 'compute 加 -er，照舊：PU。']] }
  });
})(window.ENG_ROUTE);
/* 第 95、96 站 */
(R => {
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.scales[n] = m.gd; R.joins[n] = m.jn; R.beats[n] = m.hv; };

  /* ═════ 第 95 站 信仰 ═════ */
  S(95, {
    st: { n: '信仰', can: '看得懂寺廟、清真寺和教堂的參觀須知；讀得到幾百年前的英文詩句', st: [99], art: 's95',
      more: ['由安靜，到一點聲音也沒有', '把古老的事合成一句', '長字最大聲那截，跟着尾巴走'] },
    tr: { n: '古老的字，換回今天的字', idea: '聖經、戲劇和老歌裏，常有今天沒有人說的字。它們大多只是舊寫法：thou 是 you，thy 是 your，hath 是 has。看到 -eth 或 -est 的尾巴，拿走它，就是今天的動詞。',
      ex: ['"*Thou* art my friend," says the king, and takes his hand.', '「你是我的朋友。」國王一邊說，一邊拉着他的手。thou 是「你」，art 是 are。', 'my friend|takes his hand'],
      l: [
        { n: '你、你的、是', s: [
          ['The king gave him a cup. "Drink, for *thy* road is long."', '國王給他一杯酒：「喝吧，因為你的路很長。」', ['你的（your）', '他們的', '那個'], 'gave him a cup|road is long', '國王跟他說話，說的是他的路：your。'],
          ['"I love *thee*," she wrote. "Come home."', '她寫道：「我愛你，回家吧。」', ['你（you）', '那裏', '茶'], 'Come home', '叫誰回家？就是愛的那個人：you。'],
          ['The old man *hath* one tooth and seven sons.', '老人有一隻牙、七個兒子。', ['有（has）', '討厭', '帽子'], 'one tooth and seven sons', '-th 是舊尾巴：hath 就是 has。'],
          ['"What *doth* the baker say?" "He says there is no bread."', '「麵包師傅說什麼？」「他說沒有麵包。」', ['助動詞 does', '麵團', '門'], 'He says there is no bread', '換回今天：What does the baker say?'],
          ['"*Thou shalt not* steal" is carved over the door of the bank.', '銀行大門上刻着「不可偷竊」。', ['你不可以', '你應該', '你已經'], 'steal|the bank', 'thou 是 you，shalt 是 shall：You shall not。'],
          ['"*Ye* are all welcome," the sign says to every visitor.', '牌子對每位訪客說：「歡迎你們各位。」', ['你們（you）', '是的', '眼睛'], 'to every visitor', '對很多人說話：ye 是「你們」。']] },
        { n: '其他老朋友', s: [
          ['"*Behold*!" he cried, and pulled the cloth off the statue.', '他大叫一聲「看！」，然後把布從雕像上拉下來。', ['看！', '停！', '拿着！'], 'pulled the cloth off the statue', '布一拉開，就叫大家看。'],
          ['Speak softly, *lest* you wake the baby.', '說話輕聲點，免得吵醒嬰兒。', ['免得', '至少', '直到'], 'Speak softly|wake the baby', '為什麼要輕聲？怕吵醒嬰兒：免得。'],
          ['"Will you sell the farm?" "*Nay*, never."', '「你會賣掉農場嗎？」「不，永遠不會。」', ['不（no）', '會', '也許'], 'never', '後面是 never：前面就是 no。'],
          ['The two families had been enemies since *ancient times*, long before any book.', '兩個家族自古以來就是仇敵，早在有書之前。', ['很久以前', '上星期', '將來'], 'long before any book', '還沒有書的時候：非常古老。'],
          ['Everybody said "*Amen*", closed the book and went to lunch.', '大家說了「阿們」，合上書，去吃午飯。', ['祈禱結束時說的字', '再見', '多謝'], 'closed the book', '說完就合上書：祈禱的最後一個字。'],
          ['"*Whence* comes this smell?" asked the king. It came from the kitchen.', '國王問：「這氣味從哪裏來？」原來來自廚房。', ['從哪裏', '什麼時候', '為什麼'], 'It came from the kitchen', '答案是「來自廚房」：問的是從哪裏。']] }] },
    tx: [
      { k: 'holyv', t: '三道門，一個下午', from: 'Harbour Street Open Day', head: 'Three Doors, One Afternoon', on: 'Sunday 2–5 pm · Free · Everyone is welcome', heads: ['The Temple', 'The Mosque', 'The Church'], b: `
V Take off|O your shoes and hat|M before you go in.=進去之前，脫下鞋和帽。
V Walk|A around the hall|M clockwise,|- and|V do not point|O your feet|A at a *statue*.=順時針繞大殿走，不要把腳對着神像。

V Wear|O clothes that cover your arms and legs.|S Scarves|V are|A by the door.=穿蓋住手臂和腿的衣服，門口有頭巾借用。
M During prayers,|V please sit|A at the back|- and|V keep|C *silent*.=祈禱的時候，請坐在後面，保持安靜。

V Come in,|V sit down,|V listen|- to the choir.|S Nobody|V will ask|O you|N to sing.=進來坐下，聽聽唱詩班。沒有人會要你唱。
V Light|O a candle|- if|S you|V wish.|S It|V is often done|- in memory of someone.=喜歡的話，可以點一枝蠟燭。人們常常用它來紀念某個人。

A At all three doors:|- no photos of people *praying*.=三處都一樣：不要拍正在祈禱的人。
V Ask|O anything.|S We|V would rather hear|O a strange question|- than|N no question.=什麼都可以問。寧願你問怪問題，也不想你不問。
M At five,|S there|V is|S tea in the street,|- and|S everybody|V brings|O cake.=五點街上有茶喝，人人都會帶蛋糕來。`,
        w: [['statue', 95, ['雕像', '郵票', '地位'], 'The hall|do not point your feet', '廟裏大殿放着的、要尊敬的東西。'], ['silent', 22, ['安靜的', '強壯的', '開心的'], 'During prayers', '別人在祈禱，你坐在後面要怎樣？'], ['praying', 95, ['正在祈禱', '正在玩', '正在付錢'], 'no photos of people', '三個地方的人都在做的事：祈禱。']],
        q: [['去廟裏要怎樣做？', '脫鞋脫帽', '帶蛋糕', '坐在後面', 0], ['沒有蓋住手臂的衣服，怎樣辦？', '門口有頭巾借用', '不可以進去', '去教堂換', 2], ['五點有什麼？', '街上有茶喝', '唱詩班表演', '關門', 8]] },
      { k: 'talk', t: '第四十四號籤', av: 'granny', pic: 'sticks', vo: 'fg', b: `
A>- Grandma,|O what|V are|S you|V doing?=婆婆，你在做什麼？
B>S I|V am asking|O a question.|S I|V shake|O the sticks,|- and|S one|V falls out.=我在問事。我搖這些籤，就會有一枝掉出來。
A>O What|V did|S you|V ask?=你問了什麼？
B>- If this is a good *year* to travel.=我問今年適不適合去旅行。
A>- And?=然後呢？
B>- Number forty-four.|- "The boat|V has|O a hole.|V Stay|A home."=四十四號。「船有個洞，留在家裏。」
A>- But|S we|V fly|M tomorrow!|S I|V booked|O the hotel!=但是我們明天就坐飛機！我訂了酒店！
B>- Quiet.|S I|V am asking|M again.=安靜。我再問一次。
A>V Is|S that|C *allowed*?=可以這樣的嗎？
B>S The heavens|V are|C busy.|S They|V may not have heard|O me|C *properly*.=上天很忙，可能沒有聽清楚。
A>- Well?=怎樣？
B>- Number seven.|- "Pack|O light."=七號。「行李要輕便。」`,
        w: [['year', 1, ['年', '耳朵', '船'], 'to travel|we fly tomorrow', '她問今年去旅行好不好。'], ['allowed', 7, ['准許的', '大聲的', '貴的'], 'I am asking again', '抽到不好的，再抽一次：可以嗎？'], ['properly', 13, ['正確地，清楚地', '也許', '很快地'], 'The heavens are busy', '太忙，所以可能沒有聽清楚。']],
        q: [['婆婆問了什麼？', '今年適不適合旅行', '會不會中獎', '誰會結婚', 3], ['四十四號籤怎樣說？', '留在家裏', '去坐船', '行李要輕', 5], ['婆婆為什麼再問一次？', '想要好一點的答案', '籤掉了', '孫女叫她問', 9]] },
      { k: 'poem', t: '詩：萬物有時', from: '傳道書 3 章（King James 版，1611 年）', head: 'A Time for Everything', pic: 'sun leaf', b: `
- To every thing|S there|V is|S a *season*,=萬事都有它的季節，
- and|M a time|- to every purpose|A under the heaven:=天下每件事都有它的時候：

M A time to weep,|- and|M a time to laugh;=有哭的時候，有笑的時候；
M a time to *mourn*,|- and|M a time to dance;=有哀悼的時候，有跳舞的時候；

M A time to *rend*,|- and|M a time to sew;=有撕破的時候，有縫合的時候；
M a time to keep silence,|- and|M a time to speak;=有沉默的時候，有說話的時候；

M A time to love,|- and|M a time to hate;=有愛的時候，有恨的時候；
M a time of war,|- and|M a time of peace.=有戰爭的時候，有和平的時候。`,
        w: [['season', 8, ['季節，時機', '原因', '兒子'], 'a time to every purpose', '後半句換了一個說法：每件事都有它的時候。'], ['mourn', 3, ['哀悼', '早上', '生火'], 'a time to dance|a time to weep', '每行都是相反的一對：跳舞的對面是哀傷。'], ['rend', 3, ['撕破', '借出', '寄出'], 'a time to sew', 'sew 是縫合：它的相反就是撕開。']],
        q: [['每一行的寫法有什麼特別？', '兩件相反的事放在一起', '每行都押韻', '每行都問問題', 2], ['「keep silence」的相反是哪個字？', 'speak', 'sew', 'laugh', 5], ['這首詩想說什麼？', '每件事都有它的時候', '不可以哭', '戰爭永遠不會完', 1]] },
      { k: 'news', t: '教堂屋頂的蜜蜂', head: "Notre-Dame's Smallest Residents Are Alive", pic: 'beeroof', b: `
M In April 2019,|S people around the world|V watched|O the cathedral of Notre-Dame|V burn.=2019 年 4 月，全世界看着巴黎聖母院着火。
S The great wooden roof|V was lost.=宏偉的木屋頂沒有了。
S One man|V was worried|- about someone else:|C 180,000 bees.=有個人擔心的是另一些居民：十八萬隻蜜蜂。

S Three bee houses|V had stood|A on a lower roof|M since 2013,|C about thirty metres below the fire.=自 2013 年起，有三個蜂箱放在比較低的屋頂，離火場大約三十米。
S Their keeper|V could not get|A near.|S He|V could only look|A at photos.=養蜂人不能走近，只能看照片。
M Then|S the news|V came:|S the bees|V were flying|A in and out.=後來消息傳來：蜜蜂正在飛進飛出。

S Bees|V have|O no *lungs*,|- so|S smoke|V does not *choke* them.=蜜蜂沒有肺，所以煙不會令牠們窒息。
S It|V makes|O them|C sleepy.|S They|V fill up|- with honey|- and|V stay|- with their queen.=煙令牠們想睡。牠們會吃飽蜜糖，留在蜂后身邊。
S "The three bee houses|V did not burn,"|S the keeper|V said|- with *relief*.=養蜂人鬆了一口氣，說：「三個蜂箱都沒有燒到。」

S The cathedral|V opened|O its doors|M again|M in December 2024.=2024 年 12 月，聖母院重新開門。`,
        w: [['lungs', 92, ['肺', '翅膀', '午飯'], 'smoke', '煙會傷到身體哪部分？蜜蜂沒有它。'], ['choke', 8, ['令人窒息', '選擇', '逗笑'], 'no lungs|smoke', '沒有肺，所以煙不會令牠們透不過氣。'], ['relief', 92, ['鬆一口氣', '信仰', '生氣'], 'did not burn', '擔心了很久，原來沒有燒到：放下心頭大石。']],
        q: [['蜂箱放在哪裏？', '比較低的屋頂', '花園裏', '最高的塔', 3], ['蜜蜂為什麼沒有死？', '沒有肺，不怕煙', '飛走了', '消防員搬走了牠們', 6], ['養蜂人最後知道了什麼？', '蜂箱沒有燒到', '蜜蜂全部飛走了', '屋頂要拆掉', 8]] },
      { k: 'feat', t: '過關：沒有人敢搬的梯', from: 'PLACES', head: 'The Ladder Nobody May Move', sub: 'Six churches share one building. That is where the trouble begins.', by: 'Ines Duarte', pic: 'ladder6', pull: 'No side can shut the others out.', b: `
A In Jerusalem,|A above the door of a very old church,|S a small wooden ladder|V leans|A against a window.=在耶路撒冷，一間非常古老的教堂門上，有一把小木梯靠着窗。
S It|V does not lead|A anywhere.|S Nobody|V uses|O it.=它不通往任何地方，也沒有人用。
S It|V has been|A there|M for about three hundred years.=它在那裏大約三百年了。

S Six Christian churches|V share|O this *holy* building.=六個基督教會共用這座神聖的建築。
S Each one|V has|O its own corner, its own hours, its own *candles*.=每個教會有自己的角落、自己的時間、自己的蠟燭。
S They|V have not always been|C kind to each other.|S Monks|V have fought|- over a chair.=他們不是一直都友好。試過有修士為了一張椅子打架。
- So|S there|V is|S a rule:|S nothing|V may be moved|M unless all six agree.=所以有一條規矩：除非六個教會都同意，否則什麼都不可以動。
S A ladder|V is|C nothing.|- But|S it|V is|A inside the rule.=一把梯子算不了什麼，但它也受這條規矩管。

- And|S who|V keeps|O the key to the front door?|- None of the six.=那麼，誰保管大門的鑰匙？不是六個之中的任何一個。
S The key|V belongs to|O one *Muslim* family.|S Another Muslim family|V opens|O the door|M each morning.=鑰匙由一個穆斯林家族保管，另一個穆斯林家族每天早上負責開門。
S They|V have done|O it|M for centuries.=他們這樣做已經有好幾百年。
S Fathers|V teach|O sons.|S No side|V can shut|O the others|A out.=父親教兒子。這樣就沒有一方可以把其他人關在門外。

S Some people|V laugh|- at the ladder.=有些人取笑那把梯子。
S Others|V see|O something else:|C a small piece of peace.=有些人看到別的東西：一小塊和平。`,
        w: [['holy', 72, ['神聖的', '有洞的', '假日的'], 'church|Christian', '教會共用的建築：神聖的。'], ['candles', 95, ['蠟燭', '糖果', '搖籃'], 'Each one has its own corner', '教堂裏點着的東西。'], ['Muslim', 24, ['穆斯林（信伊斯蘭教的人）', '音樂家', '博物館'], 'None of the six', '不是六個基督教會，而是信另一個宗教的家族。']],
        q: [['梯子為什麼沒有人搬走？', '要六個教會都同意', '太重了', '還在用', 6], ['誰保管大門鑰匙？', '一個穆斯林家族', '其中一個教會', '耶路撒冷市長', 9], ['為什麼把鑰匙交給他們？', '沒有一方可以關住其他人', '他們住得最近', '他們做鎖', 11]] }
    ],
    wd: [
      { n: '信的是什麼', w: ['Christian|C|基督教的；基督徒|It is an old Christian song.|這是一首古老的基督教歌曲。', 'Muslim|C|穆斯林；伊斯蘭教的|My Muslim friends eat after sunset this month.|這個月，我的穆斯林朋友日落後才吃東西。', 'Jewish|C|猶太的|She baked a Jewish bread with six strands.|她烤了一個六股辮的猶太麵包。', 'Catholic|C|天主教的|There are over a billion Catholic people worldwide.|全世界有超過十億天主教徒。', 'Buddhist|C|佛教的|The Buddhist temple is always open.|那間佛寺永遠開着。', 'prayer|S|祈禱|Her prayer was very short.|她的祈禱很短。', 'pope|S|教宗|The pope waved from the window.|教宗在窗前揮手。', 'spirit|S|精神；靈|The team has a good spirit.|這隊人士氣很好。'] },
      { n: '神聖的東西', w: ['holy|C|神聖的|This river is holy to millions.|這條河對幾百萬人來說是神聖的。', 'religious|C|宗教的；虔誠的|My aunt is deeply religious.|我姨母很虔誠。', 'spiritual|C|心靈的|She feels a spiritual connection to the sea.|她覺得自己和大海心靈相通。', 'angel|S|天使|The angel had a strange expression on its face.|那個天使臉上有個奇怪的表情。', 'devil|S|魔鬼|The devil is in the details.|魔鬼藏在細節裏。', 'bless|V|祝福|They asked him to bless the marriage.|他們請他為婚姻祝福。', 'sin|C|罪|Wasting bread is a sin in our house.|在我家，浪費麵包是罪過。', 'miracle|C|奇蹟|It is a miracle that we are on time.|我們沒有遲到，真是奇蹟。'] },
      { n: '大問題', w: ['existence|O|存在|I forgot the existence of that sock.|我忘了那隻襪子的存在。', 'humanity|S|人類；人性|Humanity has suffered worse.|人類受過更大的苦。', 'philosophy|S|哲學；想法|The core of my philosophy is simple: eat first.|我的哲學核心很簡單：先吃飯。', 'reality|S|現實|Reality is louder than dreams.|現實比夢吵。', 'evolution|S|進化|Evolution is very slow.|進化非常慢。', 'eternal|C|永恆的|His phone calls feel eternal.|他的電話好像永遠說不完。', 'universal|C|全世界共通的|A smile is a universal expression.|笑容是全世界共通的表情。', 'absolute|C|絕對的|There is no absolute answer.|沒有絕對的答案。'] },
      { n: '人和歷史', w: ['institution|C|機構；制度|The royal family is an old institution.|王室是個古老的制度。', 'settlement|O|村落；和解|Everyone involved signed the settlement.|所有有關的人都簽了和解書。', 'movement|S|運動；移動|The environmental movement began in one kitchen.|這場環保運動由一個廚房開始。', 'historical|C|歷史的|I love historical films.|我喜歡歷史電影。', 'cultural|C|文化的|Western cultural habits surprised her.|西方的文化習慣令她吃驚。', 'literary|C|文學的|My favourite uncle won a literary prize.|我最喜歡的叔叔贏了文學獎。', 'scholar|S|學者|The scholar wrote the introduction.|引言由那位學者撰寫。', 'ritual|S|儀式；習慣|My morning ritual is toast.|我每天早上的儀式是吃多士。'] }
    ],
    gd: { t: '安靜和相信', tip: ['看句子裏還剩下什麼', '安靜也有分級數。還聽到呼吸聲，跟連針掉下來都聽得到，不一樣。看句子裏還有沒有聲音，還有沒有例外。'], s: [
      ['有多安靜', [['quiet', '安靜'], ['silent', '沒有聲音'], ['dead silent', '一點聲音也沒有']], 0, 'The hall was *quiet*. I could hear only soft voices.', '大殿很安靜，我只聽到輕輕的說話聲。', '還有輕輕的人聲：只是安靜。'],
      ['有多相信', [['suspects', '有點懷疑是'], ['believes', '相信'], ['is convinced', '深信不疑']], 2, 'He *is convinced*. No fact will change his mind.', '他深信不疑，什麼事實也改變不了他。', '什麼都改變不了：最強。'],
      ['有多古老', [['old', '舊'], ['ancient', '古老'], ['as old as the hills', '老得不得了']], 0, 'The bell is *old*: my father remembers the day it came.', '那個鐘很舊了：我父親還記得它運來的那天。', '父親見過它來：只有幾十年，未算古老。'],
      ['有多大', [['large', '大'], ['huge', '巨大'], ['the largest on earth', '全世界最大']], 1, 'The temple is *huge*, but there is a bigger one next door.', '那間寺廟非常大，但隔壁有一間更大。', '隔壁那間更大：不可能是最大。'],
      ['有多美', [['nice', '不錯'], ['beautiful', '美麗'], ['breathtaking', '美得令人屏息']], 2, 'The windows were *breathtaking*. Nobody spoke for a minute.', '那些窗美得令人屏息，一分鐘內沒有人說話。', '所有人都說不出話：最強。'],
      ['有多嚴格', [['suggested', '建議'], ['expected', '應該要'], ['required', '必須']], 1, 'A small gift is *expected*, but nobody will ask you for it.', '按習慣應該送份小禮物，但沒有人會開口要。', '不是規定，但大家都會做：中間那個。']] },
    jn: { t: '古老的故事', tip: ['先發生的，放前面還是後面都可以', '說歷史的句子，常把兩件事的先後合成一句：before、by the time、since。小字後面那半句，才告訴你哪件事先發生。不要只看誰寫在前面。'], s: [
      [['The church was built in 1200.', '教堂建於 1200 年。'], ['The town grew around it.', '小鎮在它周圍發展。'], [['The town grew around the church, *which* was built in 1200.', '小鎮圍繞着 1200 年建成的教堂發展。'], ['The church was built *around* the town in 1200.', '1200 年，教堂圍着小鎮建起來。'], ['The town grew *until* the church was built in 1200.', '小鎮一直發展，直到 1200 年教堂建成。']], '補充資料：逗號加 which。'],
      [['Take off your shoes.', '脫鞋。'], ['Then enter the temple.', '然後進入寺廟。'], [['Take off your shoes *before* entering the temple.', '進入寺廟之前先脫鞋。'], ['Take off your shoes *after* entering the temple.', '進入寺廟之後才脫鞋。'], ['Enter the temple *before* taking off your shoes.', '先進寺廟，後脫鞋。']], '先脫鞋：before 後面放第二件事。'],
      [['They believe different things.', '他們的信仰不同。'], ['They eat lunch together.', '他們一起吃午飯。'], [['*Despite* believing different things, they eat lunch together.', '雖然信仰不同，他們仍一起吃午飯。'], ['They eat lunch together *because of* their different beliefs.', '因為信仰不同，他們才一起吃午飯。'], ['They believe different things *about* lunch.', '他們對午飯有不同的看法。']], '「雖然」：despite 後面放名詞或 -ing。'],
      [['The monk carried a book.', '修士拿着一本書。'], ['The book was older than the church.', '那本書比教堂還老。'], [['The monk carried a book *older than* the church.', '修士拿着一本比教堂還老的書。'], ['The monk, *older than* the church, carried a book.', '那位比教堂還老的修士拿着一本書。'], ['The monk carried a book *into* the old church.', '修士把一本書拿進古老的教堂。']], '說的是書：older than 要緊貼着書。'],
      [['We arrived at noon.', '我們中午到達。'], ['The prayers had already ended.', '祈禱已經結束了。'], [['*By the time* we arrived at noon, the prayers had ended.', '我們中午到達時，祈禱已經結束了。'], ['The prayers ended *as soon as* we arrived at noon.', '我們中午一到，祈禱就結束。'], ['We arrived at noon, *before* the prayers ended.', '我們中午到達，祈禱還未結束。']], 'by the time：到那時，另一件事已經完了。'],
      [['Some people pray in the morning.', '有些人早上祈禱。'], ['Other people pray at night.', '另一些人晚上祈禱。'], [['Some people pray in the morning, *while* others pray at night.', '有些人早上祈禱，另一些人就在晚上。'], ['Some people pray from morning *until* night.', '有些人由早祈禱到晚。'], ['Some people pray in the morning *so that* others can sleep.', '有些人早上祈禱，好讓其他人可以睡。']], '兩邊比較：while 在這裏是「而」，不是「同時」。']] },
    hv: { t: '有學問的長字', tip: ['由尾巴數起，倒數第三截', '尾巴是 -phy、-ty、-cy 的長字，由最後數起，第三截最大聲：phi-LOS-o-phy。尾巴是 -tion、-gion 的，仍是看前一截。'], s: [
      ['philosophy', 'phi-los-o-phy', 1, '哲學', 'My cat has her own *philosophy*.', '我的貓有自己的哲學。', '由尾數起第三截：LOS。'],
      ['religion', 're-li-gion', 1, '宗教', 'They never argue about *religion*.', '他們從不為宗教爭論。', '-gion 跟 -tion 一樣，前一截大聲：LI。'],
      ['institution', 'in-sti-tu-tion', 2, '制度', 'The crown is an old *institution*.', '王室是個古老的制度。', '-tion 前一截：TU。'],
      ['humanity', 'hu-man-i-ty', 1, '人類', 'She still has faith in *humanity*.', '她對人類仍有信心。', '-ity 前一截：MAN。'],
      ['ceremony', 'cer-e-mo-ny', 0, '儀式', 'The *ceremony* begins at noon.', '儀式中午開始。', '這個例外，第一截最大聲：CER。'],
      ['tradition', 'tra-di-tion', 1, '傳統', 'We keep one *tradition*: soup.', '我們保留一個傳統：湯。', '-tion 前一截：DI。']] }
  });

  /* ═════ 第 96 站 戰爭與和平 ═════ */
  S(96, {
    st: { n: '戰爭與和平', can: '看得懂戰爭新聞、紀念碑和老兵的故事；知道誰打誰、怎樣停火、人們怎樣重新開始', st: [100], art: 's96',
      more: ['由受傷，到整條街沒有了', '兩件大事，怎樣合成一句', '軍隊的長字，有些讀法很奇怪'] },
    tr: { n: '說一件東西，其實說人', idea: '新聞很愛用一樣東西代表一羣人：the White House（白宮）說話的，是總統的團隊，不是那座房子。東西不會說話、不會拒絕；看到它做了人才會做的事，就問：這是說誰？',
      ex: ['The *White House* said no. An hour later, it said maybe.', '房子不會說話。說話的是在白宮工作的人：美國總統的團隊。', 'said no|it said maybe'],
      l: [
        { n: '地方代表人', s: [
          ['*The palace* has not answered our letters, but the king waved at us.', '王室沒有回覆我們的信，但國王向我們揮了手。', ['王室和他們的職員', '一座房子', '花園'], 'has not answered our letters', '房子不會回信：是裏面的人。'],
          ['*Hollywood* loves a sad ending, as long as the dog lives.', '電影界喜歡悲劇結局，只要那隻狗不死就可以。', ['美國電影界', '一條街', '一隻狗'], 'loves a sad ending', '會喜歡結局的，是拍電影的人。'],
          ['*The whole village* came to say goodbye, carrying soup.', '全村人都拿着湯來送行。', ['村裏所有人', '村裏的房屋', '村長一個人'], 'came to say goodbye, carrying soup', '拿着湯的不會是房屋：是人。'],
          ['*Wall Street* went to bed worried last night.', '昨晚，金融界帶着憂慮睡覺。', ['美國金融界', '一條有牆的街', '牀舖公司'], 'went to bed worried', '會擔心的是人：在那條街做金融的人。'],
          ['*The kitchen* is angry: table nine sent the fish back twice.', '廚房的人很生氣：九號桌把魚退回了兩次。', ['廚師們', '爐具', '那條魚'], 'sent the fish back twice', '會生氣的是煮魚的人。'],
          ['*Table six* would like more bread, please.', '六號桌的客人想要多一點麵包。', ['六號桌的客人', '一張木桌', '六張桌'], 'would like more bread', '桌子不吃麵包：是坐在那裏的人。']] },
        { n: '東西代表事情', s: [
          ['The two sides agreed to *lay down their arms* and talk.', '雙方同意放下武器，坐下來談。', ['放下武器', '放下手臂', '躺下睡覺'], 'agreed to|and talk', '這裏的 arms 是武器，不是手臂：不打，改為談。'],
          ['The president promised there would be no *boots on the ground*, only planes.', '總統承諾不會派地面部隊，只會派飛機。', ['地面上的士兵', '地上的鞋', '鞋店'], 'only planes', '靴由士兵穿着：派靴即是派人。'],
          ['She chose *the pen*, not the sword, and wrote forty books.', '她選擇用筆，而不是用劍，寫了四十本書。', ['用文字', '一枝鋼筆', '監獄'], 'wrote forty books', '筆代表寫作，劍代表打仗。'],
          ['He gave his life to *the stage* and died in his costume.', '他一生獻給舞台，去世時還穿着戲服。', ['演戲這一行', '一個木台', '巴士站'], 'died in his costume', '穿戲服的人：獻給演戲。'],
          ['Do not worry about *the suits* upstairs. We know how the machines work.', '不用管樓上那些高層。機器怎樣運作，我們才清楚。', ['穿西裝的高層', '衣櫃裏的西裝', '洗衣店'], 'upstairs|We know how the machines work', '西裝代表穿西裝的人：公司高層。'],
          ['He has *a mouth to feed* now, so he took a second job.', '他現在有個孩子要養，所以多打一份工。', ['一個要養的人', '一間餐廳', '牙痛'], 'took a second job', '一張口代表一個要吃飯的人。']] }] },
    tx: [
      { k: 'fcard', t: '前線明信片', from: 'ARMY POST', head: 'Field Postcard', cut: [3, 6, 7], by: 'Albert', on: '14 November', b: `
S Cross out|O the lines that are not true.|V Write|O nothing else.=劃去不正確的句子。不要寫任何其他東西。
M If you add one word,|S this card|V will be *destroyed*.=多寫一個字，這張卡就會被銷毀。

S I|V am|C quite well.=我很好。
S I|V am|A in hospital|- and|V am getting|C better.=我在醫院，正在好轉。
S I|V have received|O your letter.=我收到你的信。
S I|V have received|O your *parcel*.=我收到你的包裹。
S I|V have heard|O nothing from you|M for a long time.=我很久沒有你的消息。
S I|V am coming|A home|M soon.=我很快會回家。
S A letter|V will follow|M when I have time.=有時間我會再寫信。

- Below, in a museum case:|S his mother|V kept|O this card|A in her Bible|M for forty years.=下面是博物館的說明：他母親把這張卡夾在聖經裏，保存了四十年。
S She|V always said|N the most *important* line was the first one he left.=她總是說，最重要的，是他留下的第一句。`,
        w: [['destroyed', 4, ['銷毀', '寄出', '打開'], 'Write nothing else|If you add one word', '多寫一個字就不可以寄：會被毀掉。'], ['parcel', 28, ['包裹', '部分', '公園'], 'I have received your letter', '上一句是信，家人還會寄什麼給他？'], ['important', 14, ['重要的', '入口的', '有趣的'], 'kept this card|the first one he left', '四十年都留着，她最看重哪一句？']],
        q: [['Albert 有沒有受傷入院？', '沒有，那句劃掉了', '有，正在好轉', '看不出來', 3], ['為什麼不可以自己寫字？', '卡會被銷毀', '沒有筆', '郵費會貴', 1], ['母親最重視哪一句？', '我很好', '我很快會回家', '我收到你的信', 10]] },
      { k: 'talk', t: '外公的獎牌', av: 'granny', pic: 'medal bowl', vo: 'mg', b: `
A>- Grandpa,|V were|S you|C a *soldier*?=外公，你當過兵嗎？
B>S I|V was|C a cook in the navy.=我在海軍當廚師。
A>V Did|S you|V fight|- in any battles?=你打過仗嗎？
B>- Every day.|S Four hundred men, one oven, and no *salt*.=每天都打。四百個人、一個焗爐，還沒有鹽。
A>- And|O what|V is|S this *medal* for?=那這個獎牌是為了什麼？
B>M One night|S a bomb|V hit|O the kitchen.|S The soup|V was|C ready.|- So|S I|V served|O it.=有一晚，炸彈擊中廚房。湯煲好了，我就照樣端出去。
A>V Were|S you|C afraid?=你害怕嗎？
B>- Of course.|S Everybody|V was.|- But|S they|V were|C hungry|- too.=當然怕，人人都怕。但是他們也很餓。
A>S That|V is|C brave, Grandpa.=外公，你很勇敢。
B>- No.|S That|V is|C lunch.=不是，那只是午飯。`,
        w: [['soldier', 9, ['軍人', '售貨員', '裁縫'], 'fight in any battles|in the navy', '在海軍，又可能打過仗：軍人。'], ['salt', 5, ['鹽', '士兵', '沙拉'], 'one oven|a cook', '廚師說廚房缺什麼：煮湯要用的。'], ['medal', 4, ['獎牌', '金屬', '藥'], 'That is brave', '做了勇敢的事，會得到的東西。']],
        q: [['外公在軍隊做什麼？', '廚師', '打仗', '醫生', 1], ['他為什麼得到獎牌？', '廚房被炸，仍端湯出去', '打沉敵船', '做了四百人的飯', 5], ['外公怎樣說自己勇不勇敢？', '那只是午飯', '他最勇敢', '他不怕', 9]] },
      { k: 'news', t: '沒有軍隊的國家', head: 'The Country That Threw Away Its Army', pic: 'hammerwall', b: `
M On the first of December 1948,|S the leader of Costa Rica|V picked up|O a big *hammer*.=1948 年 12 月 1 日，哥斯達黎加的領袖拿起一個大鎚。
S A crowd|V was watching.|S He|V hit|O the wall of an army building.=一大羣人看着。他向一座軍營的牆鎚下去。
S A piece of the tower|V fell.|S The army|V was over.=一塊塔樓的磚掉下來，軍隊從此沒有了。

S It|V was|C a strange thing for a *winner* to do.=作為勝利的一方，這樣做很奇怪。
M Only months before,|S the country|V had been|A in a civil war,|- and|S his side|V had won.=幾個月之前，國家還在內戰，贏的正是他那一方。
S Most leaders|V would have made|O the army|C bigger.=大多數領袖會把軍隊變得更大。
S He|V gave|O the building|- to the national *museum*.=他把那座建築交給國家博物館。

M The next year,|S the new law of the land|V said|O it|A in black and white:|- no army.=第二年，國家的新憲法白紙黑字寫明：不設軍隊。
S Police|V guard|O the streets.|S The money|V could go|- to schools and doctors.=警察守護街道，錢就可以用在學校和醫生身上。
S You|V can still see|O the old building|M today.|S There|V are|S holes from bullets|A in its walls,|- and butterflies|A in its garden.=今天你仍可以看到那座舊建築：牆上有子彈孔，花園裏有蝴蝶。`,
        w: [['hammer', 48, ['鎚', '漢堡', '帽'], 'hit the wall', '用來打牆的工具。'], ['winner', 9, ['勝利者', '冬天', '畫家'], 'his side had won', 'win 加 -er：贏的人。'], ['museum', 24, ['博物館', '音樂', '市場'], 'You can still see the old building today', '今天可以進去參觀的地方。']],
        q: [['他為什麼打那幅牆？', '表示不再要軍隊', '想建新的軍營', '牆快要倒', 2], ['為什麼說這樣做很奇怪？', '他剛剛打贏內戰', '他輸了', '軍隊很小', 4], ['那座建築現在是什麼？', '博物館', '學校', '醫院', 6]] },
      { k: 'plaq', t: '活下來的樹', from: 'CITY OF HIROSHIMA', head: 'The Tree That Lived', pic: 'ginkgo', b: `
S This tree|V is|C a ginkgo.|S It|V stood|A here,|C about 1,100 metres from the centre,|M when the bomb fell.=這是一棵銀杏。炸彈落下時，它就在這裏，離中心大約 1,100 米。
# 1945|The temple is destroyed. The tree is not.=寺廟毀了，樹沒有。
# 1994|The tree is saved from the plan for a new temple=新寺廟的計劃，決定保留這棵樹
# 2011|Seeds begin to travel the world=種子開始送到世界各地

S People|V had said|N nothing would grow here again.=人們說過，這裏不會再長出任何東西。
M Then|S green *buds*|V opened|A on black branches.=然後，燒黑的樹枝上長出了綠芽。
M When the new temple was planned,|S some|V wanted|N to cut the tree down.=設計新寺廟時，有人想把樹斬掉。
- Instead,|S the front stairs|V were *split*|A in two,|- and|S the tree|V stands|A between them.=結果，門前的樓梯分成兩邊，樹就站在中間。
S About 160 trees that *survived* the bomb|V are still living|A in the city.=城裏大約還有 160 棵捱過炸彈的樹。
S Their seeds|V now grow|A in more than forty countries.=它們的種子，現在長在四十多個國家。`,
        w: [['buds', 48, ['芽', '朋友', '蟲'], 'green|on black branches', '樹枝上長出綠色的東西：芽。'], ['split', 6, ['分開', '吐', '關上'], 'in two', '一條樓梯變成兩邊：分開。'], ['survived', 95, ['活過', '服務', '到達'], 'are still living', '炸彈之後仍然活着的樹。']],
        q: [['炸彈落下後，寺廟怎樣？', '毀了', '沒有事', '搬走了', 1], ['新寺廟怎樣保留這棵樹？', '樓梯分成兩邊', '把樹搬走', '建在另一條街', 7], ['今天還有多少棵這樣的樹？', '大約 160 棵', '只有一棵', '四十棵', 8]] },
      { k: 'feat', t: '過關：會搬炮彈的熊', from: 'HISTORY MATTERS', head: 'Private Wojtek', sub: 'He was a soldier in the Polish army. He was also a bear.', by: 'Hana Kowalska', pic: 'wojtek', pull: 'Old soldiers tell good stories.', b: `
M In 1942,|S a boy in the mountains of Iran|V sold|O a baby bear|- to a group of Polish soldiers.=1942 年，伊朗山區一個男孩把一隻小熊賣給一羣波蘭士兵。
S They|V had lost|O their homes.|S The bear|V had lost|O his mother.=士兵失去了家，小熊失去了母親。
S They|V fed|O him|O milk from a bottle|- and|V named|O him|C Wojtek.=他們用瓶子餵牠喝奶，給牠取名 Wojtek。

S He|V slept|A in their *tent*.|S He|V loved|O wrestling, sweet things and warm showers.=牠睡在他們的帳篷裏，喜歡摔角、甜食和暖水浴。
M When the army sailed for Italy,|S no animals|V were allowed|A on the ship.=軍隊坐船去意大利時，船上不准帶動物。
- So|S they|V made|O him|C a *private*, with his own number.=於是他們讓牠做了一名二等兵，還有自己的編號。

M In 1944|S they|V fought|- in a terrible battle for a mountain.=1944 年，他們為了一座山，打了一場慘烈的仗。
S Men|V carried|O heavy boxes of shells|A up to the guns.=士兵把一箱箱沉重的炮彈搬到大炮旁邊。
S Wojtek|V watched,|- then|V held out|O his arms.=Wojtek 看着，然後伸出雙臂。
S He|V carried|O boxes|- too,|S the men|V said,|- and|V never dropped|O one.=士兵們說，牠也來搬箱子，而且一箱也沒有掉過。
M After that,|S a bear with a *shell*|V became|C the badge on their arms.=之後，一隻拿着炮彈的熊，成了他們臂上的徽章。

S Parts of the story|V may have grown|M over the years.|S Old soldiers|V tell|O good stories.=故事有些部分，可能隨年月越說越大。老兵都很會說故事。
M After the war|S he|V lived|A in Edinburgh Zoo.=戰後，牠住在愛丁堡動物園。
M Now and then|S a visitor|V called out|A in Polish.|S The old bear|V stood up|- and|V waved.=偶爾有遊客用波蘭話叫牠，那隻老熊就會站起來揮手。`,
        w: [['tent', 48, ['帳篷', '十', '租客'], 'He slept in their', '士兵在外面睡在哪裏？'], ['private', 91, ['二等兵', '私人的', '海盜'], 'with his own number', '平時是「私人的」，但在軍隊是最低一級的兵。'], ['shell', 96, ['炮彈', '貝殼', '蛋殼'], 'the badge|the guns', '平時是貝殼。在大炮旁邊，就是炮彈。']],
        q: [['為什麼讓熊當兵？', '船上不准帶動物', '沒有足夠的士兵', '牠很會打仗', 4], ['牠在戰場上做了什麼？', '搬炮彈箱', '咬敵人', '煮飯', 9], ['作者對故事有什麼保留？', '有些部分可能誇大了', '全部是假的', '熊沒有去過意大利', 11]] }
    ],
    wd: [
      { n: '軍隊的人', w: ['military|C|軍事的；軍隊|He left military service in May.|他五月退伍。', 'navy|A|海軍|My aunt was in the Royal Navy.|我姑母當過皇家海軍。', 'colonel|C|上校|Good eyes are a requirement for a colonel.|眼力好是當上校的必須條件。', 'veteran|C|退伍軍人；老手|She is a veteran of three wars.|她是經歷過三場戰爭的老兵。', 'marine|C|海洋的；海軍陸戰隊|Marine life is coming back to the western coast.|海洋生物正在回到西岸。', 'fleet|O|艦隊；車隊|They own a fleet of taxis.|他們有一隊的士。', 'squad|S|小隊|The squad won the contest.|這隊贏了比賽。', 'prisoner|S|囚犯；俘虜|The prisoner learned to paint.|那名囚犯學會了畫畫。'] },
      { n: '打仗的字', w: ['battle|O|戰役|They had a week to prepare for battle.|他們有一星期準備作戰。', 'combat|O|戰鬥|We combat rust with paint.|我們用油漆對抗鐵鏽。', 'bomb|O|炸彈|They found a massive bomb in the garden.|他們在花園發現一個巨型炸彈。', 'nuclear|C|核能的|The nuclear station is closed for maintenance.|核電站因維修關閉。', 'bullet|S|子彈|The bullet missed him.|子彈沒有打中他。', 'invasion|O|入侵|It was an invasion of ants.|這是螞蟻入侵。', 'destruction|O|破壞|The storm brought massive destruction.|暴風雨帶來巨大的破壞。', 'aircraft|S|飛機|Only domestic aircraft land here.|只有本地航線的飛機在這裏降落。'] },
      { n: '國家大事', w: ['political|C|政治的|Environmental questions are political too.|環境問題也是政治問題。', 'democracy|S|民主|Democracy needs patience.|民主需要耐性。', 'revolution|O|革命|She was involved in the revolution.|她參與過那場革命。', 'liberty|O|自由|He never forgot the importance of liberty.|他從沒有忘記自由的重要。', 'federal|C|聯邦的|It is federal legislation.|這是聯邦法例。', 'civil|C|公民的；民事的|They fought for civil rights.|他們爭取公民權利。', 'regime|A|政權|People suffered under the old regime.|舊政權之下，人民受苦。', 'affairs|O|事務|She looks after his financial affairs.|她替他管理財務。'] },
      { n: '走向和平', w: ['alliance|O|聯盟|The three cities formed a powerful alliance.|三個城市結成強大的聯盟。', 'resistance|S|抵抗|There was no resistance.|沒有人抵抗。', 'resolution|O|決議；決心|A resolution without action is a wish.|沒有行動的決心，只是願望。', 'unity|S|團結|A lack of unity lost them the game.|不夠團結，令他們輸了比賽。', 'protection|O|保護|Wear a hat for protection throughout the day.|整天都要戴帽保護自己。', 'honour|O|榮幸；榮譽|It is an honour to meet you.|很榮幸認識你。', 'peaceful|C|和平的；平靜的|They want peaceful relations.|他們想要和平的關係。', 'defence|O|防衛|The wall was built for defence.|那道牆是為防衛而建。'] }
    ],
    gd: { t: '有多嚴重', tip: ['看新聞用的是哪個字', '新聞每天都要說事情有多嚴重。damaged 是損壞，destroyed 是完全沒有了。看清楚句子裏還剩下什麼，就知道是哪個字。'], s: [
      ['壞到什麼程度', [['damaged', '損壞'], ['badly damaged', '嚴重損壞'], ['destroyed', '全毀']], 0, 'The bridge was *damaged*, but cars could still cross.', '橋損壞了，但汽車仍可以過。', '車還過得到：未算嚴重。'],
      ['傷得有多重', [['slightly hurt', '輕傷'], ['injured', '受傷'], ['killed', '死亡']], 1, 'Two men were *injured* and will stay in hospital for a week.', '兩名男子受傷，要留院一星期。', '要留院一星期：不是輕傷，也沒有死。'],
      ['有多堅決', [['asked', '請求'], ['urged', '極力呼籲'], ['ordered', '下令']], 2, 'The army *ordered* everyone to leave. There was no choice.', '軍隊下令所有人離開，沒有選擇。', '沒有選擇：不是請求，是命令。'],
      ['有多少人', [['a few', '幾個'], ['dozens of', '幾十個'], ['thousands of', '幾千個']], 1, 'He brought *dozens of* letters home in one shoebox.', '他用一個鞋盒，帶了幾十封信回家。', '一個鞋盒裝得下：幾十封。幾千封就裝不下。'],
      ['有多和平', [['tense', '氣氛緊張'], ['calm', '平靜'], ['peaceful', '和平安穩']], 0, 'The border was *tense*. Nobody fired, but nobody slept.', '邊境氣氛緊張：沒有人開槍，也沒有人睡得着。', '沒有開槍，但人人睡不着：一點也不安穩。'],
      ['打得有多大', [['a clash', '小衝突'], ['a battle', '一場戰役'], ['a war', '一場戰爭']], 2, 'It was *a war*: six years, forty countries.', '那是一場戰爭：六年，四十個國家。', '六年、四十個國家：最大的那個。']] },
    jn: { t: '合成一段歷史', tip: ['寫歷史的人，最愛長句', '歷史書會把幾件事塞進一句。拆開來，每句都很短。先找主角，再看哪個小字把兩件事扣在一起：after、where、in order to。'], s: [
      [['The war ended.', '戰爭結束了。'], ['The soldiers went home.', '士兵回家了。'], [['*Once* the war had ended, the soldiers went home.', '戰爭一結束，士兵就回家了。'], ['The war ended *so that* the soldiers went to war.', '戰爭結束，好讓士兵去打仗。'], ['The soldiers went home *before* the war ended.', '戰爭結束之前，士兵就回家了。']], '一完就走：once 在這裏是「一……就」。'],
      [['They signed a paper.', '他們簽了一份文件。'], ['They wanted to stop the fighting.', '他們想停止打仗。'], [['They signed a paper *in order to* stop the fighting.', '為了停止打仗，他們簽了一份文件。'], ['They signed a paper *because* the fighting never stopped them.', '因為打仗從沒有阻止他們，他們簽了文件。'], ['They stopped signing papers *and* went on fighting.', '他們不再簽文件，繼續打仗。']], '說目的：in order to，為了。'],
      [['This is the village.', '就是這條村。'], ['My grandfather was born there.', '我爺爺在那裏出生。'], [['This is the village *where* my grandfather was born.', '這就是我爺爺出生的村。'], ['This is the village *that* my grandfather built.', '這就是我爺爺興建的村。'], ['My grandfather left the village *when* he was born.', '我爺爺一出生就離開了村。']], '說地方：where。'],
      [['The town had no food.', '小鎮沒有食物。'], ['Nobody gave up.', '沒有人放棄。'], [['The town had no food, *and yet* nobody gave up.', '小鎮沒有食物，但沒有人放棄。'], ['Nobody gave up *because* the town had no food.', '因為小鎮沒有食物，所以沒有人放棄。'], ['The town had no food *until* everybody gave up.', '直到所有人都放棄，小鎮才有食物。']], '想不到的：and yet，然而。'],
      [['Thousands lost their homes.', '幾千人失去家園。'], ['Some of them were children.', '當中有些是孩子。'], [['Thousands lost their homes, *including* children.', '幾千人失去家園，包括孩子。'], ['Thousands of children lost *only* their homes.', '幾千個孩子只是失去家園。'], ['Everyone *except* the children lost their homes.', '除了孩子，所有人都失去家園。']], '其中有些：including，包括。'],
      [['The general spoke first.', '將軍先說話。'], ['The nurse was braver.', '護士更勇敢。'], [['The general spoke first, *but* the nurse was braver.', '將軍先說話，但護士更勇敢。'], ['The general, *braver* than the nurse, spoke first.', '比護士更勇敢的將軍先說話。'], ['The nurse spoke first, *so* the general was braver.', '護士先說話，所以將軍更勇敢。']], '兩個人對比：but。']] },
    hv: { t: '軍事新聞的長字', tip: ['聽新聞，先捉最大聲那截', '新聞報得很快，你不會聽清每一截。但最大聲那截總會很清楚：de-MOC-ra-cy、rev-o-LU-tion。先認得這截，再猜整個字。'], s: [
      ['military', 'mil-i-tar-y', 0, '軍事的', 'It is a *military* secret.', '這是軍事祕密。', '第一截最大聲：MIL。'],
      ['democracy', 'de-moc-ra-cy', 1, '民主', 'They voted for *democracy*.', '他們投票支持民主。', '由尾數起第三截：MOC。'],
      ['revolution', 'rev-o-lu-tion', 2, '革命', 'A quiet *revolution* began.', '一場安靜的革命開始了。', '-tion 前一截：LU。'],
      ['political', 'po-lit-i-cal', 1, '政治的', 'He keeps his *political* views at home.', '他的政治看法只在家裏說。', '-ical 前一截：LIT。politics 就在 POL。'],
      ['colonel', 'colo-nel', 0, '上校', 'The *colonel* saluted the cook.', '上校向廚師敬禮。', '寫法很長，讀起來像 KER-nel，前面大聲。'],
      ['alliance', 'al-li-ance', 1, '聯盟', 'The *alliance* lasted a century.', '聯盟維持了一個世紀。', '跟 ally 的動詞一樣，中間最大聲：LI。']] }
  });
})(window.ENG_ROUTE);
