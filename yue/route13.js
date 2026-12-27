/* ENG Studio 第十三程教材「大家都在說」：第 73–78 站、估字第 73–78 招、閱讀 30 篇、字庫 24 組、字的搭檔 6 課、斷句 6 課、誰先誰後 6 課
   格式同 route.js 一樣（句型 77–82 喺 data.js）。人名、公司、地方都係虛構；真資料寫之前對過兩個來源（紅黃牌、金栗四三、楓糖漿大劫案、蒙羅麗莎失竊、冰島婦女休息日、比利時界石、漢斯島、伊勢神宮、維多利亞女王婚紗、十一個新娘一條裙）
   文件多咗六款：match 直播比分（teams 兩隊同分數、mins 每段幾點幾分）、probe 案件板（ph 相［樣, 名］、no 檔案號、stamp 印）、peti 聯署（num 而家幾多人、goal 目標）、
     pact 協議（sides 雙方、heads 每條標題、sig 簽名）、rite 參觀守則（heads 三段）、wed 喜帖（pair 兩個人、cells 日期地點）
   一站一個 S(站號, {…})：st、tr、tx、wd 同之前一樣；
     mt 字的搭檔 { t, tip, s [[主角字, 本來意思, '英文 ___ …', 中文, [[整塊, 中文]×3], 啱嗰塊係第幾, 解釋]×6] }；三塊都係真嘅英文，淨係要揀啱場合嗰塊
     br 斷句 { t, tip, s [['英文 | 分開 _ 唔可以分', '中文|逐塊', 解釋]×6] }；| 係啱嘅位，_ 係陷阱
     od 誰先誰後 { t, tip, s [['英文，{事件} 要三件', 中文, [三件事嘅中文，照原文次序], [真正先後：原文第幾件], 解釋]×6] }
   ⚠ 進度用編號儲存：可以改字，唔好掉轉次序；改咗英文要補錄音 */
(R => {
  R.mates = {}; R.breaks = {}; R.orders = {};
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.mates[n] = m.mt; R.breaks[n] = m.br; R.orders[n] = m.od; };

  /* ═════ 第 73 站 球場 ═════ */
  S(73, {
    st: { n: '球場', can: '睇得明體育新聞、直播同球隊通告：邊個贏咗、贏幾多、點樣贏。', st: [77], art: 's73',
      more: ['英文係一塊塊記嘅：睇場合，揀對成塊', '長句斷喺邊度？剪對位置就睇得明白', '句子先講嘅，唔一定先發生'] },
    tr: { n: '睇比數估動詞', idea: '體育新聞好少只寫 won，會換一個動詞，講出「點樣贏」：大勝、險勝、反敗為勝。唔使查字典，睇吓比數同時間就知。',
      ex: ['The home side was *hammered* 9–1.', 'hammer 係鎚子。九比一，俾人鎚咗九下：慘敗。', '9–1'],
      l: [
        { n: '點樣贏、點樣輸', s: [
          ['Harbour *thrashed* Rovers 7–0 on Saturday.', '星期六，Harbour 以七比零大勝 Rovers。', ['大勝', '打成平手', '邀請'], '7–0', '七比零，差好遠：大勝。'],
          ['They *edged* the final 3–2 in the last second.', '佢哋喺最後一秒，以三比二險勝。', ['險勝', '慘敗', '取消'], '3–2|in the last second', 'edge 係邊緣：只贏少少。'],
          ['Four goals behind, the girls *fought back* and won 5–4.', '落後四球，女仔反擊，最後贏五比四。', ['反擊', '返屋企', '放棄'], 'Four goals behind|won 5–4', '本來落後，最後贏咗：中間一定有反擊。'],
          ['The teams *tied* 1–1, so both of them got a cup.', '兩隊一比一打成平手，所以都攞到獎盃。', ['打成平手', '綁起嚟', '打交'], '1–1|both of them got a cup', '分數一樣，大家都有獎：平手。'],
          ['He *cruised* to the line, waving at his mother.', '佢輕鬆地跑到終點，仲向媽媽揮手。', ['輕鬆地跑', '拼命地爬', '跑錯咗路'], 'waving at his mother', '仲有空揮手：好輕鬆。cruise 本來係坐遊輪。'],
          ['The champion *crashed out* in round one and flew home.', '冠軍第一圈就出局，搭飛機返屋企咗。', ['好一早就出局', '撞車受傷', '攞咗大獎'], 'in round one|flew home', '第一圈就返屋企：出局。out 係離開。']] },
        { n: '身體同聲', s: [
          ['He *clutched* his knee and could not get up.', '佢緊緊攬住膝頭，企唔起身。', ['緊緊捉住', '輕輕拍打', '睇都唔睇'], 'his knee|could not get up', '膝頭好痛，手會點樣？緊緊捉住。'],
          ['She crossed the line and *fainted*; two doctors ran to her.', '佢衝線之後暈倒，兩個醫生跑過去。', ['暈倒咗', '大笑咗', '跳起舞嚟'], 'two doctors ran to her', '要醫生跑過去：佢暈咗。'],
          ['The whole stadium *erupted* when the ball hit the net.', '球一入網，全場爆出歡呼。', ['爆出歡呼', '瞓着咗', '熄咗燈'], 'when the ball hit the net', '火山爆發都叫 erupt：全場一齊大叫。'],
          ['The fans *jeered* at the referee and threw paper cups.', '球迷向球證飲倒采，仲掉紙杯。', ['飲倒采', '拍手叫好', '請食飯'], 'threw paper cups', '連紙杯都掉出去：好不滿。'],
          ['He was *panting* so hard that he could not speak.', '佢喘得好犀利，講唔出話嚟。', ['喘氣', '微笑', '打瞌瞓'], 'so hard|could not speak', '啱啱跑完，講唔出話：喘氣。'],
          ['The keeper *punched* the ball away with both hands.', '守門員用雙拳將球打走。', ['用拳頭打', '用口吹', '用腳踢'], 'with both hands', '用手，而且球飛走咗：用拳頭打。']] }] },
    tx: [
      { k: 'match', t: '市盃決賽直播', from: 'CITY SPORT LIVE', head: 'City Cup Final', teams: [['Harbour', 2], ['Rovers', 1]], mins: ["1'", "23'", 'HT', "67'", "90'", 'FT'], b: `
S The *referee*|V blows|O her whistle|- and|S we|V are off!=球證吹哨，比賽開始！
S Thirty thousand people|V are singing|M in the rain.=三萬人喺雨中唱歌。

- Goal!|S Rovers|V lead|M by one.=入球！Rovers 領先一球。
S That|V was|C by far the best goal of the season.=嗰個係全季最精彩嘅入球，冇其他比得上。

- Half-time.|S Harbour|V have had|O one shot,|- and|S it|V hit|O a pigeon.=半場。Harbour 只射過一次門，仲射中咗一隻白鴿。

S Harbour|V *bring on*|O Ada Lam,|D who is seventeen.=Harbour 換上十七歲嘅 Ada Lam。
M Two minutes later|S she|V scores.|- One each!=兩分鐘後佢入球。一比一！

S The Rovers goalkeeper|V *slips*|A in the mud,|- and|S the ball|V rolls|M slowly|A over the line.=Rovers 嘅守門員喺泥濘入面滑倒，球慢慢滾過咗線。

S Harbour|V win|M by a single goal.=Harbour 只贏一球。
S The pigeon|V is|C fine.=嗰隻白鴿冇事。`,
        w: [['referee', 26, ['球證', '守門員', '觀眾'], 'blows her whistle', '喺球場吹哨嘅人：球證。'], ['bring on', 25, ['換人上場', '帶返屋企', '趕出場'], 'Two minutes later she scores', '兩分鐘後佢就入球：啱啱先上場。'], ['slips', 54, ['滑倒', '瞓着', '大叫'], 'in the mud', '地下係泥濘，球就滾咗入去：佢滑倒。']],
        q: [['上半場 Harbour 踢得點樣？', '只射過一次門', '入咗兩球', '換咗守門員', 4], ['邊個替 Harbour 追成平手？', '十七歲嘅 Ada Lam', '守門員', '嗰隻白鴿', 6], ['最後一球係點樣入嘅？', '守門員滑倒，球滾過線', '一腳好大力嘅射門', '球證送嘅十二碼', 7]] },
      { k: 'talk', t: '唔好話俾我知比數！', av: 'boss', pic: 'phone ball', vo: 'mg', b: `
A>V Don't tell|I me|O the score!|S I|V recorded|O the match.=唔好話俾我知比數！我錄咗球賽。
B>S My lips|V are|C *sealed*.=我一個字都唔講。
A>S I|V 've been avoiding|O my phone|M all day.=我成日都唔敢睇電話。
B>- Good.|V Make sure|N you watch until the very end.=好。你一定要睇到最後。
A>- Why?|V Does|S something|V happen?=點解？最後有事發生？
B>- No!|S Some people|V *switch off*|M early,|- that's all.=唔係！只不過有啲人會早早熄電視。
A>- So|S it|V is|C *close*.=咁即係比數好接近。
B>S I|V said|O nothing.=我乜嘢都冇講。
A>S We|V win,|- don't we?=我哋贏咗，啱唔啱？
B>- Only|M by one.|- Oh no.=只贏一球。弊咗。`,
        w: [['sealed', 17, ['封住咗嘅', '受傷咗嘅', '搽咗紅色嘅'], 'I said nothing', 'seal 係將信封好。口封住咗，就唔會講出去。'], ['switch off', 25, ['閂電視', '轉去別台', '調大聲'], 'watch until the very end', '同「睇到最後」相反：早早熄咗。'], ['close', 8, ['好接近嘅', '閂咗門嘅', '好貴嘅'], 'Only by one', '唔係「閂」。只差一球：好接近。']],
        q: [['佢點解唔睇電話？', '驚知比數', '電話壞咗', '工作太忙', 0], ['朋友唔小心講咗乜嘢？', '贏幾多球', '邊個受咗傷', '球賽改咗時間', 9], ['由邊一句，佢估到比數接近？', '叫佢睇到最後', '話球證好差', '話冇人入球', 3]] },
      { k: 'news', t: '交通燈諗出嚟嘅卡', head: 'An Idea from a Traffic Light', pic: 'card light', b: `
M In 1966,|S a player|V was *sent off*|A at the World Cup|- but|V would not leave.=1966 年世界盃，一名球員俾趕出場，但唔肯走。
S He|V spoke|O Spanish|- and|S the referee|V spoke|O German.=佢話西班牙文，球證講德文。
S Nobody in the *stadium*|V was|C sure|N what was going on.=球場入面冇人清楚發生乜嘢事。

S Ken Aston,|D the man in charge of the referees,|V drove|A home,|M still thinking about it.=負責管理球證嘅 Ken Aston 揸車返屋企，仲諗緊呢件事。
A In front of him,|S a traffic light|V turned|C yellow, then red.=前面嘅交通燈轉黃，再轉紅。
S Yellow|V could mean|O "*take it easy*",|- and|S red|V could mean|O "you are off".=黃色可以係「冷靜啲」，紅色可以係「你要離場」。

S The cards|V were first used|A at the 1970 World Cup in Mexico.=呢兩張卡喺 1970 年墨西哥世界盃首次使用。
S Many languages, one pocket:|S everybody|V understood.=好多種語言，一個口袋：人人都明白。`,
        w: [['sent off', 25, ['俾趕出場', '俾寄出去', '受咗重傷'], 'would not leave|you are off', '佢唔肯走：即係有人叫佢離場。off 係離開。'], ['stadium', 26, ['球場', '醫院', '機場'], 'World Cup', '世界盃喺邊度踢？可以坐好多人嘅球場。'], ['take it easy', 17, ['冷靜啲', '攞走佢啦', '呢樣好容易'], 'Yellow could mean', '黃燈叫你慢落嚟：冷靜啲。']],
        q: [['嗰名球員點解唔行？', '聽唔明球證講乜嘢', '佢係隊長', '比賽已經完喇', 1], ['呢個主意由邊度嚟？', '交通燈嘅顏色', '一本字典', '球衣嘅顏色', 4], ['紅黃卡幾時開始用？', '1970 年', '1966 年', '1916 年', 6]] },
      { k: 'notice', t: '唔准跑嘅足球', from: 'RIVERSIDE SPORTS CENTRE', head: 'WALKING FOOTBALL', pic: 'ball shoe', b: `
S You|V loved|O football.|S Your knees|V did not.=你好鍾意足球，你個膝頭就唔鍾意。
V Come back|- and|V play|M at walking speed.=返嚟啦，用行路嘅速度踢。
- The rules:=規則：
V Do not run.|S *Jogging*|V counts as|O running.=唔可以跑。慢慢跑都當係跑。
S The ball|V must stay|A below waist height.=球唔可以高過腰。
S Anyone caught running|V *gives away*|O a free kick.=俾人發現跑緊嘅人，要送個自由球俾對方。
- No *tackling* from behind:|S we|V all have|O work|M on Monday.=唔准由後面搶球：星期一大家都要返工。
S The average age|V is|C sixty-four.|S Our best striker|V is|C eighty.=平均年齡六十四歲。我哋最好嘅前鋒八十歲。
V Join|O us|M every Thursday at ten.|S The first game|V is|C free,|- and|S the tea|V is|C hot.=逢星期四朝早十點，歡迎加入。第一場免費，仲有熱茶。`,
        w: [['Jogging', 26, ['慢跑', '射門', '休息'], 'counts as running', '當係跑，但係另一個字：慢慢跑。'], ['gives away', 25, ['白白送俾對方', '掉入垃圾桶', '收起嚟'], 'caught running|a free kick', '犯咗規，對手就得到自由球：係你送出去嘅。'], ['tackling', 26, ['搶球', '傾偈', '唱歌'], 'from behind', '由後面嚟、會令人受傷嘅動作：搶球。']],
        q: [['呢種足球最重要嘅規則係乜嘢？', '唔准跑', '唔准講嘢', '一定要戴頭盔', 3], ['點解唔准由後面搶球？', '星期一仲要返工', '球會破', '球證睇唔到', 6], ['第一次參加要俾幾多？', '唔使錢', '六十四元', '八十元', 8]] },
      { k: 'feat', t: '過關：跑咗五十四年嘅馬拉松', from: 'SPORT AND PEOPLE', head: 'The Longest Marathon', sub: 'He stopped for a drink in 1912 and finished in 1967', by: 'Leo Marsh', pic: 'kanak', pull: 'Along the way, I got married.', b: `
M In 1912,|S Shizo Kanakuri|V took|O eighteen days|N to reach Stockholm by ship and train.=1912 年，金栗四三先搭船、再搭火車，用咗十八日先到斯德哥爾摩。
S He|V was|C one of the first two athletes|D that Japan ever sent to the Olympics.=佢係日本第一次派去奧運嘅兩名選手之一。
M On the day of the marathon,|S it|V was|C terribly hot,|- and|S dozens of runners|V *dropped out*.=馬拉松嗰日非常好熱，幾十名跑手中途退出。

M After some sixteen miles,|S Kanakuri|V *stumbled*|A into a garden party|- and|V drank|O orange juice|M for an hour.=跑咗大約十六英里，金栗腳步唔穩咁行入一個花園派對，飲咗一個鐘橙汁。
- Then,|M too *ashamed* to tell anyone,|S he|V went|A home to Japan.=之後佢覺得瘀，冇話俾任何人，就返咗日本。
S Sweden|V put|O him|A on its list of missing people.=瑞典將佢放入失蹤人士名單。

M Half a century later,|S a reporter|V found|O him|A in Japan,|M teaching geography.=半個世紀之後，記者喺日本搵到佢，佢教緊地理。
M In March 1967,|M at seventy-five,|S he|V came back|- and|V crossed|O the finish line.=1967 年 3 月，七十五歲嘅佢返嚟衝過終點線。
S His time|V was|C 54 years, 8 months, 6 days and a few hours.=佢嘅時間係五十四年八個月零六日，再加幾個鐘。
O "It was a long trip,"|S he|V said.|M "Along the way,|S I|V got married,|V had|O six children and ten grandchildren."=「呢段路好長，」佢話，「途中我結咗婚，有咗六個細路同十個孫。」`,
        w: [['dropped out', 25, ['中途退出', '跌咗嘢', '跑喺最前'], 'terribly hot', '太熱喇，跑唔下去。out 係離開比賽。'], ['stumbled', 54, ['腳步唔穩咁行', '唱住歌走', '揸車'], 'After some sixteen miles', '大熱天跑咗十六英里，腳會點樣？'], ['ashamed', 23, ['覺得瘀嘅', '好興奮嘅', '好口渴嘅'], 'to tell anyone', '唔敢話俾任何人，自己返屋企：覺得瘀。']],
        q: [['1912 年佢點解冇跑完？', '行入派對飲橙汁', '走錯咗路', '跌斷咗腳', 3], ['瑞典人當時以為佢點樣咗？', '失蹤咗', '得咗冠軍', '唔想返屋企', 5], ['佢最後嗰句話好笑喺邊度？', '將五十四年當成一段路', '話橙汁唔好飲', '話自己跑得好快', 9]] }
    ],
    wd: [
      { n: '場上嘅人', w: ['referee|S|球證|The referee showed a red card.|球證出示紅牌。', 'spectator|S|觀眾|Every spectator stood up.|每個觀眾都企咗起身。', 'substitute|S|後備球員|The substitute scored twice.|後備球員入咗兩球。', 'goalkeeper|S|守門員|Our goalkeeper is very tall.|我哋嘅守門員好高。', 'teammate|S|隊友|She passed to a teammate.|佢將球傳俾隊友。', 'athlete|S|運動員|An athlete must sleep well.|運動員要瞓得好。', 'amateur|S|業餘嘅人|He is an amateur, not a pro.|佢係業餘嘅，唔係職業嘅。', 'underdog|S|唔被睇好嘅一方|Everyone loves an underdog.|人人都鍾意唔被睇好嗰個。'] },
      { n: '輸贏', w: ['trophy|O|獎盃|The trophy is on the shelf.|獎盃喺架上。', 'medal|O|獎牌|She won a silver medal.|佢贏咗一面銀牌。', 'league|O|聯賽|They are top of the league.|佢哋係聯賽榜首。', 'tournament|O|錦標賽|The tournament lasts a week.|錦標賽為期一星期。', 'semi-final|O|準決賽|We lost in the semi-final.|我哋喺準決賽輸咗。', 'podium|A|頒獎台|He cried on the podium.|佢喺頒獎台上喊咗。', 'victory|O|勝利|It was a famous victory.|嗰場係有名嘅勝仗。', 'half-time|M|半場|It was 0–0 at half-time.|半場時係零比零。'] },
      { n: '身體喺動', w: ['sprint|V|短跑；全速跑|She can sprint like the wind.|佢可以跑得好似風一樣快。', 'tackle|V|搶球|Do not tackle from behind.|唔好由後面搶球。', 'dribble|V|帶球；運球|He can dribble past anyone.|佢帶球過得咗任何人。', 'bounce|V|彈起|The ball will not bounce.|呢個球彈唔起嚟。', 'warm up|V|熱身|Always warm up before a game.|比賽前一定要熱身。', 'stretch|V|拉筋|Stretch your legs first.|先拉一拉腳。', 'cheer|V|歡呼；打氣|We cheer for both teams.|我哋為兩隊打氣。', 'sweat|V|流汗|I sweat even in winter.|我連冬天都會流汗。'] },
      { n: '球場同裝備', w: ['stadium|A|大球場|The stadium was full.|大球場坐滿咗人。', 'whistle|O|哨子|She blew the whistle.|佢吹響咗哨子。', 'racket|O|球拍|My racket is broken.|我嘅球拍壞咗。', 'scoreboard|O|記分牌|Look at the scoreboard!|睇吓記分牌！', 'stamina|O|耐力|Swimming builds stamina.|游水可以練耐力。', 'cramp|O|抽筋|I got cramp in my foot.|我嘅腳抽筋。', 'sprain|O|扭傷|It is only a sprain.|只係扭傷。', 'marathon|O|馬拉松|A marathon is 42 km long.|馬拉松長 42 公里。'] }
    ],
    mt: { t: '運動新聞嘅成塊字', tip: ['成塊記，唔好逐字拼', '三塊都係真嘅英文，不過場合唔同。睇清楚句子喺講乜嘢，再揀嗰一塊。win 會跟獎盃，都會跟人心。'], s: [
      ['win', '贏', 'Harbour ___ for the first time in forty years.', 'Harbour 四十年嚟第一次捧盃。', [['won the cup', '贏咗獎盃'], ['won her heart', '贏得佢嘅心'], ['won the argument', '辯贏咗']], 0, '講嘅係球隊，而且等咗四十年：獎盃。'],
      ['lose', '失去', 'She ___ on the ice and sat down hard.', '佢喺冰上失去平衡，重重坐喺地下。', [['lost her job', '失業咗'], ['lost her balance', '失去平衡'], ['lost her temper', '發咗脾氣']], 1, '冰好滑，結果坐喺地下：平衡冇咗。'],
      ['break', '打破', 'He ___ by two seconds.', '佢快咗兩秒，打破咗紀錄。', [['broke the law', '犯咗法'], ['broke his promise', '唔守諾言'], ['broke the record', '打破紀錄']], 2, 'by two seconds 講快咗幾多：係紀錄。'],
      ['take', '攞、做', 'The captain ___ and scored from eleven metres.', '隊長主射十二碼，射入咗。', [['took the penalty', '主射十二碼'], ['took a nap', '瞓咗一陣'], ['took a photo', '影咗張相']], 0, '後面有 scored：係射球。十二碼即係十一米。'],
      ['hold', '攞住、守住', 'Everyone ___ as the ball flew towards the net.', '球飛向網嗰陣，人人都屏住呼吸。', [['held a meeting', '開咗會'], ['held their breath', '屏住咗呼吸'], ['held the door', '扶住門']], 1, '最緊張嗰一刻，大家唔敢呼吸。'],
      ['keep', '保持', 'Two more laps! ___!', '仲有兩圈！唔好停！', [['Keep the change', '唔使找錢'], ['Keep a secret', '保守秘密'], ['Keep going', '繼續、唔好停']], 2, '仲有兩圈，朋友會大叫乜嘢？'] ] },
    br: { t: '看台上嘅長句', tip: ['先剪開，再睇意思', '細字同名詞係一家人：in his shoe 唔可以剪開。多數喺 who、that、with、by 前面剪。'], s: [
      ['The girl | who came _ last | got the loudest _ cheer.', '嗰個女仔|最後一個到嘅|得到全場最大嘅歡呼', 'who came last 話係「邊個女仔」，自成一塊。'],
      ['After _ the match, | the two captains | shook _ hands.', '比賽之後|兩位隊長|握手', 'After the match 係時間，自成一塊。'],
      ['He ran the last _ mile | with a stone | in his _ shoe.', '佢跑咗最後一英里|帶住一粒石|喺鞋入面', 'with、in 各自帶住後面嘅嘢。'],
      ['The team | nobody had _ heard of | beat the _ champions | by six goals.', '嗰隊球隊|冇人聽過嘅|打敗咗冠軍|贏六球', '主角後面夾住一塊介紹，之後先係動作 beat。'],
      ['Tickets for the _ final | sold _ out | in under _ four minutes.', '決賽嘅門票|賣光咗|喺四分鐘之內', 'sold out 兩個字係一個動作，唔可以剪開。'],
      ['What made him _ famous | was not the _ goal | but the dance | after it.', '令佢出名嘅|唔係嗰個入球|而係嗰段舞|入球之後嘅', 'not … but … 係一對，每一半自成一塊。'] ] },
    od: { t: '比賽前後', tip: ['先講嘅，未必先發生', '見到 before、after、by the time 就停一停：到底邊個先？had 加過去分詞，講嘅係更加早嘅事。'], s: [
      ['Before the team {had lunch}, they {watched a video} of the game they {had lost}.', '球隊食午飯之前，睇咗一段自己輸咗嗰場比賽嘅影片。', ['食午飯', '睇影片', '輸咗比賽'], [2, 1, 0], 'had lost 最早；before 後面嘅午飯，反而最後。'],
      ['By the time the ambulance {arrived}, he {had got up} and {scored}.', '救護車嚟到嗰陣，佢已經企起身，仲入咗球。', ['救護車嚟到', '企起身', '入球'], [1, 2, 0], 'By the time 講：車嚟到之前，後面兩件事已經做完。'],
      ['She {won} the race a year after she {broke her leg}, having {learned to walk} again.', '佢跌斷腳，重新學識行路，一年之後贏咗比賽。', ['贏咗比賽', '跌斷腳', '學識行路'], [1, 2, 0], 'after 後面嘅跌斷腳最早；having 講比賽之前嘅事。'],
      ['The goal was {cancelled}: the whistle {had gone} before he {kicked the ball}.', '入球取消咗：佢踢球之前，哨子已經響喇。', ['入球取消', '哨子響', '踢球'], [1, 2, 0], 'had gone 最早，之後先踢球，最後取消。'],
      ['He {cried} when they {gave him the medal}. He {had slept in his car} all week.', '佢哋俾佢獎牌嗰陣，佢喊咗。佢成個星期都瞓喺車上。', ['喊咗', '俾佢獎牌', '瞓喺車上'], [2, 1, 0], 'had slept 係之前成個星期；攞到獎牌先喊。'],
      ['She {tied her shoes}, {shook hands} with everyone and only then {asked the rules}.', '佢綁好鞋帶，同每個人握手，之後先問規則。', ['綁鞋帶', '握手', '問規則'], [0, 1, 2], '呢句老老實實照次序講。only then ＝到嗰陣先。'] ] }
  });

  /* ═════ 第 74 站 案件 ═════ */
  S(74, {
    st: { n: '案件', can: '睇得明罪案新聞、警方通告同法庭用字：邊個俾人捉、為咗乜嘢、判咗幾耐。', st: [78], art: 's74',
      more: ['commit、run、catch：睇場合，揀對成塊', '「警方搵緊嘅嗰個男人」：剪開嚟睇', '賊人先走定係警察先到？排好次序'] },
    tr: { n: '熟字着制服', idea: '案件新聞入面，好多字你一早就認識，不過着上咗制服：sentence 唔係句子，係判刑；cell 唔係電池，係囚室。見到隔籬有 court、police、prison，就換另一個意思。',
      ex: ['The judge will *hear* the case on Monday.', 'hear 平時係聽到。隔籬有 judge 同 case：審理案件。', 'judge|case'],
      l: [
        { n: '法庭入面', s: [
          ['The judge gave him a *sentence* of five years.', '法官判佢入獄五年。', ['刑期', '一句話', '禮物'], 'The judge|five years', '法官俾嘅，而且有五年：刑期。'],
          ['There are two beds and no window in his *cell*.', '佢嘅囚室有兩張牀，冇窗。', ['囚室', '手提電話', '細胞'], 'two beds and no window', '有牀冇窗嘅細房：囚室。'],
          ['She faces three *charges*, all of them for theft.', '佢面對三項控罪，全部係盜竊。', ['控罪', '收費', '充電'], 'for theft', '唔係收費：為咗盜竊而嚟嘅，係控罪。'],
          ['The *trial* lasted nine days, and forty witnesses spoke.', '審訊為期九日，有四十名證人講嘢。', ['審訊', '試用期', '練習賽'], 'forty witnesses spoke', '有證人講嘢嘅「試」：審訊。'],
          ['The jury needs *hard* evidence, not a feeling.', '陪審團要實在嘅證據，唔係一種感覺。', ['實在嘅', '好硬嘅', '好難嘅'], 'not a feeling', '同「感覺」相反：摸得到、實在嘅。'],
          ['He did *time* for fraud and came out last May.', '佢因為詐騙坐過監，舊年五月出獄。', ['坐監', '加班', '計時'], 'for fraud|came out', '為咗詐騙，之後「出嚟」：坐監。']] },
        { n: '街上嘅案件', s: [
          ['Somebody *lifted* my wallet on the tram.', '有人喺電車上偷咗我嘅銀包。', ['偷走咗', '舉高咗', '送返咗'], 'my wallet on the tram', '銀包唔會自己升起：俾人攞走咗。'],
          ['The police have a new *lead*: a red glove.', '警方有新線索：一隻紅手套。', ['線索', '領先', '主角'], 'a red glove', 'lead 帶你走向答案：線索。'],
          ['Never buy a *hot* phone: the police will take it back.', '千萬唔好買偷嚟嘅電話：警方會收返。', ['偷嚟嘅', '好燙嘅', '最新款嘅'], 'the police will take it back', '警察會攞走嘅「熱」電話：係賊贓。'],
          ['She did nothing. Somebody *framed* her.', '佢乜嘢都冇做，係有人陷害佢。', ['陷害咗', '拍咗照', '救咗'], 'She did nothing', '冇做過但俾怪：有人將佢放入「框」入面。'],
          ['Two men *held up* the bank with a toy gun.', '兩個男人用玩具槍打劫銀行。', ['打劫', '撐起', '參觀'], 'the bank with a toy gun', '攞住槍去銀行：叫人舉手，即係打劫。'],
          ['The guard was *in on* it: he had left the door open.', '護衞都有份：係佢故意唔鎖門。', ['有份參與', '瞓着咗', '唔知情'], 'he had left the door open', '門係佢開嘅：佢有份。']] }] },
    tx: [
      { k: 'probe', t: '芝士蛋糕失蹤案', from: 'OFFICE 4B', head: 'The Missing Cheesecake', no: 'CASE 17', ph: [['you', 'Ravi'], ['f2', 'June'], ['doc', 'Dr Ho']], stamp: 'SOLVED', b: `
S A whole cheesecake|V *vanished*|A from the office fridge|M between one and two o'clock.=下晝一點到兩點之間，成個芝士蛋糕喺公司雪櫃入面失蹤。

S Ravi|V has|O no *alibi*.=Ravi 冇不在場證明。
S He|V says|N he was alone in the kitchen, "thinking".=佢話佢一個人喺廚房「思考」。

S June|V had|O a *motive*.=June 有動機。
S The cake|V was|C for her birthday,|- but|S the card|V said|O "Jane".=蛋糕係為佢生日買嘅，但係卡上寫住「Jane」。

S Dr Ho|V was seen near the fridge|M with a large box.=有人見到何醫生攞住一個大盒，喺雪櫃附近。
S He|V says|N it was a printer.=佢話嗰個係部打印機。

S The cleaner|V had thrown|O it|A out.|S It|V was|C three weeks old.=係清潔工人將佢掉咗。佢已經放咗三個星期。
S Nobody|V will be charged.|S Everybody|V is|C grateful.=冇人會俾人告。人人都好感激。`,
        w: [['vanished', 23, ['唔見咗', '變壞咗', '買返嚟咗'], 'from the office fridge|had thrown', '本來喺雪櫃入面，後來冇咗：唔見咗。塊案情板搵緊佢去咗邊。'], ['alibi', 5, ['不在場證明', '自己嘅午餐', '律師朋友'], 'he was alone', '佢話自己一個人，冇人可以證明佢喺邊度。'], ['motive', 22, ['動機', '馬達', '生日卡'], 'the card said', '寫錯佢嘅名字：佢有理由嬲，即係有動機。']],
        q: [['June 點解會嬲？', '卡上寫錯名字', '蛋糕太細', '冇人請佢食', 4], ['有人見到何醫生點樣？', '攞住一個大盒', '喺食蛋糕', '喺執屋', 5], ['蛋糕去咗邊度？', '俾清潔工人掉咗', '俾 Ravi 食咗', '仲喺雪櫃入面', 7]] },
      { k: 'talk', t: '你有冇見到佢嘅樣？', av: 'guard', pic: 'cuffs shoe', vo: 'mf', b: `
A>M What time|V did|S you|V see|O the man?=你幾點見到嗰個男人？
B>- Nine o'clock.|S My favourite show|V had just started.=九點。我最鍾意嘅節目啱啱開始。
A>V Can|S you|V *describe*|O him?=你可以形容一下佢嗎？
B>- Tall, thin, and wonderful shoes.|- Brown *leather*,|D made by hand.=高、瘦、一對好靚嘅鞋。啡色皮，手工做嘅。
A>- And|O his face?=咁佢個樣呢？
B>S I|V didn't get|O a good look.|S The shoes|V were|C *distracting*.=我睇唔清楚。嗰對鞋太搶眼，令我分咗心。
A>V Did|S he|V say|O anything?=佢有冇講嘢？
B>- Yes.|S He|V asked|I me|N where the back door was.=有。佢問我後門喺邊度。
A>- And|S you|V told|I him?=你話咗俾佢知？
B>- Of course.|S He|V was|C so polite.=梗係。佢咁有禮貌。`,
        w: [['describe', 14, ['形容', '抄寫', '認識'], 'Tall, thin', '後面嘅回答話高、瘦：警察叫佢形容嗰個人。'], ['leather', 26, ['皮革', '木', '玻璃'], 'shoes', '鞋係用乜嘢做嘅？啡色嘅皮。'], ['distracting', 44, ['令人分心嘅', '好平嘅', '好污糟嘅'], "didn't get a good look", '只顧睇鞋，睇唔到樣：分咗心。']],
        q: [['佢最記得嗰個男人嘅乜嘢？', '佢嘅鞋', '佢嘅樣', '佢嘅聲', 3], ['嗰個男人問咗佢乜嘢？', '後門喺邊度', '而家幾點', '鞋喺邊度買', 7], ['佢點解話俾佢知？', '佢好有禮貌', '佢好驚', '佢係警察', 9]] },
      { k: 'news', t: '偷楓糖漿嘅賊', head: 'The Barrels Were Full of Water', pic: 'drop lens', b: `
S Canada|V keeps|O a huge *reserve* of maple syrup,|M in case of a bad year.=加拿大儲備咗大量楓糖漿，以防有年失收。
M In 2012,|S a man|V climbed|O a wall of barrels|N to count them,|- and|S one barrel|V nearly fell.=2012 年，一個男人爬上桶牆數桶，有一個桶差啲跌落嚟。
S A full one|V weighs|O 270 kilos.|S This one|V was|C empty.=裝滿嘅桶重 270 公斤。呢個係吉嘅。

S Many of the others|V were|C full of water.=其他好多桶裝嘅係水。
M For months,|S thieves|V had been taking|O the barrels|A away,|V *draining*|O them|- and|V bringing|O them|A back.=幾個月以嚟，賊人將桶運走，抽乾，再送返嚟。
M In all,|S nearly 3,000 tonnes of syrup|V had gone,|D worth about 18 million dollars.=總共唔見咗差唔多三千噸糖漿，值大約一千八百萬元。

S The leader of the group|V was found guilty|- and|V sentenced|M to eight years.=集團首腦罪名成立，判監八年。
S It|V was|C a *sticky* case|M from start to finish.=呢宗案件由頭到尾都好「黏手」。`,
        w: [['reserve', 23, ['儲備', '公園', '預約'], 'in case of a bad year', '為壞年頭而留起嘅：儲備。'], ['draining', 5, ['抽乾', '洗乾淨', '搽上顏色'], 'This one was empty', '桶送返嚟嗰陣係吉嘅：入面嘅嘢俾抽走。'], ['sticky', 8, ['好難處理嘅', '好好食嘅', '好快完結嘅'], 'maple syrup', '一語雙關：糖漿會黏手，案件都好棘手。']],
        q: [['佢點樣發現有問題？', '桶太輕，差啲跌落嚟', '聞到怪味', '有人告密', 1], ['賊人將乜嘢放入桶入面？', '水', '蜜糖', '石頭', 3], ['首腦俾判幾耐？', '八年', '三年', '十八年', 6]] },
      { k: 'letter', t: '偷單車嘅人寄嚟嘅信', from: 'Someone who is sorry', sub: 'With your bicycle', pic: 'heart stamp', b: `
- Dear owner of the blue bicycle,=藍色單車嘅主人：
M In 1994,|S I|V stole|O this|A from outside the library.=1994 年，我喺圖書館門外偷咗呢部單車。
S I|V was|C nineteen, *broke* and late for an exam.=我當時十九歲，身無分文，考試又快遲到。
S I|V meant|N to bring it back the same day.=我本來打算當日就還。

S I|V passed|O the exam.|S I|V became|C a judge.=我考試合格，後來做咗法官。
M Every time I *sentenced* a thief,|S I|V thought of|O your bicycle.=每次判一個賊坐監，我都諗起你嘅單車。
S I|V retired|M last month|- and|V had|O it|C *restored*:|O new wheels, new paint, a new bell.=上個月我退休咗，請人將佢修復：新輪、新漆、新鈴。

S I|V do not ask|N you to forgive me.=我唔求你原諒。
S I|V only wish|N I could see your face when you open the garage.=我只希望睇到你打開車房嗰一刻嘅樣。
- Guilty,=有罪嘅人 上`,
        w: [['broke', 8, ['冇錢嘅', '打破咗嘅', '受咗傷嘅'], 'I stole this', '唔係「打破」。形容人 broke：口袋空空，所以先偷。'], ['sentenced', 74, ['判刑', '造句', '拍照'], 'a judge|a thief', '法官對賊做嘅事：判刑。'], ['restored', 45, ['修復好嘅', '賣咗嘅', '收起嚟嘅'], 'new wheels, new paint', '全部換新：返到以前嘅樣。']],
        q: [['佢當年點解偷單車？', '冇錢，考試又遲到', '想賣咗佢', '同朋友打賭', 2], ['佢後來做咗乜嘢工作？', '法官', '單車維修員', '圖書館職員', 4], ['單車而家點樣？', '整好咗，好似新嘅一樣', '已經掉喇', '仲喺圖書館', 6]] },
      { k: 'feat', t: '過關：牆上嘅空位', from: 'ART AND CRIME', head: 'The Empty Space on the Wall', sub: 'How a thief made a painting famous', by: 'Nadia Frost', pic: 'monawall', pull: 'People queued to look at nothing.', b: `
M On a Monday morning in August 1911,|S a man in a white coat|V walked|A out of the Louvre.=1911 年 8 月一個星期一朝早，一個着白袍嘅男人走出羅浮宮。
S He|V had|O something flat|A under his clothes.=佢嘅衫下面，有一樣扁平嘅嘢。
S The museum|V was|C closed|M that day,|- and|S nobody|V noticed|M until Tuesday|N that the Mona Lisa was gone.=博物館嗰日休館，到星期二先有人發現《蒙羅麗莎》唔見咗。

M For weeks,|S people|V *queued*|N to look at the empty space on the wall.=幾個星期以嚟，啲人排隊去睇牆上嘅空位。
S The police|V even spoke to|O Vincenzo Peruggia,|D who had once worked there,|- and|V let|O him|V go.=警察連曾經喺嗰度工作嘅 Vincenzo Peruggia 都問過，但俾佢走咗。
M For two years|S the painting|V stayed|A in a *trunk* in his small room.=兩年嚟，嗰幅畫就放喺佢細房嘅大木箱入面。

M Then|S he|V tried to sell|O it|A in Florence,|- and|S the dealer|V called|O the police.=後來佢想喺佛羅倫斯將佢賣咗，畫商報咗警。
S Peruggia|V said|N he only wanted to take her home to Italy.=Peruggia 講，佢只係想帶佢返意大利嘅屋企。
S He|V *served*|O about seven months.=佢坐咗大約七個月監。
M Before the theft,|S she|V was|C a great painting.|M After it,|S she|V was|C the most famous one on earth.=失竊之前，佢係一幅偉大嘅畫。失竊之後，佢係世上最有名嘅畫。`,
        w: [['queued', 5, ['排隊', '嗌交', '俾錢'], 'People|to look at', '好多人都想睇：一個跟一個咁等。'], ['trunk', 8, ['大木箱', '大象嘅鼻', '樹幹'], 'in his small room', '房入面放得下一幅畫嘅：大木箱。'], ['served', 74, ['坐咗（牢）', '端上咗（菜）', '招呼咗（客人）'], 'called the police|about seven months', '俾警察捉咗，七個月：坐監。serve 着上咗制服。']],
        q: [['點解星期二先有人發現？', '星期一休館', '守衞瞓着咗', '大家以為係演習', 2], ['畫唔見咗，啲人去睇乜嘢？', '牆上嘅空位', '畫嘅複製品', '嗰個賊', 3], ['佢話自己點解偷畫？', '想帶佢返意大利', '想掛喺自己屋企', '有人俾佢錢', 7]] }
    ],
    wd: [
      { n: '罪名', w: ['burglary|O|入屋盜竊|There was a burglary last night.|尋晚有人入屋盜竊。', 'robbery|O|搶劫|The robbery took one minute.|搶劫只用咗一分鐘。', 'murder|O|謀殺|It is a murder story.|呢個係一個謀殺故事。', 'blackmail|O|勒索|Blackmail is a serious crime.|勒索係嚴重罪行。', 'shoplifting|O|高買；舖頭偷竊|He was caught shoplifting.|佢喺舖頭偷嘢嗰陣俾人捉。', 'smuggling|O|走私|They stopped the smuggling.|佢哋制止咗走私。', 'forgery|O|偽造；假貨|The painting is a forgery.|嗰幅畫係假嘅。', 'pickpocket|S|扒手|A pickpocket took my phone.|扒手偷咗我嘅電話。'] },
      { n: '查案', w: ['alibi|O|不在場證明|Do you have an alibi?|你有冇不在場證明？', 'motive|O|動機|Money was the motive.|動機係錢。', 'footage|O|影片片段|The footage shows a red van.|片段拍到一架紅色貨車。', 'crime scene|A|罪案現場|Nobody may enter the crime scene.|任何人唔可以入去罪案現場。', 'handcuffs|O|手銬|They put handcuffs on him.|佢哋替佢戴上手銬。', 'informant|S|線人|The informant wore a hat.|線人戴住帽。', 'accomplice|S|同謀|She was his accomplice.|佢係佢嘅同謀。', 'tip-off|O|告密；線報|The police got a tip-off.|警方收到線報。'] },
      { n: '上法庭', w: ['sentence|O|刑期；判刑|The sentence was two years.|刑期係兩年。', 'plead|V|認（罪）；懇求|How do you plead?|你認唔認罪？', 'appeal|V|上訴|He will appeal next month.|佢下個月會上訴。', 'parole|O|假釋|She is out on parole.|佢得到假釋。', 'probation|O|感化令|He got a year of probation.|佢要守一年感化令。', 'acquit|V|判無罪|The jury may acquit him.|陪審團可能判佢無罪。', 'testify|V|作證|She will testify on Monday.|佢星期一會作證。', 'lawsuit|O|官司|The lawsuit cost a fortune.|嗰場官司用咗一大筆錢。'] },
      { n: '賊嘅動作同樣子', w: ['sneak|V|偷偷走|Do not sneak out at night.|夜晚唔好偷偷走出去。', 'flee|V|逃走|They tried to flee by boat.|佢哋想搭船逃走。', 'snatch|V|搶走|Gulls snatch food here.|呢度嘅海鷗會搶食物。', 'deceive|V|呃|Do not let him deceive you.|唔好俾佢呃你。', 'ruthless|C|無情嘅|She is a ruthless boss.|佢係個無情嘅老細。', 'cunning|C|狡猾嘅|The fox is cunning.|狐狸好狡猾。', 'armed|C|有武器嘅|The man was not armed.|嗰個男人冇武器。', 'masked|C|戴住面罩嘅|A masked man ran past me.|一個蒙面男人跑過我身邊。'] }
    ],
    mt: { t: '警察常用嘅成塊字', tip: ['睇場合，揀一塊', 'run 可以係逃走，都可以係開舖、放沖涼水。後面跟乜嘢字，就變成乜嘢意思。成塊一齊記，最唔會用錯。'], s: [
      ['commit', '做（壞事）、投入', 'He ___ and went to prison for it.', '佢犯咗罪，為此坐咗監。', [['committed a crime', '犯咗罪'], ['committed it to memory', '將佢背熟咗'], ['committed to the plan', '應承做到底']], 0, '為此坐監：一定係犯咗罪。'],
      ['run', '跑、令佢運作', 'The thief ___ when he heard the dog.', '賊人聽到狗叫，就逃走咗。', [['ran a small shop', '開咗一間細舖'], ['ran away', '逃走咗'], ['ran a hot bath', '放咗一缸熱水']], 1, '聽到狗叫，賊會做乜嘢？'],
      ['catch', '捉住、趕上', 'The boss ___, with his hand in the safe.', '老細當場捉到佢，佢嘅手仲喺保險箱入面。', [['caught a cold', '住涼咗'], ['caught the bus', '趕上咗巴士'], ['caught him red-handed', '當場捉到佢']], 2, '手仲喺保險箱入面：做緊就俾人捉。'],
      ['give', '俾', 'After three days in the woods, he ___.', '喺樹林匿咗三日，佢自首咗。', [['gave himself up', '自首咗'], ['gave a speech', '演講咗'], ['gave her a lift', '載咗佢一程']], 0, '匿咗三日，最後將自己交出去。'],
      ['raise', '提高、引起', 'The open safe ___ about the night guard.', '打開咗嘅保險箱，令人懷疑夜更護衞。', [['raised three children', '養大三個細路'], ['raised some questions', '引起一啲疑問'], ['raised a lot of money', '籌到好多錢']], 1, 'about the guard：人人都問緊佢嘅事。'],
      ['tell', '話俾、分辨', 'In court, you must ___ and nothing else.', '喺法庭上，你只可以講真話。', [['tell the time', '睇時間'], ['tell a joke', '講笑話'], ['tell the truth', '講真話']], 2, '喺法庭，只可以講一樣嘢：真話。'] ] },
    br: { t: '案件新聞嘅長句', tip: ['主角後面，夾住一大塊', '英文會將「警方搵緊嘅」夾喺主角後面。先將嗰塊剪出嚟，骨架就清楚咗。'], s: [
      ['The man | the police _ are looking for | was last _ seen | near the harbour.', '嗰個男人|警方搵緊嘅|最後俾人見到|喺港口附近', '第二塊夾喺中間，話係邊個男人。'],
      ['Nothing was _ taken | except a box _ of pens | and the boss\'s _ chair.', '乜嘢都冇俾人攞走|除咗一盒筆|同老細嘅櫈', 'a box of pens 係一樣嘢，唔可以剪開。'],
      ['Whoever broke _ in | knew exactly | where the key _ was.', '闖入嚟嘅嗰個人|好清楚知|鎖匙喺邊度', 'Whoever broke in 成塊係主角。'],
      ['The jury | took less _ than an hour | to find him _ guilty.', '陪審團|用咗不足一個鐘|就判佢有罪', 'less than an hour 係「不足一個鐘」。'],
      ['Asked why he _ did it, | he said | he had been _ bored.', '俾人問到點解咁做|佢話|佢當時好悶', '開頭嗰塊係背景，逗號就係剪刀。'],
      ['The painting | stolen from _ the church | turned _ up | under a bed.', '嗰幅畫|由教堂偷走嘅|再次出現|喺一張牀下面', '第二塊話係邊一幅；動作係 turned up。'] ] },
    od: { t: '嗰日夜晚發生嘅事', tip: ['案件最重要嘅，就係先後', '新聞鍾意先講結果，再回頭講原因。見到 had、having、after，就將嗰件事放到前面。'], s: [
      ['The police {arrived} an hour after the thief {had left}. He {had made himself a sandwich} first.', '賊人走咗一個鐘，警察先到。佢走之前仲做咗一份三文治。', ['警察嚟到', '賊人離開', '做三文治'], [2, 1, 0], 'first 講做三文治最早，之後離開，警察最遲。'],
      ['The window she {had locked} that morning was open when she {came home}, so she {called the police}.', '佢朝早鎖好嘅窗，返屋企嗰陣開住咗，所以佢報咗警。', ['鎖好窗', '返到屋企', '報警'], [0, 1, 2], '今次照次序講：had locked 係朝早嘅事，so 講結果。'],
      ['Having {taken the money} in 2019, he {was sentenced} in May, a month after he {pleaded guilty}.', '佢 2019 年攞走咗錢，認罪一個月之後，五月俾人判刑。', ['攞走錢', '俾判刑', '認罪'], [0, 2, 1], 'a month after：認罪喺前，判刑喺後。'],
      ['After {hiding the money}, he {fell asleep} in the car he {had stolen}.', '佢收埋好啲錢之後，喺偷嚟嘅車入面瞓着咗。', ['收埋好錢', '瞓着', '偷咗車'], [2, 0, 1], 'had stolen 最早：先偷車，再收埋錢，最後瞓着。'],
      ['Before the court {cleared} him, he {had spent two years in prison}. He {forgave them all}.', '法庭還佢清白之前，佢已經坐咗兩年監。佢原諒咗所有人。', ['仲佢清白', '坐咗兩年監', '原諒咗佢哋'], [1, 0, 2], 'Before 後面嘅事比較遲；原諒係最後。'],
      ['She {remembered} the man only when she {saw the photo}: he {had smiled} at her in the lift.', '佢見到照片先記起嗰個男人：佢喺𨋢入面向佢笑過。', ['記起佢', '見到照片', '佢向佢笑'], [2, 1, 0], 'only when：見到照片，先記起更加早嘅嗰一笑。'] ] }
  });

  /* ═════ 第 75 站 權利 ═════ */
  S(75, {
    st: { n: '權利', can: '睇得明請願書、標語同演講：邊個想要乜嘢、點解、想你點樣幫手。', st: [79], art: 's75',
      more: ['make a difference、make an effort：成塊記先用得對', '演講嘅長句，跟住呼吸嘅位置剪開', '先罷工定係先改法例？排好次序'] },
    tr: { n: '一對對嘅字', idea: '英文鍾意將兩個字綁成一對：loud and clear、sick and tired。多數兩個意思差唔多，認識一個就夠；都有一正一反嘅，合起嚟就係「全部」。',
      ex: ['We want our children home *safe and sound*.', '你認識 safe（安全）。sound 喺呢度差唔多意思：平平安安。', 'children home'],
      l: [
        { n: '兩個差唔多', s: [
          ['We are *sick and tired* of waiting nine months for a door.', '為咗一道門等九個月，我哋受夠喇。', ['受夠喇', '生咗病', '瞓得好'], 'waiting nine months for a door', 'tired 係攰。等到又病又攰：受夠喇。'],
          ['Say it *loud and clear*, so the back row can hear.', '大聲、清楚地講出嚟，俾最後一排都聽到。', ['又大聲又清楚', '細細聲而快', '先寫低嚟'], 'so the back row can hear', '要最後一排聽到：大聲又清楚。'],
          ['People came from *far and wide*, some by plane.', '啲人由四面八方嚟，有啲仲搭飛機。', ['四面八方', '隔籬屋', '同一個家庭'], 'some by plane', 'far 係遠。連搭飛機嘅都有：四面八方。'],
          ['*First and foremost*, we want clean water. The rest can wait.', '最重要嘅，係要乾淨嘅水。其他可以等。', ['首先、最重要嘅係', '最後一件事係', '順帶一提'], 'The rest can wait', 'first 係第一。其他可以等，呢件最重要。'],
          ['*Each and every* one of you made this happen, even the baby.', '係你哋每一個人令呢件事成真，連寶寶都有份。', ['每一個都', '一個都唔', '得幾個'], 'even the baby', 'each 同 every 都係「每」：一個唔漏。'],
          ['All she wants is some *peace and quiet* after the drums.', '聽完打鼓，佢只想要少少清靜。', ['靜', '熱鬧', '意見'], 'after the drums', 'quiet 係靜。打鼓太嘈，想要嘅係靜。']] },
        { n: '一正一反', s: [
          ['Every movement has its *ups and downs*; last year was a down.', '每個運動都有高低起伏，舊年係低潮。', ['高低起伏', '樓梯', '規則同條款'], 'last year was a down', 'up 係上，down 係下：有時好，有時壞。'],
          ['A good deal needs *give and take* from both sides.', '好嘅協議，要雙方互相讓步。', ['互相讓步', '收禮物', '計算利息'], 'from both sides', '有俾，都有攞，而且兩邊都要：互相讓步。'],
          ['List the *pros and cons* before you vote yes or no.', '投贊成或者反對之前，先列出好處同壞處。', ['好處同壞處', '專家同學生', '日期同地點'], 'before you vote yes or no', '想投邊一邊，就要睇兩邊：好處同壞處。'],
          ['*Sooner or later* they will have to answer us.', '佢哋遲早要答我哋。', ['遲早', '由唔', '頭先'], 'will have to answer', '早啲，或者遲少少，總之會：遲早。'],
          ['We meet every Friday, *rain or shine*. Bring a hat.', '我哋每逢星期五集合，風雨唔改。請帶帽。', ['風雨唔改', '只限晴天', '喺室內'], 'every Friday|Bring a hat', '落雨都好，出太陽都好，都嚟。'],
          ['She stood by him *through thick and thin*, for fifty years.', '五十年嚟，無論順境逆境，佢都企喺佢身邊。', ['無論順境逆境', '忽肥忽瘦', '只喺週末'], 'stood by him|for fifty years', '厚都好，薄都好，都喺：無論好壞。']] }] },
    tx: [
      { k: 'peti', t: '救救最後一班巴士', from: 'Speak Up, Westbay!', head: 'Save the Last Bus', pic: 'bus moon', num: 1204, goal: 2000, b: `
- To: Westbay City Council=致：Westbay 市議會
S The council|V plans|N to *scrap* the N7,|D the last bus of the night.=市議會打算取消 N7，嗰個係每晚最後一班巴士。
S It|V carries|O only eleven people,|- they say.=佢哋話，車上得十一個人。

S We|V are|C those eleven people.=我哋就係嗰十一個人。
S Two of us|V are|C nurses.|S One|V bakes|O your morning bread.=我哋有兩個係護士，有一個焗你每日朝早嘅麵包。
S Without the N7,|S we|V walk|O nine kilometres|A home|M in the dark.=冇 N7，我哋要喺黑暗中行九公里返屋企。

S We|V *urge*|O the council|N to keep the bus running.=我哋懇請議會繼續開呢班車。
V Sign|M below|- if|S you|V have ever eaten|O bread.=如果你食過麵包，請喺下面簽名。
M With 796 more *signatures*,|S they|V have to discuss|O it.=再多 796 個簽名，佢哋就一定要討論。`,
        w: [['scrap', 11, ['取消', '清洗', '加開'], 'Without the N7', '下面講冇咗 N7 會點樣：有人想唔要佢。scrap 本來係廢料。'], ['urge', 10, ['懇請', '禁止', '感謝'], 'to keep the bus running', '請願書想議會做一件事：好用力地請求。'], ['signatures', 14, ['簽名', '座位', '車票'], 'Sign below', '由 sign（簽）變成一樣嘢：簽名。']],
        q: [['議會點解想取消 N7？', '搭客太少', '司機唔夠', '車太舊', 2], ['「你食過麵包」同巴士有乜嘢關係？', '麵包師坐呢班車', '車上有麵包賣', '巴士站喺麵包舖', 4], ['仲差幾多個簽名？', '796', '1,204', '2,000', 8]] },
      { k: 'talk', t: '寫錯字嘅標語', av: 'f1', pic: 'banner pen', vo: 'fm', b: `
A>- Look!|V Is|C it|C good?=睇！好唔好睇？
B>S It|V says|O "Save Our Libary".=上面寫住「Save Our Libary」。
A>- Yes.|- And?=對呀。點樣？
B>S There|V is|O an R *missing*.|O L, I, B, R, A, R, Y.=漏咗一個 R。L、I、B、R、A、R、Y。
A>- Oh no.|S I|V *spent*|O four hours|M on this!=弊咗。我用咗四個鐘！
B>V Don't|V touch|O it.|S It|V is|C perfect.=唔好動佢。咁樣最好。
A>- How?|S Everyone|V will laugh at|O us.=點會？人人都會笑我哋。
B>V Turn|O it|A over.|V Write|O this|A on the back:=反過嚟，喺背面寫：
B>S "This|V is|C *what happens*|N when you close one."="「閂咗一間，就會變成咁樣。」`,
        w: [['missing', 5, ['唔見咗、漏咗', '太大咗', '寫得美'], 'L, I, B, R, A, R, Y', '佢逐個字母讀，講少咗一個 R：漏咗。'], ['spent', 63, ['用咗', '賺咗', '瞓咗'], 'four hours', '後面係時間：用咗四個鐘。時間當錢用。'], ['what happens', 7, ['會變成咁樣', '喺邊度發生', '邊個做嘅'], 'when you close one', '閂咗圖書館嘅結果：人人都會寫錯字。']],
        q: [['標語有乜嘢問題？', '漏咗一個字母', '顏色太淡', '寫咗人哋嘅名字', 3], ['佢用咗幾耐寫？', '四個鐘', '四天', '一晚', 4], ['點解講錯字「最好」？', '正好證明要有圖書館', '人人都會鍾意', '唔使再買紙', 8]] },
      { k: 'news', t: '十二厘米', head: 'The Step That Stopped a Town', pic: 'stairs mail', b: `
S The post office in Marlow Bay|V has|O one step.|S It|V is|C 12 centimetres high.=Marlow Bay 嘅郵局有一級台階，高十二厘米。
S Greta Olsen,|D 71,|V uses|O a wheelchair.|M For six years|S she|V had posted|O her letters|M through a neighbour.=七十一歲嘅 Greta Olsen 坐輪椅。六年嚟，佢都要請鄰居替佢寄信。

M One Friday|S she|V *parked*|A in front of the step|M with a sign:|S "I|V am|C only here for a stamp."=一個星期五，佢停喺台階前，舉起牌：「我只係嚟買一張郵票。」
M The next Friday,|S a man with a *pram*|V joined|O her.|- Then|S two more wheelchairs,|- then|S a school class.=下個星期五，一個推BB車嘅男人加入咗；再嚟咗兩部輪椅，跟住係成班學生。
M By the ninth Friday,|S there|V was|O a brass band.=到第九個星期五，連銅管樂隊都嚟咗。

S The town|V built|O a *ramp*|M in one morning.=鎮政府用一個朝早建咗一條斜道。
S Ms Olsen|V rolled|A up,|V bought|O one stamp|- and|V sent|O the mayor|O a card.=Olsen 女士沿斜道上去，買咗一張郵票，寄咗一張卡俾鎮長。
S It|V said:|- "Next, the library."=上面寫住：「下一個，圖書館。」`,
        w: [['pram', 32, ['BB車', '單車', '結他'], 'a man with a', '都係有輪、上唔到台階嘅嘢，由大人推住。'], ['parked', 8, ['停喺', '種花喺', '跑過'], 'in front of the step', '輪椅好似車一樣停喺嗰度，唔肯走。'], ['ramp', 32, ['斜道', '大門', '電燈'], 'Ms Olsen rolled up', '輪椅可以滾上去嘅嘢：斜道。']],
        q: [['Greta 以前點樣寄信？', '請鄰居幫手', '打電話叫人嚟', '自己行上台階', 1], ['後來越嚟越多人點樣？', '每個星期五嚟陪佢', '去咗其他郵局', '寫信罵佢', 3], ['佢俾鎮長嘅卡係乜嘢意思？', '圖書館都要改', '多謝，唔使再改', '想做圖書館員', 7]] },
      { k: 'speech', t: '清潔工人嘅演講', from: 'EQUAL PAY DAY', head: 'When We Stop', pic: 'mic broom', b: `
- Good afternoon.|S My name|V is|C Rosa,|- and|S I|V clean|O this building.=大家好。我叫 Rosa，係清潔呢座大樓嘅。
S Most of you|V have never seen|O me.|S I|V start|M at four in the morning.=你哋大部分人冇見過我。我清早四點開工。
S You|V *notice*|O our work|M only when it stops.=我哋停手嗰陣，你哋先留意到我哋嘅工作。

M Last year|S I|V found out|N that the man who cleans the other tower earns two dollars more *an hour*.=舊年我發現，清潔另一座大樓嘅男人，每個鐘比我多兩元。
- Same floors.|- Same mop.|- Different *wage*.=同樣嘅地板，同樣嘅地拖，唔同嘅工資。
S I|V asked|O why.|S They|V said:|S "Nobody|V has ever asked."=我問點解。佢哋話：「從來冇人問過。」

- So|M today|S I|V am asking,|M with four hundred people behind me.=所以今日我嚟問，後面仲有四百個人。
S We|V demand|N that everyone be paid the same for the same floor.=我哋要求：同一塊地板，同一份人工。
S I|V will be back|M at four tomorrow.|S The question|V will still be|C here.=聽日四點我會再嚟。呢條問題仲會喺呢度。`,
        w: [['notice', 6, ['留意到', '唔記得咗', '俾錢買'], 'You have never seen me|only when it stops', '平時睇唔到，停咗先見到：留意到。'], ['an hour', 50, ['每一個鐘', '一個鐘後', '一個鐘前'], 'two dollars more', 'a／an 放喺錢後面，就係「每」。'], ['wage', 26, ['工資', '制服', '工具'], 'two dollars more', '上一句講錢：地板一樣，錢唔同。']],
        q: [['Rosa 點解不滿？', '同一份工，工資少過男人', '清早四點太早', '地拖太舊', 4], ['以前點解冇人改？', '冇人問過', '冇錢', '法例唔准', 5], ['佢最後想講乜嘢？', '冇答案，佢會繼續問', '佢唔再做咗', '佢會遲到', 8]] },
      { k: 'feat', t: '過關：女人放假嗰日', from: 'WORLD HISTORY', head: 'The Day the Women Stopped', sub: 'One Friday in Iceland, 1975', by: 'Clara Winter', pic: 'icewomen', pull: 'Shops sold out of sausages.', b: `
M On 24 October 1975,|S nine out of ten women in Iceland|V took|O the day *off*.=1975 年 10 月 24 日，冰島每十個女人，就有九個放假一日。
S They|V did not go|A to work,|V cook|- or|V look after|O the children.=佢哋唔返工，唔煮飯，都唔照顧細路。
S They|V wanted|O everyone|N to see how much they did.=佢哋想大家見到，自己平時做咗幾多事。

S Schools, banks and factories|V closed|- or|V could *hardly* open.=學校、銀行、工廠要閂門，或者差唔多開唔到門。
S Fathers|V took|O their children|A to the office,|M with sweets and coloured pencils.=爸爸帶住細路、糖同顏色筆返工。
M During the radio news,|S listeners|V could hear|O children|N playing in the background.=電台播新聞嗰陣，聽眾聽到後面有細路玩緊。
S Sausages,|D quick to cook,|V sold out.=容易煮嘅香腸全部賣光。

A In the capital,|S about 25,000 people|V filled|O the square|- and|V sang.=喺首都，大約二萬五千人企滿廣場，一齊唱歌。
M A year later|S parliament|V passed|O a law on equal rights.=一年之後，國會通過咗平等權利嘅法例。
M Five years later,|S the country|V *elected*|O a woman|C president.=五年之後，全國選出一位女總統。
S Vigdís Finnbogadóttir|V said|N it would never have happened without that Friday.=Vigdís Finnbogadóttir 講，冇嗰個星期五，就唔會有呢件事。`,
        w: [['off', 25, ['唔返工', '熄燈', '離開屋企'], 'They did not go to work', 'take a day off：放一日假。下一句就解釋咗。'], ['hardly', 18, ['差唔多做唔到', '好用力', '每日都'], 'closed or', '同「閂門」放喺一齊：差唔多開唔到。hardly 唔係「努力」。'], ['elected', 22, ['選咗出嚟', '電死咗', '送走咗'], 'a woman president', '一個國家點樣得到總統？選出嚟。']],
        q: [['佢哋點解放假？', '想人見到自己做咗幾多事', '天氣太凍', '政府叫佢哋休息', 2], ['聽新聞時，後面有乜嘢聲？', '細路玩緊', '女人喺唱歌', '機器嘅聲', 5], ['Vigdís 覺得嗰日點樣？', '冇佢，佢做唔成總統', '冇乜嘢用', '太多人嚟', 10]] }
    ],
    wd: [
      { n: '企出嚟', w: ['protest|O|抗議；示威|The protest was peaceful.|示威好和平。', 'petition|O|請願書|Please sign the petition.|請簽呢份請願書。', 'march|O|遊行|The march starts at noon.|遊行中午開始。', 'rally|O|集會|Thousands came to the rally.|幾千人嚟集會。', 'boycott|O|杯葛；一齊唔買|The boycott lasted a year.|嗰次杯葛為期一年。', 'activist|S|社會運動人士|The activist is only sixteen.|嗰個活動人士得十六歲。', 'union|S|工會|The union wants higher pay.|工會想加人工。', 'founder|S|創辦人|She is the founder of the group.|佢係呢個組織嘅創辦人。'] },
      { n: '手上攞嘅', w: ['banner|O|橫額|We painted a huge banner.|我哋畫咗一條巨型橫額。', 'placard|O|標語牌|Her placard made us laugh.|佢嘅標語牌令我哋笑咗。', 'megaphone|O|擴音器|He shouted into the megaphone.|佢對住擴音器大叫。', 'leaflet|O|傳單|Take a leaflet, please.|請攞一張傳單。', 'sit-in|O|靜坐抗議|The sit-in lasted all night.|靜坐抗議維持咗成晚。', 'donation|O|捐款|Every donation helps.|每一筆捐款都有用。', 'fundraiser|O|籌款活動|The fundraiser is on Sunday.|籌款活動喺星期日。', 'sticker|O|貼紙|Put a sticker on your bag.|喺你嘅袋上貼一張貼紙。'] },
      { n: '公平嘅字', w: ['equality|O|平等|They fight for equality.|佢哋為平等而戰。', 'discrimination|O|歧視|Discrimination is against the law.|歧視係犯法嘅。', 'prejudice|O|偏見|Prejudice starts with fear.|偏見由恐懼開始。', 'disability|O|殘疾|He works with a disability.|佢有殘疾，照樣工作。', 'dignity|O|尊嚴|Everyone deserves dignity.|人人都應該有尊嚴。', 'human rights|O|人權|Water is one of our human rights.|用水係人權之一。', 'gender|O|性別|Gender should not matter.|性別唔應該有關係。', 'ramp|O|斜道|The ramp is behind the bank.|斜道喺銀行後面。'] },
      { n: '改變嘅動作', w: ['abolish|V|廢除|They want to abolish the fee.|佢哋想廢除嗰項收費。', 'tolerate|V|容忍|We will not tolerate lies.|我哋唔會容忍大話。', 'exclude|V|唔包括；排斥|Do not exclude anyone.|唔好排斥任何人。', 'recognise|V|承認；認得|They finally recognise her work.|佢哋終於承認佢嘅貢獻。', 'represent|V|代表|I represent the night staff.|我代表夜班員工。', 'speak up|V|講出嚟；大聲點|Please speak up for him.|請為佢講句說話。', 'unite|V|團結|Music can unite people.|音樂可以令人團結。', 'mobilise|V|動員|They can mobilise a whole town.|佢哋可以動員成個鎮。'] }
    ],
    mt: { t: '演講入面嘅成塊字', tip: ['細動詞，要連後面一齊記', 'make、take、give、pay 自己冇乜嘢意思，加上後面嗰塊，先知做緊乜嘢。'], s: [
      ['make', '做、令', 'One signature is small, but it can ___.', '一個簽名好細，但係可以帶嚟改變。', [['make a difference', '帶嚟改變'], ['make the bed', '鋪好牀'], ['make a noise', '整出聲']], 0, 'but 轉彎：雖然細，都有作用。'],
      ['take', '攞、做', 'Thousands of people ___ in the march.', '幾千人參加咗遊行。', [['took a shower', '洗咗澡'], ['took part', '參加咗'], ['took a seat', '坐低咗']], 1, '後面有 in the march：參加。'],
      ['pay', '俾', 'Please ___ to the second line of the letter.', '請留意信嘅第二行。', [['pay the bill', '俾賬'], ['pay a visit', '去探望'], ['pay attention', '留意']], 2, '對一行字，只可以「俾出」注意力。'],
      ['give', '俾', 'We were late for the meeting. Please ___.', '我哋開會遲到咗，請再俾我哋一次機會。', [['give us a second chance', '再俾我哋一次機會'], ['give us a tour', '帶我哋參觀'], ['give us a hint', '俾我哋少少提示']], 0, '遲到之後求人：再俾一次機會。'],
      ['stand', '站', 'The police asked them to go, but they ___.', '警察請佢哋離開，但係佢哋堅守唔退。', [['stood in line', '排隊'], ['stood their ground', '堅守唔退'], ['stood on one leg', '單腳企喺度']], 1, 'but 轉彎：叫佢哋走，佢哋唔行。'],
      ['have', '有', 'Every worker should ___ in how the money is spent.', '錢點樣用，每個工人都應該有權講嘢。', [['have a cold', '住涼'], ['have a nap', '細瞓'], ['have a say', '有權講嘢']], 2, '錢點樣用，工人應該有乜嘢？講嘢嘅權利。']
    ] },
    br: { t: '演講嘅長句', tip: ['跟住呼吸剪', '講者喺邊度停一停，句子就喺邊度分開。because、if、until 帶住後面成塊；兩個 of 中間，唔好剪開。'], s: [
      ['We will not _ go home | until the last _ bus | is saved.', '我哋唔會返屋企|直到最後一班巴士|俾救返嚟', 'the last bus 係一樣嘢，唔可以剪開。'],
      ['Because she could _ not get in, | she sat outside | with a _ sign.', '因為佢入唔到|佢就坐喺出面|攞住一個牌', 'could not get in 成塊講「入唔到」。'],
      ['People who clean _ the floors | deserve | the same _ pay.', '清潔地板嘅人|應該得到|一樣嘅工資', 'who clean the floors 話係邊啲人。'],
      ['If nobody _ asks, | nothing | will ever _ change.', '如果冇人問|乜嘢都|唔會改變', 'If 帶住自己嗰一塊；will ever change 係一個動作。'],
      ['The law | that they had _ fought for | was passed _ a year later.', '嗰條法例|佢哋一直爭取嘅|一年後通過咗', 'that they had fought for 話係邊條法例。'],
      ['More than _ a thousand people | have signed _ the letter | to the _ council.', '超過一千人|簽咗嗰封信|寫俾議會嘅', 'More than a thousand people 成塊係主角。'] ] },
    od: { t: '改變係點樣嚟嘅', tip: ['搵出最早嘅嗰一步', '講改變嘅句子，成日先講結果。without、had、after 後面，先係由頭開始嘅嗰件事。'], s: [
      ['They {opened the ramp} only after hundreds of people {had stood in the rain}. Greta {cut the ribbon}.', '幾百人喺雨中企過，佢哋先開放斜道。由 Greta 剪綵。', ['開放斜道', '喺雨中企喺度', 'Greta 剪綵'], [1, 0, 2], 'only after：先有人企喺雨中，先有斜道；最後剪綵。'],
      ['She {found out} about the pay after she {had worked there} for ten years, and she {spoke up}.', '佢喺嗰度做咗十年，先發現工資嘅事，於是佢講咗出嚟。', ['發現工資嘅事', '做咗十年', '講出嚟'], [1, 0, 2], 'had worked 最早；發現之後先講出嚟。'],
      ['Before anyone {signed}, the council {had already decided}. Then the papers {arrived}.', '仲未有人簽名，議會已經決定喇。之後記者先嚟到。', ['有人簽名', '議會決定', '記者嚟到'], [1, 0, 2], 'Before 前面嗰件比較遲；had already 係最早。'],
      ['Without the strike she {led} in May, the pay rise they {got} in July would not be {celebrated} today.', '冇佢五月帶領嘅罷工，就冇七月嘅加薪，今日都唔會慶祝。', ['帶領罷工', '加咗薪', '慶祝'], [0, 1, 2], '跟住月份排：五月、七月、今日。'],
      ['He {tore up the letter} he {had written} the night before, and {walked to the square} instead.', '佢撕掉前一晚寫好嘅信，改為行到廣場去。', ['撕掉信', '寫信', '走去廣場'], [1, 0, 2], 'the night before：寫信係前一晚。'],
      ['The bus {is still running} because eleven people {wrote to the council} when they {heard the news}.', '巴士到而家仲有，因為十一個人聽到消息之後寫信俾議會。', ['巴士仍然開', '寫信俾議會', '聽到消息'], [2, 1, 0], '由尾讀起：聽到消息，寫信，巴士留低。'] ] }
  });

  /* ═════ 第 76 站 邊界 ═════ */
  S(76, {
    st: { n: '邊界', can: '睇得明協議、談判同國際新聞：雙方同意乜嘢、邊個讓步、幾時生效。', st: [80], art: 's76',
      more: ['reach an agreement、reach the top：睇場合揀成塊', '條約句子好長，剪開就唔驚', '簽咗約先撤走，定係撤走咗先簽？'] },
    tr: { n: '一齊同以前', idea: '睇字頭就知兩樣嘢嘅關係：co- 係一齊，ex- 係以前嘅，inter- 係互相之間，trans- 係穿過去，out- 加動作係「勝過」。',
      ex: ['The *co-owner* of the shop is his sister.', 'co- 係一齊，owner 係店主：同佢一齊做店主嘅人。', 'his sister'],
      l: [
        { n: 'co- 同 ex-', s: [
          ['Her *ex-husband* came too, with his new wife.', '佢嘅前夫都嚟咗，仲帶住新太太。', ['前夫', '未來老公', '老公嘅爸爸'], 'with his new wife', 'ex- 係以前嘅：以前嘅老公。'],
          ['Cats and birds cannot *coexist* in this small flat.', '貓同雀唔可以喺呢個細單位入面共存。', ['一齊生存', '互相認識', '輪流瞓覺'], 'Cats and birds|in this small flat', 'co- 一齊，exist 存在：一齊活下去。'],
          ['The *co-pilot* landed the plane while the captain slept.', '機長瞓着咗，副機師將飛機降落。', ['副機師', '搭客', '整返員'], 'landed the plane', 'co- 一齊，pilot 機師：一齊開飛機嘅嗰位。'],
          ['An *ex-minister* said what he could not say in office.', '一位前部長，講出佢喺任時唔可以講嘅話。', ['前部長', '現任部長', '部長嘅秘書'], 'could not say in office', '以前做部長時唔可以講：而家唔係喇。'],
          ['The two old enemies *co-wrote* a book about the war.', '兩個舊敵人合寫咗一本關於戰爭嘅書。', ['合寫咗', '燒咗', '偷走咗'], 'two old enemies|a book', '兩個人，一本書：一齊寫。'],
          ['My *co-workers* and I share one tiny desk.', '我同同事共用一張好細嘅枱。', ['同事', '細路', '老細'], 'share one tiny desk', '一齊工作嘅人：同事。']] },
        { n: 'inter-、trans-、out-', s: [
          ['A *transatlantic* phone call cost a week of pay in 1930.', '1930 年，打一次越洋電話要花一星期嘅工資。', ['橫跨大西洋嘅', '好短嘅', '半夜嘅'], 'phone call cost a week of pay', 'trans- 穿過，atlantic 大西洋：由一邊打到另一邊。'],
          ['We were *outnumbered* three to one, so we said yes.', '對方人數係我哋嘅三倍，所以我哋應承咗。', ['人數比唔上', '數錯咗數', '唔記得咗號碼'], 'three to one', 'out- 勝過，number 數目：對方人多。'],
          ['The old queen *outlived* four of her sons.', '老女王比四個仔都長命。', ['活得比…長', '搬出去住', '照顧咗'], 'The old queen|four of her sons', 'out- 勝過，live 活：活得更加久。'],
          ['The two roads *intersect* at a gas station.', '兩條路喺加油站相交。', ['相交', '分開', '關閉'], 'The two roads|at a gas station', 'inter- 互相，sect 切：兩條線互相切過。'],
          ['Doctors had to *transplant* the heart in four hours.', '醫生要喺四個鐘之內移植心臟。', ['移植', '拍照', '清洗'], 'Doctors|the heart', 'trans- 由一處到另一處，plant 種：將心「移種」。'],
          ['The countries are *interdependent*: one has oil, the other has wheat.', '兩國互相依賴：一個有石油，一個有小麥。', ['互相依賴嘅', '各唔相干嘅', '永遠打仗嘅'], 'one has oil, the other has wheat', 'inter- 互相，depend 靠：邊個都離唔開邊個。']] }] },
    tx: [
      { k: 'pact', t: '3 號單位和平協議', from: 'FLAT 3', head: 'The Kitchen Peace Agreement', sides: ['Mia', 'Ken'], heads: ['Article 1', 'Article 2', 'Article 3', 'Article 4'], sig: ['Mia Lau', 'Ken Ito'], stamp: 'FLAT 3', b: `
S The two parties,|D tired of war,|V have agreed|M as follows.=雙方已經厭倦戰爭，同意以下各點。

S The top shelf of the fridge|V *belongs to*|O Mia.=雪櫃最上層屬於 Mia。
S Neither party|V may eat|O food|D with the other party's name on it.=寫咗對方名字嘅食物，任何一方都唔可以食。

S Each side|V shall wash|O its own pots|M within 24 hours.=每一方須喺 24 小時之內洗自己嘅煲。
S "Soaking"|V does not count.=「浸住」唔算。

- *In the event of* noise after eleven,|S a knock on the wall|V shall be answered|M with silence.=如果十一點後有噪音，對方敲牆，就要靜落嚟。

S This agreement|V *comes into force*|M tonight.=本協議今晚生效。
S The cat|V is|C a neutral country.=貓係中立國。`,
        w: [['belongs to', 7, ['屬於', '遠離', '長過'], 'The top shelf', '協議分緊地方：呢層係 Mia 嘅。'], ['In the event of', 46, ['如果發生', '喺活動上', '為咗慶祝'], 'noise after eleven', '後面講一件可能發生嘅事：如果。'], ['comes into force', 46, ['生效', '用力推', '入去廚房'], 'This agreement|tonight', '協議由今晚開始有效。']],
        q: [['邊個可以用雪櫃最上層？', 'Mia', 'Ken', '嗰隻貓', 1], ['「浸住」嗰一句想講乜嘢？', '唔可以攞佢做藉口唔洗', '浸住會更加乾淨', '要用熱水', 4], ['貓要企喺邊一邊？', '兩邊都唔站', 'Mia 嗰邊', 'Ken 嗰邊', 7]] },
      { k: 'talk', t: '最後一嚿蛋糕', av: 'boss', pic: 'cake scale', vo: 'mf', b: `
A>S We|V have|O one piece of cake|- and|S two of us.|V *Settle*|O it|M like grown-ups.=得一件蛋糕，但係有我哋兩個。成熟啲，好好解決。
B>- Fine.|S You|V cut.|S I|V choose.=好。你切，我揀。
A>- What?|- Then|S I|V have to cut|O it|M fairly.=乜嘢？咁我就要切得好公平。
B>- *Exactly*.|S If|S one half|V is|C bigger,|S I|V 'll take|O that one.=就係咁樣。邊一半大，我就攞邊一半。
A>- That|V is|C clever.|S Who|V taught|O you|O that?=真聰明。邊個教你嘅？
B>- My sister.|M Twenty years ago.|S I|V was|C the one with the knife.=我姐姐，二十年前。嗰陣攞刀嘅係我。
A>- Done.|S They|V are|C the same|M to the millimetre.=切好喇，兩邊分毫唔差。
B>- Hm.|S That side|V has|O the *cherry*.=嗯。嗰邊有櫻桃。`,
        w: [['Settle', 8, ['解決', '坐低', '食掉'], 'like grown-ups', '兩個人想要同一樣嘢，好似大人咁：解決佢。'], ['Exactly', 6, ['就係咁樣', '冇可能', '好抱歉'], 'If one half is bigger', '對方講中咗，佢同意：冇錯。'], ['cherry', 26, ['櫻桃', '洞', '刀'], 'That side has', '蛋糕上面得一粒、人人都想要嘅嘢。']],
        q: [['點解「你切，我揀」好公平？', '切嘅人唔敢切得唔平均', '揀嘅人唔鍾意蛋糕', '刀好利', 2], ['佢係點樣學識呢招嘅？', '細個嗰陣食過姐姐嘅虧', '喺學校學嘅', '喺網上睇嘅', 5], ['最後仲有乜嘢問題？', '一邊有櫻桃', '一邊大好多', '刀斷咗', 7]] },
      { k: 'news', t: '搬動咗法國嘅農夫', head: 'Farmer Makes Belgium Bigger', pic: 'map tractor', b: `
S A farmer in Belgium|V was|C *annoyed* by a stone|D in the way of his tractor.=比利時一個農夫，好憎一嚿擋住拖拉機嘅石頭。
- So|S he|V moved|O it|M two metres and twenty-nine centimetres.=於是佢將石頭搬開咗 2.29 米。
S What he had moved|V was|C France.=佢搬動嘅係法國。

S The stone|V dated from|O 1819|- and|V *marked*|O the border.=嗰嚿石頭由 1819 年起就喺嗰度，用嚟標示邊界。
M In 2021,|S a man who loved local history|V was walking|A in the woods|- and|V saw|N that it was in the wrong place.=2021 年，一個鍾意本地歷史嘅人喺樹林散步，發現石頭嘅位置唔啱。

S Belgium|V had become|C a little bigger,|- and|S France|C a little smaller.=比利時變大咗少少，法國變細咗少少。
S The mayors on both sides|V laughed.=兩邊嘅鎮長都笑咗。
S "We|V should be able to avoid|O a border war,"|S one of them|V said.=其中一位講：「我哋應該可以避免一場邊界戰爭。」
S The farmer|V was asked|N to put the stone *back*.=佢哋請農夫將石頭放返原位。`,
        w: [['annoyed', 44, ['感到煩厭嘅', '受咗傷嘅', '好感激嘅'], 'in the way of his tractor', '石頭擋路，農夫嘅感受：好煩。'], ['marked', 35, ['標示', '打分', '整污糟'], 'the border', '石頭放喺邊界上：話俾人知線喺邊度。'], ['back', 8, ['返到原位', '背脊', '後門'], 'in the wrong place', '搬錯咗，就要放返去。']],
        q: [['農夫點解搬石頭？', '石頭擋住拖拉機', '想令國家變大', '想賣咗石頭', 0], ['邊個發現唔妥？', '鍾意歷史嘅散步人', '法國軍隊', '農夫嘅太太', 4], ['件事最後點樣？', '大家一笑，請佢放返去', '兩國打仗', '農夫坐監', 8]] },
      { k: 'qa', t: '企喺兩國中間嘅人', from: 'PEOPLE AT WORK', head: 'The Voice in the Middle', who: 'Sami Haddad', pic: 'ear shake', b: `
- Q:|S You|V *interpret*|A at peace talks.|S What|V is|C the first rule?=問：你喺和談做傳譯。第一條規則係乜嘢？
S I|V never say|O "he says".|- If|S the general|V says|O "I am angry",|S I|V say|O "I am angry" too.=我從來唔講「佢話」。如果將軍講「我好嬲」，我都講「我好嬲」。

- Q:|V Do|S you|V ever *soften*|O the words?=問：你有冇試過將話講得溫和少少？
- Never.|S An insult|V has to arrive|M as an insult.|- But|S I|V may take|O a very slow breath|M first.=從來冇。侮辱嘅話，都要原原本本傳到。不過我會先慢慢吸一口氣。

- Q:|S What|V was|C your hardest moment?=問：最難嘅一刻係乜嘢？
S A joke.|S One side|V laughed,|- and|S I|V had|O two seconds.=係一個笑話。一邊笑咗，而我得兩秒。
S I|V said:|S "He|V has just told|O a joke|D that I cannot translate.|V Please|V laugh."=我話：「佢啱啱講咗一個我翻譯唔到嘅笑話，請笑。」
S They|V did.|S Then|S both sides|V laughed|M at that.=佢哋真係笑咗。跟住兩邊都為呢件事而笑。

- Q:|- And|S the talks?=問：咁和談呢？
S They|V *signed*|M on Thursday.=星期四簽咗約。`,
        w: [['interpret', 22, ['傳譯', '打交', '拍照'], 'If the general says', '人哋講乜嘢，佢就用另一種語言講出嚟。'], ['soften', 59, ['講得溫和少少', '講得大聲少少', '重複一次'], 'An insult has to arrive', 'soft 係軟，-en 係變成：將難聽嘅話變軟。'], ['signed', 8, ['簽咗約', '貼咗招牌', '唱咗歌'], 'And the talks?', '問和談結果點樣：簽咗約。']],
        q: [['點解佢都講「我好嬲」？', '佢代替將軍講嘢', '佢真係嬲', '佢想嚇人', 1], ['對方講侮辱嘅話，佢會點樣？', '照樣翻譯', '講得好聽少少', '唔講出嚟', 3], ['佢點樣翻譯嗰個笑話？', '直接請大家笑', '慢慢解釋', '講另一個笑話', 6]] },
      { k: 'feat', t: '過關：用酒打嘅仗', from: 'MAPS AND PEOPLE', head: 'The Politest War in the World', sub: 'Two countries, one rock and a lot of bottles', by: 'Oscar Lind', pic: 'hansisle', pull: 'Nobody was ever hurt.', b: `
S Hans Island|V is|C a bare rock|A in the Arctic,|M halfway between Canada and Greenland.=漢斯島係北極一嚿光禿禿嘅石頭，喺加拿大同格陵蘭嘅正中間。
S Nobody|V lives|A there.|S Nothing|V grows|A there.=嗰度冇人住，都冇嘢生長。
- Yet|M for almost fifty years,|S both Canada and Denmark|V *claimed*|O it.=但係差唔多五十年嚟，加拿大同丹麥都話佢係自己嘅。

M In 1984,|S Canadian soldiers|V planted|O a flag|A on it|- and|V left|O a bottle of whisky.=1984 年，加拿大士兵喺島上插咗一面旗，留低一樽威士忌。
M Later that year,|S a Danish minister|V flew|A in,|V put up|O his own flag|- and|V left|O a bottle too.=同年稍後，一位丹麥部長飛嚟，豎起自己嘅旗，都留低一樽酒。
M For years|S the two sides|V *took turns*:|O a new flag, a new bottle.=多年嚟，兩邊輪流嚟：一面新旗，一樽新酒。

M In June 2022|S they|V finally cut|O the island|A in two,|M along a natural crack in the rock.=2022 年 6 月，佢哋終於沿住石上一條天然裂縫，將島分成兩半。
M At the *ceremony*,|S the ministers|V exchanged|O one last bottle each.=喺儀式上，部長們交換咗最後一樽酒。
M As a result,|S Canada and Denmark|V now share|O a land border|- a very short one.=結果，加拿大同丹麥而家有咗陸地邊界，非常短嘅一條。`,
        w: [['claimed', 18, ['話係自己嘅', '賣咗', '唔記得咗'], 'both Canada and Denmark', '兩個國家都要同一嚿石頭：都話係自己嘅。'], ['took turns', 7, ['輪流', '轉彎', '賽跑'], 'a new flag, a new bottle', '你嚟一次，我嚟一次：輪流。turn 係「輪到」。'], ['ceremony', 26, ['儀式', '戰場', '監獄'], 'exchanged one last bottle', '簽約時大家交換禮物嘅場合：儀式。']],
        q: [['島上有乜嘢？', '乜嘢都冇', '一條村', '石油', 1], ['加拿大士兵留低咗乜嘢？', '一面旗同一樽酒', '一封信同一條船', '一間細屋', 3], ['呢場「仗」最後點樣完結？', '將島分成兩半', '加拿大贏咗', '島沉咗', 6]] }
    ],
    wd: [
      { n: '談判嘅人', w: ['ambassador|S|大使|The ambassador speaks five languages.|大使識講五種語言。', 'diplomat|S|外交官|A diplomat never shouts.|外交官從來唔大叫。', 'ally|S|盟友|Norway is our ally.|挪威係我哋嘅盟友。', 'delegation|S|代表團|The delegation arrived by train.|代表團搭火車嚟到。', 'envoy|S|特使|The envoy carried one letter.|特使帶住一封信。', 'civilian|S|平民|Every civilian was safe.|所有平民都平安。', 'monarch|S|君主|The monarch has little power.|君主冇幾多權力。', 'mediator|S|調解人|The mediator sat in the middle.|調解人坐喺中間。'] },
      { n: '打仗同停戰', w: ['invade|V|入侵|They did not dare to invade.|佢哋唔敢入侵。', 'surrender|V|投降|We will never surrender.|我哋永遠唔投降。', 'retreat|V|撤退|The army had to retreat.|軍隊要撤退。', 'provoke|V|挑釁；激怒|Do not provoke the dog.|唔好激怒嗰隻狗。', 'truce|O|停戰；暫時和好|The brothers called a truce.|兩兄弟宣布休戰。', 'ceasefire|O|停火|The ceasefire held all night.|停火維持咗成晚。', 'tension|O|緊張氣氛|You could feel the tension.|你感覺到緊張氣氛。', 'revenge|O|報復|He did not want revenge.|佢唔想報復。'] },
      { n: '談判枱上', w: ['stalemate|O|僵持唔下|The stalemate lasted a year.|僵局維持咗一年。', 'negotiation|O|談判|The negotiation took nine hours.|談判用咗九個鐘。', 'concession|O|讓步|We made one small concession.|我哋作咗一個細讓步。', 'sanction|O|制裁|The sanction hurt both sides.|制裁令雙方都受損。', 'deadlock|O|僵局|The talks ended in deadlock.|會談陷入僵局。', 'reconcile|V|和好；調同|The sisters want to reconcile.|兩姊妹想和好。', 'unanimous|C|全體一致嘅|The vote was unanimous.|投票全體一致。', 'mutual|C|互相嘅|The respect is mutual.|大家互相尊重。'] },
      { n: '國家', w: ['nation|S|國家；民族|The whole nation watched it.|全國人民都睇緊。', 'capital|S|首都|Canberra is the capital.|坎培拉係首都。', 'flag|O|旗|They put up a flag.|佢哋豎起一面旗。', 'anthem|O|國歌|Please stand for the anthem.|奏國歌時請起立。', 'colony|O|殖民地|It was once a colony.|佢以前係殖民地。', 'independence|O|獨立|They celebrate independence in July.|佢哋七月慶祝獨立。', 'empire|O|帝國|The empire fell in a year.|嗰個帝國一年之內冧低。', 'ethnic|C|民族嘅；族裔嘅|We love ethnic food.|我哋鍾意各民族嘅菜。'] }
    ],
    mt: { t: '談判枱上嘅成塊字', tip: ['一個動詞，三種場合', 'reach 可以係伸手攞到，都可以係達成協議。睇後面跟住乜嘢，再睇成句講緊乜嘢事。'], s: [
      ['reach', '到達、達成', 'After nine hours, the two sides ___.', '九個鐘之後，雙方達成協議。', [['reached an agreement', '達成咗協議'], ['reached the top shelf', '攞到最高一層'], ['reached retirement age', '到咗退休年齡']], 0, '「雙方」傾咗九個鐘：達成協議。'],
      ['draw', '畫、拉', 'They ___ down the middle of the kitchen.', '佢哋喺廚房正中間畫咗一條線。', [['drew a crowd', '吸引咗一羣人'], ['drew a line', '畫咗一條線'], ['drew a bath', '放咗沖涼水']], 1, '喺中間、由頭到尾嘅：一條線。'],
      ['meet', '遇到、滿足', 'We cannot ___; Friday is too soon.', '我哋趕唔切限期，星期五太快喇。', [['meet a friend', '見朋友'], ['meet your needs', '滿足你嘅需要'], ['meet the deadline', '趕得切限期']], 2, '星期五太快：講嘅係時間，限期。'],
      ['break', '打破', 'A small joke ___ at the start of the talks.', '會談開始時，一個細笑話打破咗冷場。', [['broke the ice', '打破冷場'], ['broke the bad news', '講出壞消息'], ['broke the window', '打破窗']], 0, '笑話令大家放鬆：將「冰」打破。'],
      ['keep', '保持', 'The army was sent there to ___.', '軍隊俾派到嗰度維持和平。', [['keep a diary', '寫日記'], ['keep the peace', '維持和平'], ['keep the change', '唔使找錢']], 1, '派軍隊去做乜嘢？維持和平。'],
      ['come', '嚟', 'The new border rules ___ on Monday.', '新嘅邊境規則星期一生效。', [['come to an end', '完結'], ['come as a surprise', '令人意外'], ['come into force', '生效']], 2, '「新」規則，由星期一開始：生效。'] ] },
    br: { t: '條約嘅長句', tip: ['先搵 shall，再向兩邊剪', '條約嘅骨架係「邊個 shall 做乜嘢」。in the event of、within ten days 呢啲，各自係一塊。'], s: [
      ['Each _ party | shall return _ the land | within ten _ days.', '每一方|須還返土地|十日之內', 'shall return 係動作，最後一塊係限期。'],
      ['In the _ event of | bad _ weather, | the meeting | will be _ moved.', '如果遇上|壞天氣|會議|會改期', 'In the event of 四個字當一個字。'],
      ['The island | that both countries _ wanted | had nothing _ on it | but stones.', '嗰個島|兩個國家都想要嘅|上面乜嘢都冇|得石頭', '主角 The island 之後夾住一塊；動作係 had。'],
      ['Neither _ side | was ready | to say _ sorry | first.', '兩邊都唔|準備好|講對唔住|先', 'Neither side 係主角；to say sorry 係一塊。'],
      ['The general _ agreed | to stop _ the fighting | in exchange _ for food.', '將軍同意|停止戰鬥|嚟換取食物', 'in exchange for food：四個字講「換嚟乜嘢」。'],
      ['As a _ result of | what he _ said, | the border | was closed _ again.', '因為|佢講嘅話|邊界|又熄咗', 'what he said 成塊係一樣嘢：佢講嘅話。'] ] },
    od: { t: '停戰嘅次序', tip: ['先簽約，定係先撤走？', 'until、once、before 都係講先後。not … until ＝要等後面嗰件事做完，前面嗰件先會發生。'], s: [
      ['They will not {sign} until the last soldier {has left}. Then the bridge {will reopen}.', '最後一個士兵離開之前，佢哋唔會簽約。之後大橋會重開。', ['簽約', '士兵離開', '大橋重開'], [1, 0, 2], 'not … until：士兵走咗先，之後簽約，最後開橋。'],
      ['Once both sides {have voted}, the treaty {comes into force}, 30 days after it {is published}.', '雙方投票之後，條約會公布，再過三十日生效。', ['雙方投票', '條約生效', '條約公布'], [0, 2, 1], '30 days after：公布喺前，生效喺後。'],
      ['The two kings {met} on the bridge their fathers {had burned} and {built it again}.', '兩個國王喺爸爸燒毀嘅橋上見面，之後重建返佢。', ['國王見面', '爸爸燒橋', '重建大橋'], [1, 0, 2], 'had burned 係上一代嘅事，最早。'],
      ['Before {shaking hands}, he {took off his gloves}, which she {had given him} as a boy.', '握手之前，佢脫下手套，嗰對係佢細個嗰陣人哋送嘅。', ['握手', '脫下手套', '送手套'], [2, 1, 0], 'as a boy：細個嗰陣最早；握手最後。'],
      ['The town {changed its name} after the war {ended}, but the old signs {stayed up} for years.', '戰爭完結之後，小鎮改咗名，但係舊路牌多年後仲喺度。', ['改名', '戰爭完結', '舊路牌仲喺度'], [1, 0, 2], 'after 後面嘅先發生：戰爭完結，改名，路牌仲喺度。'],
      ['He {read the letter} twice, {called his enemy} and {invited him to dinner}.', '佢將信讀咗兩次，打電話俾敵人，請佢嚟食飯。', ['讀信', '打電話', '請佢食飯'], [0, 1, 2], '三個動作用逗號排好：照次序做。'] ] }
  });

  /* ═════ 第 77 站 傳統 ═════ */
  S(77, {
    st: { n: '傳統', can: '睇得明廟宇守則、節日介紹同手藝故事：點樣做、由邊度嚟、點解仲做緊。', st: [81], art: 's77',
      more: ['make a wish、make a mess：睇場合揀成塊', '介紹傳統嘅長句，一塊塊剪開', '先洗手、先燒香，定係先脫鞋？'] },
    tr: { n: '顏色唔係顏色', idea: '每個地方，顏色都有自己嘅意思。英文嘅 white lie、in the red、green light，講嘅唔係顏色。先諗吓嗰種顏色俾人乜嘢感覺，再睇隔籬嘅字。',
      ex: ['It was only a *white lie*: he said he loved the hat.', 'white 係白，乾乾淨淨：冇惡意嘅大話。', 'he said he loved the hat'],
      l: [
        { n: '人同心情', s: [
          ['He went *green with envy* when he saw my new bike.', '佢見到我嘅新單車，羨慕到不得了。', ['羨慕到不得了', '想吐', '好環保'], 'my new bike', '見到人哋有好嘢：羨慕。英文話塊面會變綠。'],
          ['Three doctors, two judges and me, the *black sheep*.', '三個醫生、兩個法官，仲有我，屋企嘅異類。', ['屋企嘅異類', '最細嘅細路', '養羊嘅人'], 'Three doctors, two judges and me', '人人都好體面，得我唔同：羊羣入面唯一嘅黑羊。'],
          ['I *saw red* when he pushed my grandmother.', '佢推我外婆，我就火起。', ['非常嬲', '見到血', '怕醜咗'], 'he pushed my grandmother', '紅色係火。有人推外婆，梗係火冒三丈。'],
          ['She has been feeling *blue* since the cat left.', '貓走咗之後，佢一直悶悶唔樂。', ['悶悶唔樂', '好凍', '好自由'], 'since the cat left', '貓唔見咗，心情點樣？藍色係憂鬱。'],
          ['He is a *yellow-bellied* man who runs from mice.', '佢係個連老鼠都驚嘅細膽鬼。', ['細膽嘅', '好胖嘅', '富有嘅'], 'runs from mice', '見到老鼠就跑：細膽。'],
          ['Our garden is a jungle, but Mum has *green fingers*.', '我哋嘅花園好似森林，因為媽媽好會種花。', ['好會種花', '手好污糟', '戴住手套'], 'garden', '手指一碰，乜嘢都變綠：種乜生乜。']] },
        { n: '錢、工作同規矩', s: [
          ['The shop is *in the red* and may close by May.', '嗰間舖頭蝕緊本，五月前可能閂門。', ['蝕本', '好受歡迎', '賣紅色嘅嘢'], 'may close', '以前賬簿用紅色墨水寫虧咗嘅錢。'],
          ['After one good year we are back *in the black*.', '經過一個好年，我哋又有盈餘喇。', ['有盈餘', '停電', '欠債'], 'After one good year', '同 in the red 相反：黑色墨水寫賺到嘅錢。'],
          ['The boss gave us the *green light*, so we start on Monday.', '老細批准咗，我哋星期一開始。', ['批准', '交通燈', '一盞新燈'], 'so we start on Monday', '綠燈可以走：可以開始咗。'],
          ['Is it legal? It is a *grey area*. Ask a lawyer.', '合唔合法？呢個係灰色地帶，去問律師。', ['講唔清嘅地帶', '停車場', '舊城區'], 'Is it legal?|Ask a lawyer', '唔黑都唔白：法律冇講清楚。'],
          ['There is so much *red tape*: nine forms for one tree.', '手續太繁複喇：為咗一棵樹填九張表。', ['繁複嘅手續', '紅色膠紙', '禮物絲帶'], 'nine forms for one tree', '以前公文用紅帶綁起嚟：一大堆表格。'],
          ['A man came to our door *out of the blue* with a pig.', '一個男人突然攬住一隻豬嚟到我哋門前。', ['突然', '由海入面', '每日'], 'with a pig', '藍天突然跌落嚟嘅：完全諗唔到。']] }] },
    tx: [
      { k: 'rite', t: '參觀寺廟守則', from: 'GREEN HILL TEMPLE', head: 'Before You Enter', heads: ['At the Gate', 'Inside', 'On Your Way Out'], b: `
V Welcome.|S The temple|V dates back|M to 1640.|S Your phone|V does not.=歡迎。呢座廟喺 1640 年建成，你部電話唔係。

V *Rinse*|O your hands|A at the stone basin.|M Left first,|M then right.=請喺石盆沖洗雙手，先左後右。
V Bow|M once.|S The gate|V is|C low,|- so|S you|V will bow|M anyway.=鞠躬一次。門好矮，你總會低頭嘅。

V Take off|O your shoes|A at the wooden step.=喺木台階前脫鞋。
S Photos|V are|C fine,|- but not|M while people are *praying*.=可以拍照，但係有人祈禱嗰陣唔可以。
V Do not touch|O the drum.|S It|V was|C *silent* for two hundred years|- and|S we|V like|O it|M that way.=唔好碰嗰個鼓。佢靜咗二百年，我哋鍾意佢咁樣。

V Leave|O a coin|- if|S you|V wish.=鍾意嘅話，可以留低一個硬幣。
V Please check|N that the shoes you put on are yours.=請睇清楚，你着上嘅鞋係咪自己嘅。`,
        w: [['Rinse', 67, ['用水沖洗', '舉起', '拍打'], 'at the stone basin', '石盆入面有水，對手做嘅事：沖一沖。'], ['praying', 20, ['祈禱', '瞓覺', '食飯'], 'temple', '喺廟入面，唔想俾人拍照打擾嘅事：祈禱。'], ['silent', 4, ['冇聲嘅', '好污糟嘅', '好貴嘅'], 'Do not touch the drum', '鼓冇人打，二百年都冇聲。']],
        q: [['「你總會低頭嘅」係乜嘢意思？', '門太矮，唔低頭入唔到', '人人都好有禮貌', '地下有錢', 2], ['幾時唔可以拍照？', '有人祈禱時', '落雨時', '朝早', 4], ['離開時要留意乜嘢？', '唔好着錯鞋', '唔好唔記得攞遮', '記得敲鼓', 7]] },
      { k: 'talk', t: '老細俾我嘅紅封包', av: 'f2', pic: 'gift money', vo: 'fm', b: `
A>S My boss|V gave|I me|O a red *envelope*.|V Is|S it|C my pay?=老細俾咗我一個紅信封。係咪我份人工？
B>- No, no.|S It|V is|C New Year money.|S It|V *brings*|O good luck.=唔係。嗰個係新年嘅利是，會帶嚟好運。
A>- Oh!|- Let's|V see|O how much|- ...=哦！睇吓有幾多……
B>- Stop!|V Never open|O it|A in front of him.|S It|V is|C *rude*.=停！唔可以當住佢嘅面打開，好冇禮貌。
A>- Sorry.|V Do|S I|V give|I him|O one|M back?=對唔住。我使唔使還返一個俾佢？
B>V Are|S you|C married?=你結婚咗未？
A>- No.=冇。
B>- Then|M no.|S Only married people|V give.|S Single people|V get.=咁就唔使。結咗婚嘅先派，單身嘅只管收。
A>M So|S the longer I wait,|S the richer|S I|V get?=咁我等得越久，就越有錢？
B>S My uncle|V is|C sixty-eight.|S He|V has|O the same plan.=我叔叔六十八歲，佢都係咁樣打算。`,
        w: [['envelope', 7, ['信封', '冷衫', '帽'], 'Never open it', '紅色、可以打開、入面有錢：信封。'], ['brings', 26, ['帶嚟', '打破', '賣出'], 'good luck', '好運唔會自己嚟：紅封包將佢帶嚟。'], ['rude', 15, ['冇禮貌嘅', '好有趣嘅', '好安全嘅'], 'Never open it in front of him', '叫佢千萬唔好做：咁樣做冇禮貌。']],
        q: [['紅信封係乜嘢？', '新年嘅好運錢', '佢嘅人工', '生日禮物', 1], ['點解唔可以即刻打開？', '當面打開冇禮貌', '入面冇錢', '會有壞運氣', 3], ['叔叔嘅「計劃」係乜嘢？', '唔結婚，一直收利是', '早啲退休', '開一間信封舖頭', 9]] },
      { k: 'news', t: '淨返一半嘅舞', head: 'Two Women, Half a Dance Each', pic: 'woman bell', b: `
S The harvest dance of Lower Tarn|V had not been seen|M since 1961.=Lower Tarn 嘅豐收舞，1961 年之後就冇人見過。
S The village school|V wanted|N to *revive* it.|S Only two people|V remembered|O the steps.=村校想令佢重現。得兩個人記得舞步。
S Edie Marsh,|D 91,|V knew|O the first half.|S Nell Fry,|D 88,|V knew|O the second.=九十一歲嘅 Edie Marsh 識上半段，八十八歲嘅 Nell Fry 識下半段。

- There|V was|S one problem.|S They|V had not *spoken*|M for forty years.=有一個問題：佢哋四十年冇講過嘢。
S It|V began|M with a borrowed cake tin.=件事由借咗一個蛋糕盤開始。

- So|S the children|V learned|O half a dance|A in one kitchen|- and|O half|A in another.=於是班細路喺一個廚房學上半段，喺另一個廚房學下半段。
M On the night,|S the music|V reached|O the middle|- and|V *stopped*.=表演嗰晚，音樂去到中間，停咗。
S Nobody|V had practised|O the turn|D that joins the two halves.=連接兩半嘅嗰個轉身，冇人練過。
S Two old women|V stood up.=兩個老婦人企咗起身。
S The cake tin|V was returned|M on Sunday.=星期日，蛋糕盤還咗。`,
        w: [['revive', 45, ['令佢重現', '禁止佢', '拍賣佢'], 'had not been seen since 1961', 're- 係再，vive 係活：令佢再活過嚟。'], ['spoken', 3, ['講過話', '跳過舞', '煮過飯'], 'There was one problem', '有「問題」嘅兩個人，四十年冇做嘅事。'], ['stopped', 5, ['停咗', '更大聲', '重複咗'], 'Nobody had practised the turn', '到咗中間，冇人識接落去：音樂停低。']],
        q: [['佢哋點解唔講嘢？', '為咗一個蛋糕盤', '為咗一隻舞', '住得太遠', 4], ['班細路點樣學？', '去兩個廚房各學一半', '睇錄影片', '睇一本書', 5], ['「蛋糕盤還咗」話明乜嘢？', '兩個人和好喇', '有人做咗蛋糕', '學校要用', 9]] },
      { k: 'letter', t: '外婆嘅湯點樣煮', from: 'Grandma', sub: 'You asked for the recipe', pic: 'pot heart', b: `
- Dear Kit,=Kit：
S You|V asked|O how much salt.|S I|V have never *measured* it.=你問要放幾多鹽。我從來冇量過。
S My mother|V said:|S "Until it is enough."|S Her mother|V said|O the same.=我媽媽講：「放到夠為止。」佢嘅媽媽都係咁樣講。

V Use|O the black pot.|S It|V is|C *older than* I am.=用嗰個黑色嘅煲。佢比我仲老。
V Put in|O the bones,|O the ginger|- and|O cold water.|- Never hot.=放骨頭、薑同凍水。千萬唔好用熱水。
- Then|V leave|O it|C *alone*.|S This|V is|C the hardest part.=跟住唔好理佢。呢個係最難嘅一步。

V Taste|O it|M at three o'clock.|S It|V will be|C bad.|M At five|S it|V will be|C better.=三點試吓味，會好難飲。五點就會好少少。
V Add|O salt|M until your grandfather complains.|- Then|V stop.=加鹽，加到你外公投訴為止。跟住停手。

S I|V am not writing|O the last thing|A down.=最後一樣嘢，我唔寫低嚟。
V Come|A home|- and|S I|V will show|I you.=返屋企啦，我做俾你睇。`,
        w: [['measured', 53, ['量過', '買過', '食過'], 'how much salt', '問「幾多」，佢答唔出：從來冇量度。'], ['older than', 6, ['比…老', '比…輕', '好似…一樣黑'], 'black pot', '講嗰個黑煲，仲攞自己嚟比：嗰個煲比外婆仲老。'], ['alone', 7, ['唔理佢', '自己食', '加水'], 'This is the hardest part', 'leave it alone：放住唔碰。忍手最難。']],
        q: [['要放幾多鹽？', '冇準確嘅數', '兩湯匙', '少少都唔放', 1], ['最難嘅一步係乜嘢？', '唔好碰佢', '搵到嗰個煲', '切薑', 5], ['最後一步點解唔寫？', '想 Kit 返屋企', '佢唔記得咗', '係商業秘密', 9]] },
      { k: 'feat', t: '過關：永遠新嘅神社', from: 'PLACES THAT LAST', head: 'The Shrine That Is Always New', sub: 'In Ise, Japan, they keep a building alive by taking it down', by: 'Hana Whitfield', pic: 'iseshrine', pull: 'It has two ages.', b: `
A In the forest of Ise|V stands|S a wooden shrine|D of great *beauty*.=伊勢嘅樹林入面，有一座非常美嘅木造神社。
S Next to it|V is|C an empty *plot* of the same size,|D covered in white stones.=隔籬有一塊同樣大細嘅空地，鋪滿白石。
S The empty plot|V is|C waiting.=嗰塊空地等緊。

M Every twenty years,|S carpenters|V build|O the whole shrine|A again|M on the empty side.=每二十年，木匠喺吉嘅一邊將成座神社重建一次。
- Then|S the old one|V is taken down,|- and|S its wood|V is sent|A to other shrines.=跟住拆咗舊嘅嗰座，木材送去其他神社。
S They|V have done|O this|M sixty-two times,|M since the year 690.=由 690 年起，佢哋已經咁樣做咗六十二次。

M Twenty years|V is|C long enough for wood|N to *age*,|- and|C short enough for a carpenter|N to teach the next one.=二十年，足夠令木材變舊，又短得足以俾一個木匠教會下一個。
S A young helper|V becomes|C the master,|- then|C the old man who watches.=後生嘅幫手變成師傅，再變成喺隔籬望住嘅老人家。
S What is handed down|V is not|C the wood.|S It|V is|C the hands.=傳落嚟嘅唔係木，係嗰雙手。

M In 1923|S they|V even began planting|O a forest|D that will be ready in two hundred years.=1923 年，佢哋甚至開始種一片二百年後先用得着嘅樹林。
V Ask|O how old the shrine is,|- and|S you|V will get|O two right answers:|- more than 1,300 years,|- or less than twenty.=你問神社有幾多歲，會得到兩個正確答案：超過一千三百歲，或者唔到二十歲。`,
        w: [['beauty', 57, ['美', '高度', '重量'], 'a wooden shrine of great', 'beautiful 變成一樣嘢：美。'], ['plot', 8, ['一塊地', '故件事節', '陰謀'], 'empty|of the same size', '吉嘅，有大細，鋪咗石頭：一塊地。'], ['age', 35, ['變舊', '生日', '數一數'], 'Twenty years', 'age 平時係年紀，呢度係動作：慢慢變老、變舊。']],
        q: [['隔籬嘅空地有乜嘢用？', '下一次喺嗰度重建', '泊車', '種花', 3], ['點解啱啱好係二十年？', '老師傅嚟得切教下一代', '木材好平', '法例規定', 6], ['點解有兩個答案？', '做法好老，建築好新', '冇人記得', '有兩座唔同嘅廟', 10]] }
    ],
    wd: [
      { n: '廟入面廟外', w: ['temple|A|寺廟|The temple opens at six.|寺廟六點開門。', 'shrine|A|神社；神龕|We walked up to the shrine.|我哋行上神社。', 'monk|S|和尚；僧人|The monk rang the bell.|和尚敲咗鐘。', 'priest|S|神父；祭司|The priest told a joke.|神父講咗一個笑話。', 'pray|V|祈禱|They pray for rain.|佢哋祈求落雨。', 'worship|V|崇拜；敬拜|People worship here every day.|啲人每日喺呢度敬拜。', 'incense|O|香|The room smells of incense.|間房有香嘅味。', 'sacred|C|神聖嘅|This tree is sacred.|呢棵樹係神聖嘅。'] },
      { n: '過節', w: ['festival|O|節日；慶典|The festival lasts three days.|慶典為期三日。', 'lantern|O|燈籠|Carry the lantern with care.|小心拎住燈籠。', 'firework|O|煙花|One firework hit a boat.|一個煙花打中咗一條船。', 'procession|O|巡遊隊伍|The procession passed our house.|巡遊隊伍經過我哋屋企。', 'offering|O|祭品；供品|The offering was a red apple.|供品係一個紅蘋果。', 'dragon boat|O|龍舟|The dragon boat won by a nose.|嗰條龍舟僅僅勝出。', 'zodiac|O|生肖；星座|What is your zodiac animal?|你屬乜嘢生肖？', 'lunar|C|農曆嘅；月亮嘅|Lunar New Year is in February.|農曆新年喺二月。'] },
      { n: '一雙手', w: ['craftsman|S|工匠|The craftsman works alone.|嗰個工匠獨自工作。', 'carpenter|S|木匠|The carpenter made our table.|木匠做咗我哋嘅枱。', 'apprentice|S|學徒|The apprentice swept the floor.|學徒掃咗地。', 'carve|V|雕刻|He can carve a bird in an hour.|佢一個鐘可以雕一隻雀。', 'weave|V|編織|My aunt can weave a basket.|我姨媽識織籃。', 'pottery|O|陶器|The pottery is a thousand years old.|嗰件陶器有一千年。', 'bamboo|O|竹|The fence is made of bamboo.|籬笆係竹做嘅。', 'handmade|C|手工做嘅|Each one is handmade.|每一個都係手工做嘅。'] },
      { n: '傳下去', w: ['superstition|O|迷信|It is only a superstition.|嗰個只係迷信。', 'folklore|O|民間傳說|The fox is common in folklore.|狐狸喺民間傳說中好常見。', 'taboo|O|禁忌|Red ink is a taboo here.|喺呢度，紅墨水係禁忌。', 'hand down|V|傳落嚟|They hand down the tools.|佢哋將工具傳下去。', 'revive|V|令…重現；救活|We want to revive the song.|我哋想令嗰首歌重現。', 'date back|V|追溯到|Both dances date back to 1700.|兩支舞都起源喺 1700 年。', 'authentic|C|正宗嘅；真嘅|Is this soup authentic?|呢個湯正唔正宗？', 'elder|S|長者|The village elder sat first.|村中長者先坐低。'] }
    ],
    mt: { t: '節日入面嘅成塊字', tip: ['許願同整亂，都係 make', 'make 後面跟乜嘢，意思就差好遠。講英文嘅人唔係逐個字砌，係成塊講出嚟嘅。'], s: [
      ['make', '做、令', 'She closed her eyes, ___ and blew out the candles.', '佢閉上眼，許咗願，吹熄蠟燭。', [['made a wish', '許咗願'], ['made a mess', '整得一團糟'], ['made a phone call', '打咗電話']], 0, '閉上眼、吹蠟燭：中間嗰件事係許願。'],
      ['bring', '帶嚟', 'A red door is said to ___.', '聽講紅色嘅門會帶嚟好運。', [['bring an umbrella', '帶遮'], ['bring good luck', '帶嚟好運'], ['bring up a child', '養大細路']], 1, 'is said to：係傳說。門唔會帶遮。'],
      ['break', '打破', 'This year they ___ and let the girls carry the dragon.', '今年佢哋打破傳統，俾女仔抬龍。', [['broke for lunch', '停低食午飯'], ['broke the glass', '打破玻璃'], ['broke with tradition', '打破傳統']], 2, '以前唔准，今年准咗：同傳統分手。'],
      ['burn', '燒', 'At New Year, thousands of people ___ at this temple.', '新年時，幾千人喺呢座廟燒香。', [['burn incense', '燒香'], ['burn the toast', '焗焦麵包'], ['burn a lot of energy', '消耗好多體力']], 0, 'at this temple：喺廟入面燒嘅係香。'],
      ['pay', '俾', 'Once a year we go up the hill to ___ to our ancestors.', '我哋每年上山一次，向祖先致敬。', [['pay the rent', '交租'], ['pay our respects', '致敬'], ['pay in cash', '俾現金']], 1, '對祖先，俾嘅唔係錢，係敬意。'],
      ['tell', '話俾、分辨', 'An old man under the bridge will ___ for ten dollars.', '橋下有個老人家，收十元替你算命。', [['tell you a secret', '話俾你知秘密'], ['tell the time', '睇時間'], ['tell your fortune', '替你算命']], 2, '收錢、喺橋下：算命先生。'] ] },
    br: { t: '介紹傳統嘅長句', tip: ['which、that 帶嚟一塊介紹', '講傳統嘅句子鍾意一路加資料：喺邊度、由邊個、點解。每加一樣，就係一塊。'], s: [
      ['The bell | that hangs _ by the gate | is rung _ only once | a year.', '嗰個鐘|掛喺門口隔籬嘅|只會敲一次|一年', 'that hangs by the gate 話係邊個鐘。'],
      ['On the first _ night, | every _ family | puts a _ light | in the window.', '第一晚|每間人|放一盞燈|喺窗前', '時間、主角、動作、地方：四塊。'],
      ['Nobody _ remembers | why the men _ wear | their hats _ backwards.', '冇人記得|點解男人戴|帽反轉戴', 'why 帶嚟一條收埋咗嘅問題。'],
      ['What began _ as a joke | is now | the oldest _ party | in town.', '由笑話開始嘅事|而家係|最老嘅派對|喺鎮上', 'What began as a joke 成塊係主角。'],
      ['The paper _ boats, | made by _ children, | carry _ candles | out to sea.', '嗰啲紙船|由細路做嘅|載住蠟燭|出海去', '兩個逗號夾住一塊補充。'],
      ['It is _ bad luck | to give _ a clock | to someone _ you love.', '會帶嚟壞運|送鐘|俾你愛嘅人', 'It is bad luck 先講結論，後面先講做乜嘢事。'] ] },
    od: { t: '先做邊一步', tip: ['守則唔一定照次序寫', 'before、after、not until、first 先係真正嘅次序。做錯次序，喺廟入面就好尷尬喇。'], s: [
      ['Before you {ring the bell}, {throw in a coin}, but {bow} first of all.', '敲鐘之前先投硬幣，不過最先要鞠躬。', ['敲鐘', '投硬幣', '鞠躬'], [2, 1, 0], 'first of all：鞠躬最先；before 後面嘅敲鐘最後。'],
      ['You may not {eat} until the oldest person {has sat down} and {picked up her chopsticks}.', '最年長嘅人坐低、攞起筷子之後，你先可以食。', ['你開始食', '長者坐低', '長者攞起筷子'], [1, 2, 0], 'not … until：要等後面兩件事做完。'],
      ['{Light the lamp} after {closing the door}, and {make your wish} last.', '閂門之後點燈，最後許願。', ['點燈', '閂門', '許願'], [1, 0, 2], 'after closing the door：先閂門。'],
      ['They {eat the cake} that was {cut} at midnight, once the children {have found the coin} in it.', '半夜切蛋糕，細路搵到入面嘅硬幣之後，大家先食。', ['食蛋糕', '切蛋糕', '搵到硬幣'], [1, 2, 0], 'once ＝一到嗰陣：搵到硬幣，先可以食。'],
      ['The boat {is burned} on the third day, having {been carried} through the streets it {was built} in.', '船喺街上造好，抬過大街，第三日燒掉。', ['燒船', '抬住船巡遊', '造船'], [2, 1, 0], '全句倒轉寫：先造，再抬，最後燒。'],
      ['She {lit the last lantern}, {let it go} over the water and only then {began to cry}.', '佢點起最後一個燈籠，放到水上，到嗰陣先喊起嚟。', ['點燈籠', '放燈籠', '喊起嚟'], [0, 1, 2], 'only then ＝到嗰陣先：喊係最後。'] ] }
  });

  /* ═════ 第 78 站 婚禮 ═════ */
  S(78, {
    st: { n: '婚禮', can: '睇得明喜帖、祝酒詞同家族故事：邊個同邊個係乜嘢關係，大家祝福乜嘢。', st: [82], art: 's78',
      more: ['tie the knot、run in the family：成塊先有意思', '祝酒詞嘅長句，剪開嚟睇笑位', '先認識、先分手、先結婚？排出一段故事'] },
    tr: { n: '屋企人好似積木', idea: '英文嘅親戚，用幾塊積木拼出嚟：step- 係再婚帶嚟嘅，half- 係同一個爸爸或者媽媽，great- 係再上一代，-in-law 係結婚之後先有嘅。',
      ex: ['My *mother-in-law* moved in the day after the wedding.', 'in-law 係「法律上嘅」：因為結婚而有嘅媽媽。', 'after the wedding'],
      l: [
        { n: '拼出嚟嘅親戚', s: [
          ['Dad married again, so now I have a *stepsister*.', '爸爸再婚，所以我而家有一個繼姐妹。', ['再婚帶嚟嘅姐妹', '雙胞胎姐妹', '鄰居嘅女'], 'Dad married again', 'step- 係再婚帶嚟嘅。'],
          ['We share a father but not a mother: he is my *half-brother*.', '我哋同父異母，佢係我嘅半個兄弟。', ['同父異母嘅兄弟', '最矮嘅兄弟', '表兄弟'], 'share a father but not a mother', '得一半相同：同一個爸爸。'],
          ['My *great-grandfather* was born in 1898, two before Dad.', '我嘅曾祖父生喺 1898 年。', ['曾祖父', '好偉大嘅爸爸', '叔叔'], 'born in 1898', 'great- 唔係「偉大」，係再上一代。'],
          ['Her *sister-in-law* is her husband\'s twin.', '佢嘅細姑係佢老公嘅雙胞胎。', ['老公嘅姐妹', '自己嘅姐妹', '女律師'], "her husband's twin", '因為結婚先有嘅姐妹：老公嗰邊嘅。'],
          ['His *godfather* held him in church and never forgot a birthday.', '教父喺教堂抱過佢，每年都記得佢嘅生日。', ['教父', '繼父', '神父嘅仔'], 'held him in church', 'god 係神：喺教堂入面認嘅爸爸。'],
          ['She is a *grandmother* of nine at fifty, and still races bikes.', '佢五十歲已經有九個孫，仲參加單車比賽。', ['婆婆、祖母', '媽媽', '新娘'], 'of nine at fifty', 'grand- 係隔一代：細路嘅細路叫佢嘅。']] },
        { n: '由關係推出嚟', s: [
          ["My sister's son is my favourite *nephew*, and my only one.", '姐姐嘅仔係我最疼嘅外甥，都係唯一嘅一個。', ['外甥、姪兒', '哥哥', '同學'], "My sister's son", '答案就喺前面：姐姐嘅仔。'],
          ['Both his parents died at sea, so the *orphan* went to his aunt.', '佢父母都死喺海上，呢個孤兒就去咗姨母屋企。', ['孤兒', '水手', '醫生'], 'Both his parents died', '父母都唔喺度嘅細路：孤兒。'],
          ['He is sixty and still a *bachelor*; he says he likes the quiet.', '佢六十歲，仲係單身，佢話鍾意靜。', ['單身漢', '新郎', '爺爺'], 'he likes the quiet', '一個人住，鍾意靜，冇太太：單身漢。'],
          ['The king had no children, so his *heir* was a cousin in Spain.', '國王冇細路，所以繼承人係西班牙嘅表弟。', ['繼承人', '敵人', '廚師'], 'had no children', '國王死咗，邊個嚟接？繼承人。'],
          ['I have three *siblings*: two brothers and a sister.', '我有三個兄弟姐妹：兩個兄弟，一個姐妹。', ['兄弟姐妹', '細路', '寵物'], 'two brothers and a sister', '冒號後面就係解釋。'],
          ['Her *ancestors* came by ship three hundred years ago.', '佢嘅祖先三百年前搭船嚟到。', ['祖先', '子孫', '客人'], 'three hundred years ago', '三百年前嘅屋企人：祖先。']] }] },
    tx: [
      { k: 'wed', t: '喜帖', from: 'YOU ARE INVITED', head: 'Lena & Theo', pair: ['Lena', 'Theo'], cells: [['Date', 'Saturday 14 June'], ['Time', '3:00 pm'], ['Place', 'Old Mill Barn']], b: `
M Together with their families,|S Lena Hart and Theo Bell|V *request*|O the pleasure of your company|A at their wedding.=Lena Hart 同 Theo Bell 聯同雙方屋企人，誠意邀請您出席婚禮。

S Dinner and dancing|V will *follow*.|S Her uncle|V will also sing.|S We|V could not stop|O him.=之後有晚宴同跳舞。佢嘅叔叔都會唱歌，我哋阻止唔到。
- Dress:|- anything but white.|S The dog|V is|C the only *exception*.=服裝：乜嘢都可以，除咗白色。得嗰隻狗例外。

V Please reply|M by 1 May|- and|V tell|I us|O about any allergies.=請喺 5 月 1 日前回覆，並話俾我哋知有冇過敏。
S Your presence|V is|C the only present we need.|- But|S we|V do not own|O a kettle.=你嚟就係最好嘅禮物。不過，我哋冇水煲。`,
        w: [['request', 46, ['邀請、請求', '拒絕', '唱出'], 'your company at their wedding', '喜帖嘅正式講法：請你嚟。company 唔係公司，係「陪伴」。'], ['follow', 23, ['跟住就係', '取消', '提早'], 'Dinner and dancing', '婚禮之後嘅節目：跟住嚟。'], ['exception', 14, ['例外', '主角', '顏色'], 'anything but white', '人人唔准着白，得佢可以：例外。']],
        q: [['客人唔可以着乜嘢？', '白色', '紅色', '牛仔褲', 2], ['幾時之前要回覆？', '5 月 1 日', '6 月 14 日', '下晝三點', 3], ['最後一句其實想講乜嘢？', '想收一個水煲做禮物', '唔好帶禮物', '婚禮上冇茶', 4]] },
      { k: 'talk', t: '邊個係邊個？', av: 'f1', pic: 'mptree question', vo: 'fm', b: `
A>- So|S who|V is|C the lady in purple?=紫色衫嗰位女士係邊個？
B>- That|V 's|C my *stepmother*.|M Next to her|V is|S my mother.=嗰個係我繼母。隔籬嗰位係我媽媽。
A>S They|V 're *laughing*|M together!=佢哋一齊大笑！
B>S They|V get on|M very well.|S They both|V know|O my father.=佢哋好合得嚟。兩個都好了解我爸爸。
A>- And|S the boy under the table?=枱下面嗰個男仔呢？
B>S My *half-brother*.|S He|V 's looking for|O his other half-brother's shoe.=我同父異母嘅弟弟。佢搵緊佢另一個半兄弟嘅鞋。
A>V Wait.|V Is|S that one|C your brother too?=等一等。嗰個都係你兄弟呀？
B>- No.|- Yes.|V Let|I me|V draw|I you|O a map.=唔係。係。我畫張地圖俾你啦。
A>- And|S the man with the guitar?=攞結他嗰個男人呢？
B>- No idea.|S He|V comes|A to every wedding.=唔知。每場婚禮佢都會嚟。`,
        w: [['stepmother', 78, ['繼母', '外婆', '老師'], 'Next to her is my mother', '媽媽喺隔籬，呢位係爸爸後來娶嘅。'], ['laughing', 10, ['大笑', '嗌交', '喊'], 'They get on very well', '佢哋好合得嚟：喺一齊笑。'], ['half-brother', 78, ['半個兄弟', '狗仔', '同學'], 'under the table', '同一個爸爸，唔同嘅媽媽。']],
        q: [['佢嘅媽媽同繼母關係點樣？', '好好', '唔講嘢', '互相唔認識', 3], ['佢點解要畫地圖？', '屋企人關係太複雜', '客人迷咗路', '想介紹餐廳', 7], ['攞結他嘅男人係邊個？', '冇人知', '新郎嘅爸爸', '佢嘅叔叔', 9]] },
      { k: 'news', t: '婚紗點解係白色？', head: 'Why Is It White?', pic: 'crown ring', b: `
M Two hundred years ago,|S most brides|V did not wear|O white.=二百年前，大部分新娘唔着白色。
S They|V wore|O their best dress,|D whatever colour it was,|- and|V wore|O it|M again on Sunday.=佢哋着自己最好嘅裙，乜嘢顏色都可以，星期日再着。
S White|V was|C hard to *wash*.=白色好難洗。

M On 10 February 1840,|S Queen Victoria|V married|O Prince Albert|M in white satin.=1840 年 2 月 10 日，維多利亞女王着住白色緞子，嫁俾亞伯特親王。
S She|V chose|O white|N to show off the *lace*,|D which was made by hand in Devon.=佢揀白色，係為咗襯托花邊，嗰啲花邊係喺 Devon 手工做嘅。
S The lace makers there|V were losing|O their work,|- and|S the queen's order|V saved|O them.=嗰度做花邊嘅人正失去工作，女王嘅訂單救咗佢哋。

S She|V was not|C the first bride in white.=佢唔係第一個着白色嘅新娘。
- But|S her picture|V travelled|A around the world,|- and|S everyone|V wanted|N to *look like* a queen.=但係佢嘅畫像傳遍世界，人人都想好似女王咁。
S Today a white dress|V is worn|M once,|- and|S nobody|V minds|O the washing.=今日白色婚紗只着一次，冇人再介意難洗。`,
        w: [['wash', 13, ['洗', '搵到', '賣'], 'White was hard to', '白色容易污糟，難喺邊度？難洗。'], ['lace', 26, ['花邊', '鞋帶', '皇冠'], 'made by hand', '裙上手工做嘅裝飾。鞋帶都叫 lace，但係呢度講嘅係婚紗。'], ['look like', 7, ['睇落好似', '望住', '搵'], 'a queen', '人人學佢着白色：想似佢。']],
        q: [['以前嘅新娘通常着乜嘢？', '自己最好嘅一條裙', '一定係紅色', '問人借嘅裙', 1], ['女王點解揀白色？', '想襯托花邊', '白色最平', '媽媽要求', 4], ['點解後來人人都着白？', '見到女王嘅畫像', '法例規定', '洗衣機出現咗', 7]] },
      { k: 'speech', t: '伴郎致詞', from: 'THE BEST MAN', head: 'Theo and the Umbrella', pic: 'cup umbrella', b: `
- Good evening.|S I|V am|C Max.|S I|V have known|O Theo|M since we were six,|- and|S I|V have|O photos.=大家好，我係 Max。我六歲就認識 Theo，而且我有照片。

S Theo|V met|O Lena|A at a bus stop|M in the rain.=Theo 喺雨中嘅巴士站遇到 Lena。
S He|V *offered*|I her|O his umbrella.|S She|V said|O yes.|S His bus|V came,|- and|S he|V *let* it go.=佢將把遮俾咗佢。佢話好。佢嘅車嚟咗，佢由得佢開走。
S He|V let|O four buses|V go.=佢俾四班車開走咗。

S He|V came|A home|M soaking wet|- and|V said:|S "Max,|S I|V lost|O my umbrella."=佢濕透咗返嚟，話：「Max，我唔見咗遮。」
S I|V have never seen|O a man so *pleased* about an umbrella.=我從來未見過有人為一把遮咁開心。

- Lena,|V may|S you both|V always have|O rain,|- and|M never quite enough umbrellas.=Lena，願你哋成日遇到雨，而遮永遠差少少。
V Please raise|O your glasses:|- to one umbrella!=請舉杯：敬嗰一把遮！`,
        w: [['offered', 26, ['主動俾', '搶走', '賣俾'], 'She said yes', '佢話「好」：佢先開口，將把遮俾佢。'], ['let', 23, ['由得佢', '叫停', '登上'], 'four buses go', '車嚟咗，佢唔上，望住佢走。'], ['pleased', 15, ['開心嘅', '嬲嘅', '驚嘅'], 'I lost my umbrella', '唔見咗遮，但唔係唔開心：因為遇到咗佢。']],
        q: [['Theo 點解俾四班車走咗？', '想同 Lena 一齊耐啲', '冇錢', '車上太擠', 3], ['佢嘅遮去咗邊度？', '俾咗 Lena', '留喺巴士上', '俾風吹走', 2], ['伴郎祝佢哋乜嘢？', '成日要共用一把遮', '永遠好天氣', '買一把大遮', 6]] },
      { k: 'feat', t: '過關：一條裙，十一個新娘', from: 'FAMILY STORIES', head: 'One Dress, Eleven Brides', sub: 'A wedding dress that would not retire', by: 'June Alder', pic: 'elevenbrides', pull: 'It needed 200 hours of care.', b: `
M In 1895,|S a young woman named Mary Lowry Warren|V got married|A in Buffalo, New York.=1895 年，一位叫 Mary Lowry Warren 嘅後生女子，喺紐約州水牛城結婚。
S Her dress|V was|C satin,|M with huge *sleeves*,|D the fashion of the day.=佢嘅裙係緞子做嘅，袖子好大，係當時嘅潮流。
S She|V could not have guessed|N that it would *outlive* her.=佢一定估唔到，嗰條裙比佢仲長命。

S Her granddaughters|V wore|O it.|- Then|S cousins and great-granddaughters.=佢嘅孫女着過佢，跟住係表姐妹同曾孫女。
M Each time|S someone|V took|O it|A in|- or|V let|O it|A out,|- and|S the dress|V went on.=每一次，有人將佢改窄或者放闊，裙又繼續下去。

M By 2015,|S ten brides|V had worn|O it,|- and|S it|V was falling to *pieces*.=到 2015 年，已經有十個新娘着過佢，佢就快散喇。
S The eleventh|V was|C the first bride's great-great-granddaughter.=第十一個，係第一位新娘嘅玄孫女。
S A dressmaker|V spent|O 200 hours|M mending it,|M and made new sleeves.=裁縫用咗二百個鐘補返佢，仲做咗新嘅袖子。

S The dress|V is|C no longer white,|- but|C the colour of weak tea.=嗰條裙唔再係白色，變成咗淡茶嘅顏色。
S Nobody in the family|V minds.=屋企冇人介意。
M When she puts it on,|S a bride|V is never|C the only one|A in it.=新娘着上佢嗰陣，裙入面從來唔止佢一個人。`,
        w: [['sleeves', 26, ['袖子', '鈕', '鞋'], 'Her dress', '裙上面可以好大嘅一部分，後來仲要重新做。'], ['outlive', 76, ['活得比…長', '住喺出面', '唔同…美'], '1895|By 2015', 'out- 係勝過：裙比人活得更加久。'], ['pieces', 26, ['碎塊', '和平', '衣架'], 'ten brides had worn it', '着咗一百二十年：就快散開一嚿嚿。']],
        q: [['第一位新娘幾時結婚？', '1895 年', '1995 年', '2015 年', 0], ['第十一個新娘係第一個嘅咩人？', '玄孫女', '女', '妹妹', 6], ['最後一句係乜嘢意思？', '以前嘅新娘都好似陪住佢', '裙太大', '有兩個新娘', 10]] }
    ],
    wd: [
      { n: '婚禮上', w: ['bride|S|新娘|The bride was an hour late.|新娘遲到咗一個鐘。', 'bridesmaid|S|伴娘|The bridesmaid held the ring.|伴娘攞住戒指。', 'best man|S|伴郎|The best man lost the ring.|伴郎唔見咗戒指。', 'vow|O|誓言|He forgot his vow.|佢唔記得咗誓言。', 'veil|O|頭紗|The wind took her veil.|風將佢嘅頭紗吹走咗。', 'toast|O|祝酒|I want to make a toast.|我想祝酒。', 'honeymoon|O|蜜月|They spent their honeymoon in a tent.|佢哋喺帳篷入面度蜜月。', 'engagement|O|訂婚|Their engagement lasted ten years.|佢哋訂婚十年先結婚。'] },
      { n: '親戚', w: ['niece|S|姪女；外甥女|My niece is older than me.|我嘅姪女比我大。', 'nephew|S|姪兒；外甥|My nephew collects stones.|我嘅外甥收集石頭。', 'stepmother|S|繼母|Her stepmother taught her to drive.|佢嘅繼母教佢揸車。', 'mother-in-law|S|奶奶；外母|My mother-in-law cooks for ten.|我奶奶煮十個人嘅飯。', 'spouse|S|配偶|Your spouse may come too.|你嘅配偶都可以嚟。', 'relative|S|親戚|A distant relative sent flowers.|一位遠房親戚送嚟咗花。', 'guardian|S|監護人|Her guardian signed the form.|佢嘅監護人簽咗表格。', 'godmother|S|教母；乾媽|My godmother sends me socks.|我嘅教母寄襪俾我。'] },
      { n: '合得嚟、合唔嚟', w: ['get along|V|合得嚟|We get along like old friends.|我哋好似老朋友一樣合得嚟。', 'ask out|V|約（人）出去|He wants to ask out the baker.|佢想約嗰位麵包師出去。', 'make up|V|和好|They fight and make up daily.|佢哋每日嗌交，每日和好。', 'break up|V|分手|Did they break up again?|佢哋又分咗手呀？', 'fall out|V|鬧翻|Never fall out over money.|唔好為咗錢鬧翻。', 'drift apart|V|慢慢疏遠|Some friends drift apart.|有啲朋友會慢慢疏遠。', 'divorce|O|離婚|The divorce was quick and quiet.|離婚辦得又快又靜。', 'devoted|C|深愛嘅；忠誠嘅|He is a devoted father.|佢係個好愛細路嘅爸爸。'] },
      { n: '心入面嘅感覺', w: ['overjoyed|C|非常開心嘅|Grandpa was overjoyed.|外公開心到極。', 'heartbroken|C|心碎嘅|She was heartbroken for a week.|佢心碎咗一星期。', 'sentimental|C|多愁善感嘅|I get sentimental at weddings.|我喺婚禮上會好感觸。', 'nostalgic|C|懷舊嘅|Old songs make me nostalgic.|舊歌令我懷念以前。', 'bittersweet|C|又苦又甜嘅|It was a bittersweet day.|嗰個係又苦又甜嘅一日。', 'embrace|V|擁抱；接受|They embrace at the station.|佢哋喺車站擁抱。', 'grieve|V|哀悼；傷心|Give them time to grieve.|俾佢哋時間去傷心。', 'affection|O|鍾意；感情|He shows affection with food.|佢用食物表達感情。'] }
    ],
    mt: { t: '婚禮上嘅成塊字', tip: ['打結就係結婚', 'tie the knot 逐個字睇係「打結」，成塊睇係「結婚」。越熟嘅講法，越要成塊記。'], s: [
      ['tie', '綁', 'They ___ in a tiny church last June.', '佢哋舊年六月喺一間細教堂結婚。', [['tied the knot', '結咗婚'], ['tied their shoelaces', '綁好鞋帶'], ['tied for first place', '並列第一']], 0, '兩個人、教堂：係結婚，唔係綁鞋帶。'],
      ['propose', '提出', 'The best man stood up and ___ to the bride and groom.', '伴郎企起身，向新人祝酒。', [['proposed a new law', '提出新法例'], ['proposed a toast', '提議祝酒'], ['proposed a price', '開咗一個價']], 1, '婚宴上伴郎企起身：祝酒。'],
      ['throw', '拋', 'After the speeches, the bride turned round and ___.', '致詞之後，新娘轉過身，拋出花球。', [['threw a party', '開派對'], ['threw it in the bin', '掉入垃圾桶'], ['threw the bouquet', '拋花球']], 2, '新娘轉過身，唔睇後面：拋花球。'],
      ['run', '跑', 'Big ears ___; just look at Grandpa.', '大耳仔係遺傳嘅，睇吓外公就知。', [['run in the family', '家族遺傳'], ['run a red light', '衝紅燈'], ['run out of time', '時間唔夠']], 0, '睇吓外公：一代傳一代。'],
      ['tell', '話俾、分辨', 'Even their father cannot ___ without their name tags.', '冇名牌，連爸爸都分唔出嗰對雙胞胎。', [['tell the time', '睇時間'], ['tell the twins apart', '分得出嗰對雙胞胎'], ['tell a lie', '講大話']], 1, '要靠名牌先認得：兩個人一模一樣。'],
      ['keep', '保持', 'We ___ for thirty years, mostly by postcard.', '三十年嚟，我哋一直保持聯絡，多數靠明信片。', [['kept quiet', '保持靜'], ['kept a cow', '養咗一頭牛'], ['kept in touch', '保持聯絡']], 2, '寄明信片三十年：保持聯絡。'] ] },
    br: { t: '祝酒詞嘅長句', tip: ['笑位喺最後一塊', '講者會喺笑位之前停一停。嗰個停嘅位置，就係剪開嘅位置。'], s: [
      ['The man | she had _ met | at the bus _ stop | turned out | to be her _ boss.', '嗰個男人|佢遇到嘅|喺巴士站|原來|係佢嘅老細', '最後一塊 to be her boss 先係笑位。'],
      ['My _ grandmother, | who has buried _ three husbands, | says | love is _ simple.', '我外婆|送走咗三個老公嘅|講|愛情好簡單', '逗號夾住嘅嗰塊係補充。'],
      ['Whatever _ happens, | never go _ to bed | without saying _ good night.', '無論發生乜嘢事|唔好上牀|冇講晚安', 'go to bed 係一塊；without 帶住後面嗰塊。'],
      ['The ring | he had hidden _ in the cake | was eaten | by the _ dog.', '嗰隻戒指|佢收埋喺蛋糕入面嘅|俾食咗|俾嗰隻狗', 'he had hidden in the cake 話係邊隻戒指。'],
      ['I have known _ them both | since the _ day | they stopped _ speaking | to each other.', '我認識佢哋兩個|由嗰日起|佢哋唔再講嘢|跟對方', 'since the day 後面，再話係邊一日。'],
      ['May your _ house | always be _ too small | to hold _ all your friends.', '願你哋嘅屋企|永遠都太細|裝唔晒所有朋友', 'too small to hold ＝太細，裝唔晒。係祝福。'] ] },
    od: { t: '一段感情嘅先後', tip: ['愛情故事最鍾意倒轉講', '見到 had、by the time、years before，就知要返到以前。先搵最早嗰一刻。'], s: [
      ['They {got married} ten years after they {broke up}. They {had met} at school.', '佢哋分手十年之後結咗婚。兩個人係喺學校認識嘅。', ['結婚', '分手', '認識'], [2, 1, 0], 'had met 最早；after 後面嘅分手喺結婚之前。'],
      ['By the time he {proposed}, she {had already bought the dress} and {booked the hall}.', '佢求婚嗰陣，佢已經買好裙，都訂好場地。', ['求婚', '買裙', '訂場地'], [1, 2, 0], 'By the time ＋ had already：佢一早就準備好喇。'],
      ['She {kept the letter} he {had written} for sixty years, and {read it aloud} at his funeral.', '佢寫嘅信，佢收藏咗六十年，喺佢嘅葬禮上讀咗出嚟。', ['收藏信', '寫信', '讀出嚟'], [1, 0, 2], 'had written 最早；讀出嚟係最後。'],
      ['He {did not know} the baby was his nephew until his sister {phoned}. He {had held him} on the train.', '姐姐打電話嚟，佢先知嗰個 BB 係外甥。佢喺火車上抱過佢。', ['知係外甥', '姐姐打電話', '喺火車抱過佢'], [2, 1, 0], 'not … until：電話嚟咗先知；抱佢係更加早嘅事。'],
      ['Before the wedding {began}, the ring {was dropped}, and the priest {found it} in his shoe.', '婚禮開始之前，戒指跌咗，神父喺鞋入面搵到佢。', ['婚禮開始', '戒指跌咗', '神父搵到'], [1, 2, 0], 'Before 後面嘅婚禮最遲。'],
      ['They {danced} until the band {went home}, and then they {hummed}.', '佢哋跳舞跳到樂隊返屋企，跟住就自己哼歌。', ['跳舞', '樂隊返屋企', '自己哼歌'], [0, 1, 2], 'until 係「直到」：跳住跳住，樂隊走咗，再哼歌。'] ] }
  });
})(window.ENG_ROUTE);
