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
    st: { n: '球場', can: '看得懂體育新聞、直播和球隊通告：誰贏了、贏多少、怎樣贏。', st: [77], art: 's73',
      more: ['英文是一塊塊記的：看場合，選對整塊', '長句斷在哪裏？剪對位置就看得明白', '句子先說的，不一定先發生'] },
    tr: { n: '看比數猜動詞', idea: '體育新聞很少只寫 won，會換一個動詞，說出「怎樣贏」：大勝、險勝、反敗為勝。不用查字典，看看比數和時間就知道。',
      ex: ['The home side was *hammered* 9–1.', 'hammer 是鎚子。九比一，被人鎚了九下：慘敗。', '9–1'],
      l: [
        { n: '怎樣贏、怎樣輸', s: [
          ['Harbour *thrashed* Rovers 7–0 on Saturday.', '星期六，Harbour 以七比零大勝 Rovers。', ['大勝', '打成平手', '邀請'], '7–0', '七比零，差很遠：大勝。'],
          ['They *edged* the final 3–2 in the last second.', '他們在最後一秒，以三比二險勝。', ['險勝', '慘敗', '取消'], '3–2|in the last second', 'edge 是邊緣：只贏一點點。'],
          ['Four goals behind, the girls *fought back* and won 5–4.', '落後四球，女孩子反擊，最後贏五比四。', ['反擊', '回家', '放棄'], 'Four goals behind|won 5–4', '本來落後，最後贏了：中間一定有反擊。'],
          ['The teams *tied* 1–1, so both of them got a cup.', '兩隊一比一打成平手，所以都拿到獎盃。', ['打成平手', '綁起來', '打架'], '1–1|both of them got a cup', '分數一樣，大家都有獎：平手。'],
          ['He *cruised* to the line, waving at his mother.', '他輕鬆地跑到終點，還向媽媽揮手。', ['輕鬆地跑', '拼命地爬', '跑錯了路'], 'waving at his mother', '還有空揮手：很輕鬆。cruise 本來是坐遊輪。'],
          ['The champion *crashed out* in round one and flew home.', '冠軍第一圈就出局，坐飛機回家了。', ['很早就出局', '撞車受傷', '拿了大獎'], 'in round one|flew home', '第一圈就回家：出局。out 是離開。']] },
        { n: '身體和聲音', s: [
          ['He *clutched* his knee and could not get up.', '他緊緊抱着膝蓋，站不起來。', ['緊緊抓住', '輕輕拍打', '看也不看'], 'his knee|could not get up', '膝蓋很痛，手會怎樣？緊緊抓住。'],
          ['She crossed the line and *fainted*; two doctors ran to her.', '她衝線之後暈倒，兩個醫生跑過去。', ['暈倒了', '大笑了', '跳起舞來'], 'two doctors ran to her', '要醫生跑過去：她暈了。'],
          ['The whole stadium *erupted* when the ball hit the net.', '球一入網，全場爆出歡呼。', ['爆出歡呼', '睡着了', '關了燈'], 'when the ball hit the net', '火山爆發也叫 erupt：全場一起大叫。'],
          ['The fans *jeered* at the referee and threw paper cups.', '球迷向球證喝倒采，還扔紙杯。', ['喝倒采', '拍手叫好', '請吃飯'], 'threw paper cups', '連紙杯也扔出去：很不滿。'],
          ['He was *panting* so hard that he could not speak.', '他喘得很厲害，說不出話來。', ['喘氣', '微笑', '打瞌睡'], 'so hard|could not speak', '剛跑完，說不出話：喘氣。'],
          ['The keeper *punched* the ball away with both hands.', '守門員用雙拳把球打走。', ['用拳頭打', '用口吹', '用腳踢'], 'with both hands', '用手，而且球飛走了：用拳頭打。']] }] },
    tx: [
      { k: 'match', t: '市盃決賽直播', from: 'CITY SPORT LIVE', head: 'City Cup Final', teams: [['Harbour', 2], ['Rovers', 1]], mins: ["1'", "23'", 'HT', "67'", "90'", 'FT'], b: `
S The *referee*|V blows|O her whistle|- and|S we|V are off!=球證吹哨，比賽開始！
S Thirty thousand people|V are singing|M in the rain.=三萬人在雨中唱歌。

- Goal!|S Rovers|V lead|M by one.=入球！Rovers 領先一球。
S That|V was|C by far the best goal of the season.=那是全季最精彩的入球，沒有別的比得上。

- Half-time.|S Harbour|V have had|O one shot,|- and|S it|V hit|O a pigeon.=半場。Harbour 只射過一次門，還射中了一隻鴿子。

S Harbour|V *bring on*|O Ada Lam,|D who is seventeen.=Harbour 換上十七歲的 Ada Lam。
M Two minutes later|S she|V scores.|- One each!=兩分鐘後她入球。一比一！

S The Rovers goalkeeper|V *slips*|A in the mud,|- and|S the ball|V rolls|M slowly|A over the line.=Rovers 的守門員在泥濘裏滑倒，球慢慢滾過了線。

S Harbour|V win|M by a single goal.=Harbour 只贏一球。
S The pigeon|V is|C fine.=那隻鴿子沒事。`,
        w: [['referee', 26, ['球證', '守門員', '觀眾'], 'blows her whistle', '在球場吹哨的人：球證。'], ['bring on', 25, ['換人上場', '帶回家', '趕出場'], 'Two minutes later she scores', '兩分鐘後她就入球：剛剛才上場。'], ['slips', 54, ['滑倒', '睡着', '大叫'], 'in the mud', '地上是泥濘，球就滾了進去：他滑倒。']],
        q: [['上半場 Harbour 踢得怎樣？', '只射過一次門', '入了兩球', '換了守門員', 4], ['誰替 Harbour 追成平手？', '十七歲的 Ada Lam', '守門員', '那隻鴿子', 6], ['最後一球是怎樣入的？', '守門員滑倒，球滾過線', '一腳很大力的射門', '球證送的十二碼', 7]] },
      { k: 'talk', t: '不要告訴我比數！', av: 'boss', pic: 'phone ball', vo: 'mg', b: `
A>V Don't tell|I me|O the score!|S I|V recorded|O the match.=不要告訴我比數！我錄了球賽。
B>S My lips|V are|C *sealed*.=我一個字都不說。
A>S I|V 've been avoiding|O my phone|M all day.=我整天都不敢看電話。
B>- Good.|V Make sure|N you watch until the very end.=好。你一定要看到最後。
A>- Why?|V Does|S something|V happen?=為什麼？最後有事發生？
B>- No!|S Some people|V *switch off*|M early,|- that's all.=不是！只不過有些人會早早關電視。
A>- So|S it|V is|C *close*.=那即是比數很接近。
B>S I|V said|O nothing.=我什麼都沒說。
A>S We|V win,|- don't we?=我們贏了，對不對？
B>- Only|M by one.|- Oh no.=只贏一球。糟了。`,
        w: [['sealed', 17, ['封住了的', '受傷了的', '塗了紅色的'], 'I said nothing', 'seal 是把信封好。嘴巴封住了，就不會說出去。'], ['switch off', 25, ['關電視', '轉去別台', '調大聲'], 'watch until the very end', '和「看到最後」相反：早早關掉。'], ['close', 8, ['很接近的', '關了門的', '很貴的'], 'Only by one', '不是「關」。只差一球：很接近。']],
        q: [['他為什麼不看電話？', '怕知道比數', '電話壞了', '工作太忙', 0], ['朋友不小心說了什麼？', '贏多少球', '誰受了傷', '球賽改了時間', 9], ['由哪一句，他猜到比數接近？', '叫他看到最後', '說球證很差', '說沒有人入球', 3]] },
      { k: 'news', t: '交通燈想出來的卡', head: 'An Idea from a Traffic Light', pic: 'card light', b: `
M In 1966,|S a player|V was *sent off*|A at the World Cup|- but|V would not leave.=1966 年世界盃，一名球員被趕出場，卻不肯走。
S He|V spoke|O Spanish|- and|S the referee|V spoke|O German.=他說西班牙文，球證說德文。
S Nobody in the *stadium*|V was|C sure|N what was going on.=球場裏沒有人清楚發生什麼事。

S Ken Aston,|D the man in charge of the referees,|V drove|A home,|M still thinking about it.=負責管理球證的 Ken Aston 開車回家，還在想這件事。
A In front of him,|S a traffic light|V turned|C yellow, then red.=前面的交通燈轉黃，再轉紅。
S Yellow|V could mean|O "*take it easy*",|- and|S red|V could mean|O "you are off".=黃色可以是「冷靜點」，紅色可以是「你要離場」。

S The cards|V were first used|A at the 1970 World Cup in Mexico.=這兩張卡在 1970 年墨西哥世界盃首次使用。
S Many languages, one pocket:|S everybody|V understood.=很多種語言，一個口袋：人人都明白。`,
        w: [['sent off', 25, ['被趕出場', '被寄出去', '受了重傷'], 'would not leave|you are off', '他不肯走：即是有人叫他離場。off 是離開。'], ['stadium', 26, ['球場', '醫院', '機場'], 'World Cup', '世界盃在哪裏踢？可以坐很多人的球場。'], ['take it easy', 17, ['冷靜點', '拿走它吧', '這很容易'], 'Yellow could mean', '黃燈叫你慢下來：冷靜點。']],
        q: [['那名球員為什麼不走？', '聽不懂球證說什麼', '他是隊長', '比賽已經完了', 1], ['這個主意由哪裏來？', '交通燈的顏色', '一本字典', '球衣的顏色', 4], ['紅黃卡什麼時候開始用？', '1970 年', '1966 年', '1916 年', 6]] },
      { k: 'notice', t: '不准跑的足球', from: 'RIVERSIDE SPORTS CENTRE', head: 'WALKING FOOTBALL', pic: 'ball shoe', b: `
S You|V loved|O football.|S Your knees|V did not.=你很愛足球，你的膝蓋卻不愛。
V Come back|- and|V play|M at walking speed.=回來吧，用走路的速度踢。
- The rules:=規則：
V Do not run.|S *Jogging*|V counts as|O running.=不可以跑。慢慢跑也當是跑。
S The ball|V must stay|A below waist height.=球不可以高過腰。
S Anyone caught running|V *gives away*|O a free kick.=被發現在跑的人，要送對方一個自由球。
- No *tackling* from behind:|S we|V all have|O work|M on Monday.=不准由後面搶球：星期一大家都要上班。
S The average age|V is|C sixty-four.|S Our best striker|V is|C eighty.=平均年齡六十四歲。我們最好的前鋒八十歲。
V Join|O us|M every Thursday at ten.|S The first game|V is|C free,|- and|S the tea|V is|C hot.=逢星期四早上十點，歡迎加入。第一場免費，還有熱茶。`,
        w: [['Jogging', 26, ['慢跑', '射門', '休息'], 'counts as running', '當是跑，但是另一個字：慢慢跑。'], ['gives away', 25, ['白白送給對方', '丟進垃圾桶', '收起來'], 'caught running|a free kick', '犯了規，對手就得到自由球：是你送出去的。'], ['tackling', 26, ['搶球', '聊天', '唱歌'], 'from behind', '由後面來、會令人受傷的動作：搶球。']],
        q: [['這種足球最重要的規則是什麼？', '不准跑', '不准說話', '一定要戴頭盔', 3], ['為什麼不准由後面搶球？', '星期一還要上班', '球會破', '球證看不見', 6], ['第一次參加要付多少？', '不用錢', '六十四元', '八十元', 8]] },
      { k: 'feat', t: '過關：跑了五十四年的馬拉松', from: 'SPORT AND PEOPLE', head: 'The Longest Marathon', sub: 'He stopped for a drink in 1912 and finished in 1967', by: 'Leo Marsh', pic: 'kanak', pull: 'Along the way, I got married.', b: `
M In 1912,|S Shizo Kanakuri|V took|O eighteen days|N to reach Stockholm by ship and train.=1912 年，金栗四三先坐船、再坐火車，用了十八天才到斯德哥爾摩。
S He|V was|C one of the first two athletes|D that Japan ever sent to the Olympics.=他是日本第一次派去奧運的兩名選手之一。
M On the day of the marathon,|S it|V was|C terribly hot,|- and|S dozens of runners|V *dropped out*.=馬拉松那天非常炎熱，幾十名跑手中途退出。

M After some sixteen miles,|S Kanakuri|V *stumbled*|A into a garden party|- and|V drank|O orange juice|M for an hour.=跑了大約十六英里，金栗腳步不穩地走進一個花園派對，喝了一小時橙汁。
- Then,|M too *ashamed* to tell anyone,|S he|V went|A home to Japan.=之後他覺得丟臉，沒有告訴任何人，就回日本去了。
S Sweden|V put|O him|A on its list of missing people.=瑞典把他放進失蹤人士名單。

M Half a century later,|S a reporter|V found|O him|A in Japan,|M teaching geography.=半個世紀之後，記者在日本找到他，他在教地理。
M In March 1967,|M at seventy-five,|S he|V came back|- and|V crossed|O the finish line.=1967 年 3 月，七十五歲的他回來衝過終點線。
S His time|V was|C 54 years, 8 months, 6 days and a few hours.=他的時間是五十四年八個月零六日，再加幾個小時。
O "It was a long trip,"|S he|V said.|M "Along the way,|S I|V got married,|V had|O six children and ten grandchildren."=「這段路很長，」他說，「途中我結了婚，有了六個孩子和十個孫。」`,
        w: [['dropped out', 25, ['中途退出', '掉了東西', '跑在最前'], 'terribly hot', '太熱了，跑不下去。out 是離開比賽。'], ['stumbled', 54, ['腳步不穩地走', '唱着歌走', '開車'], 'After some sixteen miles', '大熱天跑了十六英里，腳會怎樣？'], ['ashamed', 23, ['覺得丟臉的', '很興奮的', '很口渴的'], 'to tell anyone', '不敢告訴任何人，自己回家：覺得丟臉。']],
        q: [['1912 年他為什麼沒有跑完？', '走進派對喝橙汁', '走錯了路', '跌斷了腳', 3], ['瑞典人當時以為他怎樣了？', '失蹤了', '得了冠軍', '不想回家', 5], ['他最後那句話好笑在哪裏？', '把五十四年當成一段路', '說橙汁不好喝', '說自己跑得很快', 9]] }
    ],
    wd: [
      { n: '場上的人', w: ['referee|S|球證|The referee showed a red card.|球證出示紅牌。', 'spectator|S|觀眾|Every spectator stood up.|每個觀眾都站了起來。', 'substitute|S|後備球員|The substitute scored twice.|後備球員入了兩球。', 'goalkeeper|S|守門員|Our goalkeeper is very tall.|我們的守門員很高。', 'teammate|S|隊友|She passed to a teammate.|她把球傳給隊友。', 'athlete|S|運動員|An athlete must sleep well.|運動員要睡得好。', 'amateur|S|業餘的人|He is an amateur, not a pro.|他是業餘的，不是職業的。', 'underdog|S|不被看好的一方|Everyone loves an underdog.|人人都愛不被看好的那個。'] },
      { n: '輸贏', w: ['trophy|O|獎盃|The trophy is on the shelf.|獎盃在架上。', 'medal|O|獎牌|She won a silver medal.|她贏了一面銀牌。', 'league|O|聯賽|They are top of the league.|他們是聯賽榜首。', 'tournament|O|錦標賽|The tournament lasts a week.|錦標賽為期一星期。', 'semi-final|O|準決賽|We lost in the semi-final.|我們在準決賽輸了。', 'podium|A|頒獎台|He cried on the podium.|他在頒獎台上哭了。', 'victory|O|勝利|It was a famous victory.|那是一場有名的勝利。', 'half-time|M|半場|It was 0–0 at half-time.|半場時是零比零。'] },
      { n: '身體在動', w: ['sprint|V|短跑；全速跑|She can sprint like the wind.|她可以跑得像風一樣快。', 'tackle|V|搶球|Do not tackle from behind.|不要由後面搶球。', 'dribble|V|帶球；運球|He can dribble past anyone.|他帶球過得了任何人。', 'bounce|V|彈起|The ball will not bounce.|這個球彈不起來。', 'warm up|V|熱身|Always warm up before a game.|比賽前一定要熱身。', 'stretch|V|拉筋|Stretch your legs first.|先拉一拉腿。', 'cheer|V|歡呼；打氣|We cheer for both teams.|我們為兩隊打氣。', 'sweat|V|流汗|I sweat even in winter.|我連冬天也會流汗。'] },
      { n: '球場和裝備', w: ['stadium|A|大球場|The stadium was full.|大球場坐滿了人。', 'whistle|O|哨子|She blew the whistle.|她吹響了哨子。', 'racket|O|球拍|My racket is broken.|我的球拍壞了。', 'scoreboard|O|記分牌|Look at the scoreboard!|看看記分牌！', 'stamina|O|耐力|Swimming builds stamina.|游泳可以練耐力。', 'cramp|O|抽筋|I got cramp in my foot.|我的腳抽筋。', 'sprain|O|扭傷|It is only a sprain.|只是扭傷。', 'marathon|O|馬拉松|A marathon is 42 km long.|馬拉松長 42 公里。'] }
    ],
    mt: { t: '運動新聞的整塊字', tip: ['整塊記，不要逐字拼', '三塊都是真的英文，不過場合不同。看清楚句子在說什麼，再選那一塊。win 會跟獎盃，也會跟人心。'], s: [
      ['win', '贏', 'Harbour ___ for the first time in forty years.', 'Harbour 四十年來第一次捧盃。', [['won the cup', '贏了獎盃'], ['won her heart', '贏得她的心'], ['won the argument', '辯贏了']], 0, '說的是球隊，而且等了四十年：獎盃。'],
      ['lose', '失去', 'She ___ on the ice and sat down hard.', '她在冰上失去平衡，重重坐在地上。', [['lost her job', '失業了'], ['lost her balance', '失去平衡'], ['lost her temper', '發了脾氣']], 1, '冰很滑，結果坐在地上：平衡沒有了。'],
      ['break', '打破', 'He ___ by two seconds.', '他快了兩秒，打破了紀錄。', [['broke the law', '犯了法'], ['broke his promise', '不守諾言'], ['broke the record', '打破紀錄']], 2, 'by two seconds 說快了多少：是紀錄。'],
      ['take', '拿、做', 'The captain ___ and scored from eleven metres.', '隊長主射十二碼，射入了。', [['took the penalty', '主射十二碼'], ['took a nap', '小睡了一會'], ['took a photo', '拍了一張照片']], 0, '後面有 scored：是射球。十二碼即是十一米。'],
      ['hold', '拿住、守住', 'Everyone ___ as the ball flew towards the net.', '球飛向網的時候，人人都屏住呼吸。', [['held a meeting', '開了會'], ['held their breath', '屏住了呼吸'], ['held the door', '扶着門']], 1, '最緊張那一刻，大家不敢呼吸。'],
      ['keep', '保持', 'Two more laps! ___!', '還有兩圈！不要停！', [['Keep the change', '不用找錢'], ['Keep a secret', '保守秘密'], ['Keep going', '繼續、不要停']], 2, '還有兩圈，朋友會大叫什麼？'] ] },
    br: { t: '看台上的長句', tip: ['先剪開，再看意思', '小字和名詞是一家人：in his shoe 不可以剪開。多數在 who、that、with、by 前面剪。'], s: [
      ['The girl | who came _ last | got the loudest _ cheer.', '那個女孩|最後一個到的|得到全場最大的歡呼', 'who came last 說是「哪個女孩」，自成一塊。'],
      ['After _ the match, | the two captains | shook _ hands.', '比賽之後|兩位隊長|握手', 'After the match 是時間，自成一塊。'],
      ['He ran the last _ mile | with a stone | in his _ shoe.', '他跑了最後一英里|帶着一粒石|在鞋裏', 'with、in 各自帶着後面的東西。'],
      ['The team | nobody had _ heard of | beat the _ champions | by six goals.', '那支球隊|沒有人聽過的|打敗了冠軍|贏六球', '主角後面夾着一塊介紹，之後才是動作 beat。'],
      ['Tickets for the _ final | sold _ out | in under _ four minutes.', '決賽的門票|賣光了|在四分鐘之內', 'sold out 兩個字是一個動作，不可以剪開。'],
      ['What made him _ famous | was not the _ goal | but the dance | after it.', '令他出名的|不是那個入球|而是那段舞|入球之後的', 'not … but … 是一對，每一半自成一塊。'] ] },
    od: { t: '比賽前後', tip: ['先說的，未必先發生', '看見 before、after、by the time 就停一停：到底誰先？had 加過去分詞，說的是更早的事。'], s: [
      ['Before the team {had lunch}, they {watched a video} of the game they {had lost}.', '球隊吃午飯之前，看了一段自己輸掉那場比賽的影片。', ['吃午飯', '看影片', '輸了比賽'], [2, 1, 0], 'had lost 最早；before 後面的午飯，反而最後。'],
      ['By the time the ambulance {arrived}, he {had got up} and {scored}.', '救護車來到的時候，他已經站起來，還入了球。', ['救護車來到', '站起來', '入球'], [1, 2, 0], 'By the time 說：車來到之前，後面兩件事已經做完。'],
      ['She {won} the race a year after she {broke her leg}, having {learned to walk} again.', '她跌斷腳，重新學會走路，一年之後贏了比賽。', ['贏了比賽', '跌斷腳', '學會走路'], [1, 2, 0], 'after 後面的跌斷腳最早；having 說比賽之前的事。'],
      ['The goal was {cancelled}: the whistle {had gone} before he {kicked the ball}.', '入球取消了：他踢球之前，哨子已經響了。', ['入球取消', '哨子響', '踢球'], [1, 2, 0], 'had gone 最早，之後才踢球，最後取消。'],
      ['He {cried} when they {gave him the medal}. He {had slept in his car} all week.', '他們給他獎牌的時候，他哭了。他整個星期都睡在車上。', ['哭了', '給他獎牌', '睡在車上'], [2, 1, 0], 'had slept 是之前一整個星期；拿到獎牌才哭。'],
      ['She {tied her shoes}, {shook hands} with everyone and only then {asked the rules}.', '她綁好鞋帶，和每個人握手，之後才問規則。', ['綁鞋帶', '握手', '問規則'], [0, 1, 2], '這一句老老實實照次序說。only then ＝到那時才。'] ] }
  });

  /* ═════ 第 74 站 案件 ═════ */
  S(74, {
    st: { n: '案件', can: '看得懂罪案新聞、警方通告和法庭用字：誰被捉、為了什麼、判了多久。', st: [78], art: 's74',
      more: ['commit、run、catch：看場合，選對整塊', '「警方正在找的那個男人」：剪開來看', '賊人先走還是警察先到？排好次序'] },
    tr: { n: '熟字穿制服', idea: '案件新聞裏，很多字你早就認識，不過穿上了制服：sentence 不是句子，是判刑；cell 不是電池，是囚室。看見旁邊有 court、police、prison，就換另一個意思。',
      ex: ['The judge will *hear* the case on Monday.', 'hear 平時是聽見。旁邊有 judge 和 case：審理案件。', 'judge|case'],
      l: [
        { n: '法庭裏', s: [
          ['The judge gave him a *sentence* of five years.', '法官判他入獄五年。', ['刑期', '一句話', '禮物'], 'The judge|five years', '法官給的，而且有五年：刑期。'],
          ['There are two beds and no window in his *cell*.', '他的囚室有兩張牀，沒有窗。', ['囚室', '手提電話', '細胞'], 'two beds and no window', '有牀沒有窗的小房間：囚室。'],
          ['She faces three *charges*, all of them for theft.', '她面對三項控罪，全部是盜竊。', ['控罪', '收費', '充電'], 'for theft', '不是收費：為了盜竊而來的，是控罪。'],
          ['The *trial* lasted nine days, and forty witnesses spoke.', '審訊為期九日，有四十名證人說話。', ['審訊', '試用期', '練習賽'], 'forty witnesses spoke', '有證人說話的「試」：審訊。'],
          ['The jury needs *hard* evidence, not a feeling.', '陪審團要實在的證據，不是一種感覺。', ['實在的', '很硬的', '很難的'], 'not a feeling', '和「感覺」相反：摸得到、實在的。'],
          ['He did *time* for fraud and came out last May.', '他因為詐騙坐過牢，去年五月出獄。', ['坐牢', '加班', '計時'], 'for fraud|came out', '為了詐騙，之後「出來」：坐牢。']] },
        { n: '街上的案件', s: [
          ['Somebody *lifted* my wallet on the tram.', '有人在電車上偷了我的錢包。', ['偷走了', '舉高了', '送回了'], 'my wallet on the tram', '錢包不會自己升起：被人拿走了。'],
          ['The police have a new *lead*: a red glove.', '警方有新線索：一隻紅手套。', ['線索', '領先', '主角'], 'a red glove', 'lead 帶你走向答案：線索。'],
          ['Never buy a *hot* phone: the police will take it back.', '千萬不要買偷來的電話：警方會收回。', ['偷來的', '很燙的', '最新款的'], 'the police will take it back', '警察會拿走的「熱」電話：是賊贓。'],
          ['She did nothing. Somebody *framed* her.', '她什麼都沒做，是有人陷害她。', ['陷害了', '拍了照', '救了'], 'She did nothing', '沒做過卻被怪：有人把她放進「框」裏。'],
          ['Two men *held up* the bank with a toy gun.', '兩個男人用玩具槍打劫銀行。', ['打劫', '撐起', '參觀'], 'the bank with a toy gun', '拿着槍去銀行：叫人舉手，即是打劫。'],
          ['The guard was *in on* it: he had left the door open.', '護衞也有份：是他故意不鎖門。', ['有份參與', '睡着了', '不知情'], 'he had left the door open', '門是他開的：他有份。']] }] },
    tx: [
      { k: 'probe', t: '芝士蛋糕失蹤案', from: 'OFFICE 4B', head: 'The Missing Cheesecake', no: 'CASE 17', ph: [['you', 'Ravi'], ['f2', 'June'], ['doc', 'Dr Ho']], stamp: 'SOLVED', b: `
S A whole cheesecake|V *vanished*|A from the office fridge|M between one and two o'clock.=下午一點到兩點之間，一整個芝士蛋糕在公司冰箱裏失蹤。

S Ravi|V has|O no *alibi*.=Ravi 沒有不在場證明。
S He|V says|N he was alone in the kitchen, "thinking".=他說他一個人在廚房「思考」。

S June|V had|O a *motive*.=June 有動機。
S The cake|V was|C for her birthday,|- but|S the card|V said|O "Jane".=蛋糕是為她生日買的，但是卡上寫着「Jane」。

S Dr Ho|V was seen near the fridge|M with a large box.=有人看見何醫生拿着一個大盒，在冰箱附近。
S He|V says|N it was a printer.=他說那是一部印表機。

S The cleaner|V had thrown|O it|A out.|S It|V was|C three weeks old.=是清潔工人把它扔了。它已經放了三個星期。
S Nobody|V will be charged.|S Everybody|V is|C grateful.=沒有人會被控告。人人都很感激。`,
        w: [['vanished', 23, ['不見了', '變壞了', '買回來了'], 'from the office fridge|had thrown', '本來在冰箱裏，後來沒有了：不見了。案情板在找它去了哪裏。'], ['alibi', 5, ['不在場證明', '自己的午餐', '律師朋友'], 'he was alone', '他說自己一個人，沒有人能證明他在哪裏。'], ['motive', 22, ['動機', '馬達', '生日卡'], 'the card said', '寫錯她的名字：她有理由生氣，即是有動機。']],
        q: [['June 為什麼會生氣？', '卡上寫錯名字', '蛋糕太小', '沒有人請她吃', 4], ['有人看見何醫生怎樣？', '拿着一個大盒', '在吃蛋糕', '在打掃', 5], ['蛋糕去了哪裏？', '被清潔工人扔了', '被 Ravi 吃了', '還在冰箱裏', 7]] },
      { k: 'talk', t: '你有沒有看見他的樣子？', av: 'guard', pic: 'cuffs shoe', vo: 'mf', b: `
A>M What time|V did|S you|V see|O the man?=你幾點看見那個男人？
B>- Nine o'clock.|S My favourite show|V had just started.=九點。我最喜歡的節目剛剛開始。
A>V Can|S you|V *describe*|O him?=你可以形容一下他嗎？
B>- Tall, thin, and wonderful shoes.|- Brown *leather*,|D made by hand.=高、瘦、一對很漂亮的鞋。啡色皮，手工做的。
A>- And|O his face?=那他的樣子呢？
B>S I|V didn't get|O a good look.|S The shoes|V were|C *distracting*.=我看不清楚。那對鞋太搶眼，令我分了心。
A>V Did|S he|V say|O anything?=他有沒有說話？
B>- Yes.|S He|V asked|I me|N where the back door was.=有。他問我後門在哪裏。
A>- And|S you|V told|I him?=你告訴了他？
B>- Of course.|S He|V was|C so polite.=當然。他那麼有禮貌。`,
        w: [['describe', 14, ['形容', '抄寫', '認識'], 'Tall, thin', '後面的回答說高、瘦：警察叫她形容那個人。'], ['leather', 26, ['皮革', '木', '玻璃'], 'shoes', '鞋是用什麼做的？啡色的皮。'], ['distracting', 44, ['令人分心的', '很便宜的', '很骯髒的'], "didn't get a good look", '只顧看鞋，看不到樣子：分了心。']],
        q: [['她最記得那個男人的什麼？', '他的鞋', '他的樣子', '他的聲音', 3], ['那個男人問了她什麼？', '後門在哪裏', '現在幾點', '鞋在哪裏買', 7], ['她為什麼告訴他？', '他很有禮貌', '她很害怕', '他是警察', 9]] },
      { k: 'news', t: '偷楓糖漿的賊', head: 'The Barrels Were Full of Water', pic: 'drop lens', b: `
S Canada|V keeps|O a huge *reserve* of maple syrup,|M in case of a bad year.=加拿大儲備了大量楓糖漿，以防哪一年失收。
M In 2012,|S a man|V climbed|O a wall of barrels|N to count them,|- and|S one barrel|V nearly fell.=2012 年，一個男人爬上桶牆點算，有一個桶差點掉下來。
S A full one|V weighs|O 270 kilos.|S This one|V was|C empty.=裝滿的桶重 270 公斤。這一個是空的。

S Many of the others|V were|C full of water.=其他很多桶裝的是水。
M For months,|S thieves|V had been taking|O the barrels|A away,|V *draining*|O them|- and|V bringing|O them|A back.=幾個月以來，賊人把桶運走，抽乾，再送回來。
M In all,|S nearly 3,000 tonnes of syrup|V had gone,|D worth about 18 million dollars.=總共不見了差不多三千噸糖漿，值大約一千八百萬元。

S The leader of the group|V was found guilty|- and|V sentenced|M to eight years.=集團首腦罪名成立，判監八年。
S It|V was|C a *sticky* case|M from start to finish.=這宗案件由頭到尾都很「黏手」。`,
        w: [['reserve', 23, ['儲備', '公園', '預約'], 'in case of a bad year', '為壞年頭而留起的：儲備。'], ['draining', 5, ['抽乾', '洗乾淨', '塗上顏色'], 'This one was empty', '桶送回來的時候是空的：裏面的東西被抽走。'], ['sticky', 8, ['很難處理的', '很好吃的', '很快完結的'], 'maple syrup', '一語雙關：糖漿會黏手，案件也很棘手。']],
        q: [['他怎樣發現有問題？', '桶太輕，差點掉下來', '聞到怪味', '有人告密', 1], ['賊人把什麼放進桶裏？', '水', '蜜糖', '石頭', 3], ['首腦被判多久？', '八年', '三年', '十八年', 6]] },
      { k: 'letter', t: '偷單車的人寄來的信', from: 'Someone who is sorry', sub: 'With your bicycle', pic: 'heart stamp', b: `
- Dear owner of the blue bicycle,=藍色單車的主人：
M In 1994,|S I|V stole|O this|A from outside the library.=1994 年，我在圖書館門外偷了這部單車。
S I|V was|C nineteen, *broke* and late for an exam.=我當時十九歲，身無分文，考試又快遲到。
S I|V meant|N to bring it back the same day.=我本來打算當天就還。

S I|V passed|O the exam.|S I|V became|C a judge.=我考試合格，後來做了法官。
M Every time I *sentenced* a thief,|S I|V thought of|O your bicycle.=每次判一個賊坐牢，我都想起你的單車。
S I|V retired|M last month|- and|V had|O it|C *restored*:|O new wheels, new paint, a new bell.=上個月我退休了，請人把它修復：新輪、新漆、新鈴。

S I|V do not ask|N you to forgive me.=我不求你原諒。
S I|V only wish|N I could see your face when you open the garage.=我只希望看得到你打開車房那一刻的樣子。
- Guilty,=有罪的人 上`,
        w: [['broke', 8, ['沒有錢的', '打破了的', '受了傷的'], 'I stole this', '不是「打破」。形容人 broke：口袋空空，所以才偷。'], ['sentenced', 74, ['判刑', '造句', '拍照'], 'a judge|a thief', '法官對賊做的事：判刑。'], ['restored', 45, ['修復好的', '賣掉了的', '收起來的'], 'new wheels, new paint', '全部換新：回到以前的樣子。']],
        q: [['他當年為什麼偷單車？', '沒有錢，考試又遲到', '想賣掉它', '和朋友打賭', 2], ['他後來做了什麼工作？', '法官', '單車修理員', '圖書館職員', 4], ['單車現在怎樣？', '修好了，像新的一樣', '已經丟掉', '還在圖書館', 6]] },
      { k: 'feat', t: '過關：牆上的空位', from: 'ART AND CRIME', head: 'The Empty Space on the Wall', sub: 'How a thief made a painting famous', by: 'Nadia Frost', pic: 'monawall', pull: 'People queued to look at nothing.', b: `
M On a Monday morning in August 1911,|S a man in a white coat|V walked|A out of the Louvre.=1911 年 8 月一個星期一早上，一個穿白袍的男人走出羅浮宮。
S He|V had|O something flat|A under his clothes.=他的衣服下面，有一樣扁平的東西。
S The museum|V was|C closed|M that day,|- and|S nobody|V noticed|M until Tuesday|N that the Mona Lisa was gone.=博物館那天休館，到星期二才有人發現《蒙羅麗莎》不見了。

M For weeks,|S people|V *queued*|N to look at the empty space on the wall.=幾個星期以來，人們排隊去看牆上的空位。
S The police|V even spoke to|O Vincenzo Peruggia,|D who had once worked there,|- and|V let|O him|V go.=警察連曾在那裏工作的 Vincenzo Peruggia 也問過，卻讓他走了。
M For two years|S the painting|V stayed|A in a *trunk* in his small room.=兩年來，那幅畫就放在他小房間的大木箱裏。

M Then|S he|V tried to sell|O it|A in Florence,|- and|S the dealer|V called|O the police.=後來他想在佛羅倫斯把它賣掉，畫商報了警。
S Peruggia|V said|N he only wanted to take her home to Italy.=Peruggia 說，他只是想帶她回意大利的家。
S He|V *served*|O about seven months.=他坐了大約七個月牢。
M Before the theft,|S she|V was|C a great painting.|M After it,|S she|V was|C the most famous one on earth.=失竊之前，她是一幅偉大的畫。失竊之後，她是世上最有名的畫。`,
        w: [['queued', 5, ['排隊', '吵架', '付錢'], 'People|to look at', '很多人都想看：一個跟一個地等。'], ['trunk', 8, ['大木箱', '大象的鼻', '樹幹'], 'in his small room', '房間裏放得下一幅畫的：大木箱。'], ['served', 74, ['坐了（牢）', '端上了（菜）', '招呼了（客人）'], 'called the police|about seven months', '被警察捉了，七個月：坐牢。serve 穿上了制服。']],
        q: [['為什麼星期二才有人發現？', '星期一休館', '守衞睡着了', '大家以為是演習', 2], ['畫不見了，人們去看什麼？', '牆上的空位', '畫的複製品', '那個賊', 3], ['他說自己為什麼偷畫？', '想帶她回意大利', '想掛在自己家', '有人給他錢', 7]] }
    ],
    wd: [
      { n: '罪名', w: ['burglary|O|入屋盜竊|There was a burglary last night.|昨晚有人入屋盜竊。', 'robbery|O|搶劫|The robbery took one minute.|搶劫只用了一分鐘。', 'murder|O|謀殺|It is a murder story.|這是一個謀殺故事。', 'blackmail|O|勒索|Blackmail is a serious crime.|勒索是嚴重罪行。', 'shoplifting|O|高買；店鋪偷竊|He was caught shoplifting.|他在店鋪偷東西時被捉。', 'smuggling|O|走私|They stopped the smuggling.|他們制止了走私。', 'forgery|O|偽造；假貨|The painting is a forgery.|那幅畫是假的。', 'pickpocket|S|扒手|A pickpocket took my phone.|扒手偷了我的電話。'] },
      { n: '查案', w: ['alibi|O|不在場證明|Do you have an alibi?|你有不在場證明嗎？', 'motive|O|動機|Money was the motive.|動機是錢。', 'footage|O|影片片段|The footage shows a red van.|片段拍到一輛紅色貨車。', 'crime scene|A|罪案現場|Nobody may enter the crime scene.|任何人不可進入罪案現場。', 'handcuffs|O|手銬|They put handcuffs on him.|他們替他戴上手銬。', 'informant|S|線人|The informant wore a hat.|線人戴着帽子。', 'accomplice|S|同謀|She was his accomplice.|她是他的同謀。', 'tip-off|O|告密；線報|The police got a tip-off.|警方收到線報。'] },
      { n: '上法庭', w: ['sentence|O|刑期；判刑|The sentence was two years.|刑期是兩年。', 'plead|V|認（罪）；懇求|How do you plead?|你認不認罪？', 'appeal|V|上訴|He will appeal next month.|他下個月會上訴。', 'parole|O|假釋|She is out on parole.|她獲得假釋。', 'probation|O|感化令|He got a year of probation.|他要守一年感化令。', 'acquit|V|判無罪|The jury may acquit him.|陪審團可能判他無罪。', 'testify|V|作證|She will testify on Monday.|她星期一會作證。', 'lawsuit|O|官司|The lawsuit cost a fortune.|那場官司花了一大筆錢。'] },
      { n: '賊的動作和樣子', w: ['sneak|V|偷偷走|Do not sneak out at night.|晚上不要偷偷走出去。', 'flee|V|逃走|They tried to flee by boat.|他們想坐船逃走。', 'snatch|V|搶走|Gulls snatch food here.|這裏的海鷗會搶食物。', 'deceive|V|欺騙|Do not let him deceive you.|不要讓他騙你。', 'ruthless|C|無情的|She is a ruthless boss.|她是個無情的老闆。', 'cunning|C|狡猾的|The fox is cunning.|狐狸很狡猾。', 'armed|C|有武器的|The man was not armed.|那個男人沒有武器。', 'masked|C|戴着面罩的|A masked man ran past me.|一個蒙面男人跑過我身邊。'] }
    ],
    mt: { t: '警察常用的整塊字', tip: ['看場合，選一塊', 'run 可以是逃走，也可以是開店、放洗澡水。後面跟什麼字，就變成什麼意思。整塊一起記，最不會用錯。'], s: [
      ['commit', '做（壞事）、投入', 'He ___ and went to prison for it.', '他犯了罪，為此坐了牢。', [['committed a crime', '犯了罪'], ['committed it to memory', '把它背熟了'], ['committed to the plan', '答應做到底']], 0, '為此坐牢：一定是犯了罪。'],
      ['run', '跑、令它運作', 'The thief ___ when he heard the dog.', '賊人聽見狗叫，就逃走了。', [['ran a small shop', '開了一家小店'], ['ran away', '逃走了'], ['ran a hot bath', '放了一缸熱水']], 1, '聽見狗叫，賊會做什麼？'],
      ['catch', '捉住、趕上', 'The boss ___, with his hand in the safe.', '老闆當場捉到他，他的手還在保險箱裏。', [['caught a cold', '着涼了'], ['caught the bus', '趕上了巴士'], ['caught him red-handed', '當場捉到他']], 2, '手還在保險箱裏：正在做就被捉。'],
      ['give', '給', 'After three days in the woods, he ___.', '在樹林躲了三日，他自首了。', [['gave himself up', '自首了'], ['gave a speech', '演講了'], ['gave her a lift', '載了她一程']], 0, '躲了三日，最後把自己交出去。'],
      ['raise', '提高、引起', 'The open safe ___ about the night guard.', '打開了的保險箱，令人懷疑夜更護衞。', [['raised three children', '養大三個孩子'], ['raised some questions', '引起一些疑問'], ['raised a lot of money', '籌到很多錢']], 1, 'about the guard：人人都在問他的事。'],
      ['tell', '告訴、分辨', 'In court, you must ___ and nothing else.', '在法庭上，你只可以說真話。', [['tell the time', '看時間'], ['tell a joke', '說笑話'], ['tell the truth', '說真話']], 2, '在法庭，只可以說一樣東西：真話。'] ] },
    br: { t: '案件新聞的長句', tip: ['主角後面，夾着一大塊', '英文會把「警方正在找的」夾在主角後面。先把那塊剪出來，骨架就清楚了。'], s: [
      ['The man | the police _ are looking for | was last _ seen | near the harbour.', '那個男人|警方正在找的|最後被人看見|在港口附近', '第二塊夾在中間，說是哪個男人。'],
      ['Nothing was _ taken | except a box _ of pens | and the boss\'s _ chair.', '什麼都沒有被拿走|除了一盒筆|和老闆的椅子', 'a box of pens 是一樣東西，不可以剪開。'],
      ['Whoever broke _ in | knew exactly | where the key _ was.', '闖進來的那個人|很清楚知道|鎖匙在哪裏', 'Whoever broke in 整塊是主角。'],
      ['The jury | took less _ than an hour | to find him _ guilty.', '陪審團|用了不足一小時|就判他有罪', 'less than an hour 是「不足一小時」。'],
      ['Asked why he _ did it, | he said | he had been _ bored.', '被問到為什麼這樣做|他說|他當時很悶', '開頭那塊是背景，逗號就是剪刀。'],
      ['The painting | stolen from _ the church | turned _ up | under a bed.', '那幅畫|由教堂偷走的|再次出現|在一張牀下面', '第二塊說是哪一幅；動作是 turned up。'] ] },
    od: { t: '那天晚上發生的事', tip: ['案件最重要的，就是先後', '新聞喜歡先說結果，再回頭說原因。看見 had、having、after，就把那件事放到前面。'], s: [
      ['The police {arrived} an hour after the thief {had left}. He {had made himself a sandwich} first.', '賊人走了一小時，警察才到。他走之前還做了一份三文治。', ['警察來到', '賊人離開', '做三文治'], [2, 1, 0], 'first 說做三文治最早，之後離開，警察最遲。'],
      ['The window she {had locked} that morning was open when she {came home}, so she {called the police}.', '她早上鎖好的窗，回家時開着，所以她報了警。', ['鎖好窗', '回到家', '報警'], [0, 1, 2], '這次照次序說：had locked 是早上的事，so 說結果。'],
      ['Having {taken the money} in 2019, he {was sentenced} in May, a month after he {pleaded guilty}.', '他 2019 年拿走了錢，認罪一個月之後，五月被判刑。', ['拿走錢', '被判刑', '認罪'], [0, 2, 1], 'a month after：認罪在前，判刑在後。'],
      ['After {hiding the money}, he {fell asleep} in the car he {had stolen}.', '他把錢藏好之後，在偷來的車裏睡着了。', ['藏好錢', '睡着', '偷了車'], [2, 0, 1], 'had stolen 最早：先偷車，再藏錢，最後睡着。'],
      ['Before the court {cleared} him, he {had spent two years in prison}. He {forgave them all}.', '法庭還他清白之前，他已經坐了兩年牢。他原諒了所有人。', ['還他清白', '坐了兩年牢', '原諒了他們'], [1, 0, 2], 'Before 後面的事比較遲；原諒是最後。'],
      ['She {remembered} the man only when she {saw the photo}: he {had smiled} at her in the lift.', '她看見照片才記起那個男人：他在升降機裏向她笑過。', ['記起他', '看見照片', '他向她笑'], [2, 1, 0], 'only when：看見照片，才記起更早的那一笑。'] ] }
  });

  /* ═════ 第 75 站 權利 ═════ */
  S(75, {
    st: { n: '權利', can: '看得懂請願書、標語和演講：誰想要什麼、為什麼、想你怎樣幫忙。', st: [79], art: 's75',
      more: ['make a difference、make an effort：整塊記才用得對', '演講的長句，跟着呼吸的位置剪開', '先罷工還是先改法例？排好次序'] },
    tr: { n: '一對對的字', idea: '英文喜歡把兩個字綁成一對：loud and clear、sick and tired。多數兩個意思差不多，認識一個就夠；也有一正一反的，合起來就是「全部」。',
      ex: ['We want our children home *safe and sound*.', '你認識 safe（安全）。sound 在這裏差不多意思：平平安安。', 'children home'],
      l: [
        { n: '兩個差不多', s: [
          ['We are *sick and tired* of waiting nine months for a door.', '為了一扇門等九個月，我們受夠了。', ['受夠了', '生了病', '睡得好'], 'waiting nine months for a door', 'tired 是累。等到又病又累：受夠了。'],
          ['Say it *loud and clear*, so the back row can hear.', '大聲、清楚地說出來，讓最後一排也聽到。', ['又大聲又清楚', '小聲而快', '先寫下來'], 'so the back row can hear', '要最後一排聽到：大聲又清楚。'],
          ['People came from *far and wide*, some by plane.', '人們由四面八方來，有些還坐飛機。', ['四面八方', '隔壁屋', '同一個家庭'], 'some by plane', 'far 是遠。連坐飛機的都有：四面八方。'],
          ['*First and foremost*, we want clean water. The rest can wait.', '最重要的，是要乾淨的水。其他可以等。', ['首先、最重要的是', '最後一件事是', '順帶一提'], 'The rest can wait', 'first 是第一。其他可以等，這件最重要。'],
          ['*Each and every* one of you made this happen, even the baby.', '是你們每一個人令這件事成真，連寶寶也有份。', ['每一個都', '一個都不', '只有幾個'], 'even the baby', 'each 和 every 都是「每」：一個不漏。'],
          ['All she wants is some *peace and quiet* after the drums.', '聽完打鼓，她只想要一點安靜。', ['安靜', '熱鬧', '意見'], 'after the drums', 'quiet 是靜。打鼓太吵，想要的是安靜。']] },
        { n: '一正一反', s: [
          ['Every movement has its *ups and downs*; last year was a down.', '每個運動都有高低起伏，去年是低潮。', ['高低起伏', '樓梯', '規則和條款'], 'last year was a down', 'up 是上，down 是下：有時好，有時壞。'],
          ['A good deal needs *give and take* from both sides.', '好的協議，要雙方互相讓步。', ['互相讓步', '收禮物', '計算利息'], 'from both sides', '有給，也有拿，而且兩邊都要：互相讓步。'],
          ['List the *pros and cons* before you vote yes or no.', '投贊成或反對之前，先列出好處和壞處。', ['好處和壞處', '專家和學生', '日期和地點'], 'before you vote yes or no', '想投哪一邊，就要看兩邊：好處和壞處。'],
          ['*Sooner or later* they will have to answer us.', '他們遲早要回答我們。', ['遲早', '從不', '剛才'], 'will have to answer', '早一點，或者遲一點，總之會：遲早。'],
          ['We meet every Friday, *rain or shine*. Bring a hat.', '我們每逢星期五集合，風雨不改。請帶帽。', ['風雨不改', '只限晴天', '在室內'], 'every Friday|Bring a hat', '下雨也好，出太陽也好，都來。'],
          ['She stood by him *through thick and thin*, for fifty years.', '五十年來，不論順境逆境，她都站在他身邊。', ['不論順境逆境', '忽肥忽瘦', '只在週末'], 'stood by him|for fifty years', '厚也好，薄也好，都在：無論好壞。']] }] },
    tx: [
      { k: 'peti', t: '救救最後一班巴士', from: 'Speak Up, Westbay!', head: 'Save the Last Bus', pic: 'bus moon', num: 1204, goal: 2000, b: `
- To: Westbay City Council=致：Westbay 市議會
S The council|V plans|N to *scrap* the N7,|D the last bus of the night.=市議會打算取消 N7，那是每晚最後一班巴士。
S It|V carries|O only eleven people,|- they say.=他們說，車上只有十一個人。

S We|V are|C those eleven people.=我們就是那十一個人。
S Two of us|V are|C nurses.|S One|V bakes|O your morning bread.=我們有兩個是護士，有一個烤你每天早上的麵包。
S Without the N7,|S we|V walk|O nine kilometres|A home|M in the dark.=沒有 N7，我們要在黑暗中走九公里回家。

S We|V *urge*|O the council|N to keep the bus running.=我們懇請議會繼續開這班車。
V Sign|M below|- if|S you|V have ever eaten|O bread.=如果你吃過麵包，請在下面簽名。
M With 796 more *signatures*,|S they|V have to discuss|O it.=再多 796 個簽名，他們就一定要討論。`,
        w: [['scrap', 11, ['取消', '清洗', '加開'], 'Without the N7', '下面說沒有了 N7 會怎樣：有人想不要它。scrap 本來是廢料。'], ['urge', 10, ['懇請', '禁止', '感謝'], 'to keep the bus running', '請願書想議會做一件事：很用力地請求。'], ['signatures', 14, ['簽名', '座位', '車票'], 'Sign below', '由 sign（簽）變成一樣東西：簽名。']],
        q: [['議會為什麼想取消 N7？', '乘客太少', '司機不夠', '車太舊', 2], ['「你吃過麵包」和巴士有什麼關係？', '麵包師坐這班車', '車上有麵包賣', '巴士站在麵包店', 4], ['還差多少個簽名？', '796', '1,204', '2,000', 8]] },
      { k: 'talk', t: '寫錯字的標語', av: 'f1', pic: 'banner pen', vo: 'fm', b: `
A>- Look!|V Is|C it|C good?=看！好不好看？
B>S It|V says|O "Save Our Libary".=上面寫着「Save Our Libary」。
A>- Yes.|- And?=對呀。怎樣？
B>S There|V is|O an R *missing*.|O L, I, B, R, A, R, Y.=漏了一個 R。L、I、B、R、A、R、Y。
A>- Oh no.|S I|V *spent*|O four hours|M on this!=糟了。我花了四個小時！
B>V Don't|V touch|O it.|S It|V is|C perfect.=不要動它。這樣最好。
A>- How?|S Everyone|V will laugh at|O us.=怎會？人人都會笑我們。
B>V Turn|O it|A over.|V Write|O this|A on the back:=反過來，在背面寫：
B>S "This|V is|C *what happens*|N when you close one."="「關掉一間，就會變成這樣。」`,
        w: [['missing', 5, ['不見了、漏了', '太大了', '寫得美'], 'L, I, B, R, A, R, Y', '他逐個字母讀，說少了一個 R：漏了。'], ['spent', 63, ['花了', '賺了', '睡了'], 'four hours', '後面是時間：花了四小時。時間當錢用。'], ['what happens', 7, ['會變成這樣', '在哪裏發生', '誰做的'], 'when you close one', '關掉圖書館的結果：人人都會寫錯字。']],
        q: [['標語有什麼問題？', '漏了一個字母', '顏色太淡', '寫了別人的名字', 3], ['她用了多久寫？', '四個小時', '四天', '一晚', 4], ['為什麼說錯字「最好」？', '正好證明要有圖書館', '人人都會喜歡', '不用再買紙', 8]] },
      { k: 'news', t: '十二厘米', head: 'The Step That Stopped a Town', pic: 'stairs mail', b: `
S The post office in Marlow Bay|V has|O one step.|S It|V is|C 12 centimetres high.=Marlow Bay 的郵局有一級台階，高十二厘米。
S Greta Olsen,|D 71,|V uses|O a wheelchair.|M For six years|S she|V had posted|O her letters|M through a neighbour.=七十一歲的 Greta Olsen 坐輪椅。六年來，她都要請鄰居替她寄信。

M One Friday|S she|V *parked*|A in front of the step|M with a sign:|S "I|V am|C only here for a stamp."=一個星期五，她停在台階前，舉起牌：「我只是來買一張郵票。」
M The next Friday,|S a man with a *pram*|V joined|O her.|- Then|S two more wheelchairs,|- then|S a school class.=下個星期五，一個推嬰兒車的男人加入了；再來了兩部輪椅，然後是一整班學生。
M By the ninth Friday,|S there|V was|O a brass band.=到第九個星期五，連銅管樂隊都來了。

S The town|V built|O a *ramp*|M in one morning.=鎮政府用一個早上建了一條斜道。
S Ms Olsen|V rolled|A up,|V bought|O one stamp|- and|V sent|O the mayor|O a card.=Olsen 女士沿斜道上去，買了一張郵票，寄了一張卡給鎮長。
S It|V said:|- "Next, the library."=上面寫着：「下一個，圖書館。」`,
        w: [['pram', 32, ['嬰兒車', '單車', '結他'], 'a man with a', '也是有輪、上不到台階的東西，由大人推着。'], ['parked', 8, ['停在', '種花在', '跑過'], 'in front of the step', '輪椅像車一樣停在那裏，不肯走。'], ['ramp', 32, ['斜道', '大門', '電燈'], 'Ms Olsen rolled up', '輪椅可以滾上去的東西：斜道。']],
        q: [['Greta 以前怎樣寄信？', '請鄰居幫忙', '打電話叫人來', '自己走上台階', 1], ['後來越來越多人怎樣？', '每個星期五來陪她', '去了別的郵局', '寫信罵她', 3], ['她給鎮長的卡是什麼意思？', '圖書館也要改', '多謝，不用再改', '想做圖書館員', 7]] },
      { k: 'speech', t: '清潔工人的演講', from: 'EQUAL PAY DAY', head: 'When We Stop', pic: 'mic broom', b: `
- Good afternoon.|S My name|V is|C Rosa,|- and|S I|V clean|O this building.=大家好。我叫 Rosa，是打掃這座大樓的。
S Most of you|V have never seen|O me.|S I|V start|M at four in the morning.=你們大部分人沒有見過我。我清晨四點開工。
S You|V *notice*|O our work|M only when it stops.=我們停手的時候，你們才留意到我們的工作。

M Last year|S I|V found out|N that the man who cleans the other tower earns two dollars more *an hour*.=去年我發現，打掃另一座大樓的男人，每小時比我多兩元。
- Same floors.|- Same mop.|- Different *wage*.=同樣的地板，同樣的地拖，不同的工資。
S I|V asked|O why.|S They|V said:|S "Nobody|V has ever asked."=我問為什麼。他們說：「從來沒有人問過。」

- So|M today|S I|V am asking,|M with four hundred people behind me.=所以今天我來問，後面還有四百個人。
S We|V demand|N that everyone be paid the same for the same floor.=我們要求：同一塊地板，同一份人工。
S I|V will be back|M at four tomorrow.|S The question|V will still be|C here.=明天四點我會再來。這條問題還會在這裏。`,
        w: [['notice', 6, ['留意到', '忘記了', '付錢買'], 'You have never seen me|only when it stops', '平時看不見，停了才看見：留意到。'], ['an hour', 50, ['每一小時', '一小時後', '一小時前'], 'two dollars more', 'a／an 放在錢後面，就是「每」。'], ['wage', 26, ['工資', '制服', '工具'], 'two dollars more', '上一句說錢：地板一樣，錢不同。']],
        q: [['Rosa 為什麼不滿？', '同一份工，工資少過男人', '清晨四點太早', '地拖太舊', 4], ['以前為什麼沒有人改？', '沒有人問過', '沒有錢', '法例不准', 5], ['她最後想說什麼？', '沒有答案，她會繼續問', '她不再做了', '她會遲到', 8]] },
      { k: 'feat', t: '過關：女人放假的那一天', from: 'WORLD HISTORY', head: 'The Day the Women Stopped', sub: 'One Friday in Iceland, 1975', by: 'Clara Winter', pic: 'icewomen', pull: 'Shops sold out of sausages.', b: `
M On 24 October 1975,|S nine out of ten women in Iceland|V took|O the day *off*.=1975 年 10 月 24 日，冰島每十個女人，就有九個放假一天。
S They|V did not go|A to work,|V cook|- or|V look after|O the children.=她們不上班，不煮飯，也不照顧孩子。
S They|V wanted|O everyone|N to see how much they did.=她們想大家看見，自己平時做了多少事。

S Schools, banks and factories|V closed|- or|V could *hardly* open.=學校、銀行、工廠要關門，或者幾乎開不了門。
S Fathers|V took|O their children|A to the office,|M with sweets and coloured pencils.=爸爸帶着孩子、糖果和顏色筆上班。
M During the radio news,|S listeners|V could hear|O children|N playing in the background.=電台播新聞的時候，聽眾聽到後面有小孩在玩。
S Sausages,|D quick to cook,|V sold out.=容易煮的香腸全部賣光。

A In the capital,|S about 25,000 people|V filled|O the square|- and|V sang.=在首都，大約二萬五千人站滿廣場，一起唱歌。
M A year later|S parliament|V passed|O a law on equal rights.=一年之後，國會通過了平等權利的法例。
M Five years later,|S the country|V *elected*|O a woman|C president.=五年之後，全國選出一位女總統。
S Vigdís Finnbogadóttir|V said|N it would never have happened without that Friday.=Vigdís Finnbogadóttir 說，沒有那個星期五，就不會有這件事。`,
        w: [['off', 25, ['不上班', '關燈', '離開家'], 'They did not go to work', 'take a day off：放一天假。下一句就解釋了。'], ['hardly', 18, ['幾乎不能', '很用力', '每天都'], 'closed or', '和「關門」放在一起：差不多開不了。hardly 不是「努力」。'], ['elected', 22, ['選出了', '電死了', '送走了'], 'a woman president', '一個國家怎樣得到總統？選出來。']],
        q: [['她們為什麼放假？', '想人看見自己做了多少事', '天氣太冷', '政府叫她們休息', 2], ['聽新聞時，後面有什麼聲？', '小孩在玩', '女人在唱歌', '機器的聲音', 5], ['Vigdís 覺得那一天怎樣？', '沒有它，她做不成總統', '沒有什麼用', '太多人來', 10]] }
    ],
    wd: [
      { n: '站出來', w: ['protest|O|抗議；示威|The protest was peaceful.|示威很和平。', 'petition|O|請願書|Please sign the petition.|請簽這份請願書。', 'march|O|遊行|The march starts at noon.|遊行中午開始。', 'rally|O|集會|Thousands came to the rally.|幾千人來集會。', 'boycott|O|杯葛；一起不買|The boycott lasted a year.|那次杯葛為期一年。', 'activist|S|社會運動人士|The activist is only sixteen.|那個活動人士只有十六歲。', 'union|S|工會|The union wants higher pay.|工會想加人工。', 'founder|S|創辦人|She is the founder of the group.|她是這個組織的創辦人。'] },
      { n: '手上拿的', w: ['banner|O|橫額|We painted a huge banner.|我們畫了一條巨型橫額。', 'placard|O|標語牌|Her placard made us laugh.|她的標語牌令我們笑了。', 'megaphone|O|擴音器|He shouted into the megaphone.|他對着擴音器大叫。', 'leaflet|O|傳單|Take a leaflet, please.|請拿一張傳單。', 'sit-in|O|靜坐抗議|The sit-in lasted all night.|靜坐抗議維持了一整晚。', 'donation|O|捐款|Every donation helps.|每一筆捐款都有用。', 'fundraiser|O|籌款活動|The fundraiser is on Sunday.|籌款活動在星期日。', 'sticker|O|貼紙|Put a sticker on your bag.|在你的袋上貼一張貼紙。'] },
      { n: '公平的字', w: ['equality|O|平等|They fight for equality.|他們為平等而戰。', 'discrimination|O|歧視|Discrimination is against the law.|歧視是犯法的。', 'prejudice|O|偏見|Prejudice starts with fear.|偏見由恐懼開始。', 'disability|O|殘疾|He works with a disability.|他有殘疾，照樣工作。', 'dignity|O|尊嚴|Everyone deserves dignity.|人人都應該有尊嚴。', 'human rights|O|人權|Water is one of our human rights.|用水是人權之一。', 'gender|O|性別|Gender should not matter.|性別不應該有關係。', 'ramp|O|斜道|The ramp is behind the bank.|斜道在銀行後面。'] },
      { n: '改變的動作', w: ['abolish|V|廢除|They want to abolish the fee.|他們想廢除那項收費。', 'tolerate|V|容忍|We will not tolerate lies.|我們不會容忍謊話。', 'exclude|V|不包括；排斥|Do not exclude anyone.|不要排斥任何人。', 'recognise|V|承認；認得|They finally recognise her work.|他們終於承認她的貢獻。', 'represent|V|代表|I represent the night staff.|我代表夜班員工。', 'speak up|V|說出來；大聲點|Please speak up for him.|請為他說句話。', 'unite|V|團結|Music can unite people.|音樂可以令人團結。', 'mobilise|V|動員|They can mobilise a whole town.|他們可以動員整個鎮。'] }
    ],
    mt: { t: '演講裏的整塊字', tip: ['小動詞，要連後面一起記', 'make、take、give、pay 自己沒什麼意思，加上後面那塊，才知道在做什麼。'], s: [
      ['make', '做、令', 'One signature is small, but it can ___.', '一個簽名很小，但是可以帶來改變。', [['make a difference', '帶來改變'], ['make the bed', '鋪好牀'], ['make a noise', '弄出聲響']], 0, 'but 轉彎：雖然小，也有作用。'],
      ['take', '拿、做', 'Thousands of people ___ in the march.', '幾千人參加了遊行。', [['took a shower', '洗了澡'], ['took part', '參加了'], ['took a seat', '坐下了']], 1, '後面有 in the march：參加。'],
      ['pay', '付', 'Please ___ to the second line of the letter.', '請留意信的第二行。', [['pay the bill', '付賬'], ['pay a visit', '去探望'], ['pay attention', '留意']], 2, '對一行字，只可以「付出」注意力。'],
      ['give', '給', 'We were late for the meeting. Please ___.', '我們開會遲到了，請再給我們一次機會。', [['give us a second chance', '再給我們一次機會'], ['give us a tour', '帶我們參觀'], ['give us a hint', '給我們一點提示']], 0, '遲到之後求人：再給一次機會。'],
      ['stand', '站', 'The police asked them to go, but they ___.', '警察請他們離開，但是他們堅守不退。', [['stood in line', '排隊'], ['stood their ground', '堅守不退'], ['stood on one leg', '單腳站着']], 1, 'but 轉彎：叫他們走，他們不走。'],
      ['have', '有', 'Every worker should ___ in how the money is spent.', '錢怎樣用，每個工人都應該有權說話。', [['have a cold', '着涼'], ['have a nap', '小睡'], ['have a say', '有權說話']], 2, '錢怎樣用，工人應該有什麼？說話的權利。']
    ] },
    br: { t: '演講的長句', tip: ['跟着呼吸剪', '講者在哪裏停一停，句子就在哪裏分開。because、if、until 帶着後面整塊；兩個 of 中間，不要剪開。'], s: [
      ['We will not _ go home | until the last _ bus | is saved.', '我們不會回家|直到最後一班巴士|被救回來', 'the last bus 是一樣東西，不可以剪開。'],
      ['Because she could _ not get in, | she sat outside | with a _ sign.', '因為她進不去|她就坐在外面|拿着一個牌', 'could not get in 整塊說「進不去」。'],
      ['People who clean _ the floors | deserve | the same _ pay.', '清潔地板的人|應該得到|一樣的工資', 'who clean the floors 說是哪些人。'],
      ['If nobody _ asks, | nothing | will ever _ change.', '如果沒有人問|什麼都|不會改變', 'If 帶着自己那一塊；will ever change 是一個動作。'],
      ['The law | that they had _ fought for | was passed _ a year later.', '那條法例|他們一直爭取的|一年後通過了', 'that they had fought for 說是哪條法例。'],
      ['More than _ a thousand people | have signed _ the letter | to the _ council.', '超過一千人|簽了那封信|寫給議會的', 'More than a thousand people 整塊是主角。'] ] },
    od: { t: '改變是怎樣來的', tip: ['找出最早的那一步', '說改變的句子，常常先說結果。without、had、after 後面，才是由頭開始的那件事。'], s: [
      ['They {opened the ramp} only after hundreds of people {had stood in the rain}. Greta {cut the ribbon}.', '幾百人在雨中站過，他們才開放斜道。由 Greta 剪綵。', ['開放斜道', '在雨中站着', 'Greta 剪綵'], [1, 0, 2], 'only after：先有人站在雨中，才有斜道；最後剪綵。'],
      ['She {found out} about the pay after she {had worked there} for ten years, and she {spoke up}.', '她在那裏做了十年，才發現工資的事，於是她說了出來。', ['發現工資的事', '做了十年', '說出來'], [1, 0, 2], 'had worked 最早；發現之後才說出來。'],
      ['Before anyone {signed}, the council {had already decided}. Then the papers {arrived}.', '還未有人簽名，議會已經決定了。之後記者才來到。', ['有人簽名', '議會決定', '記者來到'], [1, 0, 2], 'Before 前面那件比較遲；had already 是最早。'],
      ['Without the strike she {led} in May, the pay rise they {got} in July would not be {celebrated} today.', '沒有她五月帶領的罷工，就沒有七月的加薪，今天也不會慶祝。', ['帶領罷工', '加了薪', '慶祝'], [0, 1, 2], '跟着月份排：五月、七月、今天。'],
      ['He {tore up the letter} he {had written} the night before, and {walked to the square} instead.', '他撕掉前一晚寫好的信，改為走到廣場去。', ['撕掉信', '寫信', '走去廣場'], [1, 0, 2], 'the night before：寫信是前一晚。'],
      ['The bus {is still running} because eleven people {wrote to the council} when they {heard the news}.', '巴士到現在還有，因為十一個人聽到消息之後寫信給議會。', ['巴士仍然開', '寫信給議會', '聽到消息'], [2, 1, 0], '由尾讀起：聽到消息，寫信，巴士留下。'] ] }
  });

  /* ═════ 第 76 站 邊界 ═════ */
  S(76, {
    st: { n: '邊界', can: '看得懂協議、談判和國際新聞：雙方同意什麼、誰讓步、什麼時候生效。', st: [80], art: 's76',
      more: ['reach an agreement、reach the top：看場合選整塊', '條約句子很長，剪開就不怕', '簽了約才撤走，還是撤走了才簽？'] },
    tr: { n: '一起和以前', idea: '看字頭就知道兩樣東西的關係：co- 是一起，ex- 是以前的，inter- 是互相之間，trans- 是穿過去，out- 加動作是「勝過」。',
      ex: ['The *co-owner* of the shop is his sister.', 'co- 是一起，owner 是店主：和他一起做店主的人。', 'his sister'],
      l: [
        { n: 'co- 和 ex-', s: [
          ['Her *ex-husband* came too, with his new wife.', '她的前夫也來了，還帶着新太太。', ['前夫', '未來丈夫', '丈夫的爸爸'], 'with his new wife', 'ex- 是以前的：以前的丈夫。'],
          ['Cats and birds cannot *coexist* in this small flat.', '貓和鳥不可以在這個小單位裏共存。', ['一起生存', '互相認識', '輪流睡覺'], 'Cats and birds|in this small flat', 'co- 一起，exist 存在：一起活下去。'],
          ['The *co-pilot* landed the plane while the captain slept.', '機長睡着了，副機師把飛機降落。', ['副機師', '乘客', '修理員'], 'landed the plane', 'co- 一起，pilot 機師：一起開飛機的那位。'],
          ['An *ex-minister* said what he could not say in office.', '一位前部長，說出他在任時不能說的話。', ['前部長', '現任部長', '部長的秘書'], 'could not say in office', '以前做部長時不能說：現在不是了。'],
          ['The two old enemies *co-wrote* a book about the war.', '兩個舊敵人合寫了一本關於戰爭的書。', ['合寫了', '燒掉了', '偷走了'], 'two old enemies|a book', '兩個人，一本書：一起寫。'],
          ['My *co-workers* and I share one tiny desk.', '我和同事共用一張很小的桌子。', ['同事', '孩子', '老闆'], 'share one tiny desk', '一起工作的人：同事。']] },
        { n: 'inter-、trans-、out-', s: [
          ['A *transatlantic* phone call cost a week of pay in 1930.', '1930 年，打一次越洋電話要花一星期的工資。', ['橫跨大西洋的', '很短的', '半夜的'], 'phone call cost a week of pay', 'trans- 穿過，atlantic 大西洋：由一邊打到另一邊。'],
          ['We were *outnumbered* three to one, so we said yes.', '對方人數是我們的三倍，所以我們答應了。', ['人數比不上', '數錯了數', '忘了號碼'], 'three to one', 'out- 勝過，number 數目：對方人多。'],
          ['The old queen *outlived* four of her sons.', '老女王比四個兒子都長命。', ['活得比…長', '搬出去住', '照顧了'], 'The old queen|four of her sons', 'out- 勝過，live 活：活得更久。'],
          ['The two roads *intersect* at a gas station.', '兩條路在加油站相交。', ['相交', '分開', '關閉'], 'The two roads|at a gas station', 'inter- 互相，sect 切：兩條線互相切過。'],
          ['Doctors had to *transplant* the heart in four hours.', '醫生要在四小時之內移植心臟。', ['移植', '拍照', '清洗'], 'Doctors|the heart', 'trans- 由一處到另一處，plant 種：把心「移種」。'],
          ['The countries are *interdependent*: one has oil, the other has wheat.', '兩國互相依賴：一個有石油，一個有小麥。', ['互相依賴的', '各不相干的', '永遠打仗的'], 'one has oil, the other has wheat', 'inter- 互相，depend 依靠：誰也離不開誰。']] }] },
    tx: [
      { k: 'pact', t: '3 號單位和平協議', from: 'FLAT 3', head: 'The Kitchen Peace Agreement', sides: ['Mia', 'Ken'], heads: ['Article 1', 'Article 2', 'Article 3', 'Article 4'], sig: ['Mia Lau', 'Ken Ito'], stamp: 'FLAT 3', b: `
S The two parties,|D tired of war,|V have agreed|M as follows.=雙方已經厭倦戰爭，同意以下各點。

S The top shelf of the fridge|V *belongs to*|O Mia.=冰箱最上層屬於 Mia。
S Neither party|V may eat|O food|D with the other party's name on it.=寫了對方名字的食物，任何一方都不可以吃。

S Each side|V shall wash|O its own pots|M within 24 hours.=每一方須在 24 小時之內洗自己的鍋。
S "Soaking"|V does not count.=「浸着」不算。

- *In the event of* noise after eleven,|S a knock on the wall|V shall be answered|M with silence.=如果十一點後有噪音，對方敲牆，就要靜下來。

S This agreement|V *comes into force*|M tonight.=本協議今晚生效。
S The cat|V is|C a neutral country.=貓是中立國。`,
        w: [['belongs to', 7, ['屬於', '遠離', '長過'], 'The top shelf', '協議在分地方：這一層是 Mia 的。'], ['In the event of', 46, ['如果發生', '在活動上', '為了慶祝'], 'noise after eleven', '後面說一件可能發生的事：如果。'], ['comes into force', 46, ['生效', '用力推', '進入廚房'], 'This agreement|tonight', '協議由今晚開始有效。']],
        q: [['誰可以用冰箱最上層？', 'Mia', 'Ken', '那隻貓', 1], ['「浸着」那一句想說什麼？', '不可以拿它做藉口不洗', '浸着會更乾淨', '要用熱水', 4], ['貓要站在哪一邊？', '兩邊都不站', 'Mia 那邊', 'Ken 那邊', 7]] },
      { k: 'talk', t: '最後一塊蛋糕', av: 'boss', pic: 'cake scale', vo: 'mf', b: `
A>S We|V have|O one piece of cake|- and|S two of us.|V *Settle*|O it|M like grown-ups.=只有一件蛋糕，但是有我們兩個。成熟點，好好解決。
B>- Fine.|S You|V cut.|S I|V choose.=好。你切，我選。
A>- What?|- Then|S I|V have to cut|O it|M fairly.=什麼？那我就要切得很公平。
B>- *Exactly*.|S If|S one half|V is|C bigger,|S I|V 'll take|O that one.=就是這樣。哪一半大，我就拿哪一半。
A>- That|V is|C clever.|S Who|V taught|O you|O that?=真聰明。誰教你的？
B>- My sister.|M Twenty years ago.|S I|V was|C the one with the knife.=我姐姐，二十年前。那時拿刀的是我。
A>- Done.|S They|V are|C the same|M to the millimetre.=切好了，兩邊分毫不差。
B>- Hm.|S That side|V has|O the *cherry*.=嗯。那邊有櫻桃。`,
        w: [['Settle', 8, ['解決', '坐下', '吃掉'], 'like grown-ups', '兩個人想要同一樣東西，像大人那樣：解決它。'], ['Exactly', 6, ['就是這樣', '不可能', '很抱歉'], 'If one half is bigger', '對方說中了，他同意：正是。'], ['cherry', 26, ['櫻桃', '洞', '刀'], 'That side has', '蛋糕上面只有一粒、人人都想要的東西。']],
        q: [['為什麼「你切，我選」很公平？', '切的人不敢切得不平均', '選的人不喜歡蛋糕', '刀很利', 2], ['他是怎樣學會這一招的？', '小時候吃過姐姐的虧', '在學校學的', '在網上看的', 5], ['最後還有什麼問題？', '一邊有櫻桃', '一邊大很多', '刀斷了', 7]] },
      { k: 'news', t: '搬動了法國的農夫', head: 'Farmer Makes Belgium Bigger', pic: 'map tractor', b: `
S A farmer in Belgium|V was|C *annoyed* by a stone|D in the way of his tractor.=比利時一個農夫，很討厭一塊擋住拖拉機的石頭。
- So|S he|V moved|O it|M two metres and twenty-nine centimetres.=於是他把石頭搬開了 2.29 米。
S What he had moved|V was|C France.=他搬動的是法國。

S The stone|V dated from|O 1819|- and|V *marked*|O the border.=那塊石頭由 1819 年起就在那裏，用來標示邊界。
M In 2021,|S a man who loved local history|V was walking|A in the woods|- and|V saw|N that it was in the wrong place.=2021 年，一個喜歡本地歷史的人在樹林散步，發現石頭的位置不對。

S Belgium|V had become|C a little bigger,|- and|S France|C a little smaller.=比利時變大了一點，法國變小了一點。
S The mayors on both sides|V laughed.=兩邊的鎮長都笑了。
S "We|V should be able to avoid|O a border war,"|S one of them|V said.=其中一位說：「我們應該可以避免一場邊界戰爭。」
S The farmer|V was asked|N to put the stone *back*.=他們請農夫把石頭放回原位。`,
        w: [['annoyed', 44, ['感到煩厭的', '受了傷的', '很感激的'], 'in the way of his tractor', '石頭擋路，農夫的感受：很煩。'], ['marked', 35, ['標示', '打分', '弄髒'], 'the border', '石頭放在邊界上：告訴人線在哪裏。'], ['back', 8, ['回到原位', '背脊', '後門'], 'in the wrong place', '搬錯了，就要放回去。']],
        q: [['農夫為什麼搬石頭？', '石頭擋住拖拉機', '想令國家變大', '想賣掉石頭', 0], ['誰發現不對勁？', '喜歡歷史的散步人', '法國軍隊', '農夫的太太', 4], ['事情最後怎樣？', '大家一笑，請他放回去', '兩國打仗', '農夫坐牢', 8]] },
      { k: 'qa', t: '站在兩國中間的人', from: 'PEOPLE AT WORK', head: 'The Voice in the Middle', who: 'Sami Haddad', pic: 'ear shake', b: `
- Q:|S You|V *interpret*|A at peace talks.|S What|V is|C the first rule?=問：你在和談做傳譯。第一條規則是什麼？
S I|V never say|O "he says".|- If|S the general|V says|O "I am angry",|S I|V say|O "I am angry" too.=我從來不說「他說」。如果將軍說「我很生氣」，我也說「我很生氣」。

- Q:|V Do|S you|V ever *soften*|O the words?=問：你有沒有試過把話說得溫和一點？
- Never.|S An insult|V has to arrive|M as an insult.|- But|S I|V may take|O a very slow breath|M first.=從來沒有。侮辱的話，也要原原本本傳到。不過我會先慢慢吸一口氣。

- Q:|S What|V was|C your hardest moment?=問：最難的一刻是什麼？
S A joke.|S One side|V laughed,|- and|S I|V had|O two seconds.=是一個笑話。一邊笑了，而我只有兩秒。
S I|V said:|S "He|V has just told|O a joke|D that I cannot translate.|V Please|V laugh."=我說：「他剛剛說了一個我翻譯不到的笑話，請笑。」
S They|V did.|S Then|S both sides|V laughed|M at that.=他們真的笑了。然後兩邊都為這件事而笑。

- Q:|- And|S the talks?=問：那和談呢？
S They|V *signed*|M on Thursday.=星期四簽了約。`,
        w: [['interpret', 22, ['傳譯', '打架', '拍照'], 'If the general says', '別人說什麼，他就用另一種語言說出來。'], ['soften', 59, ['說得溫和一點', '說得大聲一點', '重複一次'], 'An insult has to arrive', 'soft 是軟，-en 是變成：把難聽的話變軟。'], ['signed', 8, ['簽了約', '貼了招牌', '唱了歌'], 'And the talks?', '問和談結果怎樣：簽了約。']],
        q: [['為什麼他也說「我很生氣」？', '他代替將軍說話', '他真的生氣', '他想嚇人', 1], ['對方說侮辱的話，他會怎樣？', '照樣翻譯', '說得好聽一點', '不說出來', 3], ['他怎樣翻譯那個笑話？', '直接請大家笑', '慢慢解釋', '說另一個笑話', 6]] },
      { k: 'feat', t: '過關：用酒打的仗', from: 'MAPS AND PEOPLE', head: 'The Politest War in the World', sub: 'Two countries, one rock and a lot of bottles', by: 'Oscar Lind', pic: 'hansisle', pull: 'Nobody was ever hurt.', b: `
S Hans Island|V is|C a bare rock|A in the Arctic,|M halfway between Canada and Greenland.=漢斯島是北極一塊光禿禿的石頭，在加拿大和格陵蘭的正中間。
S Nobody|V lives|A there.|S Nothing|V grows|A there.=那裏沒有人住，也沒有東西生長。
- Yet|M for almost fifty years,|S both Canada and Denmark|V *claimed*|O it.=但是差不多五十年來，加拿大和丹麥都說它是自己的。

M In 1984,|S Canadian soldiers|V planted|O a flag|A on it|- and|V left|O a bottle of whisky.=1984 年，加拿大士兵在島上插了一面旗，留下一瓶威士忌。
M Later that year,|S a Danish minister|V flew|A in,|V put up|O his own flag|- and|V left|O a bottle too.=同年稍後，一位丹麥部長飛來，豎起自己的旗，也留下一瓶酒。
M For years|S the two sides|V *took turns*:|O a new flag, a new bottle.=多年來，兩邊輪流來：一面新旗，一瓶新酒。

M In June 2022|S they|V finally cut|O the island|A in two,|M along a natural crack in the rock.=2022 年 6 月，他們終於沿着石上一條天然裂縫，把島分成兩半。
M At the *ceremony*,|S the ministers|V exchanged|O one last bottle each.=在儀式上，部長們交換了最後一瓶酒。
M As a result,|S Canada and Denmark|V now share|O a land border|- a very short one.=結果，加拿大和丹麥現在有了陸地邊界，非常短的一條。`,
        w: [['claimed', 18, ['說是自己的', '賣掉了', '忘記了'], 'both Canada and Denmark', '兩個國家都要同一塊石頭：都說是自己的。'], ['took turns', 7, ['輪流', '轉彎', '賽跑'], 'a new flag, a new bottle', '你來一次，我來一次：輪流。turn 是「輪到」。'], ['ceremony', 26, ['儀式', '戰場', '監獄'], 'exchanged one last bottle', '簽約時大家交換禮物的場合：儀式。']],
        q: [['島上有什麼？', '什麼都沒有', '一條村', '石油', 1], ['加拿大士兵留下了什麼？', '一面旗和一瓶酒', '一封信和一條船', '一間小屋', 3], ['這場「仗」最後怎樣完結？', '把島分成兩半', '加拿大贏了', '島沉了', 6]] }
    ],
    wd: [
      { n: '談判的人', w: ['ambassador|S|大使|The ambassador speaks five languages.|大使會說五種語言。', 'diplomat|S|外交官|A diplomat never shouts.|外交官從不大叫。', 'ally|S|盟友|Norway is our ally.|挪威是我們的盟友。', 'delegation|S|代表團|The delegation arrived by train.|代表團坐火車來到。', 'envoy|S|特使|The envoy carried one letter.|特使帶着一封信。', 'civilian|S|平民|Every civilian was safe.|所有平民都平安。', 'monarch|S|君主|The monarch has little power.|君主沒有多少權力。', 'mediator|S|調解人|The mediator sat in the middle.|調解人坐在中間。'] },
      { n: '打仗和停戰', w: ['invade|V|入侵|They did not dare to invade.|他們不敢入侵。', 'surrender|V|投降|We will never surrender.|我們永不投降。', 'retreat|V|撤退|The army had to retreat.|軍隊要撤退。', 'provoke|V|挑釁；激怒|Do not provoke the dog.|不要激怒那隻狗。', 'truce|O|停戰；暫時和好|The brothers called a truce.|兩兄弟宣布休戰。', 'ceasefire|O|停火|The ceasefire held all night.|停火維持了整晚。', 'tension|O|緊張氣氛|You could feel the tension.|你感覺到緊張氣氛。', 'revenge|O|報復|He did not want revenge.|他不想報復。'] },
      { n: '談判桌上', w: ['stalemate|O|僵持不下|The stalemate lasted a year.|僵局維持了一年。', 'negotiation|O|談判|The negotiation took nine hours.|談判用了九小時。', 'concession|O|讓步|We made one small concession.|我們作了一個小讓步。', 'sanction|O|制裁|The sanction hurt both sides.|制裁令雙方都受損。', 'deadlock|O|僵局|The talks ended in deadlock.|會談陷入僵局。', 'reconcile|V|和好；調和|The sisters want to reconcile.|兩姊妹想和好。', 'unanimous|C|全體一致的|The vote was unanimous.|投票全體一致。', 'mutual|C|互相的|The respect is mutual.|大家互相尊重。'] },
      { n: '國家', w: ['nation|S|國家；民族|The whole nation watched it.|全國人民都在看。', 'capital|S|首都|Canberra is the capital.|坎培拉是首都。', 'flag|O|旗|They put up a flag.|他們豎起一面旗。', 'anthem|O|國歌|Please stand for the anthem.|奏國歌時請起立。', 'colony|O|殖民地|It was once a colony.|它以前是殖民地。', 'independence|O|獨立|They celebrate independence in July.|他們七月慶祝獨立。', 'empire|O|帝國|The empire fell in a year.|那個帝國一年之內倒下。', 'ethnic|C|民族的；族裔的|We love ethnic food.|我們喜歡各民族的菜。'] }
    ],
    mt: { t: '談判桌上的整塊字', tip: ['一個動詞，三種場合', 'reach 可以是伸手拿到，也可以是達成協議。看後面跟着什麼，再看整句在說什麼事。'], s: [
      ['reach', '到達、達成', 'After nine hours, the two sides ___.', '九小時之後，雙方達成協議。', [['reached an agreement', '達成了協議'], ['reached the top shelf', '拿到最高一層'], ['reached retirement age', '到了退休年齡']], 0, '「雙方」談了九小時：達成協議。'],
      ['draw', '畫、拉', 'They ___ down the middle of the kitchen.', '他們在廚房正中間畫了一條線。', [['drew a crowd', '吸引了一羣人'], ['drew a line', '畫了一條線'], ['drew a bath', '放了洗澡水']], 1, '在中間、由頭到尾的：一條線。'],
      ['meet', '遇見、滿足', 'We cannot ___; Friday is too soon.', '我們趕不及限期，星期五太快了。', [['meet a friend', '見朋友'], ['meet your needs', '滿足你的需要'], ['meet the deadline', '趕及限期']], 2, '星期五太快：說的是時間，限期。'],
      ['break', '打破', 'A small joke ___ at the start of the talks.', '會談開始時，一個小笑話打破了冷場。', [['broke the ice', '打破冷場'], ['broke the bad news', '說出壞消息'], ['broke the window', '打破窗']], 0, '笑話令大家放鬆：把「冰」打破。'],
      ['keep', '保持', 'The army was sent there to ___.', '軍隊被派到那裏維持和平。', [['keep a diary', '寫日記'], ['keep the peace', '維持和平'], ['keep the change', '不用找錢']], 1, '派軍隊去做什麼？維持和平。'],
      ['come', '來', 'The new border rules ___ on Monday.', '新的邊境規則星期一生效。', [['come to an end', '完結'], ['come as a surprise', '令人意外'], ['come into force', '生效']], 2, '「新」規則，由星期一開始：生效。'] ] },
    br: { t: '條約的長句', tip: ['先找 shall，再向兩邊剪', '條約的骨架是「誰 shall 做什麼」。in the event of、within ten days 這些，各自是一塊。'], s: [
      ['Each _ party | shall return _ the land | within ten _ days.', '每一方|須歸還土地|十日之內', 'shall return 是動作，最後一塊是限期。'],
      ['In the _ event of | bad _ weather, | the meeting | will be _ moved.', '如果遇上|壞天氣|會議|會改期', 'In the event of 四個字當一個字。'],
      ['The island | that both countries _ wanted | had nothing _ on it | but stones.', '那個島|兩個國家都想要的|上面什麼都沒有|只有石頭', '主角 The island 之後夾着一塊；動作是 had。'],
      ['Neither _ side | was ready | to say _ sorry | first.', '兩邊都不|準備好|說對不起|先', 'Neither side 是主角；to say sorry 是一塊。'],
      ['The general _ agreed | to stop _ the fighting | in exchange _ for food.', '將軍同意|停止戰鬥|來換取食物', 'in exchange for food：四個字說「換來什麼」。'],
      ['As a _ result of | what he _ said, | the border | was closed _ again.', '因為|他說的話|邊界|又關了', 'what he said 整塊是一樣東西：他說的話。'] ] },
    od: { t: '停戰的次序', tip: ['先簽約，還是先撤走？', 'until、once、before 都在說先後。not … until ＝要等後面那件事做完，前面那件才會發生。'], s: [
      ['They will not {sign} until the last soldier {has left}. Then the bridge {will reopen}.', '最後一個士兵離開之前，他們不會簽約。之後大橋會重開。', ['簽約', '士兵離開', '大橋重開'], [1, 0, 2], 'not … until：士兵先走，才簽約，最後開橋。'],
      ['Once both sides {have voted}, the treaty {comes into force}, 30 days after it {is published}.', '雙方投票之後，條約會公布，再過三十日生效。', ['雙方投票', '條約生效', '條約公布'], [0, 2, 1], '30 days after：公布在前，生效在後。'],
      ['The two kings {met} on the bridge their fathers {had burned} and {built it again}.', '兩個國王在父親燒毀的橋上見面，然後重建了它。', ['國王見面', '父親燒橋', '重建大橋'], [1, 0, 2], 'had burned 是上一代的事，最早。'],
      ['Before {shaking hands}, he {took off his gloves}, which she {had given him} as a boy.', '握手之前，他脫下手套，那是她在他小時候送的。', ['握手', '脫下手套', '送手套'], [2, 1, 0], 'as a boy：小時候最早；握手最後。'],
      ['The town {changed its name} after the war {ended}, but the old signs {stayed up} for years.', '戰爭完結之後，小鎮改了名，但是舊路牌多年後還在。', ['改名', '戰爭完結', '舊路牌仍在'], [1, 0, 2], 'after 後面的先發生：戰爭完結，改名，路牌還在。'],
      ['He {read the letter} twice, {called his enemy} and {invited him to dinner}.', '他把信讀了兩次，打電話給敵人，請他來吃飯。', ['讀信', '打電話', '請他吃飯'], [0, 1, 2], '三個動作用逗號排好：照次序做。'] ] }
  });

  /* ═════ 第 77 站 傳統 ═════ */
  S(77, {
    st: { n: '傳統', can: '看得懂廟宇守則、節日介紹和手藝故事：怎樣做、由哪裏來、為什麼還在做。', st: [81], art: 's77',
      more: ['make a wish、make a mess：看場合選整塊', '介紹傳統的長句，一塊塊剪開', '先洗手、先燒香，還是先脫鞋？'] },
    tr: { n: '顏色不是顏色', idea: '每個地方，顏色都有自己的意思。英文的 white lie、in the red、green light，說的不是顏色。先想想那種顏色給人什麼感覺，再看旁邊的字。',
      ex: ['It was only a *white lie*: he said he loved the hat.', 'white 是白，乾乾淨淨：沒有惡意的謊話。', 'he said he loved the hat'],
      l: [
        { n: '人和心情', s: [
          ['He went *green with envy* when he saw my new bike.', '他看見我的新單車，羨慕得不得了。', ['羨慕得不得了', '想吐', '很環保'], 'my new bike', '看見別人有好東西：羨慕。英文說臉會變綠。'],
          ['Three doctors, two judges and me, the *black sheep*.', '三個醫生、兩個法官，還有我，家裏的異類。', ['家裏的異類', '最小的孩子', '養羊的人'], 'Three doctors, two judges and me', '人人都很體面，只有我不同：羊羣裏唯一的黑羊。'],
          ['I *saw red* when he pushed my grandmother.', '他推我外婆，我就火了。', ['非常生氣', '看見血', '害羞了'], 'he pushed my grandmother', '紅色是火。有人推外婆，當然火冒三丈。'],
          ['She has been feeling *blue* since the cat left.', '貓走了之後，她一直悶悶不樂。', ['悶悶不樂', '很冷', '很自由'], 'since the cat left', '貓不見了，心情怎樣？藍色是憂鬱。'],
          ['He is a *yellow-bellied* man who runs from mice.', '他是個連老鼠都怕的膽小鬼。', ['膽小的', '很胖的', '富有的'], 'runs from mice', '見到老鼠就跑：膽小。'],
          ['Our garden is a jungle, but Mum has *green fingers*.', '我們的花園像森林，因為媽媽很會種花。', ['很會種花', '手很髒', '戴着手套'], 'garden', '手指一碰，什麼都變綠：種什麼活什麼。']] },
        { n: '錢、工作和規矩', s: [
          ['The shop is *in the red* and may close by May.', '那家店正在虧本，五月前可能關門。', ['虧本', '很受歡迎', '賣紅色的東西'], 'may close', '以前賬簿用紅色墨水寫虧了的錢。'],
          ['After one good year we are back *in the black*.', '經過一個好年，我們又有盈餘了。', ['有盈餘', '停電', '欠債'], 'After one good year', '和 in the red 相反：黑色墨水寫賺到的錢。'],
          ['The boss gave us the *green light*, so we start on Monday.', '老闆批准了，我們星期一開始。', ['批准', '交通燈', '一盞新燈'], 'so we start on Monday', '綠燈可以走：可以開始了。'],
          ['Is it legal? It is a *grey area*. Ask a lawyer.', '合法嗎？這是灰色地帶，去問律師。', ['說不清的地帶', '停車場', '舊城區'], 'Is it legal?|Ask a lawyer', '不黑也不白：法律沒有說清楚。'],
          ['There is so much *red tape*: nine forms for one tree.', '手續太繁複了：為了一棵樹填九張表。', ['繁複的手續', '紅色膠紙', '禮物絲帶'], 'nine forms for one tree', '以前公文用紅帶綁起來：一大堆表格。'],
          ['A man came to our door *out of the blue* with a pig.', '一個男人突然抱着一隻豬來到我們門前。', ['突然', '由海裏', '每天'], 'with a pig', '藍天忽然掉下來的：完全想不到。']] }] },
    tx: [
      { k: 'rite', t: '參觀寺廟守則', from: 'GREEN HILL TEMPLE', head: 'Before You Enter', heads: ['At the Gate', 'Inside', 'On Your Way Out'], b: `
V Welcome.|S The temple|V dates back|M to 1640.|S Your phone|V does not.=歡迎。這座廟建於 1640 年，你的電話不是。

V *Rinse*|O your hands|A at the stone basin.|M Left first,|M then right.=請在石盆沖洗雙手，先左後右。
V Bow|M once.|S The gate|V is|C low,|- so|S you|V will bow|M anyway.=鞠躬一次。門很矮，你總會低頭的。

V Take off|O your shoes|A at the wooden step.=在木台階前脫鞋。
S Photos|V are|C fine,|- but not|M while people are *praying*.=可以拍照，但是有人祈禱的時候不可以。
V Do not touch|O the drum.|S It|V was|C *silent* for two hundred years|- and|S we|V like|O it|M that way.=不要碰那個鼓。它靜了二百年，我們喜歡它這樣。

V Leave|O a coin|- if|S you|V wish.=喜歡的話，可以留下一個硬幣。
V Please check|N that the shoes you put on are yours.=請看清楚，你穿上的鞋是不是自己的。`,
        w: [['Rinse', 67, ['用水沖洗', '舉起', '拍打'], 'at the stone basin', '石盆裏有水，對手做的事：沖一沖。'], ['praying', 20, ['祈禱', '睡覺', '吃飯'], 'temple', '在廟裏，不想被人拍照打擾的事：祈禱。'], ['silent', 4, ['沒有聲音的', '很髒的', '很貴的'], 'Do not touch the drum', '鼓沒有人打，二百年都沒有聲音。']],
        q: [['「你總會低頭的」是什麼意思？', '門太矮，不低頭進不去', '人人都很有禮貌', '地上有錢', 2], ['什麼時候不可以拍照？', '有人祈禱時', '下雨時', '早上', 4], ['離開時要留意什麼？', '不要穿錯鞋', '不要忘記雨傘', '記得敲鼓', 7]] },
      { k: 'talk', t: '老闆給我的紅封包', av: 'f2', pic: 'gift money', vo: 'fm', b: `
A>S My boss|V gave|I me|O a red *envelope*.|V Is|S it|C my pay?=老闆給了我一個紅信封。是我的人工嗎？
B>- No, no.|S It|V is|C New Year money.|S It|V *brings*|O good luck.=不是。那是新年的利是，會帶來好運。
A>- Oh!|- Let's|V see|O how much|- ...=哦！看看有多少……
B>- Stop!|V Never open|O it|A in front of him.|S It|V is|C *rude*.=停！不可以當着他的面打開，很沒禮貌。
A>- Sorry.|V Do|S I|V give|I him|O one|M back?=對不起。我要不要還他一個？
B>V Are|S you|C married?=你結婚了嗎？
A>- No.=沒有。
B>- Then|M no.|S Only married people|V give.|S Single people|V get.=那就不用。結了婚的才派，單身的只管收。
A>M So|S the longer I wait,|S the richer|S I|V get?=那麼我等得越久，就越有錢？
B>S My uncle|V is|C sixty-eight.|S He|V has|O the same plan.=我叔叔六十八歲，他也是這樣打算。`,
        w: [['envelope', 7, ['信封', '毛衣', '帽'], 'Never open it', '紅色、可以打開、裏面有錢：信封。'], ['brings', 26, ['帶來', '打破', '賣出'], 'good luck', '好運不會自己來：紅封包把它帶來。'], ['rude', 15, ['沒禮貌的', '很有趣的', '很安全的'], 'Never open it in front of him', '叫他千萬不要做：這樣做沒禮貌。']],
        q: [['紅信封是什麼？', '新年的好運錢', '他的人工', '生日禮物', 1], ['為什麼不可以立刻打開？', '當面打開沒禮貌', '裏面沒有錢', '會有壞運氣', 3], ['叔叔的「計劃」是什麼？', '不結婚，一直收利是', '早點退休', '開一家信封店', 9]] },
      { k: 'news', t: '只剩一半的舞', head: 'Two Women, Half a Dance Each', pic: 'woman bell', b: `
S The harvest dance of Lower Tarn|V had not been seen|M since 1961.=Lower Tarn 的豐收舞，1961 年之後就沒有人見過。
S The village school|V wanted|N to *revive* it.|S Only two people|V remembered|O the steps.=村校想令它重現。只有兩個人記得舞步。
S Edie Marsh,|D 91,|V knew|O the first half.|S Nell Fry,|D 88,|V knew|O the second.=九十一歲的 Edie Marsh 懂上半段，八十八歲的 Nell Fry 懂下半段。

- There|V was|S one problem.|S They|V had not *spoken*|M for forty years.=有一個問題：她們四十年沒有說過話。
S It|V began|M with a borrowed cake tin.=事情由借了一個蛋糕盤開始。

- So|S the children|V learned|O half a dance|A in one kitchen|- and|O half|A in another.=於是孩子們在一個廚房學上半段，在另一個廚房學下半段。
M On the night,|S the music|V reached|O the middle|- and|V *stopped*.=表演那晚，音樂去到中間，停了。
S Nobody|V had practised|O the turn|D that joins the two halves.=連接兩半的那個轉身，沒有人練過。
S Two old women|V stood up.=兩個老婦人站了起來。
S The cake tin|V was returned|M on Sunday.=星期日，蛋糕盤還了。`,
        w: [['revive', 45, ['令它重現', '禁止它', '拍賣它'], 'had not been seen since 1961', 're- 是再，vive 是活：令它再活過來。'], ['spoken', 3, ['說過話', '跳過舞', '煮過飯'], 'There was one problem', '有「問題」的兩個人，四十年沒有做的事。'], ['stopped', 5, ['停了', '更大聲', '重複了'], 'Nobody had practised the turn', '到了中間，沒有人懂接下去：音樂停下來。']],
        q: [['她們為什麼不說話？', '為了一個蛋糕盤', '為了一支舞', '住得太遠', 4], ['孩子們怎樣學？', '去兩個廚房各學一半', '看錄影片', '看一本書', 5], ['「蛋糕盤還了」說明什麼？', '兩個人和好了', '有人做了蛋糕', '學校要用', 9]] },
      { k: 'letter', t: '外婆的湯怎樣煮', from: 'Grandma', sub: 'You asked for the recipe', pic: 'pot heart', b: `
- Dear Kit,=Kit：
S You|V asked|O how much salt.|S I|V have never *measured* it.=你問要放多少鹽。我從來沒有量過。
S My mother|V said:|S "Until it is enough."|S Her mother|V said|O the same.=我母親說：「放到夠為止。」她的母親也是這樣說。

V Use|O the black pot.|S It|V is|C *older than* I am.=用那個黑色的鍋。它比我還老。
V Put in|O the bones,|O the ginger|- and|O cold water.|- Never hot.=放骨頭、薑和凍水。千萬不要用熱水。
- Then|V leave|O it|C *alone*.|S This|V is|C the hardest part.=然後不要理它。這是最難的一步。

V Taste|O it|M at three o'clock.|S It|V will be|C bad.|M At five|S it|V will be|C better.=三點嚐一嚐，會很難喝。五點就會好一點。
V Add|O salt|M until your grandfather complains.|- Then|V stop.=加鹽，加到你外公投訴為止。然後停手。

S I|V am not writing|O the last thing|A down.=最後一樣東西，我不寫下來。
V Come|A home|- and|S I|V will show|I you.=回家吧，我做給你看。`,
        w: [['measured', 53, ['量過', '買過', '吃過'], 'how much salt', '問「多少」，她答不出：從來沒有量度。'], ['older than', 6, ['比…老', '比…輕', '像…一樣黑'], 'black pot', '說那個黑鍋，還拿自己來比：那個鍋比外婆還老。'], ['alone', 7, ['不理它', '自己吃', '加水'], 'This is the hardest part', 'leave it alone：放着不碰。忍手最難。']],
        q: [['要放多少鹽？', '沒有準確的數', '兩湯匙', '一點都不放', 1], ['最難的一步是什麼？', '不要碰它', '找到那個鍋', '切薑', 5], ['最後一步為什麼不寫？', '想 Kit 回家', '她忘記了', '是商業秘密', 9]] },
      { k: 'feat', t: '過關：永遠新的神社', from: 'PLACES THAT LAST', head: 'The Shrine That Is Always New', sub: 'In Ise, Japan, they keep a building alive by taking it down', by: 'Hana Whitfield', pic: 'iseshrine', pull: 'It has two ages.', b: `
A In the forest of Ise|V stands|S a wooden shrine|D of great *beauty*.=伊勢的樹林裏，有一座非常美的木造神社。
S Next to it|V is|C an empty *plot* of the same size,|D covered in white stones.=旁邊有一塊同樣大小的空地，鋪滿白石。
S The empty plot|V is|C waiting.=那塊空地正在等。

M Every twenty years,|S carpenters|V build|O the whole shrine|A again|M on the empty side.=每二十年，木匠在空的一邊把整座神社重建一次。
- Then|S the old one|V is taken down,|- and|S its wood|V is sent|A to other shrines.=然後拆掉舊的那座，木材送去其他神社。
S They|V have done|O this|M sixty-two times,|M since the year 690.=由 690 年起，他們已經這樣做了六十二次。

M Twenty years|V is|C long enough for wood|N to *age*,|- and|C short enough for a carpenter|N to teach the next one.=二十年，足夠令木材變舊，又短得足以讓一個木匠教會下一個。
S A young helper|V becomes|C the master,|- then|C the old man who watches.=年輕的幫手變成師傅，再變成在旁邊看着的老人。
S What is handed down|V is not|C the wood.|S It|V is|C the hands.=傳下來的不是木，是那雙手。

M In 1923|S they|V even began planting|O a forest|D that will be ready in two hundred years.=1923 年，他們甚至開始種一片二百年後才用得着的樹林。
V Ask|O how old the shrine is,|- and|S you|V will get|O two right answers:|- more than 1,300 years,|- or less than twenty.=你問神社有多少歲，會得到兩個正確答案：超過一千三百歲，或者不到二十歲。`,
        w: [['beauty', 57, ['美', '高度', '重量'], 'a wooden shrine of great', 'beautiful 變成一樣東西：美。'], ['plot', 8, ['一塊地', '故事情節', '陰謀'], 'empty|of the same size', '空的，有大小，鋪了石頭：一塊地。'], ['age', 35, ['變舊', '生日', '數一數'], 'Twenty years', 'age 平時是年紀，這裏是動作：慢慢變老、變舊。']],
        q: [['旁邊的空地有什麼用？', '下一次在那裏重建', '停車', '種花', 3], ['為什麼剛好是二十年？', '老師傅來得及教下一代', '木材很便宜', '法例規定', 6], ['為什麼有兩個答案？', '做法很老，建築很新', '沒有人記得', '有兩座不同的廟', 10]] }
    ],
    wd: [
      { n: '廟裏廟外', w: ['temple|A|寺廟|The temple opens at six.|寺廟六點開門。', 'shrine|A|神社；神龕|We walked up to the shrine.|我們走上神社。', 'monk|S|和尚；僧人|The monk rang the bell.|和尚敲了鐘。', 'priest|S|神父；祭司|The priest told a joke.|神父說了一個笑話。', 'pray|V|祈禱|They pray for rain.|他們祈求下雨。', 'worship|V|崇拜；敬拜|People worship here every day.|人們每天在這裏敬拜。', 'incense|O|香|The room smells of incense.|房間有香的氣味。', 'sacred|C|神聖的|This tree is sacred.|這棵樹是神聖的。'] },
      { n: '過節', w: ['festival|O|節日；慶典|The festival lasts three days.|慶典為期三天。', 'lantern|O|燈籠|Carry the lantern with care.|小心提着燈籠。', 'firework|O|煙花|One firework hit a boat.|一個煙花打中了一條船。', 'procession|O|巡遊隊伍|The procession passed our house.|巡遊隊伍經過我們家。', 'offering|O|祭品；供品|The offering was a red apple.|供品是一個紅蘋果。', 'dragon boat|O|龍舟|The dragon boat won by a nose.|那條龍舟僅僅勝出。', 'zodiac|O|生肖；星座|What is your zodiac animal?|你屬什麼生肖？', 'lunar|C|農曆的；月亮的|Lunar New Year is in February.|農曆新年在二月。'] },
      { n: '一雙手', w: ['craftsman|S|工匠|The craftsman works alone.|那個工匠獨自工作。', 'carpenter|S|木匠|The carpenter made our table.|木匠做了我們的桌子。', 'apprentice|S|學徒|The apprentice swept the floor.|學徒掃了地。', 'carve|V|雕刻|He can carve a bird in an hour.|他一小時可以雕一隻鳥。', 'weave|V|編織|My aunt can weave a basket.|我姨母會編籃子。', 'pottery|O|陶器|The pottery is a thousand years old.|那件陶器有一千年。', 'bamboo|O|竹|The fence is made of bamboo.|籬笆是竹做的。', 'handmade|C|手工做的|Each one is handmade.|每一個都是手工做的。'] },
      { n: '傳下去', w: ['superstition|O|迷信|It is only a superstition.|那只是迷信。', 'folklore|O|民間傳說|The fox is common in folklore.|狐狸在民間傳說中很常見。', 'taboo|O|禁忌|Red ink is a taboo here.|在這裏，紅墨水是禁忌。', 'hand down|V|傳下來|They hand down the tools.|他們把工具傳下去。', 'revive|V|令…重現；救活|We want to revive the song.|我們想令那首歌重現。', 'date back|V|追溯到|Both dances date back to 1700.|兩支舞都起源於 1700 年。', 'authentic|C|正宗的；真的|Is this soup authentic?|這個湯正宗嗎？', 'elder|S|長者|The village elder sat first.|村中長者先坐下。'] }
    ],
    mt: { t: '節日裏的整塊字', tip: ['許願和弄亂，都是 make', 'make 後面跟什麼，意思就差很遠。說英文的人不是逐個字砌，是整塊說出來的。'], s: [
      ['make', '做、令', 'She closed her eyes, ___ and blew out the candles.', '她閉上眼睛，許了願，吹熄蠟燭。', [['made a wish', '許了願'], ['made a mess', '弄得一團糟'], ['made a phone call', '打了電話']], 0, '閉上眼、吹蠟燭：中間那件事是許願。'],
      ['bring', '帶來', 'A red door is said to ___.', '據說紅色的門會帶來好運。', [['bring an umbrella', '帶雨傘'], ['bring good luck', '帶來好運'], ['bring up a child', '養大孩子']], 1, 'is said to：是傳說。門不會帶傘。'],
      ['break', '打破', 'This year they ___ and let the girls carry the dragon.', '今年他們打破傳統，讓女孩子抬龍。', [['broke for lunch', '停下吃午飯'], ['broke the glass', '打破玻璃'], ['broke with tradition', '打破傳統']], 2, '以前不准，今年准了：和傳統分手。'],
      ['burn', '燒', 'At New Year, thousands of people ___ at this temple.', '新年時，幾千人在這座廟燒香。', [['burn incense', '燒香'], ['burn the toast', '烤焦麵包'], ['burn a lot of energy', '消耗很多體力']], 0, 'at this temple：在廟裏燒的是香。'],
      ['pay', '付', 'Once a year we go up the hill to ___ to our ancestors.', '我們每年上山一次，向祖先致敬。', [['pay the rent', '交租'], ['pay our respects', '致敬'], ['pay in cash', '付現金']], 1, '對祖先，付的不是錢，是敬意。'],
      ['tell', '告訴、分辨', 'An old man under the bridge will ___ for ten dollars.', '橋下有個老人，收十元替你算命。', [['tell you a secret', '告訴你秘密'], ['tell the time', '看時間'], ['tell your fortune', '替你算命']], 2, '收錢、在橋下：算命先生。'] ] },
    br: { t: '介紹傳統的長句', tip: ['which、that 帶來一塊介紹', '說傳統的句子喜歡一路加資料：在哪裏、由誰、為什麼。每加一樣，就是一塊。'], s: [
      ['The bell | that hangs _ by the gate | is rung _ only once | a year.', '那個鐘|掛在門口旁邊的|只會敲一次|一年', 'that hangs by the gate 說是哪個鐘。'],
      ['On the first _ night, | every _ family | puts a _ light | in the window.', '第一晚|每家人|放一盞燈|在窗前', '時間、主角、動作、地方：四塊。'],
      ['Nobody _ remembers | why the men _ wear | their hats _ backwards.', '沒有人記得|為什麼男人戴|帽子反轉戴', 'why 帶來一條藏着的問題。'],
      ['What began _ as a joke | is now | the oldest _ party | in town.', '由笑話開始的事|現在是|最老的派對|在鎮上', 'What began as a joke 整塊是主角。'],
      ['The paper _ boats, | made by _ children, | carry _ candles | out to sea.', '那些紙船|由孩子做的|載着蠟燭|出海去', '兩個逗號夾着一塊補充。'],
      ['It is _ bad luck | to give _ a clock | to someone _ you love.', '會帶來壞運|送鐘|給你愛的人', 'It is bad luck 先說結論，後面才說做什麼事。'] ] },
    od: { t: '先做哪一步', tip: ['守則不一定照次序寫', 'before、after、not until、first 才是真正的次序。做錯次序，在廟裏就很尷尬了。'], s: [
      ['Before you {ring the bell}, {throw in a coin}, but {bow} first of all.', '敲鐘之前先投硬幣，不過最先要鞠躬。', ['敲鐘', '投硬幣', '鞠躬'], [2, 1, 0], 'first of all：鞠躬最先；before 後面的敲鐘最後。'],
      ['You may not {eat} until the oldest person {has sat down} and {picked up her chopsticks}.', '最年長的人坐下、拿起筷子之後，你才可以吃。', ['你開始吃', '長者坐下', '長者拿起筷子'], [1, 2, 0], 'not … until：要等後面兩件事做完。'],
      ['{Light the lamp} after {closing the door}, and {make your wish} last.', '關門之後點燈，最後許願。', ['點燈', '關門', '許願'], [1, 0, 2], 'after closing the door：先關門。'],
      ['They {eat the cake} that was {cut} at midnight, once the children {have found the coin} in it.', '半夜切蛋糕，孩子找到裏面的硬幣之後，大家才吃。', ['吃蛋糕', '切蛋糕', '找到硬幣'], [1, 2, 0], 'once ＝一到那時：找到硬幣，才可以吃。'],
      ['The boat {is burned} on the third day, having {been carried} through the streets it {was built} in.', '船在街上造好，抬過大街，第三天燒掉。', ['燒船', '抬着船巡遊', '造船'], [2, 1, 0], '全句倒轉寫：先造，再抬，最後燒。'],
      ['She {lit the last lantern}, {let it go} over the water and only then {began to cry}.', '她點起最後一個燈籠，放到水上，到那時才哭起來。', ['點燈籠', '放燈籠', '哭起來'], [0, 1, 2], 'only then ＝到那時才：哭是最後。'] ] }
  });

  /* ═════ 第 78 站 婚禮 ═════ */
  S(78, {
    st: { n: '婚禮', can: '看得懂喜帖、祝酒詞和家族故事：誰和誰是什麼關係，大家祝福什麼。', st: [82], art: 's78',
      more: ['tie the knot、run in the family：整塊才有意思', '祝酒詞的長句，剪開來看笑位', '先認識、先分手、先結婚？排出一段故事'] },
    tr: { n: '家人像積木', idea: '英文的親戚，用幾塊積木拼出來：step- 是再婚帶來的，half- 是同一個爸爸或媽媽，great- 是再上一代，-in-law 是結婚之後才有的。',
      ex: ['My *mother-in-law* moved in the day after the wedding.', 'in-law 是「法律上的」：因為結婚而有的媽媽。', 'after the wedding'],
      l: [
        { n: '拼出來的親戚', s: [
          ['Dad married again, so now I have a *stepsister*.', '爸爸再婚，所以我現在有一個繼姐妹。', ['再婚帶來的姐妹', '雙胞胎姐妹', '鄰居的女兒'], 'Dad married again', 'step- 是再婚帶來的。'],
          ['We share a father but not a mother: he is my *half-brother*.', '我們同父異母，他是我的半個兄弟。', ['同父異母的兄弟', '最矮的兄弟', '表兄弟'], 'share a father but not a mother', '只有一半相同：同一個爸爸。'],
          ['My *great-grandfather* was born in 1898, two before Dad.', '我的曾祖父生於 1898 年。', ['曾祖父', '很偉大的爸爸', '叔叔'], 'born in 1898', 'great- 不是「偉大」，是再上一代。'],
          ['Her *sister-in-law* is her husband\'s twin.', '她的小姑是她丈夫的雙胞胎。', ['丈夫的姐妹', '自己的姐妹', '女律師'], "her husband's twin", '因為結婚才有的姐妹：丈夫那邊的。'],
          ['His *godfather* held him in church and never forgot a birthday.', '教父在教堂抱過他，每年都記得他的生日。', ['教父', '繼父', '神父的兒子'], 'held him in church', 'god 是神：在教堂裏認的爸爸。'],
          ['She is a *grandmother* of nine at fifty, and still races bikes.', '她五十歲已經有九個孫，還參加單車比賽。', ['婆婆、祖母', '媽媽', '新娘'], 'of nine at fifty', 'grand- 是隔一代：孩子的孩子叫她的。']] },
        { n: '由關係推出來', s: [
          ["My sister's son is my favourite *nephew*, and my only one.", '姐姐的兒子是我最疼的外甥，也是唯一的一個。', ['外甥、姪兒', '哥哥', '同學'], "My sister's son", '答案就在前面：姐姐的兒子。'],
          ['Both his parents died at sea, so the *orphan* went to his aunt.', '他父母都死在海上，這個孤兒就去了姨母家。', ['孤兒', '水手', '醫生'], 'Both his parents died', '父母都不在的孩子：孤兒。'],
          ['He is sixty and still a *bachelor*; he says he likes the quiet.', '他六十歲，還是單身，他說喜歡安靜。', ['單身漢', '新郎', '爺爺'], 'he likes the quiet', '一個人住，喜歡安靜，沒有太太：單身漢。'],
          ['The king had no children, so his *heir* was a cousin in Spain.', '國王沒有孩子，所以繼承人是西班牙的表弟。', ['繼承人', '敵人', '廚師'], 'had no children', '國王死了，誰來接？繼承人。'],
          ['I have three *siblings*: two brothers and a sister.', '我有三個兄弟姐妹：兩個兄弟，一個姐妹。', ['兄弟姐妹', '孩子', '寵物'], 'two brothers and a sister', '冒號後面就是解釋。'],
          ['Her *ancestors* came by ship three hundred years ago.', '她的祖先三百年前坐船來到。', ['祖先', '子孫', '客人'], 'three hundred years ago', '三百年前的家人：祖先。']] }] },
    tx: [
      { k: 'wed', t: '喜帖', from: 'YOU ARE INVITED', head: 'Lena & Theo', pair: ['Lena', 'Theo'], cells: [['Date', 'Saturday 14 June'], ['Time', '3:00 pm'], ['Place', 'Old Mill Barn']], b: `
M Together with their families,|S Lena Hart and Theo Bell|V *request*|O the pleasure of your company|A at their wedding.=Lena Hart 和 Theo Bell 聯同雙方家人，誠意邀請您出席婚禮。

S Dinner and dancing|V will *follow*.|S Her uncle|V will also sing.|S We|V could not stop|O him.=之後有晚宴和跳舞。她的叔叔也會唱歌，我們阻止不了。
- Dress:|- anything but white.|S The dog|V is|C the only *exception*.=服裝：什麼都可以，除了白色。只有那隻狗例外。

V Please reply|M by 1 May|- and|V tell|I us|O about any allergies.=請在 5 月 1 日前回覆，並告訴我們有沒有過敏。
S Your presence|V is|C the only present we need.|- But|S we|V do not own|O a kettle.=你來就是最好的禮物。不過，我們沒有水煲。`,
        w: [['request', 46, ['邀請、請求', '拒絕', '唱出'], 'your company at their wedding', '喜帖的正式說法：請你來。company 不是公司，是「陪伴」。'], ['follow', 23, ['跟着就是', '取消', '提早'], 'Dinner and dancing', '婚禮之後的節目：跟着來。'], ['exception', 14, ['例外', '主角', '顏色'], 'anything but white', '人人不准穿白，只有牠可以：例外。']],
        q: [['客人不可以穿什麼？', '白色', '紅色', '牛仔褲', 2], ['什麼時候之前要回覆？', '5 月 1 日', '6 月 14 日', '下午三點', 3], ['最後一句其實想說什麼？', '想收一個水煲做禮物', '不要帶禮物', '婚禮上沒有茶', 4]] },
      { k: 'talk', t: '誰是誰？', av: 'f1', pic: 'mptree question', vo: 'fm', b: `
A>- So|S who|V is|C the lady in purple?=紫色衣服那位女士是誰？
B>- That|V 's|C my *stepmother*.|M Next to her|V is|S my mother.=那是我繼母。旁邊那位是我媽媽。
A>S They|V 're *laughing*|M together!=她們一起大笑！
B>S They|V get on|M very well.|S They both|V know|O my father.=她們很合得來。兩個都很了解我爸爸。
A>- And|S the boy under the table?=桌子下面那個男孩呢？
B>S My *half-brother*.|S He|V 's looking for|O his other half-brother's shoe.=我同父異母的弟弟。他在找他另一個半兄弟的鞋。
A>V Wait.|V Is|S that one|C your brother too?=等一等。那個也是你的兄弟嗎？
B>- No.|- Yes.|V Let|I me|V draw|I you|O a map.=不是。是。我畫張地圖給你吧。
A>- And|S the man with the guitar?=拿結他那個男人呢？
B>- No idea.|S He|V comes|A to every wedding.=不知道。每場婚禮他都會來。`,
        w: [['stepmother', 78, ['繼母', '外婆', '老師'], 'Next to her is my mother', '媽媽在旁邊，這位是爸爸後來娶的。'], ['laughing', 10, ['大笑', '吵架', '哭'], 'They get on very well', '她們很合得來：在一起笑。'], ['half-brother', 78, ['半個兄弟', '小狗', '同學'], 'under the table', '同一個爸爸，不同的媽媽。']],
        q: [['她的媽媽和繼母關係怎樣？', '很好', '不說話', '互相不認識', 3], ['她為什麼要畫地圖？', '家人關係太複雜', '客人迷了路', '想介紹餐廳', 7], ['拿結他的男人是誰？', '沒有人知道', '新郎的爸爸', '她的叔叔', 9]] },
      { k: 'news', t: '婚紗為什麼是白色？', head: 'Why Is It White?', pic: 'crown ring', b: `
M Two hundred years ago,|S most brides|V did not wear|O white.=二百年前，大部分新娘不穿白色。
S They|V wore|O their best dress,|D whatever colour it was,|- and|V wore|O it|M again on Sunday.=她們穿自己最好的裙，什麼顏色都可以，星期日再穿。
S White|V was|C hard to *wash*.=白色很難洗。

M On 10 February 1840,|S Queen Victoria|V married|O Prince Albert|M in white satin.=1840 年 2 月 10 日，維多利亞女王穿着白色緞子，嫁給亞伯特親王。
S She|V chose|O white|N to show off the *lace*,|D which was made by hand in Devon.=她選白色，是為了襯托花邊，那些花邊是在 Devon 手工做的。
S The lace makers there|V were losing|O their work,|- and|S the queen's order|V saved|O them.=那裏做花邊的人正失去工作，女王的訂單救了她們。

S She|V was not|C the first bride in white.=她不是第一個穿白色的新娘。
- But|S her picture|V travelled|A around the world,|- and|S everyone|V wanted|N to *look like* a queen.=但是她的畫像傳遍世界，人人都想像女王一樣。
S Today a white dress|V is worn|M once,|- and|S nobody|V minds|O the washing.=今天白色婚紗只穿一次，沒有人介意難洗了。`,
        w: [['wash', 13, ['洗', '找到', '賣'], 'White was hard to', '白色容易髒，難在哪裏？難洗。'], ['lace', 26, ['花邊', '鞋帶', '皇冠'], 'made by hand', '裙上手工做的裝飾。鞋帶也叫 lace，但是這裏說的是婚紗。'], ['look like', 7, ['看起來像', '看着', '尋找'], 'a queen', '人人學她穿白色：想似她。']],
        q: [['以前的新娘通常穿什麼？', '自己最好的一條裙', '一定是紅色', '向人借的裙', 1], ['女王為什麼選白色？', '想襯托花邊', '白色最便宜', '媽媽要求', 4], ['為什麼後來人人都穿白？', '看見女王的畫像', '法例規定', '洗衣機出現了', 7]] },
      { k: 'speech', t: '伴郎致詞', from: 'THE BEST MAN', head: 'Theo and the Umbrella', pic: 'cup umbrella', b: `
- Good evening.|S I|V am|C Max.|S I|V have known|O Theo|M since we were six,|- and|S I|V have|O photos.=大家好，我是 Max。我六歲就認識 Theo，而且我有照片。

S Theo|V met|O Lena|A at a bus stop|M in the rain.=Theo 在雨中的巴士站遇見 Lena。
S He|V *offered*|I her|O his umbrella.|S She|V said|O yes.|S His bus|V came,|- and|S he|V *let* it go.=他把雨傘讓給她。她說好。他的車來了，他由得它開走。
S He|V let|O four buses|V go.=他讓四班車開走了。

S He|V came|A home|M soaking wet|- and|V said:|S "Max,|S I|V lost|O my umbrella."=他濕透了回來，說：「Max，我不見了雨傘。」
S I|V have never seen|O a man so *pleased* about an umbrella.=我從未見過有人為一把雨傘這麼高興。

- Lena,|V may|S you both|V always have|O rain,|- and|M never quite enough umbrellas.=Lena，願你們常常遇到雨，而雨傘永遠差一點點。
V Please raise|O your glasses:|- to one umbrella!=請舉杯：敬那一把雨傘！`,
        w: [['offered', 26, ['主動給', '搶走', '賣給'], 'She said yes', '她說「好」：他先開口，把傘讓給她。'], ['let', 23, ['由得它', '叫停', '登上'], 'four buses go', '車來了，他不上，看着它走。'], ['pleased', 15, ['高興的', '生氣的', '害怕的'], 'I lost my umbrella', '不見了傘，卻不是不開心：因為遇見了她。']],
        q: [['Theo 為什麼讓四班車走了？', '想和 Lena 多待一會', '沒有錢', '車上太擠', 3], ['他的雨傘去了哪裏？', '給了 Lena', '留在巴士上', '被風吹走', 2], ['伴郎祝他們什麼？', '常常要共用一把傘', '永遠好天氣', '買一把大傘', 6]] },
      { k: 'feat', t: '過關：一條裙，十一個新娘', from: 'FAMILY STORIES', head: 'One Dress, Eleven Brides', sub: 'A wedding dress that would not retire', by: 'June Alder', pic: 'elevenbrides', pull: 'It needed 200 hours of care.', b: `
M In 1895,|S a young woman named Mary Lowry Warren|V got married|A in Buffalo, New York.=1895 年，一位叫 Mary Lowry Warren 的年輕女子，在紐約州水牛城結婚。
S Her dress|V was|C satin,|M with huge *sleeves*,|D the fashion of the day.=她的裙是緞子做的，袖子很大，是當時的潮流。
S She|V could not have guessed|N that it would *outlive* her.=她一定猜不到，那條裙活得比她還長。

S Her granddaughters|V wore|O it.|- Then|S cousins and great-granddaughters.=她的孫女穿過它，然後是表姐妹和曾孫女。
M Each time|S someone|V took|O it|A in|- or|V let|O it|A out,|- and|S the dress|V went on.=每一次，有人把它改窄或放寬，裙子又繼續下去。

M By 2015,|S ten brides|V had worn|O it,|- and|S it|V was falling to *pieces*.=到 2015 年，已經有十個新娘穿過它，它快要散了。
S The eleventh|V was|C the first bride's great-great-granddaughter.=第十一個，是第一位新娘的玄孫女。
S A dressmaker|V spent|O 200 hours|M mending it,|M and made new sleeves.=裁縫花了二百小時修補它，還做了新的袖子。

S The dress|V is|C no longer white,|- but|C the colour of weak tea.=那條裙不再是白色，變成了淡茶的顏色。
S Nobody in the family|V minds.=家裏沒有人介意。
M When she puts it on,|S a bride|V is never|C the only one|A in it.=新娘穿上它的時候，裙裏從來不只她一個人。`,
        w: [['sleeves', 26, ['袖子', '鈕扣', '鞋'], 'Her dress', '裙上面可以很大的一部分，後來還要重新做。'], ['outlive', 76, ['活得比…長', '住在外面', '不及…美'], '1895|By 2015', 'out- 是勝過：裙比人活得更久。'], ['pieces', 26, ['碎塊', '和平', '衣架'], 'ten brides had worn it', '穿了一百二十年：快要散開一塊塊。']],
        q: [['第一位新娘什麼時候結婚？', '1895 年', '1995 年', '2015 年', 0], ['第十一個新娘是第一個的什麼人？', '玄孫女', '女兒', '妹妹', 6], ['最後一句是什麼意思？', '以前的新娘都好像陪着她', '裙子太大', '有兩個新娘', 10]] }
    ],
    wd: [
      { n: '婚禮上', w: ['bride|S|新娘|The bride was an hour late.|新娘遲到了一小時。', 'bridesmaid|S|伴娘|The bridesmaid held the ring.|伴娘拿着戒指。', 'best man|S|伴郎|The best man lost the ring.|伴郎不見了戒指。', 'vow|O|誓言|He forgot his vow.|他忘記了誓言。', 'veil|O|頭紗|The wind took her veil.|風把她的頭紗吹走了。', 'toast|O|祝酒|I want to make a toast.|我想祝酒。', 'honeymoon|O|蜜月|They spent their honeymoon in a tent.|他們在帳篷裏度蜜月。', 'engagement|O|訂婚|Their engagement lasted ten years.|他們訂婚十年才結婚。'] },
      { n: '親戚', w: ['niece|S|姪女；外甥女|My niece is older than me.|我的姪女比我大。', 'nephew|S|姪兒；外甥|My nephew collects stones.|我的外甥收集石頭。', 'stepmother|S|繼母|Her stepmother taught her to drive.|她的繼母教她開車。', 'mother-in-law|S|奶奶；外母|My mother-in-law cooks for ten.|我奶奶煮十個人的飯。', 'spouse|S|配偶|Your spouse may come too.|你的配偶也可以來。', 'relative|S|親戚|A distant relative sent flowers.|一位遠房親戚送來了花。', 'guardian|S|監護人|Her guardian signed the form.|她的監護人簽了表格。', 'godmother|S|教母；乾媽|My godmother sends me socks.|我的教母寄襪子給我。'] },
      { n: '合得來、合不來', w: ['get along|V|合得來|We get along like old friends.|我們像老朋友一樣合得來。', 'ask out|V|約（人）出去|He wants to ask out the baker.|他想約那位麵包師出去。', 'make up|V|和好|They fight and make up daily.|他們每天吵架，每天和好。', 'break up|V|分手|Did they break up again?|他們又分手了嗎？', 'fall out|V|鬧翻|Never fall out over money.|不要為了錢鬧翻。', 'drift apart|V|慢慢疏遠|Some friends drift apart.|有些朋友會慢慢疏遠。', 'divorce|O|離婚|The divorce was quick and quiet.|離婚辦得又快又靜。', 'devoted|C|深愛的；忠誠的|He is a devoted father.|他是個很愛孩子的爸爸。'] },
      { n: '心裏的感覺', w: ['overjoyed|C|非常高興的|Grandpa was overjoyed.|外公高興極了。', 'heartbroken|C|心碎的|She was heartbroken for a week.|她心碎了一星期。', 'sentimental|C|多愁善感的|I get sentimental at weddings.|我在婚禮上會很感觸。', 'nostalgic|C|懷舊的|Old songs make me nostalgic.|舊歌令我懷念從前。', 'bittersweet|C|又苦又甜的|It was a bittersweet day.|那是又苦又甜的一天。', 'embrace|V|擁抱；接受|They embrace at the station.|他們在車站擁抱。', 'grieve|V|哀悼；傷心|Give them time to grieve.|給他們時間去傷心。', 'affection|O|喜愛；感情|He shows affection with food.|他用食物表達感情。'] }
    ],
    mt: { t: '婚禮上的整塊字', tip: ['打結就是結婚', 'tie the knot 逐個字看是「打結」，整塊看是「結婚」。越熟的說法，越要整塊記。'], s: [
      ['tie', '綁', 'They ___ in a tiny church last June.', '他們去年六月在一間小教堂結婚。', [['tied the knot', '結了婚'], ['tied their shoelaces', '綁好鞋帶'], ['tied for first place', '並列第一']], 0, '兩個人、教堂：是結婚，不是綁鞋帶。'],
      ['propose', '提出', 'The best man stood up and ___ to the bride and groom.', '伴郎站起來，向新人祝酒。', [['proposed a new law', '提出新法例'], ['proposed a toast', '提議祝酒'], ['proposed a price', '開了一個價']], 1, '婚宴上伴郎站起來：祝酒。'],
      ['throw', '拋', 'After the speeches, the bride turned round and ___.', '致詞之後，新娘轉過身，拋出花球。', [['threw a party', '開派對'], ['threw it in the bin', '丟進垃圾桶'], ['threw the bouquet', '拋花球']], 2, '新娘轉過身，不看後面：拋花球。'],
      ['run', '跑', 'Big ears ___; just look at Grandpa.', '大耳朵是遺傳的，看看外公就知道。', [['run in the family', '家族遺傳'], ['run a red light', '衝紅燈'], ['run out of time', '時間不夠']], 0, '看看外公：一代傳一代。'],
      ['tell', '告訴、分辨', 'Even their father cannot ___ without their name tags.', '沒有名牌，連爸爸也分不出那對雙胞胎。', [['tell the time', '看時間'], ['tell the twins apart', '分得出那對雙胞胎'], ['tell a lie', '說謊']], 1, '要靠名牌才認得：兩個人一模一樣。'],
      ['keep', '保持', 'We ___ for thirty years, mostly by postcard.', '三十年來，我們一直保持聯絡，多數靠明信片。', [['kept quiet', '保持安靜'], ['kept a cow', '養了一頭牛'], ['kept in touch', '保持聯絡']], 2, '寄明信片三十年：保持聯絡。'] ] },
    br: { t: '祝酒詞的長句', tip: ['笑位在最後一塊', '講者會在笑位之前停一停。那個停的位置，就是剪開的位置。'], s: [
      ['The man | she had _ met | at the bus _ stop | turned out | to be her _ boss.', '那個男人|她遇見的|在巴士站|原來|是她的老闆', '最後一塊 to be her boss 才是笑位。'],
      ['My _ grandmother, | who has buried _ three husbands, | says | love is _ simple.', '我外婆|送走了三個丈夫的|說|愛情很簡單', '逗號夾着的那塊是補充。'],
      ['Whatever _ happens, | never go _ to bed | without saying _ good night.', '無論發生什麼事|不要上牀|沒有說晚安', 'go to bed 是一塊；without 帶着後面那塊。'],
      ['The ring | he had hidden _ in the cake | was eaten | by the _ dog.', '那隻戒指|他藏在蛋糕裏的|被吃掉了|給那隻狗', 'he had hidden in the cake 說是哪隻戒指。'],
      ['I have known _ them both | since the _ day | they stopped _ speaking | to each other.', '我認識他們兩個|由那天起|他們不再說話|跟對方', 'since the day 後面，再說是哪一天。'],
      ['May your _ house | always be _ too small | to hold _ all your friends.', '願你們的家|永遠都太小|裝不下所有朋友', 'too small to hold ＝太小，裝不下。是祝福。'] ] },
    od: { t: '一段感情的先後', tip: ['愛情故事最愛倒轉說', '看見 had、by the time、years before，就知道要回到從前。先找最早那一刻。'], s: [
      ['They {got married} ten years after they {broke up}. They {had met} at school.', '他們分手十年之後結了婚。兩個人是在學校認識的。', ['結婚', '分手', '認識'], [2, 1, 0], 'had met 最早；after 後面的分手在結婚之前。'],
      ['By the time he {proposed}, she {had already bought the dress} and {booked the hall}.', '他求婚的時候，她已經買好裙子，也訂好場地。', ['求婚', '買裙子', '訂場地'], [1, 2, 0], 'By the time ＋ had already：她早就準備好了。'],
      ['She {kept the letter} he {had written} for sixty years, and {read it aloud} at his funeral.', '他寫的信，她收藏了六十年，在他的葬禮上讀了出來。', ['收藏信', '寫信', '讀出來'], [1, 0, 2], 'had written 最早；讀出來是最後。'],
      ['He {did not know} the baby was his nephew until his sister {phoned}. He {had held him} on the train.', '姐姐打電話來，他才知道那嬰兒是外甥。他在火車上抱過他。', ['知道是外甥', '姐姐打電話', '在火車抱過他'], [2, 1, 0], 'not … until：電話來了才知道；抱他是更早的事。'],
      ['Before the wedding {began}, the ring {was dropped}, and the priest {found it} in his shoe.', '婚禮開始之前，戒指掉了，神父在鞋裏找到它。', ['婚禮開始', '戒指掉了', '神父找到'], [1, 2, 0], 'Before 後面的婚禮最遲。'],
      ['They {danced} until the band {went home}, and then they {hummed}.', '他們跳舞跳到樂隊回家，然後就自己哼歌。', ['跳舞', '樂隊回家', '自己哼歌'], [0, 1, 2], 'until 是「直到」：跳着跳着，樂隊走了，再哼歌。'] ] }
  });
})(window.ENG_ROUTE);
