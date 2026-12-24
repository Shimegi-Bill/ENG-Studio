/* ENG Studio 第七程教材「真聲音」：第 37–42 站、估字第 37–42 招、閱讀 30 篇、字庫 24 組、黐埋聽 6 課、聽人傾 6 段、聽住記 6 段
   格式同 route.js 一樣（句型 41–46 喺 data.js）。全部原創；人名、公司、車站、節目同戲名都係虛構。
   文件多咗六款：vm 口訊（tm 長度）、pa 廣播（from 牌、head 班次）、radio 電台、meet 視像會議（who 每個人個名）、subs 電影字幕（who 角色）、pod 聲音節目（who 主持）
   兩把聲：vo 一個字母一個人（A、B、C…）：f 女、m 男、g 第二個女、n 第二個男、b 英國女
   縮寫：一粒開頭係 ' 就黐實上一粒，例如「S I|V 'm calling」＝ I'm calling，兩隻色一齊睇到
   一站一個 S(站號, {…})：st、tr、tx、wd 同之前一樣；
     ea 黐埋聽 { t, tip [標題, 解釋], lb [慢讀掣, 快讀掣], s [[寫法（| 分磁石）, [錯, 錯], 中文, 磁石點黐, 慢慢讀嗰句, 平時讀嗰句]×8] }：後兩格唔寫＝同寫法一樣；磁石「字:顏色+字:顏色=黐完」
     he 聽人傾 { t, pic, who, fa 人像, vo, b 三段（空行分開）「A>英文=中文」, q [成段講乜, 第一段, 第二段, 第三段] 每條 [問題, 啱, 錯, 錯, 第幾句], nx [最後一句, [啱嘅回應, 錯, 錯]] }
     me 聽住記 { t, k 文件款, from, head, vo, b, f [[要記乜, 啱, 錯, 錯, 第幾句]×4] }
   ⚠ 進度用編號儲存：可以改字，唔好掉轉次序 */
(R => {
  R.ears = {}; R.hears = {}; R.memos = {};
  const S = (n, m) => { R.stations.push(m.st); R.tricks.push(m.tr); R.texts.push(m.tx); R.words.push(m.wd); R.ears[n] = m.ea; R.hears[n] = m.he; R.memos[n] = m.me; };

  /* ═════ 第 37 站 電話 ═════ */
  S(37, {
    st: { n: '電話', can: '聽英文電話、留言唔使驚，記得低邊個打嚟、想你點。', st: [41], art: 's37',
      more: ["I'm、we'll、I'd 聽落係點", '留言入面嘅時間同電話號碼', '電話度點樣客氣求人'] },
    tr: { n: '黐住讀', idea: '講嘢快，兩個字會黐埋：going to 變 gonna，want to 變 wanna，let me 變 lemme。字幕、短訊都會咁寫。讀出聲，就認得返原本嗰兩個字。',
      ex: ["I'm *gonna* call you tonight.", 'gonna 讀出聲，就係 going to：今晚會打俾你。', 'call you tonight'],
      l: [
        { n: '兩個變一個', s: [
          ["I'm *gonna* be late, so start without me.", '我會遲到，你哋開始先。', ['就嚟會', '已經', '唔會'], 'be late', 'going to 講快咗就係 gonna：就嚟會。'],
          ['Do you *wanna* come for dinner on Sunday?', '你想唔想星期日嚟食飯？', ['想', '要俾錢', '記得'], 'come for dinner', 'want to 講快咗就係 wanna：想。'],
          ["I've *gotta* go. My bus is here.", '我要走喇，架巴士到咗。', ['一定要', '唔使', '鍾意'], 'My bus is here', 'got to 講快咗就係 gotta：一定要。'],
          ['*Lemme* check the calendar first.', '等我睇吓個日曆先。', ['等我', '檸檬', '叫佢'], 'check the calendar', 'let me 講快咗就係 lemme：等我。'],
          ["*Gimme* a minute. I can't find my glasses.", '俾一分鐘我，我搵唔到副眼鏡。', ['俾我', '送走', '玩遊戲'], 'a minute', 'give me 講快咗就係 gimme：俾我。'],
          ['I *dunno* where he is. Ask his sister.', '我唔知佢喺邊，問佢家姐啦。', ['唔知', '好清楚', '唔想講'], 'Ask his sister', "don't know 講快咗就係 dunno：唔知。"]] },
        { n: '仲有呢啲', s: [
          ["It's *kinda* cold in here. Can you close the window?", '呢度有啲凍，可唔可以閂窗？', ['有啲', '一啲都唔', '好仁慈'], 'close the window', 'kind of 講快咗就係 kinda：有啲。同「仁慈」冇關。'],
          ["We're *outta* milk. Can you buy some?", '冇晒奶喇，可唔可以買啲？', ['用晒', '買咗', '喺出面'], 'buy some', 'out of 講快咗就係 outta：用晒。'],
          ["*C'mon*, we'll miss the film!", '快啲啦，就嚟錯過套戲喇！', ['快啲啦', '入嚟坐', '返屋企'], 'miss the film', "come on 講快咗就係 c'mon：快啲啦。"],
          ["I stayed home *'cause* I was sick.", '我留喺屋企，因為我病咗。', ['因為', '所以', '雖然'], 'I was sick', 'because 講快咗，前面個 be 唔見咗。'],
          ['*Whatcha* doing tonight? I have a spare ticket.', '你今晚做乜？我多咗張飛。', ['你……乜嘢', '你喺邊度', '睇住佢'], 'doing tonight', 'what are you 講快咗就係 whatcha。'],
          ['There were *lotsa* people at the beach.', '沙灘好多人。', ['好多', '冇乜', '一個'], 'people at the beach', 'lots of 講快咗就係 lotsa：好多。']] }] },
    tx: [
      { k: 'vm', t: '診所留言', from: 'Hillside Clinic', tm: '0:38', vo: 'f', b: `
- Hello,|S this|V is|C Grace|A from Hillside Clinic.=你好，我係 Hillside 診所嘅 Grace。
S I|V 'm calling|M about your appointment on Thursday.=我打嚟係講你星期四個預約。
S Dr Moss|V has been *called away*,|- so|S we|V need to move|O it.=Moss 醫生有急事要走開，所以我哋要改期。

S We|V 've got|O a space|M on Friday at 10:15,|M or on Monday at half past four.=我哋星期五 10:15 有位，或者星期一四點半。
V Could|S you|V ring|O us|M back|M by five today|- and|V *let us know*?=可唔可以今日五點前覆電話，話我哋知？

S The number|V is|C 555 0163.=電話係 555 0163。
M If *there's no answer*,|V just leave|O your name|- and|O the day you want.=如果冇人聽，留低個名同想要嘅日子就得。
- Thanks.|- Bye!=唔該，拜拜！`,
        w: [['called away', 25, ['有急事走開咗', '打咗電話', '放緊假'], 'need to move it', 'away 係離開：俾人叫走咗，所以要改期。'], ['let us know', 7, ['話我哋知', '認識我哋', '唔好講'], 'ring us back', '成嚿睇：let 等、us 我哋、know 知，即係話我哋知。'], ["there's no answer", 19, ['冇人聽電話', '冇答案', '答錯咗'], 'The number is|leave your name', '講緊電話，answer 就係聽電話，唔係答案。']],
        q: [['佢打嚟做乜？', '改預約日子', '問你病成點', '追你俾錢', 2], ['可以改去幾時？', '星期五朝早或者星期一下晝', '星期四下晝', '今日五點', 3], ['打去冇人聽點算？', '留低個名同日子', '再打第二個電話', '自己上去診所', 6]] },
      { k: 'talk', t: '打電話訂枱', av: 'staff', pic: 'phone plate', vo: 'gm', b: `
A>- Good evening,|- Blue Door Kitchen.|V How can|S I|V help?=晚安，Blue Door 餐廳，有咩幫到你？
B>- Hi.|S I|V 'd like to *book a table*|M for Saturday night.=你好，我想訂星期六晚嘅枱。
A>- Sure.|M For how many?=好呀，幾多位？
B>M For six,|M at about seven thirty.=六位，大概七點半。
A>V *Bear with me*|M a second.|S Seven thirty|V is|C full,|- but|S I|V 've got|O a table|M at eight.=等我一陣。七點半滿咗，但八點有枱。
B>S Eight|V is|C fine.|V Can|S we|V bring|O our own cake?|S It|V 's|C my mum's birthday.=八點都得。可唔可以自己帶蛋糕？我阿媽生日。
A>- Of course.|S There|V 's|O a small charge|M for *cutting it*:|O two dollars a person.=當然可以。切餅要收少少錢：每位兩蚊。
B>- No problem.|S The name|V is|C Yeung.=冇問題。個名係 Yeung。
A>- Lovely.|- So|S that|V 's|C six people, Saturday, eight o'clock.|V See|O you|M then!=好。即係六位，星期六，八點。到時見！`,
        w: [['book a table', 8, ['訂枱', '買本書', '睇餐牌'], 'Saturday night|For how many', 'book 做動詞係「預訂」。'], ['Bear with me', 17, ['等我一陣', '小心隻熊', '同我一齊去'], 'a second', '同熊冇關：bear 係「忍耐」，請你等一等。'], ['cutting it', 9, ['切個蛋糕', '剪張飛', '取消訂枱'], 'our own cake', 'it 指上一句嗰個蛋糕。']],
        q: [['佢打去做乜？', '訂枱食飯', '訂蛋糕', '取消訂枱', 1], ['最後訂咗幾點？', '八點', '七點半', '六點', 4], ['點解要俾多啲錢？', '切餅要收費', '人太多', '星期六貴啲', 6]] },
      { k: 'vm', t: '按一、按二', from: 'CityPower', tm: '1:05', vo: 'f', b: `
- Thank you|M for calling CityPower.=多謝致電 CityPower。
S This call|V may be recorded|M for training.=通話可能會錄音，用嚟培訓員工。

M To pay a bill,|V press|O one.=俾電費，請按一。
M To report a power cut,|V press|O two.=報告停電，請按二。
M If you're moving home,|V press|O three.=如果你搬屋，請按三。
M For anything else,|V *stay on the line*.=其他事，請唔好收線。

S All our staff|V are|C busy|M *at the moment*.=我哋所有職員而家都好忙。
S You|V are|C number four|A in the *queue*.=你排第四。
M If you'd like us to call you back,|V press|O the star key|- and|V hang up.=如果想我哋打返俾你，請按星掣再收線。
S You|V won't lose|O your place.=你唔會冇咗個位。`,
        w: [['stay on the line', 17, ['唔好收線', '企喺條線上面', '行直線'], 'press|hang up', 'line 係電話線：留喺條線度，即係唔好收線。'], ['at the moment', 7, ['而家', '好耐之前', '永遠'], 'are busy', '三個細字一嚿：呢一刻，即係而家。'], ['queue', 3, ['隊伍', '皇后', '廚房'], 'number four|your place', '你係第四、仲有「個位」：即係排緊隊。']],
        q: [['停電要按乜？', '二', '一', '星掣', 3], ['點解要等？', '職員全部忙緊', '冇電', '錄緊音', 6], ['唔想等點算？', '按星掣，等佢打返嚟', '按三', '收線再打過', 8]] },
      { k: 'sms', t: '漏接電話', who: 'Sis', b: `
A>S I|V missed|O your call.|S I|V was|A on the train.=漏咗你電話，我喺火車度。
A>- What's up?=咩事？
B>- Nothing bad!|S Mum|V 's|C fine.=唔係壞事！阿媽冇事。
B>S She|V 's gonna try|O that new dentist|M tomorrow.=佢聽日會去試吓嗰個新牙醫。
B>V *Wanna* come|M with us?=想唔想同我哋一齊去？
A>S I|V 'd love to,|- but|S I|V 've gotta work|M till six.=我好想去，但我要返工返到六點。
A>V *Lemme* know|N how it goes.=話我知點樣。
B>- Will do.|- By the way,|S she|V says|N you never call.=好。順便講，佢話你從來都唔打俾佢。
A>- Ha!|V Tell|O her|N I'll ring tonight.=哈！同佢講我今晚打。
B>S She|V 's|C asleep|M by nine.|V *Don't leave it too late*.=佢九點前就瞓，唔好太夜先打。`,
        w: [['Wanna', 37, ['想唔想', '唔想', '聽日'], 'come with us', 'want to 講快咗：想唔想嚟。'], ['Lemme', 37, ['等我', '檸檬', '你哋'], 'know how it goes', 'let me 講快咗：等我知，即係話我知。'], ["Don't leave it too late", 17, ['唔好太夜先打', '唔好太遲走', '唔好留低佢'], 'asleep by nine', '佢九點就瞓：想你早啲打。']],
        q: [['聽日有乜事？', '阿媽睇牙', '阿媽生日', '搬屋', 3], ['佢點解唔去得？', '要返工', '坐緊火車', '怕牙醫', 5], ['今晚幾點前打先好？', '九點', '十點', '十二點', 9]] },
      { k: 'talk', t: '漏咗喺的士', av: 'staff', pic: 'glasses car', vo: 'mg', b: `
A>- City Taxis,|- lost and found.|S This|V is|C Dan.=City 的士失物組，我係 Dan。
B>- Hi.|S I|V think|N I left my glasses in one of your cars.=你好，我好似漏咗副眼鏡喺你哋架車度。
A>- Oh dear.|V When was|S this?=哎呀，幾時嘅事？
B>M Last night,|M at about eleven.|S I|V got in|A at the harbour|- and|V got out|A on Mill Road.=琴晚十一點左右。我喺碼頭上車，喺 Mill Road 落車。
A>V Do|S you|V have|O the receipt?=你有冇收據？
B>- Yes.|S It|V says|N car 3018.=有，上面寫住 3018 號車。
A>V *Hang on*.|V Let|O me|V have a look.|V Are|S they|C black, in a red case?=等等，我睇吓。係咪黑色，有個紅色盒？
B>S That|V 's|C them!|- *What a relief*.=就係佢！鬆晒氣。
A>S You|V can *pick them up*|M from nine to five.|V Bring|O some ID.=你朝九晚五可以嚟攞，帶埋身份證明。
B>- Great.|S I|V 'll come by|M at lunchtime.=好，我食晏嗰陣過嚟。`,
        w: [['Hang on', 17, ['等等', '掛起佢', '收線'], 'Let me have a look', '佢要搵吓先，叫你等一等。'], ['What a relief', 39, ['鬆晒氣', '好嬲', '好貴'], "That's them", '搵返嘢，梗係鬆一口氣。'], ['pick them up', 25, ['嚟攞', '擇一副', '打電話'], 'from nine to five|come by', '嚟到、拎起、帶走：即係嚟攞。']],
        q: [['佢漏咗乜？', '眼鏡', '銀包', '電話', 1], ['佢幾時去攞？', '食晏嗰陣', '琴晚十一點', '朝早九點', 9], ['要帶乜去？', '身份證明', '紅色盒', '的士錢', 8]] }
    ],
    wd: [
      { n: '打電話', w: ['dial|V|撥（號碼）|Dial 999 for the police.|撥 999 搵警察。', 'ring|V|打電話；響|Can you ring me tonight?|你今晚可唔可以打俾我？', 'hang up|V|收線|Do not hang up yet.|唔好收線住。', 'hang on|V|等一等|Hang on, I need a pen.|等等，我要支筆。', 'put through|V|幫你接線|I will put you through to the manager.|我幫你接去經理度。', 'get through|V|打得通|I called twice but could not get through.|我打咗兩次都打唔通。', 'voicemail|O|留言信箱|She left a voicemail this morning.|佢今朝留咗個口訊。', 'extension|O|內線|Ask for extension 24.|話要搵內線 24。'] },
      { n: '約時間', w: ['appointment|O|預約|I have an appointment at ten.|我十點有個預約。', 'cancel|V|取消|We had to cancel the trip.|我哋要取消個旅行。', 'postpone|V|延期|They postponed the match.|佢哋將場波延期。', 'reschedule|V|改期|Can we reschedule for Monday?|可唔可以改去星期一？', 'dentist|S|牙醫|The dentist was very gentle.|個牙醫好溫柔。', 'slot|O|時段|There is one slot left on Friday.|星期五仲有一個時段。', 'in person|M|親身|You must collect it in person.|你要親身嚟攞。', 'straight away|M|即刻|Call me straight away.|即刻打俾我。'] },
      { n: '聽唔聽到', w: ['spell|V|串字|How do you spell your name?|你個名點串？', 'whisper|V|細聲講|Why are you whispering?|你做乜細聲講嘢？', 'shout|V|大聲嗌|Please do not shout.|請唔好大聲嗌。', 'clearly|M|清楚咁|Please speak clearly.|請講清楚啲。', 'quiet|C|靜|The library is very quiet.|圖書館好靜。', 'noisy|C|嘈|This street is noisy at night.|呢條街夜晚好嘈。', 'signal|O|訊號|There is no signal in the lift.|升降機入面冇訊號。', 'catch|V|聽到；捉到|Sorry, I did not catch your name.|唔好意思，我聽唔清你個名。'] },
      { n: '電話成日講', w: ['bother|V|打擾|Sorry to bother you.|唔好意思打擾你。', 'on hold|C|等緊（唔好收線）|I was on hold for an hour.|我等咗成個鐘電話。', 'in a hurry|C|趕時間|I am in a hurry this morning.|我今朝趕時間。', 'by mistake|M|錯手|I called you by mistake.|我打錯咗俾你。', 'get back to|V|遲啲覆|I will get back to you tomorrow.|我聽日覆你。', 'missed call|O|漏接電話|I have two missed calls.|我有兩個漏接電話。', 'pardon|-|唔好意思，再講一次|Pardon? It is noisy here.|吓？呢度好嘈。', 'urgently|M|緊急咁|We urgently need a doctor.|我哋急需要醫生。'] }
    ],
    ea: { t: '兩粒黐埋一粒', tip: ['兩粒黐埋一粒', "真人講嘢好少講 I am、it is。兩粒磁石會黐埋：I'm、it's。條尾好細聲，但話你知係而家、將來定係以前。"], lb: ['慢慢讀', '平時讀'], s: [
      ["I'll|call|you|back.", ['I called you back.', 'I call you back.'], '我遲啲覆你電話。', "I:S+will:V=I'll", 'I will call you back.'],
      ["He's|left|already.", ["He's late already.", "He'll leave already."], '佢走咗喇。', "He:S+has:V=He's", 'He has left already.'],
      ["We're|at home.", ['We were at home.', 'Where is home?'], '我哋喺屋企。', "We:S+are:V=We're", 'We are at home.'],
      ["I'd|like|a seat|by the window.", ['I like the seat by the window.', 'I like a seat by the door.'], '我想要個窗口位。', "I:S+would:V=I'd", 'I would like a seat by the window.'],
      ["They've|sold|the car.", ["They'll sell the car.", "They're selling the car."], '佢哋賣咗架車。', "They:S+have:V=They've", 'They have sold the car.'],
      ["It's|raining|outside.", ['It rained outside.', 'Is it raining outside?'], '出面落緊雨。', "It:S+is:V=It's", 'It is raining outside.'],
      ["There's|no milk|left.", ["There's more milk left.", 'There was no milk left.'], '冇晒奶喇。', "There:S+is:V=There's", 'There is no milk left.'],
      ["You|won't|need|a coat.", ['You want a new coat.', "You'll need a coat."], '你唔使著褸。', "will:V+not:V=won't", 'You will not need a coat.']] },
    he: { t: '冷氣壞咗', pic: 'phone snow', who: ['Tina', '你'], fa: ['f1', 'you'], vo: 'fm', b: `
A>CoolAir Repairs, Tina speaking.=CoolAir 維修，我係 Tina。
B>Hi, Tina. My air conditioner's making a terrible noise.=你好 Tina，我部冷氣機發出好恐怖嘅聲。
A>Oh no. Is it still blowing cold air?=哎呀，仲有冇凍風出？
B>It was, until this morning. Now it's just warm.=今朝之前有，而家淨係得暖風。

A>Right. I can send someone on Tuesday or Wednesday.=明白。我可以星期二或者星期三派人嚟。
B>Is there any chance you could come sooner? We've got a new baby.=有冇可能早啲嚟？我哋屋企有個新出世嘅 BB。
A>Let me see. Somebody's just cancelled. How about tomorrow, between two and four?=等我睇吓。啱啱有人取消咗。聽日兩點至四點好唔好？
B>That'd be perfect. Thank you so much.=咁就最好喇，好多謝你。

A>It's fifty dollars for the visit, and you only pay for parts if we change them.=上門收五十蚊，有換零件先至要另外俾錢。
B>Fine. Do I need to do anything before he comes?=好。佢嚟之前我使唔使做啲乜？
A>Just switch it off now, and don't turn it on again.=而家閂咗佢，唔好再開。
B>OK. I'll open the windows!=好，我開窗啦！`,
      q: [['佢打去做乜？', '冷氣壞咗，搵人整', '想買部新冷氣', '投訴鄰居嘈', 1], ['部冷氣而家點？', '淨係得暖風', '仲好凍', '開唔著', 3], ['邊日嚟整？', '聽日下晝', '星期二', '星期三', 6], ['佢嚟之前要做乜？', '閂咗部機', '換零件', '俾五十蚊', 10]],
      nx: ["A>One last thing. What's the best number to call you on?=最後一樣，打邊個電話搵你最好？", ["It's 555 0127.=555 0127。", "At two o'clock.=兩點鐘。", 'Yes, I called this morning.=係，我今朝打過。']] },
    me: { t: '替人聽留言', k: 'vm', from: 'Oak Street', tm: '0:31', vo: 'm', b: `
Hi, this is a message for Karen.=你好，呢個口訊係留俾 Karen。
It's Martin here, from Oak Street Printing.=我係 Oak Street 印刷嘅 Martin。
Your 500 cards are ready, but there's a small problem with the blue.=你嗰五百張咭整好喇，不過藍色有少少問題。
It came out a bit darker than you wanted.=印出嚟比你想要嘅深咗少少。
Could you come in and have a look before we close at six thirty?=你可唔可以喺我哋六點半收工之前嚟睇吓？
If you can't make it, give me a ring on 555 0118.=嚟唔到就打 555 0118 俾我。
Thanks, Karen. See you later.=唔該晒 Karen，一陣見。`,
      f: [['邊個打嚟', 'Martin，印刷舖', 'Karen，印刷舖', 'Martin，銀行', 1], ['有乜問題', '藍色深咗', '印少咗', '寫錯字', 3], ['幾點前去', '6:30', '6:13', '5:30', 4], ['電話', '555 0118', '555 0180', '555 1108', 5]] }
  });

  /* ═════ 第 38 站 廣播 ═════ */
  S(38, {
    st: { n: '廣播', can: '機場、車站、商場廣播聽得明，知道去邊、幾點、要做乜。', st: [42], art: 's38',
      more: ['十三定三十、十五定五十', '改咗閘口、月台點樣聽得出', '電台天氣同路面消息'] },
    tr: { n: '跟住點做', idea: '廣播講完有乜事，一定會話你知點做。唔識前面嗰個字，就聽後面嗰句：叫你行樓梯，即係升降機壞咗。',
      ex: ['The lift is *out of service*. Please use the stairs.', '叫你行樓梯，即係升降機停用。', 'use the stairs'],
      l: [
        { n: '車站、機場', s: [
          ['Flight 71 has been *diverted*. Passengers will now land in Osaka.', '71 號班機改咗航道，乘客會喺大阪降落。', ['改咗去第度', '提早起飛', '加咗價'], 'now land in Osaka', '而家要喺大阪落：即係改咗去第度。'],
          ['Your platform has been *altered*. Please go to platform 9.', '你嘅月台改咗，請去九號月台。', ['改咗', '洗乾淨咗', '熄咗燈'], 'go to platform 9', '叫你去第二個月台：即係改咗。'],
          ['There is *congestion* at the exit. Please wait behind the line.', '出口好擠迫，請喺線後面等。', ['擠迫', '大減價', '食物'], 'wait behind the line', '叫你等，即係太多人。'],
          ['Your bags may be *inspected*. Please open them when asked.', '你嘅行李可能要檢查，叫到請打開。', ['檢查', '送人', '唔見咗'], 'open them', '叫你打開個袋：即係要檢查。'],
          ['The bridge is *impassable*. Drivers should use the tunnel.', '條橋過唔到，司機應該行隧道。', ['過唔到', '好靚', '免費'], 'use the tunnel', '叫你行隧道：條橋過唔到。'],
          ['The ferry is *fully booked*. Please wait for the next one.', '呢班船滿晒，請等下一班。', ['滿晒', '好多書', '好快'], 'wait for the next one', '叫你等下一班：即係冇晒位。']] },
        { n: '商場、屋企', s: [
          ['Please *evacuate* the building. Use the nearest exit.', '請離開大廈，用最近嘅出口。', ['離開', '打掃', '參觀'], 'nearest exit', '叫你用出口：即係要離開。'],
          ['The water will be *cut off* at ten. Fill some bottles tonight.', '十點會停水，今晚裝定幾樽水。', ['停供應', '斬開', '加熱'], 'Fill some bottles', '叫你儲水：即係就嚟停水。'],
          ['This milk has been *recalled*. Bring it back and we will return your money.', '呢隻牛奶要回收，拎返嚟會退錢。', ['回收', '加糖', '再打電話'], 'Bring it back', '叫你拎返嚟：即係回收。'],
          ['A boy has been *separated from* his parents. Please bring him to the desk.', '有個男仔同父母失散，請帶佢去櫃台。', ['同……失散', '同……好似', '俾……鬧'], 'bring him to the desk', '叫人帶佢去櫃台：即係搵唔到父母。'],
          ['The picnic is *called off*. Please stay at home.', '野餐取消，請留喺屋企。', ['取消', '叫大家嚟', '開始'], 'stay at home', '叫你留喺屋企：即係唔搞喇。'],
          ['The floor is *slippery*. Walk slowly, please.', '地下好跣，請慢慢行。', ['好跣', '好靚', '好短'], 'Walk slowly', '叫你慢慢行：即係會跣親。']] }] },
    tx: [
      { k: 'pa', t: '機場廣播', from: 'GATE 22', head: '417 SEOUL', pic: 'plane clock', vo: 'f', b: `
- Good afternoon, ladies and gentlemen.=各位午安。
S This|V is|C an announcement|M for passengers on flight 417 to Seoul.=以下係 417 號班機往首爾嘅廣播。

S Your flight|V has been *delayed*|M by about fifty minutes.=你哋嘅班機延誤大約五十分鐘。
S The plane|V landed|M late,|- and|S it|V still needs to be cleaned.=架飛機遲咗到，仲要清潔。
S We|V now expect to begin|O boarding|M at ten past four.=我哋預計四點十分開始登機。

S The gate|V has also changed.|V Please go|A to gate 30, not gate 22.=閘口都改咗。請去 30 號閘口，唔係 22 號。
S Passengers with small children|V will be *invited* to board|M first.=有細路嘅乘客可以先登機。
S We|V apologise|M for the wait|- and|V thank|O you|M for your *patience*.=要你哋等，我哋好抱歉，多謝你哋嘅耐性。`,
        w: [['delayed', 38, ['延誤', '取消', '加快'], 'now expect|at ten past four', '講咗個新時間：即係遲咗。'], ['invited', 10, ['請佢哋', '送禮物', '罰錢'], 'board first', '客氣講法：請佢哋先上機。'], ['patience', 14, ['耐性', '病人', '公園'], 'the wait', '尾巴換咗：patient 有耐性，patience 就係耐性。']],
        q: [['架機遲幾耐？', '大約五十分鐘', '十五分鐘', '四個鐘', 2], ['點解遲？', '架機遲到，仲要清潔', '天氣差', '有人唔見咗', 3], ['要去幾號閘口？', '30', '22', '13', 5]] },
      { k: 'pa', t: '火車廣播', from: 'PLATFORM 2', head: '8:40 KINGSFORD', pic: 'train sign', vo: 'g', b: `
S The train now arriving at platform 2|V is|C the 8:40 to Kingsford.=而家到 2 號月台嘅，係 8:40 往 Kingsford 嘅火車。
V *Mind the gap*|M between the train and the platform.=小心車同月台之間嘅空隙。

S This train|V will stop|A at Elm Park, Riverton and Kingsford|M only.=呢班車淨係停 Elm Park、Riverton 同 Kingsford。
M For all other stations,|V please change|A at Riverton.=去其他站，請喺 Riverton 轉車。
S Passengers for the airport|V should travel|A in the front four cars.=去機場嘅乘客請坐前面四卡。
S The *rear* two|V will be *taken off*|A at Elm Park.=後面兩卡會喺 Elm Park 拆走。

V Please have|O your tickets|C ready.=請準備好車票。
M If you see anything strange,|V tell|O a member of staff.=見到可疑嘅嘢，請話俾職員知。`,
        w: [['Mind the gap', 8, ['小心空隙', '諗清楚', '行去中間'], 'between the train and the platform', 'mind 喺呢度係「小心」。'], ['rear', 15, ['後面', '前面', '免費'], 'front four cars', '上一句講前面四卡，呢句就係相反嗰邊：後面。'], ['taken off', 25, ['拆走', '除衫', '起飛'], 'at Elm Park|The rear two', 'off 係離開：嗰兩卡會離開呢班車。']],
        q: [['呢班車最尾去到邊？', 'Kingsford', 'Riverton', '機場', 0], ['去其他站點算？', '喺 Riverton 轉車', '坐到尾站', '落車行路', 3], ['去機場要坐邊度？', '前面四卡', '後面兩卡', '第二班車', 4]] },
      { k: 'pa', t: '超市廣播', from: 'FRESHWAY', head: 'OPEN TILL 10', pic: 'bag kid', vo: 'g', b: `
- Good evening, shoppers!=各位顧客晚安！
M For the next thirty minutes only,|S all fresh bread|V is|C half price.=未來三十分鐘，所有新鮮麵包半價。
S You|V 'll find|O it|A by the back wall, next to the milk.=喺後面牆邊，牛奶隔籬。
V Be|C quick!|M When *it's gone*,|S it|V 's|C gone.=要快手！賣晒就冇㗎喇。

V Would|S the owner of a silver car, number 2046,|V please return|A to the car park?=請銀色車、車牌 2046 嘅車主返去停車場。
S Your lights|V are|C still on.=你架車啲燈未熄。

- And finally,|S we|V have|O a little boy called Toby|A at the front desk.=最後，有個叫 Toby 嘅細路喺前台。
S He|V 's|C four,|- and|S he|V 's wearing|O a dinosaur hat.|S He|V is|C *perfectly* calm.=佢四歲，戴住頂恐龍帽，非常冷靜。
M If you're Toby's mum or dad,|V please come|- and|V *collect*|O him.=如果你係 Toby 嘅爸爸或者媽媽，請嚟接返佢。`,
        w: [["it's gone", 9, ['麵包賣晒', '佢行開咗', '燈熄咗'], 'all fresh bread|Be quick', 'it 指啲半價麵包：賣晒就冇。'], ['perfectly', 14, ['非常', '好驚', '慢慢'], 'calm', 'perfect ＋ ly：完全、非常。'], ['collect', 8, ['接走', '儲郵票', '收錢'], "Toby's mum or dad", 'collect 可以係收集。接細路，就係「嚟接」。']],
        q: [['邊樣嘢半價？', '新鮮麵包', '牛奶', '恐龍帽', 1], ['架銀色車有乜事？', '冇熄燈', '泊錯位', '俾人撞', 5], ['Toby 喺邊？', '前台', '停車場', '麵包部', 6]] },
      { k: 'radio', t: '朝早電台', from: 'MORNING CITY', head: '88.1', pic: 'umbrella car', vo: 'm', b: `
S It|V 's|C seven thirty,|- and|S you|V 're listening to|O Morning City.=七點半，你聽緊《Morning City》。
- First,|S the weather.=先講天氣。
S It|V 's|C dry|M now,|- but|S you|V 'll want|O an umbrella|M this afternoon.=而家冇雨，但下晝你會想有把遮。
S The rain|V should *clear up*|M by the evening.=夜晚之前，雨應該會停。

- On the roads,|S it|V 's|C *a slow one*.=路面方面，今朝好塞。
S A lorry|V has broken down|A in the Hill Tunnel,|- so|S two lanes|V are|C closed.=有架貨車喺 Hill 隧道壞咗，所以封咗兩條行車線。
M If you can,|V take|O the coast road|M instead.=可以嘅話，改行海邊條路。

S The trains|V are|C on time,|- *believe it or not*!=火車準時，你信唔信！
V Stay|M with us.|M Coming up next:|S the woman who taught her parrot to sing.=唔好走開。跟住落嚟：一個教識隻鸚鵡唱歌嘅女人。`,
        w: [['clear up', 25, ['停雨轉晴', '執屋', '變凍'], 'The rain|by the evening', 'clear 係清，up 係做到盡：雨清晒，即係停雨。'], ['a slow one', 9, ['好塞嘅朝早', '一個蠢人', '一首慢歌'], 'On the roads|two lanes are closed', '講緊路面：one 指今個朝早，行得好慢。'], ['believe it or not', 10, ['你信唔信', '唔好信', '我唔信'], 'on time', '準時都要叫你信：佢講緊笑。']],
        q: [['幾時會落雨？', '下晝', '而家', '夜晚', 2], ['點解塞車？', '有架貨車壞咗', '落雪', '火車停駛', 5], ['火車點？', '準時', '全部停駛', '遲咗', 7]] },
      { k: 'pa', t: '博物館關門', from: 'CITY MUSEUM', head: 'CLOSING 6:00', pic: 'column clock', vo: 'f', b: `
- Attention, please.|S The museum|V will close|M in twenty minutes.=各位請注意，博物館二十分鐘後閂門。
V Please *make your way*|A to the main exit on the ground floor.=請前往地下嘅正門出口。
S The exit on the second floor|V is already *locked*.=二樓嘅出口已經鎖咗。

S Coats and bags|V must be collected|M before six.=大褸同袋要喺六點前攞返。
S Anything left behind|V will be kept|A at the front desk|M for thirty days.=留低嘅嘢，會喺前台保管三十日。

S The gift shop|V will stay|C open|M until half past six.=禮品店會開到六點半。
M On Monday|S we|V are|C closed,|- but|S you|V can come back|M on Tuesday|M with the same ticket,|M *free of charge*.=星期一休息，但星期二可以用同一張票再嚟，唔收錢。
- Thank you|M for visiting,|- and good night.=多謝參觀，晚安。`,
        w: [['make your way', 7, ['行去', '起條路', '行錯路'], 'to the main exit', '一嚿睇：叫你行去出口。'], ['locked', 26, ['鎖咗', '開咗', '拆咗'], 'the main exit on the ground floor', '叫你行地下嗰個，因為二樓嗰個用唔到。'], ['free of charge', 8, ['免費', '好貴', '充緊電'], 'with the same ticket', 'charge 係收費；free of ＝冇，即係唔收錢。']],
        q: [['廣播叫大家做乜？', '離開博物館', '上二樓', '去買飛', 1], ['大褸同袋幾點前攞？', '六點', '六點半', '四點半', 3], ['同一張票幾時可以再用？', '星期二', '星期一', '今晚', 6]] }
    ],
    wd: [
      { n: '車站機場', w: ['announcement|S|廣播；公布|The announcement was too fast.|個廣播講得太快。', 'delay|V|延誤|Snow delayed the train.|落雪令火車延誤。', 'depart|V|開出|The bus departs at noon.|巴士正午開出。', 'arrival|S|到達|Her arrival surprised us.|佢嚟到，我哋好驚喜。', 'aisle|A|通道|I like to sit by the aisle.|我鍾意坐通道位。', 'lane|A|行車線|Stay in the left lane.|留喺左線。', 'tunnel|A|隧道|The train went into a tunnel.|火車入咗隧道。', 'rear|D|後面嘅|Use the rear door, please.|請用後門。'] },
      { n: '去邊', w: ['nearby|A|附近|Is there a bank nearby?|附近有冇銀行？', 'straight ahead|A|直行|The exit is straight ahead.|出口喺正前方。', 'behind|A|喺後面|The car park is behind the shop.|停車場喺間舖後面。', 'upstairs|A|樓上|My office is upstairs.|我辦公室喺樓上。', 'ground floor|A|地下（樓層）|The toilets are on the ground floor.|廁所喺地下。', 'opposite|A|對面|The bank is opposite the park.|銀行喺公園對面。', 'escalator|A|扶手電梯|Hold on tight on the escalator.|搭扶手電梯要扶實。', 'underground|A|地底|The river runs underground.|條河喺地底流過。'] },
      { n: '天氣同路面', w: ['forecast|S|天氣預報|The forecast says rain.|天氣預報話會落雨。', 'cloudy|C|多雲|It is cloudy this morning.|今朝多雲。', 'foggy|C|大霧|Drive slowly when it is foggy.|大霧要慢慢揸。', 'shower|S|驟雨；花灑|There may be showers tonight.|今晚可能有驟雨。', 'thunder|S|行雷|The thunder woke the baby.|行雷嘈醒咗 BB。', 'lorry|S|貨車|A lorry blocked the road.|有架貨車塞住條路。', 'traffic jam|O|塞車|We sat in a traffic jam for hours.|我哋塞咗幾個鐘車。', 'roadworks|S|整路工程|Roadworks start on Monday.|整路工程星期一開始。'] },
      { n: '出咗事', w: ['apologise|V|道歉|We apologise for the noise.|噪音滋擾，我哋好抱歉。', 'inconvenience|O|不便|Sorry for the inconvenience.|不便之處，敬請原諒。', 'out of order|C|壞咗|The toilet is out of order.|個廁所壞咗。', 'evacuate|V|疏散|They evacuated the school.|佢哋疏散咗間學校。', 'slippery|C|跣|The steps are slippery.|啲梯級好跣。', 'lost property|A|失物認領處|Ask at lost property.|去失物認領處問吓。', 'collect|V|領取；接|I collect my son at four.|我四點接個仔。', 'patience|O|耐性|Teachers need a lot of patience.|老師要好有耐性。'] }
    ],
    ea: { t: '十幾定幾十', tip: ['十幾定幾十', 'thirteen 條尾大聲，thirty 個頭大聲。聽唔清，就聽邊截大聲啲：thir-TEEN 定 THIR-ty。'], lb: ['慢慢讀', '平時讀'], s: [
      ['Gate 13|is|now open.', ['Gate 30 is now open.', 'Gate 3 is now open.'], '13 號閘口而家開。', 'thir:M+TEEN:V=13'],
      ["That's|$50,|please.", ["That's $15, please.", "That's $5, please."], '五十蚊，唔該。', 'FIF:V+ty:M=50'],
      ['The bus|leaves|at 2:15.', ['The bus leaves at 2:50.', 'The bus leaves at 12:15.'], '巴士 2:15 開。', 'fif:M+TEEN:V=15'],
      ["She's|80|years old.", ["She's 18 years old.", "She's 8 years old."], '佢八十歲。', 'EIGH:V+ty:M=80'],
      ['We|need|14 chairs.', ['We need 40 chairs.', 'We need 4 chairs.'], '我哋要十四張櫈。', 'four:M+TEEN:V=14'],
      ['Take|bus 17|to the harbour.', ['Take bus 70 to the harbour.', 'Take bus 7 to the harbour.'], '搭 17 號巴士去碼頭。', 'seven:M+TEEN:V=17'],
      ["It's|60 kilometres|away.", ["It's 16 kilometres away.", "It's 6 kilometres away."], '有六十公里遠。', 'SIX:V+ty:M=60'],
      ['The rent|went up|by 19%.', ['The rent went up by 90%.', 'The rent went up by 9%.'], '租金加咗 19%。', 'nine:M+TEEN:V=19']] },
    he: { t: '佢啱啱講乜', pic: 'train question', who: ['路人', '你'], fa: ['boss', 'f2'], vo: 'mg', b: `
A>Excuse me, did you hear what they just said?=唔好意思，你有冇聽到佢哋啱啱講乜？
B>Something about platform five, I think.=好似講緊五號月台。
A>Five? But my ticket says nine.=五號？但我張飛寫九號喎。
B>They've changed it. The nine forty's going from platform five now.=佢哋改咗。9:40 嗰班而家喺五號月台開。

A>Are you sure? It's so noisy in here.=你肯定？呢度好嘈。
B>Pretty sure. Look, it's up on the board as well.=幾肯定。你睇，個牌都有寫。
A>Oh yes. And what does "calling at" mean?=真喎。咁「calling at」係咩意思？
B>It just means the train stops there.=即係火車會停嗰度啫。

A>So this one stops at Riverton?=即係呢班會停 Riverton？
B>It does, but only the front half. Don't sit at the back.=會，但淨係前半截。唔好坐後面。
A>You've saved my day. I've got eight minutes.=你救咗我。我仲有八分鐘。
B>Then you'd better run. It's over the bridge!=咁你最好跑啦，要過條天橋㗎！`,
      q: [['個男人有乜煩惱？', '聽唔清廣播，怕去錯月台', '唔見咗張飛', '火車取消咗', 0], ['班車喺幾號月台開？', '五號', '九號', '四號', 3], ['calling at 即係點？', '火車會停嗰度', '打電話去嗰度', '喺嗰度開車', 7], ['佢應該坐邊度？', '前半截', '後半截', '邊度都得', 9]],
      nx: ['A>Can I carry that bag for you on the way?=順路幫你拎個袋好唔好？', ["That's very kind, thanks.=你真好，唔該。", 'Yes, I can hear it.=聽到呀。', 'It leaves at nine forty.=9:40 開。']] },
    me: { t: '改咗閘口', k: 'pa', from: 'BANGKOK', head: 'GATE CHANGE', pic: 'plane arrow', vo: 'f', b: `
This is a final change for passengers on flight 316 to Bangkok.=以下係 316 號班機往曼谷嘅最後更改。
Your new gate is 14. That's one four, not forty.=新閘口係 14，一四，唔係四十。
Boarding will now start at 2:15.=改為 2:15 開始登機。
Rows thirty to fifty will board first.=第三十至五十排先上。
Please have your passport open at the photo page.=請揭定護照有相嗰版。
If you need a wheelchair, please speak to our staff in green.=需要輪椅，請搵著綠色衫嘅職員。`,
      f: [['班次', '316', '360', '613', 0], ['新閘口', '14', '40', '4', 1], ['登機時間', '2:15', '2:50', '12:15', 2], ['邊啲人先上', '第 30 至 50 排', '第 13 至 15 排', '坐輪椅嘅人', 3]] }
  });
  /* ═════ 第 39 站 閒聊 ═════ */
  S(39, {
    st: { n: '閒聊', can: '撞到鄰居、同事，聽得明佢哋講笑，接得落去。', st: [43], art: 's39',
      more: ['gonna、wanna、dunno 聽落係點', 'Phew、Oops、Aww 係咩心情', '點樣應人，唔會冷場'] },
    tr: { n: '聲氣字', idea: 'Phew、Yuck、Oops 唔係字，係聲。唔使查字典：睇吓啱啱發生咩事，就知佢係鬆口氣、嘔心，定係做錯嘢。',
      ex: ['*Phew!* I found my passport.', '搵返本護照，係鬆一口氣嘅聲。', 'I found my passport'],
      l: [
        { n: '佢咩心情', s: [
          ['*Yuck!* This milk is ten days old.', '好噁心！呢隻奶放咗十日。', ['好噁心', '好好味', '好凍'], 'ten days old', '奶放咗十日，梗係噁心。'],
          ["*Oops*, I've sent it to the wrong person.", '哎呀，我寄錯咗人。', ['糟糕，做錯嘢', '太好喇', '好攰'], 'the wrong person', '寄錯人：係做錯嘢嘅聲。'],
          ["*Ouch!* You're standing on my foot.", '好痛！你踩住我隻腳。', ['好痛', '好開心', '好靜'], 'standing on my foot', '俾人踩住腳：係痛嘅聲。'],
          ['*Yay!* No school tomorrow!', '好嘢！聽日唔使返學！', ['好嘢', '好慘', '靜啲'], 'No school', '唔使返學：係歡呼聲。'],
          ["*Ugh*, it's Monday again.", '唉，又星期一。', ['唉，好煩', '好正', '好彩'], 'Monday again', '又星期一：係厭煩嘅聲。'],
          ['*Aww*, look at those tiny shoes!', '好得意呀，你睇嗰對細細對嘅鞋！', ['好得意', '好樣衰', '好貴'], 'tiny shoes', '見到細細對鞋：係覺得得意嘅聲。']] },
        { n: '佢想你點', s: [
          ["*Shh!* The baby's asleep.", '殊！BB 瞓咗。', ['靜啲', '行開', '快啲'], 'asleep', 'BB 瞓咗：叫你靜啲。'],
          ["*Huh?* I didn't hear you.", '吓？我聽唔到。', ['吓？再講', '係呀', '得啦'], "didn't hear you", '聽唔到：想你再講一次。'],
          ['*Whoa*, slow down! One thing at a time.', '慢住！一樣一樣嚟。', ['慢住', '快啲', '再見'], 'slow down', '後面叫你慢啲。'],
          ['*Brr!* Who opened the window?', '好凍！邊個開咗窗？', ['好凍', '好熱', '好嘈'], 'opened the window', '有人開咗窗：係凍到震嘅聲。'],
          ["*Hmm*, I'm not sure about this one.", '嗯，呢個我唔係好肯定。', ['等我諗吓', '冇問題', '好嘢'], 'not sure', '唔肯定：係諗緊嘢嘅聲。'],
          ["*Psst!* Don't tell anyone, but we won.", '喂！唔好話俾人知，我哋贏咗。', ['喂，細聲講', '走呀', '好大聲'], "Don't tell anyone", '秘密先至會咁叫你埋嚟。']] }] },
    tx: [
      { k: 'talk', t: '升降機撞到鄰居', av: 'f2', pic: 'building snow', vo: 'gm', b: `
A>- Morning!|A Off to work?=早晨！返工呀？
B>- Yeah,|M just about.|S It|V 's|C freezing|M today,|- isn't it?=係呀，啱啱出門。今日好凍呀，可？
A>- *Tell me about it*!|S My heater|V 's *packed up*|M again.=咪就係！我個暖爐又壞咗。
B>- Oh no,|- not again!|V Have|S you|V called|O the landlord?=哎呀，又嚟？你有冇打俾業主？
A>M Twice.|S He|V says|N he's "looking into it".=兩次喇。佢話「跟進緊」。
B>S You|V can borrow|O ours|M tonight|M if you like.|S We|M hardly|V use|O it.=你鍾意嘅話，今晚可以借我哋嗰個。我哋好少用。
A>- Oh,|S you|V 're|C *a star*!|V Are|S you|C sure?=哎呀，你真係好人！真係得？
B>- Of course.|V Just knock|M any time after seven.=梗係啦，七點後隨時嚟拍門。
A>- Thanks so much.|- Ooh, my floor.|V Have|O a good one!=好多謝你。喔，我到喇。祝你今日愉快！
B>- You too!=你都係！`,
        w: [['Tell me about it', 17, ['咪就係', '講多啲', '唔好講'], "My heater's packed up", '唔係叫你講，係話「我都係咁，仲慘過你」。'], ['packed up', 25, ['壞咗', '執好行李', '包好'], 'called the landlord', '要搵業主，又借暖爐：即係壞咗。'], ['a star', 28, ['好人', '粒星', '明星'], 'You can borrow ours', '佢肯借暖爐俾你：讚佢好似粒星咁閃，好好人。']],
        q: [['女鄰居有乜煩惱？', '暖爐壞咗', '返工遲到', '業主加租', 2], ['業主點講？', '話跟進緊', '話即刻嚟', '唔肯整', 4], ['男鄰居點幫佢？', '借暖爐俾佢', '幫佢打電話', '請佢食飯', 5]] },
      { k: 'talk', t: '新同事食晏', av: 'f1', pic: 'bowl people', vo: 'fm', b: `
A>- Hey,|S you|V 're|C new,|- aren't you?|V Mind|N if I sit here?=喂，你係新同事，可？我坐呢度好嘛？
B>- Not at all!|- Yes,|S it|V 's|C my third day.|S I|V 'm|C Kit.=冇問題！係呀，今日第三日。我叫 Kit。
A>S I|V 'm|C Jo,|M from sales.|- So,|V how are|S you|V *settling in*?=我係營業部嘅 Jo。咁，適應成點？
B>- Good, I think.|S I|V still get|C lost|M on the way to the printer.=幾好啩。我去打印機都仲會蕩失路。
A>- Ha!|S Everyone|V does.|S It|V took|O me a month.=哈！個個都係，我用咗成個月。
B>- So,|V what do|S people|V do|A around here|M for fun?=咁，呢度啲人平時有咩玩？
A>M Well,|S a few of us|V *grab*|O noodles|M on Fridays.|S You|V should come along!=嗯，我哋幾個逢星期五會去食麵。你應該一齊嚟！
B>S I|V 'd love to.|V Is|S it|C spicy, though?=好想去。不過會唔會好辣？
A>S They|V 've got|O a kids' menu.|S I|V *won't tell* anyone.=佢哋有兒童餐。我唔會話俾人知。`,
        w: [['settling in', 25, ['適應', '坐低', '瞓著'], 'my third day|still get lost', '新嚟三日：問佢慣唔慣。'], ['grab', 8, ['快快手去食', '搶', '捉住'], 'noodles|on Fridays', 'grab 係「抓」。講食嘢，就係隨便去食啲。'], ["won't tell", 12, ['同佢講笑', '好嬲佢', '保守公司秘密'], "a kids' menu", '叫大人食兒童餐：係笑佢怕辣。']],
        q: [['Kit 返咗幾耐工？', '第三日', '一個月', '一年', 1], ['佢哋星期五做乜？', '去食麵', '去唱歌', '加班', 6], ['Kit 擔心乜？', '太辣', '太貴', '太遠', 7]] },
      { k: 'talk', t: '的士司機', av: 'boss', pic: 'car plane', vo: 'mg', b: `
A>A *Where to*?=去邊？
B>A The airport,|- please.|A Terminal two.=機場，唔該。二號客運大樓。
A>V Going|A somewhere nice?=去邊度玩呀？
B>A Home,|M actually.|S I|V 've been|A here|M for work.=其實係返屋企。我嚟呢度做嘢。
A>- Ah.|V Did|S you|V get to see|O much of the city?=哦。有冇機會四圍睇吓？
B>- Not really.|M Just|O my hotel and a lot of meetings.=冇乜。淨係酒店同一大堆會議。
A>S That|V 's|C *a shame*.|S You|V tried|O the dumplings,|M at least?=真可惜。至少有食到啲餃子啩？
B>M Twice a day!|S I|V think|N that's why my suitcase is so heavy.=一日兩次！我諗所以我個喼先咁重。
A>- Ha ha!|S You|V 'll be|A back,|M then.=哈哈！咁你一定會再嚟。
B>- *You bet*.=一定啦。`,
        w: [['Where to', 11, ['去邊呀', '去過邊', '邊個去'], 'The airport', '慳咗 Where do you want to go to。'], ['a shame', 29, ['可惜', '好彩', '好正'], 'Just my hotel and a lot of meetings', '淨係見到酒店同會議：係可惜。'], ['You bet', 17, ['一定啦', '你賭錢', '你輸咗'], "You'll be back", '有把握到可以落注：即係「一定」。']],
        q: [['佢嚟呢個城市做乜？', '做嘢', '旅行', '探親', 3], ['點解話個喼好重？', '講笑，食咗好多餃子', '買咗好多嘢', '帶咗好多文件', 7], ['佢會唔會再嚟？', '會', '唔會', '佢冇講', 9]] },
      { k: 'forum', t: '唔識閒聊點算', head: 'What do you say after "nice weather"?', from: 'SMALL TALK CLUB', heads: [['QuietTom', '6 h', 38], ['Sam_Talks', '5 h', 74], ['Mrs_Bee', '2 h', 126]], pic: 'speech question', b: `
S I|V hate|O small talk.|V What do|S you|V say|M after "nice weather"?=我好憎閒聊。講完「天氣好好」之後講乜？
S My mind|V goes|C *blank*|- and|S I|V look at|O my shoes.=我個腦一片空白，淨係識望住對鞋。

V Ask|O a question that starts with "how" or "what".=問一條用 how 或者 what 開頭嘅問題。
S "Did you have a good weekend?"|V gets|O a yes.|S "What did you do this weekend?"|V gets|O a story.=「週末好玩嗎？」得返個「好」。「週末做咗乜？」就有故事聽。
M Then|V just *nod*|- and|V say|O "Really?" or "No way!"=之後點頭，講「真係？」或者「唔係呀嘛！」就得。

S Nobody|V remembers|O what you said.|S They|V remember|N that you listened.=冇人會記得你講過乜，佢哋記得你有聽。
M When you run out of things to say,|V smile|- and|V say|N you need a drink.|S It|V *works*|M every time.=到冇嘢講，就笑吓，話要去攞嘢飲。次次都得。`,
        w: [['blank', 22, ['一片空白', '好鬼白', '好開心'], 'I look at my shoes', '諗唔到嘢講，先會望住對鞋。'], ['nod', 24, ['點頭', '瞓覺', '搖頭'], 'say "Really?"', '一路聽一路應人，個頭會點。'], ['works', 8, ['有效', '返工', '工廠'], 'every time', '講緊一個方法：works 就係「得、有效」。']],
        q: [['Tom 有乜煩惱？', '唔識同人閒聊', '冇朋友', '對鞋太舊', 0], ['點樣問先有故事聽？', '用 what 或者 how 開頭', '問佢好唔好', '問佢幾多歲', 3], ['人哋會記得你乜？', '你有聽佢講', '你講過乜', '你飲乜', 5]] },
      { k: 'talk', t: '派對識新朋友', av: 'f1', pic: 'cup ball', vo: 'fn', b: `
A>- Hi!|S I|V don't think|N we've met.|S I|V 'm|C Lena.=你好！我哋好似未見過，我叫 Lena。
B>- Ollie.|- Nice to meet you.|- So,|V how do|S you|V know|O Priya?=我係 Ollie，幸會。咁，你點識 Priya 㗎？
A>S We|V *go way back*.|S We|V were|A at school|M together.|- You?=我哋識咗好耐。我哋係同學。你呢？
B>S I|V live|A next door.|S She|V only invited|O me|M so I wouldn't complain about the music.=我住隔籬。佢請我，係費事我投訴啲音樂嘈。
A>- Ha!|S That|V 's|C so Priya.|- And|V what do|S you|V do?=哈！好似佢會做嘅嘢。咁你做邊行？
B>S I|V fix|O pianos.|S It|V 's|C a quiet job|M until it isn't.=我整鋼琴。份工好靜，靜到唔靜為止。
A>- No way!|S Mine|V *hasn't been touched*|M in years.|S It|V sounds|C like a cat.=唔係呀嘛！我部幾年冇人掂過，彈出嚟似貓叫。
B>S I|V could come and have|O a look.|- *No charge*|M for a friend of Priya's.=我可以嚟睇吓。Priya 嘅朋友，唔收錢。
A>- Really?|S That|V 's|C so kind of you.|S I|V make|O a great apple cake.=真係？你真好人。我整蘋果蛋糕好好食㗎。
B>- Now you're talking!=咁就啱晒！`,
        w: [['go way back', 17, ['識咗好耐', '行返轉頭', '搬走咗'], 'at school together', '細個同學：即係識咗好耐。'], ["hasn't been touched", 12, ['冇人彈過', '好乾淨', '賣咗'], 'in years|sounds like a cat', '冇人掂幾年，彈出嚟都走音。'], ['No charge', 8, ['唔收錢', '冇電', '唔負責'], 'for a friend', 'charge 可以係充電。講緊整嘢，就係收費。']],
        q: [['Lena 同 Priya 喺邊度識？', '學校', '派對', '琴行', 2], ['Ollie 做邊行？', '整鋼琴', '整蛋糕', '教音樂', 5], ['Lena 點樣報答佢？', '整蘋果蛋糕', '俾錢', '請佢聽歌', 8]] }
    ],
    wd: [
      { n: '應人', w: ['yeah|-|係呀|Yeah, I think so too.|係呀，我都覺得係。', 'no way|-|冇可能；唔係呀嘛|No way! You met him?|唔係呀嘛！你見到佢？', 'fair enough|-|都講得啱|Fair enough, you were here first.|都啱，你先到㗎。', 'no worries|-|唔緊要|No worries, take your time.|唔緊要，慢慢嚟。', 'my pleasure|-|唔使客氣|My pleasure. Come again soon.|唔使客氣，得閒再嚟。', 'good luck|-|祝你好運|Good luck with your exam!|祝你考試順利！', 'cheers|-|唔該；飲杯|Cheers, that is very kind.|唔該晒，你真好。', 'congratulations|-|恭喜|Congratulations on your new baby!|恭喜你添咗個 BB！'] },
      { n: '傾啲乜', w: ['weather|S|天氣|The weather is lovely today.|今日天氣好好。', 'weekend|M|週末|I slept all weekend.|我瞓咗成個週末。', 'hobby|O|嗜好|Fishing is his only hobby.|釣魚係佢唯一嘅嗜好。', 'neighbourhood|A|呢頭；社區|It is a quiet neighbourhood.|呢頭好靜。', 'gossip|O|是非|She loves gossip.|佢好鍾意講是非。', 'joke|O|笑話|Nobody laughed at my joke.|冇人笑我個笑話。', 'chat|V|傾偈|We chatted for an hour.|我哋傾咗一個鐘。', 'laugh|V|笑|He made everyone laugh.|佢逗到個個都笑。'] },
      { n: '佢個人', w: ['shy|C|怕醜|My son is shy with new people.|我個仔見到生人會怕醜。', 'chatty|C|多嘢講|The driver was very chatty.|個司機好多嘢講。', 'cheerful|C|開朗|She is always cheerful.|佢成日都好開朗。', 'grumpy|C|扭計；冇好氣|He is grumpy before coffee.|佢未飲咖啡就好冇好氣。', 'bossy|C|鍾意指點人|My sister is so bossy.|我家姐好鍾意指點人。', 'clever|C|醒目|That is a clever idea.|呢個諗法好醒。', 'lazy|C|懶|I feel lazy on Sundays.|我星期日就好懶。', 'silly|C|傻|Do not be silly!|唔好傻啦！'] },
      { n: '好勁嘅講法', w: ['freezing|C|凍到震|It is freezing in here.|呢度凍到震。', 'boiling|C|熱到滾|The office was boiling.|辦公室熱到死。', 'starving|C|餓到死|I am starving. Is there any bread?|我餓到死，有冇麵包？', 'exhausted|C|攰到死|She was exhausted after work.|佢放工之後攰到死。', 'thrilled|C|開心到飛起|They were thrilled with the gift.|佢哋收到禮物，開心到飛起。', 'gorgeous|C|靚到爆|What a gorgeous view!|個景靚到爆！', 'awful|C|好衰；好差|The food was awful.|啲嘢食好差。', 'brilliant|C|勁；好叻|You were brilliant tonight.|你今晚好勁。'] }
    ],
    ea: { t: '講快咗嘅樣', tip: ['講快咗嘅樣', 'going to 兩個字，講出嚟得返 gonna。唔係佢講錯，係個個都咁講。寫嗰陣照寫 going to 就得。'], lb: ['慢慢讀', '平時讀'], s: [
      ["I'm|going to|be|late.", ["I'm going to the lake.", "I'm not going to be late."], '我就嚟遲到。', 'going:V+to:V=gonna', 'I am going to be late.', "I'm gonna be late."],
      ['Do you|want to|sit down?', ['Do you want this one?', 'Did you want to sit down?'], '你想唔想坐低？', 'want:V+to:V=wanna', 'Do you want to sit down?', 'Do you wanna sit down?'],
      ["I've|got to|run.", ['I forgot to run.', "I've got two of them."], '我要走喇。', 'got:V+to:V=gotta', 'I have got to run.', "I've gotta run."],
      ['Let me|think.', ["Let's think.", 'Let them think.'], '等我諗吓。', 'Let:V+me:O=lemme', 'Let me think.', 'Lemme think.'],
      ['Give me|a second.', ['Give him a second.', 'Get me a sandwich.'], '俾一秒我。', 'Give:V+me:I=gimme', 'Give me a second.', 'Gimme a second.'],
      ['I|don\'t know|his name.', ['I know his name.', "I don't like his name."], '我唔知佢叫乜名。', "don't:V+know:V=dunno", "I don't know his name.", 'I dunno his name.'],
      ["It's|kind of|hard.", ["It's kind of dark.", "It's not that hard."], '有啲難。', 'kind:M+of:M=kinda', "It's kind of hard.", "It's kinda hard."],
      ['Would you|like|a cup of|tea?', ['Would you like some more tea?', 'Would you like a cup of milk?'], '飲唔飲杯茶？', 'cup:O+of:O=cuppa', 'Would you like a cup of tea?', 'Would you like a cuppa tea?']] },
    he: { t: '巴士站', pic: 'bus gift', who: ['婆婆', '你'], fa: ['f2', 'you'], vo: 'gm', b: `
A>Is anyone sitting here?=呢度有冇人坐？
B>No, go ahead. Have you been waiting long?=冇，坐啦。你等咗好耐？
A>Only since the ice age. It's always late, this bus.=由冰河時期等到而家啫。呢架巴士成日遲。
B>Ha! At least it's stopped raining.=哈！至少停咗雨。

A>That's a big box. Is it somebody's birthday?=個盒好大喎，邊個生日呀？
B>My son's. He's turning six. It's a cake shaped like a fire engine.=我個仔，佢六歲喇。係個消防車形狀嘅蛋糕。
A>Oh, how lovely! My grandson's mad about trains.=好得意呀！我個孫好迷火車。
B>I nearly made a train! But I can't draw wheels.=我差啲整火車！不過我唔識畫車轆。

A>You made it yourself? You must have been up all night.=你自己整㗎？你一定成晚冇瞓。
B>Till three. I was so tired, I put salt in the first one.=到三點。我攰到第一個落咗鹽。
A>Oh dear! What did you do with it?=哎呀！咁點處理呀？
B>I'm taking it to my boss.=我帶去俾我老細。`,
      q: [['佢哋喺邊度傾偈？', '巴士站', '蛋糕舖', '生日會', 2], ['佢哋一開始講乜？', '等車同天氣', '返工嘅事', '新聞', 3], ['盒入面係乜？', '消防車蛋糕', '火車玩具', '一件衫', 5], ['落咗鹽嗰個蛋糕去咗邊？', '俾老細', '掉咗', '自己食咗', 11]],
      nx: ["A>Here's our bus at last! It was lovely talking to you.=架巴士終於嚟喇！同你傾偈好開心。", ['You too. Take care!=我都係，保重！', "It's a fire engine cake.=係消防車蛋糕。", "I've never met him.=我未見過佢。"]] },
    me: { t: '派對口訊', k: 'vm', from: 'Priya', tm: '0:34', vo: 'g', b: `
Hey, it's Priya! Listen, I'm having a few people over on Saturday.=喂，我係 Priya！聽住，星期六我請幾個人嚟屋企。
Not this Saturday, the one after. The twenty-first.=唔係今個星期六，係下一個，二十一號。
Come any time after six, but we'll eat at seven.=六點後幾時嚟都得，不過七點食飯。
Don't bring wine, we've got loads. Could you bring some ice?=唔使帶酒，我哋有好多。你可唔可以帶啲冰？
I've moved, by the way! Get off at Park Street, not Park Road.=順便講，我搬咗！喺 Park Street 落車，唔係 Park Road。
It's the green door next to the bakery. Can't wait!=麵包舖隔籬嗰道綠色門。好期待！`,
      f: [['邊日', '21 號', '20 號', '1 號', 1], ['幾點食飯', '七點', '六點', '十一點', 2], ['要帶乜', '冰', '酒', '麵包', 3], ['喺邊落車', 'Park Street', 'Park Road', 'Green Street', 4]] }
  });

  /* ═════ 第 40 站 開會 ═════ */
  S(40, {
    st: { n: '開會', can: '開會聽得出講到邊、邊個要做乜，插得入嘴。', st: [44], art: 's40',
      more: ["can 定 can't：一個音差好遠", '轉話題、總結嗰啲路標', '「Interesting」係讚定彈'] },
    tr: { n: '轉台字', idea: '真人講嘢會轉台：By the way 係轉去第二樣，Anyway 係返返正題，Hold on 係停一停。聽到轉台字，就知後面嗰句同前面有乜關係。',
      ex: ['*Anyway*, back to the budget.', 'back to 係「返去」：Anyway 話你知，閒話講完喇。', 'back to the budget'],
      l: [
        { n: '去第二樣定返轉頭', s: [
          ['The report looks good. *By the way*, did you feed the cat?', '份報告幾好。順便問吓，你有冇餵貓？', ['順便講第二樣', '即係話', '最後'], 'did you feed the cat', '報告同隻貓冇關：係轉話題。'],
          ["*Moving on*, let's look at page four.", '下一樣，我哋睇第四頁。', ['講下一樣', '行開啲', '返去頭先'], "let's look at page four", '去第四頁：講下一樣。'],
          ['*To cut a long story short*, we got the job.', '長話短說，我哋攞到份工。', ['長話短說', '由頭講起', '剪短啲'], 'we got the job', '唔講過程，直接講結果。'],
          ['*That reminds me*, your mum called.', '講起上嚟，你阿媽打過嚟。', ['令我諗起', '你要記住', '我唔記得'], 'your mum called', 'remind 係提醒：啱啱嗰句令我諗起。'],
          ['*As I was saying*, we need more people.', '講返頭先，我哋要多啲人手。', ['講返頭先嗰句', '人哋話', '我估'], 'we need more people', '俾人打斷完，接返自己嗰句。'],
          ['*Just to recap*: Ana books the room, and Leo brings the food.', '總結一次：Ana 訂房，Leo 帶嘢食。', ['總結一次', '更正一次', '問多次'], 'Ana books the room|Leo brings the food', '逐個講返邊個做乜：係總結。']] },
        { n: '停一停、改口', s: [
          ["*Hold on*, that's not the right file.", '等陣，唔係呢個檔案。', ['等陣', '攬住', '繼續'], 'not the right file', '有嘢唔啱：叫你停一停。'],
          ["*Go ahead*, we're all listening.", '講啦，我哋聽緊。', ['講啦', '行前面', '收聲'], "we're all listening", '大家聽緊：請你開始講。'],
          ['The room is small. *Having said that*, the price is fair.', '間房好細。不過話時話，價錢都公道。', ['不過', '因為咁', '講完喇'], 'small|the price is fair', '先彈後讚：係「不過」。'],
          ['It costs ten, *or rather*, twelve dollars.', '要十蚊，唔係，應該係十二蚊。', ['更正，應該係', '或者', '好過'], 'ten|twelve dollars', '講完十，改做十二：係改口。'],
          ["*Let's park that* until we have the money.", '有錢之前，暫時擺低佢先。', ['暫時擺低', '去泊車', '即刻做'], 'until we have the money', 'park 係泊車：將件事泊埋一邊先。'],
          ["*Correct me if I'm wrong*, but the shop opens on Monday.", '如果我講錯就話我知，間舖係星期一開，係咪？', ['我唔係百分百肯定', '你錯咗', '幫我改功課'], 'the shop opens on Monday', '客氣講法：我估係咁，錯咗話我知。']] }] },
    tx: [
      { k: 'meet', t: '星期一早會', head: 'Monday catch-up', who: ['Ana', 'Dina', 'Carl'], fa: ['f1', 'f2', 'boss'], vo: 'fgm', b: `
A>- Morning, everyone.|V Can|S you all|V hear|O me?=大家早晨，聽唔聽到我講嘢？
B>S You|V 're|C on *mute*,|- Carl.|S We|V can only see|O your mouth|V moving.=Carl，你閂咗咪。我哋淨係見到你個嘴郁。
C>- Oops, sorry!|V Is|S that|C better?=哎呀，唔好意思！咁好啲未？
A>- Perfect.|- Right,|S we|V 've got|O twenty minutes,|- so|V let's *get straight to it*.=得喇。好，我哋有二十分鐘，直入正題啦。
A>- First,|S the website.|- Dina,|V where are|S we?=第一樣，網站。Dina，去到邊？
B>S It|V 's|C nearly there.|S The shop page|V still needs|O photos.=就嚟好。商店嗰版仲爭啲相。
C>S I|V can take|O those|M this afternoon.=我今日下晝可以影。
A>- Great.|- So|S we|V go live|M on Wednesday?=好。咁星期三上線？
B>- *Fingers crossed*.=希望啦。`,
        w: [['mute', 26, ['靜音', '遲到', '假期'], 'We can only see your mouth moving', '淨係見到嘴郁，冇聲：閂咗聲。'], ['get straight to it', 17, ['直入正題', '行直路', '早啲收工'], 'twenty minutes', '得二十分鐘：唔講閒話，直接開始。'], ['Fingers crossed', 17, ['希望順利', '手指痛', '唔同意'], 'still needs photos', '西方人交叉手指求好運：即係希望得。']],
        q: [['Carl 有乜問題？', '閂咗咪', '遲到', '冇畫面', 1], ['網站仲爭乜？', '相', '錢', '地址', 5], ['幾時上線？', '星期三', '今日下晝', '星期一', 7]] },
      { k: 'meet', t: '派對點搞', head: 'Office party', who: ['Priya', 'Leo', 'Ana'], fa: ['f2', 'boss', 'f1'], vo: 'gmf', b: `
A>- OK,|S the office party.|S We|V 've got|O three hundred dollars.=好，公司派對。我哋有三百蚊。
B>- Three hundred?|M For forty people?|S That|V 's|C *peanuts*!=三百？四十個人？得咁少！
C>- How about|V asking|O everyone|V to bring|O a dish?=不如叫大家各自帶一味餸？
A>S I|V like|O it.|C Cheap,|- and|S nobody|V cooks|M for forty.=我鍾意。平，仲唔使一個人煮四十個人嘅。
B>- Fair enough.|- But|M last time|S we|V got|O eleven bowls of potato salad.=都啱。不過上次我哋有十一碗薯仔沙律。
C>- Ha, true!|V Let's *draw up*|O a list,|- so|S people|V can sign up.=哈，真㗎！咁我哋整張表，等大家報名。
A>- Good thinking.|- Leo,|V can|S you|V *take care of*|O that?=諗得好。Leo，你可唔可以負責？
B>- On it.|- No potatoes.=即刻做。唔准有薯仔。`,
        w: [['peanuts', 17, ['好少錢', '花生', '好好食'], 'Three hundred|For forty people', '三百蚊四十個人用：唔係講花生，係話錢太少。'], ['draw up', 25, ['寫好、整好', '畫向上', '擦走'], 'a list', '整張表出嚟：draw up a list。'], ['take care of', 7, ['負責', '照顧病人', '小心'], 'On it', '對住件事：即係負責搞掂佢。']],
        q: [['派對有幾多錢？', '三百蚊', '四十蚊', '十一蚊', 0], ['最後點解決？', '每人帶一味餸', '取消派對', '加錢', 2], ['點解要整張表？', '費事個個帶同一樣', '要收錢', '要計人數', 4]] },
      { k: 'mail', t: '會議重點', from: 'Ana Reyes', sub: 'Notes from this morning', b: `
- Hi all,=大家好：
- Here's|O a quick *recap*|M of this morning.=以下係今朝嘅重點。

S We|V 're *going ahead with*|O the new opening hours.=新營業時間照做。
M From March 1,|S we|V open|M at eight instead of nine.=三月一號起，八點開，唔再係九點。

S We|V ran out of|O time|M for the parking question,|- so|S it|V 's|C *top of the list*|M next week.=停車嗰樣唔夠時間傾，所以下星期第一樣就傾佢。

- Leo:|V ask|O the landlord|M about the sign.=Leo：問業主招牌嘅事。
- Dina:|V send|O the new hours|I to all customers|M by Friday.=Dina：星期五前將新時間通知所有客。
- Me:|V buy|O more biscuits.=我：買多啲餅乾。

V Shout|M if I've missed anything.=有漏咗就出聲。
- Ana=Ana`,
        w: [['recap', 40, ['重點總結', '頂帽', '錄影'], 'of this morning', '講返今朝傾過乜：係總結。'], ['going ahead with', 25, ['照做', '行前面', '取消'], 'From March 1', '連日子都定咗：即係照做。'], ['top of the list', 17, ['第一樣要傾', '分數最高', '冇人理'], 'ran out of time', '今次唔夠時間，下次第一樣就傾。']],
        q: [['三月起幾點開門？', '八點', '九點', '三點', 3], ['邊個要通知啲客？', 'Dina', 'Leo', 'Ana', 6], ['邊樣嘢未傾？', '停車', '營業時間', '餅乾', 4]] },
      { k: 'news', t: '會議潛台詞', head: 'What They Say and What They Mean', pic: 'speech lens', b: `
S Meetings|V have|O their own language.=開會有自己嘅語言。
S The words|V are|C simple,|- but|S the meaning|V hides|A underneath.=啲字好簡單，但意思藏喺下面。

S "Let's take that offline"|V does not mean|N the internet is down.=「Let's take that offline」唔係話斷網。
S It|V means|N "please stop, we will talk about this later, just the two of us".=意思係「請收聲，遲啲我哋兩個私底下傾」。

S "With respect"|V usually comes|M just before something *rude*.=「With respect」後面多數跟住一句唔客氣嘅說話。
S "Interesting"|V is|C *trickier*.|M From a friend,|S it|V is|C praise.|M From the boss,|S it|V may mean|O no.=「Interesting」就更難捉摸。朋友講係讚，老細講可能係唔得。

- And|M when someone says "quick question",|V find|O a chair.=當有人話「quick question」，你最好搵張櫈坐低。
S It|V is|M *never*|C quick.=從來都唔快。`,
        w: [['rude', 15, ['冇禮貌', '好好', '有趣'], 'With respect|usually comes', '口講 respect（尊重），後面嗰句就相反。'], ['trickier', 26, ['更難捉摸', '更好笑', '更貴'], 'From a friend|From the boss', '唔同人講，意思唔同：所以更難捉摸。'], ['never', 12, ['一定唔會', '次次都', '好快'], 'find a chair', '叫你坐低先：即係要傾好耐。']],
        q: [['篇文講乜？', '開會講嘢嘅真正意思', '點樣慳網費', '點樣做老細', 1], ['「take that offline」即係點？', '遲啲私底下傾', '熄咗個網', '取消會議', 3], ['老細話 Interesting，可能係？', '唔得', '好鍾意', '加人工', 5]] },
      { k: 'meet', t: '新果汁叫乜名', head: 'New juice', who: ['Ana', 'Leo', 'Priya'], fa: ['f1', 'boss', 'f2'], vo: 'fmg', b: `
A>- Last thing:|S the name for the new juice.|- Any ideas?=最後一樣：新果汁個名。有冇諗法？
B>S I|V *came up with*|O "Morning Kick".=我諗咗「Morning Kick」。
C>- Hmm.|S It|V sounds|C like a sport.=嗯，聽落似運動。
B>- OK, then,|- how about|O "Sunny Side"?=咁「Sunny Side」呢？
A>S That|V 's|C eggs,|- Leo.=嗰個係講蛋㗎，Leo。
C>- What if|S we|V asked|O the customers?|S We|V could *run*|O a competition.=不如問啲客？我哋可以搞個比賽。
A>- Now that's clever.|- *Free advertising*.=呢個好醒，免費宣傳。
B>- And|M if someone sends in "Morning Kick"?=如果有人寄「Morning Kick」入嚟呢？
A>- Then|S we|V 'll know|N it was you.=咁我哋就知係你。
C>S I|V 'll write|O something|M for Friday,|M then.=咁我星期五前寫好啲嘢。`,
        w: [['came up with', 25, ['諗咗出嚟', '行上去', '買咗'], 'Any ideas', '有冇諗法？有：諗咗個名出嚟。'], ['run', 8, ['搞、舉辦', '跑步', '走佬'], 'a competition', 'run 後面跟一個活動：即係搞。'], ['Free advertising', 26, ['免費宣傳', '免費果汁', '冇人買'], 'asked the customers|a competition', '啲客幫手諗名，即係唔使錢都有人識。']],
        q: [['佢哋傾緊乜？', '新果汁叫乜名', '新運動', '邊個做老細', 0], ['最後決定點做？', '搞比賽問啲客', '用 Morning Kick', '唔出果汁', 5], ['Morning Kick 聽落似乜？', '運動', '水果', '天氣', 2]] }
    ],
    wd: [
      { n: '開會', w: ['agenda|O|議程|What is on the agenda?|議程有啲乜？', 'minutes|O|會議紀錄|Who is taking the minutes?|邊個寫會議紀錄？', 'deadline|O|限期|The deadline is Friday.|限期係星期五。', 'budget|O|預算|We are over budget.|我哋超咗預算。', 'feedback|O|意見|Thank you for your feedback.|多謝你嘅意見。', 'mute|V|閂聲|Please mute your phone.|請將電話閂聲。', 'go live|V|上線；推出|The website goes live tonight.|網站今晚上線。', 'target date|O|目標日子|Our target date is May 1.|我哋目標日子係五月一號。'] },
      { n: '轉台字', w: ['by the way|-|順便講|By the way, nice shoes!|順便講，對鞋好靚！', 'anyway|-|講返正題；反正|Anyway, let us eat.|好喇，食飯先。', 'move on|V|去下一樣|Let us move on to page two.|我哋去第二頁。', 'hold on|V|等陣|Hold on, where is my key?|等陣，我條鎖匙呢？', 'go ahead|V|請便；照做|Go ahead, I am listening.|講啦，我聽緊。', 'to sum up|-|總結|To sum up, we need more time.|總結，我哋要多啲時間。', 'that reminds me|-|令我諗起|That reminds me, I must call Dad.|講起上嚟，我要打俾爸爸。', 'as I was saying|-|講返頭先|As I was saying, it is too late.|講返頭先，太遲喇。'] },
      { n: '提議', w: ['how about|-|不如|How about a cup of tea?|不如飲杯茶？', 'might as well|V|不如索性|We might as well walk.|不如索性行路。', 'had better|V|最好|You had better call her.|你最好打俾佢。', 'come up with|V|諗到|She came up with a plan.|佢諗到個計劃。', 'draw up|V|擬定|They drew up a contract.|佢哋擬咗份合約。', 'go over|V|由頭睇一次|Let us go over the figures.|我哋由頭對一次啲數。', 'put off|V|拖延；改遲|Do not put it off again.|唔好再拖。', 'think over|V|諗清楚|Think it over tonight.|今晚諗清楚佢。'] },
      { n: '應人諗法', w: ['I see your point|-|我明你講乜|I see your point, but I disagree.|我明你講乜，但我唔同意。', 'on the same page|C|諗法一樣|We are finally on the same page.|我哋終於諗法一樣。', 'fingers crossed|-|希望順利|Fingers crossed for tomorrow.|希望聽日順利。', 'go for it|-|去啦；試啦|If you want the job, go for it!|你想要份工，就去啦！', 'count on|V|靠得住|You can count on me.|你可以靠我。', 'clarify|V|講清楚|Can you clarify the last part?|可唔可以講清楚最後嗰截？', 'brainstorm|V|一齊諗橋|We brainstormed for an hour.|我哋一齊諗橋諗咗一個鐘。', 'disagree|V|唔同意|I disagree with that.|我唔同意。'] }
    ],
    ea: { t: '有冇個 not', tip: ['有冇個 not', "can 好細聲，跟住嗰個動作先大聲。can't 就係自己大聲。聽唔到條尾個 t 唔緊要，聽邊粒大聲。"], lb: ['慢慢讀', '平時讀'], s: [
      ['I|can come|on Friday.', ["I can't come on Friday.", 'I came on Friday.'], '我星期五嚟到。', "can:M+COME:V=c'n COME"],
      ['I|can\'t come|on Friday.', ['I can come on Friday.', 'I could come on Friday.'], '我星期五嚟唔到。', "CAN'T:V+come:M=CAN'T come"],
      ['She|can drive|a bus.', ["She can't drive a bus.", 'She had to drive a bus.'], '佢識揸巴士。', "can:M+DRIVE:V=c'n DRIVE"],
      ['We|can\'t hear|you.', ['We can hear you.', "We can't hear him."], '我哋聽唔到你。', "CAN'T:V+hear:M=CAN'T hear"],
      ['He|didn\'t tell|me.', ['He did tell me.', "He'd tell me."], '佢冇話我知。', "DID:V+not:V=didn't"],
      ['There|isn\'t|any more rice.', ["There's some more rice.", 'Is there any more rice?'], '冇飯喇。', "is:V+NOT:V=isn't"],
      ['You|shouldn\'t|worry.', ['You should worry.', "You shouldn't hurry."], '你唔使擔心。', "should:V+NOT:V=shouldn't"],
      ['I|can see it,|but|I|can\'t reach it.', ["I can't see it, but I can reach it.", 'I can see it, and I can reach it.'], '我見到，但攞唔到。', "SEE:V+CAN'T:V=SEE … CAN'T"]] },
    he: { t: '改開會時間', pic: 'calendar people', who: ['Ana', 'Leo', 'Dina'], fa: ['f1', 'boss', 'f2'], vo: 'fmg', b: `
A>Can we move Thursday's meeting? I've got a school thing.=星期四個會可唔可以改？我要去學校。
B>Sure. What about Friday morning?=好呀。星期五朝早呢？
C>I'm at the dentist till eleven.=我要睇牙醫，到十一點。
A>Friday afternoon, then? Say, two o'clock?=咁星期五下晝？兩點？

B>Works for me. Same room?=我得。同一間房？
A>No, they're painting it. Let's use the small one upstairs.=唔得，嗰間油緊油。用樓上嗰間細嘅啦。
C>The one with no windows? It gets so hot in there.=冇窗嗰間？入面好焗㗎喎。
A>I'll bring a fan, and ice cream.=我帶把風扇，仲有雪糕。

C>Now I'm happy. Should I invite the Osaka team?=咁我開心晒。使唔使叫埋大阪嗰隊？
A>Not this time. I just want the three of us to go over the numbers.=今次唔使。淨係我哋三個對一次啲數就得。
B>And who's taking notes?=咁邊個做紀錄？
A>Whoever's last through the door.=邊個最遲入房，就邊個做。`,
      q: [['佢哋傾緊乜？', '改開會時間', '搵新辦公室', '約牙醫', 0], ['改咗去幾時？', '星期五下晝兩點', '星期四', '星期五朝早十一點', 3], ['間房有乜問題？', '冇窗，好熱', '太嘈', '太遠', 6], ['邊個做紀錄？', '最遲到嗰個', 'Leo', '大阪嗰隊', 11]],
      nx: ['A>Great. Can everyone check their figures before then?=好。大家可唔可以喺之前對一次自己啲數？', ['Will do.=好，會做。', 'I like the small room.=我鍾意嗰間細房。', "It was two o'clock.=嗰陣兩點。"]] },
    me: { t: '老細交帶', k: 'vm', from: 'Mr Hart', tm: '0:36', vo: 'n', b: `
Morning, Sam. It's Mr Hart. I'm stuck on the train, so listen carefully.=早晨 Sam，我係 Hart 先生。我困咗喺火車，所以聽清楚。
The visitors from Lundo are coming at half past ten, not eleven.=Lundo 嗰班訪客十點半到，唔係十一點。
There'll be five of them, so put us in the big room.=佢哋有五個人，所以安排大房。
Print twelve copies of the report, in colour, please.=報告印十二份，要彩色。
Oh, and one of them can't eat nuts, so no peanut biscuits!=仲有，其中一個唔食得果仁，唔好擺花生餅！
If I'm not there by then, just start without me.=如果我到時未到，你哋開始先。`,
      f: [['幾點到', '10:30', '11:00', '10:13', 1], ['幾多個訪客', '五個', '十二個', '十個', 2], ['印幾多份', '12 份', '20 份', '5 份', 3], ['唔可以有乜', '花生餅', '咖啡', '彩色紙', 4]] }
  });

  /* ═════ 第 41 站 睇戲 ═════ */
  S(41, {
    st: { n: '睇戲', can: '睇英文戲、英文劇，跟得上劇情，笑得出佢哋嘅笑話。', st: [45], art: 's41',
      more: ['whaddaya、shoulda、gotcha 聽落係點', '「早知就」「本來要」點樣推劇情', '開字幕、熄字幕點樣練耳'] },
    tr: { n: '睇場面', idea: '戲入面啲短句，字典好難查。唔好淨係睇句嘢，要睇場面：邊個講、喺邊、啱啱發生咩事。警察大嗌 Freeze，梗唔係叫你結冰。',
      ex: ['The officer shouted, "*Freeze!* Put your hands up!"', '警察叫你舉高手：即係唔准郁。', 'officer shouted|Put your hands up'],
      l: [
        { n: '警匪、動作', s: [
          ['"*Beat it!*" yelled the shopkeeper, and the boys ran away.', '「走開！」店主大嗌，班男仔就走咗。', ['走開', '打佢', '跟拍子'], 'ran away', '嗌完班男仔就走：即係趕人走。'],
          ['"*Duck!*" she screamed, as a plate flew over his head.', '「踎低！」佢大叫，有隻碟喺佢頭上面飛過。', ['踎低', '有隻鴨', '食飯'], 'flew over his head', '有嘢飛埋嚟，唔會講緊鴨：係叫佢踎低。'],
          ['"*I\'m in*," said the thief. "When do we start?"', '「我加入，」個賊話：「幾時開始？」', ['我加入', '我返咗屋企', '我走先'], 'When do we start', '問幾時開始：即係肯加入。'],
          ['"Your hair is wet. *You\'re busted*," said Mum. "You went swimming."', '「你啲頭髮濕㗎。捉到你喇，」阿媽話：「你去咗游水。」', ['捉到你喇', '你好靚', '你病咗'], 'hair is wet|You went swimming', '有證據：即係俾人捉到。'],
          ['"Go, go! *I\'ve got your back*," he said, watching the door behind her.', '「走呀！我睇住你後面，」佢一路望住佢後面道門。', ['我保護你', '我攞咗你個袋', '我背痛'], 'watching the door behind her', '佢睇住後面：即係保護佢。'],
          ['"*Step on it!*" he told the driver. "They\'re right behind us!"', '「踩盡佢！」佢同司機講：「佢哋就喺後面！」', ['快啲揸', '踩死佢', '落車'], 'right behind us|driver', '有人追，叫司機踩油：即係快啲。']] },
        { n: '屋企、感情', s: [
          ['"*Cut it out!*" said Dad. "No fighting in the car."', '「停手！」爸爸話：「架車入面唔准打交。」', ['停手', '剪低佢', '切開佢'], 'No fighting', '唔准打交：即係叫佢哋停手。'],
          ['"Come on, *spill it*. Who did you have dinner with?"', '「快啲爆出嚟，你同邊個食飯？」', ['快啲講', '倒瀉佢', '食晒佢'], 'Who did you have dinner with', '等緊你答：叫你講出秘密。'],
          ['"*Take it back!*" she cried. "I am not a liar!"', '「收返句說話！」佢嗌：「我冇講大話！」', ['收返句說話', '攞返屋企', '退貨'], 'not a liar', '俾人話講大話：叫對方收返句嘢。'],
          ['"If Mum calls, *cover for me*. Say I\'m at the library."', '「阿媽打嚟就幫我頂住，話我喺圖書館。」', ['幫我隱瞞', '幫我冚被', '代我俾錢'], "Say I'm at the library", '叫你講大話：即係幫佢遮掩。'],
          ['"*Break a leg*," he whispered, as she walked onto the stage.', '「祝你成功，」佢細細聲講，佢就行咗上台。', ['祝你好運', '跌斷腳', '踢佢'], 'walked onto the stage', '上台表演前嘅祝福，唔係真係想你斷腳。'],
          ['"It\'s over, Jack. *I\'ve had it* with your lies."', '「完喇，Jack。我受夠你啲大話。」', ['我受夠喇', '我攞到喇', '我食咗'], "It's over|your lies", '分手嗰陣講：即係受夠。']] }] },
    tx: [
      { k: 'subs', t: '夜車', head: 'NIGHT TRAIN', sub: 'Scene 12', who: ['Rae', 'Cole'], pic: 'train moon', vo: 'gm', b: `
A>S You|V 're|C late.|V Did|S anyone|V follow|O you?=你遲到。有冇人跟住你？
B>- No.|S I|V changed|O trains|M twice.|V Where's|S the bag?=冇。我轉咗兩次車。個袋呢？
A>- *Not so fast*.|S You|V were supposed to come|M alone.=咪住。你本來應該一個人嚟。
B>S I|V am|C alone.=我係一個人。
A>- Then|V who's|S the man in the grey hat?=咁戴灰帽嗰個男人係邊個？
B>V Don't look.|S He|V 's|C a cop.=唔好望。佢係差佬。
A>S You|V *set me up*!=你出賣我！
B>- No!|S He|V 's|A after both of us.|V Get off|M at the next stop|- and|V *act*|C normal.=唔係！佢要捉我哋兩個。下個站落車，扮冇事。
A>- And|S you?=咁你呢？
B>S I|V 'll buy|O you|O some time.|V Go!=我幫你拖延時間。走！`,
        w: [['Not so fast', 41, ['咪住', '太快喇', '行快啲'], 'supposed to come alone', '佢發現唔對路，唔肯交個袋：叫你咪住。'], ['set me up', 25, ['設局害我', '幫我開檔', '扶起我'], "He's a cop", '帶咗差佬嚟：即係設局。'], ['act', 8, ['扮', '法例', '第一幕'], "Don't look", '有差佬望住：叫佢扮冇事。']],
        q: [['戴灰帽嗰個係邊個？', '差佬', '佢朋友', '車長', 5], ['Rae 以為 Cole 做咗乜？', '出賣佢', '遲到', '偷咗個袋', 6], ['Cole 叫佢點做？', '下個站落車', '跳車', '報警', 7]] },
      { k: 'subs', t: '最後一班船', head: 'THE LAST FERRY', sub: 'Scene 40', who: ['Mina', 'Theo'], pic: 'boat heart', vo: 'fn', b: `
A>S You|V came|A back.=你返咗嚟。
B>S The boat|V leaves|M in ten minutes.|S I|V wanted to say|O something|M first.=船十分鐘後開。我想講句說話先。
A>S You|V should have said|O it|M three years ago.=你三年前就應該講。
B>S I|V know.|S I|V was|C scared.=我知。我嗰陣好驚。
A>C Scared of what?=驚乜？
B>M Of this.|M Of you looking at me like that.=驚呢一刻。驚你咁樣望住我。
A>S I|V 'm getting married,|- Theo.=我要結婚喇，Theo。
B>S I|V know.|S I|V got|O the invitation.|S It|V 's|C very *tasteful*.=我知。我收到請帖，好有品味。
A>V Don't *make me laugh*.=唔好逗我笑。
B>S It|V 's|C the only thing I was ever good at.=我一世人淨係識做呢樣。
A>V *Miss*|O the boat.|- Please.=唔好搭嗰班船，求你。`,
        w: [['tasteful', 14, ['有品味', '好好食', '好貴'], 'the invitation', 'taste 係味道、品味，＋ ful：有品味。講緊張請帖。'], ['make me laugh', 7, ['逗我笑', '笑我', '整喊我'], "the only thing I was ever good at", 'make 人 ＋ 動作：令我笑。'], ['Miss', 8, ['錯過（唔好搭）', '掛住', '小姐'], 'The boat leaves in ten minutes', 'miss 可以係掛住。講班船，就係「錯過佢」。']],
        q: [['Theo 三年前做錯乜？', '冇講出真心', '冇嚟婚禮', '遲咗搭船', 2], ['Mina 就嚟做乜？', '結婚', '搭船', '搬屋', 6], ['最後 Mina 想 Theo 點？', '留低', '快啲走', '去婚禮', 10]] },
      { k: 'subs', t: '七個人食飯', head: 'SEVEN AT THE TABLE', sub: 'Episode 3', who: ['Danny', 'Mum'], pic: 'bowl fire', vo: 'mg', b: `
A>- Mum,|M before you *freak out*,|S the kitchen|V is|C fine.=媽，你未發癲之前聽住，廚房冇事。
B>V Why wouldn't|S the kitchen|V be|C fine?=廚房點解會有事？
A>S There|V was|C a tiny fire.=有場好細嘅火。
B>C A fire?=火？
A>C Tiny!|S Grandpa|V *put it out*|M with the soup.=好細啫！阿爺用啲湯整熄咗。
B>S That soup|V took|O me|O six hours!=嗰煲湯我煲咗六個鐘！
A>S He|V says|N it needed more salt anyway.=佢話反正都唔夠鹹。
B>V Where is|S he?=佢喺邊？
A>V *Hiding*|A in the bathroom.|S He|V says|N he'll come out when you're smiling.=匿咗喺廁所。佢話你笑返先出嚟。
B>V Tell|O him|N I'm smiling.=同佢講我笑緊。
A>S He|V says|N he can hear that you're not.=佢話聽得出你冇笑。`,
        w: [['freak out', 41, ['發癲咁激動', '行出去', '瞓著'], 'the kitchen is fine', '有衰嘢要講，先叫阿媽唔好咁激動。'], ['put it out', 25, ['整熄佢', '擺佢出去', '攞出嚟'], 'a tiny fire|with the soup', 'out 係冇咗：將場火整到冇咗。'], ['Hiding', 26, ['匿埋', '沖涼', '唱緊歌'], "come out when you're smiling", '要等阿媽笑先肯出嚟：即係匿埋。']],
        q: [['廚房發生咩事？', '著咗火', '入咗水', '有賊', 2], ['阿爺點樣整熄場火？', '倒湯落去', '用水', '打電話叫人', 4], ['阿爺點解唔出嚟？', '怕阿媽嬲', '沖緊涼', '肚餓', 8]] },
      { k: 'op', t: '一集睇兩次', from: 'SCREEN TIME', head: 'I Watch Everything Twice', who: 'Nadia Frost', pic: 'film', b: `
S My children|V think|N I'm mad.=我啲仔女覺得我癲咗。
S I|V watch|O every episode|M two times:|M once for the story, and once for my ears.=每集我睇兩次：一次睇故事，一次練耳。

M The first time,|S I|V keep|O the subtitles|C on|- and|V just enjoy|O it.=第一次，開住字幕，淨係享受。
M The second time,|S I|V turn|O them|C off.=第二次，熄咗佢。
M Suddenly|S the actors|V speak|M faster,|- or|S so|V it seems.=突然啲演員好似講快咗。
- But|S I|V already know|N who did it,|- so|S my brain|V is|C free to listen.=但我已經知邊個係兇手，所以個腦得閒聽嘢。

S You|V start to notice|O small things:|O "gonna", "dunno", a laugh, a *pause*.=你會開始留意到細微嘅嘢：gonna、dunno、一聲笑、一下停頓。
S Real people|V *swallow*|O half their words,|- and|S nobody at school|V ever told|O me.=真人會吞咗一半嘅字，學校從來冇人話我知。

S My daughter|V asked|O me|N why I don't just learn from a book.=我個女問我點解唔睇書學。
S I|V do,|S I|V said.|- But|S books|V never *mumble*.=我話有呀。不過啲書從來唔會講嘢含糊。`,
        w: [['pause', 13, ['停頓', '隻爪', '首歌'], 'a laugh', '同一聲笑排埋一齊：都係講嘢中間嘅細微嘢。'], ['swallow', 35, ['吞咗', '寫低', '大聲講'], 'half their words', '好似吞嘢食咁吞咗啲字：即係冇讀出嚟。'], ['mumble', 15, ['講嘢含糊', '唱歌', '賣書'], 'swallow half their words|books never', '真人會吞字，but 書就唔會：即係含糊咁講。']],
        q: [['佢點解睇兩次？', '一次睇故事，一次練耳', '唔記得劇情', '仔女要睇', 1], ['第二次有乜唔同？', '熄咗字幕', '開大聲啲', '跳住睇', 3], ['書同真人有乜分別？', '書唔會含糊', '書平啲', '真人講得慢', 9]] },
      { k: 'subs', t: '九號房', head: 'ROOM 9', sub: 'Part 1', who: ['Inspector', 'Mr Finch'], pic: 'key bed', vo: 'gm', b: `
A>S You|V were|C the last person to see her,|- weren't you?=你係最後一個見到佢嘅人，係咪？
B>S I|V *served*|O her|O tea|M at ten.|S She|V was|C fine.=我十點送咗茶俾佢。佢好地地。
A>C Fine?|S Her friend|V says|N she was crying.=好地地？佢朋友話佢喊緊。
B>S People|V cry|A in hotels,|- Inspector.|S It|V 's|C the wallpaper.=啲人喺酒店會喊㗎，督察。係啲牆紙累事。
A>- *Very funny*.|V What did|S you|V do|M after that?=好好笑呀。之後你做乜？
B>S I|V locked|O the kitchen|- and|V went|A to bed.=我鎖咗廚房就去瞓。
A>S That|V 's|C strange.|S The kitchen|V was|C open|M this morning.=咁就奇喇。今朝廚房係開住嘅。
B>- Then|S someone|V must have had|O a key.=咁一定係有人有鎖匙。
A>S Someone|V did.|S It|V was|A in your pocket.=係有人有。條鎖匙就喺你個袋。
B>S I|V 'd like to call|O my *lawyer*.=我想打俾我律師。`,
        w: [['served', 8, ['送上', '服兵役', '開波'], 'tea at ten', '酒店員工送茶俾客：serve。'], ['Very funny', 36, ['一啲都唔好笑', '真係好笑', '好奇怪'], "It's the wallpaper", '查緊案，佢仲講笑：督察講反話。'], ['lawyer', 24, ['律師', '阿媽', '醫生'], 'in your pocket|Inspector', '俾督察捉到有鎖匙：要搵律師。']],
        q: [['Inspector 做緊乜？', '查案', '訂房', '飲茶', 2], ['邊度唔對路？', '今朝廚房開住', '杯茶唔見咗', '張牆紙爛咗', 6], ['條鎖匙喺邊？', 'Finch 個袋', '廚房', '佢朋友度', 8]] }
    ],
    wd: [
      { n: '電影電視', w: ['episode|O|一集|I watched three episodes last night.|我琴晚睇咗三集。', 'subtitle|O|字幕|Can you turn on the subtitles?|可唔可以開字幕？', 'trailer|O|預告片|The trailer was better than the film.|預告片好睇過套戲。', 'comedy|O|喜劇|We watched a comedy together.|我哋一齊睇咗套喜劇。', 'thriller|O|驚慄片|I cannot sleep after a thriller.|我睇完驚慄片瞓唔著。', 'villain|S|奸角|The villain has a white cat.|個奸角有隻白貓。', 'detective|S|偵探|The detective found a hair.|個偵探搵到條頭髮。', 'ending|S|結局|The ending made me cry.|個結局令我喊。'] },
      { n: '動作', w: ['scream|V|尖叫|She screamed when she saw it.|佢見到嗰陣尖叫。', 'hide|V|匿埋|The cat hides under the bed.|隻貓匿喺床底。', 'chase|V|追|The dog chased the bus.|隻狗追架巴士。', 'escape|V|逃走|Two lions escaped last night.|琴晚走咗兩隻獅子。', 'grab|V|抓；快手攞|Grab your coat, we are late!|快攞件褸，我哋遲喇！', 'nod|V|點頭|He nodded and said nothing.|佢點咗吓頭，乜都冇講。', 'stare|V|眼定定望|Why is he staring at us?|佢做乜眼定定望住我哋？', 'swallow|V|吞|Swallow the tablet with water.|用水吞粒藥。'] },
      { n: '查案', w: ['clue|O|線索|The police found a new clue.|警察搵到條新線索。', 'suspect|S|疑犯|The suspect ran away.|個疑犯走咗。', 'witness|S|證人|A witness saw a red car.|有個證人見到架紅色車。', 'innocent|C|清白|He says he is innocent.|佢話自己清白。', 'lawyer|S|律師|My lawyer will call you.|我律師會打俾你。', 'weapon|O|武器|Nobody found the weapon.|冇人搵到件武器。', 'arrest|V|拘捕|They arrested three men.|佢哋拘捕咗三個男人。', 'confess|V|招認|She confessed to everything.|佢全部招認晒。'] },
      { n: '戲入面成日聽到', w: ['freak out|V|發癲咁激動|Do not freak out, but there is a spider.|唔好激動，不過有隻蜘蛛。', 'watch out|-|小心|Watch out! The floor is wet.|小心！地下濕㗎。', 'calm down|V|冷靜|Calm down and tell me everything.|冷靜啲，全部講俾我聽。', 'cut it out|-|停手；咪玩|Cut it out, you two!|你兩個咪玩喇！', 'trust me|-|信我|Trust me, it works.|信我，得㗎。', 'supposed to|V|應該；本來要|You are supposed to knock first.|你應該敲門先。', 'no matter what|-|無論點都|I will love you no matter what.|無論點我都愛你。', 'what if|-|如果……點算|What if he finds out?|如果佢發現咗點算？'] }
    ],
    ea: { t: '成串黐埋', tip: ['成串黐埋', 'What are you 變 whaddaya，did you 變 didja，should have 變 shoulda。戲入面一秒就講完，因為幾個字黐咗做一嚿。'], lb: ['慢慢讀', '平時讀'], s: [
      ['What are you|doing?', ['What did you do?', 'Where are you going?'], '你做緊乜？', 'What:O+are:V+you:S=whaddaya', 'What are you doing?', 'Whaddaya doing?'],
      ['Did you|see|that?', ['Do you see that?', 'Did he see that?'], '你有冇見到？', 'Did:V+you:S=didja', 'Did you see that?', 'Didja see that?'],
      ['I|should have|known.', ['I should know.', "I shouldn't have known."], '我早就應該知。', 'should:V+have:V=shoulda', 'I should have known.', 'I shoulda known.'],
      ['You|could have|told|me.', ['You could tell me.', "You couldn't have told me."], '你本來可以話我知。', 'could:V+have:V=coulda', 'You could have told me.', 'You coulda told me.'],
      ['Would you|help|me?', ['Would he help me?', 'Will they help me?'], '你可唔可以幫我？', 'Would:V+you:S=wouldja', 'Would you help me?', 'Wouldja help me?'],
      ["I've|got you|now.", ["I've got two now.", 'I forgot you now.'], '捉到你喇。', 'got:V+you:O=gotcha', "I've got you now.", "I've gotcha now."],
      ['Why|don\'t you|ask|him?', ["Why didn't you ask him?", "Why don't you ask her?"], '你不如問佢？', "don't:V+you:S=dontcha", "Why don't you ask him?", "Why dontcha ask him?"],
      ['Get|out of|here!', ['Get him out of there!', 'Get out there!'], '走呀！', 'out:A+of:A=outta', 'Get out of here!', 'Get outta here!']] },
    he: { t: '睇戲插嘴', pic: 'film chair', who: ['阿女', '爸爸'], fa: ['f1', 'boss'], vo: 'gn', b: `
A>Dad, you've missed the best bit! He's not dead!=爸，你錯過咗最好睇嗰段！佢冇死！
B>Who's not dead? I only went to make tea.=邊個冇死？我淨係去沖茶啫。
A>The brother. He was hiding on the boat the whole time.=個阿哥。佢一直匿喺隻船度。
B>Wait, the one with the beard?=等等，有鬍鬚嗰個？

A>No, that's the doctor. The beard's fake, by the way.=唔係，嗰個係醫生。順便講，啲鬍鬚係假㗎。
B>I knew it! So who took the money?=我就知！咁邊個攞咗啲錢？
A>Nobody knows yet. But the sister keeps looking at the piano.=仲未有人知。但個細妹不停望住部鋼琴。
B>Ah. It's always in the piano.=哦，永遠都係收喺鋼琴度。

A>Shall I go back ten minutes?=使唔使我倒返十分鐘？
B>No, no. Leave it. I like guessing.=唔使唔使，由佢。我鍾意估。
A>You'll fall asleep anyway, like last time.=你反正都會瞓著，好似上次咁。
B>I wasn't asleep. I was listening with my eyes closed.=我冇瞓。我係閉埋眼聽緊。`,
      q: [['佢哋做緊乜？', '睇緊戲', '搵緊錢', '搭緊船', 0], ['套戲入面，邊個其實冇死？', '個阿哥', '個醫生', '個細妹', 2], ['爸爸估啲錢喺邊？', '鋼琴入面', '船上面', '茶煲度', 7], ['爸爸點解唔使倒返去？', '佢鍾意估', '佢想瞓', '佢睇過喇', 9]],
      nx: ['A>Shh! Here comes the doctor. Do you think he did it?=殊！醫生嚟喇。你覺得係咪佢做？', ["No way. He's too nice.=冇可能，佢太好人喇。", 'Yes, two sugars, please.=好，兩粒糖唔該。', 'I saw the doctor on Monday.=我星期一睇過醫生。']] },
    me: { t: '戲院熱線', k: 'vm', from: 'Star Cinema', tm: '0:45', vo: 'f', b: `
Thank you for calling Star Cinema. Here are tonight's films.=多謝致電 Star 戲院。以下係今晚嘅電影。
Night Train is showing in screen 3, at 6:40 and 9:15.=《Night Train》喺三號院，6:40 同 9:15 兩場。
Please note that the 6:40 show is sold out.=請注意，6:40 嗰場賣晒飛。
The film is two hours long and has Chinese subtitles.=套戲長兩個鐘，有中文字幕。
Tickets are sixteen dollars, or nine dollars for students.=票價十六蚊，學生九蚊。
There's no food on sale tonight, so please eat before you come.=今晚冇食物賣，請食咗嘢先嚟。`,
      f: [['幾號院', '3 號', '13 號', '9 號', 1], ['仲有飛嗰場', '9:15', '6:40', '9:50', 2], ['成人幾錢', '$16', '$60', '$9', 4], ['今晚冇乜', '食物賣', '字幕', '學生飛', 5]] }
  });

  /* ═════ 第 42 站 清談節目 ═════ */
  S(42, {
    st: { n: '清談節目', can: '搭車聽英文節目，聽得明佢哋傾緊乜、邊度好笑。', st: [46], art: 's42',
      more: ['英國音同美國音有乜唔同', '佢哋點樣邊講邊諗', '每日十分鐘，自己點樣練落去'] },
    tr: { n: '英美兩個名', idea: '英國同美國，好多嘢叫法唔同：flat 同 apartment、lift 同 elevator。見到唔識嘅叫法，睇佢用嚟做乜，再諗返你識嗰個。',
      ex: ['We live on the fifth floor, so I take the *elevator*.', '住五樓要搭嘅嘢：升降機。英國叫 lift，美國叫 elevator。', 'on the fifth floor'],
      l: [
        { n: '屋企同街上', s: [
          ['Walk on the *sidewalk*, not on the road.', '行喺行人路，唔好行馬路。', ['行人路', '馬路中間', '公園'], 'not on the road', '美國叫 sidewalk，英國叫 pavement。'],
          ['My *apartment* has two bedrooms and a tiny kitchen.', '我個單位有兩間房同一個細廚房。', ['住宅單位', '公司部門', '約會'], 'two bedrooms|kitchen', '美國叫 apartment，英國叫 flat。'],
          ['Put the empty box in the *trash*.', '將個吉盒掉入垃圾桶。', ['垃圾桶', '雪櫃', '火車'], 'empty box', '美國叫 trash，英國叫 rubbish。'],
          ["It's dark in here. Have you got a *torch*?", '呢度好黑，你有冇電筒？', ['電筒', '毛巾', '地圖'], 'dark', '英國叫 torch，美國叫 flashlight。'],
          ["We need *gas*. The car won't start.", '我哋要入油，架車開唔著。', ['汽油', '煮食爐', '冷氣'], 'The car', '美國叫 gas，英國叫 petrol。'],
          ['Where are the *restrooms*? I need to wash my hands.', '洗手間喺邊？我要洗手。', ['洗手間', '休息室', '餐廳'], 'wash my hands', '美國叫 restroom，英國叫 toilet。']] },
        { n: '食、著、放假', s: [
          ['He ate a whole packet of *crisps* before dinner.', '佢食飯前食咗成包薯片。', ['薯片', '牙籤', '湯'], 'packet|ate', '英國叫 crisps，美國叫 chips。'],
          ['Would you like a *cookie* with your tea?', '飲茶想唔想食塊曲奇？', ['曲奇餅', '廚師', '枕頭'], 'with your tea', '美國叫 cookie，英國叫 biscuit。'],
          ["It's cold. Put on your *jumper*.", '好凍，著返件冷衫。', ['冷衫', '跳繩', '拖鞋'], 'cold|Put on', '英國叫 jumper，美國叫 sweater。'],
          ['The baby needs a new *diaper*.', 'BB 要換片。', ['尿片', '日記', '名'], 'baby', '美國叫 diaper，英國叫 nappy。'],
          ["We're going to Spain for our summer *vacation*.", '我哋暑假去西班牙。', ['假期', '疫苗', '工作'], 'summer|Spain', '美國叫 vacation，英國叫 holiday。'],
          ['In the *fall*, the leaves turn red.', '秋天啲葉會變紅。', ['秋天', '跌倒', '瀑布'], 'leaves turn red', '美國叫 fall，英國叫 autumn。']] }] },
    tx: [
      { k: 'pod', t: '兩種英文', from: 'TWO KETTLES', head: 'Ep. 31: Words We Fight About', who: ['Nell', 'Hank'], pic: 'cup cup', vo: 'bm', b: `
A>- Hello, and welcome back to Two Kettles.|S I|V 'm|C Nell,|A in London.=大家好，歡迎返嚟 Two Kettles，我係倫敦嘅 Nell。
B>- And|S I|V 'm|C Hank,|A in Chicago.|- Today:|S the words we fight about.=我係芝加哥嘅 Hank。今日講：我哋會嗌交嗰啲字。
A>M Last week|S I|V told|O Hank|N my flat was cold.|S He|V thought|N my car had a problem.=上星期我同 Hank 講我個 flat 好凍，佢以為我架車壞咗。
B>M Well,|S a flat|V is|C a tyre with no air!|- Then|S you|V said|N you'd put on a *jumper*.=咁 flat 係冇氣嘅車軚吖嘛！跟住你仲話要著件 jumper。
A>- Yes.|C A warm one,|M with buttons.=係呀，暖笠笠，有鈕嗰隻。
B>M To me,|S a jumper|V is|C a dress.|S I|V was|C so *confused*.=對我嚟講 jumper 係條裙。我真係好混亂。
A>- So|S here's|O our rule.|M If you don't know a word,|V just ask:|O "What do you use it for?"=所以我哋有條規矩。唔識個字，就問：「用嚟做乜㗎？」
B>S It|V works|A in any kind of English,|M *even hers*.=乜嘢英文都用得，連佢嗰隻都得。`,
        w: [['jumper', 42, ['冷衫', '跳樓機', '運動員'], 'my flat was cold|A warm one', '好凍，著件暖嘅、有鈕嘅：英國人叫冷衫做 jumper。'], ['confused', 26, ['混亂', '開心', '好凍'], 'a jumper is a dress', '同一個字，兩個意思：搞到佢好混亂。'], ['even hers', 12, ['笑佢啲英文怪', '佢最叻', '佢唔識英文'], 'any kind of English', '「連佢嗰隻都得」：佢哋講笑，笑對方啲英文。']],
        q: [['呢集講乜？', '英美用字唔同', '點樣保暖', '點樣整車', 1], ['Nell 話 flat 係乜？', '佢住嘅屋', '爆咗嘅車軚', '一條裙', 2], ['唔識個字，佢哋叫你點問？', '用嚟做乜', '點樣串', '邊國嘅字', 6]] },
      { k: 'pod', t: '星期日瞓唔著', from: 'SLOW MORNING', head: 'Ep. 8: Why Sunday Nights Are Hard', who: ['Nell', 'Dr Abe'], pic: 'moon clock', vo: 'bn', b: `
A>- So,|- Dr Abe,|V why can't|S I|V sleep|M on Sunday nights?=咁，Abe 醫生，點解我星期日晚成日瞓唔著？
B>- Ha.|S You|V 're not|C alone.|- I mean,|S half my patients|V say|O the same thing.=哈，唔止你。我嘅意思係，我一半病人都係咁講。
A>V Is|S it|M because we're worried about Monday?=係咪因為擔心星期一？
B>M Partly.|- But mostly|S it|V 's|M because you slept till noon on Sunday.=有少少關係。但主要係因為你星期日瞓到中午。
B>S Your body clock|V is *sort of* sitting|A in another country.=你個生理時鐘，可以話坐咗喺另一個國家。
A>- So,|- no more *lie-ins*?=咁以後唔可以瞓晏覺喇？
B>M Well,|S an hour|V is|C fine.|S Three|V is|C like flying to Tokyo and back.=一個鐘冇問題。三個鐘就好似飛去東京再飛返嚟。
A>- Oh dear.|- What about|S a nap?=哎呀。咁瞓午覺呢？
B>O Twenty minutes,|M *tops*.|M Before three o'clock.=最多二十分鐘，三點之前。
A>S My cat|V does|O sixteen hours.=我隻貓瞓十六個鐘。
B>S Your cat|V doesn't have|O a boss.=你隻貓冇老細。`,
        w: [['sort of', 10, ['可以話', '一種', '分類'], 'in another country', '唔係真係坐喺外國：sort of 係「可以咁講」。'], ['lie-ins', 33, ['瞓晏覺', '講大話', '坐低'], 'slept till noon', 'lie 係瞓低，in 係留喺度：朝早唔起身。'], ['tops', 15, ['最多', '件衫', '山頂'], "Twenty minutes|Before three o'clock", '醫生俾個上限：最多二十分鐘。']],
        q: [['點解星期日晚瞓唔著？', '星期日瞓得太晏', '飲咖啡', '隻貓太嘈', 3], ['午覺最多瞓幾耐？', '二十分鐘', '一個鐘', '三個鐘', 8], ['「飛去東京」係講緊乜？', '瞓太耐好似有時差', '佢要去旅行', '佢住喺東京', 6]] },
      { k: 'pod', t: '沙灘電話', from: 'TWO KETTLES', head: 'Ep. 12: The Phone on the Beach', who: ['Hank'], pic: 'phone sun', vo: 'm', b: `
A>- OK, so,|S this|V happened|M to my neighbour,|- and I swear it's true.=好，呢件事發生喺我鄰居身上，我發誓係真。
A>S She|V loses|O her phone|A on the beach,|- right?|- So|S she|V calls|O it.=佢喺沙灘唔見咗電話，係咪？咁佢就打去自己電話度。
A>- And|S this tiny voice|V answers.|- "Hello?"|M Like,|C four years old.=有把細細聲接聽：「喂？」好似四歲咁。
A>- So|S she|V *goes*,|N "Hi, sweetie. Can I talk to your mum?"=佢就話：「乖乖，我可唔可以同你媽咪講？」
A>- And|S the kid|V says,|N "She's swimming."=個細路話：「佢游緊水。」
A>- "OK. What about your dad?"|- "He's under the sand."=「咁爸爸呢？」「佢喺啲沙下面。」
A>M Now|S she|V 's *panicking*.|S She|V starts running|A up and down the beach.=佢開始慌，喺沙灘跑嚟跑去。
A>- And then|S she|V sees|O a little girl,|M on the phone,|M sitting on her dad.=跟住佢見到一個小妹妹，聽緊電話，坐喺爸爸身上。
A>S He|V 's buried|M up to his neck|- and|C *fast asleep*.=佢俾沙埋到上頸，瞓得好熟。`,
        w: [['goes', 8, ['話、講', '行去', '走咗'], 'Can I talk to your mum', '後面跟住一句說話：講故仔嗰陣，goes 即係 says。'], ['panicking', 26, ['好慌', '好開心', '食緊野餐'], "He's under the sand|running", '聽到個爸爸喺沙下面，梗係好慌。'], ['fast asleep', 17, ['瞓得好熟', '瞓得好快', '冇瞓'], 'buried up to his neck', 'fast 喺呢度唔係快：係「實」，瞓得好實。']],
        q: [['鄰居唔見咗乜？', '電話', '個女', '銀包', 1], ['佢點解好慌？', '以為細路爸爸出咗事', '電話冇電', '落大雨', 5], ['爸爸其實點？', '俾沙埋住，瞓著咗', '游緊水', '返咗屋企', 8]] },
      { k: 'mail', t: '點樣練聽力', from: 'Two Kettles', sub: 'Five ways to listen better', b: `
- Hi friends,=各位朋友：
S Many of you|V write to say|N we speak too fast.|- Sorry!=好多人寫嚟話我哋講得太快。唔好意思！
- Here's|O what works for our listeners.=以下係我哋啲聽眾覺得有用嘅方法。

- One.|V Listen|M once|M for the story.|V Don't *stop and start*.=一，先聽一次故事，唔好停停開開。
- Two.|V Listen|M again|M with the words in front of you.|S This|V is|A where the magic happens.=二，對住啲字再聽一次。奇妙嘅事就喺呢度發生。
- Three.|V Pick|O one sentence|- and|V *say it along with* us.=三，揀一句，跟住我哋一齊講。
- Four.|V Slow|O us|C down|M if you like.|S We|V won't be *offended*.=四，鍾意嘅話放慢我哋。我哋唔會嬲。
- Five.|S Ten minutes every day|V beats|O an hour on Sunday.=五，每日十分鐘，好過星期日一個鐘。

- And|M if you only catch half,|S that|V 's|C half more than last year!=如果你淨係聽到一半，已經比舊年多咗一半！
- Nell and Hank=Nell 同 Hank`,
        w: [['stop and start', 7, ['停停開開', '重新開始', '停止'], 'Listen once', '叫你一次過聽晒：唔好聽吓停吓。'], ['say it along with', 25, ['跟住一齊講', '沿路行', '抄低'], 'Pick one sentence', 'along 係「一路跟住」：同佢哋一齊講。'], ['offended', 15, ['嬲', '開心', '講得慢'], "Slow us down|We won't", '你放慢佢哋，佢哋唔介意：即係唔會嬲。']],
        q: [['封信講乜？', '點樣練聽力', '新節目時間', '點樣錄音', 2], ['第二次聽要點做？', '對住啲字聽', '閉埋眼聽', '唔使再聽', 4], ['邊樣最有用？', '每日十分鐘', '星期日一個鐘', '一次聽晒', 7]] },
      { k: 'pod', t: '行晒成個英國', from: 'TWO KETTLES', head: 'Ep. 40: Sixty-One Days', who: ['Nell', 'Ida'], pic: 'shoe rain', vo: 'bg', b: `
A>S My guest today|V walked|M from the top of Britain|M to the bottom.|- Ida, why?=今日嘅嘉賓由英國最北行到最南。Ida，點解？
B>- Honestly?|S I|V lost|O a bet|M with my sister.=老實講？我同家姐打賭輸咗。
A>- You're kidding!|- How long|V did|S it|V take?=你講笑啩！用咗幾耐？
B>M Sixty-one days.|- And|O four pairs of boots.=六十一日，仲有四對靴。
A>- And|S what|V was|C the *toughest* bit?=邊段最辛苦？
B>- Not the hills.|S It|V was|C the second week.|S It|V rained|M *non-stop*,|- and|S I|V cried|A in a bus shelter.=唔係啲山，係第二個星期。落足成個星期雨，我喺巴士亭喊。
A>S What|V kept|O you|C going?=乜嘢令你撐落去？
B>S An old man|V gave|I me|O a boiled egg.|S He|V didn't say|O a word.|V Just *handed it over*|- and|V got|A on his bus.=有個阿伯俾咗隻烚蛋我。佢一句嘢都冇講，遞咗俾我就上咗巴士。
A>S That|V 's|C lovely.|- So,|V would|S you|V do|O it|M again?=好窩心。咁你會唔會再行？
B>- Not for a million pounds.|- But|S I|V 'd love to find|O that man.=俾一百萬鎊都唔行。但我好想搵返嗰個人。`,
        w: [['toughest', 26, ['最辛苦', '最靚', '最短'], 'I cried', '佢喺嗰個星期喊：即係最辛苦。'], ['non-stop', 33, ['冇停過', '唔停站', '一陣間'], 'It rained', 'non 係冇，stop 係停：落雨落到冇停過。'], ['handed it over', 35, ['遞咗俾我', '舉高手', '收返佢'], 'gave me a boiled egg', 'hand 係隻手，變做動作：用手遞俾人。']],
        q: [['佢點解要行？', '打賭輸咗', '想減肥', '做慈善', 1], ['邊段最辛苦？', '第二個星期', '啲山', '最後一日', 5], ['佢最想做乜？', '搵返個阿伯', '再行一次', '攞一百萬鎊', 9]] }
    ],
    wd: [
      { n: '美國咁叫', w: ['apartment|O|住宅單位（英 flat）|They bought an apartment.|佢哋買咗個單位。', 'elevator|A|升降機（英 lift）|We met in the elevator.|我哋喺升降機撞到。', 'sidewalk|A|行人路（英 pavement）|Do not park on the sidewalk.|唔好泊喺行人路。', 'trash|O|垃圾（英 rubbish）|Take out the trash, please.|唔該倒垃圾。', 'vacation|O|假期（英 holiday）|I need a long vacation.|我要放個長假。', 'cookie|O|曲奇餅（英 biscuit）|Who ate the last cookie?|邊個食咗最後嗰塊曲奇？', 'sweater|O|冷衫（英 jumper）|She made me a sweater.|佢織咗件冷衫俾我。', 'fall|M|秋天（英 autumn）|We got married in the fall.|我哋喺秋天結婚。'] },
      { n: '做節目', w: ['podcast|O|聲音節目|I listen to a podcast every day.|我每日聽一個聲音節目。', 'listener|S|聽眾|A listener sent us a cake.|有個聽眾寄咗個蛋糕俾我哋。', 'host|S|主持|The host asked good questions.|個主持問得好。', 'guest|S|嘉賓；客人|Our guest today is a chef.|今日嘅嘉賓係個廚師。', 'topic|O|話題|Let us change the topic.|我哋轉個話題。', 'subscribe|V|訂閱|Please subscribe to our show.|請訂閱我哋節目。', 'headphones|O|耳筒|I lost my headphones.|我唔見咗副耳筒。', 'recording|O|錄音|The recording is not very clear.|個錄音唔係好清楚。'] },
      { n: '邊講邊諗', w: ['I mean|-|我嘅意思係|I mean, it is not bad.|我嘅意思係，唔算差。', 'you know|-|你知啦|It is, you know, a bit old.|佢係，你知啦，有啲舊。', 'sort of|M|有啲似；可以話|I sort of like it.|可以話有啲鍾意。', 'basically|M|簡單講|Basically, we lost.|簡單講，我哋輸咗。', 'honestly|M|老實講|Honestly, I do not care.|老實講，我無所謂。', 'to be fair|-|講句公道說話|To be fair, he tried hard.|講句公道話，佢好努力試過。', 'in that case|-|咁嘅話|In that case, let us go now.|咁嘅話，而家走啦。', 'the thing is|-|問題係|The thing is, I cannot swim.|問題係，我唔識游水。'] },
      { n: '講故仔', w: ['guess what|-|你估吓|Guess what? I got the job!|你估吓？我請到喇！', 'swear|V|發誓|I swear I saw a bear.|我發誓我見到隻熊。', 'bet|V|打賭；肯定|I bet he is late again.|我肯定佢又遲到。', 'weird|C|古怪|I had a weird dream.|我發咗個古怪嘅夢。', 'hilarious|C|笑死人|His story was hilarious.|佢個故仔笑死人。', 'terrifying|C|恐怖|The flight was terrifying.|程飛機好恐怖。', 'out of nowhere|M|突然彈出嚟|A dog ran out of nowhere.|有隻狗突然彈出嚟。', 'happily|M|開心咁|They lived happily together.|佢哋開開心心住埋一齊。'] }
    ],
    ea: { t: '英國音、美國音', tip: ['一字兩把口', '英國人讀 water，個 t 好清楚。美國人讀到好似 d。兩個都啱，聽慣就得。'], lb: ['美國', '英國'], uk: 1, s: [
      ['Can I|have|some water?', ['Can I have some butter?', 'Can I have some more?'], '可唔可以俾啲水我？', 'WAW·tuh:S+WAH·der:O=water'],
      ['I|can\'t|find|my glasses.', ['I can find my glasses.', "I can't find my classes."], '我搵唔到副眼鏡。', "KAHNT:S+KANT:O=can't"],
      ["What's|your schedule|today?", ["What's your special today?", "What's the school today?"], '你今日有咩安排？', 'SHED·yool:S+SKEJ·ool:O=schedule'],
      ["She's|having|a bath.", ["She's having a baby.", "She's halfway back."], '佢沖緊涼。', 'BAHTH:S+BATH:O=bath'],
      ["I'd|like|a tomato sandwich.", ["I'd like a potato sandwich.", 'I like tomato sandwiches.'], '我想要份番茄三文治。', 'tuh·MAH·toe:S+tuh·MAY·doe:O=tomato'],
      ['Is|this|your car?', ['Is this your card?', 'Is that your cat?'], '呢架係咪你架車？', 'KAH:S+KARR:O=car'],
      ["It's|not|very hot.", ["It's not very hard.", "It's very hot."], '唔係好熱。', 'HOT:S+HAHT:O=hot'],
      ["It's|better|with butter.", ["It's bitter with butter.", "It's better with water."], '加牛油好食啲。', 'BET·uh:S+BED·er:O=better']] },
    he: { t: '幾點食晚飯', pic: 'mic plate', who: ['Nell', 'Hank'], fa: ['f2', 'boss'], vo: 'bm', b: `
A>Right, Hank, settle something for me. What time is dinner?=好，Hank，幫我評評理。幾點食晚飯？
B>Six o'clock. Five thirty if I'm hungry.=六點。肚餓就五點半。
A>Five thirty! That's still the afternoon!=五點半！嗰陣仲係下晝喎！
B>What time do you eat, then? Midnight?=咁你幾點食？半夜？

A>Eight, like a normal person. Half past, if there's football on.=八點，正常人嚟㗎。有波睇就八點半。
B>But then you go to bed on a full stomach.=咁你咪飽住個肚瞓覺。
A>No, I stay up too late and eat toast.=唔係，我會捱夜，再食多士。
B>So you have two dinners. That explains a lot.=即係你食兩餐晚飯。怪唔得之。

A>We asked our listeners, actually. The average was ten to seven.=其實我哋問過啲聽眾，平均係六點五十分。
B>Ten to seven! So I'm closer.=六點五十！咁我接近啲。
A>By twenty minutes. That's nothing.=差二十分鐘咋，唔算數。
B>I'll take it. Toast for everyone!=我照收。請大家食多士！`,
      q: [['佢哋拗緊乜？', '幾點食晚飯', '邊隊波贏', '食乜好', 0], ['Hank 通常幾點食？', '六點', '八點', '半夜', 1], ['Nell 捱夜嗰陣食乜？', '多士', '雞', '雪糕', 6], ['聽眾平均幾點食？', '6:50', '7:10', '10:07', 8]],
      nx: ['A>So, same time next week?=咁，下星期同一時間？', ['You bet. After dinner.=一定，食完飯先。', "It's a quarter past.=過咗一刻鐘。", "I've never been there.=我未去過嗰度。"]] },
    me: { t: '下集預告', k: 'pod', from: 'TWO KETTLES', head: 'Next week', who: ['Nell'], vo: 'b', b: `
That's all we've got time for. Thanks for listening.=時間夠喇，多謝收聽。
Next week, I'll be talking to a man who tastes tea for a living.=下星期我會訪問一個以試茶為生嘅男人。
He drinks two hundred cups a day. Yes, really.=佢一日飲二百杯。係，真㗎。
We're moving, too. New episodes will come out on Wednesdays, not Fridays.=我哋改咗時間，新一集改為星期三出，唔再係星期五。
If you've got a question for him, send us a voice message by Sunday.=如果有問題想問佢，星期日之前傳個語音口訊俾我哋。
The best one wins a very large teapot.=最好嗰條問題，會贏到一個好大嘅茶壺。`,
      f: [['下集嘉賓', '試茶嘅人', '種茶嘅人', '整茶壺嘅人', 1], ['邊日出新一集', '星期三', '星期五', '星期日', 3], ['點樣問問題', '傳語音口訊', '寫信', '打電話', 4], ['有乜獎', '大茶壺', '二百杯茶', '一張飛', 5]] }
  });
})(window.ENG_ROUTE);
