/* ENG Studio 學習路線（第 2 部分教材）：6 站、估字 6 招、閱讀 30 篇、測試閱讀 2 篇、字庫 24 組
   全部文章、例句、解釋都係原創；人名、公司、電話都係虛構。

   閱讀 body 一行一句：  講者>角色 英文|角色 英文=中文
   - 角色同 data.js 一樣（S V O I C A N D M），- ＝連接字、招呼（冇顏色）
   - *字*  ＝要估嘅生字；空行＝分段；講者淨係對話同短訊先有（A 對方，B 你）
   w 估字：[字, 第幾招, [啱, 錯, 錯], 提示（文中原文，用 | 分開）, 解釋]
   q 問題：[問題, 啱, 錯, 錯, 答案喺第幾句（由 0 數起）]
   ⚠ 進度用編號儲存：可以改字，唔好掉轉次序 */
window.ENG_ROUTE = {
  goal: '看得懂英文 email、對話和文章',
  stations: [
    { n: '短訊', can: '收到英文短訊，知道別人想你做什麼。', st: [1, 2], art: 's1',
      more: ['分得出誰遲到、在哪裏等', '看得懂拿包裹、看醫生的通知', '認得出騙案短訊'] },
    { n: '告示', can: '走到哪裏都看得懂英文告示和通告。', st: [3, 4], art: 's2',
      more: ['知道什麼時候開門、為什麼關門', '火車改了月台、遲了多久', '停水、改路要點準備'] },
    { n: '對話', can: '聽到、看到對話，知道對方在問什麼。', st: [5, 6], art: 's3',
      more: ['酒店入住、餐廳下單', '跟醫生說哪裏不舒服', '打電話找人修理東西'] },
    { n: 'Email', can: '打開英文 email，找到重點和要做的事。', st: [7, 8], art: 's4',
      more: ['老闆什麼時候要、要什麼', '面試、訂房要帶什麼', '退款、改期怎樣選擇'] },
    { n: '通知信', can: '長句長信都拆得開，不會看漏條款。', st: [9], art: 's5',
      more: ['欠多少錢、什麼時候截止', '誰才符合資格', '改航班、維修有什麼選擇'] },
    { n: '文章', can: '看完一篇短文，能說出它想說什麼。', st: [10], art: 's6',
      more: ['一段段找大意', '分得出原因、結果和例外', '不懂的字，知道跳過還是停下'] }
  ],

  /* ───── 估字 6 招（每站一招，每招兩課） ───── */
  tricks: [
    { n: '很面熟', idea: '讀出聲音聽聽，很多英文你早已認識。數字、人名、時間也是線索。',
      ex: ['We have *tuna* sandwiches.', '讀出聲音：tuna ＝ 吞拿魚。', 'sandwiches'],
      l: [
        { n: '讀出聲音', s: [
          ['Do you want *toast* or noodles?', '你要多士還是麵？', ['多士', '白飯', '湯'], 'noodles', 'toast 讀出來就是「多士」，和麵一樣是吃的。'],
          ['This *sofa* is too big for my room.', '這張沙發放在我的房間太大了。', ['沙發', '衣服', '電話'], 'my room', 'sofa ＝「沙發」。放在房間裏，又會太大。'],
          ['I would like a *salad* and a coffee.', '我想要一個沙律和一杯咖啡。', ['沙律', '袋', '位'], 'a coffee', 'salad ＝「沙律」。和咖啡一起點，即是吃的。'],
          ['The hotel has a *buffet* on Sundays.', '那家酒店逢星期日有自助餐。', ['自助餐', '泳池', '會議'], 'hotel', 'buffet 讀出來像「布菲」，即是自助餐。'],
          ['He ran a *marathon* last year.', '他去年跑了一次馬拉松。', ['馬拉松', '公司', '車站'], 'ran', 'marathon ＝「馬拉松」，前面 ran 是「跑」。'],
          ['She put *cheese* on the bread.', '她把芝士放在麵包上。', ['芝士', '湯匙', '錢'], 'bread', 'cheese ＝「芝士」。放在麵包上的，多數是吃的。']
        ] },
        { n: '數字、人名先', s: [
          ['Flat 12B, 2 bedrooms, $15,000 a month. *Vacant* now.', '12B 室，兩個房間，每月 $15,000。現在空置。', ['沒有人住，可以立刻搬進去', '有人正在住', '已經賣了'], '$15,000 a month|now', '有單位、有月租，即是出租。寫「現在…」，即是可以搬進去。'],
          ['Dr. Lee, Tuesday, 3:15 p.m. *No food* after midnight.', '李醫生，星期二下午 3 點 15 分。半夜之後不要吃東西。', ['不要吃東西', '記得吃藥', '早點來'], 'Dr. Lee|after midnight', 'Dr. ＝醫生。看醫生之前，經常要空腹。'],
          ['Flight 208 to Tokyo, Gate 14. *Boarding* 10:20.', '208 航班去東京，14 號閘口，10 點 20 分登機。', ['登機', '下機', '吃飯'], 'Flight 208|Gate 14|10:20', '有航班、有閘口、有時間，就是幾點登機。'],
          ['Lunch set $58. Hot drinks *included*. Cold drinks $6 more.', '午餐 $58，包熱飲，凍飲加 $6。', ['已經包括', '賣光', '要另外付錢'], 'Cold drinks $6 more', '凍飲才要加錢，即是熱飲已經包括。'],
          ['Size M, 100% *cotton*, $199.', '中碼，100% 純棉，$199。', ['棉', '紅色', '日本製造'], 'Size M|100%', '有尺碼，即是衣服。100% 後面多數是布料。'],
          ['Open Monday to Friday. *Closed* on public holidays.', '星期一至五開。公眾假期休息。', ['不開門', '便宜一點', '開放時間延長'], 'Open Monday to Friday', '前面說什麼時候開，後面說例外：假期不開。']
        ] }
      ] },
    { n: '拆字', idea: '長字多數是由幾塊拼成的。認得中間那塊，就猜到整個字。',
      ex: ['The box is *unopened*.', 'un（未）＋ open（開）＋ ed ＝ 還沒開過。', ''],
      l: [
        { n: '前面加一件', s: [
          ['The door is *unlocked*. You can go in.', '門沒有鎖，你可以進去。', ['沒有鎖', '鎖緊了', '壞了'], 'You can go in', 'un（不、未）＋ locked（鎖）＝沒有鎖。'],
          ['Please *rewrite* your name. I can\'t read it.', '請再寫一次你的名字，我看不清楚。', ['再寫一次', '讀出來', '刪掉'], 'I can\'t read it', 're（再）＋ write（寫）＝再寫。'],
          ['I *dislike* coffee, so I drink tea.', '我不喜歡咖啡，所以喝茶。', ['不喜歡', '很喜歡', '經常喝'], 'so I drink tea', 'dis（不）＋ like（喜歡）＝不喜歡。'],
          ['This is a *non-smoking* room.', '這是不吸煙房間。', ['不准吸煙', '吸煙專用', '很多煙'], 'room', 'non（不是）＋ smoking（吸煙）＝不吸煙。'],
          ['Please *prepay* before you sit down.', '請在坐下之前付款。', ['先付錢', '晚一點才付', '不用付錢'], 'before you sit down', 'pre（預先）＋ pay（付錢）＝先付錢。'],
          ['The address is *incorrect*. Please check it again.', '那個地址不對，請再看一次。', ['不對', '全對', '很遠'], 'check it again', 'in（不）＋ correct（對）＝不對。']
        ] },
        { n: '後面加一件', s: [
          ['The *cleaner* comes every morning.', '清潔工每天早上來。', ['清潔工', '乾淨的房間', '洗衣機'], 'comes every morning', 'clean（清潔）＋ er（做的人）＝清潔工。'],
          ['This phone is *useless*. It can\'t call anyone.', '這部電話沒用，打不了電話給別人。', ['沒用', '好用', '很貴'], 'It can\'t call anyone', 'use（用）＋ less（沒有）＝沒用。'],
          ['Be *careful*. The floor is wet.', '小心，地面濕滑。', ['小心', '快點', '開心'], 'The floor is wet', 'care（留神）＋ ful（充滿）＝小心。'],
          ['This bag is *washable*. You can put it in the machine.', '這個袋子可以洗，可以放進洗衣機。', ['可以洗', '不可以洗', '用完即棄'], 'put it in the machine', 'wash（洗）＋ able（可以）＝可以洗。'],
          ['Your *payment* is late. Please send $300 today.', '你遲了付款，請今天寄 $300。', ['要付的錢', '包裹', '朋友'], 'send $300', 'pay（付錢）＋ ment（變成一樣東西）＝款項。'],
          ['I bring my own food in a *lunchbox*.', '我用飯盒帶自己的食物。', ['飯盒', '餐廳', '午餐時間'], 'food in a', 'lunch（午餐）＋ box（盒）＝飯盒。']
        ] }
      ] },
    { n: '看位置', idea: '一個字站在哪個位置，已經告訴你它是人、是動作、還是樣子。',
      ex: ['The *zib* is on the table.', '不用懂 zib：前面有 The，後面有 is，它一定是一樣東西。', 'The|is'],
      l: [
        { n: '是東西、是動作、是樣子', s: [
          ['The *janitor* is in the kitchen.', '那位清潔工在廚房。', ['一個人或者一樣東西', '一個動作', '一個樣子'], 'The|is', '前面有 The，後面有 is，站在主角的位置。（janitor ＝清潔工）'],
          ['She *mopped* the floor.', '她拖了地。', ['一個動作', '一個人或者一樣東西', '一個樣子'], 'She|the floor', '主角和對象中間，就是動詞的位置，還有 ed。（mopped ＝拖了地）'],
          ['The soup is *bland*.', '那碗湯沒有味道。', ['一個樣子', '一個動作', '一個人或者一樣東西'], 'is', 'is 後面就是「怎樣」。（bland ＝沒有味道）'],
          ['He gave me a *stapler*.', '他給了我一個釘書機。', ['一個人或者一樣東西', '一個樣子', '一個動作'], 'gave me a', 'a 後面跟一樣東西，而且是可以給人的。（stapler ＝釘書機）'],
          ['They *demolished* the old building.', '他們拆了舊樓。', ['一個動作', '一個樣子', '一個人或者一樣東西'], 'They|the old building', '主角後面、對象前面，有 ed。（demolished ＝拆了）'],
          ['I feel *dizzy*.', '我覺得頭暈。', ['一個樣子', '一個人或者一樣東西', '一個動作'], 'feel', 'feel 後面說感覺怎樣。（dizzy ＝頭暈）']
        ] },
        { n: '看它和誰在一起', s: [
          ['He ate three *dumplings*.', '他吃了三隻餃子。', ['餃子', '椅子', '朋友'], 'ate three', 'ate ＝吃了，後面一定是可以吃的東西。'],
          ['She is wearing a grey *cardigan*.', '她穿着一件灰色毛衣。', ['一件衣服', '一隻狗', '一間房間'], 'wearing', 'wearing ＝穿着，後面是可以穿的東西。'],
          ['Turn off the *stove* after you cook.', '煮完東西記得關爐。', ['爐', '電視', '水龍頭'], 'Turn off|cook', '煮完東西要關的，就是爐。'],
          ['She *poured* the tea into the cup.', '她把茶倒進杯子裏。', ['倒', '買', '洗'], 'the tea into the cup', '把茶從一個地方送到杯子裏面，就是倒。'],
          ['The *pilot* said we will land at six.', '機師說我們六點降落。', ['機師', '廚師', '醫生'], 'land', '會說幾點 land（降落）的，就是開飛機的那個人。'],
          ['He *whispered*, so nobody else heard him.', '他很小聲地說，所以沒有其他人聽到。', ['小聲地說', '大聲叫', '走得很快'], 'nobody else heard him', '沒有人聽到，即是很小聲。']
        ] }
      ] },
    { n: '路牌字', idea: 'but、so、because 這些小字是路牌：告訴你下一句轉彎還是直走。',
      ex: ['I am rich, but he is *poor*.', 'but ＝轉彎，後面和前面相反：他窮。', 'rich|but'],
      l: [
        { n: '轉彎：but、however', s: [
          ['The room is dark at night, but it is *bright* in the morning.', '房間晚上很暗，但是早上很亮。', ['明亮', '很暗', '很小'], 'dark|but', 'but 之後相反：dark（暗）對 bright（光）。'],
          ['He has a lot of money. However, his brother is *broke*.', '他很有錢，不過他弟弟沒有錢。', ['沒錢', '很有錢', '很高'], 'a lot of money|However', 'However ＝不過，後面相反。'],
          ['Although she is eighty, she is still *energetic*.', '雖然她八十歲，但是很有精力。', ['很有精力', '很累', '很老'], 'Although|eighty|still', 'Although ＝雖然，後半句跟你預期的相反。'],
          ['The lift is broken. Take the *escalator* instead.', '升降機壞了，改坐扶手電梯。', ['扶手電梯', '的士', '壞了的升降機'], 'lift|instead', 'instead ＝改用另一樣，也是可以上下樓的東西。'],
          ['My old phone was heavy, but this one is *light*.', '我的舊電話很重，但是這部很輕。', ['輕', '一盞燈', '重'], 'heavy|but', 'light 不只「燈」。和 heavy（重）相反，就是輕。'],
          ['Everyone was talking, but she stayed *silent*.', '人人都在說話，但是她沒有作聲。', ['沒有作聲', '說個不停', '很開心'], 'talking|but', '人人說話，她相反：靜。']
        ] },
        { n: '因果：because、so', s: [
          ['I was *exhausted* because I worked all night.', '我累極了，因為工作了一整晚。', ['累極了', '好精神', '很餓'], 'because I worked all night', '因為工作了一整晚，結果就是很累。'],
          ['It was *freezing*, so I put on two coats.', '冷極了，所以我穿了兩件外套。', ['冷極了', '熱極了', '正在下雨'], 'so I put on two coats', '所以穿兩件外套，原因就是冷。'],
          ['The road was *blocked*, so we had to walk.', '道路堵塞了，所以我們要走路。', ['堵住，車走不了', '很寬', '很新'], 'so we had to walk', '所以要走路，即是車過不了。'],
          ['He was *fired* because he was late every day.', '他被人解僱了，因為每天遲到。', ['被人解僱了', '升了職', '着火了'], 'because he was late every day', '經常遲到的結果，不會是升職。'],
          ['There is cold water here if you are *thirsty*.', '如果你口渴，這裏有冷水。', ['口渴', '很睏', '肚子餓'], 'water|if', '什麼情況要喝水？口渴。'],
          ['She is *furious* because you broke her phone.', '她很生氣，因為你弄壞了她的電話。', ['很生氣', '很開心', '很緊張'], 'because you broke her phone', '弄壞了電話，就會很生氣。']
        ] }
      ] },
    { n: '旁邊有答案', idea: '作者怕你不懂，經常會在旁邊解釋：逗號、括號、such as、which means。',
      ex: ['He is an *orphan*. He has no parents.', '第二句就是解釋：沒有父母，即是孤兒。', 'He has no parents'],
      l: [
        { n: '解釋在旁邊', s: [
          ['We sell *stationery*, such as pens and paper.', '我們賣文具，例如筆和紙。', ['文具', '水果', '車站'], 'such as pens and paper', 'such as ＝例如。筆和紙也是文具。'],
          ['She is a *vet*, a doctor for animals.', '她是獸醫，即是醫治動物的醫生。', ['獸醫', '老師', '病人'], 'a doctor for animals', '逗號後面就是解釋。'],
          ['Pay the *fare* (the money for the ride) here.', '在這裏付車資。', ['車費', '房租', '電費'], 'the money for the ride', '括號裏面就是解釋：坐車的錢。'],
          ['It is a *direct* flight, which means you don\'t change planes.', '是直航，即是不用轉機。', ['直航，不用轉機', '要轉機', '很貴'], 'which means|don\'t change planes', 'which means ＝即是。'],
          ['He is *bilingual*. He speaks Chinese and English.', '他懂兩種語言，會說中文和英文。', ['懂兩種語言', '很大聲', '很高'], 'speaks Chinese and English', '下一句就是解釋。'],
          ['Keep your *valuables* with you: money, phone and passport.', '貴重東西隨身帶着：錢、電話和護照。', ['貴重東西', '衣服', '垃圾'], 'money, phone and passport', '冒號後面列出來的，就是例子。']
        ] },
        { n: '用常識', s: [
          ['An *ambulance* took him to the hospital.', '救護車把他送到醫院。', ['救護車', '巴士', '飛機'], 'to the hospital', '送人去醫院的車。'],
          ['She blew out the *candles* on her birthday cake.', '她吹熄了生日蛋糕上的蠟燭。', ['蠟燭', '花', '名'], 'blew out|birthday cake', '生日蛋糕上面，要吹的東西。'],
          ['He cut his finger, so he put on a *plaster*.', '他弄傷了手指，所以貼了膠布。', ['膠布', '帽子', '鞋子'], 'cut his finger', '弄傷手指之後會貼的東西。'],
          ['Add some *salt* if the soup has no taste.', '如果湯沒有味道，就加點鹽。', ['鹽', '水', '冰'], 'the soup has no taste', '湯沒有味道，會加鹽。'],
          ['The baby fell asleep in the *stroller* while we walked.', '我們散步的時候，嬰兒在嬰兒車裏睡着了。', ['嬰兒車', '廚房', '課室'], 'baby|while we walked', '一邊走，嬰兒一邊睡，就是坐在嬰兒車裏。'],
          ['I dropped the glass and it *shattered*.', '我掉了杯子，它全碎了。', ['全碎了', '變乾淨', '弄丟了'], 'dropped the glass', '玻璃杯掉在地上會怎樣？']
        ] }
      ] },
    { n: '跳過還是停下', idea: '不懂的字不用每個都理會。問自己：沒有了它，我還知不知道要做什麼？',
      ex: ['The *gorgeous* cafe closes at five.', '你想知道幾點關門：five。gorgeous（漂亮）可以跳過。', 'closes at five'],
      l: [
        { n: '用不用理', two: 1, s: [
          ['The *magnificent* hotel is next to the station.', '那間宏偉的酒店在車站旁邊。', ['跳過也可以', '要停下來猜'], 'next to the station', '你想知道酒店在哪裏，答案是車站旁邊。magnificent（宏偉）只是讚它。'],
          ['Do not drink this. It is *poisonous*.', '不要喝這樣東西，有毒。', ['要停下來猜', '跳過也可以'], 'Do not drink this', '叫你不要喝的原因，很重要。（poisonous ＝有毒）'],
          ['We *sincerely* thank you for your help.', '我們衷心多謝你幫忙。', ['跳過也可以', '要停下來猜'], 'thank you for your help', '客氣的話，知道是多謝就夠了。（sincerely ＝衷心）'],
          ['Your room is *unavailable* tonight.', '你的房間今晚不能用。', ['要停下來猜', '跳過也可以'], 'Your room|tonight', 'is 後面就是重點：你的房間今晚怎樣？（unavailable ＝不能用）'],
          ['Meet me at the *rear* door at six.', '六點在後門等我。', ['要停下來猜', '跳過也可以'], 'door at six', '去錯門就找不到人。（rear ＝後面）'],
          ['It was an *absolutely* great film.', '那部電影真的很好看。', ['跳過也可以', '要停下來猜'], 'great film', 'great 已經說明了一切。absolutely 只是加強語氣。']
        ] },
        { n: '六招一起用', s: [
          ['The lift is *out of order*, so please use the stairs.', '升降機壞了，請走樓梯。', ['壞了', '很快', '在那邊'], 'so please use the stairs', '路牌字 so：所以要走樓梯，即是升降機用不了。'],
          ['Staff only. This area is *restricted*.', '只准員工進入。這裏閒人免進。', ['不是人人可以進', '很漂亮', '很多人'], 'Staff only', '旁邊有答案：只准員工。'],
          ['I can\'t *afford* this bag. It costs two months\' pay.', '我買不起這個袋子，它要我兩個月薪金。', ['買得起', '找到', '賣出'], 'can\'t|costs two months\' pay', 'can\'t ＋ 太貴，即是買不起。'],
          ['We are *understaffed*. Three workers left last week.', '我們人手不足，上星期走了三個人。', ['人手不足', '太多人', '很開心'], 'Three workers left', '拆字：under（低於）＋ staff（員工）＝人手不足。'],
          ['This ticket is *non-refundable*. You cannot get your money back.', '這張票不可以退款。', ['不可以退款', '可以退款', '免費'], 'cannot get your money back', '拆字加旁邊：non（不）＋ refund（退款）＋ able（可以）。'],
          ['He is *reluctant* to go, but his wife really wants to.', '他不太想去，但是他太太很想。', ['不太想', '很想', '已經去了'], 'but|really wants to', '路牌字 but：太太很想去，他就相反。']
        ] }
      ] }
  ],

  /* ───── 閱讀：每站 4 篇＋過關 1 篇 ───── */
  texts: [
    [ // 第 1 站 短訊
      { k: 'sms', t: '我會遲一點到。', who: 'Amy', pic: 'phone clock', b: `
A>S I|V am|C *running late*.=我會遲到。
A>S The bus|V is|C very slow|M today.=今天的巴士很慢。
B>- No problem.=沒問題。
B>S I|V am|A at the *entrance*,|A next to the lift.=我在入口，升降機旁邊。
A>V Is|S the restaurant|C full?=餐廳坐滿了嗎？
B>S It|V is|C busy,|- but|S our table|V is|C *reserved*.=很多人，但是我們的桌子留了。
A>- Great!|S I|V will be|A there|M in ten minutes.=好！我十分鐘後到。`,
        w: [['running late', 5, ['會遲到', '正在跑步', '很早到'], 'The bus is very slow|in ten minutes', '下一句就解釋：巴士很慢，十分鐘後才到。'],
          ['entrance', 5, ['入口', '餐牌', '老闆'], 'at the|next to the lift', '站在這裏等人，在升降機旁邊，是一個地方。'],
          ['reserved', 4, ['留了座位', '壞了', '被人坐了'], 'busy, but', 'but ＝轉彎：雖然人多，但是我們沒有問題。']],
        q: [['Amy 想說什麼？', '她會遲到', '她不來了', '她找不到餐廳', 0], ['你在哪裏等她？', '入口，升降機旁邊', '巴士上', '餐廳裏面的桌子', 3], ['餐廳還有沒有位？', '有，桌子留了', '沒有，全坐滿了', '要等十分鐘', 5]] },
      { k: 'sms', t: '有東西要拿', who: 'QuickBox', one: 1, pic: 'box shop', b: `
A>S Your *parcel*|V is|A at our shop.=你的包裹在我們店鋪。
A>S The shop|V is|C open|M from 9 a.m. to 8 p.m.=店鋪早上 9 點至晚上 8 點開門。
A>V Please bring|O your phone|- and|O this *code*: 4821.=請帶電話和這個號碼：4821。
A>S We|V will keep|O it|M for seven days.=我們會保留七天。
A>M After that,|S it|V goes|A back to the *sender*.=之後會退回給寄件人。`,
        w: [['parcel', 5, ['包裹', '電費單', '老闆'], 'at our shop|keep it', '放在店鋪，要你去拿，會幫你保留七天。'],
          ['code', 1, ['號碼', '身份證', '鑰匙'], '4821', '後面就是 4821：一串數字。'],
          ['sender', 2, ['寄件人', '收件人', '店鋪'], 'goes back', 'send（寄）＋ er（做的人）＝寄件人。']],
        q: [['這個短訊想你做什麼？', '去店鋪拿包裹', '把包裹寄給別人', '打電話投訴', 0], ['要帶什麼？', '電話和號碼', '身份證和錢', '收據', 2], ['過了七天會怎樣？', '退回給寄件人', '再送一次', '要加錢', 4]] },
      { k: 'sms', t: '開會換了房間', who: 'Boss', pic: 'boss clock', b: `
A>- Hi Ben,|S the meeting|V is|A in Room 5 now.=Ben，會議現在改在 5 號房。
A>S The *projector*|V is|C broken|A in Room 3.=3 號房的投影機壞了。
A>V Please tell|O the team.=請告訴大家。
B>- OK.|S Everyone|V is|A here|- *except*|S Kelly.=好。除了 Kelly，人人都到了。
B>S She|V is|C sick|M today.=她今天病了。
A>V Please start|M without me.=不用等我，先開始吧。
A>S I|V am|C *stuck*|A in the car.|S The road|V is|C very busy.=我被困在車裏，路上很多車。`,
        w: [['projector', 1, ['投影機', '老闆', '餐牌'], 'broken|in Room 3', '會議室裏面會壞的東西，就是 projector（投影機）。'],
          ['except', 5, ['除了', '和', '因為'], 'Everyone|She is sick', 'Kelly 病了沒有來，所以是「人人都到了，除了她」。'],
          ['stuck', 5, ['堵住動不了', '睡着了', '到了'], 'The road is very busy', '下一句解釋：路上很多車。']],
        q: [['老闆想 Ben 做什麼？', '通知大家換了房間', '取消個會', '買新的投影機', 2], ['為什麼要換房間？', '投影機壞了', '房間太小', '有人正在用', 1], ['誰還沒到？', 'Kelly 和老闆', '只有 Kelly', '沒有人遲到', 6]] },
      { k: 'sms', t: '這個短訊是真的嗎？', who: 'Sam', pic: 'card question', b: `
B>S I|V got|O this message:|- "Your bank card is *locked*.|- Click this link now."=我收到這個短訊：「你的銀行卡鎖了，立刻按這條連結。」
B>V Is|S it|C real?=是真的嗎？
A>- No!|S It|V is|C a *scam*.=不是！是騙案。
A>S They|V want|O your money.=他們想騙你的錢。
A>S Banks|V never send|O links|M like this.=銀行從來不會傳這些連結。
A>V *Delete*|O it|- and|V call|O the number|D on your card.=刪掉它，打你銀行卡上的那個電話。`,
        w: [['locked', 2, ['鎖了', '弄丟了', '修好了'], 'bank card', 'lock（鎖）＋ ed ＝鎖了，用不了。'],
          ['scam', 5, ['騙案', '禮物', '銀行'], 'They want your money', '不是真的，他們想要你的錢，即是騙人。'],
          ['Delete', 3, ['刪掉', '按進去', '傳給朋友'], 'it and call', '是動詞的位置。假的短訊，應該刪掉。']],
        q: [['Sam 叫你怎樣做？', '刪掉它，打卡上面的電話', '快點按連結', '傳給朋友看', 5], ['為什麼知道是假？', '銀行不會傳這些連結', '英文有錯', '電話號碼太長', 4], ['假短訊說那張卡怎樣？', '鎖了', '過期了', '被人偷了', 0]] },
      { k: 'sms', t: '診所提醒你', who: 'City Clinic', one: 1, pic: 'clock plus', b: `
A>S Your *appointment*|V is|M at 3:15 p.m. tomorrow.=你約了明天下午 3 點 15 分。
A>V Please *arrive*|M ten minutes early.=請早十分鐘到。
A>V Do not eat|M for two hours|M before your visit.=看醫生前兩個小時不要吃東西。
A>V Bring|O your ID card.=帶身份證。
A>M If you can't come,|V call|O us|M before 6 p.m. today.=如果來不了，今天 6 點前打電話給我們。`,
        w: [['appointment', 5, ['約好了的時間', '藥', '賬單'], 'at 3:15 p.m. tomorrow', '後面有日期和時間，就是約好了的時間。'],
          ['arrive', 3, ['到', '走', '付款'], 'ten minutes early', '是動詞的位置，早十分鐘做：到達。']],
        q: [['這個短訊是什麼？', '提醒你明天看醫生', '叫你付錢', '診所搬了', 0], ['你最遲幾點要到？', '3 點 05 分', '3 點 15 分', '6 點', 1], ['來不了要怎樣做？', '今天 6 點前打電話', '明天才打電話', '不用理會', 4]] }
    ],
    [ // 第 2 站 告示
      { k: 'notice', t: '店鋪暫停', head: 'CLOSED 1–3 MAY', pic: 'shop paint', b: `
S This shop|V is|C closed|M from 1 to 3 May.=本店 5 月 1 日至 3 日休息。
S We|V are *repairing*|O the floor.=我們正在維修地板。
V Please use|O our other shop|A at 12 Hill Road.=請去我們在 Hill Road 12 號的另一間店鋪。
S We|V will *reopen*|M on 4 May.=我們 5 月 4 日重開。
S We|V are|C sorry|M for the *inconvenience*.=不便之處，敬請原諒。`,
        w: [['repairing', 5, ['修好了', '正在賣', '正在洗'], 'closed|the floor', '要關門三天，對象是地板：正在維修它。'],
          ['reopen', 2, ['再開門', '搬走', '減價'], 'on 4 May', 're（再）＋ open（開）＝重開。'],
          ['inconvenience', 6, ['客氣說話：造成不便', '新地址', '價錢'], 'We are sorry', 'sorry for 後面多數是客氣的話。不懂也不影響你做事。']],
        q: [['為什麼關門？', '維修地板', '老闆去旅行', '搬去別處', 1], ['5 月 2 日想買東西，去哪裏？', '12 Hill Road', '不能買', '網上', 2], ['什麼時候重開？', '5 月 4 日', '5 月 3 日', '未知', 3]] },
      { k: 'notice', t: '火車延誤', head: 'TRAIN NOTICE', pic: 'train clock', b: `
S The train|D to the airport|V is|C *delayed*.=去機場的火車延誤。
M Because of heavy rain,|S it|V will leave|M 40 minutes late.=因為大雨，會晚 40 分鐘開出。
S The new time|V is|C 10:50.=新時間是 10 點 50 分。
V Go|A to *Platform* 6,|A not Platform 2.=去 6 號月台，不是 2 號月台。
S *Passengers*|V can get|O free water|A at the ticket office.=乘客可以在票務處拿免費的水。`,
        w: [['delayed', 5, ['延誤了', '早了', '取消了'], '40 minutes late', '下一句就說：晚 40 分鐘開出。'],
          ['Platform', 1, ['月台', '車票', '電話'], '6|2', '火車站裏有號碼，又要走過去的地方。'],
          ['Passengers', 3, ['坐車的人', '職員', '行李'], 'can get free water|ticket', '主角的位置，可以拿免費水的人：乘客。']],
        q: [['這張告示最想說什麼？', '去機場的火車延誤了，還換了月台', '火車取消了', '車票貴了', 0], ['為什麼會延誤？', '下大雨', '壞車', '太多人', 1], ['要去哪裏坐車？', '6 號月台', '2 號月台', '票務處', 3]] },
      { k: 'notice', t: '大廈停水', head: 'NO WATER ON FRIDAY', pic: 'drop building', b: `
S There|V will be|O no water|A in this building|M on Friday,|M from 10 a.m. to 4 p.m.=星期五早上 10 點至下午 4 點，本大廈停水。
S Workers|V will clean|O the water *tank*|A on the roof.=工人會清洗天台的水箱。
V Please *store*|O some water|M before Friday.=請在星期五之前先儲水。
S The water|V may look|C brown|M at first.=最初的水可能是咖啡色。
V *Run*|O the tap|M for five minutes|- and|S it|V will be|C clear.=開着水龍頭五分鐘，水就會變清。`,
        w: [['tank', 1, ['水箱', '洗手間', '升降機'], 'water|on the roof', '香港人都說「水 tank」。在天台，裝水的。'],
          ['store', 3, ['儲起來', '一間店鋪', '喝'], 'Please|some water', 'store 平時是「店鋪」，但是 Please 後面是動詞的位置：儲起。'],
          ['Run', 3, ['讓它流着', '跑步', '關緊'], 'the tap|for five minutes', '對象是水龍頭，不是人在跑：讓水龍頭開着。']],
        q: [['星期五什麼時候沒水？', '10 點至 4 點', '經常', '4 點之後', 0], ['星期五之前要做什麼？', '先儲水', '清洗水箱', '打電話給管理處', 2], ['恢復供水後看見咖啡色，怎樣做？', '開着水龍頭五分鐘', '立刻投訴', '照樣喝', 4]] },
      { k: 'notice', t: '酒店守則', head: 'HOTEL INFORMATION', pic: 'bed wave', b: `
S Breakfast|V is|M from 7 to 10 a.m.|A on the second floor.=早餐早上 7 點至 10 點，在二樓。
V Show|O your room card|A at the door.=在門口出示房卡。
S The pool|V is|C open|M until 9 p.m.=泳池開放到晚上 9 點。
V Do not run|A near the pool.|S The floor|V is|C *slippery*.=不要在池邊跑，地面很滑。
S *Towels*|V are|C free,|- but|V please return|O them|M after your swim.=毛巾免費，不過游泳後請歸還。
S *Checkout*|V is|M before 11 a.m.=早上 11 點前退房。`,
        w: [['slippery', 5, ['很滑', '很漂亮', '很熱'], 'Do not run|floor', '不要跑，因為地面怎樣？會滑倒。'],
          ['Towels', 5, ['毛巾', '早餐', '鞋子'], 'after your swim|return them', '游泳後要還的東西。'],
          ['Checkout', 1, ['退房', '入住', '給小費'], 'before 11 a.m.', '去旅行經常聽到「check out」。']],
        q: [['去吃早餐要帶什麼？', '房卡', '毛巾', '錢', 1], ['毛巾要付錢嗎？', '不用，但是要還', '要', '可以帶走', 4], ['幾點之前要退房？', '早上 11 點', '晚上 9 點', '早上 10 點', 5]] },
      { k: 'notice', t: '巴士站改位', head: 'BUS STOP NOTICE', pic: 'bus arrow', b: `
S Bus 12|V does not stop|A here|M from 3 to 9 June.=6 月 3 日至 9 日，12 號巴士不停這個站。
S The road|V is|C closed|M for *construction*.=道路因為工程封閉了。
V Please use|O the *temporary* stop|A in front of the bank.=請用銀行門口的臨時站。
S It|V is|C a five-minute walk.=步行五分鐘。
S Bus 15|V stops|A here|M as usual.=15 號巴士照常在這裏停。`,
        w: [['construction', 5, ['工程', '節日', '下雨'], 'The road is closed', '封路幾天的原因：做工程。'],
          ['temporary', 5, ['暫時的', '永遠的', '舊的'], 'from 3 to 9 June', '只用幾天，就是暫時。']],
        q: [['這張告示和誰有關？', '坐 12 號巴士的人', '坐 15 號巴士的人', '去銀行的人', 0], ['6 月 5 日坐 12 號要去哪裏？', '銀行門口', '這個站', '坐不了', 2], ['15 號巴士怎樣？', '照常在這裏停', '也改了', '停了服務', 4]] }
    ],
    [ // 第 3 站 對話
      { k: 'talk', t: '酒店入住', who: '職員', av: 'staff', pic: 'bed key', b: `
A>- Good evening.|V Can|S I|V have|O your name, please?=晚安，請問貴姓？
B>- Chan.|S I|V have|O a *booking*|M for two nights.=姓陳，我訂了兩晚。
A>- Thank you.|V Can|S you|V show|I me|O your passport?=多謝。可以給我看你的護照嗎？
A>S I|V also need|O a *deposit* of $500.=還要收 $500 按金。
A>S You|V will get|O it|M back|M when you leave.=你離開的時候會取回。
B>- OK.|V Can|S you|V give|I me|O a *quiet* room?=好。可以給我安靜一點的房間嗎？
B>S Noise|V keeps|O me|C awake.=太吵的話，我睡不着。
A>- Sure.|S Room 1208|V is|A far from the lift.=沒問題，1208 號房離升降機很遠。`,
        w: [['booking', 1, ['預訂', '一本書', '朋友'], 'for two nights', '香港人說「book 房間」。後面有「兩晚」。'],
          ['deposit', 5, ['按金', '小費', '房租'], 'You will get it back', '下一句解釋：離開的時候可以取回的錢。'],
          ['quiet', 5, ['靜', '大', '便宜'], 'Noise keeps me awake', '他怕吵，所以要安靜的房間。']],
        q: [['這兩個人正在做什麼？', '辦理入住', '退房', '訂機票', 1], ['$500 之後會怎樣？', '離開的時候取回', '不會還', '當小費', 4], ['為什麼選 1208？', '離升降機遠，安靜', '近升降機，方便', '最便宜', 7]] },
      { k: 'talk', t: '餐廳下單', who: '侍應', av: 'staff', pic: 'plate steak', b: `
A>V Are|S you|C ready|N to order?=可以點菜了嗎？
B>O What|V do|S you|V *recommend*?=你推介什麼？
A>S The fish|V is|C very good|M today.=今天的魚很好。
B>V Does|S it|V have|O nuts?|S I|V am|C *allergic* to nuts.=裏面有果仁嗎？我對果仁敏感。
B>S They|V make|O me|C very sick.=吃了會很不舒服。
A>- No nuts,|- but|S the sauce|V is|C a little *spicy*.=沒有果仁，不過醬汁有一點辣。
B>V Can|S you|V make|O it|C *mild*?|S My son|V can't eat|O hot food.=可以做不辣的嗎？我的兒子不能吃辣。
A>- Of course.=當然可以。`,
        w: [['recommend', 5, ['推介', '討厭', '付款'], 'The fish is very good today', '侍應答「今天的魚很好」，即是問他有什麼推介。'],
          ['allergic', 5, ['敏感', '喜歡', '肚子餓'], 'They make me very sick', '吃了會很不舒服，即是敏感。'],
          ['spicy', 5, ['辣', '甜', '冷'], 'eat hot food', '下面說兒子不能吃 hot food，說的是辣。'],
          ['mild', 4, ['不辣', '很辣', '冷'], 'spicy|My son can\'t eat hot food', '兒子不能吃辣，所以要相反：不辣。']],
        q: [['客人不可以吃什麼？', '果仁', '魚', '湯', 3], ['客人想那條魚怎樣做？', '不要辣', '辣一點', '加果仁', 6], ['為什麼要不辣？', '兒子不能吃辣', '他自己不喜歡', '他病了', 6]] },
      { k: 'talk', t: '看醫生', who: '醫生', av: 'doc', pic: 'plus speech', b: `
A>- Hello.|O What|V is|S the problem?=你好，有什麼不舒服？
B>S My *throat*|V hurts|M when I eat.=我吃東西的時候喉嚨痛。
A>M How long|V have|S you|V had|O this?=這樣有多久了？
B>M For three days.=三天。
A>V Open|O your mouth, please.|- Yes,|S it|V is|C red.=請張大口。是，很紅。
A>S It|V is|C an infection,|- but|S it|V is|C not serious.=是感染，不過不嚴重。
A>S I|V will give|I you|O some *pills*.|V Take|O one|M after each meal.=我開一些藥丸給你，每餐飯後吃一粒。
A>S They|V may make|O you|C *sleepy*,|- so|V don't drive.=吃了可能會想睡，所以不要開車。`,
        w: [['throat', 5, ['喉嚨', '手指', '膝頭'], 'when I eat|Open your mouth', '吃東西會痛，又要張大口檢查。'],
          ['pills', 5, ['藥丸', '水果', '紙'], 'Take one after each meal', '醫生給的，飯後吃一粒。'],
          ['sleepy', 2, ['很睏', '好精神', '肚子餓'], 'so don\'t drive', 'sleep（睡）＋ y ＝想睡，所以不要開車。']],
        q: [['病人哪裏不舒服？', '喉嚨', '肚子', '眼睛', 1], ['藥要怎樣吃？', '每餐飯後一粒', '睡前一粒', '痛了才吃', 6], ['吃藥之後不要做什麼？', '開車', '吃飯', '睡覺', 7]] },
      { k: 'talk', t: '上不了網', who: '客服', av: 'f1', pic: 'wifi phone', b: `
A>- Hello.|M How|V can|S I|V help|O you?=你好，有什麼可以幫你？
B>S My internet|V is|C very slow.|S It|V *cuts out*|M every ten minutes.=我的網絡很慢，每十分鐘斷一次。
A>- Sorry about that.|V Can|S you|V *restart*|O the box?=不好意思。可以重新開機嗎？
B>S I|V did|O that|M twice.=我試了兩次。
A>- OK.|S I|V will send|I you|O a *technician*|M tomorrow morning.=好，我明早派技術員來。
A>S He|V will check|O the line.=他會檢查線路。
B>S I|V work|M in the morning.|V Can|S he|V come|M after six?=我早上要上班。他可以六點後來嗎？
A>- Yes.|S He|V will call|O you|M first.=可以。他會先打電話給你。`,
        w: [['cuts out', 5, ['斷線', '很快', '外出'], 'very slow|every ten minutes', '上網有問題，每十分鐘一次：斷線。'],
          ['restart', 2, ['關了再開', '扔掉它', '買新'], 'the box|twice', 're（再）＋ start（開始）＝重新開。'],
          ['technician', 5, ['修理東西的師傅', '新電話', '賬單'], 'He will check the line', '派來的是人（He），會檢查線路。']],
        q: [['客人打電話來做什麼？', '上網有問題', '想買電話', '想付錢', 1], ['客人試過什麼？', '重新開了兩次', '換了線路', '什麼也還沒做', 3], ['技術員什麼時候來？', '明天六點後', '明早', '今天', 6]] },
      { k: 'talk', t: '退貨', who: '店員', av: 'f2', pic: 'shirt question', b: `
B>V Can|S I|V return|O this jacket?|S The *zip*|V is|C broken.=我可以退這件外套嗎？拉鏈壞了。
A>V Do|S you|V have|O the receipt?=你有收據嗎？
B>- Yes,|A here.=有，在這裏。
A>V Do|S you|V want|O your money back|- or|O a new one?=你想退款還是換一件新的？
B>S A new one,|V please.|V Do|S you|V have|O a *larger* size?=麻煩換一件新的。有沒有大一點的碼？
A>- Sorry,|S we|V only have|O small ones.=不好意思，只有小碼。
B>- Then|O my money back, please.=那麼麻煩你退款吧。
A>- Sure.|S It|V takes|O five days.=好，需要五天。`,
        w: [['zip', 5, ['拉鏈', '價錢', '顏色'], 'jacket|broken', '外套上面會壞的東西。'],
          ['larger', 2, ['大一點', '便宜一點', '新一點'], 'size|only have small ones', 'large（大）＋ r ＝大一點。後面說只有小碼。']],
        q: [['為什麼要退？', '拉鏈壞了', '顏色不對', '太貴', 0], ['客人最後要什麼？', '退款', '換大碼', '換小碼', 6], ['多久會收到錢？', '五天', '立刻', '兩個星期', 7]] }
    ],
    [ // 第 4 站 Email
      { k: 'mail', t: '酒店確認信', from: 'Sea View Hotel', sub: 'Your booking', pic: 'mail bed', b: `
- Dear Ms Chan,=陳小姐：

V Thank you|M for choosing our hotel.=多謝你選我們酒店。
S Your room|V is|C *confirmed*|M from 8 to 10 June.=你的房間已經確認，6 月 8 日至 10 日。
S Breakfast|V is|C included,|- so|S you|V don't need|N to pay more.=包早餐，所以不用再付錢。
M Before check-in,|S you|V can leave|O your *luggage*|A at our front desk.=入住之前，你可以把行李放在前台。

M If you want to *cancel*,|V please tell|O us|M before 5 June.=如果想取消，請在 6 月 5 日前告訴我們。
M After that,|S we|V will *charge*|O you|M for one night.=之後就會收你一晚的錢。

- Kind regards,|- Sea View Hotel=海景酒店 謹啟`,
        w: [['confirmed', 5, ['確認了', '取消了', '太貴'], 'Your room|from 8 to 10 June', '說明你的房間和日期，下面還說早餐：即是訂到了。'],
          ['luggage', 5, ['行李', '車', '早餐'], 'Before check-in|leave|front desk', '入住之前會放在酒店的東西。'],
          ['cancel', 1, ['取消', '改房間', '加錢'], 'If you want to|before 5 June', '香港人都說「cancel 了它」。'],
          ['charge', 5, ['收錢', '充電', '退款'], 'you for one night', '太晚才取消，酒店會收你一晚的錢。']],
        q: [['這封 email 說什麼？', '房間訂到了', '房間全滿了', '要你立刻付錢', 2], ['早餐要另外付錢嗎？', '不用', '要', '沒有早餐', 3], ['6 月 7 日才取消會怎樣？', '收一晚的錢', '免費', '收兩晚的錢', 6]] },
      { k: 'mail', t: '老闆要報告', from: 'Grace', sub: 'Sales report', pic: 'boss list', b: `
- Hi Ben,=Ben：

S I|V need|O the sales report|M by Thursday.=我星期四之前需要銷售報告。
V Put|O the numbers from June|A in the first table.=把 6 月的數字放進第一個表格。
S The *previous* report|V had|O some *mistakes*,|- so|V please check|O every number|M twice.=上一份報告有些錯，所以請每個數字看兩次。

S I|V have *attached*|O last month's file.=我附上了上個月的檔案。
S I|V am|C away|M on Wednesday,|- but|S Kelly|V can *assist*|O you.=我星期三不在，不過 Kelly 可以幫你。

- Thanks,|- Grace=多謝，Grace`,
        w: [['previous', 5, ['上一份', '下一份', '最好的那份'], 'had|last month\'s file', 'had 是過去，後面又說上個月：之前那份。'],
          ['mistakes', 4, ['錯處', '照片', '頁數'], 'so please check every number twice', '所以要看兩次，即是之前有錯。'],
          ['attached', 5, ['附上了', '刪了', '印了'], 'file', 'Email 裏面，對象是檔案：附上。'],
          ['assist', 4, ['幫忙', '炒', '等'], 'I am away|but', 'but ＝轉彎：我不在，但是有人可以幫你。']],
        q: [['Grace 想 Ben 做什麼？', '星期四前交報告', '星期三開會', '找 Kelly 做報告', 1], ['為什麼每個數字要看兩次？', '上次有錯', '數字很小', '老闆不會計算', 3], ['星期三有問題，找誰？', 'Kelly', 'Grace', '沒有人', 5]] },
      { k: 'mail', t: '面試邀請', from: 'Ms Ho, Star Company', sub: 'Interview on 12 March', pic: 'mail building', b: `
- Dear Mr Lee,=李先生：

V Thank you|M for your *application*.=多謝你的申請。
S We|V would like|N to meet you|M for an *interview*.=我們想約你面試。
S It|V is|A at our office|M at 2:30 p.m. on 12 March.=3 月 12 日下午 2 點半，在我們公司。
S It|V takes|O about 40 minutes.=大約 40 分鐘。

V Please bring|O your ID card|- and|O two *copies* of your CV.=請帶身份證和兩份履歷表副本。
M If this time is not *convenient*,|V please call|O Ms Ho|A on 2555 0188.=如果這個時間不方便，請打 2555 0188 找何小姐。

S We|V hope|N to see you soon.=希望很快看見你。`,
        w: [['application', 5, ['申請', '電話', '投訴'], 'Thank you for your|interview', '他多謝你，還想見你：你之前遞交了申請。'],
          ['interview', 1, ['面試', '吃飯', '旅行'], 'to meet you|at our office|CV', '帶 CV 去公司見面，就是 interview。'],
          ['copies', 1, ['副本，影印', '咖啡', '照片'], 'two|of your CV', '香港人說「copy 一份」。'],
          ['convenient', 2, ['方便', '太貴', '很久'], 'If this time is not|please call', '見過 inconvenience（不便），去掉 in 就是方便。']],
        q: [['這封 email 是好消息還是壞消息？', '好消息：有面試', '壞消息：不請你', '叫你付錢', 2], ['要帶什麼？', '身份證和兩份 CV', '只要身份證', '40 元', 5], ['3 月 12 日沒空，怎樣做？', '打電話給何小姐', '不用理會', '第二天才去', 6]] },
      { k: 'mail', t: '燈壞了', from: 'Home Store', sub: 'Sorry about your order', pic: 'light cross', b: `
- Dear Customer,=親愛的顧客：

S We|V are|C sorry|N that your lamp arrived broken.=你的燈送到時壞了，我們非常抱歉。
S You|V don't need|N to send it back.=不用寄回來。
S You|V can choose|O a new lamp|- or|O a full *refund*.=你可以選換新燈，或者全數退款。
S A refund|V takes|O five *working days*.=退款要五個工作天。

V Please *reply*|A to this email|- and|V tell|I us|O your choice.=請回覆這封 email，告訴我們你選哪樣。
S We|V will also send|I you|O a $50 *voucher*.=我們還會送你一張 $50 現金券。
S You|V can use|O it|M on your next order.=下次買東西可以用。

- Best wishes,|- Home Store=Home Store 敬上`,
        w: [['refund', 2, ['退款', '新燈', '道歉信'], 'a new lamp or a full', 're（回來）＋ fund（錢）＝退款。二選一：新燈，或者取回錢。'],
          ['working days', 2, ['上班的日子', '假期', '晚上'], 'five', 'working（上班）＋ days（日）：星期六、日不計算。'],
          ['reply', 5, ['回覆', '刪掉', '印出來'], 'to this email|tell us', '對着這封 email 做，還要告訴他們：回覆。'],
          ['voucher', 5, ['現金券', '收據', '燈泡'], '$50|use it on your next order', '值 $50，下次買東西可以用。']],
        q: [['店鋪給你什麼選擇？', '換新燈或者退款', '退貨或者修理', '兩樣都有', 3], ['你要做什麼？', '回覆告訴他們選哪樣', '把燈寄回去', '打電話', 5], ['$50 現金券怎樣用？', '下次買東西用', '換現金', '付運費', 7]] },
      { k: 'mail', t: '改期開會', from: 'Kelly', sub: 'Meeting moved to Tuesday', pic: 'calendar arrow', b: `
- Hi all,=各位：

S I|V have to *postpone*|O tomorrow's meeting|M because Mr Smith is sick.=因為 Smith 先生病了，明天的會議要押後。
S The new time|V is|C Tuesday at 10 a.m.=新時間是星期二早上 10 點。
S The *location*|V is|C the same: Room 5.=地點一樣：5 號房。
V Please read|O the attached plan|M before the meeting.=開會前請看附件裏的計劃。
M If you cannot *attend*,|V tell|O me|M by Monday.=如果來不了，星期一之前告訴我。

- Best,|- Kelly=Kelly`,
        w: [['postpone', 5, ['押後', '提早', '取消'], 'The new time is Tuesday', '有新時間，而且在後面：押後。'],
          ['location', 5, ['地點', '時間', '人數'], 'Room 5', '冒號後面是 5 號房：地點。'],
          ['attend', 3, ['出席', '看書', '遲到'], 'If you cannot|the meeting', '動詞的位置。說的是開會：出席。']],
        q: [['會議什麼時候開？', '星期二 10 點', '明天', '星期一', 2], ['為什麼要改？', 'Smith 先生病了', '房間沒空', '那份計劃還沒寫好', 1], ['開會之前要做什麼？', '看附件', '找 Smith 先生', '訂房', 4]] }
    ],
    [ // 第 5 站 通知信
      { k: 'letter', t: '帳單還沒付', from: 'City Power', sub: 'Final reminder', pic: 'light money', b: `
- Dear Mr Wong,=黃先生：

S The bill|D that we sent in May|V is|C still *unpaid*.=我們 5 月寄出的帳單還沒付。
S The money|D that you *owe*|V is|C $680.=你欠的錢是 $680。
V Please pay|M by 30 June.=請在 6 月 30 日前付款。
M If you pay late,|S we|V will add|O a *fee* of $50.=如果遲付，我們會加收 $50 費用。

S You|V can pay|A online|- or|A at any shop|D that has this sign.=你可以網上付款，或者到任何有這個標誌的店鋪付款。
M If you have already paid,|V please *ignore*|O this letter.=如果你已經付了，不用理會這封信。
S Customers|D who need more time|V can call|O us|A on 2555 0199.=需要多一點時間的客人，可以打 2555 0199。`,
        w: [['unpaid', 2, ['還沒付錢', '付了錢', '寄失了'], 'still', 'un（未）＋ paid（付了）＝還沒付。'],
          ['owe', 5, ['欠', '賺', '收到'], 'unpaid|$680', '帳單還沒付，那 $680 就是你欠的錢。'],
          ['fee', 5, ['費用', '禮物', '電話'], 'pay late|$50', '遲付會加的錢。'],
          ['ignore', 4, ['不用理會', '再付一次', '影印'], 'If you have already paid', '如果已經付了，這封信就跟你無關。']],
        q: [['6 月 30 日之後才付，要付多少？', '$730', '$680', '$50', 4], ['已經付了錢，怎樣做？', '不用理會', '打電話', '再付一次', 6], ['哪些人要打電話？', '需要多一點時間的人', '已經付錢的人', '新客人', 7]] },
      { k: 'letter', t: '在家工作新規則', from: 'Human Resources', sub: 'Working from home', pic: 'home list', b: `
- Dear all,=各位同事：

S Staff|D who have worked here for six months|V can work|A from home|M two days a week.=工作滿六個月的員工，每星期可以有兩天在家工作。
V Ask|O your manager|M *at least* three days before.=請在最少三天前問你的經理。
S The days|D that you choose|V cannot be|C Mondays.=你選的日子不可以是星期一。
S Everyone|V must attend|O the Monday meeting|A in the office.=人人都要回公司出席星期一的會議。

S The company|V will *provide*|O a computer,|- but|S you|V must pay|M for your own internet.=公司會提供電腦，但是上網費要自己付。
S Anyone|D who breaks these rules|V will lose|O this *benefit*.=不守規則的人會失去這個福利。
S The rules|V *take effect*|M on 1 September.=規則 9 月 1 日生效。`,
        w: [['at least', 5, ['最少', '最多', '剛剛'], 'three days before', '老闆要時間安排，所以是最少三天前。'],
          ['provide', 4, ['提供', '拿走', '賣'], 'The company|but you must pay', 'but ＝轉彎：上網費自己付，那麼電腦就是公司提供。'],
          ['benefit', 5, ['福利，好處', '電腦', '罰款'], 'lose this', '不守規則會失去的好處。'],
          ['take effect', 5, ['開始生效', '完結', '改名'], 'on 1 September', '規則加一個日期：從那天開始。']],
        q: [['誰可以在家工作？', '做滿六個月的員工', '所有人', '只有經理', 1], ['哪日一定要回公司？', '星期一', '星期五', '沒有限制', 4], ['上網費誰付？', '自己', '公司', '一人一半', 5]] },
      { k: 'letter', t: '航班改了', from: 'Blue Sky Air', sub: 'Change to your flight', pic: 'plane clock', b: `
- Dear Passenger,=各位乘客：

S The flight|D that you booked to Osaka|V has changed.=你訂了去大阪的航班有改動。
S It|V will now *depart*|M at 3:20 p.m.,|M two hours later than before.=現在下午 3 點 20 分起飛，比之前晚兩個小時。
S Your seat|V stays|C the same.=你的座位不變。

S Passengers|D who cannot take this flight|V can change|O the date|M for free.=不能坐這班機的乘客，可以免費改日期。
S Those|D who want their money back|V must *fill in*|O the form|A below.=想退款的人，要填寫下面的表格。
S The *deadline*|V is|C 10 October.=截止日期是 10 月 10 日。
S Food|V is not|C *available*|A on this flight,|- so|V please eat|M before you get on.=這班機沒有食物供應，所以請先吃東西再登機。`,
        w: [['depart', 5, ['起飛', '降落', '取消'], 'at 3:20 p.m.|two hours later', '說航班幾點做什麼：開出、起飛。'],
          ['fill in', 5, ['填', '撕破', '讀'], 'the form', '對象是表格，就是填。'],
          ['deadline', 1, ['截止日期', '新航班', '電話'], '10 October', '上班經常聽到「deadline」。後面就是日期。'],
          ['available', 4, ['有供應', '好吃', '很貴'], 'not|so please eat before', '所以要先吃東西，即是機上不能吃。']],
        q: [['飛機現在怎樣？', '晚了兩個小時', '早了兩個小時', '取消了', 2], ['想退款要怎樣？', '10 月 10 日前填表', '打電話', '去機場', 5], ['為什麼要吃了東西才登機？', '機上沒有食物', '機上的食物很貴', '要晚兩個小時', 7]] },
      { k: 'letter', t: '單位維修', from: 'Green Tower Office', sub: 'Repairs in your flat', pic: 'drop building', b: `
- Dear Ms Lam,=林小姐：

S The kitchen pipe|D that you told us about|V is *leaking*|A into the flat below.=你通知我們，廚房的水龍頭漏水，漏到下面的單位。
S A *plumber*|D from our company|V will visit|O you|M this Saturday morning.=我們公司的水管工人這個星期六早上會來。
S Someone|D who is over 18|V must be|A at home.=家裏一定要有一個滿 18 歲的人。
V Please *remove*|O everything|D under the sink|M before he comes.=他來之前，請搬走洗手盆下面的所有東西。

S You|V don't have to pay.|S The owner of the flat|V will *cover*|O the cost.=你不用付錢，單位業主會負擔費用。`,
        w: [['leaking', 5, ['漏水', '很乾淨', '很冷'], 'pipe|into the flat below', '水龍頭出了問題，還去到下面的單位：漏水。'],
          ['plumber', 5, ['水管工人', '警察', '業主'], 'pipe|will visit you', '因為水龍頭有問題而來的人。'],
          ['remove', 2, ['搬走', '買', '洗'], 'everything under|before he comes', 're ＋ move（動）：師傅要工作，所以搬走東西。'],
          ['cover', 5, ['負擔，付錢', '遮住', '加價'], 'You don\'t have to pay', '你不用付，那麼就是業主付。']],
        q: [['哪裏有問題？', '廚房水龍頭', '洗手間', '升降機', 1], ['星期六要準備什麼？', '有大人在家，搬走洗手盆下面的東西', '準備現金', '外出', 4], ['維修費誰付？', '業主', '林小姐', '下面單位', 5]] },
      { k: 'letter', t: '會籍到期', from: 'Fit City Gym', sub: 'Your membership', pic: 'shoe calendar', b: `
- Dear Member,=各位會員：

S The *membership*|D that you bought last year|V ends|M on 31 July.=你去年買的會籍 7 月 31 日到期。
S Members|D who *renew* before 15 July|V will get|O 20% off.=7 月 15 日前續會的會員有八折。
S The card|D that you have now|V will still work.=你現在的會員卡還可以用。
S Members|D who bring a friend|V will get|O one *extra* month.=帶朋友來的會員，會多得一個月。
M If you do not want to continue,|S you|V don't need|N to do anything.=如果不想繼續，什麼也不用做。`,
        w: [['membership', 2, ['會籍', '會員卡套', '朋友'], 'ends on 31 July', 'member（會員）＋ ship ＝會員身份，會到期。'],
          ['renew', 2, ['續', '退', '賣'], 'before 15 July|20% off', 're（再）＋ new（新）＝再續過。'],
          ['extra', 5, ['額外多送', '少了', '舊的'], 'will get one|bring a friend', '帶朋友的獎勵：多送一個月。']],
        q: [['7 月 10 日續會有什麼好處？', '八折', '多一個月', '新卡', 2], ['不想續會要做什麼？', '什麼也不用做', '打電話取消', '歸還卡', 5], ['怎樣才多得一個月？', '帶朋友來', '早點付錢', '換新卡', 4]] }
    ],
    [ // 第 6 站 文章
      { k: 'news', t: '多走幾步', head: 'Walk a little more', pic: 'shoe heart', b: `
S You|V don't need|O a gym|N to stay healthy.=想健康，不一定要去健身室。
S A short walk|D after dinner|V can help|O your body|N use the sugar from your meal.=晚飯後走一會兒，可以幫身體用掉剛剛吃下的糖分。
S Walking|V is|C also *beneficial*|M for your mind.=走路對精神也有好處。
S Many people|V feel|C less *stressed*|M after they walk in a park.=很多人在公園散步之後，覺得壓力沒那麼大。

S You|V can start|C small.=你可以從一點點開始。
V Get off|O the bus|M one stop early,|- or|V take|O the *stairs*|M instead of the lift.=早一個站下車，或者不坐升降機，走樓梯。
M If you do this every day,|S it|V becomes|O a *habit*.=如果每天這樣做，就會變成習慣。

- However,|V don't walk|M too fast|M at first.=不過，一開始不要走得太快。
M If your knees hurt,|V slow down|- or|V take|O a rest.=如果膝蓋痛，就走慢一點或者休息。`,
        w: [['beneficial', 5, ['有好處', '有害', '很悶'], 'also|feel less', 'also ＝也是：上一句說好處，這句也是好處。'],
          ['stressed', 1, ['有壓力', '開心', '肚子餓'], 'less|walk in a park', '香港人說「很 stress」。去公園散步之後會減少。'],
          ['stairs', 4, ['樓梯', '巴士', '的士'], 'instead of the lift', 'instead of ＝不用升降機，用另一樣上樓的東西。'],
          ['habit', 5, ['習慣', '病', '工作'], 'every day|becomes', '每天做，就會變成什麼？']],
        q: [['這篇文章最想說什麼？', '每天多走一點，對身心都好', '人人都應該去健身室', '走路很危險', 0], ['作者提議怎樣開始？', '早一個站下車', '一開始就走快一點', '買一雙好鞋', 5], ['However 那段提醒你什麼？', '不要太勉強', '不要走路', '要看醫生', 7]] },
      { k: 'news', t: '日本便利店', head: 'Shops that never sleep', pic: 'shop light', b: `
S Japan|V has|O more than 50,000 *convenience* stores.=日本有超過五萬家便利店。
S Most of them|V are|C open|M 24 hours a day.=大部分 24 小時營業。
S You|V can buy|O hot food, drinks and umbrellas|M at any time.=你隨時可以買到熱食、飲品和雨傘。
S Many stores|V also let|O people|N pay bills and send boxes.=很多店還可以交帳單、寄包裹。

S The shops|V are|C small,|- so|S workers|V bring|O *fresh* food|M several times a day.=店鋪小，所以員工一天會補幾次新鮮食物。
- However,|S it|V is|C now hard|N to find workers.=不過，現在很難請人。
M Because of this *shortage*,|S some shops|V close|M late at night.=因為人手短缺，有些店鋪深夜會關門。
S Other shops|V use|O machines,|- so|S customers|V can pay|M *by themselves*.=有些店鋪用機器，讓客人自己付錢。`,
        w: [['convenience', 2, ['方便', '大型', '高價'], '24 hours|at any time', '見過 convenient（方便）。隨時買到東西的店鋪。'],
          ['fresh', 5, ['新鮮', '舊', '很快變冷'], 'food|a day', '一天補幾次貨，食物就新鮮。'],
          ['shortage', 2, ['不夠', '太多', '很短'], 'hard to find workers', 'short（不夠）＋ age ＝短缺。上一句說很難請人：人手不夠。'],
          ['by themselves', 5, ['自己做', '跟朋友', '用現金'], 'use machines', '用機器，不用員工：客人自己做。']],
        q: [['這篇文說日本便利店怎樣？', '很方便，但是現在人手不足', '全部倒閉了', '那些東西很貴', 5], ['為什麼一天要補幾次貨？', '店鋪小', '客人太少', '食物太貴', 4], ['人手不足，店鋪怎樣做？', '晚上關門或者用機器', '加價', '多開一點店', 6]] },
      { k: 'news', t: '電話和睡覺', head: 'Your phone and your sleep', pic: 'phone zzz', b: `
S Doctors|V say|N most *adults* need at least seven hours of sleep.=醫生說大部分成年人最少要睡七個小時。
S Many of us|V get|O less.=我們很多人都睡得不夠。
S One reason|V is|C the phone.=其中一個原因是電話。
M When you read messages in bed,|S your brain|V stays|C *alert*.=你在牀上看短訊，腦袋就會一直醒着。
M Because of this,|S you|V fall asleep|M later.=所以你會較晚才睡着。

S Coffee|V can also stay|A in your body|M for hours,|- so|V *avoid*|O it|M after lunch.=咖啡也會留在身體裏幾個小時，所以午飯之後不要喝。
V Try|O this simple plan.=試試這個簡單方法。
V *Charge*|O your phone|A outside the bedroom|- and|V read|O a paper book|M before you sleep.=在睡房外面給電話充電，睡前看紙本書。
M After a week,|S you|V may notice|O a difference.=一個星期後，你可能會發覺有分別。`,
        w: [['adults', 5, ['成年人', '嬰兒', '醫生'], 'need at least seven hours', '說的是哪類人要睡多久，下面說「我們」。'],
          ['alert', 5, ['醒着，精神', '睡着', '很累'], 'fall asleep later', '下一句：所以較晚才睡着。即是腦袋更清醒。'],
          ['avoid', 4, ['避開，不要碰', '多喝一點', '買'], 'so|stay in your body for hours', '咖啡會留很久，所以午飯後不要喝。'],
          ['Charge', 3, ['充電', '收錢', '扔掉'], 'your phone', '之前見過 charge ＝收費。對象是電話，就是充電。']],
        q: [['這篇文章想你怎樣做？', '睡前不要看電話', '每天喝咖啡', '買一部新電話', 7], ['為什麼看電話會較晚才睡着？', '腦袋更清醒', '電話太亮', '有人打電話來', 3], ['咖啡什麼時候之後不要喝？', '午飯之後', '早上', '晚飯之後', 5]] },
      { k: 'news', t: '電話裏的聲音', head: 'Is that really your son?', pic: 'phone question', b: `
S Some *criminals*|V now use|O computers|N to copy a person's voice.=有些罪犯現在用電腦假扮別人的聲音。
S They|V call|O parents|- and|V *pretend* to be|O their children.=他們打電話給父母，假裝是他們的子女。
S The voice|V says|N it needs money *urgently*.=聲音說很急着要錢。
M Because the parents are worried,|S they|V send|O money|M without checking.=因為父母很擔心，沒有查清楚就轉帳。

S The police|V have|O some simple advice.=警方有些簡單建議。
V *Hang up*|- and|V call|O your child's real number.=掛線，再打你子女真正的電話號碼。
S Some families|V also choose|O a secret word|D that only they know.=有些家庭還會選一個只有自己人知道的暗號。
M If the caller does not know the word,|S it|V is|C a scam.=如果打電話來的人不知道那個暗號，就是騙案。`,
        w: [['criminals', 5, ['罪犯', '老師', '父母'], 'copy a person\'s voice|a scam', '假扮別人的聲音來騙錢的人。'],
          ['pretend', 5, ['假裝', '幫', '疼愛'], 'copy a person\'s voice|their children', '用電腦學人的聲音，即是假扮他們的子女。'],
          ['urgently', 4, ['很急', '慢慢', '一點點'], 'needs money|without checking', '父母沒時間查證，就是因為很急。'],
          ['Hang up', 4, ['掛線', '打開', '說久一點'], 'and call your child\'s real number', '要再打另一個號碼，就要先掛線。']],
        q: [['這篇文提醒你小心什麼？', '有人假扮子女的聲音騙錢', '電話費很貴', '子女經常打電話', 1], ['收到這些電話怎樣做？', '掛線，回撥真正的號碼', '立刻轉帳', '跟他談久一點', 5], ['「暗號」有什麼用？', '試試對方是不是真的', '解開電話鎖', '和警察說', 7]] },
      { k: 'news', t: '我們扔掉的食物', head: 'The food we throw away', pic: 'fridge cross', b: `
M Every year,|S people|V throw away|O a *huge* amount of food.=每年，人類扔掉大量食物。
S More than half of it|V comes|A from homes,|A not restaurants.=超過一半來自家庭，不是餐廳。
S Many people|V buy|O too much|M because it is cheap.=很多人因為便宜，買得太多。
S They|V forget|O about it|M until it *goes bad*.=他們忘記了，直到食物壞了。

M Although the problem is big,|S you|V can *reduce* waste|A at home.=雖然問題很大，但是你可以在家裏減少浪費。
V Make|O a list|M before you shop.=買東西之前寫一張清單。
V *Freeze*|O the food|D that you cannot finish.=把吃不完的東西冷藏起來。
M If you do this,|S you|V will save|O money too.=這樣做，你還會省到錢。`,
        w: [['huge', 5, ['很大', '很少', '新鮮'], 'Every year|the problem is big', '全世界每年扔掉的，下面又說問題很大。'],
          ['goes bad', 5, ['壞了，不能吃', '變好吃', '賣光'], 'forget about it until', '食物放到忘記了，會怎樣？'],
          ['reduce', 4, ['減少', '多加', '計算'], 'Although|waste', 'Although ＝轉彎：問題很大，但是你可以令它小一點。'],
          ['Freeze', 5, ['冰起', '扔掉', '煮熟'], 'the food|you cannot finish', '吃不完又不想浪費，就放進冰格。']],
        q: [['大部分浪費來自哪裏？', '家庭', '餐廳', '超市', 1], ['作者教你買東西之前做什麼？', '寫清單', '先吃飽', '看價錢', 5], ['吃不完怎樣做？', '冷藏起來', '扔掉它', '給朋友', 6]] }
    ]
  ],

  /* ───── 前後測試嘅閱讀部分：A、B 兩份輪流用 ───── */
  rt: {
    A: { k: 'mail', t: '閱讀測試', from: 'Kelly', sub: 'Office closed on Friday', b: `
- Dear all,=各位：

S The office|V will be|C closed|M this Friday|M because workers will *replace* the windows.=因為工人要換窗，公司這個星期五休息。
V Please take|O your *belongings*|A home|M on Thursday.=請在星期四把你的個人物品帶回家。
S Dust|V may damage|O them.=灰塵可能會弄壞它們。
M If you have a meeting on Friday,|S you|V can do|O it|A online.=如果你星期五要開會，可以在網上開。
S The office|V will open|M again|M on Monday.=公司星期一重開。
M If you forget something,|V ask|O the *guard*|A at the front door.|S He|V has|O the key.=如果遺漏了東西，問門口的保安，他有鑰匙。`,
      w: [['replace', 2, ['換新的', '洗', '畫'], '', ''], ['belongings', 5, ['自己的東西', '午餐', '同事'], '', ''], ['guard', 5, ['保安', '老闆', '清潔機'], '', '']],
      q: [['星期五為什麼不用回公司？', '有人換窗', '是假期', '老闆病了', 1], ['星期四要做什麼？', '把自己東西帶回家', '換窗', '開會', 2], ['星期五的會議會怎樣？', '在網上開', '取消', '改星期一', 4]] },
    B: { k: 'mail', t: '閱讀測試', from: 'City School', sub: 'Your English class', b: `
- Dear students,=各位同學：

S Your teacher|V has *injured*|O his leg|- and|V is|A in hospital.=你們的老師弄傷了腳，進了醫院。
S A *substitute*|V will teach|O you|M from next week.=下星期起會有代課老師教你們。
S The class|V will be|A in a new room|A upstairs.=課堂會改在樓上一間新房間。
S It|V is|C more *spacious*,|M because our old room was too small.=那裏寬敞一點，因為舊房間太小。
V Please bring|O your book and a pen.=請帶書和筆。
S You|V don't need|N to pay again.=不用再付錢。`,
      w: [['injured', 5, ['弄傷', '洗', '剪'], '', ''], ['substitute', 5, ['代課老師', '學生', '醫生'], '', ''], ['spacious', 4, ['寬敞一點', '小', '吵'], '', '']],
      q: [['老師為什麼不來？', '他進了醫院', '他去了旅行', '他辭職', 1], ['課堂在哪裏上？', '樓上新房間', '舊房間', '網上', 3], ['要不要再付錢？', '不用', '要', '沒有說', 6]] }
  },

  /* 字庫：每站 4 組，每組 8 個。英文|顏色|中文|例句|例句中文 */
  words: [
    [ // 第 1 站
      { n: '等人', w: [
        "restaurant|A|餐廳|The restaurant is busy.|那間餐廳很多人。",
        "table|O|桌子|We need a table for two.|我們要一張兩個人的桌子。",
        "lift|O|升降機|The lift is slow.|升降機很慢。",
        "slow|C|慢|This bus is very slow.|這輛巴士很慢。",
        "minute|M|分鐘|Wait five minutes.|等五分鐘。",
        "full|C|滿|The bus is full.|那輛巴士全滿了。",
        "wait|V|等|I will wait here.|我會在這裏等。",
        "late|C|遲到|He is late again.|他又遲到。" ] },
      { n: '寄東西、收東西', w: [
        "shop|A|店鋪|The shop is open.|店鋪開了。",
        "bring|V|帶來|Bring your phone.|帶你的電話來。",
        "keep|V|留住|Keep this card.|留着這張卡。",
        "send|V|寄，傳|Send me the photo.|傳一張照片給我。",
        "box|O|盒|This box is heavy.|這個盒子很重。",
        "week|M|星期|I go there every week.|我每個星期都去。",
        "get|V|拿到，收到|I got your message.|我收到你的短訊。",
        "number|O|號碼|What is your number?|你幾號電話？" ] },
      { n: '上班短訊', w: [
        "meeting|O|會議|The meeting is at ten.|會議十點開始。",
        "room|A|房間|This room is big.|這間房間很大。",
        "team|O|團隊|Our team is small.|我們的團隊很小。",
        "tell|V|告訴…|Tell me your name.|告訴我你叫什麼名字。",
        "start|V|開始|We start at nine.|我們九點開始。",
        "sick|C|病了|She is sick today.|她今天病了。",
        "broken|C|壞了|My phone is broken.|我的電話壞了。",
        "road|A|路|This road is busy.|這條路上很多車。" ] },
      { n: '銀行和診所', w: [
        "message|O|短訊|I sent you a message.|我傳了短訊給你。",
        "bank|A|銀行|The bank is closed.|銀行關了門。",
        "card|O|卡|I lost my card.|我弄丟了卡。",
        "link|O|連結|Don't open that link.|不要打開那條連結。",
        "click|V|按|Click here.|按這裏。",
        "real|C|真的|Is this bag real?|這個袋子是真的嗎？",
        "tomorrow|M|明天|See you tomorrow.|明天見。",
        "visit|V|探望，去看|I visit my mother on Sundays.|我星期日去探媽媽。" ] } ],
    [ // 第 2 站
      { n: '店鋪門口', w: [
        "closed|C|關了門|We are closed today.|我們今天休息。",
        "floor|O|地下，樓層|The floor is wet.|地面很濕。",
        "door|O|門|Close the door, please.|麻煩關門。",
        "sorry|C|對不起|I am sorry.|對不起。",
        "other|C|另外那個|I want the other one.|我想要另外那個。",
        "use|V|用|You can use my pen.|你可以用我的筆。",
        "free|C|免費，有空|The water is free.|水是免費的。",
        "push|V|推|Push the door.|推門。" ] },
      { n: '火車站', w: [
        "train|O|火車|The train is late.|火車遲了。",
        "airport|A|機場|We are at the airport.|我們在機場。",
        "ticket|O|票，車票|I bought two tickets.|我買了兩張票。",
        "heavy|C|重，大|The rain is heavy.|雨很大。",
        "rain|O|雨|I don't like rain.|我不喜歡下雨。",
        "leave|V|離開，開出|The bus leaves at six.|巴士六點開出。",
        "new|C|新|This is my new job.|這是我的新工作。",
        "water|O|水|I need some water.|我要一些水。" ] },
      { n: '大廈通告', w: [
        "worker|O|工人|The workers are here.|工人到了。",
        "clean|V|清潔|I clean my room on Sundays.|我星期日清潔房間。",
        "building|A|大廈|I live in this building.|我住在這棟大廈。",
        "roof|A|天台|He is on the roof.|他在天台。",
        "tap|O|水龍頭|Turn off the tap.|關水龍頭。",
        "brown|C|咖啡色|He has a brown dog.|他有一隻咖啡色的狗。",
        "clear|C|清|The water is clear.|水很清。",
        "before|M|…之前|Wash your hands before you eat.|吃東西之前洗手。" ] },
      { n: '酒店和車站', w: [
        "breakfast|O|早餐|Breakfast is ready.|早餐準備好了。",
        "show|V|給人看|Show me your ticket.|給我看你的票。",
        "pool|A|泳池|The pool is on the roof.|泳池在天台。",
        "return|V|歸還，回來|Return the book on Friday.|星期五歸還書。",
        "near|A|靠近|I live near the park.|我住在公園附近。",
        "until|M|直到|We are open until nine.|我們開到九點。",
        "stop|V|停|This bus stops here.|這輛巴士停這裏。",
        "usual|C|平時的|I will have the usual.|我要平時那款。" ] } ],
    [ // 第 3 站
      { n: '酒店前台', w: [
        "passport|O|護照|I can't find my passport.|我找不到護照。",
        "night|M|晚上，一晚|We stay for two nights.|我們住兩晚。",
        "need|V|需要|I need your help.|我需要你幫忙。",
        "noise|O|噪音|What is that noise?|那是什麼聲音？",
        "awake|C|醒着|The baby is awake.|嬰兒醒了。",
        "far|C|遠|The station is far.|那個車站很遠。",
        "sure|C|肯定，沒問題|Are you sure?|你肯定？",
        "front|A|前面|Sit in the front.|坐前面。" ] },
      { n: '餐廳', w: [
        "order|V|點菜，下單|Can we order now?|可以現在點菜嗎？",
        "fish|O|魚|The fish is fresh.|那條魚很新鮮。",
        "nut|O|果仁|This cake has nuts in it.|這個蛋糕有果仁。",
        "sauce|O|汁，醬|This sauce is too hot.|這個醬太辣。",
        "hot|C|熱，辣|The soup is hot.|這碗湯很熱。",
        "son|O|兒子|My son is ten.|我的兒子十歲。",
        "a little|M|一點|I am a little tired.|我有點累。",
        "meat|O|肉|She doesn't eat meat.|她不吃肉。" ] },
      { n: '診所', w: [
        "problem|O|問題|No problem.|沒問題。",
        "hurt|V|痛，弄傷|My leg hurts.|我的腳痛。",
        "mouth|O|口|Open your mouth.|張大口。",
        "meal|O|一餐|I cook every meal.|每頓飯都是我煮的。",
        "serious|C|嚴重，認真|It is not serious.|不嚴重。",
        "infection|O|感染，發炎|He has an ear infection.|他的耳朵發炎。",
        "take|V|吃（藥），拿|Take this medicine at night.|晚上吃這種藥。",
        "drive|V|開車|I drive to work.|我開車上班。" ] },
      { n: '客戶服務', w: [
        "internet|O|上網|The internet is slow.|上網很慢。",
        "twice|M|兩次|I called him twice.|我打了兩次電話給他。",
        "check|V|檢查|Check your bag.|檢查你的袋子。",
        "line|O|線，隊|The line is busy.|線路很忙。",
        "help|V|幫|Can you help me?|可以幫我嗎？",
        "jacket|O|外套|This jacket is warm.|這件外套很暖。",
        "size|O|尺碼|What size do you want?|你要什麼碼？",
        "receipt|O|收據|Keep the receipt.|留着收據。" ] } ],
    [ // 第 4 站
      { n: '訂房 Email', w: [
        "dear|C|親愛的（信頭）|Dear Mr Lee,|李先生：",
        "choose|V|選|Choose one, please.|請選一個。",
        "desk|O|桌子，櫃位|The key is on my desk.|鑰匙在我的桌子上。",
        "if|M|如果|Call me if you are late.|如果會遲到，就打電話給我。",
        "stay|V|住，留下|I stay at a hotel.|我住酒店。",
        "price|O|價錢|The price is too high.|價錢太高。",
        "change|V|改，換|I want to change the date.|我想改日期。",
        "regards|O|（信尾）祝好|Kind regards, Amy|祝好，Amy" ] },
      { n: '老闆 Email', w: [
        "report|O|報告|The report is ready.|報告完成了。",
        "sales|O|銷售，營業額|Sales are good this month.|這個月生意很好。",
        "file|O|檔案|Open this file.|打開這個檔案。",
        "month|M|月|I get paid every month.|我每個月發薪。",
        "first|C|第一|This is my first day.|今天是我的第一天。",
        "last|C|上一個，最後|I saw him last month.|我上個月見過他。",
        "by|M|（最遲）…之前|Finish it by Friday.|星期五之前做好。",
        "away|A|不在|She is away this week.|她這個星期不在。" ] },
      { n: '面試 Email', w: [
        "meet|V|見面|Let's meet at six.|我們六點見。",
        "office|A|辦公室|My office is small.|我的辦公室很小。",
        "company|O|公司|This is a big company.|這是一家大公司。",
        "job|O|工作|I like my job.|我喜歡我的工作。",
        "hope|V|希望|I hope you like it.|希望你喜歡。",
        "soon|M|很快|See you soon.|很快見。",
        "about|M|大約，關於|It takes about ten minutes.|大約十分鐘。",
        "time|O|時間|What time is it?|現在幾點？" ] },
      { n: '網購和改期', w: [
        "customer|O|客人|The customer is angry.|那個客人很生氣。",
        "lamp|O|桌燈，燈|Turn on the lamp.|開燈。",
        "choice|O|選擇|You have two choices.|你有兩個選擇。",
        "same|C|一樣|We have the same phone.|我們的電話一樣。",
        "plan|O|計劃|What is your plan?|你有什麼計劃？",
        "because|M|因為|I am late because of the rain.|因為下雨所以我遲到。",
        "next|C|下一個|See you next week.|下星期見。",
        "wish|V|祝，希望|I wish you luck.|祝你好運。" ] } ],
    [ // 第 5 站
      { n: '賬單', w: [
        "bill|O|賬單|I paid the bill.|我付了帳單。",
        "letter|O|信|I got a letter from the bank.|我收到銀行封信。",
        "add|V|加|Add some salt.|加點鹽。",
        "sign|O|標誌，牌|Look at that sign.|看看牌子。",
        "online|A|網上|I buy shoes online.|我在網上買鞋子。",
        "pay|V|付款|Can I pay by card?|可以刷卡嗎？",
        "still|M|還是|He is still here.|他還在。",
        "already|M|已經|I have already eaten.|我已經吃了。" ] },
      { n: '公司規則', w: [
        "staff|O|員工|The staff are friendly.|員工很友善。",
        "manager|O|經理|I want to see the manager.|我想見經理。",
        "rule|O|規則|This is the first rule.|這是第一條規則。",
        "computer|O|電腦|My computer is broken.|我的電腦壞了。",
        "lose|V|弄丟，輸，失去|Don't lose your key.|不要弄丟鑰匙。",
        "own|C|自己的|Bring your own cup.|帶自己的杯子。",
        "everyone|O|人人|Everyone is here.|人人都到了。",
        "anyone|O|任何人|Is anyone home?|有人在家嗎？" ] },
      { n: '航班', w: [
        "flight|O|航班|My flight is at nine.|我九點的飛機。",
        "seat|O|座位|This seat is mine.|這個座位是我的。",
        "below|A|下面|Read the notes below.|看看上面的註解。",
        "form|O|表格|Sign this form.|簽這份表格。",
        "later|M|晚一點|I will call you later.|我晚一點打電話給你。",
        "date|O|日期|What is the date today?|今天幾號？",
        "must|V|一定要|You must stop here.|你一定要在這裏停。",
        "get on|V|上（車、機）|Get on the bus.|上巴士。" ] },
      { n: '家居維修', w: [
        "flat|A|單位|My flat is on the third floor.|我的單位在三樓。",
        "kitchen|A|廚房|She is in the kitchen.|她在廚房。",
        "pipe|O|水管|The pipe is old.|水管很舊。",
        "owner|O|業主，主人|He is the owner of the shop.|他是店鋪老闆。",
        "cost|O|費用|The cost is high.|費用很高。",
        "member|O|會員|Are you a member?|你是會員嗎？",
        "continue|V|繼續|Please continue.|請繼續。",
        "under|A|下面|The cat is under the bed.|貓在牀底下。" ] } ],
    [ // 第 6 站
      { n: '身體', w: [
        "healthy|C|健康|Fish is healthy food.|魚是健康的食物。",
        "body|O|身體|My body is tired.|我身體很累。",
        "sugar|O|糖|No sugar, please.|麻煩不要放糖。",
        "mind|O|頭腦，精神|I changed my mind.|我改變主意。",
        "knee|O|膝頭|My knee hurts.|我膝蓋痛。",
        "fast|C|快|You walk too fast.|你走得太快。",
        "rest|O|休息|Take a rest.|休息一會兒。",
        "become|V|變成|She became a doctor.|她當了醫生。" ] },
      { n: '店鋪和機器', w: [
        "umbrella|O|傘|Take an umbrella.|帶雨傘。",
        "machine|O|機器|This machine makes coffee.|這部機器會沖咖啡。",
        "store|O|店鋪|The store sells food.|那家店鋪賣食物。",
        "any|C|任何|Call me at any time.|隨時打電話給我。",
        "hard|C|難，硬|This test is hard.|這個測試很難。",
        "let|V|讓，容許|Let me see.|讓我看看。",
        "most|C|大部分|Most people like cake.|大部分人喜歡蛋糕。",
        "also|M|也，還|I also need a bag.|我還要一個袋子。" ] },
      { n: '睡覺', w: [
        "brain|O|腦|Your brain needs sleep.|你的腦袋需要睡覺。",
        "bedroom|A|睡房|My bedroom is dark.|我的睡房很暗。",
        "asleep|C|睡着了|The baby is asleep.|嬰兒睡着了。",
        "hour|M|小時|I waited for an hour.|我等了一個小時。",
        "reason|O|原因|Tell me the reason.|告訴我原因。",
        "simple|C|簡單|The answer is simple.|答案很簡單。",
        "difference|O|分別|What is the difference?|有什麼分別？",
        "paper|O|紙|I need some paper.|我要一些紙。" ] },
      { n: '小心', w: [
        "voice|O|聲音|I know that voice.|我認得那把聲音。",
        "worried|C|擔心|I am worried about her.|我擔心她。",
        "secret|C|秘密|This is a secret place.|這是一個秘密的地方。",
        "throw away|V|扔掉|Don't throw away the box.|不要扔掉盒子。",
        "amount|O|數量，金額|The amount is $200.|金額是 $200。",
        "waste|O|浪費|It is a waste of time.|浪費時間。",
        "forget|V|忘記了|Don't forget your key.|不要忘記帶鑰匙。",
        "save|V|省，救，儲|I want to save money.|我想省錢。" ] } ]
  ]
};
