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
    st: { n: '電話', can: '聽英文電話、留言不用怕，記得住誰打電話來、想你做什麼。', st: [41], art: 's37',
      more: ["I'm、we'll、I'd 聽起來是怎樣", '留言裏的時間和電話號碼', '電話裏怎樣客氣地求人'] },
    tr: { n: '黏着讀', idea: '說得快，兩個字會黏在一起：going to 變 gonna，want to 變 wanna，let me 變 lemme。字幕、短訊都會這樣寫。讀出聲音，就認得原本的兩個字。',
      ex: ["I'm *gonna* call you tonight.", 'gonna 讀出來，就是 going to：今晚會打電話給你。', 'call you tonight'],
      l: [
        { n: '兩個變一個', s: [
          ["I'm *gonna* be late, so start without me.", '我會遲到，你們先開始。', ['快要', '已經', '不會'], 'be late', 'going to 說得快就是 gonna：快要。'],
          ['Do you *wanna* come for dinner on Sunday?', '你想星期日來吃飯嗎？', ['想', '要付錢', '記得'], 'come for dinner', 'want to 說得快就是 wanna：想。'],
          ["I've *gotta* go. My bus is here.", '我要走了，巴士到了。', ['一定要', '不用', '喜歡'], 'My bus is here', 'got to 說得快就是 gotta：一定要。'],
          ['*Lemme* check the calendar first.', '讓我先看看日曆。', ['等我', '檸檬', '叫他'], 'check the calendar', 'let me 說得快就是 lemme：讓我。'],
          ["*Gimme* a minute. I can't find my glasses.", '給我一分鐘，我找不到眼鏡。', ['給我', '送走', '玩遊戲'], 'a minute', 'give me 說得快就是 gimme：給我。'],
          ['I *dunno* where he is. Ask his sister.', '我不知道他在哪裏，問他姐姐吧。', ['不知道', '很清楚', '不想說'], 'Ask his sister', "don't know 說得快就是 dunno：不知道。"]] },
        { n: '還有這些', s: [
          ["It's *kinda* cold in here. Can you close the window?", '這裏有些冷，可以關窗嗎？', ['有些', '一點也不', '好仁慈'], 'close the window', 'kind of 說得快就是 kinda：有些。和「仁慈」沒有關係。'],
          ["We're *outta* milk. Can you buy some?", '牛奶喝光了，可以買一些嗎？', ['用光了', '買了', '在外面'], 'buy some', 'out of 說得快就是 outta：用完。'],
          ["*C'mon*, we'll miss the film!", '快點吧，快要錯過電影了！', ['快點吧', '進來坐', '回家'], 'miss the film', "come on 說得快就是 c'mon：快點吧。"],
          ["I stayed home *'cause* I was sick.", '我留在家，因為我病了。', ['因為', '所以', '雖然'], 'I was sick', 'because 說得快，前面的 be 不見了。'],
          ['*Whatcha* doing tonight? I have a spare ticket.', '你今晚做什麼？我多了一張票。', ['你……什麼', '你在哪裏', '看着他'], 'doing tonight', 'what are you 說得快就是 whatcha。'],
          ['There were *lotsa* people at the beach.', '沙灘很多人。', ['很多', '沒什麼', '一個'], 'people at the beach', 'lots of 說得快就是 lotsa：很多。']] }] },
    tx: [
      { k: 'vm', t: '診所留言', from: 'Hillside Clinic', tm: '0:38', vo: 'f', b: `
- Hello,|S this|V is|C Grace|A from Hillside Clinic.=你好，我是 Hillside 診所的 Grace。
S I|V 'm calling|M about your appointment on Thursday.=我打電話來是說你星期四的預約。
S Dr Moss|V has been *called away*,|- so|S we|V need to move|O it.=Moss 醫生有急事要走開，所以我們要改期。

S We|V 've got|O a space|M on Friday at 10:15,|M or on Monday at half past four.=我們星期五 10:15 有位，或者星期一四點半。
V Could|S you|V ring|O us|M back|M by five today|- and|V *let us know*?=可以今天五點前回覆電話，告訴我們嗎？

S The number|V is|C 555 0163.=電話是 555 0163。
M If *there's no answer*,|V just leave|O your name|- and|O the day you want.=如果沒有人接聽，留下名字和想要的日子就可以。
- Thanks.|- Bye!=謝謝，再見！`,
        w: [['called away', 25, ['有急事離開了', '打了電話', '正在放假'], 'need to move it', 'away 是離開：被人叫走了，所以要改期。'], ['let us know', 7, ['告訴我們', '認識我們', '不要說'], 'ring us back', '整組看：let 讓、us 我們、know 知道，即是告訴我們。'], ["there's no answer", 19, ['沒有人接聽電話', '沒有答案', '答錯了'], 'The number is|leave your name', '說的是電話，answer 就是接聽，不是答案。']],
        q: [['她打電話來做什麼？', '改預約日子', '問你病成怎樣', '追你付錢', 2], ['可以改去什麼時候？', '星期五早上或者星期一下午', '星期四下午', '今天五點', 3], ['打去沒有人接聽怎麼辦？', '留下名字和日子', '再打另一個電話', '自己上去診所', 6]] },
      { k: 'talk', t: '打電話訂座', av: 'staff', pic: 'phone plate', vo: 'gm', b: `
A>- Good evening,|- Blue Door Kitchen.|V How can|S I|V help?=晚安，Blue Door 餐廳，有什麼可以幫你？
B>- Hi.|S I|V 'd like to *book a table*|M for Saturday night.=你好，我想訂星期六晚的座位。
A>- Sure.|M For how many?=好啊，多少位？
B>M For six,|M at about seven thirty.=六位，大概七點半。
A>V *Bear with me*|M a second.|S Seven thirty|V is|C full,|- but|S I|V 've got|O a table|M at eight.=等我一會兒。七點半滿了，但八點有座位。
B>S Eight|V is|C fine.|V Can|S we|V bring|O our own cake?|S It|V 's|C my mum's birthday.=八點可以。可以自己帶蛋糕嗎？我媽媽生日。
A>- Of course.|S There|V 's|O a small charge|M for *cutting it*:|O two dollars a person.=當然可以。切蛋糕要收一點點錢：每位兩元。
B>- No problem.|S The name|V is|C Yeung.=沒問題。名字是 Yeung。
A>- Lovely.|- So|S that|V 's|C six people, Saturday, eight o'clock.|V See|O you|M then!=好。即是六位，星期六，八點。到時見！`,
        w: [['book a table', 8, ['訂座', '買一本書', '看餐牌'], 'Saturday night|For how many', 'book 做動詞是「預訂」。'], ['Bear with me', 17, ['等我一會兒', '小心那隻熊', '跟我一起去'], 'a second', '和熊沒有關：bear 是「忍耐」，請你等一等。'], ['cutting it', 9, ['切蛋糕', '剪票', '取消訂座'], 'our own cake', 'it 指上一句的蛋糕。']],
        q: [['他打去做什麼？', '訂座吃飯', '訂蛋糕', '取消訂座', 1], ['最後訂了幾點？', '八點', '七點半', '六點', 4], ['為什麼要多付一點錢？', '切餅要收費', '人太多', '星期六貴一點', 6]] },
      { k: 'vm', t: '按一、按二', from: 'CityPower', tm: '1:05', vo: 'f', b: `
- Thank you|M for calling CityPower.=多謝致電 CityPower。
S This call|V may be recorded|M for training.=通話可能會錄音，用來培訓員工。

M To pay a bill,|V press|O one.=付電費，請按一。
M To report a power cut,|V press|O two.=報告停電，請按二。
M If you're moving home,|V press|O three.=如果你搬家，請按三。
M For anything else,|V *stay on the line*.=其他事，請不要掛線。

S All our staff|V are|C busy|M *at the moment*.=我們所有職員現在都很忙。
S You|V are|C number four|A in the *queue*.=你排第四。
M If you'd like us to call you back,|V press|O the star key|- and|V hang up.=如果想我們回電給你，請按星號鍵再掛線。
S You|V won't lose|O your place.=你不會失去位置。`,
        w: [['stay on the line', 17, ['不要掛線', '站在線上', '走直線'], 'press|hang up', 'line 是電話線：留在線上，即是不要掛線。'], ['at the moment', 7, ['現在', '很久以前', '永遠'], 'are busy', '三個小字一組：這一刻，即是現在。'], ['queue', 3, ['隊伍', '皇后', '廚房'], 'number four|your place', '你是第四、還有「位置」：即是正在排隊。']],
        q: [['停電要按什麼？', '二', '一', '星號鍵', 3], ['為什麼要等？', '職員全在忙', '沒電', '錄着音', 6], ['不想等怎麼辦？', '按星號鍵，等對方回電', '按三', '掛線再打過', 8]] },
      { k: 'sms', t: '漏接電話', who: 'Sis', b: `
A>S I|V missed|O your call.|S I|V was|A on the train.=漏接了你的電話，我在火車上。
A>- What's up?=什麼事？
B>- Nothing bad!|S Mum|V 's|C fine.=不是壞事！媽媽沒事。
B>S She|V 's gonna try|O that new dentist|M tomorrow.=她明天會去試試那個新牙醫。
B>V *Wanna* come|M with us?=想不想跟我們一起去？
A>S I|V 'd love to,|- but|S I|V 've gotta work|M till six.=我很想去，但我要上班到六點。
A>V *Lemme* know|N how it goes.=告訴我怎樣。
B>- Will do.|- By the way,|S she|V says|N you never call.=好。順便說，她說你從來不打電話給她。
A>- Ha!|V Tell|O her|N I'll ring tonight.=哈！跟她說我今晚打。
B>S She|V 's|C asleep|M by nine.|V *Don't leave it too late*.=她九點前就睡，不要太晚打。`,
        w: [['Wanna', 37, ['想不想', '不想', '明天'], 'come with us', 'want to 說得快：想不想來。'], ['Lemme', 37, ['等我', '檸檬', '你們'], 'know how it goes', 'let me 說得快：讓我知道，即是告訴我。'], ["Don't leave it too late", 17, ['不要太晚打', '不要太晚走', '不要留下它'], 'asleep by nine', '她九點就睡：想你早點打。']],
        q: [['明天有什麼事？', '媽媽看牙醫', '媽媽生日', '搬家', 3], ['他為什麼不能去？', '要上班', '正在坐火車', '怕牙醫', 5], ['今晚幾點前打才好？', '九點', '十點', '十二點', 9]] },
      { k: 'talk', t: '遺漏在的士上', av: 'staff', pic: 'glasses car', vo: 'mg', b: `
A>- City Taxis,|- lost and found.|S This|V is|C Dan.=City 的士失物組，我是 Dan。
B>- Hi.|S I|V think|N I left my glasses in one of your cars.=你好，我好像把眼鏡遺漏在你們的車上。
A>- Oh dear.|V When was|S this?=哎呀，什麼時候的事？
B>M Last night,|M at about eleven.|S I|V got in|A at the harbour|- and|V got out|A on Mill Road.=昨晚十一點左右。我在碼頭上車，在 Mill Road 下車。
A>V Do|S you|V have|O the receipt?=你有收據嗎？
B>- Yes.|S It|V says|N car 3018.=有，上面寫着 3018 號車。
A>V *Hang on*.|V Let|O me|V have a look.|V Are|S they|C black, in a red case?=等等，我看看。是不是黑色，有一個紅色盒子？
B>S That|V 's|C them!|- *What a relief*.=就是它！鬆一口氣。
A>S You|V can *pick them up*|M from nine to five.|V Bring|O some ID.=你上午九點到下午五點可以來拿，帶上身份證明。
B>- Great.|S I|V 'll come by|M at lunchtime.=好，我吃午飯的時候過來。`,
        w: [['Hang on', 17, ['等等', '把它掛起', '掛線'], 'Let me have a look', '他要先找一下，叫你等一等。'], ['What a relief', 39, ['鬆一口氣', '很生氣', '很貴'], "That's them", '找回東西，當然鬆一口氣。'], ['pick them up', 25, ['來拿', '擇一副', '打電話'], 'from nine to five|come by', '來到、拿起、帶走：即是來拿。']],
        q: [['她漏了什麼？', '眼鏡', '錢包', '電話', 1], ['她什麼時候去拿？', '吃午飯的時候', '昨晚十一點', '早上九點', 9], ['要帶什麼去？', '身份證明', '紅色盒', '的士錢', 8]] }
    ],
    wd: [
      { n: '打電話', w: ['dial|V|撥（號碼）|Dial 999 for the police.|撥 999 找警察。', 'ring|V|打電話；響|Can you ring me tonight?|你今晚可以打電話給我嗎？', 'hang up|V|掛線|Do not hang up yet.|先不要掛線。', 'hang on|V|等一等|Hang on, I need a pen.|等等，我要一支筆。', 'put through|V|幫你接線|I will put you through to the manager.|我幫你轉接給經理。', 'get through|V|打得通|I called twice but could not get through.|我打了兩次都打不通。', 'voicemail|O|留言信箱|She left a voicemail this morning.|她今早留了口訊。', 'extension|O|內線|Ask for extension 24.|說要找內線 24。'] },
      { n: '約時間', w: ['appointment|O|預約|I have an appointment at ten.|我十點有一個預約。', 'cancel|V|取消|We had to cancel the trip.|我們要取消旅行。', 'postpone|V|延期|They postponed the match.|他們把球賽延期。', 'reschedule|V|改期|Can we reschedule for Monday?|可以改去星期一嗎？', 'dentist|S|牙醫|The dentist was very gentle.|那個牙醫很溫柔。', 'slot|O|時段|There is one slot left on Friday.|星期五還有一個時段。', 'in person|M|親身|You must collect it in person.|你要親身來拿。', 'straight away|M|立刻|Call me straight away.|立刻打電話給我。'] },
      { n: '聽得見', w: ['spell|V|拼字|How do you spell your name?|你的名字怎樣拼寫？', 'whisper|V|小聲說|Why are you whispering?|你為什麼小聲說話？', 'shout|V|大聲叫|Please do not shout.|請不要大聲叫。', 'clearly|M|清楚地|Please speak clearly.|請說清楚一點。', 'quiet|C|靜|The library is very quiet.|圖書館很安靜。', 'noisy|C|吵|This street is noisy at night.|這條街晚上很吵。', 'signal|O|訊號|There is no signal in the lift.|升降機裏沒有訊號。', 'catch|V|聽到；捉到|Sorry, I did not catch your name.|不好意思，我聽不清你的名字。'] },
      { n: '電話經常說', w: ['bother|V|打擾|Sorry to bother you.|不好意思打擾你。', 'on hold|C|等一等（不要掛線）|I was on hold for an hour.|我在電話等了整整一個小時。', 'in a hurry|C|趕時間|I am in a hurry this morning.|我今早趕時間。', 'by mistake|M|失手|I called you by mistake.|我打錯了給你。', 'get back to|V|遲一點回覆|I will get back to you tomorrow.|我明天回覆你。', 'missed call|O|漏接電話|I have two missed calls.|我有兩個漏接電話。', 'pardon|-|不好意思，再說一次|Pardon? It is noisy here.|什麼？這裏很吵。', 'urgently|M|緊急地|We urgently need a doctor.|我們急需要醫生。'] }
    ],
    ea: { t: '兩塊黏成一塊', tip: ['兩塊黏成一塊', "真人說話很少說 I am、it is。兩塊磁石會黏在一起：I'm、it's。詞尾很小聲，但告訴你是現在、將來還是以前。"], lb: ['慢慢讀', '平時讀'], s: [
      ["I'll|call|you|back.", ['I called you back.', 'I call you back.'], '我遲一點回覆你電話。', "I:S+will:V=I'll", 'I will call you back.'],
      ["He's|left|already.", ["He's late already.", "He'll leave already."], '他走了。', "He:S+has:V=He's", 'He has left already.'],
      ["We're|at home.", ['We were at home.', 'Where is home?'], '我們在家。', "We:S+are:V=We're", 'We are at home.'],
      ["I'd|like|a seat|by the window.", ['I like the seat by the window.', 'I like a seat by the door.'], '我想要窗口位。', "I:S+would:V=I'd", 'I would like a seat by the window.'],
      ["They've|sold|the car.", ["They'll sell the car.", "They're selling the car."], '他們賣了車。', "They:S+have:V=They've", 'They have sold the car.'],
      ["It's|raining|outside.", ['It rained outside.', 'Is it raining outside?'], '外面正在下雨。', "It:S+is:V=It's", 'It is raining outside.'],
      ["There's|no milk|left.", ["There's more milk left.", 'There was no milk left.'], '牛奶喝光了。', "There:S+is:V=There's", 'There is no milk left.'],
      ["You|won't|need|a coat.", ['You want a new coat.', "You'll need a coat."], '你不用穿外套。', "will:V+not:V=won't", 'You will not need a coat.']] },
    he: { t: '冷氣機壞了', pic: 'phone snow', who: ['Tina', '你'], fa: ['f1', 'you'], vo: 'fm', b: `
A>CoolAir Repairs, Tina speaking.=CoolAir 維修，我是 Tina。
B>Hi, Tina. My air conditioner's making a terrible noise.=你好 Tina，我的冷氣機發出很恐怖的聲音。
A>Oh no. Is it still blowing cold air?=哎呀，還有沒有冷風吹出來？
B>It was, until this morning. Now it's just warm.=今早之前有，現在只有暖風。

A>Right. I can send someone on Tuesday or Wednesday.=明白。我可以星期二或者星期三派人來。
B>Is there any chance you could come sooner? We've got a new baby.=有可能早點來嗎？我們家裏有一個新生嬰兒。
A>Let me see. Somebody's just cancelled. How about tomorrow, between two and four?=讓我看看。剛剛有人取消了。明天兩點至四點可以嗎？
B>That'd be perfect. Thank you so much.=那就最好了，非常感謝你。

A>It's fifty dollars for the visit, and you only pay for parts if we change them.=上門收五十元，有換零件才要另外付錢。
B>Fine. Do I need to do anything before he comes?=好。他來之前我需要做什麼嗎？
A>Just switch it off now, and don't turn it on again.=現在關掉它，不要再開。
B>OK. I'll open the windows!=好，我開窗吧！`,
      q: [['他打去做什麼？', '冷氣機壞了，找人修理', '想買一部新冷氣機', '投訴鄰居吵', 1], ['冷氣機現在怎樣？', '只有暖風', '更冷', '開不了', 3], ['哪天來修理？', '明天下午', '星期二', '星期三', 6], ['他來之前要做什麼？', '關了機器', '換零件', '付五十元', 10]],
      nx: ["A>One last thing. What's the best number to call you on?=最後一件事，打哪個電話找你最好？", ["It's 555 0127.=555 0127。", "At two o'clock.=兩點鐘。", 'Yes, I called this morning.=對，我今早打過。']] },
    me: { t: '替人聽留言', k: 'vm', from: 'Oak Street', tm: '0:31', vo: 'm', b: `
Hi, this is a message for Karen.=你好，這個口訊是留給 Karen 的。
It's Martin here, from Oak Street Printing.=我是 Oak Street 印刷的 Martin。
Your 500 cards are ready, but there's a small problem with the blue.=你那五百張卡片印好了，不過藍色有一點問題。
It came out a bit darker than you wanted.=印出來比你想要的深了一點點。
Could you come in and have a look before we close at six thirty?=你可以在我們六點半下班之前來看看嗎？
If you can't make it, give me a ring on 555 0118.=來不了就打 555 0118 給我。
Thanks, Karen. See you later.=非常感謝 Karen，一會兒見。`,
      f: [['誰打電話來', 'Martin，印刷店', 'Karen，印刷店', 'Martin，銀行', 1], ['有什麼問題', '藍色深了', '印少了', '寫錯字', 3], ['幾點前去', '6:30', '6:13', '5:30', 4], ['電話', '555 0118', '555 0180', '555 1108', 5]] }
  });

  /* ═════ 第 38 站 廣播 ═════ */
  S(38, {
    st: { n: '廣播', can: '機場、車站、商場廣播聽得懂，知道去哪裏、幾點、要做什麼。', st: [42], art: 's38',
      more: ['十三還是三十、十五還是五十', '改了閘口、月台怎樣聽得出', '電台天氣和路面消息'] },
    tr: { n: '接着怎樣做', idea: '廣播說完有什麼事，一定會告訴你怎樣做。不懂前面那個字，就聽後面那句：叫你走樓梯，即是升降機壞了。',
      ex: ['The lift is *out of service*. Please use the stairs.', '叫你走樓梯，即是升降機停用。', 'use the stairs'],
      l: [
        { n: '車站、機場', s: [
          ['Flight 71 has been *diverted*. Passengers will now land in Osaka.', '71 號航班改了航道，乘客會在大阪降落。', ['改了去別處', '提早起飛', '加了價'], 'now land in Osaka', '現在要在大阪下機：即是改了去別處。'],
          ['Your platform has been *altered*. Please go to platform 9.', '你的月台改了，請去九號月台。', ['改了', '洗乾淨了', '關了燈'], 'go to platform 9', '叫你去另一個月台：即是改了。'],
          ['There is *congestion* at the exit. Please wait behind the line.', '出口很擁擠，請在線後面等。', ['擁擠', '大減價', '食物'], 'wait behind the line', '叫你等，即是太多人。'],
          ['Your bags may be *inspected*. Please open them when asked.', '你的行李可能要檢查，叫到請打開。', ['檢查', '送人', '弄丟了'], 'open them', '叫你打開袋子：即是要檢查。'],
          ['The bridge is *impassable*. Drivers should use the tunnel.', '那座橋不能通過，司機應該走隧道。', ['不能通過', '很漂亮', '免費'], 'use the tunnel', '叫你走隧道：那座橋不能通過。'],
          ['The ferry is *fully booked*. Please wait for the next one.', '這班船滿了，請等下一班。', ['滿了', '很多書', '很快'], 'wait for the next one', '叫你等下一班：即是沒有位了。']] },
        { n: '商場、家', s: [
          ['Please *evacuate* the building. Use the nearest exit.', '請離開大廈，用最近的出口。', ['離開', '打掃', '參觀'], 'nearest exit', '叫你用出口：即是要離開。'],
          ['The water will be *cut off* at ten. Fill some bottles tonight.', '十點會停水，今晚先裝好幾瓶水。', ['停供應', '切開', '加熱'], 'Fill some bottles', '叫你儲水：即是快要停水。'],
          ['This milk has been *recalled*. Bring it back and we will return your money.', '這種牛奶要回收，拿回來會退款。', ['回收', '加糖', '再打電話'], 'Bring it back', '叫你拿回來：即是回收。'],
          ['A boy has been *separated from* his parents. Please bring him to the desk.', '有一個男孩和父母失散，請帶他去櫃枱。', ['和……失散', '和……好像', '被……罵'], 'bring him to the desk', '叫人帶他去櫃枱：即是找不到父母。'],
          ['The picnic is *called off*. Please stay at home.', '野餐取消，請留在家。', ['取消', '叫大家來', '開始'], 'stay at home', '叫你留在家：即是不舉行了。'],
          ['The floor is *slippery*. Walk slowly, please.', '地面很滑，請慢慢走。', ['很滑', '很漂亮', '很短'], 'Walk slowly', '叫你慢慢走：即是會滑倒。']] }] },
    tx: [
      { k: 'pa', t: '機場廣播', from: 'GATE 22', head: '417 SEOUL', pic: 'plane clock', vo: 'f', b: `
- Good afternoon, ladies and gentlemen.=各位午安。
S This|V is|C an announcement|M for passengers on flight 417 to Seoul.=以下是 417 號航班往首爾的廣播。

S Your flight|V has been *delayed*|M by about fifty minutes.=你們的航班延誤大約五十分鐘。
S The plane|V landed|M late,|- and|S it|V still needs to be cleaned.=飛機遲了到，還要清潔。
S We|V now expect to begin|O boarding|M at ten past four.=我們預計四點十分開始登機。

S The gate|V has also changed.|V Please go|A to gate 30, not gate 22.=閘口也改了。請去 30 號閘口，不是 22 號。
S Passengers with small children|V will be *invited* to board|M first.=有小孩的乘客可以先登機。
S We|V apologise|M for the wait|- and|V thank|O you|M for your *patience*.=要你們等，我們很抱歉，多謝你們的耐性。`,
        w: [['delayed', 38, ['延誤', '取消', '加快'], 'now expect|at ten past four', '說了新時間：即是遲了。'], ['invited', 10, ['請他們', '送禮物', '罰錢'], 'board first', '客氣說法：請他們先登機。'], ['patience', 14, ['耐性', '病人', '公園'], 'the wait', '詞尾換了：patient 有耐性，patience 就是耐性。']],
        q: [['飛機遲了多久？', '大約五十分鐘', '十五分鐘', '四個小時', 2], ['為什麼遲了？', '飛機遲到，還要清潔', '天氣差', '有人不見了', 3], ['要去幾號閘口？', '30', '22', '13', 5]] },
      { k: 'pa', t: '火車廣播', from: 'PLATFORM 2', head: '8:40 KINGSFORD', pic: 'train sign', vo: 'g', b: `
S The train now arriving at platform 2|V is|C the 8:40 to Kingsford.=現在到 2 號月台的，是 8:40 往 Kingsford 的火車。
V *Mind the gap*|M between the train and the platform.=小心列車與月台之間的空隙。

S This train|V will stop|A at Elm Park, Riverton and Kingsford|M only.=這班車只停 Elm Park、Riverton 和 Kingsford。
M For all other stations,|V please change|A at Riverton.=去其他站，請在 Riverton 轉車。
S Passengers for the airport|V should travel|A in the front four cars.=去機場的乘客請坐前面四卡。
S The *rear* two|V will be *taken off*|A at Elm Park.=後面兩卡會在 Elm Park 拆走。

V Please have|O your tickets|C ready.=請準備好車票。
M If you see anything strange,|V tell|O a member of staff.=看見可疑的東西，請告訴職員。`,
        w: [['Mind the gap', 8, ['小心空隙', '想清楚', '走去中間'], 'between the train and the platform', 'mind 在這裏是「小心」。'], ['rear', 15, ['後面', '前面', '免費'], 'front four cars', '上一句說前面四卡，這句就是相反的那邊：後面。'], ['taken off', 25, ['拆走', '脫衣服', '起飛'], 'at Elm Park|The rear two', 'off 是離開：那兩卡會離開這班車。']],
        q: [['這班車最後去到哪裏？', 'Kingsford', 'Riverton', '機場', 0], ['去其他站點算？', '在 Riverton 轉車', '坐到尾站', '下車走路', 3], ['去機場要坐哪裏？', '前面四卡', '後面兩卡', '第二班車', 4]] },
      { k: 'pa', t: '超市廣播', from: 'FRESHWAY', head: 'OPEN TILL 10', pic: 'bag kid', vo: 'g', b: `
- Good evening, shoppers!=各位顧客晚安！
M For the next thirty minutes only,|S all fresh bread|V is|C half price.=未來三十分鐘，所有新鮮麵包半價。
S You|V 'll find|O it|A by the back wall, next to the milk.=在後面牆邊，牛奶旁邊。
V Be|C quick!|M When *it's gone*,|S it|V 's|C gone.=要快！賣光就沒有了。

V Would|S the owner of a silver car, number 2046,|V please return|A to the car park?=請銀色車、車牌 2046 的車主回去停車場。
S Your lights|V are|C still on.=你的車燈還沒關。

- And finally,|S we|V have|O a little boy called Toby|A at the front desk.=最後，有一個叫 Toby 的小孩在前台。
S He|V 's|C four,|- and|S he|V 's wearing|O a dinosaur hat.|S He|V is|C *perfectly* calm.=他四歲，戴着一頂恐龍帽子，非常冷靜。
M If you're Toby's mum or dad,|V please come|- and|V *collect*|O him.=如果你是 Toby 的爸爸或者媽媽，請來接回他。`,
        w: [["it's gone", 9, ['麵包賣光', '它走開了', '燈關了'], 'all fresh bread|Be quick', 'it 指半價麵包：賣光就沒有。'], ['perfectly', 14, ['非常', '很害怕', '慢慢'], 'calm', 'perfect ＋ ly：完全、非常。'], ['collect', 8, ['接走', '儲郵票', '收錢'], "Toby's mum or dad", 'collect 可以是收集。接小孩，就是「來接」。']],
        q: [['哪樣東西半價？', '新鮮麵包', '牛奶', '恐龍帽子', 1], ['那輛銀色車有什麼事？', '沒有關燈', '停錯位置', '被人撞', 5], ['Toby 在哪裏？', '前台', '停車場', '麵包部', 6]] },
      { k: 'radio', t: '早上電台', from: 'MORNING CITY', head: '88.1', pic: 'umbrella car', vo: 'm', b: `
S It|V 's|C seven thirty,|- and|S you|V 're listening to|O Morning City.=七點半，你在聽《Morning City》。
- First,|S the weather.=先說天氣。
S It|V 's|C dry|M now,|- but|S you|V 'll want|O an umbrella|M this afternoon.=現在沒有雨，但下午你會想有一把雨傘。
S The rain|V should *clear up*|M by the evening.=晚上之前，雨應該會停。

- On the roads,|S it|V 's|C *a slow one*.=路面方面，今早很塞車。
S A lorry|V has broken down|A in the Hill Tunnel,|- so|S two lanes|V are|C closed.=有一輛貨車在 Hill 隧道壞了，所以封了兩條行車線。
M If you can,|V take|O the coast road|M instead.=可以的話，改走海旁那條路。

S The trains|V are|C on time,|- *believe it or not*!=火車準時，你信不信！
V Stay|M with us.|M Coming up next:|S the woman who taught her parrot to sing.=不要走開。接下來：一個教會鸚鵡唱歌的女人。`,
        w: [['clear up', 25, ['停雨轉晴', '收拾房子', '變冷'], 'The rain|by the evening', 'clear 是清，up 是做到底：雨全清了，即是停雨。'], ['a slow one', 9, ['很塞車的早上', '一個蠢人', '一首慢歌'], 'On the roads|two lanes are closed', '說的是路面：one 指這個早上，走得很慢。'], ['believe it or not', 10, ['你信不信', '不要信', '我不信'], 'on time', '準時都要叫你相信：他在開玩笑。']],
        q: [['什麼時候會下雨？', '下午', '現在', '晚上', 2], ['為什麼塞車？', '有一架貨車壞了', '下雪', '火車停駛', 5], ['火車怎樣？', '準時', '全部停駛', '延誤了', 7]] },
      { k: 'pa', t: '博物館關門', from: 'CITY MUSEUM', head: 'CLOSING 6:00', pic: 'column clock', vo: 'f', b: `
- Attention, please.|S The museum|V will close|M in twenty minutes.=各位請注意，博物館二十分鐘後關門。
V Please *make your way*|A to the main exit on the ground floor.=請前往地面的正門出口。
S The exit on the second floor|V is already *locked*.=二樓的出口已經鎖了。

S Coats and bags|V must be collected|M before six.=大衣和袋子要在六點前取回。
S Anything left behind|V will be kept|A at the front desk|M for thirty days.=留下的東西，會在前台保管三十天。

S The gift shop|V will stay|C open|M until half past six.=禮品店會開到六點半。
M On Monday|S we|V are|C closed,|- but|S you|V can come back|M on Tuesday|M with the same ticket,|M *free of charge*.=星期一休息，但星期二可以用同一張票再來，不收錢。
- Thank you|M for visiting,|- and good night.=多謝參觀，晚安。`,
        w: [['make your way', 7, ['走去', '建一條路', '走錯路'], 'to the main exit', '整組看：叫你走去出口。'], ['locked', 26, ['鎖了', '開了', '拆了'], 'the main exit on the ground floor', '叫你走地面那個，因為二樓那個用不了。'], ['free of charge', 8, ['免費', '很貴', '充着電'], 'with the same ticket', 'charge 是收費；free of ＝沒有，即是不收錢。']],
        q: [['廣播叫大家做什麼？', '離開博物館', '上二樓', '去買票', 1], ['大衣和袋子幾點前拿？', '六點', '六點半', '四點半', 3], ['同一張票什麼時候可以再用？', '星期二', '星期一', '今晚', 6]] }
    ],
    wd: [
      { n: '車站機場', w: ['announcement|S|廣播；公布|The announcement was too fast.|那個廣播說得太快。', 'delay|V|延誤|Snow delayed the train.|下雪令火車延誤。', 'depart|V|開出|The bus departs at noon.|巴士正午開出。', 'arrival|S|到達|Her arrival surprised us.|她來到，我們既驚又喜。', 'aisle|A|通道|I like to sit by the aisle.|我喜歡坐通道位。', 'lane|A|行車線|Stay in the left lane.|留在左線。', 'tunnel|A|隧道|The train went into a tunnel.|火車進了隧道。', 'rear|D|後面的|Use the rear door, please.|請用後門。'] },
      { n: '去哪裏', w: ['nearby|A|附近|Is there a bank nearby?|附近有銀行嗎？', 'straight ahead|A|直走|The exit is straight ahead.|出口在正前方。', 'behind|A|在後面|The car park is behind the shop.|停車場在店鋪後面。', 'upstairs|A|樓上|My office is upstairs.|我的辦公室在樓上。', 'ground floor|A|地下（樓層）|The toilets are on the ground floor.|洗手間在地下。', 'opposite|A|對面|The bank is opposite the park.|銀行在公園對面。', 'escalator|A|扶手電梯|Hold on tight on the escalator.|坐扶手電梯要握緊扶手。', 'underground|A|地底|The river runs underground.|那條河在地底流過。'] },
      { n: '天氣和路面', w: ['forecast|S|天氣預報|The forecast says rain.|天氣預報說會下雨。', 'cloudy|C|多雲|It is cloudy this morning.|今早多雲。', 'foggy|C|大霧|Drive slowly when it is foggy.|大霧要慢慢駕駛。', 'shower|S|驟雨；花灑|There may be showers tonight.|今晚可能有驟雨。', 'thunder|S|打雷|The thunder woke the baby.|打雷吵醒了嬰兒。', 'lorry|S|貨車|A lorry blocked the road.|有一輛貨車堵住道路。', 'traffic jam|O|塞車|We sat in a traffic jam for hours.|我們堵車堵了幾個小時。', 'roadworks|S|道路工程|Roadworks start on Monday.|道路工程星期一開始。'] },
      { n: '出了事', w: ['apologise|V|道歉|We apologise for the noise.|噪音滋擾，我們很抱歉。', 'inconvenience|O|不便|Sorry for the inconvenience.|不便之處，敬請原諒。', 'out of order|C|壞了|The toilet is out of order.|洗手間壞了。', 'evacuate|V|疏散|They evacuated the school.|他們疏散了學校。', 'slippery|C|滑|The steps are slippery.|梯級很滑。', 'lost property|A|失物認領處|Ask at lost property.|去失物認領處問問。', 'collect|V|領取；接|I collect my son at four.|我四點接兒子。', 'patience|O|耐性|Teachers need a lot of patience.|老師要很有耐性。'] }
    ],
    ea: { t: '十幾還是幾十', tip: ['十幾還是幾十', 'thirteen 字尾大聲，thirty 字頭大聲。聽不清，就聽哪部分大聲一點：thir-TEEN 還是 THIR-ty。'], lb: ['慢慢讀', '平時讀'], s: [
      ['Gate 13|is|now open.', ['Gate 30 is now open.', 'Gate 3 is now open.'], '13 號閘口現在開放。', 'thir:M+TEEN:V=13'],
      ["That's|$50,|please.", ["That's $15, please.", "That's $5, please."], '五十元，謝謝。', 'FIF:V+ty:M=50'],
      ['The bus|leaves|at 2:15.', ['The bus leaves at 2:50.', 'The bus leaves at 12:15.'], '巴士 2:15 開。', 'fif:M+TEEN:V=15'],
      ["She's|80|years old.", ["She's 18 years old.", "She's 8 years old."], '她八十歲。', 'EIGH:V+ty:M=80'],
      ['We|need|14 chairs.', ['We need 40 chairs.', 'We need 4 chairs.'], '我們要十四張椅子。', 'four:M+TEEN:V=14'],
      ['Take|bus 17|to the harbour.', ['Take bus 70 to the harbour.', 'Take bus 7 to the harbour.'], '坐 17 號巴士去碼頭。', 'seven:M+TEEN:V=17'],
      ["It's|60 kilometres|away.", ["It's 16 kilometres away.", "It's 6 kilometres away."], '有六十公里遠。', 'SIX:V+ty:M=60'],
      ['The rent|went up|by 19%.', ['The rent went up by 90%.', 'The rent went up by 9%.'], '租金加了 19%。', 'nine:M+TEEN:V=19']] },
    he: { t: '他剛剛說什麼', pic: 'train question', who: ['路人', '你'], fa: ['boss', 'f2'], vo: 'mg', b: `
A>Excuse me, did you hear what they just said?=不好意思，你有沒有聽到他們剛剛說什麼？
B>Something about platform five, I think.=好像在說五號月台。
A>Five? But my ticket says nine.=五號？但我的車票寫九號啊。
B>They've changed it. The nine forty's going from platform five now.=他們改了。9:40 那班現在五號月台開。

A>Are you sure? It's so noisy in here.=你肯定？這裏很吵。
B>Pretty sure. Look, it's up on the board as well.=挺肯定。你看，牌子也有寫。
A>Oh yes. And what does "calling at" mean?=真的啊。那麼「calling at」是什麼意思？
B>It just means the train stops there.=即是火車會停那裏而已。

A>So this one stops at Riverton?=即是這班會停 Riverton？
B>It does, but only the front half. Don't sit at the back.=會，但只有前半截。不要坐後面。
A>You've saved my day. I've got eight minutes.=你救了我。我還有八分鐘。
B>Then you'd better run. It's over the bridge!=那麼你最好跑吧，要過天橋的！`,
      q: [['男人有什麼煩惱？', '聽不清廣播，怕去錯月台', '不見了票', '火車取消了', 0], ['那班車在幾號月台開？', '五號', '九號', '四號', 3], ['calling at 即是怎樣？', '火車會停那裏', '打電話去那裏', '在那裏開車', 7], ['他應該坐哪裏？', '前半截', '後半截', '哪裏都可以', 9]],
      nx: ['A>Can I carry that bag for you on the way?=順路幫你拿袋子好嗎？', ["That's very kind, thanks.=你真好，謝謝。", 'Yes, I can hear it.=聽到了。', 'It leaves at nine forty.=9:40 開。']] },
    me: { t: '改了閘口', k: 'pa', from: 'BANGKOK', head: 'GATE CHANGE', pic: 'plane arrow', vo: 'f', b: `
This is a final change for passengers on flight 316 to Bangkok.=以下是 316 號航班往曼谷的最後更改。
Your new gate is 14. That's one four, not forty.=新閘口是 14，一四，不是四十。
Boarding will now start at 2:15.=改為 2:15 開始登機。
Rows thirty to fifty will board first.=第三十至五十排先上。
Please have your passport open at the photo page.=請翻到護照有照片的那一頁。
If you need a wheelchair, please speak to our staff in green.=需要輪椅，請找穿綠色衣服的職員。`,
      f: [['班次', '316', '360', '613', 0], ['新閘口', '14', '40', '4', 1], ['登機時間', '2:15', '2:50', '12:15', 2], ['哪些人先上', '第 30 至 50 排', '第 13 至 15 排', '坐輪椅的人', 3]] }
  });
  /* ═════ 第 39 站 閒聊 ═════ */
  S(39, {
    st: { n: '閒聊', can: '遇到鄰居、同事，聽得懂他們開玩笑，接得下去。', st: [43], art: 's39',
      more: ['gonna、wanna、dunno 聽起來是怎樣', 'Phew、Oops、Aww 是什麼心情', '怎樣回應人，不會冷場'] },
    tr: { n: '語氣字', idea: 'Phew、Yuck、Oops 不是字，是聲音。不用查字典：看看剛剛發生什麼事，就知道他是鬆一口氣、噁心，還是做錯事。',
      ex: ['*Phew!* I found my passport.', '找回護照，是鬆一口氣的聲音。', 'I found my passport'],
      l: [
        { n: '他什麼心情', s: [
          ['*Yuck!* This milk is ten days old.', '好噁心！這盒牛奶放了十天。', ['好噁心', '很美味', '很冷'], 'ten days old', '牛奶放了十天，當然噁心。'],
          ["*Oops*, I've sent it to the wrong person.", '哎呀，我寄錯了人。', ['糟糕，做錯事', '太好了', '很累'], 'the wrong person', '寄錯人：是做錯事的聲音。'],
          ["*Ouch!* You're standing on my foot.", '很痛！你踩着我的腳。', ['很痛', '很開心', '很安靜'], 'standing on my foot', '被人踩着腳：是痛的聲音。'],
          ['*Yay!* No school tomorrow!', '太好了！明天不用上學！', ['太好了', '很慘', '安靜一點'], 'No school', '不用上學：是歡呼聲。'],
          ["*Ugh*, it's Monday again.", '唉，又星期一。', ['唉，很煩', '很棒', '幸好'], 'Monday again', '又星期一：是厭煩的聲音。'],
          ['*Aww*, look at those tiny shoes!', '很可愛啊，你看那雙小小的鞋子！', ['很可愛', '很醜', '很貴'], 'tiny shoes', '看見小小的鞋子：是覺得可愛的聲音。']] },
        { n: '他想你怎樣', s: [
          ["*Shh!* The baby's asleep.", '噓！嬰兒睡了。', ['安靜一點', '走開', '快點'], 'asleep', '嬰兒睡了：叫你安靜一點。'],
          ["*Huh?* I didn't hear you.", '什麼？我聽不到。', ['什麼？再說一次', '是啊', '可以了'], "didn't hear you", '聽不到：想你再說一次。'],
          ['*Whoa*, slow down! One thing at a time.', '慢着！一件一件來。', ['慢着', '快點', '再見'], 'slow down', '後面叫你慢一點。'],
          ['*Brr!* Who opened the window?', '很冷！誰開了窗？', ['很冷', '很熱', '很吵'], 'opened the window', '有人開了窗：是冷得發抖的聲音。'],
          ["*Hmm*, I'm not sure about this one.", '嗯，這個我不太肯定。', ['讓我想想', '沒問題', '太好了'], 'not sure', '不肯定：是正在思考的聲音。'],
          ["*Psst!* Don't tell anyone, but we won.", '喂！不要告訴人，我們贏了。', ['喂，小聲說', '走啊', '很大聲'], "Don't tell anyone", '秘密才會這樣叫你過來。']] }] },
    tx: [
      { k: 'talk', t: '升降機撞到鄰居', av: 'f2', pic: 'building snow', vo: 'gm', b: `
A>- Morning!|A Off to work?=早安！上班嗎？
B>- Yeah,|M just about.|S It|V 's|C freezing|M today,|- isn't it?=是啊，剛剛出門。今天很冷啊，是吧？
A>- *Tell me about it*!|S My heater|V 's *packed up*|M again.=就是！我的暖爐又壞了。
B>- Oh no,|- not again!|V Have|S you|V called|O the landlord?=哎呀，又來？你有沒有打電話給業主？
A>M Twice.|S He|V says|N he's "looking into it".=兩次了。他說「跟進中」。
B>S You|V can borrow|O ours|M tonight|M if you like.|S We|M hardly|V use|O it.=你喜歡的話，今晚可以借我們的那個。我們很少用。
A>- Oh,|S you|V 're|C *a star*!|V Are|S you|C sure?=哎呀，你人真好！真的可以嗎？
B>- Of course.|V Just knock|M any time after seven.=當然可以，七點後隨時來拍門。
A>- Thanks so much.|- Ooh, my floor.|V Have|O a good one!=非常感謝你。喔，我到了。祝你今天愉快！
B>- You too!=你也是！`,
        w: [['Tell me about it', 17, ['就是', '多說一點', '不要說'], "My heater's packed up", '不是叫你說，是說「我也這樣，比你更慘」。'], ['packed up', 25, ['壞了', '收拾好行李', '包好'], 'called the landlord', '要找業主，又借暖爐：即是壞了。'], ['a star', 28, ['好人', '星星', '明星'], 'You can borrow ours', '他肯借暖爐給你：讚他好像星星那樣閃亮，人很好。']],
        q: [['女鄰居有什麼煩惱？', '暖爐壞了', '上班遲到', '業主加租', 2], ['業主怎樣說？', '說跟進中', '說立刻來', '不肯修理', 4], ['男鄰居怎樣幫她？', '借暖爐給她', '幫她打電話', '請她吃飯', 5]] },
      { k: 'talk', t: '新同事吃午飯', av: 'f1', pic: 'bowl people', vo: 'fm', b: `
A>- Hey,|S you|V 're|C new,|- aren't you?|V Mind|N if I sit here?=喂，你是新同事，是吧？我坐這裏可以嗎？
B>- Not at all!|- Yes,|S it|V 's|C my third day.|S I|V 'm|C Kit.=沒問題！是啊，今天第三天。我叫 Kit。
A>S I|V 'm|C Jo,|M from sales.|- So,|V how are|S you|V *settling in*?=我是營業部的 Jo。那麼，適應得怎樣？
B>- Good, I think.|S I|V still get|C lost|M on the way to the printer.=挺好吧。我去打印機都還會迷路。
A>- Ha!|S Everyone|V does.|S It|V took|O me a month.=哈！人人都是，我用了整個月。
B>- So,|V what do|S people|V do|A around here|M for fun?=那麼，這裏的人平時有什麼節目？
A>M Well,|S a few of us|V *grab*|O noodles|M on Fridays.|S You|V should come along!=嗯，我們幾個逢星期五會去吃麵。你應該一起來！
B>S I|V 'd love to.|V Is|S it|C spicy, though?=很想去。不過會很辣嗎？
A>S They|V 've got|O a kids' menu.|S I|V *won't tell* anyone.=他們有兒童餐。我不會告訴別人。`,
        w: [['settling in', 25, ['適應', '坐下', '睡着'], 'my third day|still get lost', '新來三天：問他習不習慣。'], ['grab', 8, ['很快地去吃', '搶', '捉住'], 'noodles|on Fridays', 'grab 是「抓」。說吃東西，就是隨便去吃一點。'], ["won't tell", 12, ['跟他開玩笑', '很生他的氣', '保守公司秘密'], "a kids' menu", '叫大人吃兒童餐：是笑他怕辣。']],
        q: [['Kit 上班多久了？', '第三天', '一個月', '一年', 1], ['他們星期五做什麼？', '去吃麵', '去唱歌', '加班', 6], ['Kit 擔心什麼？', '太辣', '太貴', '太遠', 7]] },
      { k: 'talk', t: '的士司機', av: 'boss', pic: 'car plane', vo: 'mg', b: `
A>A *Where to*?=去哪裏？
B>A The airport,|- please.|A Terminal two.=機場，謝謝。二號客運大樓。
A>V Going|A somewhere nice?=去哪裏玩呢？
B>A Home,|M actually.|S I|V 've been|A here|M for work.=其實是回家。我來這裏工作。
A>- Ah.|V Did|S you|V get to see|O much of the city?=哦。有機會四處看看嗎？
B>- Not really.|M Just|O my hotel and a lot of meetings.=不多。只有酒店和一大堆會議。
A>S That|V 's|C *a shame*.|S You|V tried|O the dumplings,|M at least?=真可惜。至少有吃到餃子吧？
B>M Twice a day!|S I|V think|N that's why my suitcase is so heavy.=一天兩次！我想所以我的行李箱才這麼重。
A>- Ha ha!|S You|V 'll be|A back,|M then.=哈哈！那麼你一定會再來。
B>- *You bet*.=一定吧。`,
        w: [['Where to', 11, ['去哪裏啊', '去過哪裏', '誰去'], 'The airport', '省了 Where do you want to go to。'], ['a shame', 29, ['可惜', '幸好', '很棒'], 'Just my hotel and a lot of meetings', '只看見酒店和會議：是可惜。'], ['You bet', 17, ['一定吧', '你賭錢', '你輸了'], "You'll be back", '有把握得可以下注：即是「一定」。']],
        q: [['她來這個城市做什麼？', '工作', '旅行', '探親', 3], ['為什麼說行李箱很重？', '開玩笑，吃了很多餃子', '買了很多東西', '帶了很多文件', 7], ['她會再來嗎？', '會', '不會', '她沒有說', 9]] },
      { k: 'forum', t: '不會閒聊怎麼辦', head: 'What do you say after "nice weather"?', from: 'SMALL TALK CLUB', heads: [['QuietTom', '6 h', 38], ['Sam_Talks', '5 h', 74], ['Mrs_Bee', '2 h', 126]], pic: 'speech question', b: `
S I|V hate|O small talk.|V What do|S you|V say|M after "nice weather"?=我很討厭閒聊。說完「天氣很好」之後說什麼？
S My mind|V goes|C *blank*|- and|S I|V look at|O my shoes.=我的腦袋一片空白，只會望着自己的鞋子。

V Ask|O a question that starts with "how" or "what".=問一條用 how 或者 what 開頭的問題。
S "Did you have a good weekend?"|V gets|O a yes.|S "What did you do this weekend?"|V gets|O a story.=「週末好玩嗎？」只得到「好」。「週末做了什麼？」就有故事聽。
M Then|V just *nod*|- and|V say|O "Really?" or "No way!"=之後點點頭，說「真的？」或者「不會吧！」就可以。

S Nobody|V remembers|O what you said.|S They|V remember|N that you listened.=沒有人會記得你說過什麼，他們記得你有聽。
M When you run out of things to say,|V smile|- and|V say|N you need a drink.|S It|V *works*|M every time.=沒什麼可說的時候，就笑一下，說要去拿飲品。每次都有效。`,
        w: [['blank', 22, ['一片空白', '非常白', '很開心'], 'I look at my shoes', '想不到話說，才會望着鞋子。'], ['nod', 24, ['點頭', '睡覺', '搖頭'], 'say "Really?"', '一直聽一直回應人，頭會怎樣。'], ['works', 8, ['有效', '上班', '工廠'], 'every time', '說的是一個方法：works 就是「可行、有效」。']],
        q: [['Tom 有什麼煩惱？', '不會跟人閒聊', '沒有朋友', '鞋子太舊', 0], ['怎樣問才有故事聽？', '用 what 或者 how 開頭', '問他好不好', '問他幾歲', 3], ['別人會記得你什麼？', '你有聽他說', '你說過什麼', '你喝什麼', 5]] },
      { k: 'talk', t: '派對認識新朋友', av: 'f1', pic: 'cup ball', vo: 'fn', b: `
A>- Hi!|S I|V don't think|N we've met.|S I|V 'm|C Lena.=你好！我們好像從沒見過，我叫 Lena。
B>- Ollie.|- Nice to meet you.|- So,|V how do|S you|V know|O Priya?=我是 Ollie，幸會。那麼，你怎樣認識 Priya 的？
A>S We|V *go way back*.|S We|V were|A at school|M together.|- You?=我們認識了很久。我們是同學。你呢？
B>S I|V live|A next door.|S She|V only invited|O me|M so I wouldn't complain about the music.=我住在旁邊。她請我，是免得我投訴音樂太吵。
A>- Ha!|S That|V 's|C so Priya.|- And|V what do|S you|V do?=哈！很像她會做的事。那麼你做哪一行？
B>S I|V fix|O pianos.|S It|V 's|C a quiet job|M until it isn't.=我修理鋼琴。工作很安靜，直到不安靜為止。
A>- No way!|S Mine|V *hasn't been touched*|M in years.|S It|V sounds|C like a cat.=不會吧！我的鋼琴幾年沒有人碰過，彈出來像貓叫。
B>S I|V could come and have|O a look.|- *No charge*|M for a friend of Priya's.=我可以來看看。Priya 的朋友，不收錢。
A>- Really?|S That|V 's|C so kind of you.|S I|V make|O a great apple cake.=真的？你真好人。我做蘋果蛋糕很好吃的。
B>- Now you're talking!=那就一言為定！`,
        w: [['go way back', 17, ['認識了很久', '走回頭路', '搬走了'], 'at school together', '小時候的同學：即是認識了很久。'], ["hasn't been touched", 12, ['沒有人彈過', '很乾淨', '賣了'], 'in years|sounds like a cat', '沒有人碰幾年，彈出來也走音。'], ['No charge', 8, ['不收錢', '沒電', '不負責'], 'for a friend', 'charge 可以是充電。說修理東西，就是收費。']],
        q: [['Lena 和 Priya 在哪裏認識？', '學校', '派對', '琴行', 2], ['Ollie 做哪行？', '修理鋼琴', '做蛋糕', '教音樂', 5], ['Lena 怎樣報答他？', '做蘋果蛋糕', '付款', '請他聽歌', 8]] }
    ],
    wd: [
      { n: '回應人', w: ['yeah|-|是啊|Yeah, I think so too.|是啊，我也覺得是。', 'no way|-|不可能；不會吧|No way! You met him?|不會吧！你看見他？', 'fair enough|-|說得也對|Fair enough, you were here first.|也對，你才剛到。', 'no worries|-|沒關係|No worries, take your time.|沒關係，慢慢來。', 'my pleasure|-|不用客氣|My pleasure. Come again soon.|不用客氣，有空再來。', 'good luck|-|祝你好運|Good luck with your exam!|祝你考試順利！', 'cheers|-|謝謝；乾杯|Cheers, that is very kind.|非常感謝，你真好。', 'congratulations|-|恭喜|Congratulations on your new baby!|恭喜你有了嬰兒！'] },
      { n: '談些什麼', w: ['weather|S|天氣|The weather is lovely today.|今天天氣很好。', 'weekend|M|週末|I slept all weekend.|我睡了整個週末。', 'hobby|O|嗜好|Fishing is his only hobby.|釣魚是他唯一的嗜好。', 'neighbourhood|A|這邊；社區|It is a quiet neighbourhood.|這邊很安靜。', 'gossip|O|是非|She loves gossip.|她很喜歡說是非。', 'joke|O|笑話|Nobody laughed at my joke.|沒有人笑我的笑話。', 'chat|V|聊天|We chatted for an hour.|我們談了一個小時。', 'laugh|V|笑|He made everyone laugh.|他逗得人人都笑。'] },
      { n: '他個人', w: ['shy|C|害羞|My son is shy with new people.|我的兒子看見生人會害羞。', 'chatty|C|健談|The driver was very chatty.|那個司機很健談。', 'cheerful|C|開朗|She is always cheerful.|她總是很開朗。', 'grumpy|C|鬧脾氣；脾氣不好|He is grumpy before coffee.|他沒喝咖啡就脾氣不好。', 'bossy|C|喜歡指揮別人|My sister is so bossy.|我姐姐很喜歡指揮別人。', 'clever|C|聰明|That is a clever idea.|這個想法很聰明。', 'lazy|C|懶|I feel lazy on Sundays.|我星期日就很懶。', 'silly|C|傻|Do not be silly!|不要傻吧！'] },
      { n: '很誇張的說法', w: ['freezing|C|冷得發抖|It is freezing in here.|這裏冷得要命。', 'boiling|C|熱得要命|The office was boiling.|辦公室熱得要命。', 'starving|C|餓得要死|I am starving. Is there any bread?|我餓得要死，有麵包嗎？', 'exhausted|C|累極了|She was exhausted after work.|她下班之後累得要死。', 'thrilled|C|開心得飛起|They were thrilled with the gift.|他們收到禮物，開心得飛起。', 'gorgeous|C|漂亮極了|What a gorgeous view!|那個景色漂亮極了！', 'awful|C|很壞；很差|The food was awful.|那裏的食物很差。', 'brilliant|C|厲害；很聰明|You were brilliant tonight.|你今晚很厲害。'] }
    ],
    ea: { t: '說得快的樣子', tip: ['說得快的樣子', 'going to 兩個字，說出來只剩 gonna。不是他說錯，是人人都這樣說。寫的時候照寫 going to 就可以。'], lb: ['慢慢讀', '平時讀'], s: [
      ["I'm|going to|be|late.", ["I'm going to the lake.", "I'm not going to be late."], '我快要遲到。', 'going:V+to:V=gonna', 'I am going to be late.', "I'm gonna be late."],
      ['Do you|want to|sit down?', ['Do you want this one?', 'Did you want to sit down?'], '你想不想坐下？', 'want:V+to:V=wanna', 'Do you want to sit down?', 'Do you wanna sit down?'],
      ["I've|got to|run.", ['I forgot to run.', "I've got two of them."], '我要走了。', 'got:V+to:V=gotta', 'I have got to run.', "I've gotta run."],
      ['Let me|think.', ["Let's think.", 'Let them think.'], '讓我想想。', 'Let:V+me:O=lemme', 'Let me think.', 'Lemme think.'],
      ['Give me|a second.', ['Give him a second.', 'Get me a sandwich.'], '給我一秒。', 'Give:V+me:I=gimme', 'Give me a second.', 'Gimme a second.'],
      ['I|don\'t know|his name.', ['I know his name.', "I don't like his name."], '我不知道他叫什麼名字。', "don't:V+know:V=dunno", "I don't know his name.", 'I dunno his name.'],
      ["It's|kind of|hard.", ["It's kind of dark.", "It's not that hard."], '有些難。', 'kind:M+of:M=kinda', "It's kind of hard.", "It's kinda hard."],
      ['Would you|like|a cup of|tea?', ['Would you like some more tea?', 'Would you like a cup of milk?'], '喝一杯茶嗎？', 'cup:O+of:O=cuppa', 'Would you like a cup of tea?', 'Would you like a cuppa tea?']] },
    he: { t: '巴士站', pic: 'bus gift', who: ['婆婆', '你'], fa: ['f2', 'you'], vo: 'gm', b: `
A>Is anyone sitting here?=這裏有沒有人坐？
B>No, go ahead. Have you been waiting long?=沒有，坐吧。你等了很久嗎？
A>Only since the ice age. It's always late, this bus.=從冰河時期等到現在而已。這輛巴士經常遲到。
B>Ha! At least it's stopped raining.=哈！至少停了雨。

A>That's a big box. Is it somebody's birthday?=盒子很大啊，誰生日呢？
B>My son's. He's turning six. It's a cake shaped like a fire engine.=我的兒子，他六歲了。是一個消防車形狀的蛋糕。
A>Oh, how lovely! My grandson's mad about trains.=很可愛啊！我的孫子很迷火車。
B>I nearly made a train! But I can't draw wheels.=我差點做火車！不過我不會畫車輪。

A>You made it yourself? You must have been up all night.=你自己做的？你一定整晚沒有睡。
B>Till three. I was so tired, I put salt in the first one.=到三點。我累得第一個放了鹽。
A>Oh dear! What did you do with it?=哎呀！那怎樣處理呢？
B>I'm taking it to my boss.=我帶去給我老闆。`,
      q: [['他們在哪裏聊天？', '巴士站', '蛋糕店', '生日會', 2], ['他們一開始說什麼？', '等車和天氣', '上班的事', '新聞', 3], ['那盒裏面是什麼？', '消防車蛋糕', '火車玩具', '一件衣服', 5], ['放了鹽的蛋糕去了哪裏？', '給老闆', '扔掉', '自己吃了', 11]],
      nx: ["A>Here's our bus at last! It was lovely talking to you.=巴士終於來了！跟你聊天很高興。", ['You too. Take care!=我也是，保重！', "It's a fire engine cake.=是消防車蛋糕。", "I've never met him.=我從沒見過他。"]] },
    me: { t: '派對口訊', k: 'vm', from: 'Priya', tm: '0:34', vo: 'g', b: `
Hey, it's Priya! Listen, I'm having a few people over on Saturday.=喂，我是 Priya！聽着，星期六我請幾個人來家裏。
Not this Saturday, the one after. The twenty-first.=不是這個星期六，是下一個，二十一號。
Come any time after six, but we'll eat at seven.=六點後什麼時候來都可以，不過七點吃飯。
Don't bring wine, we've got loads. Could you bring some ice?=不用帶酒，我們有很多。你可以帶一點冰嗎？
I've moved, by the way! Get off at Park Street, not Park Road.=順便說，我搬了！在 Park Street 下車，不是 Park Road。
It's the green door next to the bakery. Can't wait!=麵包店旁邊的那道綠色門。很期待！`,
      f: [['哪天', '21 號', '20 號', '1 號', 1], ['幾點吃飯', '七點', '六點', '十一點', 2], ['要帶什麼', '冰', '酒', '麵包', 3], ['在哪裏下車', 'Park Street', 'Park Road', 'Green Street', 4]] }
  });

  /* ═════ 第 40 站 開會 ═════ */
  S(40, {
    st: { n: '開會', can: '開會聽得出說到哪裏、誰要做什麼，插得上話。', st: [44], art: 's40',
      more: ["can 還是 can't：一個音差很遠", '轉話題、總結的路標字', '「Interesting」是讚還是彈'] },
    tr: { n: '轉台字', idea: '真人說話會轉台：By the way 是轉去另一件事，Anyway 是回到正題，Hold on 是停一停。聽到轉台字，就知道後面那句和前面有什麼關係。',
      ex: ['*Anyway*, back to the budget.', 'back to 是「回去」：Anyway 告訴你，閒話說完了。', 'back to the budget'],
      l: [
        { n: '去另一件事還是回頭', s: [
          ['The report looks good. *By the way*, did you feed the cat?', '那份報告挺好。順便問問，你有沒有餵貓？', ['順便說另一件事', '也就是說', '最後'], 'did you feed the cat', '報告和貓沒有關係：是轉話題。'],
          ["*Moving on*, let's look at page four.", '下一項，我們看第四頁。', ['說下一項', '走開一點', '回到剛才'], "let's look at page four", '去第四頁：說下一項。'],
          ['*To cut a long story short*, we got the job.', '長話短說，我們拿到工作了。', ['長話短說', '從頭說起', '剪短一點'], 'we got the job', '不說過程，直接說結果。'],
          ['*That reminds me*, your mum called.', '說起來，你媽媽打過電話來。', ['令我想起', '你要記住', '我忘記了'], 'your mum called', 'remind 是提醒：剛剛那句令我想起。'],
          ['*As I was saying*, we need more people.', '說回剛才，我們要多一點人手。', ['說回剛才那句', '別人說的話', '我猜'], 'we need more people', '被人打斷之後，接回自己那句。'],
          ['*Just to recap*: Ana books the room, and Leo brings the food.', '總結一次：Ana 訂房間，Leo 帶食物。', ['總結一次', '更正一次', '多問一次'], 'Ana books the room|Leo brings the food', '逐個說出誰做什麼：是總結。']] },
        { n: '停一停、改口', s: [
          ["*Hold on*, that's not the right file.", '等一會兒，不是這個檔案。', ['等一會兒', '抱着', '繼續'], 'not the right file', '有事情不對：叫你停一停。'],
          ["*Go ahead*, we're all listening.", '說吧，我們在聽。', ['說吧', '走到前面', '安靜'], "we're all listening", '大家都在聽：請你開始說。'],
          ['The room is small. *Having said that*, the price is fair.', '房間很小。不過話說回來，價錢也公道。', ['不過', '因為這樣', '說完了'], 'small|the price is fair', '先彈後讚：是「不過」。'],
          ['It costs ten, *or rather*, twelve dollars.', '要十元，不是，應該是十二元。', ['更正，應該是', '或者', '比…好'], 'ten|twelve dollars', '說完十，改成十二：是改口。'],
          ["*Let's park that* until we have the money.", '有錢之前，暫時先放下它。', ['暫時放下', '去泊車', '立刻做'], 'until we have the money', 'park 是停車：先把這件事停在一邊。'],
          ["*Correct me if I'm wrong*, but the shop opens on Monday.", '如果我說錯就告訴我，店鋪是星期一開，對嗎？', ['我不是百分百肯定', '你錯了', '幫我批改功課'], 'the shop opens on Monday', '客氣說法：我猜是這樣，錯了告訴我。']] }] },
    tx: [
      { k: 'meet', t: '星期一早會', head: 'Monday catch-up', who: ['Ana', 'Dina', 'Carl'], fa: ['f1', 'f2', 'boss'], vo: 'fgm', b: `
A>- Morning, everyone.|V Can|S you all|V hear|O me?=大家早安，聽到我說話嗎？
B>S You|V 're|C on *mute*,|- Carl.|S We|V can only see|O your mouth|V moving.=Carl，你關了麥克風。我們只看見你的嘴在動。
C>- Oops, sorry!|V Is|S that|C better?=哎呀，不好意思！現在好一點嗎？
A>- Perfect.|- Right,|S we|V 've got|O twenty minutes,|- so|V let's *get straight to it*.=可以了。好，我們有二十分鐘，直入正題吧。
A>- First,|S the website.|- Dina,|V where are|S we?=第一項，網站。Dina，進度怎樣？
B>S It|V 's|C nearly there.|S The shop page|V still needs|O photos.=快要好。商店那一頁還差照片。
C>S I|V can take|O those|M this afternoon.=我今天下午可以拍。
A>- Great.|- So|S we|V go live|M on Wednesday?=好。那麼星期三上線？
B>- *Fingers crossed*.=希望吧。`,
        w: [['mute', 26, ['靜音', '遲到', '假期'], 'We can only see your mouth moving', '只看見嘴在動，沒聲音：關了麥克風。'], ['get straight to it', 17, ['直入正題', '走直路', '早點下班'], 'twenty minutes', '只有二十分鐘：不說閒話，直接開始。'], ['Fingers crossed', 17, ['希望順利', '手指痛', '不同意'], 'still needs photos', '西方人交叉手指求好運：即是希望可以。']],
        q: [['Carl 有什麼問題？', '關了麥克風', '遲到', '沒有畫面', 1], ['網站還差什麼？', '照片', '錢', '地址', 5], ['什麼時候上線？', '星期三', '今天下午', '星期一', 7]] },
      { k: 'meet', t: '派對怎麼辦', head: 'Office party', who: ['Priya', 'Leo', 'Ana'], fa: ['f2', 'boss', 'f1'], vo: 'gmf', b: `
A>- OK,|S the office party.|S We|V 've got|O three hundred dollars.=好，公司派對。我們有三百元。
B>- Three hundred?|M For forty people?|S That|V 's|C *peanuts*!=三百？四十個人？真的少得可憐！
C>- How about|V asking|O everyone|V to bring|O a dish?=不如叫大家各自帶一道菜？
A>S I|V like|O it.|C Cheap,|- and|S nobody|V cooks|M for forty.=我喜歡。便宜，還不用一個人煮四十個人的份。
B>- Fair enough.|- But|M last time|S we|V got|O eleven bowls of potato salad.=也對。不過上次我們有十一碗馬鈴薯沙律。
C>- Ha, true!|V Let's *draw up*|O a list,|- so|S people|V can sign up.=哈，真的！那麼我們做一張表，讓大家報名。
A>- Good thinking.|- Leo,|V can|S you|V *take care of*|O that?=想得好。Leo，你可以負責嗎？
B>- On it.|- No potatoes.=立刻做。不准有馬鈴薯。`,
        w: [['peanuts', 17, ['很少錢', '花生', '很好吃'], 'Three hundred|For forty people', '三百元四十個人用：不是說花生，是說錢太少。'], ['draw up', 25, ['寫好、整理好', '畫向上', '擦掉'], 'a list', '做一張表出來：draw up a list。'], ['take care of', 7, ['負責', '照顧病人', '小心'], 'On it', '對着這件事：即是負責處理好它。']],
        q: [['派對有多少錢？', '三百元', '四十元', '十一元', 0], ['最後怎樣解決？', '每人帶一道菜', '取消派對', '加錢', 2], ['為什麼要做一張表？', '免得人人帶同一樣', '要收錢', '要計人數', 4]] },
      { k: 'mail', t: '會議重點', from: 'Ana Reyes', sub: 'Notes from this morning', b: `
- Hi all,=大家好：
- Here's|O a quick *recap*|M of this morning.=以下是今早的重點。

S We|V 're *going ahead with*|O the new opening hours.=新營業時間照做。
M From March 1,|S we|V open|M at eight instead of nine.=三月一號起，八點開，不再是九點。

S We|V ran out of|O time|M for the parking question,|- so|S it|V 's|C *top of the list*|M next week.=停車的事不夠時間談，所以下星期第一項就談它。

- Leo:|V ask|O the landlord|M about the sign.=Leo：問業主招牌的事。
- Dina:|V send|O the new hours|I to all customers|M by Friday.=Dina：星期五前把新時間通知所有客人。
- Me:|V buy|O more biscuits.=我：多買一點餅乾。

V Shout|M if I've missed anything.=有遺漏就作聲。
- Ana=Ana`,
        w: [['recap', 40, ['重點總結', '那頂帽子', '錄音錄影'], 'of this morning', '說回今早談過什麼：是總結。'], ['going ahead with', 25, ['照做', '走到前面', '取消'], 'From March 1', '連日子也定了：即是照做。'], ['top of the list', 17, ['第一項要談', '分數最高', '沒有人理會'], 'ran out of time', '這次不夠時間，下次第一項就談。']],
        q: [['三月起幾點開門？', '八點', '九點', '三點', 3], ['誰要通知客人？', 'Dina', 'Leo', 'Ana', 6], ['哪件事還沒談？', '停車', '營業時間', '餅乾', 4]] },
      { k: 'news', t: '會議潛台詞', head: 'What They Say and What They Mean', pic: 'speech lens', b: `
S Meetings|V have|O their own language.=開會有自己的語言。
S The words|V are|C simple,|- but|S the meaning|V hides|A underneath.=那些字很簡單，但意思藏在下面。

S "Let's take that offline"|V does not mean|N the internet is down.=「Let's take that offline」不是說斷網。
S It|V means|N "please stop, we will talk about this later, just the two of us".=意思是「請安靜，遲一點我們兩個私底下談」。

S "With respect"|V usually comes|M just before something *rude*.=「With respect」後面多數跟着一句不客氣的話。
S "Interesting"|V is|C *trickier*.|M From a friend,|S it|V is|C praise.|M From the boss,|S it|V may mean|O no.=「Interesting」就更難捉摸。朋友說是讚，老闆說可能是不行。

- And|M when someone says "quick question",|V find|O a chair.=當有人說「quick question」，你最好找一張椅子坐下。
S It|V is|M *never*|C quick.=從來都不快。`,
        w: [['rude', 15, ['沒有禮貌', '很好', '有趣'], 'With respect|usually comes', '口裏說 respect（尊重），後面那句就相反。'], ['trickier', 26, ['更難捉摸', '更好笑', '更貴'], 'From a friend|From the boss', '不同的人說，意思不同：所以更難捉摸。'], ['never', 12, ['一定不會', '每次都', '很快'], 'find a chair', '先叫你坐下：即是要談很久。']],
        q: [['文章說什麼？', '開會說話的真正意思', '怎樣節省網費', '怎樣做老闆', 1], ['「take that offline」即是怎樣？', '遲一點私底下談', '關掉網絡', '取消會議', 3], ['老闆說 Interesting，可能是？', '不行', '很喜歡', '加薪', 5]] },
      { k: 'meet', t: '新果汁叫什麼名字', head: 'New juice', who: ['Ana', 'Leo', 'Priya'], fa: ['f1', 'boss', 'f2'], vo: 'fmg', b: `
A>- Last thing:|S the name for the new juice.|- Any ideas?=最後一項：新果汁的名字。有想法嗎？
B>S I|V *came up with*|O "Morning Kick".=我想了「Morning Kick」。
C>- Hmm.|S It|V sounds|C like a sport.=嗯，聽起來像運動。
B>- OK, then,|- how about|O "Sunny Side"?=那麼「Sunny Side」呢？
A>S That|V 's|C eggs,|- Leo.=那個是說雞蛋的，Leo。
C>- What if|S we|V asked|O the customers?|S We|V could *run*|O a competition.=不如問客人？我們可以舉辦一個比賽。
A>- Now that's clever.|- *Free advertising*.=這個很聰明，免費宣傳。
B>- And|M if someone sends in "Morning Kick"?=如果有人寄「Morning Kick」進來呢？
A>- Then|S we|V 'll know|N it was you.=那麼我們就知道是你。
C>S I|V 'll write|O something|M for Friday,|M then.=那麼我星期五前寫好一點東西。`,
        w: [['came up with', 25, ['想了出來', '走上去', '買了'], 'Any ideas', '有想法嗎？有：想了名字出來。'], ['run', 8, ['舉辦', '跑步', '逃走'], 'a competition', 'run 後面跟一個活動：即是舉辦。'], ['Free advertising', 26, ['免費宣傳', '免費果汁', '沒有人買'], 'asked the customers|a competition', '客人幫忙想名字，即是免費都有人認識。']],
        q: [['他們在談什麼？', '新果汁叫什麼名字', '新運動', '誰做老闆', 0], ['最後決定怎樣做？', '舉辦比賽問客人', '用 Morning Kick', '不出果汁', 5], ['Morning Kick 聽起來像什麼？', '運動', '水果', '天氣', 2]] }
    ],
    wd: [
      { n: '開會', w: ['agenda|O|議程|What is on the agenda?|議程有些什麼？', 'minutes|O|會議紀錄|Who is taking the minutes?|誰寫會議紀錄？', 'deadline|O|限期|The deadline is Friday.|限期是星期五。', 'budget|O|預算|We are over budget.|我們超了預算。', 'feedback|O|意見|Thank you for your feedback.|多謝你的意見。', 'mute|V|靜音|Please mute your phone.|請把電話調到靜音。', 'go live|V|上線；推出|The website goes live tonight.|網站今晚上線。', 'target date|O|目標日子|Our target date is May 1.|我們的目標日子是五月一號。'] },
      { n: '轉台字', w: ['by the way|-|順便說|By the way, nice shoes!|順便說，鞋子很漂亮！', 'anyway|-|說回正題；反正|Anyway, let us eat.|好了，先吃飯。', 'move on|V|去下一樣|Let us move on to page two.|我們去第二頁。', 'hold on|V|等一會兒|Hold on, where is my key?|等一會兒，我的鑰匙呢？', 'go ahead|V|請便；照做|Go ahead, I am listening.|說吧，我在聽。', 'to sum up|-|總結|To sum up, we need more time.|總結，我們要多一點時間。', 'that reminds me|-|令我想起|That reminds me, I must call Dad.|說起來，我要打電話給爸爸。', 'as I was saying|-|說回剛才|As I was saying, it is too late.|說回剛才，太晚了。'] },
      { n: '提議', w: ['how about|-|不如|How about a cup of tea?|不如喝茶？', 'might as well|V|不如索性|We might as well walk.|不如走路吧。', 'had better|V|最好|You had better call her.|你最好打電話給她。', 'come up with|V|想到|She came up with a plan.|她想到一個計劃。', 'draw up|V|草擬|They drew up a contract.|他們草擬了合約。', 'go over|V|從頭看一次|Let us go over the figures.|我們從頭對一次數字。', 'put off|V|拖延；改期|Do not put it off again.|不要再拖延。', 'think over|V|想清楚|Think it over tonight.|今晚想清楚吧。'] },
      { n: '回應別人想法', w: ['I see your point|-|我明白你說什麼|I see your point, but I disagree.|我明白你說什麼，但我不同意。', 'on the same page|C|想法一致|We are finally on the same page.|我們終於想法一樣。', 'fingers crossed|-|希望順利|Fingers crossed for tomorrow.|希望明天順利。', 'go for it|-|去吧；試吧|If you want the job, go for it!|你想要那份工作，就去吧！', 'count on|V|可靠|You can count on me.|你可以靠我。', 'clarify|V|說清楚|Can you clarify the last part?|可以說清楚最後那部分嗎？', 'brainstorm|V|集思廣益|We brainstormed for an hour.|我們集思廣益了一個小時。', 'disagree|V|不同意|I disagree with that.|我不同意。'] }
    ],
    ea: { t: '有沒有 not', tip: ['有沒有 not', "can 很小聲，接着的動作才大聲。can't 就是自己大聲。聽不到詞尾的 t 沒關係，聽哪個字大聲。"], lb: ['慢慢讀', '平時讀'], s: [
      ['I|can come|on Friday.', ["I can't come on Friday.", 'I came on Friday.'], '我星期五可以來。', "can:M+COME:V=c'n COME"],
      ['I|can\'t come|on Friday.', ['I can come on Friday.', 'I could come on Friday.'], '我星期五來不了。', "CAN'T:V+come:M=CAN'T come"],
      ['She|can drive|a bus.', ["She can't drive a bus.", 'She had to drive a bus.'], '她會開巴士。', "can:M+DRIVE:V=c'n DRIVE"],
      ['We|can\'t hear|you.', ['We can hear you.', "We can't hear him."], '我們聽不到你。', "CAN'T:V+hear:M=CAN'T hear"],
      ['He|didn\'t tell|me.', ['He did tell me.', "He'd tell me."], '他沒有告訴我。', "DID:V+not:V=didn't"],
      ['There|isn\'t|any more rice.', ["There's some more rice.", 'Is there any more rice?'], '沒有飯了。', "is:V+NOT:V=isn't"],
      ['You|shouldn\'t|worry.', ['You should worry.', "You shouldn't hurry."], '你不用擔心。', "should:V+NOT:V=shouldn't"],
      ['I|can see it,|but|I|can\'t reach it.', ["I can't see it, but I can reach it.", 'I can see it, and I can reach it.'], '我看見，但拿不到。', "SEE:V+CAN'T:V=SEE … CAN'T"]] },
    he: { t: '改開會時間', pic: 'calendar people', who: ['Ana', 'Leo', 'Dina'], fa: ['f1', 'boss', 'f2'], vo: 'fmg', b: `
A>Can we move Thursday's meeting? I've got a school thing.=星期四的會議可以改嗎？我要去學校。
B>Sure. What about Friday morning?=好啊。星期五早上呢？
C>I'm at the dentist till eleven.=我要看牙醫，到十一點。
A>Friday afternoon, then? Say, two o'clock?=那麼星期五下午？兩點？

B>Works for me. Same room?=我可以。同一間房間？
A>No, they're painting it. Let's use the small one upstairs.=不行，那間在髹油。用樓上那間小的。
C>The one with no windows? It gets so hot in there.=沒有窗的那間？裏面很悶熱的啊。
A>I'll bring a fan, and ice cream.=我帶一把風扇，還有雪糕。

C>Now I'm happy. Should I invite the Osaka team?=那我就開心了。要不要也叫大阪那隊？
A>Not this time. I just want the three of us to go over the numbers.=這次不用。只有我們三個核對一次數字就可以。
B>And who's taking notes?=那麼誰做紀錄？
A>Whoever's last through the door.=誰最遲進房間，就誰做。`,
      q: [['他們在談什麼？', '改開會時間', '找新辦公室', '約牙醫', 0], ['改到什麼時候？', '星期五下午兩點', '星期四', '星期五早上十一點', 3], ['房間有什麼問題？', '沒有窗，很熱', '太吵', '太遠', 6], ['誰做紀錄？', '最遲進來的那個', 'Leo', '大阪那隊', 11]],
      nx: ['A>Great. Can everyone check their figures before then?=好。大家可以在之前核對一次自己的數字嗎？', ['Will do.=好，會做。', 'I like the small room.=我喜歡那間小房間。', "It was two o'clock.=那就兩點。"]] },
    me: { t: '老闆的吩咐', k: 'vm', from: 'Mr Hart', tm: '0:36', vo: 'n', b: `
Morning, Sam. It's Mr Hart. I'm stuck on the train, so listen carefully.=早安 Sam，我是 Hart 先生。我困在火車上，所以聽清楚。
The visitors from Lundo are coming at half past ten, not eleven.=Lundo 的訪客十點半到，不是十一點。
There'll be five of them, so put us in the big room.=他們有五個人，所以安排大房間。
Print twelve copies of the report, in colour, please.=報告印十二份，要彩色。
Oh, and one of them can't eat nuts, so no peanut biscuits!=還有，其中一個不可以吃果仁，不要放花生餅！
If I'm not there by then, just start without me.=如果我到時還沒到，你們先開始。`,
      f: [['幾點到', '10:30', '11:00', '10:13', 1], ['多少個訪客', '五個', '十二個', '十個', 2], ['印多少份', '12 份', '20 份', '5 份', 3], ['不可以有什麼', '花生餅', '咖啡', '彩色紙', 4]] }
  });

  /* ═════ 第 41 站 睇戲 ═════ */
  S(41, {
    st: { n: '看電影', can: '看英文電影、英文劇，跟得上劇情，笑得出他們的笑話。', st: [45], art: 's41',
      more: ['whaddaya、shoulda、gotcha 聽起來是怎樣', '「早知道就」「本來要」怎樣推動劇情', '開字幕、關字幕怎樣練耳'] },
    tr: { n: '看場面', idea: '電影裏的短句，字典很難查。不要只看那句話，要看場面：誰說、在哪裏、剛剛發生什麼事。警察大叫 Freeze，一定不是叫你結冰。',
      ex: ['The officer shouted, "*Freeze!* Put your hands up!"', '警察叫你舉高手：即是不准動。', 'officer shouted|Put your hands up'],
      l: [
        { n: '警匪、動作', s: [
          ['"*Beat it!*" yelled the shopkeeper, and the boys ran away.', '「走開！」店主大叫，那羣男孩就走了。', ['走開', '打它', '跟拍子'], 'ran away', '叫完那羣男孩就走：即是趕人走。'],
          ['"*Duck!*" she screamed, as a plate flew over his head.', '「蹲下！」她大叫，有一隻碟子在他頭上飛過。', ['蹲下', '有一隻鴨', '吃飯'], 'flew over his head', '有東西飛過來，不會在說鴨子：是叫他蹲下。'],
          ['"*I\'m in*," said the thief. "When do we start?"', '「我加入，」賊人說：「什麼時候開始？」', ['我加入', '我回了家', '我先走'], 'When do we start', '問什麼時候開始：即是肯加入。'],
          ['"Your hair is wet. *You\'re busted*," said Mum. "You went swimming."', '「你的頭髮是濕的。捉到你了，」媽媽說：「你去了游泳。」', ['捉到你了', '你很漂亮', '你病了'], 'hair is wet|You went swimming', '有證據：即是被人捉到。'],
          ['"Go, go! *I\'ve got your back*," he said, watching the door behind her.', '「走啊！我掩護你，」他說，一直望着她後面的門。', ['我保護你', '我拿了你的袋子', '我背痛'], 'watching the door behind her', '他看着後面：即是保護她。'],
          ['"*Step on it!*" he told the driver. "They\'re right behind us!"', '「踩盡油門！」他和司機說：「他們就在後面！」', ['快點開車', '踩死他', '下車'], 'right behind us|driver', '有人追，叫司機踩油門：即是快點。']] },
        { n: '家、感情', s: [
          ['"*Cut it out!*" said Dad. "No fighting in the car."', '「停手！」爸爸說：「車裏不准打架。」', ['停手', '剪低它', '切開它'], 'No fighting', '不准打架：即是叫他們停手。'],
          ['"Come on, *spill it*. Who did you have dinner with?"', '「快點說出來，你和誰吃飯？」', ['快點說', '打翻它', '吃光它'], 'Who did you have dinner with', '在等你回答：叫你說出秘密。'],
          ['"*Take it back!*" she cried. "I am not a liar!"', '「收回那句話！」她大叫：「我沒有說謊！」', ['收回那句話', '取回家', '退貨'], 'not a liar', '被人說他說謊：叫對方收回那句話。'],
          ['"If Mum calls, *cover for me*. Say I\'m at the library."', '「媽媽打電話來就幫我掩飾，說我在圖書館。」', ['幫我隱瞞', '幫我蓋被子', '代我付錢'], "Say I'm at the library", '叫你說謊：即是幫他掩飾。'],
          ['"*Break a leg*," he whispered, as she walked onto the stage.', '「祝你成功，」他小聲說，她就走上台。', ['祝你好運', '跌斷腳', '踢她'], 'walked onto the stage', '上台表演前的祝福，不是真的想你斷腳。'],
          ['"It\'s over, Jack. *I\'ve had it* with your lies."', '「完了，Jack。我受夠你的謊話。」', ['我受夠了', '我拿到了', '我吃了'], "It's over|your lies", '分手的時候說：即是受夠了。']] }] },
    tx: [
      { k: 'subs', t: '夜車', head: 'NIGHT TRAIN', sub: 'Scene 12', who: ['Rae', 'Cole'], pic: 'train moon', vo: 'gm', b: `
A>S You|V 're|C late.|V Did|S anyone|V follow|O you?=你遲到。有沒有人跟着你？
B>- No.|S I|V changed|O trains|M twice.|V Where's|S the bag?=沒有。我轉了兩次車。袋子呢？
A>- *Not so fast*.|S You|V were supposed to come|M alone.=先等一下。你本來應該一個人來。
B>S I|V am|C alone.=我是一個人。
A>- Then|V who's|S the man in the grey hat?=那麼戴灰帽子的那個男人是誰？
B>V Don't look.|S He|V 's|C a cop.=不要看。他是警察。
A>S You|V *set me up*!=你出賣我！
B>- No!|S He|V 's|A after both of us.|V Get off|M at the next stop|- and|V *act*|C normal.=不是！他要捉我們兩個。下個站下車，假裝沒事。
A>- And|S you?=那麼你呢？
B>S I|V 'll buy|O you|O some time.|V Go!=我幫你拖延時間。走！`,
        w: [['Not so fast', 41, ['先等一下', '太快了', '走快一點'], 'supposed to come alone', '她發現不對勁，不肯交袋子：叫你先別急。'], ['set me up', 25, ['設局害我', '幫我開張', '扶起我'], "He's a cop", '帶了警察來：即是設局。'], ['act', 8, ['假裝', '法例', '第一幕'], "Don't look", '有警察望着：叫她假裝沒事。']],
        q: [['戴灰帽子的是誰？', '警察', '她朋友', '車長', 5], ['Rae 以為 Cole 做了什麼？', '出賣她', '遲到', '偷了袋子', 6], ['Cole 叫她怎樣做？', '下個站下車', '跳車', '報警', 7]] },
      { k: 'subs', t: '最後一班船', head: 'THE LAST FERRY', sub: 'Scene 40', who: ['Mina', 'Theo'], pic: 'boat heart', vo: 'fn', b: `
A>S You|V came|A back.=你回來了。
B>S The boat|V leaves|M in ten minutes.|S I|V wanted to say|O something|M first.=船十分鐘後開。我想先說幾句話。
A>S You|V should have said|O it|M three years ago.=你三年前就應該說。
B>S I|V know.|S I|V was|C scared.=我知道。我那時很害怕。
A>C Scared of what?=怕什麼？
B>M Of this.|M Of you looking at me like that.=怕這一刻。怕你這樣望着我。
A>S I|V 'm getting married,|- Theo.=我要結婚了，Theo。
B>S I|V know.|S I|V got|O the invitation.|S It|V 's|C very *tasteful*.=我知道。我收到請帖，很有品味。
A>V Don't *make me laugh*.=不要逗我笑。
B>S It|V 's|C the only thing I was ever good at.=我一生只會做這件事。
A>V *Miss*|O the boat.|- Please.=不要坐那班船，求你。`,
        w: [['tasteful', 14, ['有品味', '很好吃', '很貴'], 'the invitation', 'taste 是味道、品味，＋ ful：有品味。說的是請帖。'], ['make me laugh', 7, ['逗我笑', '笑我', '弄哭我'], "the only thing I was ever good at", 'make 人 ＋ 動作：令我笑。'], ['Miss', 8, ['錯過（不要坐）', '掛念', '小姐'], 'The boat leaves in ten minutes', 'miss 可以是掛念。說船，就是「錯過它」。']],
        q: [['Theo 三年前做錯什麼？', '沒有說出真心', '沒有來婚禮', '遲了坐船', 2], ['Mina 快要做什麼？', '結婚', '坐船', '搬家', 6], ['最後 Mina 想 Theo 怎樣？', '留下', '快點走', '去婚禮', 10]] },
      { k: 'subs', t: '七個人吃飯', head: 'SEVEN AT THE TABLE', sub: 'Episode 3', who: ['Danny', 'Mum'], pic: 'bowl fire', vo: 'mg', b: `
A>- Mum,|M before you *freak out*,|S the kitchen|V is|C fine.=媽，你還沒發瘋之前聽着，廚房沒事。
B>V Why wouldn't|S the kitchen|V be|C fine?=廚房為什麼會有事？
A>S There|V was|C a tiny fire.=有一場很小的火。
B>C A fire?=火？
A>C Tiny!|S Grandpa|V *put it out*|M with the soup.=很小而已！爺爺用湯把它弄熄了。
B>S That soup|V took|O me|O six hours!=那鍋湯我煮了六個小時！
A>S He|V says|N it needed more salt anyway.=他說反正也不夠鹹。
B>V Where is|S he?=他在哪裏？
A>V *Hiding*|A in the bathroom.|S He|V says|N he'll come out when you're smiling.=躲在洗手間。他說你笑了才出來。
B>V Tell|O him|N I'm smiling.=跟他說我在笑。
A>S He|V says|N he can hear that you're not.=他說聽得出你沒有笑。`,
        w: [['freak out', 41, ['非常激動', '走出去', '睡着'], 'the kitchen is fine', '有壞消息要說，先叫媽媽不要這麼激動。'], ['put it out', 25, ['弄熄它', '放它出去', '拿出來'], 'a tiny fire|with the soup', 'out 是沒有了：把火弄得沒有了。'], ['Hiding', 26, ['躲起來', '洗澡', '在唱歌'], "come out when you're smiling", '要等媽媽笑才肯出來：即是躲起來。']],
        q: [['廚房發生了什麼事？', '着火了', '進了水', '有賊', 2], ['爺爺怎樣弄熄火？', '倒湯下去', '用水', '打電話叫人', 4], ['爺爺為什麼不出來？', '怕媽媽生氣', '在洗澡', '肚子餓', 8]] },
      { k: 'op', t: '一集看兩次', from: 'SCREEN TIME', head: 'I Watch Everything Twice', who: 'Nadia Frost', pic: 'film', b: `
S My children|V think|N I'm mad.=我的子女覺得我瘋了。
S I|V watch|O every episode|M two times:|M once for the story, and once for my ears.=每集我看兩次：一次看故事，一次練耳。

M The first time,|S I|V keep|O the subtitles|C on|- and|V just enjoy|O it.=第一次，開着字幕，只享受。
M The second time,|S I|V turn|O them|C off.=第二次，關掉它。
M Suddenly|S the actors|V speak|M faster,|- or|S so|V it seems.=突然演員好像說得快了。
- But|S I|V already know|N who did it,|- so|S my brain|V is|C free to listen.=但我已經知道誰是兇手，所以腦袋有空聽。

S You|V start to notice|O small things:|O "gonna", "dunno", a laugh, a *pause*.=你會開始留意到細微的東西：gonna、dunno、一聲笑、一下停頓。
S Real people|V *swallow*|O half their words,|- and|S nobody at school|V ever told|O me.=真人會吞了一半的字，學校從來沒有人告訴我。

S My daughter|V asked|O me|N why I don't just learn from a book.=我的女兒問我為什麼不看書學。
S I|V do,|S I|V said.|- But|S books|V never *mumble*.=我說有啊。不過書本從來不會說話含糊。`,
        w: [['pause', 13, ['停頓', '那隻爪', '那首歌'], 'a laugh', '和笑聲排在一起：都是說話中間的細微東西。'], ['swallow', 35, ['吞了', '寫下', '大聲說'], 'half their words', '好像吞食物那樣吞掉那些字：即是沒有讀出來。'], ['mumble', 15, ['說話含糊', '唱歌', '賣書'], 'swallow half their words|books never', '真人會吞字，but 書就不會：即是含糊地說。']],
        q: [['她為什麼看兩次？', '一次看故事，一次練耳', '忘記劇情', '子女要看', 1], ['第二次有什麼不同？', '關掉字幕', '開大聲一點', '跳着看', 3], ['書和真人有什麼分別？', '書不會含糊', '書便宜一點', '真人說得慢', 9]] },
      { k: 'subs', t: '九號房', head: 'ROOM 9', sub: 'Part 1', who: ['Inspector', 'Mr Finch'], pic: 'key bed', vo: 'gm', b: `
A>S You|V were|C the last person to see her,|- weren't you?=你是最後一個看見她的人，對嗎？
B>S I|V *served*|O her|O tea|M at ten.|S She|V was|C fine.=我十點送了茶給她。她好端端的。
A>C Fine?|S Her friend|V says|N she was crying.=好端端？她的朋友說她在哭。
B>S People|V cry|A in hotels,|- Inspector.|S It|V 's|C the wallpaper.=人們在酒店會哭的，督察。是牆紙害的。
A>- *Very funny*.|V What did|S you|V do|M after that?=很好笑啊。之後你做了什麼？
B>S I|V locked|O the kitchen|- and|V went|A to bed.=我鎖了廚房就去睡。
A>S That|V 's|C strange.|S The kitchen|V was|C open|M this morning.=那就奇怪了。今早廚房是開着的。
B>- Then|S someone|V must have had|O a key.=那麼一定是有人有鑰匙。
A>S Someone|V did.|S It|V was|A in your pocket.=是有人有。鑰匙就在你的袋子裏。
B>S I|V 'd like to call|O my *lawyer*.=我想打電話給我的律師。`,
        w: [['served', 8, ['送上', '服兵役', '開球'], 'tea at ten', '酒店員工送茶給客人：serve。'], ['Very funny', 36, ['一點也不好笑', '真的很好笑', '很奇怪'], "It's the wallpaper", '在查案，他還開玩笑：督察說反話。'], ['lawyer', 24, ['律師', '媽媽', '醫生'], 'in your pocket|Inspector', '被督察發現有鑰匙：要找律師。']],
        q: [['Inspector 在做什麼？', '查案', '訂房', '喝茶', 2], ['哪裏不對勁？', '今早廚房開着', '那杯茶不見了', '牆紙壞了', 6], ['鑰匙在哪裏？', 'Finch 的袋子', '廚房', '他朋友那裏', 8]] }
    ],
    wd: [
      { n: '電影電視', w: ['episode|O|一集|I watched three episodes last night.|我昨晚看了三集。', 'subtitle|O|字幕|Can you turn on the subtitles?|可以開字幕嗎？', 'trailer|O|預告片|The trailer was better than the film.|預告片比電影好看。', 'comedy|O|喜劇|We watched a comedy together.|我們一起看了喜劇。', 'thriller|O|驚慄片|I cannot sleep after a thriller.|我看完驚慄片睡不着。', 'villain|S|奸角|The villain has a white cat.|那個奸角有一隻白貓。', 'detective|S|偵探|The detective found a hair.|那個偵探找到頭髮。', 'ending|S|結局|The ending made me cry.|那個結局令我哭。'] },
      { n: '動作', w: ['scream|V|尖叫|She screamed when she saw it.|她看見時尖叫。', 'hide|V|躲起來|The cat hides under the bed.|貓躲在牀底。', 'chase|V|追|The dog chased the bus.|狗追着巴士。', 'escape|V|逃走|Two lions escaped last night.|昨晚走失了兩隻獅子。', 'grab|V|抓；快手拿|Grab your coat, we are late!|快拿外套，我們遲了！', 'nod|V|點頭|He nodded and said nothing.|他點了一下頭，什麼都沒有說。', 'stare|V|定睛看|Why is he staring at us?|他為什麼定睛望着我們？', 'swallow|V|吞|Swallow the tablet with water.|用水吞藥。'] },
      { n: '查案', w: ['clue|O|線索|The police found a new clue.|警察找到新線索。', 'suspect|S|疑犯|The suspect ran away.|疑犯逃走了。', 'witness|S|證人|A witness saw a red car.|有個證人看見紅色車。', 'innocent|C|清白|He says he is innocent.|他說自己清白。', 'lawyer|S|律師|My lawyer will call you.|我的律師會打電話給你。', 'weapon|O|武器|Nobody found the weapon.|沒有人找到武器。', 'arrest|V|拘捕|They arrested three men.|他們拘捕了三個男人。', 'confess|V|招認|She confessed to everything.|她全部招認了。'] },
      { n: '電影裏經常聽到', w: ['freak out|V|非常激動|Do not freak out, but there is a spider.|不要激動，不過有一隻蜘蛛。', 'watch out|-|小心|Watch out! The floor is wet.|小心！地面是濕的。', 'calm down|V|冷靜|Calm down and tell me everything.|冷靜一點，全部說給我聽。', 'cut it out|-|停手；別鬧了|Cut it out, you two!|你們兩個別鬧了！', 'trust me|-|相信我|Trust me, it works.|相信我，可以的。', 'supposed to|V|應該；本來要|You are supposed to knock first.|你應該先敲門。', 'no matter what|-|無論點都|I will love you no matter what.|無論怎樣我都愛你。', 'what if|-|如果……怎麼辦|What if he finds out?|如果他發現了怎麼辦？'] }
    ],
    ea: { t: '整串黏在一起', tip: ['整串黏在一起', 'What are you 變 whaddaya，did you 變 didja，should have 變 shoulda。電影裏一秒就說完，因為幾個字黏成一塊。'], lb: ['慢慢讀', '平時讀'], s: [
      ['What are you|doing?', ['What did you do?', 'Where are you going?'], '你在做什麼？', 'What:O+are:V+you:S=whaddaya', 'What are you doing?', 'Whaddaya doing?'],
      ['Did you|see|that?', ['Do you see that?', 'Did he see that?'], '你有沒有看見？', 'Did:V+you:S=didja', 'Did you see that?', 'Didja see that?'],
      ['I|should have|known.', ['I should know.', "I shouldn't have known."], '我早就應該知道。', 'should:V+have:V=shoulda', 'I should have known.', 'I shoulda known.'],
      ['You|could have|told|me.', ['You could tell me.', "You couldn't have told me."], '你本來可以告訴我。', 'could:V+have:V=coulda', 'You could have told me.', 'You coulda told me.'],
      ['Would you|help|me?', ['Would he help me?', 'Will they help me?'], '你可以幫我嗎？', 'Would:V+you:S=wouldja', 'Would you help me?', 'Wouldja help me?'],
      ["I've|got you|now.", ["I've got two now.", 'I forgot you now.'], '捉到你了。', 'got:V+you:O=gotcha', "I've got you now.", "I've gotcha now."],
      ['Why|don\'t you|ask|him?', ["Why didn't you ask him?", "Why don't you ask her?"], '你不如問他？', "don't:V+you:S=dontcha", "Why don't you ask him?", "Why dontcha ask him?"],
      ['Get|out of|here!', ['Get him out of there!', 'Get out there!'], '走啊！', 'out:A+of:A=outta', 'Get out of here!', 'Get outta here!']] },
    he: { t: '看電影插嘴', pic: 'film chair', who: ['女兒', '爸爸'], fa: ['f1', 'boss'], vo: 'gn', b: `
A>Dad, you've missed the best bit! He's not dead!=爸，你錯過了最好看的部分！他沒有死！
B>Who's not dead? I only went to make tea.=誰沒有死？我只去泡茶而已。
A>The brother. He was hiding on the boat the whole time.=那個哥哥。他一直躲在船上。
B>Wait, the one with the beard?=等等，有鬍鬚的那個？

A>No, that's the doctor. The beard's fake, by the way.=不是，那個是醫生。順便說，那些鬍鬚是假的。
B>I knew it! So who took the money?=我就知道！那麼誰拿了錢？
A>Nobody knows yet. But the sister keeps looking at the piano.=還沒有人知道。但那個妹妹不停望着鋼琴。
B>Ah. It's always in the piano.=哦，永遠都是藏在鋼琴裏。

A>Shall I go back ten minutes?=要不要我倒回十分鐘？
B>No, no. Leave it. I like guessing.=不用不用，由它。我喜歡猜。
A>You'll fall asleep anyway, like last time.=你反正都會睡着，好像上次那樣。
B>I wasn't asleep. I was listening with my eyes closed.=我沒有睡。我是閉着眼睛在聽。`,
      q: [['他們在做什麼？', '看電影', '賺錢', '坐船', 0], ['電影裏，誰其實沒有死？', '那個哥哥', '那位醫生', '那個妹妹', 2], ['爸爸猜錢在哪裏？', '鋼琴裏面', '船上', '茶壺裏', 7], ['爸爸為什麼不用倒回去？', '他喜歡猜', '他想睡', '他看過了', 9]],
      nx: ['A>Shh! Here comes the doctor. Do you think he did it?=噓！醫生來了。你覺得是不是他做的？', ["No way. He's too nice.=不可能，他太好人了。", 'Yes, two sugars, please.=好，兩粒糖，謝謝。', 'I saw the doctor on Monday.=我星期一看過醫生。']] },
    me: { t: '戲院熱線', k: 'vm', from: 'Star Cinema', tm: '0:45', vo: 'f', b: `
Thank you for calling Star Cinema. Here are tonight's films.=多謝致電 Star 戲院。以下是今晚的電影。
Night Train is showing in screen 3, at 6:40 and 9:15.=《Night Train》在三號院，6:40 和 9:15 兩場。
Please note that the 6:40 show is sold out.=請注意，6:40 那場賣光票。
The film is two hours long and has Chinese subtitles.=電影長兩個小時，有中文字幕。
Tickets are sixteen dollars, or nine dollars for students.=票價十六元，學生九元。
There's no food on sale tonight, so please eat before you come.=今晚沒有食物賣，請吃了東西才來。`,
      f: [['幾號影院', '3 號', '13 號', '9 號', 1], ['還有票的那場', '9:15', '6:40', '9:50', 2], ['成人多少錢', '$16', '$60', '$9', 4], ['今晚沒有什麼', '有食物賣', '字幕', '學生票', 5]] }
  });

  /* ═════ 第 42 站 清談節目 ═════ */
  S(42, {
    st: { n: '清談節目', can: '坐車聽英文節目，聽得懂他們在談什麼、哪裏好笑。', st: [46], art: 's42',
      more: ['英國音和美國音有什麼不同', '他們怎樣邊想邊說', '每天十分鐘，自己怎樣練下去'] },
    tr: { n: '英美兩個名', idea: '英國和美國，很多東西叫法不同：flat 和 apartment、lift 和 elevator。看見不懂的叫法，看它用來做什麼，再回想你認識的那個。',
      ex: ['We live on the fifth floor, so I take the *elevator*.', '住五樓要坐的東西：升降機。英國叫 lift，美國叫 elevator。', 'on the fifth floor'],
      l: [
        { n: '家和街上', s: [
          ['Walk on the *sidewalk*, not on the road.', '走在行人路上，不要走馬路。', ['行人路', '馬路中間', '公園'], 'not on the road', '美國叫 sidewalk，英國叫 pavement。'],
          ['My *apartment* has two bedrooms and a tiny kitchen.', '我的單位有兩間房間和一個小廚房。', ['住宅單位', '公司部門', '約會'], 'two bedrooms|kitchen', '美國叫 apartment，英國叫 flat。'],
          ['Put the empty box in the *trash*.', '把空盒扔進垃圾桶。', ['垃圾桶', '冰箱', '火車'], 'empty box', '美國叫 trash，英國叫 rubbish。'],
          ["It's dark in here. Have you got a *torch*?", '這裏很黑，你有電筒嗎？', ['電筒', '毛巾', '地圖'], 'dark', '英國叫 torch，美國叫 flashlight。'],
          ["We need *gas*. The car won't start.", '我們要加油，車子開不了。', ['汽油', '煮食爐', '冷氣'], 'The car', '美國叫 gas，英國叫 petrol。'],
          ['Where are the *restrooms*? I need to wash my hands.', '洗手間在哪裏？我要洗手。', ['洗手間', '休息室', '餐廳'], 'wash my hands', '美國叫 restroom，英國叫 toilet。']] },
        { n: '吃、穿、放假', s: [
          ['He ate a whole packet of *crisps* before dinner.', '他吃飯前吃了整包薯片。', ['薯片', '牙籤', '湯'], 'packet|ate', '英國叫 crisps，美國叫 chips。'],
          ['Would you like a *cookie* with your tea?', '喝茶想吃曲奇嗎？', ['曲奇餅', '廚師', '枕頭'], 'with your tea', '美國叫 cookie，英國叫 biscuit。'],
          ["It's cold. Put on your *jumper*.", '很冷，穿上毛衣。', ['毛衣', '跳繩', '拖鞋'], 'cold|Put on', '英國叫 jumper，美國叫 sweater。'],
          ['The baby needs a new *diaper*.', '嬰兒要換尿片。', ['尿片', '日記', '名'], 'baby', '美國叫 diaper，英國叫 nappy。'],
          ["We're going to Spain for our summer *vacation*.", '我們暑假去西班牙。', ['假期', '疫苗', '工作'], 'summer|Spain', '美國叫 vacation，英國叫 holiday。'],
          ['In the *fall*, the leaves turn red.', '秋天葉子會變紅。', ['秋天', '跌倒', '瀑布'], 'leaves turn red', '美國叫 fall，英國叫 autumn。']] }] },
    tx: [
      { k: 'pod', t: '兩種英文', from: 'TWO KETTLES', head: 'Ep. 31: Words We Fight About', who: ['Nell', 'Hank'], pic: 'cup cup', vo: 'bm', b: `
A>- Hello, and welcome back to Two Kettles.|S I|V 'm|C Nell,|A in London.=大家好，歡迎回來 Two Kettles，我是倫敦的 Nell。
B>- And|S I|V 'm|C Hank,|A in Chicago.|- Today:|S the words we fight about.=我是芝加哥的 Hank。今天說：我們會吵架的那些字。
A>M Last week|S I|V told|O Hank|N my flat was cold.|S He|V thought|N my car had a problem.=上星期我和 Hank 說我的 flat 很冷，他以為我的車壞了。
B>M Well,|S a flat|V is|C a tyre with no air!|- Then|S you|V said|N you'd put on a *jumper*.=flat 是沒有氣的車胎嘛！然後你還說要穿一件 jumper。
A>- Yes.|C A warm one,|M with buttons.=對啊，暖烘烘，有鈕扣的那種。
B>M To me,|S a jumper|V is|C a dress.|S I|V was|C so *confused*.=對我來說 jumper 是一條裙子。我真的很混亂。
A>- So|S here's|O our rule.|M If you don't know a word,|V just ask:|O "What do you use it for?"=所以我們有一條規則。不懂那個字，就問：「用來做什麼的？」
B>S It|V works|A in any kind of English,|M *even hers*.=什麼英文都可以用，連她那種也可以。`,
        w: [['jumper', 42, ['毛衣', '跳樓機', '運動員'], 'my flat was cold|A warm one', '很冷，穿一件暖的、有鈕扣的：英國人把毛衣叫做 jumper。'], ['confused', 26, ['混亂', '開心', '很冷'], 'a jumper is a dress', '同一個字，兩個意思：弄得他很混亂。'], ['even hers', 12, ['笑她的英文怪', '她最厲害', '她不會英文'], 'any kind of English', '「連她那種也可以」：他們開玩笑，笑對方的英文。']],
        q: [['這集說什麼？', '英美用字不同', '怎樣保暖', '怎樣修車', 1], ['Nell 說的 flat 是什麼？', '她住的單位', '爆了的車胎', '一條裙子', 2], ['不懂那個字，他們叫你怎樣問？', '用來做什麼', '怎樣拼寫', '哪國的字', 6]] },
      { k: 'pod', t: '星期日睡不着', from: 'SLOW MORNING', head: 'Ep. 8: Why Sunday Nights Are Hard', who: ['Nell', 'Dr Abe'], pic: 'moon clock', vo: 'bn', b: `
A>- So,|- Dr Abe,|V why can't|S I|V sleep|M on Sunday nights?=那麼，Abe 醫生，為什麼我星期日晚經常睡不着？
B>- Ha.|S You|V 're not|C alone.|- I mean,|S half my patients|V say|O the same thing.=哈，不只你。我的意思是，我一半病人也這樣說。
A>V Is|S it|M because we're worried about Monday?=是不是因為擔心星期一？
B>M Partly.|- But mostly|S it|V 's|M because you slept till noon on Sunday.=有一點關係。但主要是因為你星期日睡到中午。
B>S Your body clock|V is *sort of* sitting|A in another country.=你的生理時鐘，可以說在另一個國家。
A>- So,|- no more *lie-ins*?=那麼以後不可以睡懶覺了？
B>M Well,|S an hour|V is|C fine.|S Three|V is|C like flying to Tokyo and back.=一個小時沒問題。三個小時就好像飛去東京再飛回來。
A>- Oh dear.|- What about|S a nap?=哎呀。那麼睡午覺呢？
B>O Twenty minutes,|M *tops*.|M Before three o'clock.=最多二十分鐘，三點之前。
A>S My cat|V does|O sixteen hours.=我的貓睡十六個小時。
B>S Your cat|V doesn't have|O a boss.=你的貓沒有老闆。`,
        w: [['sort of', 10, ['可以說', '一種', '分類'], 'in another country', '不是真的坐在外國：sort of 是「可以這樣說」。'], ['lie-ins', 33, ['睡午覺', '說謊', '坐下'], 'slept till noon', 'lie 是躺下，in 是留在這裏：早上不起牀。'], ['tops', 15, ['最多', '那件衣服', '山頂'], "Twenty minutes|Before three o'clock", '醫生給上限：最多二十分鐘。']],
        q: [['為什麼星期日晚睡不着？', '星期日睡得太晚', '喝咖啡', '貓太吵', 3], ['午覺最多睡多久？', '二十分鐘', '一個小時', '三個小時', 8], ['「飛去東京」是在說什麼？', '睡太久好像有時差', '他要去旅行', '他住在東京', 6]] },
      { k: 'pod', t: '沙灘電話', from: 'TWO KETTLES', head: 'Ep. 12: The Phone on the Beach', who: ['Hank'], pic: 'phone sun', vo: 'm', b: `
A>- OK, so,|S this|V happened|M to my neighbour,|- and I swear it's true.=好，這件事發生在我鄰居身上，我發誓是真的。
A>S She|V loses|O her phone|A on the beach,|- right?|- So|S she|V calls|O it.=她在沙灘不見了電話，對吧？所以她就打去自己的電話。
A>- And|S this tiny voice|V answers.|- "Hello?"|M Like,|C four years old.=有一把小小的聲音接聽：「喂？」好像四歲那樣。
A>- So|S she|V *goes*,|N "Hi, sweetie. Can I talk to your mum?"=她就說：「乖乖，我可以跟你媽媽說話嗎？」
A>- And|S the kid|V says,|N "She's swimming."=小孩說：「她在游泳。」
A>- "OK. What about your dad?"|- "He's under the sand."=「那麼爸爸呢？」「他在沙下面。」
A>M Now|S she|V 's *panicking*.|S She|V starts running|A up and down the beach.=她開始慌張，在沙灘跑來跑去。
A>- And then|S she|V sees|O a little girl,|M on the phone,|M sitting on her dad.=然後她看見一個小妹妹，正在聽電話，坐在爸爸身上。
A>S He|V 's buried|M up to his neck|- and|C *fast asleep*.=他被沙埋到頸，睡得很熟。`,
        w: [['goes', 8, ['話、說', '走去', '走了'], 'Can I talk to your mum', '後面跟着一句說話：說故事的時候，goes 即是 says。'], ['panicking', 26, ['很慌張', '很開心', '吃野餐'], "He's under the sand|running", '聽到爸爸在沙下面，當然很慌張。'], ['fast asleep', 17, ['睡得很熟', '睡得很快', '沒有睡'], 'buried up to his neck', 'fast 在這裏不是快：是「牢固」，睡得很熟。']],
        q: [['鄰居不見了什麼？', '電話', '女兒', '錢包', 1], ['她為什麼很慌張？', '以為小孩的爸爸出了事', '電話沒電', '下大雨', 5], ['爸爸其實怎樣？', '被沙埋着，睡着了', '在游泳', '回了家', 8]] },
      { k: 'mail', t: '怎樣練聽力', from: 'Two Kettles', sub: 'Five ways to listen better', b: `
- Hi friends,=各位朋友：
S Many of you|V write to say|N we speak too fast.|- Sorry!=很多人寫信來說我們說得太快。不好意思！
- Here's|O what works for our listeners.=以下是我們的聽眾覺得有用的方法。

- One.|V Listen|M once|M for the story.|V Don't *stop and start*.=一，先聽一次故事，不要停停開開。
- Two.|V Listen|M again|M with the words in front of you.|S This|V is|A where the magic happens.=二，對着文字再聽一次。奇妙的事就在這裏發生。
- Three.|V Pick|O one sentence|- and|V *say it along with* us.=三，選一句，跟着我們一起說。
- Four.|V Slow|O us|C down|M if you like.|S We|V won't be *offended*.=四，喜歡的話放慢我們。我們不會生氣。
- Five.|S Ten minutes every day|V beats|O an hour on Sunday.=五，每天十分鐘，比星期日一個小時好。

- And|M if you only catch half,|S that|V 's|C half more than last year!=如果你只聽到一半，已經比去年多了一半！
- Nell and Hank=Nell 和 Hank`,
        w: [['stop and start', 7, ['停停開開', '重新開始', '停止'], 'Listen once', '叫你一次聽完：不要聽一下停一下。'], ['say it along with', 25, ['跟着一起說', '沿路走', '抄下'], 'Pick one sentence', 'along 是「一直跟着」：和他們一起說。'], ['offended', 15, ['生氣', '開心', '說得慢'], "Slow us down|We won't", '你放慢他們，他們不介意：即是不會生氣。']],
        q: [['這封信說什麼？', '怎樣練聽力', '新節目時間', '怎樣錄音', 2], ['第二次聽要怎樣做？', '對着文字聽', '閉着眼聽', '不用再聽', 4], ['哪樣最有用？', '每天十分鐘', '星期日一個小時', '一次聽完', 7]] },
      { k: 'pod', t: '走遍整個英國', from: 'TWO KETTLES', head: 'Ep. 40: Sixty-One Days', who: ['Nell', 'Ida'], pic: 'shoe rain', vo: 'bg', b: `
A>S My guest today|V walked|M from the top of Britain|M to the bottom.|- Ida, why?=今天的嘉賓從英國最北走到最南。Ida，為什麼？
B>- Honestly?|S I|V lost|O a bet|M with my sister.=老實說？我和姐姐打賭輸了。
A>- You're kidding!|- How long|V did|S it|V take?=你開玩笑吧！用了多久？
B>M Sixty-one days.|- And|O four pairs of boots.=六十一天，還有四雙靴子。
A>- And|S what|V was|C the *toughest* bit?=哪段最辛苦？
B>- Not the hills.|S It|V was|C the second week.|S It|V rained|M *non-stop*,|- and|S I|V cried|A in a bus shelter.=不是那些山，是第二個星期。下足整個星期雨，我在巴士亭哭了。
A>S What|V kept|O you|C going?=什麼令你撐下去？
B>S An old man|V gave|I me|O a boiled egg.|S He|V didn't say|O a word.|V Just *handed it over*|- and|V got|A on his bus.=有一個老伯給了我一隻烚蛋。他一句話都沒有說，遞給我就上了巴士。
A>S That|V 's|C lovely.|- So,|V would|S you|V do|O it|M again?=很窩心。那麼你會再走一次嗎？
B>- Not for a million pounds.|- But|S I|V 'd love to find|O that man.=給我一百萬英鎊都不行。但我很想找到那個人。`,
        w: [['toughest', 26, ['最辛苦', '最漂亮', '最短'], 'I cried', '她在那個星期哭：即是最辛苦。'], ['non-stop', 33, ['沒有停過', '不停站', '一會兒'], 'It rained', 'non 是沒有，stop 是停：下雨下到沒有停過。'], ['handed it over', 35, ['遞了給我', '舉起手', '收回它'], 'gave me a boiled egg', 'hand 是一隻手，變成動作：用手遞給人。']],
        q: [['她為什麼要走？', '打賭輸了', '想減肥', '做慈善', 1], ['哪段最辛苦？', '第二個星期', '那些山', '最後一天', 5], ['她最想做什麼？', '找到老伯', '再走一次', '拿一百萬英鎊', 9]] }
    ],
    wd: [
      { n: '美國這樣叫', w: ['apartment|O|住宅單位（英 flat）|They bought an apartment.|他們買了單位。', 'elevator|A|升降機（英 lift）|We met in the elevator.|我們在升降機遇到。', 'sidewalk|A|行人路（英 pavement）|Do not park on the sidewalk.|不要停泊在行人路。', 'trash|O|垃圾（英 rubbish）|Take out the trash, please.|請倒垃圾。', 'vacation|O|假期（英 holiday）|I need a long vacation.|我要放長假。', 'cookie|O|曲奇餅（英 biscuit）|Who ate the last cookie?|誰吃了最後那塊曲奇？', 'sweater|O|毛衣（英 jumper）|She made me a sweater.|她織了一件毛衣給我。', 'fall|M|秋天（英 autumn）|We got married in the fall.|我們在秋天結婚。'] },
      { n: '做節目', w: ['podcast|O|聲音節目|I listen to a podcast every day.|我每天聽一個聲音節目。', 'listener|S|聽眾|A listener sent us a cake.|有一個聽眾寄了蛋糕給我們。', 'host|S|主持|The host asked good questions.|那個主持問得好。', 'guest|S|嘉賓；客人|Our guest today is a chef.|今天的嘉賓是一個廚師。', 'topic|O|話題|Let us change the topic.|我們轉個話題。', 'subscribe|V|訂閱|Please subscribe to our show.|請訂閱我們的節目。', 'headphones|O|耳筒|I lost my headphones.|我找不到耳筒。', 'recording|O|錄音|The recording is not very clear.|那個錄音不是很清楚。'] },
      { n: '邊說邊想', w: ['I mean|-|我的意思是|I mean, it is not bad.|我的意思是，不算差。', 'you know|-|你知道吧|It is, you know, a bit old.|它呢，你知道吧，有點舊。', 'sort of|M|有些像；可以說|I sort of like it.|可以說有點喜歡。', 'basically|M|簡單說|Basically, we lost.|簡單說，我們輸了。', 'honestly|M|老實說|Honestly, I do not care.|老實說，我無所謂。', 'to be fair|-|說句公道話|To be fair, he tried hard.|說句公道話，他很努力試過。', 'in that case|-|這樣的話|In that case, let us go now.|這樣的話，現在走吧。', 'the thing is|-|問題是|The thing is, I cannot swim.|問題是，我不會游泳。'] },
      { n: '說故事', w: ['guess what|-|你猜一下|Guess what? I got the job!|你猜怎樣？我請到了！', 'swear|V|發誓|I swear I saw a bear.|我發誓我看見熊。', 'bet|V|打賭；肯定|I bet he is late again.|我肯定他又遲到。', 'weird|C|古怪|I had a weird dream.|我做了古怪的夢。', 'hilarious|C|笑死人|His story was hilarious.|他的故事笑死人。', 'terrifying|C|恐怖|The flight was terrifying.|那程飛機很恐怖。', 'out of nowhere|M|突然彈出來|A dog ran out of nowhere.|有一隻狗突然彈出來。', 'happily|M|開開心心地|They lived happily together.|他們開開心心地住在一起。'] }
    ],
    ea: { t: '英國音、美國音', tip: ['一個字兩種口音', '英國人讀 water，t 很清楚。美國人讀得好像 d。兩個都對，聽慣就可以。'], lb: ['美國', '英國'], uk: 1, s: [
      ['Can I|have|some water?', ['Can I have some butter?', 'Can I have some more?'], '可以給我水嗎？', 'WAW·tuh:S+WAH·der:O=water'],
      ['I|can\'t|find|my glasses.', ['I can find my glasses.', "I can't find my classes."], '我找不到眼鏡。', "KAHNT:S+KANT:O=can't"],
      ["What's|your schedule|today?", ["What's your special today?", "What's the school today?"], '你今天有什麼安排？', 'SHED·yool:S+SKEJ·ool:O=schedule'],
      ["She's|having|a bath.", ["She's having a baby.", "She's halfway back."], '她在洗澡。', 'BAHTH:S+BATH:O=bath'],
      ["I'd|like|a tomato sandwich.", ["I'd like a potato sandwich.", 'I like tomato sandwiches.'], '我想要一份番茄三文治。', 'tuh·MAH·toe:S+tuh·MAY·doe:O=tomato'],
      ['Is|this|your car?', ['Is this your card?', 'Is that your cat?'], '這輛是不是你的車？', 'KAH:S+KARR:O=car'],
      ["It's|not|very hot.", ["It's not very hard.", "It's very hot."], '不是很熱。', 'HOT:S+HAHT:O=hot'],
      ["It's|better|with butter.", ["It's bitter with butter.", "It's better with water."], '加牛油好吃一點。', 'BET·uh:S+BED·er:O=better']] },
    he: { t: '幾點吃晚飯', pic: 'mic plate', who: ['Nell', 'Hank'], fa: ['f2', 'boss'], vo: 'bm', b: `
A>Right, Hank, settle something for me. What time is dinner?=好，Hank，幫我評評理。幾點吃晚飯？
B>Six o'clock. Five thirty if I'm hungry.=六點。肚子餓就五點半。
A>Five thirty! That's still the afternoon!=五點半！那時還是下午啊！
B>What time do you eat, then? Midnight?=那麼你幾點吃？半夜？

A>Eight, like a normal person. Half past, if there's football on.=八點，正常人就是這樣。有球賽看就八點半。
B>But then you go to bed on a full stomach.=那麼你就飽着肚子睡覺。
A>No, I stay up too late and eat toast.=不是，我會熬夜，再多吃一塊多士。
B>So you have two dinners. That explains a lot.=即是你吃兩頓晚飯。怪不得。

A>We asked our listeners, actually. The average was ten to seven.=其實我們問過聽眾，平均是六點五十分。
B>Ten to seven! So I'm closer.=六點五十！那麼我接近一點。
A>By twenty minutes. That's nothing.=差二十分鐘而已，不算數。
B>I'll take it. Toast for everyone!=我照樣當贏。請大家多吃多士！`,
      q: [['他們在爭論什麼？', '幾點吃晚飯', '哪隊球隊贏', '吃什麼好', 0], ['Hank 通常幾點吃？', '六點', '八點', '半夜', 1], ['Nell 熬夜的時候吃什麼？', '多士', '雞', '雪糕', 6], ['聽眾平均幾點吃？', '6:50', '7:10', '10:07', 8]],
      nx: ['A>So, same time next week?=那麼，下星期同一時間？', ['You bet. After dinner.=一定，吃完飯才來。', "It's a quarter past.=過了一刻鐘。", "I've never been there.=我從沒去過那裏。"]] },
    me: { t: '下集預告', k: 'pod', from: 'TWO KETTLES', head: 'Next week', who: ['Nell'], vo: 'b', b: `
That's all we've got time for. Thanks for listening.=時間到了，多謝收聽。
Next week, I'll be talking to a man who tastes tea for a living.=下星期我會訪問一個以試茶為生的男人。
He drinks two hundred cups a day. Yes, really.=他一天喝二百杯。對，真的。
We're moving, too. New episodes will come out on Wednesdays, not Fridays.=我們改了時間，新一集改為星期三出，不再是星期五。
If you've got a question for him, send us a voice message by Sunday.=如果有問題想問他，星期日之前傳一個語音口訊給我們。
The best one wins a very large teapot.=最好的問題，會贏到一個很大的茶壺。`,
      f: [['下集嘉賓', '試茶的人', '種茶的人', '做茶壺的人', 1], ['哪天出新一集', '星期三', '星期五', '星期日', 3], ['怎樣問問題', '傳語音口訊', '寫信', '打電話', 4], ['有什麼獎品', '大茶壺', '二百杯茶', '一張票', 5]] }
  });
})(window.ENG_ROUTE);
