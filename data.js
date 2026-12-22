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
    S: { n: '主角', q: '邊個？乜嘢？' },
    V: { n: '動詞', q: '做乜？係咪？' },
    O: { n: '對象', q: '對住乜嘢做？' },
    I: { n: '收件人', q: '俾邊個？' },
    C: { n: '狀態', q: '點樣？係乜人？' },
    A: { n: '地點', q: '喺邊？去邊？' },
    N: { n: '大件', q: '成件事塞入一格' },
    D: { n: '標籤', q: '邊一個？' },
    M: { n: '背景', q: '幾時？點解？點樣？' }
  },

  stages: [
    {
      name: '係點樣', shape: 'SVC', idea: '講一個人、一樣嘢係點樣，中間一定要有 am、is、are。',
      ex: 0,
      cmp: [['I very tired.', 'I am very tired.', '中文「我好攰」冇「係」字，英文一定要有。'], ['He are busy.', 'He is busy.', 'I 用 am，he／she／it 用 is，其他用 are。']],
      lessons: [
        { name: '我而家點', s: [
          ['I~我|am~係|tired~攰', 'SVC', '我好攰。', '1:is,are', 'I very tired.', '「攰」唔係動詞，前面要有 am。', 'man zzz'],
          ['She~佢|is~係|busy~忙', 'SVC', '佢好忙。', '1:are,am', 'She busy.', '中文唔使講「係」，英文要有 is。', 'woman list'],
          ['We~我哋|are~係|late~遲到', 'SVC', '我哋遲到。', '1:is,am', 'We is late.', 'we 係幾個人，用 are。', 'people clock'],
          ['They~佢哋|are~係|ready~準備好', 'SVC', '佢哋準備好。', '1:is,am', 'They ready.', 'ready 係狀態，前面要有 are。', 'people check'],
          ['I~我|am~係|hungry~肚餓', 'SVC', '我肚餓。', '2:hunger,food', 'I am hunger.', 'hungry 先係「肚餓」嘅樣，hunger 係名詞。', 'man bowl']
        ] },
        { name: '邊個係邊個', s: [
          ['I~我|am~係|a driver~司機', 'SVC', '我係司機。', '2:driver,drive', 'I am driver.', '講一份工，前面要加 a。', 'man car'],
          ['He~佢|is~係|my boss~我老細', 'SVC', '佢係我老細。', '2:me boss,I boss', 'He is me boss.', '「我嘅」係 my，唔係 me。', 'boss'],
          ['This~呢位|is~係|my wife~我老婆', 'SVC', '呢位係我老婆。', '1:are,am', 'This my wife.', '介紹人用 This is，is 唔可以漏。', 'woman heart'],
          ['We~我哋|are~係|friends~朋友', 'SVC', '我哋係朋友。', '2:friend,friendly', 'We are friend.', '多過一個人，尾要加 s。', 'people heart'],
          ['My name~我個名|is~係|Ken~Ken', 'SVC', '我個名叫 Ken。', '0:I name,Me name', 'I name is Ken.', '「我個名」係 my name。', 'man speech', 'Ken|is|my name']
        ] },
        { name: '樣嘢點樣', s: [
          ['It~（呢個）|is~係|too expensive~太貴', 'SVC', '太貴喇。', '0:He,They', 'Very expensive it.', '中文可以冇主角，英文要用 it 頂住個位。', 'bag money'],
          ['The soup~啲湯|is~係|hot~熱', 'SVC', '啲湯好熱。', '1:are,am', 'The soup very hot.', '湯數唔到，當一樣嘢，用 is。', 'bowl fire'],
          ['The room~間房|is~係|small~細', 'SVC', '間房好細。', '1:are,am', 'The room small.', '「細」係狀態，前面要有 is。', 'bed'],
          ['The shoes~對鞋|are~係|nice~靚', 'SVC', '對鞋好靚。', '1:is,am', 'The shoes is nice.', '鞋有兩隻，shoes 用 are。', 'shoe heart'],
          ['Today~今日|is~係|Monday~星期一', 'SVC', '今日係星期一。', '1:are,am', 'Today Monday.', '中文可以話「今日星期一」，英文要有 is。', 'calendar']
        ] }
      ]
    },
    {
      name: '自己做', shape: 'SV', idea: '有啲動詞自己做完就完，後面唔使再加嘢。',
      ex: 1,
      cmp: [['He smoke.', 'He smokes.', 'he／she／it 平時做嘅嘢，動詞尾加 s。'], ['The bus is stopped yesterday.', 'The bus stopped yesterday.', '已經發生咗，動詞自己變過去式，唔使加 is。']],
      lessons: [
        { name: '平時做', s: [
          ['He~佢|smokes~食煙', 'SV', '佢食煙。', '1:smoke,smoking', 'He smoke.', 'he 平時做嘅嘢，動詞尾加 s。', 'man smoke'],
          ['She~佢|drives~揸車', 'SV', '佢識揸車，平時都揸。', '1:drive,driving', 'She is drive.', '已經有動詞 drives，唔使再加 is。', 'woman car'],
          ['I~我|work~返工|every day~日日', 'SVM', '我日日返工。', '1:am work,works', 'I am work every day.', '動詞自己企得住，前面唔使 am。', 'man building'],
          ['My father~我爸爸|snores~扯鼻鼾', 'SV', '我爸爸瞓覺會扯鼻鼾。', '1:snore,snoring', 'My father snore.', 'my father ＝ he，動詞要加 s。', 'man bed'],
          ['They~佢哋|swim~游水|on Sundays~逢星期日', 'SVM', '佢哋逢星期日游水。', '2:in Sundays,at Sundays', 'They swim in Sundays.', '星期幾用 on。', 'people wave']
        ] },
        { name: '發生咗', s: [
          ['The bus~架巴士|stopped~停咗', 'SV', '架巴士停咗。', '1:stop,is stop', 'The bus is stop.', '「咗」＝過去式，stop 變 stopped。', 'bus cross'],
          ['I~我|slept~瞓|well~好好', 'SVM', '我瞓得好好。', '2:good,nice', 'I slept good.', '形容「點樣做」用 well，唔用 good。', 'bed smile'],
          ['The baby~BB|cried~喊咗', 'SV', 'BB 喊咗。', '1:cry,crying', 'The baby cry.', 'cry 變過去式：y 改做 ied。', 'baby drop'],
          ['We~我哋|waited~等咗|for an hour~一個鐘', 'SVM', '我哋等咗一個鐘。', '2:in an hour,at an hour', 'We waited an hour already for.', '講幾耐用 for，放喺時間前面。', 'people clock'],
          ['The train~架火車|left~走咗', 'SV', '架火車走咗。', '1:leave,leaving', 'The train is leave.', 'leave 嘅過去式係 left。', 'train']
        ] },
        { name: '做緊同會做', s: [
          ['The phone~電話|is ringing~響緊', 'SV', '電話響緊。', '1:ringing,is ring', 'The phone ringing.', '「緊」＝ is ＋ 動詞ing，兩樣都要。', 'phone sound'],
          ['It~（天）|is raining~落緊雨', 'SV', '落緊雨。', '1:raining,is rain', 'Is raining.', '中文冇主角，英文要用 it。', 'rain'],
          ['My boss~我老細|will call~會打嚟', 'SV', '我老細會打嚟。', '1:will calls,will calling', 'My boss will calls.', 'will 後面用動詞原本個樣。', 'boss phone'],
          ['The shop~間舖|closes~閂門|at nine~九點', 'SVM', '間舖九點閂門。', '2:on nine,in nine', 'The shop closes in nine.', '幾點鐘用 at。', 'shop clock'],
          ["The WiFi~WiFi|doesn't work~用唔到", 'SV', 'WiFi 用唔到。', "1:not work,isn't work", 'The WiFi not work.', "「唔」唔可以淨係 not，要用 doesn't。", 'wifi cross']
        ] }
      ]
    },
    {
      name: '做啲嘢', shape: 'SVO', idea: '有啲動詞講完未完，後面一定要有個對象。',
      ex: 0,
      cmp: [['I not eat beef.', "I don't eat beef.", "「唔」＝ don't／doesn't，過去用 didn't。"], ['You have a map?', 'Do you have a map?', '問人嘢，前面加 Do。']],
      lessons: [
        { name: '買嘢食嘢', s: [
          ['I~我|drink~飲|coffee~咖啡', 'SVO', '我飲咖啡。', '1:am drink,drinks', 'I am drink coffee.', '已經有 drink，唔使 am。', 'man cup'],
          ['I~我|want~想要|this one~呢個', 'SVO', '我想要呢個。', '1:am want,wants', 'I am want this one.', 'want 自己係動詞，唔使 am。', 'man bag'],
          ['She~佢|eats~食|noodles~麵', 'SVO', '佢食麵。', '1:eat,eating', 'She eat noodles.', 'she 平時做嘅嘢，加 s。', 'woman bowl'],
          ['We~我哋|need~需要|a bag~一個袋', 'SVO', '我哋要一個袋。', '2:bag,a bags', 'We need bag.', '一個袋要講 a bag，a 唔可以漏。', 'people bag'],
          ['I~我|have~有|a question~一條問題', 'SVO', '我有條問題。', '2:question,a questions', 'I have question.', '一條問題：a question。', 'man question']
        ] },
        { name: '返工做咗', s: [
          ['I~我|sent~寄咗|the email~封電郵', 'SVO', '我寄咗封電郵。', '1:send,sended', 'I sended the email.', 'send 嘅過去式係 sent。', 'man mail'],
          ['He~佢|fixed~整返好|the printer~部打印機', 'SVO', '佢整返好部打印機。', '1:fix,is fixed', 'He is fixed the printer.', '過去式自己企得住，唔使加 is。', 'man printer'],
          ['I~我|lost~唔見咗|my phone~我部電話', 'SVO', '我唔見咗部電話。', '1:lose,losed', 'I losed my phone.', 'lose 嘅過去式係 lost。', 'man phone question'],
          ['We~我哋|finished~做完|the job~份工作', 'SVO', '我哋做完份工作。', '1:finish,finishing', 'We are finish the job.', '做完咗：finish 加 ed，唔使 are。', 'people check'],
          ['She~佢|knows~識|my boss~我老細', 'SVO', '佢識我老細。', '1:know,is know', 'She is know my boss.', 'know 自己係動詞，she 要加 s。', 'woman boss']
        ] },
        { name: '唔要、有冇', s: [
          ["I~我|don't eat~唔食|beef~牛肉", 'SVO', '我唔食牛肉。', "1:not eat,no eat", 'I not eat beef.', "「唔食」係 don't eat。", 'steak cross'],
          ["He~佢|doesn't like~唔鍾意|me~我", 'SVO', '佢唔鍾意我。', "2:I,my", "He doesn't like I.", '做對象嘅「我」係 me，唔係 I。', 'man heart cross'],
          ["I~我|didn't see~見唔到|him~佢", 'SVO', '我見唔到佢。', "1:didn't saw,not saw", "I didn't saw him.", "didn't 已經係過去，後面用返 see。", 'man question'],
          ['Do~（問）|you~你|have~有|a map~地圖', 'VSVO', '你有冇地圖？', '0:Are,Does', 'Are you have a map?', '問「有冇」用 Do，唔係 Are。', 'map question'],
          ['Do~（問）|you~你哋|take~收|credit cards~信用卡', 'VSVO', '你哋收唔收信用卡？', '0:Are,Is', 'You take credit cards or not take?', '「收唔收」唔使講兩次，前面加 Do 就得。', 'card question']
        ] }
      ]
    },
    {
      name: '喺邊度', shape: 'SVA', idea: '講喺邊、去邊：地點放喺動詞後面，唔好放前面。',
      ex: 0,
      cmp: [['I in Kowloon live.', 'I live in Kowloon.', '中文「我喺九龍住」，英文先講「住」再講地點。'], ['Where the station is?', 'Where is the station?', '問「喺邊」：Where 之後即刻接 is。']],
      lessons: [
        { name: '我住邊', s: [
          ['I~我|live~住|in Kowloon~喺九龍', 'SVA', '我喺九龍住。', '2:at Kowloon,on Kowloon', 'I in Kowloon live.', '先講動詞，再講地點。地區用 in。', 'man building'],
          ['She~佢|is~係|at work~返工嗰度', 'SVA', '佢返緊工。', '2:in work,on work', 'She at work.', '講人喺邊，都要有 is。', 'woman building'],
          ['The toilet~廁所|is~係|over there~喺嗰邊', 'SVA', '廁所喺嗰邊。', '1:are,has', 'The toilet over there.', '「喺」＝ is ＋ 地點。', 'toilet arrow'],
          ['My keys~我啲鎖匙|are~係|in the car~喺車入面', 'SVA', '我啲鎖匙喺車入面。', '2:in car the,on the car', 'My keys in the car.', '「入面」用 in，前面要有 are。', 'key car'],
          ['We~我哋|are~係|on the bus~喺巴士上', 'SVA', '我哋喺巴士上面。', '2:in bus,at bus', 'We are in bus.', '搭緊巴士講 on the bus。', 'people bus']
        ] },
        { name: '去邊', s: [
          ['We~我哋|went~去咗|to Japan~日本', 'SVA', '我哋去咗日本。', '2:Japan,in Japan', 'We went Japan.', '去一個地方，地名前面要有 to。', 'people plane'],
          ['I~我|am going~返緊|home~屋企', 'SVA', '我返緊屋企。', '2:to home,at home', 'I am going to home.', 'home 係例外，唔使 to。', 'man home'],
          ['She~佢|came~嚟咗|to my office~我公司', 'SVA', '佢嚟咗我公司。', '1:come,comed', 'She came my office.', 'came 後面要有 to。', 'woman building'],
          ['He~佢|walks~行路去|to the station~車站', 'SVA', '佢行路去車站。', '1:walk,walking', 'He walk to the station.', 'he 平時做嘅嘢，walk 加 s。', 'man train'],
          ['They~佢哋|moved~搬咗|to Canada~去加拿大', 'SVA', '佢哋搬咗去加拿大。', '2:Canada,at Canada', 'They moved Canada.', '「搬去」嘅「去」就係 to。', 'people box plane']
        ] },
        { name: '問路', s: [
          ['Where~喺邊|is~係|the station~車站', 'AVS', '車站喺邊？', '1:are,does', 'Where the station is?', '問句：Where 之後即刻接 is。', 'train question'],
          ['Where~喺邊|do~（問）|you~你|live~住', 'AVSV', '你住喺邊？', '1:are,does', 'Where you live?', '有動詞 live，要用 do 幫手問。', 'home question'],
          ['This bus~呢架巴士|goes~去|to the airport~機場', 'SVA', '呢架巴士去機場。', '1:go,going', 'This bus go to the airport.', 'this bus ＝ it，go 變 goes。', 'bus plane'],
          ['The bank~銀行|is~係|next to the hotel~喺酒店隔籬', 'SVA', '銀行喺酒店隔籬。', '2:next the hotel,the hotel next', 'The bank is the hotel next to.', '「隔籬」next to 放喺酒店前面。', 'money building'],
          ['I~我|am staying~住緊|at this hotel~喺呢間酒店', 'SVA', '我住緊呢間酒店。', '1:staying,am stay', 'I staying at this hotel.', '「緊」＝ am ＋ staying。', 'man bed']
        ] }
      ]
    },
    {
      name: '俾人嘢', shape: 'SVIO', idea: '俾、傳、話人知：先講俾邊個，再講俾乜嘢。',
      ex: 0,
      cmp: [['He gave a card me.', 'He gave me a card.', '中文「俾張卡我」，英文掉轉：先「我」後「張卡」。'], ['She told to me the price.', 'She told me the price.', '收件人前面唔使加 to。']],
      lessons: [
        { name: '俾咗', s: [
          ['He~佢|gave~俾咗|me~我|a card~一張卡', 'SVIO', '佢俾咗張卡我。', '2:I,my', 'He gave a card me.', '先收件人 me，再講嗰樣嘢。', 'man gift card'],
          ['I~我|sent~傳咗|her~俾佢|a message~一個訊息', 'SVIO', '我傳咗個訊息俾佢。', '2:to her,she', 'I sent to her a message.', '收件人放前面，唔使 to。', 'phone speech'],
          ['My wife~我老婆|made~整咗|me~俾我|dinner~晚飯', 'SVIO', '我老婆整咗晚飯俾我。', '1:make,maked', 'My wife made dinner me.', '先 me 後 dinner。make 變 made。', 'woman plate'],
          ['She~佢|showed~俾…睇|us~我哋|the room~間房', 'SVIO', '佢俾我哋睇咗間房。', '2:we,our', 'She showed the room us.', '「俾人睇」一個字：show。先 us 後 the room。', 'woman bed'],
          ['My boss~我老細|gave~俾咗|me~我|a day off~一日假', 'SVIO', '我老細俾咗一日假我。', '3:a off day,day off', 'My boss gave a day off me.', '先 me 後 a day off。', 'boss calendar']
        ] },
        { name: '叫人幫手', s: [
          ['Give~俾|me~我|a minute~一分鐘', 'VIO', '俾一分鐘我。', '0:Gives,To give', 'Give a minute me.', '叫人做嘢，由動詞開始，唔使主角。', 'clock'],
          ['Please send~請傳|me~俾我|the address~個地址', 'VIO', '請傳個地址俾我。', '1:I,my', 'Please send the address me.', '先 me 後 the address。', 'phone pin'],
          ['Tell~話|me~我知|the price~價錢', 'VIO', '話我知幾錢。', '0:Say,Speak', 'Say me the price.', '「話我知」用 tell，唔用 say。', 'speech money'],
          ['Show~俾…睇|me~我|your ticket~你張飛', 'VIO', '俾我睇你張飛。', '0:See,Look', 'See me your ticket.', '「俾我睇」係 show me。', 'ticket'],
          ['Can~可唔可以|you~你|give~俾|me~我|a receipt~一張收據', 'VSVIO', '可唔可以俾張收據我？', '2:gives,giving', 'You can give a receipt me?', '問人：Can 放最前。之後先 me 後 a receipt。', 'list question']
        ] },
        { name: '請客、教、借', s: [
          ["I~我|will buy~會買|you~俾你|lunch~午餐", 'SVIO', '我請你食晏。', '1:buying,will buys', 'I will buy lunch you.', '「請你食晏」＝買午餐俾你，先 you 後 lunch。', 'man plate'],
          ['Can~可唔可以|you~你|lend~借|me~俾我|a pen~一支筆', 'VSVIO', '可唔可以借支筆俾我？', '2:borrow,lends', 'Can you borrow me a pen?', '借出去用 lend；borrow 係借入嚟。', 'pen question'],
          ['He~佢|taught~教|me~我|English~英文', 'SVIO', '佢教過我英文。', '1:teach,teached', 'He teached me English.', 'teach 嘅過去式係 taught。', 'man book'],
          ['They~佢哋|charged~收咗|us~我哋|fifty dollars~五十蚊', 'SVIO', '佢哋收咗我哋五十蚊。', '2:we,our', 'They charged fifty dollars us.', '先 us 後 fifty dollars。', 'people money'],
          ['She~佢|told~話咗|me~我知|a secret~一個秘密', 'SVIO', '佢話咗個秘密我知。', '1:said,telled', 'She said me a secret.', '話人知用 tell，過去式係 told。', 'woman speech']
        ] }
      ]
    },
    {
      name: '令人點', shape: 'SVOC', idea: '令一個人、一樣嘢變成點樣：對象後面直接貼狀態。',
      ex: 0,
      cmp: [['This song makes me is happy.', 'This song makes me happy.', '「令我開心」：me 後面直接貼 happy，唔使 is。'], ['My job makes I tired.', 'My job makes me tired.', '動詞後面嘅「我」一定係 me。']],
      lessons: [
        { name: '令我…', s: [
          ['This song~呢首歌|makes~令|me~我|happy~開心', 'SVOC', '呢首歌令我好開心。', '3:happily,is happy', 'This song makes me is happy.', 'me 後面直接貼 happy，唔使 is。', 'sound smile'],
          ['The news~個消息|made~令|her~佢|sad~傷心', 'SVOC', '個消息令佢好傷心。', '2:she,hers', 'The news made she sad.', '動詞後面嘅「佢」用 her。', 'woman sad'],
          ['Coffee~咖啡|keeps~令…一直|me~我|awake~醒住', 'SVOC', '飲咖啡令我瞓唔著。', '1:keep,keeping', 'Coffee keep me awake.', 'coffee ＝ it，keep 要加 s。', 'cup zzz cross'],
          ['The noise~啲嘈音|made~令|him~佢|angry~嬲', 'SVOC', '啲嘈音令佢好嬲。', '3:angrily,anger', 'The noise made him is angry.', 'him 後面直接貼 angry。', 'sound angry'],
          ['My job~我份工|makes~令|me~我|tired~攰', 'SVOC', '我份工令我好攰。', '2:I,my', 'My job makes I tired.', '動詞後面嘅「我」用 me。', 'building zzz']
        ] },
        { name: '搞到樣嘢…', s: [
          ['Keep~保持|the door~度門|open~開住', 'VOC', '開住度門，唔好閂。', '2:is open,opens', 'Keep open is the door.', '先講度門，再講佢嘅狀態。', 'door'],
          ['I~我|got~搞到|my shoes~對鞋|wet~濕咗', 'SVOC', '我整濕咗對鞋。', '3:water,are wet', 'I got my shoes are wet.', '鞋後面直接貼 wet，唔使 are。', 'shoe rain'],
          ['She~佢|painted~油咗|the wall~幅牆|white~白色', 'SVOC', '佢將幅牆油咗做白色。', '1:paint,is paint', 'She painted white the wall.', '先幅牆，後顏色。', 'woman paint'],
          ['Leave~由得|the light~盞燈|on~開住', 'VOC', '盞燈由佢開住，唔好熄。', '2:open,is on', 'Leave the light open.', '燈「開住」係 on，唔係 open。', 'light'],
          ['I~我|like~鍾意|my coffee~我杯咖啡|hot~熱', 'SVOC', '我飲咖啡鍾意飲熱嘅。', '3:is hot,heat', 'I like my coffee is hot.', '咖啡後面直接貼 hot。', 'cup fire']
        ] },
        { name: '叫咩名、覺得點', s: [
          ['They~佢哋|call~叫|me~我|Ben~Ben', 'SVOC', '佢哋叫我 Ben。', '2:I,my', 'They call me is Ben.', '「叫我 Ben」：me 後面直接貼個名。', 'people speech'],
          ['I~我|find~覺得|English~英文|difficult~難', 'SVOC', '我覺得英文好難。', '3:difficulty,is difficult', 'I find English is very difficulty.', '覺得樣嘢點：find ＋ 嗰樣嘢 ＋ 狀態。', 'man book sad'],
          ['We~我哋|named~改名|the dog~隻狗|Lucky~Lucky', 'SVOC', '我哋幫隻狗改名叫 Lucky。', '1:name,are name', 'We named Lucky the dog is.', '先隻狗，後個名。', 'dog heart'],
          ['The test~個測驗|made~令|me~我|nervous~緊張', 'SVOC', '個測驗令我好緊張。', '3:nerve,is nervous', 'The test made me nerve.', 'nervous 先係「緊張」嘅樣。', 'list sad'],
          ['I~我|want~想要|my steak~我塊牛扒|well done~全熟', 'SVOC', '我塊牛扒要全熟。', '3:good done,very cook', 'I want well done is my steak.', '先塊牛扒，後幾熟。全熟係 well done。', 'steak fire']
        ] }
      ]
    },
    {
      name: '放去邊', shape: 'SVOA', idea: '將一樣嘢放去、帶去一個地方：先講嗰樣嘢，再講地點。',
      ex: 1,
      cmp: [['I at home left my phone.', 'I left my phone at home.', '次序：動詞、嗰樣嘢、地點。'], ['Put on the table the bag.', 'Put the bag on the table.', '先個袋，後枱面。']],
      lessons: [
        { name: '放低樣嘢', s: [
          ['Put~放|the bag~個袋|on the table~喺枱面', 'VOA', '放個袋喺枱面。', '2:in the table,at the table', 'Put on the table the bag.', '先個袋，後枱面。「上面」用 on。', 'bag table'],
          ['I~我|left~漏咗|my phone~我部電話|at home~喺屋企', 'SVOA', '我漏咗部電話喺屋企。', '3:in home,on home', 'I at home left my phone.', '地點放最後。喺屋企係 at home。', 'phone home'],
          ['She~佢|put~放咗|the milk~啲奶|in the fridge~入雪櫃', 'SVOA', '佢放咗啲奶入雪櫃。', '1:putted,is put', 'She putted the milk in the fridge.', 'put 嘅過去式都係 put，唔變。', 'woman fridge'],
          ['Hang~掛|your coat~你件褸|here~喺呢度', 'VOA', '件褸掛喺呢度。', '2:to here,at here', 'Hang your coat at here.', 'here 前面唔使 at。', 'shirt arrow'],
          ['He~佢|parked~泊咗|the car~架車|outside~喺出面', 'SVOA', '佢泊咗架車喺出面。', '1:park,is parked', 'He outside parked the car.', '地點放最後。', 'man car']
        ] },
        { name: '送人・帶人', s: [
          ['I~我|will take~會送|you~你|to the airport~去機場', 'SVOA', '我送你去機場。', '3:the airport,in the airport', 'I will take you the airport.', '送去一個地方要有 to。', 'car plane'],
          ['He~佢|drove~揸車送|us~我哋|home~返屋企', 'SVOA', '佢揸車送我哋返屋企。', '3:to home,at home', 'He drove us to home.', 'home 前面唔使 to。', 'car home'],
          ['She~佢|takes~帶|her son~佢個仔|to school~返學', 'SVOA', '佢每日送個仔返學。', '1:take,taking', 'She take her son to school.', 'she 平時做嘅嘢，take 加 s。', 'woman kid'],
          ['Please take~麻煩送|me~我|to this address~去呢個地址', 'VOA', '麻煩車我去呢個地址。', '1:I,my', 'Please take to this address me.', '先 me，後地址。搭的士好用。', 'car pin'],
          ['I~我|sent~寄咗|the box~個箱|to Japan~去日本', 'SVOA', '我寄咗個箱去日本。', '3:Japan,at Japan', 'I sent to Japan box.', '先個箱，後 to Japan。', 'box plane']
        ] },
        { name: '公司同日常', s: [
          ['Write~寫|your name~你個名|on the list~喺張表度', 'VOA', '喺張表度寫低你個名。', '2:at the list,in list the', 'On the list write your name is.', '先你個名，後張表。', 'pen list'],
          ['I~我|keep~放|the receipts~啲單據|in a box~喺個盒入面', 'SVOA', '我將啲單據放喺個盒入面。', '3:on a box in,in box', 'I keep in box the receipts.', '先單據，後個盒。', 'list box'],
          ['She~佢|moved~改咗|the meeting~個會|to Friday~去星期五', 'SVOA', '佢將個會改咗去星期五。', '1:move,is moved', 'She moved to Friday meeting.', '先個會，後星期五。日子都當係「地點」。', 'calendar arrow'],
          ['Can~可唔可以|you~你|put~放|it~佢|in a bag~入袋', 'VSVOA', '可唔可以幫我擺入袋？', '3:he,its', 'Can you put in a bag it?', '先 it，後 in a bag。', 'bag question'],
          ["Don't put~唔好放|it~佢|there~喺嗰度", 'VOA', '唔好放喺嗰度。', "0:Not put,No put", 'Not put there.', "叫人唔好做，用 Don't，仲要講 it。", 'box cross']
        ] }
      ]
    },
    {
      name: '大件', shape: 'SVN', idea: '對象嗰格，可以塞成件事，甚至成句句子入去。',
      ex: 0, plus: 1,
      cmp: [['I want go home.', 'I want to go home.', '第二個動詞前面要有 to，先塞得入去。'], ["I don't know where is he.", "I don't know where he is.", '塞咗入去嘅問句，用返平時次序。']],
      lessons: [
        { name: '塞件事入去', s: [
          ['I~我|want~想|[to_go:V home:A]~返屋企', 'SVN', '我想返屋企。', '2:go home,going home', 'I want go home.', '兩個動詞撞埋，第二個前面加 to。', 'man home'],
          ['I~我|need~要|[to_see:V a_doctor:O]~睇醫生', 'SVN', '我要睇醫生。', '2:see a doctor,seeing a doctor', 'I need see a doctor.', 'need 後面嘅動詞要加 to。', 'man plus'],
          ['She~佢|enjoys~好鍾意|[cooking:V]~煮飯', 'SVN', '佢好享受煮飯。', '2:to cook,cook', 'She enjoys cook.', 'enjoy 後面用 動詞ing。', 'woman plate'],
          ['We~我哋|decided~決定|[to_wait:V]~等', 'SVN', '我哋決定等。', '2:wait,waiting', 'We decided wait.', 'decide 後面嘅動詞要加 to。', 'people clock'],
          ['I~我|forgot~唔記得|[to_lock:V the_door:O]~鎖門', 'SVN', '我唔記得鎖門。', '1:forget,forgetted', 'I forgot lock the door.', '「唔記得做」＝ forgot to 做。', 'door key']
        ] },
        { name: '塞成句入去', s: [
          ['I~我|think~覺得|[he:S is:V right:C]~佢啱', 'SVN', '我覺得佢啱。', '2:he right,him is right', 'I think he right.', '塞入去嗰句都要完整：he is right。', 'man speech check'],
          ['I~我|know~知道|[you:S are:V busy:C]~你好忙', 'SVN', '我知你好忙。', '2:you busy,you is busy', 'I know you busy.', '入面嗰句都要有 are。', 'man list'],
          ['She~佢|said~話|[she:S was:V sick:C]~佢病咗', 'SVN', '佢話佢病咗。', '1:say,told', 'She told she was sick.', '「佢話」用 said；told 後面要有收件人。', 'woman speech bed'],
          ['I~我|hope~希望|[it:S works:V]~搞得掂', 'SVN', '希望搞得掂。', '2:it work,works', 'I hope it work.', '入面嗰句 it 要用 works。', 'smile check'],
          ["I~我|don't know~唔知|[where:A he:S is:V]~佢喺邊", 'SVN', '我唔知佢喺邊。', '2:where is he,where he', "I don't know where is he.", '塞咗入去就唔係問句：where he is。', 'man question']
        ] },
        { name: '大件做主角', s: [
          ['[Learning:V English:O]~學英文|is~係|hard~難', 'NVC', '學英文好難。', '0:Learn English,To learning English', 'Learn English is hard.', '件事做主角，動詞要加 ing。', 'book sad'],
          ['[Smoking:V]~食煙|is not allowed~唔准', 'NV', '唔准食煙。', '0:Smoke,To smoking', 'Smoke is not allowed.', '「食煙」件事：smoking。', 'smoke cross'],
          ['[What:O he:S said:V]~佢講嘅嘢|is~係|true~真', 'NVC', '佢講嘅嘢係真㗎。', '0:He said what,What did he say', 'He said what is true.', '「佢講嘅嘢」＝ what he said。', 'man speech check'],
          ["I~我|don't know~唔知|[what:O to_do:V]~點算", 'SVN', '我唔知點算。', '2:to do what,how to do', "I don't know to do what.", 'what 要放前面：what to do。', 'man question'],
          ['[Finding:V a_taxi:O]~搵的士|takes~要用|time~時間', 'NVO', '搵的士要啲時間。', '0:Find a taxi,To finding a taxi', 'Find a taxi takes time.', '件事做主角，find 加 ing。', 'car clock']
        ] }
      ]
    },
    {
      name: '標籤', shape: 'SDVC', idea: '講清楚邊一個：中文放前面，英文掛喺個名詞後面。',
      ex: 0, plus: 1,
      cmp: [['The wear red shirt man is my boss.', 'The man in the red shirt is my boss.', '「著紅衫嗰個人」：先 the man，再掛標籤。'], ['The I bought phone is broken.', 'The phone I bought is broken.', '「我買嗰部電話」：先 the phone，再掛 I bought。']],
      lessons: [
        { name: '短標籤', s: [
          ['The man~嗰個男人|in the red shirt~著紅衫|is~係|my boss~我老細', 'SDVC', '著紅衫嗰個人係我老細。', '1:on the red shirt,the red shirt', 'The wear red shirt man is my boss.', '先講人，再掛「著紅衫」。', 'man shirt'],
          ['I~我|want~想要|the one~嗰個|on the left~左邊', 'SVOD', '我要左邊嗰個。', '3:in the left,left the', 'I want left side the one.', '先 the one，再講邊一個。', 'arrow box'],
          ['The shop~間舖|near my home~近我屋企|is~係|cheap~平', 'SDVC', '我屋企附近嗰間舖好平。', '1:near of my home,my home near', 'My home near shop is cheap.', '先間舖，再掛「近我屋企」。', 'shop money'],
          ['I~我|would like~想要|a room~一間房|with a window~有窗', 'SVOD', '我想要間有窗嘅房。', '3:have a window,has window', 'I would like a have window room.', '「有窗嘅」掛後面，用 with。', 'bed window'],
          ['The bag~個袋|on the chair~櫈上面|is~係|mine~我嘅', 'SDVC', '櫈上面嗰個袋係我嘅。', '3:my,me', 'The on the chair bag is mine.', '先個袋，再掛「櫈上面」。「我嘅」喺句尾用 mine。', 'bag chair']
        ] },
        { name: '長標籤', s: [
          ['The woman~嗰個女人|who called~打嚟|is~係|my sister~我家姐', 'SDVC', '打嚟嗰個女人係我家姐。', '1:called,she called', 'The called woman is my sister.', '人後面用 who 掛一件事。', 'woman phone'],
          ['I~我|have~有|a friend~個朋友|who lives in Japan~住喺日本', 'SVOD', '我有個朋友住喺日本。', '3:live in Japan,he lives in Japan', 'I have a friend live in Japan.', '第二件事要用 who 掛住。', 'people plane'],
          ['This~呢架|is~係|the bus~巴士|that goes to the airport~去機場', 'SVCD', '呢架係去機場嘅巴士。', '3:go to the airport,it goes to the airport', 'This is go to the airport bus.', '先巴士，再用 that 掛「去機場」。', 'bus plane'],
          ['The phone~部電話|I bought~我買|is~係|broken~壞咗', 'SDVC', '我買嗰部電話壞咗。', '1:I bought it,my bought', 'The I bought phone is broken.', '先部電話，再掛「我買」。', 'phone cross'],
          ['The food~啲嘢食|we ordered~我哋嗌|is~係|cold~凍', 'SDVC', '我哋嗌嗰啲嘢食凍晒。', '1:we ordered it,our ordered', 'We ordered food is cold.', '先嘢食，再掛「我哋嗌」。', 'plate cross']
        ] },
        { name: '一個動詞做標籤', s: [
          ['The girl~個女仔|standing there~企喺嗰度|is~係|my daughter~我個女', 'SDVC', '企喺嗰度個女仔係我個女。', '1:stand there,is standing there', 'The stand there girl is my daughter.', '做緊嘅事掛後面，用 動詞ing。', 'kid arrow'],
          ['I~我|have~有|something~啲嘢|to tell you~要同你講', 'SVOD', '我有啲嘢要同你講。', '3:tell you,telling you', 'I have something tell you.', '「要做嘅嘢」用 to 掛喺後面。', 'man speech'],
          ['I~我|need~要|a place~個地方|to stay~住', 'SVOD', '我要搵個地方住。', '3:stay,staying', 'I need a stay place.', '先地方，再掛 to stay。', 'home question'],
          ['The car~架車|parked outside~泊喺出面|is~係|his~佢嘅', 'SDVC', '泊喺出面嗰架車係佢嘅。', '1:parking outside,is parked outside', 'The outside park car is his.', '俾人泊咗喺度，用 parked。', 'car arrow'],
          ['I~我|got~收到|an email~封電郵|written in English~用英文寫', 'SVOD', '我收到封用英文寫嘅電郵。', '3:write in English,writing in English', 'I got a write in English email.', '俾人寫嘅，用 written。', 'mail speech']
        ] }
      ]
    },
    {
      name: '背景', shape: 'SVOM', idea: '幾時、點解、點樣做：通常放句尾，成件掛上去。',
      ex: 2, plus: 1,
      cmp: [['Because it was cheap, so I bought it.', 'Because it was cheap, I bought it.', '有 because 就唔好再用 so。'], ['I very like this place.', 'I really like this place.', 'very 唔可以貼住動詞，用 really。']],
      lessons: [
        { name: '幾時', s: [
          ['I~我|go~去|to the gym~健身室|after work~收工之後', 'SVAM', '我收工之後去健身室。', '3:after finish work,behind work', 'I after work go to the gym.', '中文放中間，英文放句尾（或者句頭）。', 'man clock'],
          ['Call~打俾|me~我|when you arrive~你到嗰陣', 'VOM', '你到咗就打俾我。', '2:when you will arrive,when arrive you', 'Call me when you will arrive.', 'when 後面講將來，都唔使 will。', 'phone pin'],
          ['I~我|brush~刷|my teeth~牙|before I sleep~我瞓之前', 'SVOM', '我瞓之前刷牙。', '3:before I will sleep,before me sleep', 'I before sleep brush my teeth.', '「之前」before 放喺件事前面。', 'smile bed'],
          ['I~我|have worked~做咗|here~喺度|for ten years~十年', 'SVAM', '我喺度做咗十年。', '1:am working,working', 'I am work here ten years.', '做到而家仲做緊：have worked … for。', 'building calendar'],
          ['We~我哋|met~識|in 2015~喺 2015 年', 'SVM', '我哋喺 2015 年識嘅。', '2:on 2015,at 2015', 'We in 2015 meet.', '年份用 in。meet 變 met。', 'people calendar']
        ] },
        { name: '點解、雖然', s: [
          ['He~佢|was~係|late~遲到|because of the rain~因為落雨', 'SVCM', '因為落雨，佢遲到。', '3:because the rain,so the rain', 'Because of the rain, so he was late.', 'because of 後面跟一樣嘢；唔好再加 so。', 'man rain clock'],
          ['Because it was cheap,~因為平|I~我|bought~買咗|it~佢', 'MSVO', '因為平，所以我買咗。', '2:buy,buyed', 'Because it was cheap, so I bought it.', '有 because 就唔好再用 so。', 'money bag'],
          ['Although it was raining,~雖然落緊雨|we~我哋|went~去咗|out~出街', 'MSVA', '雖然落緊雨，但係我哋都有出街。', '2:go,goed', 'Although it was raining, but we went out.', '有 although 就唔好再用 but。', 'people rain'],
          ['I~我|went~返咗|home~屋企|to cook dinner~去煮飯', 'SVAM', '我返咗屋企煮飯。', '3:cook dinner,for cook dinner', 'I went home for cook dinner.', '為咗做件事，用 to ＋ 動詞。', 'home plate'],
          ["I~我|can't come~嚟唔到|because I have to work~因為要返工", 'SVM', '我嚟唔到，因為要返工。', '2:because I have to working,because have to work', "I can't come because have to work.", 'because 後面係成句，要有主角 I。', 'man building cross']
        ] },
        { name: '如果、點樣做', s: [
          ['If it rains,~如果落雨|I~我|will stay~會留|at home~喺屋企', 'MSVA', '如果落雨，我就留喺屋企。', '2:stays,staying', 'If it will rain, I will stay at home.', 'if 嗰邊唔使 will，另一邊先用。', 'rain home'],
          ['Can~可唔可以|you~你|speak~講|slowly~慢慢', 'VSVM', '可唔可以講慢啲？', '3:slowness,in slow', 'Can slowly you speak?', '點樣做，放喺動詞後面。', 'speech clock'],
          ['We~我哋|went~去|there~嗰度|by train~搭火車', 'SVAM', '我哋搭火車去。', '3:by the train sit,on train', 'We by train went there.', '搭乜嘢去，放句尾：by train。', 'people train'],
          ['I~我|really~真係好|like~鍾意|this place~呢度', 'SMVO', '我真係好鍾意呢度。', '1:very,much', 'I very like this place.', 'very 唔可以貼住動詞，用 really。', 'home heart'],
          ['If you need help,~如果要幫手|call~打俾|me~我', 'MVO', '如果要幫手，就打俾我。', '0:If you will need help;,If need you help;', 'If need help, you call to me.', 'if 後面都要有主角；call me 唔使 to。', 'question phone']
        ] }
      ]
    }
  ],

  /* 測試卷：每卷 10 題，一題對一關；句子冇喺課堂出現過，先測到係咪真係識砌。
     格式：[英文磁石, 顏色, 中文, 多餘磁石, 圖] */
  tests: {
    A: [
      ['My room|is|clean', 'SVC', '我間房好乾淨。', 'are,am', 'bed'],
      ['The baby|is|sleeping', 'SVV', 'BB 瞓緊覺。', 'are,sleep', 'baby zzz'],
      ["I|don't|have|cash", 'SVVO', '我冇現金。', 'am,not', 'man money cross'],
      ['The office|is|near|the station', 'SVAA', '公司喺車站附近。', 'has,are', 'building train'],
      ['She|gave|me|her number', 'SVIO', '佢俾咗佢個電話號碼我。', 'I,to', 'woman phone'],
      ['The movie|made|us|sad', 'SVOC', '套戲令我哋好傷心。', 'are,we', 'people sad'],
      ['I|put|the money|in my pocket', 'SVOA', '我放咗啲錢入袋。', 'am,to', 'man money'],
      ['I|think|she|is|angry', 'SVNNN', '我覺得佢好嬲。', 'her,are', 'woman angry'],
      ['The book|on the desk|is|mine', 'SDVC', '枱面嗰本書係我嘅。', 'my,are', 'book table'],
      ['I|stayed|home|because|I|was|sick', 'SVAMMMM', '我留喺屋企，因為我病咗。', 'so,is', 'home bed']
    ],
    B: [
      ['My hands|are|cold', 'SVC', '我對手好凍。', 'is,am', 'man drop'],
      ['The kids|are|playing', 'SVV', '啲小朋友玩緊。', 'is,play', 'kid smile'],
      ["He|doesn't|drink|beer", 'SVVO', '佢唔飲啤酒。', 'is,not', 'man beer cross'],
      ['My car|is|behind|the hotel', 'SVAA', '我架車喺酒店後面。', 'has,are', 'car building'],
      ['He|showed|me|his passport', 'SVIO', '佢俾我睇佢本護照。', 'I,to', 'man book'],
      ['The trip|made|her|tired', 'SVOC', '個旅程令佢好攰。', 'is,she', 'woman zzz'],
      ['She|put|the photo|on the wall', 'SVOA', '佢將張相掛咗上牆。', 'is,to', 'woman photo'],
      ['I|think|they|are|lost', 'SVNNN', '我覺得佢哋蕩失路。', 'them,is', 'people question'],
      ['The shop|near the station|is|closed', 'SDVC', '車站附近嗰間舖閂咗門。', 'close,are', 'shop cross'],
      ['We|took|a taxi|because|it|was|late', 'SVOMMMM', '我哋搭的士，因為好夜。', 'so,is', 'people car clock']
    ]
  }
};
