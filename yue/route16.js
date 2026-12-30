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
    st: { n: '大公司', can: '睇得明公司架構圖、內部通告同年報入面嘅大詞；知邊個管邊個、公司發生咗乜嘢事', st: [95], art: 's91',
      more: ['三個字意思相近，邊個最強', '兩句短句，合成一句長嘅', '長字唔使驚，搵最大聲嗰一截'] },
    tr: { n: '兩頭剝開', idea: '長字多數係一個熟字，前後各加一塊。先攞走前面嘅 un-、re-、mis-，再攞走後面嘅 -ment、-ation、-able，中間嗰個就係你認得嘅字。',
      ex: ['Two hundred people face *unemployment* when the factory closes.', 'employ 係僱用，前面 un- 係「唔」，後面 -ment 變名詞：冇人僱用，即係失業。', 'when the factory closes'],
      l: [
        { n: '公司入面嘅長字', s: [
          ['The *reorganisation* means new teams, new desks and new bosses.', '重組之後，會有新嘅團隊、新嘅座位同新嘅上司。', ['重組', '年會', '罷工'], 'new teams, new desks and new bosses', 'organise 係組織，re- 係再一次：重新組織。'],
          ['Because of *mismanagement*, nobody knew where the money went.', '因為管理不善，冇人知錢去咗邊度。', ['管理不善', '天氣太差', '加咗人工'], 'nobody knew where the money went', 'manage 係管理，mis- 係做錯，-ment 變名詞。'],
          ['We are a *multinational*, with offices in forty countries.', '我哋係跨國公司，喺四十個國家有辦公室。', ['跨國公司', '細舖', '政府部門'], 'offices in forty countries', 'nation 係國家，multi- 係好多：好多國家。'],
          ['She was *overqualified*: a doctor of science does not need to make coffee.', '佢資歷太高：理學博士唔使嚟沖咖啡。', ['資歷太高', '年紀太細', '遲到咗'], 'a doctor of science', 'qualify 係合資格，over- 係太多：好到過咗龍。'],
          ['The two offices work *independently*. Neither asks the other for help.', '兩間辦公室各自運作，邊個都冇搵邊個幫手。', ['各自獨立咁', '成晚不停咁', '客客氣氣咁'], 'Neither asks the other', 'depend 係靠，in- 係唔，-ly 係點樣做：唔靠人哋。'],
          ['There was a *disagreement* about money, and they stopped talking.', '佢哋為咗錢意見唔夾，從此冇再傾偈。', ['意見唔夾', '簽咗合約', '一齊慶祝'], 'they stopped talking', 'agree 係同意，dis- 係唔：唔同意。']] },
        { n: '報告入面嘅長字', s: [
          ['Sales were *unpredictable*: up on Monday, down on Tuesday.', '銷情無法預測：星期一升，星期二跌。', ['無法預測嘅', '非常好嘅', '冇人睇嘅'], 'up on Monday, down on Tuesday', 'predict 係預測，un- 係唔，-able 係可以：唔可以預測。'],
          ['The new plan was *unsuccessful*, so we went back to the old one.', '新計劃失敗咗，所以我哋用返舊嘅。', ['失敗嘅', '好貴嘅', '祕密嘅'], 'we went back to the old one', 'success 係成功，un- 係唔：唔成功。'],
          ['The *underpayment* was found in May, and staff got the missing money in June.', '五月發現少俾咗工資，六月員工收到欠佢哋嘅錢。', ['俾少咗錢', '俾多咗錢', '唔記得咗簽名'], 'got the missing money', 'pay 係俾錢，under- 係唔夠：俾得唔夠。'],
          ['Please stop the *unnecessary* printing. We all have screens.', '請唔好再做唔必要嘅列印，我哋人人都有屏幕。', ['唔必要嘅', '彩色嘅', '免費嘅'], 'We all have screens', 'necessary 係必要，un- 係唔：唔做都得。'],
          ['His *irresponsible* joke cost the company a million dollars.', '佢嗰個唔負責任嘅笑話，令公司損失一百萬。', ['唔負責任嘅', '好好笑嘅', '好長嘅'], 'cost the company a million dollars', 'responsible 係負責任，ir- 係唔。'],
          ['Ann leaves on Friday, and her *replacement* starts on Monday.', 'Ann 星期五離開，接替佢嘅人星期一返工。', ['接替嘅人', '新嘅座位', '告別會'], 'Ann leaves on Friday', 'place 係位置，re- 係再：再填滿嗰個位置嘅人。']] }] },
    tx: [
      { k: 'orgc', t: '公司架構圖', from: 'GREENWAVE GROUP', head: 'Who Reports to Whom', no: 'From 1 March', tree: [['Chief Executive', 'Rosa Lind'], ['Deputy', 'Sam Okoro'], [['Finance', 'Ivy Chan'], ['Sales', 'Leo Marsh'], ['Personnel', '']]], b: `
M From the first of March,|S our four *divisions*|V will become|C three.=由三月一日起，我哋四個部門會變成三個。
S Marketing and Sales|V are joining together|A under Leo Marsh.=市場部同銷售部會合併，由 Leo Marsh 帶領。

S The three heads|V will *report to*|O Sam, the new deputy.=三位部門主管，會向新任副手 Sam 匯報。
S Sam|V reports|- to Rosa.|S Rosa|V reports|- to nobody,|M except perhaps her mother.=Sam 向 Rosa 匯報。Rosa 唔使向邊個匯報，可能除咗佢媽媽。

S The head of Personnel|V retires|M in April,|- so|S that box|V is|C empty.=人事部主管四月退休，所以嗰一格係吉嘅。
V Could|S it|V be|C you?|V Send|O your name|A to Rosa|M by Friday.=會係你嗎？星期五前，將你嘅名字交俾 Rosa。

S No jobs|V will be lost.|S Only the lines|V are moving.=唔會有人失去工作，只係啲線郁咗位。
S Your desk, your pay and the bad coffee|V will *remain*|C the same.=你嘅座位、你嘅人工同嗰杯難飲嘅咖啡，都唔會變。`,
        w: [['divisions', 5, ['部門', '數學題', '分店'], 'Marketing and Sales', '下一句舉咗例：市場部、銷售部，都係公司嘅部門。'], ['report to', 8, ['向佢匯報，由佢管', '寫報告', '投訴佢'], 'the new deputy', '喺公司入面，你向邊個匯報，邊個就係你嘅上司。'], ['remain', 15, ['維持', '離開', '提醒'], 'the same|No jobs will be lost', '前面講冇人失去工作，座位、人工都一樣：唔變。']],
        q: [['三月之後有幾多個部門？', '三個', '四個', '兩個', 0], ['Leo 嘅上司係邊個？', 'Sam', 'Rosa', 'Ivy', 2], ['邊個職位未有人做？', '人事部主管', '副手', '財務部主管', 4]] },
      { k: 'talk', t: '有蛋糕嘅會議', av: 'staff', pic: 'cake', vo: 'mf', b: `
A>- Excuse me.|V Is|S this|C the *management* meeting?=請問，呢度係管理層會議嗎？
B>S I|V think so.|V Sit down.|S They|V have|O cake.=我想係啦。坐低啦，有蛋糕食。
A>S I|V 'm|C new.|S I|V work|A in Finance.|- And you?=我係新嚟嘅，喺財務部工作。你呢？
B>S I|V 'm not|C sure.|S My department|V has changed|O its name|M three times|M this year.=我唔太肯定。我嘅部門今年改咗三次名。
A>C Who|V is|S your boss?=你嘅上司係邊個？
B>S He|V *resigned*|M in May.|S Nobody|V has noticed.=佢五月辭咗職，冇人發現。
A>- So|O what|V do|S you|V do|M all day?=咁你成日做啲乜？
B>S I|V go|A to meetings.|S I|V *nod*.|S I|V write|O things|V down.=我去開會。我點頭。我寫低啲嘢。
A>- Careful!|S That woman|V is looking|A at us.=小心！嗰個女人望緊我哋。
B>S She|V 's|C the chief executive.|V Smile|- and|V write|O "cake".=佢係行政總裁。微笑，跟住寫低「蛋糕」。`,
        w: [['management', 14, ['管理層', '電話', '經紀'], 'the chief executive|meeting', '連行政總裁都喺度：呢個係上司們嘅會議。'], ['resigned', 22, ['辭職', '升職', '簽咗名'], 'Nobody has noticed', '人都走咗，都冇人發現。re- 加 sign（簽名）：簽紙唔做喇。'], ['nod', 72, ['點頭', '瞓覺', '唱歌'], 'go to meetings', '開會時唔講嘢，最常做嘅動作：上下點頭。']],
        q: [['女同事點解嚟開會？', '有蛋糕食', '佢係上司', '佢要發言', 1], ['佢嘅上司去咗邊度？', '五月辭咗職', '去咗買蛋糕', '喺房入面', 5], ['最後嗰個女人係邊個？', '行政總裁', '新同事', '蛋糕舖嘅人', 9]] },
      { k: 'mail', t: '我哋要合併喇', from: 'Rosa Lind, Chief Executive', sub: 'We are joining with Northgate', pic: 'building hand', b: `
- Dear colleagues,=各位同事：
S You|V may have seen|O the news|M this morning.|S It|V is|C true.=你哋今朝可能已經睇到新聞。係真㗎。
M On the first of June,|S Greenwave and Northgate|V will *merge*|- and|V become|C one company.=六月一日，Greenwave 同 Northgate 會合併成一間公司。
S The new *headquarters*|V will be|A in Lisbon,|- but|S nobody|V has to move.=新總部會喺里斯本，但冇人需要搬。
S I|V know|O the first question in your mind:|- "Is|S my job|C safe?"=我知你哋心入面第一個問題：「我嘅工作保得住嗎？」
S Most jobs|V will not change.|S About thirty|V will.=大部分職位唔變，大約三十個會變。
S We|V will speak|- to those people|M this week, face to face.=呢個星期，我哋會當面同嗰啲同事傾。
M Until then,|V please do not talk|- to the *press*.=喺此之前，請唔好向記者講嘢。
S Personnel|V will hold|O an open meeting|M on Thursday at three.=人事部星期四三點會舉行公開會議。
V Bring|O your hardest questions.=將最難嘅問題帶嚟。
- Rosa=Rosa`,
        w: [['merge', 5, ['合併', '閂門', '搶先'], 'become one company', '兩間變成一間：合併。'], ['headquarters', 24, ['總部', '四分一', '頭痛'], 'The new|in Lisbon', 'head 係頭，quarters 係地方：公司個頭喺嗰度。'], ['press', 8, ['記者、傳媒', '掣', '熨斗'], 'talk to|seen the news', '唔好同邊個講嘢？寫新聞嘅人。']],
        q: [['幾多個職位會變？', '大約三十個', '全部', '冇', 5], ['受影響嘅人點樣知？', '公司當面話俾佢哋知', '睇新聞', '收到電郵', 6], ['星期四三點有乜嘢？', '公開會議', '告別會', '搬去里斯本', 8]] },
      { k: 'news', t: '寄俾所有人嘅離職電郵', head: 'The Goodbye Email That Went to Everyone', pic: 'wrongmail', b: `
M One Friday in April 2012,|S a worker|V was leaving|O a big investment company.=2012 年 4 月一個星期五，一間大型投資公司有一位員工要走。
S *Personnel*|V wrote|O the usual goodbye email.=人事部寫咗一封例行嘅離職電郵。
S It|V told|O the reader|N to give back company property and to keep company secrets.=電郵叫收件人交返公司嘅嘢，又要守住公司嘅祕密。
S It|V was meant|- for one person.|S It|V went|A to all 1,300 staff,|A around the world.=封信本來只係俾一個人，結果去咗全球一千三百名員工嗰度。

M For twenty-five minutes,|S people|V wondered|N if they still had a job.=有二十五分鐘，大家都諗緊自己仲有冇份工。
M Then|S a second email|V arrived.|S The company|V *apologised*:|S it|V was|C a mistake in the office.=跟住嚟咗第二封電郵。公司道歉：係辦公室搞錯咗。
S The first email|V never *actually* said|N "you are fired", the company explained.=公司解釋，第一封電郵其實從來冇講過「你俾人炒咗」。
S It|V only said|N what people must do when they go.=佢淨係講咗離職嘅人要做乜嘢。

V Read|O an email|M twice|M before you panic.=收到電郵，睇兩次先好驚。
V Read|O the "To" line|M twice|M before you send.=寄出電郵，先睇兩次「收件人」。`,
        w: [['Personnel', 5, ['人事部', '私人嘅事', '郵差'], 'goodbye email|a worker was leaving', '有人離職，由邊個部門寫信？管員工嘅嗰個。'], ['apologised', 22, ['道歉', '恭喜', '嬲'], 'it was a mistake', '公司搞錯咗，所以要講對唔住。'], ['actually', 41, ['其實', '即刻', '大聲咁'], 'the company explained', '大家以為係咁，公司出嚟解釋真相：其實冇講過。']],
        q: [['嗰封電郵本來俾幾多人？', '一個人', '二十五人', '一千三百人', 3], ['第一封電郵講咗乜嘢？', '離職嘅人要做嘅事', '所有人俾人炒', '公司要執笠', 7], ['作者最後勸你乜嘢？', '睇清楚先好驚，先好寄出', '唔好用電郵', '早啲辭職', 8]] },
      { k: 'feat', t: '過關：一千四百歲嘅公司', from: 'WORK & PEOPLE', head: 'The Company That Lived for 1,400 Years', sub: 'It built one temple. Then it built it again, and again, and again.', by: 'Alma Reyes', pic: 'kongo', pull: 'Do one thing, and do it for a very long time.', b: `
M In the year 578,|S a prince in Japan|V wanted|N to build a great temple.=公元 578 年，日本一位王子想建一座宏偉嘅寺廟。
S Nobody there|V knew how,|- so|S three *carpenters*|V were brought|A from across the sea.=當地冇人識得點樣做，於是由海嘅另一邊請咗三位木匠嚟。
S One of them|V stayed.|S His company, Kongo Gumi,|V is often called|C the oldest in the world.=其中一位留低咗。佢嘅公司「金剛組」，成日俾人叫做世上最古老嘅公司。

S The temple|V burned down|M again and again.|M Each time,|S the same family|V built|O it|A back up.=寺廟一次又一次燒冧，每次都係同一個家族重建。
S The eldest son|V did not always lead the company.|S The family|V chose|O the best person.=帶領公司嘅唔一定係長子，家族會揀最合適嘅人。
S The business|V lived through|O wars, earthquakes and some forty *generations*.=呢門生意，經歷過戰爭、地震，傳咗大約四十代。
M In the Second World War,|S nobody|V ordered|O temples.|S They|V made|O wooden boxes for the dead.=第二次世界大戰時，冇人要起寺廟，佢哋就替死者造木箱。

M Then,|M in the 1980s,|S the company|V made|O a very modern mistake.=跟住，喺八十年代，公司犯咗一個好現代嘅錯。
S It|V *borrowed*|O a mountain of money|- and|V bought|O land.=佢借咗一大筆錢買地。
S The price of land|V fell.|S The debt|V did not.=地價跌咗，但筆債冇跌。
M In 2006,|S a larger company|V took over|O the business.=2006 年，一間更大嘅公司接管咗呢門生意。

S The name|V is|A still there,|- and|S its carpenters|V still build|O temples|M today.=個名仲喺度，啲木匠今日都仲起緊寺廟。
S Perhaps|S the lesson|V is|C old too.=可能，呢個教訓都好古老。
V Do|O one thing,|- and|V do|O it|M for a very long time.=淨係做一件事，而且做好耐好耐。`,
        w: [['carpenters', 48, ['木匠', '地毯商人', '軍人'], 'build a great temple', '要起木造嘅寺廟，就要搵識做木嘅人。'], ['generations', 21, ['代（人）', '發電機', '分店'], 'some forty|wars, earthquakes', '一千四百年，父傳子，傳咗四十多次。'], ['borrowed', 22, ['借咗', '賺咗', '埋咗'], 'The debt did not', '後面有 debt（債）：啲錢係借返嚟嘅。']],
        q: [['公司點解成立？', '王子要建寺廟', '家族想賣地', '戰爭要造船', 0], ['邊個可以帶領呢間公司？', '最合適嘅人', '一定係長子', '王子', 4], ['公司點解出事？', '借錢買地，地價跌咗', '寺廟燒冧咗', '木匠都走咗', 8]] }
    ],
    wd: [
      { n: '公司嘅部分', w: ['management|S|管理層；管理|Management wants a word with you.|管理層想同你傾吓。', 'division|O|部門；分開|She runs a regional division.|佢管理一個地區部門。', 'headquarters|A|總部|She was called to headquarters.|佢俾人叫去總部。', 'administration|S|行政；政府|Regional administration will send you a pass.|地區行政部會寄通行證俾你。', 'personnel|C|人事部；人員|This is an internal personnel question.|呢個係內部嘅人事問題。', 'finance|S|財務；金融|Finance says no again.|財務部又講唔行。', 'corporate|C|公司嘅|I do not own an appropriate corporate suit.|我冇合適嘅返工西裝。', 'organisation|S|機構；組織|It is a small organisation with a big heart.|呢個係個好有心嘅細機構。'] },
      { n: '邊個高邊個低', w: ['senior|C|高級嘅；年長嘅|Two senior people have left.|兩位高層離開咗。', 'junior|C|初級嘅|A typical junior clerk knows everything.|典型嘅初級文員，乜都知。', 'deputy|S|副手|His deputy does all the work.|工作全由佢嘅副手做。', 'secretary|S|祕書；部長|Leave it with my secretary.|交俾我嘅祕書就得。', 'commissioner|S|專員；處長|The police commissioner took the bus.|警務處長搭咗巴士。', 'fellow|C|同伴嘅；老兄|She thanked her dedicated fellow workers.|佢多謝盡心盡力嘅同事。', 'professional|C|專業嘅|He is a dedicated professional.|佢係位盡心盡力嘅專業人士。', 'assistant|S|助理|My most recent assistant was a parrot.|我最近一任助理係隻鸚鵡。'] },
      { n: '公司會做嘅事', w: ['appoint|V|委任|They will appoint a new boss.|佢哋會委任新上司。', 'acquire|V|收購；攞到|He acquired great wealth from tea.|佢靠茶葉得到巨大財富。', 'operate|V|營運；操作；做手術|They must operate now. It needs immediate action.|佢哋而家就要做手術，呢件事要即刻做。', 'extend|V|延長|They want to extend the introduction.|佢哋想將引言加長。', 'implement|V|執行|They will implement the new legislation in June.|佢哋六月會執行新法例。', 'participate|V|參與|Prepare before you participate.|參加之前要先準備。', 'contribute|V|貢獻；捐出|Everyone can contribute to the task.|每個人都可以為呢件工作出力。', 'merge|V|合併|It is an internal matter until we merge.|合併之前，呢個係內部事務。'] },
      { n: '年報入面嘅大詞', w: ['development|S|發展|Development in this sector is slow.|呢個行業發展緩慢。', 'production|S|生產|Domestic production of rice is down.|國內嘅米產量下跌。', 'performance|S|表現；演出|Your recent performance was excellent.|你最近嘅表現非常好。', 'output|O|產量；輸出|Our initial output was small.|我哋最初嘅產量好少。', 'range|O|範圍；系列|They sell a wide range of tea.|佢哋賣好多種茶。', 'standard|O|標準；標準嘅|We test it to ensure a high standard.|我哋會測試，確保夠水準。', 'overall|C|成體嘅|Her overall wealth is a secret.|佢嘅總財富係個祕密。', 'primary|C|主要嘅；最初嘅|Our primary goal is sleep.|我哋嘅主要目標係瞓覺。'] }
    ],
    gd: { t: '返工嘅一日', tip: ['睇咗情況，先揀強弱', '意思相近嘅字，力度可以差好遠。fine、good、excellent 都係好，但你聽得出邊個最好。睇吓句子入面發生咗乜嘢事，就知要用幾強嘅字。'], s: [
      ['間房有幾滿', [['empty', '吉嘅'], ['half full', '半滿'], ['packed', '擠滿咗']], 1, 'There were ten chairs and five people, so the room was *half full*.', '有十張椅、五個人，所以間房半滿。', '十張坐咗五張：啱啱好一半。'],
      ['有幾常發生', [['rarely', '好少'], ['often', '成日'], ['constantly', '不停咁']], 2, 'The phone rings *constantly*. I cannot finish one sentence.', '電話響個不停，我連一句說話都講唔完。', '連一句說話都講唔完：一直響，冇停過。'],
      ['有幾滿意', [['satisfied', '滿意'], ['pleased', '開心'], ['delighted', '非常開心']], 0, 'The work is correct, so she is *satisfied*. She did not smile.', '工作冇錯，所以佢滿意。佢冇笑。', '冇錯，但都冇笑：只係合格嘅滿意。'],
      ['有幾重要', [['useful', '有用'], ['important', '重要'], ['essential', '必不可少']], 2, 'A pass is *essential*: without it, no door will open.', '通行證必不可少：冇佢，一道門都開唔到。', '冇就乜都做唔到：最強嘅嗰個。'],
      ['升咗幾多', [['edged up', '微升'], ['rose', '上升'], ['soared', '急升']], 0, 'Sales *edged up* from 1,000 to 1,004.', '銷量由 1,000 微升至 1,004。', '只多咗四件：edge 係邊，移咗少少。'],
      ['有幾忙', [['free', '有空'], ['busy', '忙'], ['swamped', '忙到抖唔到氣']], 1, 'I am *busy* until three, but I can see you at four.', '我三點前都忙，但四點可以見你。', '三點前忙，四點就有空：仲未忙到抖唔到氣。']] },
    jn: { t: '兩張便條', tip: ['先想兩句有乜嘢關係', '長句多數係兩句短句合成嘅：因為、雖然、之後、嗰個。先問自己兩件事有乜嘢關係，再睇長句用邊個細字。拆得開，又合得返，長句就難唔到你。'], s: [
      [['The manager was ill.', '經理病咗。'], ['Her deputy ran the meeting.', '佢嘅副手主持會議。'], [['The manager was ill, *so* her deputy ran the meeting.', '經理病咗，所以由副手主持會議。'], ['The manager was ill *because* her deputy ran the meeting.', '經理病咗，因為副手主持咗會議。'], ['The manager ran the meeting *although* her deputy was ill.', '雖然副手病咗，經理仍然主持會議。']], '病咗先，先要人代替：so 帶出結果。'],
      [['Sales went up.', '銷量升咗。'], ['Profits went down.', '利潤跌咗。'], [['*Although* sales went up, profits went down.', '雖然銷量升咗，但利潤跌咗。'], ['Sales went up *because* profits went down.', '銷量升咗，因為利潤跌咗。'], ['Sales *and* profits both went down.', '銷量同利潤都跌咗。']], '一升一跌，同你預計嘅唔同：although。'],
      [['We have an office in Porto.', '我哋喺波圖有辦公室。'], ['It opened in May.', '佢喺五月開張。'], [['We have an office in Porto *that* opened in May.', '我哋喺波圖有一間五月開張嘅辦公室。'], ['We will open an office in Porto *before* May.', '我哋五月前會喺波圖開辦公室。'], ['We closed our office in Porto *in* May.', '我哋五月閂咗波圖嘅辦公室。']], 'It 就係 office：用 that 將後面嗰句掛上去。'],
      [['Leo is an engineer.', 'Leo 係工程師。'], ['Leo runs the factory.', 'Leo 管理工廠。'], [['Leo, *an engineer*, runs the factory.', '工程師 Leo 管理工廠。'], ['Leo runs the factory *for* an engineer.', 'Leo 替一位工程師管理工廠。'], ['Leo wants an engineer *to* run the factory.', 'Leo 想搵工程師管理工廠。']], '同一個人，唔使講兩次：夾喺兩個逗號中間。'],
      [['He finished the report.', '佢寫完報告。'], ['Then he went home.', '跟住佢返屋企。'], [['*After* finishing the report, he went home.', '寫完報告後，佢就返咗屋企。'], ['He went home *before* finishing the report.', '佢未寫完報告就返咗屋企。'], ['He finished the report *at* home.', '佢喺屋企寫完報告。']], '寫完先，之後返屋企：after 加 ing。'],
      [['Do not come to the office.', '唔好嚟辦公室。'], ['Join us by phone.', '打電話參加。'], [['*Instead of* coming to the office, join us by phone.', '唔使嚟辦公室，打電話參加就得。'], ['*After* coming to the office, join us by phone.', '嚟到辦公室之後，再打電話參加。'], ['Come to the office *and* join us by phone.', '嚟辦公室，而且打電話參加。']], '唔做呢樣，改做嗰樣：instead of。']] },
    hv: { t: '睇條尾，搵個聲', tip: ['每個長字，得一截最大聲', '英文長字唔係每截一樣大聲。有一截會讀得長、讀得清楚，其他就又短又輕。條尾係 -tion 嘅字，最大聲嗰截就喺佢前面。聽唔清楚成個字都唔緊要，捉住嗰一截就認得到。'], s: [
      ['production', 'pro-duc-tion', 1, '生產', 'The *production* line has stopped.', '生產線停咗。', '-tion 前一截最大聲：DUC。'],
      ['administration', 'ad-min-is-tra-tion', 3, '行政', 'Ask *administration* for a new key.', '向行政部攞一條新鎖匙。', '再長都一樣，睇 -tion 前面：TRA。'],
      ['management', 'man-age-ment', 0, '管理', 'Good *management* is quiet.', '好嘅管理係靜靜哋嘅。', '-ment 唔會搶聲。manage 嘅 MAN 最大聲。'],
      ['development', 'de-vel-op-ment', 1, '發展', 'We are waiting for the next *development*.', '我哋等緊下一步發展。', '跟 develop 一樣：VEL 最大聲。'],
      ['corporation', 'cor-po-ra-tion', 2, '大公司', 'A *corporation* bought our street.', '一間大公司買咗我哋成條街。', '-tion 前一截：RA。'],
      ['deputy', 'dep-u-ty', 0, '副手', 'The *deputy* has the only key.', '唯一嘅鎖匙喺副手嗰度。', '三截嘅名詞，好多時第一截最大聲：DEP。']] }
  });

  /* ═════ 第 92 站 健身 ═════ */
  S(92, {
    st: { n: '健身', can: '睇得明訓練卡、動作說明同健身文章；知做幾組、每組幾次、姿勢要點樣', st: [96], art: 's92',
      more: ['由有啲攰，到攰得企唔起身', '將兩個動作合成一句', '長字嘅尾 -ical、-ity，聽前面嗰截'] },
    tr: { n: '睇動作，估感覺', idea: '講身體感覺嘅字好難查得明，但前後總有動作。先問：做完呢件事，身體會點樣？行唔郁、撳住唔放、瞓唔着，都已經將感覺話咗俾你知。',
      ex: ['My legs were so *sore* that I walked downstairs backwards.', '落樓梯都要倒轉行：雙腳一定好痛。', 'walked downstairs backwards'],
      l: [
        { n: '做完會點樣', s: [
          ['I slept on a bad pillow. Now my neck is *stiff* and I can only look left.', '我瞓咗一個唔好嘅枕頭，而家條頸硬晒，淨係可以望左邊。', ['僵硬嘅', '好長嘅', '乾淨嘅'], 'can only look left', '條頸轉唔到，淨係望到一邊：硬咗。'],
          ['He ran up nine floors and could not speak. He was *out of breath*.', '佢跑上九樓，講唔出話嚟，上氣不接下氣。', ['抖唔到氣', '迷咗路', '冇錢'], 'could not speak', '一口氣跑九層，講唔出話：喘緊氣。'],
          ['Two days after her first class, she still *ached* all over.', '上完第一堂兩日後，佢仲係周身酸痛。', ['酸痛', '發光', '出汗'], 'Two days after her first class', '第一次做運動，兩日後仲有感覺：酸痛。'],
          ['His hands were *shaking* so much that he spilled the tea.', '佢雙手震得好犀利，連茶都倒瀉咗。', ['手震', '發熱', '拍手'], 'spilled the tea', '攞住杯茶都會倒瀉：手震緊。'],
          ['She was *exhausted*. She fell asleep with one shoe on.', '佢攰到冧，仲着住一隻鞋就瞓着咗。', ['攰到冧', '好興奮', '好餓'], 'fell asleep with one shoe on', '鞋都未除晒就瞓着：攰到極點。'],
          ['After a swim and a hot shower, I felt *refreshed* and ready to work.', '游過泳、沖過熱水涼，我覺得精神一振，可以開始工作。', ['精神一振', '頭好痛', '好嬲'], 'ready to work', 'fresh 係新鮮，re- 係再：成個人像新嘅一樣。']] },
        { n: '個身體講緊嘢', s: [
          ['His face went *pale*, so we made him sit down with his head low.', '佢面色發白，我哋就叫佢坐低，將頭放低。', ['發白', '發紅', '變肥'], 'made him sit down with his head low', '就快暈倒嘅人，塊面冇血色。'],
          ['She *limped* home with one hand on her bad knee.', '佢一手撳住痛嘅膝頭，一拐一拐咁行返屋企。', ['一拐一拐咁行', '跳舞', '揸車'], 'one hand on her bad knee', '膝頭痛，行路就會一高一低。'],
          ['His cheeks were *flushed*, as if he had run all the way.', '佢雙頰通紅，好似一路跑住嚟。', ['通紅嘅', '凍冰冰嘅', '乾嘅'], 'as if he had run all the way', '跑完步，塊面會點樣？又熱又紅。'],
          ['The bag *strained* her back, and she could not stand up straight for a week.', '嗰個袋令佢拉傷個背，成個星期都企唔直。', ['拉傷', '保護', '整濕'], 'could not stand up straight for a week', '攞咗太重嘅嘢，之後企唔直：拉傷咗。'],
          ['He *winced* when the doctor touched his foot.', '醫生掂佢隻腳嗰陣，佢痛到皺咗一下眉。', ['痛得皺眉', '笑出聲', '瞓着咗'], 'touched his foot', '掂到痛嘅地方，塊面會縮一縮。'],
          ['By the last mile she was *drained*, like a phone with no power left.', '到最後一里，佢啲力用晒，好似一部冇電嘅電話。', ['用晒啲力', '成身濕晒', '非常開心'], 'like a phone with no power left', '作者自己打咗比喻：冇電。']] }] },
    tx: [
      { k: 'gymc', t: '第一個月訓練卡', from: 'IRON & TEA GYM', head: 'Your First Month', by: 'Coach Dee', on: '3 days a week · 40 minutes', cells: [['Warm-up walk', '5 min'], ['Squat', '3 × 10'], ['Push-up on the wall', '3 × 8'], ['Plank', '20 sec × 2'], ['Stretch', '5 min']], b: `
- "3 × 10"|V means|O three *sets* of ten:|V do|O ten,|V rest,|V do|O ten more,|V rest,|- and|V do|O the last ten.=「3 × 10」即係三組、每組十次：做十次，休息，再做十次，休息，跟住做最後十次。
V Rest|M for one minute|M between sets.|V Do not look|- at your phone.|S It|V is never|C one minute.=每組之間休息一分鐘。唔好睇電話，一睇就唔止一分鐘。

- Squat:|V sit|A down and back,|A as if there were a chair behind you.=深蹲：向下、向後坐，好似後面有張櫈。
V Keep|O your *heels*|A on the floor|- and|O your back|C straight.=腳踭貼住地面，背要挺直。

- Plank:|V hold|O your body|C straight,|A like a table.|V Do not forget|N to breathe.=平板撐：身體好似枱一樣平直。記得呼吸。

S Your *muscles*|V will be|C sore|M on day two.|S That|V is|C normal.=第二日肌肉會酸痛，呢啲係正常嘅。
S Sharp pain|V is not.|V Stop|- and|V tell|O me.=好似針拮嘅痛就唔正常。停低，話俾我知。
- Goal:|M by the end of the month,|V feel|N that the last two are hard, not the first two.=目標：到月底，覺得難嘅係最後兩次，唔係頭兩次。`,
        w: [['sets', 28, ['組', '櫈', '日落'], 'do ten, rest, do ten more', '做完休息，再做一輪：每一輪叫一組。'], ['heels', 71, ['腳踭', '手踭', '頭髮'], 'on the floor', '踎低嗰陣，身體邊部分要貼住地面？'], ['muscles', 92, ['肌肉', '電話', '同學'], 'will be sore', '做完運動第二日，身體邊度會酸？']],
        q: [['「3 × 10」要做幾多次？', '三十次', '十三次', '三次', 0], ['邊種感覺要停低？', '好似針拮嘅痛', '第二日酸痛', '出汗', 6], ['每組之間可以做乜嘢？', '休息一分鐘', '睇電話', '返屋企', 1]] },
      { k: 'talk', t: '取消會籍', av: 'staff', pic: 'dumbx', vo: 'fm', b: `
A>- Hello.|S I|V 'd like to cancel|O my *membership*.=你好，我想取消會籍。
B>- Oh no!|M How often|V do|S you|V come?=哎呀！你幾耐嚟一次？
A>S I|V came|M once,|M in January.=我嚟過一次，一月嗰陣。
B>- And|S how|V did|S it|V feel?=感覺點樣？
A>- Terrible.|S I|V lifted|O one thing|- and|V hurt|O my *elbow*.=好差。我舉咗一樣嘢，就整傷咗手踭。
B>O Which machine|V was|S it?=係邊部機器？
A>- The one|A by the door.=門口側邊嗰部。
B>S That|V is|C the drinks machine, madam.=嗰部係汽水機，女士。
A>- Oh.|- Well,|S it|V was|C very *heavy*.=噢。嗯，佢好重。
B>V Come back|M on Tuesday.|S Your first lesson|V is|C free.=星期二再嚟啦，第一堂免費。
A>V Does|S it|V include|O a drink?=包一杯飲品嗎？`,
        w: [['membership', 14, ['會籍', '船票', '記憶'], 'cancel my|How often do you come', 'member 係會員，-ship 變成一種身份：會員身份。'], ['elbow', 92, ['手踭', '彩虹', '眼鏡'], 'lifted one thing and hurt', '舉嘢會整傷邊度？手臂中間彎嘅嗰個位。'], ['heavy', 6, ['重', '輕', '凍'], 'the drinks machine', '想舉起部汽水機，梗係重啦。']],
        q: [['佢去過健身室幾次？', '一次', '每星期', '從來冇', 2], ['佢整傷手踭嘅原因係乜嘢？', '想舉起汽水機', '跑步跌親', '教練太嚴', 7], ['星期二有乜嘢？', '免費第一堂', '免費飲品', '機器維修', 9]] },
      { k: 'news', t: '一萬步由邊度嚟？', head: 'Who Told You to Walk 10,000 Steps?', pic: 'steps', b: `
S Ten thousand steps a day.|S Everyone|V knows|O the number.=每日一萬步，人人都知呢個數字。
- But|S who|V chose|O it?|- A doctor?=但係，係邊個揀㗎？醫生嗎？
- No.|S It|V came|A from an *advertisement*.=唔係。佢由一個廣告嚟。
M In 1965,|S a Japanese company|V sold|O a small machine that counted your steps.=1965 年，一間日本公司賣一部會數步嘅細機器。
S Its name|V meant|O "the ten-thousand-step meter".=佢嘅名字，意思係「萬步計」。
S It|V was|C a nice round number,|- and|S the world|V never forgot|O it.=呢個係個好記嘅成數，成個世界從此都記住咗。

M In 2019,|S scientists|V studied|O about 16,700 older women, with an average age of 72.=2019 年，科學家研究咗大約 16,700 位年長女士，平均 72 歲。
S Women who walked 4,400 steps a day|V lived|M longer|- than women who walked 2,700.=每日行 4,400 步嘅，長命過行 2,700 步嘅。
S More steps|V helped|- too,|- but|M after about 7,500,|S the line|V went|C *flat*.=行多少少都有幫，但去到大約 7,500 步，條線就變平喇。
S A study like this|V shows|O a *link*,|- not a cause.=呢類研究淨係講明有關連，唔等於邊個導致邊個。
S Healthy people|V may simply walk|M more.=健康嘅人，可能本來就行得多。
- Still,|S the news|V is|C good:|S you|V can stop feeling|C bad|A about 6,000.=不過呢個係個好消息：行咗 6,000 步，唔使再內疚。`,
        w: [['advertisement', 14, ['廣告', '冒險', '法律'], 'a Japanese company sold', '賣嘢嘅公司諗出嚟嘅數字：廣告。'], ['flat', 6, ['平嘅，唔再升', '斷咗', '急升嘅'], 'after about 7,500|More steps helped too, but', '條線一直升，去到 7,500 就唔再升：平咗。'], ['link', 15, ['關連', '鎖鏈', '原因'], 'not a cause', '後面講「唔係原因」：只係有關係。']],
        q: [['一萬步呢個數字由邊度嚟？', '一部計步機嘅名字', '醫生嘅研究', '日本法律', 4], ['行幾多步之後，效果唔再增加？', '大約 7,500', '大約 2,700', '10,000', 8], ['點解唔可以講「行路令人長壽」？', '都可能係健康嘅人先行得多', '研究嘅人太少', '冇年長嘅人參加', 10]] },
      { k: 'faq', t: '膝頭痛仲可以運動嗎？', from: 'Dr Mina Park', head: 'Your Knees: Five Honest Answers', pic: 'gearbox run', b: `
A>S My knee|V *clicks*|M when I stand up.|V Is|S that|C bad?=我企起身嗰陣，膝頭會「咔」一聲，嚴重嗎？
B>- Usually not.|M If there is no pain,|S a noise|V is only|C a noise.=多數唔嚴重。冇痛，個聲就只係聲。

A>S I|V am|C sixty.|V Is|S it|C too late to start?=我六十歲咗，而家開始太遲嗎？
B>- No.|S People of ninety|V can still build|O muscle.|V Begin|C *gently*.=唔遲。九十歲嘅人仲可以生肌肉。慢慢開始。

A>S My joints|V hurt|M in the morning.|V Should|S I|V rest|M all day?=我朝早關節痛，應該成日休息嗎？
B>S Too much rest|V makes|O them|C *stiffer*.|V Try|O a short walk first.=休息太多，關節反而仲僵。試吓行一細段路先。

A>S Which|V is|C better:|- running or swimming?=邊樣好，跑步定係游水？
B>S The one|- that|S you|V will do|M next week|- too.=你下星期仲會做嘅嗰樣。

A>M When|V should|S I|V see|O a doctor?=幾時要睇醫生？
B>M If the knee is hot, red, or suddenly the size of a melon.=如果膝頭又熱又紅，或者突然腫得好似個瓜。`,
        w: [['clicks', 27, ['發出「咔」聲', '流血', '變紅'], 'a noise is only a noise', '答案話佢只係一種聲。'], ['gently', 20, ['輕柔咁，慢慢嚟', '快速咁', '停低'], 'People of ninety|Begin', '年紀大先開始，梗係由輕嘅做起。'], ['stiffer', 92, ['更加硬', '更加強壯', '更加長'], 'Too much rest|Try a short walk', '太耐冇郁，關節會點樣？所以要行吓。']],
        q: [['膝頭有聲但唔痛，要擔心嗎？', '多數唔使', '要即刻做手術', '唔可以再行路', 1], ['跑步定係游水，佢點樣答？', '做得長久嘅嗰樣', '一定要跑步', '兩樣都唔好', 7], ['幾時要睇醫生？', '又熱又紅，或者突然腫起', '朝早有少少硬', '行路時有聲', 9]] },
      { k: 'feat', t: '過關：一百歲跑馬拉松', from: 'THE LONG RUN', head: 'He Started at 89', sub: 'Some people stop running at forty. Fauja Singh had not begun.', by: 'Tom Ade', pic: 'fauja', pull: 'You do not need to run a marathon.', b: `
S Fauja Singh|V was|C a farmer in India.=Fauja Singh 本來係印度嘅農夫。
S He|V lost|O his wife,|- and then|O a son.|S He|V moved|A to London|N to live with family.=佢冇咗老婆，之後又冇咗一個仔。佢搬去倫敦同屋企人住。
S He|V was|C in his eighties|- and very sad.|S Running|V got|O him|A out of the house.=佢八十多歲，非常傷心。跑步令佢肯行出門口。

M In the year 2000,|S he|V ran|O the London Marathon.|S It|V was|C his first.|S He|V was|C 89.=2000 年，佢跑咗倫敦馬拉松。嗰次係佢第一次，當時佢 89 歲。
S He|V had thought|N it was about twenty-six kilometres.|S It|V is|C twenty-six *miles*.=佢以為全程大約二十六公里，其實係二十六英里。
M In October 2011,|A in Toronto,|S he|V crossed|O another finish line|M after eight hours and eleven minutes.=2011 年 10 月，喺多倫多，佢用咗 8 個鐘 11 分，又衝過一條終點線。
S He|V was|C one hundred years old.|S The workers|V had already begun|N to take down the *barriers*.=佢一百歲。工作人員已經開始拆圍欄喇。

S Record books|V did not accept|O it:|S India|V kept|O no birth papers|M in 1911.=紀錄冊唔承認呢項紀錄：1911 年嘅印度，冇留低出世紙。
S He|V did not *mind*.|S He|V had|O a passport, new shoes and a cup of tea.=佢唔介意。佢有護照、新鞋同一杯茶。
S His last race|V was|C ten kilometres, in Hong Kong, at 101.=佢最後一場比賽係香港嘅十公里賽，當時 101 歲。

- "The first twenty miles|V are not|C difficult,"|S he|V liked to say.=佢常講：「頭二十里並唔難。」
- "The last six,|S I|V run|A while talking to God."=「最後六里，我一邊同上帝傾偈一邊跑。」
S He|V walked|M every day|M until the end of his life.=佢到人生最後，仲係日日行路。
S You|V do not need to run|O a marathon.|V Just go|A out of the house.=你唔使跑馬拉松，行出門口就得。`,
        w: [['miles', 15, ['英里', '米', '分鐘'], 'twenty-six kilometres', '佢以為係公里，原來係另一種長啲嘅單位。'], ['barriers', 2, ['圍欄', '獎牌', '跑鞋'], 'take down|finish line', '比賽快完，工作人員要拆走路邊嘅嘢。'], ['mind', 6, ['介意', '頭腦', '記得'], 'did not accept it', '紀錄唔承認，佢有冇唔開心？後面話佢有茶飲。']],
        q: [['佢點解開始跑步？', '傷心，想行出門口', '醫生要佢跑', '想破紀錄', 2], ['紀錄冊點解唔承認？', '冇出世紙', '佢跑得太慢', '佢中途搭車', 7], ['最後一場比賽喺邊度？', '香港', '倫敦', '多倫多', 9]] }
    ],
    wd: [
      { n: '身體嘅零件', w: ['muscle|S|肌肉|Your core muscles hold you up.|核心肌肉撐住你。', 'hip|A|髖部；臀部兩側|Put your hands on your hips.|雙手叉腰。', 'chest|A|胸口|I felt a severe pain in my chest.|我胸口劇痛。', 'joint|S|關節|My joints know when it will rain.|我啲關節知幾時落雨。', 'spine|A|脊骨；書脊|The pain is in my upper spine.|我條脊骨上面好痛。', 'thigh|S|大腳|My upper thighs hurt after the stairs.|行完樓梯，我大腳上面好痛。', 'wrist|O|手腕|She broke her wrist on the ice.|佢喺冰上跌斷咗手腕。', 'elbow|O|手踭|Take your elbows off the table.|手踭唔好放喺枱上。'] },
      { n: '身體嘅動作', w: ['bend|V|彎|Bend your knees, not your back.|屈膝頭，唔好彎腰。', 'squat|V|踎低|Squat down slowly.|慢慢踎低。', 'lean|V|靠；傾斜|Do not lean on that door.|唔好挨住道門。', 'swing|V|擺動；鞦韆|Swing your arms as you walk.|行路嗰陣擺動雙手。', 'kick|V|踢|Babies kick at three in the morning.|BB佢會喺凌晨三點踢人。', 'punch|V|出拳打|He punched the pillow.|佢打咗個枕頭一拳。', 'breathe|V|呼吸|Breathe slowly through your nose.|用個鼻慢慢呼吸。', 'grip|V|握緊|Grip the bar with both hands.|雙手握緊橫桿。'] },
      { n: '訓練嘅講法', w: ['fitness|S|體能；健康|Mental fitness matters too.|精神上嘅健康同樣重要。', 'session|S|一節；一堂|Each session is forty minutes.|每節四十分鐘。', 'technique|S|技巧|Good technique beats strong arms.|好技巧好過粗手臂。', 'maximum|S|最多；上限|The maximum is eight people.|上限係八個人。', 'interval|O|間隔|We learned the importance of short intervals.|我哋學識咗短暫休息嘅重要。', 'frequency|S|次數；頻率|The frequency of her visits surprised us.|佢嚟得咁密，我哋都嚇親。', 'intensity|O|強度|Raise the intensity slowly.|慢慢加強度。', 'posture|O|姿勢|Use a mirror to ensure good posture.|用鏡子確保姿勢正確。'] },
      { n: '身體嘅狀態', w: ['physical|C|身體嘅；實物嘅|Physical and mental health are friends.|身體同精神嘅健康係一對朋友。', 'active|C|活躍嘅|She is active in the public sector.|佢喺公營部門好活躍。', 'stable|C|穩定嘅|The two countries have stable relations.|兩國關係穩定。', 'intense|C|強烈嘅|The heat was intense.|熱得犀利。', 'rapid|C|急速嘅|His breathing was rapid.|佢呼吸急促。', 'capable|C|有能力嘅|She is capable of anything.|佢乜都做得到。', 'slight|C|輕微嘅|The pain is slight, not severe.|痛楚輕微，唔嚴重。', 'constant|C|不停嘅|The noise is constant throughout the night.|噪音成晚不停。'] }
    ],
    gd: { t: '身體嘅感覺', tip: ['睇做完動作之後點樣', '同樣係攰，有人話一聲就算，有人連鞋都除唔到。睇吓句子入面嘅人仲做得到乜嘢：做得到越少，字就要越強。'], s: [
      ['有幾攰', [['a bit tired', '有啲攰'], ['worn out', '好攰'], ['exhausted', '攰到冧']], 2, 'She was *exhausted* and fell asleep on the stairs.', '佢攰到冧，喺樓梯上瞓着咗。', '連返到牀上嘅力氣都冇：最強。'],
      ['有幾痛', [['uncomfortable', '唔舒服'], ['painful', '痛'], ['unbearable', '痛得頂唔順']], 0, 'The new shoes are *uncomfortable*, but I can wear them all day.', '對新鞋唔係好舒服，但我着得成日。', '仲着得成日：只係唔舒服。'],
      ['有幾快', [['steady', '平穩'], ['quick', '快'], ['rapid', '急速']], 0, 'Keep a *steady* pace. You should be able to chat as you run.', '保持平穩嘅速度，跑嗰陣應該仲可以傾偈。', '一邊跑一邊傾偈：唔快唔慢。'],
      ['有幾凍', [['cool', '清涼'], ['cold', '凍'], ['freezing', '凍得結冰']], 2, 'The pool was *freezing*. My lips turned blue.', '泳池凍到死，我個口唇都變咗藍色。', '口唇變藍：唔係一般嘅凍。'],
      ['有幾強壯', [['weak', '虛弱'], ['fit', '健康有力'], ['powerful', '強而有力']], 1, 'He is *fit*: he takes the stairs, but he cannot lift the piano.', '佢體能唔錯：會行樓梯，但舉唔起鋼琴。', '行到樓梯，但未去到力大無窮。'],
      ['有幾餓', [['peckish', '有啲想食'], ['hungry', '餓'], ['starving', '餓壞咗']], 1, 'I am *hungry*, but I can wait until dinner.', '我餓咗，但可以等到晚飯。', '餓，但仲可以等：中間嗰個。']] },
    jn: { t: '動作說明', tip: ['同一個人，第二個主角可以唔講', '「佢攞起個袋。佢整傷咗個背。」主角一樣，英文就將其中一句變成 -ing，例如 while lifting。見到 -ing，先問：係邊個做緊？'], s: [
      [['Lift the box.', '搬起箱。'], ['Do not bend your back.', '唔好彎背。'], [['Lift the box *without* bending your back.', '搬箱時唔好彎背。'], ['Lift the box *by* bending your back.', '用彎背嘅方法搬箱。'], ['Bend your back *before* lifting the box.', '搬箱之前先彎背。']], '做一件、唔做另一件：without 加 ing。'],
      [['She was lifting a sofa.', '佢搬緊沙發。'], ['She hurt her back.', '佢整傷咗個背。'], [['She hurt her back *while* lifting a sofa.', '佢搬沙發嗰陣整傷咗個背。'], ['She hurt her back *so* she could lift a sofa.', '佢整傷咗個背，等自己可以搬沙發。'], ['She lifted a sofa *with* her hurt back.', '佢個背有傷都去搬沙發。']], '兩件事同時發生：while 加 ing。'],
      [['Drink some water.', '飲啲水。'], ['You will get a headache if you do not.', '唔飲嘅話會頭痛。'], [['Drink some water, *or* you will get a headache.', '飲啲水，否則會頭痛。'], ['Drink some water, *and* you will get a headache.', '飲啲水，你就會頭痛。'], ['Drink some water *if* you want a headache.', '想頭痛就飲啲水。']], '「唔做就會」：or 係「如果唔係」。'],
      [['The gym is cheap.', '嗰間健身室好平。'], ['It is far away.', '佢好遠。'], [['The gym is cheap *but* far away.', '嗰間健身室好平，但好遠。'], ['The gym is cheap *because* it is near.', '嗰間健身室好平，因為佢好近。'], ['The gym is far away *and* expensive.', '嗰間健身室又遠又貴。']], '一好一壞：but。主角一樣，唔使再講 it is。'],
      [['Coach Dee is seventy.', 'Dee 教練七十歲。'], ['She can still do fifty push-ups.', '佢仍然做得到五十下掌上壓。'], [['*Even at* seventy, Coach Dee can do fifty push-ups.', '就算七十歲，Dee 教練仍然做得到五十下掌上壓。'], ['Coach Dee did seventy push-ups *at* fifty.', 'Dee 教練五十歲時做咗七十下掌上壓。'], ['*Until* seventy, Coach Dee could not do push-ups.', '到七十歲為止，Dee 教練都做唔到掌上壓。']], '估唔到嘅事：even at，就算係呢個歲數。'],
      [['Do this every day.', '每日做呢個。'], ['Your back will feel better.', '你個背會舒服啲。'], [['*If* you do this every day, your back will feel better.', '如果每日做，你個背會舒服啲。'], ['Your back will feel better *unless* you do this every day.', '除非你每日做，否則個背會舒服啲。'], ['Do this every day *until* your back hurts.', '每日做，直到背痛為止。']], '做咗先有結果：if。']] },
    hv: { t: '條尾會搬聲', tip: ['呢三條尾，都睇前一截', '-ic、-ical、-ity 跟 -tion 一樣，最大聲嗰截就喺佢前面。active 本來第一截大聲，變成 activity 就行到第二截。'], s: [
      ['physical', 'phys-i-cal', 0, '身體嘅', 'It is *physical* work, but I love it.', '呢份係花體力嘅工，但我鍾意。', '-ical 前一截最大聲：PHYS。'],
      ['activity', 'ac-tiv-i-ty', 1, '活動', 'Choose one *activity* a day.', '每日揀一項活動。', 'active 係 AC，加咗 -ity 就搬去 TIV。'],
      ['intensity', 'in-ten-si-ty', 1, '強度', 'The *intensity* goes up in week three.', '第三週強度會提高。', '-ity 前一截：TEN。'],
      ['maximum', 'max-i-mum', 0, '最多', 'Four people is the *maximum*.', '最多四個人。', '唔係嗰三條尾，第一截最大聲：MAX。'],
      ['recovery', 're-cov-er-y', 1, '恢復', 'Sleep is part of *recovery*.', '瞓覺係恢復嘅一部分。', '跟 recover 一樣：COV 最大聲。'],
      ['technique', 'tech-nique', 1, '技巧', 'Watch her *technique*.', '睇吓佢嘅技巧。', '-ique 係法文嚟嘅尾，自己最大聲：NIQUE。']] }
  });
})(window.ENG_ROUTE);
/* 第 93、94 站 */
(R => {
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.scales[n] = m.gd; R.joins[n] = m.jn; R.beats[n] = m.hv; };

  /* ═════ 第 93 站 約會 ═════ */
  S(93, {
    st: { n: '約會', can: '睇得明交友檔案、約會短訊同感情騙局嘅警告；聽得出對方係認真定係客氣', st: [97], art: 's93',
      more: ['由有好感，到愛得好深', '「雖然」「除非」，一個細字就差好遠', '最大聲嗰截搬一搬，意思都會變'] },
    tr: { n: '諗嗰件嘢會做乜', idea: '網上嘅新字，多數用一件你認得嘅嘢打比喻：ghost 係鬼，red flag 係紅旗。查字典淨係查到鬼。先諗嗰件嘢平時會做乜，再放返句子入面。',
      ex: ['We had three dates, then he *ghosted* me. No calls, no texts, nothing.', '鬼會突然唔見。約會三次之後，佢唔打電話，都唔返訊息，好似消失咗一樣。', 'No calls, no texts, nothing'],
      l: [
        { n: '約會嘅新字', s: [
          ['He shouted at the waiter. For me, that was a *red flag*.', '佢向侍應大呼小叫。對我嚟講，呢個係個危險信號。', ['危險信號', '國家嘅旗', '生日裝飾'], 'shouted at the waiter', '海灘掛紅旗，叫你唔好落水：要小心。'],
          ['I could forgive the socks. The seven cats were a *deal-breaker*.', '對襪我可以原諒。嗰七隻貓就完全唔得。', ['唔可以接受嘅事', '最鍾意嘅事', '一份合約'], 'I could forgive', 'deal 係交易，break 係打破：一有呢件事就傾唔成。'],
          ['The two of them held hands, and I walked behind. I was the *third wheel*.', '佢哋兩個手牽手，我跟喺後面，做咗電燈膽。', ['多餘嘅第三個人', '三輪車', '司機'], 'The two of them held hands', '單車只要兩個輪：第三個輪就係多出嚟嘅。'],
          ['She said he was a pilot. He was a *catfish*: no plane, no uniform, not even his own photo.', '佢以為佢係機師，其實係個用假身份嘅人：冇飛機，冇制服，連張相都唔係佢嘅。', ['網上用假身份嘅人', '一種魚', '養貓嘅人'], "not even his own photo", '相都係人哋嘅：成個人都係假嘅。'],
          ['I was nervous, so Ben came as my *wingman* and told her all my good points.', '我好緊張，所以 Ben 嚟幫手，將我嘅好處全話俾佢知。', ['喺側邊幫手嘅朋友', '機師', '哥哥'], 'told her all my good points', '戰機側邊總有另一架掩護：喺側邊幫你嘅人。'],
          ['He sent fifty roses on day one and a ring on day three. That is *love-bombing*.', '第一日送五十枝玫瑰，第三日送戒指：呢啲叫糖衣轟炸。', ['短時間拚命示好', '戰爭', '分手'], 'fifty roses on day one and a ring on day three', 'bomb 係炸彈：啲愛好似炸彈咁，一下子掉落嚟。']] },
        { n: '生活入面嘅比喻', s: [
          ['Tell them the truth in one go. Just *rip off the plaster*.', '一次過講出真相啦，長痛不如短痛。', ['快快手做完痛苦嘅事', '去睇醫生', '貼上膠布'], 'in one go', '膠布慢慢撕仲痛：一下子撕走佢。'],
          ['My phone is my *lifeline*: my whole family is overseas.', '電話就係我嘅命脈：我嘅屋企人全部都喺海外。', ['生命線，唔可以冇', '一條繩', '手掌嘅紋'], 'my whole family is overseas', '跌落海嘅人，靠一條繩保命。'],
          ['His office is a *goldfish bowl*: glass walls, and everyone looking in.', '佢嘅辦公室好似個金魚缸：四面玻璃，人人都望到入去。', ['人人都睇到嘅地方', '養魚嘅房', '好細嘅廚房'], 'glass walls, and everyone looking in', '金魚住喺邊度？四面都係玻璃。'],
          ['Two weeks before the exam, she went into *hibernation*. We saw only her light.', '考試前兩星期，佢閉關喇，我哋淨係見到佢間房嘅燈。', ['好似動物冬眠一樣匿埋', '去滑雪', '搬屋'], 'We saw only her light', '熊冬天會瞓喺個窿入面，唔出嚟。'],
          ['One bad review *snowballed* into a thousand by morning.', '一個差評到朝早就滾成一千個。', ['越滾越大', '融化咗', '結咗冰'], 'into a thousand by morning', '雪球由山上滾落嚟，會點樣？'],
          ['The two shops are *neck and neck*. One sold 201 cakes, the other 200.', '兩間舖頭唔相上下，一間賣咗 201 個蛋糕，另一間 200 個。', ['非常接近', '互相擁抱', '都執咗笠'], 'One sold 201 cakes, the other 200', '賽馬時，兩隻馬嘅頸並排：分唔出邊個贏。']] }] },
    tx: [
      { k: 'lovep', t: '交友檔案', from: 'Slowly', head: 'Noor', no: '34 · Pastry chef', tags: ['early riser', 'two cats', 'no hiking'], heads: ['About me', 'A perfect Sunday', 'We will get along if'], pic: 'cup cat', b: `
S I|V 'm|C a pastry chef,|- so|S I|V get up|M at four|- and|V smell|C of butter.=我係糕點師傅，所以四點起床，成身牛油味。
S I|V laugh|M at my own jokes.|S Someone|V has to.=我會俾自己嘅笑話搞到笑。總要有人笑㗎。

M In the morning, bread.|M In the afternoon, a long walk|- with|N no *destination*.=朝早：麵包。下晝：散步好耐，冇目的地。
M In the evening,|S a film|C so bad that we talk through it.=夜晚：睇一套好爛嘅電影，爛到我哋可以一邊睇一邊傾偈。

S You|V are|C kind to waiters,|- and|S you|V can *tolerate*|O cat hair.=你對侍應有禮貌，又頂得順貓毛。
S You|V would rather call|- than|V send|O forty messages.=你寧願打電話，都唔想傳四十個訊息。
V Please do not write|O "hey".|V Tell|O me|- about the best thing you ate this week.=請唔好只寫「嗨」。話俾我知，你呢個星期食過最好食嘅係乜嘢。
S I|V am looking for|O something *serious*,|- but|S we|V can be|C silly|M on the way.=我想搵一段認真嘅關係，不過路上可以傻少少。`,
        w: [['destination', 14, ['目的地', '命運', '同伴'], 'a long walk with no', '行路行好耐，但冇決定去邊度：冇目的地。'], ['tolerate', 7, ['忍受', '收集', '清洗'], 'You are kind|cat hair', '佢養兩隻貓。要夾得埋，貓毛你要頂得順。'], ['serious', 2, ['認真嘅', '好笑嘅', '嚴重嘅'], 'but we can be silly', 'but 後面係「傻少少」：前面就係相反嘅。']],
        q: [['佢點解有牛油味？', '佢整糕點', '佢唔沖涼', '佢養貓', 0], ['第一個訊息應該寫乜嘢？', '呢個星期食過嘅好嘢', '一句「嗨」', '自己嘅人工', 6], ['佢想搵乜嘢？', '一段認真嘅關係', '一齊做麵包嘅人', '行山嘅朋友', 7]] },
      { k: 'sms', t: '第一次約會之後', who: 'Dan', pic: 'phone heart', b: `
A>- Hi Dan!|- Thanks for dinner.|S I|V had|O a lovely time.=嗨 Dan！多謝你嘅晚飯，我過得好開心。
B>- Me too!|S The soup|V was|C *incredible*.=我都係！嗰碗湯好飲到難以置信。
A>S You|V ate|O mine|- as well.=你連我嗰碗都飲埋。
B>- Sorry.|S I|V get|C hungry|M when I'm nervous.=對唔住。我一緊張就會餓。
A>S That|V is|C *cute*.|S I|V drop|O things.=真得意。我一緊張就會跌嘢。
B>S I|V noticed.|S My trousers|V are drying|M now.=我留意到喇。我條褲晾緊。
A>- So…|V would|S you|V like to do|O it|M again?=咁……你想再約一次嗎？
B>- Yes!|- Saturday?|S I|V 'll bring|O a *spare* pair of trousers.=想！星期六？我會帶多條褲。`,
        w: [['incredible', 86, ['好到難以置信', '好難飲', '好平'], 'a lovely time|You ate mine as well', '好飲到連對方嗰碗都飲埋。'], ['cute', 2, ['得意', '憎', '聰明'], 'would you like to do it again', '後面佢仲想再約佢：呢個係稱讚。'], ['spare', 77, ['後備嘅', '貴嘅', '黑色嘅'], 'My trousers are drying', '上次俾人整濕咗，今次帶多條。']],
        q: [['Dan 緊張時會點樣？', '肚餓', '跌嘢', '講笑話', 3], ['佢條褲點解要晾？', '佢跌咗嘢落去', '落雨咗', '佢自己洗衫', 5], ['佢哋會再見面嗎？', '會，約星期六', '唔會', '未決定', 7]] },
      { k: 'notice', t: '呢個係愛，定係騙局？', from: 'City Police', head: 'Is It Love, or Is It a Scam?', by: 'City Police · Report line 5550 118', pic: 'phone warn', b: `
S You|V have never met|O him.|S He|V already calls|O you|C his *soulmate*.=你從來未見過佢，佢已經叫你做「靈魂伴侶」。
S He|V is|C an army doctor, an engineer at sea, or a widower with one sweet child.=佢係軍醫、海上嘅工程師，或者帶住一個得意細路嘅鰥夫。
S His camera|V is always broken.=佢個鏡頭永遠都係壞嘅。
M Then|S something terrible|V happens,|- and|S he|V needs|O money *immediately*.=跟住發生咗可怕嘅事，佢即刻需要錢。

V Search for|O his photo|A online.|S The face|V may belong to|O a stranger|A in another country.=上網搜尋佢嘅相。嗰塊面，可能屬於另一個國家嘅陌生人。
V Tell|O a friend.|S People in love|V are|C bad detectives.=話俾一位朋友。戀愛中嘅人，做唔到好偵探。
V Never send|O money, gift cards or *copies* of your passport.=唔好寄錢、禮物卡或者護照副本。
S You|V are not|C stupid.|S These people|V do|O this|M all day long.=你唔係蠢。呢啲人成日都做緊呢樣嘢。`,
        w: [['soulmate', 14, ['靈魂伴侶', '鞋舖', '老同學'], 'You have never met him', 'soul 係靈魂，mate 係伴。未見過面就咁叫你：太快喇。'], ['immediately', 18, ['即刻', '慢慢咁', '明年'], 'something terrible happens', '騙子總話好急，唔俾時間你諗。'], ['copies', 11, ['副本', '咖啡', '封面'], 'of your passport', '護照影印出嚟嘅嗰份。']],
        q: [['佢個鏡頭點解永遠都係壞嘅？', '唔想你見到真人', '佢冇錢', '海上太濕', 2], ['點解要話俾朋友？', '戀愛中嘅人睇唔清楚', '朋友可以借錢俾佢', '朋友都想認識佢', 5], ['邊樣嘢唔可以寄？', '護照副本', '自己嘅歌', '一首詩', 6]] },
      { k: 'news', t: '會收信嘅樹', head: 'The Tree That Finds You a Partner', pic: 'oaktree', b: `
A In a forest in the north of Germany,|S there|V stands|S an oak that is over five hundred years old.=德國北部嘅森林入面，有一棵五百多歲嘅橡樹。
S It|V has|O a hole|A in its *trunk*,|- a ladder,|- and an address.=佢嘅樹幹有個窿，側邊有梯，仲有地址。
M Six days a week,|S the post office|V brings|O it|O letters.=一星期六天，郵局會將信送俾佢。

M About 1890,|S two young people|V were|C in love,|- but|S her father|V did not *approve*.=大約 1890 年，兩個後生仔相愛，但女方爸爸唔贊成。
S They|V left|O secret letters|A in the hole.|M In the end|S he|V gave in,|- and|S they|V married|A under the tree.=佢哋將祕密嘅信放入樹窿。最後爸爸讓步，佢哋就喺樹下面結婚。
S People|V heard|O the story|- and|V began to write.=啲人聽到呢個故事，都開始寫信嚟。

S Anyone|V may climb|A up,|V open|O the letters|- and|V answer|O one.=任何人都可以爬上去，拆開信，揀一封嚟覆。
M When you do not want a letter,|V put|O it|A back|- for the next person.=如果你唔想要嗰封信，就放返去，留返俾下一個人。
S More than a hundred couples, people say,|V have met|A this way.=聽講已經有過百對情侶咁樣識到。
S One postman who climbed the ladder|V found|O his own wife|A there.=有一位爬梯嘅郵差，都喺嗰度搵到自己嘅太太。

M In 2009,|S the tree itself|V got married|- to a *chestnut* tree in another city.=2009 年，呢棵樹自己都結埋婚，對象係另一個城市嘅一棵栗子樹。
S The chestnut|V died|M six years later.|S The oak|V still gets|O mail.=六年後，栗子樹死咗。橡樹仲係收到信。`,
        w: [['trunk', 48, ['樹幹', '大象嘅鼻', '行李箱'], 'an oak|a hole', '講嘅係一棵樹：個窿喺棵樹邊度？'], ['approve', 7, ['贊成', '證明', '改善'], 'but her father|secret letters', '要偷偷寫信，因為爸爸唔贊成。'], ['chestnut', 14, ['栗子', '胸口', '椰子'], 'tree in another city', '同橡樹結婚嘅，係另一種樹：後面有 tree。']],
        q: [['兩個後生仔點解用樹窿？', '爸爸唔贊成', '冇錢買郵票', '住喺森林入面', 3], ['唔想要嘅信要點樣做？', '放返去俾下一個人', '帶返屋企', '寄返俾寄信人', 7], ['橡樹後來點？', '仲係收到信', '同栗子樹一齊死咗', '俾人斬咗', 11]] },
      { k: 'feat', t: '過關：最老嘅情人節信', from: 'LETTERS THROUGH TIME', head: 'The Oldest Valentine', sub: 'In 1477 a young woman was in love. There was one problem: money.', by: 'Priya Nair', pic: 'margery', pull: 'The prices have changed. The worry has not.', b: `
M In February 1477,|S a young woman named Margery|V sat down|N to write to a man named John.=1477 年 2 月，一位叫 Margery 嘅後生女子坐低，寫信俾一位叫 John 嘅男子。
S She|V called|O him|C her "right well *beloved* Valentine".=佢叫佢「我最親愛嘅情人」。
S It|V is|C the oldest letter in English|- that|S we|V know|- with that word for a sweetheart.=喺我哋知嘅英文信入面，呢個係最早用呢個字嚟叫心上人嘅。

S The two of them|V wanted to *marry*.|S Their families|V were arguing|- about money.=兩個人想結婚，但兩家人為咗錢嗌交。
M In those days,|S the bride's father|V had to pay|O a sum called a *dowry*.=嗰個年代，新娘嘅爸爸要俾一筆錢，叫做嫁妝。
S John|V wanted|O more.|S Her father|V had|O three daughters,|- and|V said|- no.=John 想要多少少。佢爸爸有三個女，所以講唔行。

S Margery|V wrote|N that her heart was heavy.=Margery 寫道，佢個心好沉重。
S Her mother|V had asked|O her father|N to give more, but he would not.=媽媽求過爸爸多俾少少，但佢唔肯。
M If John loved her,|S she|V hoped|N he would not leave her for that.=如果 John 愛佢，佢希望佢唔好因為咁就走。
M If he had only half his land,|S she|V would still choose|O him.=就算佢淨返一半地，佢都係會揀佢。

S John|V kept|O the letter.|S They|V married|M later that year.=John 將封信留低咗。同一年稍後，佢哋結咗婚。
S The letter|V is|A in the British Library|M now, more than five hundred years later.=五百多年後，呢封信收藏喺大英圖書館。
S The prices|V have changed.|S The worry|V has not.=價錢變咗，擔心嘅嘢冇變。`,
        w: [['beloved', 14, ['最親愛嘅', '嬲嘅', '陌生嘅'], 'Valentine|sweetheart', '中間收埋咗 love：be-love-d，有人愛嘅。'], ['marry', 9, ['結婚', '搬屋', '做生意'], "the bride's father", '後面有新娘：佢哋想結婚。'], ['dowry', 4, ['嫁妝', '門票', '房租'], "the bride's father had to pay a sum", '句子已經解釋：新娘爸爸要俾嘅一筆錢。']],
        q: [['兩家人點解嗌交？', '嫁妝唔夠多', '唔鍾意對方', '住得太遠', 3], ['Margery 話就算點都會揀佢？', '佢淨返一半地', '佢冇工作', '佢搬去倫敦', 9], ['後來點樣？', '同年結婚', '分手咗', 'John 燒咗信', 10]] }
    ],
    wd: [
      { n: '呢個人係邊個', w: ['boyfriend|S|男朋友|Her boyfriend is afraid of cats.|佢男朋友驚貓。', 'girlfriend|S|女朋友|His girlfriend drives a bus.|佢女朋友係巴士司機。', 'crush|O|暗戀；暗戀嘅人|I had a crush on the guy next door.|我暗戀過隔籬嘅男仔。', 'soulmate|C|靈魂伴侶|My soulmate is probably asleep.|我嘅靈魂伴侶大概瞓緊覺。', 'buddy|S|好朋友；老友|My buddy carried all my stuff.|好友幫我搬晒所有嘢。', 'couple|S|一對；夫婦|The couple next door never argue.|隔籬嗰對夫婦從來冇嗌過交。', 'ex|O|前度|My ex still has my stuff.|前度仲攞住我啲嘢。', 'female|C|女嘅；雌性|The female bird is bigger than the male.|雀乸大過雀公。'] },
      { n: '點樣形容人', w: ['attractive|C|吸引人嘅|He is attractive, and he knows it.|佢好有魅力，自己都知。', 'handsome|C|英俊嘅|The male bird is the handsome one.|雀公先係靚仔嗰隻。', 'cute|C|得意嘅|Your style of handwriting is cute.|你嘅字體好得意。', 'pleasant|C|令人愉快嘅|We had a pleasant evening.|我哋度過咗愉快嘅夜晚。', 'romantic|C|浪漫嘅|It was a typical romantic film.|嗰套係典型嘅愛情片。', 'desperate|C|拚命嘅；絕望嘅|He was desperate for an immediate reply.|佢急住要人即刻覆佢。', 'incredible|C|好到難以置信嘅|The view is amazing, simply incredible.|景色靚到爆，簡直難以置信。', 'fantastic|C|好極喇|What a fantastic, creative idea!|幾好、幾有創意嘅主意！'] },
      { n: '心入面嘅事', w: ['personal|C|私人嘅；個人嘅|That is a personal question.|呢個係私人問題。', 'emotional|C|情感嘅；激動嘅|Weddings make him emotional.|佢一去到婚禮就好激動。', 'appearance|S|外表；出現|Her actual appearance surprised him.|佢真正個樣令佢嚇咗一跳。', 'impression|O|印象|Your profile makes a good impression.|你嘅檔案俾人好好嘅印象。', 'expectation|S|期望|My only expectation is soap.|我唯一嘅期望係肥皂。', 'affair|O|婚外情；事件|She found out about the affair.|佢發現咗嗰段婚外情。', 'possibility|C|可能|Marriage is always a possibility.|結婚永遠都有可能。', 'compatible|C|夾得埋；相容嘅|Are cats and dogs compatible?|貓同狗夾得埋嗎？'] },
      { n: '說話要講幾重', w: ['especially|M|尤其|I love rain, especially at night.|我鍾意雨，尤其係夜晚。', 'absolutely|M|絕對；非常|You are absolutely right.|你講得啱晒。', 'somehow|M|唔知點解|Somehow we got home.|唔知點解，我哋返到屋企喇。', 'somewhat|M|有啲|I was somewhat surprised.|我有啲驚訝。', 'hopefully|M|希望|Hopefully he will call.|希望佢會打嚟。', 'personally|M|就我嚟講；親自|Personally, I prefer tea.|就我嚟講，我鍾意茶多啲。', 'ultimately|M|到最後|Ultimately, she chose the job.|到最後，佢揀咗工作。', 'immediately|M|即刻|I liked him immediately.|我一見到佢就鍾意。'] }
    ],
    gd: { t: '感情嘅溫度', tip: ['睇佢肯為對方做到乜', '鍾意一個人，由淺到深有好多字。唔好睇字面，睇佢做到乜嘢地步：肯飲杯咖啡，同肯搬去另一個國家，爭好遠。'], s: [
      ['有幾鍾意', [['like', '鍾意'], ['love', '愛'], ['adore', '愛極喇']], 0, 'I *like* him, but I would not cancel my haircut for him.', '我鍾意佢，但唔會為佢取消剪頭髮。', '連剪頭髮都唔肯改期：只係鍾意。'],
      ['有幾緊張', [['calm', '平靜'], ['nervous', '緊張'], ['terrified', '嚇壞咗']], 1, 'She was *nervous* and checked her hair twice.', '佢有啲緊張，照咗兩次頭髮。', '照吓頭髮就算：未去到驚。'],
      ['有幾好睇', [['okay', '仲可以'], ['pretty', '靚'], ['stunning', '靚到嚇親人']], 2, 'She looked *stunning*. The whole room stopped talking.', '佢靚到嚇親人，成間房都靜晒。', '全場停晒冇講嘢：最強。'],
      ['有幾傷心', [['disappointed', '失望'], ['upset', '唔開心'], ['heartbroken', '心碎']], 2, 'He was *heartbroken*. He did not leave his bed for a week.', '佢心碎咗，成個星期冇落過牀。', '成星期唔落牀：唔止係失望。'],
      ['有幾肯定', [['maybe', '可能'], ['probably', '好可能'], ['definitely', '一定']], 1, 'He will *probably* come. He bought a ticket, but he is often ill.', '佢好可能會嚟。佢買咗飛，但佢成日病。', '飛買咗，但有變數：好可能，唔係一定。'],
      ['有幾嬲', [['annoyed', '有啲煩'], ['angry', '嬲'], ['furious', '暴怒']], 0, 'I was a little *annoyed* that he was five minutes late.', '佢遲咗五分鐘，我有少少燥。', '前面有 a little，又只係五分鐘：最輕嗰個。']] },
    jn: { t: '講清楚關係', tip: ['細字唔同，關係就唔同', '兩句說話之間嘅細字，會決定成件事。although 係「雖然」，because 係「因為」，unless 係「除非」。寫短訊用錯一個細字，對方可能會唔開心成晚。'], s: [
      [['He is funny.', '佢好有趣。'], ['He never calls.', '佢從來唔打電話。'], [['He is funny, *but* he never calls.', '佢好有趣，但從來唔打電話。'], ['He is funny *because* he never calls.', '佢好有趣，因為佢從來唔打電話。'], ['He never calls, *so* he is funny.', '佢從來唔打電話，所以好有趣。']], '一個優點、一個缺點：but。'],
      [['I met a man.', '我認識咗一個男人。'], ['His mother owns a zoo.', '佢媽媽擁有一間動物園。'], [['I met a man *whose* mother owns a zoo.', '我認識咗一個男人，佢媽媽擁有一間動物園。'], ['I met a man *who* owns a zoo.', '我認識咗一個擁有動物園嘅男人。'], ['I met a man *in* his mother\'s zoo.', '我喺佢媽媽嘅動物園認識咗一個男人。']], '「佢嘅」媽媽：用 whose。動物園係媽媽嘅。'],
      [['She will not marry him.', '佢唔會嫁俾佢。'], ['She will if he learns to cook.', '佢學識煮飯，佢就會。'], [['She will not marry him *unless* he learns to cook.', '除非佢學識煮飯，否則佢唔會嫁俾佢。'], ['She will not marry him *if* he learns to cook.', '如果佢學識煮飯，佢就唔會嫁俾佢。'], ['She will marry him *although* he cannot cook.', '雖然佢唔會煮飯，佢都會嫁俾佢。']], '「除非」：unless。'],
      [['They met online.', '佢哋喺網上認識。'], ['They got married two years later.', '佢哋兩年後結婚。'], [['They got married two years *after* meeting online.', '佢哋喺網上認識兩年後結婚。'], ['They met online two years *after* getting married.', '佢哋結婚兩年後喺網上認識。'], ['They got married online *for* two years.', '佢哋喺網上結婚結咗兩年。']], '識咗先，之後結婚：after 後面放先發生嘅事。'],
      [['He was shy.', '佢好怕醜。'], ['He wrote her a letter.', '佢寫咗一封信俾佢。'], [['He was *too* shy to speak, so he wrote her a letter.', '佢怕醜到講唔出口，所以寫咗一封信俾佢。'], ['He was *not* shy, so he wrote her a letter.', '佢唔怕醜，所以寫咗一封信俾佢。'], ['He wrote her a letter *until* he was shy.', '佢一直寫信俾佢，直到怕醜為止。']], 'too … to：太怕醜，講唔出口。'],
      [['She likes tea.', '佢鍾意茶。'], ['He likes tea.', '佢鍾意茶。'], [['*Both* of them like tea.', '佢哋兩個都鍾意茶。'], ['*Neither* of them likes tea.', '佢哋兩個都唔鍾意茶。'], ['*Only* she likes tea.', '淨係佢鍾意茶。']], '兩個都係：both。neither 係兩個都唔係。']] },
    hv: { t: '聲一搬，意思就變', tip: ['同一個字，兩種讀法', '有啲字，最大聲喺前面係一樣嘢，喺後面就係一個動作：a PRE-sent 係禮物，to pre-SENT 係送上。先睇佢喺句子入面係嘢定係動作，再決定邊截大聲。'], s: [
      ['present', 'pres-ent', 0, '禮物', 'He brought a *present* for my cat.', '佢帶咗禮物俾我嘅貓。', '嘢：前面大聲，PRES。'],
      ['object', 'ob-ject', 1, '反對', 'Her parents *object* to the wedding.', '佢父母反對呢場婚禮。', '動作：後面大聲，JECT。做名詞係「物件」，就讀 OB。'],
      ['record', 'rec-ord', 0, '唱片；紀錄', 'They danced to an old *record*.', '佢哋隨住舊唱片跳舞。', '嘢：前面大聲，REC。'],
      ['refuse', 're-fuse', 1, '拒絕', 'I *refuse* to wear a tie.', '我拒絕打領帶。', '動作：後面大聲，FUSE。'],
      ['romantic', 'ro-man-tic', 1, '浪漫嘅', 'It was a *romantic* evening until it rained.', '本來係個浪漫嘅夜晚，直到落雨。', '-ic 前一截最大聲：MAN。'],
      ['personality', 'per-son-al-i-ty', 2, '性格', 'His *personality* is bigger than his car.', '佢嘅性格仲大過佢架車。', '-ity 前一截：AL。']] }
  });

  /* ═════ 第 94 站 人工智能 ═════ */
  S(94, {
    st: { n: '人工智能', can: '睇得明 AI 嘅回覆同提示；識得寫清楚指令，都知邊啲答案要自己查', st: [98], art: 's94',
      more: ['由可能，到一定', '長句子拆開睇：邊句係真嘅', '長字嘅頭同尾，邊截最大聲'] },
    tr: { n: 'this 指頭先嘅事', idea: '文章話完一件事，下一句成日用 this 加一個大字將佢包起嚟：this process、such mistakes、this approach。大字唔使查，望返轉頭上一句講咗乜嘢就得。',
      ex: ['The program reads millions of pages. This *process* takes months.', 'process 就係頭先嗰件事：讀幾百萬頁。呢個過程要幾個月。', 'reads millions of pages'],
      l: [
        { n: 'this 加大字', s: [
          ['The machine named three books that do not exist. Such *errors* are common.', '機器講出三本唔存在嘅書。呢種錯誤好常見。', ['錯誤', '書店', '作家'], 'do not exist', '上一句講咗乜嘢？講出唔存在嘅書：就係錯誤。'],
          ['Ask one small question, read the answer, then ask the next. This *approach* works best.', '問一個細問題，睇完答案，再問下一個。呢個做法最有效。', ['做法', '機場', '價錢'], 'Ask one small question, read the answer, then ask the next', '上一句係三個步驟：即係一個做法。'],
          ['Robots will drive the trains from May. This *decision* was made without the drivers.', '五月起由機械人開列車。作呢個決定時，冇問過司機。', ['決定', '意外', '車票'], 'will drive the trains from May', '上一句係有人定咗嘅事：決定。'],
          ['Half the class gave the same wrong answer. This *pattern* made the teacher look at their phones.', '半班學生寫咗同一個錯答案。呢個規律，令老師睇咗吓佢哋啲電話。', ['規律', '衫花紋', '校服'], 'the same wrong answer', '好多人都一樣：唔係巧合，係規律。'],
          ['It can write, draw and sing. These *abilities* appeared in only five years.', '佢識寫、識畫、識唱。呢啲能力，五年內就出現咗。', ['能力', '歌手', '價錢'], 'can write, draw and sing', '上一句有三個 can：即係能力。'],
          ['Your phone knows where you sleep, eat and shop. This *information* is worth money.', '你嘅電話知你喺邊度瞓、食同購物。呢啲資料好值錢。', ['資料', '電池', '食物'], 'knows where you sleep, eat and shop', '電話知嘅一切：資料。']] },
        { n: '前面嗰個、後面嗰個', s: [
          ['We tested a person and a program. *The latter* never got tired.', '我哋測試咗一個人同一個程式。後者從來唔會攰。', ['後面嗰個（程式）', '前面嗰個（人）', '兩個都係'], 'a person and a program|never got tired', 'latter 係後面嗰個：程式。而且淨係程式唔會攰。'],
          ['I can pay by card or by phone. *The former* works even when my battery is dead.', '我可以用卡或者電話俾錢。就算電話冇電，前者都用得。', ['前面嗰個（卡）', '後面嗰個（電話）', '現金'], 'by card or by phone|when my battery is dead', 'former 係前面嗰個：卡。冇電都仲用得嘅，唔會係電話。'],
          ['The new version is faster. The *previous* one was at least polite.', '新版本比較快。之前嗰個，至少有禮貌。', ['之前嘅', '更加貴嘅', '最快嘅'], 'The new version', '新嘅對面，就係之前嗰個。'],
          ['Turn it off and on again. If *this* fails, call us.', '熄咗再開。如果咁都唔得，就打俾我哋。', ['熄咗再開', '打電話', '買新嘅'], 'Turn it off and on again', 'this 就係頭先叫你做嘅嘢。'],
          ['She types with two fingers. *Even so*, she is the fastest writer in the office.', '佢只用兩隻手指打字。就算咁樣，佢都係辦公室入面打得最快嗰個。', ['就算咁樣', '因為咁樣', '例如'], 'two fingers|the fastest', '前面係壞處，後面係好事：就算咁樣。'],
          ['Do not share passwords. *Likewise*, never send a photo of your card.', '唔好話俾人知密碼。同樣，都唔好傳你張卡嘅相。', ['同樣', '相反', '最後'], 'Do not share passwords|never send', '兩句都係「唔好」：同樣嘅道理。']] }] },
    tx: [
      { k: 'aibot', t: '叫 AI 寫封信', from: 'Scribble', head: 'New chat', no: 'v4', pic: 'spark', b: `
- Act|A as a *polite* tenant.|V Write|O a short email|A to my landlord.|S The heating|V has been|C broken|M for nine days.|V Use|O no more than fifty words.=扮演一個有禮貌嘅租客。寫一封短電郵俾我個業主。暖氣壞咗九日。唔好超過五十個字。

- Subject:|- Heating at Flat 5=主題：5 號單位嘅暖氣
- Dear Mr Wong,|S the heating in Flat 5|V has not worked|M for nine days,|- and|S the nights|V are|C very cold.=黃先生：5 號單位嘅暖氣已經九日唔可以用，夜晚非常凍。
V Could|S you|V please send|O someone|M this week?|- Many thanks.=可以請你本週內派人嚟嗎？非常感謝。

V Make|O it|C *stronger*,|- but still polite.=寫得強硬少少，但都要有禮貌。

- Dear Mr Wong,|S I|V wrote|M on the 3rd and the 7th,|- and|S nobody|V came.=黃先生：我 3 日同 7 日寫過信，但冇人嚟。
V Please have|O the heating|C repaired|M by Friday.|- Otherwise|S I|V will have to contact|O the housing office.=請喺星期五前整返好暖氣，否則我唯有搵房屋處。

S Scribble|V can make|O mistakes.|S It|V *invented*|O the two dates above.|V Check|O them|M before you press Send.=Scribble 可能會出錯。上面兩個日期係佢編出嚟嘅。寄出之前，請先核對。`,
        w: [['polite', 22, ['有禮貌嘅', '警察嘅', '有錢嘅'], 'Could you please|Many thanks', '睇佢寫出嚟嗰封信：請、多謝，都好客氣。'], ['stronger', 91, ['更加強硬', '更加強壯', '更加短'], 'but still polite', '後面講「但都要有禮貌」：前面就係相反嘅方向。'], ['invented', 21, ['編造咗', '發明咗', '搵到咗'], 'can make mistakes|Check them before you press Send', '你冇俾日期佢，佢自己作咗出嚟。']],
        q: [['暖氣壞咗幾耐？', '九日', '三日', '七日', 0], ['第二封信點解更加強硬？', '用家叫佢咁寫', '業主鬧咗人', 'AI 自己決定', 4], ['寄出之前要核對乜？', '兩個日期', '業主嘅名字', '字數', 7]] },
      { k: 'talk', t: '我要搵真人', av: 'staff', pic: 'phone gearbox', vo: 'mf', b: `
A>- Hello!|S I|V am|C Sunny, your *virtual* assistant.|M How|V can|S I|V help?=你好！我係你嘅虛擬助理 Sunny。有乜嘢可以幫你？
B>S My washing machine|V is walking|A across the kitchen.=我部洗衣機喺廚房度行嚟行去。
A>- Great!|V Would|S you|V like to buy|O walking shoes?=太好喇！你想買行山鞋嗎？
B>- No.|S I|V want to talk|- to a human.=唔想。我想同真人講嘢。
A>S I|V understand.|S You|V want|O a hoover.=明白。你想要一部吸塵機。
B>- A human.|- H, U, M…=真人。真、人……
A>S I|V am|C sorry you feel that way.|V Please *rate*|O this chat|A from one to five.=好抱歉令你有呢種感覺。請為今次對話評分，一至五分。
B>- Zero.=零分。
A>- Thank you!|S A human|V will *contact*|O you|M in three working days.=多謝！真人會喺三個工作天內聯絡你。
B>- Hello?|- Oh.|S The machine|V has just left|O the house.=喂？噢，洗衣機啱啱出咗門。`,
        w: [['virtual', 86, ['虛擬嘅', '有禮貌嘅', '貴嘅'], 'I want to talk to a human', '佢話想搵真人：呢個助理唔係真人。'], ['rate', 2, ['評分', '價錢', '遲到'], 'from one to five', '一至五：俾分數。'], ['contact', 22, ['聯絡', '合約', '拆走'], 'in three working days', '真人會喺三日內搵你：聯絡。']],
        q: [['佢部洗衣機有乜問題？', '會移動', '唔出水', '着火咗', 1], ['Sunny 聽唔聽得明佢講嘢？', '完全聽唔明', '全部聽得明', '淨係聽得明「洗衣機」', 4], ['幾時有真人搵佢？', '三個工作天內', '即刻', '唔會有', 8]] },
      { k: 'news', t: '電腦俾律師嘅假案例', head: 'The Six Cases That Never Happened', pic: 'aicase', b: `
M In 2023,|S a lawyer in New York|V was preparing|O a case against an airline.=2023 年，紐約一位律師準備緊一宗告航空公司嘅案。
S He|V asked|O a chatbot|N to find older cases like his.=佢叫聊天機械人幫佢搵類似嘅舊案。
S It|V *gave* him six,|- with names, dates and even the judges' words.=佢俾咗佢六宗，有名稱、有日期，連法官講嘅說話都有。
S He|V put|O them|A in his papers|- and|V sent|O them|A to the court.=佢將啲案寫入文件，交俾法庭。
S The airline's lawyers|V could not find|O them.|- Neither could the judge.=航空公司嘅律師搵唔到呢啲案。法官都搵唔到。
S None of the six|V *existed*.=六宗全部唔存在。

S He|V had been|C careful,|- in his own way.|S He|V had asked|O the chatbot|N if the cases were real.=佢用自己嘅方法小心過喇：佢問過聊天機械人，呢啲案係咪真嘅。
S It|V said|N yes.=佢話係。

S The judge|V ordered|O the two lawyers and their firm|N to pay $5,000.=法官命令兩位律師同佢哋嘅公司俾 5,000 美元。
S Using the tool|V was not|C wrong,|S he|V explained.|S Not checking|V was.=佢解釋，用呢個工具冇錯，錯在冇核對。
S A chatbot|V is trained to write|O what sounds right.|S That|V is not|C the same as what is *true*.=聊天機械人學嘅，係寫出聽起嚟啱嘅嘢。呢樣同真嘢唔係同一回事。`,
        w: [['gave', 1, ['俾咗', '攞走咗', '唔記得咗'], 'asked a chatbot to find|with names, dates', '佢叫佢搵，佢就俾咗六宗。'], ['existed', 8, ['存在', '離開', '過關'], 'could not find them', '邊個都搵唔到：根本唔存在。'], ['true', 1, ['真嘅', '新嘅', '長嘅'], 'what sounds right|not the same', '「聽落啱」嘅對面：係真嘅。']],
        q: [['嗰六宗案有乜嘢問題？', '全部係假嘅', '太舊咗', '法官唔鍾意', 5], ['佢點樣核對過？', '問同一個聊天機械人', '去圖書館搵', '問另一位律師', 6], ['法官覺得錯在邊度？', '冇核對', '用咗機械人', '文件太長', 9]] },
      { k: 'wiki', t: 'ELIZA', from: 'OPEN PAGES', head: 'ELIZA', sub: 'an early chat program', pic: 'eliza', box: [['Year', '1966'], ['Made by', 'Joseph Weizenbaum'], ['Place', 'MIT, USA'], ['Its part', 'a doctor']], heads: ['How it talked', 'A closed door', 'A warning'], b: `
S ELIZA|V was|C one of the first computer programs|- that|V could "chat"|- with people.=ELIZA 係最早可以同人「傾偈」嘅電腦程式之一。
S It|V had|O no *knowledge*|- and|V understood|O nothing.=佢冇任何知識，亦完全唔明你講乜。
S It|V looked for|O certain words|- and|V turned|O your sentence|C into a question.=佢會搵出某啲字，將你嘅句子變成問題。
- "I am sad about my mother."|- "Tell me more about your family."=「我因為媽媽唔開心。」「講多啲你屋企人。」

S Joseph Weizenbaum|V built|O it|N to show how *shallow* such talk was.=Joseph Weizenbaum 整佢出嚟，係想證明呢種對話有幾膚淺。
S The result|V surprised|O him.|S People|V told|O it|O their secrets.=結果令佢好意外。啲人將祕密都話晒俾佢知。
M One day|S his own *secretary*|V was typing|- to ELIZA.|S She|V knew|N it was only a program.=有一日，佢自己嘅祕書同 ELIZA 打緊字傾偈。佢知嗰個只係個程式。
S She|V asked|O him|N to leave the room.=佢叫佢出去。

S Weizenbaum|V spent|O years|- warning others|N that a machine should not do every human job.=Weizenbaum 之後多年一直提醒人哋：機器唔應該做人嘅所有工作。
S Listening, he thought,|V was|C one of them.=佢覺得，聆聽就係其中一種。`,
        w: [['knowledge', 14, ['知識', '膝頭', '祕密'], 'understood nothing', '後面講佢乜都唔明：冇知識。'], ['shallow', 7, ['膚淺', '有趣', '寶貴'], 'It had no|understood nothing|surprised him', '佢乜都唔明，佢想證明呢種對話冇深度。'], ['secretary', 91, ['祕書', '祕密', '女'], 'his own|was typing', '幫佢打字、做文件嘅人。']],
        q: [['ELIZA 點樣「傾偈」？', '搵出某啲字，變成問題', '真係明白你', '由真人喺後面打字', 2], ['祕書點解叫佢出去？', '想單獨同個程式講嘢', '唔鍾意佢', '房太細', 7], ['Weizenbaum 後來做乜嘢？', '提醒人機器唔應做所有工作', '賣咗好多部 ELIZA', '做咗醫生', 8]] },
      { k: 'feat', t: '過關：一撳就唔見咗', from: 'SAVED!', head: 'The Day the Toys Disappeared', sub: 'One short command deleted most of a film. A baby saved it.', by: 'Kit Moreno', pic: 'toydel', pull: 'Copy your work. Then check the copy.', b: `
M One day in 1998,|S a man at a film studio|V was looking|A at a computer *screen*.=1998 年嘅一日，一間電影公司入面，有個人望緊個電腦屏幕。
S The studio|V was making|O a cartoon about toys.|S Hundreds of people|V had worked|A on it|M for months.=公司製作緊一套講玩具嘅動畫，幾百人已經做咗好多個月。
M Suddenly|S a hat|V was gone.|M Then|S the boots.|M Then|S whole rooms.=突然，一頂帽唔見咗，跟住係對靴，跟住係成間房。
S Somebody|V had typed|O a command that *deletes* everything.=有人打咗一個會刪晒所有嘢嘅指令。
S They|V pulled out|O the plug,|- but|S about ninety per cent of the film|V had vanished.=佢哋拔咗插頭，但電影大約九成已經消失喇。

- "Do not worry,"|S they|V said.|- "We|V have|O *backups*."=佢哋話：「唔使擔心，我哋有備份。」
S They|V checked.|S The backups|V had not been working|M for a month.=佢哋一查，個備份原來已經壞咗一個月。

M Then|S one woman|V put up|O her hand.=呢個時候，有一位女士舉手。
S Galyn Susman|V had just had|O a baby,|- and|S she|V was working|A from home.=Galyn Susman 啱啱生咗BB，喺屋企做緊嘢。
S Her home computer|V copied|O the film|M every week or so.=佢屋企部電腦，差唔多每星期都會複製一次電影。
S They|V drove|A to her house,|V wrapped|O the computer|- in blankets,|- and|V drove|A back|M very slowly.=佢哋揸車去佢屋企，用毛氈包好部電腦，再好慢好慢咁揸返嚟。

S The film|V was saved.|S People|V checked|O thousands of files by hand,|M day and night.=電影有得救喇。大家日日夜夜，逐個檢查幾千個檔案。
S It|V came out|M in 1999|- and|V was|C a huge success.=電影 1999 年上映，非常成功。
V Copy|O your work.|M Then|V check|O the copy.|- And|V be|C nice|- to the people who work from home.=要複製你嘅工作，跟住檢查嗰份副本。仲有，對喺屋企返工嘅人好啲。`,
        w: [['screen', 48, ['屏幕', '尖叫', '雪糕'], 'computer', '睇電腦嗰陣，睇嘅係邊度？'], ['deletes', 22, ['刪除', '延遲', '送出'], 'a hat was gone|had vanished', '啲嘢一件件唔見：俾人刪咗。'], ['backups', 14, ['備份', '背脊', '後門'], 'Do not worry', 'back 係後面，up：後面仲有一份。所以講唔使擔心。']],
        q: [['電影點解唔見咗？', '有人輸入刪除指令', '電腦着火', '俾人偷咗', 3], ['公司嘅備份點樣咗？', '壞咗一個月', '完全正常', '放喺另一個國家', 6], ['Galyn 點解有副本？', '佢喺屋企返工', '佢偷偷帶走', '佢係老細', 8]] }
    ],
    wd: [
      { n: '電腦嘅字', w: ['software|S|軟件|Check the software requirements first.|先睇吓軟件要求。', 'hardware|S|硬件|The hardware needs maintenance.|硬件要維修。', 'database|A|資料庫|Your mobile number is not in our database.|你嘅手機號碼唔喺資料庫入面。', 'network|S|網絡|The mobile network is down.|手機網絡斷咗。', 'user|S|用家|Every user likes dark mode.|個個用家都鍾意深色模式。', 'input|S|輸入；意見|Your creative input is important.|你嘅創意好重要。', 'download|V|下載|You cannot download in flight mode.|飛行模式下唔可以下載。', 'digital|C|數碼嘅|My favourite map is not digital.|我最鍾意嘅地圖唔係數碼嘅。'] },
      { n: 'AI 會做嘅事', w: ['generate|V|產生；生成|It can generate a description of any photo.|佢可以為任何相寫出描述。', 'determine|V|確定；決定|One question will determine the contest.|一條問題會決定比賽結果。', 'define|V|下定義|How do you define success?|你點樣定義成功？', 'modify|V|修改|You can modify the image later.|你可以遲啲再改幅圖。', 'upgrade|V|升級|The phone upgrades automatically.|電話會自動升級。', 'edit|V|修改（文字、片）|Please edit my profile.|請幫我改個人檔案。', 'capture|V|捕捉；捉住|The camera automatically captures every smile.|相機會自動拍下每個笑容。', 'convert|V|轉換|Convert the file to PDF.|將檔案轉成 PDF。'] },
      { n: '新聞入面嘅科技', w: ['algorithm|S|演算法|The algorithm thinks I like goats.|演算法以為我鍾意羊。', 'chatbot|S|聊天機械人|The chatbot can draw any image.|個聊天機械人乜嘢圖都畫得到。', 'prompt|O|提示；指令|Change your initial prompt.|改一改你最初嘅指令。', 'accuracy|S|準確度|A lack of accuracy costs money.|唔夠準確，就要賠錢。', 'source|S|來源|What is the actual source?|真正嘅來源係乜嘢？', 'format|S|格式|Choose the appropriate format.|選擇合適嘅格式。', 'virtual|C|虛擬嘅|We held a worldwide virtual party.|我哋辦咗一場全球網上派對。', 'server|S|伺服器|The server has lost its connection.|伺服器斷咗連線。'] },
      { n: '分析用嘅字', w: ['analysis|S|分析|Her financial analysis was simple and right.|佢嘅財務分析簡單而正確。', 'element|C|元素；部分|Variety is a key element.|多變化係關鍵嘅一部分。', 'aspect|O|方面|The description covers every aspect.|嗰段描述每一方面都講到。', 'complex|C|複雜嘅|It was a complex task.|嗰個係個複雜嘅任務。', 'category|S|類別|Each category has a variety of prices.|每個類別都有多種價錢。', 'multiple|C|多個嘅|There are multiple answers.|答案唔止一個。', 'specifically|M|特別咁；明確咁|I specifically said no onions.|我明明講過唔好洋葱。', 'equivalent|C|相等嘅|One hour here is equivalent to three there.|呢度一個鐘等於嗰度三個鐘。'] }
    ],
    gd: { t: '機器有幾肯定', tip: ['佢講得肯定，唔等於係真', '睇 AI 嘅答案，先睇佢用邊個字：could 只係有可能，will 係一定會。字越強，你就越要問：有乜嘢證據？'], s: [
      ['有幾可能', [['might', '可能會'], ['will probably', '好可能會'], ['will certainly', '一定會']], 0, 'It *might* rain. I would not cancel the picnic yet.', '可能會落雨，我暫時唔會取消野餐。', '仲唔用取消野餐：機會唔大。'],
      ['有幾準確', [['a rough guess', '大概估估'], ['a good estimate', '唔錯嘅估計'], ['the exact figure', '準確數字']], 2, 'I counted them twice, so 314 is *the exact figure*.', '我數咗兩次，所以 314 係準確數字。', '數咗兩次，連個位都有：準確。'],
      ['改咗幾多', [['tweaked', '微調'], ['changed', '改動'], ['transformed', '徹底改變']], 0, 'We only *tweaked* the design: the blue is a little darker.', '我哋只係微調設計：隻藍色深咗少少。', '只深咗少少：最細嘅改動。'],
      ['有幾難', [['tricky', '有啲難'], ['difficult', '困難'], ['impossible', '冇可能']], 1, 'The test was *difficult*, but twelve people passed.', '測驗好難，但有十二個人合格。', '有人合格：難，但唔係冇可能。'],
      ['有幾大錯', [['a small slip', '細錯'], ['a mistake', '錯誤'], ['a disaster', '大災難']], 2, 'It was *a disaster*: every customer\'s file was gone.', '嗰個係大災難：每個客戶嘅檔案都唔見晒。', '全部唔見：最嚴重。'],
      ['有幾叻', [['simple', '簡單'], ['clever', '聰明'], ['brilliant', '出色到極']], 1, 'It is a *clever* tool, but it still cannot count the letters in a word.', '呢個工具好叻，但佢仲係數唔清一個字有幾多個字母。', '有用，但有缺點：中間嗰個。']] },
    jn: { t: '講清楚條件', tip: ['俾機器嘅句子，最怕有兩個意思', '寫指令時，將兩件事合成一句，就要說明邊件係條件、邊件係目的。so that 講目的，as long as 講條件，even though 講意外。'], s: [
      [['Write it in simple English.', '用簡單英文寫。'], ['My mother must understand it.', '我媽媽要睇得明。'], [['Write it in simple English *so that* my mother can understand it.', '用簡單英文寫，等我媽媽睇得明。'], ['Write it in simple English *although* my mother understands it.', '雖然我媽媽睇得明，都用簡單英文寫。'], ['Write it in simple English *until* my mother understands it.', '一直用簡單英文寫，直到我媽媽睇得明。']], '講目的：so that，等到。'],
      [['The answer sounded right.', '答案聽落啱。'], ['It was wrong.', '佢係錯嘅。'], [['*Even though* the answer sounded right, it was wrong.', '雖然個答案聽落啱，其實係錯嘅。'], ['The answer sounded right *because* it was wrong.', '答案聽落啱，因為佢係錯嘅。'], ['The answer was wrong, *so* it sounded right.', '答案係錯嘅，所以聽落啱。']], '估唔到嘅：even though。'],
      [['You can use the photo.', '你可以用呢張相。'], ['You must say who took it.', '你要說明係邊個影嘅。'], [['You can use the photo *as long as* you say who took it.', '只要說明係邊個影嘅，你就可以用呢張相。'], ['You can use the photo *without* saying who took it.', '你可以用呢張相，唔使話係邊個影嘅。'], ['You can say who took it *after* using the photo for years.', '用咗好多年之後，先話係邊個影都得。']], '有條件：as long as，只要。'],
      [['The program reads a photo.', '個程式讀一張相。'], ['Then it names the bird.', '跟住佢講出隻雀嘅名。'], [['The program names the bird *by* reading a photo.', '個程式靠讀相，講出隻雀嘅名。'], ['The program reads the name of the bird *in* a photo.', '個程式讀出相入面寫住嘅雀名。'], ['The program names a photo *after* the bird.', '個程式用隻雀嘅名幫張相改名。']], '用乜嘢方法：by 加 ing。'],
      [['The robot is slow.', '嗰個機械人好慢。'], ['It never makes a mistake.', '佢從來唔出錯。'], [['The robot is slow, *yet* it never makes a mistake.', '嗰個機械人好慢，但從來唔出錯。'], ['The robot is slow, *so* it always makes mistakes.', '嗰個機械人好慢，所以成日出錯。'], ['The robot never makes a mistake *unless* it is slow.', '除非好慢，否則嗰個機械人從來唔出錯。']], '一個缺點，一個優點：yet 等於 but。'],
      [['Do not paste your bank details.', '唔好貼銀行資料。'], ['Other people may read them.', '其他人可能會見到。'], [['Do not paste your bank details, *as* other people may read them.', '唔好貼銀行資料，因為其他人可能會見到。'], ['Paste your bank details *where* other people may read them.', '將銀行資料貼喺其他人睇到嘅地方。'], ['Do not read other people\'s bank details *unless* you paste them.', '除非你貼上，否則唔好睇人哋嘅銀行資料。']], '講原因：as 喺呢度等於 because。']] },
    hv: { t: '科技嘅長字', tip: ['兩個字黐埋做一個，前面嗰個大聲', 'software、database、network、download，都係兩個細字黐埋一齊。做名詞時，前面嗰個最大聲。聽到 DA-ta-base，就捉住 DA。'], s: [
      ['software', 'soft-ware', 0, '軟件', 'New *software* arrives tomorrow.', '新軟件聽日到。', '兩個字黐埋做一個，前面大聲：SOFT。'],
      ['database', 'da-ta-base', 0, '資料庫', 'The *database* is asleep again.', '資料庫又瞓着咗。', '前面嗰個字最大聲：DA。'],
      ['category', 'cat-e-gor-y', 0, '類別', 'Every photo needs a *category*.', '每張相都要歸一個類別。', '唔係 -tion 嗰類，第一截最大聲：CAT。'],
      ['analysis', 'a-nal-y-sis', 1, '分析', 'We need a quick *analysis*.', '我哋需要快速分析一下。', 'analyse 係第一截，analysis 就搬去 NAL。'],
      ['information', 'in-for-ma-tion', 2, '資料', 'This *information* is private.', '呢啲資料係私人嘅。', '-tion 前一截：MA。'],
      ['computer', 'com-pu-ter', 1, '電腦', 'My *computer* needs a nap.', '我部電腦要瞓陣覺。', 'compute 加 -er，照舊：PU。']] }
  });
})(window.ENG_ROUTE);
/* 第 95、96 站 */
(R => {
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.scales[n] = m.gd; R.joins[n] = m.jn; R.beats[n] = m.hv; };

  /* ═════ 第 95 站 信仰 ═════ */
  S(95, {
    st: { n: '信仰', can: '睇得明寺廟、清真寺同教堂嘅參觀須知；讀得到幾百年前嘅英文詩句', st: [99], art: 's95',
      more: ['由靜，到少少聲都冇', '將古老嘅事合成一句', '長字最大聲嗰截，跟住尾走'] },
    tr: { n: '古老嘅字，換返今日嘅字', idea: '聖經、戲劇同老歌入面，常有今日冇人講嘅字。佢哋大多只係舊寫法：thou 係 you，thy 係 your，hath 係 has。見到 -eth 或者 -est 嘅尾，攞走佢，就係今日嘅動詞。',
      ex: ['"*Thou* art my friend," says the king, and takes his hand.', '「你係我嘅朋友。」國王一邊講，一邊拉住佢隻手。thou 係「你」，art 係 are。', 'my friend|takes his hand'],
      l: [
        { n: '你、你嘅、係', s: [
          ['The king gave him a cup. "Drink, for *thy* road is long."', '國王俾佢一杯酒：「飲啦，因為你條路好長。」', ['你嘅（your）', '佢哋嘅', '嗰個'], 'gave him a cup|road is long', '國王同佢講嘢，講嘅係佢條路：your。'],
          ['"I love *thee*," she wrote. "Come home."', '佢寫：「我愛你，返屋企啦。」', ['你（you）', '嗰度', '茶'], 'Come home', '叫邊個返屋企？就係愛嘅嗰個人：you。'],
          ['The old man *hath* one tooth and seven sons.', '老人家有一隻牙、七個仔。', ['有（has）', '憎', '帽'], 'one tooth and seven sons', '-th 係舊尾：hath 就係 has。'],
          ['"What *doth* the baker say?" "He says there is no bread."', '「麵包師傅講乜嘢？」「佢話冇麵包。」', ['助動詞 does', '麵團', '門'], 'He says there is no bread', '換返今日：What does the baker say?'],
          ['"*Thou shalt not* steal" is carved over the door of the bank.', '銀行大門上面刻住「唔可以偷嘢」。', ['你唔可以', '你應該', '你已經'], 'steal|the bank', 'thou 係 you，shalt 係 shall：You shall not。'],
          ['"*Ye* are all welcome," the sign says to every visitor.', '塊牌對每位訪客講：「歡迎你哋各位。」', ['你哋（you）', '係', '眼'], 'to every visitor', '對好多人講嘢：ye 係「你哋」。']] },
        { n: '其他老朋友', s: [
          ['"*Behold*!" he cried, and pulled the cloth off the statue.', '佢大叫一聲「睇！」，跟住將塊布由雕像上面拉落嚟。', ['睇！', '停！', '攞住！'], 'pulled the cloth off the statue', '塊布一拉開，就叫大家睇。'],
          ['Speak softly, *lest* you wake the baby.', '講嘢細聲啲，免得嘈醒BB。', ['免得', '至少', '直到'], 'Speak softly|wake the baby', '點解要細聲？驚嘈醒BB：免得。'],
          ['"Will you sell the farm?" "*Nay*, never."', '「你會唔會賣個農場？」「唔會，永遠唔會。」', ['唔（no）', '會', '可能'], 'never', '後面係 never：前面就係 no。'],
          ['The two families had been enemies since *ancient times*, long before any book.', '兩個家族自古以嚟就係仇敵，早喺有書之前。', ['好耐之前', '上星期', '將來'], 'long before any book', '仲未有書嗰陣：非常古老。'],
          ['Everybody said "*Amen*", closed the book and went to lunch.', '大家講咗「阿們」，合上書，去食晏。', ['祈禱完講嘅字', '再見', '多謝'], 'closed the book', '講完就合上書：祈禱嘅最後一個字。'],
          ['"*Whence* comes this smell?" asked the king. It came from the kitchen.', '國王問：「呢陣味由邊度嚟？」原來嚟自廚房。', ['由邊度', '幾時', '點解'], 'It came from the kitchen', '答案係「嚟自廚房」：問嘅係由邊度。']] }] },
    tx: [
      { k: 'holyv', t: '三道門，一個下晝', from: 'Harbour Street Open Day', head: 'Three Doors, One Afternoon', on: 'Sunday 2–5 pm · Free · Everyone is welcome', heads: ['The Temple', 'The Mosque', 'The Church'], b: `
V Take off|O your shoes and hat|M before you go in.=入去之前，除咗鞋同帽先。
V Walk|A around the hall|M clockwise,|- and|V do not point|O your feet|A at a *statue*.=順時針繞大殿走，唔好將隻腳對住神像。

V Wear|O clothes that cover your arms and legs.|S Scarves|V are|A by the door.=着冚到手臂同腳嘅衫，門口有頭巾借用。
M During prayers,|V please sit|A at the back|- and|V keep|C *silent*.=祈禱嗰陣，請坐喺後面，保持安靜。

V Come in,|V sit down,|V listen|- to the choir.|S Nobody|V will ask|O you|N to sing.=入嚟坐低，聽吓唱詩班。冇人會要你唱。
V Light|O a candle|- if|S you|V wish.|S It|V is often done|- in memory of someone.=鍾意嘅話，可以點枝蠟燭。啲人成日用嚟紀念某個人。

A At all three doors:|- no photos of people *praying*.=三處都一樣：唔好影祈禱緊嘅人。
V Ask|O anything.|S We|V would rather hear|O a strange question|- than|N no question.=乜嘢都可以問。寧願你問怪問題，都唔想你唔問。
M At five,|S there|V is|S tea in the street,|- and|S everybody|V brings|O cake.=五點街上有茶飲，人人都會帶蛋糕嚟。`,
        w: [['statue', 95, ['雕像', '郵票', '地位'], 'The hall|do not point your feet', '廟入面大殿放住嘅、要尊敬嘅嘢。'], ['silent', 22, ['靜嘅', '強壯嘅', '開心嘅'], 'During prayers', '人哋祈緊禱，你坐喺後面要點樣？'], ['praying', 95, ['祈緊禱', '玩緊', '俾緊錢'], 'no photos of people', '三個地方嘅人都做緊嘅事：祈禱。']],
        q: [['去廟入面要點樣做？', '除鞋除帽', '帶蛋糕', '坐喺後面', 0], ['冇冚到手臂嘅衫，點算好？', '門口有頭巾借用', '唔可以入去', '去教堂換', 2], ['五點有乜嘢？', '街上有茶飲', '唱詩班表演', '閂門', 8]] },
      { k: 'talk', t: '第四十四號籤', av: 'granny', pic: 'sticks', vo: 'fg', b: `
A>- Grandma,|O what|V are|S you|V doing?=婆婆，你做緊乜嘢？
B>S I|V am asking|O a question.|S I|V shake|O the sticks,|- and|S one|V falls out.=我問緊事。我搖呢啲籤，就會有一枝跌出嚟。
A>O What|V did|S you|V ask?=你問咗乜？
B>- If this is a good *year* to travel.=我問今年適唔適合去旅行。
A>- And?=跟住呢？
B>- Number forty-four.|- "The boat|V has|O a hole.|V Stay|A home."=四十四號。「隻船有個窿，留喺屋企。」
A>- But|S we|V fly|M tomorrow!|S I|V booked|O the hotel!=但係我哋聽日就搭飛機！我訂咗酒店！
B>- Quiet.|S I|V am asking|M again.=殊。我再問一次。
A>V Is|S that|C *allowed*?=可以咁㗎咩？
B>S The heavens|V are|C busy.|S They|V may not have heard|O me|C *properly*.=上天好忙，可能冇聽清楚。
A>- Well?=點樣？
B>- Number seven.|- "Pack|O light."=七號。「行李要輕便。」`,
        w: [['year', 1, ['年', '耳仔', '船'], 'to travel|we fly tomorrow', '佢問今年去旅行好唔好。'], ['allowed', 7, ['准許嘅', '大聲嘅', '貴嘅'], 'I am asking again', '抽到唔好嘅，再抽一次：可以嗎？'], ['properly', 13, ['正確咁，清楚咁', '可能', '好快咁'], 'The heavens are busy', '太忙，所以可能冇聽清楚。']],
        q: [['婆婆問咗乜嘢？', '今年適唔適合旅行', '會唔會中獎', '邊個會結婚', 3], ['四十四號籤點講？', '留喺屋企', '去搭船', '行李要輕', 5], ['婆婆點解再問一次？', '想要好啲嘅答案', '籤跌咗', '孫女叫佢問', 9]] },
      { k: 'poem', t: '詩：萬物有時', from: '傳道書 3 章（King James 版，1611 年）', head: 'A Time for Everything', pic: 'sun leaf', b: `
- To every thing|S there|V is|S a *season*,=萬事都有佢嘅季節，
- and|M a time|- to every purpose|A under the heaven:=天下每件事都有佢嘅時候：

M A time to weep,|- and|M a time to laugh;=有喊嘅時候，有笑嘅時候；
M a time to *mourn*,|- and|M a time to dance;=有哀悼嘅時候，有跳舞嘅時候；

M A time to *rend*,|- and|M a time to sew;=有撕爛嘅時候，有縫返嘅時候；
M a time to keep silence,|- and|M a time to speak;=有沉默嘅時候，有講嘢嘅時候；

M A time to love,|- and|M a time to hate;=有愛嘅時候，有恨嘅時候；
M a time of war,|- and|M a time of peace.=有戰爭嘅時候，有和平嘅時候。`,
        w: [['season', 8, ['季節，時機', '原因', '仔'], 'a time to every purpose', '後半句換咗一個講法：每件事都有佢嘅時候。'], ['mourn', 3, ['哀悼', '朝早', '生火'], 'a time to dance|a time to weep', '每行都係相反嘅一對：跳舞嘅對面係哀傷。'], ['rend', 3, ['撕爛', '借出', '寄出'], 'a time to sew', 'sew 係縫返：佢嘅相反就係撕開。']],
        q: [['每一行嘅寫法有乜嘢特別？', '兩件相反嘅事放喺一齊', '每行都押韻', '每行都問問題', 2], ['「keep silence」嘅相反係邊個字？', 'speak', 'sew', 'laugh', 5], ['呢首詩想講乜？', '每件事都有佢嘅時候', '唔可以喊', '戰爭永遠唔會完', 1]] },
      { k: 'news', t: '教堂屋頂嘅蜜蜂', head: "Notre-Dame's Smallest Residents Are Alive", pic: 'beeroof', b: `
M In April 2019,|S people around the world|V watched|O the cathedral of Notre-Dame|V burn.=2019 年 4 月，全世界望住巴黎聖母院着火。
S The great wooden roof|V was lost.=宏偉嘅木屋頂冇咗。
S One man|V was worried|- about someone else:|C 180,000 bees.=有個人擔心嘅係另一啲居民：十八萬隻蜜蜂。

S Three bee houses|V had stood|A on a lower roof|M since 2013,|C about thirty metres below the fire.=自 2013 年起，有三個蜂箱放喺比較低嘅屋頂，離火場大約三十米。
S Their keeper|V could not get|A near.|S He|V could only look|A at photos.=養蜂人唔可以行近，淨係可以睇相。
M Then|S the news|V came:|S the bees|V were flying|A in and out.=後來消息傳嚟：啲蜜蜂飛緊出飛緊入。

S Bees|V have|O no *lungs*,|- so|S smoke|V does not *choke* them.=蜜蜂冇肺，所以煙唔會焗親佢哋。
S It|V makes|O them|C sleepy.|S They|V fill up|- with honey|- and|V stay|- with their queen.=煙令佢哋眼瞓。佢哋會食飽蜜糖，留喺蜂后身邊。
S "The three bee houses|V did not burn,"|S the keeper|V said|- with *relief*.=養蜂人鬆咗一口氣，講：「三個蜂箱都冇燒到。」

S The cathedral|V opened|O its doors|M again|M in December 2024.=2024 年 12 月，聖母院重新開門。`,
        w: [['lungs', 92, ['肺', '翅膀', '午飯'], 'smoke', '煙會傷到身體邊部分？蜜蜂冇佢。'], ['choke', 8, ['令人窒息', '選擇', '逗笑'], 'no lungs|smoke', '冇肺，所以煙唔會令佢哋抖唔到氣。'], ['relief', 92, ['鬆一口氣', '信仰', '嬲'], 'did not burn', '擔心咗好耐，原來冇燒到：放低心頭大石。']],
        q: [['蜂箱放喺邊度？', '比較低嘅屋頂', '花園入面', '最高嘅塔', 3], ['蜜蜂點解冇死？', '冇肺，唔驚煙', '飛走咗', '消防員搬走咗佢哋', 6], ['養蜂人最後知咗乜嘢？', '蜂箱冇燒到', '蜜蜂全部飛走咗', '屋頂要拆咗', 8]] },
      { k: 'feat', t: '過關：冇人敢搬嘅梯', from: 'PLACES', head: 'The Ladder Nobody May Move', sub: 'Six churches share one building. That is where the trouble begins.', by: 'Ines Duarte', pic: 'ladder6', pull: 'No side can shut the others out.', b: `
A In Jerusalem,|A above the door of a very old church,|S a small wooden ladder|V leans|A against a window.=喺耶路撒冷，一間非常古老嘅教堂門上面，有一把細木梯挨住隻窗。
S It|V does not lead|A anywhere.|S Nobody|V uses|O it.=佢唔通去任何地方，亦冇人用。
S It|V has been|A there|M for about three hundred years.=佢喺嗰度大約三百年喇。

S Six Christian churches|V share|O this *holy* building.=六個基督教會共用呢座神聖嘅建築。
S Each one|V has|O its own corner, its own hours, its own *candles*.=每個教會有自己嘅角落、自己嘅時間、自己嘅蠟燭。
S They|V have not always been|C kind to each other.|S Monks|V have fought|- over a chair.=佢哋唔係成日都咁友好。試過有修士為咗一張櫈打交。
- So|S there|V is|S a rule:|S nothing|V may be moved|M unless all six agree.=所以有一條規矩：除非六個教會都同意，否則乜都唔可以郁。
S A ladder|V is|C nothing.|- But|S it|V is|A inside the rule.=一把梯算唔得乜，但佢都受呢條規矩管。

- And|S who|V keeps|O the key to the front door?|- None of the six.=咁，邊個保管大門嘅鎖匙？唔係六個之中嘅任何一個。
S The key|V belongs to|O one *Muslim* family.|S Another Muslim family|V opens|O the door|M each morning.=鎖匙由一個穆斯林家族保管，另一個穆斯林家族每日朝早負責開門。
S They|V have done|O it|M for centuries.=佢哋咁樣做已經有好幾百年。
S Fathers|V teach|O sons.|S No side|V can shut|O the others|A out.=爸爸教仔。咁就冇一方可以將其他人閂喺門外。

S Some people|V laugh|- at the ladder.=有啲人取笑嗰把梯。
S Others|V see|O something else:|C a small piece of peace.=有啲人就見到另一樣嘢：一細嚿和平。`,
        w: [['holy', 72, ['神聖嘅', '有洞嘅', '假日嘅'], 'church|Christian', '教會共用嘅建築：神聖嘅。'], ['candles', 95, ['蠟燭', '糖', '搖籃'], 'Each one has its own corner', '教堂入面點住嘅嘢。'], ['Muslim', 24, ['穆斯林（信伊斯蘭教嘅人）', '音樂家', '博物館'], 'None of the six', '唔係六個基督教會，而係信另一個宗教嘅家族。']],
        q: [['梯點解冇人搬走？', '要六個教會都同意', '太重咗', '仲用緊', 6], ['邊個保管大門鎖匙？', '一個穆斯林家族', '其中一個教會', '耶路撒冷市長', 9], ['點解將鎖匙交俾佢哋？', '冇一方可以閂走其他人', '佢哋住得最近', '佢哋整鎖', 11]] }
    ],
    wd: [
      { n: '信嘅係乜嘢', w: ['Christian|C|基督教嘅；基督徒|It is an old Christian song.|呢個係一首古老嘅基督教歌曲。', 'Muslim|C|穆斯林；伊斯蘭教嘅|My Muslim friends eat after sunset this month.|呢個月，我嘅穆斯林朋友日落之後先食嘢。', 'Jewish|C|猶太嘅|She baked a Jewish bread with six strands.|佢焗咗一個六股辮嘅猶太麵包。', 'Catholic|C|天主教嘅|There are over a billion Catholic people worldwide.|全世界有超過十億天主教徒。', 'Buddhist|C|佛教嘅|The Buddhist temple is always open.|嗰間佛寺永遠都開。', 'prayer|S|祈禱|Her prayer was very short.|佢嘅祈禱好短。', 'pope|S|教宗|The pope waved from the window.|教宗喺窗前揮手。', 'spirit|S|精神；靈|The team has a good spirit.|呢隊人士氣好好。'] },
      { n: '神聖嘅嘢', w: ['holy|C|神聖嘅|This river is holy to millions.|呢條河對幾百萬人嚟講係神聖嘅。', 'religious|C|宗教嘅；虔誠嘅|My aunt is deeply religious.|我姨母好虔誠。', 'spiritual|C|心靈嘅|She feels a spiritual connection to the sea.|佢覺得自己同大海心靈相通。', 'angel|S|天使|The angel had a strange expression on its face.|嗰個天使塊面有個奇怪嘅表情。', 'devil|S|魔鬼|The devil is in the details.|魔鬼藏喺細節入面。', 'bless|V|祝福|They asked him to bless the marriage.|佢哋請佢為婚姻祝福。', 'sin|C|罪|Wasting bread is a sin in our house.|喺我屋企，浪費麵包係罪過。', 'miracle|C|奇蹟|It is a miracle that we are on time.|我哋冇遲到，真係奇蹟。'] },
      { n: '大問題', w: ['existence|O|存在|I forgot the existence of that sock.|我唔記得咗嗰隻襪嘅存在。', 'humanity|S|人類；人性|Humanity has suffered worse.|人類捱過更大嘅苦。', 'philosophy|S|哲學；諗法|The core of my philosophy is simple: eat first.|我嘅哲學核心好簡單：食咗飯先。', 'reality|S|現實|Reality is louder than dreams.|現實嘈過夢境。', 'evolution|S|進化|Evolution is very slow.|進化非常慢。', 'eternal|C|永恆嘅|His phone calls feel eternal.|佢個電話好似永遠講唔完。', 'universal|C|全世界共通嘅|A smile is a universal expression.|笑容係全世界共通嘅表情。', 'absolute|C|絕對嘅|There is no absolute answer.|冇絕對嘅答案。'] },
      { n: '人同歷史', w: ['institution|C|機構；制度|The royal family is an old institution.|王室係個古老嘅制度。', 'settlement|O|村落；和解|Everyone involved signed the settlement.|所有有關嘅人都簽咗和解書。', 'movement|S|運動；移動|The environmental movement began in one kitchen.|呢場環保運動由一個廚房開始。', 'historical|C|歷史嘅|I love historical films.|我鍾意歷史電影。', 'cultural|C|文化嘅|Western cultural habits surprised her.|西方嘅文化習慣令佢嚇親。', 'literary|C|文學嘅|My favourite uncle won a literary prize.|我最鍾意嘅叔叔贏咗文學獎。', 'scholar|S|學者|The scholar wrote the introduction.|引言由嗰位學者寫。', 'ritual|S|儀式；習慣|My morning ritual is toast.|我每日朝早嘅儀式係食多士。'] }
    ],
    gd: { t: '靜同相信', tip: ['睇句子入面仲淨返乜嘢', '靜都有分級數。仲聽到呼吸聲，同連枝針跌落嚟都聽到，唔一樣。睇句子入面仲有冇聲，仲有冇例外。'], s: [
      ['有幾靜', [['quiet', '靜'], ['silent', '冇聲'], ['dead silent', '少少聲都冇']], 0, 'The hall was *quiet*. I could hear only soft voices.', '大殿好靜，我淨係聽到細細聲嘅講嘢聲。', '仲有細細聲嘅人聲：只係靜。'],
      ['有幾相信', [['suspects', '有啲懷疑'], ['believes', '相信'], ['is convinced', '深信唔疑']], 2, 'He *is convinced*. No fact will change his mind.', '佢深信唔疑，乜嘢事實都改變唔到佢。', '乜都改變唔到：最強。'],
      ['有幾古老', [['old', '舊'], ['ancient', '古老'], ['as old as the hills', '老到不得了']], 0, 'The bell is *old*: my father remembers the day it came.', '嗰個鐘好舊喇：我爸爸仲記得運佢嚟嗰日。', '爸爸見過佢嚟：得幾十年，未算古老。'],
      ['有幾大', [['large', '大'], ['huge', '巨大'], ['the largest on earth', '全世界最大']], 1, 'The temple is *huge*, but there is a bigger one next door.', '嗰間寺廟非常大，但隔籬有間仲大。', '隔籬嗰間仲大：冇可能係最大。'],
      ['有幾靚', [['nice', '唔錯'], ['beautiful', '靚'], ['breathtaking', '靚到令人忘記呼吸']], 2, 'The windows were *breathtaking*. Nobody spoke for a minute.', '嗰啲窗靚到令人忘記呼吸，成分鐘冇人出聲。', '所有人都講唔出嘢：最強。'],
      ['有幾嚴格', [['suggested', '建議'], ['expected', '應該要'], ['required', '一定要']], 1, 'A small gift is *expected*, but nobody will ask you for it.', '按習慣應該送份細禮物，但冇人會開口要。', '唔係規定，但大家都會做：中間嗰個。']] },
    jn: { t: '古老嘅故事', tip: ['先發生嘅，放前面定係後面都可以', '講歷史嘅句子，常將兩件事嘅先後合成一句：before、by the time、since。細字後面嗰半句，先話你知邊件事先發生。唔好淨係睇邊個寫喺前面。'], s: [
      [['The church was built in 1200.', '教堂喺 1200 年起好。'], ['The town grew around it.', '小鎮喺佢周圍發展。'], [['The town grew around the church, *which* was built in 1200.', '小鎮圍住 1200 年起好嘅教堂發展。'], ['The church was built *around* the town in 1200.', '1200 年，教堂圍住小鎮起上嚟。'], ['The town grew *until* the church was built in 1200.', '小鎮一直發展，直到 1200 年教堂起好。']], '補充資料：逗號加 which。'],
      [['Take off your shoes.', '除鞋。'], ['Then enter the temple.', '跟住入寺廟。'], [['Take off your shoes *before* entering the temple.', '入寺廟之前除鞋先。'], ['Take off your shoes *after* entering the temple.', '入咗寺廟之後先除鞋。'], ['Enter the temple *before* taking off your shoes.', '入咗寺廟先，之後除鞋。']], '除鞋先：before 後面放第二件事。'],
      [['They believe different things.', '佢哋嘅信仰唔同。'], ['They eat lunch together.', '佢哋一齊食晏。'], [['*Despite* believing different things, they eat lunch together.', '雖然信仰唔同，佢哋都係一齊食晏。'], ['They eat lunch together *because of* their different beliefs.', '因為信仰唔同，佢哋先一齊食晏。'], ['They believe different things *about* lunch.', '佢哋對晏晝飯有唔同嘅睇法。']], '「雖然」：despite 後面放名詞或者 -ing。'],
      [['The monk carried a book.', '修士攞住一本書。'], ['The book was older than the church.', '嗰本書老過教堂。'], [['The monk carried a book *older than* the church.', '修士攞住一本老過教堂嘅書。'], ['The monk, *older than* the church, carried a book.', '嗰位老過教堂嘅修士攞住一本書。'], ['The monk carried a book *into* the old church.', '修士將一本書攞入古老嘅教堂。']], '講嘅係書：older than 要即刻貼住本書。'],
      [['We arrived at noon.', '我哋中午到達。'], ['The prayers had already ended.', '祈禱已經完咗。'], [['*By the time* we arrived at noon, the prayers had ended.', '我哋中午到達時，祈禱已經完咗。'], ['The prayers ended *as soon as* we arrived at noon.', '我哋中午一到，祈禱就完。'], ['We arrived at noon, *before* the prayers ended.', '我哋中午到達，祈禱仲未完。']], 'by the time：到嗰陣，另一件事已經完咗。'],
      [['Some people pray in the morning.', '有啲人朝早祈禱。'], ['Other people pray at night.', '另一啲人夜晚祈禱。'], [['Some people pray in the morning, *while* others pray at night.', '有啲人朝早祈禱，另一啲人就夜晚祈禱。'], ['Some people pray from morning *until* night.', '有啲人由早祈禱到晚。'], ['Some people pray in the morning *so that* others can sleep.', '有啲人朝早祈禱，等其他人可以瞓。']], '兩邊比較：while 喺呢度係「而」，唔係「同時」。']] },
    hv: { t: '有學問嘅長字', tip: ['由尾數起第三截', '尾係 -phy、-ty、-cy 嘅長字，由最後數起，第三截最大聲：phi-LOS-o-phy。尾係 -tion、-gion 嘅，仍然係睇前一截。'], s: [
      ['philosophy', 'phi-los-o-phy', 1, '哲學', 'My cat has her own *philosophy*.', '我嘅貓有自己嘅哲學。', '由尾數起第三截：LOS。'],
      ['religion', 're-li-gion', 1, '宗教', 'They never argue about *religion*.', '佢哋從來唔為宗教爭論。', '-gion 跟 -tion 一樣，前一截大聲：LI。'],
      ['institution', 'in-sti-tu-tion', 2, '制度', 'The crown is an old *institution*.', '王室係個古老嘅制度。', '-tion 前一截：TU。'],
      ['humanity', 'hu-man-i-ty', 1, '人類', 'She still has faith in *humanity*.', '佢對人類仍然有信心。', '-ity 前一截：MAN。'],
      ['ceremony', 'cer-e-mo-ny', 0, '儀式', 'The *ceremony* begins at noon.', '儀式中午開始。', '呢個例外，第一截最大聲：CER。'],
      ['tradition', 'tra-di-tion', 1, '傳統', 'We keep one *tradition*: soup.', '我哋保留一個傳統：湯。', '-tion 前一截：DI。']] }
  });

  /* ═════ 第 96 站 戰爭與和平 ═════ */
  S(96, {
    st: { n: '戰爭同和平', can: '睇得明戰爭新聞、紀念碑同老兵嘅故事；知邊個打邊個、點樣停火、啲人點樣重新開始', st: [100], art: 's96',
      more: ['由受傷，到成條街冇晒', '兩件大事，點樣合成一句', '軍隊嘅長字，有啲讀法好奇怪'] },
    tr: { n: '講一樣嘢，其實係講人', idea: '新聞好愛用一樣嘢代表一羣人：the White House（白宮）講嘢嘅，係總統嘅團隊，唔係嗰座屋。嘢唔會講嘢、唔會拒絕；見到佢做咗人先會做嘅嘢，就問：呢個係講邊個？',
      ex: ['The *White House* said no. An hour later, it said maybe.', '屋唔會講嘢。講嘢嘅係喺白宮工作嘅人：美國總統嘅團隊。', 'said no|it said maybe'],
      l: [
        { n: '地方代表人', s: [
          ['*The palace* has not answered our letters, but the king waved at us.', '王室冇覆我哋封信，但國王向我哋揮咗手。', ['王室同佢哋嘅職員', '一座屋', '花園'], 'has not answered our letters', '屋唔會覆信：係入面嘅人。'],
          ['*Hollywood* loves a sad ending, as long as the dog lives.', '電影界鍾意悲劇結局，只要嗰隻狗唔死就得。', ['美國電影界', '一條街', '一隻狗'], 'loves a sad ending', '會鍾意結局嘅，係拍電影嘅人。'],
          ['*The whole village* came to say goodbye, carrying soup.', '全村人都攞住湯嚟送行。', ['村入面所有人', '村入面嘅屋', '村長一個人'], 'came to say goodbye, carrying soup', '攞住湯嘅唔會係屋：係人。'],
          ['*Wall Street* went to bed worried last night.', '尋晚，金融界帶住憂慮瞓覺。', ['美國金融界', '一條有牆嘅街', '牀舖公司'], 'went to bed worried', '會擔心嘅係人：喺嗰條街做金融嘅人。'],
          ['*The kitchen* is angry: table nine sent the fish back twice.', '廚房嘅人好嬲：九號枱將條魚退咗兩次。', ['啲廚師', '爐具', '嗰條魚'], 'sent the fish back twice', '會嬲嘅係煮魚嘅人。'],
          ['*Table six* would like more bread, please.', '六號枱嘅客人想要多少少麵包。', ['六號枱嘅客人', '一張木桌', '六張桌'], 'would like more bread', '張枱唔食麵包：係坐喺嗰度嘅人。']] },
        { n: '嘢代表件事', s: [
          ['The two sides agreed to *lay down their arms* and talk.', '雙方同意放低武器，坐低傾。', ['放低武器', '放低手臂', '瞓低瞓覺'], 'agreed to|and talk', '呢度嘅 arms 係武器，唔係手臂：唔打，改為傾。'],
          ['The president promised there would be no *boots on the ground*, only planes.', '總統承諾唔會派地面部隊，只會派飛機。', ['地面上嘅士兵', '地下嘅鞋', '鞋舖'], 'only planes', '對靴着喺士兵腳上：派靴即係派人。'],
          ['She chose *the pen*, not the sword, and wrote forty books.', '佢選擇用筆，而唔係用劍，寫咗四十本書。', ['用文字', '一枝鋼筆', '監獄'], 'wrote forty books', '筆代表寫作，劍代表打仗。'],
          ['He gave his life to *the stage* and died in his costume.', '佢一生獻俾舞台，過身嗰陣仲着住戲服。', ['演戲呢行', '一個木台', '巴士站'], 'died in his costume', '着戲服嘅人：獻俾演戲。'],
          ['Do not worry about *the suits* upstairs. We know how the machines work.', '唔使管樓上嗰啲高層。機器點樣運作，我哋先清楚。', ['着西裝嘅高層', '衣櫃入面嘅西裝', '洗衣舖'], 'upstairs|We know how the machines work', '西裝代表着西裝嘅人：公司高層。'],
          ['He has *a mouth to feed* now, so he took a second job.', '佢而家有個細路要養，所以打多份工。', ['一個要養嘅人', '一間餐廳', '牙痛'], 'took a second job', '一個口代表一個要食飯嘅人。']] }] },
    tx: [
      { k: 'fcard', t: '前線明信片', from: 'ARMY POST', head: 'Field Postcard', cut: [3, 6, 7], by: 'Albert', on: '14 November', b: `
S Cross out|O the lines that are not true.|V Write|O nothing else.=劃走唔啱嘅句子。唔好寫任何其他嘢。
M If you add one word,|S this card|V will be *destroyed*.=多寫一個字，呢張卡就會俾人銷毀。

S I|V am|C quite well.=我好好。
S I|V am|A in hospital|- and|V am getting|C better.=我喺醫院，好緊返。
S I|V have received|O your letter.=我收到你嘅信。
S I|V have received|O your *parcel*.=我收到你嘅包裹。
S I|V have heard|O nothing from you|M for a long time.=我好耐冇你消息。
S I|V am coming|A home|M soon.=我好快會返屋企。
S A letter|V will follow|M when I have time.=有時間我會再寫信。

- Below, in a museum case:|S his mother|V kept|O this card|A in her Bible|M for forty years.=下面係博物館嘅說明：佢媽媽將呢張卡夾喺聖經入面，留咗四十年。
S She|V always said|N the most *important* line was the first one he left.=佢成日講，最重要嘅，係佢留低嘅第一句。`,
        w: [['destroyed', 4, ['銷毀', '寄出', '打開'], 'Write nothing else|If you add one word', '多寫一個字就唔可以寄：會俾人整爛。'], ['parcel', 28, ['包裹', '部分', '公園'], 'I have received your letter', '上一句係信，屋企人仲會寄乜嘢俾佢？'], ['important', 14, ['重要嘅', '入口嘅', '有趣嘅'], 'kept this card|the first one he left', '四十年都留住，佢最睇重邊一句？']],
        q: [['Albert 有冇受傷入院？', '冇，嗰句劃走咗', '有，好緊返', '睇唔出嚟', 3], ['點解唔可以自己寫字？', '張卡會俾人銷毀', '冇筆', '郵費會貴', 1], ['媽媽最重視邊一句？', '我好好', '我好快會返屋企', '我收到你嘅信', 10]] },
      { k: 'talk', t: '外公嘅獎牌', av: 'granny', pic: 'medal bowl', vo: 'mg', b: `
A>- Grandpa,|V were|S you|C a *soldier*?=外公，你當過兵㗎？
B>S I|V was|C a cook in the navy.=我喺海軍當廚師。
A>V Did|S you|V fight|- in any battles?=你打過仗嗎？
B>- Every day.|S Four hundred men, one oven, and no *salt*.=每日都打。四百個人、一個焗爐，仲要冇鹽。
A>- And|O what|V is|S this *medal* for?=咁呢個獎牌係為咗乜？
B>M One night|S a bomb|V hit|O the kitchen.|S The soup|V was|C ready.|- So|S I|V served|O it.=有一晚，炸彈擊中廚房。啲湯煲好喇，我咪照捧出去囉。
A>V Were|S you|C afraid?=你驚嗎？
B>- Of course.|S Everybody|V was.|- But|S they|V were|C hungry|- too.=梗係驚，人人都驚。但係佢哋都好餓。
A>S That|V is|C brave, Grandpa.=外公，你好勇敢。
B>- No.|S That|V is|C lunch.=唔係，嗰個只係晏晝飯。`,
        w: [['soldier', 9, ['軍人', '售貨員', '裁縫'], 'fight in any battles|in the navy', '喺海軍，又可能打過仗：軍人。'], ['salt', 5, ['鹽', '士兵', '沙拉'], 'one oven|a cook', '廚師講廚房爭啲乜：煮湯要用嘅。'], ['medal', 4, ['獎牌', '金屬', '藥'], 'That is brave', '做咗勇敢嘅事，會得到嘅嘢。']],
        q: [['外公喺軍隊做乜嘢？', '廚師', '打仗', '醫生', 1], ['佢點解得到獎牌？', '廚房俾人炸，都照捧湯出去', '打沉敵船', '做咗四百人嘅飯', 5], ['外公點樣講自己勇唔勇敢？', '嗰個只係晏晝飯', '佢最勇敢', '佢唔驚', 9]] },
      { k: 'news', t: '冇軍隊嘅國家', head: 'The Country That Threw Away Its Army', pic: 'hammerwall', b: `
M On the first of December 1948,|S the leader of Costa Rica|V picked up|O a big *hammer*.=1948 年 12 月 1 日，哥斯達黎加嘅領袖攞起一個大鎚。
S A crowd|V was watching.|S He|V hit|O the wall of an army building.=一大羣人望住。佢向一座軍營嘅牆鎚下去。
S A piece of the tower|V fell.|S The army|V was over.=塔樓跌咗一嚿磚落嚟，軍隊從此冇咗。

S It|V was|C a strange thing for a *winner* to do.=作為打贏嗰方，咁做好奇怪。
M Only months before,|S the country|V had been|A in a civil war,|- and|S his side|V had won.=幾個月之前，國家仲打緊內戰，贏嘅正正係佢嗰一方。
S Most leaders|V would have made|O the army|C bigger.=大多數領袖會將軍隊變得更大。
S He|V gave|O the building|- to the national *museum*.=佢將嗰座建築交俾國家博物館。

M The next year,|S the new law of the land|V said|O it|A in black and white:|- no army.=第二年，國家嘅新憲法白紙黑字寫明：唔設軍隊。
S Police|V guard|O the streets.|S The money|V could go|- to schools and doctors.=警察守護街道，錢就可以用喺學校同醫生身上。
S You|V can still see|O the old building|M today.|S There|V are|S holes from bullets|A in its walls,|- and butterflies|A in its garden.=今日你仲可以見到嗰座舊建築：牆上有子彈孔，花園入面有蝴蝶。`,
        w: [['hammer', 48, ['鎚', '漢堡', '帽'], 'hit the wall', '用嚟打牆嘅工具。'], ['winner', 9, ['勝利者', '冬天', '畫家'], 'his side had won', 'win 加 -er：贏嘅人。'], ['museum', 24, ['博物館', '音樂', '市場'], 'You can still see the old building today', '今日可以入去參觀嘅地方。']],
        q: [['佢點解打嗰幅牆？', '表示唔再要軍隊', '想建新嘅軍營', '牆就快倒', 2], ['點解話咁做好奇怪？', '佢啱啱打贏內戰', '佢輸咗', '軍隊好細', 4], ['嗰座建築而家係乜嘢？', '博物館', '學校', '醫院', 6]] },
      { k: 'plaq', t: '生還落嚟嘅樹', from: 'CITY OF HIROSHIMA', head: 'The Tree That Lived', pic: 'ginkgo', b: `
S This tree|V is|C a ginkgo.|S It|V stood|A here,|C about 1,100 metres from the centre,|M when the bomb fell.=呢個係一棵銀杏。炸彈落下時，佢就喺呢度，離中心大約 1,100 米。
# 1945|The temple is destroyed. The tree is not.=寺廟冇咗，棵樹冇事。
# 1994|The tree is saved from the plan for a new temple=新寺廟嘅計劃，決定保留呢棵樹
# 2011|Seeds begin to travel the world=種子開始送到世界各地

S People|V had said|N nothing would grow here again.=啲人話過，呢度唔會再生出任何嘢。
M Then|S green *buds*|V opened|A on black branches.=跟住，燒黑嘅樹枝生咗綠芽出嚟。
M When the new temple was planned,|S some|V wanted|N to cut the tree down.=設計新寺廟時，有人想將棵樹斬咗佢。
- Instead,|S the front stairs|V were *split*|A in two,|- and|S the tree|V stands|A between them.=結果，門前嘅樓梯分成兩邊，棵樹就企喺中間。
S About 160 trees that *survived* the bomb|V are still living|A in the city.=城入面大約仲有 160 棵捱過炸彈嘅樹。
S Their seeds|V now grow|A in more than forty countries.=佢哋嘅種子，而家生喺四十幾個國家。`,
        w: [['buds', 48, ['芽', '朋友', '蟲'], 'green|on black branches', '樹枝上生出綠色嘅嘢：芽。'], ['split', 6, ['分開', '吐', '閂上'], 'in two', '一條樓梯變成兩邊：分開。'], ['survived', 95, ['活過', '服務', '到達'], 'are still living', '炸彈之後仲在生嘅樹。']],
        q: [['炸彈落下後，寺廟點樣？', '冇咗', '冇事', '搬走咗', 1], ['新寺廟點樣保留呢棵樹？', '樓梯分成兩邊', '將棵樹搬走', '起喺另一條街', 7], ['今日仲有幾多棵咁樣嘅樹？', '大約 160 棵', '得一棵', '四十棵', 8]] },
      { k: 'feat', t: '過關：會搬炮彈嘅熊', from: 'HISTORY MATTERS', head: 'Private Wojtek', sub: 'He was a soldier in the Polish army. He was also a bear.', by: 'Hana Kowalska', pic: 'wojtek', pull: 'Old soldiers tell good stories.', b: `
M In 1942,|S a boy in the mountains of Iran|V sold|O a baby bear|- to a group of Polish soldiers.=1942 年，伊朗山區一個男仔將一隻細熊賣咗俾一班波蘭士兵。
S They|V had lost|O their homes.|S The bear|V had lost|O his mother.=啲士兵冇咗屋企，細熊冇咗媽媽。
S They|V fed|O him|O milk from a bottle|- and|V named|O him|C Wojtek.=佢哋用樽餵佢飲奶，同佢改名做 Wojtek。

S He|V slept|A in their *tent*.|S He|V loved|O wrestling, sweet things and warm showers.=佢瞓喺佢哋嘅帳篷入面，鍾意摔跤、甜嘢同沖熱水涼。
M When the army sailed for Italy,|S no animals|V were allowed|A on the ship.=軍隊搭船去意大利時，船上唔准帶動物。
- So|S they|V made|O him|C a *private*, with his own number.=於是佢哋封咗佢做二等兵，仲有自己嘅編號。

M In 1944|S they|V fought|- in a terrible battle for a mountain.=1944 年，佢哋為咗一座山，打咗一場慘烈嘅仗。
S Men|V carried|O heavy boxes of shells|A up to the guns.=士兵將一箱箱沉重嘅炮彈搬去大炮側邊。
S Wojtek|V watched,|- then|V held out|O his arms.=Wojtek 望住，跟住伸出雙手。
S He|V carried|O boxes|- too,|S the men|V said,|- and|V never dropped|O one.=啲士兵話，佢都嚟幫手搬箱，而且一箱都冇跌過。
M After that,|S a bear with a *shell*|V became|C the badge on their arms.=之後，一隻攞住炮彈嘅熊，成咗佢哋臂上嘅徽章。

S Parts of the story|V may have grown|M over the years.|S Old soldiers|V tell|O good stories.=故事有啲部分，可能年月越耐越講越大。老兵個個都識講古。
M After the war|S he|V lived|A in Edinburgh Zoo.=戰後，佢住喺愛丁堡動物園。
M Now and then|S a visitor|V called out|A in Polish.|S The old bear|V stood up|- and|V waved.=間中有遊客用波蘭話叫佢，隻老熊就會企起身揮手。`,
        w: [['tent', 48, ['帳篷', '十', '租客'], 'He slept in their', '士兵喺出面瞓喺邊度？'], ['private', 91, ['二等兵', '私人嘅', '海盜'], 'with his own number', '平時係「私人嘅」，但喺軍隊係最低一級嘅兵。'], ['shell', 96, ['炮彈', '貝殼', '蛋殼'], 'the badge|the guns', '平時係貝殼。喺大炮側邊，就係炮彈。']],
        q: [['點解俾隻熊當兵？', '船上唔准帶動物', '冇足夠嘅士兵', '佢好識打仗', 4], ['佢喺戰場上做咗乜嘢？', '搬炮彈箱', '咬敵人', '煮飯', 9], ['作者對個故事有乜保留？', '有啲部分可能誇大咗', '全部係假嘅', '隻熊冇去過意大利', 11]] }
    ],
    wd: [
      { n: '軍隊嘅人', w: ['military|C|軍事嘅；軍隊|He left military service in May.|佢五月退伍。', 'navy|A|海軍|My aunt was in the Royal Navy.|我姑媽當過皇家海軍。', 'colonel|C|上校|Good eyes are a requirement for a colonel.|眼力好係當上校嘅一定要條件。', 'veteran|C|退伍軍人；老手|She is a veteran of three wars.|佢係經歷過三場戰爭嘅老兵。', 'marine|C|海洋嘅；海軍陸戰隊|Marine life is coming back to the western coast.|海洋生物返緊嚟西岸。', 'fleet|O|艦隊；車隊|They own a fleet of taxis.|佢哋有一隊的士。', 'squad|S|細隊|The squad won the contest.|呢隊贏咗比賽。', 'prisoner|S|囚犯；俘虜|The prisoner learned to paint.|嗰名囚犯學識咗畫畫。'] },
      { n: '打仗嘅字', w: ['battle|O|戰役|They had a week to prepare for battle.|佢哋有一星期準備作戰。', 'combat|O|戰鬥|We combat rust with paint.|我哋用油漆對抗鐵鏽。', 'bomb|O|炸彈|They found a massive bomb in the garden.|佢哋喺花園發現一個巨型炸彈。', 'nuclear|C|核能嘅|The nuclear station is closed for maintenance.|核電站因維修關閉。', 'bullet|S|子彈|The bullet missed him.|粒子彈冇打中佢。', 'invasion|O|入侵|It was an invasion of ants.|呢次係螞蟻入侵。', 'destruction|O|破壞|The storm brought massive destruction.|暴風雨帶嚟巨大嘅破壞。', 'aircraft|S|飛機|Only domestic aircraft land here.|淨係本地航線嘅飛機先喺呢度降落。'] },
      { n: '國家大事', w: ['political|C|政治嘅|Environmental questions are political too.|環境問題都係政治問題。', 'democracy|S|民主|Democracy needs patience.|民主需要耐性。', 'revolution|O|革命|She was involved in the revolution.|佢參與過嗰場革命。', 'liberty|O|自由|He never forgot the importance of liberty.|佢從來冇唔記得自由嘅重要。', 'federal|C|聯邦嘅|It is federal legislation.|呢個係聯邦法例。', 'civil|C|公民嘅；民事嘅|They fought for civil rights.|佢哋爭取公民權利。', 'regime|A|政權|People suffered under the old regime.|舊政權之下，人民受苦。', 'affairs|O|事務|She looks after his financial affairs.|佢幫佢管錢。'] },
      { n: '走向和平', w: ['alliance|O|聯盟|The three cities formed a powerful alliance.|三個城市結成強大嘅聯盟。', 'resistance|S|抵抗|There was no resistance.|冇人抵抗。', 'resolution|O|決議；決心|A resolution without action is a wish.|冇行動嘅決心，只係願望。', 'unity|S|團結|A lack of unity lost them the game.|唔夠團結，令佢哋輸咗場波。', 'protection|O|保護|Wear a hat for protection throughout the day.|成日都要戴帽保護自己。', 'honour|O|榮幸；榮譽|It is an honour to meet you.|好榮幸認識你。', 'peaceful|C|和平嘅；平靜嘅|They want peaceful relations.|佢哋想要和平嘅關係。', 'defence|O|防衛|The wall was built for defence.|嗰道牆係為咗防衛而起。'] }
    ],
    gd: { t: '有幾嚴重', tip: ['睇新聞用緊邊個字', '新聞每日都要講件事有幾嚴重。damaged 係損壞，destroyed 係完全冇咗。睇清楚句子入面仲淨返乜嘢，就知係邊個字。'], s: [
      ['壞到咩程度', [['damaged', '損壞'], ['badly damaged', '嚴重損壞'], ['destroyed', '全毀']], 0, 'The bridge was *damaged*, but cars could still cross.', '條橋損壞咗，但車仲可以過。', '車仲過得到：未算嚴重。'],
      ['傷得有幾重', [['slightly hurt', '輕傷'], ['injured', '受傷'], ['killed', '死亡']], 1, 'Two men were *injured* and will stay in hospital for a week.', '兩名男子受傷，要留院一星期。', '要留院一星期：唔係輕傷，都冇死。'],
      ['有幾堅決', [['asked', '請求'], ['urged', '極力呼籲'], ['ordered', '下令']], 2, 'The army *ordered* everyone to leave. There was no choice.', '軍隊下令所有人離開，冇選擇。', '冇選擇：唔係請求，係命令。'],
      ['有幾多人', [['a few', '幾個'], ['dozens of', '幾十個'], ['thousands of', '幾千個']], 1, 'He brought *dozens of* letters home in one shoebox.', '佢用一個鞋盒，帶咗幾十封信返屋企。', '一個鞋盒裝得下：幾十封。幾千封就裝唔晒。'],
      ['有幾和平', [['tense', '氣氛緊張'], ['calm', '平靜'], ['peaceful', '和平安穩']], 0, 'The border was *tense*. Nobody fired, but nobody slept.', '邊境氣氛緊張：冇人開槍，亦冇人瞓得着。', '冇開槍，但人人瞓唔着：少少都唔安穩。'],
      ['打得有幾大', [['a clash', '細衝突'], ['a battle', '一場戰役'], ['a war', '一場戰爭']], 2, 'It was *a war*: six years, forty countries.', '嗰次係一場戰爭：六年，四十個國家。', '六年、四十個國家：最大嘅嗰個。']] },
    jn: { t: '合成一段歷史', tip: ['寫歷史嘅人，最鍾意長句', '歷史書會將幾件事塞入一句。拆開嚟，每句都好短。先搵主角，再睇邊個細字將兩件事扣喺一齊：after、where、in order to。'], s: [
      [['The war ended.', '戰爭完咗。'], ['The soldiers went home.', '士兵返咗屋企。'], [['*Once* the war had ended, the soldiers went home.', '戰爭一完咗，士兵就返咗屋企。'], ['The war ended *so that* the soldiers went to war.', '戰爭完咗，等士兵去打仗。'], ['The soldiers went home *before* the war ended.', '戰爭未完，士兵就返咗屋企。']], '一完就走：once 喺呢度係「一……就」。'],
      [['They signed a paper.', '佢哋簽咗一份文件。'], ['They wanted to stop the fighting.', '佢哋想停止打仗。'], [['They signed a paper *in order to* stop the fighting.', '為咗停止打仗，佢哋簽咗一份文件。'], ['They signed a paper *because* the fighting never stopped them.', '因為打仗從來冇阻止佢哋，佢哋簽咗文件。'], ['They stopped signing papers *and* went on fighting.', '佢哋唔再簽文件，繼續打仗。']], '講目的：in order to，為咗。'],
      [['This is the village.', '就係呢條村。'], ['My grandfather was born there.', '我爺爺喺嗰度出世。'], [['This is the village *where* my grandfather was born.', '呢個就係我爺爺出世嘅村。'], ['This is the village *that* my grandfather built.', '呢個就係我爺爺興建嘅村。'], ['My grandfather left the village *when* he was born.', '我爺爺一出世就離開咗村。']], '講地方：where。'],
      [['The town had no food.', '小鎮冇嘢食。'], ['Nobody gave up.', '冇人放棄。'], [['The town had no food, *and yet* nobody gave up.', '小鎮冇嘢食，但冇人放棄。'], ['Nobody gave up *because* the town had no food.', '因為小鎮冇嘢食，所以冇人放棄。'], ['The town had no food *until* everybody gave up.', '直到所有人都放棄，小鎮先有嘢食。']], '估唔到嘅：and yet，不過。'],
      [['Thousands lost their homes.', '幾千人失去家園。'], ['Some of them were children.', '當中有啲係細路。'], [['Thousands lost their homes, *including* children.', '幾千人失去家園，包括細路。'], ['Thousands of children lost *only* their homes.', '幾千個細路只係失去家園。'], ['Everyone *except* the children lost their homes.', '除咗細路，所有人都失去家園。']], '其中有啲：including，包括。'],
      [['The general spoke first.', '將軍講嘢先。'], ['The nurse was braver.', '護士更加勇敢。'], [['The general spoke first, *but* the nurse was braver.', '將軍講嘢先，但護士更加勇敢。'], ['The general, *braver* than the nurse, spoke first.', '勇敢過護士嘅將軍講嘢先。'], ['The nurse spoke first, *so* the general was braver.', '護士講嘢先，所以將軍更加勇敢。']], '兩個人對比：but。']] },
    hv: { t: '軍事新聞嘅長字', tip: ['聽新聞，先捉最大聲嗰截', '新聞報得好快，你唔會聽清每一截。但最大聲嗰截總會好清楚：de-MOC-ra-cy、rev-o-LU-tion。先認得呢截，再估成個字。'], s: [
      ['military', 'mil-i-tar-y', 0, '軍事嘅', 'It is a *military* secret.', '呢個係軍事祕密。', '第一截最大聲：MIL。'],
      ['democracy', 'de-moc-ra-cy', 1, '民主', 'They voted for *democracy*.', '佢哋投票支持民主。', '由尾數起第三截：MOC。'],
      ['revolution', 'rev-o-lu-tion', 2, '革命', 'A quiet *revolution* began.', '一場靜靜哋嘅革命開始咗。', '-tion 前一截：LU。'],
      ['political', 'po-lit-i-cal', 1, '政治嘅', 'He keeps his *political* views at home.', '佢嘅政治睇法只喺屋企講。', '-ical 前一截：LIT。politics 就喺 POL。'],
      ['colonel', 'colo-nel', 0, '上校', 'The *colonel* saluted the cook.', '上校向廚師敬禮。', '寫法好長，讀起嚟好似 KER-nel，前面大聲。'],
      ['alliance', 'al-li-ance', 1, '聯盟', 'The *alliance* lasted a century.', '聯盟維持咗一個世紀。', '跟 ally 嘅動詞一樣，中間最大聲：LI。']] }
  });
})(window.ENG_ROUTE);
