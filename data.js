/* ENG Studio 教材（同介面分開，將來 iOS App 可以直接用返）
   全部例句、解釋都係原創。

   一句嘅格式：[英文磁石, 顏色, 中文, 填空, 錯句, 解釋, 圖]
   - 英文磁石：用 | 分開每粒，~ 後面係嗰粒嘅中文。「大件」用 [字:顏色 字:顏色]，字入面嘅空格寫 _
   - 顏色：S 主角 V 動詞 O 對象 I 收件人 C 狀態 A 地點 N 大件 D 標籤 M 背景
   - 填空：第幾粒（由 0 數起）:錯嘅選擇,錯嘅選擇
   - 另外接受嘅次序可以放第 8 格（用 | 分開）
   ⚠ 每課固定 5 句，進度用「關-課-句」編號儲存：可以改字，唔好掉轉次序或者加減句數 */
window.ENG_DATA = {
  roles: {
    S: { n: '主角', q: '誰？什麼？' },
    V: { n: '動詞', q: '做什麼？是不是？' },
    O: { n: '對象', q: '對着什麼做？' },
    I: { n: '收件人', q: '給誰？' },
    C: { n: '狀態', q: '怎樣？是什麼人？' },
    A: { n: '地點', q: '在哪裏？去哪裏？' },
    N: { n: '大件', q: '把整件事塞進一格' },
    D: { n: '標籤', q: '哪一個？' },
    M: { n: '背景', q: '什麼時候？為什麼？怎樣？' }
  },

  stages: [
    {
      name: '怎樣', shape: 'SVC', idea: '說一個人、一樣東西是怎樣的，中間一定要有 am、is、are。',
      ex: 0,
      cmp: [['I very tired.', 'I am very tired.', '中文「我很累」沒有「是」字，英文一定要有。'], ['He are busy.', 'He is busy.', 'I 用 am，he／she／it 用 is，其他用 are。']],
      lessons: [
        { name: '我現在怎樣', s: [
          ['I~我|am~是|tired~累', 'SVC', '我很累。', '1:is,are', 'I very tired.', '「累」不是動詞，前面要有 am。', 'man zzz'],
          ['She~她|is~是|busy~忙', 'SVC', '她很忙。', '1:are,am', 'She busy.', '中文不用說「是」，英文要有 is。', 'woman list'],
          ['We~我們|are~是|late~遲到', 'SVC', '我們遲到了。', '1:is,am', 'We is late.', 'we 是幾個人，用 are。', 'people clock'],
          ['They~他們|are~是|ready~準備好', 'SVC', '他們準備好了。', '1:is,am', 'They ready.', 'ready 是狀態，前面要有 are。', 'people check'],
          ['I~我|am~是|hungry~肚子餓', 'SVC', '我肚子餓。', '2:hunger,food', 'I am hunger.', 'hungry 才是「肚子餓」的樣子，hunger 是名詞。', 'man bowl']
        ] },
        { name: '誰是誰', s: [
          ['I~我|am~是|a driver~司機', 'SVC', '我是司機。', '2:driver,drive', 'I am driver.', '說職業，前面要加 a。', 'man car'],
          ['He~他|is~是|my boss~我的老闆', 'SVC', '他是我的老闆。', '2:me boss,I boss', 'He is me boss.', '「我的」是 my，不是 me。', 'boss'],
          ['This~這位|is~是|my wife~我太太', 'SVC', '這位是我太太。', '1:are,am', 'This my wife.', '介紹人用 This is，is 不可以漏。', 'woman heart'],
          ['We~我們|are~是|friends~朋友', 'SVC', '我們是朋友。', '2:friend,friendly', 'We are friend.', '多於一個人，詞尾要加 s。', 'people heart'],
          ['My name~我的名字|is~是|Ken~Ken', 'SVC', '我的名字叫 Ken。', '0:I name,Me name', 'I name is Ken.', '「我的名字」是 my name。', 'man speech', 'Ken|is|my name']
        ] },
        { name: '東西怎樣', s: [
          ['It~（這個）|is~是|too expensive~太貴', 'SVC', '太貴了。', '0:He,They', 'Very expensive it.', '中文可以沒有主角，英文要用 it 佔着那個位置。', 'bag money'],
          ['The soup~這碗湯|is~是|hot~熱', 'SVC', '這碗湯很熱。', '1:are,am', 'The soup very hot.', '湯不能數，當成一樣東西，用 is。', 'bowl fire'],
          ['The room~房間|is~是|small~小', 'SVC', '房間很小。', '1:are,am', 'The room small.', '「小」是狀態，前面要有 is。', 'bed'],
          ['The shoes~這雙鞋|are~是|nice~漂亮', 'SVC', '這雙鞋很漂亮。', '1:is,am', 'The shoes is nice.', '鞋有兩隻，shoes 用 are。', 'shoe heart'],
          ['Today~今天|is~是|Monday~星期一', 'SVC', '今天是星期一。', '1:are,am', 'Today Monday.', '中文可以說「今天星期一」，英文要有 is。', 'calendar']
        ] }
      ]
    },
    {
      name: '自己做', shape: 'SV', idea: '有些動詞自己說完就完整，後面不用再加東西。',
      ex: 1,
      cmp: [['He smoke.', 'He smokes.', 'he／she／it 平時做的事，動詞尾加 s。'], ['The bus is stopped yesterday.', 'The bus stopped yesterday.', '已經發生了，動詞自己變過去式，不用加 is。']],
      lessons: [
        { name: '平時做', s: [
          ['He~他|smokes~吸煙', 'SV', '他吸煙。', '1:smoke,smoking', 'He smoke.', 'he 平時做的事，動詞尾加 s。', 'man smoke'],
          ['She~她|drives~開車', 'SV', '她會開車，平時都開。', '1:drive,driving', 'She is drive.', '已經有動詞 drives，不用再加 is。', 'woman car'],
          ['I~我|work~上班|every day~每天', 'SVM', '我每天上班。', '1:am work,works', 'I am work every day.', '動詞自己站得穩，前面不用 am。', 'man building'],
          ['My father~我爸爸|snores~打鼻鼾', 'SV', '我爸爸睡覺會打鼻鼾。', '1:snore,snoring', 'My father snore.', 'my father ＝ he，動詞要加 s。', 'man bed'],
          ['They~他們|swim~游泳|on Sundays~逢星期日', 'SVM', '他們每逢星期日游泳。', '2:in Sundays,at Sundays', 'They swim in Sundays.', '星期幾用 on。', 'people wave']
        ] },
        { name: '發生了', s: [
          ['The bus~那輛巴士|stopped~停了', 'SV', '那輛巴士停了。', '1:stop,is stop', 'The bus is stop.', '「了」＝過去式，stop 變 stopped。', 'bus cross'],
          ['I~我|slept~睡|well~很好', 'SVM', '我睡得很好。', '2:good,nice', 'I slept good.', '形容「怎樣做」用 well，不用 good。', 'bed smile'],
          ['The baby~嬰兒|cried~哭了', 'SV', '嬰兒哭了。', '1:cry,crying', 'The baby cry.', 'cry 變過去式：y 改做 ied。', 'baby drop'],
          ['We~我們|waited~等了|for an hour~一個小時', 'SVM', '我們等了一個小時。', '2:in an hour,at an hour', 'We waited an hour already for.', '說多久用 for，放在時間前面。', 'people clock'],
          ['The train~火車|left~走了', 'SV', '火車走了。', '1:leave,leaving', 'The train is leave.', 'leave 的過去式是 left。', 'train']
        ] },
        { name: '正在做和會做', s: [
          ['The phone~電話|is ringing~正在響', 'SV', '電話正在響。', '1:ringing,is ring', 'The phone ringing.', '「正在」＝ is ＋ 動詞ing，兩樣都要。', 'phone sound'],
          ['It~（天）|is raining~正在下雨', 'SV', '正在下雨。', '1:raining,is rain', 'Is raining.', '中文沒有主角，英文要用 it。', 'rain'],
          ['My boss~我的老闆|will call~會打電話來', 'SV', '我的老闆會打電話來。', '1:will calls,will calling', 'My boss will calls.', 'will 後面用動詞原本的樣子。', 'boss phone'],
          ['The shop~店鋪|closes~關門|at nine~九點', 'SVM', '店鋪九點關門。', '2:on nine,in nine', 'The shop closes in nine.', '幾點用 at。', 'shop clock'],
          ["The WiFi~WiFi|doesn't work~用不了", 'SV', 'WiFi 用不了。', "1:not work,isn't work", 'The WiFi not work.', "「不」不可以只用 not，要用 doesn't。", 'wifi cross']
        ] }
      ]
    },
    {
      name: '做一些事', shape: 'SVO', idea: '有些動詞說完還沒完，後面一定要有一個對象。',
      ex: 0,
      cmp: [['I not eat beef.', "I don't eat beef.", "「不」＝ don't／doesn't，過去用 didn't。"], ['You have a map?', 'Do you have a map?', '問別人，前面加 Do。']],
      lessons: [
        { name: '買東西、吃東西', s: [
          ['I~我|drink~喝|coffee~咖啡', 'SVO', '我喝咖啡。', '1:am drink,drinks', 'I am drink coffee.', '已經有 drink，不用 am。', 'man cup'],
          ['I~我|want~想要|this one~這個', 'SVO', '我想要這個。', '1:am want,wants', 'I am want this one.', 'want 自己是動詞，不用 am。', 'man bag'],
          ['She~她|eats~吃|noodles~麵', 'SVO', '她吃麵。', '1:eat,eating', 'She eat noodles.', 'she 平時做的事，加 s。', 'woman bowl'],
          ['We~我們|need~需要|a bag~一個袋子', 'SVO', '我們要一個袋子。', '2:bag,a bags', 'We need bag.', '一個袋子要說 a bag，a 不可以漏。', 'people bag'],
          ['I~我|have~有|a question~一個問題', 'SVO', '我有一個問題。', '2:question,a questions', 'I have question.', '一條問題：a question。', 'man question']
        ] },
        { name: '在上班時做了', s: [
          ['I~我|sent~寄了|the email~電郵', 'SVO', '我寄了電郵。', '1:send,sended', 'I sended the email.', 'send 的過去式是 sent。', 'man mail'],
          ['He~他|fixed~修好了|the printer~打印機', 'SVO', '他修好了打印機。', '1:fix,is fixed', 'He is fixed the printer.', '過去式自己站得穩，不用加 is。', 'man printer'],
          ['I~我|lost~弄丟了|my phone~我的電話', 'SVO', '我弄丟了電話。', '1:lose,losed', 'I losed my phone.', 'lose 的過去式是 lost。', 'man phone question'],
          ['We~我們|finished~做完|the job~那份工作', 'SVO', '我們完成了那份工作。', '1:finish,finishing', 'We are finish the job.', '做完了：finish 加 ed，不用 are。', 'people check'],
          ['She~她|knows~認識|my boss~我的老闆', 'SVO', '她認識我的老闆。', '1:know,is know', 'She is know my boss.', 'know 自己是動詞，she 要加 s。', 'woman boss']
        ] },
        { name: '不做、有沒有', s: [
          ["I~我|don't eat~不吃|beef~牛肉", 'SVO', '我不吃牛肉。', "1:not eat,no eat", 'I not eat beef.', "「不吃」是 don't eat。", 'steak cross'],
          ["He~他|doesn't like~不喜歡|me~我", 'SVO', '他不喜歡我。', "2:I,my", "He doesn't like I.", '做對象的「我」是 me，不是 I。', 'man heart cross'],
          ["I~我|didn't see~看不見|him~他", 'SVO', '我看不見他。', "1:didn't saw,not saw", "I didn't saw him.", "didn't 已經是過去，後面用回 see。", 'man question'],
          ['Do~（問）|you~你|have~有|a map~地圖', 'VSVO', '你有沒有地圖？', '0:Are,Does', 'Are you have a map?', '問「有沒有」用 Do，不是 Are。', 'map question'],
          ['Do~（問）|you~你們|take~收|credit cards~信用卡', 'VSVO', '你們收不收信用卡？', '0:Are,Is', 'You take credit cards or not take?', '「收不收」不用說兩次，前面加 Do 就可以。', 'card question']
        ] }
      ]
    },
    {
      name: '在哪裏', shape: 'SVA', idea: '說在哪裏、去哪裏：地點放在動詞後面，不要放前面。',
      ex: 0,
      cmp: [['I in Kowloon live.', 'I live in Kowloon.', '中文「我在九龍住」，英文先說「住」再說地點。'], ['Where the station is?', 'Where is the station?', '問「在哪裏」：Where 之後立刻接 is。']],
      lessons: [
        { name: '我住在哪裏', s: [
          ['I~我|live~住|in Kowloon~在九龍', 'SVA', '我在九龍住。', '2:at Kowloon,on Kowloon', 'I in Kowloon live.', '先說動詞，再說地點。地區用 in。', 'man building'],
          ['She~她|is~是|at work~在上班', 'SVA', '她正在上班。', '2:in work,on work', 'She at work.', '說人在哪裏，都要有 is。', 'woman building'],
          ['The toilet~洗手間|is~是|over there~在那邊', 'SVA', '洗手間在那邊。', '1:are,has', 'The toilet over there.', '「在」＝ is ＋ 地點。', 'toilet arrow'],
          ['My keys~我的鑰匙|are~是|in the car~在車裏', 'SVA', '我的鑰匙在車裏。', '2:in car the,on the car', 'My keys in the car.', '「裏面」用 in，前面要有 are。', 'key car'],
          ['We~我們|are~是|on the bus~在巴士上', 'SVA', '我們在巴士上。', '2:in bus,at bus', 'We are in bus.', '正在坐巴士說 on the bus。', 'people bus']
        ] },
        { name: '去哪裏', s: [
          ['We~我們|went~去了|to Japan~日本', 'SVA', '我們去了日本。', '2:Japan,in Japan', 'We went Japan.', '去一個地方，地名前面要有 to。', 'people plane'],
          ['I~我|am going~正在回|home~家', 'SVA', '我正在回家。', '2:to home,at home', 'I am going to home.', 'home 是例外，不用 to。', 'man home'],
          ['She~她|came~落下了|to my office~我公司', 'SVA', '她來了我的公司。', '1:come,comed', 'She came my office.', 'came 後面要有 to。', 'woman building'],
          ['He~他|walks~走路去|to the station~車站', 'SVA', '他走路去車站。', '1:walk,walking', 'He walk to the station.', 'he 平時做的事，walk 加 s。', 'man train'],
          ['They~他們|moved~搬了|to Canada~去加拿大', 'SVA', '他們搬到加拿大了。', '2:Canada,at Canada', 'They moved Canada.', '「搬到」的「到」就是 to。', 'people box plane']
        ] },
        { name: '問路', s: [
          ['Where~在哪裏|is~是|the station~車站', 'AVS', '車站在哪裏？', '1:are,does', 'Where the station is?', '問句：Where 之後立刻接 is。', 'train question'],
          ['Where~在哪裏|do~（問）|you~你|live~住', 'AVSV', '你住在哪裏？', '1:are,does', 'Where you live?', '有動詞 live，要用 do 幫忙問。', 'home question'],
          ['This bus~這輛巴士|goes~去|to the airport~機場', 'SVA', '這輛巴士去機場。', '1:go,going', 'This bus go to the airport.', 'this bus ＝ it，go 變 goes。', 'bus plane'],
          ['The bank~銀行|is~是|next to the hotel~在酒店旁邊', 'SVA', '銀行在酒店旁邊。', '2:next the hotel,the hotel next', 'The bank is the hotel next to.', '「旁邊」next to 放在酒店前面。', 'money building'],
          ['I~我|am staying~正在住|at this hotel~在這家酒店', 'SVA', '我正在住這家酒店。', '1:staying,am stay', 'I staying at this hotel.', '「正在」＝ am ＋ staying。', 'man bed']
        ] }
      ]
    },
    {
      name: '給人東西', shape: 'SVIO', idea: '給、傳、告訴別人：先說給誰，再說給什麼。',
      ex: 0,
      cmp: [['He gave a card me.', 'He gave me a card.', '中文說「把一張卡給我」，英文倒過來：先「我」，後「那張卡」。'], ['She told to me the price.', 'She told me the price.', '收件人前面不用加 to。']],
      lessons: [
        { name: '給了', s: [
          ['He~他|gave~給了|me~我|a card~一張卡', 'SVIO', '他給了我一張卡。', '2:I,my', 'He gave a card me.', '先收件人 me，再說那樣東西。', 'man gift card'],
          ['I~我|sent~傳了|her~給她|a message~一個訊息', 'SVIO', '我傳了訊息給她。', '2:to her,she', 'I sent to her a message.', '收件人放前面，不用 to。', 'phone speech'],
          ['My wife~我太太|made~做了|me~給我|dinner~晚飯', 'SVIO', '我太太做了晚飯給我。', '1:make,maked', 'My wife made dinner me.', '先 me 後 dinner。make 變 made。', 'woman plate'],
          ['She~她|showed~給…看|us~我們|the room~房間', 'SVIO', '她給我們看了那個房間。', '2:we,our', 'She showed the room us.', '「給人看」只用一個字：show。先 us，後 the room。', 'woman bed'],
          ['My boss~我的老闆|gave~給了|me~我|a day off~一天假', 'SVIO', '老闆給了我一天假。', '3:a off day,day off', 'My boss gave a day off me.', '先 me 後 a day off。', 'boss calendar']
        ] },
        { name: '叫人幫忙', s: [
          ['Give~給|me~我|a minute~一分鐘', 'VIO', '請給我一分鐘。', '0:Gives,To give', 'Give a minute me.', '叫人做事，由動詞開始，不用主角。', 'clock'],
          ['Please send~請傳|me~給我|the address~那個地址', 'VIO', '請把地址傳給我。', '1:I,my', 'Please send the address me.', '先 me 後 the address。', 'phone pin'],
          ['Tell~告訴|me~我|the price~價錢', 'VIO', '告訴我要多少錢。', '0:Say,Speak', 'Say me the price.', '「告訴我」用 tell，不用 say。', 'speech money'],
          ['Show~給…看|me~我|your ticket~你的票', 'VIO', '給我看你的票。', '0:See,Look', 'See me your ticket.', '「給我看」是 show me。', 'ticket'],
          ['Can~可不可以|you~你|give~給|me~我|a receipt~一張收據', 'VSVIO', '可以給我一張收據嗎？', '2:gives,giving', 'You can give a receipt me?', '問人：Can 放最前。之後先 me 後 a receipt。', 'list question']
        ] },
        { name: '請客、教、借', s: [
          ["I~我|will buy~會買|you~請你|lunch~午餐", 'SVIO', '我請你吃午飯。', '1:buying,will buys', 'I will buy lunch you.', '「請你吃午飯」＝買午餐給你，先 you 後 lunch。', 'man plate'],
          ['Can~可不可以|you~你|lend~借|me~給我|a pen~一支筆', 'VSVIO', '可以借一支筆給我嗎？', '2:borrow,lends', 'Can you borrow me a pen?', '借出去用 lend；borrow 是借進來。', 'pen question'],
          ['He~他|taught~教|me~我|English~英文', 'SVIO', '他教過我英文。', '1:teach,teached', 'He teached me English.', 'teach 的過去式是 taught。', 'man book'],
          ['They~他們|charged~收了|us~我們|fifty dollars~五十元', 'SVIO', '他們收了我們五十元。', '2:we,our', 'They charged fifty dollars us.', '先 us 後 fifty dollars。', 'people money'],
          ['She~她|told~告訴了|me~我|a secret~一個秘密', 'SVIO', '她告訴了我一個秘密。', '1:said,telled', 'She said me a secret.', '告訴別人用 tell，過去式是 told。', 'woman speech']
        ] }
      ]
    },
    {
      name: '令人怎樣', shape: 'SVOC', idea: '令一個人、一樣東西變成怎樣：對象後面直接貼狀態。',
      ex: 0,
      cmp: [['This song makes me is happy.', 'This song makes me happy.', '「令我開心」：me 後面直接貼 happy，不用 is。'], ['My job makes I tired.', 'My job makes me tired.', '動詞後面的「我」一定是 me。']],
      lessons: [
        { name: '令我…', s: [
          ['This song~這首歌|makes~令|me~我|happy~開心', 'SVOC', '這首歌令我很開心。', '3:happily,is happy', 'This song makes me is happy.', 'me 後面直接貼 happy，不用 is。', 'sound smile'],
          ['The news~那個消息|made~令|her~她|sad~傷心', 'SVOC', '那個消息令她很傷心。', '2:she,hers', 'The news made she sad.', '動詞後面的「她」用 her。', 'woman sad'],
          ['Coffee~咖啡|keeps~令…一直|me~我|awake~醒着', 'SVOC', '喝咖啡令我睡不着。', '1:keep,keeping', 'Coffee keep me awake.', 'coffee ＝ it，keep 要加 s。', 'cup zzz cross'],
          ['The noise~噪音|made~令|him~他|angry~生氣', 'SVOC', '噪音令他很生氣。', '3:angrily,anger', 'The noise made him is angry.', 'him 後面直接貼 angry。', 'sound angry'],
          ['My job~我的工作|makes~令|me~我|tired~累', 'SVOC', '我的工作令我很累。', '2:I,my', 'My job makes I tired.', '動詞後面的「我」用 me。', 'building zzz']
        ] },
        { name: '把東西弄成怎樣…', s: [
          ['Keep~保持|the door~門|open~開着', 'VOC', '讓門開着，不要關。', '2:is open,opens', 'Keep open is the door.', '先說門，再說它的狀態。', 'door'],
          ['I~我|got~弄得|my shoes~這雙鞋|wet~濕了', 'SVOC', '我弄濕了鞋子。', '3:water,are wet', 'I got my shoes are wet.', '鞋子後面直接貼 wet，不用 are。', 'shoe rain'],
          ['She~她|painted~漆了|the wall~那面牆|white~白色', 'SVOC', '她把牆漆成白色。', '1:paint,is paint', 'She painted white the wall.', '先放牆，後放顏色。', 'woman paint'],
          ['Leave~任由|the light~那盞燈|on~開着', 'VOC', '讓那盞燈開着，不要關。', '2:open,is on', 'Leave the light open.', '燈「開着」是 on，不是 open。', 'light'],
          ['I~我|like~喜歡|my coffee~我的咖啡|hot~熱', 'SVOC', '我喜歡喝熱的咖啡。', '3:is hot,heat', 'I like my coffee is hot.', '咖啡後面直接貼 hot。', 'cup fire']
        ] },
        { name: '叫什麼名字、覺得怎樣', s: [
          ['They~他們|call~叫|me~我|Ben~Ben', 'SVOC', '他們叫我 Ben。', '2:I,my', 'They call me is Ben.', '「叫我 Ben」：me 後面直接貼名字。', 'people speech'],
          ['I~我|find~覺得|English~英文|difficult~難', 'SVOC', '我覺得英文很難。', '3:difficulty,is difficult', 'I find English is very difficulty.', '覺得一樣東西怎樣：find ＋ 那樣東西 ＋ 狀態。', 'man book sad'],
          ['We~我們|named~改名|the dog~那隻狗|Lucky~Lucky', 'SVOC', '我們給狗改名叫 Lucky。', '1:name,are name', 'We named Lucky the dog is.', '先放狗，後放名字。', 'dog heart'],
          ['The test~那個測驗|made~令|me~我|nervous~緊張', 'SVOC', '那個測驗令我很緊張。', '3:nerve,is nervous', 'The test made me nerve.', 'nervous 才是「緊張」的樣子。', 'list sad'],
          ['I~我|want~想要|my steak~我的牛排|well done~全熟', 'SVOC', '我的牛排要全熟。', '3:good done,very cook', 'I want well done is my steak.', '先放牛排，後放幾成熟。全熟是 well done。', 'steak fire']
        ] }
      ]
    },
    {
      name: '放到哪裏', shape: 'SVOA', idea: '把一樣東西放到、帶到一個地方：先說那樣東西，再說地點。',
      ex: 1,
      cmp: [['I at home left my phone.', 'I left my phone at home.', '次序：動詞、那樣東西、地點。'], ['Put on the table the bag.', 'Put the bag on the table.', '先放袋子，後放桌面。']],
      lessons: [
        { name: '放下東西', s: [
          ['Put~放|the bag~袋子|on the table~在桌子上', 'VOA', '把袋子放在桌子上。', '2:in the table,at the table', 'Put on the table the bag.', '先放袋子，後放桌子。「上面」用 on。', 'bag table'],
          ['I~我|left~留下了|my phone~我的電話|at home~在家', 'SVOA', '我把電話留在家裏，忘了帶。', '3:in home,on home', 'I at home left my phone.', '地點放最後。在家是 at home。', 'phone home'],
          ['She~她|put~放了|the milk~牛奶|in the fridge~進冰箱', 'SVOA', '她把牛奶放進冰箱。', '1:putted,is put', 'She putted the milk in the fridge.', 'put 的過去式也是 put，不變。', 'woman fridge'],
          ['Hang~掛|your coat~你的外套|here~在這裏', 'VOA', '把外套掛在這裏。', '2:to here,at here', 'Hang your coat at here.', 'here 前面不用 at。', 'shirt arrow'],
          ['He~他|parked~停了|the car~車|outside~在外面', 'SVOA', '他把車停在外面。', '1:park,is parked', 'He outside parked the car.', '地點放最後。', 'man car']
        ] },
        { name: '送人・帶人', s: [
          ['I~我|will take~會送|you~你|to the airport~去機場', 'SVOA', '我送你去機場。', '3:the airport,in the airport', 'I will take you the airport.', '送去一個地方要有 to。', 'car plane'],
          ['He~他|drove~開車送|us~我們|home~回家', 'SVOA', '他開車送我們回家。', '3:to home,at home', 'He drove us to home.', 'home 前面不用 to。', 'car home'],
          ['She~她|takes~帶|her son~她的兒子|to school~上學', 'SVOA', '她每天送兒子上學。', '1:take,taking', 'She take her son to school.', 'she 平時做的事，take 加 s。', 'woman kid'],
          ['Please take~請送|me~我|to this address~去這個地址', 'VOA', '麻煩載我去這個地址。', '1:I,my', 'Please take to this address me.', '先 me，後地址。坐的士時很有用。', 'car pin'],
          ['I~我|sent~寄了|the box~箱子|to Japan~去日本', 'SVOA', '我把箱子寄到日本了。', '3:Japan,at Japan', 'I sent to Japan box.', '先放箱子，後放 to Japan。', 'box plane']
        ] },
        { name: '公司和日常', s: [
          ['Write~寫|your name~你的名字|on the list~在名單上', 'VOA', '在名單上寫下你的名字。', '2:at the list,in list the', 'On the list write your name is.', '先放你的名字，後放表格。', 'pen list'],
          ['I~我|keep~存放|the receipts~單據|in a box~在一個盒子裏', 'SVOA', '我把單據放在一個盒子裏。', '3:on a box in,in box', 'I keep in box the receipts.', '先放單據，後放盒子。', 'list box'],
          ['She~她|moved~改了|the meeting~會議|to Friday~去星期五', 'SVOA', '她把會議改到星期五了。', '1:move,is moved', 'She moved to Friday meeting.', '先放會議，後放星期五。日子也當成「地點」。', 'calendar arrow'],
          ['Can~可不可以|you~你|put~放|it~它|in a bag~放進袋子', 'VSVOA', '可以幫我放進袋子裏嗎？', '3:he,its', 'Can you put in a bag it?', '先 it，後 in a bag。', 'bag question'],
          ["Don't put~不要放|it~它|there~在那裏", 'VOA', '不要放在那裏。', "0:Not put,No put", 'Not put there.', "叫人不要做，用 Don't，還要說 it。", 'box cross']
        ] }
      ]
    },
    {
      name: '大件', shape: 'SVN', idea: '對象那一格，可以塞進一件事，甚至一整句話。',
      ex: 0, plus: 1,
      cmp: [['I want go home.', 'I want to go home.', '第二個動詞前面要有 to，才塞得進去。'], ["I don't know where is he.", "I don't know where he is.", '塞了進去的問句，用回平時的次序。']],
      lessons: [
        { name: '把一件事塞進去', s: [
          ['I~我|want~想|[to_go:V home:A]~回家', 'SVN', '我想回家。', '2:go home,going home', 'I want go home.', '兩個動詞碰在一起，第二個前面加 to。', 'man home'],
          ['I~我|need~要|[to_see:V a_doctor:O]~看醫生', 'SVN', '我要看醫生。', '2:see a doctor,seeing a doctor', 'I need see a doctor.', 'need 後面的動詞要加 to。', 'man plus'],
          ['She~她|enjoys~很喜歡|[cooking:V]~做飯', 'SVN', '她很喜歡做飯。', '2:to cook,cook', 'She enjoys cook.', 'enjoy 後面用 動詞ing。', 'woman plate'],
          ['We~我們|decided~決定|[to_wait:V]~等', 'SVN', '我們決定等。', '2:wait,waiting', 'We decided wait.', 'decide 後面的動詞要加 to。', 'people clock'],
          ['I~我|forgot~忘記了|[to_lock:V the_door:O]~鎖門', 'SVN', '我忘記了鎖門。', '1:forget,forgetted', 'I forgot lock the door.', '「忘記做」＝ forgot to 做。', 'door key']
        ] },
        { name: '把整句塞進去', s: [
          ['I~我|think~覺得|[he:S is:V right:C]~他是對的', 'SVN', '我覺得他是對的。', '2:he right,him is right', 'I think he right.', '塞進去的那句也要完整：he is right。', 'man speech check'],
          ['I~我|know~知道|[you:S are:V busy:C]~你很忙', 'SVN', '我知道你很忙。', '2:you busy,you is busy', 'I know you busy.', '裏面那句也要有 are。', 'man list'],
          ['She~她|said~說|[she:S was:V sick:C]~她病了', 'SVN', '她說她病了。', '1:say,told', 'She told she was sick.', '「她說」用 said；told 後面要有收件人。', 'woman speech bed'],
          ['I~我|hope~希望|[it:S works:V]~行得通', 'SVN', '希望行得通。', '2:it work,works', 'I hope it work.', '裏面那句 it 要用 works。', 'smile check'],
          ["I~我|don't know~不知道|[where:A he:S is:V]~他在哪裏", 'SVN', '我不知道他在哪裏。', '2:where is he,where he', "I don't know where is he.", '塞了進去就不是問句：where he is。', 'man question']
        ] },
        { name: '大件做主角', s: [
          ['[Learning:V English:O]~學英文|is~是|hard~難', 'NVC', '學英文很難。', '0:Learn English,To learning English', 'Learn English is hard.', '用這件事做主角，動詞要加 ing。', 'book sad'],
          ['[Smoking:V]~吸煙|is not allowed~不准', 'NV', '不准吸煙。', '0:Smoke,To smoking', 'Smoke is not allowed.', '「吸煙」這件事：smoking。', 'smoke cross'],
          ['[What:O he:S said:V]~他說的東西|is~是|true~真', 'NVC', '他說的東西是真的。', '0:He said what,What did he say', 'He said what is true.', '「他說的東西」＝ what he said。', 'man speech check'],
          ["I~我|don't know~不知道|[what:O to_do:V]~該怎麼辦", 'SVN', '我不知道該怎麼辦。', '2:to do what,how to do', "I don't know to do what.", 'what 要放前面：what to do。', 'man question'],
          ['[Finding:V a_taxi:O]~找的士|takes~要用|time~時間', 'NVO', '找的士要花點時間。', '0:Find a taxi,To finding a taxi', 'Find a taxi takes time.', '用這件事做主角，find 加 ing。', 'car clock']
        ] }
      ]
    },
    {
      name: '標籤', shape: 'SDVC', idea: '說清楚是哪一個：中文放前面，英文掛在名詞後面。',
      ex: 0, plus: 1,
      cmp: [['The wear red shirt man is my boss.', 'The man in the red shirt is my boss.', '「穿紅衣服的那個人」：先 the man，再掛標籤。'], ['The I bought phone is broken.', 'The phone I bought is broken.', '「我買的那部電話」：先 the phone，再掛 I bought。']],
      lessons: [
        { name: '短標籤', s: [
          ['The man~那個男人|in the red shirt~穿紅衣服|is~是|my boss~我的老闆', 'SDVC', '穿紅衣服的那個人是我的老闆。', '1:on the red shirt,the red shirt', 'The wear red shirt man is my boss.', '先說人，再掛「穿紅衣服」。', 'man shirt'],
          ['I~我|want~想要|the one~那個|on the left~左邊', 'SVOD', '我要左邊的那個。', '3:in the left,left the', 'I want left side the one.', '先 the one，再說哪一個。', 'arrow box'],
          ['The shop~店鋪|near my home~我家附近|is~是|cheap~便宜', 'SDVC', '我家附近那家店鋪很便宜。', '1:near of my home,my home near', 'My home near shop is cheap.', '先放店鋪，再掛「我家附近」。', 'shop money'],
          ['I~我|would like~想要|a room~一間房間|with a window~有窗', 'SVOD', '我想要一間有窗的房間。', '3:have a window,has window', 'I would like a have window room.', '「有窗的」掛後面，用 with。', 'bed window'],
          ['The bag~袋子|on the chair~在椅子上|is~是|mine~我的', 'SDVC', '椅子上的袋子是我的。', '3:my,me', 'The on the chair bag is mine.', '先放袋子，再掛「在椅子上」。「我的」在句尾用 mine。', 'bag chair']
        ] },
        { name: '長標籤', s: [
          ['The woman~那個女人|who called~打來|is~是|my sister~我姐姐', 'SDVC', '打電話來的那個女人是我姐姐。', '1:called,she called', 'The called woman is my sister.', '人後面用 who 掛一件事。', 'woman phone'],
          ['I~我|have~有|a friend~一個朋友|who lives in Japan~住在日本', 'SVOD', '我有一個朋友住在日本。', '3:live in Japan,he lives in Japan', 'I have a friend live in Japan.', '第二件事要用 who 掛上去。', 'people plane'],
          ['This~這輛|is~是|the bus~巴士|that goes to the airport~去機場', 'SVCD', '這輛是去機場的巴士。', '3:go to the airport,it goes to the airport', 'This is go to the airport bus.', '先巴士，再用 that 掛「去機場」。', 'bus plane'],
          ['The phone~那部電話|I bought~我買|is~是|broken~壞了', 'SDVC', '我買的那部電話壞了。', '1:I bought it,my bought', 'The I bought phone is broken.', '先放電話，再掛「我買的」。', 'phone cross'],
          ['The food~那些食物|we ordered~我們點的|is~是|cold~冷', 'SDVC', '我們點的食物全冷了。', '1:we ordered it,our ordered', 'We ordered food is cold.', '先放食物，再掛「我們點的」。', 'plate cross']
        ] },
        { name: '一個動詞做標籤', s: [
          ['The girl~那個女孩|standing there~站在那裏|is~是|my daughter~我的女兒', 'SDVC', '站在那裏的女孩是我的女兒。', '1:stand there,is standing there', 'The stand there girl is my daughter.', '正在做的事掛後面，用 動詞ing。', 'kid arrow'],
          ['I~我|have~有|something~一些東西|to tell you~要跟你說', 'SVOD', '我有些東西要跟你說。', '3:tell you,telling you', 'I have something tell you.', '「要做的東西」用 to 掛在後面。', 'man speech'],
          ['I~我|need~要|a place~一個地方|to stay~住', 'SVOD', '我要找一個地方住。', '3:stay,staying', 'I need a stay place.', '先地方，再掛 to stay。', 'home question'],
          ['The car~車|parked outside~停在外面|is~是|his~他的', 'SDVC', '停在外面的那輛車是他的。', '1:parking outside,is parked outside', 'The outside park car is his.', '車是「被人停」在這裏，用 parked。', 'car arrow'],
          ['I~我|got~收到|an email~電郵|written in English~用英文寫', 'SVOD', '我收到一封用英文寫的電郵。', '3:write in English,writing in English', 'I got a write in English email.', '被人寫的，用 written。', 'mail speech']
        ] }
      ]
    },
    {
      name: '背景', shape: 'SVOM', idea: '什麼時候、為什麼、怎樣做：通常放句尾，整塊掛上去。',
      ex: 2, plus: 1,
      cmp: [['Because it was cheap, so I bought it.', 'Because it was cheap, I bought it.', '有 because 就不要再用 so。'], ['I very like this place.', 'I really like this place.', 'very 不可以貼着動詞，用 really。']],
      lessons: [
        { name: '什麼時候', s: [
          ['I~我|go~去|to the gym~健身室|after work~下班之後', 'SVAM', '我下班之後去健身室。', '3:after finish work,behind work', 'I after work go to the gym.', '中文放中間，英文放句尾（或者句首）。', 'man clock'],
          ['Call~打電話給|me~我|when you arrive~你到的時候', 'VOM', '你到了就打電話給我。', '2:when you will arrive,when arrive you', 'Call me when you will arrive.', 'when 後面說將來，也不用 will。', 'phone pin'],
          ['I~我|brush~刷|my teeth~牙|before I sleep~我睡覺之前', 'SVOM', '我睡覺之前會刷牙。', '3:before I will sleep,before me sleep', 'I before sleep brush my teeth.', '「之前」before 放在這件事前面。', 'smile bed'],
          ['I~我|have worked~做了|here~在這裏|for ten years~十年', 'SVAM', '我在這裏做了十年。', '1:am working,working', 'I am work here ten years.', '做到現在還在做：have worked … for。', 'building calendar'],
          ['We~我們|met~認識|in 2015~在 2015 年', 'SVM', '我們在 2015 年認識的。', '2:on 2015,at 2015', 'We in 2015 meet.', '年份用 in。meet 變 met。', 'people calendar']
        ] },
        { name: '為什麼、雖然', s: [
          ['He~他|was~是|late~遲到|because of the rain~因為下雨', 'SVCM', '因為下雨，他遲到了。', '3:because the rain,so the rain', 'Because of the rain, so he was late.', 'because of 後面跟一樣東西；不要再加 so。', 'man rain clock'],
          ['Because it was cheap,~因為便宜|I~我|bought~買了|it~它', 'MSVO', '因為便宜，所以我買了。', '2:buy,buyed', 'Because it was cheap, so I bought it.', '有 because 就不要再用 so。', 'money bag'],
          ['Although it was raining,~雖然下着雨|we~我們|went~去了|out~外出', 'MSVA', '雖然下着雨，但是我們也外出了。', '2:go,goed', 'Although it was raining, but we went out.', '有 although 就不要再用 but。', 'people rain'],
          ['I~我|went~回了|home~家|to cook dinner~做飯', 'SVAM', '我回家做飯了。', '3:cook dinner,for cook dinner', 'I went home for cook dinner.', '為了做一件事，用 to ＋ 動詞。', 'home plate'],
          ["I~我|can't come~來不了|because I have to work~因為要上班", 'SVM', '我來不了，因為要上班。', '2:because I have to working,because have to work', "I can't come because have to work.", 'because 後面是整句，要有主角 I。', 'man building cross']
        ] },
        { name: '如果、怎樣做', s: [
          ['If it rains,~如果下雨|I~我|will stay~會留|at home~在家', 'MSVA', '如果下雨，我就留在家。', '2:stays,staying', 'If it will rain, I will stay at home.', 'if 那邊不用 will，另一邊才用。', 'rain home'],
          ['Can~可不可以|you~你|speak~說|slowly~慢慢', 'VSVM', '可以說慢一點嗎？', '3:slowness,in slow', 'Can slowly you speak?', '怎樣做，放在動詞後面。', 'speech clock'],
          ['We~我們|went~去|there~那裏|by train~坐火車', 'SVAM', '我們坐火車去。', '3:by the train sit,on train', 'We by train went there.', '坐什麼去，放句尾：by train。', 'people train'],
          ['I~我|really~真的很|like~喜歡|this place~這裏', 'SMVO', '我真的很喜歡這裏。', '1:very,much', 'I very like this place.', 'very 不可以貼着動詞，用 really。', 'home heart'],
          ['If you need help,~如果要幫忙|call~打電話給|me~我', 'MVO', '如果要幫忙，就打電話給我。', '0:If you will need help;,If need you help;', 'If need help, you call to me.', 'if 後面也要有主角；call me 不用 to。', 'question phone']
        ] }
      ]
    },
    /* ───── 第二程：第 11–16 種句型（路線第 7–12 站用；測試卷淨係測頭 10 種） ───── */
    {
      name: '比較', shape: 'SVCM', idea: '誰便宜一點、貴一點：短字加 er，長字前面加 more，再用 than 說和誰比。',
      ex: 0, plus: 1,
      cmp: [['This is more cheap.', 'This is cheaper.', '短字加 er，長字先加 more。'], ['He is taller me.', 'He is taller than me.', '跟別人比，中間要有 than。']],
      lessons: [
        { name: '便宜一點、貴一點', s: [
          ['This one~這個|is~是|cheaper~便宜一點|than that one~比那個', 'SVCM', '這個比那個便宜。', '2:more cheap,cheap', 'This one is more cheap than that one.', '短字加 er：cheap → cheaper，不用再加 more。', 'bag money'],
          ['The train~火車|is~是|faster~快一點|than the bus~比巴士', 'SVCM', '火車比巴士快。', '2:fast,more fast', 'The train is fast than the bus.', '有 than，形容詞就要變：fast → faster。', 'train bus'],
          ['The new phone~新電話|is~是|more expensive~貴一點|than mine~比我那部', 'SVCM', '新電話比我那部貴。', '2:expensiver,expensive', 'The new phone is expensiver than mine.', '長字不加 er，前面加 more。', 'phone money'],
          ['My room~我的房間|is~是|smaller~小一點|than yours~比你的', 'SVCM', '我的房間比你的小。', '3:than you,that yours', 'My room is smaller than you.', '房間跟房間比：yours ＝你的房間，不是和「你」比。', 'bed home'],
          ['I~我|feel~覺得|better~好一點|today~今天', 'SVCM', '我今天好一點了。', '2:more good,gooder', 'I feel more good today.', 'good 是特別的字：變 better。差一點就是 worse。', 'man smile', 'today|I|feel|better']
        ] },
        { name: '最、一樣', s: [
          ['This~這家|is~是|the best restaurant~最好的餐廳|in town~全區', 'SVCM', '這家是全區最好的餐廳。', '2:the most good restaurant,best restaurant', 'This is the most good restaurant in town.', '「最」要有 the：good → the best。', 'bowl heart'],
          ['August~八月|is~是|the hottest month~最熱的月份|of the year~一年之中', 'SVCM', '八月是一年之中最熱的月份。', '2:the most hot month,hottest month', 'August is most hot month of the year.', '短字加 est，前面加 the。', 'calendar fire'],
          ['My bag~我的袋子|is~是|as big as~一樣大|yours~你的', 'SVCM', '我的袋子跟你的一樣大。', '2:same big as,as big than', 'My bag is same big as yours.', '「一樣…」：as ＋形容詞＋ as。', 'bag check'],
          ['The stairs~走樓梯|are~是|not as fast as~沒有這麼快|the lift~坐升降機', 'SVCM', '走樓梯沒有坐升降機那麼快。', '2:not fast than,not as fast than', 'The stairs are not fast than the lift.', '「沒那麼…」：not as … as。', 'building clock'],
          ['This shop~這家店鋪|has~有|the lowest prices~最低的價錢', 'SVO', '這家店鋪的價錢最便宜。', '2:the most low prices,lowest price', 'This shop has the most low prices.', 'low → the lowest。說價錢用 low，不用 cheap。', 'shop money']
        ] },
        { name: '太、夠', s: [
          ['This coffee~這杯咖啡|is~是|too hot~太熱|to drink~喝', 'SVCM', '這杯咖啡太熱，喝不了。', '3:for drink,drinking', 'This coffee is too hot for drink.', 'too … to …：太…，所以做不到。', 'cup fire'],
          ['The shirt~那件衣服|is~是|too small~太小|for me~對我來說', 'SVCM', '那件衣服對我來說太小。', '2:too much small,small too', 'The shirt is too much small for me.', '形容詞前面用 too，不用 too much。', 'shirt cross'],
          ['I~我|am~是|old enough~夠大|to drive~開車', 'SVCM', '我夠大，可以開車了。', '2:enough old,enough older', 'I am enough old to drive.', 'enough 放在形容詞後面：old enough。', 'man car'],
          ['We~我們|have~有|enough time~夠時間|to eat~吃東西', 'SVOM', '我們有足夠時間吃東西。', '2:time enough,enough times', 'We have time enough to eat.', 'enough 放在名詞前面：enough time。', 'clock bowl'],
          ['There~（這裏）|are~有|too many people~太多人|here~這裏', 'SVOA', '這裏太多人。', '2:too much people,too many person', 'Here have too many people.', '數得到用 many，數不到用 much。「有」用 there are。', 'people cross']
        ] }
      ]
    },
    {
      name: '什麼時候做', shape: 'SVOM', idea: '動詞一變，時間就變：正在做用 be ＋ ing，做了用 have ＋過去分詞，將會做用 will。',
      ex: 0, plus: 1,
      cmp: [['I am lost my key.', 'I have lost my key.', '「不見了」用 have lost；I am lost 是「我迷路」。'], ['He already go home.', 'He has already gone home.', '「已經…了」：has already ＋過去分詞。']],
      lessons: [
        { name: '正在做', s: [
          ['We~我們|are waiting for~正在等|the bus~巴士', 'SVO', '我們正在等巴士。', '1:waiting for,are wait for', 'We waiting for the bus.', '「正在…」要兩件：are ＋ waiting。', 'people bus'],
          ['She~她|is talking~正在講電話|on the phone~電話', 'SVM', '她正在講電話。', '1:is talk,talking', 'She is talk on the phone.', 'is 後面的動詞要加 ing。', 'woman phone'],
          ['I~我|was sleeping~正在睡覺|when you called~你打來的時候', 'SVM', '你打來的時候，我正在睡覺。', '1:am sleeping,was sleep', 'I am sleeping when you called.', '打電話來是之前的事，所以用 was sleeping。', 'bed phone'],
          ['They~他們|are building~正在蓋|a new station~一個新車站', 'SVO', '他們正在蓋一個新車站。', '1:building,are build', 'They building a new station.', '正在蓋：are ＋ building，兩件都要有。', 'building train'],
          ['What~什麼|are~（問）|you~你|looking for~正在找', 'OVSV', '你正在找什麼？', '1:do,is', 'What you looking for?', '問「正在…」：are 走到 you 前面。', 'question bag']
        ] },
        { name: '做了沒有', s: [
          ['I~我|have lost~弄丟了|my passport~護照', 'SVO', '我弄丟了護照。', '1:have lose,am lost', 'I am lost my passport.', 'have ＋ lost ＝到現在還沒找回。', 'man book'],
          ['We~我們|have already paid~已經付了|the bill~帳單', 'SVO', '我們已經付了帳單。', '1:already have pay,have already pay', 'We already pay the bill.', 'already 放在 have 和動詞中間。', 'people money'],
          ["He~他|hasn't replied~回覆|yet~還沒", 'SVM', '他還沒回覆。', "1:didn't replied,hasn't reply", "He hasn't reply yet.", "「還沒」：hasn't ＋過去分詞，yet 放最後。", 'mail clock'],
          ['Have~有沒有|you~你|ever been~去過|to Osaka~大阪', 'VSVA', '你有沒有去過大阪？', '2:ever gone,never been', 'You ever go to Osaka?', '「去過」用 been；gone 是去了還沒回來。', 'plane question'],
          ['The shop~店鋪|has just closed~剛剛關了門', 'SV', '店鋪剛剛關了門。', '1:just has close,is just close', 'The shop just close.', 'just 放在 has 和動詞中間。', 'shop door']
        ] },
        { name: '將會', s: [
          ['The sale~大減價|will end~會結束|on Sunday~星期日', 'SVM', '大減價會在星期日結束。', '1:will ends,will ending', 'The sale will ends on Sunday.', 'will 後面的動詞不用變。', 'shop calendar'],
          ['We~我們|are going to move~打算搬家|next month~下個月', 'SVM', '我們打算下個月搬家。', '1:going to move,are going move', 'We going to move next month.', '打算做：are going to ＋動詞。', 'home box', 'next month|We|are going to move'],
          ['The train~火車|leaves~開|at 6:45~六點四十五分', 'SVM', '火車六點四十五分開。', '1:leave,leaving', 'The train leave at 6:45.', '時間表用平時式：leaves。', 'train clock'],
          ['I~我|will finish~會做完|the work~這份工作|by Friday~星期五之前', 'SVOM', '我星期五之前會完成這份工作。', '3:until Friday,in Friday', 'I will finish the work until Friday.', 'by ＝最遲那個時候；until ＝一直到那個時候。', 'list calendar'],
          ["It~（天氣）|won't rain~不會下雨|tomorrow~明天", 'SVM', '明天不會下雨。', "1:don't will rain,won't rains", "It doesn't will rain tomorrow.", "will ＋ not ＝ won't。", 'rain cross', "tomorrow|It|won't rain"]
        ] }
      ]
    },
    {
      name: '可以還是必須', shape: 'SVO', idea: 'must、should、may、can 這些小字，告訴你是一定要、最好、可能還是可以。',
      ex: 0, plus: 1,
      cmp: [['You must to wait.', 'You must wait.', 'must、can、should 後面不用 to。'], ["You don't have to smoke here.", 'You must not smoke here.', "不准用 must not；don't have to 是「不用」。"]],
      lessons: [
        { name: '一定要、不准', s: [
          ['You~你|must take~一定要吃|this medicine~這種藥', 'SVO', '你一定要吃這種藥。', '1:must to take,must taking', 'You must to take this medicine.', 'must 後面直接跟動詞，不用 to。', 'man plus'],
          ['You~你|must not drive~不可以開車|after taking it~吃了之後', 'SVM', '吃了之後不可以開車。', "1:don't must drive,must not to drive", "You don't must drive after taking it.", '不准：must not ＋動詞。', 'car cross'],
          ['Children~小孩|have to stay~要留|with an adult~和大人一起', 'SVM', '小孩要和大人一起。', '1:has to stay,have stay', 'Children has to stay with an adult.', 'children 是很多個，用 have to。', 'kid people'],
          ["You~你|don't have to pay~不用付錢|today~今天", 'SVM', '你今天不用付錢。', "1:must not pay,don't have pay", 'You must not pay today.', "don't have to ＝不用；must not ＝不准。", 'money cross', "today|You|don't have to pay"],
          ['Phones~電話|must be turned off~一定要關掉', 'SV', '電話一定要關。', '1:must turn off,must be turn off', 'Phones must turn off.', '電話是「被人關」：must be turned off。', 'phone cross']
        ] },
        { name: '最好、可不可以', s: [
          ['You~你|can take~可以吃|it~它|with food~和食物一起', 'SVOM', '你可以把藥和食物一起吃。', '3:with eat,by food', 'You can take it with eat.', 'with 後面跟一樣東西：food，不是 eat。', 'bowl plus'],
          ['You~你|should drink~最好喝|more water~多一點水', 'SVO', '你最好多喝一點水。', '1:should to drink,should drinking', 'You should to drink more water.', 'should ＝最好，後面直接跟動詞。', 'cup man'],
          ["You~你|shouldn't sit~最好不要坐|for too long~太久", 'SVM', '你最好不要坐太久。', "1:don't should sit,shouldn't to sit", "You don't should sit for too long.", "should ＋ not ＝ shouldn't。", 'chair clock'],
          ['May~可不可以|I~我|see~看看|your card~你的卡', 'VSVO', '可以給我看看你的卡嗎？', '0:Am,Do', 'I may see your card?', 'May I …? 是很客氣的問法。', 'card question'],
          ['You~你|had better see~最好去看|a doctor~醫生', 'SVO', '你最好去看醫生。', '1:have better see,had better to see', 'You better to see a doctor.', 'had better ＋動詞，語氣比 should 重。', 'man heart']
        ] },
        { name: '可能、一定是', s: [
          ['This medicine~這種藥|may make~可能會令|you~你|sleepy~很睏', 'SVOC', '這種藥可能會令你很睏。', '1:may makes,maybe make', 'This medicine maybe make you sleepy.', 'may ＋動詞＝可能會。maybe 要放在句頭。', 'plus zzz'],
          ['It~（天氣）|might rain~可能下雨|later~晚一點', 'SVM', '晚一點可能下雨。', '1:might rains,might to rain', 'It might to rain later.', 'might ＝可能，後面直接跟動詞。', 'rain question', 'later|It|might rain'],
          ['The pain~疼痛|could last~可能會維持|for a week~一個星期', 'SVM', '疼痛可能會維持一個星期。', '1:could lasts,could lasting', 'The pain could lasts for a week.', 'could ＝有機會。last 在這裏是動詞：維持。', 'man calendar'],
          ['He~他|must be~一定是|at home~在家', 'SVA', '他一定在家。', '1:must,must is', 'He must at home.', '很肯定地猜：must be。', 'home man'],
          ["It~這件事|can't be~不可能是|true~真", 'SVC', '這件事不可能是真的。', "1:mustn't be,can't", "It can't true.", "很肯定不是：can't be。", 'question cross']
        ] }
      ]
    },
    {
      name: '被人做', shape: 'SVM', idea: '不說是誰做，只說東西怎樣：be ＋過去分詞。通告、工作 email 經常看到。',
      ex: 0, plus: 1,
      cmp: [['The meeting has cancelled.', 'The meeting has been cancelled.', '會議不會自己取消自己，要有 been。'], ['I was stolen my phone.', 'My phone was stolen.', '被人偷的是電話，所以電話做主角。']],
      lessons: [
        { name: '平時', s: [
          ['The room~房間|is cleaned~有人打掃|every day~每天', 'SVM', '房間每天有人打掃。', '1:cleans,is cleaning', 'The room cleans every day.', '房間不會自己打掃：is cleaned。', 'bed calendar'],
          ['Breakfast~早餐|is included~包括', 'SV', '包括早餐。', '1:includes,is include', 'Breakfast is include.', '「包埋」：is included。', 'plate check'],
          ['This bag~這個袋子|is made~是…製造|in Japan~在日本', 'SVA', '這個袋子是日本製造的。', '1:made,is make', 'This bag made in Japan.', '製造：is made。', 'bag flag'],
          ['Dogs~狗|are not allowed~不准進入|in the shop~店鋪', 'SVA', '狗不准進入店鋪。', '1:not allow,are not allow', 'Dogs not allow in the shop.', '不准：are not allowed。', 'dog cross'],
          ['English~英文|is spoken~有人說|here~這裏', 'SVA', '這裏有人說英文。', '1:is speak,speaks', 'English speaks here.', 'speak → spoken。', 'speech flag']
        ] },
        { name: '已經被人做了', s: [
          ['The meeting~會議|was cancelled~取消了|yesterday~昨天', 'SVM', '會議昨天取消了。', '1:cancelled,was cancel', 'The meeting was cancel yesterday.', '過去的事：was ＋ cancelled。', 'calendar cross', 'yesterday|The meeting|was cancelled'],
          ['My wallet~我的錢包|was stolen~被人偷了|on the bus~在巴士上', 'SVA', '我的錢包在巴士上被人偷了。', '1:was steal,stole', 'My wallet stole on the bus.', 'steal → stolen。', 'bag bus'],
          ['Your order~你的訂單|has been sent~已經寄出', 'SV', '你的訂單已經寄出。', '1:has sent,has been send', 'Your order has sent.', '已經被人寄出：has been sent。', 'box arrow'],
          ['The photos~那些照片|were taken~拍|by my son~我兒子', 'SVM', '那些照片是我兒子拍的。', '2:from my son,of my son', 'The photos were taken from my son.', '是誰做的，用 by。', 'photo kid'],
          ['Three people~三個人|were hurt~受了傷|in the fire~那場火災', 'SVM', '那場火災令三個人受傷。', '1:was hurt,were hurted', 'Three people was hurt in the fire.', '三個人用 were；hurt 不用變。', 'people fire']
        ] },
        { name: '將會、一定要', s: [
          ['You~你|will be told~會收到通知|by email~用 email', 'SVM', '你會收到 email 通知。', '1:will told,will be tell', 'You will told by email.', '會被人通知：will be told。', 'mail check'],
          ['The form~表格|must be signed~一定要簽名', 'SV', '表格一定要簽名。', '1:must sign,must be sign', 'The form must sign.', '表格是被人簽的：must be signed。', 'list pen'],
          ['The road~那條路|will be closed~會封|until May~直到五月', 'SVM', '那條路會封閉到五月。', '1:will close be,will be close', 'The road will be close until May.', 'will be ＋ closed。', 'bus cross'],
          ['The report~那份報告|needs to be checked~要檢查|again~再', 'SVM', '那份報告要再檢查。', '1:needs to check,need to be check', 'The report needs to check again.', '那份報告不會自己檢查：to be checked。', 'list question'],
          ['No food~沒有食物|can be taken~可以帶|into the room~帶進房間', 'SVA', '不准帶食物進房間。', '1:can take,can be took', 'No food can take into the room.', 'take → taken。No … can ＝全部都不准。', 'bowl cross']
        ] }
      ]
    },
    {
      name: '長主角', shape: 'SDVC', idea: '新聞和文章的主角很長。先找真正的動詞，動詞前面整塊就是主角。',
      ex: 0, plus: 1,
      cmp: [['The price of apples are high.', 'The price of apples is high.', '找回主角：price 才是主角，不是 apples。'], ['People live here are happy.', 'People living here are happy.', '一句只有一個真動詞，另一個加 ing 做標籤。']],
      lessons: [
        { name: '一個 of 接一個', s: [
          ['The price~價錢|of food~食物的|is~是|too high~太高', 'SDVC', '食物的價錢太高。', '2:are,have', 'The price of food are too high.', '主角是 price，不是 food，用 is。', 'bowl money'],
          ['One~一個|of my friends~我朋友之中|lives~住|in Canada~加拿大', 'SDVA', '我有一個朋友住在加拿大。', '1:of my friend,my friends', 'One of my friend lives in Canada.', '很多個之中的一個：friends 要有 s。', 'people home'],
          ['The number~數目|of tourists~遊客的|has risen~上升了|this year~今年', 'SDVM', '今年遊客的數目上升了。', '2:have risen,has rise', 'The number of tourists have risen this year.', '主角是 number，用 has。', 'people plane', 'this year|The number|of tourists|has risen'],
          ['The end~結尾|of the film~電影的|was~是|sad~傷心', 'SDVC', '電影的結尾很傷心。', '2:were,had', 'The end the film was sad.', '「A 的 B」＝ B of A。', 'photo sad'],
          ['The cause~原因|of the fire~那場火災的|is~是|not clear~還不清楚', 'SDVC', '那場火災的原因還沒弄清楚。', '3:not clearly,no clear', 'The cause of the fire not clear.', '長主角後面，也不可以漏了 is。', 'fire question']
        ] },
        { name: '中間插一句', s: [
          ['Mr Lee,~李先生|a taxi driver,~（是的士司機）|found~找到了|the bag~袋子', 'SDVO', '的士司機李先生找到了袋子。', '2:finding,was find', 'Mr Lee is a taxi driver found the bag.', '兩個逗號中間是補充，拿走它，句子也完整。', 'man bag'],
          ['The bridge,~那座橋|which opened in 1980,~（1980 年落成）|is~是|too old~太舊', 'SDVC', '那座 1980 年落成的橋太舊了。', '1:that open in 1980;,which open in 1980;', 'The bridge, opened in 1980 which, is too old.', '補充一樣東西，用 which 開頭。', 'building calendar'],
          ['The hotel~那家酒店|near the station~車站附近|was~是|full~滿', 'SDVC', '車站附近的那家酒店滿了。', '2:were,had', 'The hotel was near the station full.', '補充完，才到真正的動詞。', 'home train'],
          ['The man~那個男人|in the next room~隔壁|sings~唱歌|every night~每晚', 'SDVM', '隔壁那個男人每晚唱歌。', '2:sing,singing', 'The man in the next room sing every night.', '主角是 the man，動詞加 s。', 'man sound'],
          ['The woman~那個女人|whose car was hit~她的車被人撞了|called~打電話給|the police~警察', 'SDVO', '車子被人撞了的那個女人報了警。', '1:who car was hit,which car was hit', 'The woman who her car was hit called the police.', '「她的」掛標籤用 whose。', 'woman car']
        ] },
        { name: '新聞經常看到', s: [
          ['People~人|living nearby~住在附近|heard~聽到|a loud noise~一聲巨響', 'SDVO', '住在附近的人聽到一聲巨響。', '1:live nearby,lived nearby', 'People live nearby heard a loud noise.', '一句只有一個真動詞：heard。living 是標籤。', 'people sound'],
          ['A house~一間房子|built in 1920~1920 年蓋的|was sold~賣了|last week~上星期', 'SDVM', '一間 1920 年蓋的房子上星期賣了。', '1:building in 1920,was built in 1920', 'A house was built in 1920 was sold last week.', 'built in 1920 是標籤，was sold 才是動詞。', 'home money', 'last week|A house|built in 1920|was sold'],
          ['Anyone~任何人|with information~有消息的|should call~應該打電話給|the police~警察', 'SDVO', '有消息的人應該打電話給警察。', '1:who information,have information', 'Anyone have information should call the police.', 'with ＝有…的。', 'phone question'],
          ['After losing his job,~失去工作之後|he~他|opened~開了|a cafe~一間 cafe', 'MSVO', '他失去工作之後，開了一家 cafe。', '0:After lost his job;,After lose his job;', 'After lost his job, he opened a cafe.', 'after 後面跟動詞 ing。', 'cup shop'],
          ['What happened next~之後發生的事|surprised~嚇壞了|everyone~所有人', 'SVO', '之後發生的事嚇壞了所有人。', '0:What did happen next,That happened next', 'What did happen next surprised everyone.', '整件事做主角：what happened next。', 'people question']
        ] }
      ]
    },
    {
      name: '別人說的話', shape: 'SVN', idea: '轉述別人說的話：said、told、asked 後面塞進整句，動詞通常退後一步。',
      ex: 0, plus: 1,
      cmp: [['He said me the news.', 'He told me the news.', 'said 後面不跟人；told 後面一定跟人。'], ['She asked where is it.', 'She asked where it was.', '塞進去的問句，用回平時的次序。']],
      lessons: [
        { name: '她說', s: [
          ['She~她|said~說|[she:S was:V tired:C]~她很累', 'SVN', '她說她很累。', '2:she tired,her was tired', 'She said she tired.', 'said 後面那句也要完整：she was tired。', 'woman zzz'],
          ['He~他|told~對…說|me~我|[the_shop:S was_closed:V]~店鋪關了', 'SVIN', '他對我說那家店鋪關了。', '1:said,talked', 'He said me the shop was closed.', '跟誰說：told me，不是 said me。', 'man shop'],
          ['The doctor~醫生|says~說|[I:S need:V rest:O]~我要休息', 'SVN', '醫生說我要休息。', '1:say,tells', 'The doctor say I need rest.', 'the doctor 是一個人：says。', 'man bed'],
          ['Experts~專家|believe~相信|[prices:S will_fall:V]~價錢會下跌', 'SVN', '專家相信價錢會下跌。', '2:prices will falls,price will falling', 'Experts believe prices fall will.', 'believe 後面塞整句進去。', 'people money'],
          ["The sign~牌子|says~寫着|[we:S can't_park:V here:A]~我們不可以在這裏停車", 'SVN', '牌子寫着不可以在這裏停車。', '1:writes,is said', "The sign writes we can't park here.", '牌子、信「寫着」：says，不是 writes。', 'sign car']
        ] },
        { name: '叫我、問我', s: [
          ['She~她|told~叫|me~我|[to_wait:V outside:A]~在外面等', 'SVIN', '她叫我在外面等。', '3:wait outside,waiting outside', 'She told me wait outside.', '叫別人做事：tell 人 to 做。', 'woman door'],
          ['He~他|asked~叫|me~我|[not_to_tell:V anyone:O]~不要告訴別人', 'SVIN', '他叫我不要告訴別人。', "3:don't tell anyone,to not telling anyone", "He asked me don't tell anyone.", '叫別人不要：not to ＋動詞。', 'man speech'],
          ['They~他們|asked~問|[if:M I:S was:V free:C]~我有沒有空', 'SVN', '他們問我有沒有空。', '2:if was I free,was I free', 'They asked was I free.', '「有沒有」塞進去，前面用 if，次序變回平時一樣。', 'question calendar'],
          ['I~我|asked~問|her~她|[where:M she:S lived:V]~她住在哪裏', 'SVIN', '我問她住在哪裏。', '3:where did she live,where lived she', 'I asked her where did she live.', '塞進去的問句，不用 did。', 'question home'],
          ["I~我|don't know~不知道|[why:M he:S left:V]~他為什麼走了", 'SVN', '我不知道他為什麼走了。', '2:why did he leave,why he leave', "I don't know why did he leave.", 'why 後面用平時次序：he left。', 'man door']
        ] },
        { name: '說意見', s: [
          ['I~我|think~覺得|[it:S is:V a_good_idea:C]~這個主意很好', 'SVN', '我覺得這個主意很好。', '2:it a good idea,is a good idea', 'I think is a good idea.', '英文不可以沒有主角：it is。', 'light smile'],
          ["I~我|don't think~不覺得|[he:S will_come:V]~他會來", 'SVN', '我覺得他不會來。', '1:think not,not think', 'I not think he will come.', "英文習慣把「不」放前面：I don't think …", 'man question'],
          ['It~（這件事）|seems~似乎|[nobody:S knows:V]~沒有人知道', 'SVN', '似乎沒有人知道。', '1:seem,is seem', 'It seem nobody knows.', 'it 後面的動詞加 s：seems。', 'question people'],
          ['My mother~我媽媽|hopes~希望|[I:S will_get:V a_better_job:O]~我找到好一點的工作', 'SVN', '我媽媽希望我找到好一點的工作。', '1:hope,wishes me', 'My mother hope I will get a better job.', 'my mother 是一個人：hopes。', 'woman heart'],
          ['The problem~問題|is~是|[we:S have:V no_time:O]~我們沒時間', 'SVN', '問題是我們沒時間。', '2:we not have time,have no time', 'The problem is have no time.', 'is 後面塞進整句，要有主角 we。', 'clock cross']
        ] }
      ]
    },
    {
      name: '怎樣做', shape: 'SVOM', idea: '說明書和食譜經常看到：by 說用什麼方法，before、after 說先後，without 說不要做什麼。後面的動詞全部加 ing。',
      ex: 0, plus: 1,
      cmp: [['Turn it off by push this.', 'Turn it off by pushing this.', 'by 後面的動詞要加 ing。'], ['She went out without lock the door.', 'She went out without locking the door.', 'without ＋ ing ＝沒有做到那樣東西。']],
      lessons: [
        { name: '先後次序', s: [
          ['Wash~洗|your hands~雙手|before cooking~煮食之前', 'VOM', '煮食之前要洗手。', '2:before cook,before to cook', 'Wash your hands before cook.', 'before 後面的動詞要加 ing。', 'drop bowl', 'before cooking|Wash|your hands'],
          ['Cut~切|the meat~肉|into small pieces~小塊', 'VOM', '把肉切成小塊。', '2:to small pieces,in small piece', 'Cut the meat to small pieces.', '切「成」小塊：into。', 'steak plate'],
          ['After adding the milk,~加了牛奶之後|cook~煮|it~它|for two minutes~兩分鐘', 'MVOM', '加了牛奶之後，再煮兩分鐘。', '0:After add the milk;,After adds the milk;', 'After add the milk, cook it for two minutes.', 'after 後面的動詞要加 ing。', 'bowl clock'],
          ['Keep~繼續|stirring~攪|until the soup is hot~直到湯變熱', 'VOM', '一直攪拌，直到湯變熱。', '1:stir,to stir', 'Keep stir until the soup is hot.', 'keep ＋ ing ＝不要停。', 'bowl fire', 'until the soup is hot|Keep|stirring'],
          ['Leave~留|the cake~蛋糕|in the oven~在焗爐裏|for an hour~一個小時', 'VOAM', '讓蛋糕留在焗爐裏一個小時。', '3:since an hour,during an hour', 'Leave the cake in the oven during an hour.', '多久：for ＋時間。', 'plate clock', 'Leave|the cake|for an hour|in the oven']
        ] },
        { name: '用什麼方法', s: [
          ['You~你|can turn it on~可以開機|by pushing this button~按這個按鈕', 'SVM', '按這個按鈕就可以開機。', '2:by push this button,with push this button', 'You can turn it on by push this button.', 'by ＋ ing ＝用這個方法。', 'man light', 'by pushing this button|You|can turn it on'],
          ['She~她|learned~學會|English~英文|by watching films~靠看電影', 'SVOM', '她靠看電影學會英文。', '3:by watch films,with watch films', 'She learned English by watch films.', '用什麼方法學：by ＋ ing。', 'woman photo', 'by watching films|She|learned|English'],
          ['Open~打開|the box~盒子|without using a knife~不要用刀', 'VOM', '打開盒子，不要用刀。', "2:without use a knife,don't using a knife", 'Open the box without use a knife.', 'without ＋ ing ＝不做那樣東西。', 'box cross', 'without using a knife|Open|the box'],
          ['He~他|left~走了|without saying goodbye~沒有說再見', 'SVM', '他沒有說再見就走了。', '2:without say goodbye,not say goodbye', 'He left without say goodbye.', 'without 後面的動詞要加 ing。', 'man door', 'without saying goodbye|He|left'],
          ['Clean~清潔|the screen~屏幕|with a dry cloth~用乾布', 'VOM', '用乾布清潔屏幕。', '2:by a dry cloth,with dry a cloth', 'Clean the screen by a dry cloth.', '用一件工具：with ＋那樣東西。', 'phone drop', 'with a dry cloth|Clean|the screen']
        ] },
        { name: '小心提醒', s: [
          ['Make sure~確保|[the_power:S is:V off:C]~關了電源', 'VN', '確保已經關了電源。', '1:the power off,the power be off', 'Make sure the power off.', 'make sure 後面要整句：the power is off。', 'check light'],
          ['Be~要|careful~小心|not to touch the plate~不要碰到碟子', 'VCM', '小心不要碰到碟子。', "2:don't touch the plate,to not touching the plate", "Be careful don't touch the plate.", '小心不要做：be careful not to ＋動詞。', 'plate fire'],
          ["Don't forget~不要忘記|to lock~鎖|the door~門", 'VVO', '不要忘記鎖門。', '1:lock,for lock', "Don't forget lock the door.", '要記住去做：forget to ＋動詞。', 'door key'],
          ['This table~這張桌子|needs~要|two people~兩個人|to lift it~搬', 'SVOM', '這張桌子要兩個人才搬得動。', '3:lift it,to lifting it', 'This table needs two people lift it.', 'to ＋動詞 ＝為了做什麼。', 'table people'],
          ['When the water boils,~水燒開的時候|turn down~調低|the heat~火', 'MVO', '水燒開的時候，把火調小。', '0:When the water boil;,When will the water boil;', 'When the water boil, turn down the heat.', 'the water 當成一樣東西：boils。', 'fire drop']
        ] }
      ]
    },
    {
      name: '名詞當動作', shape: 'SDVC', idea: '銀行和公司的信喜歡把動作變成名詞：pay 變 payment，fail 變 failure。在心裏變回動作就明白。',
      ex: 0, plus: 1,
      cmp: [['Your pay is late.', 'Your payment is late.', '說「付錢」這件事，名詞用 payment；pay 做名詞是「薪金」。'], ['We need your sign here.', 'We need your signature here.', 'sign 是「簽」這個動作；簽名是 signature。']],
      lessons: [
        { name: '動作做主角', s: [
          ['Payment~付款|is due~到期|on 5 June~六月五號', 'SVM', '六月五號是付款限期。', '0:Pay,To pay', 'Pay is due on 5 June.', 'pay（付錢）變名詞：payment。', 'money calendar'],
          ['Delivery~送貨|takes~需時|three days~三天', 'SVO', '送貨要三天。', '0:Deliver,Delivers', 'Deliver takes three days.', 'deliver（送）變名詞：delivery。', 'box clock'],
          ['The use~使用|of phones~電話|is not allowed~是不准的', 'SDV', '不准使用電話。', '2:are not allowed,not allow', 'The use of phones are not allowed.', '主角是 the use，只有一個，用 is。', 'phone cross'],
          ['Your application~你的申請|has been approved~已經批准了', 'SV', '你的申請已經批准了。', '0:Your apply,You apply', 'Your apply has been approved.', 'apply（申請）變名詞：application。', 'list check'],
          ['The opening~開張|of the new branch~新分行的|was~是|a success~很成功', 'SDVC', '新分行開得很成功。', '3:a successful,success', 'The opening of the new branch was a successful.', 'a 後面要名詞：a success。', 'building smile']
        ] },
        { name: '後果是什麼', s: [
          ['Failure~沒有做到|to pay on time~準時付款|will lead to~會引致|a fee~收費', 'SDVO', '沒有準時付款，會收費。', '2:will lead,will leads to', 'Failure to pay on time will lead a fee.', 'lead to ＝引致，to 不可以漏。', 'clock money'],
          ['Late payment~遲付款|may affect~可能影響|your credit score~你的信貸評分', 'SVO', '遲付款可能影響你的信貸評分。', '1:may affects,maybe affect', 'Late payment may affects your credit score.', 'may 後面用原本的字：affect。', 'card cross'],
          ['The increase~加幅|in fees~收費的|will start~會開始|in April~在四月', 'SDVM', '四月開始加收費。', '1:at fees,to fee', 'The increase at fees will start in April.', '是哪樣東西增加：increase in ＋那樣東西。', 'money arrow', 'in April|The increase|in fees|will start'],
          ['We~我們|need~需要|your agreement~你的同意|before making changes~更改之前', 'SVOM', '更改之前，我們需要你的同意。', '2:your agree,you agree', 'We need your agree before making changes.', 'agree（同意）變名詞：agreement。', 'people pen', 'before making changes|We|need|your agreement'],
          ['Your support~你的支持|means~意味着|a lot~很多|to us~對我們', 'SVOM', '你的支持對我們很重要。', '0:You support,Your supporting', 'You support means a lot to us.', '「你的」支持：your support。', 'heart people']
        ] },
        { name: '數目和日期', s: [
          ['The total~總數|is~是|$420~四百二十元', 'SVC', '總數是四百二十元。', '1:are,has', 'The total are $420.', 'the total 是一個數字：is。', 'money list'],
          ['Your balance~你的結餘|has fallen~跌了|below $1,000~到一千元以下', 'SVM', '你的結餘跌到一千元以下。', '1:has fell,have fallen', 'Your balance has fell below $1,000.', 'fall → fell → fallen。has 後面用 fallen。', 'card money'],
          ['You~你|spent~用了|15% more~多了 15%|than last month~比上個月', 'SVOM', '你比上個月多用了 15%。', '3:then last month,than month last', 'You spent 15% more then last month.', '比較用 than；then 是「然後」。', 'money plus'],
          ['The minimum payment~最低還款額|is due~到期|by Friday~星期五之前', 'SVM', '最低還款額要在星期五之前付。', '2:until Friday,at Friday', 'The minimum payment is due until Friday.', 'by ＝最遲那一天；until ＝一直到那一天。', 'card calendar'],
          ['Any money~任何錢|paid after 6 p.m.~六點之後存入的|will show~會顯示|the next day~第二天', 'SDVM', '六點之後存入的錢，第二天才看到。', '1:pay after 6 p.m.,is paid after 6 p.m.', 'Any money is paid after 6 p.m. will show the next day.', 'paid after 6 p.m. 是標籤，will show 才是動詞。', 'clock arrow']
        ] }
      ]
    },
    {
      name: '說條件', shape: 'SVOM', idea: '租約和規則全是條件：if 如果，unless 除非，as long as 只要，otherwise 否則。先找條件，再看結果。',
      ex: 0, plus: 2,
      cmp: [["Unless you don't pay, we will cut the line.", 'Unless you pay, we will cut the line.', "unless 已經有「不」，不用再加 don't。"], ['If you will move out, tell us first.', 'If you move out, tell us first.', 'if 後面說將來，也不用 will。']],
      lessons: [
        { name: '如果、除非', s: [
          ['You~你|cannot keep~不可以養|a dog~狗|unless the owner agrees~除非業主同意', 'SVOM', '除非業主同意，不可以養狗。', '3:unless the owner agree,if not the owner agrees', 'You cannot keep a dog unless the owner agree.', 'the owner 是一個人：agrees。', 'dog cross', 'unless the owner agrees|You|cannot keep|a dog'],
          ['If the tap leaks,~如果水龍頭漏水|call~打電話給|us~我們|at once~立刻', 'MVOM', '如果水龍頭漏水，立刻打電話給我們。', '0:If the tap leak;,If the tap will leak;', 'If the tap leak, call us at once.', 'the tap 是一樣東西：leaks。', 'drop phone'],
          ['You~你|will lose~會失去|the deposit~那筆按金|if you leave early~如果你早走', 'SVOM', '如果你提早搬走，會失去按金。', '3:if you will leave early,if you leaving early', 'You will lose the deposit if you will leave early.', 'if 後面不用 will。', 'money cross', 'if you leave early|You|will lose|the deposit'],
          ["We~我們|won't raise~不會加|the rent~租|unless costs go up~除非成本上升", 'SVOM', '除非成本上升，我們不會加租。', '3:unless costs goes up,unless costs going up', "We won't raise the rent unless costs goes up.", 'costs 有 s，是很多項：go up。', 'home money', "unless costs go up|We|won't raise|the rent"],
          ['If nobody is home,~如果沒有人在家|leave~留下|the parcel~包裹|with the guard~給管理員', 'MVOM', '如果沒有人在家，把包裹留給管理員。', "0:If nobody isn't home;,If nobody are home;", "If nobody isn't home, leave the parcel with the guard.", 'nobody 已經是「沒有人」，不用再加 not。', 'box man']
        ] },
        { name: '只要、否則', s: [
          ['You~你|can stay~可以住|as long as you pay the rent~只要你付租金', 'SVM', '只要你付租金，就可以住。', '2:as long you pay the rent,long as you pay the rent', 'You can stay as long you pay the rent.', '只要：as long as，兩個 as 都要。', 'home check', 'as long as you pay the rent|You|can stay'],
          ['Pay~付款|by Monday,~星期一之前|otherwise~否則|you~你|will be charged~會被收費', 'VMMSV', '請在星期一之前付款，否則會向你收費。', '4:will charge,will be charge', 'Pay by Monday, otherwise you will charge.', '你是「被人收錢」：be charged。', 'calendar money'],
          ['You~你|may paint~可以髹|the walls~那些牆|only if we agree~要我們同意才行', 'SVOM', '要我們同意，你才可以髹牆壁。', '3:only we agree,only if we agrees', 'You may paint the walls only we agree.', 'only if ＝只有這個條件才行。', 'paint check'],
          ['Even if you move out early,~就算你早搬走|you~你|still~也還|have to pay~要付錢', 'MSMV', '就算你提早搬走，也要付錢。', '0:Even you move out early;,Even if you moving out early;', 'Even you move out early, you still have to pay.', '就算：even if，兩個字也要。', 'home money'],
          ['The deposit~那筆按金|will be returned~會退還|once the room is clean~房間一打掃乾淨', 'SVM', '房間打掃乾淨之後，就會退還按金。', '2:once the room clean,once is the room clean', 'The deposit will be returned once the room clean.', 'once ＋整句：the room is clean。', 'money bed', 'once the room is clean|The deposit|will be returned']
        ] },
        { name: '合約語氣', s: [
          ['The tenant~租客|shall pay~須支付|the bills~所有帳單', 'SVO', '租客要付所有帳單。', '1:shall pays,shall to pay', 'The tenant shall to pay the bills.', '合約用 shall，意思和 must 一樣。', 'man list'],
          ["Either side~任何一方|may end~可以終止|the contract~這份合約|with two months' notice~兩個月前通知", 'SVOM', '任何一方兩個月前通知，就可以終止合約。', '0:Either sides,Both side', "Either sides may end the contract with two months' notice.", 'either 後面只有一個：either side。', 'people pen', "with two months' notice|Either side|may end|the contract"],
          ['The owner~業主|is responsible for~負責|the roof~屋頂', 'SVO', '業主負責屋頂。', '1:is responsible,responsible for', 'The owner responsible for the roof.', '負責：be responsible for，一個字也不可以漏。', 'man home'],
          ['Nobody~沒有人|may use~可以用|the flat~單位|as an office~當辦公室', 'SVOM', '不准把單位當辦公室用。', '1:may not use,may uses', 'Nobody may not use the flat as an office.', 'nobody 已經有「不」，不用再加 not。', 'home cross'],
          ['The rent~租金|does not include~不包|water or electricity~水和電', 'SVO', '租金不包水電。', '1:not includes,does not includes', 'The rent does not includes water or electricity.', 'does not 後面用原本的字：include。', 'money drop']
        ] }
      ]
    },
    {
      name: 'It 開頭', shape: 'SVCM', idea: 'It is easy to …、It takes …：這個 it 沒有指着哪樣東西，只是佔着主角位。真正在說的東西在後面。',
      ex: 0, plus: 1,
      cmp: [['Is easy to use this app.', 'It is easy to use this app.', '英文不可以沒有主角，用 it 佔位。'], ['No need to call us tomorrow is.', 'There is no need to call us tomorrow.', '不用做：there is no need to …']],
      lessons: [
        { name: '容不容易', s: [
          ['It~（這件事）|is~是|easy~容易|to change your password~改密碼', 'SVCM', '改密碼很容易。', '3:change your password,to changing your password', 'It is easy change your password.', 'it 佔位，真正在說的東西用 to 帶出來。', 'key check'],
          ['It~（這件事）|is~是|not safe~不安全|to use the same password~用同一個密碼', 'SVCM', '經常用同一個密碼不安全。', '0:There,They', 'There is not safe to use the same password.', '說一件事怎樣，用 it 佔位。', 'key cross'],
          ['It~（這件事）|is~是|better~好一點|to ask first~先問', 'SVCM', '還是問一下比較好。', '2:more better,gooder', 'It is more better to ask first.', 'better 已經是「好一點」，不用 more。', 'question smile'],
          ['Is~是否|it~（這件事）|possible~有可能|to get my photos back~取回照片', 'VSCM', '有沒有可能取回照片？', '0:Does,Can', 'Does it possible to get my photos back?', 'possible 是狀態，用 is 問。', 'photo question'],
          ['It~（這件事）|is~是|hard~難|for old people~對老人家|to read small letters~看小字', 'SVCMM', '老人家很難看清楚小字。', '3:to old people,old people', 'It is hard to old people to read small letters.', '對誰來說難：for ＋那個人。', 'lens people']
        ] },
        { name: '要多久、多少錢', s: [
          ['It~（這件事）|takes~要用|ten minutes~十分鐘|to update the app~更新 app', 'SVOM', '更新 app 要十分鐘。', '1:take,is take', 'It take ten minutes to update the app.', 'it 後面的動詞加 s：takes。', 'phone clock'],
          ['It~（這件事）|costs~要付|nothing~零元|to try~試', 'SVOM', '試用免費。', '1:cost,is cost', 'It cost nothing to try.', 'it 後面的動詞加 s：costs。', 'money smile'],
          ['It~（這件事）|took~用了|me~我|an hour~一個小時|to find the button~找到按鈕', 'SVIOM', '我用了一個小時才找到按鈕。', '2:I,to me', 'It took I an hour to find the button.', 'took 後面用 me，不是 I。', 'lens clock'],
          ['There~有|is~是|no need~沒有需要|to call us~打電話給我們', 'SVOM', '不用打電話給我們。', '3:call us,calling us', 'There is no need call us.', 'need 做名詞，後面用 to 帶着動詞。', 'phone cross'],
          ["It~（這件事）|doesn't matter~沒關係|[which_phone:O you:S use:V]~你用誰的電話", 'SVN', '用誰的電話都沒關係。', '2:which phone do you use,which you use phone', "It doesn't matter which phone do you use.", '塞進去的問句，用回平時的次序。', 'phone smile']
        ] },
        { name: '似乎、原來', s: [
          ['It~（這件事）|looks like~似乎|[the_site:S is:V down:C]~那個網站壞了', 'SVN', '那個網站似乎壞了。', '1:look like,is look like', 'It look like the site is down.', 'it 後面的動詞加 s：looks。', 'wifi cross'],
          ['It~（這件事）|turns out~原來|[the_email:S was:V fake:C]~那封 email 是假的', 'SVN', '原來那封 email 是假的。', '1:turn out,is turn out', 'It turn out the email was fake.', 'turn out ＝原來。it 後面加 s。', 'mail cross'],
          ['It~（這件事）|is said~據說|[the_app:S reads:V your_messages:O]~那個 app 會看你的短訊', 'SVN', '據說那個 app 會看你的短訊。', '1:is say,said is', 'It is say the app reads your messages.', '據說 ＝被人說：is said。', 'phone speech'],
          ['It~（這件事）|is~是|not your fault~不是你的錯|[that:M the_file:S was_lost:V]~檔案不見了', 'SVCN', '檔案不見了，不是你的錯。', '3:that the file lost it,that was the file lost', 'It is not your fault that was the file lost.', 'that 後面用平時次序：the file was lost。', 'list heart'],
          ['It~（現在）|is~是|time~時候|to buy a new phone~買一部新電話', 'SVCM', '是時候買一部新電話了。', '3:buy a new phone,buying a new phone', 'It is time buy a new phone.', '是時候做：it is time to ＋動詞。', 'clock phone']
        ] }
      ]
    },
    {
      name: '假如', shape: 'MSVO', idea: '說沒有發生、不是真的事，動詞要退一步：if I had、I would。看到 would、could have，就知道是「假如」。',
      ex: 0, plus: 2,
      cmp: [['If I am you, I will go home.', 'If I were you, I would go home.', '假如我是你：if I were you，後面用 would。'], ['I should called him.', 'I should have called him.', '早就應該做但沒有做：should have ＋過去分詞。']],
      lessons: [
        { name: '假如現在', s: [
          ['If I were you,~如果我是你|I~我|would tell~會告訴|him~他|the truth~真相', 'MSVIO', '如果我是你，我會跟他說真話。', '2:would told,would telling', 'If I were you, I would told him the truth.', 'would 後面用原本的字：tell。', 'speech heart'],
          ['If I had more time,~如果我有多一點時間|I~我|would learn~會學|to cook~做飯', 'MSVO', '如果我有多一點時間，我會學做飯。', '2:would learned,would to learn', 'If I had more time, I would learned to cook.', '其實沒時間，先用 had 和 would。', 'clock bowl'],
          ['I~我|would call~會打電話給|her~她|if I knew her number~如果我知道她的電話', 'SVOM', '如果我知道她的電話，我會打給她。', '3:if I would know her number,if I known her number', 'I would call her if I would know her number.', 'if 那半句用 knew，不用 would。', 'phone question', 'if I knew her number|I|would call|her'],
          ['We~我們|could go~可以去|together~一起|if you were free~如果你有空', 'SVMM', '如果你有空，我們可以一起去。', '3:if were you free,if you being free', 'We could go together if were you free.', 'if 後面用平時次序：you were。', 'people calendar', 'if you were free|We|could go|together'],
          ['What~什麼|would~會|you~你|do~做|if you lost your job~如果你失去工作', 'OVSVM', '如果你失去工作，你會怎樣做？', '4:if you will lose your job,if you losing your job', 'What would you do if you will lose your job?', '假如的事，if 後面退一步：lost。', 'question bag']
        ] },
        { name: '但願和建議', s: [
          ['I~我|wish~但願|[I:S had:V a_brother:O]~我有兄弟', 'SVN', '我很想有兄弟。', '2:I having a brother,have a brother', 'I wish have a brother.', 'wish 後面是沒有的東西，用 had。', 'man heart'],
          ['I~我|wish~但願|[you:S were:V here:A]~你在這裏', 'SVN', '如果你在這裏就好了。', '2:you be here,you being here', 'I wish you be here.', '你其實不在，所以用 were。', 'heart plane'],
          ['I~我|hope~希望|[you:S feel:V better:C soon:M]~你快點好起來', 'SVN', '希望你快點好起來。', '2:you feeling better soon,to you feel better soon', 'I hope you feeling better soon.', 'hope 後面塞進整句：you feel …', 'heart bed'],
          ['I~我|would rather~寧願|stay~留|at home~在家', 'SVVA', '我寧願留在家。', '2:to stay,staying', 'I would rather to stay at home.', 'would rather 後面直接跟動詞。', 'home smile'],
          ["Why don't~不如|you~你|talk to~和…談|her~她", 'VSVO', '你不如跟她談談？', '2:talking to,to talk to', "Why don't you talking to her?", "Why don't you …? 是建議，不是問原因。", 'speech woman']
        ] },
        { name: '早知道', s: [
          ['I~我|should have called~早就應該打電話給|you~你', 'SVO', '我早就應該打電話給你。', '1:should called,should have call', 'I should have call you.', 'should have ＋過去分詞：called。', 'phone sad'],
          ['You~你|could have told~其實可以告訴|me~我', 'SVO', '你其實可以早點告訴我。', '1:could have tell,could told', 'You could have tell me.', 'tell → told。have 後面用 told。', 'speech angry'],
          ['If I had known,~早知道|I~我|would have helped~就會幫忙', 'MSV', '早知道的話，我就會幫忙。', '2:would have help,would had helped', 'If I had known, I would have help.', 'would have ＋過去分詞：helped。', 'man heart'],
          ['She~她|must have felt~一定覺得|very lonely~很寂寞', 'SVC', '她那時一定覺得很寂寞。', '1:must have feel,must had felt', 'She must have feel very lonely.', 'feel → felt。猜以前的事用 must have。', 'woman sad'],
          ["I~我|shouldn't have said~不應該說|that~那樣東西", 'SVO', '我不應該說那樣東西。', "1:shouldn't have say,shouldn't said", "I shouldn't have say that.", '說了才後悔：shouldn\'t have said。', 'speech cross']
        ] }
      ]
    },
    {
      name: '兩邊都說', shape: 'MSVC', idea: '說意見的文章會先讓一步，再說真正的看法。看到 although、while、despite，重點通常在另一半。',
      ex: 0, plus: 1,
      cmp: [['Although it is small, but it is strong.', 'Although it is small, it is strong.', '有 although 就不要再加 but。'], ['Despite it was cold, we went out.', 'Despite the cold, we went out.', 'despite 後面跟名詞，不是整句。']],
      lessons: [
        { name: '讓一步', s: [
          ['Although the phone is cheap,~雖然電話便宜|it~它|works~可以用|well~很好', 'MSVM', '這部電話雖然便宜，但是很好用。', '1:but it,but', 'Although the phone is cheap, but it works well.', '有 although 就不用 but。', 'phone smile'],
          ['Despite the rain,~雖然下雨|hundreds of people~幾百人|came~落下了', 'MSV', '雖然下雨，也來了幾百人。', '0:Despite it rained;,Despite of the rain;', 'Despite it rained, hundreds of people came.', 'despite 後面跟名詞：the rain。', 'rain people'],
          ['The food~那些食物|tastes great,~很美味|but~但是|it~它|is not~不是|cheap~便宜', 'SVMSVC', '食物很美味，但是不便宜。', '1:taste great;,tastes greatly;', 'The food taste great, but it is not cheap.', '重點通常在 but 後面：不便宜。', 'bowl money'],
          ['Even though he is rich,~雖然他有錢|he~他|takes~坐|the bus~巴士', 'MSVO', '雖然他有錢，他也是坐巴士。', '0:Even he is rich;,Even though is he rich;', 'Even he is rich, he takes the bus.', '雖然：even though，兩個字也要。', 'man bus'],
          ['I~我|still~仍然|love~愛|my old car,~我的舊車|even if it is slow~雖然它很慢', 'SMVOM', '雖然很慢，我還是愛我的舊車。', '4:even it is slow,even if is it slow', 'I still love my old car, even it is slow.', '就算：even if。', 'car heart']
        ] },
        { name: '一方面、另一方面', s: [
          ['Some people~有些人|like~喜歡|city life,~城市生活|while others prefer the country~而其他人喜歡鄉郊', 'SVOM', '有些人喜歡城市，有些人喜歡鄉郊。', '3:while other prefer the country,while others prefers the country', 'Some people like city life, while other prefer the country.', '其他人：others，有 s。', 'people building'],
          ['On the one hand,~一方面|it~它|saves~省|time~時間', 'MSVO', '一方面，它省時間。', '0:In the one hand;,On one the hand;', 'In the one hand, it saves time.', '一方面：on the one hand。', 'clock check'],
          ['On the other hand,~另一方面|it~它|costs~要付|more~多一點錢', 'MSVO', '另一方面，它貴一點。', '0:In other hand;,On other the hand;', 'In other hand, it costs more.', '另一方面：on the other hand。', 'money plus'],
          ['Unlike buses,~不像巴士|trams~電車|make~產生|no smoke~沒有廢氣', 'MSVO', '電車不像巴士，不會噴出廢氣。', '0:Unlikes buses;,Not likes buses;', 'Unlikes buses, trams make no smoke.', 'unlike ＝不像，不用加 s。', 'train smoke'],
          ['Rather than drive,~與其開車|we~我們|should walk~應該走路', 'MSV', '與其開車，我們應該走路。', '0:Rather drive;,Rather to drive;', 'Rather drive, we should walk.', '與其：rather than。真正想做的在後面。', 'shoe car']
        ] },
        { name: '下結論', s: [
          ['There~有|are~是|two sides~兩面|to every story~每個故事', 'SVOD', '每個故事都有兩面。', '1:is,have', 'There is two sides to every story.', '兩面用 are。', 'people question'],
          ['The facts~那些事實|do not support~不支持|this claim~這個說法', 'SVO', '事實不支持這個說法。', '1:does not support,not support', 'The facts does not support this claim.', 'facts 有 s：do not。', 'list cross'],
          ['Experts~專家|are~是|divided~意見不一|on this question~對這個問題', 'SVCM', '專家對這個問題意見不一。', '2:divide,divides', 'Experts are divide on this question.', 'divide（分開）→ divided：分了兩邊。', 'people speech'],
          ['As a result,~結果|more people~多了人|ride~騎|bikes~單車', 'MSVO', '結果多了人騎單車。', '0:As result;,As the result of;', 'As result, more people ride bikes.', '結果：as a result，a 不可以漏。', 'people arrow'],
          ['In my view,~我認為|the plan~這個計劃|goes~走得|too far~太過分', 'MSVM', '我認為這個計劃太過分。', '2:go,going', 'In my view, the plan go too far.', 'the plan 是一個：goes。', 'list angry']
        ] }
      ]
    },
    {
      name: '名詞相疊', shape: 'SVO', plus: 1, idea: '幾個名詞疊在一起，最後那個才是主角，前面全是幫它說明。從尾看到頭：timetable 時間表，school bus 是校巴。',
      ex: 0,
      cmp: [['The timetable school bus is new.', 'The school bus timetable is new.', '主角放最後：說的是「時間表」。'], ['I need two coffees cups.', 'I need two coffee cups.', '前面的名詞不加 s，只有最後那個加。']],
      lessons: [
        { name: '兩個字相疊', s: [
          ['The bus driver~巴士司機|knows~認識|my name~我的名字', 'SVO', '巴士司機認識我的名字。', '0:The driver bus,The buses driver', 'The driver bus knows my name.', '主角放最後：說的是司機，不是巴士。', 'bus man'],
          ['I~我|lost~弄丟了|my library card~我的圖書證', 'SVO', '我弄丟了圖書證。', '2:my card library,my libraries card', 'I lost my card library.', '弄丟的是證件，所以 card 放最後。', 'card question'],
          ['The exam results~考試成績|come out~出|on Friday~星期五', 'SVM', '考試成績星期五公布。', '0:The results exam,The exams results', 'The exams results come out on Friday.', '前面的名詞不加 s：exam results。', 'list calendar'],
          ['We~我們|need~需要|two coffee cups~兩隻咖啡杯', 'SVO', '我們要兩個咖啡杯。', '2:two coffees cups,two cups coffee', 'We need two coffees cups.', '只有最後那個加 s：cups。', 'cup plus'],
          ['She~她|is~是|a language teacher~語言老師', 'SVC', '她是語言老師。', '2:a teacher language,a languages teacher', 'She is a teacher language.', '她是老師，所以 teacher 放最後。', 'woman speech']
        ] },
        { name: '三個字相疊', s: [
          ['The school bus timetable~校巴時間表|has changed~改了', 'SV', '校巴時間表改了。', '0:The timetable school bus,The school timetable bus', 'The timetable school bus has changed.', '從尾看起：時間表 → 校巴的時間表。', 'bus clock'],
          ['My son~我兒子|joined~加入了|the school football team~學校足球隊', 'SVO', '我的兒子加入了學校足球隊。', '2:the football team school,the team school football', 'My son joined the football team school.', '他加入的是一隊人，所以 team 放最後。', 'kid ball'],
          ['Read~看|the exam room rules~試場規則|carefully~仔細', 'VOM', '仔細看試場規則。', '1:the rules exam room,the exam rules rooms', 'Read the rules exam room carefully.', '從尾看起：規則 → 試場 → 考試的。', 'list lens'],
          ['The student card office~學生證辦事處|is~在|on the ground floor~地下', 'SVA', '學生證辦事處在地下。', '0:The office student card,The card student office', 'The office student card is on the ground floor.', '說的是一間辦事處，office 放最後。', 'card building'],
          ['I~我|paid~付了|the summer course fee~暑期課程學費', 'SVO', '我付了暑期課程的學費。', '2:the fee summer course,the summer courses fee', 'I paid the fee summer course.', '付的是費用，fee 放最後。', 'money sun']
        ] },
        { name: '標題和告示', s: [
          ['The library opening hours~圖書館開放時間|are~是|on the door~在門上', 'SVA', '圖書館的開放時間寫在門上。', '1:is,has', 'The library opening hours is on the door.', '最後那個是 hours，眾數，用 are。', 'door clock'],
          ['The school fee increase~學費加價|starts~開始|in September~九月', 'SVM', '學費九月開始加。', '1:start,starting', 'The school fee increase start in September.', '真正主角是 increase，只有一個，動詞加 s。', 'money calendar'],
          ['A staff safety meeting~員工安全會議|will be held~會舉行|after class~放學後', 'SVM', '放學後會開員工安全會議。', '1:will held,will be hold', 'A staff safety meeting will held after class.', '會議是「被人開」的：will be held。', 'people clock'],
          ['The parent teacher evening~家長和老師見面的那一晚|was~是|very useful~很有用', 'SVC', '家長晚會很有用。', '1:were,are', 'The parent teacher evening were very useful.', '主角是 evening，只有一晚，用 was。', 'people smile'],
          ['All evening class students~所有夜校學生|get~有|a free book~一本免費書', 'SVO', '所有夜校學生都會獲贈一本書。', '0:All students evening class,All evening classes student', 'All students evening class get a free book.', '拿到書的是學生，students 放最後。', 'book gift']
        ] }
      ]
    },
    {
      name: '重點在這裏', shape: 'SVC', plus: 1, idea: '想你留意一樣東西，英文會把它抽出來說：What I love is …（我最愛的是…），It was Tom who …（就是 Tom…）。',
      ex: 0,
      cmp: [['What I like it is the music.', 'What I like is the music.', 'what 已經包含「那樣東西」，不用再加 it。'], ['It was Tom who he won.', 'It was Tom who won.', 'who 就是主角，不要再加 he。']],
      lessons: [
        { name: '我最喜歡的是', s: [
          ['What I love~我最愛的|is~是|the music~那些音樂', 'SVC', '我最喜歡的是那些音樂。', '0:What I love it,That I love', 'What I love it is the music.', 'what 已經是「那樣東西」，不用加 it。', 'heart sound'],
          ['What surprised me~令我意外的|was~是|the ending~那個結局', 'SVC', '令我意外的是那個結局。', '0:What surprised me it,What me surprised', 'What surprised me it was the ending.', 'what surprised me 整塊是主角。', 'film question'],
          ['What the team needs~球隊需要的|is~是|a new coach~一個新教練', 'SVC', '球隊需要的是新教練。', '0:What needs the team,What the team need', 'What needs the team is a new coach.', '誰需要？the team 先行。', 'ball man'],
          ['All I want~我只想要|is~是|a good seat~一個好位', 'SVC', '我只想要一個好座位。', '0:All I want it,All what I want', 'All what I want is a good seat.', '只想要：all I want，不用加 what。', 'chair ticket'],
          ['The best part~最棒的一刻|was~是|when the lights went out~燈關掉的時候', 'SVC', '最棒的是燈關掉的那一刻。', '2:when went out the lights,when the lights out went', 'The best part was when went out the lights.', 'when 後面照平時次序：the lights went out。', 'light heart']
        ] },
        { name: '就是他', s: [
          ['It~（強調）|was~是|Tom~Tom|who scored~入球的那個', 'SVCD', '入球的就是 Tom。', '3:who he scored,which scored', 'It was Tom who he scored.', 'who 就是主角，不要再加 he。', 'man ball'],
          ['It~（強調）|was~是|her voice~她的聲音|that people remembered~令人記得的', 'SVCD', '令人記得的是她的聲音。', '3:that people remembered it,who people remembered', 'It was her voice that people remembered it.', 'that 已經指着聲音，不用加 it。', 'mic heart'],
          ['It~（強調）|is~是|the small things~那些小事|that matter~才重要', 'SVCD', '重要的是那些小事。', '3:that matters,who matter', 'It is the small things that matters.', '跟着 small things，眾數用 matter。', 'gift heart'],
          ['It~（強調）|was~是|not until midnight~直到半夜|that the show ended~表演才結束', 'SVMN', '直到半夜，表演才結束。', '2:until not midnight,not midnight until', 'It was until not midnight that the show ended.', 'not until ＝直到那時才。', 'clock moon'],
          ['It~（強調）|was~是|on this stage~在這個台上|that I met my wife~我認識我太太', 'SVAN', '我就是在這個台上認識我太太的。', '2:in this stage,at this stages', 'It was in this stage that I met my wife.', '在台上：on the stage。', 'woman heart']
        ] },
        { name: '不止，還有', s: [
          ['She~她|not only sings~不止唱歌|but also writes~還寫|the songs~那些歌', 'SVVO', '她不止唱歌，還自己寫歌。', '2:but also write,and also writes', 'She not only sings but also write the songs.', 'not only … but also：兩個動詞都加 s。', 'woman pen'],
          ['The film~那部電影|is~是|both funny and sad~又好笑又傷心', 'SVC', '那部電影又好笑又傷感。', '2:both funny or sad,both of funny and sad', 'The film is both funny or sad.', '兩樣都是：both … and …。', 'film smile'],
          ['Neither team~兩隊都沒有|scored~入球|in the first half~上半場', 'SVM', '上半場兩隊都沒有入球。', "1:didn't score,not scored", "Neither team didn't score in the first half.", 'neither 已經是「兩個都沒有」，不用再加 not。', 'ball cross'],
          ['Even my grandmother~連我婆婆|knows~認識|this song~這首歌', 'SVO', '連我的婆婆也懂這首歌。', '0:Even though my grandmother,My even grandmother', 'Even though my grandmother knows this song.', '「連…也」只用 even。', 'woman sound'],
          ['Only one player~只有一個球員|stayed~留下|on the field~在球場上', 'SVA', '只有一個球員留在球場上。', '0:Only one players,One only players', 'Only one players stayed on the field.', 'one 後面不加 s。', 'man flag']
        ] }
      ]
    },
    {
      name: '升和跌', shape: 'SVM', plus: 1, idea: '生意文章經常說升跌。by ＝升了多少，to ＝升到多少。the more …, the less … ＝越多…，越少…。',
      ex: 0,
      cmp: [['Sales were rose by 10%.', 'Sales rose by 10%.', 'rise 是自己升，不用 were。'], ['The more you buy, the cheaper is it.', 'The more you buy, the cheaper it is.', '越…越…：後半句照平時次序。']],
      lessons: [
        { name: '升了、跌了', s: [
          ['Sales~銷售額|rose~升了|by 10%~升了一成', 'SVM', '銷售額升了一成。', '1:were rose,raised', 'Sales were rose by 10%.', 'rise 自己升，過去是 rose。', 'graph money'],
          ['The price~價錢|fell~跌|from $90 to $60~由 $90 到 $60', 'SVM', '價錢由 $90 跌到 $60。', '2:from $90 by $60,by $90 to $60', 'The price fell from $90 by $60.', 'from … to …：由多少到多少。', 'money drop'],
          ['Rents~租金|have doubled~貴了一倍|since 2015~由 2015 年到現在', 'SVM', '由 2015 年到現在，租金貴了一倍。', '1:have double,are doubled', 'Rents have double since 2015.', 'have ＋過去分詞：have doubled。', 'home money'],
          ['Half of our customers~我們一半的客人|pay~付款|by phone~用電話', 'SVM', '我們一半的客人用電話付款。', '0:Half our of customers,A half customers', 'Half our of customers pay by phone.', '一半的客人：half of our customers。', 'phone people'],
          ['Profits~盈利|stayed~維持|the same~一樣', 'SVC', '盈利沒有變。', '1:stayed at,were stay', 'Profits were stay the same.', 'stay the same ＝沒有變。', 'graph clock']
        ] },
        { name: '多少倍、多少份', s: [
          ['The new shop~新店|is~是|twice as big~大一倍', 'SVC', '新店大一倍。', '2:two times big,twice bigger as', 'The new shop is two times big.', '大一倍：twice as big。', 'shop plus'],
          ['Tea~茶|costs~要|three times as much as water~水的三倍', 'SVO', '茶的價錢是水的三倍。', '2:three times much as water,three time as much as water', 'Tea costs three times much as water.', '三倍：three times as much as。', 'cup drop'],
          ['One in four shops~四間店鋪之中有一間|closed~倒閉了|last year~去年', 'SVM', '去年，四間店鋪之中有一間倒閉了。', '0:One of four shop,One in four shop', 'One in four shop closed last year.', '四間有一間：one in four shops。', 'shop cross'],
          ['More than a third of staff~超過三分一員工|work~上班|from home~在家', 'SVA', '超過三分之一的員工在家上班。', '0:More than third of staff,More than a three of staff', 'More than third of staff work from home.', '三分之一：a third，不要漏了 a。', 'home people'],
          ['The company~那家公司|lost~失去了|nearly half its value~差不多一半的市值', 'SVO', '那家公司失去了差不多一半的市值。', '2:nearly half of value its,near half its value', 'The company lost near half its value.', '差不多：nearly。near 是「在附近」。', 'building graph']
        ] },
        { name: '越…越…', s: [
          ['The more you buy,~你買得越多|the less~越少|you~你|pay~付', 'MOSV', '買得越多，付得越少。', '0:More you buy;,The more buy you;', 'More you buy, the less you pay.', '越…越…：兩邊都要有 the。', 'bag money'],
          ['The longer we wait,~我們越等|the higher~越高|the price~價錢|gets~變得', 'MCSV', '越等，價錢越高。', '1:the high,the more higher', 'The longer we wait, the high the price gets.', '越高：the higher，要用比較的樣子。', 'clock money'],
          ['The bigger the shop,~店鋪越大|the higher~越高|the rent~租金', 'MCS', '店鋪越大，租金越高。', '0:The big the shop;,Bigger the shop;', 'The big the shop, the higher the rent.', '越大：the bigger。', 'shop arrow'],
          ['Prices~價錢|are getting~變得|higher and higher~越來越高', 'SVC', '價錢越來越高。', '2:high and high,more high and more high', 'Prices are getting high and high.', '越來越高：higher and higher。', 'graph arrow'],
          ['As costs rise,~成本不斷上升|small shops~小店|earn~賺|less and less~越來越少', 'MSVO', '成本不斷上升，小店賺得越來越少。', '3:less and fewer,little and little', 'As costs rise, small shops earn little and little.', '越來越少：less and less。', 'shop drop']
        ] }
      ]
    },
    {
      name: '令到怎樣', shape: 'SVCN', plus: 1, idea: '科學文章經常說「A 令 B 怎樣」。so … that、cause、lead to、which means 也像箭嘴：左邊是原因，右邊是結果。',
      ex: 0,
      cmp: [['The water is very cold that fish die.', 'The water is so cold that fish die.', '「冷得…」用 so … that，不是 very。'], ['The sun makes the ice to melt.', 'The sun makes the ice melt.', 'make 後面那個動詞不加 to。']],
      lessons: [
        { name: '冷得、大得', s: [
          ['The water~那些水|is~是|so cold~那麼冷|that fish cannot live there~魚也活不了', 'SVCN', '水冷得連魚也活不了。', '2:very cold,such cold', 'The water is very cold that fish cannot live there.', '「冷得…」：so cold that。', 'fish snow'],
          ['It~它|is~是|such a bright star~那麼亮的星星|that you can see it by day~白天也看得到', 'SVCN', '這顆星星亮得白天也看得到。', '2:so a bright star,such bright star', 'It is so a bright star that you can see it by day.', '後面是名詞，用 such a。', 'star sun'],
          ['The desert~沙漠|is~是|too dry~太乾|for most plants~對大部分植物', 'SVCM', '沙漠太乾燥，大部分植物都活不了。', '2:too much dry,dry too', 'The desert is too much dry for most plants.', '太乾燥：too dry，不用 much。', 'sun leaf'],
          ['The ice~那些冰|is~是|thick enough~夠厚|to walk on~走得上去', 'SVCM', '冰夠厚，可以走上去。', '2:enough thick,too thick enough', 'The ice is enough thick to walk on.', '夠厚：thick 先行，enough 在後面。', 'shoe snow'],
          ['It~（天）|rained~下雨|so much~這麼多|that the river rose~河水升高了', 'SVMN', '雨下得太多，河水也升高了。', '2:so many,such much', 'It rained so many that the river rose.', '雨數不出有多少滴，用 much。', 'rain wave']
        ] },
        { name: '造成、變成', s: [
          ['Smoking~吸煙|causes~引致|many diseases~很多病', 'SVO', '吸煙會引致很多病。', '1:cause,is cause', 'Smoking cause many diseases.', 'Smoking 當成一樣東西，動詞加 s。', 'smoke cross'],
          ['Heat~熱力|turns~變|water~水|into steam~成蒸氣', 'SVOC', '熱力把水變成蒸氣。', '3:in steam,onto steam', 'Heat turns water in steam.', '變成：turn … into …。', 'fire drop'],
          ['Less rain~雨水減少|leads to~引致|higher food prices~食物貴了', 'SVO', '雨水減少，食物就會貴。', '1:leads,lead to', 'Less rain leads higher food prices.', '引致：lead to，不要漏了 to。', 'rain bowl'],
          ['The moon~月亮|makes~令|the sea~大海|rise and fall~升升跌跌', 'SVOC', '月亮令海水升升跌跌。', '3:to rise and fall,rises and falls', 'The moon makes the sea to rise and fall.', 'make 後面不加 to。', 'moon wave'],
          ['The cracks~那些裂縫|were caused by~是因為|a small earthquake~一次小地震', 'SVO', '那些裂縫是小地震造成的。', '1:were caused,were cause by', 'The cracks were caused a small earthquake.', '由什麼造成：caused by。', 'building lens']
        ] },
        { name: '所以就', s: [
          ['The air is thin,~空氣稀薄|which means~也就是說|it is hard to breathe~很難呼吸', 'NVN', '空氣稀薄，即是很難呼吸。', '1:that means,which mean', 'The air is thin, which mean it is hard to breathe.', '也就是說：which means，有 s。', 'arrow question'],
          ['This~這|is~就是|why the sky looks blue~天空看來是藍色的原因', 'SVC', '這就是天空看來是藍色的原因。', '2:why does the sky look blue,because the sky looks blue', 'This is why does the sky look blue.', 'why 在句子裏面，照平時的次序，不用 does。', 'sun photo'],
          ['Because of the heat,~因為熱|the road~那條路|cracked~裂了', 'MSV', '因為太熱，路面裂了。', '0:Because the heat;,Because of hot;', 'Because the heat, the road cracked.', '後面只有名詞：because of。', 'sun car'],
          ['Thanks to this medicine,~全靠這種藥|millions of people~幾百萬人|are~是|alive~仍然活着', 'MSVC', '全靠這種藥，幾百萬人仍然活着。', '0:Thank to this medicine;,Thanks for this medicine;', 'Thank to this medicine, millions of people are alive.', '全靠：thanks to。', 'heart people'],
          ['Ice is lighter than water,~冰比水輕|so~所以|it~它|floats~會浮', 'NMSV', '冰比水輕，所以會浮。', '3:float,is float', 'Ice is lighter than water, so it float.', 'it 後面動詞加 s：floats。', 'snow cup']
        ] }
      ]
    },
    {
      name: '那時', shape: 'MSV', plus: 1, idea: '讀歷史要分先後。used to ＝以前經常。had left ＝更早就走了。句頭的 Built in 1905, 是在說後面那個主角。',
      ex: 0,
      cmp: [['People used to cooked on fires.', 'People used to cook on fires.', 'used to 後面用原本個動詞。'], ['When we arrived, the train left already.', 'When we arrived, the train had already left.', '火車先走，我們後到。早一點的那件事用 had。']],
      lessons: [
        { name: '以前經常', s: [
          ['People~人們|used to wash~以前會洗|clothes~衣服|in the river~在河邊', 'SVOA', '以前的人在河邊洗衣服。', '1:used to washed,use to wash', 'People used to washed clothes in the river.', 'used to 後面用原本個動詞。', 'shirt wave'],
          ['There~（有）|used to be~以前有|a cinema~一間戲院|here~這裏', 'SVOA', '這裏以前有一間戲院。', '1:used to have,used be', 'There used to have a cinema here.', '有（there is）變以前：there used to be。', 'film building'],
          ['My grandfather~我爺爺|would tell~以前會說|us~我們|the same story~同一個故事|every night~每晚', 'SVIOM', '爺爺以前每晚說同一個故事給我們聽。', '1:would told,would telling', 'My grandfather would told us the same story every night.', '說回憶，would ＝以前經常。', 'man book'],
          ['Nobody~沒有人|had~有|a phone~電話|in those days~那個年代', 'SVOM', '那個年代沒有人有電話。', "1:didn't have,hadn't", "Nobody didn't have a phone in those days.", 'nobody 已經是「沒有人」，不用再加 not。', 'phone cross'],
          ['This street~這條街|was once~曾經是|a small river~一條小河', 'SVC', '這條街曾經是一條小河。', '1:was ones,is once', 'This street is once a small river.', '曾經：was once。', 'wave building']
        ] },
        { name: '早就發生了', s: [
          ['When we arrived,~我們到的時候|the train~火車|had already left~已經走了', 'MSV', '我們到的時候，火車已經走了。', '2:has already left,had already leave', 'When we arrived, the train has already left.', '更早發生的那件事：had ＋過去分詞。', 'train clock'],
          ['By 1960,~到了 1960 年|most families~大部分家庭|had left~已經離開|the village~村子', 'MSVO', '到了 1960 年，大部分家庭已經離開村子。', '0:Until 1960;,In by 1960;', 'Until 1960, most families had left the village.', '到了那時已經：by。', 'home arrow'],
          ['After the war ended,~打完仗之後|people~人們|rebuilt~重建|the city~那個城市', 'MSVO', '打完仗之後，大家重建城市。', '2:rebuild,had rebuild', 'After the war ended, people rebuild the city.', 'rebuild 過去是 rebuilt。', 'building plus'],
          ['She~她|had never seen~從來沒見過|snow~雪|before that winter~那個冬天之前', 'SVOM', '那個冬天之前，她從來沒見過雪。', '1:had never saw,has never see', 'She had never saw snow before that winter.', 'had 後面用 seen，不是 saw。', 'woman snow'],
          ['The letter~那封信|had been lost~不見了|for fifty years~五十年', 'SVM', '那封信不見了五十年。', '1:had lost been,had been lose', 'The letter had been lose for fifty years.', '不見了：been lost。', 'letter clock']
        ] },
        { name: '句頭說背景', s: [
          ['Built in 1905,~建於 1905 年的|the station~那個車站|is still used~還在使用', 'MSV', '那個建於 1905 年的車站，現在還在使用。', '0:Build in 1905;,Building in 1905;', 'Building in 1905, the station is still used.', '車站是「被人建」的，用 built。', 'train building'],
          ['Born in a small village,~在一條小村出生|he~他|became~成了|a king~國王', 'MSVC', '他在一條小村出生，後來做了國王。', '0:Borned in a small village;,Bear in a small village;', 'Borned in a small village, he became a king.', '出生：born，沒有 borned。', 'baby crown'],
          ['Seeing the smoke,~看見煙|the boy~男孩|rang~敲響|the bell~鐘', 'MSVO', '男孩看見煙，就敲響了鐘。', '0:Saw the smoke;,See the smoke;', 'Saw the smoke, the boy rang the bell.', '主角自己做，句首用 ing。', 'smoke bell'],
          ['Having lost the war,~戰敗之後|the queen~女王|left~離開|the country~那個國家', 'MSVO', '戰敗之後，女王離開了國家。', '0:Having lose the war;,Have lost the war;', 'Have lost the war, the queen left the country.', '做完一件事才做另一件：having ＋過去分詞。', 'crown arrow'],
          ['Famous for its tea,~以茶出名|the town~小鎮|attracts~吸引|many visitors~很多遊客', 'MSVO', '小鎮以茶出名，吸引很多遊客。', '0:Famous its tea;,Famous of its tea;', 'Famous of its tea, the town attracts many visitors.', '以什麼出名：famous for。', 'cup people']
        ] }
      ]
    },
    {
      name: '據說', shape: 'SVC', plus: 1, idea: 'is said to ＝據說，is expected to ＝預計會，is believed to ＝相信是。沒有寫是誰說的，所以要留意消息從哪裏來。',
      ex: 0,
      cmp: [['He is say to be rich.', 'He is said to be rich.', '據說：is said to。'], ['The law is expected pass in June.', 'The law is expected to pass in June.', 'expected 後面要有 to。']],
      lessons: [
        { name: '據說、相信', s: [
          ['The man~那個人|is said to be~據說是|very rich~很有錢', 'SVC', '據說那個人很有錢。', '1:is say to be,says to be', 'The man is say to be very rich.', '據說：is said to be。', 'man money'],
          ['The fire~那場火災|is believed to have started~相信是開始了|in the kitchen~在廚房', 'SVA', '相信火災由廚房開始。', '1:is believed to started,believes to have started', 'The fire is believed to started in the kitchen.', '說已經發生的事：to have ＋過去分詞。', 'fire shop'],
          ['Two people~兩個人|are reported to be~據報是|missing~失蹤', 'SVC', '據報有兩個人失蹤。', '1:are report to be,reporting to be', 'Two people are report to be missing.', '據報：are reported to be。', 'people question'],
          ['The painting~那幅畫|is thought to be~估計是|400 years old~四百年歷史', 'SVC', '估計那幅畫有四百年歷史。', '1:is think to be,thinks to be', 'The painting is think to be 400 years old.', '估計：is thought to be。', 'photo clock'],
          ['The witness~那個證人|is known to have~大家知道有|a bad memory~很差的記性', 'SVO', '大家都知道那個證人記性差。', '1:is know to have,knows to have', 'The witness is know to have a bad memory.', '大家都知道：is known to。', 'man cross']
        ] },
        { name: '預計、安排', s: [
          ['The law~那條法例|is expected to pass~預計會通過|in June~六月', 'SVM', '那條法例預計六月通過。', '1:is expected pass,expects to pass', 'The law is expected pass in June.', 'expected 後面要有 to。', 'scale calendar'],
          ['The new road~新路|is due to open~預定開放|next month~下個月', 'SVM', '新路預定下個月開通。', '1:is due open,is due to opening', 'The new road is due open next month.', '預定：is due to ＋動詞。', 'car calendar'],
          ['The council~議會|is to decide~會決定|on Monday~星期一', 'SVM', '議會星期一會決定。', '1:is to decides,is decide', 'The council is decide on Monday.', 'is to ＋動詞＝已經安排好會做。', 'vote calendar'],
          ['Taxes~稅|are likely to rise~很可能會加|this year~今年', 'SVM', '今年很可能會加稅。', '1:are likely rise,are like to rise', 'Taxes are likely rise this year.', '很可能：be likely to。', 'money arrow'],
          ['The plan~那個計劃|is supposed to help~本來是想幫|young families~年輕家庭', 'SVO', '那個計劃本來是想幫助年輕家庭。', '1:supposes to help,is suppose to help', 'The plan is suppose to help young families.', '本來應該：is supposed to。', 'baby home']
        ] },
        { name: '官方口吻', s: [
          ['No one~沒有人|shall be forced~可以被人強迫|to leave~離開', 'SVM', '任何人都不可以被強迫離開。', '1:shall forced,shall be force', 'No one shall be force to leave.', '官方規定用 shall；「被人強迫」：be forced。', 'door cross'],
          ['Anyone over 18~任何滿十八歲的人|has~有|the right to vote~投票權', 'SVO', '滿十八歲的人都有權投票。', '1:have,is', 'Anyone over 18 have the right to vote.', 'anyone 當一個人，用 has。', 'vote people'],
          ['Voters~選民|must bring~一定要帶|their identity card~身份證', 'SVO', '選民一定要帶身份證。', '1:must to bring,must brings', 'Voters must to bring their identity card.', 'must 後面不加 to。', 'card people'],
          ['The court~法庭|found~判|him~他|not guilty~無罪', 'SVOC', '法庭判他無罪。', '3:no guilty,not guilt', 'The court found him no guilty.', '無罪：not guilty。', 'scale check'],
          ['It~（這件事）|has been decided~已經決定了|that the park will stay open~公園會繼續開放', 'SVN', '已經決定公園繼續開放。', '1:has decided,has been decide', 'It has decided that the park will stay open.', '官方口吻：it has been decided that。', 'tree check']
        ] }
      ]
    },
    {
      name: '短答', shape: 'SV', plus: 1, idea: '聊天經常省字：so do I（我也是）、me neither（我也不）、I hope not（希望不是）。看到短短一句，就回看上一句，補回省了的那塊。',
      ex: 0,
      cmp: [['I like tea, and so she does.', 'I like tea, and so does she.', '「她也是」：so 之後要倒轉，does 先行。'], ['You are coming, are not you?', "You are coming, aren't you?", '句尾反問要縮寫：aren\'t you。']],
      lessons: [
        { name: '我也是', s: [
          ['Ken~Ken|likes~喜歡|tea,~茶|and so do I~我也是', 'SVOM', 'Ken 喜歡茶，我也是。', '3:and so I do,and so am I', 'Ken likes tea, and so I do.', 'so 之後要倒轉：do I。', 'man cup'],
          ['I~我|do not eat~不吃|meat,~肉|and neither does she~她也不吃', 'SVOM', '我不吃肉，她也不吃。', '3:and neither she does,and so does she', 'I do not eat meat, and neither she does.', '「也不」用 neither，之後倒轉：does she。', 'steak cross'],
          ['We~我們|are~是|tired,~累|and so are the kids~孩子們也是', 'SVCM', '我們很累，孩子們也是。', '3:and so do the kids,and so the kids are', 'We are tired, and so do the kids.', '前面用 are，後面也用 are。', 'people zzz'],
          ['I~我|think so~覺得是|too~也', 'SVM', '我也覺得是。', '1:think yes,am think so', 'I think yes too.', '「我覺得是」：I think so。', 'man speech'],
          ['I~我|hope~希望|not~不是', 'SVM', '希望不是吧。', "2:no,don't", "I don't hope so.", '「希望不是」：I hope not，not 放最後。', 'man cross']
        ] },
        { name: '是不是啊？', s: [
          ["You~你|are coming,~會來|aren't you~是不是", 'SVM', '你會來的，是不是？', "2:isn't it,don't you", "You are coming, isn't it?", "前面是 are，反問就用 aren't you。", 'woman question'],
          ["It~今天|is~是|cold,~冷|isn't it~是不是", 'SVCM', '今天很冷，是不是？', "3:doesn't it,is not", "It is cold, doesn't it?", "前面是 is，反問就用 isn't it。", 'snow question'],
          ["She~她|knows~認識|the way,~那條路|doesn't she~是不是", 'SVOM', '她認得路的，是不是？', "3:isn't she,don't she", "She knows the way, isn't she?", "前面是普通動詞，反問用 doesn't。", 'woman map'],
          ["You~你|don't eat~不吃|nuts,~果仁|do you~是不是", 'SVOM', '你不吃果仁的，是不是？', "3:don't you,are you", "You don't eat nuts, don't you?", "前面有 not，後面就沒有 not。", 'bowl question'],
          ["Let's~我們一起|meet~見|at six,~六點|shall we~好不好", 'SVMM', '我們六點見面，好不好？', "3:do we,will us", "Let's meet at six, do we?", "Let's 後面的反問：shall we。", 'clock people']
        ] },
        { name: '省下一截', s: [
          ['I~我|will come~會來|if I can~如果可以的話', 'SVM', '可以的話我就來。', '2:if I can to,if can I', 'I will come if I can to.', 'can 後面省了 come，不用加 to。', 'man door'],
          ['You~你|can leave now~現在可以走|if you want to~如果你想', 'SVM', '你想走，現在可以走。', '2:if you want go,if want you to', 'You can leave now if you want go.', '省了 leave，但 want 後面的 to 要留下。', 'door arrow'],
          ["Ken~Ken|said~說|he would call,~他會打電話來|but he didn't~但是沒有", 'SVNM', 'Ken 說會打電話來，但是沒有。', "3:but he not,but he didn't called", 'Ken said he would call, but he not.', "省了 call，但 didn't 要留下。", 'man phone'],
          ["Some people~有些人|agree,~同意|and others don't~有些不同意", 'SVM', '有人同意，有人不同意。', "2:and others not,and other don't", 'Some people agree, and others not.', "省了 agree，但 don't 要留下。", 'people question'],
          ['Sounds good~聽起來不錯|to me~對我來說|too~也', 'VMM', '我也覺得不錯。', '0:Sound good,Sounds well', 'Sound good to me too.', '省了 It，但 sounds 的 s 要留下。', 'smile speech']
        ] }
      ]
    },
    {
      name: '問得轉彎', shape: 'VSVN', plus: 1, idea: '客氣地問東西會多包一層：Do you know …、Could you tell me …、I wonder …。裏面那塊不用倒轉，用回平時的次序。',
      ex: 0,
      cmp: [['Do you know where is the toilet?', 'Do you know where the toilet is?', '裏面那塊不用倒轉：the toilet is。'], ['I wonder what does she do.', 'I wonder what she does.', '裏面不用 does，she does 就行。']],
      lessons: [
        { name: '請問', s: [
          ['Do~（問）|you~你|know~知不知道|where the toilet is~洗手間在哪裏', 'VSVN', '你知不知道洗手間在哪裏？', '3:where is the toilet,the toilet is where', 'Do you know where is the toilet?', '裏面不用倒轉：the toilet is。', 'toilet question'],
          ['Could~可不可以|you~你|tell~告訴|me~我|what time it opens~它幾點開', 'VSVIN', '可以告訴我幾點開門嗎？', '4:what time does it open,what time opens it', 'Could you tell me what time does it open?', '裏面不用 does：it opens。', 'clock door'],
          ['Can~可不可以|you~你|show~教|me~我|how this works~這樣東西怎樣用', 'VSVIN', '可以教我這樣東西怎樣用嗎？', '4:how does this work,how works this', 'Can you show me how does this work?', '裏面不用 does：this works。', 'phone question'],
          ['Do~（問）|you~你|mind~介不介意|if I sit here~我坐這裏', 'VSVN', '介不介意我坐這裏？', '3:if sit I here,if do I sit here', 'Do you mind if do I sit here?', 'if 後面照平時次序：I sit。', 'chair question'],
          ['May~可不可以|I~我|ask~問|how old you are~你多大', 'VSVN', '可以問你多大年紀嗎？', '3:how old are you,how are you old', 'May I ask how old are you?', '裏面不用倒轉：you are。', 'calendar question']
        ] },
        { name: '我想知道', s: [
          ['I~我|wonder~很想知道|why she left~她為什麼走了', 'SVN', '不知道她為什麼走了呢。', '2:why did she leave,why left she', 'I wonder why did she leave.', '裏面不用 did：she left。', 'woman door'],
          ['I~我|would like to know~想知道|how much it costs~多少錢', 'SVN', '我想知道要多少錢。', '2:how much does it cost,how much costs it', 'I would like to know how much does it cost.', '裏面不用 does：it costs。', 'money question'],
          ['I~我|am~是|not sure~不肯定|whether he is coming~他會不會來', 'SVCN', '我不肯定他會不會來。', '3:whether is he coming,whether does he come', 'I am not sure whether is he coming.', 'whether 後面照平時次序：he is。', 'man question'],
          ['Let~等|me~我|check~看看|if we have your size~有沒有你的尺碼', 'VOVN', '等我看看有沒有你的尺碼。', '3:do we have your size,if have we your size', 'Let me check do we have your size.', '用 if 帶着：if we have。', 'shoe check'],
          ['Nobody~沒有人|knows~知道|who sent the letter~誰寄了那封信', 'SVN', '沒有人知道那封信是誰寄的。', '2:who did send the letter,who the letter sent', 'Nobody knows who did send the letter.', 'who 自己做主角，不用 did。', 'letter question']
        ] },
        { name: '他問我', s: [
          ['She~她|asked~問|me~我|where I worked~我在哪裏上班', 'SVIN', '她問我在哪裏上班。', '3:where did I work,where worked I', 'She asked me where did I work.', '轉述問題，不用 did：I worked。', 'woman building'],
          ['They~他們|asked~問|me~我|if I could start on Monday~我能不能星期一開始', 'SVIN', '他們問我星期一可不可以開始上班。', '3:could I start on Monday,if could I start on Monday', 'They asked me could I start on Monday.', '「是不是、行不行」用 if 帶着。', 'people calendar'],
          ['He~他|wanted to know~想知道|how I got there~我是怎樣來的', 'SVN', '他想知道我是怎樣來的。', '2:how did I get there,how got I there', 'He wanted to know how did I get there.', '裏面不用 did：I got。', 'man map'],
          ['The boss~老闆|asked~問|us~我們|what had happened~發生了什麼事', 'SVIN', '老闆問我們發生了什麼事。', '3:what had happen,what did happened', 'The boss asked us what had happen.', 'had 後面用過去分詞：happened。', 'boss question'],
          ['I~我|asked~問|the driver~司機|which bus to take~坐哪輛巴士', 'SVIN', '我問司機應該坐哪輛巴士。', '3:which bus take,to take which bus', 'I asked the driver which bus take.', '「坐哪輛」：which bus to take，to 不要漏。', 'bus question']
        ] }
      ]
    },
    {
      name: '一對一對', shape: 'SVO', plus: 1, idea: 'both … and、either … or、neither … nor、so … that 就像雙胞胎。看到第一個，就等另一個出現，中間兩塊是一對。',
      ex: 0,
      cmp: [['Both the bus or the train go there.', 'Both the bus and the train go there.', 'both 的搭檔是 and。'], ['Neither the phone or the charger works.', 'Neither the phone nor the charger works.', 'neither 的搭檔是 nor。']],
      lessons: [
        { name: '兩樣還是一樣', s: [
          ['The form~表格|needs~要|both your name and your signature~你的名字和簽名', 'SVO', '表格需要你的名字和簽名。', '2:both your name or your signature,both of your name and signature', 'The form needs both your name or your signature.', '兩樣都要：both … and。', 'list pen'],
          ['You~你|can pay~可以付|either by card or in cash~刷卡或者現金', 'SVM', '你可以刷卡或者付現金。', '2:either by card and in cash,either by card nor in cash', 'You can pay either by card and in cash.', '兩樣選一：either … or。', 'card money'],
          ['Neither the phone nor the charger~電話和充電器都不|works~可以用|any more~再', 'SVM', '電話和充電器都用不了。', '0:Neither the phone or the charger,Either the phone nor the charger', 'Neither the phone or the charger works any more.', '兩樣都不：neither … nor。', 'phone cross'],
          ['Either you or your partner~你或者你另一半|must sign~一定要簽|here~在這裏', 'SVA', '你或者你的另一半，其中一個一定要簽名。', '0:Either you and your partner,Both you or your partner', 'Either you and your partner must sign here.', 'either 的搭檔是 or。', 'people pen'],
          ['She~她|speaks~說|neither French nor German~法文德文都不', 'SVO', '她法文和德文都不會說。', '2:neither French or German,not French nor German', 'She speaks neither French or German.', 'neither 的搭檔是 nor。', 'woman speech']
        ] },
        { name: '無論怎樣', s: [
          ['We~我們|will go,~會去|whether it rains or not~無論下不下雨', 'SVM', '無論下不下雨，我們都會去。', '2:whether rains or not,whether it rains or no', 'We will go, whether it rains or no.', '「下不下雨」：whether it rains or not。', 'rain bus'],
          ['I~我|do not know~不知道|whether to laugh or cry~笑好還是哭好', 'SVN', '我不知道笑好還是哭好。', '2:whether laugh or cry,whether to laugh and cry', 'I do not know whether laugh or cry.', '「好還是」：whether to … or …。', 'smile sad'],
          ['No matter what you choose,~無論你選什麼|the price~價錢|is~是|the same~一樣', 'MSVC', '無論你選哪樣，價錢都一樣。', '0:No matter what do you choose;,No matter you choose what;', 'No matter what do you choose, the price is the same.', 'what 後面照平時次序：you choose。', 'money check'],
          ['However hard I try,~無論我多努力|I~我|cannot open~打不開|the file~那個檔案', 'MSVO', '無論我怎樣試，也打不開檔案。', '0:However I try hard;,However hard try I;', 'However I try hard, I cannot open the file.', '「無論多努力也」：however hard 先黏在一起。', 'list cross'],
          ['Whoever finds it~誰找到|can keep~可以留着|the money~那些錢', 'SVO', '誰找到，那些錢就是誰的。', '0:Who finds it ever,Whoever find it', 'Whoever find it can keep the money.', 'whoever 當一個人：finds 有 s。', 'lens money']
        ] },
        { name: '這麼…，結果', s: [
          ['The bag~袋子|was~是|so heavy~這麼重|that I dropped it~結果我掉了它', 'SVCM', '那個袋子太重，結果我把它掉在地上。', '3:so I dropped it that,that I drop it was', 'The bag was so heavy so I dropped it.', '「這麼…，結果」：so … that。', 'bag man'],
          ['It~今天|was~是|such a hot day~這麼熱的一天|that the shop closed early~結果店鋪提早關門', 'SVCM', '那天太熱，結果店鋪提早關了門。', '2:so a hot day,such hot a day', 'It was so a hot day that the shop closed early.', '後面有一件東西（a hot day）就用 such。', 'sun shop'],
          ['The more~越多|you~你|read,~看|the easier it gets~就越易', 'MSVM', '你看得越多，就越容易。', '3:the more easy it gets,the easier gets it', 'The more you read, the more easy it gets.', '越…越：the more …, the easier …。', 'book check'],
          ['It~這件事|is~是|not as hard as it looks~沒有看上去那麼難', 'SVC', '沒有看上去那麼難。', '2:not as harder as it looks,not hard as it looks', 'It is not as harder as it looks.', 'as … as 中間用原本的字：hard。', 'pen smile'],
          ['This room~這個房間|is~是|big enough~夠大|for four people~給四個人', 'SVCM', '這個房間夠四個人住。', '2:enough big,enough bigger', 'This room is enough big for four people.', 'enough 跟在 big 後面。', 'bed people']
        ] }
      ]
    },
    {
      name: '補充一句', shape: 'SDVC', plus: 1, idea: '兩個逗號中間的 which、who、where 是幫前面補充資料。趕時間可以先跳過，看完主句再回頭。',
      ex: 0,
      cmp: [['The park, that is 100 years old, is free.', 'The park, which is 100 years old, is free.', '逗號後面補充用 which，不用 that。'], ['We helped a man who his car had stopped.', 'We helped a man whose car had stopped.', '「他的」：whose。']],
      lessons: [
        { name: '補在中間', s: [
          ['The forest,~那個森林|which is 500 years old,~有五百年歷史|is~是|in danger~有危險', 'SDVC', '那個有五百年歷史的森林，現在有危險。', '1:that is 500 years old;,which it is 500 years old;', 'The forest, that is 500 years old, is in danger.', '逗號後面用 which，不用 that。', 'tree fire'],
          ['My neighbour,~我鄰居|who is 80,~他八十歲|swims~游泳|every day~每天', 'SDVM', '我八十歲的鄰居每天游泳。', '1:which is 80;,who he is 80;', 'My neighbour, which is 80, swims every day.', '人用 who，東西用 which。', 'man wave'],
          ['Two birds,~兩隻鳥|both of which were hurt,~兩隻都受了傷|were taken~被人送到|to the centre~去中心', 'SDVA', '兩隻受了傷的鳥被人送到中心。', '1:both of them were hurt;,both which were hurt;', 'Two birds, both which were hurt, were taken to the centre.', '「兩隻都」：both of which。', 'heart box'],
          ['It~（天）|rained~下雨|all week,~整個星期|which was good for the farm~對農場很好', 'SVMD', '下了一整個星期雨，對農場很好。', '3:that was good for the farm,which it was good for the farm', 'It rained all week, that was good for the farm.', 'which 可以指前面整件事。', 'rain leaf'],
          ['We~我們|visited~去了|Iceland,~冰島|where the sun hardly sets in June~那裏六月幾乎沒有日落', 'SVOD', '我們去了冰島，那裏六月幾乎沒有日落。', '3:which the sun hardly sets in June,where hardly sets the sun in June', 'We visited Iceland, which the sun hardly sets in June.', '補充一個地方，用 where。', 'sun map']
        ] },
        { name: '哪裏、什麼時候、誰的', s: [
          ['This~這裏|is~是|the beach~那個沙灘|where turtles lay eggs~海龜生蛋的', 'SVCD', '這裏是海龜生蛋的沙灘。', '3:which turtles lay eggs,where do turtles lay eggs', 'This is the beach which turtles lay eggs.', '在那裏工作，用 where。', 'wave fish'],
          ['I~我|remember~記得|the day~那天|when it snowed~下雪那天', 'SVOD', '我記得下雪那天。', '3:when did it snow,which it snowed', 'I remember the day which it snowed.', '說時間用 when。', 'snow calendar'],
          ['We~我們|helped~幫了|a man~一個人|whose car had stopped~他的車壞了', 'SVOD', '我們幫了一個車子壞了的人。', '3:who his car had stopped,who car had stopped', 'We helped a man who his car had stopped.', '「他的」：whose，後面直接跟 car。', 'man car'],
          ['That~這個|is~是|the reason~原因|why bees are important~為什麼蜜蜂重要', 'SVCD', '這就是蜜蜂這麼重要的原因。', '3:why are bees important,because bees are important', 'That is the reason why are bees important.', 'why 後面照平時次序：bees are。', 'leaf heart'],
          ['The bird~那隻鳥|that built this nest~築這個巢的|has flown~飛走了|away~離開', 'SDVA', '築這個巢的那隻鳥飛走了。', '1:that it built this nest,what built this nest', 'The bird that it built this nest has flown away.', 'that 已經是鳥，不用加 it。', 'tree home']
        ] },
        { name: '縮短了的補充', s: [
          ['The animals~那些動物|living in this lake~住在這個湖的|need~需要|clean water~乾淨的水', 'SDVO', '住在這個湖的動物需要乾淨的水。', '1:live in this lake,are living in this lake', 'The animals live in this lake need clean water.', '縮短了 that live，用 living。', 'fish drop'],
          ['The plastic~那些塑膠|found on the beach~在沙灘找到的|came~落下自|from ships~船隻', 'SDVA', '在沙灘找到的塑膠，來自船隻。', '1:finding on the beach,was found on the beach', 'The plastic finding on the beach came from ships.', '塑膠是「被人找到」：found。', 'bag wave'],
          ['People~人們|worried about the storm~擔心風暴的|stayed~留|at home~在家', 'SDVA', '擔心風暴的人留在家裏。', '1:are worried about the storm,worry about the storm', 'People are worried about the storm stayed at home.', '一句只有一個主要動詞：stayed。', 'rain home'],
          ['Anyone~任何人|with old clothes~有舊衣服的|can bring~可以帶|them~它們|here~來這裏', 'SDVOA', '有舊衣服的人都可以帶來這裏。', '1:has old clothes,who with old clothes', 'Anyone has old clothes can bring them here.', '「有…的」：with。', 'shirt box'],
          ['The first person~第一個人|to reach the top~到達山頂的|was~是|a woman~一個女人', 'SDVC', '第一個到達山頂的是女人。', '1:reached the top,for reach the top', 'The first person reached the top was a woman.', '「第一個…的」：the first … to。', 'woman flag']
        ] }
      ]
    },
    {
      name: '做到還是沒做到', shape: 'SVO', plus: 1, idea: 'tend to（通常會）、be about to（快要）、manage to（成功做到）、fail to（做不到）站在動詞前面。看清楚它，才知道這件事到底有沒有發生。',
      ex: 0,
      cmp: [['The robot failed find the door.', 'The robot failed to find the door.', 'fail 後面要有 to。'], ['I am about leave.', 'I am about to leave.', '快要：be about to。']],
      lessons: [
        { name: '通常、快要', s: [
          ['Old phones~舊電話|tend to get~通常會變|hot~熱', 'SVC', '舊電話通常會變熱。', '1:tend get,are tend to get', 'Old phones are tend to get hot.', 'tend 自己是動詞，不用加 are。', 'phone fire'],
          ['The meeting~會議|is about to start~快要開始|in room two~在二號房', 'SVA', '會議快要在二號房開始。', '1:is about start,is about to starting', 'The meeting is about start in room two.', '快要：is about to ＋動詞。', 'clock door'],
          ['Prices~價錢|are bound to fall~一定會跌|soon~很快', 'SVM', '價錢很快一定會跌。', '1:are bound fall,bound to falling', 'Prices are bound fall soon.', '一定會：be bound to。', 'money arrow'],
          ['This app~這個 app|is meant to save~是為了省|time~時間', 'SVO', '這個 app 是為了省時間。', '1:is mean to save,means to saving', 'This app is mean to save time.', '原意是：is meant to。', 'phone clock'],
          ['You~你|should avoid charging~應該避免充電|it~它|all night~整晚', 'SVOM', '你應該避免整晚插着充電。', '1:should avoid to charge,should avoid charge', 'You should avoid to charge it all night.', 'avoid 後面跟 ing：charging。', 'moon phone']
        ] },
        { name: '成功還是失敗', s: [
          ['We~我們|managed to fix~成功修好|the robot~那個機械人', 'SVO', '我們成功修好了機械人。', '1:managed fix,managed to fixed', 'We managed fix the robot.', '成功：manage to，後面用原形。', 'people check'],
          ['The update~那個更新|failed to load~載入不了|twice~兩次', 'SVM', '那個更新兩次都載入不了。', '1:failed load,failed to loading', 'The update failed load twice.', '做不到：fail to。', 'phone cross'],
          ['He~他|pretended to understand~假裝明白|the question~那個問題', 'SVO', '他假裝明白那個問題。', '1:pretended understand,pretended to understanding', 'He pretended understand the question.', '扮：pretend to。', 'man question'],
          ['I~我|cannot afford to buy~買不起|a new car~一輛新車', 'SVO', '我買不起新車。', '1:cannot afford buy,am not afford to buy', 'I cannot afford buy a new car.', '負擔不起：cannot afford to。', 'car money'],
          ['She~她|happened to see~剛好看見|the message~那個訊息', 'SVO', '她剛好看見那個訊息。', '1:happened see,was happened to see', 'She was happened to see the message.', '剛好：happen to，不用加 was。', 'woman mail']
        ] },
        { name: '最後怎樣', s: [
          ['It~原來|turned out to be~結果是|a mistake~一個錯誤', 'SVC', '原來是一場誤會。', '1:turned out be,was turned out to be', 'It turned out be a mistake.', '結果是：turn out to be。', 'question cross'],
          ['We~我們|ended up walking~最後要走路|home~回家', 'SVA', '我們最後要走路回家。', '1:ended up to walk,ended up walk', 'We ended up to walk home.', '最後變成：end up ＋ ing。', 'shoe home'],
          ['The company~那家公司|went on to sell~之後還賣了|a million cars~一百萬輛車', 'SVO', '那家公司之後還賣了一百萬輛車。', '1:went on sell,goes on to sold', 'The company went on sell a million cars.', '之後還：go on to。', 'car graph'],
          ['I~我|could not help laughing~忍不住笑|at the joke~那個笑話', 'SVM', '聽到那個笑話，我忍不住笑。', '1:could not help laugh,could not help to laughing', 'I could not help laugh at the joke.', '忍不住：cannot help ＋ ing。', 'smile speech'],
          ['We~我們|have got used to working~已經習慣了一起工作|with robots~和機械人', 'SVM', '我們已經習慣了和機械人一起工作。', '1:have got used to work,have got use to working', 'We have got used to work with robots.', '習慣了：get used to ＋ ing。', 'people plus']
        ] }
      ]
    },
    {
      name: '倒轉說', shape: 'MVSV', plus: 1, idea: '演講和故事想說得有力，會把 never、only then、not until 搬到最前面，接着就像問問題那樣倒轉。這不是在問你，是在加強語氣。',
      ex: 0,
      cmp: [['Never I have seen such a sky.', 'Never have I seen such a sky.', 'never 先行，後面就倒轉：have I。'], ['Only then he opened the door.', 'Only then did he open the door.', '沒有 have、is 的時候，借 did 來倒轉。']],
      lessons: [
        { name: '從來沒有、很少', s: [
          ['Never~從未|have~（有）|I~我|seen~見過|such a kind face~這麼慈祥的臉', 'MVSVO', '我從來沒見過這麼慈祥的臉。', '1:did,am', 'Never I have seen such a kind face.', 'never 先行，就要倒轉：have I。', 'smile heart'],
          ['Rarely~很少|does~（會）|he~他|smile~笑', 'MVSV', '他很少笑。', '3:smiles,smiled', 'Rarely does he smiles.', '有 does 幫忙，smile 不用加 s。', 'man sad'],
          ['Little~一點也沒有|did~（有）|she~她|know~知道|what was coming~將會發生什麼事', 'MVSVN', '她完全不知道將會發生什麼事。', '3:knew,knows', 'Little did she knew what was coming.', '有 did 幫忙，後面用原形：know。', 'woman question'],
          ['Never again~以後都不會|will~會|we~我們|forget~忘記|this night~這一晚', 'MVSVO', '我們以後都不會忘記這一晚。', '1:do,are', 'Never again we will forget this night.', 'never again 先行，要倒轉：will we。', 'moon heart'],
          ['Nowhere~沒有一個地方|is~是|the sea~大海|so blue~這麼藍', 'MVSC', '沒有一個地方的海有這麼藍。', '1:are,does', 'Nowhere the sea is so blue.', 'nowhere 先行，要倒轉：is the sea。', 'wave star']
        ] },
        { name: '到那時才、不止', s: [
          ['Only then~到那時才|did~（有）|he~他|open~打開|the letter~那封信', 'MVSVO', '到那時他才打開那封信。', '3:opened,opens', 'Only then he opened the letter.', 'only then 先行，要倒轉：did he open。', 'man letter'],
          ['Not until midnight~直到半夜才|did~（有）|the music~那些音樂|stop~停', 'MVSV', '直到半夜，音樂才停止。', '3:stopped,stops', 'Not until midnight did the music stopped.', '有 did 幫忙，後面用原形：stop。', 'moon sound'],
          ['Not only~不止|did~（有）|they~他們|sing,~唱歌|but they danced~他們還跳舞', 'MVSVN', '他們不止唱歌，還跳舞。', '1:do,were', 'Not only they sang, but they danced.', 'not only 先行，要倒轉：did they。', 'people mic'],
          ['No sooner~剛剛|had~（已經）|I~我|sat down~坐下|than the phone rang~電話就響', 'MVSVN', '我剛坐下，電話就響了。', '4:when the phone rang,then the phone rang', 'No sooner had I sat down when the phone rang.', 'no sooner 的搭檔是 than。', 'chair phone'],
          ['On no account~無論如何都不要|should~應該|you~你|open~打開|this box~這個盒子', 'MVSVO', '你無論如何都不要打開這個盒子。', '1:are,have', 'On no account you should open this box.', 'on no account 先行，要倒轉：should you。', 'box cross']
        ] },
        { name: '說故事的次序', s: [
          ['On the hill~山上|stood~站着|a small white house~一間小白屋', 'AVS', '山上有一間小白屋。', '1:standing,was stand', 'On the hill was stand a small white house.', '地方先行，動詞直接跟：stood。', 'home tree'],
          ['Down~嘩一聲|came~落下|the rain~那場雨', 'MVS', '大雨嘩一聲落下來。', '1:come,did come', 'Down did come the rain.', '說故事會把 down 放最前，直接跟 came。', 'rain drop'],
          ['Had I known,~如果我當初知道|I~我|would have stayed~就會留下', 'MSV', '如果我當初知道，就會留下。', '0:Have I known;,If had I known;', 'If had I known, I would have stayed.', 'Had I known ＝ If I had known，省了 if。', 'man door'],
          ['So loud~那麼響亮|was~是|the cheer~歡呼聲|that the windows shook~連窗也震動', 'CVSM', '歡呼聲響亮得連窗也震動。', '3:so the windows shook,that the windows shaked', 'So loud was the cheer so the windows shook.', 'so … that 是一對，只是把 so loud 搬到最前面。', 'people window'],
          ['Here~這裏|lies~睡着|a man~一個人|who never gave up~從來沒有放棄', 'AVSD', '這裏長眠的，是一個從來沒有放棄過的人。', '3:who never give up,who gave never up', 'Here lies a man who never give up.', '說以前的事：gave up。', 'flag heart']
        ] }
      ]
    },
    {
      name: '夾着「誰說」', shape: 'SNVA', plus: 1, idea: '報紙喜歡先說那件事，再補「誰說」：…, police said。有時還夾在句子中間。看見兩個逗號夾着 said，用手指遮住它，前後連起來就是整句。',
      ex: 0,
      cmp: [['The road is closed, police told.', 'The road is closed, police said.', 'told 後面一定要有人（told us）；只是「說」就用 said。'], ['She said sorry, added that she would pay.', 'She said sorry, adding that she would pay.', '說完再補一句：adding。']],
      lessons: [
        { name: '夾在中間', s: [
          ['The fire,~那場火災|police believe,~警方相信|started~開始|in the kitchen~在廚房', 'SNVA', '警方相信火災由廚房開始。', '1:police believes;,police is believed;', 'The fire, police believes, started in the kitchen.', 'police 當成多於一個人：police believe。', 'fire home'],
          ['The king,~國王|his doctor said,~他的醫生說|needs~需要|rest~休息', 'SNVO', '國王的醫生說他需要休息。', '2:need,needing', 'The king, his doctor said, need rest.', '遮住中間那截：The king needs。', 'crown bed'],
          ['The plan,~那個計劃|she added,~她補充|would cost~要花|nothing~零元', 'SNVO', '她補充說，那個計劃免費。', '1:she adding;,added she;', 'The plan, she adding, would cost nothing.', '中間插入的那截也要完整：she added。', 'light money'],
          ['This winter,~這個冬天|they warn,~他們警告|will be~會是|the coldest in years~多年來最冷的', 'SNVC', '他們警告，這個冬天會是多年來最冷。', '3:coldest in years,the most cold in years', 'This winter, they warn, will be the most cold in years.', 'cold 是短字：the coldest。', 'snow calendar'],
          ['The missing boy,~失蹤的男孩|it turned out,~原來|was~在|at his aunt\'s house~他阿姨的家裏', 'SNVA', '失蹤的男孩原來在他阿姨家裏。', '1:it turns out to;,it was turned out;', 'The missing boy, it was turned out, was at his aunt\'s house.', '「原來」：it turned out，不用 was。', 'kid home']
        ] },
        { name: '句尾才說', s: [
          ['Two people~兩個人|were hurt,~受傷|the report says~那份報告說', 'SVN', '報告說有兩個人受傷。', '2:the report say,the report tells', 'Two people were hurt, the report say.', '一份報告：the report says。', 'news people'],
          ['Nobody~沒有人|was~在|on the bus,~巴士上|according to the driver~根據司機說', 'SVAM', '根據司機說，巴士上沒有人。', '3:according the driver,accord to the driver', 'Nobody was on the bus, according the driver.', '「根據」：according to，不可以漏了 to。', 'bus man'],
          ['The talks~會談|went~進行得|well,~順利|both sides say~雙方都說', 'SVMN', '雙方都說會談很順利。', '3:both sides says,both side say', 'The talks went well, both sides says.', '雙方是兩邊：both sides say。', 'speech people'],
          ['Prices~價錢|could rise~可能升|again,~再次|experts warn~專家警告', 'SVMN', '專家警告價錢可能再升。', '3:experts warns,expert warn', 'Prices could rise again, experts warns.', '專家多於一個：experts warn。', 'graph question'],
          ['The bridge~那座橋|will reopen~會重開|in May,~在五月|the minister said~那位部長說', 'SVMN', '那位部長說，那座橋會在五月重開。', '3:the minister told,said by minister', 'The bridge will reopen in May, the minister told.', 'told 後面要有人；只是「說」用 said。', 'bridge calendar']
        ] },
        { name: '說完再補充', s: [
          ['The mayor~市長|said~說|the city was safe,~城市很安全|adding that shops would open~還說店鋪會照常營業', 'SVNM', '市長說城市很安全，還說店鋪會照常營業。', '3:added that shops would open,adding shops that would open', 'The mayor said the city was safe, added that shops would open.', '一句一個主要動詞，後面補充用 adding。', 'building shop'],
          ['She~她|refused to leave,~拒絕離開|calling it her home~說這裏是她的家', 'SVM', '她拒絕離開，說這裏是她的家。', '2:called it her home,calling it is her home', 'She refused to leave, calling it is her home.', '「稱它為」：call it her home，不用 is。', 'woman home'],
          ['He~他|denied~否認|the story,~這件事|saying he was asleep~說自己正在睡覺', 'SVOM', '他否認這件事，說自己正在睡覺。', '3:said he was asleep,saying him was asleep', 'He denied the story, said he was asleep.', '說完再補一句，用 saying。', 'man zzz'],
          ['The two leaders~兩位領袖|shook hands,~握手|promising to meet again~答應再見面', 'SVM', '兩位領袖握手，答應再見面。', '2:promised to meet again,promising meet again', 'The two leaders shook hands, promising meet again.', '「答應做」：promise to meet，不可以漏了 to。', 'people check'],
          ['The group~那個組織|has asked~已經請求|for help,~幫忙|warning that food is running out~警告食物快要吃完', 'SVOM', '那個組織已經求助，警告食物快要吃完。', '3:warned that food is running out,warning food that is running out', 'The group has asked for help, warned that food is running out.', '再補一句警告：warning that。', 'box bowl']
        ] }
      ]
    },
    {
      name: '哪些人', shape: 'SDVO', plus: 1, idea: '研究和新聞經常把人分組：those who …（…的那些人）、one in ten of …（十個有一個）、the rest（其餘的）。先看清楚說的是哪些人，再看兩組怎樣比較。',
      ex: 0,
      cmp: [['Them who slept less ate more.', 'Those who slept less ate more.', '「那些人」：those who，不用 them。'], ['Smokers are twice likely to get ill.', 'Smokers are twice as likely to get ill.', '機會大一倍：twice as likely。']],
      lessons: [
        { name: '那些人', s: [
          ['Those~那些人|who slept less~睡得少的|ate~吃|more sugar~多一點糖', 'SDVO', '睡得少的那些人多吃一點糖。', '1:which slept less,who sleeping less', 'Those which slept less ate more sugar.', '說人用 who：those who。', 'zzz cup'],
          ['People~人們|who live alone~獨居的|call~打電話給|the doctor~醫生|more often~比較常', 'SDVOM', '獨居的人比較常打電話給醫生。', '1:who lives alone,which live alone', 'People who lives alone call the doctor more often.', 'people 多於一個：live。', 'home phone'],
          ['Only one~只有一個|in ten of the men~十個男人之中|had seen~看過|a doctor~醫生', 'SDVO', '十個男人之中只有一個看過醫生。', '1:in ten of the man,on ten of the men', 'Only one in ten of the man had seen a doctor.', '十個男人之中：of the men，men 是多於一個。', 'man plus'],
          ['Half~一半人|got~得到|the drug,~藥物|and the rest got sugar~其餘的吃糖', 'SVON', '一半人得到藥物，其餘的吃糖丸。', '3:and rest got sugar,and the other got sugar', 'Half got the drug, and rest got sugar.', '「其餘那些」：the rest，不可以漏了 the。', 'flask people'],
          ['Nobody~沒有人|in the second group~第二組的|caught~染上|the disease~那種病', 'SDVO', '第二組沒有人染上那種病。', '2:didn\'t catch,was catch', 'Nobody in the second group didn\'t catch the disease.', 'nobody 已經是「沒有人」，不用再加 not。', 'people check']
        ] },
        { name: '機會大一點', s: [
          ['Smokers~吸煙的人|are~是|twice as likely~機會大一倍|to get ill~患病', 'SVCM', '吸煙的人患病的機會大一倍。', '2:two times likely,twice likely as', 'Smokers are twice likely as to get ill.', '大一倍：twice as likely to。', 'smoke bed'],
          ['Women~女人|are~是|less likely~機會小一點|than men~比男人|to lose their hair~脫髮', 'SVCMM', '女人脫髮的機會比男人小。', '2:less possible,fewer likely', 'Women are less possible than men to lose their hair.', '說人的機會用 likely，不用 possible。', 'woman man'],
          ['A daily walk~每天走路|can cut~可以減|the risk~風險|by a third~三分之一', 'SVOM', '每天走路可以減低三分之一的風險。', '3:to third,by third', 'A daily walk can cut the risk by third.', '三分之一：a third。', 'shoe heart'],
          ['The difference~分別|was~是|too small~太小|to matter~算不上重要', 'SVCM', '那個差別小得算不上重要。', '2:very small,so small', 'The difference was very small to matter.', '太…所以不…：too … to。', 'scale question'],
          ['The link~關聯|is~是|strongest~最強|among older people~在年長人士當中', 'SVCM', '這個關聯在年長人士當中最強。', '3:between older people,among older person', 'The link is strongest among older person.', '一羣人當中：among ＋多於一個。', 'graph people']
        ] },
        { name: '怎樣也一樣', s: [
          ['The drug~藥物|works~有效|whether or not you are young~無論你是不是年輕', 'SVM', '無論你是不是年輕，這種藥都有效。', '2:whether or not are you young,if or not you are young', 'The drug works whether or not are you young.', 'whether 後面用平時次序：you are。', 'flask check'],
          ['It~它|is~是|safe~安全|regardless of age~無論年紀多大', 'SVCM', '無論年紀多大都安全。', '3:regardless age,regardless to age', 'It is safe regardless age.', '「無論」：regardless of，不可以漏了 of。', 'plus people'],
          ['No matter how much he ate,~無論他吃多少|he~他|stayed~保持|thin~瘦', 'MSVC', '無論他吃多少，都這麼瘦。', '0:No matter how much did he eat;,No matter he ate how much;', 'No matter how much did he eat, he stayed thin.', 'no matter how 後面用平時次序。', 'bowl man'],
          ['The result~結果|was~是|the same~一樣|in all five countries~在五個國家', 'SVCA', '五個國家結果都一樣。', '2:same,a same', 'The result was same in all five countries.', '「一樣」：the same，不可以漏了 the。', 'globe check'],
          ['There~（有）|was~有|no real difference~沒有真正的差別|between the two groups~兩組之間', 'SVOM', '兩組之間沒有真正的差別。', '3:among the two groups,between two the groups', 'There was no real difference among the two groups.', '兩組之間：between。', 'people scale']
        ] }
      ]
    },
    {
      name: '帶着背景', shape: 'MSVO', plus: 1, idea: 'With prices rising, …（物價正在上升，…）：with 拖着一整件事做背景，後面不用 is、are。when asked、if needed 就是省了主角：被人問到的時候、有需要的話。',
      ex: 0,
      cmp: [['With prices are rising, we eat out less.', 'With prices rising, we eat out less.', 'with 後面不用 are。'], ['When was asked, he said nothing.', 'When asked, he said nothing.', '省了 he was，只剩下 asked。']],
      lessons: [
        { name: '物價正在上升', s: [
          ['With prices rising,~物價正在上升|many families~很多家庭|eat out~外出吃飯|less~少了', 'MSVM', '物價正在上升，很多家庭少了外出吃飯。', '0:With prices are rising;,With prices rise;', 'With prices are rising, many families eat out less.', 'with 後面不用 are：prices rising。', 'graph plate'],
          ['With two children at school,~有兩個子女在讀書|she~她|needs~需要|a better job~好一點的工作', 'MSVO', '有兩個子女在讀書，她需要一份好一點的工作。', '2:need,is need', 'With two children at school, she need a better job.', '主角是 she：needs。', 'woman kid'],
          ['She~她|fell asleep~睡着了|with the light on~開着燈', 'SVM', '她開着燈就睡着了。', '2:with the light is on,with light on the', 'She fell asleep with the light is on.', 'with 後面不用 is：the light on。', 'light zzz'],
          ['With the shop closed,~店鋪關了|he~他|had~有|no income~沒有收入', 'MSVO', '店鋪關了，他完全沒有收入。', '0:With the shop was closed;,With closed the shop;', 'With the shop was closed, he had no income.', 'with 後面不用 was：the shop closed。', 'shop cross'],
          ['The company~那家公司|grew~增長|fast,~很快|with sales doubling every year~銷量每年大一倍', 'SVMM', '公司增長很快，銷量每年大一倍。', '3:with sales double every year,with sales are doubling every year', 'The company grew fast, with sales are doubling every year.', 'with ＋ sales ＋ doubling，不用 are。', 'graph building']
        ] },
        { name: '省了主角', s: [
          ['When asked about the money,~被人問到那筆錢|he~他|said~說|nothing~什麼都沒有', 'MSVO', '被人問到那筆錢，他沒有作聲。', '0:When was asked about the money;,When asking about the money;', 'When was asked about the money, he said nothing.', '省了 he was，只剩下 asked。', 'money question'],
          ['If needed,~有需要的話|we~我們|can borrow~可以借|more~多一點', 'MSVO', '有需要的話，我們可以借多一點。', '0:If is needed;,If need;', 'If is needed, we can borrow more.', 'If needed ＝ If it is needed，省了 it is。', 'money plus'],
          ['Once opened,~一開了|the milk~牛奶|lasts~可以放|three days~三天', 'MSVM', '牛奶打開之後可以放三天。', '0:Once opening;,Once open it;', 'Once opening, the milk lasts three days.', '牛奶是被人打開：opened。', 'fridge calendar'],
          ['While waiting for the bus,~等巴士的時候|she~她|checked~查了|her account~她的戶口', 'MSVO', '等巴士的時候，她查了戶口。', '0:While wait for the bus;,While waited for the bus;', 'While wait for the bus, she checked her account.', 'while 後面加 ing。', 'bus phone'],
          ['Compared with last year,~和去年比|rents~租金|are~是|5% higher~高 5%', 'MSVC', '和去年比，租金高了 5%。', '0:Compare with last year;,Comparing than last year;', 'Compare with last year, rents are 5% higher.', '固定說法：compared with。', 'home graph']
        ] },
        { name: '沒有了、多虧', s: [
          ['Without her savings,~沒有了她的積蓄|they~他們|could not have paid~付不起|the rent~租金', 'MSVO', '如果沒有她的積蓄，他們就付不起租金。', '2:could not had paid,can not have pay', 'Without her savings, they could not had paid the rent.', 'could not have ＋ paid。', 'money home'],
          ['Thanks to a small loan,~多虧一筆小貸款|he~他|opened~開了|a noodle shop~一間麵店', 'MSVO', '多虧一筆小貸款，他開了一間麵店。', '0:Thank to a small loan;,Thanks for a small loan;', 'Thank to a small loan, he opened a noodle shop.', '「多得」：thanks to，有 s。', 'bowl shop'],
          ['Given the cost,~考慮到成本|it~（這件事）|is~是|not worth it~不划算', 'MSVC', '考慮到成本，這件事不划算。', '0:Giving the cost;,Give the cost;', 'Giving the cost, it is not worth it.', '「考慮到」：given。', 'scale money'],
          ['As prices fall,~價錢正在跌|shoppers~買家|wait~等|even longer~更久', 'MSVM', '價錢正在跌，買家等得更久。', '3:even long,more longer', 'As prices fall, shoppers wait more longer.', 'longer 已經是「久一點」，不用 more。', 'bag clock'],
          ['Despite working two jobs,~雖然做兩份工作|she~她|has~有|little left~剩下很少', 'MSVO', '她雖然打兩份工，但是剩下很少。', '0:Despite of working two jobs;,Despite she works two jobs;', 'Despite of working two jobs, she has little left.', 'despite 後面不用 of。', 'woman money']
        ] }
      ]
    },
    {
      name: '不是這個，是那個', shape: 'SVMM', plus: 1, idea: '心理和意見文章喜歡先推開一個看法，再說真正的那個：not because … but because …（不是因為…，是因為…）、not so much … as …（與其說…，不如說…）。重點在後面那一半。',
      ex: 0,
      cmp: [['He is not so much lazy than tired.', 'He is not so much lazy as tired.', 'not so much 的搭檔是 as。'], ['The goal is not win but to learn.', 'The goal is not to win but to learn.', '兩邊要一樣：not to … but to …。']],
      lessons: [
        { name: '不是，是', s: [
          ['He~他|shouts~大聲叫|not because he is angry~不是因為生氣|but because he is afraid~是因為怕', 'SVMM', '他大聲叫不是因為生氣，是因為怕。', '3:but because of he is afraid,but he is afraid because', 'He shouts not because he is angry but because of he is afraid.', '後面是整句，用 because，不用 because of。', 'man speech'],
          ['It~（這件事）|is~是|not what you say~不是你說什麼|but how you say it~是你怎樣說', 'SVNN', '重點不是你說什麼，是你怎樣說。', '3:but how do you say it,but how say you it', 'It is not what you say but how do you say it.', '塞進去的問句，用回平時的次序。', 'speech heart'],
          ['I~我|left~離開|not to hurt you~不是想傷害你|but to find myself~是想找回自己', 'SVMM', '我走不是想傷害你，是想找回自己。', '3:but finding myself,but for find myself', 'I left not to hurt you but for find myself.', '兩邊要一樣：not to … but to …。', 'door heart'],
          ['The goal~目標|is~是|not to win~不是贏|but to keep going~是堅持下去', 'SVNN', '目標不是贏，是堅持下去。', '2:not win,to not winning', 'The goal is not win but to keep going.', '兩邊要一樣：not to win but to keep。', 'flag shoe'],
          ['She~她|needs~需要|not advice~不是意見|but someone to listen~是有人聽她說', 'SVOO', '她需要的不是意見，是有人聽她說。', '3:but someone listen,but to someone listen', 'She needs not advice but someone listen.', '「聽她說的人」：someone to listen。', 'ear heart']
        ] },
        { name: '與其說', s: [
          ['He~他|is~是|not so much lazy~與其說懶|as tired~不如說累', 'SVCC', '與其說他懶，不如說他累。', '3:than tired,but tired', 'He is not so much lazy than tired.', 'not so much 的搭檔是 as。', 'man zzz'],
          ['Happiness~快樂|is~是|less about money~不是那麼和錢有關|than about time~反而是時間的問題', 'SVCC', '快樂和錢關係小，和時間關係大一點。', '3:as about time,then about time', 'Happiness is less about money as about time.', 'less … than 是一對。', 'money clock'],
          ['It~它|was~是|more a habit~多數是習慣|than a choice~多於選擇', 'SVCC', '這樣東西是習慣多於選擇。', '3:as a choice,that a choice', 'It was more a habit that a choice.', 'more … than 是一對。', 'question check'],
          ['I~我|would rather ask~寧願問|than guess~也不猜', 'SVM', '我寧願問，也不猜。', '2:than guessing,than to guess', 'I would rather ask than to guess.', 'would rather 兩邊都用原形：ask、guess。', 'question light'],
          ['Rather than shout,~與其大聲叫|try~試試|speaking slowly~慢慢說', 'MVO', '與其大聲叫，不如試試慢慢說。', '1:trying,to try', 'Rather than shout, trying speaking slowly.', '叫人做事，動詞用原形：try。', 'speech clock']
        ] },
        { name: '相差很遠', s: [
          ['The exam~那個考試|was~是|anything but easy~一點也不容易', 'SVC', '那個考試一點也不容易。', '2:anything but easily,anything than easy', 'The exam was anything but easily.', 'anything but ＝一點也不，後面用 easy。', 'pen sad'],
          ['Her life~她的人生|is~是|far from perfect~離完美很遠', 'SVC', '她的人生離完美很遠。', '2:far than perfect,far of perfect', 'Her life is far of perfect.', '離…很遠：far from。', 'woman question'],
          ['He~他|eats~吃|nothing but noodles~只吃麵', 'SVO', '他只吃麵。', '2:nothing than noodles,anything but noodle', 'He eats nothing than noodles.', 'nothing but ＝只有。', 'bowl man'],
          ['The last thing she wanted~她最不想要的東西|was~是|a party~一個派對', 'SVC', '她最不想要的就是派對。', '0:The last thing wanted she,The last thing she want', 'The last thing wanted she was a party.', 'the last thing she wanted ＝她最不想要的。', 'woman cross'],
          ['To be alone~一個人|is~是|one thing;~一件事；|to be lonely~孤獨|is another~是另一件事', 'SVCSV', '一個人是一回事，孤獨是另一回事。', '4:is other,is the another', 'To be alone is one thing; to be lonely is other.', '「另一件」：another。', 'man moon']
        ] }
      ]
    },
    {
      name: '標點會說話', shape: 'SVOC', plus: 1, idea: '冒號「:」＝即是，後面解釋前面。破折號「—」＝插一句補充，或者轉個彎。分號「;」＝兩句很親近，當它是 and 或者 but。會看標點，長句立刻變短。',
      ex: 0,
      cmp: [['It is not a party; is a goodbye.', 'It is not a party; it is a goodbye.', '分號兩邊都要整句，不可以沒有主角。'], ['The soup — a family recipe — take two days.', 'The soup — a family recipe — takes two days.', '遮住破折號中間：The soup takes。']],
      lessons: [
        { name: '冒號', s: [
          ['She~她|had~有|one secret:~一個秘訣：|time~時間', 'SVOC', '她有一個秘訣：時間。', '2:one secrets:,a secrets:', 'She had one secrets: time.', '一個秘訣：one secret，不加 s。', 'woman clock'],
          ['One thing was clear:~有一件事很清楚：|nobody~沒有人|wanted to go~想回去|home~家', 'MSVA', '有一件事很清楚：沒有人想回家。', '2:wanted go,want going', 'One thing was clear: nobody wanted go home.', '「想去」：want to go，不可以漏了 to。', 'people home'],
          ['The rule~規矩|is~是|simple:~很簡單：|eat~吃|what you are given~別人給你的東西', 'SVCVO', '規矩很簡單：別人給什麼，就吃什麼。', '4:what are you given,what you are give', 'The rule is simple: eat what are you given.', '塞進去的句子用平時的次序：you are given。', 'bowl check'],
          ['The dish~這道菜|has~有|three parts:~三部分：|rice, fish and time~飯、魚和時間', 'SVOC', '這道菜有三部分：飯、魚和時間。', '2:three part:,the three of parts:', 'The dish has three part: rice, fish and time.', '三部分：three parts，要加 s。', 'bowl fish'],
          ['He~他|gave~給|me~我|a choice:~一個選擇：|stay or go~留下還是走', 'SVIOC', '他給我選擇：留下還是走。', '4:staying or go,to stay or going', 'He gave me a choice: staying or go.', '兩邊要同一款式：stay or go。', 'door question']
        ] },
        { name: '破折號', s: [
          ['The soup~那個湯|— a family recipe —~家傳秘方|takes~要|two days~兩天', 'SDVO', '這個湯是家傳秘方，要煮兩天。', '2:take,taking', 'The soup — a family recipe — take two days.', '遮住中間：the soup takes。', 'bowl clock'],
          ['My grandmother~我婆婆|— now ninety —~現在九十歲|still dances~還在跳舞|every week~每個星期', 'SDVM', '我的婆婆九十歲，還是每個星期都跳舞。', '2:still dance,dance still', 'My grandmother — now ninety — still dance every week.', '遮住中間：my grandmother still dances。', 'woman shoe'],
          ['Everyone~人人|— even the mayor —~連市長也是|was~（是）|covered in paint~周身油漆', 'SDVC', '人人都滿身油漆，連市長也是。', '2:were,are', 'Everyone — even the mayor — were covered in paint.', 'everyone 當一個人：was。', 'people paint'],
          ['They~他們|lost~輸了|the game~那場球|— but not their smiles~但沒有失去笑容', 'SVOM', '他們輸了球，但笑容還在。', '3:— but not them smiles,— but no their smiles', 'They lost the game — but not them smiles.', '「他們的」：their。', 'ball smile'],
          ['He~他|opened~打開|the box~盒子|— and it was empty~原來是空的', 'SVON', '他打開盒子，原來是空的。', '3:— and was it empty,— and it empty', 'He opened the box — and it empty.', '破折號後面也要整句：it was empty。', 'box cross']
        ] },
        { name: '分號', s: [
          ['Some people~有些人|love~喜歡|the smell;~味道；|others~有些人|run away~走開', 'SVOSV', '有人喜歡味道，有人立刻走開。', '3:other,the other', 'Some people love the smell; other run away.', '「其他人」：others。', 'people cross'],
          ['The music~那些音樂|stopped;~停了；|the dancing~跳舞|did not~卻沒有停', 'SVSV', '音樂停了，跳舞卻沒有停。', '3:was not,not', 'The music stopped; the dancing was not.', '省了 stop：did not (stop)。', 'sound shoe'],
          ['In the north,~在北面|they~他們|eat~吃|bread;~麵包；|in the south, rice~在南面，吃飯', 'ASVOA', '北面吃麵包，南面吃飯。', '2:eats,eating', 'In the north, they eats bread; in the south, rice.', '主角是 they：eat。', 'map plate'],
          ['It~它|is~是|not a party;~不是派對；|it is a goodbye~是一場道別', 'SVCN', '這不是派對，是道別。', '3:is a goodbye,it a goodbye', 'It is not a party; is a goodbye.', '英文不可以沒有主角：it is。', 'people heart'],
          ['The old~老一輩|remember;~記得；|the young~年輕一輩|listen~聽着', 'SVSV', '老一輩記得，年輕一輩聽着。', '0:The olds,The old people is', 'The olds remember; the young listen.', 'the old ＝老人家，不加 s。', 'people ear']
        ] }
      ]
    },
    {
      name: '問你，不是要你答', shape: 'VSVO', plus: 1, idea: '社論喜歡用問題來說意見：Who would not want …?（有誰不想？＝人人都想）。又會叫你想想：Imagine …、Suppose …。最後用 There is no doubt、It is high time 下結論。',
      ex: 0,
      cmp: [['Why should we to pay?', 'Why should we pay?', '「為什麼要我們付？」＝我們不應該付。should 後面不用 to。'], ['Let us don\'t forget him.', 'Let us not forget him.', '「不要」：let us not。']],
      lessons: [
        { name: '反問', s: [
          ['Why~為什麼|should~應該|we~我們|pay~付款|for their mistake~為他們的錯誤', 'MVSVM', '為什麼要我們為他們的錯誤付錢？', '3:to pay,paying', 'Why should we to pay for their mistake?', 'should 後面用原形：pay。', 'money question'],
          ['Who~有誰|would not want~會不想要|a shorter week~短一點的一週工作', 'SVO', '有誰不想一星期少上幾天班？', '1:not would want,would not wants', 'Who not would want a shorter week?', '次序不變：would not want。', 'calendar smile'],
          ['Is~是不是|it~（這件事）|any wonder~出奇|that people are angry~那些人生氣', 'VSCN', '那些人生氣，有什麼奇怪？', '3:that are people angry,what people are angry', 'Is it any wonder that are people angry?', 'that 後面用平時次序：people are。', 'people sad'],
          ['How many more accidents~還要多少宗意外|do~（要）|we~我們|need~需要', 'OVSV', '還要有多少宗意外才夠？', '1:are,does', 'How many more accidents are we need?', '問問題借 do：do we need。', 'car question'],
          ['What~有什麼|is~是|the point of a park~公園的意義|if nobody can use it~如果沒有人可以用', 'CVSM', '沒有人可以用的公園有什麼意義？', '3:if nobody can\'t use it,if nobody can uses it', 'What is the point of a park if nobody can\'t use it?', 'nobody 已經是「沒有人」，不用再加 not。', 'tree cross']
        ] },
        { name: '叫你想想', s: [
          ['Imagine~想像一下|a city~一個城市|without a single car~一輛車也沒有', 'VOD', '想像一個一輛車也沒有的城市。', '2:with no a single car,without any single cars', 'Imagine a city with no a single car.', '一輛也沒有：without a single car。', 'car cross'],
          ['Suppose~假設|the doctor~那位醫生|is~是|wrong~錯', 'VSVC', '假設那位醫生錯了。', '2:being,be', 'Suppose the doctor being wrong.', 'suppose 後面塞進整句：the doctor is。', 'plus question'],
          ['Take~拿|my neighbour Mrs Ho~我鄰居何太|as an example~做例子', 'VOM', '拿我的鄰居何太做例子。', '2:as example,for an example of', 'Take my neighbour Mrs Ho as example.', '「一個例子」：an example，不可以漏了 an。', 'woman home'],
          ['Let us not forget~不要忘記|who~誰|built~起|this city~這個城市', 'VSVO', '不要忘記是誰建設這個城市。', '0:Let us don\'t forget,Let not us forget', 'Let us don\'t forget who built this city.', '「不要」：let us not。', 'building people'],
          ['Ask~問問|yourself~自己|what you would do~你會怎樣做', 'VON', '問問自己會怎樣做。', '2:what would you do,what you would did', 'Ask yourself what would you do.', '塞進去的問句，用回平時的次序。', 'question heart']
        ] },
        { name: '下結論', s: [
          ['There~（有）|is~有|no doubt~毫無疑問|that the law must change~法例一定要改', 'SVON', '毫無疑問，法例一定要改。', '3:that the law must changes,that must the law change', 'There is no doubt that the law must changes.', 'must 後面用原形：change。', 'book check'],
          ['It~（這件事）|is~是|high time~早就應該|we fixed this road~修好那條路', 'SVCN', '早就應該修好那條路了。', '3:we are fixed this road,we fixing this road', 'It is high time we are fixed this road.', 'high time 後面動詞退一步：we fixed。', 'car clock'],
          ['The question~問題|is~是|not whether~不是會不會|but when~是什麼時候', 'SVNN', '問題不是會不會，是什麼時候。', '3:but then,and when is', 'The question is not whether but then.', '「什麼時候」：when。', 'question clock'],
          ['Nothing~沒有東西|will change~會改變|until we do~直到我們改變', 'SVM', '我們不改變，什麼也不會改變。', '2:until we will,until do we', 'Nothing will change until we will.', 'until 後面不用 will。', 'people arrow'],
          ['The choice~怎樣選|is~是|ours~由我們決定', 'SVC', '怎樣選，由我們決定。', '2:our,us', 'The choice is our.', '後面沒有東西接着：ours。', 'people question']
        ] }
      ]
    },
    {
      name: '客氣求人', shape: 'VSVV', plus: 1, idea: '打電話求人，不會直接叫人做。前面加一塊軟墊：Would you mind …、Do you think you could …、I was wondering if …。聽到軟墊不用緊張，後面才是對方想你做的事。',
      ex: 0,
      cmp: [['Would you mind to wait?', 'Would you mind waiting?', 'mind 後面的動作加 ing。'], ['I am wondering you can help me.', 'I was wondering if you could help me.', '最客氣：was wondering ＋ if ＋ could。']],
      lessons: [
        { name: '介不介意', s: [
          ['Would~（請問）|you~你|mind~介不介意|holding~不要掛線，等一等', 'VSVV', '麻煩你不要掛線，等一等。', '3:to hold,hold', 'Would you mind to hold?', 'mind 後面加 ing：holding。', 'phone clock'],
          ['Would~（請問）|you~你|mind~介不介意|repeating~再說一次|that~那樣東西', 'VSVVO', '可以再說一次嗎？', '3:repeat,to repeat', 'Would you mind repeat that?', 'mind 後面加 ing：repeating。', 'phone question'],
          ['Would~（請問）|you~你|mind~介不介意|if I called back later~我晚一點再打電話來', 'VSVN', '你介意我晚一點再打電話來嗎？', '3:if I calling back later,that I call back later', 'Would you mind that I call back later?', '說自己想做：mind if I …。', 'phone calendar'],
          ['Do~（請問）|you~你|mind~介不介意|speaking~說話|a little louder~大聲一點', 'VSVVM', '麻煩你說大聲一點。', '4:a little loud,more louder', 'Do you mind speaking more louder?', '「大聲一點」：louder，不用再加 more。', 'speech ball'],
          ['Not at all,~完全不介意|please~請|go ahead~說吧', 'MMV', '不介意，請說。', '2:go away,go to ahead', 'Not at all, please go away.', '「請說、請做」：go ahead。go away 是叫人走。', 'smile speech']
        ] },
        { name: '你可不可以', s: [
          ['Do~（請問）|you~你|think~覺得|you could call him~你可不可以打電話給他', 'VSVN', '你可以幫我打電話給他嗎？', '3:could you call him,you could to call him', 'Do you think could you call him?', '裏面不用倒轉：you could。', 'phone man'],
          ['Could~可不可以|you~你|possibly~如果方便|send~寄|me~我|a copy~一份副本', 'VSMVIO', '方便的話，可以寄一份副本給我嗎？', '2:possible,impossible', 'Could you possible send me a copy?', '夾在中間要有 ly：possibly。', 'mail book'],
          ['Any chance~有沒有可能|you could~你可以|move~改|my appointment~我的預約', 'MSVO', '有沒有可能幫我更改預約？', '1:could you,you can to', 'Any chance could you move my appointment?', '說話省了 Is there，後面不用倒轉：you could。', 'calendar arrow'],
          ['Can~可不可以|I~我|get~請|you~你|to spell your name~拼一次名字', 'VSVOC', '麻煩你把名字拼一次。', '4:spell your name,spelling your name', 'Can I get you spell your name?', 'get 別人做事，中間要 to：to spell。', 'pen speech'],
          ['Is~是|it~（這件事）|all right~沒問題|if I leave a message~如果我留下口訊', 'VSCN', '我可以留下口訊嗎？', '3:that I leaving a message,if I leaving a message', 'Is it all right if I leaving a message?', 'if 後面照平時說：I leave。', 'phone speech']
        ] },
        { name: '想請問一下', s: [
          ['I~我|was wondering~想問|if you could help me~你可不可以幫我', 'SVN', '不好意思，想問問你可不可以幫我。', '2:could you help me,if could you help me', 'I was wondering could you help me.', '要有 if，裏面不用倒轉：if you could。', 'people question'],
          ['I~我|am calling~打來|to ask~想問|about the job~工作', 'SVVM', '我打電話來是想問工作的事。', '2:for ask,asking', 'I am calling for ask about the job.', '說目的：to ask。', 'phone question'],
          ['I~我|just~只是|wanted to check~想確認|if you are open today~你們今天開不開門', 'SMVN', '我只想確認一下你們今天開不開門。', '3:are you open today,if are you open today', 'I just wanted to check are you open today.', '用 if 帶着，裏面不用倒轉。', 'door question'],
          ['I~我|would appreciate~會好感激|it~（這件事）|if you could hurry~如果你可以快一點', 'SVON', '如果你可以快一點就好了。', '2:them,you', 'I would appreciate if you could hurry.', 'appreciate 後面不要漏了 it。', 'clock smile'],
          ['It~（這件事）|would be~會是|great~很好|if someone could call me back~如果有人回覆我電話', 'SVCN', '有人回覆我的電話就好了。', '3:if someone calling me back,when someone called me backs', 'It would be great if someone calling me back.', 'if 後面要有完整動詞：could call。', 'phone star']
        ] }
      ]
    },
    {
      name: '叫大家做', shape: 'SVV', plus: 1, idea: '廣播不會說 you must，會說 Passengers are asked to …（請各位乘客…）。聽到 are asked to、are reminded to，後面那個動作就是你要做的事。',
      ex: 0,
      cmp: [['Passengers are asking to wait.', 'Passengers are asked to wait.', '是別人請乘客做，用 asked。'], ['Please to stand clear.', 'Please stand clear.', 'please 後面直接說動作，不用 to。']],
      lessons: [
        { name: '各位請', s: [
          ['Passengers~乘客|are asked~請|to keep~看管好|their bags~行李|with them~在身邊', 'SVVOM', '請各位乘客看管好自己的行李。', '1:are asking,ask', 'Passengers are asking to keep their bags with them.', '是別人請乘客：are asked。', 'bag people'],
          ['Visitors~參觀人士|are reminded~提提大家|not to touch~不要觸摸|the paintings~那些畫作', 'SVVO', '提醒各位參觀人士，不要觸摸畫作。', '2:to not touching,not touch', 'Visitors are reminded not touch the paintings.', '叫別人不要做：not to touch。', 'paint cross'],
          ['Customers~顧客|are advised~建議|that~（引出整句）|the store closes in ten minutes~還有十分鐘就關門', 'SVNN', '各位顧客請注意，還有十分鐘就關門。', '1:are advising,advise', 'Customers are advising that the store closes in ten minutes.', '是別人通知顧客：are advised。', 'shop clock'],
          ['All staff~全體員工|are requested~請|to leave~離開|by the back door~由後門', 'SVVM', '請全體員工由後門離開。', '2:leaving,leave', 'All staff are requested leave by the back door.', 'requested 後面要 to：to leave。', 'people door'],
          ['Drivers~司機|are warned~警告|to expect~要預計|long delays~很長的延誤', 'SVVO', '各位司機要預計有嚴重的塞車。', '1:warn,are warning', 'Drivers are warning to expect long delays.', '司機是被人警告：are warned。', 'car clock']
        ] },
        { name: '請注意', s: [
          ['Please~請|stand clear of~站開一點|the doors~車門', 'MVO', '請勿靠近車門。', '1:stand clean of,standing clear of', 'Please stand clean of the doors.', 'clear 是「離開一點」，clean 是「乾淨」。', 'train door'],
          ['Please~請|have~準備好|your passport~你的護照|ready~準備好', 'MVOC', '請準備好護照。', '3:already,readily', 'Please have your passport already.', '「準備好」：ready。already 是「已經」。', 'book check'],
          ['Would~請|Mr Lee~李先生|please~請|come~來|to the front desk~去前台', 'VSMVA', '請李先生來前台。', '3:comes,coming', 'Would Mr Lee please comes to the front desk?', 'would 後面用原形：come。', 'man table'],
          ['Do not~不要|leave~留下|children~小孩|alone~單獨', 'VVOC', '不要把小孩單獨留下。', '3:lonely,only', 'Do not leave children lonely.', '「沒有人陪」：alone。lonely 是覺得寂寞。', 'kid cross'],
          ['Please~請|allow~預留多一點|an extra hour~一個小時|for security~過安檢', 'MVOM', '請預留多一個小時過安檢。', '1:allowing,to allow', 'Please to allow an extra hour for security.', 'please 後面直接說動作：allow。', 'plane clock']
        ] },
        { name: '現在的情況', s: [
          ['The 9:15 train~9:15 那班車|has been cancelled~取消了', 'SV', '9:15 那班火車取消了。', '1:has been cancelling,has cancelled', 'The 9:15 train has cancelled.', '車是被人取消：has been cancelled。', 'train cross'],
          ['Flight 208~208 號航班|is now boarding~正在登機|at gate 14~在 14 號閘口', 'SVA', '208 號航班現在在 14 號閘口登機。', '1:now board,is now boarded', 'Flight 208 now board at gate 14.', '正在做的事：is now boarding。', 'plane ticket'],
          ['We~我們|apologise~抱歉|for~為|any inconvenience~任何不便', 'SVMM', '不便之處，敬請原諒。', '2:to,about', 'We apologise to any inconvenience.', '為一件事道歉用 for，向個人道歉才用 to。', 'speech heart'],
          ['The lift~升降機|is~是|out of order~壞了|until further notice~直到另行通知', 'SVCM', '升降機壞了，直至另行通知。', '2:out of door,out of the order', 'The lift is out of the order until further notice.', '「壞了」是一塊：out of order，沒有 the。', 'building cross'],
          ['Due to heavy rain,~因為大雨|the match~那場球|will start~會開始|an hour late~晚一個小時', 'MSVM', '因為大雨，球賽會晚一個小時開始。', '0:Because heavy rain;,Due heavy rain;', 'Because heavy rain, the match will start an hour late.', '後面只有名詞：due to 或者 because of。', 'rain ball']
        ] }
      ]
    },
    {
      name: '說話省字', shape: 'VO', plus: 1, idea: '閒聊很懶：聽得懂就不說。You want a coffee? 省到只剩 Want a coffee?。句尾還喜歡加一條尾巴：isn\'t it? 等你附和。聽到半句不用怕，自己補回句頭。',
      ex: 0,
      cmp: [["It is hot today, doesn't it?", "It is hot today, isn't it?", '前面是 is，句尾就用 isn\'t。'], ['What nice day!', 'What a nice day!', '「多麼好的一天」：What a …。']],
      lessons: [
        { name: '省了句頭', s: [
          ['Want~想不想要|a coffee~一杯咖啡', 'VO', '要不要喝咖啡？', '0:Wants,Wanting', 'Wants a coffee?', '省了 Do you，動詞用原形：want。', 'cup question'],
          ['Been~去過、來過|here~這裏|long~很久', 'VAM', '來了很久嗎？', '0:Being,Be', 'Being here long?', '省了 Have you：Been。', 'clock question'],
          ['Need~用不用|a hand~幫忙|with that~那樣東西', 'VOM', '這個用不用幫忙？', '1:hand,a hands', 'Need hand with that?', '「幫忙」：a hand，不要漏了 a。', 'box question'],
          ['Sounds~聽起來|good~挺好', 'VC', '好啊！', '1:well,goodly', 'Sounds well!', '聽起來怎樣，後面用形容詞：good。', 'smile check'],
          ['Never~從未|been~去過|there~那裏|myself~我自己', 'MVAM', '我自己就從未去過。', '1:was,be', 'Never was there myself.', '省了 I have，後面用 been。', 'map cross']
        ] },
        { name: '等你附和', s: [
          ["It~（天氣）|is~是|hot today,~今天很熱|isn't it~是不是", 'SVCM', '今天很熱，是吧？', "3:doesn't it,is not", "It is hot today, doesn't it?", '前面是 is，句尾用 isn\'t it。', 'sun drop'],
          ['You~你|live~住|upstairs,~樓上|don\'t you~是不是', 'SVAM', '你住在樓上，是吧？', "3:aren't you,do not you", "You live upstairs, aren't you?", '前面是普通動詞 live，句尾用 don\'t you。', 'building question'],
          ["You~你|haven't seen~沒有見過|my dog,~我的狗|have you~是不是", 'SVOM', '你沒有見過我的狗，是不是？', "3:haven't you,did you", "You haven't seen my dog, haven't you?", '前面說「沒有」，句尾就用「有」：have you。', 'dog question'],
          ['That~那部|was~是|a great film,~好電影|wasn\'t it~是不是', 'SVCM', '那部電影很好看，是吧？', "3:isn't it,didn't it", "That was a great film, isn't it?", '前面是 was，句尾用 wasn\'t it。', 'film star'],
          ["Let's~不如|sit~坐|outside,~外面|shall we~好不好", 'SVAM', '我們坐外面，好不好？', "3:will you,don't we", "Let's sit outside, don't we?", "let's 的句尾一定是 shall we。", 'chair sun']
        ] },
        { name: '真是…', s: [
          ['What~多麼|a lovely garden~漂亮的花園', 'MO', '那個花園真的漂亮！', '1:lovely garden,a garden lovely', 'What lovely garden!', '一個花園：What a lovely garden。', 'leaf sun'],
          ['How~多麼|kind of you~你好人', 'MC', '你真是好人！', '0:What,So how', 'What kind of you!', '後面是形容詞 kind，用 How。', 'heart gift'],
          ['You~你|must be~一定是|tired~很累', 'SVC', '你一定很累了。', '1:must,must are', 'You must tired.', '「累」不是動詞，要有 be。', 'man zzz'],
          ["I~我|haven't seen~沒見|you~你|in ages~很久", 'SVOM', '很久沒見你了！', '3:in age,since ages', "I haven't seen you since ages.", '「很久」：in ages 或者 for ages。', 'people clock'],
          ['It~（見面）|was~是|so nice~很開心|talking to you~跟你聊天', 'SVCN', '跟你聊天很高興。', '3:talk to you,to talking to you', 'It was so nice talk to you.', '動作做主題要變身：talking。', 'people heart']
        ] }
      ]
    },
    {
      name: '提議', shape: 'VSVO', plus: 1, idea: '開會時沒有人直接說「我要」。會說 Why don\'t we …、How about …、We might as well …。聽到 Why don\'t we，不是問為什麼，是「不如」。',
      ex: 0,
      cmp: [["Why we don't start?", "Why don't we start?", '「不如」：Why don\'t we ＋ 動詞。'], ['How about meet on Friday?', 'How about meeting on Friday?', 'How about 後面的動作加 ing。']],
      lessons: [
        { name: '不如', s: [
          ["Why don't~不如|we~我們|take~休息|a short break~一會兒", 'VSVO', '不如休息一會兒。', '2:taking,to take', "Why don't we taking a short break?", 'why don\'t we 後面用原形：take。', 'cup clock'],
          ['How about~不如|meeting~見面|on Thursday~星期四', 'MVM', '不如星期四見？', '1:meet,to meet', 'How about meet on Thursday?', 'How about 後面加 ing：meeting。', 'calendar people'],
          ["Let's~我們一起|leave~留下|that~那樣東西|for next week~留到下星期", 'SVOM', '這件事留到下星期才說。', '1:leaving,to leave', "Let's to leave that for next week.", "let's 後面直接說動作：leave。", 'list arrow'],
          ['What if~如果|we~我們|asked~問|the customers~那些客人', 'MSVO', '不如問問客人？', '2:asking,to ask', 'What if we asking the customers?', 'What if 後面要有真動詞：we asked。', 'people question'],
          ['Shall~好不好|we~我們|move on~說下一項', 'VSV', '不如說下一項？', '2:moving on,to move on', 'Shall we moving on?', 'shall 後面用原形：move on。', 'arrow list']
        ] },
        { name: '反正也是', s: [
          ['We~我們|might as well~不如索性|start~開始|now~現在', 'SVVM', '索性現在開始吧。', '2:to start,starting', 'We might as well to start now.', 'might as well 後面用原形：start。', 'clock check'],
          ['You~你|had better~最好|save~儲存|the file~那個檔案', 'SVVO', '你最好先儲存檔案。', '2:to save,saved', 'You had better to save the file.', 'had better 後面用原形：save。', 'printer check'],
          ['It~（這件事）|might be~可能是|worth~值得|asking her~問問她', 'SVCN', '問問她可能也值得。', '3:to ask her,ask her', 'It might be worth to ask her.', 'worth 後面加 ing：asking。', 'woman question'],
          ['There~（有）|is~有|no harm~沒有損失|in trying~試試', 'SVOM', '試試也沒有損失。', '3:to trying,in try', 'There is no harm to trying.', '固定拍檔：no harm in ＋ ing。', 'question smile'],
          ['I~我|would suggest~建議|we~我們|wait~等|for the figures~那些數字', 'SVNNN', '我建議先等那些數字。', '3:waiting,to wait', 'I would suggest we to wait for the figures.', 'suggest 後面塞進整句：we wait。', 'graph clock']
        ] },
        { name: '同意和不同意', s: [
          ['That~那樣東西|makes~（令）|sense~有道理|to me~對我來說', 'SVOM', '我覺得有道理。', '2:a sense,senses', 'That makes a sense to me.', '「有道理」是一塊：make sense，沒有 a。', 'light check'],
          ['I~我|see~明白|your point,~你說的話|but~不過|it~（這件事）|is~是|too late~太晚', 'SVOMMMM', '我明白你說什麼，不過太晚了。', '1:look,watch', 'I look your point, but it is too late.', '「明白」用 see。', 'speech clock'],
          ["I~我|am~是|afraid~恐怕|we~我們|can't do that~做不到", 'SVCNN', '恐怕我們做不到。', "4:can't doing that,don't can do that", "I am afraid we don't can do that.", 'can 的「不」：can\'t。', 'boss cross'],
          ['Are~是不是|we~我們|all~全部|on the same page~想法一致', 'VSMC', '大家是不是都明白、想法一致？', '3:in the same page,on the same paper', 'Are we all in the same page?', '固定說法：on the same page。', 'people book'],
          ["Let's~我們一起|agree~同意|to disagree~大家不同意", 'SVN', '大家看法不同，就算了吧。', '2:disagree,disagreeing', "Let's agree disagree.", 'agree 後面要 to。', 'people heart']
        ] }
      ]
    },
    {
      name: '應該這樣，原來不是', shape: 'SVVO', plus: 1, idea: '劇情靠「應該這樣，原來不是」推動。was supposed to ＝本來要，should have ＝早就應該，could have ＝差點就。聽到這三塊，就知道這件事沒有發生。',
      ex: 0,
      cmp: [['You should told me.', 'You should have told me.', '「早知道」：should have ＋ 過去分詞。'], ['He supposed to be here.', 'He was supposed to be here.', 'supposed to 前面不可以漏了 was。']],
      lessons: [
        { name: '本來要', s: [
          ['You~你|were supposed to~本來要|pick~接|me~我|up~（接走）', 'SVVOM', '你本來要來接我的。', '1:supposed to,were suppose to', 'You supposed to pick me up.', '前面不可以漏了 were。', 'car woman'],
          ['It~（這件事）|was supposed to~本來要|be~是|a secret~秘密', 'SVVC', '這件事本來要保守秘密的。', '2:being,been', 'It was supposed to being a secret.', 'to 後面用原形：be。', 'key door'],
          ['We~我們|were going to~本來想|call~打電話給|you~你', 'SVVO', '我們本來想打電話給你。', '1:are going to,was going to', 'We was going to call you.', 'we 用 were。', 'phone people'],
          ['I~我|meant to~本來想|tell~告訴|you~你|earlier~早點', 'SVVIM', '我本來想早點告訴你。', '1:meaned to,meant', 'I meaned to tell you earlier.', 'mean 的過去式：meant。', 'man speech'],
          ['Nobody~沒有人|was supposed to~本來會|get hurt~受傷', 'SVV', '本來不應該有人受傷的。', '1:were supposed to,supposed to', 'Nobody were supposed to get hurt.', 'nobody 當一個人：was。', 'people heart']
        ] },
        { name: '早知道就', s: [
          ['You~你|should have~早知道就應該|told~告訴|me~我', 'SVVI', '你應該早點告訴我。', '2:tell,telling', 'You should have tell me.', 'should have 後面用過去分詞：told。', 'woman angry'],
          ['I~我|should never have~當初不應該|left~離開|her~她', 'SVVO', '我當初不應該離開她。', '1:should have never to,should never', 'I should never left her.', '「當初不應該」：should never have。', 'man sad'],
          ['She~她|could have~本來可以|been killed~死了', 'SVV', '她差點就死了。', '2:be killed,being killed', 'She could have be killed.', 'have 後面用 been。', 'woman fire'],
          ['They~他們|must have~一定已經|taken~拿走了|the money~那些錢', 'SVVO', '那些錢一定是他們拿走了。', '2:took,take', 'They must have took the money.', 'have 後面用過去分詞：taken。', 'money question'],
          ["He~他|can't have~不可能|gone~去了|far~很遠", "SVVM", '他不可能走得很遠。', '2:went,go', "He can't have went far.", 'have 後面用 gone。', 'man map']
        ] },
        { name: '但願', s: [
          ['I~我|wish~但願|you~你|could stay a bit longer~可以留久一點', 'SVNN', '你可以留久一點就好了。', '3:can stay longer,stay longer', 'I wish you can stay a bit longer.', '現實相反，動詞退一步：can 變 could。', 'woman heart'],
          ['If only~如果|I~我|had known~早知道', 'MSV', '早知道就好了！', '2:have known,known', 'If only I have known!', '說以前，再退後一步：had known。', 'man question'],
          ['I~我|would rather~寧願|die~死|than tell you~也不告訴你', 'SVVM', '我死也不會告訴你。', '2:to die,dying', 'I would rather to die than tell you.', 'rather 後面用原形：die。', 'man cross'],
          ['It~（現在）|is~是|time~時候|we told the truth~我們說出真話', 'SVCN', '是時候說出真話了。', '3:we telling the truth,we to tell the truth', 'It is time we telling the truth.', "it is time 後面動詞退一步：we told。", 'clock speech'],
          ['Whatever~無論什麼事|happens,~發生|stay~留|here~在這裏', 'MMVA', '無論發生什麼事，都留在這裏。', '0:Whoever,Wherever', 'Whoever happens, stay here.', '「無論什麼事」：whatever。', 'home check']
        ] }
      ]
    },
    {
      name: '邊說邊想', shape: 'SVC', plus: 1, idea: '真人說話會邊說邊想：What I mean is …、The thing is …、It is not that …, it is just …。這些開頭不是重點，是「準備好，重點來了」。',
      ex: 0,
      cmp: [['The thing is that is expensive.', 'The thing is, it is expensive.', '停一停之後，要再說完整的一句。'], ['What I love are the food.', 'What I love is the food.', 'What I love 當成一樣東西，用 is。']],
      lessons: [
        { name: '重點來了', s: [
          ['The thing is,~問題是|nobody~沒有人|told~告訴|us~我們', 'MSVI', '問題是，沒有人告訴我們。', '0:Thing is that;,The thing are;', 'The thing are, nobody told us.', '一樣東西：the thing is。', 'people question'],
          ['What I mean~我的意思|is~是|we need more time~我們需要多一點時間', 'SVN', '我的意思是，我們需要多一點時間。', '0:What do I mean,That I mean', 'What do I mean is we need more time.', 'what 帶着的那塊，照平時的次序：I mean。', 'speech clock'],
          ['What I love about it~我喜歡它的地方|is~是|the ending~那個結局', 'SVC', '我最喜歡的是結局。', '1:are,am', 'What I love about it are the ending.', '前面整塊當成一樣東西：is。', 'film heart'],
          ['All I know~我只知道|is~是|he left early~他很早就走了', 'SVN', '我只知道他很早就走了。', '0:All what I know,What all I know', 'All what I know is he left early.', '「我知道的全部」：all I know，不用 what。', 'man door'],
          ['The funny part~好笑的是|is~是|I was not even there~我根本不在場', 'SVN', '最好笑的是，我根本不在場。', '2:I was not even in there it,not even I was there', 'The funny part is not even I was there.', 'is 後面塞完整一句：I was not even there。', 'smile cross']
        ] },
        { name: '說清楚一點', s: [
          ["It~（這件事）|is not that~不是說|I don't like it;~我不喜歡|it~它|is just~只不過是|too loud~太吵", 'SVNSVC', '不是不喜歡，只不過太吵。', '4:just,are just', "It is not that I don't like it; it just too loud.", '後半句都要有 is：it is just。', 'ball cross'],
          ['I~我|am not saying~不是說|it~它|is bad,~不好|but~不過|it is slow~它很慢', 'SVNNMN', '我不是說它不好，不過它很慢。', '1:am not say,not saying', 'I am not say it is bad, but it is slow.', 'am 後面要有 ing：saying。', 'speech scale'],
          ['In other words,~也就是說|we~我們|ran out of~用光了|money~錢', 'MSVO', '也就是說，我們的錢用光了。', '0:In another words;,In other word;', 'In another words, we ran out of money.', '固定說法：in other words。', 'money cross'],
          ['He~他|sort of~有點像|lost~失去|interest~興趣', 'SMVO', '他有點失去了興趣。', '1:sort,sorts of', 'He sorts of lost interest.', '「有點像、可以說」：sort of，不用加 s。', 'man zzz'],
          ['How~怎樣|should I~我應該|put it~說', 'MVV', '應該怎樣說好呢？', '2:to put it,putting it', 'How should I putting it?', 'should 後面用原形：put。', 'question speech']
        ] },
        { name: '邀請你一起想', s: [
          ["Don't~（問）|you~你|find~覺得|that strange~這件事很奇怪", 'VSVN', '你不覺得很奇怪嗎？', '3:that strangely,strange that is', "Don't you find that strangely?", 'find 東西怎樣，用形容詞：strange。', 'question lens'],
          ['You~你|would be~會|surprised~很驚訝|how many people do it~多少人這樣做', 'SVCN', '這樣做的人多得你想不到。', '2:surprising,surprise', 'You would be surprising how many people do it.', '人覺得驚訝：surprised。', 'people star'],
          ['Have~有沒有|you~你|ever~曾經|wondered~想過|why we yawn~為什麼會打呵欠', 'VSMVN', '有沒有想過我們為什麼會打呵欠？', '4:why do we yawn,why we yawning', 'Have you ever wondered why do we yawn?', '裏面不用倒轉：why we yawn。', 'question zzz'],
          ['Tell~告訴|me~我|what you think~你怎樣看', 'VIN', '告訴我你怎樣看。', '2:what do you think,what you thinks', 'Tell me what do you think.', '裏面不用 do：what you think。', 'speech question'],
          ['If you ask me,~我覺得|it~（這件事）|is~是|a waste of time~浪費時間', 'MSVC', '照我看，這是浪費時間。', '0:If you asking me;,If ask you me;', 'If you asking me, it is a waste of time.', 'if 後面要真動詞：you ask。', 'clock cross']
        ] }
      ]
    },
    {
      name: '寧願', shape: 'VVA', plus: 1, idea: "回覆約會不只是 yes 和 no。I'd love to（很想）、I'd rather（寧願）、I'd prefer（比較想）。rather 後面用原形，love、prefer 後面要 to。",
      ex: 0,
      cmp: [['I very want to come.', "I'd love to come.", "「很想」：I'd love to。very 不可以貼着動詞。"], ["I'd rather to stay home.", "I'd rather stay home.", 'rather 後面用原形，不用 to。']],
      lessons: [
        { name: '很想去', s: [
          ["I'd love~我很想|to come~來|on Saturday~星期六", 'VNM', '我星期六很想來。', '1:come,for come', 'I very want to come on Saturday.', "「很想」：I'd love to。very 不可以貼着動詞。", 'heart calendar'],
          ['That~（那樣東西）|sounds~聽起來|like fun~很好玩', 'SVC', '聽起來很好玩。', '1:sound,is sounds', 'That sound like fun.', 'that 是一樣東西，動詞加 s：sounds。', 'smile speech'],
          ['I~我|would be~會|happy to help~很樂意幫忙', 'SVC', '我很樂意幫忙。', '2:happy help,happy to helping', 'I would be happy to helping.', 'happy to 後面用原形：help。', 'heart people'],
          ['What time~幾點|should~應該|I~我|be~到|there~那裏', 'MVSVA', '我應該幾點到？', '3:am,being', 'What time should I am there?', 'should 後面用原形：be。', 'clock pin'],
          ['Let~讓|me~我|know~知道|if I can bring anything~用不用帶些什麼', 'VOVN', '用不用帶些什麼？告訴我。', '2:to know,knowing', 'Let me to know if I can bring anything.', 'let me 後面不用 to：know。', 'bag question']
        ] },
        { name: '寧願', s: [
          ["I'd rather~我寧願|stay~留|at home~在家", 'VVA', '我寧願留在家。', '1:to stay,staying', "I'd rather to stay at home.", 'rather 後面用原形，不用 to。', 'home moon'],
          ["I'd prefer~我想|to meet~見面|somewhere quiet~在安靜一點的地方", 'VVA', '我想在安靜一點的地方見面。', '2:quiet somewhere,some quiet', "I'd prefer to meet quiet somewhere.", 'somewhere 先行，樣子隨後：somewhere quiet。', 'cup smile'],
          ['Would~（問）|you~你|rather~寧願|walk or take a taxi~走路還是坐的士', 'VSMV', '你想走路，還是坐的士？', '3:to walk or take a taxi,walking or take a taxi', 'Would you rather to walk or take a taxi?', 'would rather 後面用原形：walk。', 'shoe car'],
          ['I~我|would rather not~寧願不|talk about it~說這件事', 'SVV', '我不太想說這件事。', '1:would not rather,rather would not', 'I would not rather talk about it.', 'not 放在 rather 後面：would rather not。', 'speech cross'],
          ["Seven o'clock~七點|suits~適合|me~我|better~比較好", 'SVOM', '七點比較適合我。', '1:suit,is suit', "Seven o'clock is suit me better.", 'suits 自己就是動詞，不用 is。', 'clock check']
        ] },
        { name: '去不了', s: [
          ["I'm afraid~不好意思|I~我|can't make it~來不了", 'MSV', '不好意思，我來不了。', "2:can't make,don't make it", "I'm afraid I can't make.", "「來不了」整塊：can't make it，不要漏了 it。", 'calendar cross'],
          ['Something~有點事|has come up~突然發生|at work~在公司', 'SVA', '公司突然有點事。', '1:have come up,is come up', 'Something have come up at work.', 'something 當成一樣東西：has。', 'building bell'],
          ["I'm running~我會|ten minutes~十分鐘|late~遲到", 'VMC', '我會晚到十分鐘。', '1:ten minute,for ten minutes', "I'm running ten minute late.", '多於一分鐘要加 s：minutes。', 'clock shoe'],
          ['Can~可不可以|we~我們|do~做|it~它|another day~改天', 'VSVOM', '可以改天嗎？', '4:other day,another days', 'Can we do it other day?', '「改天」：another day。', 'calendar arrow'],
          ['Please~請|start~開始|without me~不要等我', 'MVM', '你們先開始，不用等我。', '2:without I,not me', 'Please start without I.', 'without 後面用 me。', 'plate people']
        ] }
      ]
    },
    {
      name: '多謝別人做了的事', shape: 'VIM', plus: 1, idea: '多謝、道歉、恭喜，都要說明是為了什麼。thank you for、sorry for、congratulations on，後面跟那件事；如果是一個動作，就加 ing。',
      ex: 0,
      cmp: [['Thank you for help me.', 'Thank you for helping me.', 'for 後面的動作加 ing。'], ["I'm sorry for late.", "I'm sorry for being late.", 'late 不是動作，要有 being。']],
      lessons: [
        { name: '多謝', s: [
          ['Thank~多謝|you~你|for helping me~幫我|yesterday~昨天', 'VIMM', '多謝你昨天幫我。', '2:for help me,to help me', 'Thank you for help me yesterday.', 'for 後面的動作加 ing：helping。', 'heart gift'],
          ['Thank you~多謝你|for being~這麼|so patient~有耐性', 'VMC', '多謝你這麼有耐性。', '1:for be,for are', 'Thank you for be so patient.', 'be 都要加 ing：being。', 'clock smile'],
          ["I~我|can't thank you enough~多謝不完|for your kindness~你的好意", 'SVM', '你對我這麼好，我多謝不完。', '2:for your kind,for you kindness', "I can't thank you enough for your kind.", 'kind 是形容詞，這裏要名詞：kindness。', 'heart star'],
          ['It~（這件事）|was~是|so kind~人很好|of you~你|to drive me home~載我回家', 'SVCDN', '你載我回家，真人真好。', '3:for you,from you', 'It was so kind for you to drive me home.', '讚人善良：kind of you。', 'car home'],
          ['We~我們|really~十分|appreciate~感激|you coming all this way~你遠道而來', 'SMVN', '非常感謝你遠道而來。', '3:you come all this way,you came all this way', 'We really appreciate you came all this way.', 'appreciate 後面的動作加 ing：coming。', 'plane heart']
        ] },
        { name: '對不起', s: [
          ["I'm sorry~對不起|for being late~遲到|this morning~今早", 'VMM', '今早遲到，對不起。', '1:for late,for be late', "I'm sorry for late this morning.", 'late 不是動作，要有 being。', 'clock sad'],
          ["I'm sorry~對不起|I~我|didn't call~沒有打電話|you~你|back~回覆", 'VSVOM', '對不起，我沒有回覆你的電話。', "2:didn't called,not call", "I'm sorry I didn't called you back.", "didn't 後面用原形：call。", 'phone sad'],
          ["I~我|didn't mean~不是有心|to hurt your feelings~傷你的心", 'SVN', '我不是有心傷害你的。', '2:hurting your feelings,hurt your feeling', "I didn't mean hurting your feelings.", 'mean to ＝有心，後面用原形：to hurt。', 'heart cross'],
          ["I~我|promise~答應|it~（這件事）|won't happen~不會發生|again~再", 'SVSVM', '我答應不會再有下次。', "3:don't happen,not happen", 'I promise it not happen again.', "說將來不會：won't ＋原形。", 'check clock'],
          ['Let~讓|me~我|make it up~補償|to you~你', 'VOVI', '讓我補償你吧。', '3:for you,with you', 'Let me make it up for you.', '補償別人：make it up to you。', 'gift people']
        ] },
        { name: '恭喜和慰問', s: [
          ['We~我們|are~都|so happy~很開心|for you~替你', 'SVCM', '我們很替你高興。', '3:to you,with you', 'We are so happy to you.', '替人開心：happy for you。', 'smile star'],
          ['I~我|was~（好）|so sorry~很難過|to hear about your father~聽到你爸爸的事', 'SVCN', '聽到你爸爸的事，我很難過。', '3:hear about your father,for hear about your father', 'I was so sorry for hear about your father.', 'sorry to ＋原形：to hear。', 'heart rain'],
          ['Please~請|let~讓|me~我|know~知道|if there is anything I can do~如果有什麼可以幫忙', 'MVOVN', '有什麼可以幫忙，請告訴我。', '4:if there has anything I can do,if have anything I can do', 'Please let me know if there has anything I can do.', '「有」：there is，不是 there has。', 'people heart'],
          ['Get~（變）|well~好起來|soon~快點|and take care~也保重', 'VCMV', '快點好起來，保重啊。', '1:good,better well', 'Get good soon and take care.', '病好起來：get well，不是 get good。', 'bed sun'],
          ['You~你|should be~應該|proud~自豪|of yourself~為自己', 'SVCM', '你應該為自己自豪。', '3:for yourself,of you', 'You should be proud for yourself.', '固定一對：proud of。', 'trophy smile']
        ] }
      ]
    },
    {
      name: '等到', shape: 'SVM', plus: 1, idea: '改期和交帶，經常要說「到什麼時候」：until（一直到）、by（最遲）、once 和 as soon as（一……就）。後面說將來，都用現在式，不用 will。',
      ex: 1,
      cmp: [['I will call you when I will arrive.', 'I will call you when I arrive.', 'when、once、until 後面不用 will。'], ['Please finish it until Friday.', 'Please finish it by Friday.', '「最遲星期五」：by。until 是「一直做到星期五」。']],
      lessons: [
        { name: '一直到、最遲', s: [
          ['I~我|am~（是）|away~不在|until Monday~直到星期一', 'SVCM', '我星期一才回來。', '3:by Monday,till to Monday', 'I am away by Monday.', 'until ＝一直到；by ＝最遲。', 'plane calendar'],
          ['Could~可不可以|you~你|let~讓|me~我|know~知道|by Friday~最遲星期五', 'VSVOVM', '可以最遲星期五告訴我嗎？', '5:until Friday,to Friday', 'Could you let me know until Friday?', '「最遲」：by。', 'calendar bell'],
          ["We~我們|can't decide~不能決定|until everyone replies~直到人人都回覆了", 'SVM', '要等人人都回覆了，才能決定。', '2:until everyone will reply,until everyone reply', "We can't decide until everyone will reply.", 'until 後面不用 will；everyone 當成一個人：replies。', 'people question'],
          ["Let's move~不如改|it~它|to next Thursday~到下星期四", 'VOA', '不如改到下星期四。', '2:to the next Thursday,until next Thursday', "Let's move it until next Thursday.", '改到哪一天：move … to。', 'calendar arrow'],
          ['Any time~什麼時候|before Friday~星期五之前|is~是|fine~都可以', 'SDVC', '星期五之前，什麼時候都可以。', '0:Every time,Any times', 'Every time before Friday is fine.', '「什麼時候都可以」：any time。every time 是「每一次」。', 'calendar check']
        ] },
        { name: '一……就', s: [
          ['I~我|will call~會打電話給|you~你|as soon as I land~一下飛機', 'SVOM', '我一下飛機就打電話給你。', '3:as soon as I will land,as soon I land', 'I will call you as soon as I will land.', 'as soon as 後面不用 will。', 'plane phone'],
          ['Once I finish this,~我完成這個|I~我|will help~會幫|you~你', 'MSVO', '我完成這個就幫你。', '0:Once I will finish this;,Once I finishing this;', 'Once I will finish this, I will help you.', 'once 後面不用 will。', 'list people'],
          ['The shop~店鋪|will send~會寄|a message~訊息|once your order is ready~貨一到', 'SVOM', '貨一到，店鋪就會通知你。', '3:once your order ready,once your order will ready', 'The shop will send a message once your order ready.', 'ready 前面要有 is。', 'bag phone'],
          ['Let~等|me~我|check~看|my diary~我的行事曆|first~先', 'VOVOM', '讓我先看看行事曆。', '2:to check,checking', 'Let me to check my diary first.', 'let me 後面用原形：check。', 'calendar lens'],
          ['By the time you read this,~你看到這封信的時候|I~我|will be~會|on the train~在火車上', 'MSVA', '你看到這封信的時候，我已經在火車上。', '0:By the time you will read this;,Until you read this;', 'By the time you will read this, I will be on the train.', 'by the time 後面不用 will。', 'letter train']
        ] },
        { name: '推辭得有禮貌', s: [
          ['Unfortunately,~可惜|we~我們|are~是|fully booked~爆滿|that night~那晚', 'MSVCM', '可惜那晚全滿了。', '3:full booked,fully book', 'Unfortunately, we are full booked that night.', '形容「訂滿」：fully booked。', 'chair cross'],
          ["I~我|won't be able~不能夠|to join you~參加你們的活動|this time~這次", 'SVNM', '這次我不能參加。', '2:join you,joining you', "I won't be able join you this time.", 'be able to ＋原形。', 'people cross'],
          ['I~我|have~有|a lot on my plate~很多事要做|at the moment~現在', 'SVOM', '我現在手頭上有很多事要做。', '2:many on my plate,a lots on my plate', 'I have many on my plate at the moment.', '整塊的說法：a lot on my plate，和吃飯無關。', 'plate list'],
          ['Would~（問）|another day~改天|work~適合|for you~你', 'VSVI', '改天你可以嗎？', '2:works,working', 'Would another day works for you?', 'would 後面用原形：work。', 'calendar people'],
          ["Thanks for asking,~多謝你問|but~不過|it's~（這件事）是|not for me~不適合我", 'MMVC', '多謝你問，不過不適合我。', '3:not to me,no for me', "Thanks for asking, but it's no for me.", '句子裏面說「不」：not。', 'gift cross']
        ] }
      ]
    },
    {
      name: '找別人做', shape: 'SVOC', plus: 1, idea: '不是自己動手，是找別人做：have 或者 get ＋那樣東西＋做了。I had my phone repaired ＝找人修好我的電話。投訴和要求，經常用這個樣子。',
      ex: 0,
      cmp: [['I cut my hair yesterday.', 'I had my hair cut yesterday.', '自己剪才是 I cut。去剪頭髮：had ＋ my hair ＋ cut。'], ['I want my money return.', 'I want my money returned.', '錢是「被人退回」：returned。']],
      lessons: [
        { name: '找人做了', s: [
          ['I~我|had~找人|my phone~我的電話|repaired~修好|last week~上星期', 'SVOCM', '我上星期找人修好了電話。', '3:repair,repairing', 'I had my phone repair last week.', '電話是「被人修」：repaired。', 'phone check'],
          ['She~她|gets~會找人|her nails~她的指甲|done~修飾|every month~每個月', 'SVOCM', '她每個月都去做指甲。', '3:do,did', 'She gets her nails do every month.', 'do 的第三個樣子：done。', 'woman star'],
          ['We~我們|need to get~要找人|the air con~冷氣機|cleaned~洗', 'SVOC', '我們要找人洗冷氣機。', '3:to clean,cleaning', 'We need to get the air con to clean.', '冷氣機是「被人洗」：cleaned。', 'snow people'],
          ['Where~哪裏|did~（問）|you~你|get~找人|your photo~你的照片|taken~拍', 'AVSVOC', '你的照片在哪裏拍的？', '5:took,take', 'Where did you get your photo took?', 'take 的第三個樣子：taken。', 'photo question'],
          ['I~我|had~被人|my wallet~我的錢包|stolen~偷了|on the bus~在巴士上', 'SVOCA', '我的錢包在巴士上被人偷了。', '3:stole,steal', 'I was stolen my wallet on the bus.', '被人偷的是錢包，不是「我」。', 'bus money']
        ] },
        { name: '我要什麼結果', s: [
          ["I'd like~我想|this~這件|replaced,~更換|please~麻煩你", 'VOCM', '麻煩你，我想換一件新的。', '2:replace;,replacing;', "I'd like this replace, please.", '那件東西是「被人換」：replaced。', 'box arrow'],
          ['I~我|want~要|my money~我的錢|back~拿回', 'SVOM', '我要退款。', '3:return,again', 'I want back to my money.', '「取回」：want … back。', 'money arrow'],
          ['Could~可不可以|you~你|have~安排|it~它|delivered~送|to my office~去我公司', 'VSVOCA', '可以安排送到我的公司嗎？', '4:deliver,delivering', 'Could you have it deliver to my office?', '那件貨是「被人送」：delivered。', 'box building'],
          ['I~我|expect~預料|this~這件事|to be fixed~修好|by tomorrow~最遲明天', 'SVOCM', '我希望最遲明天修好。', '3:to fix,be fixed', 'I expect this to fix by tomorrow.', '這件事是「被人做」：to be fixed。', 'clock check'],
          ['Please~請|keep~令|me~我|updated~知道最新消息', 'MVOC', '有最新消息，請通知我。', '3:update,updating', 'Please keep me update.', '我是「被人通知」：updated。', 'bell phone']
        ] },
        { name: '說清楚有什麼問題', s: [
          ['The box~盒子|arrived~到|with a hole in it~穿了一個洞', 'SVM', '盒子寄到的時候穿了洞。', '1:was arrived,arrive', 'The box was arrived with a hole in it.', 'arrive 自己做，不用 was。', 'box cross'],
          ['The screen~屏幕|keeps~不停|going black~變黑', 'SVC', '屏幕經常變黑。', '2:go black,to go black', 'The screen keeps go black.', 'keep ＋ ing ＝不停這樣。', 'phone moon'],
          ['Nobody~沒有人|has replied~回覆過|to my email~我的電郵', 'SVO', '沒有人回覆過我的電郵。', '1:has not replied,have replied', 'Nobody has not replied to my email.', 'nobody 已經是「沒有人」，不用再加 not。', 'mail sad'],
          ['I~我|was charged~被人收錢|twice~兩次|for the same meal~同一餐', 'SVMM', '同一頓飯收了我兩次錢。', '1:charged,was charge', 'I charged twice for the same meal.', '「被人收錢」：was charged。', 'plate money'],
          ['This~這個|is not~不是|what I ordered~我點的東西', 'SVN', '這不是我點的。', '2:what did I order,that I ordered', 'This is not what did I order.', '裏面不用倒轉：what I ordered。', 'plate cross']
        ] }
      ]
    },
    {
      name: '為了', shape: 'SVM', plus: 1, idea: '工作 email 要說清楚為什麼：to（為了）、so that（讓……可以）、in case（以防）。先說目的，別人才知道怎樣幫你。',
      ex: 0,
      cmp: [['I am writing for ask about the job.', 'I am writing to ask about the job.', '說目的：to ＋原形，不是 for。'], ['Speak slowly so that can I follow.', 'Speak slowly so that I can follow.', 'so that 後面照平時次序：主角先行。']],
      lessons: [
        { name: '寫這封信是', s: [
          ['I~我|am writing~寫信|to follow up on my order~跟進我的訂單', 'SVM', '我寫信是想跟進我的訂單。', '2:for follow up on my order,follow up on my order', 'I am writing for follow up on my order.', '說目的：to ＋原形。', 'mail box'],
          ['Just a quick note~短短一句|to say~說聲|thank you~多謝', 'MVO', '寫短短一句，說聲多謝。', '1:say,for saying', 'Just a quick note for saying thank you.', '說目的：to say。', 'pen heart'],
          ['I~我|have attached~附上|the file~那個檔案|for you to check~給你看', 'SVOM', '附上檔案，請你看看。', '3:for you check,to you check', 'I have attached the file for you check.', 'for 人 ＋ to ＋原形。', 'mail list'],
          ['This~這封|is~是|a reminder~提醒|to pay by Friday~星期五前付款', 'SVCD', '提醒你，最遲星期五付款。', '3:pay by Friday,paying by Friday', 'This is a reminder pay by Friday.', '提醒做什麼：a reminder to ＋原形。', 'bell money'],
          ['I~我|am~是|happy~樂意|to answer any questions~答任何問題', 'SVCN', '有問題隨便問我。', '3:answer any questions,to answering any questions', 'I am happy to answering any questions.', 'happy to 後面用原形：answer。', 'smile question']
        ] },
        { name: '讓……可以', s: [
          ['Please~請|reply~回覆|by noon~最遲中午|so that we can book~讓我們可以訂', 'MVMM', '請最遲中午回覆，讓我們可以訂位。', '3:so that can we book,so that we book can', 'Please reply by noon so that can we book.', 'so that 後面主角先行：we can。', 'clock calendar'],
          ['I~我|wrote it down~寫下了|so I would not forget~以免我忘記', 'SVM', '我寫下來了，以免忘記。', '2:so I would not forgot,so would not I forget', 'I wrote it down so I would not forgot.', 'would not 後面用原形：forget。', 'pen list'],
          ['Speak~說|slowly~慢一點|so that everyone can follow~讓人人都跟得上', 'VMM', '說慢一點，讓人人都跟得上。', '1:slow,slowing', 'Speak slow so that everyone can follow.', '形容怎樣說，要有 ly：slowly。', 'speech people'],
          ['We~我們|left early~早走|in order to catch the last train~為了趕上尾班車', 'SVM', '我們早走，為了趕上尾班車。', '2:in order catch the last train,for catch the last train', 'We left early for catch the last train.', '說目的：in order to ＋原形。', 'train clock'],
          ['Save~多存|a copy~一份副本|in case you lose it~以防丟失', 'VOM', '多存一份副本，以防丟失。', '2:in case you will lose it,in the case you lose it', 'Save a copy in case you will lose it.', 'in case 後面不用 will。', 'letter pack']
        ] },
        { name: '跟進和交代', s: [
          ['I~我|just~只是|wanted to check~想問問|how it is going~進度怎樣', 'SMVN', '想問問進度怎樣。', '3:how is it going,how it going', 'I just wanted to check how is it going.', '裏面不用倒轉：how it is going。', 'graph question'],
          ['Have~有沒有|you~你|had a chance~有時間|to look at my email~看我的電郵', 'VSVN', '你有沒有時間看我的電郵？', '3:look at my email,looking at my email', 'Have you had a chance look at my email?', 'a chance to ＋原形。', 'mail glasses'],
          ['Sorry to chase,~不好意思又催你|but~不過|we~我們|need~需要|your answer~你的答覆|today~今天', 'MMSVOM', '不好意思又催你，不過我們今天需要你的答覆。', '0:Sorry to chasing;,Sorry for chase;', 'Sorry for chase, but we need your answer today.', 'sorry to ＋原形：chase。', 'clock mail'],
          ['I~我|will be~會|out of the office~不在公司|next week~下星期', 'SVAM', '我下星期不在公司。', '2:outside of office,out the office', 'I will be out the office next week.', '整塊：out of the office。', 'building plane'],
          ['Kelly~Kelly|will cover~會頂替|for me~我|while I am away~我不在的時候', 'SVOM', '我不在的時候，Kelly 會代替我。', '3:while I away,during I am away', 'Kelly will cover for me during I am away.', 'during 後面只放名詞；有主角和動詞用 while。', 'woman chair']
        ] }
      ]
    },
    {
      name: '一直到現在', shape: 'SVM', plus: 1, idea: '以前開始、現在還是：have been ＋ ing。for 後面放「多久」，since 後面放「從什麼時候開始」。介紹自己時最有用。',
      ex: 0,
      cmp: [['I work here since 2019.', 'I have worked here since 2019.', '從以前到現在，要用 have。'], ['I have lived here since ten years.', 'I have lived here for ten years.', '「多久」用 for，「從什麼時候」用 since。']],
      lessons: [
        { name: '做了多久', s: [
          ['I~我|have been learning~一直學|English~英文|for two years~兩年', 'SVOM', '我學了兩年英文。', '1:am learning,have learning', 'I am learning English for two years.', '以前到現在還在做：have been learning。', 'book clock'],
          ['She~她|has worked~做了|here~這裏|since 2019~由 2019 年', 'SVAM', '她從 2019 年做到現在。', '3:for 2019,from 2019', 'She has worked here for 2019.', '「從什麼時候開始」：since。', 'woman building'],
          ['How long~多久|have~（問）|you~你|known~認識|each other~對方', 'MVSVO', '你們認識了多久？', '3:know,knew', 'How long do you know each other?', '從以前到現在：have you known。', 'people question'],
          ['We~我們|have been~一直是|friends~朋友|since school~從讀書的時候', 'SVCM', '我們從讀書的時候起，一直是朋友。', '1:are,have being', 'We are friends since school.', '從以前到現在，要用 have been。', 'people heart'],
          ['It~（天）|has been raining~一直下雨|all week~整個星期', 'SVM', '下了整個星期雨。', '1:is raining,has been rain', 'It has been rain all week.', 'been 後面加 ing：raining。', 'rain calendar']
        ] },
        { name: '說自己', s: [
          ['I~我|am~是|originally~本來|from Hong Kong~香港人', 'SVMA', '我本來是香港人。', '2:original,origin', 'I am original from Hong Kong.', '要有 ly：originally。', 'pin man'],
          ['I~我|grew up~長大|in a small village~在一條小村', 'SVA', '我在一條小村長大。', '1:was grown up,grow up', 'I was grown up in a small village.', 'grow up 自己做，不用 was。', 'home tree'],
          ['I~我|work~做|as a nurse~護士', 'SVM', '我做護士。', '2:as nurse,like nurse', 'I work as nurse.', '職業前面要 a：as a nurse。', 'woman plus'],
          ['I~我|am~是|really into~很喜歡|cooking~做飯', 'SVCO', '我很喜歡做飯。', '3:cook,to cook', 'I am really into cook.', 'into 後面的動作加 ing。', 'bowl heart'],
          ['In my free time,~有空的時候|I~我|like~喜歡|to go hiking~遠足', 'MSVN', '有空的時候，我喜歡遠足。', '3:go to hiking,to go to hiking', 'In my free time, I like to go to hiking.', 'go ＋ ing，中間不用 to：go hiking。', 'mountain shoe']
        ] },
        { name: '經歷和目標', s: [
          ['I~我|have never lived~從沒試過住|abroad~在外國', 'SVA', '我從沒試過在外國住。', '1:never have live,have never live', 'I have never live abroad.', 'have never 後面用第三個樣子：lived。', 'plane home'],
          ['I~我|used to be~以前是|shy,~害羞|but~不過|not any more~現在不是', 'SVCMM', '我以前很害羞，現在不是了。', '4:no any more,not more any', 'I used to be shy, but no any more.', '「不再」：not any more。', 'kid mic'],
          ['What I enjoy most~我最享受|is~是|meeting new people~認識新朋友', 'SVN', '我最喜歡認識新朋友。', '2:meet new people,met new people', 'What I enjoy most is meet new people.', 'enjoy 做的事加 ing：meeting。', 'people smile'],
          ['I~我|am hoping~希望|to open my own cafe~開自己的咖啡店', 'SVN', '我希望開自己的咖啡店。', '2:open my own cafe,opening my own cafe', 'I am hoping open my own cafe.', 'hope to ＋原形。', 'cup shop'],
          ['My English~我的英文|has got~變得|much better~好得多', 'SVC', '我的英文好了很多。', '2:much good,more better', 'My English has got more better.', 'better 前面用 much，不用 more。', 'graph star']
        ] }
      ]
    },
    /* 第九程「細讀」 */
    {
      name: '有權和有責任', shape: 'SVCO', plus: 1, idea: '合約、醫院、商店說「你有權」「你要負責」，都是 be ＋形容詞＋一個小字：entitled to、responsible for、aware of。小字跟着形容詞走，三個字當一塊記。',
      ex: 0,
      cmp: [['You are entitle to a refund.', 'You are entitled to a refund.', '有權是形容詞 entitled，尾巴的 d 不可以掉。'], ['Tenants are responsible of repairs.', 'Tenants are responsible for repairs.', '負責什麼，後面的小字是 for。']],
      lessons: [
        { name: '你有權', s: [
          ['You~你|are~（是）|entitled to~有權得到|a refund~退款', 'SVCO', '你有權得到退款。', '2:entitle to,entitled for', 'You are entitle to a refund.', '有權是 entitled to，要有 d。', 'money arrow'],
          ['She~她|is~（是）|eligible for~有資格得到|a discount~折扣', 'SVCO', '她有資格得到折扣。', '2:eligible to,eligible of', 'She is eligible to a discount.', '有資格得到：eligible for。', 'woman ticket'],
          ['Is~（問）|the flat~單位|available for~可以用來|viewing~看房子', 'VSCO', '這個單位可以看嗎？', '2:available on,available of', 'Is the flat available on viewing?', '可以用來做什麼：available for。', 'home key'],
          ['Residents~住客|are~（是）|free~可以隨意|to use the pool~用泳池', 'SVCN', '住客可以隨意使用泳池。', '3:using the pool,use the pool', 'Residents are free use the pool.', '可以隨意做：free to ＋動作。', 'people wave'],
          ['The offer~優惠|is~（是）|open to~開放給|all members~所有會員', 'SVCO', '這個優惠開放給所有會員。', '2:open by,opened of', 'The offer is open by all members.', '開放給誰：open to。', 'people card']
        ] },
        { name: '你要負責', s: [
          ['Tenants~租客|are~（是）|responsible for~負責|small repairs~小維修', 'SVCO', '租客要負責小維修。', '2:responsible of,responsible to', 'Tenants are responsible of small repairs.', '負責什麼事：responsible for。', 'people door'],
          ['We~我們|are not~不是|liable for~要負法律責任|lost items~失物', 'SVCO', '我們不會為失物負責。', '2:liable of,liable on', 'We are not liable of lost items.', 'liable 是法律上要負責，後面用 for。', 'bag cross'],
          ['The sale~這宗買賣|is~（是）|subject to~要看|one condition~一個條件', 'SVCO', '這宗買賣有一個附帶條件。', '2:subject for,subject of', 'The sale is subject for one condition.', '要先符合條件：subject to。', 'home pen'],
          ['This flat~這個單位|is not~不是|suitable for~適合|large dogs~大狗', 'SVCO', '這個單位不適合大狗。', '2:suit for,suitable of', 'This flat is not suit for large dogs.', 'suit 是動詞；形容詞是 suitable。', 'dog cross'],
          ['You~你|are~（是）|bound by~受…約束|this contract~這份合約', 'SVCO', '你受這份合約約束。', '2:bind by,bound for', 'You are bind by this contract.', 'bind 變成 bound：被綁着。', 'pen card']
        ] },
        { name: '值得和清楚', s: [
          ['The view~景色|is~（是）|worth~值得|the money~那個價錢', 'SVCO', '這個景色值這個價錢。', '2:worth of,worthy', 'The view is worth of the money.', 'worth 後面直接說，不用 of。', 'window money'],
          ['I~我|am~（是）|aware of~知道|the risk~風險', 'SVCO', '我知道有風險。', '2:aware,aware for', 'I am aware the risk.', '知道有這件事：aware of。', 'man light'],
          ['We~我們|are~（是）|committed to~承諾|helping you~幫助你', 'SVCO', '我們承諾會幫助你。', '3:help you,helped you', 'We are committed to help you.', '這個 to 後面的動作要加 ing。', 'people heart'],
          ['The price~價錢|is~（是）|close to~接近|our limit~我們的上限', 'SVCO', '價錢接近我們的上限。', '2:close of,close from', 'The price is close of our limit.', '接近：close to。', 'money scale'],
          ['They~他們|are~（是）|familiar with~熟悉|the area~這一區', 'SVCO', '他們熟悉這一區。', '2:familiar of,familiar for', 'They are familiar of the area.', '人熟悉一個地方：familiar with。', 'people map']
        ] }
      ]
    },
    {
      name: '那件事是什麼', shape: 'SVCN', plus: 1, idea: '先說一個名詞：risk（風險）、fact（事實）、chance（機會）、idea（想法），再用 that 打開它，說清楚「那件事是什麼」。看見 that，就知道內容來了。',
      ex: 0,
      cmp: [['There is a risk which you will lose money.', 'There is a risk that you will lose money.', '說清楚風險「是什麼」，用 that，不用 which。'], ['The fact is he is late, it is not my fault.', 'The fact that he is late is not my fault.', '一整件事做主角：The fact that …，後面才是 is。']],
      lessons: [
        { name: '風險和機會', s: [
          ['There~（有）|is~有|a risk~風險|that you will lose money~你會蝕錢', 'SVCN', '你有可能會蝕錢。', '3:which you will lose money,that you will losing money', 'There is a risk which you will lose money.', '風險是什麼？用 that 說出來。', 'graph drop'],
          ['There~（有）|is~有|a good chance~很大機會|that prices will fall~價錢會跌', 'SVCN', '價錢很有機會下跌。', '3:that prices will falls,which prices will fall', 'There is a good chance that prices will falls.', 'will 後面用原形：fall。', 'money clock'],
          ['There~（有）|is~有|no guarantee~保證|that it will work~它行得通', 'SVCN', '沒有人保證行得通。', '2:not guarantee,no guaranteed', 'There is not guarantee that it will work.', '沒有保證：no guarantee。', 'question check'],
          ['There~（有）|is~有|no doubt~疑問|that he is right~他是對的', 'SVCN', '毫無疑問，他是對的。', '2:not doubt,no doubts of', 'There is not doubt that he is right.', '沒有疑問：no doubt。', 'man check'],
          ['There~（有）|are~有|signs~跡象|that the market is recovering~市場正在回升', 'SVCN', '有跡象顯示市場正在回升。', '3:that the market recovering,which the market is recovering', 'There are signs that the market recovering.', 'that 後面要是完整一句：is recovering。', 'graph sun']
        ] },
        { name: '事實和想法', s: [
          ['The fact~事實|that it is cheap~它便宜|does not make~不會令|it~它|safe~安全', 'SNVOC', '便宜不等於安全。', '1:which it is cheap,that is cheap it', 'The fact which it is cheap does not make it safe.', '事實是什麼？用 that 說出來。', 'money flask'],
          ['I~我|like~喜歡|the idea~想法|that anyone can invest~人人都可以投資', 'SVON', '我喜歡「人人都可以投資」這個想法。', '3:that anyone can invests,which anyone can invest', 'I like the idea that anyone can invests.', 'can 後面用原形：invest。', 'people light'],
          ['He~他|has~有|the feeling~感覺|that something is wrong~有些不對勁', 'SVON', '他感覺有些不對勁。', '3:that something wrong,which something is wrong', 'He has the feeling that something wrong.', 'that 後面要有 is。', 'man question'],
          ['We~我們|came to~得出|the conclusion~結論|that he was lying~他在說謊', 'SVON', '我們得出結論：他在說謊。', '1:came at,did to', 'We came at the conclusion that he was lying.', '得出結論：come to the conclusion。', 'people scale'],
          ['The news~消息|that the bank had failed~銀行倒閉|spread~傳開|fast~很快', 'SNVM', '銀行倒閉的消息很快傳開。', '1:which bank had failed,that the bank had fail', 'The news that the bank had fail spread fast.', 'had 後面用第三個樣子：failed。', 'news column']
        ] },
        { name: '有沒有保證', s: [
          ['We~我們|give~給|no promise~承諾|that prices will rise~價錢會升', 'SVON', '我們不保證價錢會升。', '2:not promise,no promised', 'We give not promise that prices will rise.', '不作承諾：give no promise。', 'graph cross'],
          ['Do~（問）|you~你|have~有|proof~證明|that he paid~他付了錢', 'VSVON', '你有證明他付了錢嗎？', '4:which he paid,that he pay', 'Do you have proof which he paid?', '證明什麼？用 that 說出來。', 'list question'],
          ['On the condition~條件是|that you pay today,~你今天付錢|we~我們|will hold~會保留|the price~價錢', 'MNSVO', '只要你今天付錢，我們就保留這個價錢。', '0:In the condition,At the condition', 'In the condition that you pay today, we will hold the price.', '條件是：on the condition that。', 'calendar money'],
          ['The problem~問題|is~是|that nobody reads the fine print~沒有人看小字條款', 'SVN', '問題是沒有人看小字條款。', '2:that nobody read the fine print,which nobody reads the fine print', 'The problem is that nobody read the fine print.', 'nobody 當一個人：reads。', 'lens list'],
          ['My advice~我的建議|is~是|that you wait a week~你等一個星期', 'SVN', '我的建議是等一個星期。', '0:My advices,My advise', 'My advices is that you wait a week.', 'advice 數不到，不加 s。', 'man calendar']
        ] }
      ]
    },
    {
      name: '讓誰去做', shape: 'SVON', plus: 1, idea: '叫人做、讓人做、不讓人做，分三隊：let、make、help ＋原形；allow、advise、enable ＋ to；stop、prevent ＋ from ＋ ing。先看前面那個字，就知道後面用哪個樣子。',
      ex: 0,
      cmp: [['The nurse let him to walk.', 'The nurse let him walk.', 'let 後面用原形，不用 to。'], ['Ice stops it to swell.', 'Ice stops it from swelling.', '不讓它發生：stop … from ＋ ing。']],
      lessons: [
        { name: 'let 那一隊', s: [
          ['The nurse~護士|let~讓|him~他|walk a little~走幾步', 'SVON', '護士讓他走幾步。', '3:to walk a little,walking a little', 'The nurse let him to walk a little.', 'let 後面用原形，不用 to。', 'woman shoe'],
          ['The pills~藥丸|made~令|her~她|feel sleepy~覺得想睡', 'SVON', '那些藥令她很想睡。', '3:to feel sleepy,felt sleepy', 'The pills made her to feel sleepy.', 'made 後面用原形：feel。', 'woman zzz'],
          ['This cream~這種藥膏|helps~幫助|the skin~皮膚|heal~癒合', 'SVON', '這種藥膏幫助皮膚癒合。', '3:healing,healed', 'This cream helps the skin healing.', 'help 後面用原形：heal。', 'bowl plus'],
          ['Please~請|let~讓|me~我|know~知道|if it hurts~如果痛', 'MVONM', '如果痛，請告訴我。', '3:to know,knowing', 'Please let me to know if it hurts.', '告訴我：let me know，不用 to。', 'speech bell'],
          ['Do not let~不要讓|the wound~傷口|get wet~弄濕', 'VON', '不要弄濕傷口。', '2:to get wet,getting wet', 'Do not let the wound to get wet.', 'let 後面用原形：get。', 'drop cross']
        ] },
        { name: 'allow 那一隊', s: [
          ['The doctor~醫生|allowed~准許|me~我|to go home~回家', 'SVON', '醫生准許我回家。', '3:go home,going home', 'The doctor allowed me go home.', 'allow 後面要有 to。', 'home plus'],
          ['We~我們|advise~建議|you~你|to rest for a week~休息一星期', 'SVON', '我們建議你休息一星期。', '3:rest for a week,resting for a week', 'We advise you rest for a week.', 'advise 後面要有 to。', 'bed calendar'],
          ['The new knee~新膝蓋|enabled~令到|him~他|to climb stairs~上樓梯', 'SVON', '新膝蓋令他可以上樓梯。', '3:climb stairs,climbing stairs', 'The new knee enabled him climb stairs.', 'enable 後面要有 to。', 'man arrow'],
          ['They~他們|encouraged~鼓勵|her~她|to talk about it~說出來', 'SVON', '他們鼓勵她說出來。', '3:talk about it,talking about it', 'They encouraged her talk about it.', 'encourage 後面要有 to。', 'woman speech'],
          ['The nurse~護士|reminded~提醒|him~他|to take his pills~吃藥', 'SVON', '護士提醒他吃藥。', '3:take his pills,taking his pills', 'The nurse reminded him take his pills.', 'remind 後面要有 to。', 'clock man']
        ] },
        { name: '不讓它發生', s: [
          ['Ice~冰|stops~阻止|the knee~膝蓋|from swelling~腫起來', 'SVON', '冰敷可以防止膝蓋腫起來。', '3:to swell,from swell', 'Ice stops the knee to swell.', '不讓它發生：from ＋ ing。', 'snow check'],
          ['The noise~噪音|kept~令|me~我|from sleeping~睡不着', 'SVON', '噪音令我睡不着。', '3:to sleep,from sleep', 'The noise kept me from sleep.', 'keep … from 後面加 ing。', 'sound bed'],
          ['Gloves~手套|prevent~防止|germs~細菌|from spreading~傳開', 'SVON', '手套可以防止細菌傳開。', '3:to spread,from spread', 'Gloves prevent germs to spread.', '防止：prevent … from ＋ ing。', 'people cross'],
          ['Nothing~沒有東西|will stop~會阻止|her~她|from walking again~再走路', 'SVON', '沒有什麼可以阻止她再走路。', '3:to walk again,from walk again', 'Nothing will stop her to walk again.', '阻止她做：from walking。', 'woman star'],
          ['What~什麼|makes~令|you~你|think so~這樣想', 'SVON', '你為什麼這樣想？', '3:to think so,thinking so', 'What makes you to think so?', 'make 後面用原形：think。', 'question speech']
        ] }
      ]
    },
    {
      name: '不用 if 的如果', shape: 'MSVO', plus: 1, idea: '合約和正式信很少寫 if。Should you …、In the event of …、Provided that …，全部都是「如果」。看見它們，就當 if 來讀。',
      ex: 0,
      cmp: [['Should you will need help, call us.', 'Should you need help, call us.', 'Should 已經是「如果」，後面用原形。'], ['In the event of it rains, we will stop.', 'In the event of rain, we will stop.', 'of 後面放一樣東西：rain，不是一整句。']],
      lessons: [
        { name: 'Should 開頭', s: [
          ['Should you need~如果你需要|help,~幫助|call~打電話給|us~我們', 'MMVO', '如果你需要幫助，請打電話給我們。', '0:Should you needing,Should you needed', 'Should you needed help, call us.', 'Should 開頭，後面用原形：need。', 'phone question'],
          ['Should~如果|the item~貨品|be faulty,~有毛病|we~我們|will replace~會更換|it~它', 'MMMSVO', '如果貨品有毛病，我們會更換。', '2:is faulty;,was faulty;', 'Should the item is faulty, we will replace it.', 'Should 後面用原形：be。', 'box cross'],
          ['Should~如果|you~你|change your mind,~改變主意|tell~告訴|us~我們|by Friday~最遲星期五', 'MMMVOM', '如果你改變主意，請在星期五之前告訴我們。', '2:changed your mind;,changes your mind;', 'Should you changed your mind, tell us by Friday.', '用原形：change。', 'calendar speech'],
          ['Should~如果|anyone~任何人|ask,~問起|say~說|nothing~什麼也不', 'MMMVO', '如果有人問起，什麼也不要說。', '2:asks;,asked;', 'Should anyone asks, say nothing.', '不用加 s：ask。', 'speech cross'],
          ['Were~假如|the court~法庭|to agree,~同意|you~你|would win~就會贏', 'MMMSV', '假如法庭同意，你就會贏。', '0:Was,Is', 'Was the court to agree, you would win.', '假設的事，用 Were 開頭。', 'vote trophy']
        ] },
        { name: '萬一發生', s: [
          ['In the event of fire,~如果發生火警|use~用|the stairs~樓梯', 'MVO', '如遇火警，請用樓梯。', '0:In the event of there is fire;,In the event fire;', 'In the event of there is fire, use the stairs.', 'of 後面放一樣東西：fire。', 'fire arrow'],
          ['In case of rain,~如果下雨|the trial~審訊|will go on~會繼續', 'MSV', '如果下雨，審訊仍然繼續。', '0:In case of it rains;,In case for rain;', 'In case of it rains, the trial will go on.', 'in case of 後面放一樣東西：rain。', 'rain column'],
          ['Without a ticket,~沒有票|you~你|cannot enter~不可以進去', 'MSV', '沒有票，不可以進去。', '0:Without ticket;,Without have a ticket;', 'Without have a ticket, you cannot enter.', 'without 後面放一樣東西。', 'ticket cross'],
          ['But for your help,~要不是你幫忙|we~我們|would have lost~早就輸了', 'MSV', '要不是你幫忙，我們早就輸了。', '0:But of your help;,But your help;', 'But of your help, we would have lost.', 'but for：要不是有……。', 'people heart'],
          ['Failing that,~不行的話|write~寫信|to the manager~給經理', 'MVA', '不行的話，就寫信給經理。', '0:Failed that;,Fail that;', 'Failed that, write to the manager.', '「不行的話」：failing that。', 'letter boss']
        ] },
        { name: '有條件的', s: [
          ['You~你|can stay~可以留下|provided that~只要|you~你|pay~付錢', 'SVMMM', '只要你付錢，就可以留下。', '2:provide that,providing of', 'You can stay provide that you pay.', '只要：provided that，要有 d。', 'home money'],
          ['He~他|will sign~會簽|on condition that~條件是|we~我們|finish~完成|by May~五月之前', 'SVMMMM', '他會簽，條件是我們五月之前完成。', '2:in condition that,on condition of', 'He will sign in condition that we finish by May.', '條件是：on condition that。', 'pen calendar'],
          ['You~你|may use~可以用|it~它|so long as~只要|you~你|return~歸還|it~它', 'SVOMMMM', '只要你歸還，就可以用。', '3:so long that,such long as', 'You may use it so long that you return it.', '只要：so long as。', 'box arrow'],
          ['The deal~交易|is off~取消|unless~除非|both sides~雙方|sign today~今天簽名', 'SVMMM', '除非雙方今天簽名，否則交易取消。', '2:without,except', 'The deal is off without both sides sign today.', '後面有一整句，用 unless。', 'pen cross'],
          ['Whether or not~不論會不會|you~你|win,~贏|you~你|must pay~都要付|the fee~費用', 'MMMSVO', '不論輸贏，你都要付費用。', '0:Whether not,Either or not', 'Whether not you win, you must pay the fee.', '不論是不是：whether or not。', 'scale money']
        ] }
      ]
    },
    {
      name: '名字旁邊的介紹', shape: 'SDVC', plus: 1, idea: '百科很喜歡在名字後面放一個逗號，再補一句「它是什麼」。兩個逗號之間是介紹，可以先跳過，直接看後面的動詞。',
      ex: 0,
      cmp: [['Baikal, is a lake in Russia, is very deep.', 'Baikal, a lake in Russia, is very deep.', '介紹只是一塊名詞，裏面不用 is。'], ['The town is known like Little Rome.', 'The town is known as Little Rome.', '「又叫做」是 known as。']],
      lessons: [
        { name: '逗號之間', s: [
          ['Baikal,~貝加爾湖|a lake in Russia,~俄羅斯的一個湖|is~是|very deep~很深', 'SDVC', '貝加爾湖是俄羅斯的一個湖，非常深。', '1:is a lake in Russia;,it a lake in Russia;', 'Baikal, is a lake in Russia, is very deep.', '介紹裏面不用 is。', 'wave map'],
          ['My uncle,~我舅舅|a retired pilot,~退休機師|builds~製作|kites~風箏', 'SDVO', '我舅舅是退休機師，他會做風箏。', '1:a retire pilot;,is a retired pilot;', 'My uncle, a retire pilot, builds kites.', '退休了的：retired。', 'man plane'],
          ['The owl,~貓頭鷹|a night hunter,~夜間獵手|sees~看|well~清楚|in the dark~在黑暗中', 'SDVMA', '貓頭鷹是夜間獵手，黑暗中也看得清楚。', '2:see,seeing', 'The owl, a night hunter, see well in the dark.', '主角是 the owl，一隻：sees。', 'moon tree'],
          ['Her first book,~她第一本書|a story about bees,~一個蜜蜂故事|won~贏了|a prize~一個獎', 'SDVO', '她第一本書是個蜜蜂故事，還得了獎。', '2:it won,winning', 'Her first book, a story about bees, it won a prize.', '主角已經有了，不用再加 it。', 'book trophy'],
          ['The city,~城市|once a fishing village,~以前是漁村|now has~現在有|six million people~六百萬人', 'SDVO', '那個城市以前是漁村，現在有六百萬人。', '1:one a fishing village;,was once fishing village;', 'The city, was once fishing village, now has six million people.', 'once 是「以前是」，前面不用 was。', 'building fish']
        ] },
        { name: '又叫做什麼', s: [
          ['The town~小鎮|is known as~被稱為|Little Rome~小羅馬', 'SVC', '那個小鎮又叫做小羅馬。', '1:is known like,is knowing as', 'The town is known like Little Rome.', '「又叫做」是 known as。', 'column map'],
          ['The plant,~植物|also called moon weed,~又叫月亮草|grows~生長|near rivers~在河邊', 'SDVA', '那種植物又叫月亮草，長在河邊。', '1:also calling moon weed;,also call moon weed;', 'The plant, also call moon weed, grows near rivers.', '「被叫做」：called。', 'leaf moon'],
          ['He~他|is best known for~最出名的是|his maps~他的地圖', 'SVO', '他以地圖最出名。', '1:is best known of,is most known by', 'He is best known of his maps.', '因為什麼出名：known for。', 'map star'],
          ['The word~這個字|comes from~來自|Greek~希臘文', 'SVA', '這個字來自希臘文。', '1:is come from,coming from', 'The word is come from Greek.', 'come from 前面不用 is。', 'pen globe'],
          ['The bridge~大橋|was named after~以…命名|its builder~它的建造者', 'SVO', '大橋以建造者的名字命名。', '1:was named by,named after', 'The bridge was named by its builder.', '用誰的名字：named after。', 'bridge man']
        ] },
        { name: '分成幾種', s: [
          ['There~（有）|are~有|two kinds of camel:~兩種駱駝|one~一種|has~有|two humps~兩個駝峯', 'SVCSVO', '駱駝有兩種，一種有兩個駝峯。', '2:two kind of camel:,two kinds camel:', 'There are two kind of camel: one has two humps.', '兩種：kinds 要有 s。', 'mountain sun'],
          ['One wing~一邊翅膀|is~是|red;~紅色|the other~另一邊|is~是|black~黑色', 'SVCSVC', '一邊翅膀是紅色，另一邊是黑色。', '3:another,the others', 'One wing is red; another is black.', '只有兩邊，剩下那邊是 the other。', 'paint pplane'],
          ['Some~有些|sleep~睡覺|by day;~白天|others~另一些|hunt~打獵|at noon~中午', 'SVMSVM', '有些白天睡覺，另一些中午獵食。', '3:other,the another', 'Some sleep by day; other hunt at noon.', '另一些（不止一個）：others。', 'sun moon'],
          ['The group~這一類|includes~包括|frogs, toads and newts~青蛙、蟾蜍和蠑螈', 'SVO', '這一類包括青蛙、蟾蜍和蠑螈。', '1:is include,including', 'The group is include frogs, toads and newts.', 'include 自己是動詞，不用 is。', 'leaf drop'],
          ['The book~這本書|is divided into~分成|four parts~四部分', 'SVA', '這本書分成四部分。', '1:is divided to,divides in', 'The book is divided to four parts.', '分成：divided into。', 'book list']
        ] }
      ]
    },
    {
      name: '一個 as，很多用法', shape: 'MSVO', plus: 1, idea: 'as 在長文章裏到處都是：As a child（小時候）、As the sun set（當……的時候）、As you know（正如……）、as well as（還有）。先看 as 後面跟着什麼，就分得出來。',
      ex: 0,
      cmp: [['As child, I lived by the sea.', 'As a child, I lived by the sea.', '「小時候」要有 a：as a child。'], ['He talked as if he knows me.', 'He talked as if he knew me.', '「好像」是假的，用過去的樣子：knew。']],
      lessons: [
        { name: '身分和時間', s: [
          ['As a child,~小時候|I~我|lived~住|by the sea~在海邊', 'MSVA', '小時候，我住在海邊。', '0:As child;,Like child;', 'As child, I lived by the sea.', '要有 a：as a child。', 'kid wave'],
          ['As the sun set,~太陽下山時|the birds~雀鳥|fell~變得|silent~安靜', 'MSVC', '太陽下山時，雀鳥都靜了。', '3:silently,silence', 'As the sun set, the birds fell silently.', '變成什麼樣子，用形容詞：silent。', 'sun tree'],
          ['As he grew older,~他越老|he~他|spoke~說話|less~越少', 'MSVM', '他越老，話越少。', '0:As he grow older;,As he grew more old;', 'As he grew more old, he spoke less.', 'old 變 older，不用 more。', 'man clock'],
          ['She~她|works~工作|as a guide~做導遊|in summer~夏天', 'SVMM', '她夏天做導遊。', '2:as guide,like guide', 'She works as guide in summer.', '職業前面要有 a。', 'woman flag'],
          ['Just as I sat down,~我剛坐下|the bell~鈴|rang~響了', 'MSV', '我剛坐下，鈴就響了。', '0:Just as I sit down;,Just than I sat down;', 'Just as I sit down, the bell rang.', '過去的事：sat、rang 一起變。', 'chair bell']
        ] },
        { name: '正如和好像', s: [
          ['As you know,~正如你所知|the shop~店鋪|is closing~快要關門', 'MSV', '正如你所知，店鋪快要關門了。', '0:As you known;,Like you knowing;', 'As you known, the shop is closing.', '正如你知道：as you know。', 'shop clock'],
          ['As shown above,~如上圖所示|sales~銷售額|doubled~多了一倍', 'MSV', '如上所示，銷售額多了一倍。', '0:As show above;,As showing above;', 'As show above, sales doubled.', '「被展示的」：shown。', 'graph arrow'],
          ['He~他|talked~說話|as if he knew me~好像認識我', 'SVM', '他說話的樣子，好像認識我。', '2:as if he know me,as he knew if me', 'He talked as if he know me.', '「好像」是假的：knew。', 'man speech'],
          ['It~（天）|looks~看來|as though it will snow~好像快下雪', 'SVM', '看來快要下雪了。', '2:as through it will snow,as thought it will snow', 'It looks as thought it will snow.', 'though 不是 thought：as though。', 'snow window'],
          ['Do~做|as I say,~照我說的|not~不要|as I do~照我做的', 'VMMM', '照我說的做，不要學我做的。', '1:like I saying;,as I saying;', 'Do as I saying, not as I do.', '照……的樣子：as ＋一句。', 'speech scale']
        ] },
        { name: '還有、例如、至於', s: [
          ['She~她|writes~寫|poems~詩|as well as novels~還有小說', 'SVOM', '她寫小說，也寫詩。', '3:as good as novels,as well novels', 'She writes poems as well novels.', '「還有」：as well as。', 'pen book'],
          ['I~我|love~喜愛|quiet jobs~安靜的工作|such as gardening~例如園藝', 'SVOM', '我喜歡安靜的工作，例如園藝。', '3:such like gardening,as such gardening', 'I love quiet jobs such like gardening.', '例如：such as。', 'leaf heart'],
          ['As for the ending,~至於結局|I~我|cried~哭了', 'MSV', '至於結局，我哭了。', '0:As of the ending;,As the ending for;', 'As of the ending, I cried.', '至於：as for。', 'book sad'],
          ['As soon as~一…就|I~我|finished,~看完|I~我|started~開始|again~再看', 'MMMSVM', '我一看完，就從頭再看。', '0:As soon,So soon as', 'As soon I finished, I started again.', '一……就……：as soon as。', 'book arrow'],
          ['The work~工作|is~是|as good as done~差不多完成', 'SVC', '工作差不多完成了。', '2:as good than done,so good as done', 'The work is as good than done.', '差不多等於：as good as。', 'list check']
        ] }
      ]
    },
    /* 第十程「各行各業」 */
    {
      name: '正在、需要、規定', shape: 'SVM', plus: 1, idea: '一樣東西「正在被人做」：is being ＋過去分詞。「需要人做」：need ＋ ing。「規定要這樣做」：is to be ＋過去分詞。工地的告示最愛用這三個。',
      ex: 0,
      cmp: [['The lift is repairing.', 'The lift is being repaired.', '升降機不會自己維修，是正在「被」人維修。'], ['The wall needs to paint.', 'The wall needs painting.', '牆不會自己上油漆：need 後面用 ing。']],
      lessons: [
        { name: '正在被人做', s: [
          ['The lift~升降機|is being repaired~正在維修|this morning~今天早上', 'SVM', '升降機今天早上正在維修。', '1:is repairing,is been repaired', 'The lift is repairing this morning.', '升降機不會自己維修：is being repaired。', 'building clock'],
          ['A new school~一所新學校|is being built~正在興建|behind the park~在公園後面', 'SVA', '公園後面正在興建一所新學校。', '1:is building,is being build', 'A new school is being build behind the park.', 'being 後面用過去分詞：built。', 'building tree'],
          ['Two roads~兩條路|are being widened~正在擴闊|near the station~在車站附近', 'SVA', '車站附近有兩條路正在擴闊。', '1:is being widened,are widening', 'Two roads is being widened near the station.', '兩條路用 are：are being widened。', 'car sign'],
          ['Your bags~你的行李|are being checked~正在檢查|right now~現在', 'SVM', '你的行李現在正在檢查。', '1:are being check,are checking', 'Your bags are checking right now.', '行李是給人檢查：are being checked。', 'bag check'],
          ['The old bridge~那條舊橋|was being painted~當時正在上油漆|when it rained~下雨的時候', 'SVM', '下雨的時候，那條舊橋正在上油漆。', '1:was painting,was been painted', 'The old bridge was painting when it rained.', '橋不會自己油漆：was being painted。', 'bridge rain']
        ] },
        { name: '需要人做', s: [
          ['This wall~這面牆|needs~需要|painting~上油漆|this year~今年', 'SVOM', '這面牆今年要上油漆。', '2:to paint,painted', 'This wall needs to paint this year.', '牆不會自己做：needs painting。', 'paint home'],
          ['My shoes~我的鞋|need~需要|cleaning~清潔|before the party~派對之前', 'SVOM', '派對之前，我的鞋要清潔一下。', '2:to clean,cleaned', 'My shoes need to clean before the party.', '鞋需要人清潔：need cleaning。', 'shoe star'],
          ['The brakes~剎車|need~需要|checking~檢查|every month~每個月', 'SVOM', '剎車每個月都要檢查。', '2:to check,checked', 'The brakes need to check every month.', '剎車需要人檢查：need checking。', 'car check'],
          ['Nothing~沒有東西|needs~需要|fixing~修理|today~今天', 'SVOM', '今天沒有東西要修理。', '1:need,is needing', 'Nothing need fixing today.', 'nothing 當一樣東西：needs。', 'check sun'],
          ['The report~那份報告|is~（是）|worth reading~值得看|twice~兩次', 'SVCM', '那份報告值得看兩次。', '2:worth to read,worth read', 'The report is worth to read twice.', 'worth 後面也用 ing：worth reading。', 'book star']
        ] },
        { name: '規定要這樣', s: [
          ['Hard hats~安全帽|are to be worn~規定要戴|at all times~任何時候', 'SVM', '任何時候都要戴安全帽。', '1:are to wear,are to be wear', 'Hard hats are to wear at all times.', '帽是給人戴：are to be worn。', 'helmet check'],
          ['This door~這道門|is not to be opened~不准打開|during the test~測試期間', 'SVM', '測試期間不准打開這道門。', '1:is not to open,is not be opened', 'This door is not be opened during the test.', 'not 後面不要漏了 to：is not to be opened。', 'door cross'],
          ['Visitors~訪客|are to sign~必須簽名|at the gate~在大門', 'SVA', '訪客必須在大門簽名。', '1:are sign,are to signing', 'Visitors are to signing at the gate.', 'to 後面用原形：sign。', 'pen door'],
          ['The key~鑰匙|is to be kept~規定要放|in the office~在辦公室', 'SVA', '鑰匙規定要放在辦公室。', '1:is to keep,is to be keep', 'The key is to keep in the office.', '鑰匙是給人放：is to be kept。', 'key building'],
          ['Nobody~沒有人|is to go~可以走|past this line~越過這條線', 'SVA', '任何人都不准越過這條線。', '1:are to go,is to going', 'Nobody are to go past this line.', 'nobody 當一個人：is。', 'cross shoe']
        ] }
      ]
    },
    {
      name: '看起來怎樣', shape: 'SVC', plus: 1, idea: '用眼、耳、鼻、手去感覺，後面直接放形容詞：looks calm。像一樣東西：looks like ＋名詞。像一整件事：looks as if ＋一句。不太肯定：seems to。',
      ex: 0,
      cmp: [['The sea looks calmly.', 'The sea looks calm.', '是說海的樣子，不是說它怎樣看，用形容詞。'], ['It looks as a dog.', 'It looks like a dog.', '像一樣東西：looks like ＋名詞。']],
      lessons: [
        { name: '看、聽、摸、聞', s: [
          ['The sea~大海|looks~看起來|calm~平靜|in this picture~在這幅畫裏', 'SVCA', '這幅畫裏的大海看起來很平靜。', '2:calmly,calmness', 'The sea looks calmly in this picture.', '說海的樣子，用形容詞：calm。', 'wave frame'],
          ['Her voice~她的聲音|sounds~聽起來|tired~疲倦|on the phone~在電話裏', 'SVCA', '她在電話裏的聲音聽起來很累。', '1:sound,is sound', 'Her voice sound tired on the phone.', 'her voice 是一樣東西：sounds。', 'phone sad'],
          ['This cloth~這塊布|feels~摸起來|soft and warm~又軟又暖', 'SVC', '這塊布摸起來又軟又暖。', '2:softly and warmly,soft and warmly', 'This cloth feels softly and warmly.', '說布的質感，用形容詞：soft、warm。', 'shirt heart'],
          ['The soup~那碗湯|smells~聞起來|wonderful~香極了', 'SVC', '那碗湯香極了。', '2:wonderfully,wonder', 'The soup smells wonderfully.', '說湯的氣味，用形容詞：wonderful。', 'bowl star'],
          ['Your plan~你的計劃|does not sound~聽起來不|cheap~便宜|to me~對我來說', 'SVCM', '你的計劃聽起來不便宜。', '1:is not sound,does not sounds', 'Your plan is not sound cheap to me.', 'sound 是動詞，用 does not。', 'money question']
        ] },
        { name: '好像一樣東西', s: [
          ['That cloud~那朵雲|looks like~看起來像|a sleeping dog~一隻睡着的狗', 'SVC', '那朵雲像一隻睡着的狗。', '1:looks,looks as', 'That cloud looks a sleeping dog.', '像一樣東西，不要漏了 like。', 'sun dog'],
          ['The statue~那座雕像|looks~看起來|as if it is breathing~好像在呼吸', 'SVC', '那座雕像好像在呼吸。', '2:as if it breathing,as it is breathing', 'The statue looks as if it breathing.', 'as if 後面要完整一句：it is breathing。', 'man star'],
          ['The room~房間|smells like~聞起來像|fresh bread~剛出爐的麵包', 'SVC', '房間裏有剛出爐的麵包香。', '1:smells,smells as', 'The room smells fresh bread.', '像什麼氣味：smells like。', 'home bowl'],
          ['You~你|look~看起來|as though you need a holiday~好像需要放假', 'SVC', '你看起來需要放個假。', '2:as you need a holiday,as though you needing a holiday', 'You look as though you needing a holiday.', 'as though 後面也是完整一句。', 'sad plane'],
          ['Today~今天|feels like~感覺像|the first day of spring~春天的第一天', 'SVC', '今天感覺像春天的第一天。', '1:feels,feel like', 'Today feel like the first day of spring.', 'today 當一樣東西：feels。', 'leaf sun']
        ] },
        { name: '似乎是', s: [
          ['The colours~那些顏色|seem to move~似乎在動|at night~晚上', 'SVM', '那些顏色到了晚上好像會動。', '1:seems to move,seem moving', 'The colours seem moving at night.', 'seem 後面用 to ＋原形：seem to move。', 'paint moon'],
          ['The artist~那位畫家|seems to be~似乎是|angry about something~為某件事生氣', 'SVC', '那位畫家似乎在生什麼氣。', '1:seems be,seem to be', 'The artist seems be angry about something.', 'seem 和 be 中間要有 to。', 'paint angry'],
          ['There~（有）|seems to be~似乎有|a mistake in the title~標題有錯字', 'SVC', '標題似乎有個錯處。', '1:seems be,seem to be', 'There seems be a mistake in the title.', '似乎有：there seems to be。', 'question book'],
          ['The painting~那幅畫|appears to be~看來是|a copy~複製品', 'SVC', '那幅畫看來是複製品。', '1:appears be,is appear to be', 'The painting is appear to be a copy.', 'appear 自己就是動詞，前面不用 is。', 'frame question'],
          ['Nobody~沒有人|seems to know~似乎知道|who painted it~是誰畫的', 'SVN', '似乎沒有人知道是誰畫的。', '1:seem to know,seems know', 'Nobody seem to know who painted it.', 'nobody 當一個人：seems。', 'people question']
        ] }
      ]
    },
    {
      name: '前因後果', shape: 'SVO', plus: 1, idea: '課本解釋一件事，常用「動詞＋小字」做箭嘴。向前：leads to、results in。向後：is caused by、comes from。拆開看：is made up of。要看它：depends on。',
      ex: 0,
      cmp: [['The rain resulted the flood.', 'The rain resulted in the flood.', '帶來什麼，不要漏了小字 in。'], ['The answer depends of the time.', 'The answer depends on the time.', '要看什麼：depends on。']],
      lessons: [
        { name: '箭嘴向前、向後', s: [
          ['Heat~熱力|turns~令…變|ice~冰|into water~成水', 'SVOA', '熱力令冰變成水。', '3:to water,in water', 'Heat turns ice in water.', '變成什麼：turn … into。', 'sun drop'],
          ['Smoking~吸煙|can lead to~可以導致|serious illness~嚴重的病', 'SVO', '吸煙可以導致嚴重的病。', '1:can lead,can leads to', 'Smoking can leads to serious illness.', 'can 後面用原形：lead to。', 'smoke bed'],
          ['The accident~那次意外|resulted in~帶來了|three small changes~三個小改變', 'SVO', '那次意外帶來了三個小改變。', '1:resulted,resulted from', 'The accident resulted three small changes.', '帶來什麼：resulted in。', 'car list'],
          ['His pain~他的痛|comes from~來自|sitting too long~坐得太久', 'SVO', '他的痛是因為坐得太久。', '2:sit too long,to sit too long', 'His pain comes from sit too long.', 'from 後面的動詞加 ing：sitting。', 'chair clock'],
          ['Most floods here~這裏大部分水災|are caused by~是由…引起|heavy rain~大雨', 'SVO', '這裏的水災大多由大雨引起。', '1:are cause by,caused by', 'Most floods here are cause by heavy rain.', '被引起：are caused by，要有 d。', 'rain home']
        ] },
        { name: '拆開來看', s: [
          ['Water~水|is made up of~由…組成|two gases~兩種氣體', 'SVO', '水由兩種氣體組成。', '1:is make up of,made up of', 'Water is make up of two gases.', '由什麼組成：is made up of。', 'drop flask'],
          ['The year~一年|is divided into~分成|four seasons~四個季節', 'SVO', '一年分成四個季節。', '1:is divided to,is divide into', 'The year is divide into four seasons.', '被分成：is divided into。', 'calendar leaf'],
          ['This group~這一類|includes~包括|cats, lions and tigers~貓、獅子和老虎', 'SVO', '這一類包括貓、獅子和老虎。', '1:is include,include', 'This group is include cats, lions and tigers.', 'include 自己就是動詞，前面不用 is。', 'list dog'],
          ['Every cell~每個細胞|contains~含有|a tiny map of you~一張你的小地圖', 'SVO', '每個細胞裏都有一張你的小地圖。', '1:is contain,contain', 'Every cell contain a tiny map of you.', 'every 後面當一個：contains。', 'lens map'],
          ['The skin~皮膚|is known as~被稱為|the largest organ~最大的器官', 'SVO', '皮膚被稱為最大的器官。', '1:is know as,known as', 'The skin is know as the largest organ.', '被稱為：is known as。', 'man heart']
        ] },
        { name: '要看什麼', s: [
          ['The answer~答案|depends on~要看|the temperature~溫度', 'SVO', '答案要看溫度。', '1:depends of,is depend on', 'The answer is depend on the temperature.', 'depend 自己就是動詞：depends on。', 'question sun'],
          ['The story~那個故事|is based on~是根據|real events~真實事件', 'SVO', '那個故事是根據真實事件寫的。', '1:is based in,is base on', 'The story is base on real events.', '根據什麼：is based on。', 'book globe'],
          ['This theory~這個理論|explains~解釋|why the sky is blue~天空為什麼是藍色', 'SVN', '這個理論解釋天空為什麼是藍色。', '2:why is the sky blue,why the sky blue', 'This theory explains why is the sky blue.', '不是問題，is 不用調前。', 'sun book'],
          ['Plants~植物|rely on~依靠|sunlight~陽光|for energy~取得能量', 'SVOM', '植物依靠陽光取得能量。', '1:rely in,are rely on', 'Plants are rely on sunlight for energy.', 'rely 自己就是動詞：rely on。', 'leaf sun'],
          ['The result~結果|has nothing to do with~和…無關|luck~運氣', 'SVO', '結果和運氣無關。', '1:has nothing to do,is nothing to do with', 'The result has nothing to do luck.', '和什麼無關，最後要有 with。', 'cross star']
        ] }
      ]
    },
    {
      name: '答應和否認', shape: 'SVO', plus: 1, idea: '說話的動詞，後面跟什麼有習慣。未做的事多數用 to：promise to、refuse to。做過的事多數用 ing：deny doing、admit doing。怪人、叫人，再看小字。',
      ex: 0,
      cmp: [['She promised cutting taxes.', 'She promised to cut taxes.', '答應的事還未做，用 to。'], ['He denied to take the money.', 'He denied taking the money.', '否認一件已經發生的事，用 ing。']],
      lessons: [
        { name: '未做的：to', s: [
          ['She~她|promised to cut~答應減|taxes~稅', 'SVO', '她答應減稅。', '1:promised cutting,promised cut', 'She promised cutting taxes.', '還未做的事：promise to。', 'woman money'],
          ['The mayor~市長|refused to answer~拒絕回答|the question~那個問題', 'SVO', '市長拒絕回答那個問題。', '1:refused answering,refused answer', 'The mayor refused answering the question.', '拒絕去做：refuse to。', 'man mic'],
          ['Both sides~雙方|agreed to meet~同意見面|next week~下星期', 'SVM', '雙方同意下星期見面。', '1:agreed meeting,agreed to meeting', 'Both sides agreed to meeting next week.', 'to 後面用原形：meet。', 'people calendar'],
          ['He~他|threatened to leave~威脅要離開|the party~那個政黨', 'SVO', '他威脅要退出那個政黨。', '1:threatened leaving,threatened leave', 'He threatened leaving the party.', '威脅要做，還未做：threaten to。', 'angry door'],
          ['They~他們|failed to win~未能贏得|a single seat~一個議席', 'SVO', '他們一個議席也贏不到。', '1:failed winning,failed win', 'They failed winning a single seat.', '未能做到：fail to。', 'sad chair']
        ] },
        { name: '做過的：ing', s: [
          ['He~他|denied taking~否認拿了|the money~那筆錢', 'SVO', '他否認拿了那筆錢。', '1:denied to take,denied take', 'He denied to take the money.', '否認做過的事：deny ＋ ing。', 'man money'],
          ['She~她|admitted making~承認犯了|a mistake~一個錯', 'SVO', '她承認犯了一個錯。', '1:admitted to make,admitted make', 'She admitted to make a mistake.', '承認做過的事：admit ＋ ing。', 'woman cross'],
          ['The team~那隊人|considered changing~考慮過改|its name~它的名字', 'SVO', '那隊人考慮過改名。', '1:considered to change,considered change', 'The team considered to change its name.', '考慮做不做：consider ＋ ing。', 'people pen'],
          ['You~你|cannot avoid paying~避免不了交|tax~稅', 'SVO', '你避免不了交稅。', '1:cannot avoid to pay,cannot avoid pay', 'You cannot avoid to pay tax.', '避免做一件事：avoid ＋ ing。', 'money card'],
          ['We~我們|suggest voting~建議投票|early in the morning~一大早', 'SVM', '我們建議一大早去投票。', '1:suggest to vote,suggest vote', 'We suggest to vote early in the morning.', '建議做一件事：suggest ＋ ing。', 'vote clock']
        ] },
        { name: '叫人做、怪人', s: [
          ['She~她|urged~力勸|people~大家|to vote~去投票', 'SVON', '她力勸大家去投票。', '3:voting,vote', 'She urged people voting.', '勸人去做：urge someone to。', 'woman vote'],
          ['They~他們|accused~指控|him~他|of lying~說謊', 'SVOM', '他們指控他說謊。', '3:to lie,for lying', 'They accused him to lie.', '指控人做過什麼：accuse … of ＋ ing。', 'people angry'],
          ['The poll~民調|persuaded~說服了|him~他|to try again~再試一次', 'SVON', '民調說服了他再試一次。', '3:trying again,try again', 'The poll persuaded him trying again.', '說服人去做：persuade someone to。', 'graph man'],
          ['They~他們|blamed~歸咎於|the rain~大雨|for the low turnout~投票率低', 'SVOM', '他們把投票率低歸咎於大雨。', '3:of the low turnout,to the low turnout', 'They blamed the rain of the low turnout.', '怪誰＋為了什麼：blame … for。', 'rain vote'],
          ['Reporters~記者|warned~警告|us~我們|not to trust the numbers~不要相信那些數字', 'SVON', '記者警告我們不要相信那些數字。', "3:to not trusting the numbers,don't trust the numbers", "Reporters warned us don't trust the numbers.", '叫人不要做：not to ＋動詞。', 'news graph']
        ] }
      ]
    },
    {
      name: '到那時', shape: 'MSV', plus: 1, idea: '站在將來往回看。到那時已經做好：will have ＋過去分詞。到那時正在做：will be ＋ ing。先找「到什麼時候」：by 2050、this time tomorrow、by the time。',
      ex: 0,
      cmp: [['By 2050, the ice will melt already.', 'By 2050, the ice will have melted.', '到那時「已經」做完：will have ＋過去分詞。'], ['By the time you will arrive, we will be ready.', 'By the time you arrive, we will be ready.', 'by the time 後面，不用 will。']],
      lessons: [
        { name: '到那時已經', s: [
          ['By 2050,~到 2050 年|the ice~那些冰|will have melted~將會已經融化', 'MSV', '到 2050 年，那些冰會已經融化。', '2:will have melt,will has melted', 'By 2050, the ice will have melt.', 'have 後面用過去分詞：melted。', 'sun snow'],
          ['By Friday,~到星期五|we~我們|will have planted~將會已經種了|a hundred trees~一百棵樹', 'MSVO', '到星期五，我們會已經種了一百棵樹。', '2:will have plant,will been planted', 'By Friday, we will have plant a hundred trees.', 'have 後面用過去分詞：planted。', 'tree calendar'],
          ['The rain~那場雨|will have stopped~將會已經停了|by noon~到中午', 'SVM', '到中午，雨應該已經停了。', '1:will have stop,will has stopped', 'The rain will has stopped by noon.', 'will 後面用原形：have。', 'rain clock'],
          ['By then,~到那時|half the town~半個鎮的人|will have left~將會已經離開', 'MSV', '到那時，半個鎮的人會已經離開。', '2:will have leave,will had left', 'By then, half the town will have leave.', 'leave 的過去分詞是 left。', 'people car'],
          ['She~她|will not have finished~將會還未做完|by tomorrow~到明天', 'SVM', '到明天，她還是做不完。', '1:will not have finish,will not had finished', 'She will not have finish by tomorrow.', 'have 後面用過去分詞：finished。', 'woman clock']
        ] },
        { name: '到那時正在', s: [
          ['This time tomorrow,~明天這個時候|we~我們|will be flying~會正在飛|over the sea~在海上', 'MSVA', '明天這個時候，我們正在海上飛。', '2:will flying,will be fly', 'This time tomorrow, we will flying over the sea.', '到那時正在做：will be flying。', 'plane wave'],
          ['In ten years,~十年之後|most cars~大部分車|will be running~會正在行走|on batteries~靠電池', 'MSVM', '十年之後，大部分車會用電池行走。', '2:will running,will be run', 'In ten years, most cars will be run on batteries.', 'be 後面加 ing：running。', 'car clock'],
          ['I~我|will be sleeping~會正在睡覺|when you arrive~你到的時候', 'SVM', '你到的時候，我會在睡覺。', '1:will sleeping,will be sleep', 'I will sleeping when you arrive.', '中間不要漏了 be。', 'bed door'],
          ['The farmers~農夫|will be praying~會祈求|for rain~下雨', 'SVM', '農夫會祈求下雨。', '1:will be pray,will praying', 'The farmers will be pray for rain.', 'be 後面加 ing：praying。', 'man rain'],
          ['Who~誰|will be watching~會看着|the children~孩子', 'SVO', '誰會看着孩子？', '1:will watching,will be watch', 'Who will watching the children?', '中間不要漏了 be。', 'baby question']
        ] },
        { name: '等到那時', s: [
          ['By the time you get home,~等到你回到家|dinner~晚飯|will be~會是|ready~準備好', 'MSVC', '等到你回到家，晚飯就準備好了。', '0:By the time you will get home;,By the time you getting home;', 'By the time you will get home, dinner will be ready.', 'by the time 後面，不用 will。', 'home bowl'],
          ['By the time the boat came,~等到船來了|the island~那個島|had disappeared~已經消失了', 'MSV', '等到船來了，那個島已經消失了。', '2:had disappear,has disappeared', 'By the time the boat came, the island had disappear.', 'had 後面用過去分詞：disappeared。', 'boat wave'],
          ['The trees~那些樹|will be~會是|taller than the house~比房子高|by the time I retire~等到我退休', 'SVCM', '等到我退休，那些樹會比房子還高。', '3:by the time I will retire,by the time I retiring', 'The trees will be taller than the house by the time I will retire.', 'by the time 後面，不用 will。', 'tree home'],
          ['Once it starts,~一旦開始|nobody~沒有人|can stop~可以停止|it~它', 'MSVO', '一旦開始，就沒有人可以停止它。', '0:Once it will start;,Once it starting;', 'Once it will start, nobody can stop it.', 'once 後面，也不用 will。', 'wave cross'],
          ['Until the storm ends,~直到風暴結束|the gates~水閘|will stay~會保持|open~打開', 'MSVC', '風暴結束之前，水閘會一直打開。', '0:Until the storm will end;,Until the storm ending;', 'Until the storm will end, the gates will stay open.', 'until 後面，也不用 will。', 'rain door']
        ] }
      ]
    },
    {
      name: '推測以前', shape: 'SVA', plus: 1, idea: '事情已經發生，你沒看見，只可以推測。must have：一定是。may have、might have：可能是。cannot have：不可能。should have：應該已經。後面一定是過去分詞。',
      ex: 0,
      cmp: [['The signal must come from a ship last night.', 'The signal must have come from a ship.', '推測以前的事：must have ＋過去分詞。'], ['They should land by now.', 'They should have landed by now.', '到現在應該已經做了：should have ＋過去分詞。']],
      lessons: [
        { name: '一定是、不可能', s: [
          ['The signal~那個信號|must have come~一定是來自|from a ship~一艘船', 'SVA', '那個信號一定是來自一艘船。', '1:must have came,must has come', 'The signal must have came from a ship.', 'come 的過去分詞仍是 come。', 'wifi boat'],
          ['Someone~有人|must have left~一定是留下了|the light on~亮着的燈', 'SVO', '一定是有人忘了關燈。', '1:must have leave,must had left', 'Someone must have leave the light on.', 'leave 的過去分詞是 left。', 'light question'],
          ['They~他們|cannot have known~不可能知道|about the crack~那條裂縫', 'SVM', '他們不可能知道那條裂縫。', '1:cannot have knew,cannot has known', 'They cannot have knew about the crack.', 'know 的過去分詞是 known。', 'people question'],
          ['It~（天氣）|must have been~一定是|very cold~很冷|out there~在外面', 'SVCA', '外面當時一定很冷。', '1:must have be,must has been', 'It must have be very cold out there.', 'be 的過去分詞是 been。', 'snow star'],
          ['She~她|cannot have seen~不可能看見|the sign~那個告示', 'SVO', '她不可能看見了那個告示。', '1:cannot have saw,cannot has seen', 'She cannot have saw the sign.', 'see 的過去分詞是 seen。', 'woman sign']
        ] },
        { name: '可能是', s: [
          ['A small rock~一塊小石|may have hit~可能撞到|the window~那扇窗', 'SVO', '可能有一塊小石撞到那扇窗。', '1:may have hitted,may has hit', 'A small rock may has hit the window.', 'may 後面用原形：have。', 'window star'],
          ['The crew~船員|might have lost~說不定丟失了|the map~地圖', 'SVO', '船員說不定丟失了地圖。', '1:might have lose,might had lost', 'The crew might have lose the map.', 'lose 的過去分詞是 lost。', 'people map'],
          ['Water~水|may have flowed~可能流過|here~這裏|long ago~很久以前', 'SVAM', '很久以前，這裏可能有水流過。', '1:may have flow,may has flowed', 'Water may have flow here long ago.', 'have 後面用過去分詞：flowed。', 'drop clock'],
          ['He~他|could have pressed~可能按了|the wrong button~錯的按鈕', 'SVO', '他可能按錯了按鈕。', '1:could have press,could has pressed', 'He could have press the wrong button.', 'have 後面用過去分詞：pressed。', 'man question'],
          ['You~你|may have heard~可能聽過|this story~這個故事|before~以前', 'SVOM', '這個故事你可能聽過。', '1:may have hear,may had heard', 'You may have hear this story before.', 'hear 的過去分詞是 heard。', 'ear book']
        ] },
        { name: '應該已經、本來會', s: [
          ['They~他們|should have landed~應該已經降落|by now~到現在', 'SVM', '他們現在應該已經降落了。', '1:should have land,should has landed', 'They should have land by now.', 'have 後面用過去分詞：landed。', 'plane clock'],
          ['The letter~那封信|should have arrived~應該已經到了|yesterday~昨天', 'SVM', '那封信昨天就應該到了。', '1:should have arrive,should arrived', 'The letter should arrived yesterday.', '中間不要漏了 have。', 'letter calendar'],
          ['It~（事情）|could have been~本來可以是|much worse~糟得多', 'SVC', '本來可能更糟。', '1:could have be,could has been', 'It could have be much worse.', 'be 的過去分詞是 been。', 'sad check'],
          ['Without the net,~如果沒有那張網|nineteen men~十九個人|would have died~本來會死', 'MSV', '如果沒有那張網，十九個人早已喪命。', '2:would have die,would had died', 'Without the net, nineteen men would had died.', 'would 後面用原形：have。', 'bridge man'],
          ['Nobody~沒有人|could have done~本來可以做|it~這件事|better~更好', 'SVOM', '沒有人可以做得更好。', '1:could have did,could has done', 'Nobody could have did it better.', 'do 的過去分詞是 done。', 'trophy star']
        ] }
      ]
    },
    /* 第十一程「看穿」 */
    {
      name: '夠、太、多至', shape: 'SVCM', plus: 1, idea: '夠大，可以裝下：big enough to。太熱，不能喝：too hot to，意思已經是「不能」，不用再加 not。看價錢還要看數字前面的小字：up to 是最多，from 是最少。',
      ex: 0,
      cmp: [['The bag is enough big.', 'The bag is big enough.', '「夠」跟在形容詞後面：big enough。'], ['The tea is too hot to not drink.', 'The tea is too hot to drink.', 'too…to 本身已經是「太…不能」。']],
      lessons: [
        { name: '夠…可以', s: [
          ['This bag~這個袋|is~（是）|light enough~夠輕|to carry all day~可以拿一整天', 'SVCM', '這個袋夠輕，可以拿一整天。', '2:enough light,light too', 'This bag is enough light to carry all day.', 'enough 放在形容詞後面：light enough。', 'bag check'],
          ['The box~那個盒子|is~（是）|big enough~夠大|for three cakes~放三個蛋糕', 'SVCM', '那個盒子夠大，放得下三個蛋糕。', '2:enough big,big too', 'The box is enough big for three cakes.', '先說大，再說夠：big enough。', 'gift star'],
          ['We~我們|do not have~沒有|enough time~足夠時間|to cook~煮飯', 'SVOM', '我們沒有足夠時間煮飯。', '2:time too,enough times', 'We do not have enough times to cook.', '名詞相反：enough 放前面，enough time。', 'clock bowl'],
          ['Her son~她的兒子|is~（是）|old enough~年紀夠大|to vote~可以投票', 'SVCM', '她的兒子夠年齡投票了。', '2:enough old,old too', 'Her son is enough old to vote.', '形容詞在前：old enough。', 'man vote'],
          ['The steps~那些步驟|were~（是）|clear enough~夠清楚|for a child to follow~連小孩也跟得上', 'SVCM', '那些步驟夠清楚，連小孩也跟得上。', '3:for a child follow,a child to follow', 'The steps were clear enough for a child follow.', '誰做，用 for ＋人，再用 to ＋動詞。', 'list kid']
        ] },
        { name: '太…不能', s: [
          ['The coffee~那杯咖啡|is~（是）|too hot~太熱|to drink~不能喝', 'SVCM', '那杯咖啡太熱，不能喝。', '3:to not drink,not to drink', 'The coffee is too hot to not drink.', 'too…to 已經有「不能」，不用加 not。', 'cup fire'],
          ['It~（這件事）|is~（是）|never too late~永遠不會太遲|to learn~去學', 'SVCM', '學習永遠不會太遲。', '3:learn,learning', 'It is never too late learn.', 'too late 後面用 to ＋動詞。', 'clock book'],
          ['This sofa~這張沙發|is~（是）|too wide~太闊|to go through the door~穿過那道門', 'SVCM', '這張沙發太闊，過不了門。', '2:enough wide,very wide', 'This sofa is very wide to go through the door.', '「太…不能」用 too，very 只是「很」。', 'chair door'],
          ['He~他|spoke~說話|too fast~太快|for me to understand~我聽不明白', 'SVMM', '他說得太快，我聽不明白。', '3:for me understand,me to understand', 'He spoke too fast for me understand.', '誰不明白，用 for me，再用 to。', 'man question'],
          ['This price~這個價錢|is~（是）|too good~太好|to be true~不像是真的', 'SVCM', '這個價錢好得不像真的。', '3:to true,be true', 'This price is too good to true.', 'true 是形容詞，前面要有 be。', 'money question']
        ] },
        { name: '多至、低至', s: [
          ['You~你|can save~可以省|up to half~最多一半|this week~這個星期', 'SVOM', '這個星期最多可以省一半。', '2:up half,at least half', 'You can save up half this week.', '「最多」是 up to，可能少很多。', 'money calendar'],
          ['Tickets~票價|start~由…開始|from as low as nine dollars~低至九元', 'SVM', '票價低至九元起。', '2:from as low nine dollars,from low as nine dollars', 'Tickets start from as low nine dollars.', '低至：as low as，前後都有 as。', 'ticket money'],
          ['The app~那個應用程式|costs~要|no more than a cup of tea~不過一杯茶的錢', 'SVO', '那個應用程式的價錢不過一杯茶。', '2:not more a cup of tea,no more that a cup of tea', 'The app costs no more that a cup of tea.', '不超過：no more than。', 'phone cup'],
          ['At least two hundred people~最少二百人|waited~等候|outside the shop~在店外', 'SVA', '最少二百人在店外等候。', '0:At less two hundred people,At last two hundred people', 'At last two hundred people waited outside the shop.', '最少：at least。at last 是「終於」。', 'people shop'],
          ['Delivery~送貨|takes~需要|at most three days~最多三天', 'SVM', '送貨最多需要三天。', '2:at more three days,most three days', 'Delivery takes at more three days.', '最多：at most。', 'box calendar']
        ] }
      ]
    },
    {
      name: '真的還是假的', shape: 'SVO', plus: 1, idea: '還未知道是不是真的：whether。查完，結果是這樣：turn out to be，或者 It turns out that。沒有根據：there is no evidence that。跟大家想的相反：contrary to。',
      ex: 0,
      cmp: [['Nobody knows that the story is true.', 'Nobody knows whether the story is true.', '還未知道是真是假，用 whether。'], ['The photo turned out be fake.', 'The photo turned out to be fake.', '「原來是」要整塊記：turned out to be。']],
      lessons: [
        { name: '是不是真的', s: [
          ['Nobody~沒有人|knows~知道|whether the story is true~那個故事是不是真的', 'SVO', '沒有人知道那個故事是不是真的。', '2:that the story is true,whether is the story true', 'Nobody knows whether is the story true.', 'whether 後面先說主角：the story is。', 'people question'],
          ['I~我|asked~問了|whether the photo was real~那張照片是不是真的', 'SVO', '我問了那張照片是不是真的。', '2:was the photo real,that the photo was real', 'I asked was the photo real.', '句子裏面問，用 whether，次序不倒轉。', 'photo question'],
          ['It~（這件事）|is not clear~不清楚|whether he said this~他有沒有說過這句話', 'SVO', '他有沒有說過這句話，並不清楚。', '2:that did he say this,whether did he say this', 'It is not clear whether did he say this.', 'whether 後面不用 did：he said。', 'speech question'],
          ['Check~核對|whether the date is right~日期對不對|before you share it~在你分享之前', 'VOM', '分享之前，先核對日期對不對。', '1:what the date is right,is the date right', 'Check is the date right before you share it.', '對或不對，兩個可能：whether。', 'calendar check'],
          ['Whether it is true~是真是假|does not matter~不重要|to them~對他們來說', 'SVM', '是真是假，他們並不在乎。', '0:That is it true,Whether is it true', 'Whether is it true does not matter to them.', '整件事做主角：Whether it is true。', 'people money']
        ] },
        { name: '原來是', s: [
          ['The photo~那張照片|turned out~原來|to be fake~是假的', 'SVC', '那張照片原來是假的。', '2:be fake,to fake', 'The photo turned out be fake.', 'turn out 後面用 to be。', 'photo cross'],
          ['It~（結果）|turned out~原來|that the letter was a joke~那封信是開玩笑', 'SVO', '原來那封信只是開玩笑。', '1:turned,was turned out', 'It was turned out that the letter was a joke.', '「原來」用主動：It turned out that。', 'letter smile'],
          ['The doctor on the poster~海報上的醫生|turned out~原來|to be an actor~是一個演員', 'SVC', '海報上的醫生原來是演員。', '1:turned,turned up', 'The doctor on the poster turned up to be an actor.', 'turn up 是「出現」，turn out 才是「原來」。', 'man film'],
          ['The strange news~那個奇怪的消息|turned out~原來|to be true~是真的|after all~終究', 'SVCM', '那個奇怪的消息，原來是真的。', '2:be true,being true', 'The strange news turned out being true after all.', '原來是：turned out to be。', 'news check'],
          ['It~（結果）|turns out~原來|that fish can hear~魚聽得見聲音', 'SVO', '原來魚是聽得見聲音的。', '2:fish that can hear,that can fish hear', 'It turns out that can fish hear.', 'that 後面照平常的次序：fish can hear。', 'fish ear']
        ] },
        { name: '有沒有證據', s: [
          ['There~（有）|is no evidence~沒有證據|that this tea burns fat~證明這種茶會減脂肪', 'SVO', '沒有證據證明這種茶會減脂肪。', '1:is not evidence,are no evidences', 'There is not evidence that this tea burns fat.', '沒有證據：no evidence。', 'cup cross'],
          ['Contrary to popular belief,~跟大家想的相反|bats~蝙蝠|are not~不是|blind~瞎的', 'MSVC', '跟大家想的相反，蝙蝠並不是瞎的。', '0:Contrary popular belief;,Contrary from popular belief;', 'Contrary popular belief, bats are not blind.', '相反：contrary to，不要漏了 to。', 'moon ear'],
          ['According to the museum,~根據博物館所說|the painting~那幅畫|is~是|a copy~複製品', 'MSVC', '博物館說，那幅畫是複製品。', '0:According the museum;,Accord to the museum;', 'According the museum, the painting is a copy.', '誰說的：according to ＋人或機構。', 'frame building'],
          ['We~我們|found~找到|little proof~很少證據|that he was there~證明他在場', 'SVON', '我們找不到什麼證據證明他在場。', '2:a little proof,few proof', 'We found few proof that he was there.', 'proof 不能逐個數：little proof，差不多沒有。', 'lens cross'],
          ['The whole claim~整個說法|is based~建基|on one old photo~在一張舊照片上', 'SVA', '整個說法只靠一張舊照片。', '1:bases,is basing', 'The whole claim is basing on one old photo.', '「建基於」是被動：is based on。', 'photo lens']
        ] }
      ]
    },
    {
      name: '無論怎樣', shape: 'MSV', plus: 1, idea: '無論多努力：no matter how hard。無論什麼、誰、哪裏：whatever、whoever、wherever。辯論時先讓一步：It is true that…，後面的 but 才是真正想說的話。',
      ex: 0,
      cmp: [['No matter how I try hard, it fails.', 'No matter how hard I try, it fails.', 'how 後面要緊貼「多努力」：how hard。'], ['Even it rains, the match will go ahead.', 'Even if it rains, the match will go ahead.', '「就算」要兩個字一起：even if。']],
      lessons: [
        { name: '無論多…', s: [
          ['No matter how hard I push,~無論我多用力推|the door~那道門|will not open~不會開', 'MSV', '無論我多用力推，那道門都不開。', '0:No matter how I push hard;,No matter hard I push;', 'No matter how I push hard, the door will not open.', 'how 和 hard 要黏在一起：how hard。', 'door cross'],
          ['No matter what you say,~無論你說什麼|he~他|will not listen~不會聽', 'MSV', '無論你說什麼，他都不會聽。', '0:No matter you say what;,No matter what do you say;', 'No matter what do you say, he will not listen.', 'what 後面不倒轉：what you say。', 'speech cross'],
          ['Never give~不要給|the code~密碼|to anyone~給任何人|no matter who calls~無論誰打來', 'VONM', '無論誰打來，都不要說出密碼。', '3:no matter calls who,no matter who is call', 'Never give the code to anyone no matter calls who.', '先說誰，再說做什麼：who calls。', 'phone key'],
          ['She~她|smiles~微笑|no matter how tired she is~無論她多累', 'SVM', '無論多累，她都面帶笑容。', '2:no matter how is she tired,no matter how she is tired', 'She smiles no matter how is she tired.', 'how 緊貼形容詞：how tired she is。', 'smile zzz'],
          ['No matter where you live,~無論你住在哪裏|rent~租金|is going up~正在上升', 'MSV', '無論住在哪裏，租金都在上升。', '0:No matter where do you live;,No matter you live where;', 'No matter you live where, rent is going up.', '先說哪裏：where you live。', 'home graph']
        ] },
        { name: 'ever 家族', s: [
          ['Whatever you decide,~無論你決定什麼|I~我|will help~會幫忙|you~你', 'MSVO', '無論你決定怎樣，我都會幫你。', '0:What you decide;,Whatever do you decide;', 'Whatever do you decide, I will help you.', 'whatever 後面不倒轉：you decide。', 'hand check'],
          ['However small the room is,~無論房間多小|it~它|needs~需要|a window~一扇窗', 'MSVO', '無論房間多小，都要有窗。', '0:However the room is small;,However small is the room;', 'However the room is small, it needs a window.', 'however 緊貼形容詞：however small。', 'home sun'],
          ['Whoever wins,~無論誰勝出|prices~物價|will rise~都會升', 'MSV', '無論誰勝出，物價都會升。', '0:Who wins;,Whoever win;', 'Whoever win, prices will rise.', 'whoever 當一個人：wins。', 'vote graph'],
          ['You~你|can sit~可以坐|wherever you like~你喜歡的任何地方', 'SVA', '你喜歡坐哪裏都可以。', '2:where you ever like,wherever do you like', 'You can sit wherever do you like.', 'wherever 後面不用 do。', 'chair smile'],
          ['Call~打給|me~我|whenever you need help~每當你需要幫忙', 'VOM', '需要幫忙，隨時打給我。', '2:whenever do you need help,when ever need you help', 'Call me whenever do you need help.', 'whenever 後面照平常次序：you need。', 'phone heart']
        ] },
        { name: '先讓一步', s: [
          ['It is true~沒錯|that cars are fast,~汽車很快|but they fill our streets~但是它們塞滿街道', 'MMM', '沒錯，汽車很快，但是它們塞滿了街道。', '2:so they fill our streets,because they fill our streets', 'It is true that cars are fast, because they fill our streets.', '先讓一步，再用 but 轉彎。', 'car people'],
          ['Of course it costs money,~當然，這要花錢|but doing nothing~但是什麼都不做|costs~花費|more~更多', 'MSVO', '當然要花錢，但是什麼都不做會花更多。', '1:but do nothing,but to doing nothing', 'Of course it costs money, but do nothing costs more.', '「什麼都不做」當主角：doing nothing。', 'money scale'],
          ['Even if it rains,~就算下雨|the match~比賽|will go ahead~照樣舉行', 'MSV', '就算下雨，比賽也照樣舉行。', '0:Even it rains;,Even if it will rain;', 'Even it rains, the match will go ahead.', '「就算」是 even if，兩個字都要。', 'rain ball'],
          ['He~他|may be~也許是|young,~年輕|but he knows the job~但是他懂這份工作', 'SVCM', '他也許年輕，但是他懂得做。', '1:may to be,may is', 'He may is young, but he knows the job.', 'may 後面用原形：may be。', 'man star'],
          ['I~我|still disagree,~還是不同意|although you have a point~雖然你說得有道理', 'SVM', '你說得有道理，不過我還是不同意。', '2:although but you have a point,despite you have a point', 'I still disagree, despite you have a point.', 'although 後面是完整一句，不用再加 but。', 'speech cross']
        ] }
      ]
    },
    {
      name: '這個人的一生', shape: 'MSVO', plus: 1, idea: '寫人物愛把先發生的事放最前：Having lost his job。爭先後：the first woman to fly。說到將來的事，但那個將來已經過去：would later become。後來更進一步：went on to。',
      ex: 0,
      cmp: [['Having lose his job, he opened a cafe.', 'Having lost his job, he opened a cafe.', 'having 後面用過去分詞：lost。'], ['She was the first woman flying there.', 'She was the first woman to fly there.', '第一個做這件事的：the first … to。']],
      lessons: [
        { name: '做完這件，再做那件', s: [
          ['Having lost his job,~失去工作之後|he~他|opened~開了|a tiny cafe~一家小咖啡店', 'MSVO', '失去工作之後，他開了一家小咖啡店。', '0:Having lose his job;,Have lost his job;', 'Having lose his job, he opened a tiny cafe.', 'having 後面用過去分詞：lost。', 'cup door'],
          ['Having read the letter,~讀完那封信|she~她|sat down~坐了下來', 'MSV', '讀完那封信，她坐了下來。', '0:Having reading the letter;,Had read the letter;', 'Having reading the letter, she sat down.', 'having ＋ 過去分詞：read。', 'letter chair'],
          ['Having no money,~因為沒有錢|they~他們|walked~走路|home~回家', 'MSVA', '他們沒有錢，只好走路回家。', '0:Having not money;,Have no money;', 'Having not money, they walked home.', '沒有錢：having no money。', 'money shoe'],
          ['Born in a village,~在村莊出生|she~她|dreamed~夢想|of the sea~大海', 'MSVO', '她在村莊出生，一直夢想着大海。', '0:Bearing in a village;,Was born in a village;', 'Was born in a village, she dreamed of the sea.', '放在最前時只用 Born，不用 was。', 'home wave'],
          ['Having never seen snow,~從來沒有見過雪|the children~孩子們|ran outside~跑到外面', 'MSV', '孩子們從來沒有見過雪，馬上跑到外面。', '0:Having never saw snow;,Never having see snow;', 'Having never saw snow, the children ran outside.', '見過：seen，不是 saw。', 'snow kid']
        ] },
        { name: '第一個、最後一個', s: [
          ['She~她|was~是|the first woman~第一個女人|to fly there~飛到那裏', 'SVCN', '她是第一個飛到那裏的女人。', '3:flying there,who fly there', 'She was the first woman flying there.', '第一個做的：the first … to fly。', 'woman plane'],
          ['He~他|was~是|the last person~最後一個人|to leave the office~離開辦公室', 'SVCN', '他是最後一個離開辦公室的人。', '3:left the office,leave the office', 'He was the last person leave the office.', 'the last 後面也用 to：to leave。', 'man door'],
          ['They~他們|were~是|the only team~唯一的隊伍|to finish~完成', 'SVCN', '他們是唯一完成的隊伍。', '3:finish,who finishing', 'They were the only team who finishing.', 'the only 也一樣：the only team to finish。', 'people trophy'],
          ['She~她|became~成為|the youngest player~最年輕的球員|to win the cup~奪得獎盃', 'SVCN', '她成為奪得獎盃的最年輕球員。', '2:the most young player,the younger player', 'She became the most young player to win the cup.', 'young 是短字：the youngest。', 'woman trophy'],
          ['Who~誰|was~是|the first~第一個|to arrive~到達', 'SVCN', '誰是第一個到的？', '3:arriving,arrive', 'Who was the first arrive?', 'the first 可以單獨用，後面一樣加 to。', 'question flag']
        ] },
        { name: '後來成為', s: [
          ['He~他|would later become~後來成為|mayor~市長|of the town~那個鎮的', 'SVCN', '他後來成為那個鎮的市長。', '1:would later became,would later becoming', 'He would later became mayor of the town.', 'would 後面用原形：become。', 'man building'],
          ['She~她|went on~繼續前進|to write ten books~寫了十本書', 'SVO', '她後來寫了十本書。', '2:writing ten books,write ten books', 'She went on write ten books.', '後來更進一步：went on to ＋動詞。', 'pen book'],
          ['They~他們|would never meet~以後再沒有見面|again~再', 'SVM', '他們以後再也沒有見面。', '1:would never met,will never met', 'They would never met again.', 'would never 後面用原形：meet。', 'people train'],
          ['The shy boy~那個害羞的男孩|grew up~長大|to be a famous singer~成為著名歌手', 'SVC', '那個害羞的男孩，長大後成為著名歌手。', '2:being a famous singer,be a famous singer', 'The shy boy grew up be a famous singer.', '長大後成為：grew up to be。', 'kid mic'],
          ['He~他|ended up~結果|teaching in Peru~在秘魯教書', 'SVO', '他結果去了秘魯教書。', '2:to teach in Peru,teach in Peru', 'He ended up to teach in Peru.', '結果變成：ended up ＋ ing。', 'man globe']
        ] }
      ]
    },
    {
      name: '笑話的機關', shape: 'SVO', plus: 1, idea: '忍不住：can’t help ＋ ing。nothing but 是「只有」，anything but 是「一點也不」，差一個字，意思相反。the last thing I need 不是「最後」，是「最不想要」。',
      ex: 0,
      cmp: [['I cannot help to laugh.', 'I cannot help laughing.', '忍不住：help 後面用 ing，這裏不是「幫忙」。'], ['The test was nothing but easy.', 'The test was anything but easy.', '「一點也不容易」是 anything but。']],
      lessons: [
        { name: '忍不住', s: [
          ['I~我|cannot help~忍不住|laughing at his hat~笑他的帽子', 'SVO', '我忍不住笑他的帽子。', '2:to laugh at his hat,laugh at his hat', 'I cannot help to laugh at his hat.', 'cannot help 後面用 ing。', 'hat smile'],
          ['He~他|could not stop~停不了|talking about his cat~說他的貓', 'SVO', '他不停說他的貓。', '2:to talk about his cat,talk about his cat', 'He could not stop to talk about his cat.', '停不了：could not stop ＋ ing。', 'cat speech'],
          ['Nobody~沒有人|could keep~可以保持|a straight face~一張正經的臉', 'SVO', '沒有人忍得住不笑。', '2:a straight head,a strong face', 'Nobody could keep a straight head.', '忍住不笑：keep a straight face。', 'people smile'],
          ['The whole class~全班|burst out~突然|laughing~大笑', 'SVO', '全班突然大笑起來。', '2:to laugh,laugh', 'The whole class burst out to laugh.', '突然大笑：burst out laughing。', 'people bell'],
          ['She~她|could not help~忍不住|smiling~微笑|at the mistake~看到那個錯處', 'SVOM', '看到那個錯處，她忍不住笑了。', '2:to smile,smile', 'She could not help smile at the mistake.', 'help 後面用 ing：smiling。', 'smile pen']
        ] },
        { name: '只有、一點也不', s: [
          ['He~他|drinks~喝|nothing but tea~只有茶', 'SVO', '他只喝茶，其他都不喝。', '2:anything but tea,nothing tea', 'He drinks nothing tea.', '只有：nothing but。', 'cup man'],
          ['The test~那個測驗|was~（是）|anything but easy~一點也不容易', 'SVC', '那個測驗一點也不容易。', '2:nothing but easy,anything easy', 'The test was nothing but easy.', '一點也不：anything but。', 'list sad'],
          ['It~它|was~是|nothing but a joke~只不過是個玩笑', 'SVC', '那只不過是個玩笑。', '2:anything but a joke,nothing a joke', 'It was nothing a joke.', '只不過是：nothing but。', 'smile star'],
          ['His short walk~他的「短途散步」|was~（是）|anything but short~一點也不短', 'SVC', '他的「短途散步」一點也不短。', '2:nothing but short,anything than short', 'His short walk was nothing but short.', 'anything but short：其實很長。', 'shoe mountain'],
          ['All he does~他所做的一切|is~就是|complain~抱怨', 'SVC', '他整天只會抱怨。', '2:complains,he complain', 'All he does is complains.', 'All he does is 後面用原形。', 'man angry']
        ] },
        { name: '難怪、最不想', s: [
          ['No wonder~難怪|he~他|is~（是）|so tired~這麼累', 'MSVC', '難怪他這麼累。', '0:Not wonder,No wonderful', 'No wonderful he is so tired.', '難怪：no wonder。', 'zzz clock'],
          ['The last thing I need~我最不想要的|is~就是|another cat~多一隻貓', 'SVC', '我最不想要的，就是多一隻貓。', '0:The last thing I needing,The late thing I need', 'The late thing I need is another cat.', '排到最後才想要：the last thing I need。', 'cat cross'],
          ['No wonder~難怪|the shop~那家店|is~（是）|empty~沒有人', 'MSVC', '難怪那家店沒有客人。', '0:No wonders,None wonder', 'No wonders the shop is empty.', '「難怪」是固定的：no wonder。', 'shop question'],
          ['He~他|is~是|the last person I would ask~我最不會問的人', 'SVC', '我最不會問的人就是他。', '2:the last person I would asking,last the person I would ask', 'He is last the person I would ask.', '最不會找的人：the last person I would。', 'man question'],
          ['The last thing she expected~她最意想不到的|was~是|a party~派對', 'SVC', '她最意想不到的，就是有派對。', '0:The last thing she expecting,The least she thing expected', 'The last thing she expecting was a party.', 'she expected 是完整的「她預料」。', 'gift star']
        ] }
      ]
    },
    {
      name: '先看地方，再看人', shape: 'AVS', plus: 1, idea: '說故事的人愛像鏡頭一樣：先看地方，再看動作，最後主角才出場：On the hill stood a castle。讀到地方在最前面，先等動詞，主角在後面。',
      ex: 0,
      cmp: [['On the hill a castle stood there.', 'On the hill stood an old castle.', '地方先行時，動詞可以走到主角前面。'], ['Here the bus comes!', 'Here comes the bus!', 'Here 在前面，動詞跟着走：comes。']],
      lessons: [
        { name: '鏡頭先看地方', s: [
          ['On the hill~山上|stood~矗立着|an old castle~一座古堡', 'AVS', '山上矗立着一座古堡。', '1:stand,was stood', 'On the hill was stood an old castle.', '直接說 stood，不用 was。', 'mountain building'],
          ['Under the table~桌子下面|slept~睡着|a black cat~一隻黑貓', 'AVS', '桌子下面睡着一隻黑貓。', '1:sleeped,was slept', 'Under the table sleeped a black cat.', 'sleep 的過去是 slept。', 'cat table'],
          ['In the corner~角落裏|sat~坐着|a little old man~一個矮小的老人', 'AVS', '角落裏坐着一個矮小的老人。', '1:sitted,did sit', 'In the corner sitted a little old man.', 'sit 的過去是 sat。', 'chair man'],
          ['Behind the door~門後面|were~有|three hungry bears~三隻肚餓的熊', 'AVS', '門後面有三隻肚餓的熊。', '1:was,there', 'Behind the door was three hungry bears.', '主角是三隻熊，用 were。', 'door angry'],
          ['Down the street~沿着街道|came~來了|a brass band~一隊銅管樂隊', 'AVS', '街上走來一隊銅管樂隊。', '1:did come,come', 'Down the street did come a brass band.', '不用 did，直接用 came。', 'people mic']
        ] },
        { name: 'Here 和 There', s: [
          ['Here~這裏|comes~來了|the bus~巴士', 'AVS', '巴士來了！', '1:come,is come', 'Here come the bus.', '主角是一輛巴士：comes。', 'bus star'],
          ['Once there~從前（有）|lived~住着|a king with no friends~一個沒有朋友的國王', 'AVS', '從前有一個沒有朋友的國王。', '1:lives,living', 'Once there lives a king with no friends.', '從前的事用過去式：lived。', 'crown sad'],
          ['There~那裏|goes~走了|my last coin~我最後一個硬幣', 'AVS', '我最後一個硬幣就這樣沒了。', '1:go,is go', 'There go my last coin.', '主角是一個硬幣：goes。', 'money sad'],
          ['Out~向外|jumped~跳了|a green frog~一隻綠色的青蛙', 'AVS', '一隻綠色的青蛙跳了出來。', '1:jump,was jumped', 'Out was jumped a green frog.', '青蛙自己跳，不用 was。', 'frog star'],
          ['Away~遠遠地|flew~飛走了|the little bird~那隻小鳥', 'AVS', '小鳥遠遠地飛走了。', '1:flied,fly', 'Away flied the little bird.', 'fly 的過去是 flew。', 'bird sun']
        ] },
        { name: '說故事的口吻', s: [
          ['What a strange animal~多奇怪的動物|it~牠|was~是', 'CSV', '那是多麼奇怪的動物！', '0:What strange animal,How a strange animal', 'What strange animal it was.', '感歎一樣東西：What a ＋名詞。', 'dog question'],
          ['How cold~多冷|the water~水|is~是', 'CSV', '水真冷啊！', '0:What cold,How a cold', 'What cold the water is.', '感歎樣子：How ＋形容詞。', 'wave drop'],
          ['Come in,~進來|said~說|the voice~那把聲音', 'OVS', '「進來。」那把聲音說。', '1:did say,say', 'Come in, say the voice.', '故事裏，said 常常走到說話的人前面。', 'door speech'],
          ['Who are you,~你是誰|asked~問|the old man~那個老人', 'OVS', '「你是誰？」老人問。', '0:Who you are;,Who is you;', 'Who you are, asked the old man.', '對白裏的問題照樣倒轉：Who are you。', 'man question'],
          ['How kind you are,~你真好|cried~喊道|the little girl~小女孩', 'OVS', '「你真好！」小女孩喊道。', '1:did cry,cryed', 'How kind you are, cryed the little girl.', 'cry 變 cried。這裏是「喊道」，不是哭。', 'heart kid']
        ] }
      ]
    },
    /* 第十二程「走出去」 */
    {
      name: '怎樣煮、配什麼', shape: 'SVM', plus: 1, idea: '菜是被煮、被端上來的，所以用被動：served with 是「配」，made from 是「用…做」。換一樣用 instead of，除了這樣用 apart from。想吃什麼：feel like，後面用食物或者 -ing。',
      ex: 0,
      cmp: [['The fish serves with rice.', 'The fish is served with rice.', '魚不會自己上菜：is served。'], ['I feel like eat noodles.', 'I feel like eating noodles.', 'feel like 後面的動作要加 -ing。']],
      lessons: [
        { name: '配什麼、用什麼做', s: [
          ['The fish~那條魚|is served~端上來|with rice and lemon~配飯和檸檬', 'SVM', '那條魚配飯和檸檬。', '1:serves,is serving', 'The fish serves with rice and lemon.', '菜是被端上來的：is served。', 'fish bowl'],
          ['This soup~這碗湯|is made~是…做的|from old bread~用舊麵包', 'SVM', '這碗湯是用舊麵包做的。', '2:by old bread,of from old bread', 'This soup is made by old bread.', '材料用 from；by 是「由誰做」。', 'bowl fire'],
          ['The cake~那個蛋糕|is topped~上面放|with fresh fruit~新鮮水果', 'SVM', '那個蛋糕上面放滿新鮮水果。', '1:tops,is top', 'The cake tops with fresh fruit.', '水果是被放上去的：is topped。', 'cake leaf'],
          ['All main courses~所有主菜|come~附|with a side dish~一碟配菜', 'SVM', '所有主菜都附一碟配菜。', '1:comes,are come', 'All main courses comes with a side dish.', '主菜多過一道，用 come，不加 s。', 'plate bowl'],
          ['The lamb~那塊羊肉|cooked for six hours~煮了六小時|falls~掉下來|off the bone~離開骨頭', 'SDVA', '煮了六小時的羊肉，一碰就離骨。', '1:cooking for six hours,cooks for six hours', 'The lamb cooking for six hours falls off the bone.', '羊肉是被煮的：cooked。', 'steak clock']
        ] },
        { name: '換一樣、除了', s: [
          ['I~我|would like~想要|rice~飯|instead of chips~代替薯條', 'SVOM', '我想把薯條換成飯。', '3:instead chips,instead to chips', 'I would like rice instead chips.', '兩個字一起用：instead of。', 'bowl redo'],
          ['Nothing on this page~這一頁上沒有東西|is~（是）|vegan~純素的|apart from the salad~除了沙律', 'SVCM', '這一頁除了沙律，沒有一樣是純素的。', '3:apart the salad,part from the salad', 'Nothing on this page is vegan apart the salad.', '「除了」是 apart from，不要漏了 from。', 'leaf cross'],
          ['He~他|eats~吃|everything~所有東西|other than onions~除了洋蔥', 'SVOM', '除了洋蔥，他什麼都吃。', '3:other onions,other that onions', 'He eats everything other that onions.', '「…以外」：other than。', 'man cross'],
          ['The cook~廚師|uses~用|honey~蜜糖|rather than sugar~而不是糖', 'SVOM', '廚師用蜜糖，不用糖。', '3:rather that sugar,rather from sugar', 'The cook uses honey rather that sugar.', 'rather than：要前面，不要後面。', 'bee cross'],
          ['As well as soup,~除了湯|we~我們|get~有|free bread~免費麵包', 'MSVO', '除了湯，還有免費麵包。', '0:As well soup;,As good as soup;', 'As well soup, we get free bread.', '「還有」要三個字：as well as。', 'bowl gift']
        ] },
        { name: '想吃什麼', s: [
          ['I~我|feel like~想吃|noodles~麵|tonight~今晚', 'SVOM', '我今晚想吃麵。', '1:feel to,am feel like', 'I feel to noodles tonight.', '「想吃」：feel like 加食物。', 'bowl moon'],
          ['Nobody~沒有人|feels like~想|cooking~煮飯|on a Friday~在星期五', 'SVOM', '星期五沒有人想煮飯。', '2:cook,to cook', 'Nobody feels like cook on a Friday.', 'feel like 後面的動作加 -ing。', 'fire cross'],
          ['I~我|would rather have~寧願要|the soup~湯|than the salad~而不要沙律', 'SVOM', '我寧願要湯，不要沙律。', '1:would rather to have,would rather having', 'I would rather to have the soup than the salad.', 'would rather 後面不用 to。', 'bowl heart'],
          ['She~她|likes~喜歡|her steak~她的牛排|cooked all the way through~全熟', 'SVOC', '她的牛排要全熟。', '3:cook all the way through,cooking all the way through', 'She likes her steak cook all the way through.', '牛排是被煮的：cooked。', 'steak fire'],
          ['I~我|cannot decide~決定不了|between the pie and the cake~批還是蛋糕', 'SVM', '批還是蛋糕，我決定不了。', '2:between the pie or the cake,from the pie and the cake', 'I cannot decide between the pie or the cake.', 'between A and B：兩樣之間用 and。', 'question cake']
        ] }
      ]
    },
    {
      name: '警告和一剎那', shape: 'VOM', plus: 1, idea: '路牌先叫你做，再說不做會怎樣：Slow down, or…。最強的「絕對不可以」是 Under no circumstances，後面次序要倒轉。一剎那用 The moment 或者 just as。',
      ex: 0,
      cmp: [['Under no circumstances you should drive.', 'Under no circumstances should you drive.', '「絕不」放最前，後面要倒轉：should you。'], ['The moment the light will turn green, go.', 'The moment the light turns green, go.', '說將來那一刻，用現在式：turns。']],
      lessons: [
        { name: '不然就…', s: [
          ['Slow down,~慢下來|or you~不然你|will miss~會錯過|the turn~那個路口', 'VSVO', '慢一點，不然會錯過路口。', '1:and you,so you', 'Slow down, and you will miss the turn.', '不做，就有壞結果：or。', 'arrow road'],
          ['Lock~鎖上|your car,~你的車|or else it~不然它|may disappear~可能會不見', 'VOSV', '鎖好你的車，不然可能會不見。', '2:else or it,and else it', 'Lock your car, and else it may disappear.', '「不然」：or else。', 'car key'],
          ['Keep~保持|your hands~你的手|inside the bus~在巴士裏面|at all times~任何時候', 'VOAM', '任何時候，都要把手留在巴士裏。', '3:at all time,in all times', 'Keep your hands inside the bus at all time.', '固定說法：at all times，有 s。', 'bus hand'],
          ['One wrong turn~轉錯一個彎|and you~你就|are~（是）|in another country~在另一個國家', 'SSVA', '轉錯一個彎，你就到了另一個國家。', '3:at another country,in other country', 'One wrong turn and you are in other country.', '「另一個」：another，一個字。', 'map plane'],
          ['Do not park~不要停車|here~這裏|unless you live~除非你住|in this street~在這條街', 'VAMA', '除非你住在這條街，否則不要在這裏停車。', '2:unless you do not live,if not live', 'Do not park here unless you do not live in this street.', 'unless 已經有「不」，不用再加 not。', 'car home']
        ] },
        { name: '絕對不可以', s: [
          ['Under no circumstances~無論任何情況|should you open~你都不應該打開|this door~這道門', 'MVO', '無論任何情況，都不要打開這道門。', '1:you should open,should open you', 'Under no circumstances you should open this door.', '「絕不」放最前，後面要倒轉。', 'door cross'],
          ['Driving on the left~靠左駕駛|is by no means~絕對不是|hard~困難的', 'SVC', '靠左駕駛一點也不難。', '1:is by no mean,is no by means', 'Driving on the left is by no mean hard.', '「絕對不」：by no means，有 s。', 'car arrow'],
          ['In no way~怎樣也不|was~（是）|the driver~那位司機|to blame~有錯', 'MVSC', '那位司機完全沒有錯。', '0:In no ways,On no way', 'In no ways was the driver to blame.', 'In no way 放最前，was 也要走前。', 'car check'],
          ['There~（有）|is no excuse~沒有藉口|for driving~駕駛|after drinking~喝酒之後', 'SVNM', '酒後駕駛，沒有任何藉口。', '2:for drive,to driving', 'There is no excuse for drive after drinking.', 'for 後面的動作要加 -ing。', 'beer car'],
          ['Nobody~沒有人|is allowed~准許|to stop~停車|on the bridge~在橋上', 'SVNA', '任何人都不可以在橋上停車。', '1:allows,is allow', 'Nobody allows to stop on the bridge.', '「獲准」是被動：is allowed。', 'bridge cross']
        ] },
        { name: '就在那一刻', s: [
          ['The moment the light turns green,~一轉綠燈|everyone~每個人|starts~開始|moving~移動', 'MSVO', '一轉綠燈，大家就開車。', '0:The moment the light will turn green;,In the moment the light turns green;', 'The moment the light will turn green, everyone starts moving.', 'The moment 後面用現在式。', 'light arrow'],
          ['The car~那輛車|broke down~壞了|just as we reached the border~我們剛到邊境', 'SVM', '我們剛到邊境，車就壞了。', '2:just as we reach the border,as just we reached the border', 'The car broke down just as we reach the border.', '兩件事都在以前：reached。', 'car smoke'],
          ['The rain~雨|stopped~停了|the second I found my umbrella~我一找到傘', 'SVM', '我一找到傘，雨就停了。', '2:the second I find my umbrella,second I found my umbrella', 'The rain stopped second I found my umbrella.', '「一…就」：the second，要有 the。', 'umbrella sun'],
          ['By the time help came,~救援來到的時候|we~我們|had fixed~已經修好|it~它', 'MSVO', '救援來到時，我們已經修好了。', '2:have fixed,fix', 'By the time help came, we have fixed it.', '比 came 更早做完：had fixed。', 'mpfix clock'],
          ['As far as I know,~據我所知|this road~這條路|goes~通往|to the sea~大海', 'MSVA', '據我所知，這條路通往大海。', '0:As far I know;,So far as I am know;', 'As far I know, this road goes to the sea.', '「據我所知」：As far as I know。', 'map boat']
        ] }
      ]
    },
    {
      name: '辦手續', shape: 'SVOC', plus: 1, idea: '請別人替你做：have ＋東西＋做好（have my photo taken）。做一件事是為了什麼：so as to；怕什麼發生：so as not to、for fear of。',
      ex: 0,
      cmp: [['I had my photo take.', 'I had my photo taken.', '照片是「被拍」的：taken。'], ['Come early for not miss it.', 'Come early so as not to miss it.', '「以免」要用 so as not to 加動詞。']],
      lessons: [
        { name: '請人替你做', s: [
          ['I~我|had~請人|my photo~我的照片|taken~拍好|for the visa~為了簽證', 'SVOCM', '我為了申請簽證，去拍了照片。', '3:take,taking', 'I had my photo take for the visa.', '照片是被拍的：taken。', 'photo check'],
          ['You~你|must have~必須請人|this form~這份表格|signed~簽好|by a doctor~由醫生', 'SVOCM', '這份表格必須由醫生簽名。', '3:sign,to sign', 'You must have this form sign by a doctor.', '表格是被簽的：signed。', 'pen plus'],
          ['We~我們|are having~正在請人|our papers~我們的文件|translated~翻譯好', 'SVOC', '我們正請人翻譯文件。', '3:translate,translating', 'We are having our papers translate.', '文件是被翻譯的：translated。', 'letter speech'],
          ['She~她|got~弄到|her passport~她的護照|stamped~蓋了印|at the border~在邊境', 'SVOCA', '她在邊境給護照蓋了印。', '3:stamp,stamping', 'She got her passport stamp at the border.', 'got 也可以這樣用；護照被蓋印。', 'pport stamp'],
          ['He~他|had~被人|his bag~他的袋|stolen~偷了|on the first day~在第一天', 'SVOCM', '他第一天就被人偷了袋子。', '3:stole,stealing', 'He had his bag stole on the first day.', '壞事也用這個句式：had … stolen。', 'bag sad']
        ] },
        { name: '為了、以免', s: [
          ['We~我們|came~來到|early~很早|so as to get a good place~為了有個好位置', 'SVMM', '我們早來，為了找個好位置。', '3:so to get a good place,so as get a good place', 'We came early so to get a good place.', '「為了」：so as to，三個字。', 'clock people'],
          ['He~他|spoke~說話|slowly~慢慢|so as not to be misunderstood~以免被人誤會', 'SVMM', '他說得很慢，以免被人誤會。', '3:so as to not misunderstood,so not as to be misunderstood', 'He spoke slowly so not as to be misunderstood.', 'not 放在 to 前面：so as not to。', 'speech road'],
          ['She~她|kept~保存|a copy~一份副本|for fear of losing it~因為怕遺失', 'SVOM', '她怕遺失，所以留了一份副本。', '3:for fear of lose it,in fear for losing it', 'She kept a copy for fear of lose it.', 'of 後面的動作加 -ing。', 'cards lens'],
          ['In order to work here,~要在這裏工作|you~你|need~需要|a permit~許可證', 'MSVO', '要在這裏工作，你需要許可證。', '0:In order work here;,For order to work here;', 'In order work here, you need a permit.', '「為了」：in order to，不要漏了 to。', 'card building'],
          ['Write~寫下|your name~你的名字|clearly~清楚|to avoid delays~以免延誤', 'VOMM', '清楚寫上姓名，以免延誤。', '3:to avoid to delay,for avoid delays', 'Write your name clearly for avoid delays.', '「以免」：to avoid 加名詞。', 'pen clock']
        ] },
        { name: '說到、至於', s: [
          ['As far as tax is concerned,~說到稅務|nothing~沒有東西|will change~會改變', 'MSV', '稅務方面，不會有改變。', '0:As far tax is concerned;,As far as tax concerns;', 'As far as tax concerns, nothing will change.', '「說到…」：as far as … is concerned。', 'money check'],
          ['As for the school,~至於學校|we~我們|have not chosen~還未選|one~一間', 'MSVO', '至於學校，我們還未選好。', '0:As the school;,As to for the school;', 'As the school, we have not chosen one.', '「至於」：as for。', 'cap question'],
          ['When it comes to forms,~說到填表|my sister~我姐姐|is~（是）|an expert~專家', 'MSVC', '說到填表，我姐姐是專家。', '0:When it comes forms;,When it come to forms;', 'When it comes forms, my sister is an expert.', '「說到」：when it comes to。', 'pen star'],
          ['Regarding your visa,~關於你的簽證|we~我們|need~需要|one more photo~多一張照片', 'MSVO', '關於你的簽證，我們還要多一張照片。', '0:Regard your visa;,Regarding to your visa;', 'Regarding to your visa, we need one more photo.', 'regarding 後面不用 to。', 'mail photo'],
          ['The office~辦事處|closes~關門|at noon,~在中午|that is, at twelve~即是十二點', 'SVMM', '辦事處中午關門，即是十二點。', '3:that it at twelve,this is at twelve', 'The office closes at noon, this is at twelve.', '「即是」：that is，用來再說清楚。', 'building clock']
        ] }
      ]
    },
    {
      name: '更不用說、沒有用', shape: 'SVM', plus: 1, idea: '連小事都做不到，大事更不用說：let alone。做了也沒有用：It is no use ＋ -ing、There is no point in ＋ -ing。令人遠離：keep … from ＋ -ing。',
      ex: 0,
      cmp: [['It is no use to cry.', 'It is no use crying.', '「沒有用」後面用 -ing。'], ['She can walk, let alone run.', 'She cannot walk, let alone run.', 'let alone 前面一定是「不能」。']],
      lessons: [
        { name: '更不用說', s: [
          ['The baby~寶寶|cannot sit up,~還不會坐|let alone walk~更不用說走路', 'SVM', '寶寶還不會坐，更不用說走路。', '2:let alone to walks,leave alone walk', 'The baby cannot sit up, let alone to walks.', 'let alone 後面跟回前面的形式：walk。', 'baby shoe'],
          ['I~我|have no time~沒有時間|to eat,~吃飯|let alone to cook~更不用說煮飯', 'SVNM', '我連吃飯也沒時間，更不用說煮。', '3:let alone cooked,alone let to cook', 'I have no time to eat, let alone cooked.', '前面是 to eat，後面也用 to cook。', 'clock bowl'],
          ['He~他|has never held~從沒抱過|a cat,~貓|let alone a baby~更不用說嬰兒', 'SVOM', '他連貓也沒抱過，更不用說嬰兒。', '3:let alone with baby,let a baby alone', 'He has never held a cat, let a baby alone.', '兩個字黏着：let alone。', 'cat baby'],
          ['Not even the dog~連那隻狗也不|would eat~肯吃|my soup~我的湯', 'SVO', '連狗也不肯吃我煮的湯。', '0:Even not the dog,Not the even dog', 'Even not the dog would eat my soup.', '「連…也不」：not even。', 'dog bowl'],
          ['She~她|barely slept~幾乎沒有睡|for the first three months~頭三個月', 'SVM', '頭三個月，她幾乎沒有睡過。', '1:did not barely sleep,bare slept', 'She did not barely sleep for the first three months.', 'barely 已經是「幾乎沒有」，不用再加 not。', 'zzz cross']
        ] },
        { name: '沒有用', s: [
          ['It~（這件事）|is no use~沒有用|crying over spilt milk~為打翻的牛奶哭', 'SVN', '牛奶打翻了，哭也沒有用。', '2:cry over spilt milk,to crying over spilt milk', 'It is no use cry over spilt milk.', 'no use 後面用 -ing。', 'cup sad'],
          ['There~（有）|is no point~沒有意義|in shouting at a baby~對嬰兒大叫', 'SVN', '對嬰兒大叫是沒有意義的。', '2:in shout at a baby,to shouting at a baby', 'There is no point in shout at a baby.', 'no point in 後面用 -ing。', 'baby angry'],
          ['I~我|could not help~忍不住|laughing~笑', 'SVO', '我忍不住笑了。', '2:laugh,to laugh', 'I could not help to laugh.', '「忍不住」：cannot help 加 -ing。', 'smile speech'],
          ['This book~這本書|is~（是）|well worth reading~很值得讀', 'SVC', '這本書很值得讀。', '2:well worth to read,good worth reading', 'This book is well worth to read.', '「值得」：worth 加 -ing。', 'book star'],
          ['We~我們|had trouble~有困難|finding a vet~找獸醫|on Sunday~在星期日', 'SVNM', '星期日，我們很難找到獸醫。', '2:to find a vet,find a vet', 'We had trouble find a vet on Sunday.', '「有困難」：have trouble 加 -ing。', 'dog calendar']
        ] },
        { name: '不讓他做', s: [
          ['Keep~令|the cat~那隻貓|from eating the fish~不能吃魚', 'VOM', '不要讓那隻貓吃到魚。', '2:to eating the fish,from eat the fish', 'Keep the cat from eat the fish.', '「不讓」：keep … from 加 -ing。', 'cat fish'],
          ['The gate~那道閘|stops~阻止|children~小孩|from falling down the stairs~跌下樓梯', 'SVOM', '那道閘防止小孩跌下樓梯。', '3:to falling down the stairs,from fall down the stairs', 'The gate stops children to falling down the stairs.', '「阻止」：stop … from 加 -ing。', 'baby home'],
          ['Teach~教|your dog~你的狗|not to jump on people~不要撲向人', 'VOM', '教你的狗不要撲向人。', '2:to not jumping on people,not jump on people', 'Teach your dog not jump on people.', '「不要做」：not to 加動詞。', 'dog cross'],
          ['Do not let~不要讓|a kitten~小貓|play~玩|with string~繩', 'VOVM', '不要讓小貓玩繩子。', '2:to play,playing', 'Do not let a kitten to play with string.', 'let 後面的動作不用 to。', 'cat cross'],
          ['The music~那段音樂|sent~令|the twins~那對雙胞胎|to sleep~睡着', 'SVOM', '那段音樂令雙胞胎睡着了。', '3:to sleeping,sleep', 'The music sent the twins to sleeping.', '「令人入睡」：send … to sleep。', 'baby hphone zzz']
        ] }
      ]
    },
    {
      name: '叫法和比較', shape: 'SVO', plus: 1, idea: '說一個字代表什麼：stand for、be short for。說兩樣東西：the former 是前面那個，the latter 是後面那個。What the British call…，是「英國人叫做…的東西」。',
      ex: 0,
      cmp: [['What do the British call a lift is an elevator.', 'What the British call a lift is an elevator.', '不是問句，不用 do。'], ['BBQ is short of barbecue.', 'BBQ is short for barbecue.', '「是…的縮寫」：short for。']],
      lessons: [
        { name: '代表什麼', s: [
          ['The letters UK~UK 兩個字母|stand for~代表|United Kingdom~聯合王國', 'SVO', 'UK 代表聯合王國（英國）。', '1:stand of,are stand for', 'The letters UK stand of United Kingdom.', '「代表」：stand for。', 'flag speech'],
          ['Uni~Uni 這個字|is short for~是…的縮寫|university~大學', 'SVO', 'Uni 是 university 的縮寫。', '1:is short of,shorts for', 'Uni is short of university.', '「縮寫」：short for。short of 是「不夠」。', 'cap book'],
          ['This plant~這種植物|is also known as~又叫做|mother of thousands~千之母', 'SVO', '這種植物又叫做「千之母」。', '1:is also know as,also knows as', 'This plant is also know as mother of thousands.', '被人稱為：is known as。', 'leaf question'],
          ['The word~那個字|comes~來自|from Malay,~馬來語|namely from "amok"~即是 amok', 'SVAM', '那個字來自馬來語，即是 amok。', '3:name from "amok",namely it from "amok"', 'The word comes from Malay, name from "amok".', '「即是」：namely，後面說清楚。', 'book globe'],
          ['By "chips"~說 chips 的時候|he~他|means~意思是|the thin cold ones~薄的、冷的那種', 'MSVO', '他說的 chips，是指薄而冷的那種。', '0:With "chips",From "chips"', 'With "chips" he means the thin cold ones.', '「用這個字來指」：by … mean。', 'speech bag']
        ] },
        { name: '前者、後者', s: [
          ['I~我|speak~會說|Thai and Malay,~泰語和馬來語|the latter badly~後者說得很差', 'SVOM', '我會說泰語和馬來語，後者很差。', '3:the later badly,latter the badly', 'I speak Thai and Malay, the later badly.', '「後者」：latter，兩個 t。later 是「遲些」。', 'speech speech'],
          ['Of the two words,~那兩個字之中|the former~前者|is~（是）|older~較舊', 'MSVC', '那兩個字，前者比較舊。', '1:the first of,the formerly', 'Of the two words, the formerly is older.', '「前者」：the former。', 'book clock'],
          ['Ana and Ben~Ana 和 Ben|speak~說|Greek and Irish~希臘語和愛爾蘭語|respectively~分別', 'SVOM', 'Ana 說希臘語，Ben 說愛爾蘭語。', '3:respectfully,respective', 'Ana and Ben speak Greek and Irish respectfully.', '「分別」：respectively。respectfully 是「恭敬地」。', 'people speech'],
          ['One brother~一個弟弟|lives~住|in York,~約克|the other in New York~另一個在紐約', 'SVAM', '一個弟弟住約克，另一個住紐約。', '3:other in New York,the another in New York', 'One brother lives in York, the another in New York.', '兩個之中：one … the other。', 'home home'],
          ['The two accents~那兩種口音|are nothing like~完全不像|each other~對方', 'SVO', '那兩種口音完全不同。', '1:are not like nothing,are nothing alike to', 'The two accents are nothing alike to each other.', '「一點也不像」：nothing like。', 'ear cross']
        ] },
        { name: '他們叫做…', s: [
          ['What the British call a lift~英國人叫 lift 的東西|is~是|an elevator~elevator|in America~在美國', 'SVCA', '英國人說的 lift，美國叫 elevator。', '0:What do the British call a lift,What call the British a lift', 'What do the British call a lift is an elevator in America.', '不是問句，不用 do，次序照舊。', 'building arrow'],
          ['It~它|is not so much a language~與其說是語言|as a hundred languages~不如說是一百種', 'SVM', '與其說它是一種語言，不如說是一百種。', '2:to a hundred languages,than a hundred languages', 'It is not so much a language than a hundred languages.', '「與其…不如」：not so much A as B。', 'globe speech'],
          ['The more I listen,~我聽得越多|the easier~越容易|it~它|gets~變得', 'MCSV', '聽得越多，就越容易。', '1:the more easy,easier', 'The more I listen, the more easy it gets.', 'easy 的比較是 easier。', 'ear graph'],
          ['Say~說|it~它|the way the locals do~像當地人那樣', 'VOM', '跟着當地人的說法說。', '2:the way how the locals do,way the locals do', 'Say it the way how the locals do.', 'the way 後面不用 how。', 'people mic'],
          ['English~英語|belongs~屬於|to whoever speaks it~說它的任何人', 'SVA', '誰說英語，英語就屬於誰。', '2:to whoever speak it,to who speaks', 'English belongs to whoever speak it.', 'whoever 當一個人：speaks。', 'globe heart']
        ] }
      ]
    },
    {
      name: '第一次、差一點', shape: 'SVM', plus: 1, idea: '第一次：It was the first time I had …。差一點：nearly、almost、on the verge of ＋ -ing。寫風景，愛把地方放最前，動詞跟着走前：On the hill stood a temple。',
      ex: 0,
      cmp: [['It was the first time I see snow.', 'It was the first time I had seen snow.', '那次之前沒有見過：had seen。'], ['On the hill a temple stood it.', 'On the hill stood a temple.', '地方放最前，動詞走前，主角在最後。']],
      lessons: [
        { name: '第一次、最…的一次', s: [
          ['It~那|was the first time~是第一次|I had seen snow~我見到雪', 'SVD', '那是我第一次見到雪。', '2:I see snow,I have saw snow', 'It was the first time I see snow.', '那次之前沒有：had seen。', 'snow smile'],
          ['This~這|is the best soup~是最好的湯|I have ever tasted~我嚐過的', 'SVD', '這是我喝過最好的湯。', '2:I ever have taste,I had never tasted', 'This is the best soup I ever have taste.', '「一生之中最…」：I have ever 加 -ed。', 'bowl trophy'],
          ['Never again~再也不|will I travel~我會旅行|with nine bags~帶九個袋', 'MVM', '我以後再也不帶九個袋去旅行。', '1:I will travel,will travel I', 'Never again I will travel with nine bags.', 'Never again 放最前，後面倒轉：will I。', 'bag bag'],
          ['The journey~那段旅程|was~（是）|longer~較長|than we had expected~比我們預期', 'SVCM', '那段旅程比我們預期的長。', '3:than we have expect,that we had expected', 'The journey was longer that we had expected.', '「比」是 than，不是 that。', 'road clock'],
          ['Little~一點也不|did I know~我知道|that the bridge was closed~那條橋封了', 'MVO', '我完全不知道那條橋封了。', '1:I knew,did I knew', 'Little I knew that the bridge was closed.', 'Little 放最前，要倒轉：did I know。', 'bridge question']
        ] },
        { name: '差一點', s: [
          ['I~我|nearly missed~差點錯過|the last boat~最後一班船', 'SVO', '我差點趕不上尾班船。', '1:near missed,was nearly miss', 'I near missed the last boat.', '「差點」：nearly，有 -ly。', 'boat clock'],
          ['We~我們|were on the verge of~差點就要|giving up~放棄', 'SVO', '我們差點就要放棄。', '2:give up,to give up', 'We were on the verge of give up.', 'of 後面的動作加 -ing。', 'mountain sad'],
          ['She~她|was just about to jump~正要跳下去|when the guide shouted~嚮導大叫的時候', 'SVM', '她正要跳下去，嚮導就大叫。', '1:was just about jump,just about to jump', 'She was just about jump when the guide shouted.', '「正要」：be about to 加動詞。', 'woman speech'],
          ['Without your map,~沒有你的地圖|we~我們|would have got~就會|lost~迷路', 'MSVC', '沒有你的地圖，我們早就迷路了。', '2:would got,will have got', 'Without your map, we would got lost.', '沒有真的發生：would have got。', 'map cross'],
          ['The path~那條小路|almost~幾乎|killed~殺死|us,~我們|albeit slowly~雖然是慢慢地', 'SMVOM', '那條路幾乎要了我們的命，雖然很慢。', '4:albeit slow it,all be slowly', 'The path almost killed us, albeit slow it.', '「雖然」：albeit，後面只跟一兩個字。', 'mountain heart']
        ] },
        { name: '地方放最前', s: [
          ['On the hill~山上|stood~站着|a small white temple~一座白色小廟', 'AVS', '山上有一座白色的小廟。', '1:it stood,was stood', 'On the hill it stood a small white temple.', '地方放最前，動詞緊跟，不加 it。', 'mountain building'],
          ['Beyond the trees~樹林後面|lay~躺着|the sea~大海', 'AVS', '樹林後面，就是大海。', '1:laid it,was lay', 'Beyond the trees laid it the sea.', '「位於」：lie 的過去式是 lay。', 'tree boat'],
          ['Up~向上|went~飛|a thousand lanterns~一千盞燈籠', 'MVS', '一千盞燈籠升上了天空。', '1:did go,it went', 'Up it went a thousand lanterns.', '方向字放最前，後面直接是動詞。', 'fire moon'],
          ['Not far from the road~離馬路不遠|was~有|an old well~一口舊井', 'AVS', '離馬路不遠，有一口舊井。', '1:there,had', 'Not far from the road had an old well.', '「有」在這裏用 was，不是 had。', 'road drop'],
          ['Here~這裏|ends~結束|the map,~地圖|and here begins the walk~步行由這裏開始', 'MVSM', '地圖到此為止，步行由此開始。', '1:end,is ending', 'Here end the map, and here begins the walk.', '主角是 the map，一張：ends。', 'map shoe']
        ] }
      ]
    },
    /* 第十三程「大家都在說」 */
    {
      name: '贏多少、排第幾', shape: 'SVOM', plus: 1, idea: '說輸贏有三招。差多少用 by：by two goals。遠遠最好用 by far：by far the best。排第幾，把次序放在「最」前面：the second-longest。',
      ex: 0,
      cmp: [['We won them by two goals.', 'We beat them by two goals.', 'win 後面是比賽或者獎，beat 後面是對手。'], ['It is the two-longest bridge.', 'It is the second-longest bridge.', '第幾，用 second、third，不用 two、three。']],
      lessons: [
        { name: '差多少', s: [
          ['We~我們|beat~贏了|them~他們|by two goals~兩球', 'SVOM', '我們贏了他們兩球。', '1:won,beated', 'We won them by two goals.', '贏對手用 beat；win 後面是比賽。', 'ball trophy'],
          ['She~她|missed~錯過|the train~火車|by ten seconds~差十秒', 'SVOM', '她只差十秒，就趕上火車了。', '3:for ten seconds,in ten seconds', 'She missed the train for ten seconds.', '差多少，一律用 by。', 'train clock'],
          ['The bus fare~巴士車費|went up~加了|by a dollar~一元', 'SVM', '巴士車費加了一元。', '2:with a dollar,for a dollar', 'The bus fare went up with a dollar.', '加了多少，也是用 by。', 'bus money'],
          ['The vote~那次投票|was lost~輸了|by a single hand~只差一隻手', 'SVM', '那次投票，只差一票就贏。', '1:was lose,lost was', 'The vote was lose by a single hand.', '投票是被輸掉的：was lost。', 'vote hand'],
          ['He~他|won~贏了|the race~比賽|three years in a row~連續三年', 'SVOM', '他連續三年贏得比賽。', '3:three years in row,three year in a row', 'He won the race three years in row.', '「連續」：in a row，不要漏了 a。', 'trophy calendar']
        ] },
        { name: '最好、第幾', s: [
          ['This~這個|is~是|by far the best seat~遠遠最好的座位|in the stadium~在球場裏', 'SVCA', '這是全場最好的座位，沒有別的比得上。', '2:far by the best seat,by far best seat', 'This is far by the best seat in the stadium.', '「遠遠最…」：by far the …est。', 'chair star'],
          ['It~它|is~是|the second-longest bridge~第二長的橋|in the country~在全國', 'SVCA', '它是全國第二長的橋。', '2:the two-longest bridge,the second-long bridge', 'It is the two-longest bridge in the country.', '次序＋最：second-longest。', 'bridge map'],
          ['She~她|was~是|the last but one~倒數第二個|to finish~跑完', 'SVCN', '她倒數第二個跑完。', '2:the one but last,the last but first', 'She was the one but last to finish.', '由尾數起第二：the last but one。', 'woman clock'],
          ['No one~沒有人|trains~練習|harder than Mina~比 Mina 更努力', 'SVM', '沒有人練得比 Mina 更努力。', '2:more hard than Mina,hardest than Mina', 'No one trains more hard than Mina.', '短字加 -er：harder。', 'woman star'],
          ['Of the two teams,~兩隊之中|theirs~他們那隊|is~是|the younger~較年輕的', 'MSVC', '兩隊之中，他們較年輕。', '3:the youngest,the more young', 'Of the two teams, theirs is the youngest.', '只有兩個比：-er；三個或以上才用 -est。', 'people versus']
        ] },
        { name: '誰知道結果…', s: [
          ['He~他|ran~跑|the whole way~全程|only to find the gate shut~誰知門關了', 'SVOM', '他一路跑來，誰知門已經關了。', '3:only find the gate shut,only to finding the gate shut', 'He ran the whole way only find the gate shut.', '「誰知」：only to 加動詞。', 'man door'],
          ['We~我們|ended up~結果|sharing~合坐|one taxi~一輛的士', 'SVVO', '結果我們合坐一輛的士。', '2:to share,share', 'We ended up to share one taxi.', 'ended up 後面的動作加 -ing。', 'car people'],
          ['The match~那場比賽|turned out~結果|to be a draw~是打成平手', 'SVC', '比賽最後打成平手。', '2:be a draw,to being a draw', 'The match turned out be a draw.', '「結果是」：turned out to be。', 'ball scale'],
          ['They~他們|were leading~一直領先|until the last minute~直到最後一分鐘', 'SVM', '他們一直領先，直到最後一分鐘。', '1:were lead,was leading', 'They were lead until the last minute.', '那時一直在領先：were leading。', 'graph clock'],
          ['Neither side~兩隊都不|managed~能夠|to score~入球', 'SVN', '兩隊都沒有入球。', '2:scoring,score', 'Neither side managed scoring.', 'managed 後面用 to。', 'ball cross']
        ] }
      ]
    },
    {
      name: '罪名和判刑', shape: 'SVOM', plus: 1, idea: '說罪名，每個動詞有自己的小字：suspect … of、charged with、guilty of、rob … of。人多數是被捉、被控、被判，所以常用被動。判多久，用 sentenced to。',
      ex: 0,
      cmp: [['He charged with theft.', 'He was charged with theft.', '他是被控的：was charged。'], ['A thief stole the man of his savings.', 'A thief robbed the man of his savings.', 'rob 後面是人，steal 後面是東西。']],
      lessons: [
        { name: '犯了什麼', s: [
          ['The neighbours~鄰居|suspect~懷疑|him~他|of lying~說謊', 'SVOM', '鄰居懷疑他說謊。', '3:to lying,for lie', 'The neighbours suspect him to lying.', '懷疑某人做了什麼：suspect … of。', 'people question'],
          ['She~她|was charged~被控|with theft~盜竊', 'SVM', '她被控盜竊。', '2:of theft,for theft', 'She was charged of theft.', '正式控罪：charged with。', 'cuffs bag'],
          ['He~他|was found guilty~被判有罪|of fraud~詐騙', 'SVM', '他被判詐騙罪成立。', '2:for fraud,with fraud', 'He was found guilty for fraud.', '罪名跟在 of 後面：guilty of。', 'scale cross'],
          ['A thief~一個賊|robbed~搶了|the old man~那位老人|of his savings~他的積蓄', 'SVOM', '賊人搶走了老人的積蓄。', '1:stole,stealed', 'A thief stole the old man of his savings.', 'rob 後面是人；steal 後面是東西。', 'money sad'],
          ['The judge~法官|let~放過|him~他|off with a warning~只警告一次', 'SVOM', '法官只警告他，就放他走。', '3:off of a warning,away with warn', 'The judge let him off of a warning.', '輕輕放過：let … off with。', 'scale hand']
        ] },
        { name: '判刑還是清白', s: [
          ['He~他|was sentenced~被判刑|to two years~兩年|in prison~坐牢', 'SVMA', '他被判監兩年。', '2:for two years,with two years', 'He was sentenced for two years in prison.', '判多久用 to。', 'cuffs calendar'],
          ['The court~法庭|cleared~洗脫|her~她|of all charges~所有控罪', 'SVOM', '法庭宣判她所有控罪不成立。', '3:from all charges,of all charge', 'The court cleared her from all charges.', '還人清白：clear … of。', 'scale check'],
          ['Nobody~沒有人|has ever been caught~曾經被捉到|for it~為了這件事', 'SVM', '從來沒有人因此被捉到。', '1:has ever caught,have ever been caught', 'Nobody has ever caught for it.', '賊是被捉的：been caught。', 'man question'],
          ['He~他|got away with~做了卻沒事|it~這件事|for years~很多年', 'SVOM', '他犯了事，很多年都沒人發現。', '1:got away from,got off of', 'He got away from it for years.', '做壞事沒被罰：get away with。', 'man clock'],
          ['In the end,~到最後|crime~犯罪|does not pay~沒有好下場', 'MSV', '犯罪到最後都沒有好下場。', '2:do not pay,not pays', 'In the end, crime do not pay.', 'crime 是一樣東西：does not。', 'cuffs money']
        ] },
        { name: '警察問話', s: [
          ["What~什麼|were you doing~你當時在做|at nine o'clock~九點", 'OVM', '九點的時候，你在做什麼？', '1:you were doing,did you doing', "What you were doing at nine o'clock?", '問句要倒轉：were you。', 'clock question'],
          ['I~我|saw~看見|someone~有人|climbing out of the window~正在爬出窗口', 'SVOC', '我看見有人正在爬出窗口。', '3:to climb out of the window,climbed out of the window', 'I saw someone to climb out of the window.', '看見別人正在做：用 -ing。', 'lens window'],
          ['He~他|is believed~相信|to have left~已經離開|the country~這個國家', 'SVNO', '相信他已經離開了這個國家。', '2:to has left,to leaving', 'He is believed to has left the country.', '之前已經做完：to have left。', 'plane question'],
          ['The man~那個男人|seen near the bank~在銀行附近被看見|wore~戴着|a red cap~一頂紅帽', 'SDVO', '在銀行附近被看見的男人，戴着紅帽。', '1:saw near the bank,seeing near the bank', 'The man saw near the bank wore a red cap.', '他是被人看見的：seen。', 'man cap'],
          ['Anyone~任何人|with information~有消息的|can call~可以打|this number~這個號碼', 'SDVO', '有消息的人，可以打這個號碼。', '1:with informations,who information', 'Anyone with informations can call this number.', 'information 數不到，不加 s。', 'phone speech']
        ] }
      ]
    },
    {
      name: '要求和口號', shape: 'SVO', plus: 1, idea: '要求、建議別人做事：demand、insist、recommend that，後面的動詞用原形，不加 s。不准做用 ban … from，有權做用 entitle … to。',
      ex: 0,
      cmp: [['We demand that he resigns.', 'We demand that he resign.', '要求的事用原形：resign，不加 s。'], ['They banned her to vote.', 'They banned her from voting.', '禁止：from 加 -ing。']],
      lessons: [
        { name: '要求什麼', s: [
          ['We~我們|demand~要求|that the library stay open~圖書館繼續開放', 'SVO', '我們要求圖書館繼續開放。', '2:that the library stays open,that the library staying open', 'We demand that the library stays open.', '要求的事用原形：stay，不加 s。', 'book banner'],
          ['She~她|insisted~堅持|that he be told the truth~要告訴他真相', 'SVO', '她堅持要告訴他真相。', '2:that he is told the truth,that he being told the truth', 'She insisted that he is told the truth.', 'be 也是原形：that he be told。', 'speech heart'],
          ['The doctor~醫生|recommends~建議|that he rest~他休息|for a week~一個星期', 'SVOM', '醫生建議他休息一個星期。', '2:that he rests,that he resting', 'The doctor recommends that he rests for a week.', '建議做的事也用原形：rest。', 'plus bed'],
          ['I~我|propose~提議|that we meet again on Friday~我們星期五再見面', 'SVO', '我提議我們星期五再見面。', '2:that we to meet again on Friday,that we meeting again on Friday', 'I propose that we to meet again on Friday.', 'that 後面不用 to。', 'calendar people'],
          ['It~這件事|is~是|vital~極重要的|that every vote be counted~每一票都要數', 'SVCN', '每一票都要點算，這極重要。', '3:that every vote to be counted,that every vote is count', 'It is vital that every vote to be counted.', 'vital 後面一樣用原形：be counted。', 'vote check']
        ] },
        { name: '喊口號', s: [
          ['Enough~夠了|is~是|enough~夠了', 'SVC', '夠了就是夠了！', '0:Enoughs,The enough', 'Enoughs is enough.', '抗議常用：我們已經忍夠了。', 'banner hand'],
          ['Things~事情|cannot go on~不能繼續|like this~這樣', 'SVM', '不能再這樣下去了。', '1:cannot going on,can go not on', 'Things cannot going on like this.', 'cannot 後面用原形。', 'arrow cross'],
          ['The sooner~越早|we~我們|act,~行動|the better~越好', 'MSVC', '越早行動越好。', '0:The soonest,More soon', 'The soonest we act, the better.', '越…越…：The sooner … the better。', 'clock arrow'],
          ['We~我們|will not be silenced~不會被噤聲|again~再', 'SVM', '我們不會再被人噤聲。', '1:will not silence,will not be silence', 'We will not silence again.', '是「被」噤聲：be silenced。', 'mega people'],
          ['One voice~一把聲音|is~是|easy~容易|to ignore~不理會', 'SVCM', '一把聲音，很容易被忽略。', '3:to be ignore,to ignoring', 'One voice is easy to be ignore.', 'easy 後面直接用 to ignore。', 'ear cross']
        ] },
        { name: '不准做、有權做', s: [
          ['They~他們|were banned~被禁止|from voting~投票', 'SVM', '他們被禁止投票。', '2:to vote,from vote', 'They were banned to vote.', '禁止：from 加 -ing。', 'vote cross'],
          ['The law~法律|entitles~令人有權|you~你|to a free lawyer~得到免費律師', 'SVOM', '法律給你權利，免費得到律師。', '3:for a free lawyer,of a free lawyer', 'The law entitles you for a free lawyer.', '有權得到：entitle … to。', 'scale man'],
          ['Nobody~沒有人|should have to choose~應該要選擇|between food and heat~食物還是暖氣', 'SVM', '沒有人應該要在食物和暖氣之間選擇。', '1:should has to choose,should have choose', 'Nobody should has to choose between food and heat.', 'should 後面用原形：have to。', 'bowl fire'],
          ['We~我們|are standing up~正站出來|for those who cannot~為那些不能的人', 'SVM', '我們為站不出來的人站出來。', '2:for them who cannot,for those which cannot', 'We are standing up for them who cannot.', '「那些人」：those who。', 'people banner'],
          ['Not one of them~她們沒有一個|went~去|to work~上班|that day~那天', 'SVAM', '那天，她們沒有一個上班。', '1:go,gone', 'Not one of them go to work that day.', '說以前的一天：went。', 'woman cross']
        ] }
      ]
    },
    {
      name: '公文的長小字', shape: 'MSV', plus: 1, idea: '協議和公文愛用三個字的「長小字」：in response to（回應）、in accordance with（按照）、on behalf of（代表）。把三個字當一個字看，後面跟着名詞。',
      ex: 0,
      cmp: [['In according to the rules, we stopped.', 'In accordance with the rules, we stopped.', '「按照」：in accordance with，三個字一起記。'], ['On behalf the team, thank you.', 'On behalf of the team, thank you.', '最後那個 of 不可以漏。']],
      lessons: [
        { name: '代表、按照', s: [
          ['I~我|am writing~正寫信|in response to your letter~回覆你的信', 'SVM', '我寫這封信回覆你。', '2:in response of your letter,for response to your letter', 'I am writing in response of your letter.', '「回應」：in response to。', 'letter arrow'],
          ['On behalf of the team,~代表全隊|I~我|thank~多謝|you~你', 'MSVO', '我代表全隊多謝你。', '0:On behalf the team;,In behalf for the team;', 'On behalf the team, I thank you.', '「代表」：on behalf of。', 'people heart'],
          ['In accordance with the rules,~按照規則|the game~比賽|was stopped~停止了', 'MSV', '按照規則，比賽停止了。', '0:In accordance to the rules;,In according with the rules;', 'In accordance to the rules, the game was stopped.', '「按照」：in accordance with。', 'list hand'],
          ['In the event of snow,~萬一下雪|we~我們|will meet~會開會|online~在網上', 'MSVA', '萬一下雪，我們改在網上開會。', '0:In event of snow;,At the event of snow;', 'In event of snow, we will meet online.', '「萬一」：in the event of。', 'snow cam'],
          ['He~他|signed~簽了|it~它|in the presence of two witnesses~在兩名證人面前', 'SVOM', '他當着兩名證人的面簽了名。', '3:in presence two witnesses,at the presence of two witnesses', 'He signed it in presence two witnesses.', '「當着…的面」：in the presence of。', 'pen people']
        ] },
        { name: '結果、交換、關於', s: [
          ['As a result of the talks,~談判之後|the border~邊界|reopened~重開了', 'MSV', '談判之後，邊界重開了。', '0:As a result from the talks;,As result of the talks;', 'As a result from the talks, the border reopened.', '「因為…而」：as a result of。', 'map door'],
          ['They~他們|offered~提出|fish~魚|in exchange for salt~來換鹽', 'SVOM', '他們提出用魚換鹽。', '3:in exchange of salt,for exchange to salt', 'They offered fish in exchange of salt.', '拿來換什麼：in exchange for。', 'fish bag'],
          ['With regard to the price,~關於價錢|we~我們|are still talking~還在談', 'MSV', '關於價錢，我們還在談。', '0:With regard of the price;,On regard to the price;', 'With regard of the price, we are still talking.', '「關於」：with regard to。', 'price speech'],
          ['In terms of size,~論大小|the island~那個島|is~是|nothing special~沒什麼特別', 'MSVC', '論大小，那個島沒什麼特別。', '0:In term of size;,On terms of size;', 'In term of size, the island is nothing special.', '「論…方面」：in terms of，terms 有 s。', 'scale boat'],
          ['Both sides~雙方|agreed~同意|to leave the island alone~不再碰那個島', 'SVN', '雙方同意不再碰那個島。', '2:leaving the island alone,to left the island alone', 'Both sides agreed leaving the island alone.', 'agreed 後面用 to。', 'shake boat']
        ] },
        { name: '協議的語氣', s: [
          ['Each side~每一方|shall pay~須支付|half of the cost~一半費用', 'SVO', '每一方須支付一半費用。', '1:shall pays,shall to pay', 'Each side shall pays half of the cost.', '合約的 shall ＝一定要；後面用原形。', 'scale money'],
          ['Neither party~任何一方都不|may enter~可以進入|without asking~沒有先問', 'SVM', '任何一方都不可以未問先進。', '1:may not enter,mays enter', 'Neither party may not enter without asking.', 'Neither 已經有「不」。', 'door cross'],
          ['This agreement~本協議|comes into force~生效|at midnight~午夜', 'SVM', '本協議午夜生效。', '1:comes to force,come into force', 'This agreement comes to force at midnight.', '開始有效：come into force。', 'pen clock'],
          ['Subject to approval,~只要獲批准|work~工程|will begin~會開始|in May~在五月', 'MSVM', '只要獲批准，工程五月開始。', '0:Subject of approval;,Subjected for approval;', 'Subject of approval, work will begin in May.', '「要視乎」：subject to。', 'stamp helmet'],
          ['The two sides~雙方|have yet to agree~還未同意|on a date~日期', 'SVM', '雙方還未談好日期。', '1:have yet agree,have to yet agree', 'The two sides have yet agree on a date.', '「還未」：have yet to，不用 not。', 'calendar question']
        ] }
      ]
    },
    {
      name: '傳下來和習慣', shape: 'SVM', plus: 1, idea: '說傳統有三招：由什麼時候開始（date back to）；怎樣傳下來（be handed down、named after）；人習慣了（be used to 加 -ing）。小心：used to 是以前，be used to 是習慣。',
      ex: 0,
      cmp: [['I am used to sit on the floor.', 'I am used to sitting on the floor.', '「習慣」後面的動作加 -ing。'], ['The street is named by a baker.', 'The street is named after a baker.', '用誰的名字：named after。']],
      lessons: [
        { name: '由哪裏來', s: [
          ['The temple~那座廟|dates back~可以追溯|to 1640~到 1640 年', 'SVM', '那座廟建於 1640 年。', '2:from 1640,in 1640', 'The temple dates back from 1640.', 'dates back 後面用 to。', 'torii clock'],
          ['This song~這首歌|has been sung~一直有人唱|for centuries~幾百年', 'SVM', '這首歌已經唱了幾百年。', '1:has been sang,has sung', 'This song has been sang for centuries.', 'sing、sang、sung：been 後面用 sung。', 'sax calendar'],
          ['The street~那條街|is named~命名|after a baker~用麵包師的名字', 'SVM', '那條街用一位麵包師的名字命名。', '2:by a baker,of a baker', 'The street is named by a baker.', '用誰的名字：named after。', 'sign cake'],
          ['Nobody~沒有人|knows~知道|how the custom began~這個習俗怎樣開始', 'SVO', '沒有人知道這個習俗怎樣開始。', '2:how did the custom begin,how the custom begun', 'Nobody knows how did the custom begin.', '放在句子裏的問題，不用倒轉。', 'question globe'],
          ['The recipe~那個食譜|was handed down~傳了下來|from mother to daughter~由母親到女兒', 'SVM', '那個食譜由母親傳給女兒。', '1:was hand down,handed down', 'The recipe was hand down from mother to daughter.', '食譜是被傳下來的：handed。', 'pot woman']
        ] },
        { name: '習慣和規矩', s: [
          ['I~我|am used to~習慣了|sitting on the floor~坐在地上', 'SVO', '我習慣了坐在地上。', '2:sit on the floor,to sit on the floor', 'I am used to sit on the floor.', '習慣：be used to 後面用 -ing。', 'man home'],
          ['You~你|will soon get used to~很快會習慣|the bell~那鐘聲', 'SVO', '你很快會習慣那鐘聲。', '1:will soon get use to,will soon used to', 'You will soon get use to the bell.', 'used 的 d 不可以漏。', 'bell ear'],
          ['It~這件事|is~是|customary~按習俗|to take off your shoes~脫鞋', 'SVCM', '按習俗，要脫鞋。', '3:take off your shoes,to taking off your shoes', 'It is customary take off your shoes.', '後面的動作要有 to。', 'shoe door'],
          ['Guests~客人|are expected~應該|to arrive on time~準時到', 'SVN', '客人應該準時到達。', '1:are expecting,expected', 'Guests are expecting to arrive on time.', '別人期望你做：are expected to。', 'clock door'],
          ['Every village~每條村|has~有|its own way~自己的方法|of making it~去做它', 'SVOD', '每條村都有自己的做法。', '2:it own way,its way own', 'Every village has it own way of making it.', '「它的」：its，有 s。', 'home bowl']
        ] },
        { name: '變了，還是沒變', s: [
          ['Fewer and fewer people~越來越少人|know~懂得|how to do it~怎樣做', 'SVO', '越來越少人懂得怎樣做。', '0:Less and less people,Few and few people', 'Less and less people know how to do it.', '數得到的人，用 fewer。', 'people hand'],
          ['The craft~那門手藝|is dying out~正在失傳|fast~很快', 'SVM', '那門手藝很快就要失傳。', '1:is dead out,is die out', 'The craft is dead out fast.', '慢慢消失：is dying out。', 'hand clock'],
          ['To this day,~直到今天|no one~沒有人|sits~坐|in that chair~在那張椅子', 'MSVA', '直到今天，也沒有人坐那張椅子。', '0:To these days;,At this day;', 'To these days, no one sits in that chair.', '「直到今天」：to this day。', 'chair calendar'],
          ['Once every twenty years,~每二十年一次|they~他們|build~建|it~它|again~再', 'MSVOM', '每二十年，他們重建一次。', '0:One every twenty years;,Once each twenty year;', 'One every twenty years, they build it again.', '「一次」是 once，不是 one。', 'torii calendar'],
          ['Those who forget~忘記的人|have to learn~要學|it all~全部|again~再一次', 'SVOM', '忘記的人，要由頭再學。', '0:Those who forgets,They who forget', 'Those who forgets have to learn it all again.', '「那些人」多過一個：forget 不加 s。', 'book redo']
        ] }
      ]
    },
    {
      name: '祝福和心願', shape: 'SVO', plus: 1, idea: '祝福別人，把 May 放最前：May you be happy。舉杯說 Here is to …。心裏想、現實不是這樣，動詞用過去式：I wish he were here、I would rather you stayed。',
      ex: 0,
      cmp: [['I would rather you stay.', 'I would rather you stayed.', '寧願「別人」做：用過去式。'], ['She is marrying with Tom.', 'She is marrying Tom.', 'marry 後面直接是人，不用 with。']],
      lessons: [
        { name: '舉杯祝福', s: [
          ['May~願|you both~你們兩位|be~是|very happy~很幸福的', 'VSVC', '祝你們兩位永遠幸福。', '0:Might,Can', 'Might you both be very happy.', '祝福，把 May 放最前。', 'ring heart'],
          ["Here's~這一杯敬|to the bride~新娘|and the groom~和新郎", 'VMM', '敬新娘和新郎一杯！', '1:for the bride,at the bride', "Here's for the bride and the groom.", "舉杯敬酒：Here's to。", 'cup ring'],
          ['We~我們|wish~祝|you~你們|a long life together~一起長長久久', 'SVIO', '祝你們白頭到老。', '1:hope,wishes', 'We hope you a long life together.', '祝別人一樣東西：wish you。', 'heart mptree'],
          ['Let~讓|us~我們|raise~舉起|our glasses~我們的酒杯', 'VOVO', '讓我們舉杯。', '2:rise,to raise', 'Let us rise our glasses.', '舉起東西是 raise；rise 是自己升。', 'cup hand'],
          ['I~我|could not be~不能更|happier~開心|for you~為你', 'SVCM', '我為你開心得不得了。', '2:happy,more happy', 'I could not be happy for you.', '不能再更開心 ＝ 最開心：happier。', 'smile heart']
        ] },
        { name: '心裏這樣想', s: [
          ['I~我|wish~但願|your father~你爸爸|were here~在這裏', 'SVSV', '但願你爸爸在這裏。', '3:is here,will be here', 'I wish your father is here.', '心願不是事實，用 were。', 'heart man'],
          ['I~我|would rather~寧願|you~你|stayed~留下', 'SVSV', '我寧願你留下。', '3:to stay,staying', 'I would rather you to stay.', '寧願別人做：動詞用過去式。', 'home heart'],
          ['He~他|danced~跳舞|as if nobody were watching~好像沒有人在看', 'SVM', '他跳得好像沒有人在看似的。', '2:as if nobody are watching,as nobody were watching', 'He danced as if nobody are watching.', '不是真的，用 were。', 'man star'],
          ['If only~要是|every day~每天|were~是|like this~像這樣', 'MSVC', '要是每天都像這樣就好了。', '0:Only if,If just', 'Only if every day were like this.', 'If only 是願望；only if 是「除非」。', 'sun heart'],
          ['I~我|would not change~不會改變|a single thing~任何一樣東西', 'SVO', '我一樣都不會改。', '2:a single things,the single things', 'I would not change a single things.', 'single 是「單獨一個」，後面不加 s。', 'heart check']
        ] },
        { name: '一家人', s: [
          ['She~她|takes after~像|her grandmother~她的外婆', 'SVO', '她很像外婆。', '1:looks after,takes like', 'She looks after her grandmother.', 'take after 是「像」；look after 是照顧。', 'woman frame'],
          ['He~他|is related~是親戚|to half the village~和半條村', 'SVM', '半條村都是他的親戚。', '2:with half the village,of half the village', 'He is related with half the village.', '和誰是親戚：related to。', 'mptree people'],
          ['They~他們|have been married~結了婚|for forty years~四十年', 'SVM', '他們結婚四十年了。', '1:are married,have been marry', 'They are married for forty years.', '由以前到現在：have been married。', 'ring calendar'],
          ['The children~孩子|get on~合得來|with their stepfather~和他們的繼父', 'SVM', '孩子和繼父很合得來。', '2:to their stepfather,for their stepfather', 'The children get on to their stepfather.', '合得來：get on with。', 'kid man'],
          ['She~她|is marrying~要嫁給|the boy next door~隔壁的男孩', 'SVO', '她要嫁給隔壁那個男孩。', '1:is marrying with,is marry to', 'She is marrying with the boy next door.', 'marry 後面直接是人，不用 with。', 'ring home']
        ] }
      ]
    },
    /* 第十四程「好奇心」 */
    {
      name: '輪到誰、怎樣算贏', shape: 'SVCN', plus: 1, idea: '玩遊戲的英文有三招。輪到誰：It is my turn to …。怎樣算贏：the first player to …。不准做什麼：stop you from …，from 後面加 ing。',
      ex: 0,
      cmp: [['It is my turn washing up.', 'It is my turn to wash up.', '輪到誰做：turn 後面用 to 加動詞。'], ['The first player reaches home wins.', 'The first player to reach home wins.', '「第一個做到的人」：中間加 to。']],
      lessons: [
        { name: '輪到誰', s: [
          ['It~（這件事）|is~是|my turn~輪到我|to roll the dice~擲骰子', 'SVCN', '輪到我擲骰子了。', '3:rolling the dice,roll the dice', 'It is my turn rolling the dice.', '輪到誰做：turn 後面用 to 加動詞。', 'dice man'],
          ['We~我們|take turns~輪流|to drive~開車', 'SVN', '我們輪流開車。', '1:take turn,make turns', 'We take turn to drive.', '「輪流」一定多過一次，所以 turns 有 s。', 'car people'],
          ['Whose turn~輪到誰|is~是|it~這件事|to wash up~洗碗', 'CVSN', '輪到誰洗碗？', "0:Who turn,Who's turn", 'Who turn is it to wash up?', "「誰的」是 whose；who's 是 who is。", 'plate question'],
          ['Deal~派給|each player~每個玩家|five cards~五張牌', 'VIO', '派給每個玩家五張牌。', '1:each players,every players', 'Deal each players five cards.', 'each 後面只說一個，不加 s。', 'cards people'],
          ['Please wait~請等|until everyone~到每個人|has had a turn~都玩過一次', 'VSV', '請等到每個人都玩過一次。', '2:have had a turn,has have a turn', 'Please wait until everyone have had a turn.', 'everyone 當作一個人：用 has。', 'people clock']
        ] },
        { name: '怎樣算贏', s: [
          ['The first player~第一個玩家|to reach home~到達終點的|wins~贏', 'SDV', '最先到終點的玩家贏。', '1:reaches home,reach home', 'The first player reaches home wins.', '「第一個做到的」：the first … to …。', 'trophy home'],
          ['The last one~最後一個|to leave~離開的|turns off~關掉|the lights~燈', 'SDVO', '最後離開的人要關燈。', '2:turn off,turning off', 'The last one to leave turn off the lights.', '主角是 the last one，一個人：turns。', 'door light'],
          ['The player~玩家|with the most points~分數最高的|is~是|the winner~贏家', 'SDVC', '分數最高的玩家贏。', '1:with the more points,with most the points', 'The player with the more points is the winner.', '三個人以上比較，用 the most。', 'trophy star'],
          ['You~你|win~贏|by using all your cards~靠用完所有牌', 'SVM', '用完所有牌，你就贏。', '2:by use all your cards,with use all your cards', 'You win by use all your cards.', 'by 後面的動詞加 ing。', 'cards trophy'],
          ['Nobody~沒有人|has beaten~打敗過|her record~她的紀錄|yet~還', 'SVOM', '還沒有人打破她的紀錄。', '1:has beat,have beaten', 'Nobody has beat her record yet.', 'beat、beat、beaten：has 後面用第三個。', 'record cross']
        ] },
        { name: '不准這樣', s: [
          ['This rule~這條規則|stops~阻止|people~人們|from cheating~作弊', 'SVOM', '這條規則防止有人作弊。', '3:to cheat,from cheat', 'This rule stops people to cheat.', '阻止別人做：stop … from 加 ing。', 'cards cross'],
          ['Nothing~什麼都|can keep~不能阻止|him~他|from playing~玩', 'SVOM', '什麼都不能阻止他玩。', '3:to play,of playing', 'Nothing can keep him to play.', 'keep … from ing 也是「阻止」。', 'dice heart'],
          ['Once you let go,~你一放手|you~你|cannot take~不能拿|the move~那一步|back~回來', 'MSVOM', '一放手，就不可以反悔。', '0:Once you will let go;,Once you letting go;', 'Once you will let go, you cannot take the move back.', 'once 後面說將來，也用現在式。', 'hand cross'],
          ['You~你|lose~失去|a turn~一次機會|if you land on red~如果走到紅色格', 'SVOM', '走到紅色格，就停一次。', '1:loose,lost', 'You loose a turn if you land on red.', 'lose 是失去；loose 是鬆，多了一個 o。', 'dice cross'],
          ['No player~沒有玩家|may hold~可以拿着|more than seven cards~多過七張牌', 'SVO', '每個玩家最多拿七張牌。', '2:more than seven card,more seven cards', 'No player may hold more than seven card.', '七張：cards 要加 s。', 'cards hand']
        ] }
      ]
    },
    {
      name: '不肯動、出了毛病', shape: 'SVM', plus: 1, idea: "東西壞了，英文會當它有脾氣：won't 不只是「將來不會」，也是「怎樣都不肯」。想說有毛病，用 something wrong with。",
      ex: 0,
      cmp: [["The car doesn't will start.", "The car won't start.", "「不肯」：won't 後面直接加動詞。"], ['There is wrong something with it.', 'There is something wrong with it.', '形容 something，形容詞放後面。']],
      lessons: [
        { name: '它不肯', s: [
          ["The car~車|won't start~發動不了|in cold weather~天冷的時候", 'SVM', '天一冷，車就發動不了。', "1:won't to start,doesn't will start", "The car won't to start in cold weather.", "won't 後面直接是動詞，不用 to。", 'car snow'],
          ["This stain~這塊污漬|won't come out~洗不掉|in the wash~在洗衣機裏", 'SVM', '這塊污漬怎樣都洗不掉。', "1:won't go up,don't come out", "This stain won't go up in the wash.", '污漬、牙齒「離開」：come out。', 'shirt cross'],
          ['The lid~蓋子|refuses~不肯|to move~動', 'SVN', '蓋子怎樣都不肯動。', '2:moving,move', 'The lid refuses moving.', 'refuse 後面用 to 加動詞。', 'cup hand'],
          ['The window~窗|is stuck~卡住了|halfway~在一半', 'SVM', '窗卡在一半，不上不下。', '1:is stick,stucks', 'The window is stick halfway.', '卡住了：stuck，是一個狀態。', 'window cross'],
          ["However hard I push,~無論我多用力推|it~它|won't budge~動也不動", 'MSV', '無論多用力推，它動也不動。', '0:However I push hard;,How ever I hard push;', "However I push hard, it won't budge.", 'however 後面緊接形容詞或者副詞。', 'door hand']
        ] },
        { name: '哪裏不對', s: [
          ['There~（有）|is~有|something wrong~有點不對|with the brakes~煞車掣', 'SVCM', '煞車有點毛病。', '2:wrong something,something wrongly', 'There is wrong something with the brakes.', 'something 後面才放形容詞。', 'car cross'],
          ['What~什麼|is~是|the matter~毛病|with your phone~你的電話', 'CVSM', '你的電話有什麼毛病？', '3:of your phone,in your phone', 'What is the matter of your phone?', '哪樣東西有毛病：with。', 'phone question'],
          ['The heater~暖爐|makes~發出|a funny noise~怪聲|at night~晚上', 'SVOM', '暖爐晚上會發出怪聲。', '1:does,says', 'The heater does a funny noise at night.', '發出聲音：make a noise。', 'sound moon'],
          ['It~它|worked~運作|perfectly~完全正常|until this morning~直到今早', 'SVMM', '直到今早，它還是好好的。', '2:perfect,more perfect', 'It worked perfect until this morning.', '怎樣運作：perfectly，加 ly。', 'phone clock'],
          ['The machine~機器|gave~給了|no warning~沒有警告|before it broke~壞之前', 'SVOM', '機器壞之前，毫無先兆。', '2:not warning,no warn', 'The machine gave not warning before it broke.', '名詞前面用 no，不用 not。', 'light cross']
        ] },
        { name: '值不值得修', s: [
          ['These shoes~這雙鞋|need~需要|mending~修補', 'SVN', '這雙鞋要修補了。', '2:to mend,mended', 'These shoes need to mend.', '東西需要「被修」：need 加 ing。', 'shoe redo'],
          ['It~它|is not worth~不值得|repairing~維修', 'SVN', '它不值得修理。', '2:to repair,repair', 'It is not worth to repair.', 'worth 後面加 ing。', 'money cross'],
          ['It~（這件事）|would be~會是|cheaper~便宜一點|to buy a new one~買一個新的', 'SVCN', '買個新的還便宜一點。', '2:more cheap,cheapest', 'It would be more cheap to buy a new one.', '短字比較：cheap 加 er。', 'shop money'],
          ['With a little oil,~加一點油|it~它|will be~會是|as good as new~好像新的一樣', 'MSVC', '加一點油，它就和新的一樣。', '3:as good than new,so good as new', 'With a little oil, it will be as good than new.', '一樣：as … as，兩邊都是 as。', 'drop star'],
          ['Unplug~拔掉插頭|it~它|before you touch it~碰它之前', 'VOM', '碰它之前，先拔掉插頭。', '2:before you will touch it,before touch it', 'Unplug it before you will touch it.', 'before 後面說將來，也用現在式。', 'light hand']
        ] }
      ]
    },
    {
      name: '用來做什麼、靠什麼動', shape: 'SVM', plus: 1, idea: '介紹一件東西，說三件事就夠。用來做什麼：is designed to …。靠什麼動：runs on …。它令你可以怎樣：allows you to …。',
      ex: 0,
      cmp: [["It is designed for fit a child's hand.", "It is designed to fit a child's hand.", '後面是動詞用 to；後面是名詞用 for。'], ['The app lets you to see in the dark.', 'The app lets you see in the dark.', 'let 後面不用 to；allow 後面要用 to。']],
      lessons: [
        { name: '用來做什麼', s: [
          ['The handle~手柄|is designed~設計成|to fit a small hand~適合小手', 'SVN', '手柄是為小手設計的。', '2:for fit a small hand,fit a small hand', 'The handle is designed for fit a small hand.', '後面是動詞，用 to。', 'hand check'],
          ['This chair~這張椅|is designed~設計|for long flights~給長途飛機', 'SVM', '這張椅是為長途飛機設計的。', '2:to long flights,for long flight', 'This chair is designed to long flights.', '後面是名詞，用 for。', 'chair plane'],
          ['This knife~這把刀|is used~用來|for cutting bread~切麪包', 'SVM', '這把刀用來切麪包。', '2:for cut bread,to cutting bread', 'This knife is used for cut bread.', 'for 後面的動詞加 ing。', 'plate check'],
          ['The small hole~小洞|is~是|there~在那裏|to let the steam out~讓蒸氣出來', 'SVAN', '那個小洞是讓蒸氣出來的。', '3:let the steam out,to letting the steam out', 'The small hole is there let the steam out.', '說目的，用 to 加動詞。', 'pot drop'],
          ['What~什麼|is~是|this button~這個按鈕|for~用來做', 'CVSM', '這個按鈕是用來做什麼的？', '3:to,use', 'What is this button to?', '問用途：What … for，for 放最尾。', 'question hand']
        ] },
        { name: '靠什麼動', s: [
          ['The clock~時鐘|runs on~靠|a single battery~一粒電池', 'SVO', '時鐘靠一粒電池就能動。', '1:runs with,run on', 'The clock runs with a single battery.', '機器靠什麼動：run on。', 'clock light'],
          ['The lamp~燈|is powered~推動|by the sun~由太陽', 'SVM', '這盞燈靠太陽能發電。', '1:is power,powered is', 'The lamp is power by the sun.', '「被」供電：is powered。', 'light sun'],
          ['The bag~袋|is made~做成|from old tyres~由舊車胎', 'SVM', '這個袋是用舊車胎做的。', '1:is making,is make', 'The bag is making from old tyres.', '「被」做出來：is made。', 'bag redo'],
          ['It~它|weighs~重|less than an egg~比雞蛋輕', 'SVM', '它比一隻雞蛋還輕。', '1:weight,is weigh', 'It weight less than an egg.', 'weigh 是動作；weight 是名詞。', 'egg scale'],
          ['The new model~新款|uses~用|half the energy~一半能量|of the old one~舊款的', 'SVOD', '新款的耗電量，只有舊款一半。', '2:half energy the,the half energy', 'The new model uses the half energy of the old one.', '一半：half 放在 the 前面。', 'light graph']
        ] },
        { name: '令你可以', s: [
          ['The app~這個程式|allows~容許|the blind~失明的人|to read signs~看招牌', 'SVON', '這個程式令失明的人也可以看招牌。', '3:read signs,reading signs', 'The app allows the blind read signs.', 'allow 後面的動作要有 to。', 'phone sign'],
          ['This door~這道門|lets~讓|the cat~貓|come and go~自由出入', 'SVOV', '這道小門讓貓自由出入。', '3:to come and go,comes and goes', 'This door lets the cat to come and go.', 'let 後面的動作不用 to。', 'cat door'],
          ['The ramp~斜道|makes~令|it~（這件事）|easier~容易|to get in~進去', 'SVOCN', '有了斜道，進去容易得多。', '3:more easy,easily', 'The ramp makes it more easy to get in.', 'easy 的比較是 easier。', 'home arrow'],
          ['It~它|saves~節省|me~我|an hour a day~每天一小時', 'SVIO', '它每天幫我省下一小時。', '1:saves for,save', 'It saves for me an hour a day.', 'save 後面直接說誰，再說多少。', 'clock heart'],
          ['Thanks to her invention,~多得她的發明|deaf people~失聰的人|can enjoy~可以享受|concerts~音樂會', 'MSVO', '多得她的發明，失聰的人也可以享受音樂會。', '0:Thank to her invention;,Thanks for her invention;', 'Thanks for her invention, deaf people can enjoy concerts.', '「多得」：thanks to，後面說原因。', 'mic heart']
        ] }
      ]
    },
    {
      name: '變成了、以什麼出名', shape: 'SVOM', plus: 1, idea: '說一個地方的過去和將來。變成：turn … into …。以什麼出名：is known for …。快要發生：is set to …。',
      ex: 0,
      cmp: [['They turned the factory to be a museum.', 'They turned the factory into a museum.', '變成：turn … into 加名詞。'], ['The island is known of its beaches.', 'The island is known for its beaches.', '以什麼出名：known for。']],
      lessons: [
        { name: '由舊變新', s: [
          ['They~他們|turned~改成|the factory~工廠|into a museum~變成博物館', 'SVOM', '他們把工廠改成了博物館。', '3:to a museum,in a museum', 'They turned the factory to a museum.', '變成另一樣東西：into。', 'home redo'],
          ['The church~教堂|was converted~改建|into six flats~成六個單位', 'SVM', '教堂改建成六個單位。', '1:was convert,converted was', 'The church was convert into six flats.', '「被」改建：was converted。', 'home key'],
          ['The old prison~舊監獄|is now~現在是|a hotel~酒店', 'SVC', '舊監獄現在是一間酒店。', '1:now is being,are now', 'The old prison are now a hotel.', '一座監獄：is。now 放在 is 後面。', 'bed key'],
          ['A car park~停車場|has replaced~取代了|the market~市場', 'SVO', '停車場取代了市場。', '1:has replace,have replaced', 'A car park has replace the market.', 'has 後面用 replaced。', 'car shop'],
          ['What was once a village~以前的小村莊|now has~現在有|three million people~三百萬人', 'SVO', '以前的小村莊，現在有三百萬人。', '2:three millions people,three million of people', 'What was once a village now has three millions people.', '前面有數字，million 不加 s。', 'people graph']
        ] },
        { name: '出名和四周', s: [
          ['The city~城市|is~是|home~家|to nine million people~九百萬人的', 'SVCM', '這個城市住了九百萬人。', '3:for nine million people,of nine million people', 'The city is home for nine million people.', '誰住在那裏：home to。', 'home people'],
          ['The island~那個島|is known~出名|for its beaches~因為沙灘', 'SVM', '那個島以沙灘出名。', '2:of its beaches,with its beaches', 'The island is known of its beaches.', '以什麼出名：known for。', 'wave star'],
          ['The lake~湖|is surrounded~圍住|by mountains~被羣山', 'SVM', '湖的四面都是山。', '1:is surround,surrounds', 'The lake is surround by mountains.', '「被」圍住：is surrounded。', 'mountain drop'],
          ['A river~一條河|divides~分開|the town~小鎮|in two~成兩邊', 'SVOM', '一條河把小鎮分成兩半。', '3:to two,by two', 'A river divides the town to two.', '分成多少份：in two、in three。', 'wave map'],
          ['There~（有）|is~有|a bus stop~巴士站|within walking distance~走路就到', 'SVCM', '走路就到的地方有巴士站。', '3:within walk distance,in walking a distance', 'There is a bus stop within walk distance.', '步行距離：walking distance。', 'bus shoe']
        ] },
        { name: '快要發生', s: [
          ['The bridge~大橋|is set~預定|to open in May~五月開通', 'SVN', '大橋預定五月開通。', '2:open in May,opening in May', 'The bridge is set opening in May.', '預定會發生：is set to 加動詞。', 'bridge calendar'],
          ['The old cinema~舊戲院|is to be~將會|pulled down~拆掉', 'SVC', '舊戲院將會拆掉。', '2:pull down,pulling down', 'The old cinema is to be pull down.', 'be 後面是「被拆」：pulled。', 'film cross'],
          ['The new line~新路線|is expected~預計|to cost two billion~花二十億', 'SVN', '新路線預計要花二十億。', '1:expects,is expecting', 'The new line expects to cost two billion.', '是人們預計它：is expected。', 'train money'],
          ['The park~公園|is still~還是|under construction~在建造中', 'SVC', '公園還在建造中。', '2:in constructing,under constructing', 'The park is still under constructing.', '「建造中」：under construction。', 'tree crane'],
          ['The plan~計劃|has yet~還未|to be approved~獲批准', 'SVN', '計劃還未獲批准。', '1:is yet not,have yet', 'The plan have yet to be approved.', '「還未」：has yet to，不用再加 not。', 'stamp cross']
        ] }
      ]
    },
    {
      name: '聽到他在唱、像什麼', shape: 'SVOV', plus: 1, idea: 'hear、see、watch 後面可以跟「誰」加「在做什麼」：I heard her singing。令人想起什麼，用 remind … of。',
      ex: 0,
      cmp: [['I heard her sang.', 'I heard her singing.', 'heard 已經說了是以前，後面用 ing。'], ['This song reminds me my school.', 'This song reminds me of my school.', '令你想起什麼，要有 of。']],
      lessons: [
        { name: '聽到、看到誰在做', s: [
          ['I~我|heard~聽到|her~她|singing in the shower~洗澡時唱歌', 'SVOV', '我聽到她洗澡時在唱歌。', '3:sang in the shower,to sing in the shower', 'I heard her sang in the shower.', '聽到誰「正在」做：加 ing。', 'mic drop'],
          ['We~我們|watched~看着|the band~樂隊|set up~搭台', 'SVOV', '我們看着樂隊搭台。', '3:to set up,sets up', 'We watched the band to set up.', '由頭看到尾：動詞用原形，不用 to。', 'mic people'],
          ['Can~能不能|you~你|hear~聽到|the rain~雨|falling~落下', 'VSVOV', '你聽到下雨聲嗎？', '4:to fall,falls', 'Can you hear the rain to fall?', '正在下的雨：falling。', 'rain question'],
          ['He~他|felt~感覺到|the floor~地板|shaking~在震動', 'SVOV', '他感覺到地板在震動。', '1:felt that,fell', 'He fell the floor shaking.', 'feel 的過去是 felt；fell 是跌倒。', 'man home'],
          ['I~我|have never heard~從沒聽過|him~他|complain~抱怨', 'SVOV', '我從沒聽過他抱怨。', '3:complains,to complain', 'I have never heard him to complain.', '聽到誰做：動詞用原形，不加 s。', 'man cross']
        ] },
        { name: '像什麼、令人想起', s: [
          ['This song~這首歌|reminds~令|me~我|of my school days~想起上學的日子', 'SVOM', '這首歌令我想起上學的日子。', '3:my school days,about my school days', 'This song reminds me my school days.', '令人想起什麼：remind … of。', 'mic book'],
          ['The flute~長笛|sounds~聽起來|like a bird~像一隻鳥', 'SVM', '長笛聽起來像鳥叫。', '1:sound,is sound', 'The flute sound like a bird.', '一支長笛：sounds 加 s。', 'bird sound'],
          ['It~它|sounds~聽起來|as if someone is crying~好像有人在哭', 'SVN', '聽起來好像有人在哭。', '2:like if someone is crying,as someone is crying', 'It sounds as someone is crying.', '後面是整件事：as if。', 'sound sad'],
          ['She~她|is often compared~常被比較|to her mother~和她媽媽', 'SVM', '人們常拿她和媽媽比較。', '1:often compares,is often compare', 'She often compares to her mother.', '是別人比較她：is compared。', 'woman woman'],
          ['The two sisters~兩姊妹|sound~聽起來|exactly alike~一模一樣', 'SVC', '兩姊妹的聲音一模一樣。', '2:exactly like,exact alike', 'The two sisters sound exactly like.', '放在最尾，用 alike。', 'woman phone']
        ] },
        { name: '彈和唱', s: [
          ['He~他|plays~彈|the guitar~結他|by ear~靠聽', 'SVOM', '他不看譜，聽一次就會彈結他。', '3:by ears,with ear', 'He plays the guitar by ears.', '不看譜，靠聽來彈：by ear。', 'ear mic'],
          ['Everyone~每個人|sang along~跟着唱|with the chorus~副歌', 'SVM', '大家跟着副歌一起唱。', '1:sang long,sing along with', 'Everyone sang long with the chorus.', '「跟着一起」：along。', 'people mic'],
          ['I~我|cannot get~弄不走|that tune~那首曲|out of my head~離開我的腦', 'SVOA', '那首曲一直在我腦裏轉。', '3:out my head,out of head', 'I cannot get that tune out my head.', '離開裏面：out of。', 'brain sound'],
          ['She~她|practised~練習|until her fingers hurt~直到手指痛', 'SVM', '她練到手指都痛了。', '2:until her fingers hurted,until her fingers hurts', 'She practised until her fingers hurts.', 'hurt 的過去式也是 hurt。', 'hand clock'],
          ['The louder they played,~他們彈得越大聲|the faster~越快|we~我們|danced~跳', 'MMSV', '他們彈得越大聲，我們跳得越快。', '1:the more fast,faster', 'The louder they played, faster we danced.', '越…越…：兩邊都要有 the。', 'mic graph']
        ] }
      ]
    },
    {
      name: '命中注定、千萬不要', shape: 'SVN', plus: 1, idea: '故事愛預告結局：were never to 是「注定不會」。警告用 whatever you do。說「一…就…」，用 as soon as、the instant。',
      ex: 0,
      cmp: [['They were never meet again.', 'They were never to meet again.', '注定不會：were never to 加動詞。'], ['Whatever do you, do not look back.', 'Whatever you do, do not look back.', '不是問句，you 放在 do 前面。']],
      lessons: [
        { name: '注定的', s: [
          ['They~他們|were never~從此沒有|to meet again~再見面', 'SVN', '他們從此再沒有見面。', '2:meet again,meeting again', 'They were never meet again.', '注定不會發生：were never to。', 'people cross'],
          ['He~他|was destined~注定|to be king~做國王', 'SVN', '他注定要做國王。', '1:destined was,was destiny', 'He was destiny to be king.', 'destiny 是名詞；注定要：was destined。', 'crown star'],
          ['It~（這件事）|was only~只是|a matter of time~時間問題', 'SVC', '那只是遲早的事。', '2:a matter time,matter of time', 'It was only a matter time.', '「遲早」：a matter of time。', 'clock arrow'],
          ['Every wish~每個願望|comes~來|with a price~帶着代價', 'SVM', '每個願望都有代價。', '1:come,is come', 'Every wish come with a price.', 'every 當作一個：comes。', 'star money'],
          ['Nobody~沒有人|can escape~可以逃避|their fate~自己的命運', 'SVO', '沒有人逃得過命運。', '1:can escape from the,cannot escape', 'Nobody cannot escape their fate.', 'nobody 已經說了「沒有」，不用再加 not。', 'people star']
        ] },
        { name: '千萬不要', s: [
          ['Whatever you do,~無論怎樣|do not look~不要看|back~回頭', 'MVM', '無論怎樣，千萬不要回頭。', '0:Whatever do you;,What you do;', 'Whatever do you, do not look back.', '不是問句：you 放在 do 前面。', 'glasses cross'],
          ['Be careful~小心|what you wish for~你許的願', 'VN', '許願要小心。', '1:what do you wish for,what you wish', 'Be careful what do you wish for.', '不是問句：you 放在 wish 前面。', 'star question'],
          ['Under no circumstances~在任何情況下都不可以|must~（一定）|the box~盒子|be opened~打開', 'MVSV', '無論如何，盒子都不可以打開。', '3:be open,opened', 'Under no circumstances must the box opened.', '「被打開」：be opened，不要漏了 be。', 'box cross'],
          ['If he so much as touches it,~他只要碰一下|it~它|turns~變|to gold~金', 'MSVM', '他只要碰一下，它就變成金。', '0:If he so much touches it;,If he as much so touches it;', 'If he so much touches it, it turns to gold.', '「只要一點點」：so much as。', 'hand crown'],
          ['You~你|may take~可以帶走|her~她|on one condition~有一個條件', 'SVOM', '你可以帶她走，但有一個條件。', '3:in one condition,with a one condition', 'You may take her in one condition.', '有條件：on one condition。', 'woman check']
        ] },
        { name: '一…就…', s: [
          ['As soon as she opened it,~她一打開|everything~所有東西|flew out~飛了出來', 'MSV', '她一打開，所有東西都飛了出來。', '0:As soon she opened it;,So soon as she opened it;', 'As soon she opened it, everything flew out.', '一…就…：as soon as，兩個 as。', 'box wave'],
          ['The instant he turned,~他一轉身|she~她|was~是|gone~不見了', 'MSVC', '他一轉身，她就不見了。', '3:went,going', 'The instant he turned, she was went.', '不見了：was gone。', 'woman moon'],
          ['Hardly had he spoken~他剛說完|when the ground~地面就|opened~裂開', 'MSV', '他剛說完，地就裂開了。', '0:Hardly he had spoken,Hardly had spoken he', 'Hardly he had spoken when the ground opened.', 'hardly 放最前，had 要跳到人前面。', 'man mountain'],
          ['From that day on,~由那天起|nobody~沒有人|sang~唱歌', 'MSV', '由那天起，再沒有人唱歌。', '0:From that day off;,Since that day on;', 'Since that day on, nobody sang.', '「由那天起」：from that day on。', 'mic cross'],
          ['Ever since,~從此|spring~春天|has come~來|once a year~每年一次', 'MSVM', '從此，春天每年來一次。', '2:is come,has came', 'Ever since, spring has came once a year.', 'come、came、come：has 後面用第三個。', 'tree calendar']
        ] }
      ]
    },
    /* 第十五程「冒險」 */
    {
      name: '離多遠、花多久', shape: 'SVM', plus: 1, idea: '說距離：two miles away。說花了多久：It took us three weeks to …，或者 We spent two days looking for …。一直做下去：kept、carried on、went on，後面全部加 ing。',
      ex: 0,
      cmp: [['The island is two miles far.', 'The island is two miles away.', '說了數字，用 away；只說「很遠」才用 far。'], ['We kept to walk.', 'We kept walking.', '不停做：keep 後面的動詞加 ing。']],
      lessons: [
        { name: '離多遠', s: [
          ['The island~那個島|is~是|two miles~兩英里|away from here~離這裏', 'SVCA', '那個島離這裏兩英里。', '3:far from here,away of here', 'The island is two miles far from here.', '說了數字，用 away，不用 far。', 'map wave'],
          ['How far~多遠|is~是|it~這段路|to the top~到山頂', 'CVSA', '到山頂有多遠？', '0:How long far,How much far', 'How much far is it to the top?', '問距離：how far。', 'mountain question'],
          ['We~我們|could see~看得到|land~陸地|in the distance~在遠處', 'SVOA', '我們看得見遠處有陸地。', '3:at distance,in a distance of', 'We could see land at distance.', '「在遠處」是固定說法：in the distance。', 'boat glasses'],
          ["The nearest town~最近的城鎮|is~是|an hour's walk~走一小時的路|from the lighthouse~由燈塔起", 'SVCA', '由燈塔走到最近的城鎮，要一小時。', '2:one hour walk,a walk hour', 'The nearest town is one hour walk from the lighthouse.', "用時間說距離：an hour's walk。", 'home clock'],
          ['The ship~那艘船|sank~沉沒|a few miles~幾英里|off the coast~離岸', 'SVMA', '那艘船在離岸幾英里處沉沒。', '2:a few mile,few of miles', 'The ship sank a few mile off the coast.', 'a few 是多於一個：miles。', 'boat wave']
        ] },
        { name: '花多久', s: [
          ['It~（這件事）|took~花了|us~我們|three weeks~三個星期|to cross the ocean~橫過大洋', 'SVION', '我們花了三個星期橫過大洋。', '4:crossing the ocean,cross the ocean', 'It took us three weeks crossing the ocean.', 'It took 人 時間，後面用 to 加動詞。', 'boat calendar'],
          ['We~我們|spent~花了|two days~兩天|looking for~尋找|the dog~那隻狗', 'SVOVO', '我們花了兩天找那隻狗。', '3:to look for,look for', 'We spent two days to look for the dog.', 'spent 加時間，後面的動詞加 ing。', 'dog clock'],
          ['How long~多久|will~（會）|it~這件事|take~要花|to fix the sail~修好船帆', 'MVSVN', '修好船帆要多久？', '0:How many time,How much long', 'How many time will it take to fix the sail?', '問時間長短：how long。', 'boat wrench'],
          ['It~（時間）|was~是|not long~不久|before we saw a light~就看見燈光', 'SVCM', '過了不久，我們就看見燈光。', '3:before we see a light,before see a light', 'It was not long before we see a light.', '說以前的事，後面也用 saw。', 'light clock'],
          ['He~他|lived~生活|alone~獨自|at sea~在海上|for 76 days~七十六天', 'SVMAM', '他獨自在海上過了七十六天。', '3:in sea,on a sea', 'He lived alone in sea for 76 days.', '「在海上」不用 the：at sea。', 'boat man']
        ] },
        { name: '一直做下去', s: [
          ['We~我們|kept rowing~不停划船|all night~整晚', 'SVM', '我們整晚不停划船。', '1:kept to row,keep row', 'We kept to row all night.', 'keep 後面的動詞加 ing。', 'boat moon'],
          ['She~她|carried on~繼續|swimming~游泳|in the dark~在黑暗中', 'SVOM', '她在黑暗中繼續游。', '2:to swim,swim', 'She carried on to swim in the dark.', 'carry on 後面也是 ing。', 'moon wave'],
          ['The captain~船長|went on~繼續|talking~說話|as if nothing had happened~好像什麼都沒發生', 'SVOM', '船長繼續說話，好像什麼都沒發生。', '3:like nothing happen,as if nothing has happen', 'The captain went on talking like nothing happen.', '「好像沒發生過」：as if nothing had happened。', 'boss speech'],
          ['Keep going~繼續走|until you~直到你|reach~到達|the river~那條河', 'VSVO', '一直走，走到河邊為止。', '2:will reach,reached', 'Keep going until you will reach the river.', 'until 後面說將來，也用現在式。', 'arrow wave'],
          ['It~（天氣）|rained~下雨|for days on end~連續很多天', 'SVM', '雨連續下了很多天。', '2:for days in end,for day on end', 'It rained for days in end.', '「連續不停」：on end。', 'rain calendar']
        ] }
      ]
    },
    {
      name: '保持這樣、隔多久一次', shape: 'VOC', plus: 1, idea: '照顧一樣東西，要說兩件事。讓它保持怎樣：keep 或 leave，東西，再加形容詞。隔多久做一次：every three days、twice a week。',
      ex: 0,
      cmp: [['Keep the soil wetly.', 'Keep the soil wet.', '說泥土的樣子，用形容詞。'], ['All what you need is water.', 'All you need is water.', '「只需要」：all 後面直接說人。']],
      lessons: [
        { name: '保持這樣', s: [
          ['Keep~保持|the soil~泥土|wet~濕', 'VOC', '讓泥土保持濕潤。', '2:wetly,to wet', 'Keep the soil wetly.', 'keep 東西 加形容詞：wet。', 'rain glyphpot'],
          ['Please leave~請讓|the gate~閘門|open~開着', 'VOC', '請讓閘門開着。', '2:opening,to open', 'Please leave the gate opening.', '「開着」是狀態：open。', 'door sun'],
          ['The cold~寒冷|turned~令…變成|the leaves~葉子|red~紅色', 'SVOC', '寒冷令葉子變紅。', '3:redly,the red', 'The cold turned the leaves redly.', '變成什麼顏色：turn 東西 加顏色。', 'leaf snow'],
          ['This lid~這個蓋|keeps~使|the insects~昆蟲|out~在外面', 'SVOA', '這個蓋令昆蟲進不去。', '3:go out,to outside', 'This lid keeps the insects go out.', '「擋在外面」：keep … out。', 'bee cross'],
          ['He~他|left~由得|the tap~水龍頭|running~流着水|all night~整晚', 'SVOCM', '他整晚沒有關水龍頭。', '3:run,to run', 'He left the tap run all night.', '讓它一直在流：leave … running。', 'bucketx moon']
        ] },
        { name: '隔多久一次', s: [
          ['Water~澆水|this plant~這棵植物|every three days~每三天一次', 'VOM', '這棵植物每三天澆一次水。', '2:every three day,each three day', 'Water this plant every three day.', '三天多於一天：every three days。', 'calendar rain'],
          ['I~我|cut~剪|the grass~草|twice a month~一個月兩次', 'SVOM', '我一個月剪兩次草。', '3:two time a month,twice in month', 'I cut the grass two time a month.', '兩次是 twice，一個月是 a month。', 'leaf calendar'],
          ['This flower~這種花|opens~開|only once~只一次|every ten years~每十年', 'SVMM', '這種花每十年只開一次。', '3:each ten year,in every ten year', 'This flower opens only once each ten year.', '「每十年」：every ten years。', 'rosa calendar'],
          ['How often~多久一次|should~應該|I~我|change~換|the soil~泥土', 'MVSVO', '我應該多久換一次泥土？', '0:How many often,How long often', 'How many often should I change the soil?', '問多久一次：how often。', 'glyphpot question'],
          ['The roses~那些玫瑰|need~需要|feeding~施肥|once a week~每週一次', 'SVOM', '那些玫瑰每週要施一次肥。', '2:feed,to feeding', 'The roses need feed once a week.', 'need 加 ing：需要有人替它做。', 'rosa calendar']
        ] },
        { name: '種下去之後', s: [
          ['All you need~你只需要|is~是|sun and water~陽光和水', 'SVC', '你只需要陽光和水。', '0:All what you need,All need you', 'All what you need is sun and water.', '「只需要」：all you need is。', 'sun rain'],
          ['Once planted,~一種下去|the tree~那棵樹|must not be moved~不可以移動', 'MSV', '一種下去，那棵樹就不可以再移動。', '0:Once planting;,Once plant;', 'Once planting, the tree must not be moved.', '樹是被種的：once planted。', 'tree cross'],
          ['The best time~最好的時候|to plant~種植|is~是|after the rain~下雨之後', 'SDVC', '雨後是種植的最好時候。', '1:to planting,for plant', 'The best time to planting is after the rain.', '做一件事的好時候：the best time to。', 'rain check'],
          ['Give~給|the seeds~種子|time~時間|to grow~生長', 'VIOM', '給種子一點時間生長。', '3:growing,to growing', 'Give the seeds time growing.', '給時間去做：time to。', 'hourg leaf'],
          ['Nothing~沒有東西|will grow~會生長|unless you water it~除非你澆水', 'SVM', '不澆水，什麼都長不出來。', '2:unless you do not water it,if you water it not', 'Nothing will grow unless you do not water it.', 'unless（除非）本身已有「不」的意思。', 'rain cross']
        ] }
      ]
    },
    {
      name: '只剩下這個、只好這樣', shape: 'SVOM', plus: 1, idea: '困在山上，說話離不開「只有」。只有雪：nothing but snow。只好回頭：no choice but to turn back。越來越冷：colder and colder，比較級說兩次。',
      ex: 0,
      cmp: [['We had no choice but turning back.', 'We had no choice but to turn back.', '只好做：no choice but to 加動詞。'], ['We ate nothing just rice.', 'We ate nothing but rice.', '「只吃飯」：nothing but。']],
      lessons: [
        { name: '只有這個', s: [
          ['We~我們|had~有|nothing but snow~只有雪|to drink~可以喝', 'SVOM', '除了雪，我們沒有東西可以喝。', '2:nothing else snow,nothing just snow', 'We had nothing else snow to drink.', 'nothing but 就是「只有」。', 'snow cup'],
          ['No one~沒有人|except the guide~除了嚮導|had~有|a map~地圖', 'SDVO', '除了嚮導，沒有人有地圖。', '1:beside the guide,expect the guide', 'No one beside the guide had a map.', '「除了」：except。beside 是在旁邊。', 'map man'],
          ['The only sound~唯一的聲音|was~是|the wind~風聲', 'SVC', '唯一的聲音是風聲。', '0:An only sound,The sound only', 'An only sound was the wind.', '「唯一的」：the only。', 'ear snow'],
          ['Nothing~沒有東西|moved~動|except the clouds~除了雲', 'SVM', '除了雲，什麼都沒有動。', '2:except of the clouds,without the clouds', 'Nothing moved except of the clouds.', 'except 後面直接說，不加 of。', 'cloud mountain'],
          ['There~（有）|was~有|nowhere~沒有地方|left~剩下|to hide~躲', 'SVODM', '已經沒有地方可以躲。', '2:anywhere,no place where', 'There was anywhere left to hide.', '前面沒有 not，就用 nowhere。', 'mountain cross']
        ] },
        { name: '沒有別的辦法', s: [
          ['We~我們|had~有|no choice~沒有選擇|but to turn back~只好回頭', 'SVON', '我們只好回頭。', '3:but turning back,than turn back', 'We had no choice but turning back.', '只好做：no choice but to。', 'mountain arrow'],
          ['There~（有）|was~有|nothing~沒有事|we could do~我們做得到|about the cold~對這種寒冷', 'SVODM', '對這種寒冷，我們無能為力。', '4:for the cold,with cold', 'There was nothing we could do for the cold.', '拿一件事沒辦法：do … about。', 'snow sad'],
          ['We~我們|were left with~最後只剩|one dry sock~一隻乾襪子', 'SVO', '我們最後只剩一隻乾襪子。', '1:left with,were left of', 'We left with one dry sock.', '「最後只剩」：be left with。', 'sock sad'],
          ['They~他們|had to leave~不得不留下|their tent~帳篷|behind~在後面', 'SVOA', '他們不得不把帳篷留下。', '3:after,to behind', 'They had to leave their tent after.', '丟在後面：leave … behind。', 'glyphtent snow'],
          ['We~我們|made do~將就|with one blanket~用一張毯子', 'SVM', '我們用一張毯子將就。', '1:did make,made to do', 'We made to do with one blanket.', '將就用：make do with。', 'bed snow']
        ] },
        { name: '越來越…', s: [
          ['It~（天氣）|got~變得|colder and colder~越來越冷|after dark~天黑後', 'SVCM', '天黑後越來越冷。', '2:cold and colder,more and more cold', 'It got cold and colder after dark.', '比較級說兩次：colder and colder。', 'snow moon'],
          ['The path~小路|became~變得|more and more~越來越|dangerous~危險', 'SVMC', '小路變得越來越危險。', '2:more and most,much and more', 'The path became more and most dangerous.', '長的形容詞：more and more。', 'mountain cross'],
          ['Fewer and fewer people~越來越少人|live~居住|in the village~在村裏', 'SVA', '村裏的人越來越少。', '0:Few and fewer people,Fewer and few people', 'Few and fewer people live in the village.', '兩邊都用比較級：fewer。', 'people home'],
          ['Step by step,~一步一步|we~我們|got nearer~更接近|to the top~山頂', 'MSVA', '我們一步一步接近山頂。', '0:Step to step;,Step and step;', 'Step to step, we got nearer to the top.', '一步接一步：step by step。', 'stairs mountain'],
          ['Little by little,~一點一點|the sky~天空|turned~變成|pink~粉紅色', 'MSVC', '天空慢慢變成粉紅色。', '0:Little and little;,A little by little;', 'Little and little, the sky turned pink.', '一點一點：little by little。', 'sun mountain']
        ] }
      ]
    },
    {
      name: '還剩多少、用光了', shape: 'SVOD', plus: 1, idea: '看着數字，這幾句最常見。還剩：There is one seat left。還要多久：ten minutes to go。用光了：run out of。最後還有「幸好」luckily 和「不然」otherwise。',
      ex: 0,
      cmp: [['We have run out fuel.', 'We have run out of fuel.', '用光什麼，要加 of。'], ['There are two seats leave.', 'There are two seats left.', '「剩下」永遠是 left。']],
      lessons: [
        { name: '還剩多少', s: [
          ['There~（有）|is~有|one seat~一個座位|left~剩下', 'SVOD', '還剩一個座位。', '3:leave,leaving', 'There is one seat leave.', '「剩下」是 left，不會變。', 'chair check'],
          ['How much fuel~多少燃油|do~（問句）|we~我們|have left~還剩', 'OVSV', '我們還剩多少燃油？', '0:How many fuel,How fuel', 'How many fuel do we have left?', '燃油數不到：how much。', 'pplane question'],
          ['We~我們|have~有|ten minutes~十分鐘|to go~還要走', 'SVOD', '還有十分鐘就到。', '3:to going,for go', 'We have ten minutes to going.', '「還剩…才到」：… to go。', 'clock pplane'],
          ['The rest of us~我們其餘的人|stayed~留下|in the plane~在飛機上', 'SVA', '我們其餘的人留在飛機上。', '0:The rest us,Rest of we', 'The rest us stayed in the plane.', '「剩下的人」：the rest of us。', 'pplane people'],
          ['There~（有）|is~有|no time~沒有時間|to lose~浪費', 'SVOD', '沒有時間可以浪費。', '3:to lost,for lose', 'There is no time to lost.', '要快：no time to lose。', 'clock arrow']
        ] },
        { name: '用光了', s: [
          ['We~我們|have run out of~用光了|coffee~咖啡', 'SVO', '咖啡已經喝光了。', '1:have run out,have ran out of', 'We have run out coffee.', '用光什麼：run out of。', 'cup cross'],
          ['The plane~飛機|was running short of~快要用光|fuel~燃油', 'SVO', '飛機的燃油快用光了。', '1:was running short,was run short of', 'The plane was running short fuel.', '不夠什麼：short of。', 'pplane sad'],
          ['The tickets~門票|sold out~賣光|in an hour~一小時內', 'SVM', '門票一小時內賣光了。', '1:were sell out,sold off out', 'The tickets were sell out in an hour.', '「賣光」：sold out。', 'ticket clock'],
          ['I~我|used up~用光|all my leave~我所有假期|in May~在五月', 'SVOM', '我五月就放光了所有假期。', '1:used off,used to', 'I used off all my leave in May.', '用到一點不剩：use up。', 'calendar sad'],
          ['There~（有）|was not~沒有|enough room~足夠的空間|to turn~轉身', 'SVOM', '空間不夠，轉不了身。', '2:enough rooms,room enough of', 'There was not enough rooms to turn.', '「空間」的 room 數不到，不加 s。', 'box arrow']
        ] },
        { name: '幸好、不然', s: [
          ['Luckily,~幸好|nobody~沒有人|was hurt~受傷', 'MSV', '幸好沒有人受傷。', '0:Lucky;,In lucky;', 'Lucky, nobody was hurt.', '說整件事很幸運：luckily。', 'people check'],
          ['Hold on,~抓緊|otherwise~不然|you~你|will fall~會跌倒', 'VMSV', '抓緊，不然你會跌倒。', '1:other ways,or otherwise if', 'Hold on, other ways you will fall.', '「不然」是一個字：otherwise。', 'hand arrow'],
          ['Without the pilot,~沒有那個機師|we~我們|would all have died~全都會死', 'MSV', '沒有那個機師，我們全都活不了。', '2:would all died,will all die', 'Without the pilot, we would all died.', '沒有發生的事：would have 加 died。', 'pplane heart'],
          ['If it had not been for you,~要不是你|I~我|would have missed~會錯過|the flight~班機', 'MSVO', '要不是你，我就錯過班機了。', '0:If it was not you for;,If you had not been for;', 'If it was not you for, I would have missed the flight.', '「要不是」整句記：if it had not been for。', 'ticket heart'],
          ['Everyone~每個人|got off~下機|safely~安全地|in the end~最後', 'SVMM', '最後，每個人都安全下機。', '2:safety,in safe', 'Everyone got off safety in the end.', '形容怎樣下機：safely。', 'pplane check']
        ] }
      ]
    },
    {
      name: '有多舊、裏面有什麼', shape: 'SVC', plus: 1, idea: '說一件古物，先說有多舊：It is 300 years old；放在名詞前面，就變成 a 300-year-old pot。再說裏面和表面有什麼：filled with、covered in、surrounded by。',
      ex: 0,
      cmp: [['It is a 300-years-old bowl.', 'It is a 300-year-old bowl.', '放在名詞前面，year 不加 s。'], ['The box was filled of gold.', 'The box was filled with gold.', '裝滿：filled with；full 才用 of。']],
      lessons: [
        { name: '有多舊', s: [
          ['This pot~這個罐|is~是|300 years old~三百歲', 'SVC', '這個罐有三百年歷史。', '2:300 year old,old 300 years', 'This pot is 300 year old.', '放在 is 後面，years 有 s。', 'pot hourg'],
          ['They~他們|found~找到|a 300-year-old pot~一個三百年的罐', 'SVO', '他們找到一個三百年的罐。', '2:a 300-years-old pot,a pot 300 year old', 'They found a 300-years-old pot.', '放在名詞前面，用 - 連起來，year 不加 s。', 'pot spadex'],
          ['The tomb~那座墳墓|dates back to~追溯到|the year 900~公元 900 年', 'SVO', '那座墳墓是公元 900 年留下來的。', '1:is date back to,dates back', 'The tomb is date back to the year 900.', '由那時留到今天：dates back to。', 'column calendar'],
          ['The ring~那隻戒指|once~曾經|belonged to~屬於|a queen~一個女王', 'SMVO', '那隻戒指曾經屬於一個女王。', '2:was belonged to,was belong to', 'The ring once was belonged to a queen.', 'belong 前面不用 was。', 'ring crown'],
          ['No one~沒有人|knows~知道|what it was used for~它用來做什麼', 'SVN', '沒有人知道它用來做什麼。', '2:what was it used for,what it used for', 'No one knows what was it used for.', '夾在句子裏的問題不倒轉：it was。', 'question bowl']
        ] },
        { name: '裏面和表面', s: [
          ['The box~盒子|was filled with~裝滿|old letters~舊信', 'SVO', '盒子裏裝滿舊信。', '1:was filled of,was fill with', 'The box was filled of old letters.', '裝滿：filled with；full 才用 of。', 'box letter'],
          ['His shoes~他的鞋|were covered in~滿是|mud~泥', 'SVO', '他的鞋滿是泥。', '1:were covered of,were cover in', 'His shoes were covered of mud.', '表面鋪滿：covered in。', 'shoe rain'],
          ['The castle~城堡|is surrounded by~四周是|water~水', 'SVO', '城堡四周都是水。', '1:is surround by,is surrounded of', 'The castle is surround by water.', '被圍着：is surrounded by。', 'column wave'],
          ['The walls~那些牆|are decorated with~裝飾着|blue fish~藍色的魚', 'SVO', '牆上裝飾着藍色的魚。', '1:are decorated of,are decorate with', 'The walls are decorated of blue fish.', '用什麼裝飾：decorated with。', 'fish paint'],
          ['The bag~袋子|contained~裏面有|nothing but sand~只有沙', 'SVO', '袋子裏只有沙。', '1:contained of,was contain', 'The bag contained of nothing but sand.', 'contain 已經是「裏面有」，不加 of。', 'bag hourg']
        ] },
        { name: '找到的經過', s: [
          ['A farmer~一個農民|came across~遇到|the cave~那個山洞|by chance~碰巧', 'SVOM', '一個農民碰巧發現了那個山洞。', '3:in chance,by chances', 'A farmer came across the cave in chance.', '「碰巧」：by chance。', 'man mountain'],
          ['It~（那東西）|had been lying~一直躺着|there~在那裏|for centuries~幾百年', 'SVAM', '它在那裏躺了幾百年。', '1:had been laying,has being lie', 'It had been laying there for centuries.', '「躺」是 lie、lying；lay 是放下。', 'hourg bowl'],
          ['They~他們|had no idea~完全不知道|what they had found~自己找到了什麼', 'SVN', '他們完全不知道自己找到了什麼。', '2:what had they found,what they had find', 'They had no idea what had they found.', '夾在句子裏的問題不倒轉：they had。', 'question spadex'],
          ['What started as a walk~起初只是散步|became~變成|a great discovery~大發現', 'SVO', '起初只是散步，結果成了大發現。', '0:It started as a walk,What starting as a walk', 'It started as a walk became a great discovery.', '前面一截用 what 包起來，才可以做主角。', 'tree star'],
          ['There~（有）|is~有|still a lot~還有很多|to be found~等着被找到', 'SVOD', '還有很多東西等着被發現。', '3:to be find,to being found', 'There is still a lot to be find.', '等人找到：to be found。', 'spadex star']
        ] }
      ]
    },
    {
      name: '假裝、暗中、代表什麼', shape: 'SVN', plus: 1, idea: '間諜故事離不開三件事。假裝：pretend to be、pose as。不讓人知道：in secret、without being seen。暗號：stand for、code for，都是「代表」。',
      ex: 0,
      cmp: [['He pretended being a doctor.', 'He pretended to be a doctor.', '假裝是：pretend to be。'], ['She left without be seen.', 'She left without being seen.', 'without 後面的動詞一定加 ing。']],
      lessons: [
        { name: '假裝', s: [
          ['He~他|pretended~假裝|to be asleep~睡着了', 'SVN', '他假裝睡着了。', '2:being asleep,be asleep', 'He pretended being asleep.', '假裝怎樣：pretend to be。', 'bed man'],
          ['She~她|posed as~假扮成|a cleaner~清潔工人', 'SVO', '她假扮成清潔工人。', '1:posed like,posed for', 'She posed like a cleaner.', '扮成某種人：pose as。', 'broom woman'],
          ['They~他們|acted~表現得|as if they had never met~好像從沒見過面', 'SVM', '他們表現得好像從沒見過面。', '2:as if they have never meet,like they never meeting', 'They acted as if they have never meet.', '好像從沒做過：as if they had never met。', 'people cross'],
          ['She~她|was~是|nothing like~一點也不像|her photo~她的照片', 'SVCO', '她本人一點也不像照片。', '2:not like nothing,nothing as', 'She was nothing as her photo.', '完全不像：nothing like。', 'photo question'],
          ['Do not let on~不要透露|to anyone~給任何人|that you know~你知道了', 'VIN', '別讓任何人看出你已經知道。', '0:Do not let,Do not let out on', 'Do not let to anyone that you know.', '「說漏嘴」：let on。', 'speech cross']
        ] },
        { name: '暗中做', s: [
          ['They~他們|met~見面|in secret~秘密地|every Friday~每個星期五', 'SVMM', '他們每個星期五秘密見面。', '2:in secrets,with secret', 'They met in secrets every Friday.', '暗中：in secret，不加 s。', 'moon people'],
          ['She~她|left~離開|without being seen~沒有被人看見', 'SVM', '她離開時，沒有人看見。', '2:without be seen,without seeing', 'She left without be seen.', '「沒有被…」：without being。', 'door glasses'],
          ['We~我們|spoke~說話|in whispers~低聲|so that no one would hear~免得有人聽見', 'SVMM', '我們低聲說話，免得有人聽見。', '3:for no one would hear,so no one that hear', 'We spoke in whispers for no one would hear.', '說目的：so that 加 would。', 'ear speech'],
          ['He~他|slipped~偷偷塞|the key~鑰匙|into my hand~到我手裏', 'SVOA', '他偷偷把鑰匙塞到我手裏。', '1:was slipped,slipping', 'He was slipped the key into my hand.', 'slipped 是他自己做的，不用 was。', 'key hand'],
          ['I~我|caught~撞見|him~他|reading my letters~在看我的信', 'SVON', '我撞見他在看我的信。', '3:to read my letters,read my letters', 'I caught him to read my letters.', '撞見人在做：catch 人，動詞加 ing。', 'letter man']
        ] },
        { name: '代表什麼', s: [
          ['What~什麼|does~（問句）|this sign~這個記號|stand for~代表', 'OVSV', '這個記號代表什麼？', '3:stands for,standing for', 'What does this sign stands for?', '有 does 幫忙，stand 不加 s。', 'sign question'],
          ['Cake~蛋糕|was code for~是…的暗號|money~錢', 'SVO', '「蛋糕」是錢的暗號。', '1:was code of,was coding', 'Cake was code of money.', '什麼的暗號：code for。', 'cake money'],
          ['By "soon"~說「很快」的時候|he~他|meant~意思是|next year~明年', 'MSVO', '他說的「很快」，意思是明年。', '0:In "soon",Of "soon"', 'In "soon" he meant next year.', '「說這個字的時候」：by。', 'speech calendar'],
          ['His smile~他的笑容|gave~（出賣）|him~他|away~出賣了', 'SVOM', '他的笑容出賣了他。', '3:out,off', 'His smile gave him out.', '露出馬腳：give … away。', 'smile man'],
          ['There~（有）|is~有|more to this~這件事不止|than meets the eye~表面看到的', 'SVCM', '事情沒有表面那麼簡單。', '3:than meet the eye,that meets the eye', 'There is more to this than meet the eye.', '整句記：more … than meets the eye。', 'glasses question']
        ] }
      ]
    },
    /* 第十六程「大人的世界」 */
    {
      name: '誰管誰、誰升職', shape: 'SVO', plus: 1, idea: '在大公司，先要知道誰管誰：向他匯報是 report to，負責一件事是 be in charge of。然後看人事變動：升職 be promoted to，退下來 step down，接手 take over from。',
      ex: 0,
      cmp: [['I report with Ms Chan.', 'I report to Ms Chan.', '向上司匯報：report to。'], ['She was promoted as manager.', 'She was promoted to manager.', '升到哪個職位：promoted to。']],
      lessons: [
        { name: '誰管誰', s: [
          ['Everyone~人人|in Sales~在銷售部|reports to~向…匯報|Mr Marsh~Marsh 先生', 'SDVO', '銷售部人人都向 Marsh 先生匯報。', '2:reports with,is reporting for', 'Everyone in Sales reports with Mr Marsh.', '向誰匯報，用 to。', 'people boss'],
          ['Who~誰|is~是|in charge of~負責|this project~這個項目', 'SVCO', '這個項目由誰負責？', '2:in charge for,on charge of', 'Who is in charge for this project?', '負責：in charge of，三個字一起記。', 'question list'],
          ['Ivy~Ivy|is responsible for~負責|the money~錢', 'SVO', 'Ivy 負責管錢。', '1:is responsible of,has responsible for', 'Ivy is responsible of the money.', '負責什麼：responsible for。', 'woman money'],
          ['The team~那個小組|works under~在…之下工作|a new manager~新經理', 'SVO', '那個小組由新經理帶領。', '1:works below,works down', 'The team works below a new manager.', '在誰手下工作：under。', 'people boss'],
          ['My boss~我上司|has~有|a boss~上司|too~也', 'SVOM', '我的上司也有上司。', '3:either,to', 'My boss has a boss either.', '「也有」用 too，「也沒有」才用 either。', 'boss arrow']
        ] },
        { name: '由什麼組成', s: [
          ['The group~集團|consists of~由…組成|five companies~五間公司', 'SVO', '集團由五間公司組成。', '1:is consisted of,consists', 'The group is consisted of five companies.', 'consist of 不用 be。', 'building list'],
          ['This shop~這間店|belongs to~屬於|a large chain~一個大集團', 'SVO', '這間店屬於一個大連鎖集團。', '1:is belong to,belongs with', 'This shop is belong to a large chain.', 'belong 是動詞，前面不加 is。', 'shop building'],
          ['Half of the staff~一半員工|work~工作|from home~在家', 'SVA', '一半員工在家工作。', '1:works,working', 'Half of the staff works from home.', '一半的人是很多人：work。', 'home people'],
          ['The board~董事會|is made up of~由…組成|twelve members~十二位成員', 'SVO', '董事會由十二位成員組成。', '1:is made up from,makes up of', 'The board is made up from twelve members.', '由誰組成：made up of。', 'people table'],
          ['Our branch~我們分店|is~是|the smallest~最小的|of all~所有之中', 'SVCM', '所有分店之中，我們最小。', '2:the most small,smallest one', 'Our branch is the most small of all.', '短的形容詞加 -est：smallest。', 'shop scale']
        ] },
        { name: '升職、換人', s: [
          ['She~她|was promoted to~升職做|head of Finance~財務部主管', 'SVC', '她升職做財務部主管。', '1:was promoted as,promoted to', 'She was promoted as head of Finance.', '升到哪個職位：promoted to。', 'woman arrow'],
          ['He~他|stepped down~退下來|as chairman~主席一職|last week~上星期', 'SVCM', '他上星期辭去主席一職。', '1:stepped off,stepped under', 'He stepped off as chairman last week.', '由高位退下來：step down。', 'man stairs'],
          ['Rosa~Rosa|will take over from~將接替|him~他|in June~六月', 'SVOM', 'Rosa 六月會接替他。', '1:will take over,will take on from', 'Rosa will take over him in June.', '由誰手上接過來：take over from。', 'woman calendar'],
          ['They~他們|appointed~委任|a new deputy~新副手|on Monday~星期一', 'SVOM', '他們星期一委任了新副手。', '1:appointed to,were appointed', 'They appointed to a new deputy on Monday.', '委任誰：appoint 後面直接說人。', 'hand man'],
          ['Nobody~沒有人|has replaced~接替|Mr Bell~Bell 先生|yet~還', 'SVOM', '還沒有人接替 Bell 先生。', '3:already,still', 'Nobody has replaced Mr Bell already.', '「還沒有」：yet 放最後。', 'question chair']
        ] }
      ]
    },
    {
      name: '幾組幾次、怎樣動', shape: 'VOM', plus: 1, idea: '做運動的說明，由動詞開始：Lift、Bend、Hold。然後說做多少次（three sets of ten），最後說姿勢：保持怎樣用 with your back straight，不要怎樣用 without bending。',
      ex: 0,
      cmp: [['Do three set of ten.', 'Do three sets of ten.', '多於一組：sets。'], ['Lift it without to bend your back.', 'Lift it without bending your back.', 'without 後面的動詞加 ing。']],
      lessons: [
        { name: '幾組幾次', s: [
          ['Do~做|three sets of ten~三組、每組十次', 'VO', '做三組，每組十次。', '1:three set of ten,ten of three sets', 'Do three set of ten.', '先說幾組，of 後面說每組幾次。', 'dumbx list'],
          ['Rest~休息|for a minute~一分鐘|between sets~每組之間', 'VMM', '每組之間休息一分鐘。', '2:between of sets,in the between', 'Rest for a minute between of sets.', 'between 後面直接說東西。', 'clock dumbx'],
          ['Repeat~重複|on the other side~在另一邊', 'VA', '換另一邊再做。', '1:in another side,at other side', 'Repeat in another side.', '只有兩邊，另一邊就是 the other side。', 'redo arrow'],
          ['Try~嘗試|to do~做|one more~多一次|each week~每星期', 'VNOM', '每星期嘗試多做一次。', '2:one another,more one', 'Try to do more one each week.', '「多一次」：one more，數目放前面。', 'arrow calendar'],
          ['Work your way~一步一步去到|up to~直到|fifty~五十下', 'VAO', '慢慢增加到五十下。', '1:up for,on to', 'Work your way up for fifty.', '由少到多：work your way up to。', 'stairs arrow']
        ] },
        { name: '姿勢怎樣', s: [
          ['Stand~站|with your feet apart~雙腳分開', 'VM', '雙腳分開站立。', '1:with your feet part,with apart feet', 'Stand with your feet part.', '樣子放在東西後面：feet apart。', 'man arrow'],
          ['Lift~舉起|the bar~橫桿|without bending~不要彎|your back~你的背', 'VOMO', '舉起橫桿，背不要彎。', '2:without bend,without to bend', 'Lift the bar without bend your back.', 'without 加 ing。', 'dumbx cross'],
          ['Breathe out~呼氣|as you push up~向上推時', 'VM', '向上推時呼氣。', '1:as you are push up,like you push up', 'Breathe out like you push up.', '「一邊…一邊」：as。', 'wave arrow'],
          ['Keep~保持|your arms~雙臂|straight~伸直|at all times~全程', 'VOCM', '全程保持雙臂伸直。', '2:straightly,to straight', 'Keep your arms straightly at all times.', '保持怎樣，用形容詞：straight。', 'hand clock'],
          ['Lower~放低|your body~身體|until your chest~直到胸口|touches~碰到|the floor~地面', 'VOSVO', '身體放低，直到胸口碰到地面。', '3:will touch,touch', 'Lower your body until your chest will touch the floor.', 'until 後面用現在式。', 'arrow man']
        ] },
        { name: '越來越有力', s: [
          ['It~它|gets easier~變得容易|every week~每星期', 'SVM', '每星期都會容易一點。', '1:gets more easy,gets easily', 'It gets more easy every week.', 'easy 變 easier，不用 more。', 'calendar smile'],
          ['By the end of~到…結束|the month,~這個月|I~我|could run~跑得到|a mile~一英里', 'MMSVO', '到了月底，我跑得到一英里。', '0:At the end,Until the end of', 'Until the end of the month, I could run a mile.', '到那時已經做到：by the end of。', 'calendar run'],
          ['She~她|is~是|twice as strong~強壯一倍|as last year~比去年', 'SVCM', '她比去年強壯一倍。', '2:two times strong,twice strong', 'She is twice strong as last year.', '一倍：twice as … as。', 'dumbx woman'],
          ['Little by little,~一點一點|the pain~痛|went away~消失了', 'MSV', '痛楚一點一點地消失了。', '0:Little and little;,Little for little;', 'Little and little, the pain went away.', '慢慢地：little by little。', 'plus smile'],
          ['The more~越多|you train,~你訓練|the better~越好|you sleep~你睡', 'MSMS', '越多訓練，睡得越好。', '2:better,the best', 'The more you train, better you sleep.', '越…越…：兩邊都要有 the。', 'dumbx bed']
        ] }
      ]
    },
    {
      name: '喜歡、合拍、分開', shape: 'SVO', plus: 1, idea: '感情的動詞，後面那個小字不可以換：愛上 fall for，合得來 get along with，分手 break up with。說兩個人的關係，就用 each other 和 have … in common。',
      ex: 0,
      cmp: [['I broke up to him.', 'I broke up with him.', '跟誰分手：with。'], ['We have many things common.', 'We have a lot in common.', '有很多相同：in common。']],
      lessons: [
        { name: '有感覺了', s: [
          ['He~他|fell for~愛上了|the girl next door~隔壁的女孩', 'SVO', '他愛上了隔壁的女孩。', '1:fell to,fell down', 'He fell to the girl next door.', '愛上一個人：fall for。', 'man rosa'],
          ['I~我|have feelings~有感覺|for someone~對某個人|at work~在工作的地方', 'SVMA', '我對公司裏一個人有好感。', '2:to someone,with someone', 'I have feelings to someone at work.', '對誰有感覺：feelings for。', 'heartx building'],
          ['She~她|is~是|really into~很喜歡|him~他', 'SVCO', '她真的很喜歡他。', '2:really in,real into', 'She is really in him.', '口語：很喜歡，be into。', 'woman heartx'],
          ['It~（這件事）|was~是|love~愛|at first sight~第一眼', 'SVCM', '那是一見鍾情。', '3:in first sight,at first see', 'It was love in first sight.', '一見鍾情：at first sight。', 'eye heartx'],
          ["We~我們|can't stop~停不了|thinking about~想着|each other~對方", 'SVOO', '我們不停想着對方。', '2:to think about,think about', "We can't stop to think about each other.", "停不了做：can't stop 加 ing。", 'people heartx']
        ] },
        { name: '合得來', s: [
          ['We~我們|get along~合得來|with each other~和對方|very well~非常好', 'SVMM', '我們相處得很好。', '3:very good,much good', 'We get along with each other very good.', '說怎樣相處，用 well。', 'people smile'],
          ['They~他們|have~有|a lot~很多|in common~相同', 'SVOC', '他們有很多相同的地方。', '3:in commons,for common', 'They have a lot in commons.', '有相同的地方：have … in common。', 'people bridge'],
          ['We~我們|hit it off~一拍即合|right away~馬上', 'SVM', '我們一見面就很投契。', '1:hit off it,hit it up', 'We hit off it right away.', '一見就投契：hit it off，次序不變。', 'spark hand'],
          ['What~什麼|do~（問）|you two~你們兩個|do for fun~做來開心', 'OVSV', '你們兩個平日有什麼娛樂？', '3:do for funny,make for fun', 'What do you two do for funny?', '為了開心：for fun。', 'question ball'],
          ['He~他|makes~令|me~我|laugh~笑', 'SVOC', '他會逗我笑。', '3:to laugh,laughing', 'He makes me to laugh.', '令人做：make 人 加動詞原形。', 'smile mic']
        ] },
        { name: '分開之後', s: [
          ['She~她|broke up with~和…分手|him~他|by text~用短訊', 'SVOM', '她用短訊跟他分手。', '1:broke up to,broke down with', 'She broke up to him by text.', '跟誰分手：break up with。', 'phone sad'],
          ['We~我們|simply grew apart~只是慢慢疏遠', 'SV', '我們只是慢慢疏遠了。', '1:simply grew part,simply grew away of', 'We simply grew part.', '一點一點分開：grow apart。', 'people arrow'],
          ['He~他|is still not over~還未忘記|her~她', 'SVO', '他仍然放不下她。', '1:is still not after,does still not over', 'He is still not after her.', '放下一個人：be over someone。', 'sad heartx'],
          ["It~（這件事）|is~是|nobody's fault~不是誰的錯", 'SVC', '這不是誰的錯。', '2:nobody fault,no one fault', 'It is nobody fault.', "誰的，要加 's：nobody's。", 'hand cross'],
          ['They~他們|have stayed~保持|friends~朋友|ever since~從此', 'SVCM', '他們從此一直是朋友。', '3:since ever,ever from', 'They have stayed friends since ever.', '「從那時起一直」：ever since。', 'people hand']
        ] }
      ]
    },
    {
      name: '下指令、能不能', shape: 'VAO', plus: 1, idea: '對 AI 說話，就像寫一張清楚的便條。第一句說它要扮誰（Act as），第二句說做什麼，第三句說限制（no more than）。看它的能力就看 can、be capable of 和 be unable to。',
      ex: 0,
      cmp: [['Act like as a teacher.', 'Act as a teacher.', '扮演：act as，不用 like。'], ['It is capable to write songs.', 'It is capable of writing songs.', 'capable 後面是 of 加 ing。']],
      lessons: [
        { name: '下指令', s: [
          ['Act~扮演|as a job interviewer~做面試官', 'VC', '請扮演面試官。', '1:as job interviewer,like as a job interviewer', 'Act as job interviewer.', '一個人，前面要有 a。', 'speech letter'],
          ['Explain~解釋|this contract~這份合約|as if I were ten~當我只有十歲', 'VOM', '解釋這份合約，當我只有十歲。', '2:like I am a ten,as if I were ten year', 'Explain this contract as if I were ten year.', '當我是…：as if I were ten。', 'question kid'],
          ['Write~寫|it~它|in no more than~不超過|fifty words~五十個字', 'VOMO', '用不超過五十個字寫出來。', '2:in not more that,in no much than', 'Write it in not more that fifty words.', '「不超過」：no more than。', 'pen scale'],
          ['Give~給|me~我|three ideas,~三個主意|not ten~不是十個', 'VIOM', '給我三個主意，不要十個。', '3:no ten,not a ten', 'Give me three ideas, no ten.', '「不是十個」：not ten。', 'bulb list'],
          ['Rewrite~改寫|this email~這封電郵|in a friendlier tone~用友善一點的語氣', 'VOM', '用友善一點的語氣改寫這封電郵。', '2:in a more friend tone,with friendly more tone', 'Rewrite this email in a more friend tone.', 'friendly 的比較級是 friendlier。', 'mail smile']
        ] },
        { name: '能和不能', s: [
          ['This tool~這個工具|is capable of~有能力|writing songs~寫歌', 'SVO', '這個工具懂得寫歌。', '1:is capable to,is capable for', 'This tool is capable to writing songs.', '有能力做：capable of 加 ing。', 'record brain'],
          ['It~它|is unable to~不能|see~看見|your screen~你的屏幕', 'SVVO', '它看不到你的屏幕。', '1:is unable of,unables to', 'It is unable of see your screen.', '不能做：unable to 加動詞。', 'eye cross'],
          ['It~它|was trained~受過訓練|to answer~回答|politely~有禮貌地', 'SVNM', '它受過訓練，會有禮貌地回答。', '3:polite,with politely', 'It was trained to answer polite.', '怎樣回答，用 -ly：politely。', 'brain speech'],
          ['It~它|tends to~往往會|make things up~作故事', 'SVV', '它往往會自己編造。', '1:tends,is tend to', 'It is tend to make things up.', '往往會：tend to，前面不加 is。', 'pen question'],
          ['No machine~沒有機器|can do~做得到|all of this~全部這些|for you~替你', 'SVOM', '沒有機器能替你做好這一切。', '1:can not do,can to do', 'No machine can not do all of this for you.', '前面已經有 no，後面不再加 not。', 'record cross']
        ] },
        { name: '自己查清楚', s: [
          ['Double-check~再核對|the names~名字|before you send it~寄出之前', 'VOM', '寄出之前，再核對一次名字。', '2:before you will send it,before send it', 'Double-check the names before you will send it.', 'before 後面說將來，用現在式。', 'check mail'],
          ['Ask~問|where~哪裏|the numbers~數字|came from~來自', 'VOSV', '要問清楚數字從哪裏來。', '3:came,did come from', 'Ask where the numbers did come from.', '句子中間的問題，不用 did。', 'question graph'],
          ['Do not rely on~不要依靠|a single source~單一來源', 'VO', '不要只靠一個來源。', '0:Do not rely,Do not rely of', 'Do not rely of a single source.', '依靠：rely on。', 'news cross'],
          ['The answer~答案|may sound~可能聽起來|right~正確|and still be wrong~但仍然是錯', 'SVCC', '答案可能聽起來對，但仍然是錯的。', '2:rightly,to be right', 'The answer may sound rightly and still be wrong.', 'sound 後面用形容詞：right。', 'ear cross'],
          ['Whether it is true~是不是真的|is~是|up to you~由你|to find out~查明', 'SVCN', '是真是假，要由你去查明。', '2:on you,up for you', 'Whether it is true is on you to find out.', '由你負責：up to you。', 'lens question']
        ] }
      ]
    },
    {
      name: '相信、守規矩、代表', shape: 'SVO', plus: 1, idea: '相信一件事是真的，用 believe in。去別人的寺廟和教堂，牌子會很客氣：Please refrain from（請不要）。說一樣東西有什麼意義，用 a symbol of 和 in memory of。',
      ex: 0,
      cmp: [['She believes to angels.', 'She believes in angels.', '相信有天使：believe in。'], ['Please refrain to talk.', 'Please refrain from talking.', 'refrain from 加 ing：請不要。']],
      lessons: [
        { name: '相信', s: [
          ['My aunt~我姨母|believes in~相信有|angels~天使', 'SVO', '我姨母相信有天使。', '1:believes to,believes on', 'My aunt believes to angels.', '相信某樣東西存在：believe in。', 'woman spark'],
          ['They~他們|have~有|great faith~很大信心|in their doctor~對他們的醫生', 'SVOM', '他們非常信任自己的醫生。', '3:to their doctor,for their doctor', 'They have great faith to their doctor.', '對誰有信心：faith in。', 'plus hand'],
          ['The mountain~那座山|is considered~被視為|holy~神聖', 'SVC', '那座山被視為神聖。', '1:is considering,considers', 'The mountain is considering holy.', '「被人認為」：is considered。', 'mountain spark'],
          ['Many people~很多人|pray~祈禱|five times a day~一天五次', 'SVM', '很多人一天祈禱五次。', '2:five time a day,five times in day', 'Many people pray five time a day.', '多於一次：times。', 'clock people'],
          ['He~他|does not follow~不信奉|any religion~任何宗教', 'SVO', '他沒有宗教信仰。', '2:no religion,some religion', 'He does not follow no religion.', '前面有 not，後面用 any。', 'man question']
        ] },
        { name: '請守規矩', s: [
          ['Please refrain from~請不要|taking photos~拍照|inside~在裏面', 'VOA', '在裏面請不要拍照。', '1:take photos,to take photos', 'Please refrain from take photos inside.', 'refrain from 後面加 ing。', 'cam cross'],
          ['Visitors~訪客|are asked~請|to remain silent~保持安靜', 'SVN', '請訪客保持安靜。', '2:to remain silently,remain silent', 'Visitors are asked to remain silently.', '保持怎樣，用形容詞：silent。', 'people ear'],
          ['Shoes~鞋|must be left~必須放在|at the entrance~入口', 'SVA', '鞋必須放在入口。', '1:must left,must be leave', 'Shoes must left at the entrance.', '鞋是「被放」：must be left。', 'shoe door'],
          ['Cover~蓋住|your shoulders~你的肩膀|out of respect~出於尊重', 'VOM', '為表尊重，請蓋住肩膀。', '2:for respect of,out from respect', 'Cover your shoulders out from respect.', '出於尊重：out of respect。', 'shirt hand'],
          ['You~你|are welcome to~歡迎|join us~加入我們|for tea~喝茶', 'SVVM', '歡迎跟我們一起喝茶。', '1:are welcomed to,are welcome for', 'You are welcomed to join us for tea.', '歡迎你做：welcome to，沒有 d。', 'cup people']
        ] },
        { name: '代表什麼', s: [
          ['The white bird~白鳥|is a symbol of~象徵|peace~和平', 'SVO', '白鳥象徵和平。', '1:is symbol of,is a symbol to', 'The white bird is symbol of peace.', '一個象徵：前面要有 a。', 'bird leaf'],
          ['The candle~蠟燭|was lit~點起|in memory of~紀念|her brother~她哥哥', 'SVMO', '點這枝蠟燭，是為了紀念她哥哥。', '2:in memory for,on memory of', 'The candle was lit in memory for her brother.', '紀念誰：in memory of。', 'candle photo'],
          ['Red~紅色|stands for~代表|good luck~好運|in this culture~在這個文化', 'SVOA', '在這個文化裏，紅色代表好運。', '1:stands at,is stand for', 'Red stands at good luck in this culture.', '代表：stand for。', 'pack smile'],
          ['The festival~節日|marks~標誌|the end of winter~冬天結束', 'SVO', '這個節日標誌着冬天結束。', '1:marks for,is mark', 'The festival marks for the end of winter.', '標誌着：mark 後面直接說。', 'calendar snow'],
          ['The story~故事|has been passed down~傳下來|for centuries~幾百年', 'SVM', '這個故事流傳了幾百年。', '1:has passed down,has been pass down', 'The story has been pass down for centuries.', '故事是「被傳」：has been passed down。', 'oldbook people']
        ] }
      ]
    },
    {
      name: '開戰、停火、重建', shape: 'SVM', plus: 1, idea: '戰爭新聞有三段：怎樣開始（war broke out）、怎樣停（agreed to a ceasefire）、之後怎樣（rebuild、be reunited with）。先看動詞，就知道故事去到哪一段。',
      ex: 0,
      cmp: [['War was broken out in 1914.', 'War broke out in 1914.', '戰爭自己爆發：不用 was。'], ['The two sides are in peace now.', 'The two sides are at peace now.', '處於和平：at peace。']],
      lessons: [
        { name: '怎樣開始', s: [
          ['War~戰爭|broke out~爆發|in the summer~在夏天', 'SVM', '戰爭在夏天爆發。', '1:was broken out,broke up', 'War was broken out in the summer.', '戰爭自己爆發：broke out。', 'news fire'],
          ['The two countries~兩國|went to war~開戰|over a river~為了一條河', 'SVM', '兩國為了一條河開戰。', '1:went to the wars,go war', 'The two countries went to the wars over a river.', '開戰：go to war，不加 the。', 'map wave'],
          ['Thousands~幾千人|were forced to~被迫|flee~逃走|their homes~他們的家', 'SVVO', '幾千人被迫逃離家園。', '1:forced to,were force to', 'Thousands forced to flee their homes.', '「被迫」：were forced to。', 'home people'],
          ['They~他們|fought for~為…而戰|their freedom~他們的自由', 'SVO', '他們為自由而戰。', '1:fought to,fighted for', 'They fought to their freedom.', '為了什麼而戰：fight for。', 'flag hand'],
          ['The army~軍隊|took control of~控制了|the bridge~那座橋', 'SVO', '軍隊控制了那座橋。', '1:took control,took control on', 'The army took control on the bridge.', '控制了什麼：take control of。', 'bridge flag']
        ] },
        { name: '怎樣停火', s: [
          ['Both sides~雙方|agreed to~同意|a ceasefire~停火', 'SVO', '雙方同意停火。', '1:agreed,agreed for', 'Both sides agreed for a ceasefire.', '同意一件事：agree to。', 'hand letter'],
          ['The soldiers~士兵|laid down~放下|their arms~武器', 'SVO', '士兵放下了武器。', '1:lay down of,lied down', 'The soldiers lied down their arms.', '放下東西，過去式是 laid。', 'flag check'],
          ['The war~戰爭|came to an end~結束|at last~終於', 'SVM', '戰爭終於結束了。', '1:came to end,came at an end', 'The war came to end at last.', '結束：come to an end，要有 an。', 'clock leaf'],
          ['The two sides~雙方|have been~一直|at peace~和平|ever since~從此', 'SVCM', '雙方從此一直和平共處。', '2:in peace,on peace', 'The two sides have been in peace ever since.', '兩國處於和平：at peace。', 'leaf hand'],
          ['Peace~和平|did not come~沒有來|until 1953~直到 1953 年', 'SVM', '直到 1953 年，和平才來到。', '1:did not came,came not', 'Peace did not came until 1953.', 'did not 後面用原形：come。', 'calendar leaf']
        ] },
        { name: '之後怎樣', s: [
          ['Millions~幾百萬人|lost~失去|their lives~性命', 'SVO', '幾百萬人失去性命。', '2:their life,the live', 'Millions lost their life.', '很多人，很多條命：lives。', 'candle people'],
          ['She~她|was reunited with~重逢|her brother~她的弟弟|after 60 years~六十年後', 'SVOM', '六十年後，她跟弟弟重逢。', '1:reunited to,was reunited to', 'She was reunited to her brother after 60 years.', '跟誰重逢：reunited with。', 'people heartx'],
          ['They~他們|rebuilt~重建|the city~城市|brick by brick~一磚一磚', 'SVOM', '他們一磚一瓦重建城市。', '3:brick and brick,bricks by bricks', 'They rebuilt the city bricks by bricks.', '一塊一塊：brick by brick。', 'building hand'],
          ['Every year,~每年|people~人們|pay tribute to~向…致敬|the dead~死者', 'MSVO', '每年，人們都會悼念死者。', '2:pay tribute for,give tribute', 'Every year, people pay tribute for the dead.', '向誰致敬：pay tribute to。', 'candle calendar'],
          ['We~我們|must never let~絕不可讓|this~這件事|happen again~再發生', 'SVOV', '我們絕不可讓這件事再發生。', '3:to happen again,happened again', 'We must never let this to happen again.', '讓它發生：let 後面用原形。', 'cross fire']
        ] }
      ]
    },
    /* 第十七程「幕後的世界」 */
    {
      name: '改編自、背景在、誰演誰', shape: 'SVO', plus: 1, idea: '說一套戲，先說它由什麼來（is based on）、在哪裏發生（is set in）、講誰（is about），再說誰演誰：plays the queen，後面直接說角色，不用加 as。',
      ex: 0,
      cmp: [['The film is based of a true story.', 'The film is based on a true story.', '由什麼改編：based on。'], ['She plays as the queen.', 'She plays the queen.', '演哪個角色：play 後面直接說。']],
      lessons: [
        { name: '一套戲講什麼', s: [
          ['The film~這套戲|is based on~改編自|a true story~真人真事', 'SVO', '這套戲改編自真人真事。', '1:is based of,bases on', 'The film is based of a true story.', '由什麼改編：based on。', 'film book'],
          ['The story~故事|is set in~背景在|a small village~一條小村', 'SVA', '故事發生在一條小村。', '1:sets in,is set at', 'The story sets in a small village.', '背景在哪裏：is set in，要有 is。', 'book home'],
          ['The first scene~第一場|takes place~發生|at night~在晚上', 'SVM', '第一場戲在晚上發生。', '1:is taken place,takes places', 'The first scene is taken place at night.', '事情自己發生：takes place，不加 is。', 'film moon'],
          ['It~它|tells the story of~講述…的故事|two sisters~兩姊妹', 'SVO', '它講述兩姊妹的故事。', '1:says the story of,tells story of', 'It says the story of two sisters.', '講故事用 tell，不用 say。', 'book people'],
          ['The film~這套戲|is about~講的是|a dog~一隻狗|who can drive~會開車的', 'SVOD', '這套戲講一隻會開車的狗。', '3:who can drives,which can drives', 'The film is about a dog who can drives.', 'can 後面用原形：drive。', 'dog car']
        ] },
        { name: '誰演誰、誰執導', s: [
          ['She~她|plays~飾演|the queen~女王|in this film~在這套戲裏', 'SVOA', '她在這套戲裏飾演女王。', '1:plays as,acts for', 'She plays as the queen in this film.', '演哪個角色：play 後面直接說。', 'woman crown'],
          ['He~他|stars as~主演|a tired detective~一個疲倦的偵探', 'SVO', '他主演一個疲倦的偵探。', '1:is starred,stars for', 'He is starred a tired detective.', '主演哪個角色：star as。', 'star man'],
          ['The film~這套戲|was directed by~由…執導|her son~她兒子', 'SVO', '這套戲由她兒子執導。', '1:was directed from,directed by', 'The film was directed from her son.', '由誰執導：directed by。', 'film boss'],
          ['The part of the king~國王這個角色|went to~落在|an unknown actor~一個沒有名氣的演員', 'SVO', '國王這個角色，給了一個沒有名氣的演員。', '1:gone to,went for', 'The part of the king gone to an unknown actor.', '角色給了誰：went to。', 'crown man'],
          ['Nobody~沒有人|knew~知道|that the tears were real~眼淚是真的', 'SVN', '沒有人知道眼淚是真的。', '2:that the tears was real,that the tear are real', 'Nobody knew that the tears was real.', '眼淚不止一滴：tears were。', 'sad question']
        ] },
        { name: '在片場', s: [
          ['We~我們|are shooting~正在拍|the last scene~最後一場|today~今天', 'SVOM', '我們今天拍最後一場。', '1:are shoot,shooting', 'We are shoot the last scene today.', '正在拍：are shooting。', 'film calendar'],
          ['Everyone~人人|must be~必須|ready~準備好|by six~六點前', 'SVCM', '六點前，人人都要準備好。', '3:until six,till six', 'Everyone must be ready until six.', '最遲六點：by。until 是一直到六點。', 'clock people'],
          ['They~他們|had to shoot~要拍|it~它|twelve times~十二次', 'SVOM', '他們要拍十二次。', '1:had to shot,must to shoot', 'They had to shot it twelve times.', 'had to 後面用原形：shoot。', 'film sad'],
          ['Turn off~關掉|your phones~你們的電話|on set~在片場', 'VOA', '在片場請關掉電話。', '0:Close,Turn out', 'Close your phones on set.', '關電器用 turn off，不用 close。', 'phone cross'],
          ['The film~這套戲|comes out~上映|in May~五月', 'SVM', '這套戲五月上映。', '1:is come out,comes up', 'The film is come out in May.', '上映：come out，前面不加 is。', 'film calendar']
        ] }
      ]
    },
    {
      name: '主修、交功課、合不合格', shape: 'SVO', plus: 1, idea: '讀書的動詞，很多都拖着一個小字：主修 major in、報讀 sign up for、交功課 hand in、退學 drop out of、畢業 graduate from。小字掉了，意思就變了。',
      ex: 0,
      cmp: [['She is majoring biology.', 'She is majoring in biology.', '主修什麼：major in。'], ['Hand your essays by Friday.', 'Hand in your essays by Friday.', '交功課：hand in，in 不可以少。']],
      lessons: [
        { name: '選科', s: [
          ['She~她|is majoring in~主修|biology~生物', 'SVO', '她主修生物。', '1:is majoring,majors at', 'She is majoring biology.', '主修什麼：major in。', 'woman flask'],
          ['I~我|signed up for~報讀了|a night class~夜間課程', 'SVO', '我報讀了夜間課程。', '1:signed up,signed for up', 'I signed up a night class.', '報讀什麼：sign up for。', 'pen moon'],
          ['He~他|dropped out of~中途退出|university~大學|last year~去年', 'SVOM', '他去年中途退學。', '1:dropped out,dropped off', 'He dropped out university last year.', '由哪裏退出：drop out of。', 'door man'],
          ['This course~這門課|is open to~開放給|beginners~初學者', 'SVO', '這門課歡迎初學者。', '1:is opened to,opens', 'This course is opened to beginners.', 'open 這裏是形容詞，不加 ed。', 'book door'],
          ['You~你|do not need~不需要|any experience~任何經驗', 'SVO', '你不需要任何經驗。', '1:are not need,do not needs', 'You are not need any experience.', 'need 是動詞，說「不」用 do not。', 'smile check']
        ] },
        { name: '交功課', s: [
          ['Hand in~交|your essays~你們的論文|by Friday~星期五前', 'VOM', '星期五前交論文。', '0:Hand,Hand on', 'Hand your essays by Friday.', '交功課：hand in，in 不可以少。', 'letter calendar'],
          ['The essay~論文|is~是|due~到期|at midnight~午夜', 'SVCM', '論文午夜截止。', '2:dead,dued', 'The essay is dead at midnight.', '到期要交：due。dead 是死了。', 'clock letter'],
          ['I~我|asked for~要求|more time~多一點時間', 'SVO', '我要求多一點時間。', '1:asked,asked about', 'I asked more time.', '開口要東西：ask for。', 'clock hand'],
          ['She~她|is working on~正在寫|her final paper~她的期末論文', 'SVO', '她正在寫期末論文。', '1:is working,is working in', 'She is working her final paper.', '正在做哪一份：work on。', 'woman pen'],
          ['Put~加上|quotation marks~引號|around her words~在她的話前後', 'VOA', '在她的原話前後加上引號。', '2:around of her words,round with her words', 'Put quotation marks around of her words.', '在前後圍住：around，不加 of。', 'pen speech']
        ] },
        { name: '合不合格', s: [
          ['Only half of the class~全班只有一半|passed~合格|the exam~考試', 'SVO', '全班只有一半人合格。', '1:past,was passed', 'Only half of the class past the exam.', '合格是動詞 passed。past 是過去。', 'pen check'],
          ['He~他|failed~不合格|the driving test~駕駛考試|twice~兩次', 'SVOM', '他考車兩次都不合格。', '1:was failed,failed in', 'He was failed the driving test twice.', '自己考不到：failed，不加 was。', 'car cross'],
          ['She~她|did well in~考得好|physics~物理', 'SVO', '她物理考得很好。', '1:did good in,made well in', 'She did good in physics.', '做得怎樣，用 well。', 'woman star'],
          ['Attendance~出席率|counts for~佔|20% of the mark~總分的兩成', 'SVO', '出席率佔總分兩成。', '1:counts,is counted', 'Attendance counts 20% of the mark.', '佔多少分：count for。', 'people graph'],
          ['She~她|graduated from~畢業於|university~大學|at 96~九十六歲時', 'SVOM', '她九十六歲大學畢業。', '1:graduated,graduated in', 'She graduated university at 96.', '由哪裏畢業：graduate from。', 'cap star']
        ] }
      ]
    },
    {
      name: '做實驗、比一比、有反應', shape: 'SVO', plus: 1, idea: '實驗分三步：做（carry out a test）、看反應（react to、have an effect on）、比一比（compared with）。看到 were given、were exposed to，就知道是誰被人試。',
      ex: 0,
      cmp: [['Compare with group A, group B slept longer.', 'Compared with group A, group B slept longer.', '拿來跟人比：Compared with。'], ['The liquid changed blue.', 'The liquid turned blue.', '變了顏色：turn，後面直接說顏色。']],
      lessons: [
        { name: '測試和比較', s: [
          ['We~我們|carried out~進行了|a simple test~一個簡單測試', 'SVO', '我們做了一個簡單測試。', '1:carried on,carried off', 'We carried on a simple test.', '進行測試：carry out。carry on 是繼續。', 'flask check'],
          ['The team~研究隊|tested~試驗|the drug~那種藥|on forty people~在四十人身上', 'SVOA', '研究隊在四十人身上試驗那種藥。', '3:to forty people,at forty people', 'The team tested the drug to forty people.', '在誰身上試：test … on。', 'people plus'],
          ['Half of the group~一半人|was given~獲發|sugar pills~糖丸', 'SVO', '一半人拿到的是糖丸。', '1:gave,given', 'Half of the group gave sugar pills.', '是別人給他們：was given。', 'people egg'],
          ['Neither group~兩組都不|knew~知道|which was which~哪個是哪個', 'SVN', '兩組人都不知道哪個是哪個。', '2:what was which,which was that', 'Neither group knew what was which.', '分不出哪個是哪個：which was which。', 'people question'],
          ['Do not touch~不要碰|the glass~玻璃|with your hands~用手', 'VOM', '不要用手碰玻璃。', '2:by your hands,in your hands', 'Do not touch the glass by your hands.', '用什麼去做：with。', 'hand cross']
        ] },
        { name: '有沒有反應', s: [
          ['The skin~皮膚|reacts to~對…有反應|the cream~藥膏', 'SVO', '皮膚對藥膏有反應。', '1:reacts,reacts for', 'The skin reacts the cream.', '對什麼有反應：react to。', 'hand plus'],
          ['The plants~植物|were exposed to~受到照射|light~光|for ten hours~十小時', 'SVOM', '植物受光照射十小時。', '1:were exposed with,were exposed by', 'The plants were exposed with light for ten hours.', '暴露在什麼之下：exposed to。', 'sun leaf'],
          ['The liquid~液體|turned~變成|blue~藍色', 'SVC', '液體變成藍色。', '1:changed,was turned', 'The liquid changed blue.', '變了顏色：turn，後面直接說顏色。', 'flask drop'],
          ['The drug~那種藥|had no effect on~沒有效果|the mice~老鼠', 'SVO', '那種藥對老鼠沒有效。', '1:had no affect on,had not effect on', 'The drug had no affect on the mice.', '名詞是 effect。affect 是動詞。', 'plus cross'],
          ['Nothing~什麼都沒有|happened~發生|at first~起初', 'SVM', '起初什麼也沒有發生。', '1:was happened,did happened', 'Nothing was happened at first.', '事情自己發生：happened，不加 was。', 'clock question']
        ] },
        { name: '得出結果', s: [
          ['Compared with group A,~跟 A 組比|group B~B 組|slept~睡|longer~更久', 'MSVM', '跟 A 組比，B 組睡得更久。', '0:Compare with group A;,Comparing group A;', 'Compare with group A, group B slept longer.', '拿來跟人比：Compared with。', 'bed graph'],
          ['The results~結果|were~是|the same~一樣|both times~兩次', 'SVCM', '兩次的結果都一樣。', '2:same,the sames', 'The results were same both times.', '一樣：the same，the 不可以少。', 'scale check'],
          ['This~這|does not prove~不能證明|that coffee is bad~咖啡有害', 'SVN', '這不能證明咖啡有害。', '1:is not prove,not proves', 'This is not prove that coffee is bad.', 'prove 是動詞，說「不」用 does not。', 'cup question'],
          ['More tests~更多測試|are needed~需要|before we can be sure~我們才能肯定', 'SVM', '要做更多測試，才能肯定。', '1:need,are need', 'More tests need before we can be sure.', '測試是被需要的：are needed。', 'flask list'],
          ['The cause of the disease~病因|is still~仍然是|unknown~未知的', 'SVC', '病因仍然不明。', '2:unknowing,not knew', 'The cause of the disease is still unknowing.', '沒有人知道：unknown。', 'lens question']
        ] }
      ]
    },
    {
      name: '切開、裝好、運走', shape: 'SVM', plus: 1, idea: '說一件東西怎樣造，多數用「被人怎樣」：is cut into（切成）、is packed in（裝在）、is shipped（運走）。先後次序看 before closing、once sealed、until。',
      ex: 0,
      cmp: [['The paper cuts into squares.', 'The paper is cut into squares.', '紙不會自己切：is cut。'], ['Check the label before close the box.', 'Check the label before closing the box.', 'before 後面的動詞加 ing。']],
      lessons: [
        { name: '變成什麼', s: [
          ['The paper~紙|is cut into~切成|squares~正方形', 'SVO', '紙會切成正方形。', '1:cuts into,is cut to', 'The paper cuts into squares.', '紙不會自己切：is cut。', 'letter box'],
          ['The beans~豆|are ground into~磨成|powder~粉', 'SVO', '豆會磨成粉。', '1:are grinded into,grind into', 'The beans are grinded into powder.', 'grind 的過去分詞是 ground。', 'bowl gearbox'],
          ['Old bottles~舊瓶|are made into~造成|new ones~新瓶', 'SVO', '舊瓶會造成新瓶。', '1:are made from,made into', 'Old bottles are made from new ones.', '變成什麼：made into。from 是由什麼造。', 'jarx arrow'],
          ['The milk~牛奶|is heated to~加熱到|72 degrees~72 度', 'SVO', '牛奶會加熱到 72 度。', '1:is heated in,heats to', 'The milk is heated in 72 degrees.', '到多少度：to。', 'cup fire'],
          ['Each part~每件零件|is checked~檢查|by hand~用人手', 'SVM', '每件零件都用人手檢查。', '2:by hands,with hand', 'Each part is checked by hands.', '用人手做：by hand，不加 s。', 'hand lens']
        ] },
        { name: '之前和之後', s: [
          ['Check~檢查|the label~標籤|before closing the box~關上箱子前', 'VOM', '關上箱子前，先檢查標籤。', '2:before close the box,before to close the box', 'Check the label before close the box.', 'before 後面的動詞加 ing。', 'box check'],
          ['Once sealed,~一封好|the boxes~箱子|cannot be opened~就不可以打開', 'MSV', '箱子一封好，就不可以再打開。', '0:Once seal;,Once sealing;', 'Once seal, the boxes cannot be opened.', '箱子被人封好：sealed。', 'box key'],
          ['Leave~放着|the paint~油漆|to dry~乾|overnight~一整晚', 'VOVM', '把油漆放一晚，等它乾。', '2:for dry,to dried', 'Leave the paint for dry overnight.', '放着等它乾：leave … to dry。', 'paint moon'],
          ['The line~生產線|will not start~不會開動|until the door is shut~直到門關上', 'SVM', '門未關好，生產線不會開動。', '2:until the door will be shut,until the door shutting', 'The line will not start until the door will be shut.', 'until 後面說將來，也用現在式。', 'door gearbox'],
          ['They~它們|are packed in~裝成|boxes of twelve~十二個一盒', 'SVO', '它們每十二個裝一盒。', '1:pack in,are packed by', 'They pack in boxes of twelve.', '是人把它們裝好：are packed。', 'box egg']
        ] },
        { name: '多快、出錯', s: [
          ['The machine~機器|makes~製造|600 bags~600 個袋|an hour~每小時', 'SVOM', '機器每小時造 600 個袋。', '3:the hour,in one hours', 'The machine makes 600 bags the hour.', '每小時：an hour。', 'gearbox clock'],
          ['The line~生產線|runs~運作|at full speed~全速', 'SVM', '生產線全速運作。', '2:in full speed,with fully speed', 'The line runs in full speed.', '用什麼速度：at。', 'gearbox arrow'],
          ['One in fifty~五十個有一個|has~有|a fault~毛病', 'SVO', '五十個之中，有一個有毛病。', '1:have,having', 'One in fifty have a fault.', '主角是 one：has。', 'box cross'],
          ['The line~生產線|came to a stop~停了下來|at noon~正午', 'SVM', '生產線正午停了下來。', '1:came to stop,come to a stop', 'The line came to stop at noon.', '停下來：come to a stop，要有 a。', 'clock hand'],
          ['The order~訂單|was shipped~寄出|three days late~遲了三天', 'SVM', '那張訂單遲了三天才寄出。', '1:was ship,shipping', 'The order was ship three days late.', '被人寄出：was shipped。', 'boat calendar']
        ] }
      ]
    },
    {
      name: '養什麼、種什麼、靠什麼', shape: 'SVO', plus: 1, idea: '農場的動詞分得很清楚：種植物是 grow，養動物是 raise，靠什麼過活是 live off。土地有什麼是 rich in，失去多少是 lose … to 某樣東西。',
      ex: 0,
      cmp: [['They rise pigs and chickens.', 'They raise pigs and chickens.', '養動物：raise。rise 是自己升起。'], ['My uncle grows up rice.', 'My uncle grows rice.', '種東西：grow。grow up 是長大。']],
      lessons: [
        { name: '種和養', s: [
          ['My uncle~我舅父|grows~種|rice~米|by the river~在河邊', 'SVOA', '我舅父在河邊種米。', '1:grows up,grow', 'My uncle grows up rice by the river.', '種東西：grow。grow up 是長大。', 'leaf wave'],
          ['They~他們|raise~養|pigs and chickens~豬和雞', 'SVO', '他們養豬和雞。', '1:rise,raising', 'They rise pigs and chickens.', '養動物：raise。rise 是自己升起。', 'egg home'],
          ['The cows~乳牛|are fed~餵|twice a day~一天兩次', 'SVM', '乳牛一天餵兩次。', '1:are feed,feed', 'The cows are feed twice a day.', 'feed 的過去分詞是 fed。', 'bowl clock'],
          ['The apples~蘋果|are~是|ready to pick~可以採摘|now~現在', 'SVCM', '蘋果現在可以摘了。', '2:ready for pick,ready to picking', 'The apples are ready for pick now.', '可以做什麼：ready to 加原形。', 'tree hand'],
          ['The family~這家人|lives off~靠…維生|the land~土地', 'SVO', '這家人靠土地維生。', '1:lives of,lives by off', 'The family lives of the land.', '靠什麼過活：live off，兩個 f。', 'people leaf']
        ] },
        { name: '天氣和土地', s: [
          ['The soil~泥土|is rich in~含豐富|iron~鐵', 'SVO', '泥土含有豐富的鐵。', '1:is rich of,is rich with', 'The soil is rich of iron.', '含有很多什麼：rich in。', 'leaf plus'],
          ['A storm~一場風暴|destroyed~毀了|the whole crop~整批農作物', 'SVO', '一場風暴毀了整批農作物。', '1:was destroyed,destroy', 'A storm was destroyed the whole crop.', '是風暴去毀東西：destroyed。', 'rain cross'],
          ['We~我們|lost~失去|half our sheep~一半的羊|to the cold~因為寒冷', 'SVOM', '寒冷奪去我們一半的羊。', '3:by the cold,for the cold', 'We lost half our sheep by the cold.', '被什麼奪去：lose … to。', 'snow sad'],
          ['The river~那條河|provides~供應|three farms~三個農場|with water~水', 'SVOM', '那條河供水給三個農場。', '3:for water,by water', 'The river provides three farms for water.', '供應誰什麼：provide … with。', 'wave drop'],
          ['It~天|has not rained~沒有下雨|for two months~兩個月', 'SVM', '兩個月沒有下雨了。', '2:since two months,for two month', 'It has not rained since two months.', '一段時間用 for，由哪天起用 since。', 'sun calendar']
        ] },
        { name: '收成和買賣', s: [
          ['Eggs~雞蛋|are sold by~按…賣|the dozen~一打', 'SVM', '雞蛋按一打一打賣。', '1:are sold in,sold by', 'Eggs are sold in the dozen.', '以什麼為單位賣：by the dozen。', 'egg money'],
          ['Keep~放|them~它們|out of the sun~不要曬到太陽', 'VOA', '不要讓它們曬到太陽。', '2:outside of sun,off from sun', 'Keep them outside of sun.', '避開什麼：keep … out of。', 'sun cross'],
          ['We~我們|had~有|a good harvest~好收成|this year~今年', 'SVOM', '我們今年收成很好。', '2:good harvest,a good harvesting', 'We had good harvest this year.', '一次收成：a good harvest。', 'box smile'],
          ['Nothing~沒有東西|goes to waste~浪費|on this farm~在這個農場', 'SVA', '這個農場什麼也不浪費。', '1:goes to wasted,is going waste', 'Nothing goes to wasted on this farm.', '浪費掉：go to waste。', 'box check'],
          ['Buying local food~買本地食物|helps~幫助|small farms~小農場', 'SVO', '買本地食物，可以幫到小農場。', '0:Buy local food,Buys local food', 'Buy local food helps small farms.', '一件事做主角：動詞加 ing。', 'bag heart']
        ] }
      ]
    },
    {
      name: '支持、反對、通過', shape: 'SVO', plus: 1, idea: '讀政治新聞，先分兩邊：支持是 in favour of、vote for；反對是 opposed to、vote against、object to。然後看法案去到哪裏：was passed、was put off、came into force。',
      ex: 0,
      cmp: [['She voted to against the tax.', 'She voted against the tax.', '投反對票：vote against。'], ['Nobody objected the change.', 'Nobody objected to the change.', '反對什麼：object to。']],
      lessons: [
        { name: '支持還是反對', s: [
          ['I~我|am in favour of~贊成|the new law~新法例', 'SVO', '我贊成新法例。', '1:am favour of,am in favour', 'I am favour of the new law.', '贊成：in favour of，四個字一起記。', 'law check'],
          ['Many people~很多人|are opposed to~反對|the plan~那個計劃', 'SVO', '很多人反對那個計劃。', '1:oppose to,are opposed', 'Many people oppose to the plan.', 'be opposed to 要有 to；oppose 就不用。', 'people cross'],
          ['She~她|voted against~投票反對|the tax~那項稅', 'SVO', '她投票反對那項稅。', '1:voted to against,voted', 'She voted to against the tax.', '投反對票：vote against。', 'vote cross'],
          ['Nobody~沒有人|objected to~反對|the change~那個改動', 'SVO', '沒有人反對那個改動。', '1:objected,objected against', 'Nobody objected the change.', '反對什麼：object to。', 'hand check'],
          ['The students~學生|are calling for~要求|a new vote~重新投票', 'SVO', '學生要求重新投票。', '1:are calling to,are calling', 'The students are calling to a new vote.', '公開要求：call for。', 'mega vote']
        ] },
        { name: '法案去到哪裏', s: [
          ['The bill~法案|was passed~獲得通過|by one vote~以一票之差', 'SVM', '法案以一票之差通過。', '1:was past,has passing', 'The bill was past by one vote.', '通過是 passed。past 是過去。', 'law vote'],
          ['The law~法例|comes into force~生效|next month~下個月', 'SVM', '法例下個月生效。', '1:comes in force,comes to force', 'The law comes in force next month.', '生效：come into force。', 'law calendar'],
          ['They~他們|have put off~押後了|the vote~表決|again~再次', 'SVOM', '他們又把表決押後了。', '1:have put out,have put of', 'They have put out the vote again.', '押後：put off。put out 是弄熄。', 'vote clock'],
          ['The president~總統|refused to sign~拒絕簽署|it~它', 'SVO', '總統拒絕簽署。', '1:refused signing,refused sign', 'The president refused signing it.', '拒絕做：refuse to 加原形。', 'pen cross'],
          ['The debate~辯論|went on~持續|for nine hours~九小時', 'SVM', '辯論持續了九小時。', '2:during nine hours,since nine hours', 'The debate went on during nine hours.', '多久：for。during 後面是一件事。', 'speech clock']
        ] },
        { name: '人民做得到什麼', s: [
          ['Voters~選民|have a say in~有發言權|the plan~那個計劃', 'SVO', '選民對計劃有發言權。', '1:have say in,have a say to', 'Voters have say in the plan.', '有發言權：have a say in，要有 a。', 'speech people'],
          ['You~你|have the right to~有權|know~知道', 'SVV', '你有權知道。', '1:have right to,have the right of', 'You have right to know.', '有權做什麼：have the right to。', 'law lens'],
          ['The minister~部長|was asked~被要求|to explain~解釋|the cost~費用', 'SVVO', '部長被要求解釋費用。', '1:was ask,asked', 'The minister was ask to explain the cost.', '被人問：was asked。', 'boss money'],
          ['She~她|was elected~當選|with 52% of the vote~以 52% 的票', 'SVM', '她以 52% 得票當選。', '1:was election,elected', 'She was election with 52% of the vote.', '被選出：was elected。', 'vote star'],
          ['One letter~一封信|can change~可以改變|a law~一條法例', 'SVO', '一封信可以改變一條法例。', '1:can to change,can changes', 'One letter can to change a law.', 'can 後面直接用原形，不加 to。', 'letter law']
        ] }
      ]
    },
    /* 第十八程「文法的祕密」 */
    {
      name: '一直到那時、以前常常、本來要', shape: 'SVM', plus: 1, idea: '站在以前，再看三個方向：一直做到那時（had been waiting）、那時常常做（would sing）、那時打算做（was going to call）。最後一種，多數沒有做成。',
      ex: 0,
      cmp: [['I waited for an hour when she came.', 'I had been waiting for an hour when she came.', '她來之前一直在等：had been waiting。'], ['He goes to call you, but he forgot.', 'He was going to call you, but he forgot.', '本來打算做：was going to。']],
      lessons: [
        { name: '一直做到那時', s: [
          ['I~我|had been waiting~一直在等|for an hour~一小時|when she came~她來的時候', 'SVMM', '她來的時候，我已經等了一小時。', '1:was waited,have waiting', 'I was waited for an hour when she came.', '一直等到那時：had been 加 ing。', 'clock woman'],
          ['They~他們|had been living~一直住|there~在那裏|since 1980~由1980年起', 'SVAM', '他們由1980年起一直住在那裏。', '1:had been live,were lived', 'They had been live there since 1980.', 'had been 後面加 ing：living。', 'home calendar'],
          ['She~她|was~（是）|tired~累|because she had been crying~因為一直在哭', 'SVCM', '她很累，因為她一直在哭。', '3:because she had been cried,because she has crying', 'She was tired because she had been cried.', '一直在哭：had been crying。', 'woman sad'],
          ['How long~多久|had~（有）|he~他|been driving~一直開車', 'MVSV', '那時他已經開車多久？', '3:being driven,been drive', 'How long had he been drive?', 'been 後面加 ing：driving。', 'car clock'],
          ['The dog~那隻狗|had been sitting~一直坐|by the door~在門邊|all day~整天', 'SVAM', '那隻狗整天坐在門邊。', '1:had been sat on,has sitting', 'The dog has sitting by the door all day.', '那整天一直坐：had been sitting。', 'dog chair']
        ] },
        { name: '以前常常這樣', s: [
          ['My grandfather~我爺爺|would sing~會唱歌|every night~每晚', 'SVM', '爺爺以前每晚都會唱歌。', '1:would sang,will sing', 'My grandfather would sang every night.', 'would 後面用原形：sing。', 'man mic'],
          ['In summer,~夏天|we~我們|would sleep~會睡|on the roof~在屋頂', 'MSVA', '以前夏天，我們會睡在屋頂。', '2:would slept,are sleep', 'In summer, we would slept on the roof.', 'would 後面用原形：sleep。', 'sun bed'],
          ['This~這裏|used to be~以前是|a cinema~一間戲院', 'SVO', '這裏以前是戲院。', '1:would be,is used to', 'This is used to a cinema.', '以前是什麼：used to be。', 'film building'],
          ['She~她|would never~從來不會|say~說|sorry~對不起', 'SMVO', '她以前從來不說對不起。', '2:says,said', 'She would never said sorry.', 'would never 後面用原形：say。', 'woman cross'],
          ['People~大家|used to set~以前會校|their clocks~自己的鐘|by the sun~跟太陽', 'SVOM', '以前大家跟太陽來校準時鐘。', '1:used to setting,are used to set', 'People used to setting their clocks by the sun.', '以前會做：used to 加原形。', 'sun clock']
        ] },
        { name: '那時打算怎樣', s: [
          ['I~我|was going to~本來要|call~打電話給|you~你', 'SVVO', '我本來要打電話給你。', '1:am going,was go to', 'I was go to call you.', '本來打算：was going to。', 'phone clock'],
          ['We~我們|were about to~正要|leave~離開|when it rained~就下雨了', 'SVVM', '我們正要離開，就下雨了。', '1:were about,are about for', 'We were about leave when it rained.', '正要做：were about to。', 'door rain'],
          ['He~他|said~說|he would be~他會|back~回來', 'SVNC', '他說他會回來。', '2:he will being,he would is', 'He said he would is back.', '那時說將來：would be。', 'man door'],
          ['She~她|would later~後來會|become~成為|a judge~法官', 'SMVO', '她後來成為法官。', '2:became,becoming', 'She would later became a judge.', 'would later 後面用原形：become。', 'woman crown'],
          ['The train~那班火車|was supposed to~本來應該|arrive~到達|at nine~九點', 'SVVM', '那班火車本來應該九點到。', '1:supposed to,was suppose', 'The train was suppose arrive at nine.', '本來應該：was supposed to。', 'train clock']
        ] }
      ]
    },
    {
      name: '有幾個還是幾乎沒有、另一個、那些的', shape: 'SVO', plus: 1, idea: '小字決定有多少、是哪一個。few 是幾乎沒有，a few 是有幾個；another 是多一個，the other 是剩下那一個；that of 代替前面說過的名詞。',
      ex: 0,
      cmp: [['He has few friends, so he is happy.', 'He has a few friends, so he is happy.', 'a few 是有幾個；few 是幾乎沒有。'], ['The streets are wider than in London.', 'The streets are wider than those in London.', '街跟街比：those 代替 streets。']],
      lessons: [
        { name: '有幾個，還是幾乎沒有', s: [
          ['Few people~很少人|knew~知道|his real name~他的真名', 'SVO', '很少人知道他的真名。', '0:A little people,Less people', 'Less people knew his real name.', '人數得出：few people。', 'people question'],
          ['There are~有|a few~幾個|clues~線索|on the table~桌上', 'SCOA', '桌上有幾個線索。', '1:a little,much', 'There are a little clues on the table.', '線索數得出：a few。', 'lens table'],
          ['We~我們|have~有|little time~很少時間|left~剩下', 'SVOD', '我們剩下的時間很少。', '2:few time,a few time', 'We have few time left.', '時間數不出：little。', 'clock sad'],
          ['Would you like~你要不要|a little~一點|more tea~多些茶', 'SCO', '你要不要多喝一點茶？', '1:a few,few', 'Would you like a few more tea?', '茶數不出：a little。', 'cup question'],
          ['Hardly anyone~差不多沒有人|saw~看見|the thief~那個小偷', 'SVO', '差不多沒有人看見小偷。', '0:Hardly no one,Hard anyone', 'Hardly no one saw the thief.', 'hardly 已經是「沒有」，後面用 anyone。', 'eye man']
        ] },
        { name: '多一個，還是剩下那個', s: [
          ['One glove~一隻手套|was~是|here;~這裏|the other~另一隻|was gone~不見了', 'SVASC', '一隻手套在這裏，另一隻不見了。', '3:another,other', 'One glove was here; another was gone.', '兩隻之中剩下那隻：the other。', 'hand cross'],
          ['Can I have~可以給我|another cup~多一杯|of tea~茶', 'SOD', '可以多給我一杯茶嗎？', '1:other cup,the other cups', 'Can I have other cup of tea?', '多一個：another。', 'cup plate'],
          ['Two men~兩個男人|stayed;~留下|the others~其他人|ran~跑了', 'SVSV', '兩個男人留下，其他人跑了。', '2:another,the other', 'Two men stayed; another ran.', '剩下全部人：the others。', 'people run'],
          ['They~他們|looked at~望着|each other~對方|and laughed~笑了', 'SVOV', '他們望着對方，笑了起來。', '2:each others,themself', 'They looked at each others and laughed.', '互相：each other，不加 s。', 'people smile'],
          ['Neither of them~他們兩個都沒有|has~有|a key~鑰匙', 'SVO', '他們兩個都沒有鑰匙。', "0:Neither them,Both of them don't", 'Neither them has a key.', '兩個都沒有：neither of。', 'key cross']
        ] },
        { name: '代替前面說過的', s: [
          ['The voice~那把聲音|was~是|that of~是…的|a child~小孩', 'SVCO', '那是小孩的聲音。', '2:this of,those of', 'The voice was this of a child.', '代替 the voice：that of。', 'sound kid'],
          ['His shoes~他的鞋|match~吻合|those of~…的|the thief~小偷', 'SVCO', '他的鞋跟小偷的吻合。', '2:that of,these of', 'His shoes match that of the thief.', 'shoes 有兩隻，用 those of。', 'shoe man'],
          ['If so,~如果是|who~誰|has~有|the second key~第二條鑰匙', 'MSVO', '如果是這樣，誰有第二條鑰匙？', '0:If yes so;,If such;', 'If yes so, who has the second key?', '如果是這樣：if so。', 'key question'],
          ['He~他|asked~叫|me~我|to sign,~簽名|and I did so~我就簽了', 'SVIVN', '他叫我簽名，我就簽了。', '4:and I did such,and I so did', 'He asked me to sign, and I did such.', '照做了：did so。', 'pen hand'],
          ['I~我|lost~丟了|my umbrella,~我的傘|so I bought one~所以買了一把', 'SVON', '我丟了傘，所以買了一把。', '3:so I bought it,so I bought ones', 'I lost my umbrella, so I bought it.', '隨便一把：one。it 是原本那把。', 'umbrella bag']
        ] }
      ]
    },
    {
      name: '介詞搬到前面、當中有多少、縮短了', shape: 'SDV', plus: 1, idea: '長介紹有三招：介詞可以搬到 which、whom 前面（the box in which），可以先說當中有多少（most of which），也可以縮短（a vase bought in 1960 = which was bought）。',
      ex: 0,
      cmp: [['The chair in that he sat was sold.', 'The chair in which he sat was sold.', '介詞後面用 which，不可以用 that。'], ['She has three sons, all of them are actors.', 'She has three sons, all of whom are actors.', '逗號接下去，用 whom。']],
      lessons: [
        { name: '介詞搬到前面', s: [
          ['The box~那個盒子|in which it was kept~裝着它的|is~是|lost~不見了', 'SDVC', '裝它的那個盒子不見了。', '1:in that it was kept,which it was kept', 'The box in that it was kept is lost.', '介詞後面用 which。', 'box cross'],
          ['The man~那個男人|to whom she sold it~她賣給他的|has died~死了', 'SDV', '買下它的那個男人已經死了。', '1:to who she sold it,whom she sold it', 'The man to who she sold it has died.', '介詞後面用 whom。', 'man price'],
          ['This~這|is~是|the pen~那枝筆|with which he signed~他用來簽名的', 'SVOD', '這就是他用來簽名的筆。', '3:with that he signed,by which he signed', 'This is the pen with that he signed.', '用它來簽：with which。', 'pen sign'],
          ['I~我|like~喜歡|the way~那種方式|in which she speaks~她說話的', 'SVOD', '我喜歡她說話的方式。', '3:how she speaks,which she speaks', 'I like the way how she speaks.', 'the way 後面不用 how。', 'woman sound'],
          ['There are~有|days~日子|on which nobody buys~沒有人買的', 'VSD', '有些日子，一個人也不買。', '2:in which nobody buys,which nobody buys', 'There are days in which nobody buys.', '日子用 on：on which。', 'calendar sad']
        ] },
        { name: '當中有多少', s: [
          ['He~他|owned~有|forty clocks,~四十個鐘|none of which worked~沒有一個會走', 'SVOD', '他有四十個鐘，沒有一個會走。', '3:none of them worked,none which worked', 'He owned forty clocks, none of them worked.', '逗號接下去：none of which。', 'clock cross'],
          ['She~她|has~有|two sons,~兩個兒子|both of whom paint~兩個都畫畫', 'SVOD', '她有兩個兒子，兩個都畫畫。', '3:both of them paint,both whom paint', 'She has two sons, both of them paint.', '說人用 whom：both of whom。', 'people paint'],
          ['They~他們|sold~賣了|ten chairs,~十張椅子|one of which was broken~有一張是壞的', 'SVOD', '他們賣了十張椅子，有一張是壞的。', '3:one of which were broken,one of them was broken', 'They sold ten chairs, one of which were broken.', '一張：one of which was。', 'chair price'],
          ['The room~房間|was~是|full of people,~擠滿人|most of whom were rich~大部分很有錢', 'SVCD', '房間擠滿了人，大部分很有錢。', '3:most of who were rich,most whom were rich', 'The room was full of people, most of who were rich.', 'of 後面用 whom。', 'people money'],
          ['We~我們|saw~看了|six houses,~六間屋|the last of which was perfect~最後一間最好', 'SVOD', '我們看了六間屋，最後一間最好。', '3:the last which was perfect,the last of them was perfect', 'We saw six houses, the last which was perfect.', '六間當中最後一間：the last of which。', 'home star']
        ] },
        { name: '縮短了的介紹', s: [
          ['A vase~一個花瓶|bought for $3~用三元買的|sold for~賣了|a million~一百萬', 'SDVO', '三元買的花瓶，賣了一百萬。', '1:buying for $3,was bought for $3', 'A vase was bought for $3 sold for a million.', '是「被買的」那個：bought，不加 was。', 'rosa money'],
          ['The woman~那個女人|sitting by the door~坐在門邊的|is~是|an artist~藝術家', 'SDVO', '坐在門邊那個女人是藝術家。', '1:sits by the door,is sitting by the door', 'The woman sits by the door is an artist.', '她正坐着：sitting。', 'woman paint'],
          ['Anyone~任何人|wishing to buy~想買的|must raise~一定要舉起|a hand~手', 'SDVO', '想買的人，一定要舉手。', '1:wishes to buy,wished to buying', 'Anyone wishes to buy must raise a hand.', '想買的那些：wishing。', 'hand price'],
          ['The last thing~最後一件|to be sold~要賣的|was~是|a wooden duck~一隻木鴨', 'SDVO', '最後賣的，是一隻木鴨。', '1:to sold,selling', 'The last thing to sold was a wooden duck.', '要被賣：to be sold。', 'box bird'],
          ['Nobody~沒有人|wanted~想要|the painting~那幅畫|hanging upside down~倒轉掛着的', 'SVOD', '沒有人想要倒掛着的那幅畫。', '3:hangs upside down,hung it upside down', 'Nobody wanted the painting hangs upside down.', '它正掛着：hanging。', 'paint cross']
        ] }
      ]
    },
    {
      name: '一邊…一邊、手在抖、記得做', shape: 'MSV', plus: 1, idea: '句子頭尾有個 ing，就是背景：同時在做什麼、因為什麼。to 和 ing 也有分工：remember to 是記得去做，remember doing 是記得做過。',
      ex: 0,
      cmp: [['Not know what to do, she sat down.', 'Not knowing what to do, she sat down.', '背景用 ing：Not knowing。'], ['Remember locking the door tonight.', 'Remember to lock the door tonight.', '還未做：to lock。']],
      lessons: [
        { name: '-ing 放在前面', s: [
          ['Lying in bed,~躺在牀上|she~她|heard~聽到|a small voice~一個微弱的聲音', 'MSVO', '她躺在牀上，聽到一個微弱的聲音。', '0:Lie in bed;,Lay in bed;', 'Lay in bed, she heard a small voice.', '同時在做：Lying。', 'bed sound'],
          ['Not knowing what to do,~不知道怎樣做|he~他|went back~回去|to sleep~睡覺', 'MSVM', '他不知道怎樣做，就回去睡了。', "0:Not know what to do;,Don't knowing what to do;", 'Not know what to do, he went back to sleep.', '不知道，所以：Not knowing。', 'question bed'],
          ['Being a light sleeper,~因為容易醒|I~我|heard~聽到|everything~一切', 'MSVO', '我很容易醒，所以什麼都聽到。', '0:Be a light sleeper;,Am a light sleeper;', 'Am a light sleeper, I heard everything.', '因為是：Being。', 'ear moon'],
          ['Woken by the phone,~被電話吵醒|he~他|sat up~坐了起來|at once~立刻', 'MSVM', '他被電話吵醒，立刻坐了起來。', '0:Waking by the phone;,Woke by the phone;', 'Waking by the phone, he sat up at once.', '被吵醒：Woken。', 'phone bed'],
          ['She~她|fell asleep~睡着了|holding~拿着|the book~那本書', 'SVVO', '她拿着書睡着了。', '2:held,hold', 'She fell asleep held the book.', '同時拿着：holding。', 'bed book']
        ] },
        { name: '人在這裏，手在抖', s: [
          ['He~他|stood~站着|there,~在那裏|his hands shaking~雙手在抖', 'SVAM', '他站在那裏，雙手在抖。', '3:his hands shook,his hands were shaking', 'He stood there, his hands were shaking.', '只是背景，不用 were。', 'man hand'],
          ['She~她|slept~睡覺|with the light on~開着燈', 'SVM', '她開着燈睡覺。', '2:with the light is on,with open the light', 'She slept with open the light.', 'with 加東西，再加狀態：the light on。', 'bed bulb'],
          ['He~他|woke up,~醒來|his heart beating fast~心跳得很快', 'SVM', '他醒來，心跳得很快。', '2:his heart beat fast,his heart was beating fast', 'He woke up, his heart was beating fast.', '做背景，只用 beating。', 'heart bed'],
          ["Don't speak~不要說話|with your mouth full~口裏有東西的時候", 'VM', '口裏有東西，不要說話。', '1:with your mouth is full,with full your mouth', "Don't speak with your mouth is full.", 'with 後面沒有 is：with your mouth full。', 'plate cross'],
          ['The film over,~電影完了|everyone~大家|went~回|home~家', 'MSVA', '電影完了，大家就回家。', '0:The film was over;,The film is over;', 'The film was over, everyone went home.', '做背景，不用 was。', 'film home']
        ] },
        { name: '記得做，還是記得做過', s: [
          ['Please remember~請記得|to lock~去鎖|the door~門', 'VVO', '請記得鎖門。', '1:locking,lock', 'Please remember locking the door.', '還未做：to lock。', 'key door'],
          ['I~我|remember locking~記得鎖過|the door~門|last night~昨晚', 'SVOM', '我記得昨晚鎖了門。', '1:remember to lock,remember lock', 'I remember to lock the door last night.', '做過了：locking。', 'key moon'],
          ['He~他|stopped~停下|to look at~去看|the stars~星星', 'SVVO', '他停下來看星星。', '2:looking at,look at', 'He stopped look at the stars.', '停下來，為了看：to look。', 'star man'],
          ['He~他|stopped looking at~不再看|the stars~星星', 'SVO', '他不再看星星了。', '1:stopped to look at,stopped look at', 'He stopped to look at the stars.', '不再做：stop 加 ing。', 'star cross'],
          ['Try~試試|drinking~喝|warm milk~熱牛奶', 'VVO', '試試喝熱牛奶。', '1:drink,to drunk', 'Try drink warm milk.', '試試這個方法：try 加 ing。', 'cup zzz']
        ] }
      ]
    },
    {
      name: '那時如果、現在就；沒有 if 的如果', shape: 'MSV', plus: 1, idea: '跟事實相反，動詞就退一步：說以前用 had done，說現在用 would。兩邊可以不同時間：那時如果讀多點書，現在就不用這麼辛苦。had、were 也可以放到句頭，代替 if。',
      ex: 0,
      cmp: [['If I saved money then, I would be rich now.', 'If I had saved money then, I would be rich now.', '以前沒有做：had saved。'], ['If I knew, I would have come.', 'Had I known, I would have come.', '那時不知道：Had I known。']],
      lessons: [
        { name: '那時如果，現在就', s: [
          ['If I had studied,~如果那時讀書|I~我|would be~會是|a doctor now~現在的醫生', 'MSVO', '如果那時有讀書，我現在就是醫生。', '2:would been,will be', 'If I had studied, I will be a doctor now.', '結果在現在：would be。', 'book flask'],
          ['If she had not left,~如果她沒有走|we~我們|would be~會|happy now~現在快樂', 'MSVC', '如果她沒有走，我們現在會很快樂。', '0:If she did not left;,If she has not left;', 'If she has not left, we would be happy now.', '以前的事：had not left。', 'sad heart'],
          ['If he were braver,~如果他勇敢一點|he~他|would have said~早就說了|no~不', 'MSVO', '如果他勇敢一點，當時就會說不。', '2:would said,will have said', 'If he were braver, he would said no.', '結果在以前：would have said。', 'man cross'],
          ['I~我|would not be~不會|here~在這裏|if you had not called~如果你沒有打電話', 'SVAM', '你沒有打電話來，我就不會在這裏。', '3:if you did not called,if you have not called', 'I would not be here if you have not called.', '以前的事：had not called。', 'phone door'],
          ['If we had turned left,~如果那時左轉|we~我們|would be~會|there by now~已經到了', 'MSVA', '如果那時左轉，我們現在已經到了。', '2:would been,had be', 'If we had turned left, we would been there by now.', '結果在現在：would be。', 'map car']
        ] },
        { name: '沒有 if 的如果', s: [
          ['Had I known,~早知道|I~我|would have come~就會來', 'MSV', '早知道的話，我就會來。', '0:I had known;,Have I known;', 'I had known, I would have come.', 'had 放句頭，就是如果。', 'bulb door'],
          ['Were I you,~如果我是你|I~我|would take~會接受|the job~那份工作', 'MSVO', '如果我是你，我會接受那份工作。', '0:Was I you;,I were you;', 'Was I you, I would take the job.', 'were 放句頭，就是如果。', 'question bag'],
          ['But for the rain,~要不是下雨|we~我們|would have won~就贏了', 'MSV', '要不是下雨，我們就贏了。', '0:But the rain;,Except the rain;', 'But the rain, we would have won.', '要不是：but for。', 'rain star'],
          ['If it were not for him,~要不是他|I~我|would give up~會放棄', 'MSV', '要不是他，我就會放棄。', '0:If it is not him;,If not for he;', 'If it is not him, I would give up.', '要不是有他：If it were not for。', 'man heart'],
          ['If she were to ask,~萬一她問起|what~什麼|would you say~你會說', 'MOV', '萬一她問起，你會怎樣說？', '0:If she was ask;,If she were asks;', 'If she was ask, what would you say?', '萬一：were to 加原形。', 'woman question']
        ] },
        { name: '早知道、不必', s: [
          ['I~我|wish~但願|I had kept it~我留着它', 'SVN', '早知道就留着它。', '2:I have kept it,I keep it', 'I wish I have kept it.', '後悔以前：wish 加 had。', 'box sad'],
          ['You~你|need not have bought~其實不必買|a ticket~票', 'SVO', '你其實不用買票。', '1:must not have bought,need not bought', 'You need not bought a ticket.', '買了才知不必：need not have bought。', 'ticket cross'],
          ['She~她|could have been~本來可以是|a star~明星', 'SVO', '她本來可以做明星。', '1:could been,can have been', 'She could been a star.', '有機會，但沒有：could have been。', 'star woman'],
          ["I'd rather~我寧願|you had told me~你告訴了我|the truth~真相", 'SNO', '我寧願你當時說真話。', '1:you have told me,you tell me', "I'd rather you have told me the truth.", '說以前：rather 加 had told。', 'sound heart'],
          ['If only~只要|I~我|had listened~有聽|to my mother~媽媽的話', 'MSVO', '早知道就聽媽媽的話。', '2:have listened,listen', 'If only I have listened to my mother.', '後悔以前：had listened。', 'ear woman']
        ] }
      ]
    },
    {
      name: '倒轉說、真的有、雖然很努力', shape: 'MVS', plus: 1, idea: '想令一句話更有力，有三招：把 never、not once、so 搬到句頭，再把動詞拉到主角前面；加 do、did 說「真的」；把形容詞放到 as 前面，說「雖然」。',
      ex: 0,
      cmp: [['Not once he looked down.', 'Not once did he look down.', '句頭有 not once，動詞要先走。'], ['I am believe you.', 'I do believe you.', '想說「真的」，加 do。']],
      lessons: [
        { name: '句子倒轉，更有力', s: [
          ['Not once~一次也沒有|did~（有）|he~他|look down~向下望', 'MVSV', '他一次也沒有向下望。', '3:looked down,looks down', 'Not once did he looked down.', '有 did，後面用原形：look。', 'man eye'],
          ['Hardly~剛剛|had~（已經）|the lights~燈|gone out~熄了|when she screamed~她就尖叫', 'MVSVM', '燈才剛熄，她就尖叫起來。', '4:than she screamed,that she screamed', 'Hardly had the lights gone out than she screamed.', 'hardly 的搭檔是 when。', 'bulb woman'],
          ['So fast~那麼快|were~是|his hands~他的手|that nobody saw~沒有人看到', 'CVSN', '他的手快得沒有人看得到。', '1:was,did', 'So fast was his hands that nobody saw.', '手有兩隻：were。', 'hand eye'],
          ['Only when he bowed~直到他鞠躬|did~（才）|we~我們|breathe again~再呼吸', 'MVSV', '直到他鞠躬，我們才敢呼吸。', '3:breathed again,breathing again', 'Only when he bowed did we breathed again.', '有 did，用原形：breathe。', 'man people'],
          ['Never before~以前從未|had~（有）|an elephant~一隻大象|disappeared~消失', 'MVSV', '以前從未有大象消失過。', '1:did,has been', 'Never before did an elephant disappeared.', '以前從未試過：had。', 'dog question']
        ] },
        { name: 'do 說「真的」', s: [
          ['I~我|do believe~真的相信|you~你', 'SVO', '我真的相信你。', '1:do believing,am believe', 'I am believe you.', '想說真的：do 加原形。', 'heart hand'],
          ['He~他|did lock~真的有鎖|the box;~那個盒子|I saw it~我看見的', 'SVON', '他真的鎖了盒子，我看見的。', '1:did locked,was lock', 'He did locked the box; I saw it.', 'did 後面用原形：lock。', 'key eye'],
          ['She~她|does look~真的看起來|like a queen~像女王', 'SVC', '她真的很像女王。', '1:does looks,do look', 'She does looks like a queen.', 'does 後面用原形：look。', 'crown woman'],
          ['Do sit down~請坐吧|and have some tea~喝點茶', 'VV', '請坐吧，喝點茶。', '0:Do sitting down,Does sit down', 'Does sit down and have some tea.', 'Do 放句頭，是熱情請人。', 'chair cup'],
          ['It~它|does hurt~真的會痛|but only a little~不過只是一點點', 'SVM', '真的會痛，不過只是一點點。', '1:does hurts,is hurt', 'It does hurts but only a little.', 'does 後面用原形：hurt。', 'hand sad']
        ] },
        { name: '雖然，但換個次序', s: [
          ['Hard as he tried,~雖然他很努力|he~他|could not open~打不開|it~它', 'MSVO', '他很努力，還是打不開。', '0:Hard although he tried;,As hard he tried;', 'Hard although he tried, he could not open it.', '雖然很努力：Hard as he tried。', 'key hand'],
          ['Strange as it sounds,~雖然聽來奇怪|it~它|is~是|true~真的', 'MSVC', '聽來很奇怪，但是真的。', '0:Strange it sounds;,Strangely as it is sound;', 'Strange it sounds, it is true.', '形容詞加 as，就是雖然。', 'ear question'],
          ['Much as I love you,~雖然我很愛你|I~我|cannot stay~不可以留下', 'MSV', '我很愛你，但不能留下。', '0:Much I love you;,As much love you;', 'Much I love you, I cannot stay.', '雖然很：Much as。', 'heart door'],
          ['Try as she might,~無論她怎樣試|she~她|could not forget~忘不了|his face~他的臉', 'MSVO', '無論怎樣試，她都忘不了他的臉。', '0:Try she might;,Tried as she might;', 'Try she might, she could not forget his face.', '無論怎樣試：Try as she might。', 'heart man'],
          ['Simple as it looks,~雖然看來簡單|this trick~這個魔術|took~花了|ten years~十年', 'MSVO', '看來很簡單，這個魔術練了十年。', '0:Simple it looks;,Simply as it looks;', 'Simply as it looks, this trick took ten years.', '看起來怎樣用形容詞：simple。', 'hand clock']
        ] }
      ]
    },
    /* 第十九程「作家的工具」 */
    {
      name: '據說、好像、聲稱', shape: 'SVVO', plus: 1, idea: '作者不肯定，就不會說死。is said to have 是大家這樣說；seems to have 是看來這樣；claims to have 是他自己這樣說。後面的 have 加過去分詞，說的是更早的事。',
      ex: 0,
      cmp: [['He is said to see a monster in 1933.', 'He is said to have seen a monster in 1933.', '1933 年已經過去：to have seen。'], ['It seems that the boat to have gone.', 'The boat seems to have gone.', '船做主角：seems to have gone。']],
      lessons: [
        { name: '大家這樣說', s: [
          ['The monster~那隻怪獸|is said to~據說|live~住|in the lake~在湖裏', 'SVVA', '據說那隻怪獸住在湖裏。', '1:is saying to,says to', 'The monster is saying to live in the lake.', '別人說它：is said to。', 'fish wave'],
          ['Two men~兩個男人|are said to have seen~據說見過|it~它|last year~去年', 'SVOM', '據說去年有兩個男人見過它。', '1:are said to seen,said to have see', 'Two men are said to seen it last year.', '去年的事：to have seen。', 'man eye'],
          ['The tunnel~那條隧道|is believed to be~相信是|four hundred years old~四百年', 'SVC', '大家相信那條隧道有四百年歷史。', '1:believes to be,is believing to be', 'The tunnel believes to be four hundred years old.', '隧道不會相信；是人相信它：is believed to be。', 'torii calendar'],
          ['He~他|was thought to have drowned~被認為已經淹死|in the storm~在風暴中', 'SVA', '大家以為他在風暴中淹死了。', '1:thought to have drown,was thinking to drown', 'He was thinking to drown in the storm.', '別人以為他：was thought to have drowned。', 'man wave'],
          ['The photo~那張照片|is now known to be~現在知道是|a fake~假的', 'SVO', '現在大家知道那張照片是假的。', '1:now knows to be,is now knowing', 'The photo now knows to be a fake.', '是人知道：is now known to be。', 'photo cross']
        ] },
        { name: '看來好像', s: [
          ['The fish~那條魚|seems to~好像|have gone~走了', 'SVV', '那條魚好像走了。', '2:has gone,went', 'The fish seems to has gone.', 'to 後面用原形：have gone。', 'fish question'],
          ['Someone~有人|appears to have moved~似乎移動過|my boat~我的船', 'SVO', '似乎有人移動過我的船。', '1:appears to moved,appear have moved', 'Someone appears to moved my boat.', '移動過，是更早的事：to have moved。', 'boat question'],
          ['There seems to be~好像有|something~一樣東西|under the ice~在冰下面', 'SCA', '冰下面好像有樣東西。', '0:It seems to have,There seems have', 'There seems have something under the ice.', '好像有：There seems to be。', 'eye snow'],
          ['The noise~那個聲音|turned out to be~原來是|a duck~一隻鴨', 'SVO', '那個聲音原來是一隻鴨。', '1:turned out be,was turned to be', 'The noise turned out be a duck.', '最後才知道：turned out to be。', 'bird sound'],
          ['They~他們|happened to be~剛好在|on the beach~沙灘上', 'SVA', '他們剛好在沙灘上。', '1:were happened to be,happened being', 'They were happened to be on the beach.', '剛好：happened to be，前面不用 were。', 'people wave']
        ] },
        { name: '他自己這樣說', s: [
          ['She~她|claims to have touched~聲稱摸過|the monster~那隻怪獸', 'SVO', '她聲稱摸過那隻怪獸。', '1:claims have touch,claims that touched', 'She claims have touch the monster.', '以前摸過：claims to have touched。', 'woman hand'],
          ['He~他|pretended not to have heard~假裝沒有聽見|us~我們', 'SVO', '他假裝沒有聽見我們。', '1:pretended to not heard,pretended not hear', 'He pretended not hear us.', '假裝沒有聽見：not to have heard。', 'man ear'],
          ['They~他們|denied~否認|ever having lied~曾經說謊|about it~關於它', 'SVOA', '他們否認曾經為它說謊。', '2:ever to have lie,ever have lied', 'They denied ever to have lie about it.', 'denied 後面用 -ing：having lied。', 'people cross'],
          ['He~他|admitted~承認|making~造了|the monster~那隻怪獸|from a toy~用一件玩具', 'SVVOA', '他承認用一件玩具造出那隻怪獸。', '2:to make,make', 'He admitted to make the monster from a toy.', 'admitted 後面用 -ing：making。', 'man wrench'],
          ['No one~沒有人|is known to have caught~已知捉到過|one~一隻', 'SVO', '據我們所知，沒有人捉到過一隻。', '1:knows to have catch,is known to caught', 'No one is known to caught one.', '從來沒有：is known to have caught。', 'hand cross']
        ] }
      ]
    },
    {
      name: '要求他做、彷彿是、不管怎樣', shape: 'SVNVO', plus: 1, idea: '有些動詞不用看時間，也不加 -s：說要求（insist that he leave）、說彷彿（as if he were）、說不管怎樣（come what may）、說祝願（Long live…）。看見沒有 -s 的動詞，不是印錯，是「想要這樣」。',
      ex: 0,
      cmp: [['The Queen insisted that he sits down.', 'The Queen insisted that he sit down.', '要求他做：用原形 sit，不加 -s。'], ['He walks as if he is the king.', 'He walks as if he were the king.', '他不是國王，只是好像：as if he were。']],
      lessons: [
        { name: '要求別人做', s: [
          ['The guard~守衛|insisted~堅持|that he leave~要他離開', 'SVN', '守衛堅持要他離開。', '2:that he leaves,that he leaving', 'The guard insisted that he leaves.', '要求他做：用原形 leave。', 'man door'],
          ['I~我|suggest~建議|that she wait~她等一等|outside~在外面', 'SVNA', '我建議她在外面等。', '2:that she waits,her waiting to', 'I suggest that she waits outside.', '建議她做：用原形 wait。', 'woman clock'],
          ['It~（它）|is vital~極之重要|that the door be locked~門要鎖好', 'SCN', '門一定要鎖好，這極之重要。', '2:that the door is lock,that the door locks', 'It is vital that the door is lock.', '一定要這樣：be locked。', 'door key'],
          ['They~他們|asked~要求|that he not speak~他不要說話', 'SVN', '他們要求他不要說話。', '2:that he not speaks,that he not to speak', 'They asked that he not speaks.', '不要做：not 加原形 speak。', 'man sound'],
          ['The law~法律|demands~要求|that every visitor sign~每個訪客簽名|here~在這裏', 'SVNA', '法律要求每個訪客在這裏簽名。', '2:that every visitor signs,every visitor signing', 'The law demands that every visitor signs here.', '要求：用原形 sign。', 'law pen']
        ] },
        { name: '彷彿是', s: [
          ['He~他|sat~坐|on the chair~在椅子上|as if he were the king~彷彿他是國王', 'SVAN', '他坐在椅子上，彷彿自己是國王。', '3:as if he be the king,like if he is the king', 'He sat on the chair as if he be the king.', '其實不是：as if he were。', 'man crown'],
          ['She~她|talks~說話|as though she knew~好像她認識|the Queen~女王', 'SVNO', '她說得好像認識女王一樣。', '2:as though she know,as though knows', 'She talks as though she know the Queen.', '其實不認識：as though she knew。', 'woman speech'],
          ['The cook~廚師|looked~看來|as if he had seen~好像見過|a ghost~一隻鬼', 'SVNO', '廚師的樣子，好像見過鬼。', '2:as if he has saw,as if he see', 'The cook looked as if he see a ghost.', '好像更早見過：as if he had seen。', 'man eye'],
          ['They~他們|treated~對待|the boy~那男孩|as if he were invisible~當他透明', 'SVON', '他們當那男孩透明。', '3:as if he is invisible him,as he were invisible', 'They treated the boy as he were invisible.', '好像：as if，兩個字都要。', 'boat baby'],
          ["It's not as if~又不是|we~我們|have~有|a spare palace~一座後備皇宮", 'NSVO', '我們又不是有一座後備皇宮。', "0:It's not if,It not as", "It's not if we have a spare palace.", "又不是：It's not as if。", 'building crown']
        ] },
        { name: '不管怎樣，願你', s: [
          ['Come what may,~不管發生什麼|the guards~守衛|stand still~站着不動', 'NSV', '不管發生什麼，守衛都站着不動。', '0:Comes what may;,Come what might be;', 'Comes what may, the guards stand still.', '固定說法：Come what may。', 'man rain'],
          ['Be it a king or a cook,~不論是國王還是廚師|everyone~人人|must queue~都要排隊', 'NSV', '不論國王還是廚師，人人都要排隊。', '0:Is it a king or a cook;,It be a king or a cook;', 'Is it a king or a cook, everyone must queue.', '不論是……還是：Be it … or。', 'crown plate'],
          ['Long live~萬歲|the King~國王', 'VO', '國王萬歲！', '0:Long lives,Live longer', 'Long lives the King!', '祝願用原形：Long live。', 'crown banner'],
          ['If~如果|you~你|must go,~一定要走|so be it~就這樣吧', 'NSVN', '如果你一定要走，那就這樣吧。', '3:so is it,be it so that', 'If you must go, so is it.', '只好這樣：so be it。', 'door hand'],
          ['May~願|your tea~你的茶|never be~永不|cold~涼', 'NSVC', '願你的茶永遠不涼。', '2:never is,never being', 'May your tea never is cold.', '祝願：May 加原形 be。', 'cup heart']
        ] }
      ]
    },
    {
      name: '省掉主角、天氣許可的話', shape: 'MSV', plus: 1, idea: '前面那一截沒有主角，主角就是後面那個：While climbing 是誰在爬？看逗號後面。有些短語連主角都不用，本身就是一個條件：weather permitting、judging by、given that。',
      ex: 0,
      cmp: [['While climbing, the door closed.', 'While climbing, she heard the door close.', '門不會爬樓梯；爬的是 she。'], ['If it possible, come early.', 'If possible, come early.', '省掉 it is 兩個字：If possible。']],
      lessons: [
        { name: '主角在後面', s: [
          ['While climbing the stairs,~爬樓梯的時候|she~她|counted~數|every step~每一級', 'MSVO', '她一邊爬樓梯，一邊數每一級。', '0:While climbed the stairs;,While she climbing the stairs;', 'While climbed the stairs, she counted every step.', '主角是 she，前面省掉：While climbing。', 'woman stairs'],
          ['When asked,~被問到的時候|he~他|pointed~指着|at the sea~海', 'MSVA', '別人問他，他就指着海。', '0:When asking;,When he asked him;', 'When asking, he pointed at the sea.', '他被人問：When asked。', 'man wave'],
          ['Once lit,~一點着|the lamp~那盞燈|burns~會燒|all night~整晚', 'MSVM', '那盞燈一點着，就會亮整晚。', '0:Once light it;,Once lighting;', 'Once light it, the lamp burns all night.', '燈被點着：Once lit。', 'light moon'],
          ['Though tired,~雖然累|the keeper~燈塔員|stayed~保持|awake~醒着', 'NSVC', '燈塔員雖然累，也沒有睡。', '0:Though tiring;,Although he tired;', 'Although he tired, the keeper stayed awake.', '省掉 he was：Though tired。', 'man light'],
          ['Before leaving,~離開之前|check~檢查|the oil~油', 'MVO', '離開之前，檢查一下油。', '0:Before leave;,Before to leave;', 'Before leave, check the oil.', 'before 後面加 ing：leaving。', 'door check']
        ] },
        { name: '兩三個字的條件', s: [
          ['If possible,~可以的話|land~靠岸|before dark~天黑之前', 'NVM', '可以的話，天黑前靠岸。', '0:If it possible;,If be possible;', 'If it possible, land before dark.', '省掉 it is：If possible。', 'boat moon'],
          ['If lost,~如果迷路|follow~跟着|the light~那道光', 'NVO', '如果迷了路，就跟着光走。', '0:If lose;,If you lost it is;', 'If lose, follow the light.', '省掉 you are：If lost。', 'light question'],
          ['When in doubt,~有疑問的時候|ring~敲|the bell~那個鐘', 'MVO', '有疑問，就敲鐘。', '0:When doubt;,When in doubts are;', 'When doubt, ring the bell.', '固定說法：When in doubt。', 'bell question'],
          ['Keep~保持|the glass~玻璃|clean~乾淨|where necessary~有需要的地方', 'VOCA', '有需要的地方，把玻璃抹乾淨。', '3:where necessarily,where is necessary it', 'Keep the glass clean where necessarily.', '省掉 it is：where necessary。', 'window spark'],
          ['Unless told~除非有人告訴你|otherwise,~別的安排|stay~留在|inside~裏面', 'NDVA', '除非另有通知，否則留在室內。', '0:Unless tell,Unless telling', 'Unless tell otherwise, stay inside.', '你被人告訴：Unless told。', 'home umbrella']
        ] },
        { name: '不用主角的開頭', s: [
          ['Weather permitting,~天氣許可的話|the boat~船|leaves~開出|at six~六點', 'NSVM', '天氣許可的話，船六點開出。', '0:Weather permits;,Weather is permitting;', 'Weather permits, the boat leaves at six.', '條件短語：Weather permitting。', 'sun boat'],
          ['Judging by the sky,~看天色|it~（天）|will rain~會下雨', 'NSV', '看天色，快要下雨了。', '0:Judge by the sky;,Judged by the sky;', 'Judge by the sky, it will rain.', '根據什麼來猜：Judging by。', 'cloud rain'],
          ['All things considered,~整體來說|it~這|was~是|a good year~不錯的一年', 'NSVO', '整體來說，今年不錯。', '0:All things considering;,All thing considers;', 'All things considering, it was a good year.', '全部都想過：All things considered。', 'calendar smile'],
          ['Given the storm,~考慮到那場風暴|they~他們|did~做得|well~很好', 'NSVD', '以那場風暴來說，他們已經做得很好。', '0:Giving the storm;,Give the storm;', 'Giving the storm, they did well.', '考慮到：Given。', 'wave check'],
          ['That said,~話雖如此|I~我|miss~想念|the sea~那片海', 'NSVO', '話雖如此，我還是想念大海。', '0:That saying;,Said that is;', 'That saying, I miss the sea.', '轉個方向說：That said。', 'heart wave']
        ] }
      ]
    },
    {
      name: '否定的是哪一部分', shape: 'SVO', plus: 1, idea: "not 放在哪裏，就否定哪一部分。Not everyone 是「不是人人」，不是「沒有人」。I don't think he knows 的 not 走到了前面，真正的意思是「我想他不知道」。can't … too 是怎樣做都不夠。",
      ex: 0,
      cmp: [['Everyone did not see the gorilla. Half did.', 'Not everyone saw the gorilla. Half did.', '一半人見到：Not everyone。'], ["I think he doesn't is right.", "I don't think he is right.", "英文喜歡把 not 放前面：I don't think。"]],
      lessons: [
        { name: '不是全部', s: [
          ['Not everyone~不是人人|saw~看見|the gorilla~那隻大猩猩', 'SVO', '不是人人都看見那隻大猩猩。', '0:Everyone not,No everyone', 'No everyone saw the gorilla.', '不是全部：Not everyone。', 'eye people'],
          ['Not all~不是所有|memories~記憶|are true~都是真的', 'NSC', '不是所有記憶都是真的。', '0:No all,Not every', 'Not every memories are true.', '後面有 -s：Not all。', 'brain cross'],
          ['The test~那個測試|does not always~不是每次都|work~有效', 'SMV', '那個測試不是每次都有效。', '1:always not does,not always does', 'The test not always does work.', '不是每次：does not always。', 'check question'],
          ['None of us~我們沒有一個|noticed~留意到|the mistake~那個錯', 'SVO', '我們沒有一個人留意到那個錯。', '0:Not any of us,No of us', 'No of us noticed the mistake.', '一個都沒有：None of us。', 'people cross'],
          ['Neither answer~兩個答案都不|is~（是）|completely wrong~完全錯', 'SVC', '兩個答案都不是完全錯。', '0:Both not answer,Either not answer', 'Either not answer is completely wrong.', '兩個都不：Neither answer。', 'versus check']
        ] },
        { name: 'not 走到前面', s: [
          ["I don't think~我不認為|he~他|knows~知道|the answer~答案", 'NSVO', '我想他不知道答案。', '0:I think not,I not think', 'I not think he knows the answer.', "not 走到前面：I don't think。", 'man question'],
          ["She doesn't believe~她不相信|that~（那）|dogs~狗|can lie~會說謊", 'NDSV', '她不相信狗會說謊。', "0:She believes not,She isn't believe", "She isn't believe that dogs can lie.", "不相信：doesn't believe。", 'dog speech'],
          ["He didn't come~他不是來|because he was sad,~因為傷心|but because he was hungry~而是因為肚餓", 'SNN', '他來不是因為傷心，而是因為肚餓。', '2:and because he was hungry,but he was hungry because', "He didn't come because he was sad, and because he was hungry.", '不是這樣，而是那樣：not … but。', 'man bowl'],
          ["I'm afraid~恐怕|not~不行", 'NO', '恐怕不行。', "1:no,doesn't", "I'm afraid no.", "恐怕不行：I'm afraid not。", 'hand cross'],
          ["It isn't that~不是說|I~我|don't like~不喜歡|you~你", 'NSVO', '我不是不喜歡你。', "0:It that isn't,Isn't it that", "It that isn't I don't like you.", "不是說：It isn't that。", 'heart question']
        ] },
        { name: '怎樣都不夠、一點也不', s: [
          ["You can't be~你怎樣都不會|too careful~太小心|with your memory~對自己的記憶", 'SCA', '對自己的記憶，怎樣小心也不夠。', '1:so careful,enough careful', "You can't be enough careful with your memory.", "多小心都不夠：can't be too careful。", 'brain law'],
          ['The horse~那匹馬|was anything but~絕不是|stupid~笨', 'SVC', '那匹馬一點也不笨。', '1:was nothing but,was everything but', 'The horse was nothing but stupid.', '絕不是：anything but。', 'brain spark'],
          ['He~他|saw~看見|nothing but~只有|the ball~那個球', 'SVDO', '他只看見那個球。', '2:anything but,nothing that', 'He saw nothing that the ball.', '只有：nothing but。', 'ball eye'],
          ['The answer~答案|is far from~遠遠不是|simple~簡單', 'SVC', '答案一點也不簡單。', '1:is far for,is long from', 'The answer is far for simple.', '離簡單很遠：far from。', 'map question'],
          ['We~我們|no longer~不再|trust~相信|our eyes~自己的眼睛', 'SMVO', '我們不再相信自己的眼睛。', '1:not longer,no long', 'We not longer trust our eyes.', '以前會，現在不會：no longer。', 'eye lens']
        ] }
      ]
    },
    {
      name: 'a、the，還是什麼都不放', shape: 'SVAO', plus: 1, idea: '同一個名詞，前面換一個小字，意思就不同。go to school 是去上學，go to the school 是去那間學校的地方；the deaf 是所有聾人；a Mr Lee 是一位我不認識的李先生；the very word 是正正那個字。',
      ex: 0,
      cmp: [['She went to the hospital by the car.', 'She went to the hospital by car.', 'by 加交通工具，什麼都不放：by car。'], ['A Mr Lee I told you about is here.', 'The Mr Lee I told you about is here.', '說過的那一位：the。']],
      lessons: [
        { name: '不放小字：去做那件事', s: [
          ['The children~孩子們|go to school~上學|by bus~坐巴士', 'SVA', '孩子們坐巴士上學。', '2:by the bus,with bus', 'The children go to school by the bus.', '用什麼交通：by bus，不放 the。', 'bus bag'],
          ['He~他|was sent to~被送去|prison~監獄（坐牢）|for stealing~因為偷東西', 'SVOA', '他因為偷東西而坐牢。', '2:the prison,a prison', 'He was sent to the prison for stealing.', '去坐牢，不是去參觀：prison。', 'cuffs door'],
          ['His wife~他太太|went to~去|the prison~那間監獄|to visit him~探他', 'SVON', '他太太去那間監獄探他。', '2:prison,prisons', 'His wife went to prison to visit him.', '她不是坐牢，是去那個地方：the prison。', 'woman building'],
          ['Language~語言|is learned~是學來的|at home~在家裏', 'SVA', '語言是在家裏學會的。', '0:The language,A language', 'The language is learned at home.', '說所有語言，不放小字：Language。', 'speech home'],
          ['We~我們|talked~談|face to face~面對面|for an hour~一小時', 'SVDM', '我們面對面談了一小時。', '2:a face to a face,the face to face', 'We talked a face to a face for an hour.', '固定一對，不放小字：face to face。', 'people speech']
        ] },
        { name: 'the：說的是一整類', s: [
          ['The school~那間學校|is~是|for the deaf~給聾人的', 'SVA', '那間學校是給聾人讀的。', '2:for deaf,for the deafs', 'The school is for the deafs.', 'the 加形容詞，說那一類人：the deaf。', 'building ear'],
          ['The tiger~老虎（這種動物）|is~是|a quiet hunter~安靜的獵人', 'SVO', '老虎是一種安靜的獵人。', '0:Tiger,The tigers', 'Tiger is a quiet hunter.', '用一隻代表整類：The tiger。', 'cat eye'],
          ['The printing press~印刷機|changed~改變了|the world~世界', 'SVO', '印刷機改變了世界。', '0:Printing press,A printing presses', 'Printing press changed the world.', '說一種發明：The printing press。', 'printer globe'],
          ['The young~年輕人|teach~教|the old~老人家|new words~新字', 'SVOO', '年輕人教老人家新字。', '0:The youngs,A young', 'The youngs teach the old new words.', '年輕人：the young，不加 -s。', 'people speech'],
          ['He~他|is paid~領工資|by the word~按字數', 'SVA', '他的工資按字數計算。', '2:by word,by a words', 'He is paid by a words.', '按什麼計算：by the word。', 'pen money']
        ] },
        { name: 'a：一位、一件，the very：正正是', s: [
          ['A Mr Lee~一位李先生|called~打過電話|this morning~今天早上', 'SVM', '今天早上有一位李先生打過電話來。', '0:The Mr Lees,An Mr Lee', 'An Mr Lee called this morning.', '你不認識的一位：a Mr Lee。', 'phone man'],
          ['That~那|is~是|the very word~正正那個字|I needed~我需要的', 'SVON', '那正正就是我需要的字。', '2:very word,a very word', 'That is a very word I needed.', '正正是那個：the very。', 'arrow book'],
          ['She~她|has~有|a knowledge~一種認識|of four languages~四種語言的', 'SVOA', '她懂四種語言。', '2:the knowledges,knowledges', 'She has the knowledges of four languages.', '後面有 of，可以說 a knowledge。', 'brain globe'],
          ['The painting~那幅畫|is~是|a Picasso~一幅畢加索', 'SVO', '那幅畫是畢加索的作品。', '2:Picasso,the Picassos', 'The painting is Picasso.', '他的一幅作品：a Picasso。', 'frame star'],
          ['Every word~每個字|has~有|a history~一段歷史|of its own~自己的', 'SVOA', '每個字都有自己的歷史。', '3:of it own,of its', 'Every word has a history of it own.', '自己的：of its own，要用 its。', 'oldbook clock']
        ] }
      ]
    },
    {
      name: '腦裏的話、替句子佔位的 it', shape: 'SVNN', plus: 1, idea: '小說很少寫「他想」。作者直接把人物腦裏的話寫出來，時間仍然用過去式：She would buy caps for the boys. 長的部分又喜歡放到後面，前面用 it 佔住位置：It struck her that…、She found it hard to…',
      ex: 0,
      cmp: [['She found hard to sleep.', 'She found it hard to sleep.', '用 it 先佔住位置：found it hard to。'], ['He said he would call tomorrow. He never did.', 'He said he would call the next day. He never did.', '搬進故事：tomorrow 變 the next day。']],
      lessons: [
        { name: '說話搬進故事', s: [
          ['He said~他說|he~他|would leave~會離開|the next day~第二天', 'NSVM', '他說他第二天會離開。', '3:tomorrow day,the next tomorrow', 'He said he would leave the next tomorrow.', '故事裏的「明天」：the next day。', 'man calendar'],
          ['She said~她說|she~她|had seen~見過|him~他|the night before~前一晚', 'NSVOM', '她說前一晚見過他。', '4:the last night before,yesterday before', 'She said she had seen him yesterday before.', '故事裏的「昨晚」：the night before。', 'woman moon'],
          ['He asked~他問|if they~他們是否|had met~見過面|before~以前', 'NSVM', '他問他們以前有沒有見過面。', '1:that they,do they', 'He asked do they had met before.', '問是不是：asked if。', 'man question'],
          ['The boy told me~男孩告訴我|his mother~他媽媽|was waiting~正在等|there~在那裏', 'NSVA', '男孩告訴我，他媽媽正在那裏等。', '2:is wait,waits there', 'The boy told me his mother is wait there.', '說話搬進故事：is 變 was。', 'woman clock'],
          ['That night~那天晚上|they~他們|promised~答應|to write~寫信', 'MSVV', '那天晚上，他們答應寫信。', '0:Tonight then,That tonight', 'That tonight they promised to write.', '故事裏的「今晚」：that night。', 'letter moon']
        ] },
        { name: 'it 先佔位置', s: [
          ['It~（它）|never occurred to~從來沒有想到|her~她|to ask~去問', 'SVON', '她從來沒有想過要問。', '1:never occurred,was never occurred to', 'It never occurred her to ask.', '念頭走到她那裏：occurred to her。', 'woman question'],
          ['She~她|found it hard~覺得很難|to say~說|goodbye~再見', 'SVVO', '她覺得很難開口說再見。', '1:found hard,found it hardly', 'She found hard to say goodbye.', 'it 佔住位置：found it hard to。', 'woman hand'],
          ['He~他|made it clear~說得很清楚|that he would not come~他不會來', 'SVN', '他說得很清楚，他不會來。', '1:made clear it,did it clear', 'He did it clear that he would not come.', 'it 佔位：made it clear that。', 'man cross'],
          ['We~我們|took it for granted~當成理所當然|that she was happy~她很快樂', 'SVN', '我們一直以為她當然很快樂。', '1:took for granted it,take it granted', 'We took for granted it that she was happy.', '當成一定是：took it for granted。', 'people smile'],
          ['It~（它）|struck~突然想到|him~他|that the house was empty~屋裏沒有人', 'SVON', '他突然想到，屋裏沒有人。', '1:was struck,stroke', 'It was struck him that the house was empty.', '念頭突然打中他：It struck him。', 'home spark']
        ] },
        { name: '直接寫腦裏的話', s: [
          ['She~她|would buy~會買|a hat~一頂帽|for the baby~給寶寶', 'SVOA', '（心想）她要給寶寶買一頂帽。', '1:would bought,will bought', 'She would bought a hat for the baby.', '腦裏的計劃：would 加原形。', 'hat baby'],
          ['How~怎麼|could he~他竟然可以|have forgotten~忘記了', 'DSV', '（心想）他怎麼竟然忘記了？', '2:has forgotten,have forget', 'How could he have forget?', '責怪以前的事：could have forgotten。', 'man question'],
          ['Of course~當然|he~他|had locked~鎖了|the door~門', 'DSVO', '（心想）他當然鎖了門。', '2:has lock,had lock', 'Of course he had lock the door.', '之前鎖好了：had locked。', 'door key'],
          ['Tomorrow~明天|she~她|would be~就會|free~自由', 'MSVC', '（心想）到了明天，她就自由了。', '2:would being,is would', 'Tomorrow she would being free.', 'Tomorrow 跟 would 一起，是她腦裏的話。', 'calendar sun'],
          ['What~多麼|a small parcel~小的一包|it~它|was~是', 'NOSV', '那一包真小啊！', '1:small a parcel,small parcel', 'What small a parcel it was!', '感嘆：What a 加名詞。', 'gift eye']
        ] }
      ]
    }
  ],

  /* 測試卷：每卷 10 題，一題對一關；句子冇喺課堂出現過，先測到係咪真係識砌。
     格式：[英文磁石, 顏色, 中文, 多餘磁石, 圖] */
  tests: {
    A: [
      ['My room|is|clean', 'SVC', '我的房間很乾淨。', 'are,am', 'bed'],
      ['The baby|is|sleeping', 'SVV', '嬰兒正在睡覺。', 'are,sleep', 'baby zzz'],
      ["I|don't|have|cash", 'SVVO', '我沒有現金。', 'am,not', 'man money cross'],
      ['The office|is|near|the station', 'SVAA', '公司在車站附近。', 'has,are', 'building train'],
      ['She|gave|me|her number', 'SVIO', '她給了我她的電話號碼。', 'I,to', 'woman phone'],
      ['The movie|made|us|sad', 'SVOC', '電影令我們很傷心。', 'are,we', 'people sad'],
      ['I|put|the money|in my pocket', 'SVOA', '我把錢放進了袋子裏。', 'am,to', 'man money'],
      ['I|think|she|is|angry', 'SVNNN', '我覺得她很生氣。', 'her,are', 'woman angry'],
      ['The book|on the desk|is|mine', 'SDVC', '桌子上的那本書是我的。', 'my,are', 'book table'],
      ['I|stayed|home|because|I|was|sick', 'SVAMMMM', '我留在家，因為我病了。', 'so,is', 'home bed']
    ],
    B: [
      ['My hands|are|cold', 'SVC', '我的雙手很冷。', 'is,am', 'man drop'],
      ['The kids|are|playing', 'SVV', '那些小朋友正在玩。', 'is,play', 'kid smile'],
      ["He|doesn't|drink|beer", 'SVVO', '他不喝啤酒。', 'is,not', 'man beer cross'],
      ['My car|is|behind|the hotel', 'SVAA', '我的車在酒店後面。', 'has,are', 'car building'],
      ['He|showed|me|his passport', 'SVIO', '他給我看他的護照。', 'I,to', 'man book'],
      ['The trip|made|her|tired', 'SVOC', '那個旅程令她很累。', 'is,she', 'woman zzz'],
      ['She|put|the photo|on the wall', 'SVOA', '她把照片掛在牆上。', 'is,to', 'woman photo'],
      ['I|think|they|are|lost', 'SVNNN', '我覺得他們迷路了。', 'them,is', 'people question'],
      ['The shop|near the station|is|closed', 'SDVC', '車站附近的那家店鋪關了門。', 'close,are', 'shop cross'],
      ['We|took|a taxi|because|it|was|late', 'SVOMMMM', '我們坐的士，因為太晚了。', 'so,is', 'people car clock']
    ]
  }
};
