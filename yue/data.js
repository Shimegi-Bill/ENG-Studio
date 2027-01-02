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
    },
    /* ───── 第二程：第 11–16 種句型（路線第 7–12 站用；測試卷淨係測頭 10 種） ───── */
    {
      name: '比較', shape: 'SVCM', idea: '邊個平啲、貴啲：短字加 er，長字前面加 more，再用 than 講同邊個比。',
      ex: 0, plus: 1,
      cmp: [['This is more cheap.', 'This is cheaper.', '短字加 er，長字先加 more。'], ['He is taller me.', 'He is taller than me.', '同人比，中間要有 than。']],
      lessons: [
        { name: '平啲、貴啲', s: [
          ['This one~呢個|is~係|cheaper~平啲|than that one~比嗰個', 'SVCM', '呢個平過嗰個。', '2:more cheap,cheap', 'This one is more cheap than that one.', '短字加 er：cheap → cheaper，唔使再加 more。', 'bag money'],
          ['The train~火車|is~係|faster~快啲|than the bus~比巴士', 'SVCM', '火車快過巴士。', '2:fast,more fast', 'The train is fast than the bus.', '有 than，形容詞就要變：fast → faster。', 'train bus'],
          ['The new phone~新電話|is~係|more expensive~貴啲|than mine~比我嗰部', 'SVCM', '新電話貴過我嗰部。', '2:expensiver,expensive', 'The new phone is expensiver than mine.', '長字唔加 er，前面加 more。', 'phone money'],
          ['My room~我間房|is~係|smaller~細啲|than yours~比你間', 'SVCM', '我間房細過你間。', '3:than you,that yours', 'My room is smaller than you.', '房同房比：yours ＝你間房，唔係同「你」比。', 'bed home'],
          ['I~我|feel~覺得|better~好啲|today~今日', 'SVCM', '我今日好咗啲。', '2:more good,gooder', 'I feel more good today.', 'good 係特別字：變 better。差啲就係 worse。', 'man smile', 'today|I|feel|better']
        ] },
        { name: '最、一樣', s: [
          ['This~呢間|is~係|the best restaurant~最好嘅餐廳|in town~全區', 'SVCM', '呢間係全區最好嘅餐廳。', '2:the most good restaurant,best restaurant', 'This is the most good restaurant in town.', '「最」要有 the：good → the best。', 'bowl heart'],
          ['August~八月|is~係|the hottest month~最熱嘅月份|of the year~一年之中', 'SVCM', '八月係一年之中最熱嘅月份。', '2:the most hot month,hottest month', 'August is most hot month of the year.', '短字加 est，前面加 the。', 'calendar fire'],
          ['My bag~我個袋|is~係|as big as~一樣咁大|yours~你個', 'SVCM', '我個袋同你個一樣咁大。', '2:same big as,as big than', 'My bag is same big as yours.', '「一樣咁…」：as ＋形容詞＋ as。', 'bag check'],
          ['The stairs~行樓梯|are~係|not as fast as~冇咁快|the lift~搭𨋢', 'SVCM', '行樓梯冇搭𨋢咁快。', '2:not fast than,not as fast than', 'The stairs are not fast than the lift.', '「冇咁…」：not as … as。', 'building clock'],
          ['This shop~呢間舖頭|has~有|the lowest prices~最低嘅價錢', 'SVO', '呢間舖頭價錢最平。', '2:the most low prices,lowest price', 'This shop has the most low prices.', 'low → the lowest。講價錢用 low，唔用 cheap。', 'shop money']
        ] },
        { name: '太、夠', s: [
          ['This coffee~呢杯咖啡|is~係|too hot~太熱|to drink~飲', 'SVCM', '呢杯咖啡太熱，飲唔到。', '3:for drink,drinking', 'This coffee is too hot for drink.', 'too … to …：太…，所以做唔到。', 'cup fire'],
          ['The shirt~件衫|is~係|too small~太細|for me~對我嚟講', 'SVCM', '件衫對我嚟講太細。', '2:too much small,small too', 'The shirt is too much small for me.', '形容詞前面用 too，唔用 too much。', 'shirt cross'],
          ['I~我|am~係|old enough~夠大|to drive~揸車', 'SVCM', '我夠大可以揸車。', '2:enough old,enough older', 'I am enough old to drive.', 'enough 放喺形容詞後面：old enough。', 'man car'],
          ['We~我哋|have~有|enough time~夠時間|to eat~食嘢', 'SVOM', '我哋夠時間食嘢。', '2:time enough,enough times', 'We have time enough to eat.', 'enough 放喺名詞前面：enough time。', 'clock bowl'],
          ['There~（呢度）|are~有|too many people~太多人|here~呢度', 'SVOA', '呢度太多人。', '2:too much people,too many person', 'Here have too many people.', '數得到用 many，數唔到用 much。「有」用 there are。', 'people cross']
        ] }
      ]
    },
    {
      name: '幾時做', shape: 'SVOM', idea: '動詞一變，時間就變：做緊用 be ＋ ing，做咗用 have ＋過去分詞，將會用 will。',
      ex: 0, plus: 1,
      cmp: [['I am lost my key.', 'I have lost my key.', '「唔見咗」用 have lost；I am lost 係「我蕩失路」。'], ['He already go home.', 'He has already gone home.', '「已經…咗」：has already ＋過去分詞。']],
      lessons: [
        { name: '做緊', s: [
          ['We~我哋|are waiting for~等緊|the bus~巴士', 'SVO', '我哋等緊巴士。', '1:waiting for,are wait for', 'We waiting for the bus.', '「…緊」要兩件：are ＋ waiting。', 'people bus'],
          ['She~佢|is talking~傾緊|on the phone~電話', 'SVM', '佢傾緊電話。', '1:is talk,talking', 'She is talk on the phone.', 'is 後面嘅動詞要加 ing。', 'woman phone'],
          ['I~我|was sleeping~瞓緊覺|when you called~你打嚟嗰陣', 'SVM', '你打嚟嗰陣，我瞓緊覺。', '1:am sleeping,was sleep', 'I am sleeping when you called.', '打嚟係之前嘅事，所以用 was sleeping。', 'bed phone'],
          ['They~佢哋|are building~起緊|a new station~一個新車站', 'SVO', '佢哋起緊一個新車站。', '1:building,are build', 'They building a new station.', '起緊：are ＋ building，兩件都要有。', 'building train'],
          ['What~乜嘢|are~（問）|you~你|looking for~搵緊', 'OVSV', '你搵緊乜？', '1:do,is', 'What you looking for?', '問「…緊」：are 走去 you 前面。', 'question bag']
        ] },
        { name: '做咗未', s: [
          ['I~我|have lost~唔見咗|my passport~本護照', 'SVO', '我唔見咗本護照。', '1:have lose,am lost', 'I am lost my passport.', 'have ＋ lost ＝到而家仲未搵返。', 'man book'],
          ['We~我哋|have already paid~已經俾咗|the bill~張單', 'SVO', '我哋已經俾咗單。', '1:already have pay,have already pay', 'We already pay the bill.', 'already 放喺 have 同動詞中間。', 'people money'],
          ["He~佢|hasn't replied~冇回覆|yet~仲未", 'SVM', '佢仲未覆。', "1:didn't replied,hasn't reply", "He hasn't reply yet.", "「仲未」：hasn't ＋過去分詞，yet 放最尾。", 'mail clock'],
          ['Have~有冇|you~你|ever been~去過|to Osaka~大阪', 'VSVA', '你有冇去過大阪？', '2:ever gone,never been', 'You ever go to Osaka?', '「去過」用 been；gone 係去咗未返。', 'plane question'],
          ['The shop~間舖頭|has just closed~啱啱閂門', 'SV', '間舖頭啱啱閂門。', '1:just has close,is just close', 'The shop just close.', 'just 放喺 has 同動詞中間。', 'shop door']
        ] },
        { name: '將會', s: [
          ['The sale~大減價|will end~會完|on Sunday~星期日', 'SVM', '大減價會喺星期日完。', '1:will ends,will ending', 'The sale will ends on Sunday.', 'will 後面嘅動詞唔使變。', 'shop calendar'],
          ['We~我哋|are going to move~打算搬屋|next month~下個月', 'SVM', '我哋打算下個月搬屋。', '1:going to move,are going move', 'We going to move next month.', '打算做：are going to ＋動詞。', 'home box', 'next month|We|are going to move'],
          ['The train~火車|leaves~開|at 6:45~六點四十五分', 'SVM', '火車六點四十五分開。', '1:leave,leaving', 'The train leave at 6:45.', '時間表用平時式：leaves。', 'train clock'],
          ['I~我|will finish~會做完|the work~啲工作|by Friday~星期五之前', 'SVOM', '我星期五之前會做完啲工作。', '3:until Friday,in Friday', 'I will finish the work until Friday.', 'by ＝最遲嗰陣；until ＝一直到嗰陣。', 'list calendar'],
          ["It~（天氣）|won't rain~唔會落雨|tomorrow~聽日", 'SVM', '聽日唔會落雨。', "1:don't will rain,won't rains", "It doesn't will rain tomorrow.", "will ＋ not ＝ won't。", 'rain cross', "tomorrow|It|won't rain"]
        ] }
      ]
    },
    {
      name: '可以定必須', shape: 'SVO', idea: 'must、should、may、can 呢啲細字，話你知係一定要、最好、可能定係可以。',
      ex: 0, plus: 1,
      cmp: [['You must to wait.', 'You must wait.', 'must、can、should 後面唔使 to。'], ["You don't have to smoke here.", 'You must not smoke here.', "唔准用 must not；don't have to 係「唔使」。"]],
      lessons: [
        { name: '一定要、唔准', s: [
          ['You~你|must take~一定要食|this medicine~呢隻藥', 'SVO', '你一定要食呢隻藥。', '1:must to take,must taking', 'You must to take this medicine.', 'must 後面直接跟動詞，唔使 to。', 'man plus'],
          ['You~你|must not drive~唔可以揸車|after taking it~食咗之後', 'SVM', '食咗之後唔可以揸車。', "1:don't must drive,must not to drive", "You don't must drive after taking it.", '唔准：must not ＋動詞。', 'car cross'],
          ['Children~細路|have to stay~要留|with an adult~同大人一齊', 'SVM', '細路要同大人一齊。', '1:has to stay,have stay', 'Children has to stay with an adult.', 'children 係好多個，用 have to。', 'kid people'],
          ["You~你|don't have to pay~唔使俾錢|today~今日", 'SVM', '你今日唔使俾錢。', "1:must not pay,don't have pay", 'You must not pay today.', "don't have to ＝唔使；must not ＝唔准。", 'money cross', "today|You|don't have to pay"],
          ['Phones~電話|must be turned off~一定要熄', 'SV', '電話一定要熄。', '1:must turn off,must be turn off', 'Phones must turn off.', '電話係「俾人熄」：must be turned off。', 'phone cross']
        ] },
        { name: '最好、可唔可以', s: [
          ['You~你|can take~可以食|it~佢|with food~同嘢食一齊', 'SVOM', '你可以同嘢食一齊食。', '3:with eat,by food', 'You can take it with eat.', 'with 後面跟一樣嘢：food，唔係 eat。', 'bowl plus'],
          ['You~你|should drink~最好飲|more water~多啲水', 'SVO', '你最好飲多啲水。', '1:should to drink,should drinking', 'You should to drink more water.', 'should ＝最好，後面直接跟動詞。', 'cup man'],
          ["You~你|shouldn't sit~最好唔好坐|for too long~太耐", 'SVM', '你最好唔好坐太耐。', "1:don't should sit,shouldn't to sit", "You don't should sit for too long.", "should ＋ not ＝ shouldn't。", 'chair clock'],
          ['May~可唔可以|I~我|see~睇吓|your card~你張卡', 'VSVO', '可唔可以俾我睇吓你張卡？', '0:Am,Do', 'I may see your card?', 'May I …? 係好客氣咁問。', 'card question'],
          ['You~你|had better see~最好去睇|a doctor~醫生', 'SVO', '你最好去睇醫生。', '1:have better see,had better to see', 'You better to see a doctor.', 'had better ＋動詞，語氣重過 should。', 'man heart']
        ] },
        { name: '可能、一定係', s: [
          ['This medicine~呢隻藥|may make~可能會令|you~你|sleepy~眼瞓', 'SVOC', '呢隻藥可能會令你眼瞓。', '1:may makes,maybe make', 'This medicine maybe make you sleepy.', 'may ＋動詞＝可能會。maybe 要放喺句頭。', 'plus zzz'],
          ['It~（天氣）|might rain~可能落雨|later~遲啲', 'SVM', '遲啲可能落雨。', '1:might rains,might to rain', 'It might to rain later.', 'might ＝可能，後面直接跟動詞。', 'rain question', 'later|It|might rain'],
          ['The pain~啲痛|could last~可能會維持|for a week~一個星期', 'SVM', '啲痛可能會維持一個星期。', '1:could lasts,could lasting', 'The pain could lasts for a week.', 'could ＝有機會。last 喺度係動詞：維持。', 'man calendar'],
          ['He~佢|must be~一定係|at home~喺屋企', 'SVA', '佢一定喺屋企。', '1:must,must is', 'He must at home.', '好肯定咁估：must be。', 'home man'],
          ["It~呢件事|can't be~冇可能係|true~真", 'SVC', '呢件事冇可能係真。', "1:mustn't be,can't", "It can't true.", "好肯定唔係：can't be。", 'question cross']
        ] }
      ]
    },
    {
      name: '俾人做', shape: 'SVM', idea: '唔講邊個做，淨係講樣嘢點樣：be ＋過去分詞。通告、工作 email 成日見。',
      ex: 0, plus: 1,
      cmp: [['The meeting has cancelled.', 'The meeting has been cancelled.', '個會唔會自己取消自己，要有 been。'], ['I was stolen my phone.', 'My phone was stolen.', '俾人偷嘅係電話，所以電話做主角。']],
      lessons: [
        { name: '平時', s: [
          ['The room~間房|is cleaned~有人打掃|every day~每日', 'SVM', '間房每日有人打掃。', '1:cleans,is cleaning', 'The room cleans every day.', '房唔會自己打掃：is cleaned。', 'bed calendar'],
          ['Breakfast~早餐|is included~包埋', 'SV', '包埋早餐。', '1:includes,is include', 'Breakfast is include.', '「包埋咗」：is included。', 'plate check'],
          ['This bag~呢個袋|is made~係整|in Japan~喺日本', 'SVA', '呢個袋係日本製。', '1:made,is make', 'This bag made in Japan.', '製造：is made。', 'bag flag'],
          ['Dogs~狗|are not allowed~唔准入|in the shop~間舖頭', 'SVA', '狗唔准入舖頭。', '1:not allow,are not allow', 'Dogs not allow in the shop.', '唔准：are not allowed。', 'dog cross'],
          ['English~英文|is spoken~有人講|here~呢度', 'SVA', '呢度有人講英文。', '1:is speak,speaks', 'English speaks here.', 'speak → spoken。', 'speech flag']
        ] },
        { name: '已經俾人做咗', s: [
          ['The meeting~個會|was cancelled~取消咗|yesterday~琴日', 'SVM', '個會琴日取消咗。', '1:cancelled,was cancel', 'The meeting was cancel yesterday.', '過去嘅事：was ＋ cancelled。', 'calendar cross', 'yesterday|The meeting|was cancelled'],
          ['My wallet~我個銀包|was stolen~俾人偷咗|on the bus~喺巴士', 'SVA', '我個銀包喺巴士俾人偷咗。', '1:was steal,stole', 'My wallet stole on the bus.', 'steal → stolen。', 'bag bus'],
          ['Your order~你張單|has been sent~已經寄出', 'SV', '你張單已經寄出。', '1:has sent,has been send', 'Your order has sent.', '已經俾人寄咗：has been sent。', 'box arrow'],
          ['The photos~啲相|were taken~影|by my son~我個仔', 'SVM', '啲相係我個仔影嘅。', '2:from my son,of my son', 'The photos were taken from my son.', '邊個做，用 by。', 'photo kid'],
          ['Three people~三個人|were hurt~受咗傷|in the fire~場火', 'SVM', '場火令三個人受傷。', '1:was hurt,were hurted', 'Three people was hurt in the fire.', '三個人用 were；hurt 唔使變。', 'people fire']
        ] },
        { name: '將會、一定要', s: [
          ['You~你|will be told~會收到通知|by email~用 email', 'SVM', '你會收到 email 通知。', '1:will told,will be tell', 'You will told by email.', '會俾人通知：will be told。', 'mail check'],
          ['The form~張表|must be signed~一定要簽名', 'SV', '張表一定要簽名。', '1:must sign,must be sign', 'The form must sign.', '張表係俾人簽：must be signed。', 'list pen'],
          ['The road~條路|will be closed~會封|until May~直到五月', 'SVM', '條路會封到五月。', '1:will close be,will be close', 'The road will be close until May.', 'will be ＋ closed。', 'bus cross'],
          ['The report~份報告|needs to be checked~要檢查|again~再', 'SVM', '份報告要再檢查。', '1:needs to check,need to be check', 'The report needs to check again.', '份報告唔會自己檢查：to be checked。', 'list question'],
          ['No food~冇嘢食|can be taken~可以帶|into the room~入間房', 'SVA', '唔准帶嘢食入房。', '1:can take,can be took', 'No food can take into the room.', 'take → taken。No … can ＝全部都唔准。', 'bowl cross']
        ] }
      ]
    },
    {
      name: '長主角', shape: 'SDVC', idea: '新聞同文章嘅主角好長。先搵真正嘅動詞，動詞前面成嚿都係主角。',
      ex: 0, plus: 1,
      cmp: [['The price of apples are high.', 'The price of apples is high.', '搵返主角：price 先係主角，唔係 apples。'], ['People live here are happy.', 'People living here are happy.', '一句得一個真動詞，另一個加 ing 做標籤。']],
      lessons: [
        { name: '一個 of 接一個', s: [
          ['The price~價錢|of food~食物嘅|is~係|too high~太高', 'SDVC', '食物嘅價錢太高。', '2:are,have', 'The price of food are too high.', '主角係 price，唔係 food，用 is。', 'bowl money'],
          ['One~一個|of my friends~我朋友之中|lives~住|in Canada~加拿大', 'SDVA', '我有個朋友住喺加拿大。', '1:of my friend,my friends', 'One of my friend lives in Canada.', '好多個之中嘅一個：friends 要有 s。', 'people home'],
          ['The number~數目|of tourists~遊客嘅|has risen~上升咗|this year~今年', 'SDVM', '今年遊客數目上升咗。', '2:have risen,has rise', 'The number of tourists have risen this year.', '主角係 number，用 has。', 'people plane', 'this year|The number|of tourists|has risen'],
          ['The end~結尾|of the film~套戲嘅|was~係|sad~傷心', 'SDVC', '套戲嘅結尾好傷心。', '2:were,had', 'The end the film was sad.', '「A 嘅 B」＝ B of A。', 'photo sad'],
          ['The cause~原因|of the fire~場火嘅|is~係|not clear~未清楚', 'SDVC', '場火嘅原因未清楚。', '3:not clearly,no clear', 'The cause of the fire not clear.', '長主角後面，都唔可以漏咗 is。', 'fire question']
        ] },
        { name: '中間插一句', s: [
          ['Mr Lee,~李先生|a taxi driver,~（係的士司機）|found~搵到|the bag~個袋', 'SDVO', '的士司機李先生搵到個袋。', '2:finding,was find', 'Mr Lee is a taxi driver found the bag.', '兩個逗號中間係補充，拎走佢句子都完整。', 'man bag'],
          ['The bridge,~條橋|which opened in 1980,~（1980 年開）|is~係|too old~太舊', 'SDVC', '1980 年開嘅嗰條橋太舊。', '1:that open in 1980;,which open in 1980;', 'The bridge, opened in 1980 which, is too old.', '補充一樣嘢，用 which 開頭。', 'building calendar'],
          ['The hotel~間酒店|near the station~車站附近|was~係|full~滿', 'SDVC', '車站附近嗰間酒店滿咗。', '2:were,had', 'The hotel was near the station full.', '補充完，先到真正嘅動詞。', 'home train'],
          ['The man~個男人|in the next room~隔籬房|sings~唱歌|every night~每晚', 'SDVM', '隔籬房個男人每晚唱歌。', '2:sing,singing', 'The man in the next room sing every night.', '主角係 the man，動詞加 s。', 'man sound'],
          ['The woman~個女人|whose car was hit~架車俾人撞咗|called~打咗俾|the police~警察', 'SDVO', '架車俾人撞咗嗰個女人報咗警。', '1:who car was hit,which car was hit', 'The woman who her car was hit called the police.', '「佢嘅」掛標籤用 whose。', 'woman car']
        ] },
        { name: '新聞成日見', s: [
          ['People~人|living nearby~住喺附近|heard~聽到|a loud noise~一聲巨響', 'SDVO', '住喺附近嘅人聽到一聲巨響。', '1:live nearby,lived nearby', 'People live nearby heard a loud noise.', '一句得一個真動詞：heard。living 係標籤。', 'people sound'],
          ['A house~一間屋|built in 1920~1920 年起|was sold~賣咗|last week~上星期', 'SDVM', '一間 1920 年起嘅屋上星期賣咗。', '1:building in 1920,was built in 1920', 'A house was built in 1920 was sold last week.', 'built in 1920 係標籤，was sold 先係動詞。', 'home money', 'last week|A house|built in 1920|was sold'],
          ['Anyone~任何人|with information~有消息嘅|should call~應該打俾|the police~警察', 'SDVO', '有消息嘅人應該打俾警察。', '1:who information,have information', 'Anyone have information should call the police.', 'with ＝有…嘅。', 'phone question'],
          ['After losing his job,~冇咗份工之後|he~佢|opened~開咗|a cafe~一間 cafe', 'MSVO', '佢冇咗份工之後，開咗間 cafe。', '0:After lost his job;,After lose his job;', 'After lost his job, he opened a cafe.', 'after 後面跟動詞 ing。', 'cup shop'],
          ['What happened next~之後發生嘅事|surprised~嚇親|everyone~所有人', 'SVO', '之後發生嘅事嚇親所有人。', '0:What did happen next,That happened next', 'What did happen next surprised everyone.', '成件事做主角：what happened next。', 'people question']
        ] }
      ]
    },
    {
      name: '人哋話', shape: 'SVN', idea: '轉述人哋講嘅嘢：said、told、asked 後面塞成句入去，動詞通常退後一步。',
      ex: 0, plus: 1,
      cmp: [['He said me the news.', 'He told me the news.', 'said 後面唔跟人；told 後面一定跟人。'], ['She asked where is it.', 'She asked where it was.', '塞入去嘅問句，用返平時次序。']],
      lessons: [
        { name: '佢話', s: [
          ['She~佢|said~話|[she:S was:V tired:C]~佢好攰', 'SVN', '佢話佢好攰。', '2:she tired,her was tired', 'She said she tired.', 'said 後面嗰句都要完整：she was tired。', 'woman zzz'],
          ['He~佢|told~同…講|me~我|[the_shop:S was_closed:V]~間舖頭閂咗', 'SVIN', '佢同我講間舖頭閂咗。', '1:said,talked', 'He said me the shop was closed.', '同邊個講：told me，唔係 said me。', 'man shop'],
          ['The doctor~醫生|says~話|[I:S need:V rest:O]~我要休息', 'SVN', '醫生話我要休息。', '1:say,tells', 'The doctor say I need rest.', 'the doctor 係一個人：says。', 'man bed'],
          ['Experts~專家|believe~相信|[prices:S will_fall:V]~價錢會跌', 'SVN', '專家相信價錢會跌。', '2:prices will falls,price will falling', 'Experts believe prices fall will.', 'believe 後面塞成句入去。', 'people money'],
          ["The sign~塊牌|says~寫住|[we:S can't_park:V here:A]~我哋唔可以喺度泊車", 'SVN', '塊牌寫住唔可以喺度泊車。', '1:writes,is said', "The sign writes we can't park here.", '牌、信「寫住」：says，唔係 writes。', 'sign car']
        ] },
        { name: '叫我、問我', s: [
          ['She~佢|told~叫|me~我|[to_wait:V outside:A]~喺外面等', 'SVIN', '佢叫我喺外面等。', '3:wait outside,waiting outside', 'She told me wait outside.', '叫人做嘢：tell 人 to 做。', 'woman door'],
          ['He~佢|asked~叫|me~我|[not_to_tell:V anyone:O]~唔好同人講', 'SVIN', '佢叫我唔好同人講。', "3:don't tell anyone,to not telling anyone", "He asked me don't tell anyone.", '叫人唔好：not to ＋動詞。', 'man speech'],
          ['They~佢哋|asked~問|[if:M I:S was:V free:C]~我得唔得閒', 'SVN', '佢哋問我得唔得閒。', '2:if was I free,was I free', 'They asked was I free.', '「係咪」塞入去，前面用 if，次序返做平時。', 'question calendar'],
          ['I~我|asked~問|her~佢|[where:M she:S lived:V]~佢住邊', 'SVIN', '我問佢住邊。', '3:where did she live,where lived she', 'I asked her where did she live.', '塞入去嘅問句，唔使 did。', 'question home'],
          ["I~我|don't know~唔知|[why:M he:S left:V]~佢點解走咗", 'SVN', '我唔知佢點解走咗。', '2:why did he leave,why he leave', "I don't know why did he leave.", 'why 後面用平時次序：he left。', 'man door']
        ] },
        { name: '講意見', s: [
          ['I~我|think~覺得|[it:S is:V a_good_idea:C]~呢個主意好', 'SVN', '我覺得呢個主意好。', '2:it a good idea,is a good idea', 'I think is a good idea.', '英文唔可以冇主角：it is。', 'light smile'],
          ["I~我|don't think~唔覺得|[he:S will_come:V]~佢會嚟", 'SVN', '我覺得佢唔會嚟。', '1:think not,not think', 'I not think he will come.', "英文習慣將「唔」放前面：I don't think …", 'man question'],
          ['It~（件事）|seems~似乎|[nobody:S knows:V]~冇人知', 'SVN', '似乎冇人知。', '1:seem,is seem', 'It seem nobody knows.', 'it 後面嘅動詞加 s：seems。', 'question people'],
          ['My mother~我阿媽|hopes~希望|[I:S will_get:V a_better_job:O]~我搵到份好啲嘅工', 'SVN', '我阿媽希望我搵到份好啲嘅工。', '1:hope,wishes me', 'My mother hope I will get a better job.', 'my mother 係一個人：hopes。', 'woman heart'],
          ['The problem~問題|is~係|[we:S have:V no_time:O]~我哋冇時間', 'SVN', '問題係我哋冇時間。', '2:we not have time,have no time', 'The problem is have no time.', 'is 後面塞成句，要有主角 we。', 'clock cross']
        ] }
      ]
    },
    {
      name: '點樣做', shape: 'SVOM', idea: '說明書同食譜成日見：by 講用乜方法，before、after 講先後，without 講唔好做乜。後面嘅動詞全部加 ing。',
      ex: 0, plus: 1,
      cmp: [['Turn it off by push this.', 'Turn it off by pushing this.', 'by 後面嘅動詞要加 ing。'], ['She went out without lock the door.', 'She went out without locking the door.', 'without ＋ ing ＝冇做到嗰樣嘢。']],
      lessons: [
        { name: '先後次序', s: [
          ['Wash~洗|your hands~你對手|before cooking~煮嘢食之前', 'VOM', '煮嘢食之前洗手。', '2:before cook,before to cook', 'Wash your hands before cook.', 'before 後面嘅動詞要加 ing。', 'drop bowl', 'before cooking|Wash|your hands'],
          ['Cut~切|the meat~啲肉|into small pieces~做細件', 'VOM', '將啲肉切做細件。', '2:to small pieces,in small piece', 'Cut the meat to small pieces.', '切「成」細件：into。', 'steak plate'],
          ['After adding the milk,~加咗奶之後|cook~煮|it~佢|for two minutes~兩分鐘', 'MVOM', '加咗奶之後，煮兩分鐘。', '0:After add the milk;,After adds the milk;', 'After add the milk, cook it for two minutes.', 'after 後面嘅動詞要加 ing。', 'bowl clock'],
          ['Keep~繼續|stirring~攪|until the soup is hot~直到啲湯熱', 'VOM', '一直攪到啲湯熱。', '1:stir,to stir', 'Keep stir until the soup is hot.', 'keep ＋ ing ＝唔好停。', 'bowl fire', 'until the soup is hot|Keep|stirring'],
          ['Leave~留|the cake~個蛋糕|in the oven~喺焗爐|for an hour~一個鐘', 'VOAM', '個蛋糕留喺焗爐一個鐘。', '3:since an hour,during an hour', 'Leave the cake in the oven during an hour.', '幾耐：for ＋時間。', 'plate clock', 'Leave|the cake|for an hour|in the oven']
        ] },
        { name: '用乜方法', s: [
          ['You~你|can turn it on~可以開機|by pushing this button~撳呢個掣', 'SVM', '撳呢個掣就可以開機。', '2:by push this button,with push this button', 'You can turn it on by push this button.', 'by ＋ ing ＝用呢個方法。', 'man light', 'by pushing this button|You|can turn it on'],
          ['She~佢|learned~學識|English~英文|by watching films~靠睇戲', 'SVOM', '佢靠睇戲學識英文。', '3:by watch films,with watch films', 'She learned English by watch films.', '用乜方法學：by ＋ ing。', 'woman photo', 'by watching films|She|learned|English'],
          ['Open~打開|the box~個盒|without using a knife~唔好用刀', 'VOM', '打開個盒，唔好用刀。', "2:without use a knife,don't using a knife", 'Open the box without use a knife.', 'without ＋ ing ＝唔做嗰樣嘢。', 'box cross', 'without using a knife|Open|the box'],
          ['He~佢|left~走咗|without saying goodbye~冇講再見', 'SVM', '佢冇講再見就走咗。', '2:without say goodbye,not say goodbye', 'He left without say goodbye.', 'without 後面嘅動詞要加 ing。', 'man door', 'without saying goodbye|He|left'],
          ['Clean~清潔|the screen~個芒|with a dry cloth~用乾布', 'VOM', '用乾布清潔個芒。', '2:by a dry cloth,with dry a cloth', 'Clean the screen by a dry cloth.', '用一件工具：with ＋嗰樣嘢。', 'phone drop', 'with a dry cloth|Clean|the screen']
        ] },
        { name: '小心提醒', s: [
          ['Make sure~確保|[the_power:S is:V off:C]~熄咗電掣', 'VN', '確保熄咗電掣。', '1:the power off,the power be off', 'Make sure the power off.', 'make sure 後面要成句：the power is off。', 'check light'],
          ['Be~要|careful~小心|not to touch the plate~唔好掂到隻碟', 'VCM', '小心唔好掂到隻碟。', "2:don't touch the plate,to not touching the plate", "Be careful don't touch the plate.", '小心唔好做：be careful not to ＋動詞。', 'plate fire'],
          ["Don't forget~唔好唔記得|to lock~鎖|the door~道門", 'VVO', '唔好唔記得鎖門。', '1:lock,for lock', "Don't forget lock the door.", '要記住去做：forget to ＋動詞。', 'door key'],
          ['This table~呢張枱|needs~要|two people~兩個人|to lift it~搬佢', 'SVOM', '呢張枱要兩個人先搬得起。', '3:lift it,to lifting it', 'This table needs two people lift it.', 'to ＋動詞 ＝為咗做乜。', 'table people'],
          ['When the water boils,~水滾嗰陣|turn down~較細|the heat~個火', 'MVO', '水滾嗰陣，較細火。', '0:When the water boil;,When will the water boil;', 'When the water boil, turn down the heat.', 'the water 當一樣嘢：boils。', 'fire drop']
        ] }
      ]
    },
    {
      name: '名詞當動作', shape: 'SDVC', idea: '銀行同公司嘅信鍾意將動作變做名詞：pay 變 payment，fail 變 failure。心入面變返做動作就明。',
      ex: 0, plus: 1,
      cmp: [['Your pay is late.', 'Your payment is late.', '講「俾錢」呢件事，名詞用 payment；pay 做名詞係「人工」。'], ['We need your sign here.', 'We need your signature here.', 'sign 係「簽」呢個動作；簽名係 signature。']],
      lessons: [
        { name: '動作做主角', s: [
          ['Payment~付款|is due~到期|on 5 June~六月五號', 'SVM', '六月五號到期俾錢。', '0:Pay,To pay', 'Pay is due on 5 June.', 'pay（俾錢）變名詞：payment。', 'money calendar'],
          ['Delivery~送貨|takes~需時|three days~三日', 'SVO', '送貨要三日。', '0:Deliver,Delivers', 'Deliver takes three days.', 'deliver（送）變名詞：delivery。', 'box clock'],
          ['The use~使用|of phones~電話|is not allowed~係唔准嘅', 'SDV', '唔准使用電話。', '2:are not allowed,not allow', 'The use of phones are not allowed.', '主角係 the use，得一個，用 is。', 'phone cross'],
          ['Your application~你嘅申請|has been approved~已經批咗', 'SV', '你嘅申請已經批咗。', '0:Your apply,You apply', 'Your apply has been approved.', 'apply（申請）變名詞：application。', 'list check'],
          ['The opening~開張|of the new branch~新分行嘅|was~係|a success~好成功', 'SDVC', '新分行開張好成功。', '3:a successful,success', 'The opening of the new branch was a successful.', 'a 後面要名詞：a success。', 'building smile']
        ] },
        { name: '之後會點', s: [
          ['Failure~冇做到|to pay on time~準時俾錢|will lead to~會引致|a fee~收費', 'SDVO', '冇準時俾錢，會收費。', '2:will lead,will leads to', 'Failure to pay on time will lead a fee.', 'lead to ＝引致，to 唔可以漏。', 'clock money'],
          ['Late payment~遲俾錢|may affect~可能影響|your credit score~你嘅信貸評分', 'SVO', '遲俾錢可能影響你嘅信貸評分。', '1:may affects,maybe affect', 'Late payment may affects your credit score.', 'may 後面用原本個字：affect。', 'card cross'],
          ['The increase~加幅|in fees~收費嘅|will start~會開始|in April~喺四月', 'SDVM', '四月開始加收費。', '1:at fees,to fee', 'The increase at fees will start in April.', '邊樣嘢加：increase in ＋嗰樣嘢。', 'money arrow', 'in April|The increase|in fees|will start'],
          ['We~我哋|need~需要|your agreement~你嘅同意|before making changes~改嘢之前', 'SVOM', '改嘢之前，我哋要你同意。', '2:your agree,you agree', 'We need your agree before making changes.', 'agree（同意）變名詞：agreement。', 'people pen', 'before making changes|We|need|your agreement'],
          ['Your support~你嘅支持|means~意味住|a lot~好多|to us~對我哋', 'SVOM', '你嘅支持對我哋好重要。', '0:You support,Your supporting', 'You support means a lot to us.', '你「嘅」支持：your support。', 'heart people']
        ] },
        { name: '數目同日期', s: [
          ['The total~總數|is~係|$420~四百二十蚊', 'SVC', '總數係四百二十蚊。', '1:are,has', 'The total are $420.', 'the total 係一個數：is。', 'money list'],
          ['Your balance~你嘅結餘|has fallen~跌咗|below $1,000~低過一千蚊', 'SVM', '你嘅結餘跌到低過一千蚊。', '1:has fell,have fallen', 'Your balance has fell below $1,000.', 'fall → fell → fallen。has 後面用 fallen。', 'card money'],
          ['You~你|spent~用咗|15% more~多咗 15%|than last month~比上個月', 'SVOM', '你比上個月用多咗 15%。', '3:then last month,than month last', 'You spent 15% more then last month.', '比較用 than；then 係「跟住」。', 'money plus'],
          ['The minimum payment~最低還款額|is due~到期|by Friday~星期五之前', 'SVM', '最低還款額，星期五之前要俾。', '2:until Friday,at Friday', 'The minimum payment is due until Friday.', 'by ＝最遲嗰日；until ＝一路到嗰日。', 'card calendar'],
          ['Any money~任何錢|paid after 6 p.m.~六點之後入嘅|will show~會顯示|the next day~第二日', 'SDVM', '六點之後入嘅錢，第二日先見到。', '1:pay after 6 p.m.,is paid after 6 p.m.', 'Any money is paid after 6 p.m. will show the next day.', 'paid after 6 p.m. 係標籤，will show 先係動詞。', 'clock arrow']
        ] }
      ]
    },
    {
      name: '講條件', shape: 'SVOM', idea: '租約同規則全部係條件：if 如果，unless 除非，as long as 只要，otherwise 唔係就。先搵條件，再睇結果。',
      ex: 0, plus: 2,
      cmp: [["Unless you don't pay, we will cut the line.", 'Unless you pay, we will cut the line.', "unless 已經有「唔」，唔使再加 don't。"], ['If you will move out, tell us first.', 'If you move out, tell us first.', 'if 後面講將來，都唔使 will。']],
      lessons: [
        { name: '如果、除非', s: [
          ['You~你|cannot keep~唔可以養|a dog~狗|unless the owner agrees~除非業主同意', 'SVOM', '除非業主同意，唔可以養狗。', '3:unless the owner agree,if not the owner agrees', 'You cannot keep a dog unless the owner agree.', 'the owner 係一個人：agrees。', 'dog cross', 'unless the owner agrees|You|cannot keep|a dog'],
          ['If the tap leaks,~如果水龍頭漏水|call~打俾|us~我哋|at once~即刻', 'MVOM', '如果水龍頭漏水，即刻打俾我哋。', '0:If the tap leak;,If the tap will leak;', 'If the tap leak, call us at once.', 'the tap 係一樣嘢：leaks。', 'drop phone'],
          ['You~你|will lose~會冇咗|the deposit~筆按金|if you leave early~如果你早走', 'SVOM', '如果你早走，會冇咗筆按金。', '3:if you will leave early,if you leaving early', 'You will lose the deposit if you will leave early.', 'if 後面唔使 will。', 'money cross', 'if you leave early|You|will lose|the deposit'],
          ["We~我哋|won't raise~唔會加|the rent~租|unless costs go up~除非成本升", 'SVOM', '除非成本升，我哋唔會加租。', '3:unless costs goes up,unless costs going up', "We won't raise the rent unless costs goes up.", 'costs 有 s，係好多項：go up。', 'home money', "unless costs go up|We|won't raise|the rent"],
          ['If nobody is home,~如果冇人喺屋企|leave~留低|the parcel~個包裹|with the guard~俾看更', 'MVOM', '如果冇人喺屋企，將個包裹留俾看更。', "0:If nobody isn't home;,If nobody are home;", "If nobody isn't home, leave the parcel with the guard.", 'nobody 已經係「冇人」，唔使再加 not。', 'box man']
        ] },
        { name: '只要、唔係就', s: [
          ['You~你|can stay~可以住|as long as you pay the rent~只要你俾租', 'SVM', '只要你俾租，就可以住。', '2:as long you pay the rent,long as you pay the rent', 'You can stay as long you pay the rent.', '只要：as long as，兩個 as 都要。', 'home check', 'as long as you pay the rent|You|can stay'],
          ['Pay~俾錢|by Monday,~星期一之前|otherwise~唔係就|you~你|will be charged~會被收費', 'VMMSV', '星期一之前俾錢，唔係就會收你費。', '4:will charge,will be charge', 'Pay by Monday, otherwise you will charge.', '你係「俾人收錢」：be charged。', 'calendar money'],
          ['You~你|may paint~可以油|the walls~啲牆|only if we agree~要我哋同意先得', 'SVOM', '要我哋同意，你先可以油牆。', '3:only we agree,only if we agrees', 'You may paint the walls only we agree.', 'only if ＝淨係呢個條件先得。', 'paint check'],
          ['Even if you move out early,~就算你早搬走|you~你|still~都仲|have to pay~要俾錢', 'MSMV', '就算你早搬走，都要俾錢。', '0:Even you move out early;,Even if you moving out early;', 'Even you move out early, you still have to pay.', '就算：even if，兩個字都要。', 'home money'],
          ['The deposit~筆按金|will be returned~會退返|once the room is clean~間房一執乾淨', 'SVM', '間房執乾淨之後，就會退返按金。', '2:once the room clean,once is the room clean', 'The deposit will be returned once the room clean.', 'once ＋成句：the room is clean。', 'money bed', 'once the room is clean|The deposit|will be returned']
        ] },
        { name: '合約語氣', s: [
          ['The tenant~租客|shall pay~須支付|the bills~啲賬單', 'SVO', '租客要俾晒啲賬單。', '1:shall pays,shall to pay', 'The tenant shall to pay the bills.', '合約用 shall，意思同 must 一樣。', 'man list'],
          ["Either side~任何一方|may end~可以終止|the contract~份合約|with two months' notice~兩個月前通知", 'SVOM', '任何一方兩個月前通知，就可以終止合約。', '0:Either sides,Both side', "Either sides may end the contract with two months' notice.", 'either 後面得一個：either side。', 'people pen', "with two months' notice|Either side|may end|the contract"],
          ['The owner~業主|is responsible for~負責|the roof~屋頂', 'SVO', '業主負責屋頂。', '1:is responsible,responsible for', 'The owner responsible for the roof.', '負責：be responsible for，一個字都唔可以漏。', 'man home'],
          ['Nobody~冇人|may use~可以用|the flat~層樓|as an office~做寫字樓', 'SVOM', '唔准將層樓用嚟做寫字樓。', '1:may not use,may uses', 'Nobody may not use the flat as an office.', 'nobody 已經有「唔」，唔使再加 not。', 'home cross'],
          ['The rent~租金|does not include~唔包|water or electricity~水同電', 'SVO', '租金唔包水電。', '1:not includes,does not includes', 'The rent does not includes water or electricity.', 'does not 後面用原本個字：include。', 'money drop']
        ] }
      ]
    },
    {
      name: 'It 開頭', shape: 'SVCM', idea: 'It is easy to …、It takes …：呢個 it 冇指住邊樣嘢，只係頂住個主角位。真正講緊嘅嘢喺後面。',
      ex: 0, plus: 1,
      cmp: [['Is easy to use this app.', 'It is easy to use this app.', '英文唔可以冇主角，用 it 頂住。'], ['No need to call us tomorrow is.', 'There is no need to call us tomorrow.', '唔使做：there is no need to …']],
      lessons: [
        { name: '容唔容易', s: [
          ['It~（呢件事）|is~係|easy~容易|to change your password~改密碼', 'SVCM', '改密碼好容易。', '3:change your password,to changing your password', 'It is easy change your password.', 'it 頂位，真正講緊嘅嘢用 to 帶出嚟。', 'key check'],
          ['It~（呢件事）|is~係|not safe~唔安全|to use the same password~用同一個密碼', 'SVCM', '成日用同一個密碼唔安全。', '0:There,They', 'There is not safe to use the same password.', '講一件事點樣，用 it 頂位。', 'key cross'],
          ['It~（呢件事）|is~係|better~好啲|to ask first~先問', 'SVCM', '問咗先好啲。', '2:more better,gooder', 'It is more better to ask first.', 'better 已經係「好啲」，唔使 more。', 'question smile'],
          ['Is~係咪|it~（呢件事）|possible~有可能|to get my photos back~攞返啲相', 'VSCM', '有冇可能攞返啲相？', '0:Does,Can', 'Does it possible to get my photos back?', 'possible 係狀態，用 is 問。', 'photo question'],
          ['It~（呢件事）|is~係|hard~難|for old people~對老人家|to read small letters~睇細字', 'SVCMM', '老人家好難睇到細字。', '3:to old people,old people', 'It is hard to old people to read small letters.', '對邊個難：for ＋嗰個人。', 'lens people']
        ] },
        { name: '要幾耐、幾錢', s: [
          ['It~（呢件事）|takes~要用|ten minutes~十分鐘|to update the app~更新個 app', 'SVOM', '更新個 app 要十分鐘。', '1:take,is take', 'It take ten minutes to update the app.', 'it 後面嘅動詞加 s：takes。', 'phone clock'],
          ['It~（呢件事）|costs~要俾|nothing~零蚊|to try~試', 'SVOM', '試用唔使錢。', '1:cost,is cost', 'It cost nothing to try.', 'it 後面嘅動詞加 s：costs。', 'money smile'],
          ['It~（呢件事）|took~用咗|me~我|an hour~一個鐘|to find the button~搵個掣', 'SVIOM', '我用咗一個鐘先搵到個掣。', '2:I,to me', 'It took I an hour to find the button.', 'took 後面用 me，唔係 I。', 'lens clock'],
          ['There~有|is~係|no need~冇需要|to call us~打俾我哋', 'SVOM', '唔使打俾我哋。', '3:call us,calling us', 'There is no need call us.', 'need 做名詞，後面用 to 帶住個動詞。', 'phone cross'],
          ["It~（呢件事）|doesn't matter~冇所謂|[which_phone:O you:S use:V]~你用邊部電話", 'SVN', '用邊部電話都冇所謂。', '2:which phone do you use,which you use phone', "It doesn't matter which phone do you use.", '塞入去嘅問句，用返平時次序。', 'phone smile']
        ] },
        { name: '似乎、原來', s: [
          ['It~（件事）|looks like~似乎|[the_site:S is:V down:C]~個網站壞咗', 'SVN', '個網站似乎壞咗。', '1:look like,is look like', 'It look like the site is down.', 'it 後面嘅動詞加 s：looks。', 'wifi cross'],
          ['It~（件事）|turns out~原來|[the_email:S was:V fake:C]~封 email 係假嘅', 'SVN', '原來封 email 係假嘅。', '1:turn out,is turn out', 'It turn out the email was fake.', 'turn out ＝原來。it 後面加 s。', 'mail cross'],
          ['It~（件事）|is said~據講|[the_app:S reads:V your_messages:O]~個 app 會睇你啲短訊', 'SVN', '據講個 app 會睇你啲短訊。', '1:is say,said is', 'It is say the app reads your messages.', '據講 ＝俾人講：is said。', 'phone speech'],
          ['It~（件事）|is~係|not your fault~唔係你錯|[that:M the_file:S was_lost:V]~個檔案唔見咗', 'SVCN', '個檔案唔見咗，唔係你錯。', '3:that the file lost it,that was the file lost', 'It is not your fault that was the file lost.', 'that 後面用平時次序：the file was lost。', 'list heart'],
          ['It~（而家）|is~係|time~時候|to buy a new phone~買部新電話', 'SVCM', '係時候買部新電話。', '3:buy a new phone,buying a new phone', 'It is time buy a new phone.', '係時候做：it is time to ＋動詞。', 'clock phone']
        ] }
      ]
    },
    {
      name: '假如', shape: 'MSVO', idea: '講冇發生、唔係真嘅事，動詞要退一步：if I had、I would。睇到 would、could have，就知係「假如」。',
      ex: 0, plus: 2,
      cmp: [['If I am you, I will go home.', 'If I were you, I would go home.', '假如我係你：if I were you，後面用 would。'], ['I should called him.', 'I should have called him.', '早應該做但冇做：should have ＋過去分詞。']],
      lessons: [
        { name: '假如而家', s: [
          ['If I were you,~如果我係你|I~我|would tell~會話俾|him~佢|the truth~真相', 'MSVIO', '如果我係你，我會同佢講真相。', '2:would told,would telling', 'If I were you, I would told him the truth.', 'would 後面用原本個字：tell。', 'speech heart'],
          ['If I had more time,~如果我有多啲時間|I~我|would learn~會學|to cook~煮嘢食', 'MSVO', '如果我有多啲時間，我會學煮嘢食。', '2:would learned,would to learn', 'If I had more time, I would learned to cook.', '其實冇時間，先用 had 同 would。', 'clock bowl'],
          ['I~我|would call~會打俾|her~佢|if I knew her number~如果我知佢電話', 'SVOM', '如果我知佢電話，我會打俾佢。', '3:if I would know her number,if I known her number', 'I would call her if I would know her number.', 'if 嗰半句用 knew，唔使 would。', 'phone question', 'if I knew her number|I|would call|her'],
          ['We~我哋|could go~可以去|together~一齊|if you were free~如果你得閒', 'SVMM', '如果你得閒，我哋可以一齊去。', '3:if were you free,if you being free', 'We could go together if were you free.', 'if 後面用平時次序：you were。', 'people calendar', 'if you were free|We|could go|together'],
          ['What~乜嘢|would~會|you~你|do~做|if you lost your job~如果你冇咗份工', 'OVSVM', '如果你冇咗份工，你會點做？', '4:if you will lose your job,if you losing your job', 'What would you do if you will lose your job?', '假如嘅事，if 後面退一步：lost。', 'question bag']
        ] },
        { name: '但願同建議', s: [
          ['I~我|wish~但願|[I:S had:V a_brother:O]~我有個兄弟', 'SVN', '我好想有個兄弟。', '2:I having a brother,have a brother', 'I wish have a brother.', 'wish 後面係冇嘅嘢，用 had。', 'man heart'],
          ['I~我|wish~但願|[you:S were:V here:A]~你喺度', 'SVN', '如果你喺度就好喇。', '2:you be here,you being here', 'I wish you be here.', '你其實唔喺度，所以用 were。', 'heart plane'],
          ['I~我|hope~希望|[you:S feel:V better:C soon:M]~你快啲好返', 'SVN', '希望你快啲好返。', '2:you feeling better soon,to you feel better soon', 'I hope you feeling better soon.', 'hope 後面塞成句：you feel …', 'heart bed'],
          ['I~我|would rather~寧願|stay~留|at home~喺屋企', 'SVVA', '我寧願留喺屋企。', '2:to stay,staying', 'I would rather to stay at home.', 'would rather 後面直接跟動詞。', 'home smile'],
          ["Why don't~不如|you~你|talk to~同…傾|her~佢", 'VSVO', '你不如同佢傾吓？', '2:talking to,to talk to', "Why don't you talking to her?", "Why don't you …? 係建議，唔係問原因。", 'speech woman']
        ] },
        { name: '早知', s: [
          ['I~我|should have called~早應該打俾|you~你', 'SVO', '我早應該打俾你。', '1:should called,should have call', 'I should have call you.', 'should have ＋過去分詞：called。', 'phone sad'],
          ['You~你|could have told~大可以話俾|me~我', 'SVO', '你大可以早啲話我知。', '1:could have tell,could told', 'You could have tell me.', 'tell → told。have 後面用 told。', 'speech angry'],
          ['If I had known,~早知|I~我|would have helped~就會幫手', 'MSV', '早知我就會幫手。', '2:would have help,would had helped', 'If I had known, I would have help.', 'would have ＋過去分詞：helped。', 'man heart'],
          ['She~佢|must have felt~一定覺得|very lonely~好寂寞', 'SVC', '佢嗰陣一定覺得好寂寞。', '1:must have feel,must had felt', 'She must have feel very lonely.', 'feel → felt。估以前嘅事用 must have。', 'woman sad'],
          ["I~我|shouldn't have said~唔應該講|that~嗰樣嘢", 'SVO', '我唔應該講嗰樣嘢。', "1:shouldn't have say,shouldn't said", "I shouldn't have say that.", '講咗先後悔：shouldn\'t have said。', 'speech cross']
        ] }
      ]
    },
    {
      name: '兩邊講', shape: 'MSVC', idea: '講意見嘅文章會先讓一步，再講真正睇法。見到 although、while、despite，重點通常喺另一半。',
      ex: 0, plus: 1,
      cmp: [['Although it is small, but it is strong.', 'Although it is small, it is strong.', '有 although 就唔好再加 but。'], ['Despite it was cold, we went out.', 'Despite the cold, we went out.', 'despite 後面跟名詞，唔係成句。']],
      lessons: [
        { name: '讓一步', s: [
          ['Although the phone is cheap,~雖然部電話平|it~佢|works~用得|well~好好', 'MSVM', '雖然部電話平，但係好好用。', '1:but it,but', 'Although the phone is cheap, but it works well.', '有 although 就唔使 but。', 'phone smile'],
          ['Despite the rain,~雖然落雨|hundreds of people~幾百人|came~嚟咗', 'MSV', '雖然落雨，都嚟咗幾百人。', '0:Despite it rained;,Despite of the rain;', 'Despite it rained, hundreds of people came.', 'despite 後面跟名詞：the rain。', 'rain people'],
          ['The food~啲嘢食|tastes great,~好好味|but~但係|it~佢|is not~唔係|cheap~平', 'SVMSVC', '啲嘢食好好味，但係唔平。', '1:taste great;,tastes greatly;', 'The food taste great, but it is not cheap.', '重點通常喺 but 後面：唔平。', 'bowl money'],
          ['Even though he is rich,~雖然佢有錢|he~佢|takes~搭|the bus~巴士', 'MSVO', '雖然佢有錢，佢都係搭巴士。', '0:Even he is rich;,Even though is he rich;', 'Even he is rich, he takes the bus.', '雖然：even though，兩個字都要。', 'man bus'],
          ['I~我|still~仍然|love~愛|my old car,~我架舊車|even if it is slow~就算佢慢', 'SMVOM', '就算慢，我都係愛我架舊車。', '4:even it is slow,even if is it slow', 'I still love my old car, even it is slow.', '就算：even if。', 'car heart']
        ] },
        { name: '一方面、另一方面', s: [
          ['Some people~有啲人|like~鍾意|city life,~城市生活|while others prefer the country~而其他人鍾意鄉下', 'SVOM', '有啲人鍾意城市，有啲人鍾意鄉下。', '3:while other prefer the country,while others prefers the country', 'Some people like city life, while other prefer the country.', '其他人：others，有 s。', 'people building'],
          ['On the one hand,~一方面|it~佢|saves~慳|time~時間', 'MSVO', '一方面，佢慳時間。', '0:In the one hand;,On one the hand;', 'In the one hand, it saves time.', '一方面：on the one hand。', 'clock check'],
          ['On the other hand,~另一方面|it~佢|costs~要俾|more~多啲錢', 'MSVO', '另一方面，佢貴啲。', '0:In other hand;,On other the hand;', 'In other hand, it costs more.', '另一方面：on the other hand。', 'money plus'],
          ['Unlike buses,~唔似巴士|trams~電車|make~產生|no smoke~冇煙', 'MSVO', '電車唔似巴士，唔會出煙。', '0:Unlikes buses;,Not likes buses;', 'Unlikes buses, trams make no smoke.', 'unlike ＝唔似，唔使加 s。', 'train smoke'],
          ['Rather than drive,~與其揸車|we~我哋|should walk~應該行路', 'MSV', '與其揸車，我哋應該行路。', '0:Rather drive;,Rather to drive;', 'Rather drive, we should walk.', '與其：rather than。真正想做嘅喺後面。', 'shoe car']
        ] },
        { name: '下結論', s: [
          ['There~有|are~係|two sides~兩面|to every story~每件事', 'SVOD', '每件事都有兩面。', '1:is,have', 'There is two sides to every story.', '兩面用 are。', 'people question'],
          ['The facts~啲事實|do not support~唔支持|this claim~呢個講法', 'SVO', '事實唔支持呢個講法。', '1:does not support,not support', 'The facts does not support this claim.', 'facts 有 s：do not。', 'list cross'],
          ['Experts~專家|are~係|divided~意見唔同|on this question~喺呢個問題', 'SVCM', '專家對呢個問題意見唔同。', '2:divide,divides', 'Experts are divide on this question.', 'divide（分開）→ divided：分咗兩邊。', 'people speech'],
          ['As a result,~結果|more people~多咗人|ride~踩|bikes~單車', 'MSVO', '結果多咗人踩單車。', '0:As result;,As the result of;', 'As result, more people ride bikes.', '結果：as a result，a 唔可以漏。', 'people arrow'],
          ['In my view,~我認為|the plan~呢個計劃|goes~去得|too far~太過', 'MSVM', '我認為呢個計劃太過火。', '2:go,going', 'In my view, the plan go too far.', 'the plan 係一個：goes。', 'list angry']
        ] }
      ]
    },
    {
      name: '疊名詞', shape: 'SVO', plus: 1, idea: '幾個名詞疊埋一齊，最尾嗰個先係主角，前面全部幫佢講明。由尾睇返去頭：timetable 時間表，school bus 校巴嘅。',
      ex: 0,
      cmp: [['The timetable school bus is new.', 'The school bus timetable is new.', '主角擺最尾：講緊「時間表」。'], ['I need two coffees cups.', 'I need two coffee cups.', '前面嗰個名詞唔加 s，淨係最尾嗰個加。']],
      lessons: [
        { name: '兩個字疊', s: [
          ['The bus driver~巴士司機|knows~識|my name~我個名', 'SVO', '巴士司機識我個名。', '0:The driver bus,The buses driver', 'The driver bus knows my name.', '主角擺最尾：講緊司機，唔係巴士。', 'bus man'],
          ['I~我|lost~唔見咗|my library card~我張圖書證', 'SVO', '我唔見咗張圖書證。', '2:my card library,my libraries card', 'I lost my card library.', '唔見咗嘅係張證，所以 card 擺最尾。', 'card question'],
          ['The exam results~考試成績|come out~出|on Friday~星期五', 'SVM', '考試成績星期五出。', '0:The results exam,The exams results', 'The exams results come out on Friday.', '前面嗰個名詞唔加 s：exam results。', 'list calendar'],
          ['We~我哋|need~需要|two coffee cups~兩隻咖啡杯', 'SVO', '我哋要兩隻咖啡杯。', '2:two coffees cups,two cups coffee', 'We need two coffees cups.', '淨係最尾嗰個加 s：cups。', 'cup plus'],
          ['She~佢|is~係|a language teacher~語言老師', 'SVC', '佢係教語言嘅老師。', '2:a teacher language,a languages teacher', 'She is a teacher language.', '佢係老師，所以 teacher 擺最尾。', 'woman speech']
        ] },
        { name: '三個字疊', s: [
          ['The school bus timetable~校巴時間表|has changed~改咗', 'SV', '校巴時間表改咗。', '0:The timetable school bus,The school timetable bus', 'The timetable school bus has changed.', '由尾睇起：時間表 → 校巴嘅時間表。', 'bus clock'],
          ['My son~我個仔|joined~入咗|the school football team~學校足球隊', 'SVO', '我個仔入咗學校足球隊。', '2:the football team school,the team school football', 'My son joined the football team school.', '佢入咗一隊人，所以 team 擺最尾。', 'kid ball'],
          ['Read~睇|the exam room rules~試場規則|carefully~小心咁', 'VOM', '小心睇試場規則。', '1:the rules exam room,the exam rules rooms', 'Read the rules exam room carefully.', '由尾睇起：規則 → 試場 → 考試嘅。', 'list lens'],
          ['The student card office~學生證辦事處|is~喺|on the ground floor~地下', 'SVA', '學生證辦事處喺地下。', '0:The office student card,The card student office', 'The office student card is on the ground floor.', '講緊一間辦事處，office 擺最尾。', 'card building'],
          ['I~我|paid~俾咗|the summer course fee~暑期課程學費', 'SVO', '我俾咗暑期課程學費。', '2:the fee summer course,the summer courses fee', 'I paid the fee summer course.', '俾嘅係費用，fee 擺最尾。', 'money sun']
        ] },
        { name: '標題同牌', s: [
          ['The library opening hours~圖書館開放時間|are~係|on the door~喺道門度', 'SVA', '圖書館開放時間寫咗喺道門度。', '1:is,has', 'The library opening hours is on the door.', '最尾嗰個係 hours，眾數，用 are。', 'door clock'],
          ['The school fee increase~學費加價|starts~開始|in September~九月', 'SVM', '學費九月開始加。', '1:start,starting', 'The school fee increase start in September.', '真正主角係 increase，得一個，動詞加 s。', 'money calendar'],
          ['A staff safety meeting~員工安全會議|will be held~會舉行|after class~放學後', 'SVM', '放學後會開員工安全會議。', '1:will held,will be hold', 'A staff safety meeting will held after class.', '會議係「俾人開」：will be held。', 'people clock'],
          ['The parent teacher evening~家長同老師見面嗰晚|was~係|very useful~好有用', 'SVC', '家長晚會好有用。', '1:were,are', 'The parent teacher evening were very useful.', '主角係 evening，得一晚，用 was。', 'people smile'],
          ['All evening class students~所有夜校學生|get~有|a free book~一本免費書', 'SVO', '所有夜校學生都有本書送。', '0:All students evening class,All evening classes student', 'All students evening class get a free book.', '攞到書嘅係學生，students 擺最尾。', 'book gift']
        ] }
      ]
    },
    {
      name: '重點喺度', shape: 'SVC', plus: 1, idea: '想你留意一樣嘢，英文會將佢抽出嚟講：What I love is …（我最愛嘅係…），It was Tom who …（就係 Tom…）。',
      ex: 0,
      cmp: [['What I like it is the music.', 'What I like is the music.', 'what 已經包咗「嗰樣嘢」，唔使再加 it。'], ['It was Tom who he won.', 'It was Tom who won.', 'who 就係主角，唔好再加 he。']],
      lessons: [
        { name: '我最鍾意嘅係', s: [
          ['What I love~我最愛嘅|is~係|the music~啲音樂', 'SVC', '我最鍾意嘅係啲音樂。', '0:What I love it,That I love', 'What I love it is the music.', 'what 已經係「嗰樣嘢」，唔使加 it。', 'heart sound'],
          ['What surprised me~令我意外嘅|was~係|the ending~個結局', 'SVC', '令我意外嘅係個結局。', '0:What surprised me it,What me surprised', 'What surprised me it was the ending.', 'what surprised me 成嚿係主角。', 'film question'],
          ['What the team needs~球隊需要嘅|is~係|a new coach~一個新教練', 'SVC', '球隊需要嘅係新教練。', '0:What needs the team,What the team need', 'What needs the team is a new coach.', '邊個需要？the team 行先。', 'ball man'],
          ['All I want~我淨係想要|is~係|a good seat~一個好位', 'SVC', '我淨係想要個好位。', '0:All I want it,All what I want', 'All what I want is a good seat.', '淨係想要：all I want，唔使加 what。', 'chair ticket'],
          ['The best part~最正嗰刻|was~係|when the lights went out~燈熄嗰陣', 'SVC', '最正係熄燈嗰刻。', '2:when went out the lights,when the lights out went', 'The best part was when went out the lights.', 'when 後面照平時次序：the lights went out。', 'light heart']
        ] },
        { name: '就係佢', s: [
          ['It~（強調）|was~係|Tom~阿 Tom|who scored~入球嗰個', 'SVCD', '入球嗰個就係 Tom。', '3:who he scored,which scored', 'It was Tom who he scored.', 'who 就係主角，唔好再加 he。', 'man ball'],
          ['It~（強調）|was~係|her voice~佢把聲|that people remembered~令人記得嘅', 'SVCD', '令人記得嘅係佢把聲。', '3:that people remembered it,who people remembered', 'It was her voice that people remembered it.', 'that 已經指住把聲，唔使加 it。', 'mic heart'],
          ['It~（強調）|is~係|the small things~啲小事|that matter~先緊要', 'SVCD', '緊要嘅係啲小事。', '3:that matters,who matter', 'It is the small things that matters.', '跟返 small things，眾數用 matter。', 'gift heart'],
          ['It~（強調）|was~係|not until midnight~直到半夜|that the show ended~個騷先完', 'SVMN', '直到半夜個騷先完。', '2:until not midnight,not midnight until', 'It was until not midnight that the show ended.', 'not until ＝直到嗰陣先。', 'clock moon'],
          ['It~（強調）|was~係|on this stage~喺呢個台上|that I met my wife~我識到我太太', 'SVAN', '我就係喺呢個台識到我太太。', '2:in this stage,at this stages', 'It was in this stage that I met my wife.', '喺台上：on the stage。', 'woman heart']
        ] },
        { name: '唔止，仲有', s: [
          ['She~佢|not only sings~唔止唱|but also writes~仲寫|the songs~啲歌', 'SVVO', '佢唔止唱，仲自己寫歌。', '2:but also write,and also writes', 'She not only sings but also write the songs.', 'not only … but also：兩個動詞都加 s。', 'woman pen'],
          ['The film~套戲|is~係|both funny and sad~又好笑又傷心', 'SVC', '套戲又好笑又傷心。', '2:both funny or sad,both of funny and sad', 'The film is both funny or sad.', '兩樣都係：both … and …。', 'film smile'],
          ['Neither team~兩隊都冇|scored~入球|in the first half~上半場', 'SVM', '上半場兩隊都冇入球。', "1:didn't score,not scored", "Neither team didn't score in the first half.", 'neither 已經係「兩個都冇」，唔使再加 not。', 'ball cross'],
          ['Even my grandmother~連我婆婆|knows~識|this song~呢首歌', 'SVO', '連我婆婆都識呢首歌。', '0:Even though my grandmother,My even grandmother', 'Even though my grandmother knows this song.', '「連…都」淨係用 even。', 'woman sound'],
          ['Only one player~得一個球員|stayed~留低|on the field~喺球場', 'SVA', '得一個球員留喺球場。', '0:Only one players,One only players', 'Only one players stayed on the field.', 'one 後面唔加 s。', 'man flag']
        ] }
      ]
    },
    {
      name: '升同跌', shape: 'SVM', plus: 1, idea: '生意文章成日講升跌。by ＝升咗幾多，to ＝升到幾多。the more …, the less … ＝越多…，越少…。',
      ex: 0,
      cmp: [['Sales were rose by 10%.', 'Sales rose by 10%.', 'rise 係自己升，唔使 were。'], ['The more you buy, the cheaper is it.', 'The more you buy, the cheaper it is.', '越…越…：後半句照平時次序。']],
      lessons: [
        { name: '升咗、跌咗', s: [
          ['Sales~銷售額|rose~升咗|by 10%~升咗一成', 'SVM', '銷售額升咗一成。', '1:were rose,raised', 'Sales were rose by 10%.', 'rise 自己升，過去係 rose。', 'graph money'],
          ['The price~價錢|fell~跌|from $90 to $60~由 $90 到 $60', 'SVM', '價錢由 $90 跌到 $60。', '2:from $90 by $60,by $90 to $60', 'The price fell from $90 by $60.', 'from … to …：由幾多去到幾多。', 'money drop'],
          ['Rents~租金|have doubled~貴咗一倍|since 2015~由 2015 年到而家', 'SVM', '由 2015 年到而家，租金貴咗一倍。', '1:have double,are doubled', 'Rents have double since 2015.', 'have ＋過去分詞：have doubled。', 'home money'],
          ['Half of our customers~我哋一半客|pay~俾錢|by phone~用電話', 'SVM', '我哋一半客用電話俾錢。', '0:Half our of customers,A half customers', 'Half our of customers pay by phone.', '一半嘅客：half of our customers。', 'phone people'],
          ['Profits~盈利|stayed~維持|the same~一樣', 'SVC', '盈利冇變。', '1:stayed at,were stay', 'Profits were stay the same.', 'stay the same ＝冇變。', 'graph clock']
        ] },
        { name: '幾多倍、幾多份', s: [
          ['The new shop~新舖|is~係|twice as big~大一倍', 'SVC', '新舖大一倍。', '2:two times big,twice bigger as', 'The new shop is two times big.', '大一倍：twice as big。', 'shop plus'],
          ['Tea~茶|costs~要|three times as much as water~水嘅三倍', 'SVO', '茶嘅價錢係水嘅三倍。', '2:three times much as water,three time as much as water', 'Tea costs three times much as water.', '三倍：three times as much as。', 'cup drop'],
          ['One in four shops~四間舖有一間|closed~執咗|last year~舊年', 'SVM', '舊年四間舖有一間執咗。', '0:One of four shop,One in four shop', 'One in four shop closed last year.', '四間有一間：one in four shops。', 'shop cross'],
          ['More than a third of staff~超過三分一員工|work~返工|from home~喺屋企', 'SVA', '超過三分一員工喺屋企返工。', '0:More than third of staff,More than a three of staff', 'More than third of staff work from home.', '三分一：a third，個 a 唔好漏。', 'home people'],
          ['The company~間公司|lost~冇咗|nearly half its value~差唔多一半市值', 'SVO', '間公司市值冇咗差唔多一半。', '2:nearly half of value its,near half its value', 'The company lost near half its value.', '差唔多：nearly。near 係「喺附近」。', 'building graph']
        ] },
        { name: '越…越…', s: [
          ['The more you buy,~你買得越多|the less~越少|you~你|pay~俾', 'MOSV', '買得越多，俾得越少。', '0:More you buy;,The more buy you;', 'More you buy, the less you pay.', '越…越…：兩邊都要有 the。', 'bag money'],
          ['The longer we wait,~我哋越等|the higher~越高|the price~個價|gets~變得', 'MCSV', '越等，個價越高。', '1:the high,the more higher', 'The longer we wait, the high the price gets.', '越高：the higher，要用比較嘅樣。', 'clock money'],
          ['The bigger the shop,~間舖越大|the higher~越高|the rent~租金', 'MCS', '間舖越大，租金越高。', '0:The big the shop;,Bigger the shop;', 'The big the shop, the higher the rent.', '越大：the bigger。', 'shop arrow'],
          ['Prices~價錢|are getting~變得|higher and higher~越嚟越高', 'SVC', '價錢越嚟越高。', '2:high and high,more high and more high', 'Prices are getting high and high.', '越嚟越高：higher and higher。', 'graph arrow'],
          ['As costs rise,~成本一路升|small shops~細舖|earn~賺|less and less~越嚟越少', 'MSVO', '成本一路升，細舖賺得越嚟越少。', '3:less and fewer,little and little', 'As costs rise, small shops earn little and little.', '越嚟越少：less and less。', 'shop drop']
        ] }
      ]
    },
    {
      name: '搞到點', shape: 'SVCN', plus: 1, idea: '科學文章成日講「A 搞到 B」。so … that、cause、lead to、which means 都係箭咀：左邊原因，右邊結果。',
      ex: 0,
      cmp: [['The water is very cold that fish die.', 'The water is so cold that fish die.', '「凍到…」用 so … that，唔係 very。'], ['The sun makes the ice to melt.', 'The sun makes the ice melt.', 'make 後面嗰個動詞唔加 to。']],
      lessons: [
        { name: '凍到、大到', s: [
          ['The water~啲水|is~係|so cold~咁凍|that fish cannot live there~魚住唔到', 'SVCN', '啲水凍到魚都住唔到。', '2:very cold,such cold', 'The water is very cold that fish cannot live there.', '「凍到…」：so cold that。', 'fish snow'],
          ['It~佢|is~係|such a bright star~咁光嘅星|that you can see it by day~日頭都見到', 'SVCN', '呢粒星光到日頭都見到。', '2:so a bright star,such bright star', 'It is so a bright star that you can see it by day.', '後面係名詞，用 such a。', 'star sun'],
          ['The desert~沙漠|is~係|too dry~太乾|for most plants~對大部分植物', 'SVCM', '沙漠太乾，大部分植物生唔到。', '2:too much dry,dry too', 'The desert is too much dry for most plants.', '太乾：too dry，唔使 much。', 'sun leaf'],
          ['The ice~啲冰|is~係|thick enough~夠厚|to walk on~行得上去', 'SVCM', '啲冰夠厚，行得上去。', '2:enough thick,too thick enough', 'The ice is enough thick to walk on.', '夠厚：thick 行先，enough 喺後面。', 'shoe snow'],
          ['It~（天）|rained~落雨|so much~咁多|that the river rose~條河升高咗', 'SVMN', '落雨落到條河都升高咗。', '2:so many,such much', 'It rained so many that the river rose.', '雨數唔到幾多粒，用 much。', 'rain wave']
        ] },
        { name: '造成、變成', s: [
          ['Smoking~食煙|causes~引致|many diseases~好多病', 'SVO', '食煙會引致好多病。', '1:cause,is cause', 'Smoking cause many diseases.', 'Smoking 當一樣嘢，動詞加 s。', 'smoke cross'],
          ['Heat~熱力|turns~變|water~水|into steam~做蒸氣', 'SVOC', '熱力將水變做蒸氣。', '3:in steam,onto steam', 'Heat turns water in steam.', '變成：turn … into …。', 'fire drop'],
          ['Less rain~少咗雨|leads to~引致|higher food prices~食物貴咗', 'SVO', '落少咗雨，食物就會貴。', '1:leads,lead to', 'Less rain leads higher food prices.', '引致：lead to，個 to 唔好漏。', 'rain bowl'],
          ['The moon~月亮|makes~令|the sea~個海|rise and fall~升升跌跌', 'SVOC', '月亮令海水升升跌跌。', '3:to rise and fall,rises and falls', 'The moon makes the sea to rise and fall.', 'make 後面唔加 to。', 'moon wave'],
          ['The cracks~啲裂縫|were caused by~係因為|a small earthquake~一次細地震', 'SVO', '啲裂縫係細地震造成嘅。', '1:were caused,were cause by', 'The cracks were caused a small earthquake.', '由乜嘢造成：caused by。', 'building lens']
        ] },
        { name: '所以就', s: [
          ['The air is thin,~空氣稀薄|which means~即係話|it is hard to breathe~好難唞氣', 'NVN', '空氣稀薄，即係好難唞氣。', '1:that means,which mean', 'The air is thin, which mean it is hard to breathe.', '即係話：which means，有 s。', 'arrow question'],
          ['This~呢樣|is~就係|why the sky looks blue~點解個天睇落藍色', 'SVC', '所以個天睇落係藍色。', '2:why does the sky look blue,because the sky looks blue', 'This is why does the sky look blue.', 'why 喺句入面，照平時次序，唔使 does。', 'sun photo'],
          ['Because of the heat,~因為熱|the road~條路|cracked~裂咗', 'MSV', '因為太熱，條路裂咗。', '0:Because the heat;,Because of hot;', 'Because the heat, the road cracked.', '後面淨係名詞：because of。', 'sun car'],
          ['Thanks to this medicine,~全靠呢隻藥|millions of people~幾百萬人|are~係|alive~生存緊', 'MSVC', '全靠呢隻藥，幾百萬人仲在生。', '0:Thank to this medicine;,Thanks for this medicine;', 'Thank to this medicine, millions of people are alive.', '全靠：thanks to。', 'heart people'],
          ['Ice is lighter than water,~冰輕過水|so~所以|it~佢|floats~會浮', 'NMSV', '冰輕過水，所以會浮。', '3:float,is float', 'Ice is lighter than water, so it float.', 'it 後面動詞加 s：floats。', 'snow cup']
        ] }
      ]
    },
    {
      name: '嗰陣時', shape: 'MSV', plus: 1, idea: '讀歷史要分先後。used to ＝以前成日。had left ＝更早就走咗。句頭 Built in 1905, 係講緊後面嗰個主角。',
      ex: 0,
      cmp: [['People used to cooked on fires.', 'People used to cook on fires.', 'used to 後面用原本個動詞。'], ['When we arrived, the train left already.', 'When we arrived, the train had already left.', '火車走先，我哋到後。早啲嗰樣用 had。']],
      lessons: [
        { name: '以前成日', s: [
          ['People~啲人|used to wash~以前會洗|clothes~衫|in the river~喺條河', 'SVOA', '以前啲人喺河邊洗衫。', '1:used to washed,use to wash', 'People used to washed clothes in the river.', 'used to 後面用原本個動詞。', 'shirt wave'],
          ['There~（有）|used to be~以前有|a cinema~一間戲院|here~呢度', 'SVOA', '呢度以前有間戲院。', '1:used to have,used be', 'There used to have a cinema here.', '有（there is）變以前：there used to be。', 'film building'],
          ['My grandfather~我爺爺|would tell~以前會講|us~我哋|the same story~同一個故事|every night~晚晚', 'SVIOM', '爺爺以前晚晚講同一個故事俾我哋聽。', '1:would told,would telling', 'My grandfather would told us the same story every night.', '講回憶，would ＝以前成日。', 'man book'],
          ['Nobody~冇人|had~有|a phone~電話|in those days~嗰個年代', 'SVOM', '嗰個年代冇人有電話。', "1:didn't have,hadn't", "Nobody didn't have a phone in those days.", 'nobody 已經係「冇人」，唔使再加 not。', 'phone cross'],
          ['This street~呢條街|was once~曾經係|a small river~一條小河', 'SVC', '呢條街曾經係一條小河。', '1:was ones,is once', 'This street is once a small river.', '曾經：was once。', 'wave building']
        ] },
        { name: '早就發生咗', s: [
          ['When we arrived,~我哋到嗰陣|the train~架火車|had already left~已經走咗', 'MSV', '我哋到嗰陣，火車已經走咗。', '2:has already left,had already leave', 'When we arrived, the train has already left.', '更早發生嗰樣：had ＋過去分詞。', 'train clock'],
          ['By 1960,~去到 1960 年|most families~大部分家庭|had left~已經離開|the village~條村', 'MSVO', '去到 1960 年，大部分家庭已經離開條村。', '0:Until 1960;,In by 1960;', 'Until 1960, most families had left the village.', '去到嗰陣已經：by。', 'home arrow'],
          ['After the war ended,~打完仗之後|people~啲人|rebuilt~重建|the city~個城市', 'MSVO', '打完仗之後，大家重建城市。', '2:rebuild,had rebuild', 'After the war ended, people rebuild the city.', 'rebuild 過去係 rebuilt。', 'building plus'],
          ['She~佢|had never seen~從來未見過|snow~雪|before that winter~嗰個冬天之前', 'SVOM', '嗰個冬天之前，佢從來未見過雪。', '1:had never saw,has never see', 'She had never saw snow before that winter.', 'had 後面用 seen，唔係 saw。', 'woman snow'],
          ['The letter~封信|had been lost~唔見咗|for fifty years~五十年', 'SVM', '封信唔見咗五十年。', '1:had lost been,had been lose', 'The letter had been lose for fifty years.', '唔見咗：been lost。', 'letter clock']
        ] },
        { name: '句頭講背景', s: [
          ['Built in 1905,~1905 年起嘅|the station~個車站|is still used~仲用緊', 'MSV', '個車站 1905 年起，仲用緊。', '0:Build in 1905;,Building in 1905;', 'Building in 1905, the station is still used.', '車站係「俾人起」，用 built。', 'train building'],
          ['Born in a small village,~喺條細村出世|he~佢|became~做咗|a king~國王', 'MSVC', '佢喺條細村出世，後來做咗國王。', '0:Borned in a small village;,Bear in a small village;', 'Borned in a small village, he became a king.', '出世：born，冇 borned。', 'baby crown'],
          ['Seeing the smoke,~見到煙|the boy~個男仔|rang~敲響|the bell~個鐘', 'MSVO', '個男仔見到煙，就敲響個鐘。', '0:Saw the smoke;,See the smoke;', 'Saw the smoke, the boy rang the bell.', '主角自己做，句頭用 ing。', 'smoke bell'],
          ['Having lost the war,~打輸咗之後|the queen~女王|left~離開|the country~個國家', 'MSVO', '打輸咗之後，女王離開咗個國家。', '0:Having lose the war;,Have lost the war;', 'Have lost the war, the queen left the country.', '做完一樣先做第二樣：having ＋過去分詞。', 'crown arrow'],
          ['Famous for its tea,~以茶出名|the town~個鎮|attracts~吸引|many visitors~好多遊客', 'MSVO', '個鎮以茶出名，吸引好多遊客。', '0:Famous its tea;,Famous of its tea;', 'Famous of its tea, the town attracts many visitors.', '以乜出名：famous for。', 'cup people']
        ] }
      ]
    },
    {
      name: '據講', shape: 'SVC', plus: 1, idea: 'is said to ＝據講，is expected to ＝預計會，is believed to ＝相信係。冇寫邊個講，所以要留意消息由邊度嚟。',
      ex: 0,
      cmp: [['He is say to be rich.', 'He is said to be rich.', '據講：is said to。'], ['The law is expected pass in June.', 'The law is expected to pass in June.', 'expected 後面要有 to。']],
      lessons: [
        { name: '據講、相信', s: [
          ['The man~嗰個人|is said to be~據講係|very rich~好有錢', 'SVC', '據講嗰個人好有錢。', '1:is say to be,says to be', 'The man is say to be very rich.', '據講：is said to be。', 'man money'],
          ['The fire~場火|is believed to have started~相信係開始|in the kitchen~喺廚房', 'SVA', '相信場火由廚房開始。', '1:is believed to started,believes to have started', 'The fire is believed to started in the kitchen.', '講已經發生嘅事：to have ＋過去分詞。', 'fire shop'],
          ['Two people~兩個人|are reported to be~據報係|missing~失蹤', 'SVC', '據報有兩個人失蹤。', '1:are report to be,reporting to be', 'Two people are report to be missing.', '據報：are reported to be。', 'people question'],
          ['The painting~幅畫|is thought to be~估計係|400 years old~四百年舊', 'SVC', '估計幅畫有四百年歷史。', '1:is think to be,thinks to be', 'The painting is think to be 400 years old.', '估計：is thought to be。', 'photo clock'],
          ['The witness~個證人|is known to have~大家知道有|a bad memory~好差嘅記性', 'SVO', '大家都知個證人記性差。', '1:is know to have,knows to have', 'The witness is know to have a bad memory.', '大家都知：is known to。', 'man cross']
        ] },
        { name: '預計、安排', s: [
          ['The law~條法例|is expected to pass~預計會通過|in June~六月', 'SVM', '條法例預計六月通過。', '1:is expected pass,expects to pass', 'The law is expected pass in June.', 'expected 後面要有 to。', 'scale calendar'],
          ['The new road~新路|is due to open~預定開放|next month~下個月', 'SVM', '新路預定下個月開。', '1:is due open,is due to opening', 'The new road is due open next month.', '預定：is due to ＋動詞。', 'car calendar'],
          ['The council~議會|is to decide~會決定|on Monday~星期一', 'SVM', '議會星期一會決定。', '1:is to decides,is decide', 'The council is decide on Monday.', 'is to ＋動詞＝已經安排好會做。', 'vote calendar'],
          ['Taxes~稅|are likely to rise~好可能會加|this year~今年', 'SVM', '今年好可能會加稅。', '1:are likely rise,are like to rise', 'Taxes are likely rise this year.', '好可能：be likely to。', 'money arrow'],
          ['The plan~個計劃|is supposed to help~本來係想幫|young families~年輕家庭', 'SVO', '個計劃本來係想幫年輕家庭。', '1:supposes to help,is suppose to help', 'The plan is suppose to help young families.', '本來應該：is supposed to。', 'baby home']
        ] },
        { name: '官方口吻', s: [
          ['No one~冇人|shall be forced~可以俾人逼|to leave~離開', 'SVM', '任何人都唔可以俾人逼走。', '1:shall forced,shall be force', 'No one shall be force to leave.', '官方規定用 shall；「俾人逼」：be forced。', 'door cross'],
          ['Anyone over 18~任何滿十八歲嘅人|has~有|the right to vote~投票權', 'SVO', '滿十八歲嘅人都有權投票。', '1:have,is', 'Anyone over 18 have the right to vote.', 'anyone 當一個人，用 has。', 'vote people'],
          ['Voters~選民|must bring~一定要帶|their identity card~身份證', 'SVO', '選民一定要帶身份證。', '1:must to bring,must brings', 'Voters must to bring their identity card.', 'must 後面唔加 to。', 'card people'],
          ['The court~法庭|found~判|him~佢|not guilty~無罪', 'SVOC', '法庭判佢無罪。', '3:no guilty,not guilt', 'The court found him no guilty.', '無罪：not guilty。', 'scale check'],
          ['It~（件事）|has been decided~已經決定咗|that the park will stay open~個公園會繼續開', 'SVN', '已經決定公園繼續開放。', '1:has decided,has been decide', 'It has decided that the park will stay open.', '官方口吻：it has been decided that。', 'tree check']
        ] }
      ]
    },
    {
      name: '短答', shape: 'SV', plus: 1, idea: '傾偈成日慳字：so do I（我都係）、me neither（我都唔）、I hope not（希望唔係）。睇到短短一句，就望返上一句，補返慳咗嗰嚿。',
      ex: 0,
      cmp: [['I like tea, and so she does.', 'I like tea, and so does she.', '「佢都係」：so 之後要倒轉，does 行先。'], ['You are coming, are not you?', "You are coming, aren't you?", '句尾反問要縮寫：aren\'t you。']],
      lessons: [
        { name: '我都係', s: [
          ['Ken~阿 Ken|likes~鍾意|tea,~茶|and so do I~我都係', 'SVOM', '阿 Ken 鍾意茶，我都係。', '3:and so I do,and so am I', 'Ken likes tea, and so I do.', 'so 之後要倒轉：do I。', 'man cup'],
          ['I~我|do not eat~唔食|meat,~肉|and neither does she~佢都唔食', 'SVOM', '我唔食肉，佢都唔食。', '3:and neither she does,and so does she', 'I do not eat meat, and neither she does.', '「都唔」用 neither，之後倒轉：does she。', 'steak cross'],
          ['We~我哋|are~係|tired,~攰|and so are the kids~班細路都係', 'SVCM', '我哋好攰，班細路都係。', '3:and so do the kids,and so the kids are', 'We are tired, and so do the kids.', '前面用 are，後面都用 are。', 'people zzz'],
          ['I~我|think so~覺得係|too~都', 'SVM', '我都覺得係。', '1:think yes,am think so', 'I think yes too.', '「我覺得係」：I think so。', 'man speech'],
          ['I~我|hope~希望|not~唔係', 'SVM', '希望唔係啦。', "2:no,don't", "I don't hope so.", '「希望唔係」：I hope not，not 放最尾。', 'man cross']
        ] },
        { name: '係咪呀？', s: [
          ["You~你|are coming,~會嚟|aren't you~係咪", 'SVM', '你會嚟㗎，係咪？', "2:isn't it,don't you", "You are coming, isn't it?", "前面係 are，反問就用 aren't you。", 'woman question'],
          ["It~今日|is~係|cold,~凍|isn't it~係咪", 'SVCM', '今日好凍，係咪？', "3:doesn't it,is not", "It is cold, doesn't it?", "前面係 is，反問就用 isn't it。", 'snow question'],
          ["She~佢|knows~識|the way,~條路|doesn't she~係咪", 'SVOM', '佢識路㗎，係咪？', "3:isn't she,don't she", "She knows the way, isn't she?", "前面係普通動詞，反問用 doesn't。", 'woman map'],
          ["You~你|don't eat~唔食|nuts,~果仁|do you~係咪", 'SVOM', '你唔食果仁㗎，係咪？', "3:don't you,are you", "You don't eat nuts, don't you?", "前面有 not，後面就冇 not。", 'bowl question'],
          ["Let's~我哋不如|meet~見|at six,~六點|shall we~好唔好", 'SVMM', '我哋六點見，好唔好？', "3:do we,will us", "Let's meet at six, do we?", "Let's 後面嘅反問：shall we。", 'clock people']
        ] },
        { name: '慳返一截', s: [
          ['I~我|will come~會嚟|if I can~如果得嘅話', 'SVM', '得嘅話我就嚟。', '2:if I can to,if can I', 'I will come if I can to.', 'can 後面慳咗 come，唔使加 to。', 'man door'],
          ['You~你|can leave now~而家可以走|if you want to~如果你想', 'SVM', '你想走，而家走得。', '2:if you want go,if want you to', 'You can leave now if you want go.', '慳咗 leave，但 want 後面嘅 to 要留低。', 'door arrow'],
          ["Ken~阿 Ken|said~話|he would call,~佢會打嚟|but he didn't~但係冇", 'SVNM', '阿 Ken 話會打嚟，但係冇。', "3:but he not,but he didn't called", 'Ken said he would call, but he not.', "慳咗 call，但 didn't 要留低。", 'man phone'],
          ["Some people~有啲人|agree,~同意|and others don't~有啲唔同意", 'SVM', '有人同意，有人唔同意。', "2:and others not,and other don't", 'Some people agree, and others not.', "慳咗 agree，留返 don't。", 'people question'],
          ['Sounds good~聽落唔錯|to me~對我嚟講|too~都', 'VMM', '我都覺得唔錯。', '0:Sound good,Sounds well', 'Sound good to me too.', '慳咗 It，但 sounds 嘅 s 要留低。', 'smile speech']
        ] }
      ]
    },
    {
      name: '問得轉彎', shape: 'VSVN', plus: 1, idea: '客氣問嘢會包多一層：Do you know …、Could you tell me …、I wonder …。入面嗰嚿唔使倒轉，用返平時次序。',
      ex: 0,
      cmp: [['Do you know where is the toilet?', 'Do you know where the toilet is?', '入面嗰嚿唔使倒轉：the toilet is。'], ['I wonder what does she do.', 'I wonder what she does.', '入面唔使 does，she does 就得。']],
      lessons: [
        { name: '請問', s: [
          ['Do~（問）|you~你|know~知唔知|where the toilet is~廁所喺邊', 'VSVN', '你知唔知廁所喺邊？', '3:where is the toilet,the toilet is where', 'Do you know where is the toilet?', '入面唔使倒轉：the toilet is。', 'toilet question'],
          ['Could~可唔可以|you~你|tell~話|me~俾我知|what time it opens~佢幾點開', 'VSVIN', '可唔可以話我知幾點開門？', '4:what time does it open,what time opens it', 'Could you tell me what time does it open?', '入面唔使 does：it opens。', 'clock door'],
          ['Can~可唔可以|you~你|show~教|me~我|how this works~呢樣嘢點用', 'VSVIN', '可唔可以教我呢樣嘢點用？', '4:how does this work,how works this', 'Can you show me how does this work?', '入面唔使 does：this works。', 'phone question'],
          ['Do~（問）|you~你|mind~介唔介意|if I sit here~我坐呢度', 'VSVN', '介唔介意我坐呢度？', '3:if sit I here,if do I sit here', 'Do you mind if do I sit here?', 'if 後面照平時次序：I sit。', 'chair question'],
          ['May~可唔可以|I~我|ask~問|how old you are~你幾多歲', 'VSVN', '可唔可以問你幾多歲？', '3:how old are you,how are you old', 'May I ask how old are you?', '入面唔使倒轉：you are。', 'calendar question']
        ] },
        { name: '我想知', s: [
          ['I~我|wonder~好想知|why she left~佢點解走', 'SVN', '唔知佢點解走咗呢。', '2:why did she leave,why left she', 'I wonder why did she leave.', '入面唔使 did：she left。', 'woman door'],
          ['I~我|would like to know~想知道|how much it costs~幾多錢', 'SVN', '我想知要幾多錢。', '2:how much does it cost,how much costs it', 'I would like to know how much does it cost.', '入面唔使 does：it costs。', 'money question'],
          ['I~我|am~係|not sure~唔肯定|whether he is coming~佢會唔會嚟', 'SVCN', '我唔肯定佢會唔會嚟。', '3:whether is he coming,whether does he come', 'I am not sure whether is he coming.', 'whether 後面照平時次序：he is。', 'man question'],
          ['Let~等|me~我|check~睇吓|if we have your size~有冇你嘅尺碼', 'VOVN', '等我睇吓有冇你嘅尺碼。', '3:do we have your size,if have we your size', 'Let me check do we have your size.', '用 if 帶住：if we have。', 'shoe check'],
          ['Nobody~冇人|knows~知|who sent the letter~邊個寄封信', 'SVN', '冇人知封信係邊個寄。', '2:who did send the letter,who the letter sent', 'Nobody knows who did send the letter.', 'who 自己做主角，唔使 did。', 'letter question']
        ] },
        { name: '佢問我', s: [
          ['She~佢|asked~問|me~我|where I worked~我喺邊返工', 'SVIN', '佢問我喺邊返工。', '3:where did I work,where worked I', 'She asked me where did I work.', '轉述問題，唔使 did：I worked。', 'woman building'],
          ['They~佢哋|asked~問|me~我|if I could start on Monday~星期一返唔返到工', 'SVIN', '佢哋問我星期一可唔可以開始返工。', '3:could I start on Monday,if could I start on Monday', 'They asked me could I start on Monday.', '「係咪、得唔得」用 if 帶住。', 'people calendar'],
          ['He~佢|wanted to know~想知|how I got there~我點樣去到', 'SVN', '佢想知我點樣去到。', '2:how did I get there,how got I there', 'He wanted to know how did I get there.', '入面唔使 did：I got。', 'man map'],
          ['The boss~老細|asked~問|us~我哋|what had happened~發生咗咩事', 'SVIN', '老細問我哋發生咗咩事。', '3:what had happen,what did happened', 'The boss asked us what had happen.', 'had 後面用過去分詞：happened。', 'boss question'],
          ['I~我|asked~問|the driver~司機|which bus to take~搭邊架巴士', 'SVIN', '我問司機應該搭邊架巴士。', '3:which bus take,to take which bus', 'I asked the driver which bus take.', '「搭邊架」：which bus to take，to 唔好漏。', 'bus question']
        ] }
      ]
    },
    {
      name: '一對一對', shape: 'SVO', plus: 1, idea: 'both … and、either … or、neither … nor、so … that 係孖公仔。見到頭一個，就等第二個出現，中間兩嚿係一對。',
      ex: 0,
      cmp: [['Both the bus or the train go there.', 'Both the bus and the train go there.', 'both 嘅孖公仔係 and。'], ['Neither the phone or the charger works.', 'Neither the phone nor the charger works.', 'neither 嘅孖公仔係 nor。']],
      lessons: [
        { name: '兩樣定一樣', s: [
          ['The form~張表|needs~要|both your name and your signature~你個名同簽名', 'SVO', '張表要你個名同埋簽名。', '2:both your name or your signature,both of your name and signature', 'The form needs both your name or your signature.', '兩樣都要：both … and。', 'list pen'],
          ['You~你|can pay~可以俾|either by card or in cash~碌卡或者現金', 'SVM', '你可以碌卡或者俾現金。', '2:either by card and in cash,either by card nor in cash', 'You can pay either by card and in cash.', '兩樣揀一：either … or。', 'card money'],
          ['Neither the phone nor the charger~電話同充電器都唔|works~用得|any more~再', 'SVM', '部電話同充電器都用唔到喇。', '0:Neither the phone or the charger,Either the phone nor the charger', 'Neither the phone or the charger works any more.', '兩樣都唔：neither … nor。', 'phone cross'],
          ['Either you or your partner~你或者你另一半|must sign~一定要簽|here~喺度', 'SVA', '你或者你另一半，一定要有一個喺度簽名。', '0:Either you and your partner,Both you or your partner', 'Either you and your partner must sign here.', 'either 嘅孖公仔係 or。', 'people pen'],
          ['She~佢|speaks~講|neither French nor German~法文德文都唔', 'SVO', '佢法文同德文都唔識講。', '2:neither French or German,not French nor German', 'She speaks neither French or German.', 'neither 嘅孖公仔係 nor。', 'woman speech']
        ] },
        { name: '無論點都', s: [
          ['We~我哋|will go,~會去|whether it rains or not~無論落唔落雨', 'SVM', '無論落唔落雨，我哋都會去。', '2:whether rains or not,whether it rains or no', 'We will go, whether it rains or no.', '「落唔落雨」：whether it rains or not。', 'rain bus'],
          ['I~我|do not know~唔知|whether to laugh or cry~笑好定喊好', 'SVN', '我唔知笑好定喊好。', '2:whether laugh or cry,whether to laugh and cry', 'I do not know whether laugh or cry.', '「好定」：whether to … or …。', 'smile sad'],
          ['No matter what you choose,~無論你揀乜|the price~個價|is~係|the same~一樣', 'MSVC', '無論你揀邊樣，價錢都一樣。', '0:No matter what do you choose;,No matter you choose what;', 'No matter what do you choose, the price is the same.', 'what 後面照平時次序：you choose。', 'money check'],
          ['However hard I try,~無論我幾努力|I~我|cannot open~打唔開|the file~個檔案', 'MSVO', '無論我點試，都打唔開個檔案。', '0:However I try hard;,However hard try I;', 'However I try hard, I cannot open the file.', '「幾咁努力都」：however hard 黐埋先。', 'list cross'],
          ['Whoever finds it~邊個搵到|can keep~可以留低|the money~啲錢', 'SVO', '邊個搵到，啲錢就係佢嘅。', '0:Who finds it ever,Whoever find it', 'Whoever find it can keep the money.', 'whoever 當一個人：finds 有 s。', 'lens money']
        ] },
        { name: '咁…搞到', s: [
          ['The bag~個袋|was~係|so heavy~咁重|that I dropped it~搞到我跌咗佢', 'SVCM', '個袋重到我跌咗佢。', '3:so I dropped it that,that I drop it was', 'The bag was so heavy so I dropped it.', '「咁…搞到」：so … that。', 'bag man'],
          ['It~今日|was~係|such a hot day~咁熱嘅一日|that the shop closed early~搞到舖頭早閂', 'SVCM', '嗰日熱到舖頭都早咗閂門。', '2:so a hot day,such hot a day', 'It was so a hot day that the shop closed early.', '後面有件嘢（a hot day）就用 such。', 'sun shop'],
          ['The more~愈多|you~你|read,~睇|the easier it gets~就愈易', 'MSVM', '你睇得愈多，就愈容易。', '3:the more easy it gets,the easier gets it', 'The more you read, the more easy it gets.', '愈…愈：the more …, the easier …。', 'book check'],
          ['It~件事|is~係|not as hard as it looks~冇睇落咁難', 'SVC', '冇睇落咁難。', '2:not as harder as it looks,not hard as it looks', 'It is not as harder as it looks.', 'as … as 中間用原本嗰個字：hard。', 'pen smile'],
          ['This room~呢間房|is~係|big enough~夠大|for four people~俾四個人', 'SVCM', '呢間房夠四個人住。', '2:enough big,enough bigger', 'This room is enough big for four people.', 'enough 跟喺 big 後面。', 'bed people']
        ] }
      ]
    },
    {
      name: '補返一句', shape: 'SDVC', plus: 1, idea: '兩個逗號中間嘅 which、who、where 係幫前面補資料。趕時間可以先跳過，睇完主句再返轉頭。',
      ex: 0,
      cmp: [['The park, that is 100 years old, is free.', 'The park, which is 100 years old, is free.', '逗號後面補充用 which，唔用 that。'], ['We helped a man who his car had stopped.', 'We helped a man whose car had stopped.', '「佢嘅」：whose。']],
      lessons: [
        { name: '補喺中間', s: [
          ['The forest,~個森林|which is 500 years old,~有五百年歷史|is~係|in danger~有危險', 'SDVC', '個有五百年歷史嘅森林，而家有危險。', '1:that is 500 years old;,which it is 500 years old;', 'The forest, that is 500 years old, is in danger.', '逗號後面用 which，唔用 that。', 'tree fire'],
          ['My neighbour,~我鄰居|who is 80,~佢八十歲|swims~游水|every day~日日', 'SDVM', '我個八十歲嘅鄰居日日游水。', '1:which is 80;,who he is 80;', 'My neighbour, which is 80, swims every day.', '人用 who，嘢用 which。', 'man wave'],
          ['Two birds,~兩隻雀|both of which were hurt,~兩隻都受咗傷|were taken~俾人送|to the centre~去中心', 'SDVA', '兩隻受咗傷嘅雀俾人送咗去中心。', '1:both of them were hurt;,both which were hurt;', 'Two birds, both which were hurt, were taken to the centre.', '「兩隻都」：both of which。', 'heart box'],
          ['It~（天）|rained~落雨|all week,~成個星期|which was good for the farm~對農場好好', 'SVMD', '落足成個星期雨，對農場好好。', '3:that was good for the farm,which it was good for the farm', 'It rained all week, that was good for the farm.', 'which 可以指返前面成件事。', 'rain leaf'],
          ['We~我哋|visited~去咗|Iceland,~冰島|where the sun hardly sets in June~嗰度六月幾乎冇日落', 'SVOD', '我哋去咗冰島，嗰度六月幾乎冇日落。', '3:which the sun hardly sets in June,where hardly sets the sun in June', 'We visited Iceland, which the sun hardly sets in June.', '補充一個地方，用 where。', 'sun map']
        ] },
        { name: '邊度、幾時、邊個嘅', s: [
          ['This~呢度|is~係|the beach~個沙灘|where turtles lay eggs~海龜生蛋嗰個', 'SVCD', '呢度係海龜生蛋嘅沙灘。', '3:which turtles lay eggs,where do turtles lay eggs', 'This is the beach which turtles lay eggs.', '喺嗰度做嘢，用 where。', 'wave fish'],
          ['I~我|remember~記得|the day~嗰日|when it snowed~落雪嗰日', 'SVOD', '我記得落雪嗰日。', '3:when did it snow,which it snowed', 'I remember the day which it snowed.', '講時間用 when。', 'snow calendar'],
          ['We~我哋|helped~幫咗|a man~一個人|whose car had stopped~佢架車死咗火', 'SVOD', '我哋幫咗個架車死咗火嘅人。', '3:who his car had stopped,who car had stopped', 'We helped a man who his car had stopped.', '「佢嘅」：whose，後面直接跟 car。', 'man car'],
          ['That~呢個|is~係|the reason~原因|why bees are important~點解蜜蜂重要', 'SVCD', '呢個就係蜜蜂咁重要嘅原因。', '3:why are bees important,because bees are important', 'That is the reason why are bees important.', 'why 後面照平時次序：bees are。', 'leaf heart'],
          ['The bird~隻雀|that built this nest~起呢個巢嗰隻|has flown~飛走咗|away~離開', 'SDVA', '起呢個巢嗰隻雀飛走咗喇。', '1:that it built this nest,what built this nest', 'The bird that it built this nest has flown away.', 'that 已經係隻雀，唔使加 it。', 'tree home']
        ] },
        { name: '縮短咗嘅補充', s: [
          ['The animals~啲動物|living in this lake~住喺呢個湖嘅|need~需要|clean water~乾淨嘅水', 'SDVO', '住喺呢個湖嘅動物需要乾淨嘅水。', '1:live in this lake,are living in this lake', 'The animals live in this lake need clean water.', '縮短咗 that live，用 living。', 'fish drop'],
          ['The plastic~啲膠|found on the beach~喺沙灘搵到嘅|came~嚟自|from ships~啲船', 'SDVA', '喺沙灘搵到嘅膠，係由船嚟嘅。', '1:finding on the beach,was found on the beach', 'The plastic finding on the beach came from ships.', '膠係「俾人搵到」：found。', 'bag wave'],
          ['People~啲人|worried about the storm~擔心場風暴嘅|stayed~留|at home~喺屋企', 'SDVA', '擔心場風暴嘅人留咗喺屋企。', '1:are worried about the storm,worry about the storm', 'People are worried about the storm stayed at home.', '一句得一個主要動詞：stayed。', 'rain home'],
          ['Anyone~任何人|with old clothes~有舊衫嘅|can bring~可以帶|them~佢哋|here~嚟呢度', 'SDVOA', '有舊衫嘅人都可以帶嚟呢度。', '1:has old clothes,who with old clothes', 'Anyone has old clothes can bring them here.', '「有…嘅」：with。', 'shirt box'],
          ['The first person~第一個人|to reach the top~去到山頂嘅|was~係|a woman~一個女人', 'SDVC', '第一個去到山頂嘅係個女人。', '1:reached the top,for reach the top', 'The first person reached the top was a woman.', '「第一個…嘅」：the first … to。', 'woman flag']
        ] }
      ]
    },
    {
      name: '做唔做到', shape: 'SVO', plus: 1, idea: 'tend to（通常會）、be about to（就嚟）、manage to（搞得掂）、fail to（做唔到）企喺動詞前面。睇清楚佢，先知件事到底有冇發生。',
      ex: 0,
      cmp: [['The robot failed find the door.', 'The robot failed to find the door.', 'fail 後面要有 to。'], ['I am about leave.', 'I am about to leave.', '就嚟：be about to。']],
      lessons: [
        { name: '通常、就嚟', s: [
          ['Old phones~舊電話|tend to get~通常會變|hot~熱', 'SVC', '舊電話通常會變熱。', '1:tend get,are tend to get', 'Old phones are tend to get hot.', 'tend 自己係動詞，唔使加 are。', 'phone fire'],
          ['The meeting~個會|is about to start~就嚟開始|in room two~喺二號房', 'SVA', '個會就嚟喺二號房開始。', '1:is about start,is about to starting', 'The meeting is about start in room two.', '就嚟：is about to ＋動詞。', 'clock door'],
          ['Prices~價錢|are bound to fall~一定會跌|soon~好快', 'SVM', '價錢好快一定會跌。', '1:are bound fall,bound to falling', 'Prices are bound fall soon.', '一定會：be bound to。', 'money arrow'],
          ['This app~呢個 app|is meant to save~係為咗慳|time~時間', 'SVO', '呢個 app 係為咗慳時間。', '1:is mean to save,means to saving', 'This app is mean to save time.', '原意係：is meant to。', 'phone clock'],
          ['You~你|should avoid charging~應該避免差電|it~佢|all night~成晚', 'SVOM', '你應該避免成晚差住電。', '1:should avoid to charge,should avoid charge', 'You should avoid to charge it all night.', 'avoid 後面跟 ing：charging。', 'moon phone']
        ] },
        { name: '搞掂定失敗', s: [
          ['We~我哋|managed to fix~搞掂整好|the robot~個機械人', 'SVO', '我哋搞掂咗，整好個機械人。', '1:managed fix,managed to fixed', 'We managed fix the robot.', '搞掂：manage to，後面用原形。', 'people check'],
          ['The update~個更新|failed to load~載入唔到|twice~兩次', 'SVM', '個更新兩次都載入唔到。', '1:failed load,failed to loading', 'The update failed load twice.', '做唔到：fail to。', 'phone cross'],
          ['He~佢|pretended to understand~扮明|the question~條問題', 'SVO', '佢扮明條問題。', '1:pretended understand,pretended to understanding', 'He pretended understand the question.', '扮：pretend to。', 'man question'],
          ['I~我|cannot afford to buy~買唔起|a new car~一架新車', 'SVO', '我買唔起新車。', '1:cannot afford buy,am not afford to buy', 'I cannot afford buy a new car.', '負擔唔起：cannot afford to。', 'car money'],
          ['She~佢|happened to see~啱啱好見到|the message~個訊息', 'SVO', '佢啱啱好見到個訊息。', '1:happened see,was happened to see', 'She was happened to see the message.', '啱啱好：happen to，唔使加 was。', 'woman mail']
        ] },
        { name: '最後點', s: [
          ['It~原來|turned out to be~結果係|a mistake~一個錯誤', 'SVC', '原來係一場誤會。', '1:turned out be,was turned out to be', 'It turned out be a mistake.', '結果係：turn out to be。', 'question cross'],
          ['We~我哋|ended up walking~最後要行路|home~返屋企', 'SVA', '我哋最後要行路返屋企。', '1:ended up to walk,ended up walk', 'We ended up to walk home.', '最後變成：end up ＋ ing。', 'shoe home'],
          ['The company~間公司|went on to sell~之後仲賣咗|a million cars~一百萬架車', 'SVO', '間公司之後仲賣咗一百萬架車。', '1:went on sell,goes on to sold', 'The company went on sell a million cars.', '之後仲：go on to。', 'car graph'],
          ['I~我|could not help laughing~忍唔住笑|at the joke~嗰個笑話', 'SVM', '聽到個笑話，我忍唔住笑。', '1:could not help laugh,could not help to laughing', 'I could not help laugh at the joke.', '忍唔住：cannot help ＋ ing。', 'smile speech'],
          ['We~我哋|have got used to working~已經慣咗做嘢|with robots~同機械人', 'SVM', '我哋已經慣咗同機械人做嘢。', '1:have got used to work,have got use to working', 'We have got used to work with robots.', '慣咗：get used to ＋ ing。', 'people plus']
        ] }
      ]
    },
    {
      name: '倒轉講', shape: 'MVSV', plus: 1, idea: '演講同故事想講得有力，會將 never、only then、not until 搬去最前，跟住好似問嘢咁倒轉。唔係問你嘢，係加重語氣。',
      ex: 0,
      cmp: [['Never I have seen such a sky.', 'Never have I seen such a sky.', 'never 行先，後面就倒轉：have I。'], ['Only then he opened the door.', 'Only then did he open the door.', '冇 have、is 嘅時候，借 did 嚟倒轉。']],
      lessons: [
        { name: '從來未、好少', s: [
          ['Never~從未|have~（有）|I~我|seen~見過|such a kind face~咁慈祥嘅面', 'MVSVO', '我從未見過咁慈祥嘅面。', '1:did,am', 'Never I have seen such a kind face.', 'never 行先，就要倒轉：have I。', 'smile heart'],
          ['Rarely~好少|does~（會）|he~佢|smile~笑', 'MVSV', '佢好少笑。', '3:smiles,smiled', 'Rarely does he smiles.', '有 does 幫手，smile 唔使加 s。', 'man sad'],
          ['Little~一啲都冇|did~（有）|she~佢|know~知道|what was coming~將會發生咩事', 'MVSVN', '佢完全唔知將會發生咩事。', '3:knew,knows', 'Little did she knew what was coming.', '有 did 幫手，後面用原形：know。', 'woman question'],
          ['Never again~以後都唔會|will~會|we~我哋|forget~唔記得|this night~呢晚', 'MVSVO', '我哋以後都唔會忘記呢晚。', '1:do,are', 'Never again we will forget this night.', 'never again 行先，要倒轉：will we。', 'moon heart'],
          ['Nowhere~冇一個地方|is~係|the sea~個海|so blue~咁藍', 'MVSC', '冇一個地方嘅海有咁藍。', '1:are,does', 'Nowhere the sea is so blue.', 'nowhere 行先，要倒轉：is the sea。', 'wave star']
        ] },
        { name: '嗰陣先、唔止', s: [
          ['Only then~嗰陣先|did~（有）|he~佢|open~打開|the letter~封信', 'MVSVO', '嗰陣佢先打開封信。', '3:opened,opens', 'Only then he opened the letter.', 'only then 行先，要倒轉：did he open。', 'man letter'],
          ['Not until midnight~直到半夜先|did~（有）|the music~啲音樂|stop~停', 'MVSV', '直到半夜，啲音樂先停。', '3:stopped,stops', 'Not until midnight did the music stopped.', '有 did 幫手，後面用原形：stop。', 'moon sound'],
          ['Not only~唔止|did~（有）|they~佢哋|sing,~唱歌|but they danced~佢哋仲跳舞', 'MVSVN', '佢哋唔止唱歌，仲跳舞。', '1:do,were', 'Not only they sang, but they danced.', 'not only 行先，要倒轉：did they。', 'people mic'],
          ['No sooner~啱啱一|had~（已經）|I~我|sat down~坐低|than the phone rang~電話就響', 'MVSVN', '我一坐低，電話就響。', '4:when the phone rang,then the phone rang', 'No sooner had I sat down when the phone rang.', 'no sooner 嘅孖公仔係 than。', 'chair phone'],
          ['On no account~無論如何都唔好|should~應該|you~你|open~打開|this box~呢個盒', 'MVSVO', '你無論如何都唔好打開呢個盒。', '1:are,have', 'On no account you should open this box.', 'on no account 行先，要倒轉：should you。', 'box cross']
        ] },
        { name: '講故事嘅次序', s: [
          ['On the hill~山上|stood~企住|a small white house~一間細白屋', 'AVS', '山上有一間細細嘅白屋。', '1:standing,was stand', 'On the hill was stand a small white house.', '地方行先，動詞直接跟：stood。', 'home tree'],
          ['Down~落|came~嚟|the rain~場雨', 'MVS', '場雨嘩一聲落嚟。', '1:come,did come', 'Down did come the rain.', '講故事將 down 放最前，直接跟 came。', 'rain drop'],
          ['Had I known,~如果我當初知道|I~我|would have stayed~就會留低', 'MSV', '如果我當初知道，就會留低。', '0:Have I known;,If had I known;', 'If had I known, I would have stayed.', 'Had I known ＝ If I had known，慳咗 if。', 'man door'],
          ['So loud~咁大聲|was~係|the cheer~啲歡呼聲|that the windows shook~搞到啲窗都震', 'CVSM', '啲歡呼聲大到啲窗都震。', '3:so the windows shook,that the windows shaked', 'So loud was the cheer so the windows shook.', 'so … that 一對，搬咗 so loud 去最前。', 'people window'],
          ['Here~呢度|lies~瞓住|a man~一個人|who never gave up~從來冇放棄', 'AVSD', '呢度長眠嘅，係一個從來冇放棄過嘅人。', '3:who never give up,who gave never up', 'Here lies a man who never give up.', '講以前嘅事：gave up。', 'flag heart']
        ] }
      ]
    },
    {
      name: '夾住邊個話', shape: 'SNVA', plus: 1, idea: '報紙鍾意先講件事，再補「邊個話」：…, police said。有時仲夾喺句子中間。見到兩個逗號夾住 said，用手指遮住佢，前後駁埋就係成句。',
      ex: 0,
      cmp: [['The road is closed, police told.', 'The road is closed, police said.', 'told 後面一定要有人（told us）；淨係「話」就用 said。'], ['She said sorry, added that she would pay.', 'She said sorry, adding that she would pay.', '講完再補多句：adding。']],
      lessons: [
        { name: '夾喺中間', s: [
          ['The fire,~場火|police believe,~警方相信|started~開始|in the kitchen~喺廚房', 'SNVA', '警方相信場火由廚房開始。', '1:police believes;,police is believed;', 'The fire, police believes, started in the kitchen.', 'police 當多過一個人：police believe。', 'fire home'],
          ['The king,~國王|his doctor said,~佢醫生話|needs~需要|rest~休息', 'SNVO', '國王嘅醫生話佢需要休息。', '2:need,needing', 'The king, his doctor said, need rest.', '遮住中間嗰截：The king needs。', 'crown bed'],
          ['The plan,~個計劃|she added,~佢補充|would cost~會用|nothing~冇錢', 'SNVO', '佢補充，個計劃唔使錢。', '1:she adding;,added she;', 'The plan, she adding, would cost nothing.', '中間插嗰截都要完整：she added。', 'light money'],
          ['This winter,~今個冬天|they warn,~佢哋警告|will be~會係|the coldest in years~多年嚟最凍', 'SNVC', '佢哋警告，今個冬天會係多年嚟最凍。', '3:coldest in years,the most cold in years', 'This winter, they warn, will be the most cold in years.', 'cold 係短字：the coldest。', 'snow calendar'],
          ['The missing boy,~失蹤嘅男仔|it turned out,~原來|was~喺|at his aunt\'s house~佢阿姨屋企', 'SNVA', '失蹤嘅男仔原來喺佢阿姨屋企。', '1:it turns out to;,it was turned out;', 'The missing boy, it was turned out, was at his aunt\'s house.', '「原來」：it turned out，唔使 was。', 'kid home']
        ] },
        { name: '句尾先講', s: [
          ['Two people~兩個人|were hurt,~受傷|the report says~份報告話', 'SVN', '報告話有兩個人受傷。', '2:the report say,the report tells', 'Two people were hurt, the report say.', '一份報告：the report says。', 'news people'],
          ['Nobody~冇人|was~喺|on the bus,~巴士上面|according to the driver~根據司機講', 'SVAM', '司機話巴士上面冇人。', '3:according the driver,accord to the driver', 'Nobody was on the bus, according the driver.', '「根據」：according to，to 唔漏得。', 'bus man'],
          ['The talks~會談|went~進行得|well,~順利|both sides say~雙方都話', 'SVMN', '雙方都話會談好順利。', '3:both sides says,both side say', 'The talks went well, both sides says.', '雙方係兩邊：both sides say。', 'speech people'],
          ['Prices~價錢|could rise~可能升|again,~再次|experts warn~專家警告', 'SVMN', '專家警告價錢可能再升。', '3:experts warns,expert warn', 'Prices could rise again, experts warns.', '專家多過一個：experts warn。', 'graph question'],
          ['The bridge~條橋|will reopen~會重開|in May,~喺五月|the minister said~部長話', 'SVMN', '部長話條橋五月會重開。', '3:the minister told,said by minister', 'The bridge will reopen in May, the minister told.', 'told 後面要有人；淨係「話」用 said。', 'bridge calendar']
        ] },
        { name: '講完再補', s: [
          ['The mayor~市長|said~話|the city was safe,~個市安全|adding that shops would open~仲話舖頭會照開', 'SVNM', '市長話個市安全，仲話舖頭會照開。', '3:added that shops would open,adding shops that would open', 'The mayor said the city was safe, added that shops would open.', '一句一個主要動詞，後面補充用 adding。', 'building shop'],
          ['She~佢|refused to leave,~拒絕離開|calling it her home~話呢度係佢屋企', 'SVM', '佢拒絕離開，話呢度係佢屋企。', '2:called it her home,calling it is her home', 'She refused to leave, calling it is her home.', '「叫佢做」：call it her home，唔使 is。', 'woman home'],
          ['He~佢|denied~否認|the story,~呢件事|saying he was asleep~話自己瞓緊覺', 'SVOM', '佢否認呢件事，話自己瞓緊覺。', '3:said he was asleep,saying him was asleep', 'He denied the story, said he was asleep.', '講完再補一句，用 saying。', 'man zzz'],
          ['The two leaders~兩位領袖|shook hands,~握手|promising to meet again~答應再見面', 'SVM', '兩位領袖握手，答應再見面。', '2:promised to meet again,promising meet again', 'The two leaders shook hands, promising meet again.', '「答應做」：promise to meet，to 唔漏得。', 'people check'],
          ['The group~個組織|has asked~已經請求|for help,~幫手|warning that food is running out~警告食物就嚟冇', 'SVOM', '個組織已經求助，警告食物就嚟冇晒。', '3:warned that food is running out,warning food that is running out', 'The group has asked for help, warned that food is running out.', '再補一句警告：warning that。', 'box bowl']
        ] }
      ]
    },
    {
      name: '邊啲人', shape: 'SDVO', plus: 1, idea: '研究同新聞成日將人分組：those who …（…嗰啲人）、one in ten of …（十個有一個）、the rest（其餘嗰啲）。先睇清楚講緊邊組人，再睇兩組點樣比。',
      ex: 0,
      cmp: [['Them who slept less ate more.', 'Those who slept less ate more.', '「嗰啲人」：those who，唔用 them。'], ['Smokers are twice likely to get ill.', 'Smokers are twice as likely to get ill.', '機會大一倍：twice as likely。']],
      lessons: [
        { name: '嗰啲人', s: [
          ['Those~嗰啲人|who slept less~瞓得少嘅|ate~食|more sugar~多啲糖', 'SDVO', '瞓得少嗰啲人食多啲糖。', '1:which slept less,who sleeping less', 'Those which slept less ate more sugar.', '講人用 who：those who。', 'zzz cup'],
          ['People~啲人|who live alone~獨居嘅|call~打俾|the doctor~醫生|more often~多啲', 'SDVOM', '獨居嘅人多啲打俾醫生。', '1:who lives alone,which live alone', 'People who lives alone call the doctor more often.', 'people 多過一個：live。', 'home phone'],
          ['Only one~得一個|in ten of the men~十個男人入面|had seen~睇過|a doctor~醫生', 'SDVO', '十個男人得一個睇過醫生。', '1:in ten of the man,on ten of the men', 'Only one in ten of the man had seen a doctor.', '十個男人入面：of the men，men 係多過一個。', 'man plus'],
          ['Half~一半人|got~攞到|the drug,~隻藥|and the rest got sugar~其餘嘅食糖', 'SVON', '一半人食藥，其餘食糖。', '3:and rest got sugar,and the other got sugar', 'Half got the drug, and rest got sugar.', '「其餘嗰啲」：the rest，the 唔漏得。', 'flask people'],
          ['Nobody~冇人|in the second group~第二組嘅|caught~染上|the disease~個病', 'SDVO', '第二組冇人染病。', '2:didn\'t catch,was catch', 'Nobody in the second group didn\'t catch the disease.', 'nobody 已經係「冇人」，唔使再加 not。', 'people check']
        ] },
        { name: '機會大啲', s: [
          ['Smokers~食煙嘅人|are~係|twice as likely~機會大一倍|to get ill~病', 'SVCM', '食煙嘅人病嘅機會大一倍。', '2:two times likely,twice likely as', 'Smokers are twice likely as to get ill.', '大一倍：twice as likely to。', 'smoke bed'],
          ['Women~女人|are~係|less likely~機會細啲|than men~比男人|to lose their hair~甩頭髮', 'SVCMM', '女人甩頭髮嘅機會細過男人。', '2:less possible,fewer likely', 'Women are less possible than men to lose their hair.', '講人嘅機會用 likely，唔用 possible。', 'woman man'],
          ['A daily walk~日日行路|can cut~可以減|the risk~個風險|by a third~三分之一', 'SVOM', '日日行路可以減低三分之一風險。', '3:to third,by third', 'A daily walk can cut the risk by third.', '三分之一：a third。', 'shoe heart'],
          ['The difference~分別|was~係|too small~太細|to matter~算唔上重要', 'SVCM', '個分別細到算唔上重要。', '2:very small,so small', 'The difference was very small to matter.', '太…所以唔…：too … to。', 'scale question'],
          ['The link~關聯|is~係|strongest~最強|among older people~喺年長人士當中', 'SVCM', '呢個關聯喺年長人士當中最強。', '3:between older people,among older person', 'The link is strongest among older person.', '一班人當中：among ＋多過一個。', 'graph people']
        ] },
        { name: '點都一樣', s: [
          ['The drug~隻藥|works~有效|whether or not you are young~無論你後唔後生', 'SVM', '無論後唔後生，隻藥都有效。', '2:whether or not are you young,if or not you are young', 'The drug works whether or not are you young.', 'whether 後面用平時次序：you are。', 'flask check'],
          ['It~佢|is~係|safe~安全|regardless of age~無論幾多歲', 'SVCM', '無論幾多歲都安全。', '3:regardless age,regardless to age', 'It is safe regardless age.', '「無論」：regardless of，of 唔漏得。', 'plus people'],
          ['No matter how much he ate,~無論佢食幾多|he~佢|stayed~保持|thin~瘦', 'MSVC', '無論佢食幾多都咁瘦。', '0:No matter how much did he eat;,No matter he ate how much;', 'No matter how much did he eat, he stayed thin.', 'no matter how 後面用平時次序。', 'bowl man'],
          ['The result~結果|was~係|the same~一樣|in all five countries~喺五個國家', 'SVCA', '五個國家結果都一樣。', '2:same,a same', 'The result was same in all five countries.', '「一樣」：the same，the 唔漏得。', 'globe check'],
          ['There~（有）|was~有|no real difference~冇真正分別|between the two groups~兩組之間', 'SVOM', '兩組之間冇真正分別。', '3:among the two groups,between two the groups', 'There was no real difference among the two groups.', '兩組之間：between。', 'people scale']
        ] }
      ]
    },
    {
      name: '帶住背景', shape: 'MSVO', plus: 1, idea: 'With prices rising, …（物價升緊，…）：with 拖住成件事做背景，後面唔使 is、are。when asked、if needed 就係慳咗主角：俾人問到嗰陣、有需要嘅話。',
      ex: 0,
      cmp: [['With prices are rising, we eat out less.', 'With prices rising, we eat out less.', 'with 後面唔使 are。'], ['When was asked, he said nothing.', 'When asked, he said nothing.', '慳咗 he was，淨低 asked。']],
      lessons: [
        { name: '物價升緊', s: [
          ['With prices rising,~物價升緊|many families~好多家庭|eat out~出街食|less~少咗', 'MSVM', '物價升緊，好多家庭少咗出街食。', '0:With prices are rising;,With prices rise;', 'With prices are rising, many families eat out less.', 'with 後面唔使 are：prices rising。', 'graph plate'],
          ['With two children at school,~有兩個仔女讀緊書|she~佢|needs~需要|a better job~好啲嘅工', 'MSVO', '有兩個仔女讀緊書，佢需要份好啲嘅工。', '2:need,is need', 'With two children at school, she need a better job.', '主角係 she：needs。', 'woman kid'],
          ['She~佢|fell asleep~瞓著咗|with the light on~開住燈', 'SVM', '佢開住燈就瞓著咗。', '2:with the light is on,with light on the', 'She fell asleep with the light is on.', 'with 後面唔使 is：the light on。', 'light zzz'],
          ['With the shop closed,~舖頭閂咗|he~佢|had~有|no income~冇收入', 'MSVO', '舖頭閂咗，佢冇晒收入。', '0:With the shop was closed;,With closed the shop;', 'With the shop was closed, he had no income.', 'with 後面唔使 was：the shop closed。', 'shop cross'],
          ['The company~間公司|grew~增長|fast,~好快|with sales doubling every year~銷量每年大一倍', 'SVMM', '間公司增長好快，銷量每年大一倍。', '3:with sales double every year,with sales are doubling every year', 'The company grew fast, with sales are doubling every year.', 'with ＋ sales ＋ doubling，唔使 are。', 'graph building']
        ] },
        { name: '慳咗主角', s: [
          ['When asked about the money,~俾人問到啲錢|he~佢|said~講|nothing~冇嘢', 'MSVO', '俾人問到啲錢，佢冇出聲。', '0:When was asked about the money;,When asking about the money;', 'When was asked about the money, he said nothing.', '慳咗 he was，淨低 asked。', 'money question'],
          ['If needed,~有需要嘅話|we~我哋|can borrow~可以借|more~多啲', 'MSVO', '有需要嘅話，我哋可以借多啲。', '0:If is needed;,If need;', 'If is needed, we can borrow more.', 'If needed ＝ If it is needed，慳咗 it is。', 'money plus'],
          ['Once opened,~一開咗|the milk~啲奶|lasts~擺得|three days~三日', 'MSVM', '啲奶開咗之後可以擺三日。', '0:Once opening;,Once open it;', 'Once opening, the milk lasts three days.', '奶係俾人開：opened。', 'fridge calendar'],
          ['While waiting for the bus,~等巴士嗰陣|she~佢|checked~查咗|her account~佢戶口', 'MSVO', '等巴士嗰陣，佢查咗戶口。', '0:While wait for the bus;,While waited for the bus;', 'While wait for the bus, she checked her account.', 'while 後面加 ing。', 'bus phone'],
          ['Compared with last year,~同上年比|rents~租金|are~係|5% higher~高 5%', 'MSVC', '同上年比，租金高咗 5%。', '0:Compare with last year;,Comparing than last year;', 'Compare with last year, rents are 5% higher.', '固定講法：compared with。', 'home graph']
        ] },
        { name: '冇咗、多得', s: [
          ['Without her savings,~冇咗佢啲積蓄|they~佢哋|could not have paid~俾唔起|the rent~租金', 'MSVO', '如果冇佢啲積蓄，佢哋就俾唔起租。', '2:could not had paid,can not have pay', 'Without her savings, they could not had paid the rent.', 'could not have ＋ paid。', 'money home'],
          ['Thanks to a small loan,~多得一筆細貸款|he~佢|opened~開咗|a noodle shop~一間麵舖', 'MSVO', '多得一筆細貸款，佢開咗間麵舖。', '0:Thank to a small loan;,Thanks for a small loan;', 'Thank to a small loan, he opened a noodle shop.', '「多得」：thanks to，有 s。', 'bowl shop'],
          ['Given the cost,~睇返個成本|it~（件事）|is~係|not worth it~唔抵', 'MSVC', '睇返個成本，件事唔抵做。', '0:Giving the cost;,Give the cost;', 'Giving the cost, it is not worth it.', '「考慮到」：given。', 'scale money'],
          ['As prices fall,~價錢跌緊|shoppers~買嘢嘅人|wait~等|even longer~仲耐', 'MSVM', '價錢愈跌，買嘢嘅人等得愈耐。', '3:even long,more longer', 'As prices fall, shoppers wait more longer.', 'longer 已經係「耐啲」，唔使 more。', 'bag clock'],
          ['Despite working two jobs,~雖然打兩份工|she~佢|has~有|little left~剩返好少', 'MSVO', '佢雖然打兩份工，但剩返好少。', '0:Despite of working two jobs;,Despite she works two jobs;', 'Despite of working two jobs, she has little left.', 'despite 後面唔使 of。', 'woman money']
        ] }
      ]
    },
    {
      name: '唔係呢樣係嗰樣', shape: 'SVMM', plus: 1, idea: '心理同意見文章鍾意先推開一個睇法，再講真正嗰個：not because … but because …（唔係因為…，係因為…）、not so much … as …（與其話…，不如話…）。重點喺後面嗰半。',
      ex: 0,
      cmp: [['He is not so much lazy than tired.', 'He is not so much lazy as tired.', 'not so much 嘅孖公仔係 as。'], ['The goal is not win but to learn.', 'The goal is not to win but to learn.', '兩邊要一樣：not to … but to …。']],
      lessons: [
        { name: '唔係，係', s: [
          ['He~佢|shouts~大聲嗌|not because he is angry~唔係因為嬲|but because he is afraid~係因為驚', 'SVMM', '佢大聲嗌唔係因為嬲，係因為驚。', '3:but because of he is afraid,but he is afraid because', 'He shouts not because he is angry but because of he is afraid.', '後面係成句，用 because，唔用 because of。', 'man speech'],
          ['It~（件事）|is~係|not what you say~唔係你講乜|but how you say it~係你點樣講', 'SVNN', '重點唔係你講乜，係你點樣講。', '3:but how do you say it,but how say you it', 'It is not what you say but how do you say it.', '塞入去嘅問句，用返平時次序。', 'speech heart'],
          ['I~我|left~離開|not to hurt you~唔係想傷害你|but to find myself~係想搵返自己', 'SVMM', '我走唔係想傷害你，係想搵返自己。', '3:but finding myself,but for find myself', 'I left not to hurt you but for find myself.', '兩邊要一樣：not to … but to …。', 'door heart'],
          ['The goal~目標|is~係|not to win~唔係贏|but to keep going~係堅持落去', 'SVNN', '目標唔係贏，係堅持落去。', '2:not win,to not winning', 'The goal is not win but to keep going.', '兩邊要一樣：not to win but to keep。', 'flag shoe'],
          ['She~佢|needs~需要|not advice~唔係意見|but someone to listen~係有人聽佢講', 'SVOO', '佢需要嘅唔係意見，係有人聽佢講。', '3:but someone listen,but to someone listen', 'She needs not advice but someone listen.', '「聽佢講嘅人」：someone to listen。', 'ear heart']
        ] },
        { name: '與其話', s: [
          ['He~佢|is~係|not so much lazy~與其話懶|as tired~不如話攰', 'SVCC', '與其話佢懶，不如話佢攰。', '3:than tired,but tired', 'He is not so much lazy than tired.', 'not so much 嘅孖公仔係 as。', 'man zzz'],
          ['Happiness~快樂|is~係|less about money~唔係咁關錢事|than about time~反而關時間事', 'SVCC', '快樂同錢關係細，同時間關係大啲。', '3:as about time,then about time', 'Happiness is less about money as about time.', 'less … than 係一對。', 'money clock'],
          ['It~佢|was~係|more a habit~多數係習慣|than a choice~多過係選擇', 'SVCC', '呢樣嘢係習慣多過係選擇。', '3:as a choice,that a choice', 'It was more a habit that a choice.', 'more … than 係一對。', 'question check'],
          ['I~我|would rather ask~寧願問|than guess~都唔估', 'SVM', '我寧願問，都唔估。', '2:than guessing,than to guess', 'I would rather ask than to guess.', 'would rather 兩邊都用原形：ask、guess。', 'question light'],
          ['Rather than shout,~與其大聲嗌|try~試吓|speaking slowly~慢慢講', 'MVO', '與其大聲嗌，不如試吓慢慢講。', '1:trying,to try', 'Rather than shout, trying speaking slowly.', '叫人做嘢，動詞用原形：try。', 'speech clock']
        ] },
        { name: '差好遠', s: [
          ['The exam~個考試|was~係|anything but easy~一啲都唔易', 'SVC', '個考試一啲都唔易。', '2:anything but easily,anything than easy', 'The exam was anything but easily.', 'anything but ＝一啲都唔，後面用 easy。', 'pen sad'],
          ['Her life~佢嘅人生|is~係|far from perfect~離完美好遠', 'SVC', '佢嘅人生離完美好遠。', '2:far than perfect,far of perfect', 'Her life is far of perfect.', '離…好遠：far from。', 'woman question'],
          ['He~佢|eats~食|nothing but noodles~淨係麵', 'SVO', '佢淨係食麵。', '2:nothing than noodles,anything but noodle', 'He eats nothing than noodles.', 'nothing but ＝淨係。', 'bowl man'],
          ['The last thing she wanted~佢最唔想要嘅嘢|was~係|a party~一個派對', 'SVC', '佢最唔想要嘅就係派對。', '0:The last thing wanted she,The last thing she want', 'The last thing wanted she was a party.', 'the last thing she wanted ＝佢最唔想要嘅。', 'woman cross'],
          ['To be alone~一個人|is~係|one thing;~一件事；|to be lonely~孤獨|is another~係另一件事', 'SVCSV', '一個人係一回事，孤獨係另一回事。', '4:is other,is the another', 'To be alone is one thing; to be lonely is other.', '「另一件」：another。', 'man moon']
        ] }
      ]
    },
    {
      name: '標點會講嘢', shape: 'SVOC', plus: 1, idea: '冒號「:」＝即係，後面解釋返前面。破折號「—」＝插一句補充，或者轉個彎。分號「;」＝兩句好親，當佢係 and 或者 but。識睇標點，長句即刻短咗。',
      ex: 0,
      cmp: [['It is not a party; is a goodbye.', 'It is not a party; it is a goodbye.', '分號兩邊都要成句，唔可以冇主角。'], ['The soup — a family recipe — take two days.', 'The soup — a family recipe — takes two days.', '遮住破折號中間：The soup takes。']],
      lessons: [
        { name: '冒號', s: [
          ['She~佢|had~有|one secret:~一個秘訣：|time~時間', 'SVOC', '佢有一個秘訣：時間。', '2:one secrets:,a secrets:', 'She had one secrets: time.', '一個秘訣：one secret，唔加 s。', 'woman clock'],
          ['One thing was clear:~有一樣嘢好清楚：|nobody~冇人|wanted to go~想返去|home~屋企', 'MSVA', '有一樣嘢好清楚：冇人想返屋企。', '2:wanted go,want going', 'One thing was clear: nobody wanted go home.', '「想做」：want to go，to 唔漏得。', 'people home'],
          ['The rule~規矩|is~係|simple:~好簡單：|eat~食|what you are given~人哋俾你嘅嘢', 'SVCVO', '規矩好簡單：人哋俾乜就食乜。', '4:what are you given,what you are give', 'The rule is simple: eat what are you given.', '塞入去嘅句用平時次序：you are given。', 'bowl check'],
          ['The dish~味餸|has~有|three parts:~三部分：|rice, fish and time~飯、魚同時間', 'SVOC', '呢味餸有三部分：飯、魚同時間。', '2:three part:,the three of parts:', 'The dish has three part: rice, fish and time.', '三部分：three parts，要加 s。', 'bowl fish'],
          ['He~佢|gave~俾|me~我|a choice:~一個選擇：|stay or go~留低定走', 'SVIOC', '佢俾我揀：留低定走。', '4:staying or go,to stay or going', 'He gave me a choice: staying or go.', '兩樣要一樣款：stay or go。', 'door question']
        ] },
        { name: '破折號', s: [
          ['The soup~個湯|— a family recipe —~屋企秘方|takes~要|two days~兩日', 'SDVO', '呢個湯係屋企秘方，要煲兩日。', '2:take,taking', 'The soup — a family recipe — take two days.', '遮住中間：the soup takes。', 'bowl clock'],
          ['My grandmother~我婆婆|— now ninety —~而家九十歲|still dances~仲跳舞|every week~每個星期', 'SDVM', '我婆婆九十歲，仲係每個星期都跳舞。', '2:still dance,dance still', 'My grandmother — now ninety — still dance every week.', '遮住中間：my grandmother still dances。', 'woman shoe'],
          ['Everyone~個個|— even the mayor —~連市長都係|was~（係）|covered in paint~周身油漆', 'SDVC', '個個都周身油漆，連市長都係。', '2:were,are', 'Everyone — even the mayor — were covered in paint.', 'everyone 當一個人：was。', 'people paint'],
          ['They~佢哋|lost~輸咗|the game~場波|— but not their smiles~但冇輸咗笑容', 'SVOM', '佢哋輸咗場波，但笑容仲喺度。', '3:— but not them smiles,— but no their smiles', 'They lost the game — but not them smiles.', '「佢哋嘅」：their。', 'ball smile'],
          ['He~佢|opened~打開|the box~個盒|— and it was empty~點知係空嘅', 'SVON', '佢打開個盒，點知係空嘅。', '3:— and was it empty,— and it empty', 'He opened the box — and it empty.', '破折號後面都要成句：it was empty。', 'box cross']
        ] },
        { name: '分號', s: [
          ['Some people~有啲人|love~鍾意|the smell;~陣味；|others~有啲人|run away~走開', 'SVOSV', '有人鍾意陣味，有人即刻走開。', '3:other,the other', 'Some people love the smell; other run away.', '「另外啲人」：others。', 'people cross'],
          ['The music~啲音樂|stopped;~停咗；|the dancing~跳舞|did not~冇停', 'SVSV', '音樂停咗，跳舞就冇停。', '3:was not,not', 'The music stopped; the dancing was not.', '慳咗 stop：did not (stop)。', 'sound shoe'],
          ['In the north,~喺北面|they~佢哋|eat~食|bread;~麵包；|in the south, rice~喺南面，食飯', 'ASVOA', '北面食麵包，南面食飯。', '2:eats,eating', 'In the north, they eats bread; in the south, rice.', '主角係 they：eat。', 'map plate'],
          ['It~佢|is~係|not a party;~唔係派對；|it is a goodbye~係一場道別', 'SVCN', '呢個唔係派對，係道別。', '3:is a goodbye,it a goodbye', 'It is not a party; is a goodbye.', '英文唔可以冇主角：it is。', 'people heart'],
          ['The old~老一輩|remember;~記得；|the young~後生一輩|listen~聽住', 'SVSV', '老一輩記得，後生一輩聽住。', '0:The olds,The old people is', 'The olds remember; the young listen.', 'the old ＝老人家，唔加 s。', 'people ear']
        ] }
      ]
    },
    {
      name: '問你唔係想你答', shape: 'VSVO', plus: 1, idea: '社論鍾意用問題嚟講意見：Who would not want …?（有邊個唔想？＝個個都想）。又會叫你諗吓：Imagine …、Suppose …。最後用 There is no doubt、It is high time 落結論。',
      ex: 0,
      cmp: [['Why should we to pay?', 'Why should we pay?', '「點解要我哋俾？」＝我哋唔應該俾。should 後面唔使 to。'], ['Let us don\'t forget him.', 'Let us not forget him.', '「唔好」：let us not。']],
      lessons: [
        { name: '反問', s: [
          ['Why~點解|should~應該|we~我哋|pay~俾錢|for their mistake~為佢哋嘅錯', 'MVSVM', '點解要我哋為佢哋嘅錯俾錢？', '3:to pay,paying', 'Why should we to pay for their mistake?', 'should 後面用原形：pay。', 'money question'],
          ['Who~有邊個|would not want~會唔想要|a shorter week~短啲嘅一星期', 'SVO', '有邊個唔想一星期返少幾日工？', '1:not would want,would not wants', 'Who not would want a shorter week?', '次序唔變：would not want。', 'calendar smile'],
          ['Is~係咪|it~（件事）|any wonder~出奇|that people are angry~啲人會嬲', 'VSCN', '啲人嬲，有乜出奇？', '3:that are people angry,what people are angry', 'Is it any wonder that are people angry?', 'that 後面用平時次序：people are。', 'people sad'],
          ['How many more accidents~仲要幾多宗意外|do~（要）|we~我哋|need~需要', 'OVSV', '仲要有幾多宗意外先夠？', '1:are,does', 'How many more accidents are we need?', '問嘢借 do：do we need。', 'car question'],
          ['What~有乜|is~係|the point of a park~公園嘅意義|if nobody can use it~如果冇人用得', 'CVSM', '冇人用得嘅公園有乜意義？', '3:if nobody can\'t use it,if nobody can uses it', 'What is the point of a park if nobody can\'t use it?', 'nobody 已經係「冇人」，唔使再加 not。', 'tree cross']
        ] },
        { name: '叫你諗吓', s: [
          ['Imagine~想像吓|a city~一個城市|without a single car~一架車都冇', 'VOD', '想像吓一個一架車都冇嘅城市。', '2:with no a single car,without any single cars', 'Imagine a city with no a single car.', '一架都冇：without a single car。', 'car cross'],
          ['Suppose~假設|the doctor~個醫生|is~係|wrong~錯', 'VSVC', '假設個醫生錯咗。', '2:being,be', 'Suppose the doctor being wrong.', 'suppose 後面塞成句：the doctor is。', 'plus question'],
          ['Take~攞|my neighbour Mrs Ho~我鄰居何太|as an example~做例子', 'VOM', '攞我鄰居何太做例子。', '2:as example,for an example of', 'Take my neighbour Mrs Ho as example.', '「一個例子」：an example，an 唔漏得。', 'woman home'],
          ['Let us not forget~唔好唔記得|who~邊個|built~起|this city~呢個城市', 'VSVO', '唔好唔記得係邊個起呢個城市。', '0:Let us don\'t forget,Let not us forget', 'Let us don\'t forget who built this city.', '「唔好」：let us not。', 'building people'],
          ['Ask~問吓|yourself~自己|what you would do~你會點做', 'VON', '問吓自己會點做。', '2:what would you do,what you would did', 'Ask yourself what would you do.', '塞入去嘅問句，用返平時次序。', 'question heart']
        ] },
        { name: '落結論', s: [
          ['There~（有）|is~有|no doubt~冇懷疑|that the law must change~法例一定要改', 'SVON', '毫無疑問，法例一定要改。', '3:that the law must changes,that must the law change', 'There is no doubt that the law must changes.', 'must 後面用原形：change。', 'book check'],
          ['It~（件事）|is~係|high time~早就應該|we fixed this road~整返條路', 'SVCN', '早就應該整返條路啦。', '3:we are fixed this road,we fixing this road', 'It is high time we are fixed this road.', 'high time 後面動詞退一步：we fixed。', 'car clock'],
          ['The question~問題|is~係|not whether~唔係會唔會|but when~係幾時', 'SVNN', '問題唔係會唔會，係幾時。', '3:but then,and when is', 'The question is not whether but then.', '「幾時」：when。', 'question clock'],
          ['Nothing~冇嘢|will change~會改變|until we do~直到我哋改變', 'SVM', '我哋唔改變，乜都唔會變。', '2:until we will,until do we', 'Nothing will change until we will.', 'until 後面唔用 will。', 'people arrow'],
          ['The choice~點揀|is~係|ours~我哋嘅事', 'SVC', '點揀，由我哋決定。', '2:our,us', 'The choice is our.', '後面冇嘢跟住：ours。', 'people question']
        ] }
      ]
    },
    {
      name: '客氣求人', shape: 'VSVV', plus: 1, idea: '打電話求人，唔會直接叫人做。前面加一嚿軟墊：Would you mind …、Do you think you could …、I was wondering if …。聽到軟墊唔使緊張，後面先係佢想你做嘅事。',
      ex: 0,
      cmp: [['Would you mind to wait?', 'Would you mind waiting?', 'mind 後面個動作加 ing。'], ['I am wondering you can help me.', 'I was wondering if you could help me.', '最客氣：was wondering ＋ if ＋ could。']],
      lessons: [
        { name: '介唔介意', s: [
          ['Would~（請問）|you~你|mind~介唔介意|holding~唔收線等一等', 'VSVV', '麻煩你唔好收線，等一等。', '3:to hold,hold', 'Would you mind to hold?', 'mind 後面加 ing：holding。', 'phone clock'],
          ['Would~（請問）|you~你|mind~介唔介意|repeating~再講一次|that~嗰樣', 'VSVVO', '可唔可以再講一次？', '3:repeat,to repeat', 'Would you mind repeat that?', 'mind 後面加 ing：repeating。', 'phone question'],
          ['Would~（請問）|you~你|mind~介唔介意|if I called back later~我遲啲再打嚟', 'VSVN', '我遲啲再打嚟，介唔介意？', '3:if I calling back later,that I call back later', 'Would you mind that I call back later?', '講自己想做：mind if I …。', 'phone calendar'],
          ['Do~（請問）|you~你|mind~介唔介意|speaking~講嘢|a little louder~大聲少少', 'VSVVM', '麻煩你講大聲少少。', '4:a little loud,more louder', 'Do you mind speaking more louder?', '「大聲啲」：louder，唔使再加 more。', 'speech ball'],
          ['Not at all,~完全唔介意|please~請|go ahead~講啦', 'MMV', '唔介意，請講。', '2:go away,go to ahead', 'Not at all, please go away.', '「請講、請做」：go ahead。go away 係叫人走。', 'smile speech']
        ] },
        { name: '你可唔可以', s: [
          ['Do~（請問）|you~你|think~覺得|you could call him~你可唔可以打俾佢', 'VSVN', '你可唔可以幫我打俾佢？', '3:could you call him,you could to call him', 'Do you think could you call him?', '入面唔使倒轉：you could。', 'phone man'],
          ['Could~可唔可以|you~你|possibly~如果方便|send~寄|me~我|a copy~一份副本', 'VSMVIO', '方便嘅話，可唔可以寄一份副本俾我？', '2:possible,impossible', 'Could you possible send me a copy?', '夾喺中間要有 ly：possibly。', 'mail book'],
          ['Any chance~有冇可能|you could~你可以|move~改|my appointment~我個預約', 'MSVO', '有冇可能幫我改個預約？', '1:could you,you can to', 'Any chance could you move my appointment?', '講嘢慳咗 Is there，後面唔使倒轉：you could。', 'calendar arrow'],
          ['Can~可唔可以|I~我|get~請|you~你|to spell your name~串一次個名', 'VSVOC', '麻煩你串一次你個名。', '4:spell your name,spelling your name', 'Can I get you spell your name?', 'get 人做嘢，中間要 to：to spell。', 'pen speech'],
          ['Is~係|it~（件事）|all right~冇問題|if I leave a message~如果我留低口訊', 'VSCN', '我留低口訊得唔得？', '3:that I leaving a message,if I leaving a message', 'Is it all right if I leaving a message?', 'if 後面照平時講：I leave。', 'phone speech']
        ] },
        { name: '想請問吓', s: [
          ['I~我|was wondering~想問|if you could help me~你可唔可以幫我', 'SVN', '唔好意思，想問吓你可唔可以幫我。', '2:could you help me,if could you help me', 'I was wondering could you help me.', '要有 if，入面唔使倒轉：if you could。', 'people question'],
          ['I~我|am calling~打嚟|to ask~想問|about the job~份工', 'SVVM', '我打嚟係想問份工嘅事。', '2:for ask,asking', 'I am calling for ask about the job.', '講目的：to ask。', 'phone question'],
          ['I~我|just~淨係|wanted to check~想確認|if you are open today~你哋今日開唔開門', 'SMVN', '我淨係想確認吓你哋今日開唔開門。', '3:are you open today,if are you open today', 'I just wanted to check are you open today.', '用 if 帶住，入面唔使倒轉。', 'door question'],
          ['I~我|would appreciate~會好感激|it~（件事）|if you could hurry~如果你可以快啲', 'SVON', '你可以快啲就好喇。', '2:them,you', 'I would appreciate if you could hurry.', 'appreciate 後面唔好漏咗 it。', 'clock smile'],
          ['It~（件事）|would be~會係|great~好好|if someone could call me back~如果有人覆我電話', 'SVCN', '有人覆我電話就好喇。', '3:if someone calling me back,when someone called me backs', 'It would be great if someone calling me back.', 'if 後面要有完整動詞：could call。', 'phone star']
        ] }
      ]
    },
    {
      name: '叫大家做', shape: 'SVV', plus: 1, idea: '廣播唔會話 you must，會話 Passengers are asked to …（請各位乘客…）。聽到 are asked to、are reminded to，後面嗰個動作就係你要做嘅事。',
      ex: 0,
      cmp: [['Passengers are asking to wait.', 'Passengers are asked to wait.', '係人哋叫乘客做，用 asked。'], ['Please to stand clear.', 'Please stand clear.', 'please 後面直接講動作，唔使 to。']],
      lessons: [
        { name: '各位請', s: [
          ['Passengers~乘客|are asked~請|to keep~睇住|their bags~行李|with them~喺身邊', 'SVVOM', '請各位乘客睇住自己嘅行李。', '1:are asking,ask', 'Passengers are asking to keep their bags with them.', '係人哋請乘客：are asked。', 'bag people'],
          ['Visitors~參觀人士|are reminded~提提大家|not to touch~唔好掂|the paintings~啲畫', 'SVVO', '提提各位參觀人士，唔好掂啲畫。', '2:to not touching,not touch', 'Visitors are reminded not touch the paintings.', '叫人唔好做：not to touch。', 'paint cross'],
          ['Customers~顧客|are advised~建議|that~（引出成句）|the store closes in ten minutes~仲有十分鐘就閂門', 'SVNN', '各位顧客請注意，仲有十分鐘就閂門。', '1:are advising,advise', 'Customers are advising that the store closes in ten minutes.', '係人哋通知顧客：are advised。', 'shop clock'],
          ['All staff~全體員工|are requested~請|to leave~離開|by the back door~由後門', 'SVVM', '請全體員工由後門離開。', '2:leaving,leave', 'All staff are requested leave by the back door.', 'requested 後面要 to：to leave。', 'people door'],
          ['Drivers~司機|are warned~警告|to expect~預咗|long delays~好耐嘅延誤', 'SVVO', '各位司機要預咗會大塞車。', '1:warn,are warning', 'Drivers are warning to expect long delays.', '司機係被人警告：are warned。', 'car clock']
        ] },
        { name: '請注意', s: [
          ['Please~請|stand clear of~企開啲|the doors~車門', 'MVO', '請勿靠近車門。', '1:stand clean of,standing clear of', 'Please stand clean of the doors.', 'clear 係「離開啲」，clean 係「乾淨」。', 'train door'],
          ['Please~請|have~準備好|your passport~你本護照|ready~準備好', 'MVOC', '請準備好護照。', '3:already,readily', 'Please have your passport already.', '「準備好」：ready。already 係「已經」。', 'book check'],
          ['Would~請|Mr Lee~李先生|please~請|come~嚟|to the front desk~去前台', 'VSMVA', '請李先生嚟前台。', '3:comes,coming', 'Would Mr Lee please comes to the front desk?', 'would 後面用原形：come。', 'man table'],
          ['Do not~唔好|leave~留低|children~細路|alone~單獨', 'VVOC', '唔好將細路單獨留低。', '3:lonely,only', 'Do not leave children lonely.', '「冇人陪」：alone。lonely 係覺得寂寞。', 'kid cross'],
          ['Please~請|allow~留多|an extra hour~一個鐘|for security~過安檢', 'MVOM', '請預多一個鐘過安檢。', '1:allowing,to allow', 'Please to allow an extra hour for security.', 'please 後面直接講動作：allow。', 'plane clock']
        ] },
        { name: '而家情況', s: [
          ['The 9:15 train~9:15 嗰班車|has been cancelled~取消咗', 'SV', '9:15 嗰班火車取消咗。', '1:has been cancelling,has cancelled', 'The 9:15 train has cancelled.', '車係俾人取消：has been cancelled。', 'train cross'],
          ['Flight 208~208 號班機|is now boarding~而家上緊機|at gate 14~喺 14 號閘口', 'SVA', '208 號班機而家喺 14 號閘口上機。', '1:now board,is now boarded', 'Flight 208 now board at gate 14.', '而家做緊：is now boarding。', 'plane ticket'],
          ['We~我哋|apologise~抱歉|for~為咗|any inconvenience~任何不便', 'SVMM', '不便之處，敬請原諒。', '2:to,about', 'We apologise to any inconvenience.', '為件事道歉用 for，向個人道歉先用 to。', 'speech heart'],
          ['The lift~升降機|is~係|out of order~壞咗|until further notice~直到另行通知', 'SVCM', '升降機壞咗，直至另行通知。', '2:out of door,out of the order', 'The lift is out of the order until further notice.', '「壞咗」係一嚿：out of order，冇 the。', 'building cross'],
          ['Due to heavy rain,~因為大雨|the match~場波|will start~會開始|an hour late~遲一個鐘', 'MSVM', '因為大雨，場波會遲一個鐘開始。', '0:Because heavy rain;,Due heavy rain;', 'Because heavy rain, the match will start an hour late.', '後面淨係一嚿名詞：due to 或者 because of。', 'rain ball']
        ] }
      ]
    },
    {
      name: '講嘢慳字', shape: 'VO', plus: 1, idea: '閒聊好懶：聽得明就唔講。You want a coffee? 慳到得返 Want a coffee?。句尾仲鍾意加一條尾：isn\'t it? 等你和應。聽到半句唔使驚，自己補返個頭。',
      ex: 0,
      cmp: [["It is hot today, doesn't it?", "It is hot today, isn't it?", '前面係 is，條尾就用 isn\'t。'], ['What nice day!', 'What a nice day!', '「幾咁好嘅一日」：What a …。']],
      lessons: [
        { name: '慳咗個頭', s: [
          ['Want~想唔想要|a coffee~杯咖啡', 'VO', '飲唔飲咖啡？', '0:Wants,Wanting', 'Wants a coffee?', '慳咗 Do you，動詞用原形：want。', 'cup question'],
          ['Been~去過、嚟過|here~呢度|long~好耐', 'VAM', '嚟咗好耐未？', '0:Being,Be', 'Being here long?', '慳咗 Have you：Been。', 'clock question'],
          ['Need~使唔使|a hand~幫手|with that~嗰樣嘢', 'VOM', '嗰樣嘢使唔使幫手？', '1:hand,a hands', 'Need hand with that?', '「幫手」：a hand，唔好漏咗 a。', 'box question'],
          ['Sounds~聽落|good~幾好', 'VC', '好呀！', '1:well,goodly', 'Sounds well!', '聽落點樣，後面用形容詞：good。', 'smile check'],
          ['Never~從未|been~去過|there~嗰度|myself~我自己', 'MVAM', '我自己就從未去過。', '1:was,be', 'Never was there myself.', '慳咗 I have，後面用 been。', 'map cross']
        ] },
        { name: '等你和應', s: [
          ["It~（天氣）|is~係|hot today,~今日好熱|isn't it~係咪", 'SVCM', '今日好熱呀，可？', "3:doesn't it,is not", "It is hot today, doesn't it?", '前面係 is，條尾用 isn\'t it。', 'sun drop'],
          ['You~你|live~住|upstairs,~樓上|don\'t you~係咪', 'SVAM', '你住樓上㗎可？', "3:aren't you,do not you", "You live upstairs, aren't you?", '前面係普通動詞 live，條尾用 don\'t you。', 'building question'],
          ["You~你|haven't seen~冇見過|my dog,~我隻狗|have you~係咪", 'SVOM', '你冇見過我隻狗，係咪？', "3:haven't you,did you", "You haven't seen my dog, haven't you?", '前面講「冇」，條尾就用「有」：have you。', 'dog question'],
          ['That~嗰套|was~係|a great film,~套好戲|wasn\'t it~係咪', 'SVCM', '套戲好好睇，可？', "3:isn't it,didn't it", "That was a great film, isn't it?", '前面係 was，條尾用 wasn\'t it。', 'film star'],
          ["Let's~不如|sit~坐|outside,~出面|shall we~好唔好", 'SVAM', '不如坐出面，好唔好？', "3:will you,don't we", "Let's sit outside, don't we?", "let's 條尾一定係 shall we。", 'chair sun']
        ] },
        { name: '真係好…', s: [
          ['What~幾咁|a lovely garden~靚嘅花園', 'MO', '個花園真係靚！', '1:lovely garden,a garden lovely', 'What lovely garden!', '一個花園：What a lovely garden。', 'leaf sun'],
          ['How~幾咁|kind of you~你好人', 'MC', '你真係好人！', '0:What,So how', 'What kind of you!', '後面係形容詞 kind，用 How。', 'heart gift'],
          ['You~你|must be~一定係|tired~好攰', 'SVC', '你一定好攰喇。', '1:must,must are', 'You must tired.', '「攰」唔係動詞，要有 be。', 'man zzz'],
          ["I~我|haven't seen~冇見|you~你|in ages~好耐", 'SVOM', '好耐冇見你喇！', '3:in age,since ages', "I haven't seen you since ages.", '「好耐」：in ages 或者 for ages。', 'people clock'],
          ['It~（見面）|was~係|so nice~好開心|talking to you~同你傾偈', 'SVCN', '同你傾偈好開心。', '3:talk to you,to talking to you', 'It was so nice talk to you.', '動作做主題要變身：talking。', 'people heart']
        ] }
      ]
    },
    {
      name: '提議', shape: 'VSVO', plus: 1, idea: '開會冇人直接話「我要」。會話 Why don\'t we …、How about …、We might as well …。聽到 Why don\'t we 唔係問點解，係「不如」。',
      ex: 0,
      cmp: [["Why we don't start?", "Why don't we start?", '「不如」：Why don\'t we ＋ 動詞。'], ['How about meet on Friday?', 'How about meeting on Friday?', 'How about 後面個動作加 ing。']],
      lessons: [
        { name: '不如', s: [
          ["Why don't~不如|we~我哋|take~休息|a short break~一陣", 'VSVO', '不如休息一陣。', '2:taking,to take', "Why don't we taking a short break?", 'why don\'t we 後面用原形：take。', 'cup clock'],
          ['How about~不如|meeting~見面|on Thursday~星期四', 'MVM', '不如星期四見？', '1:meet,to meet', 'How about meet on Thursday?', 'How about 後面加 ing：meeting。', 'calendar people'],
          ["Let's~我哋不如|leave~留低|that~嗰樣|for next week~留返下星期", 'SVOM', '嗰樣留返下星期先講。', '1:leaving,to leave', "Let's to leave that for next week.", "let's 後面直接講動作：leave。", 'list arrow'],
          ['What if~如果|we~我哋|asked~問|the customers~啲客', 'MSVO', '不如問吓啲客？', '2:asking,to ask', 'What if we asking the customers?', 'What if 後面要有真動詞：we asked。', 'people question'],
          ['Shall~好唔好|we~我哋|move on~講下一樣', 'VSV', '不如講下一樣？', '2:moving on,to move on', 'Shall we moving on?', 'shall 後面用原形：move on。', 'arrow list']
        ] },
        { name: '反正都係', s: [
          ['We~我哋|might as well~不如索性|start~開始|now~而家', 'SVVM', '索性而家開始啦。', '2:to start,starting', 'We might as well to start now.', 'might as well 後面用原形：start。', 'clock check'],
          ['You~你|had better~最好|save~儲存|the file~個檔案', 'SVVO', '你最好儲存咗個檔案先。', '2:to save,saved', 'You had better to save the file.', 'had better 後面用原形：save。', 'printer check'],
          ['It~（件事）|might be~可能係|worth~值得|asking her~問吓佢', 'SVCN', '問吓佢可能都值得。', '3:to ask her,ask her', 'It might be worth to ask her.', 'worth 後面加 ing：asking。', 'woman question'],
          ['There~（有）|is~有|no harm~冇蝕底|in trying~試吓', 'SVOM', '試吓都冇蝕底。', '3:to trying,in try', 'There is no harm to trying.', '固定拍檔：no harm in ＋ ing。', 'question smile'],
          ['I~我|would suggest~建議|we~我哋|wait~等|for the figures~啲數字', 'SVNNN', '我建議等埋啲數字先。', '3:waiting,to wait', 'I would suggest we to wait for the figures.', 'suggest 後面塞成句：we wait。', 'graph clock']
        ] },
        { name: '同唔同意', s: [
          ['That~嗰樣|makes~（令）|sense~有道理|to me~對我嚟講', 'SVOM', '我覺得有道理。', '2:a sense,senses', 'That makes a sense to me.', '「有道理」係一嚿：make sense，冇 a。', 'light check'],
          ['I~我|see~明白|your point,~你講嘅嘢|but~不過|it~（件事）|is~係|too late~太遲', 'SVOMMMM', '我明你講乜，不過太遲喇。', '1:look,watch', 'I look your point, but it is too late.', '「明白」用 see。', 'speech clock'],
          ["I~我|am~係|afraid~恐怕|we~我哋|can't do that~做唔到", 'SVCNN', '恐怕我哋做唔到。', "4:can't doing that,don't can do that", "I am afraid we don't can do that.", 'can 嘅「唔」：can\'t。', 'boss cross'],
          ['Are~係咪|we~我哋|all~全部|on the same page~諗法一樣', 'VSMC', '大家係咪都明晒、諗法一樣？', '3:in the same page,on the same paper', 'Are we all in the same page?', '固定講法：on the same page。', 'people book'],
          ["Let's~我哋不如|agree~同意|to disagree~大家唔同意", 'SVN', '大家睇法唔同，就算啦。', '2:disagree,disagreeing', "Let's agree disagree.", 'agree 後面要 to。', 'people heart']
        ] }
      ]
    },
    {
      name: '應該點知唔係', shape: 'SVVO', plus: 1, idea: '劇情靠「應該點，點知唔係」推。was supposed to ＝本來要，should have ＝早知就，could have ＝差啲就。聽到呢三嚿，就知件事冇發生到。',
      ex: 0,
      cmp: [['You should told me.', 'You should have told me.', '「早知」：should have ＋ 過去分詞。'], ['He supposed to be here.', 'He was supposed to be here.', 'supposed to 前面唔漏得 was。']],
      lessons: [
        { name: '本來要', s: [
          ['You~你|were supposed to~本來要|pick~接|me~我|up~（接走）', 'SVVOM', '你本來要嚟接我㗎。', '1:supposed to,were suppose to', 'You supposed to pick me up.', '前面唔漏得 were。', 'car woman'],
          ['It~（件事）|was supposed to~本來要|be~係|a secret~秘密', 'SVVC', '本來要保守秘密㗎。', '2:being,been', 'It was supposed to being a secret.', 'to 後面用原形：be。', 'key door'],
          ['We~我哋|were going to~本來想|call~打俾|you~你', 'SVVO', '我哋本來想打俾你。', '1:are going to,was going to', 'We was going to call you.', 'we 用 were。', 'phone people'],
          ['I~我|meant to~本來想|tell~話俾|you~你|earlier~早啲', 'SVVIM', '我本來想早啲話你知。', '1:meaned to,meant', 'I meaned to tell you earlier.', 'mean 嘅過去式：meant。', 'man speech'],
          ['Nobody~冇人|was supposed to~本來會|get hurt~受傷', 'SVV', '本來唔應該有人受傷㗎。', '1:were supposed to,supposed to', 'Nobody were supposed to get hurt.', 'nobody 當一個人：was。', 'people heart']
        ] },
        { name: '早知就', s: [
          ['You~你|should have~早知就應該|told~話俾|me~我', 'SVVI', '你應該早啲話我知。', '2:tell,telling', 'You should have tell me.', 'should have 後面用過去分詞：told。', 'woman angry'],
          ['I~我|should never have~早知就唔應該|left~離開|her~佢', 'SVVO', '我當初唔應該離開佢。', '1:should have never to,should never', 'I should never left her.', '「當初唔應該」：should never have。', 'man sad'],
          ['She~佢|could have~本來可以|been killed~死咗', 'SVV', '佢差啲冇命。', '2:be killed,being killed', 'She could have be killed.', 'have 後面用 been。', 'woman fire'],
          ['They~佢哋|must have~一定已經|taken~攞咗|the money~啲錢', 'SVVO', '啲錢一定係佢哋攞咗。', '2:took,take', 'They must have took the money.', 'have 後面用過去分詞：taken。', 'money question'],
          ["He~佢|can't have~冇可能|gone~去咗|far~好遠", "SVVM", '佢冇可能走得遠。', '2:went,go', "He can't have went far.", 'have 後面用 gone。', 'man map']
        ] },
        { name: '但願', s: [
          ['I~我|wish~但願|you~你|could stay a bit longer~可以留耐啲', 'SVNN', '你可以留耐啲就好喇。', '3:can stay longer,stay longer', 'I wish you can stay a bit longer.', '現實相反，動詞退一步：can 變 could。', 'woman heart'],
          ['If only~如果|I~我|had known~早知', 'MSV', '早知就好喇！', '2:have known,known', 'If only I have known!', '講返以前，退多一步：had known。', 'man question'],
          ['I~我|would rather~寧願|die~死|than tell you~都唔話你知', 'SVVM', '我死都唔會話你知。', '2:to die,dying', 'I would rather to die than tell you.', 'rather 後面用原形：die。', 'man cross'],
          ['It~（而家）|is~係|time~時候|we told the truth~我哋講出真相', 'SVCN', '係時候講出真相喇。', '3:we telling the truth,we to tell the truth', 'It is time we telling the truth.', "it is time 後面動詞退一步：we told。", 'clock speech'],
          ['Whatever~無論咩事|happens,~發生|stay~留|here~喺度', 'MMVA', '無論發生咩事，都留喺度。', '0:Whoever,Wherever', 'Whoever happens, stay here.', '「無論咩事」：whatever。', 'home check']
        ] }
      ]
    },
    {
      name: '邊講邊諗', shape: 'SVC', plus: 1, idea: '真人講嘢會邊講邊諗：What I mean is …、The thing is …、It is not that …, it is just …。呢啲開頭唔係重點，係「準備好，重點嚟喇」。',
      ex: 0,
      cmp: [['The thing is that is expensive.', 'The thing is, it is expensive.', '停一停之後，要再講過完整一句。'], ['What I love are the food.', 'What I love is the food.', 'What I love 當一樣嘢，用 is。']],
      lessons: [
        { name: '重點嚟喇', s: [
          ['The thing is,~問題係|nobody~冇人|told~話俾|us~我哋知', 'MSVI', '問題係，冇人話我哋知。', '0:Thing is that;,The thing are;', 'The thing are, nobody told us.', '一樣嘢：the thing is。', 'people question'],
          ['What I mean~我嘅意思|is~係|we need more time~我哋要多啲時間', 'SVN', '我嘅意思係，我哋要多啲時間。', '0:What do I mean,That I mean', 'What do I mean is we need more time.', 'what 帶住嗰嚿，照平時次序：I mean。', 'speech clock'],
          ['What I love about it~我鍾意佢嘅地方|is~係|the ending~個結局', 'SVC', '我最鍾意係個結局。', '1:are,am', 'What I love about it are the ending.', '前面成嚿當一樣嘢：is。', 'film heart'],
          ['All I know~我淨係知|is~係|he left early~佢早走咗', 'SVN', '我淨係知佢早走咗。', '0:All what I know,What all I know', 'All what I know is he left early.', '「我知嘅全部」：all I know，唔使 what。', 'man door'],
          ['The funny part~搞笑嘅係|is~係|I was not even there~我根本唔喺度', 'SVN', '最搞笑係，我根本唔喺度。', '2:I was not even in there it,not even I was there', 'The funny part is not even I was there.', 'is 後面塞完整一句：I was not even there。', 'smile cross']
        ] },
        { name: '講清楚啲', s: [
          ["It~（件事）|is not that~唔係話|I don't like it;~我唔鍾意|it~佢|is just~只不過係|too loud~太嘈", 'SVNSVC', '唔係唔鍾意，只不過太嘈。', '4:just,are just', "It is not that I don't like it; it just too loud.", '後半句都要有 is：it is just。', 'ball cross'],
          ['I~我|am not saying~唔係話|it~佢|is bad,~唔好|but~不過|it is slow~佢好慢', 'SVNNMN', '我唔係話佢唔好，不過佢好慢。', '1:am not say,not saying', 'I am not say it is bad, but it is slow.', 'am 後面要有 ing：saying。', 'speech scale'],
          ['In other words,~即係話|we~我哋|ran out of~用晒|money~錢', 'MSVO', '即係話，我哋冇晒錢。', '0:In another words;,In other word;', 'In another words, we ran out of money.', '固定講法：in other words。', 'money cross'],
          ['He~佢|sort of~有啲似|lost~失去|interest~興趣', 'SMVO', '佢可以話冇咗興趣。', '1:sort,sorts of', 'He sorts of lost interest.', '「有啲似、可以話」：sort of，唔使加 s。', 'man zzz'],
          ['How~點|should I~我應該|put it~講好呢', 'MVV', '應該點講好呢？', '2:to put it,putting it', 'How should I putting it?', 'should 後面用原形：put。', 'question speech']
        ] },
        { name: '邀你一齊諗', s: [
          ["Don't~（問）|you~你|find~覺得|that strange~嗰樣好怪", 'VSVN', '你唔覺得好怪咩？', '3:that strangely,strange that is', "Don't you find that strangely?", 'find 樣嘢點樣，用形容詞：strange。', 'question lens'],
          ['You~你|would be~會|surprised~好驚訝|how many people do it~幾多人咁做', 'SVCN', '咁做嘅人多到你估唔到。', '2:surprising,surprise', 'You would be surprising how many people do it.', '人覺得驚訝：surprised。', 'people star'],
          ['Have~有冇|you~你|ever~曾經|wondered~諗過|why we yawn~點解會打喊露', 'VSMVN', '有冇諗過點解我哋會打喊露？', '4:why do we yawn,why we yawning', 'Have you ever wondered why do we yawn?', '入面唔使倒轉：why we yawn。', 'question zzz'],
          ['Tell~話俾|me~我知|what you think~你點睇', 'VIN', '話我知你點睇。', '2:what do you think,what you thinks', 'Tell me what do you think.', '入面唔使 do：what you think。', 'speech question'],
          ['If you ask me,~我覺得|it~（件事）|is~係|a waste of time~嘥時間', 'MSVC', '照我睇，嘥時間。', '0:If you asking me;,If ask you me;', 'If you asking me, it is a waste of time.', 'if 後面要真動詞：you ask。', 'clock cross']
        ] }
      ]
    },
    {
      name: '寧願', shape: 'VVA', plus: 1, idea: "覆人約會唔係淨係 yes 同 no。I'd love to（好想）、I'd rather（寧願）、I'd prefer（想要多啲）。rather 後面用原形，love、prefer 後面要 to。",
      ex: 0,
      cmp: [['I very want to come.', "I'd love to come.", "「好想」：I'd love to。very 唔可以貼住動詞。"], ["I'd rather to stay home.", "I'd rather stay home.", 'rather 後面用原形，唔使 to。']],
      lessons: [
        { name: '好想去', s: [
          ["I'd love~我好想|to come~嚟|on Saturday~星期六", 'VNM', '我星期六好想嚟。', '1:come,for come', 'I very want to come on Saturday.', "「好想」：I'd love to。very 唔可以貼住動詞。", 'heart calendar'],
          ['That~（嗰樣）|sounds~聽落|like fun~好好玩', 'SVC', '聽落好好玩。', '1:sound,is sounds', 'That sound like fun.', 'that 係一樣嘢，動詞加 s：sounds。', 'smile speech'],
          ['I~我|would be~會|happy to help~好樂意幫手', 'SVC', '我好樂意幫手。', '2:happy help,happy to helping', 'I would be happy to helping.', 'happy to 後面用原形：help。', 'heart people'],
          ['What time~幾點|should~應該|I~我|be~到|there~嗰度', 'MVSVA', '我應該幾點到？', '3:am,being', 'What time should I am there?', 'should 後面用原形：be。', 'clock pin'],
          ['Let~話|me~我|know~知|if I can bring anything~使唔使帶啲乜', 'VOVN', '使唔使帶啲乜，話我知。', '2:to know,knowing', 'Let me to know if I can bring anything.', 'let me 後面唔使 to：know。', 'bag question']
        ] },
        { name: '寧願', s: [
          ["I'd rather~我寧願|stay~留|at home~喺屋企", 'VVA', '我寧願留喺屋企。', '1:to stay,staying', "I'd rather to stay at home.", 'rather 後面用原形，唔使 to。', 'home moon'],
          ["I'd prefer~我想|to meet~見面|somewhere quiet~喺靜啲嘅地方", 'VVA', '我想喺靜啲嘅地方見面。', '2:quiet somewhere,some quiet', "I'd prefer to meet quiet somewhere.", 'somewhere 行先，個樣跟尾：somewhere quiet。', 'cup smile'],
          ['Would~（問）|you~你|rather~寧願|walk or take a taxi~行路定搭的士', 'VSMV', '你想行路，定係搭的士？', '3:to walk or take a taxi,walking or take a taxi', 'Would you rather to walk or take a taxi?', 'would rather 後面用原形：walk。', 'shoe car'],
          ['I~我|would rather not~寧願唔|talk about it~講呢件事', 'SVV', '我唔係好想講呢件事。', '1:would not rather,rather would not', 'I would not rather talk about it.', 'not 放喺 rather 後面：would rather not。', 'speech cross'],
          ["Seven o'clock~七點|suits~啱|me~我|better~多啲", 'SVOM', '七點啱我多啲。', '1:suit,is suit', "Seven o'clock is suit me better.", 'suits 自己就係動詞，唔使 is。', 'clock check']
        ] },
        { name: '去唔到', s: [
          ["I'm afraid~唔好意思|I~我|can't make it~嚟唔到", 'MSV', '唔好意思，我嚟唔到。', "2:can't make,don't make it", "I'm afraid I can't make.", "「嚟唔到」成嚿：can't make it，唔好漏 it。", 'calendar cross'],
          ['Something~有啲事|has come up~突然發生|at work~喺公司', 'SVA', '公司突然有啲事。', '1:have come up,is come up', 'Something have come up at work.', 'something 當一樣嘢：has。', 'building bell'],
          ["I'm running~我會|ten minutes~十分鐘|late~遲", 'VMC', '我會遲十分鐘。', '1:ten minute,for ten minutes', "I'm running ten minute late.", '多過一分鐘要加 s：minutes。', 'clock shoe'],
          ['Can~可唔可以|we~我哋|do~做|it~佢|another day~第二日', 'VSVOM', '可唔可以第二日先？', '4:other day,another days', 'Can we do it other day?', '「第二日」：another day。', 'calendar arrow'],
          ['Please~請|start~開始|without me~唔好等我', 'MVM', '你哋開始先，唔使等我。', '2:without I,not me', 'Please start without I.', 'without 後面用 me。', 'plate people']
        ] }
      ]
    },
    {
      name: '多謝做咗', shape: 'VIM', plus: 1, idea: '多謝、道歉、恭喜，都要講埋為咗乜。thank you for、sorry for、congratulations on，後面跟件事；如果係個動作，就加 ing。',
      ex: 0,
      cmp: [['Thank you for help me.', 'Thank you for helping me.', 'for 後面個動作加 ing。'], ["I'm sorry for late.", "I'm sorry for being late.", 'late 唔係動作，要有 being。']],
      lessons: [
        { name: '多謝', s: [
          ['Thank~多謝|you~你|for helping me~幫我|yesterday~琴日', 'VIMM', '多謝你琴日幫我。', '2:for help me,to help me', 'Thank you for help me yesterday.', 'for 後面個動作加 ing：helping。', 'heart gift'],
          ['Thank you~多謝你|for being~咁|so patient~有耐性', 'VMC', '多謝你咁有耐性。', '1:for be,for are', 'Thank you for be so patient.', 'be 都要加 ing：being。', 'clock smile'],
          ["I~我|can't thank you enough~多謝唔晒|for your kindness~你咁好人", 'SVM', '你咁好人，我多謝唔晒。', '2:for your kind,for you kindness', "I can't thank you enough for your kind.", 'kind 係形容詞，呢度要名詞：kindness。', 'heart star'],
          ['It~（件事）|was~係|so kind~好好人|of you~你|to drive me home~車我返屋企', 'SVCDN', '你車我返屋企，真係好好人。', '3:for you,from you', 'It was so kind for you to drive me home.', '讚人好人：kind of you。', 'car home'],
          ['We~我哋|really~好|appreciate~感激|you coming all this way~你山長水遠嚟到', 'SMVN', '好多謝你山長水遠嚟到。', '3:you come all this way,you came all this way', 'We really appreciate you came all this way.', 'appreciate 後面個動作加 ing：coming。', 'plane heart']
        ] },
        { name: '對唔住', s: [
          ["I'm sorry~對唔住|for being late~遲到|this morning~今朝", 'VMM', '今朝遲到，對唔住。', '1:for late,for be late', "I'm sorry for late this morning.", 'late 唔係動作，要有 being。', 'clock sad'],
          ["I'm sorry~對唔住|I~我|didn't call~冇打電話|you~你|back~返", 'VSVOM', '對唔住，我冇覆你電話。', "2:didn't called,not call", "I'm sorry I didn't called you back.", "didn't 後面用原形：call。", 'phone sad'],
          ["I~我|didn't mean~唔係有心|to hurt your feelings~傷你心", 'SVN', '我唔係有心傷你心。', '2:hurting your feelings,hurt your feeling', "I didn't mean hurting your feelings.", 'mean to ＝有心，後面用原形：to hurt。', 'heart cross'],
          ["I~我|promise~應承|it~（件事）|won't happen~唔會發生|again~再", 'SVSVM', '我應承唔會再有下次。', "3:don't happen,not happen", 'I promise it not happen again.', "講將來唔會：won't ＋原形。", 'check clock'],
          ['Let~俾|me~我|make it up~補償|to you~你', 'VOVI', '俾我補償返你。', '3:for you,with you', 'Let me make it up for you.', '補償俾人：make it up to you。', 'gift people']
        ] },
        { name: '恭喜同慰問', s: [
          ['We~我哋|are~都|so happy~好開心|for you~替你', 'SVCM', '我哋好替你開心。', '3:to you,with you', 'We are so happy to you.', '替人開心：happy for you。', 'smile star'],
          ['I~我|was~（好）|so sorry~好難過|to hear about your father~聽到你爸爸嘅事', 'SVCN', '聽到你爸爸嘅事，我好難過。', '3:hear about your father,for hear about your father', 'I was so sorry for hear about your father.', 'sorry to ＋原形：to hear。', 'heart rain'],
          ['Please~請|let~話|me~我|know~知|if there is anything I can do~如果有咩幫到手', 'MVOVN', '有咩幫到手，請話我知。', '4:if there has anything I can do,if have anything I can do', 'Please let me know if there has anything I can do.', '「有」：there is，唔係 there has。', 'people heart'],
          ['Get~（變）|well~好返|soon~快啲|and take care~同埋保重', 'VCMV', '快啲好返，保重呀。', '1:good,better well', 'Get good soon and take care.', '病好返：get well，唔係 get good。', 'bed sun'],
          ['You~你|should be~應該|proud~自豪|of yourself~為自己', 'SVCM', '你應該為自己自豪。', '3:for yourself,of you', 'You should be proud for yourself.', '固定一對：proud of。', 'trophy smile']
        ] }
      ]
    },
    {
      name: '等到', shape: 'SVM', plus: 1, idea: '改期同交帶，成日要講「去到邊個時候」：until（一直到）、by（最遲）、once 同 as soon as（一……就）。後面講將來，都用而家式，唔使 will。',
      ex: 1,
      cmp: [['I will call you when I will arrive.', 'I will call you when I arrive.', 'when、once、until 後面唔使 will。'], ['Please finish it until Friday.', 'Please finish it by Friday.', '「最遲星期五」：by。until 係「一直做到星期五」。']],
      lessons: [
        { name: '一直到、最遲', s: [
          ['I~我|am~（係）|away~唔喺度|until Monday~直到星期一', 'SVCM', '我星期一先返嚟。', '3:by Monday,till to Monday', 'I am away by Monday.', 'until ＝一直到；by ＝最遲。', 'plane calendar'],
          ['Could~可唔可以|you~你|let~話|me~我|know~知|by Friday~最遲星期五', 'VSVOVM', '可唔可以最遲星期五話我知？', '5:until Friday,to Friday', 'Could you let me know until Friday?', '「最遲」：by。', 'calendar bell'],
          ["We~我哋|can't decide~決定唔到|until everyone replies~直到個個都覆咗", 'SVM', '要等個個覆咗，先決定到。', '2:until everyone will reply,until everyone reply', "We can't decide until everyone will reply.", 'until 後面唔使 will；everyone 當一個人：replies。', 'people question'],
          ["Let's move~不如改|it~佢|to next Thursday~去下星期四", 'VOA', '不如改去下星期四。', '2:to the next Thursday,until next Thursday', "Let's move it until next Thursday.", '改去邊一日：move … to。', 'calendar arrow'],
          ['Any time~幾時|before Friday~星期五之前|is~係|fine~都得', 'SDVC', '星期五之前，幾時都得。', '0:Every time,Any times', 'Every time before Friday is fine.', '「幾時都得」：any time。every time 係「每一次」。', 'calendar check']
        ] },
        { name: '一……就', s: [
          ['I~我|will call~會打俾|you~你|as soon as I land~一落機', 'SVOM', '我一落機就打俾你。', '3:as soon as I will land,as soon I land', 'I will call you as soon as I will land.', 'as soon as 後面唔使 will。', 'plane phone'],
          ['Once I finish this,~我搞掂呢樣|I~我|will help~會幫|you~你', 'MSVO', '我搞掂呢樣就幫你。', '0:Once I will finish this;,Once I finishing this;', 'Once I will finish this, I will help you.', 'once 後面唔使 will。', 'list people'],
          ['The shop~間舖|will send~會寄|a message~個訊息|once your order is ready~貨一到', 'SVOM', '貨一到，間舖就會通知你。', '3:once your order ready,once your order will ready', 'The shop will send a message once your order ready.', 'ready 前面要有 is。', 'bag phone'],
          ['Let~等|me~我|check~睇|my diary~我個行事曆|first~先', 'VOVOM', '等我睇吓行事曆先。', '2:to check,checking', 'Let me to check my diary first.', 'let me 後面用原形：check。', 'calendar lens'],
          ['By the time you read this,~你睇到呢封信嗰陣|I~我|will be~會|on the train~喺火車上', 'MSVA', '你睇到呢封信嗰陣，我已經喺火車上。', '0:By the time you will read this;,Until you read this;', 'By the time you will read this, I will be on the train.', 'by the time 後面唔使 will。', 'letter train']
        ] },
        { name: '推得有禮', s: [
          ['Unfortunately,~可惜|we~我哋|are~係|fully booked~爆滿|that night~嗰晚', 'MSVCM', '可惜嗰晚爆滿。', '3:full booked,fully book', 'Unfortunately, we are full booked that night.', '形容「訂滿」：fully booked。', 'chair cross'],
          ["I~我|won't be able~唔會可以|to join you~同你哋一齊|this time~今次", 'SVNM', '今次我參加唔到。', '2:join you,joining you', "I won't be able join you this time.", 'be able to ＋原形。', 'people cross'],
          ['I~我|have~有|a lot on my plate~好多嘢做|at the moment~而家', 'SVOM', '我而家手頭上好多嘢做。', '2:many on my plate,a lots on my plate', 'I have many on my plate at the moment.', '成嚿講法：a lot on my plate，同食飯冇關。', 'plate list'],
          ['Would~（問）|another day~第二日|work~啱|for you~你', 'VSVI', '第二日你得唔得？', '2:works,working', 'Would another day works for you?', 'would 後面用原形：work。', 'calendar people'],
          ["Thanks for asking,~多謝你問|but~不過|it's~（件事）係|not for me~唔啱我", 'MMVC', '多謝你問，不過唔啱我。', '3:not to me,no for me', "Thanks for asking, but it's no for me.", '句子入面講「唔」：not。', 'gift cross']
        ] }
      ]
    },
    {
      name: '搵人整', shape: 'SVOC', plus: 1, idea: '唔係自己郁手，係搵人做：have 或者 get ＋件嘢＋做咗。I had my phone repaired ＝搵人整好我部電話。投訴同要求，成日用呢個樣。',
      ex: 0,
      cmp: [['I cut my hair yesterday.', 'I had my hair cut yesterday.', '自己剪先係 I cut。去剪頭髮：had ＋ my hair ＋ cut。'], ['I want my money return.', 'I want my money returned.', '錢係「俾人退返」：returned。']],
      lessons: [
        { name: '搵人做咗', s: [
          ['I~我|had~搵人|my phone~我部電話|repaired~整好|last week~上星期', 'SVOCM', '我上星期搵人整咗部電話。', '3:repair,repairing', 'I had my phone repair last week.', '部電話係「俾人整」：repaired。', 'phone check'],
          ['She~佢|gets~會搵人|her nails~佢啲指甲|done~整|every month~每個月', 'SVOCM', '佢每個月都去整指甲。', '3:do,did', 'She gets her nails do every month.', 'do 嘅第三個樣：done。', 'woman star'],
          ['We~我哋|need to get~要搵人|the air con~部冷氣|cleaned~洗', 'SVOC', '我哋要搵人洗冷氣。', '3:to clean,cleaning', 'We need to get the air con to clean.', '部冷氣係「俾人洗」：cleaned。', 'snow people'],
          ['Where~邊度|did~（問）|you~你|get~搵人|your photo~你張相|taken~影', 'AVSVOC', '你張相喺邊度影？', '5:took,take', 'Where did you get your photo took?', 'take 嘅第三個樣：taken。', 'photo question'],
          ['I~我|had~俾人|my wallet~我個銀包|stolen~偷咗|on the bus~喺巴士上', 'SVOCA', '我個銀包喺巴士俾人偷咗。', '3:stole,steal', 'I was stolen my wallet on the bus.', '俾人偷嘅係銀包，唔係「我」。', 'bus money']
        ] },
        { name: '我要咩結果', s: [
          ["I'd like~我想|this~呢件|replaced,~換過|please~唔該", 'VOCM', '唔該，我想換過呢件。', '2:replace;,replacing;', "I'd like this replace, please.", '件嘢係「俾人換」：replaced。', 'box arrow'],
          ['I~我|want~要|my money~我啲錢|back~返', 'SVOM', '我要退錢。', '3:return,again', 'I want back to my money.', '「攞返」：want … back。', 'money arrow'],
          ['Could~可唔可以|you~你|have~安排|it~佢|delivered~送|to my office~去我公司', 'VSVOCA', '可唔可以安排送去我公司？', '4:deliver,delivering', 'Could you have it deliver to my office?', '件貨係「俾人送」：delivered。', 'box building'],
          ['I~我|expect~預咗|this~呢件事|to be fixed~整好|by tomorrow~最遲聽日', 'SVOCM', '我希望最遲聽日整好。', '3:to fix,be fixed', 'I expect this to fix by tomorrow.', '件事係「俾人整」：to be fixed。', 'clock check'],
          ['Please~請|keep~令|me~我|updated~知道最新消息', 'MVOC', '有最新消息，請話我知。', '3:update,updating', 'Please keep me update.', '我係「俾人通知」：updated。', 'bell phone']
        ] },
        { name: '講清楚有乜問題', s: [
          ['The box~個盒|arrived~到|with a hole in it~穿咗個窿', 'SVM', '個盒寄到嗰陣穿咗個窿。', '1:was arrived,arrive', 'The box was arrived with a hole in it.', 'arrive 自己做，唔使 was。', 'box cross'],
          ['The screen~個芒|keeps~不停|going black~變黑', 'SVC', '個芒成日變黑。', '2:go black,to go black', 'The screen keeps go black.', 'keep ＋ ing ＝不停咁。', 'phone moon'],
          ['Nobody~冇人|has replied~覆過|to my email~我封電郵', 'SVO', '冇人覆過我封電郵。', '1:has not replied,have replied', 'Nobody has not replied to my email.', 'nobody 已經係「冇人」，唔使再加 not。', 'mail sad'],
          ['I~我|was charged~俾人收錢|twice~兩次|for the same meal~同一餐', 'SVMM', '同一餐收咗我兩次錢。', '1:charged,was charge', 'I charged twice for the same meal.', '「俾人收錢」：was charged。', 'plate money'],
          ['This~呢個|is not~唔係|what I ordered~我叫嘅嘢', 'SVN', '呢個唔係我叫嘅。', '2:what did I order,that I ordered', 'This is not what did I order.', '入面唔使倒轉：what I ordered。', 'plate cross']
        ] }
      ]
    },
    {
      name: '為咗', shape: 'SVM', plus: 1, idea: '工作 email 要講清楚點解：to（為咗）、so that（等……可以）、in case（萬一）。先講目的，人哋先知點樣幫你。',
      ex: 0,
      cmp: [['I am writing for ask about the job.', 'I am writing to ask about the job.', '講目的：to ＋原形，唔係 for。'], ['Speak slowly so that can I follow.', 'Speak slowly so that I can follow.', 'so that 後面照平時次序：主角行先。']],
      lessons: [
        { name: '寫呢封信係', s: [
          ['I~我|am writing~寫信|to follow up on my order~跟進我張單', 'SVM', '我寫信係想跟進我張單。', '2:for follow up on my order,follow up on my order', 'I am writing for follow up on my order.', '講目的：to ＋原形。', 'mail box'],
          ['Just a quick note~短短一句|to say~講聲|thank you~多謝', 'MVO', '寫短短一句，講聲多謝。', '1:say,for saying', 'Just a quick note for saying thank you.', '講目的：to say。', 'pen heart'],
          ['I~我|have attached~附上|the file~個檔案|for you to check~俾你睇', 'SVOM', '附上檔案，請你睇吓。', '3:for you check,to you check', 'I have attached the file for you check.', 'for 人 ＋ to ＋原形。', 'mail list'],
          ['This~呢封|is~係|a reminder~提醒|to pay by Friday~星期五前俾錢', 'SVCD', '提提你，最遲星期五俾錢。', '3:pay by Friday,paying by Friday', 'This is a reminder pay by Friday.', '提醒做乜：a reminder to ＋原形。', 'bell money'],
          ['I~我|am~係|happy~樂意|to answer any questions~答任何問題', 'SVCN', '有問題隨便問我。', '3:answer any questions,to answering any questions', 'I am happy to answering any questions.', 'happy to 後面用原形：answer。', 'smile question']
        ] },
        { name: '等……可以', s: [
          ['Please~請|reply~覆|by noon~最遲中午|so that we can book~等我哋可以訂', 'MVMM', '請最遲中午覆，等我哋可以訂。', '3:so that can we book,so that we book can', 'Please reply by noon so that can we book.', 'so that 後面主角行先：we can。', 'clock calendar'],
          ['I~我|wrote it down~寫低咗|so I would not forget~等我唔會唔記得', 'SVM', '我寫低咗，費事唔記得。', '2:so I would not forgot,so would not I forget', 'I wrote it down so I would not forgot.', 'would not 後面用原形：forget。', 'pen list'],
          ['Speak~講|slowly~慢啲|so that everyone can follow~等個個都跟得上', 'VMM', '講慢啲，等個個都跟得上。', '1:slow,slowing', 'Speak slow so that everyone can follow.', '形容點樣講，要有 ly：slowly。', 'speech people'],
          ['We~我哋|left early~早走|in order to catch the last train~為咗趕尾班車', 'SVM', '我哋早走，為咗趕尾班車。', '2:in order catch the last train,for catch the last train', 'We left early for catch the last train.', '講目的：in order to ＋原形。', 'train clock'],
          ['Save~儲|a copy~一份副本|in case you lose it~萬一唔見咗', 'VOM', '儲多份副本，費事唔見咗。', '2:in case you will lose it,in the case you lose it', 'Save a copy in case you will lose it.', 'in case 後面唔使 will。', 'letter pack']
        ] },
        { name: '跟進同交帶', s: [
          ['I~我|just~淨係|wanted to check~想問吓|how it is going~進度點', 'SMVN', '想問吓進度點。', '3:how is it going,how it going', 'I just wanted to check how is it going.', '入面唔使倒轉：how it is going。', 'graph question'],
          ['Have~有冇|you~你|had a chance~有時間|to look at my email~睇我封電郵', 'VSVN', '你有冇時間睇我封電郵？', '3:look at my email,looking at my email', 'Have you had a chance look at my email?', 'a chance to ＋原形。', 'mail glasses'],
          ['Sorry to chase,~唔好意思又催你|but~不過|we~我哋|need~需要|your answer~你個答覆|today~今日', 'MMSVOM', '唔好意思又催你，不過我哋今日要你答覆。', '0:Sorry to chasing;,Sorry for chase;', 'Sorry for chase, but we need your answer today.', 'sorry to ＋原形：chase。', 'clock mail'],
          ['I~我|will be~會|out of the office~唔喺公司|next week~下星期', 'SVAM', '我下星期唔喺公司。', '2:outside of office,out the office', 'I will be out the office next week.', '成嚿：out of the office。', 'building plane'],
          ['Kelly~Kelly|will cover~會頂替|for me~我|while I am away~我唔喺度嗰陣', 'SVOM', '我唔喺度嗰陣，Kelly 會頂我。', '3:while I away,during I am away', 'Kelly will cover for me during I am away.', 'during 後面淨係放名詞；有主角同動詞用 while。', 'woman chair']
        ] }
      ]
    },
    {
      name: '一路到而家', shape: 'SVM', plus: 1, idea: '以前開始、而家仲係：have been ＋ ing。for 後面放「幾耐」，since 後面放「由幾時開始」。介紹自己最用得著。',
      ex: 0,
      cmp: [['I work here since 2019.', 'I have worked here since 2019.', '由以前到而家，要用 have。'], ['I have lived here since ten years.', 'I have lived here for ten years.', '「幾耐」用 for，「由幾時」用 since。']],
      lessons: [
        { name: '做咗幾耐', s: [
          ['I~我|have been learning~一直學|English~英文|for two years~兩年', 'SVOM', '我學咗英文兩年。', '1:am learning,have learning', 'I am learning English for two years.', '以前到而家仲做緊：have been learning。', 'book clock'],
          ['She~佢|has worked~做咗|here~呢度|since 2019~由 2019 年', 'SVAM', '佢由 2019 年做到而家。', '3:for 2019,from 2019', 'She has worked here for 2019.', '「由幾時開始」：since。', 'woman building'],
          ['How long~幾耐|have~（問）|you~你|known~識|each other~對方', 'MVSVO', '你哋識咗幾耐？', '3:know,knew', 'How long do you know each other?', '由以前到而家：have you known。', 'people question'],
          ['We~我哋|have been~一直係|friends~朋友|since school~由讀書嗰陣', 'SVCM', '我哋由讀書嗰陣做朋友到而家。', '1:are,have being', 'We are friends since school.', '由以前到而家，要用 have been。', 'people heart'],
          ['It~（天）|has been raining~一路落雨|all week~成個星期', 'SVM', '落咗成個星期雨。', '1:is raining,has been rain', 'It has been rain all week.', 'been 後面加 ing：raining。', 'rain calendar']
        ] },
        { name: '講自己', s: [
          ['I~我|am~係|originally~本來|from Hong Kong~香港人', 'SVMA', '我本身係香港人。', '2:original,origin', 'I am original from Hong Kong.', '要有 ly：originally。', 'pin man'],
          ['I~我|grew up~長大|in a small village~喺條細村', 'SVA', '我喺條細村長大。', '1:was grown up,grow up', 'I was grown up in a small village.', 'grow up 自己做，唔使 was。', 'home tree'],
          ['I~我|work~做|as a nurse~護士', 'SVM', '我做護士。', '2:as nurse,like nurse', 'I work as nurse.', '份工前面要 a：as a nurse。', 'woman plus'],
          ['I~我|am~係|really into~好鍾意|cooking~煮嘢食', 'SVCO', '我好鍾意煮嘢食。', '3:cook,to cook', 'I am really into cook.', 'into 後面個動作加 ing。', 'bowl heart'],
          ['In my free time,~得閒嗰陣|I~我|like~鍾意|to go hiking~行山', 'MSVN', '得閒嗰陣，我鍾意行山。', '3:go to hiking,to go to hiking', 'In my free time, I like to go to hiking.', 'go ＋ ing，中間唔使 to：go hiking。', 'mountain shoe']
        ] },
        { name: '經歷同目標', s: [
          ['I~我|have never lived~未試過住|abroad~喺外國', 'SVA', '我未試過喺外國住。', '1:never have live,have never live', 'I have never live abroad.', 'have never 後面用第三個樣：lived。', 'plane home'],
          ['I~我|used to be~以前係|shy,~怕醜|but~不過|not any more~而家唔係', 'SVCMM', '我以前好怕醜，而家唔係喇。', '4:no any more,not more any', 'I used to be shy, but no any more.', '「唔再」：not any more。', 'kid mic'],
          ['What I enjoy most~我最享受|is~係|meeting new people~識新朋友', 'SVN', '我最鍾意識新朋友。', '2:meet new people,met new people', 'What I enjoy most is meet new people.', 'enjoy 嘅嘢加 ing：meeting。', 'people smile'],
          ['I~我|am hoping~希望|to open my own cafe~開自己間咖啡店', 'SVN', '我希望開自己間咖啡店。', '2:open my own cafe,opening my own cafe', 'I am hoping open my own cafe.', 'hope to ＋原形。', 'cup shop'],
          ['My English~我啲英文|has got~變到|much better~好好多', 'SVC', '我啲英文好咗好多。', '2:much good,more better', 'My English has got more better.', 'better 前面用 much，唔用 more。', 'graph star']
        ] }
      ]
    },
    /* 第九程「細讀」 */
    {
      name: '有權同有責任', shape: 'SVCO', plus: 1, idea: '合約、醫院、商店講「你有權」「你要負責」，都係 be ＋形容詞＋一個細字：entitled to、responsible for、aware of。細字跟住形容詞走，三個字當一嚿記。',
      ex: 0,
      cmp: [['You are entitle to a refund.', 'You are entitled to a refund.', '有權係形容詞 entitled，尾嘅 d 唔可以掉。'], ['Tenants are responsible of repairs.', 'Tenants are responsible for repairs.', '負責乜嘢，後面嘅細字係 for。']],
      lessons: [
        { name: '你有權', s: [
          ['You~你|are~（係）|entitled to~有權得到|a refund~退款', 'SVCO', '你有權得到退款。', '2:entitle to,entitled for', 'You are entitle to a refund.', '有權係 entitled to，要有 d。', 'money arrow'],
          ['She~佢|is~（係）|eligible for~有資格得到|a discount~摺扣', 'SVCO', '佢有資格得到摺扣。', '2:eligible to,eligible of', 'She is eligible to a discount.', '有資格得到：eligible for。', 'woman ticket'],
          ['Is~（問）|the flat~單位|available for~可以用嚟|viewing~睇樓', 'VSCO', '呢個單位可以睇嗎？', '2:available on,available of', 'Is the flat available on viewing?', '可以用嚟做乜嘢：available for。', 'home key'],
          ['Residents~住客|are~（係）|free~可以隨意|to use the pool~用泳池', 'SVCN', '住客可以隨意使用泳池。', '3:using the pool,use the pool', 'Residents are free use the pool.', '可以隨意做：free to ＋動作。', 'people wave'],
          ['The offer~優惠|is~（係）|open to~開放俾|all members~所有會員', 'SVCO', '呢個優惠開放俾所有會員。', '2:open by,opened of', 'The offer is open by all members.', '開放俾邊個：open to。', 'people card']
        ] },
        { name: '你要負責', s: [
          ['Tenants~租客|are~（係）|responsible for~負責|small repairs~細維修', 'SVCO', '租客要負責細維修。', '2:responsible of,responsible to', 'Tenants are responsible of small repairs.', '負責乜嘢事：responsible for。', 'people door'],
          ['We~我哋|are not~唔係|liable for~要負法律責任|lost items~失物', 'SVCO', '我哋唔會為失物負責。', '2:liable of,liable on', 'We are not liable of lost items.', 'liable 係法律上要負責，後面用 for。', 'bag cross'],
          ['The sale~呢宗買賣|is~（係）|subject to~要睇|one condition~一個條件', 'SVCO', '呢宗買賣有一個附帶條件。', '2:subject for,subject of', 'The sale is subject for one condition.', '要先符合條件：subject to。', 'home pen'],
          ['This flat~呢個單位|is not~唔係|suitable for~適合|large dogs~大狗', 'SVCO', '呢個單位唔適合大狗。', '2:suit for,suitable of', 'This flat is not suit for large dogs.', 'suit 係動詞；形容詞係 suitable。', 'dog cross'],
          ['You~你|are~（係）|bound by~受…約束|this contract~呢份合約', 'SVCO', '你受呢份合約約束。', '2:bind by,bound for', 'You are bind by this contract.', 'bind 變成 bound：俾綁住。', 'pen card']
        ] },
        { name: '值得同清楚', s: [
          ['The view~景色|is~（係）|worth~值得|the money~嗰個價錢', 'SVCO', '呢個景色值呢個價錢。', '2:worth of,worthy', 'The view is worth of the money.', 'worth 後面直接講，唔使 of。', 'window money'],
          ['I~我|am~（係）|aware of~知|the risk~風險', 'SVCO', '我知有風險。', '2:aware,aware for', 'I am aware the risk.', '知有呢件事：aware of。', 'man light'],
          ['We~我哋|are~（係）|committed to~承諾|helping you~幫你', 'SVCO', '我哋承諾會幫你。', '3:help you,helped you', 'We are committed to help you.', '呢個 to 後面嘅動作要加 ing。', 'people heart'],
          ['The price~價錢|is~（係）|close to~接近|our limit~我哋嘅上限', 'SVCO', '價錢接近我哋嘅上限。', '2:close of,close from', 'The price is close of our limit.', '接近：close to。', 'money scale'],
          ['They~佢哋|are~（係）|familiar with~熟悉|the area~呢區', 'SVCO', '佢哋熟悉呢區。', '2:familiar of,familiar for', 'They are familiar of the area.', '人熟悉一個地方：familiar with。', 'people map']
        ] }
      ]
    },
    {
      name: '嗰件事係乜嘢', shape: 'SVCN', plus: 1, idea: '先講一個名詞：risk（風險）、fact（事實）、chance（機會）、idea（諗法），再用 that 打開佢，講清楚「嗰件事係乜嘢」。見到 that，就知內容嚟咗。',
      ex: 0,
      cmp: [['There is a risk which you will lose money.', 'There is a risk that you will lose money.', '講清楚風險「係乜嘢」，用 that，唔使 which。'], ['The fact is he is late, it is not my fault.', 'The fact that he is late is not my fault.', '一成件事做主角：The fact that …，後面先係 is。']],
      lessons: [
        { name: '風險同機會', s: [
          ['There~（有）|is~有|a risk~風險|that you will lose money~你會蝕錢', 'SVCN', '你有可能會蝕錢。', '3:which you will lose money,that you will losing money', 'There is a risk which you will lose money.', '風險係乜嘢？用 that 講出嚟。', 'graph drop'],
          ['There~（有）|is~有|a good chance~好大機會|that prices will fall~價錢會跌', 'SVCN', '價錢好有機會下跌。', '3:that prices will falls,which prices will fall', 'There is a good chance that prices will falls.', 'will 後面用原形：fall。', 'money clock'],
          ['There~（有）|is~有|no guarantee~保證|that it will work~佢行得通', 'SVCN', '冇人保證行得通。', '2:not guarantee,no guaranteed', 'There is not guarantee that it will work.', '冇保證：no guarantee。', 'question check'],
          ['There~（有）|is~有|no doubt~疑問|that he is right~佢係啱嘅', 'SVCN', '毫無疑問，佢係啱嘅。', '2:not doubt,no doubts of', 'There is not doubt that he is right.', '冇疑問：no doubt。', 'man check'],
          ['There~（有）|are~有|signs~跡象|that the market is recovering~市場正喺度回升', 'SVCN', '有跡象顯示市場正喺度回升。', '3:that the market recovering,which the market is recovering', 'There are signs that the market recovering.', 'that 後面如果完整一句：is recovering。', 'graph sun']
        ] },
        { name: '事實同諗法', s: [
          ['The fact~事實|that it is cheap~佢平|does not make~唔會令|it~佢|safe~安全', 'SNVOC', '平唔等於安全。', '1:which it is cheap,that is cheap it', 'The fact which it is cheap does not make it safe.', '事實係乜嘢？用 that 講出嚟。', 'money flask'],
          ['I~我|like~鍾意|the idea~諗法|that anyone can invest~人人都可以投資', 'SVON', '我鍾意「人人都可以投資」呢個諗法。', '3:that anyone can invests,which anyone can invest', 'I like the idea that anyone can invests.', 'can 後面用原形：invest。', 'people light'],
          ['He~佢|has~有|the feeling~感覺|that something is wrong~有啲唔妥', 'SVON', '佢感覺有啲唔妥。', '3:that something wrong,which something is wrong', 'He has the feeling that something wrong.', 'that 後面要有 is。', 'man question'],
          ['We~我哋|came to~得出|the conclusion~結論|that he was lying~佢喺講大話', 'SVON', '我哋得出結論：佢喺講大話。', '1:came at,did to', 'We came at the conclusion that he was lying.', '得出結論：come to the conclusion。', 'people scale'],
          ['The news~消息|that the bank had failed~銀行執笠|spread~傳開|fast~好快', 'SNVM', '銀行執笠嘅消息好快傳開。', '1:which bank had failed,that the bank had fail', 'The news that the bank had fail spread fast.', 'had 後面用第三個樣：failed。', 'news column']
        ] },
        { name: '有冇保證', s: [
          ['We~我哋|give~俾|no promise~承諾|that prices will rise~價錢會升', 'SVON', '我哋唔保證價錢會升。', '2:not promise,no promised', 'We give not promise that prices will rise.', '唔作承諾：give no promise。', 'graph cross'],
          ['Do~（問）|you~你|have~有|proof~證明|that he paid~佢俾咗錢', 'VSVON', '你有證明佢俾咗錢嗎？', '4:which he paid,that he pay', 'Do you have proof which he paid?', '證明乜嘢？用 that 講出嚟。', 'list question'],
          ['On the condition~條件係|that you pay today,~你今日俾錢|we~我哋|will hold~會保留|the price~價錢', 'MNSVO', '只要你今日俾錢，我哋就保留呢個價錢。', '0:In the condition,At the condition', 'In the condition that you pay today, we will hold the price.', '條件係：on the condition that。', 'calendar money'],
          ['The problem~問題|is~係|that nobody reads the fine print~冇人睇細字條款', 'SVN', '問題係冇人睇細字條款。', '2:that nobody read the fine print,which nobody reads the fine print', 'The problem is that nobody read the fine print.', 'nobody 當一個人：reads。', 'lens list'],
          ['My advice~我嘅建議|is~係|that you wait a week~你等一個星期', 'SVN', '我嘅建議係等一個星期。', '0:My advices,My advise', 'My advices is that you wait a week.', 'advice 數唔到，唔加 s。', 'man calendar']
        ] }
      ]
    },
    {
      name: '俾邊個去做', shape: 'SVON', plus: 1, idea: '叫人做、令人做、唔令人做，分三隊：let、make、help ＋原形；allow、advise、enable ＋ to；stop、prevent ＋ from ＋ ing。先睇前面嗰個字，就知後面用邊個樣。',
      ex: 0,
      cmp: [['The nurse let him to walk.', 'The nurse let him walk.', 'let 後面用原形，唔使 to。'], ['Ice stops it to swell.', 'Ice stops it from swelling.', '唔俾佢發生：stop … from ＋ ing。']],
      lessons: [
        { name: 'let 嗰一隊', s: [
          ['The nurse~護士|let~俾|him~佢|walk a little~走幾步', 'SVON', '護士俾佢走幾步。', '3:to walk a little,walking a little', 'The nurse let him to walk a little.', 'let 後面用原形，唔使 to。', 'woman shoe'],
          ['The pills~藥丸|made~令|her~佢|feel sleepy~覺得想瞓', 'SVON', '嗰啲藥令佢好想瞓。', '3:to feel sleepy,felt sleepy', 'The pills made her to feel sleepy.', 'made 後面用原形：feel。', 'woman zzz'],
          ['This cream~呢種藥膏|helps~幫|the skin~皮膚|heal~癒合', 'SVON', '呢種藥膏幫皮膚癒合。', '3:healing,healed', 'This cream helps the skin healing.', 'help 後面用原形：heal。', 'bowl plus'],
          ['Please~請|let~俾|me~我|know~知|if it hurts~如果痛', 'MVONM', '如果痛，請話俾我知。', '3:to know,knowing', 'Please let me to know if it hurts.', '話俾我知：let me know，唔使 to。', 'speech bell'],
          ['Do not let~唔好俾|the wound~傷口|get wet~整濕', 'VON', '唔好整濕傷口。', '2:to get wet,getting wet', 'Do not let the wound to get wet.', 'let 後面用原形：get。', 'drop cross']
        ] },
        { name: 'allow 嗰一隊', s: [
          ['The doctor~醫生|allowed~准許|me~我|to go home~返屋企', 'SVON', '醫生准許我返屋企。', '3:go home,going home', 'The doctor allowed me go home.', 'allow 後面要有 to。', 'home plus'],
          ['We~我哋|advise~建議|you~你|to rest for a week~休息一星期', 'SVON', '我哋建議你休息一星期。', '3:rest for a week,resting for a week', 'We advise you rest for a week.', 'advise 後面要有 to。', 'bed calendar'],
          ['The new knee~新膝頭|enabled~令到|him~佢|to climb stairs~上樓梯', 'SVON', '新膝頭令佢可以上樓梯。', '3:climb stairs,climbing stairs', 'The new knee enabled him climb stairs.', 'enable 後面要有 to。', 'man arrow'],
          ['They~佢哋|encouraged~鼓勵|her~佢|to talk about it~講出嚟', 'SVON', '佢哋鼓勵佢講出嚟。', '3:talk about it,talking about it', 'They encouraged her talk about it.', 'encourage 後面要有 to。', 'woman speech'],
          ['The nurse~護士|reminded~提醒|him~佢|to take his pills~食藥', 'SVON', '護士提醒佢食藥。', '3:take his pills,taking his pills', 'The nurse reminded him take his pills.', 'remind 後面要有 to。', 'clock man']
        ] },
        { name: '唔俾佢發生', s: [
          ['Ice~冰|stops~阻止|the knee~膝頭|from swelling~腫起嚟', 'SVON', '冰敷可以防止膝頭腫起嚟。', '3:to swell,from swell', 'Ice stops the knee to swell.', '唔俾佢發生：from ＋ ing。', 'snow check'],
          ['The noise~噪音|kept~令|me~我|from sleeping~瞓唔着', 'SVON', '噪音令我瞓唔着。', '3:to sleep,from sleep', 'The noise kept me from sleep.', 'keep … from 後面加 ing。', 'sound bed'],
          ['Gloves~手套|prevent~防止|germs~細菌|from spreading~傳開', 'SVON', '手套可以防止細菌傳開。', '3:to spread,from spread', 'Gloves prevent germs to spread.', '防止：prevent … from ＋ ing。', 'people cross'],
          ['Nothing~冇嘢|will stop~會阻止|her~佢|from walking again~再行路', 'SVON', '冇乜嘢可以阻止佢再行路。', '3:to walk again,from walk again', 'Nothing will stop her to walk again.', '阻止佢做：from walking。', 'woman star'],
          ['What~乜嘢|makes~令|you~你|think so~咁樣想', 'SVON', '你點解咁樣想？', '3:to think so,thinking so', 'What makes you to think so?', 'make 後面用原形：think。', 'question speech']
        ] }
      ]
    },
    {
      name: '唔使 if 嘅如果', shape: 'MSVO', plus: 1, idea: '合約同正式信好少寫 if。Should you …、In the event of …、Provided that …，全部都係「如果」。見到佢哋，就當 if 嚟讀。',
      ex: 0,
      cmp: [['Should you will need help, call us.', 'Should you need help, call us.', 'Should 已經係「如果」，後面用原形。'], ['In the event of it rains, we will stop.', 'In the event of rain, we will stop.', 'of 後面放一樣嘢：rain，唔係一成句。']],
      lessons: [
        { name: 'Should 開頭', s: [
          ['Should you need~如果你需要|help,~幫|call~打電話俾|us~我哋', 'MMVO', '如果你需要幫，請打電話俾我哋。', '0:Should you needing,Should you needed', 'Should you needed help, call us.', 'Should 開頭，後面用原形：need。', 'phone question'],
          ['Should~如果|the item~貨品|be faulty,~有毛病|we~我哋|will replace~會更換|it~佢', 'MMMSVO', '如果貨品有毛病，我哋會更換。', '2:is faulty;,was faulty;', 'Should the item is faulty, we will replace it.', 'Should 後面用原形：be。', 'box cross'],
          ['Should~如果|you~你|change your mind,~改變主意|tell~話俾|us~我哋|by Friday~最遲星期五', 'MMMVOM', '如果你改變主意，請喺星期五之前話俾我哋知。', '2:changed your mind;,changes your mind;', 'Should you changed your mind, tell us by Friday.', '用原形：change。', 'calendar speech'],
          ['Should~如果|anyone~任何人|ask,~問起|say~講|nothing~乜嘢都唔', 'MMMVO', '如果有人問起，乜嘢都唔好講。', '2:asks;,asked;', 'Should anyone asks, say nothing.', '唔使加 s：ask。', 'speech cross'],
          ['Were~假如|the court~法庭|to agree,~同意|you~你|would win~就會贏', 'MMMSV', '假如法庭同意，你就會贏。', '0:Was,Is', 'Was the court to agree, you would win.', '假設嘅事，用 Were 開頭。', 'vote trophy']
        ] },
        { name: '萬一發生', s: [
          ['In the event of fire,~如果發生火警|use~用|the stairs~樓梯', 'MVO', '如遇火警，請用樓梯。', '0:In the event of there is fire;,In the event fire;', 'In the event of there is fire, use the stairs.', 'of 後面放一樣嘢：fire。', 'fire arrow'],
          ['In case of rain,~如果落雨|the trial~審訊|will go on~會繼續', 'MSV', '如果落雨，審訊仍然繼續。', '0:In case of it rains;,In case for rain;', 'In case of it rains, the trial will go on.', 'in case of 後面放一樣嘢：rain。', 'rain column'],
          ['Without a ticket,~冇票|you~你|cannot enter~唔可以入去', 'MSV', '冇票，唔可以入去。', '0:Without ticket;,Without have a ticket;', 'Without have a ticket, you cannot enter.', 'without 後面放一樣嘢。', 'ticket cross'],
          ['But for your help,~要唔係你幫手|we~我哋|would have lost~一早就輸咗', 'MSV', '要唔係你幫手，我哋一早就輸咗。', '0:But of your help;,But your help;', 'But of your help, we would have lost.', 'but for：要唔係有……。', 'people heart'],
          ['Failing that,~唔行嘅話|write~寫信|to the manager~俾經理', 'MVA', '唔行嘅話，就寫信俾經理。', '0:Failed that;,Fail that;', 'Failed that, write to the manager.', '「唔行嘅話」：failing that。', 'letter boss']
        ] },
        { name: '有條件嘅', s: [
          ['You~你|can stay~可以留低|provided that~只要|you~你|pay~俾錢', 'SVMMM', '只要你俾錢，就可以留低。', '2:provide that,providing of', 'You can stay provide that you pay.', '只要：provided that，要有 d。', 'home money'],
          ['He~佢|will sign~會簽|on condition that~條件係|we~我哋|finish~完成|by May~五月之前', 'SVMMMM', '佢會簽，條件係我哋五月之前完成。', '2:in condition that,on condition of', 'He will sign in condition that we finish by May.', '條件係：on condition that。', 'pen calendar'],
          ['You~你|may use~可以用|it~佢|so long as~只要|you~你|return~還返|it~佢', 'SVOMMMM', '只要你還返，就可以用。', '3:so long that,such long as', 'You may use it so long that you return it.', '只要：so long as。', 'box arrow'],
          ['The deal~交易|is off~取消|unless~除非|both sides~雙方|sign today~今日簽名', 'SVMMM', '除非雙方今日簽名，否則交易取消。', '2:without,except', 'The deal is off without both sides sign today.', '後面有一成句，用 unless。', 'pen cross'],
          ['Whether or not~無論會唔會|you~你|win,~贏|you~你|must pay~都要俾|the fee~費用', 'MMMSVO', '無論輸贏，你都要俾費用。', '0:Whether not,Either or not', 'Whether not you win, you must pay the fee.', '無論係咪：whether or not。', 'scale money']
        ] }
      ]
    },
    {
      name: '名字隔籬嘅介紹', shape: 'SDVC', plus: 1, idea: '百科好鍾意喺名字後面放一個逗號，再補一句「佢係乜嘢」。兩個逗號之間係介紹，可以先跳過，直接睇後面嘅動詞。',
      ex: 0,
      cmp: [['Baikal, is a lake in Russia, is very deep.', 'Baikal, a lake in Russia, is very deep.', '介紹只係一嚿名詞，入面唔使 is。'], ['The town is known like Little Rome.', 'The town is known as Little Rome.', '「又叫做」係 known as。']],
      lessons: [
        { name: '逗號之間', s: [
          ['Baikal,~貝加爾湖|a lake in Russia,~俄羅斯嘅一個湖|is~係|very deep~好深', 'SDVC', '貝加爾湖係俄羅斯嘅一個湖，非常深。', '1:is a lake in Russia;,it a lake in Russia;', 'Baikal, is a lake in Russia, is very deep.', '介紹入面唔使 is。', 'wave map'],
          ['My uncle,~我舅舅|a retired pilot,~退休機師|builds~製作|kites~風箏', 'SDVO', '我舅舅係退休機師，佢會做風箏。', '1:a retire pilot;,is a retired pilot;', 'My uncle, a retire pilot, builds kites.', '退休咗嘅：retired。', 'man plane'],
          ['The owl,~貓頭鷹|a night hunter,~夜間獵手|sees~睇|well~清楚|in the dark~喺黑暗中', 'SDVMA', '貓頭鷹係夜間獵手，黑暗中都睇得清楚。', '2:see,seeing', 'The owl, a night hunter, see well in the dark.', '主角係 the owl，一隻：sees。', 'moon tree'],
          ['Her first book,~佢第一本書|a story about bees,~一個蜜蜂故事|won~贏咗|a prize~一個獎', 'SDVO', '佢第一本書係個蜜蜂故事，仲攞咗獎。', '2:it won,winning', 'Her first book, a story about bees, it won a prize.', '主角已經有咗，唔使再加 it。', 'book trophy'],
          ['The city,~城市|once a fishing village,~以前係漁村|now has~而家有|six million people~六百萬人', 'SDVO', '嗰個城市以前係漁村，而家有六百萬人。', '1:one a fishing village;,was once fishing village;', 'The city, was once fishing village, now has six million people.', 'once 係「以前係」，前面唔使 was。', 'building fish']
        ] },
        { name: '又叫做乜嘢', s: [
          ['The town~小鎮|is known as~叫做|Little Rome~細羅馬', 'SVC', '嗰個小鎮又叫做細羅馬。', '1:is known like,is knowing as', 'The town is known like Little Rome.', '「又叫做」係 known as。', 'column map'],
          ['The plant,~植物|also called moon weed,~又叫月亮草|grows~生長|near rivers~喺河邊', 'SDVA', '嗰種植物又叫月亮草，長喺河邊。', '1:also calling moon weed;,also call moon weed;', 'The plant, also call moon weed, grows near rivers.', '「叫做」：called。', 'leaf moon'],
          ['He~佢|is best known for~最出名嘅係|his maps~佢嘅地圖', 'SVO', '佢以地圖最出名。', '1:is best known of,is most known by', 'He is best known of his maps.', '因為乜嘢出名：known for。', 'map star'],
          ['The word~呢個字|comes from~嚟自|Greek~希臘文', 'SVA', '呢個字嚟自希臘文。', '1:is come from,coming from', 'The word is come from Greek.', 'come from 前面唔使 is。', 'pen globe'],
          ['The bridge~大橋|was named after~以…命名|its builder~佢嘅建造者', 'SVO', '大橋以建造者嘅名字命名。', '1:was named by,named after', 'The bridge was named by its builder.', '用邊個嘅名字：named after。', 'bridge man']
        ] },
        { name: '分成幾種', s: [
          ['There~（有）|are~有|two kinds of camel:~兩種駱駝|one~一種|has~有|two humps~兩個駝峯', 'SVCSVO', '駱駝有兩種，一種有兩個駝峯。', '2:two kind of camel:,two kinds camel:', 'There are two kind of camel: one has two humps.', '兩種：kinds 要有 s。', 'mountain sun'],
          ['One wing~一邊翅膀|is~係|red;~紅色|the other~另一邊|is~係|black~黑色', 'SVCSVC', '一邊翅膀係紅色，另一邊係黑色。', '3:another,the others', 'One wing is red; another is black.', '得兩邊，淨返嗰邊係 the other。', 'paint pplane'],
          ['Some~有啲|sleep~瞓覺|by day;~日頭|others~另一啲|hunt~打獵|at noon~中午', 'SVMSVM', '有啲日頭瞓覺，另一啲中午獵食。', '3:other,the another', 'Some sleep by day; other hunt at noon.', '另一啲（唔止一個）：others。', 'sun moon'],
          ['The group~呢類|includes~包括|frogs, toads and newts~青蛙、蟾蜍同蠑螈', 'SVO', '呢類包括青蛙、蟾蜍同蠑螈。', '1:is include,including', 'The group is include frogs, toads and newts.', 'include 自己係動詞，唔使 is。', 'leaf drop'],
          ['The book~呢本書|is divided into~分成|four parts~四部分', 'SVA', '呢本書分成四部分。', '1:is divided to,divides in', 'The book is divided to four parts.', '分成：divided into。', 'book list']
        ] }
      ]
    },
    {
      name: '一個 as，好多用法', shape: 'MSVO', plus: 1, idea: 'as 喺長文章入面周圍都係：As a child（細個嗰陣）、As the sun set（當……嗰陣）、As you know（正如……）、as well as（仲有）。先睇 as 後面跟住乜嘢，就分得出嚟。',
      ex: 0,
      cmp: [['As child, I lived by the sea.', 'As a child, I lived by the sea.', '「細個嗰陣」要有 a：as a child。'], ['He talked as if he knows me.', 'He talked as if he knew me.', '「好似」係假嘅，用過去嘅樣：knew。']],
      lessons: [
        { name: '身分同時間', s: [
          ['As a child,~細個嗰陣|I~我|lived~住|by the sea~喺海邊', 'MSVA', '細個嗰陣，我住喺海邊。', '0:As child;,Like child;', 'As child, I lived by the sea.', '要有 a：as a child。', 'kid wave'],
          ['As the sun set,~太陽落山時|the birds~雀雀|fell~變得|silent~靜', 'MSVC', '太陽落山時，雀雀都靜咗。', '3:silently,silence', 'As the sun set, the birds fell silently.', '變成點樣子，用形容詞：silent。', 'sun tree'],
          ['As he grew older,~佢越老|he~佢|spoke~講嘢|less~越少', 'MSVM', '佢越老，話越少。', '0:As he grow older;,As he grew more old;', 'As he grew more old, he spoke less.', 'old 變 older，唔使 more。', 'man clock'],
          ['She~佢|works~工作|as a guide~做導遊|in summer~夏天', 'SVMM', '佢夏天做導遊。', '2:as guide,like guide', 'She works as guide in summer.', '職業前面要有 a。', 'woman flag'],
          ['Just as I sat down,~我啱啱坐低|the bell~鈴|rang~響咗', 'MSV', '我啱啱坐低，鈴就響咗。', '0:Just as I sit down;,Just than I sat down;', 'Just as I sit down, the bell rang.', '過去嘅事：sat、rang 一齊變。', 'chair bell']
        ] },
        { name: '正如同好似', s: [
          ['As you know,~正如你所知|the shop~舖頭|is closing~就快閂門', 'MSV', '正如你所知，舖頭就快閂門喇。', '0:As you known;,Like you knowing;', 'As you known, the shop is closing.', '正如你知：as you know。', 'shop clock'],
          ['As shown above,~如上圖所示|sales~銷售額|doubled~多咗一倍', 'MSV', '如上所示，銷售額多咗一倍。', '0:As show above;,As showing above;', 'As show above, sales doubled.', '「展示出嚟嘅」：shown。', 'graph arrow'],
          ['He~佢|talked~講嘢|as if he knew me~好似認識我', 'SVM', '佢講嘢嘅樣，好似認識我。', '2:as if he know me,as he knew if me', 'He talked as if he know me.', '「好似」係假嘅：knew。', 'man speech'],
          ['It~（天）|looks~睇嚟|as though it will snow~好似快落雪', 'SVM', '睇嚟就快落雪喇。', '2:as through it will snow,as thought it will snow', 'It looks as thought it will snow.', 'though 唔係 thought：as though。', 'snow window'],
          ['Do~做|as I say,~照我講嘅|not~唔好|as I do~照我做嘅', 'VMMM', '照我講嘅做，唔好學我做嘅。', '1:like I saying;,as I saying;', 'Do as I saying, not as I do.', '照……嘅樣：as ＋一句。', 'speech scale']
        ] },
        { name: '仲有、例如、至於', s: [
          ['She~佢|writes~寫|poems~詩|as well as novels~仲有小說', 'SVOM', '佢寫小說，都寫詩。', '3:as good as novels,as well novels', 'She writes poems as well novels.', '「仲有」：as well as。', 'pen book'],
          ['I~我|love~鍾意|quiet jobs~靜嘅工作|such as gardening~例如園藝', 'SVOM', '我鍾意靜嘅工作，例如園藝。', '3:such like gardening,as such gardening', 'I love quiet jobs such like gardening.', '例如：such as。', 'leaf heart'],
          ['As for the ending,~至於結局|I~我|cried~喊咗', 'MSV', '至於結局，我喊咗。', '0:As of the ending;,As the ending for;', 'As of the ending, I cried.', '至於：as for。', 'book sad'],
          ['As soon as~一…就|I~我|finished,~睇完|I~我|started~開始|again~再睇', 'MMMSVM', '我一睇完，就由頭再睇。', '0:As soon,So soon as', 'As soon I finished, I started again.', '一……就……：as soon as。', 'book arrow'],
          ['The work~工作|is~係|as good as done~差唔多完成', 'SVC', '工作差唔多完成喇。', '2:as good than done,so good as done', 'The work is as good than done.', '差唔多等於：as good as。', 'list check']
        ] }
      ]
    },
    /* 第十程「各行各業」 */
    {
      name: '正喺度、需要、規定', shape: 'SVM', plus: 1, idea: '一樣嘢「正喺度俾人做」：is being ＋過去分詞。「需要人做」：need ＋ ing。「規定要咁樣做」：is to be ＋過去分詞。工地嘅告示最愛用呢三個。',
      ex: 0,
      cmp: [['The lift is repairing.', 'The lift is being repaired.', '𨋢唔會自己維修，係正喺度「俾」人維修。'], ['The wall needs to paint.', 'The wall needs painting.', '牆唔會自己上油漆：need 後面用 ing。']],
      lessons: [
        { name: '正喺度俾人做', s: [
          ['The lift~𨋢|is being repaired~維修緊|this morning~今朝', 'SVM', '𨋢今朝維修緊。', '1:is repairing,is been repaired', 'The lift is repairing this morning.', '𨋢唔會自己維修：is being repaired。', 'building clock'],
          ['A new school~一所新學校|is being built~興建緊|behind the park~喺公園後面', 'SVA', '公園後面興建緊一所新學校。', '1:is building,is being build', 'A new school is being build behind the park.', 'being 後面用過去分詞：built。', 'building tree'],
          ['Two roads~兩條路|are being widened~擴闊緊|near the station~喺車站附近', 'SVA', '車站附近有兩條路擴闊緊。', '1:is being widened,are widening', 'Two roads is being widened near the station.', '兩條路用 are：are being widened。', 'car sign'],
          ['Your bags~你嘅行李|are being checked~檢查緊|right now~而家', 'SVM', '你嘅行李而家檢查緊。', '1:are being check,are checking', 'Your bags are checking right now.', '行李係俾人檢查：are being checked。', 'bag check'],
          ['The old bridge~嗰條舊橋|was being painted~當時髹緊油漆|when it rained~落雨嗰陣', 'SVM', '落雨嗰陣，嗰條舊橋髹緊油漆。', '1:was painting,was been painted', 'The old bridge was painting when it rained.', '橋唔會自己油漆：was being painted。', 'bridge rain']
        ] },
        { name: '需要人做', s: [
          ['This wall~呢面牆|needs~需要|painting~上油漆|this year~今年', 'SVOM', '呢面牆今年要上油漆。', '2:to paint,painted', 'This wall needs to paint this year.', '牆唔會自己做：needs painting。', 'paint home'],
          ['My shoes~我嘅鞋|need~需要|cleaning~清潔|before the party~派對之前', 'SVOM', '派對之前，我嘅鞋要清潔一下。', '2:to clean,cleaned', 'My shoes need to clean before the party.', '鞋需要人清潔：need cleaning。', 'shoe star'],
          ['The brakes~剎車|need~需要|checking~檢查|every month~每個月', 'SVOM', '剎車每個月都要檢查。', '2:to check,checked', 'The brakes need to check every month.', '剎車需要人檢查：need checking。', 'car check'],
          ['Nothing~冇嘢|needs~需要|fixing~整返|today~今日', 'SVOM', '今日冇嘢要整返。', '1:need,is needing', 'Nothing need fixing today.', 'nothing 當一樣嘢：needs。', 'check sun'],
          ['The report~嗰份報告|is~（係）|worth reading~值得睇|twice~兩次', 'SVCM', '嗰份報告值得睇兩次。', '2:worth to read,worth read', 'The report is worth to read twice.', 'worth 後面都用 ing：worth reading。', 'book star']
        ] },
        { name: '規定要咁樣', s: [
          ['Hard hats~安全帽|are to be worn~規定要戴|at all times~任何時候', 'SVM', '任何時候都要戴安全帽。', '1:are to wear,are to be wear', 'Hard hats are to wear at all times.', '帽係俾人戴：are to be worn。', 'helmet check'],
          ['This door~呢道門|is not to be opened~唔准打開|during the test~測試期間', 'SVM', '測試期間唔准打開呢道門。', '1:is not to open,is not be opened', 'This door is not be opened during the test.', 'not 後面唔好漏咗 to：is not to be opened。', 'door cross'],
          ['Visitors~訪客|are to sign~一定要簽名|at the gate~喺大門', 'SVA', '訪客一定要喺大門簽名。', '1:are sign,are to signing', 'Visitors are to signing at the gate.', 'to 後面用原形：sign。', 'pen door'],
          ['The key~鎖匙|is to be kept~規定要放|in the office~喺辦公室', 'SVA', '鎖匙規定要放喺辦公室。', '1:is to keep,is to be keep', 'The key is to keep in the office.', '鎖匙係俾人放：is to be kept。', 'key building'],
          ['Nobody~冇人|is to go~可以走|past this line~越過呢條線', 'SVA', '任何人都唔准越過呢條線。', '1:are to go,is to going', 'Nobody are to go past this line.', 'nobody 當一個人：is。', 'cross shoe']
        ] }
      ]
    },
    {
      name: '睇落點樣', shape: 'SVC', plus: 1, idea: '用眼、耳、鼻、手去感覺，後面直接放形容詞：looks calm。似一樣嘢：looks like ＋名詞。好似一成件事：looks as if ＋一句。唔太肯定：seems to。',
      ex: 0,
      cmp: [['The sea looks calmly.', 'The sea looks calm.', '係講海嘅樣，唔係講佢點樣睇，用形容詞。'], ['It looks as a dog.', 'It looks like a dog.', '似一樣嘢：looks like ＋名詞。']],
      lessons: [
        { name: '睇、聽、摸、聞', s: [
          ['The sea~大海|looks~睇落|calm~平靜|in this picture~喺呢幅畫入面', 'SVCA', '呢幅畫入面嘅大海睇落好平靜。', '2:calmly,calmness', 'The sea looks calmly in this picture.', '講海嘅樣，用形容詞：calm。', 'wave frame'],
          ['Her voice~佢嘅聲|sounds~聽起嚟|tired~攰|on the phone~喺電話入面', 'SVCA', '佢喺電話入面嘅聲聽起嚟好攰。', '1:sound,is sound', 'Her voice sound tired on the phone.', 'her voice 係一樣嘢：sounds。', 'phone sad'],
          ['This cloth~呢塊布|feels~摸起嚟|soft and warm~又軟又暖', 'SVC', '呢塊布摸起嚟又軟又暖。', '2:softly and warmly,soft and warmly', 'This cloth feels softly and warmly.', '講布嘅質感，用形容詞：soft、warm。', 'shirt heart'],
          ['The soup~嗰碗湯|smells~聞起嚟|wonderful~好香', 'SVC', '嗰碗湯好香。', '2:wonderfully,wonder', 'The soup smells wonderfully.', '講湯嘅氣味，用形容詞：wonderful。', 'bowl star'],
          ['Your plan~你嘅計劃|does not sound~聽起嚟唔|cheap~平|to me~對我嚟講', 'SVCM', '你嘅計劃聽起嚟唔平。', '1:is not sound,does not sounds', 'Your plan is not sound cheap to me.', 'sound 係動詞，用 does not。', 'money question']
        ] },
        { name: '好似一樣嘢', s: [
          ['That cloud~嗰朵雲|looks like~睇落好似|a sleeping dog~一隻瞓着嘅狗', 'SVC', '嗰朵雲好似一隻瞓着嘅狗。', '1:looks,looks as', 'That cloud looks a sleeping dog.', '好似一樣嘢，唔好漏咗 like。', 'sun dog'],
          ['The statue~嗰座雕像|looks~睇落|as if it is breathing~好似喺呼吸', 'SVC', '嗰座雕像好似喺呼吸。', '2:as if it breathing,as it is breathing', 'The statue looks as if it breathing.', 'as if 後面要完整一句：it is breathing。', 'man star'],
          ['The room~房|smells like~聞起嚟好似|fresh bread~啱啱出爐嘅麵包', 'SVC', '房入面有啱啱出爐嘅麵包香。', '1:smells,smells as', 'The room smells fresh bread.', '好似乜嘢氣味：smells like。', 'home bowl'],
          ['You~你|look~睇落|as though you need a holiday~好似需要放假', 'SVC', '你睇落需要放個假。', '2:as you need a holiday,as though you needing a holiday', 'You look as though you needing a holiday.', 'as though 後面都係完整一句。', 'sad plane'],
          ['Today~今日|feels like~感覺好似|the first day of spring~春天嘅第一日', 'SVC', '今日感覺好似春天嘅第一日。', '1:feels,feel like', 'Today feel like the first day of spring.', 'today 當一樣嘢：feels。', 'leaf sun']
        ] },
        { name: '好似係', s: [
          ['The colours~嗰啲顏色|seem to move~好似喺動|at night~夜晚', 'SVM', '嗰啲顏色到咗夜晚好似會動。', '1:seems to move,seem moving', 'The colours seem moving at night.', 'seem 後面用 to ＋原形：seem to move。', 'paint moon'],
          ['The artist~嗰位畫家|seems to be~好似係|angry about something~為某件事嬲', 'SVC', '嗰位畫家好似嬲緊啲嘢。', '1:seems be,seem to be', 'The artist seems be angry about something.', 'seem 同 be 中間要有 to。', 'paint angry'],
          ['There~（有）|seems to be~好似有|a mistake in the title~標題有錯字', 'SVC', '標題好似有個錯處。', '1:seems be,seem to be', 'There seems be a mistake in the title.', '好似有：there seems to be。', 'question book'],
          ['The painting~嗰幅畫|appears to be~睇嚟係|a copy~複製品', 'SVC', '嗰幅畫睇嚟係複製品。', '1:appears be,is appear to be', 'The painting is appear to be a copy.', 'appear 自己就係動詞，前面唔使 is。', 'frame question'],
          ['Nobody~冇人|seems to know~好似知|who painted it~係邊個畫嘅', 'SVN', '好似冇人知係邊個畫嘅。', '1:seem to know,seems know', 'Nobody seem to know who painted it.', 'nobody 當一個人：seems。', 'people question']
        ] }
      ]
    },
    {
      name: '前因後果', shape: 'SVO', plus: 1, idea: '課本解釋一件事，常用「動詞＋細字」做箭咀。向前：leads to、results in。向後：is caused by、comes from。拆開睇：is made up of。要睇佢：depends on。',
      ex: 0,
      cmp: [['The rain resulted the flood.', 'The rain resulted in the flood.', '帶嚟乜嘢，唔好漏咗細字 in。'], ['The answer depends of the time.', 'The answer depends on the time.', '要睇乜嘢：depends on。']],
      lessons: [
        { name: '箭咀向前、向後', s: [
          ['Heat~熱力|turns~令…變|ice~冰|into water~成水', 'SVOA', '熱力令冰變成水。', '3:to water,in water', 'Heat turns ice in water.', '變成乜嘢：turn … into。', 'sun drop'],
          ['Smoking~吸煙|can lead to~可以導致|serious illness~嚴重嘅病', 'SVO', '吸煙可以導致嚴重嘅病。', '1:can lead,can leads to', 'Smoking can leads to serious illness.', 'can 後面用原形：lead to。', 'smoke bed'],
          ['The accident~嗰次意外|resulted in~帶嚟咗|three small changes~三個細改變', 'SVO', '嗰次意外帶嚟咗三個細改變。', '1:resulted,resulted from', 'The accident resulted three small changes.', '帶嚟乜嘢：resulted in。', 'car list'],
          ['His pain~佢嘅痛|comes from~嚟自|sitting too long~坐得太久', 'SVO', '佢嘅痛係因為坐得太久。', '2:sit too long,to sit too long', 'His pain comes from sit too long.', 'from 後面嘅動詞加 ing：sitting。', 'chair clock'],
          ['Most floods here~呢度大部分水災|are caused by~係由…引起|heavy rain~大雨', 'SVO', '呢度嘅水災大多由大雨引起。', '1:are cause by,caused by', 'Most floods here are cause by heavy rain.', '俾引起：are caused by，要有 d。', 'rain home']
        ] },
        { name: '拆開嚟睇', s: [
          ['Water~水|is made up of~由…組成|two gases~兩種氣體', 'SVO', '水由兩種氣體組成。', '1:is make up of,made up of', 'Water is make up of two gases.', '由乜嘢組成：is made up of。', 'drop flask'],
          ['The year~一年|is divided into~分成|four seasons~四個季節', 'SVO', '一年分成四個季節。', '1:is divided to,is divide into', 'The year is divide into four seasons.', '俾分成：is divided into。', 'calendar leaf'],
          ['This group~呢類|includes~包括|cats, lions and tigers~貓、獅子同老虎', 'SVO', '呢類包括貓、獅子同老虎。', '1:is include,include', 'This group is include cats, lions and tigers.', 'include 自己就係動詞，前面唔使 is。', 'list dog'],
          ['Every cell~每個細胞|contains~含有|a tiny map of you~一張你嘅細地圖', 'SVO', '每個細胞入面都有一張你嘅細地圖。', '1:is contain,contain', 'Every cell contain a tiny map of you.', 'every 後面當一個：contains。', 'lens map'],
          ['The skin~皮膚|is known as~叫做|the largest organ~最大嘅器官', 'SVO', '皮膚叫做最大嘅器官。', '1:is know as,known as', 'The skin is know as the largest organ.', '叫做：is known as。', 'man heart']
        ] },
        { name: '要睇乜嘢', s: [
          ['The answer~答案|depends on~要睇|the temperature~溫度', 'SVO', '答案要睇溫度。', '1:depends of,is depend on', 'The answer is depend on the temperature.', 'depend 自己就係動詞：depends on。', 'question sun'],
          ['The story~嗰個故事|is based on~係根據|real events~真實事件', 'SVO', '嗰個故事係根據真實事件寫嘅。', '1:is based in,is base on', 'The story is base on real events.', '根據乜嘢：is based on。', 'book globe'],
          ['This theory~呢個理論|explains~解釋|why the sky is blue~天空點解係藍色', 'SVN', '呢個理論解釋天空點解係藍色。', '2:why is the sky blue,why the sky blue', 'This theory explains why is the sky blue.', '唔係問題，is 唔使調前。', 'sun book'],
          ['Plants~植物|rely on~靠|sunlight~陽光|for energy~攞到能量', 'SVOM', '植物靠陽光攞到能量。', '1:rely in,are rely on', 'Plants are rely on sunlight for energy.', 'rely 自己就係動詞：rely on。', 'leaf sun'],
          ['The result~結果|has nothing to do with~同…無關|luck~運氣', 'SVO', '結果同運氣無關。', '1:has nothing to do,is nothing to do with', 'The result has nothing to do luck.', '同乜嘢無關，最後要有 with。', 'cross star']
        ] }
      ]
    },
    {
      name: '應承同否認', shape: 'SVO', plus: 1, idea: '講嘢嘅動詞，後面跟乜嘢有習慣。未做嘅事多數用 to：promise to、refuse to。做過嘅事多數用 ing：deny doing、admit doing。怪人、叫人，再睇細字。',
      ex: 0,
      cmp: [['She promised cutting taxes.', 'She promised to cut taxes.', '應承嘅事仲未做，用 to。'], ['He denied to take the money.', 'He denied taking the money.', '否認一件已經發生嘅事，用 ing。']],
      lessons: [
        { name: '未做嘅：to', s: [
          ['She~佢|promised to cut~應承減|taxes~稅', 'SVO', '佢應承減稅。', '1:promised cutting,promised cut', 'She promised cutting taxes.', '仲未做嘅事：promise to。', 'woman money'],
          ['The mayor~市長|refused to answer~拒絕答|the question~嗰個問題', 'SVO', '市長拒絕答嗰個問題。', '1:refused answering,refused answer', 'The mayor refused answering the question.', '拒絕去做：refuse to。', 'man mic'],
          ['Both sides~雙方|agreed to meet~同意見面|next week~下星期', 'SVM', '雙方同意下星期見面。', '1:agreed meeting,agreed to meeting', 'Both sides agreed to meeting next week.', 'to 後面用原形：meet。', 'people calendar'],
          ['He~佢|threatened to leave~威脅要離開|the party~嗰個政黨', 'SVO', '佢威脅要退出嗰個政黨。', '1:threatened leaving,threatened leave', 'He threatened leaving the party.', '威脅要做，仲未做：threaten to。', 'angry door'],
          ['They~佢哋|failed to win~贏唔到|a single seat~一個議席', 'SVO', '佢哋一個議席都贏唔到。', '1:failed winning,failed win', 'They failed winning a single seat.', '未可以做到：fail to。', 'sad chair']
        ] },
        { name: '做過嘅：ing', s: [
          ['He~佢|denied taking~否認攞咗|the money~嗰筆錢', 'SVO', '佢否認攞咗嗰筆錢。', '1:denied to take,denied take', 'He denied to take the money.', '否認做過嘅事：deny ＋ ing。', 'man money'],
          ['She~佢|admitted making~承認犯咗|a mistake~一個錯', 'SVO', '佢承認犯咗一個錯。', '1:admitted to make,admitted make', 'She admitted to make a mistake.', '承認做過嘅事：admit ＋ ing。', 'woman cross'],
          ['The team~嗰隊人|considered changing~考慮過改|its name~佢嘅名字', 'SVO', '嗰隊人考慮過改名。', '1:considered to change,considered change', 'The team considered to change its name.', '考慮做唔做：consider ＋ ing。', 'people pen'],
          ['You~你|cannot avoid paying~避免唔到交|tax~稅', 'SVO', '你避免唔到交稅。', '1:cannot avoid to pay,cannot avoid pay', 'You cannot avoid to pay tax.', '避免做一件事：avoid ＋ ing。', 'money card'],
          ['We~我哋|suggest voting~建議投票|early in the morning~一大早', 'SVM', '我哋建議一大早去投票。', '1:suggest to vote,suggest vote', 'We suggest to vote early in the morning.', '建議做一件事：suggest ＋ ing。', 'vote clock']
        ] },
        { name: '叫人做、怪人', s: [
          ['She~佢|urged~力勸|people~大家|to vote~去投票', 'SVON', '佢力勸大家去投票。', '3:voting,vote', 'She urged people voting.', '勸人去做：urge someone to。', 'woman vote'],
          ['They~佢哋|accused~指控|him~佢|of lying~講大話', 'SVOM', '佢哋指控佢講大話。', '3:to lie,for lying', 'They accused him to lie.', '指控人做過乜嘢：accuse … of ＋ ing。', 'people angry'],
          ['The poll~民調|persuaded~說服咗|him~佢|to try again~再試一次', 'SVON', '民調說服咗佢再試一次。', '3:trying again,try again', 'The poll persuaded him trying again.', '說服人去做：persuade someone to。', 'graph man'],
          ['They~佢哋|blamed~歸咎喺|the rain~大雨|for the low turnout~投票率低', 'SVOM', '佢哋將投票率低歸咎喺大雨。', '3:of the low turnout,to the low turnout', 'They blamed the rain of the low turnout.', '怪邊個＋為咗乜嘢：blame … for。', 'rain vote'],
          ['Reporters~記者|warned~警告|us~我哋|not to trust the numbers~唔好相信嗰啲數字', 'SVON', '記者警告我哋唔好相信嗰啲數字。', "3:to not trusting the numbers,don't trust the numbers", "Reporters warned us don't trust the numbers.", '叫人唔好做：not to ＋動詞。', 'news graph']
        ] }
      ]
    },
    {
      name: '到嗰陣', shape: 'MSV', plus: 1, idea: '企喺將來望返轉頭。到嗰陣已經做好：will have ＋過去分詞。到嗰陣正喺度做：will be ＋ ing。先搵「到幾時」：by 2050、this time tomorrow、by the time。',
      ex: 0,
      cmp: [['By 2050, the ice will melt already.', 'By 2050, the ice will have melted.', '到嗰陣「已經」做完：will have ＋過去分詞。'], ['By the time you will arrive, we will be ready.', 'By the time you arrive, we will be ready.', 'by the time 後面，唔使 will。']],
      lessons: [
        { name: '到嗰陣已經', s: [
          ['By 2050,~到 2050 年|the ice~嗰啲冰|will have melted~將會已經融化', 'MSV', '到 2050 年，嗰啲冰已經融晒。', '2:will have melt,will has melted', 'By 2050, the ice will have melt.', 'have 後面用過去分詞：melted。', 'sun snow'],
          ['By Friday,~到星期五|we~我哋|will have planted~將會已經種喇|a hundred trees~一百棵樹', 'MSVO', '到星期五，我哋會已經種咗一百棵樹。', '2:will have plant,will been planted', 'By Friday, we will have plant a hundred trees.', 'have 後面用過去分詞：planted。', 'tree calendar'],
          ['The rain~嗰場雨|will have stopped~將會已經停喇|by noon~到中午', 'SVM', '到中午，雨應該已經停喇。', '1:will have stop,will has stopped', 'The rain will has stopped by noon.', 'will 後面用原形：have。', 'rain clock'],
          ['By then,~到嗰陣|half the town~半個鎮嘅人|will have left~將會已經離開', 'MSV', '到嗰陣，半個鎮嘅人會已經離開。', '2:will have leave,will had left', 'By then, half the town will have leave.', 'leave 嘅過去分詞係 left。', 'people car'],
          ['She~佢|will not have finished~將會仲未做完|by tomorrow~到聽日', 'SVM', '到聽日，佢都係做唔完。', '1:will not have finish,will not had finished', 'She will not have finish by tomorrow.', 'have 後面用過去分詞：finished。', 'woman clock']
        ] },
        { name: '到嗰陣正喺度', s: [
          ['This time tomorrow,~聽日呢個時候|we~我哋|will be flying~會正喺度飛|over the sea~喺海上', 'MSVA', '聽日呢個時候，我哋正喺度海上飛。', '2:will flying,will be fly', 'This time tomorrow, we will flying over the sea.', '到嗰陣正喺度做：will be flying。', 'plane wave'],
          ['In ten years,~十年之後|most cars~大部分車|will be running~會正喺度行走|on batteries~靠電池', 'MSVM', '十年之後，大部分車會用電池行走。', '2:will running,will be run', 'In ten years, most cars will be run on batteries.', 'be 後面加 ing：running。', 'car clock'],
          ['I~我|will be sleeping~會正喺度瞓覺|when you arrive~你到嗰陣', 'SVM', '你到嗰陣，我會瞓緊覺。', '1:will sleeping,will be sleep', 'I will sleeping when you arrive.', '中間唔好漏咗 be。', 'bed door'],
          ['The farmers~農夫|will be praying~會祈求|for rain~落雨', 'SVM', '農夫會祈求落雨。', '1:will be pray,will praying', 'The farmers will be pray for rain.', 'be 後面加 ing：praying。', 'man rain'],
          ['Who~邊個|will be watching~會望住|the children~細路', 'SVO', '邊個會望住細路？', '1:will watching,will be watch', 'Who will watching the children?', '中間唔好漏咗 be。', 'baby question']
        ] },
        { name: '等到嗰陣', s: [
          ['By the time you get home,~等到你返到屋企|dinner~晚飯|will be~會係|ready~準備好', 'MSVC', '等到你返到屋企，晚飯就準備好喇。', '0:By the time you will get home;,By the time you getting home;', 'By the time you will get home, dinner will be ready.', 'by the time 後面，唔使 will。', 'home bowl'],
          ['By the time the boat came,~等到船嚟咗|the island~嗰個島|had disappeared~已經消失喇', 'MSV', '等到船嚟咗，嗰個島已經消失喇。', '2:had disappear,has disappeared', 'By the time the boat came, the island had disappear.', 'had 後面用過去分詞：disappeared。', 'boat wave'],
          ['The trees~嗰啲樹|will be~會係|taller than the house~比屋高|by the time I retire~等到我退休', 'SVCM', '等到我退休，嗰啲樹會比屋仲高。', '3:by the time I will retire,by the time I retiring', 'The trees will be taller than the house by the time I will retire.', 'by the time 後面，唔使 will。', 'tree home'],
          ['Once it starts,~一旦開始|nobody~冇人|can stop~可以停止|it~佢', 'MSVO', '一旦開始，就冇人可以停止佢。', '0:Once it will start;,Once it starting;', 'Once it will start, nobody can stop it.', 'once 後面，都唔使 will。', 'wave cross'],
          ['Until the storm ends,~直到風暴完咗|the gates~水閘|will stay~會保持|open~打開', 'MSVC', '風暴完咗之前，水閘會一直打開。', '0:Until the storm will end;,Until the storm ending;', 'Until the storm will end, the gates will stay open.', 'until 後面，都唔使 will。', 'rain door']
        ] }
      ]
    },
    {
      name: '推測以前', shape: 'SVA', plus: 1, idea: '件事已經發生，你冇見到，只可以推測。must have：一定係。may have、might have：可能係。cannot have：冇可能。should have：應該已經。後面一定係過去分詞。',
      ex: 0,
      cmp: [['The signal must come from a ship last night.', 'The signal must have come from a ship.', '推測以前嘅事：must have ＋過去分詞。'], ['They should land by now.', 'They should have landed by now.', '到而家應該已經做咗：should have ＋過去分詞。']],
      lessons: [
        { name: '一定係、冇可能', s: [
          ['The signal~嗰個信號|must have come~一定係嚟自|from a ship~一艘船', 'SVA', '嗰個信號一定係嚟自一艘船。', '1:must have came,must has come', 'The signal must have came from a ship.', 'come 嘅過去分詞仍然係 come。', 'wifi boat'],
          ['Someone~有人|must have left~一定係留低咗|the light on~亮住嘅燈', 'SVO', '一定係有人唔記得咗熄燈。', '1:must have leave,must had left', 'Someone must have leave the light on.', 'leave 嘅過去分詞係 left。', 'light question'],
          ['They~佢哋|cannot have known~冇可能知|about the crack~嗰條裂縫', 'SVM', '佢哋冇可能知嗰條裂縫。', '1:cannot have knew,cannot has known', 'They cannot have knew about the crack.', 'know 嘅過去分詞係 known。', 'people question'],
          ['It~（天氣）|must have been~一定係|very cold~好凍|out there~喺出面', 'SVCA', '出面當時一定好凍。', '1:must have be,must has been', 'It must have be very cold out there.', 'be 嘅過去分詞係 been。', 'snow star'],
          ['She~佢|cannot have seen~冇可能見到|the sign~嗰個告示', 'SVO', '佢冇可能睇到嗰個告示。', '1:cannot have saw,cannot has seen', 'She cannot have saw the sign.', 'see 嘅過去分詞係 seen。', 'woman sign']
        ] },
        { name: '可能係', s: [
          ['A small rock~一嚿細石|may have hit~可能撞到|the window~嗰扇窗', 'SVO', '可能有一嚿細石撞到嗰扇窗。', '1:may have hitted,may has hit', 'A small rock may has hit the window.', 'may 後面用原形：have。', 'window star'],
          ['The crew~船員|might have lost~可能唔見咗|the map~地圖', 'SVO', '船員可能唔見咗地圖。', '1:might have lose,might had lost', 'The crew might have lose the map.', 'lose 嘅過去分詞係 lost。', 'people map'],
          ['Water~水|may have flowed~可能流過|here~呢度|long ago~好耐之前', 'SVAM', '好耐之前，呢度可能有水流過。', '1:may have flow,may has flowed', 'Water may have flow here long ago.', 'have 後面用過去分詞：flowed。', 'drop clock'],
          ['He~佢|could have pressed~可能撳咗|the wrong button~錯嘅掣', 'SVO', '佢可能撳錯咗掣。', '1:could have press,could has pressed', 'He could have press the wrong button.', 'have 後面用過去分詞：pressed。', 'man question'],
          ['You~你|may have heard~可能聽過|this story~呢個故事|before~以前', 'SVOM', '呢個故事你可能聽過。', '1:may have hear,may had heard', 'You may have hear this story before.', 'hear 嘅過去分詞係 heard。', 'ear book']
        ] },
        { name: '應該已經、本來會', s: [
          ['They~佢哋|should have landed~應該已經降落|by now~到而家', 'SVM', '佢哋而家應該已經降落喇。', '1:should have land,should has landed', 'They should have land by now.', 'have 後面用過去分詞：landed。', 'plane clock'],
          ['The letter~嗰封信|should have arrived~應該已經到喇|yesterday~尋日', 'SVM', '嗰封信尋日就應該到咗。', '1:should have arrive,should arrived', 'The letter should arrived yesterday.', '中間唔好漏咗 have。', 'letter calendar'],
          ['It~（件事）|could have been~本來可以係|much worse~弊得多', 'SVC', '本來可能更加弊。', '1:could have be,could has been', 'It could have be much worse.', 'be 嘅過去分詞係 been。', 'sad check'],
          ['Without the net,~如果冇嗰張網|nineteen men~十九個人|would have died~本來會死', 'MSV', '如果冇嗰張網，十九個人一早喪命。', '2:would have die,would had died', 'Without the net, nineteen men would had died.', 'would 後面用原形：have。', 'bridge man'],
          ['Nobody~冇人|could have done~本來可以做|it~呢件事|better~更好', 'SVOM', '冇人可以做得更好。', '1:could have did,could has done', 'Nobody could have did it better.', 'do 嘅過去分詞係 done。', 'trophy star']
        ] }
      ]
    },
    /* 第十一程「看穿」 */
    {
      name: '夠、太、多至', shape: 'SVCM', plus: 1, idea: '夠大，可以裝下：big enough to。太熱，唔可以飲：too hot to，意思已經係「唔可以」，唔使再加 not。睇價錢仲要睇數字前面嘅細字：up to 係最多，from 係最少。',
      ex: 0,
      cmp: [['The bag is enough big.', 'The bag is big enough.', '「夠」跟喺形容詞後面：big enough。'], ['The tea is too hot to not drink.', 'The tea is too hot to drink.', 'too…to 本身已經係「太…唔可以」。']],
      lessons: [
        { name: '夠…可以', s: [
          ['This bag~呢個袋|is~（係）|light enough~夠輕|to carry all day~可以攞成日', 'SVCM', '呢個袋夠輕，可以攞成日。', '2:enough light,light too', 'This bag is enough light to carry all day.', 'enough 放喺形容詞後面：light enough。', 'bag check'],
          ['The box~嗰個盒|is~（係）|big enough~夠大|for three cakes~放三個蛋糕', 'SVCM', '嗰個盒夠大，放得下三個蛋糕。', '2:enough big,big too', 'The box is enough big for three cakes.', '先講大，再講夠：big enough。', 'gift star'],
          ['We~我哋|do not have~冇|enough time~足夠時間|to cook~煮飯', 'SVOM', '我哋冇足夠時間煮飯。', '2:time too,enough times', 'We do not have enough times to cook.', '名詞相反：enough 放前面，enough time。', 'clock bowl'],
          ['Her son~佢嘅仔|is~（係）|old enough~年紀夠大|to vote~可以投票', 'SVCM', '佢嘅仔夠年齡投票喇。', '2:enough old,old too', 'Her son is enough old to vote.', '形容詞喺前：old enough。', 'man vote'],
          ['The steps~嗰啲步驟|were~（係）|clear enough~夠清楚|for a child to follow~連細路都跟得上', 'SVCM', '嗰啲步驟夠清楚，連細路都跟得上。', '3:for a child follow,a child to follow', 'The steps were clear enough for a child follow.', '邊個做，用 for ＋人，再用 to ＋動詞。', 'list kid']
        ] },
        { name: '太…唔可以', s: [
          ['The coffee~嗰杯咖啡|is~（係）|too hot~太熱|to drink~唔可以飲', 'SVCM', '嗰杯咖啡太熱，唔可以飲。', '3:to not drink,not to drink', 'The coffee is too hot to not drink.', 'too…to 已經有「唔可以」，唔使加 not。', 'cup fire'],
          ['It~（呢件事）|is~（係）|never too late~永遠唔會太遲|to learn~去學', 'SVCM', '學習永遠唔會太遲。', '3:learn,learning', 'It is never too late learn.', 'too late 後面用 to ＋動詞。', 'clock book'],
          ['This sofa~呢張沙發|is~（係）|too wide~太闊|to go through the door~穿過嗰道門', 'SVCM', '呢張沙發太闊，過唔到門。', '2:enough wide,very wide', 'This sofa is very wide to go through the door.', '「太…唔可以」用 too，very 只係「好」。', 'chair door'],
          ['He~佢|spoke~講嘢|too fast~太快|for me to understand~我聽唔明白', 'SVMM', '佢講得太快，我聽唔明白。', '3:for me understand,me to understand', 'He spoke too fast for me understand.', '邊個唔明白，用 for me，再用 to。', 'man question'],
          ['This price~呢個價錢|is~（係）|too good~太好|to be true~唔好似係真嘅', 'SVCM', '呢個價錢好得唔好似真嘅。', '3:to true,be true', 'This price is too good to true.', 'true 係形容詞，前面要有 be。', 'money question']
        ] },
        { name: '多至、低至', s: [
          ['You~你|can save~可以省|up to half~最多一半|this week~呢個星期', 'SVOM', '呢個星期最多可以省一半。', '2:up half,at least half', 'You can save up half this week.', '「最多」係 up to，可能少好多。', 'money calendar'],
          ['Tickets~票價|start~由…開始|from as low as nine dollars~低至九元', 'SVM', '票價低至九元起。', '2:from as low nine dollars,from low as nine dollars', 'Tickets start from as low nine dollars.', '低至：as low as，前後都有 as。', 'ticket money'],
          ['The app~嗰個應用程式|costs~要|no more than a cup of tea~不過一杯茶嘅錢', 'SVO', '嗰個應用程式嘅價錢不過一杯茶。', '2:not more a cup of tea,no more that a cup of tea', 'The app costs no more that a cup of tea.', '唔超過：no more than。', 'phone cup'],
          ['At least two hundred people~最少二百人|waited~等候|outside the shop~喺舖頭外面', 'SVA', '最少二百人喺舖頭外面等候。', '0:At less two hundred people,At last two hundred people', 'At last two hundred people waited outside the shop.', '最少：at least。at last 係「終於」。', 'people shop'],
          ['Delivery~送貨|takes~需要|at most three days~最多三日', 'SVM', '送貨最多需要三日。', '2:at more three days,most three days', 'Delivery takes at more three days.', '最多：at most。', 'box calendar']
        ] }
      ]
    },
    {
      name: '真定假', shape: 'SVO', plus: 1, idea: '仲未知係咪真：whether。查完，結果係咁樣：turn out to be，或者 It turns out that。冇根據：there is no evidence that。跟大家想嘅相反：contrary to。',
      ex: 0,
      cmp: [['Nobody knows that the story is true.', 'Nobody knows whether the story is true.', '仲未知係真定假，用 whether。'], ['The photo turned out be fake.', 'The photo turned out to be fake.', '「原來係」要成塊記：turned out to be。']],
      lessons: [
        { name: '係咪真嘅', s: [
          ['Nobody~冇人|knows~知|whether the story is true~嗰個故事係咪真嘅', 'SVO', '冇人知嗰個故事係咪真嘅。', '2:that the story is true,whether is the story true', 'Nobody knows whether is the story true.', 'whether 後面先講主角：the story is。', 'people question'],
          ['I~我|asked~問咗|whether the photo was real~嗰張照片係咪真嘅', 'SVO', '我問咗嗰張照片係咪真嘅。', '2:was the photo real,that the photo was real', 'I asked was the photo real.', '句子入面問，用 whether，次序唔倒轉。', 'photo question'],
          ['It~（呢件事）|is not clear~唔清楚|whether he said this~佢有冇講過呢句話', 'SVO', '佢有冇講過呢句話，並唔清楚。', '2:that did he say this,whether did he say this', 'It is not clear whether did he say this.', 'whether 後面唔使 did：he said。', 'speech question'],
          ['Check~核對|whether the date is right~日期啱唔啱|before you share it~喺你分享之前', 'VOM', '分享之前，先核對日期啱唔啱。', '1:what the date is right,is the date right', 'Check is the date right before you share it.', '對或者唔啱，兩個可能：whether。', 'calendar check'],
          ['Whether it is true~係真定假|does not matter~唔重要|to them~對佢哋嚟講', 'SVM', '係真定假，佢哋並唔在乎。', '0:That is it true,Whether is it true', 'Whether is it true does not matter to them.', '成件事做主角：Whether it is true。', 'people money']
        ] },
        { name: '原來係', s: [
          ['The photo~嗰張照片|turned out~原來|to be fake~係假嘅', 'SVC', '嗰張照片原來係假嘅。', '2:be fake,to fake', 'The photo turned out be fake.', 'turn out 後面用 to be。', 'photo cross'],
          ['It~（結果）|turned out~原來|that the letter was a joke~嗰封信係開玩笑', 'SVO', '原來嗰封信只係開玩笑。', '1:turned,was turned out', 'It was turned out that the letter was a joke.', '「原來」用主動：It turned out that。', 'letter smile'],
          ['The doctor on the poster~海報上嘅醫生|turned out~原來|to be an actor~係一個演員', 'SVC', '海報上嘅醫生原來係演員。', '1:turned,turned up', 'The doctor on the poster turned up to be an actor.', 'turn up 係「出現」，turn out 先係「原來」。', 'man film'],
          ['The strange news~嗰個奇怪嘅消息|turned out~原來|to be true~係真嘅|after all~終究', 'SVCM', '嗰個奇怪嘅消息，原來係真嘅。', '2:be true,being true', 'The strange news turned out being true after all.', '原來係：turned out to be。', 'news check'],
          ['It~（結果）|turns out~原來|that fish can hear~魚聽得見聲', 'SVO', '原來魚係聽得見聲嘅。', '2:fish that can hear,that can fish hear', 'It turns out that can fish hear.', 'that 後面照平常嘅次序：fish can hear。', 'fish ear']
        ] },
        { name: '有冇證據', s: [
          ['There~（有）|is no evidence~冇證據|that this tea burns fat~證明呢種茶會減脂肪', 'SVO', '冇證據證明呢種茶會減脂肪。', '1:is not evidence,are no evidences', 'There is not evidence that this tea burns fat.', '冇證據：no evidence。', 'cup cross'],
          ['Contrary to popular belief,~跟大家想嘅相反|bats~蝙蝠|are not~唔係|blind~盲嘅', 'MSVC', '跟大家想嘅相反，蝙蝠並唔係盲嘅。', '0:Contrary popular belief;,Contrary from popular belief;', 'Contrary popular belief, bats are not blind.', '相反：contrary to，唔好漏咗 to。', 'moon ear'],
          ['According to the museum,~根據博物館所講|the painting~嗰幅畫|is~係|a copy~複製品', 'MSVC', '博物館講，嗰幅畫係複製品。', '0:According the museum;,Accord to the museum;', 'According the museum, the painting is a copy.', '邊個講嘅：according to ＋人或者機構。', 'frame building'],
          ['We~我哋|found~搵到|little proof~好少證據|that he was there~證明佢在場', 'SVON', '我哋搵唔到乜嘢證據證明佢在場。', '2:a little proof,few proof', 'We found few proof that he was there.', 'proof 唔可以逐個數：little proof，差唔多冇。', 'lens cross'],
          ['The whole claim~成個講法|is based~建基|on one old photo~喺一張舊照片上', 'SVA', '成個講法只靠一張舊照片。', '1:bases,is basing', 'The whole claim is basing on one old photo.', '「建基喺」係被動：is based on。', 'photo lens']
        ] }
      ]
    },
    {
      name: '無論點樣', shape: 'MSV', plus: 1, idea: '無論幾努力：no matter how hard。無論乜嘢、邊個、邊度：whatever、whoever、wherever。辯論時先俾一步：It is true that…，後面嘅 but 先係真正想講嘅話。',
      ex: 0,
      cmp: [['No matter how I try hard, it fails.', 'No matter how hard I try, it fails.', 'how 後面緊要貼「幾努力」：how hard。'], ['Even it rains, the match will go ahead.', 'Even if it rains, the match will go ahead.', '「就算」要兩個字一齊：even if。']],
      lessons: [
        { name: '無論多…', s: [
          ['No matter how hard I push,~無論我幾大力推|the door~嗰道門|will not open~唔會開', 'MSV', '無論我幾大力推，嗰道門都唔開。', '0:No matter how I push hard;,No matter hard I push;', 'No matter how I push hard, the door will not open.', 'how 同 hard 要黏喺一齊：how hard。', 'door cross'],
          ['No matter what you say,~無論你話乜嘢|he~佢|will not listen~唔會聽', 'MSV', '無論你話乜嘢，佢都唔會聽。', '0:No matter you say what;,No matter what do you say;', 'No matter what do you say, he will not listen.', 'what 後面唔倒轉：what you say。', 'speech cross'],
          ['Never give~唔好俾|the code~密碼|to anyone~俾任何人|no matter who calls~無論邊個打嚟', 'VONM', '無論邊個打嚟，都唔好講出密碼。', '3:no matter calls who,no matter who is call', 'Never give the code to anyone no matter calls who.', '先講邊個，再講做乜嘢：who calls。', 'phone key'],
          ['She~佢|smiles~微笑|no matter how tired she is~無論佢多攰', 'SVM', '無論幾攰，佢都面帶笑容。', '2:no matter how is she tired,no matter how she is tired', 'She smiles no matter how is she tired.', 'how 緊貼形容詞：how tired she is。', 'smile zzz'],
          ['No matter where you live,~無論你住喺邊度|rent~租金|is going up~上升緊', 'MSV', '無論住喺邊度，租金都升緊。', '0:No matter where do you live;,No matter you live where;', 'No matter you live where, rent is going up.', '先講邊度：where you live。', 'home graph']
        ] },
        { name: 'ever 家族', s: [
          ['Whatever you decide,~無論你決定乜嘢|I~我|will help~會幫手|you~你', 'MSVO', '無論你決定點樣，我都會幫你。', '0:What you decide;,Whatever do you decide;', 'Whatever do you decide, I will help you.', 'whatever 後面唔倒轉：you decide。', 'hand check'],
          ['However small the room is,~無論房幾細|it~佢|needs~需要|a window~一道窗', 'MSVO', '無論房幾細，都要有窗。', '0:However the room is small;,However small is the room;', 'However the room is small, it needs a window.', 'however 緊貼形容詞：however small。', 'home sun'],
          ['Whoever wins,~無論邊個勝出|prices~物價|will rise~都會升', 'MSV', '無論邊個勝出，物價都會升。', '0:Who wins;,Whoever win;', 'Whoever win, prices will rise.', 'whoever 當一個人：wins。', 'vote graph'],
          ['You~你|can sit~可以坐|wherever you like~你鍾意嘅任何地方', 'SVA', '你鍾意坐邊度都可以。', '2:where you ever like,wherever do you like', 'You can sit wherever do you like.', 'wherever 後面唔使 do。', 'chair smile'],
          ['Call~打俾|me~我|whenever you need help~每當你需要幫手', 'VOM', '需要幫手，隨時打俾我。', '2:whenever do you need help,when ever need you help', 'Call me whenever do you need help.', 'whenever 後面照平常次序：you need。', 'phone heart']
        ] },
        { name: '先俾一步', s: [
          ['It is true~冇錯|that cars are fast,~車好快|but they fill our streets~但係佢哋塞滿街道', 'MMM', '冇錯，車好快，但係佢哋塞滿咗街道。', '2:so they fill our streets,because they fill our streets', 'It is true that cars are fast, because they fill our streets.', '先俾一步，再用 but 轉彎。', 'car people'],
          ['Of course it costs money,~梗係，呢樣要使錢|but doing nothing~但係乜嘢都唔做|costs~花費|more~更多', 'MSVO', '梗係要使錢，但係乜嘢都唔做會花更多。', '1:but do nothing,but to doing nothing', 'Of course it costs money, but do nothing costs more.', '「乜嘢都唔做」當主角：doing nothing。', 'money scale'],
          ['Even if it rains,~就算落雨|the match~比賽|will go ahead~照樣舉行', 'MSV', '就算落雨，比賽都照樣舉行。', '0:Even it rains;,Even if it will rain;', 'Even it rains, the match will go ahead.', '「就算」係 even if，兩個字都要。', 'rain ball'],
          ['He~佢|may be~可能係|young,~後生|but he knows the job~但係佢明呢份工作', 'SVCM', '佢可能後生，但係佢識得做。', '1:may to be,may is', 'He may is young, but he knows the job.', 'may 後面用原形：may be。', 'man star'],
          ['I~我|still disagree,~定係唔同意|although you have a point~雖然你講得有道理', 'SVM', '你講得有道理，不過我都係唔同意。', '2:although but you have a point,despite you have a point', 'I still disagree, despite you have a point.', 'although 後面係完整一句，唔使再加 but。', 'speech cross']
        ] }
      ]
    },
    {
      name: '呢個人嘅一生', shape: 'MSVO', plus: 1, idea: '寫人物鍾意將先發生嘅事放最前：Having lost his job。爭先後：the first woman to fly。講到將來嘅事，但嗰個將來已經過去：would later become。後來更進一步：went on to。',
      ex: 0,
      cmp: [['Having lose his job, he opened a cafe.', 'Having lost his job, he opened a cafe.', 'having 後面用過去分詞：lost。'], ['She was the first woman flying there.', 'She was the first woman to fly there.', '第一個做呢件事嘅：the first … to。']],
      lessons: [
        { name: '做完呢件，再做嗰件', s: [
          ['Having lost his job,~失去工作之後|he~佢|opened~開咗|a tiny cafe~一間細咖啡舖頭', 'MSVO', '失去工作之後，佢開咗一間細咖啡舖頭。', '0:Having lose his job;,Have lost his job;', 'Having lose his job, he opened a tiny cafe.', 'having 後面用過去分詞：lost。', 'cup door'],
          ['Having read the letter,~讀完嗰封信|she~佢|sat down~坐低咗', 'MSV', '讀完嗰封信，佢坐低咗。', '0:Having reading the letter;,Had read the letter;', 'Having reading the letter, she sat down.', 'having ＋ 過去分詞：read。', 'letter chair'],
          ['Having no money,~因為冇錢|they~佢哋|walked~行路|home~返屋企', 'MSVA', '佢哋冇錢，唯有行路返屋企。', '0:Having not money;,Have no money;', 'Having not money, they walked home.', '冇錢：having no money。', 'money shoe'],
          ['Born in a village,~喺村莊出世|she~佢|dreamed~夢想|of the sea~大海', 'MSVO', '佢喺村莊出世，一直夢想住大海。', '0:Bearing in a village;,Was born in a village;', 'Was born in a village, she dreamed of the sea.', '放喺最前時只用 Born，唔使 was。', 'home wave'],
          ['Having never seen snow,~從來冇見過雪|the children~班細路|ran outside~跑咗出去', 'MSV', '班細路從來冇見過雪，即刻跑咗出去。', '0:Having never saw snow;,Never having see snow;', 'Having never saw snow, the children ran outside.', '見過：seen，唔係 saw。', 'snow kid']
        ] },
        { name: '第一個、最後一個', s: [
          ['She~佢|was~係|the first woman~第一個女人|to fly there~飛到嗰度', 'SVCN', '佢係第一個飛到嗰度嘅女人。', '3:flying there,who fly there', 'She was the first woman flying there.', '第一個做嘅：the first … to fly。', 'woman plane'],
          ['He~佢|was~係|the last person~最後一個人|to leave the office~離開辦公室', 'SVCN', '佢係最後一個離開辦公室嘅人。', '3:left the office,leave the office', 'He was the last person leave the office.', 'the last 後面都用 to：to leave。', 'man door'],
          ['They~佢哋|were~係|the only team~唯一嘅隊伍|to finish~完成', 'SVCN', '佢哋係唯一完成嘅隊伍。', '3:finish,who finishing', 'They were the only team who finishing.', 'the only 都一樣：the only team to finish。', 'people trophy'],
          ['She~佢|became~變成|the youngest player~最後生嘅球員|to win the cup~奪得獎盃', 'SVCN', '佢變成奪得獎盃嘅最後生球員。', '2:the most young player,the younger player', 'She became the most young player to win the cup.', 'young 係短字：the youngest。', 'woman trophy'],
          ['Who~邊個|was~係|the first~第一個|to arrive~到達', 'SVCN', '邊個係第一個到嘅？', '3:arriving,arrive', 'Who was the first arrive?', 'the first 可以單獨用，後面一樣加 to。', 'question flag']
        ] },
        { name: '後來變成', s: [
          ['He~佢|would later become~後來變成|mayor~市長|of the town~嗰個鎮嘅', 'SVCN', '佢後來變成嗰個鎮嘅市長。', '1:would later became,would later becoming', 'He would later became mayor of the town.', 'would 後面用原形：become。', 'man building'],
          ['She~佢|went on~繼續前進|to write ten books~寫咗十本書', 'SVO', '佢後來寫咗十本書。', '2:writing ten books,write ten books', 'She went on write ten books.', '後來更進一步：went on to ＋動詞。', 'pen book'],
          ['They~佢哋|would never meet~以後再冇見面|again~再', 'SVM', '佢哋以後都冇再見面。', '1:would never met,will never met', 'They would never met again.', 'would never 後面用原形：meet。', 'people train'],
          ['The shy boy~嗰個怕醜嘅男仔|grew up~長大|to be a famous singer~變成著名歌手', 'SVC', '嗰個怕醜嘅男仔，長大後變成著名歌手。', '2:being a famous singer,be a famous singer', 'The shy boy grew up be a famous singer.', '長大後變成：grew up to be。', 'kid mic'],
          ['He~佢|ended up~結果|teaching in Peru~喺秘魯教書', 'SVO', '佢結果去咗秘魯教書。', '2:to teach in Peru,teach in Peru', 'He ended up to teach in Peru.', '結果變成：ended up ＋ ing。', 'man globe']
        ] }
      ]
    },
    {
      name: '笑話嘅機關', shape: 'SVO', plus: 1, idea: '忍唔住：can’t help ＋ ing。nothing but 係「得」，anything but 係「少少都唔」，差一個字，意思相反。the last thing I need 唔係「最後」，係「最唔想要」。',
      ex: 0,
      cmp: [['I cannot help to laugh.', 'I cannot help laughing.', '忍唔住：help 後面用 ing，呢度唔係「幫手」。'], ['The test was nothing but easy.', 'The test was anything but easy.', '「少少都唔容易」係 anything but。']],
      lessons: [
        { name: '忍唔住', s: [
          ['I~我|cannot help~忍唔住|laughing at his hat~笑佢嘅帽', 'SVO', '我忍唔住笑佢嘅帽。', '2:to laugh at his hat,laugh at his hat', 'I cannot help to laugh at his hat.', 'cannot help 後面用 ing。', 'hat smile'],
          ['He~佢|could not stop~停唔到|talking about his cat~話佢嘅貓', 'SVO', '佢不停話佢嘅貓。', '2:to talk about his cat,talk about his cat', 'He could not stop to talk about his cat.', '停唔到：could not stop ＋ ing。', 'cat speech'],
          ['Nobody~冇人|could keep~可以保持|a straight face~一副正經樣', 'SVO', '冇人忍得住唔笑。', '2:a straight head,a strong face', 'Nobody could keep a straight head.', '忍住唔笑：keep a straight face。', 'people smile'],
          ['The whole class~全班|burst out~突然|laughing~大笑', 'SVO', '全班突然大笑起嚟。', '2:to laugh,laugh', 'The whole class burst out to laugh.', '突然大笑：burst out laughing。', 'people bell'],
          ['She~佢|could not help~忍唔住|smiling~微笑|at the mistake~見到嗰個錯處', 'SVOM', '見到嗰個錯處，佢忍唔住笑咗。', '2:to smile,smile', 'She could not help smile at the mistake.', 'help 後面用 ing：smiling。', 'smile pen']
        ] },
        { name: '得、少少都唔', s: [
          ['He~佢|drinks~飲|nothing but tea~得茶', 'SVO', '佢只飲茶，其他都唔飲。', '2:anything but tea,nothing tea', 'He drinks nothing tea.', '得：nothing but。', 'cup man'],
          ['The test~嗰個測驗|was~（係）|anything but easy~少少都唔容易', 'SVC', '嗰個測驗少少都唔容易。', '2:nothing but easy,anything easy', 'The test was nothing but easy.', '少少都唔：anything but。', 'list sad'],
          ['It~佢|was~係|nothing but a joke~只不過係個玩笑', 'SVC', '嗰個只不過係玩笑。', '2:anything but a joke,nothing a joke', 'It was nothing a joke.', '只不過係：nothing but。', 'smile star'],
          ['His short walk~佢嘅「短途散步」|was~（係）|anything but short~少少都唔短', 'SVC', '佢嘅「短途散步」少少都唔短。', '2:nothing but short,anything than short', 'His short walk was nothing but short.', 'anything but short：其實好長。', 'shoe mountain'],
          ['All he does~佢所做嘅一切|is~就係|complain~抱怨', 'SVC', '佢成日只會抱怨。', '2:complains,he complain', 'All he does is complains.', 'All he does is 後面用原形。', 'man angry']
        ] },
        { name: '難怪、最唔想', s: [
          ['No wonder~難怪|he~佢|is~（係）|so tired~咁攰', 'MSVC', '難怪佢咁攰。', '0:Not wonder,No wonderful', 'No wonderful he is so tired.', '難怪：no wonder。', 'zzz clock'],
          ['The last thing I need~我最唔想要嘅|is~就係|another cat~多一隻貓', 'SVC', '我最唔想要嘅，就係多一隻貓。', '0:The last thing I needing,The late thing I need', 'The late thing I need is another cat.', '排到最後先想要：the last thing I need。', 'cat cross'],
          ['No wonder~難怪|the shop~嗰間舖頭|is~（係）|empty~冇人', 'MSVC', '難怪嗰間舖頭冇客人。', '0:No wonders,None wonder', 'No wonders the shop is empty.', '「難怪」係固定嘅：no wonder。', 'shop question'],
          ['He~佢|is~係|the last person I would ask~我最唔會問嘅人', 'SVC', '我最唔會問嘅人就係佢。', '2:the last person I would asking,last the person I would ask', 'He is last the person I would ask.', '最唔會搵嘅人：the last person I would。', 'man question'],
          ['The last thing she expected~佢最意諗唔到嘅|was~係|a party~派對', 'SVC', '佢最意諗唔到嘅，就係有派對。', '0:The last thing she expecting,The least she thing expected', 'The last thing she expecting was a party.', 'she expected 係完整嘅「佢預料」。', 'gift star']
        ] }
      ]
    },
    {
      name: '先睇地方，再睇人', shape: 'AVS', plus: 1, idea: '講故事嘅人鍾意好似鏡頭咁：先睇地方，再睇動作，最後主角先出場：On the hill stood a castle。讀到地方喺最前面，先等動詞，主角喺後面。',
      ex: 0,
      cmp: [['On the hill a castle stood there.', 'On the hill stood an old castle.', '地方先行時，動詞可以行到主角前面。'], ['Here the bus comes!', 'Here comes the bus!', 'Here 喺前面，動詞跟住走：comes。']],
      lessons: [
        { name: '鏡頭先睇地方', s: [
          ['On the hill~山上|stood~矗立住|an old castle~一座古堡', 'AVS', '山上矗立住一座古堡。', '1:stand,was stood', 'On the hill was stood an old castle.', '直接講 stood，唔使 was。', 'mountain building'],
          ['Under the table~枱下面|slept~瞓着|a black cat~一隻黑貓', 'AVS', '枱下面瞓着一隻黑貓。', '1:sleeped,was slept', 'Under the table sleeped a black cat.', 'sleep 嘅過去係 slept。', 'cat table'],
          ['In the corner~角落入面|sat~坐住|a little old man~一個矮細嘅老人家', 'AVS', '角落入面坐住一個矮細嘅老人家。', '1:sitted,did sit', 'In the corner sitted a little old man.', 'sit 嘅過去係 sat。', 'chair man'],
          ['Behind the door~門後面|were~有|three hungry bears~三隻肚餓嘅熊', 'AVS', '門後面有三隻肚餓嘅熊。', '1:was,there', 'Behind the door was three hungry bears.', '主角係三隻熊，用 were。', 'door angry'],
          ['Down the street~沿住街道|came~嚟咗|a brass band~一隊銅管樂隊', 'AVS', '街上走嚟一隊銅管樂隊。', '1:did come,come', 'Down the street did come a brass band.', '唔使 did，直接用 came。', 'people mic']
        ] },
        { name: 'Here 同 There', s: [
          ['Here~呢度|comes~嚟咗|the bus~巴士', 'AVS', '巴士嚟咗！', '1:come,is come', 'Here come the bus.', '主角係一架巴士：comes。', 'bus star'],
          ['Once there~以前（有）|lived~住咗|a king with no friends~一個冇朋友嘅國王', 'AVS', '以前有一個冇朋友嘅國王。', '1:lives,living', 'Once there lives a king with no friends.', '以前嘅事用過去式：lived。', 'crown sad'],
          ['There~嗰度|goes~走咗|my last coin~我最後一個硬幣', 'AVS', '我最後一個硬幣就咁樣冇咗。', '1:go,is go', 'There go my last coin.', '主角係一個硬幣：goes。', 'money sad'],
          ['Out~向外|jumped~跳咗|a green frog~一隻綠色嘅青蛙', 'AVS', '一隻綠色嘅青蛙跳咗出嚟。', '1:jump,was jumped', 'Out was jumped a green frog.', '青蛙自己跳，唔使 was。', 'frog star'],
          ['Away~遠遠地|flew~飛走咗|the little bird~嗰隻雀仔', 'AVS', '雀仔遠遠地飛走咗。', '1:flied,fly', 'Away flied the little bird.', 'fly 嘅過去係 flew。', 'bird sun']
        ] },
        { name: '講故事嘅口吻', s: [
          ['What a strange animal~幾奇怪嘅動物|it~佢|was~係', 'CSV', '嗰個係幾咁奇怪嘅動物！', '0:What strange animal,How a strange animal', 'What strange animal it was.', '感歎一樣嘢：What a ＋名詞。', 'dog question'],
          ['How cold~幾凍|the water~水|is~係', 'CSV', '水真凍呀！', '0:What cold,How a cold', 'What cold the water is.', '感歎樣：How ＋形容詞。', 'wave drop'],
          ['Come in,~入嚟|said~講|the voice~嗰把聲', 'OVS', '「入嚟。」嗰把聲講。', '1:did say,say', 'Come in, say the voice.', '故事入面，said 成日行到講嘢嘅人前面。', 'door speech'],
          ['Who are you,~你係邊個|asked~問|the old man~嗰個老人家', 'OVS', '「你係邊個？」老人家問。', '0:Who you are;,Who is you;', 'Who you are, asked the old man.', '對白入面嘅問題照樣倒轉：Who are you。', 'man question'],
          ['How kind you are,~你真好|cried~大叫|the little girl~細女仔', 'OVS', '「你真好！」細女仔大叫。', '1:did cry,cryed', 'How kind you are, cryed the little girl.', 'cry 變 cried。呢度係「大叫」，唔係喊。', 'heart kid']
        ] }
      ]
    },
    /* 第十二程「走出去」 */
    {
      name: '點樣煮、配乜嘢', shape: 'SVM', plus: 1, idea: '菜係俾煮、俾端上嚟嘅，所以用被動：served with 係「配」，made from 係「用…做」。換一樣用 instead of，「除咗」用 apart from。想食乜嘢：feel like，後面用食物或者 -ing。',
      ex: 0,
      cmp: [['The fish serves with rice.', 'The fish is served with rice.', '魚唔會自己上菜：is served。'], ['I feel like eat noodles.', 'I feel like eating noodles.', 'feel like 後面嘅動作要加 -ing。']],
      lessons: [
        { name: '配乜嘢、用乜嘢做', s: [
          ['The fish~嗰條魚|is served~端上嚟|with rice and lemon~配飯同檸檬', 'SVM', '嗰條魚配飯同檸檬。', '1:serves,is serving', 'The fish serves with rice and lemon.', '菜係俾端上嚟嘅：is served。', 'fish bowl'],
          ['This soup~呢碗湯|is made~係…做嘅|from old bread~用舊麵包', 'SVM', '呢碗湯係用舊麵包做嘅。', '2:by old bread,of from old bread', 'This soup is made by old bread.', '材料用 from；by 係「由邊個做」。', 'bowl fire'],
          ['The cake~嗰個蛋糕|is topped~上面放|with fresh fruit~新鮮水果', 'SVM', '嗰個蛋糕上面放滿新鮮水果。', '1:tops,is top', 'The cake tops with fresh fruit.', '水果係俾放上去嘅：is topped。', 'cake leaf'],
          ['All main courses~所有主菜|come~附|with a side dish~一碟配菜', 'SVM', '所有主菜都附一碟配菜。', '1:comes,are come', 'All main courses comes with a side dish.', '主菜多過一道，用 come，唔加 s。', 'plate bowl'],
          ['The lamb~嗰塊羊肉|cooked for six hours~煮咗六個鐘|falls~跌落嚟|off the bone~離開骨頭', 'SDVA', '煮咗六個鐘嘅羊肉，一碰就離骨。', '1:cooking for six hours,cooks for six hours', 'The lamb cooking for six hours falls off the bone.', '羊肉係俾煮嘅：cooked。', 'steak clock']
        ] },
        { name: '換一樣、除咗', s: [
          ['I~我|would like~想要|rice~飯|instead of chips~代替薯條', 'SVOM', '我想將薯條換成飯。', '3:instead chips,instead to chips', 'I would like rice instead chips.', '兩個字一齊用：instead of。', 'bowl redo'],
          ['Nothing on this page~呢頁上冇嘢|is~（係）|vegan~純素嘅|apart from the salad~除咗沙律', 'SVCM', '呢頁除咗沙律，冇一樣係純素嘅。', '3:apart the salad,part from the salad', 'Nothing on this page is vegan apart the salad.', '「除咗」係 apart from，唔好漏咗 from。', 'leaf cross'],
          ['He~佢|eats~食|everything~所有嘢|other than onions~除咗洋蔥', 'SVOM', '除咗洋蔥，佢乜嘢都食。', '3:other onions,other that onions', 'He eats everything other that onions.', '「…以外」：other than。', 'man cross'],
          ['The cook~廚師|uses~用|honey~蜜糖|rather than sugar~而唔係糖', 'SVOM', '廚師用蜜糖，唔用糖。', '3:rather that sugar,rather from sugar', 'The cook uses honey rather that sugar.', 'rather than：要前面，唔要後面。', 'bee cross'],
          ['As well as soup,~除咗湯|we~我哋|get~有|free bread~免費麵包', 'MSVO', '除咗湯，仲有免費麵包。', '0:As well soup;,As good as soup;', 'As well soup, we get free bread.', '「仲有」要三個字：as well as。', 'bowl gift']
        ] },
        { name: '想食乜嘢', s: [
          ['I~我|feel like~想食|noodles~麵|tonight~今晚', 'SVOM', '我今晚想食麵。', '1:feel to,am feel like', 'I feel to noodles tonight.', '「想食」：feel like 加食物。', 'bowl moon'],
          ['Nobody~冇人|feels like~想|cooking~煮飯|on a Friday~喺星期五', 'SVOM', '星期五冇人想煮飯。', '2:cook,to cook', 'Nobody feels like cook on a Friday.', 'feel like 後面嘅動作加 -ing。', 'fire cross'],
          ['I~我|would rather have~寧願要|the soup~湯|than the salad~而唔要沙律', 'SVOM', '我寧願要湯，唔要沙律。', '1:would rather to have,would rather having', 'I would rather to have the soup than the salad.', 'would rather 後面唔使 to。', 'bowl heart'],
          ['She~佢|likes~鍾意|her steak~佢嘅牛排|cooked all the way through~全熟', 'SVOC', '佢嘅牛排要全熟。', '3:cook all the way through,cooking all the way through', 'She likes her steak cook all the way through.', '牛排係俾煮嘅：cooked。', 'steak fire'],
          ['I~我|cannot decide~決定唔到|between the pie and the cake~批定係蛋糕', 'SVM', '批定蛋糕，我決定唔到。', '2:between the pie or the cake,from the pie and the cake', 'I cannot decide between the pie or the cake.', 'between A and B：兩樣之間用 and。', 'question cake']
        ] }
      ]
    },
    {
      name: '警告同一瞬間', shape: 'VOM', plus: 1, idea: '路牌先叫你做，再講唔做會點樣：Slow down, or…。最強嘅「絕對唔可以」係 Under no circumstances，後面次序要倒轉。嗰一刻用 The moment 或者 just as。',
      ex: 0,
      cmp: [['Under no circumstances you should drive.', 'Under no circumstances should you drive.', '「絕對唔」放最前，後面要倒轉：should you。'], ['The moment the light will turn green, go.', 'The moment the light turns green, go.', '講將來嗰一刻，用而家式：turns。']],
      lessons: [
        { name: '唔係就…', s: [
          ['Slow down,~慢落嚟|or you~唔係你|will miss~會錯過|the turn~嗰個路口', 'VSVO', '慢啲，唔係就會錯過路口。', '1:and you,so you', 'Slow down, and you will miss the turn.', '唔做，就有壞結果：or。', 'arrow road'],
          ['Lock~鎖上|your car,~你嘅車|or else it~唔係佢|may disappear~可能會唔見', 'VOSV', '鎖好你架車，唔係可能會唔見咗。', '2:else or it,and else it', 'Lock your car, and else it may disappear.', '「唔係」：or else。', 'car key'],
          ['Keep~保持|your hands~你嘅手|inside the bus~喺巴士入面|at all times~任何時候', 'VOAM', '任何時候，隻手都要留喺巴士入面。', '3:at all time,in all times', 'Keep your hands inside the bus at all time.', '固定講法：at all times，有 s。', 'bus hand'],
          ['One wrong turn~轉錯一個彎|and you~你就|are~（係）|in another country~喺另一個國家', 'SSVA', '轉錯一個彎，你就到咗另一個國家。', '3:at another country,in other country', 'One wrong turn and you are in other country.', '「另一個」：another，一個字。', 'map plane'],
          ['Do not park~唔好泊車|here~呢度|unless you live~除非你住|in this street~喺呢條街', 'VAMA', '除非你住喺呢條街，否則唔好喺呢度泊車。', '2:unless you do not live,if not live', 'Do not park here unless you do not live in this street.', 'unless 已經有「唔」，唔使再加 not。', 'car home']
        ] },
        { name: '絕對唔可以', s: [
          ['Under no circumstances~無論任何情況|should you open~你都唔應該打開|this door~呢道門', 'MVO', '無論任何情況，都唔好打開呢道門。', '1:you should open,should open you', 'Under no circumstances you should open this door.', '「絕對唔」放最前，後面要倒轉。', 'door cross'],
          ['Driving on the left~靠左駕駛|is by no means~絕對唔係|hard~困難嘅', 'SVC', '靠左駕駛一啲都唔難。', '1:is by no mean,is no by means', 'Driving on the left is by no mean hard.', '「絕對唔」：by no means，有 s。', 'car arrow'],
          ['In no way~點樣都唔|was~（係）|the driver~嗰位司機|to blame~有錯', 'MVSC', '嗰位司機完全冇錯。', '0:In no ways,On no way', 'In no ways was the driver to blame.', 'In no way 放最前，was 都要行前。', 'car check'],
          ['There~（有）|is no excuse~冇藉口|for driving~駕駛|after drinking~飲酒之後', 'SVNM', '酒後駕駛，冇任何藉口。', '2:for drive,to driving', 'There is no excuse for drive after drinking.', 'for 後面嘅動作要加 -ing。', 'beer car'],
          ['Nobody~冇人|is allowed~准許|to stop~泊車|on the bridge~喺橋上', 'SVNA', '任何人都唔可以喺橋上泊車。', '1:allows,is allow', 'Nobody allows to stop on the bridge.', '「得到批准」係被動：is allowed。', 'bridge cross']
        ] },
        { name: '就喺嗰一刻', s: [
          ['The moment the light turns green,~一轉綠燈|everyone~每個人|starts~開始|moving~移動', 'MSVO', '一轉綠燈，大家就開車。', '0:The moment the light will turn green;,In the moment the light turns green;', 'The moment the light will turn green, everyone starts moving.', 'The moment 後面用而家式。', 'light arrow'],
          ['The car~嗰架車|broke down~壞咗|just as we reached the border~我哋啱啱到邊境', 'SVM', '我哋啱啱到邊境，車就壞咗。', '2:just as we reach the border,as just we reached the border', 'The car broke down just as we reach the border.', '兩件事都喺以前：reached。', 'car smoke'],
          ['The rain~雨|stopped~停咗|the second I found my umbrella~我一搵到把遮', 'SVM', '我一搵到把遮，雨就停咗。', '2:the second I find my umbrella,second I found my umbrella', 'The rain stopped second I found my umbrella.', '「一…就」：the second，要有 the。', 'umbrella sun'],
          ['By the time help came,~救援嚟到嗰陣|we~我哋|had fixed~已經整返好|it~佢', 'MSVO', '救援嚟到時，我哋已經整返好喇。', '2:have fixed,fix', 'By the time help came, we have fixed it.', '比 came 更加早做完：had fixed。', 'mpfix clock'],
          ['As far as I know,~據我所知|this road~呢條路|goes~通往|to the sea~大海', 'MSVA', '據我所知，呢條路通往大海。', '0:As far I know;,So far as I am know;', 'As far I know, this road goes to the sea.', '「據我所知」：As far as I know。', 'map boat']
        ] }
      ]
    },
    {
      name: '辦手續', shape: 'SVOC', plus: 1, idea: '請人哋替你做：have ＋嘢＋做好（have my photo taken）。做一件事係為咗乜嘢：so as to；驚乜嘢發生：so as not to、for fear of。',
      ex: 0,
      cmp: [['I had my photo take.', 'I had my photo taken.', '照片係「俾拍」嘅：taken。'], ['Come early for not miss it.', 'Come early so as not to miss it.', '「以免」要用 so as not to 加動詞。']],
      lessons: [
        { name: '請人替你做', s: [
          ['I~我|had~請人|my photo~我嘅照片|taken~拍好|for the visa~為咗簽證', 'SVOCM', '我為咗申請簽證，去影咗相。', '3:take,taking', 'I had my photo take for the visa.', '照片係俾拍嘅：taken。', 'photo check'],
          ['You~你|must have~一定要請人|this form~呢份表格|signed~簽好|by a doctor~由醫生', 'SVOCM', '呢份表格一定要由醫生簽名。', '3:sign,to sign', 'You must have this form sign by a doctor.', '表格係俾簽嘅：signed。', 'pen plus'],
          ['We~我哋|are having~正喺度請人|our papers~我哋嘅文件|translated~翻譯好', 'SVOC', '我哋正請人翻譯文件。', '3:translate,translating', 'We are having our papers translate.', '文件係俾翻譯嘅：translated。', 'letter speech'],
          ['She~佢|got~整到|her passport~佢嘅護照|stamped~蓋咗印|at the border~喺邊境', 'SVOCA', '佢喺邊境俾護照蓋咗印。', '3:stamp,stamping', 'She got her passport stamp at the border.', 'got 都可以咁樣用；護照俾蓋印。', 'pport stamp'],
          ['He~佢|had~俾人|his bag~佢嘅袋|stolen~偷咗|on the first day~喺第一日', 'SVOCM', '佢第一日就俾人偷咗袋。', '3:stole,stealing', 'He had his bag stole on the first day.', '壞事都用呢個句式：had … stolen。', 'bag sad']
        ] },
        { name: '為咗、以免', s: [
          ['We~我哋|came~嚟到|early~好早|so as to get a good place~為咗有個好位置', 'SVMM', '我哋早嚟，為咗搵個好位置。', '3:so to get a good place,so as get a good place', 'We came early so to get a good place.', '「為咗」：so as to，三個字。', 'clock people'],
          ['He~佢|spoke~講嘢|slowly~慢慢|so as not to be misunderstood~以免俾人誤會', 'SVMM', '佢講得好慢，以免俾人誤會。', '3:so as to not misunderstood,so not as to be misunderstood', 'He spoke slowly so not as to be misunderstood.', 'not 放喺 to 前面：so as not to。', 'speech road'],
          ['She~佢|kept~保存|a copy~一份副本|for fear of losing it~因為驚遺失', 'SVOM', '佢驚遺失，所以留咗一份副本。', '3:for fear of lose it,in fear for losing it', 'She kept a copy for fear of lose it.', 'of 後面嘅動作加 -ing。', 'cards lens'],
          ['In order to work here,~要喺呢度工作|you~你|need~需要|a permit~許可證', 'MSVO', '要喺呢度工作，你需要許可證。', '0:In order work here;,For order to work here;', 'In order work here, you need a permit.', '「為咗」：in order to，唔好漏咗 to。', 'card building'],
          ['Write~寫低|your name~你嘅名字|clearly~清楚|to avoid delays~以免延誤', 'VOMM', '清楚寫上姓名，以免延誤。', '3:to avoid to delay,for avoid delays', 'Write your name clearly for avoid delays.', '「以免」：to avoid 加名詞。', 'pen clock']
        ] },
        { name: '講到、至於', s: [
          ['As far as tax is concerned,~講到稅務|nothing~冇嘢|will change~會改變', 'MSV', '稅務方面，唔會有改變。', '0:As far tax is concerned;,As far as tax concerns;', 'As far as tax concerns, nothing will change.', '「講到…」：as far as … is concerned。', 'money check'],
          ['As for the school,~至於學校|we~我哋|have not chosen~仲未揀|one~一間', 'MSVO', '至於學校，我哋仲未揀好。', '0:As the school;,As to for the school;', 'As the school, we have not chosen one.', '「至於」：as for。', 'cap question'],
          ['When it comes to forms,~講到填表|my sister~我姐姐|is~（係）|an expert~專家', 'MSVC', '講到填表，我姐姐係專家。', '0:When it comes forms;,When it come to forms;', 'When it comes forms, my sister is an expert.', '「講到」：when it comes to。', 'pen star'],
          ['Regarding your visa,~關於你嘅簽證|we~我哋|need~需要|one more photo~多一張照片', 'MSVO', '關於你嘅簽證，我哋仲要多一張照片。', '0:Regard your visa;,Regarding to your visa;', 'Regarding to your visa, we need one more photo.', 'regarding 後面唔使 to。', 'mail photo'],
          ['The office~辦事處|closes~閂門|at noon,~喺中午|that is, at twelve~即係十二點', 'SVMM', '辦事處中午閂門，即係十二點。', '3:that it at twelve,this is at twelve', 'The office closes at noon, this is at twelve.', '「即係」：that is，用嚟再講清楚。', 'building clock']
        ] }
      ]
    },
    {
      name: '更加唔使講、冇用', shape: 'SVM', plus: 1, idea: '連細事都做唔到，大事更加唔使講：let alone。做咗都冇用：It is no use ＋ -ing、There is no point in ＋ -ing。令人避開：keep … from ＋ -ing。',
      ex: 0,
      cmp: [['It is no use to cry.', 'It is no use crying.', '「冇用」後面用 -ing。'], ['She can walk, let alone run.', 'She cannot walk, let alone run.', 'let alone 前面一定係「唔可以」。']],
      lessons: [
        { name: '更加唔使講', s: [
          ['The baby~寶寶|cannot sit up,~仲唔會坐|let alone walk~更加唔使講行路', 'SVM', '寶寶仲唔會坐，更加唔使講行路。', '2:let alone to walks,leave alone walk', 'The baby cannot sit up, let alone to walks.', 'let alone 後面跟返前面嘅形式：walk。', 'baby shoe'],
          ['I~我|have no time~冇時間|to eat,~食飯|let alone to cook~更加唔使講煮飯', 'SVNM', '我連食飯都冇時間，更加唔使講煮。', '3:let alone cooked,alone let to cook', 'I have no time to eat, let alone cooked.', '前面係 to eat，後面都用 to cook。', 'clock bowl'],
          ['He~佢|has never held~由冇抱過|a cat,~貓|let alone a baby~更加唔使講 BB', 'SVOM', '佢連貓都冇抱過，更加唔使講 BB。', '3:let alone with baby,let a baby alone', 'He has never held a cat, let a baby alone.', '兩個字黏住：let alone。', 'cat baby'],
          ['Not even the dog~連嗰隻狗都唔|would eat~肯食|my soup~我嘅湯', 'SVO', '連隻狗都唔肯食我煮嘅湯。', '0:Even not the dog,Not the even dog', 'Even not the dog would eat my soup.', '「連…都唔」：not even。', 'dog bowl'],
          ['She~佢|barely slept~差唔多冇瞓|for the first three months~頭三個月', 'SVM', '頭三個月，佢差唔多冇瞓過。', '1:did not barely sleep,bare slept', 'She did not barely sleep for the first three months.', 'barely 已經係「差唔多冇」，唔使再加 not。', 'zzz cross']
        ] },
        { name: '冇用', s: [
          ['It~（呢件事）|is no use~冇用|crying over spilt milk~為倒瀉嘅牛奶喊', 'SVN', '牛奶倒瀉咗，喊都冇用。', '2:cry over spilt milk,to crying over spilt milk', 'It is no use cry over spilt milk.', 'no use 後面用 -ing。', 'cup sad'],
          ['There~（有）|is no point~冇意義|in shouting at a baby~對BB大叫', 'SVN', '對住 BB 大叫冇意義。', '2:in shout at a baby,to shouting at a baby', 'There is no point in shout at a baby.', 'no point in 後面用 -ing。', 'baby angry'],
          ['I~我|could not help~忍唔住|laughing~笑', 'SVO', '我忍唔住笑咗。', '2:laugh,to laugh', 'I could not help to laugh.', '「忍唔住」：cannot help 加 -ing。', 'smile speech'],
          ['This book~呢本書|is~（係）|well worth reading~好值得讀', 'SVC', '呢本書好值得讀。', '2:well worth to read,good worth reading', 'This book is well worth to read.', '「值得」：worth 加 -ing。', 'book star'],
          ['We~我哋|had trouble~有困難|finding a vet~搵獸醫|on Sunday~喺星期日', 'SVNM', '星期日，我哋好難搵到獸醫。', '2:to find a vet,find a vet', 'We had trouble find a vet on Sunday.', '「有困難」：have trouble 加 -ing。', 'dog calendar']
        ] },
        { name: '唔俾佢做', s: [
          ['Keep~令|the cat~嗰隻貓|from eating the fish~唔可以食魚', 'VOM', '唔好俾嗰隻貓食到魚。', '2:to eating the fish,from eat the fish', 'Keep the cat from eat the fish.', '「唔俾」：keep … from 加 -ing。', 'cat fish'],
          ['The gate~嗰道閘|stops~阻止|children~細路|from falling down the stairs~跌落樓梯', 'SVOM', '嗰道閘防止細路跌落樓梯。', '3:to falling down the stairs,from fall down the stairs', 'The gate stops children to falling down the stairs.', '「阻止」：stop … from 加 -ing。', 'baby home'],
          ['Teach~教|your dog~你嘅狗|not to jump on people~唔好撲人', 'VOM', '教你嘅狗唔好撲人。', '2:to not jumping on people,not jump on people', 'Teach your dog not jump on people.', '「唔好做」：not to 加動詞。', 'dog cross'],
          ['Do not let~唔好俾|a kitten~貓仔|play~玩|with string~繩', 'VOVM', '唔好俾貓仔玩繩子。', '2:to play,playing', 'Do not let a kitten to play with string.', 'let 後面嘅動作唔使 to。', 'cat cross'],
          ['The music~嗰段音樂|sent~令|the twins~嗰對雙胞胎|to sleep~瞓着', 'SVOM', '嗰段音樂令雙胞胎瞓着咗。', '3:to sleeping,sleep', 'The music sent the twins to sleeping.', '「令人入瞓」：send … to sleep。', 'baby hphone zzz']
        ] }
      ]
    },
    {
      name: '叫法同比較', shape: 'SVO', plus: 1, idea: '講一個字代表乜嘢：stand for、be short for。講兩樣嘢：the former 係前面嗰個，the latter 係後面嗰個。What the British call…，係「英國人叫做…嘅嘢」。',
      ex: 0,
      cmp: [['What do the British call a lift is an elevator.', 'What the British call a lift is an elevator.', '唔係問句，唔使 do。'], ['BBQ is short of barbecue.', 'BBQ is short for barbecue.', '「係…嘅縮寫」：short for。']],
      lessons: [
        { name: '代表乜嘢', s: [
          ['The letters UK~UK 兩個字母|stand for~代表|United Kingdom~聯合王國', 'SVO', 'UK 代表聯合王國（英國）。', '1:stand of,are stand for', 'The letters UK stand of United Kingdom.', '「代表」：stand for。', 'flag speech'],
          ['Uni~Uni 呢個字|is short for~係…嘅縮寫|university~大學', 'SVO', 'Uni 係 university 嘅縮寫。', '1:is short of,shorts for', 'Uni is short of university.', '「縮寫」：short for。short of 係「唔夠」。', 'cap book'],
          ['This plant~呢種植物|is also known as~又叫做|mother of thousands~千子之母', 'SVO', '呢種植物又叫做「千子之母」。', '1:is also know as,also knows as', 'This plant is also know as mother of thousands.', '俾人叫做：is known as。', 'leaf question'],
          ['The word~嗰個字|comes~嚟自|from Malay,~馬來語|namely from "amok"~即係 amok', 'SVAM', '嗰個字嚟自馬來語，即係 amok。', '3:name from "amok",namely it from "amok"', 'The word comes from Malay, name from "amok".', '「即係」：namely，後面講清楚。', 'book globe'],
          ['By "chips"~講 chips 嗰陣|he~佢|means~意思係|the thin cold ones~薄嘅、凍嘅嗰種', 'MSVO', '佢講嘅 chips，係指薄而凍嘅嗰種。', '0:With "chips",From "chips"', 'With "chips" he means the thin cold ones.', '「用呢個字嚟指」：by … mean。', 'speech bag']
        ] },
        { name: '前者、後者', s: [
          ['I~我|speak~識講|Thai and Malay,~泰語同馬來語|the latter badly~後者好差', 'SVOM', '我識講泰語同馬來語，後者好差。', '3:the later badly,latter the badly', 'I speak Thai and Malay, the later badly.', '「後者」：latter，兩個 t。later 係「遲啲」。', 'speech speech'],
          ['Of the two words,~嗰兩個字之中|the former~前者|is~（係）|older~較舊', 'MSVC', '嗰兩個字，前者比較舊。', '1:the first of,the formerly', 'Of the two words, the formerly is older.', '「前者」：the former。', 'book clock'],
          ['Ana and Ben~Ana 同 Ben|speak~講|Greek and Irish~希臘語同愛爾蘭語|respectively~分別', 'SVOM', 'Ana 講希臘語，Ben 講愛爾蘭語。', '3:respectfully,respective', 'Ana and Ben speak Greek and Irish respectfully.', '「分別」：respectively。respectfully 係「恭敬地」。', 'people speech'],
          ['One brother~一個弟弟|lives~住|in York,~約克|the other in New York~另一個喺紐約', 'SVAM', '一個弟弟住約克，另一個住紐約。', '3:other in New York,the another in New York', 'One brother lives in York, the another in New York.', '兩個之中：one … the other。', 'home home'],
          ['The two accents~嗰兩種口音|are nothing like~完全唔好似|each other~對方', 'SVO', '嗰兩種口音完全唔同。', '1:are not like nothing,are nothing alike to', 'The two accents are nothing alike to each other.', '「一啲都唔似」：nothing like。', 'ear cross']
        ] },
        { name: '佢哋叫做…', s: [
          ['What the British call a lift~英國人叫 lift 嘅嘢|is~係|an elevator~elevator|in America~喺美國', 'SVCA', '英國人講嘅 lift，美國叫 elevator。', '0:What do the British call a lift,What call the British a lift', 'What do the British call a lift is an elevator in America.', '唔係問句，唔使 do，次序照舊。', 'building arrow'],
          ['It~佢|is not so much a language~與其話係語言|as a hundred languages~不如話係一百種', 'SVM', '與其講佢係一種語言，不如話係一百種。', '2:to a hundred languages,than a hundred languages', 'It is not so much a language than a hundred languages.', '「與其…不如」：not so much A as B。', 'globe speech'],
          ['The more I listen,~我聽得越多|the easier~越容易|it~佢|gets~變得', 'MCSV', '聽得越多，就越容易。', '1:the more easy,easier', 'The more I listen, the more easy it gets.', 'easy 嘅比較係 easier。', 'ear graph'],
          ['Say~講|it~佢|the way the locals do~好似當地人咁', 'VOM', '跟住當地人嘅講法講。', '2:the way how the locals do,way the locals do', 'Say it the way how the locals do.', 'the way 後面唔使 how。', 'people mic'],
          ['English~英語|belongs~屬於|to whoever speaks it~講佢嘅任何人', 'SVA', '邊個講英語，英語就屬於邊個。', '2:to whoever speak it,to who speaks', 'English belongs to whoever speak it.', 'whoever 當一個人：speaks。', 'globe heart']
        ] }
      ]
    },
    {
      name: '第一次、差啲', shape: 'SVM', plus: 1, idea: '第一次：It was the first time I had …。差啲：nearly、almost、on the verge of ＋ -ing。寫風景，鍾意將地方放最前，動詞跟住走前：On the hill stood a temple。',
      ex: 0,
      cmp: [['It was the first time I see snow.', 'It was the first time I had seen snow.', '嗰次之前冇見過：had seen。'], ['On the hill a temple stood it.', 'On the hill stood a temple.', '地方放最前，動詞走前，主角喺最後。']],
      lessons: [
        { name: '第一次、最…嘅一次', s: [
          ['It~嗰|was the first time~係第一次|I had seen snow~我見到雪', 'SVD', '嗰個係我第一次見到雪。', '2:I see snow,I have saw snow', 'It was the first time I see snow.', '嗰次之前冇：had seen。', 'snow smile'],
          ['This~呢|is the best soup~係最好嘅湯|I have ever tasted~我嚐過嘅', 'SVD', '呢個係我飲過最好嘅湯。', '2:I ever have taste,I had never tasted', 'This is the best soup I ever have taste.', '「一生之中最…」：I have ever 加 -ed。', 'bowl trophy'],
          ['Never again~再都唔|will I travel~我會旅行|with nine bags~帶九個袋', 'MVM', '我以後再都唔帶九個袋去旅行。', '1:I will travel,will travel I', 'Never again I will travel with nine bags.', 'Never again 放最前，後面倒轉：will I。', 'bag bag'],
          ['The journey~嗰段旅程|was~（係）|longer~較長|than we had expected~比我哋預期', 'SVCM', '嗰段旅程比我哋預期嘅長。', '3:than we have expect,that we had expected', 'The journey was longer that we had expected.', '「比」係 than，唔係 that。', 'road clock'],
          ['Little~少少都唔|did I know~我知|that the bridge was closed~嗰條橋封咗', 'MVO', '我完全唔知嗰條橋封咗。', '1:I knew,did I knew', 'Little I knew that the bridge was closed.', 'Little 放最前，要倒轉：did I know。', 'bridge question']
        ] },
        { name: '差啲', s: [
          ['I~我|nearly missed~差啲錯過|the last boat~最後一班船', 'SVO', '我差啲趕唔到尾班船。', '1:near missed,was nearly miss', 'I near missed the last boat.', '「差啲」：nearly，有 -ly。', 'boat clock'],
          ['We~我哋|were on the verge of~差啲就要|giving up~放棄', 'SVO', '我哋差啲就要放棄。', '2:give up,to give up', 'We were on the verge of give up.', 'of 後面嘅動作加 -ing。', 'mountain sad'],
          ['She~佢|was just about to jump~正要跳下去|when the guide shouted~嚮導大叫嗰陣', 'SVM', '佢正要跳下去，嚮導就大叫。', '1:was just about jump,just about to jump', 'She was just about jump when the guide shouted.', '「正要」：be about to 加動詞。', 'woman speech'],
          ['Without your map,~冇你嘅地圖|we~我哋|would have got~就會|lost~迷路', 'MSVC', '冇你嘅地圖，我哋一早就迷路咗。', '2:would got,will have got', 'Without your map, we would got lost.', '冇真係發生：would have got。', 'map cross'],
          ['The path~嗰條細路|almost~差唔多|killed~殺死|us,~我哋|albeit slowly~雖然係慢慢地', 'SMVOM', '嗰條路差啲攞咗我哋條命，雖然好慢。', '4:albeit slow it,all be slowly', 'The path almost killed us, albeit slow it.', '「雖然」：albeit，後面只跟一兩個字。', 'mountain heart']
        ] },
        { name: '地方放最前', s: [
          ['On the hill~山上|stood~企喺度|a small white temple~一座白色細廟', 'AVS', '山上有一座白色嘅細廟。', '1:it stood,was stood', 'On the hill it stood a small white temple.', '地方放最前，動詞緊跟，唔加 it。', 'mountain building'],
          ['Beyond the trees~樹林後面|lay~瞓喺度|the sea~大海', 'AVS', '樹林後面，就係大海。', '1:laid it,was lay', 'Beyond the trees laid it the sea.', '「喺」：lie 嘅過去式係 lay。', 'tree boat'],
          ['Up~向上|went~飛|a thousand lanterns~一千盞燈籠', 'MVS', '一千盞燈籠升上咗天空。', '1:did go,it went', 'Up it went a thousand lanterns.', '方向字放最前，後面直接係動詞。', 'fire moon'],
          ['Not far from the road~離馬路唔遠|was~有|an old well~一口舊井', 'AVS', '離馬路唔遠，有一口舊井。', '1:there,had', 'Not far from the road had an old well.', '「有」喺呢度用 was，唔係 had。', 'road drop'],
          ['Here~呢度|ends~完咗|the map,~地圖|and here begins the walk~步行由呢度開始', 'MVSM', '地圖到此為止，步行由此開始。', '1:end,is ending', 'Here end the map, and here begins the walk.', '主角係 the map，一張：ends。', 'map shoe']
        ] }
      ]
    },
    /* 第十三程「大家都在說」 */
    {
      name: '贏幾多、排第幾', shape: 'SVOM', plus: 1, idea: '講輸贏有三招。差幾多用 by：by two goals。遠遠最好用 by far：by far the best。排第幾，將次序放喺「最」前面：the second-longest。',
      ex: 0,
      cmp: [['We won them by two goals.', 'We beat them by two goals.', 'win 後面係比賽或者獎，beat 後面係對手。'], ['It is the two-longest bridge.', 'It is the second-longest bridge.', '第幾，用 second、third，唔用 two、three。']],
      lessons: [
        { name: '差幾多', s: [
          ['We~我哋|beat~贏咗|them~佢哋|by two goals~兩球', 'SVOM', '我哋贏咗佢哋兩球。', '1:won,beated', 'We won them by two goals.', '贏對手用 beat；win 後面係比賽。', 'ball trophy'],
          ['She~佢|missed~錯過|the train~火車|by ten seconds~差十秒', 'SVOM', '佢只差十秒，就趕到火車喇。', '3:for ten seconds,in ten seconds', 'She missed the train for ten seconds.', '差幾多，一律用 by。', 'train clock'],
          ['The bus fare~巴士車費|went up~加咗|by a dollar~一元', 'SVM', '巴士車費加咗一元。', '2:with a dollar,for a dollar', 'The bus fare went up with a dollar.', '加咗幾多，都係用 by。', 'bus money'],
          ['The vote~嗰次投票|was lost~輸咗|by a single hand~只差一隻手', 'SVM', '嗰次投票，只差一票就贏。', '1:was lose,lost was', 'The vote was lose by a single hand.', '投票係俾輸咗嘅：was lost。', 'vote hand'],
          ['He~佢|won~贏咗|the race~比賽|three years in a row~連續三年', 'SVOM', '佢連續三年贏得比賽。', '3:three years in row,three year in a row', 'He won the race three years in row.', '「連續」：in a row，唔好漏咗 a。', 'trophy calendar']
        ] },
        { name: '最好、第幾', s: [
          ['This~呢個|is~係|by far the best seat~遠遠最好嘅座位|in the stadium~喺球場入面', 'SVCA', '呢個係全場最好嘅座位，冇其他比得上。', '2:far by the best seat,by far best seat', 'This is far by the best seat in the stadium.', '「遠遠最…」：by far the …est。', 'chair star'],
          ['It~佢|is~係|the second-longest bridge~第二長嘅橋|in the country~喺全國', 'SVCA', '佢係全國第二長嘅橋。', '2:the two-longest bridge,the second-long bridge', 'It is the two-longest bridge in the country.', '次序＋最：second-longest。', 'bridge map'],
          ['She~佢|was~係|the last but one~倒數第二個|to finish~跑完', 'SVCN', '佢倒數第二個跑完。', '2:the one but last,the last but first', 'She was the one but last to finish.', '由尾數起第二：the last but one。', 'woman clock'],
          ['No one~冇人|trains~練習|harder than Mina~比 Mina 更加努力', 'SVM', '冇人練得比 Mina 更加努力。', '2:more hard than Mina,hardest than Mina', 'No one trains more hard than Mina.', '短字加 -er：harder。', 'woman star'],
          ['Of the two teams,~兩隊之中|theirs~佢哋嗰隊|is~係|the younger~較後生嘅', 'MSVC', '兩隊之中，佢哋較後生。', '3:the youngest,the more young', 'Of the two teams, theirs is the youngest.', '得兩個比：-er；三個或者以上先用 -est。', 'people versus']
        ] },
        { name: '點知結果…', s: [
          ['He~佢|ran~跑|the whole way~全程|only to find the gate shut~點知門閂咗', 'SVOM', '佢一路跑嚟，點知度門已經閂咗。', '3:only find the gate shut,only to finding the gate shut', 'He ran the whole way only find the gate shut.', '「點知」：only to 加動詞。', 'man door'],
          ['We~我哋|ended up~結果|sharing~合坐|one taxi~一架的士', 'SVVO', '結果我哋合坐一架的士。', '2:to share,share', 'We ended up to share one taxi.', 'ended up 後面嘅動作加 -ing。', 'car people'],
          ['The match~嗰場比賽|turned out~結果|to be a draw~係打成平手', 'SVC', '比賽最後打成平手。', '2:be a draw,to being a draw', 'The match turned out be a draw.', '「結果係」：turned out to be。', 'ball scale'],
          ['They~佢哋|were leading~一直領先|until the last minute~直到最後一分鐘', 'SVM', '佢哋一直領先，直到最後一分鐘。', '1:were lead,was leading', 'They were lead until the last minute.', '嗰陣一直喺領先：were leading。', 'graph clock'],
          ['Neither side~兩隊都唔|managed~可以|to score~入球', 'SVN', '兩隊都冇入球。', '2:scoring,score', 'Neither side managed scoring.', 'managed 後面用 to。', 'ball cross']
        ] }
      ]
    },
    {
      name: '罪名同判刑', shape: 'SVOM', plus: 1, idea: '講罪名，每個動詞有自己嘅細字：suspect … of、charged with、guilty of、rob … of。人多數係俾人捉、俾人告、俾人判，所以常用被動。判幾耐，用 sentenced to。',
      ex: 0,
      cmp: [['He charged with theft.', 'He was charged with theft.', '佢係被控嘅：was charged。'], ['A thief stole the man of his savings.', 'A thief robbed the man of his savings.', 'rob 後面係人，steal 後面係嘢。']],
      lessons: [
        { name: '犯咗乜嘢', s: [
          ['The neighbours~鄰居|suspect~懷疑|him~佢|of lying~講大話', 'SVOM', '鄰居懷疑佢講大話。', '3:to lying,for lie', 'The neighbours suspect him to lying.', '懷疑某人做咗乜嘢：suspect … of。', 'people question'],
          ['She~佢|was charged~被控|with theft~盜竊', 'SVM', '佢被控盜竊。', '2:of theft,for theft', 'She was charged of theft.', '正式控罪：charged with。', 'cuffs bag'],
          ['He~佢|was found guilty~俾判有罪|of fraud~詐騙', 'SVM', '佢詐騙罪名成立。', '2:for fraud,with fraud', 'He was found guilty for fraud.', '罪名跟喺 of 後面：guilty of。', 'scale cross'],
          ['A thief~一個賊|robbed~搶咗|the old man~嗰位老人家|of his savings~佢嘅積蓄', 'SVOM', '賊人搶走咗老人家嘅積蓄。', '1:stole,stealed', 'A thief stole the old man of his savings.', 'rob 後面係人；steal 後面係嘢。', 'money sad'],
          ['The judge~法官|let~放過|him~佢|off with a warning~只警告一次', 'SVOM', '法官只警告佢，就放佢走。', '3:off of a warning,away with warn', 'The judge let him off of a warning.', '輕輕放過：let … off with。', 'scale hand']
        ] },
        { name: '判刑定係清白', s: [
          ['He~佢|was sentenced~俾判刑|to two years~兩年|in prison~坐監', 'SVMA', '佢俾判監兩年。', '2:for two years,with two years', 'He was sentenced for two years in prison.', '判幾耐用 to。', 'cuffs calendar'],
          ['The court~法庭|cleared~洗脫|her~佢|of all charges~所有控罪', 'SVOM', '法庭宣判佢所有控罪唔成立。', '3:from all charges,of all charge', 'The court cleared her from all charges.', '仲人清白：clear … of。', 'scale check'],
          ['Nobody~冇人|has ever been caught~俾人捉到過|for it~為咗呢件事', 'SVM', '從來冇人因為咁俾人捉到。', '1:has ever caught,have ever been caught', 'Nobody has ever caught for it.', '賊係俾人捉嘅：been caught。', 'man question'],
          ['He~佢|got away with~做咗但冇事|it~呢件事|for years~好多年', 'SVOM', '佢犯咗事，好多年都冇人發現。', '1:got away from,got off of', 'He got away from it for years.', '做壞事冇俾罰：get away with。', 'man clock'],
          ['In the end,~到最後|crime~犯罪|does not pay~冇好下場', 'MSV', '犯罪到最後都冇好下場。', '2:do not pay,not pays', 'In the end, crime do not pay.', 'crime 係一樣嘢：does not。', 'cuffs money']
        ] },
        { name: '警察問話', s: [
          ["What~乜嘢|were you doing~你嗰陣做緊|at nine o'clock~九點", 'OVM', '九點嗰陣，你做緊乜嘢？', '1:you were doing,did you doing', "What you were doing at nine o'clock?", '問句要倒轉：were you。', 'clock question'],
          ['I~我|saw~見到|someone~有人|climbing out of the window~爬緊出窗口', 'SVOC', '我見到有人爬緊出窗口。', '3:to climb out of the window,climbed out of the window', 'I saw someone to climb out of the window.', '見到人哋做緊：用 -ing。', 'lens window'],
          ['He~佢|is believed~相信|to have left~已經離開|the country~呢個國家', 'SVNO', '相信佢已經離開咗呢個國家。', '2:to has left,to leaving', 'He is believed to has left the country.', '之前已經做完：to have left。', 'plane question'],
          ['The man~嗰個男人|seen near the bank~喺銀行附近俾人見到|wore~戴住|a red cap~一頂紅帽', 'SDVO', '喺銀行附近俾人見到嘅男人，戴住紅帽。', '1:saw near the bank,seeing near the bank', 'The man saw near the bank wore a red cap.', '佢係俾人見到嘅：seen。', 'man cap'],
          ['Anyone~任何人|with information~有消息嘅|can call~可以打|this number~呢個號碼', 'SDVO', '有消息嘅人，可以打呢個號碼。', '1:with informations,who information', 'Anyone with informations can call this number.', 'information 數唔到，唔加 s。', 'phone speech']
        ] }
      ]
    },
    {
      name: '要求同口號', shape: 'SVO', plus: 1, idea: '要求、建議人哋做事：demand、insist、recommend that，後面嘅動詞用原形，唔加 s。唔准做用 ban … from，有權做用 entitle … to。',
      ex: 0,
      cmp: [['We demand that he resigns.', 'We demand that he resign.', '要求嘅事用原形：resign，唔加 s。'], ['They banned her to vote.', 'They banned her from voting.', '禁止：from 加 -ing。']],
      lessons: [
        { name: '要求乜嘢', s: [
          ['We~我哋|demand~要求|that the library stay open~圖書館繼續開放', 'SVO', '我哋要求圖書館繼續開放。', '2:that the library stays open,that the library staying open', 'We demand that the library stays open.', '要求嘅事用原形：stay，唔加 s。', 'book banner'],
          ['She~佢|insisted~堅持|that he be told the truth~要話俾佢知真相', 'SVO', '佢堅持要話俾佢知真相。', '2:that he is told the truth,that he being told the truth', 'She insisted that he is told the truth.', 'be 都係原形：that he be told。', 'speech heart'],
          ['The doctor~醫生|recommends~建議|that he rest~佢休息|for a week~一個星期', 'SVOM', '醫生建議佢休息一個星期。', '2:that he rests,that he resting', 'The doctor recommends that he rests for a week.', '建議做嘅事都用原形：rest。', 'plus bed'],
          ['I~我|propose~提議|that we meet again on Friday~我哋星期五再見面', 'SVO', '我提議我哋星期五再見面。', '2:that we to meet again on Friday,that we meeting again on Friday', 'I propose that we to meet again on Friday.', 'that 後面唔使 to。', 'calendar people'],
          ['It~呢件事|is~係|vital~極重要嘅|that every vote be counted~每一票都要數', 'SVCN', '每一票都要數，呢樣極重要。', '3:that every vote to be counted,that every vote is count', 'It is vital that every vote to be counted.', 'vital 後面一樣用原形：be counted。', 'vote check']
        ] },
        { name: '大叫口號', s: [
          ['Enough~夠喇|is~係|enough~夠喇', 'SVC', '夠就係夠！', '0:Enoughs,The enough', 'Enoughs is enough.', '抗議常用：我哋已經忍夠喇。', 'banner hand'],
          ['Things~件事|cannot go on~唔可以繼續|like this~咁樣', 'SVM', '唔可以再咁落去喇。', '1:cannot going on,can go not on', 'Things cannot going on like this.', 'cannot 後面用原形。', 'arrow cross'],
          ['The sooner~越早|we~我哋|act,~行動|the better~越好', 'MSVC', '越早行動越好。', '0:The soonest,More soon', 'The soonest we act, the better.', '越…越…：The sooner … the better。', 'clock arrow'],
          ['We~我哋|will not be silenced~唔會俾人噤聲|again~再', 'SVM', '我哋唔會再俾人噤聲。', '1:will not silence,will not be silence', 'We will not silence again.', '係「俾」噤聲：be silenced。', 'mega people'],
          ['One voice~一把聲|is~係|easy~容易|to ignore~唔理會', 'SVCM', '一把聲，好容易俾人忽略。', '3:to be ignore,to ignoring', 'One voice is easy to be ignore.', 'easy 後面直接用 to ignore。', 'ear cross']
        ] },
        { name: '唔准做、有權做', s: [
          ['They~佢哋|were banned~俾禁止|from voting~投票', 'SVM', '佢哋俾人禁止投票。', '2:to vote,from vote', 'They were banned to vote.', '禁止：from 加 -ing。', 'vote cross'],
          ['The law~法律|entitles~令人有權|you~你|to a free lawyer~得到免費律師', 'SVOM', '法律俾你權利，免費得到律師。', '3:for a free lawyer,of a free lawyer', 'The law entitles you for a free lawyer.', '有權得到：entitle … to。', 'scale man'],
          ['Nobody~冇人|should have to choose~應該要選擇|between food and heat~食物定係暖氣', 'SVM', '冇人應該要喺食物同暖氣之間選擇。', '1:should has to choose,should have choose', 'Nobody should has to choose between food and heat.', 'should 後面用原形：have to。', 'bowl fire'],
          ['We~我哋|are standing up~正站出嚟|for those who cannot~為嗰啲唔可以嘅人', 'SVM', '我哋為企唔出嚟嘅人企出嚟。', '2:for them who cannot,for those which cannot', 'We are standing up for them who cannot.', '「嗰啲人」：those who。', 'people banner'],
          ['Not one of them~佢哋冇一個|went~去|to work~返工|that day~嗰日', 'SVAM', '嗰日，佢哋冇一個返工。', '1:go,gone', 'Not one of them go to work that day.', '講以前嘅一日：went。', 'woman cross']
        ] }
      ]
    },
    {
      name: '公文嘅長細字', shape: 'MSV', plus: 1, idea: '協議同公文愛用三個字嘅「長細字」：in response to（回應）、in accordance with（按照）、on behalf of（代表）。將三個字當一個字睇，後面跟住名詞。',
      ex: 0,
      cmp: [['In according to the rules, we stopped.', 'In accordance with the rules, we stopped.', '「按照」：in accordance with，三個字一齊記。'], ['On behalf the team, thank you.', 'On behalf of the team, thank you.', '最後嗰個 of 唔可以漏。']],
      lessons: [
        { name: '代表、按照', s: [
          ['I~我|am writing~正寫信|in response to your letter~回覆你嘅信', 'SVM', '我寫呢封信回覆你。', '2:in response of your letter,for response to your letter', 'I am writing in response of your letter.', '「回應」：in response to。', 'letter arrow'],
          ['On behalf of the team,~代表全隊|I~我|thank~多謝|you~你', 'MSVO', '我代表全隊多謝你。', '0:On behalf the team;,In behalf for the team;', 'On behalf the team, I thank you.', '「代表」：on behalf of。', 'people heart'],
          ['In accordance with the rules,~按照規則|the game~比賽|was stopped~停止咗', 'MSV', '按照規則，比賽停止咗。', '0:In accordance to the rules;,In according with the rules;', 'In accordance to the rules, the game was stopped.', '「按照」：in accordance with。', 'list hand'],
          ['In the event of snow,~萬一落雪|we~我哋|will meet~會開會|online~喺網上', 'MSVA', '萬一落雪，我哋改喺網上開會。', '0:In event of snow;,At the event of snow;', 'In event of snow, we will meet online.', '「萬一」：in the event of。', 'snow cam'],
          ['He~佢|signed~簽咗|it~佢|in the presence of two witnesses~喺兩名證人面前', 'SVOM', '佢當住兩名證人嘅面簽咗名。', '3:in presence two witnesses,at the presence of two witnesses', 'He signed it in presence two witnesses.', '「當住…嘅面」：in the presence of。', 'pen people']
        ] },
        { name: '結果、交換、關於', s: [
          ['As a result of the talks,~談判之後|the border~邊界|reopened~重開咗', 'MSV', '談判之後，邊界重開咗。', '0:As a result from the talks;,As result of the talks;', 'As a result from the talks, the border reopened.', '「因為…而」：as a result of。', 'map door'],
          ['They~佢哋|offered~提出|fish~魚|in exchange for salt~嚟換鹽', 'SVOM', '佢哋提出用魚換鹽。', '3:in exchange of salt,for exchange to salt', 'They offered fish in exchange of salt.', '攞嚟換乜嘢：in exchange for。', 'fish bag'],
          ['With regard to the price,~關於價錢|we~我哋|are still talking~仲傾緊', 'MSV', '關於價錢，我哋仲傾緊。', '0:With regard of the price;,On regard to the price;', 'With regard of the price, we are still talking.', '「關於」：with regard to。', 'price speech'],
          ['In terms of size,~論大細|the island~嗰個島|is~係|nothing special~冇乜嘢特別', 'MSVC', '論大細，嗰個島冇乜嘢特別。', '0:In term of size;,On terms of size;', 'In term of size, the island is nothing special.', '「論…方面」：in terms of，terms 有 s。', 'scale boat'],
          ['Both sides~雙方|agreed~同意|to leave the island alone~唔再碰嗰個島', 'SVN', '雙方同意唔再碰嗰個島。', '2:leaving the island alone,to left the island alone', 'Both sides agreed leaving the island alone.', 'agreed 後面用 to。', 'shake boat']
        ] },
        { name: '協議嘅語氣', s: [
          ['Each side~每一方|shall pay~須支付|half of the cost~一半費用', 'SVO', '每一方須支付一半費用。', '1:shall pays,shall to pay', 'Each side shall pays half of the cost.', '合約嘅 shall ＝一定要；後面用原形。', 'scale money'],
          ['Neither party~任何一方都唔|may enter~可以入去|without asking~冇先問', 'SVM', '任何一方都唔可以未問先進。', '1:may not enter,mays enter', 'Neither party may not enter without asking.', 'Neither 已經有「唔」。', 'door cross'],
          ['This agreement~本協議|comes into force~生效|at midnight~午夜', 'SVM', '本協議午夜生效。', '1:comes to force,come into force', 'This agreement comes to force at midnight.', '開始有效：come into force。', 'pen clock'],
          ['Subject to approval,~只要得到批准|work~工程|will begin~會開始|in May~喺五月', 'MSVM', '只要得到批准，工程五月開始。', '0:Subject of approval;,Subjected for approval;', 'Subject of approval, work will begin in May.', '「要視乎」：subject to。', 'stamp helmet'],
          ['The two sides~雙方|have yet to agree~仲未同意|on a date~日期', 'SVM', '雙方仲未傾好日期。', '1:have yet agree,have to yet agree', 'The two sides have yet agree on a date.', '「仲未」：have yet to，唔使 not。', 'calendar question']
        ] }
      ]
    },
    {
      name: '傳落嚟同習慣', shape: 'SVM', plus: 1, idea: '講傳統有三招：由幾時開始（date back to）；點樣傳落嚟（be handed down、named after）；人習慣咗（be used to 加 -ing）。小心：used to 係以前，be used to 係習慣。',
      ex: 0,
      cmp: [['I am used to sit on the floor.', 'I am used to sitting on the floor.', '「習慣」後面嘅動作加 -ing。'], ['The street is named by a baker.', 'The street is named after a baker.', '用邊個嘅名字：named after。']],
      lessons: [
        { name: '由邊度嚟', s: [
          ['The temple~嗰座廟|dates back~可以追溯|to 1640~到 1640 年', 'SVM', '嗰座廟喺 1640 年建成。', '2:from 1640,in 1640', 'The temple dates back from 1640.', 'dates back 後面用 to。', 'torii clock'],
          ['This song~呢首歌|has been sung~一直有人唱|for centuries~幾百年', 'SVM', '呢首歌已經唱咗幾百年。', '1:has been sang,has sung', 'This song has been sang for centuries.', 'sing、sang、sung：been 後面用 sung。', 'sax calendar'],
          ['The street~嗰條街|is named~命名|after a baker~用麵包師嘅名字', 'SVM', '嗰條街用一位麵包師嘅名字命名。', '2:by a baker,of a baker', 'The street is named by a baker.', '用邊個嘅名字：named after。', 'sign cake'],
          ['Nobody~冇人|knows~知|how the custom began~呢個習俗點樣開始', 'SVO', '冇人知呢個習俗點樣開始。', '2:how did the custom begin,how the custom begun', 'Nobody knows how did the custom begin.', '放喺句子入面嘅問題，唔使倒轉。', 'question globe'],
          ['The recipe~嗰個食譜|was handed down~傳咗落嚟|from mother to daughter~由媽媽到女', 'SVM', '嗰個食譜由媽媽傳俾女。', '1:was hand down,handed down', 'The recipe was hand down from mother to daughter.', '食譜係俾人傳落嚟嘅：handed。', 'pot woman']
        ] },
        { name: '習慣同規矩', s: [
          ['I~我|am used to~習慣咗|sitting on the floor~坐喺地下', 'SVO', '我習慣咗坐喺地下。', '2:sit on the floor,to sit on the floor', 'I am used to sit on the floor.', '習慣：be used to 後面用 -ing。', 'man home'],
          ['You~你|will soon get used to~好快會習慣|the bell~嗰鐘聲', 'SVO', '你好快會習慣嗰啲鐘聲。', '1:will soon get use to,will soon used to', 'You will soon get use to the bell.', 'used 嘅 d 唔可以漏。', 'bell ear'],
          ['It~呢件事|is~係|customary~跟習俗|to take off your shoes~脫鞋', 'SVCM', '跟習俗，要脫鞋。', '3:take off your shoes,to taking off your shoes', 'It is customary take off your shoes.', '後面嘅動作要有 to。', 'shoe door'],
          ['Guests~客人|are expected~應該|to arrive on time~準時到', 'SVN', '客人應該準時到達。', '1:are expecting,expected', 'Guests are expecting to arrive on time.', '人哋期望你做：are expected to。', 'clock door'],
          ['Every village~每條村|has~有|its own way~自己嘅方法|of making it~去做佢', 'SVOD', '每條村都有自己嘅做法。', '2:it own way,its way own', 'Every village has it own way of making it.', '「佢嘅」：its，有 s。', 'home bowl']
        ] },
        { name: '變咗，定係冇變', s: [
          ['Fewer and fewer people~越嚟越少人|know~識得|how to do it~點樣做', 'SVO', '越嚟越少人識得點樣做。', '0:Less and less people,Few and few people', 'Less and less people know how to do it.', '數得到嘅人，用 fewer。', 'people hand'],
          ['The craft~嗰門手藝|is dying out~就快失傳|fast~好快', 'SVM', '嗰門手藝好快就要失傳。', '1:is dead out,is die out', 'The craft is dead out fast.', '慢慢消失：is dying out。', 'hand clock'],
          ['To this day,~直到今日|no one~冇人|sits~坐|in that chair~喺嗰張櫈', 'MSVA', '直到今日，都冇人坐嗰張櫈。', '0:To these days;,At this day;', 'To these days, no one sits in that chair.', '「直到今日」：to this day。', 'chair calendar'],
          ['Once every twenty years,~每二十年一次|they~佢哋|build~建|it~佢|again~再', 'MSVOM', '每二十年，佢哋重建一次。', '0:One every twenty years;,Once each twenty year;', 'One every twenty years, they build it again.', '「一次」係 once，唔係 one。', 'torii calendar'],
          ['Those who forget~唔記得嘅人|have to learn~要學|it all~全部|again~再一次', 'SVOM', '唔記得嘅人，要由頭再學。', '0:Those who forgets,They who forget', 'Those who forgets have to learn it all again.', '「嗰啲人」多過一個：forget 唔加 s。', 'book redo']
        ] }
      ]
    },
    {
      name: '祝福同心願', shape: 'SVO', plus: 1, idea: '祝福人哋，將 May 放最前：May you be happy。舉杯講 Here is to …。心入面想、現實唔係咁樣，動詞用過去式：I wish he were here、I would rather you stayed。',
      ex: 0,
      cmp: [['I would rather you stay.', 'I would rather you stayed.', '寧願「人哋」做：用過去式。'], ['She is marrying with Tom.', 'She is marrying Tom.', 'marry 後面直接係人，唔使 with。']],
      lessons: [
        { name: '舉杯祝福', s: [
          ['May~願|you both~你哋兩位|be~係|very happy~好幸福嘅', 'VSVC', '祝你哋兩位永遠幸福。', '0:Might,Can', 'Might you both be very happy.', '祝福，將 May 放最前。', 'ring heart'],
          ["Here's~呢杯敬|to the bride~新娘|and the groom~同新郎", 'VMM', '敬新娘同新郎一杯！', '1:for the bride,at the bride', "Here's for the bride and the groom.", "舉杯敬酒：Here's to。", 'cup ring'],
          ['We~我哋|wish~祝|you~你哋|a long life together~一齊長長久久', 'SVIO', '祝你哋白頭到老。', '1:hope,wishes', 'We hope you a long life together.', '祝人哋一樣嘢：wish you。', 'heart mptree'],
          ['Let~俾|us~我哋|raise~舉起|our glasses~我哋嘅酒杯', 'VOVO', '等我哋舉杯。', '2:rise,to raise', 'Let us rise our glasses.', '舉起嘢係 raise；rise 係自己升。', 'cup hand'],
          ['I~我|could not be~唔可以更加|happier~開心|for you~為你', 'SVCM', '我替你開心到不得了。', '2:happy,more happy', 'I could not be happy for you.', '唔可以再更加開心 ＝ 最開心：happier。', 'smile heart']
        ] },
        { name: '心入面咁樣想', s: [
          ['I~我|wish~但願|your father~你爸爸|were here~喺呢度', 'SVSV', '但願你爸爸喺呢度。', '3:is here,will be here', 'I wish your father is here.', '心願唔係事實，用 were。', 'heart man'],
          ['I~我|would rather~寧願|you~你|stayed~留低', 'SVSV', '我寧願你留低。', '3:to stay,staying', 'I would rather you to stay.', '寧願人哋做：動詞用過去式。', 'home heart'],
          ['He~佢|danced~跳舞|as if nobody were watching~好似冇人望住', 'SVM', '佢跳到好似冇人望住咁。', '2:as if nobody are watching,as nobody were watching', 'He danced as if nobody are watching.', '唔係真嘅，用 were。', 'man star'],
          ['If only~如果|every day~每日|were~係|like this~好似咁樣', 'MSVC', '如果每日都好似咁樣就好喇。', '0:Only if,If just', 'Only if every day were like this.', 'If only 係願望；only if 係「除非」。', 'sun heart'],
          ['I~我|would not change~唔會改變|a single thing~任何一樣嘢', 'SVO', '我一樣都唔會改。', '2:a single things,the single things', 'I would not change a single things.', 'single 係「單獨一個」，後面唔加 s。', 'heart check']
        ] },
        { name: '一家人', s: [
          ['She~佢|takes after~好似|her grandmother~佢嘅外婆', 'SVO', '佢好似足外婆。', '1:looks after,takes like', 'She looks after her grandmother.', 'take after 係「好似」；look after 係照顧。', 'woman frame'],
          ['He~佢|is related~係親戚|to half the village~同半條村', 'SVM', '半條村都係佢嘅親戚。', '2:with half the village,of half the village', 'He is related with half the village.', '同邊個係親戚：related to。', 'mptree people'],
          ['They~佢哋|have been married~結咗婚|for forty years~四十年', 'SVM', '佢哋結咗婚四十年喇。', '1:are married,have been marry', 'They are married for forty years.', '由以前到而家：have been married。', 'ring calendar'],
          ['The children~細路|get on~合得嚟|with their stepfather~同佢哋嘅繼父', 'SVM', '細路同繼父好合得嚟。', '2:to their stepfather,for their stepfather', 'The children get on to their stepfather.', '合得嚟：get on with。', 'kid man'],
          ['She~佢|is marrying~要嫁俾|the boy next door~隔籬嘅男仔', 'SVO', '佢要嫁俾隔籬嗰個男仔。', '1:is marrying with,is marry to', 'She is marrying with the boy next door.', 'marry 後面直接係人，唔使 with。', 'ring home']
        ] }
      ]
    },
    /* 第十四程「好奇心」 */
    {
      name: '輪到邊個、點樣算贏', shape: 'SVCN', plus: 1, idea: '玩遊戲嘅英文有三招。輪到邊個：It is my turn to …。點樣算贏：the first player to …。唔准做乜嘢：stop you from …，from 後面加 ing。',
      ex: 0,
      cmp: [['It is my turn washing up.', 'It is my turn to wash up.', '輪到邊個做：turn 後面用 to 加動詞。'], ['The first player reaches home wins.', 'The first player to reach home wins.', '「第一個做到嘅人」：中間加 to。']],
      lessons: [
        { name: '輪到邊個', s: [
          ['It~（呢件事）|is~係|my turn~輪到我|to roll the dice~擲骰子', 'SVCN', '輪到我擲骰子喇。', '3:rolling the dice,roll the dice', 'It is my turn rolling the dice.', '輪到邊個做：turn 後面用 to 加動詞。', 'dice man'],
          ['We~我哋|take turns~輪流|to drive~揸車', 'SVN', '我哋輪流揸車。', '1:take turn,make turns', 'We take turn to drive.', '「輪流」一定多過一次，所以 turns 有 s。', 'car people'],
          ['Whose turn~輪到邊個|is~係|it~呢件事|to wash up~洗碗', 'CVSN', '輪到邊個洗碗？', "0:Who turn,Who's turn", 'Who turn is it to wash up?', "「邊個嘅」係 whose；who's 係 who is。", 'plate question'],
          ['Deal~派俾|each player~每個玩家|five cards~五張牌', 'VIO', '派俾每個玩家五張牌。', '1:each players,every players', 'Deal each players five cards.', 'each 後面淨係講一個，唔加 s。', 'cards people'],
          ['Please wait~請等|until everyone~到每個人|has had a turn~都玩過一次', 'VSV', '請等到每個人都玩過一次。', '2:have had a turn,has have a turn', 'Please wait until everyone have had a turn.', 'everyone 當作一個人：用 has。', 'people clock']
        ] },
        { name: '點樣算贏', s: [
          ['The first player~第一個玩家|to reach home~到達終點嘅|wins~贏', 'SDV', '最先到終點嘅玩家贏。', '1:reaches home,reach home', 'The first player reaches home wins.', '「第一個做到嘅」：the first … to …。', 'trophy home'],
          ['The last one~最後一個|to leave~離開嘅|turns off~熄咗|the lights~燈', 'SDVO', '最後離開嘅人要熄燈。', '2:turn off,turning off', 'The last one to leave turn off the lights.', '主角係 the last one，一個人：turns。', 'door light'],
          ['The player~玩家|with the most points~分數最高嘅|is~係|the winner~贏家', 'SDVC', '分數最高嘅玩家贏。', '1:with the more points,with most the points', 'The player with the more points is the winner.', '三個人以上比較，用 the most。', 'trophy star'],
          ['You~你|win~贏|by using all your cards~靠用完所有牌', 'SVM', '用完所有牌，你就贏。', '2:by use all your cards,with use all your cards', 'You win by use all your cards.', 'by 後面嘅動詞加 ing。', 'cards trophy'],
          ['Nobody~冇人|has beaten~打敗過|her record~佢嘅紀錄|yet~仲', 'SVOM', '仲未有人打破佢嘅紀錄。', '1:has beat,have beaten', 'Nobody has beat her record yet.', 'beat、beat、beaten：has 後面用第三個。', 'record cross']
        ] },
        { name: '唔准咁樣', s: [
          ['This rule~呢條規則|stops~阻止|people~啲人|from cheating~出貓', 'SVOM', '呢條規則防止有人出貓。', '3:to cheat,from cheat', 'This rule stops people to cheat.', '阻止人哋做：stop … from 加 ing。', 'cards cross'],
          ['Nothing~乜嘢都|can keep~唔可以阻止|him~佢|from playing~玩', 'SVOM', '乜嘢都唔可以阻止佢玩。', '3:to play,of playing', 'Nothing can keep him to play.', 'keep … from ing 都係「阻止」。', 'dice heart'],
          ['Once you let go,~你一放手|you~你|cannot take~唔可以攞|the move~嗰一步|back~返嚟', 'MSVOM', '一放手，就唔可以反悔。', '0:Once you will let go;,Once you letting go;', 'Once you will let go, you cannot take the move back.', 'once 後面講將來，都用現在式。', 'hand cross'],
          ['You~你|lose~失去|a turn~一次機會|if you land on red~如果行到紅色格', 'SVOM', '行到紅色格，就停一次。', '1:loose,lost', 'You loose a turn if you land on red.', 'lose 係失去；loose 係鬆，多咗一個 o。', 'dice cross'],
          ['No player~冇玩家|may hold~可以攞住|more than seven cards~多過七張牌', 'SVO', '每個玩家最多攞七張牌。', '2:more than seven card,more seven cards', 'No player may hold more than seven card.', '七張：cards 要加 s。', 'cards hand']
        ] }
      ]
    },
    {
      name: '唔肯動、出咗毛病', shape: 'SVM', plus: 1, idea: "嘢壞咗，英文會當佢有脾氣：won't 唔止係「將來唔會」，都係「點樣都唔肯」。想講有毛病，用 something wrong with。",
      ex: 0,
      cmp: [["The car doesn't will start.", "The car won't start.", "「唔肯」：won't 後面直接加動詞。"], ['There is wrong something with it.', 'There is something wrong with it.', '形容 something，形容詞放後面。']],
      lessons: [
        { name: '佢唔肯', s: [
          ["The car~車|won't start~發郁唔到|in cold weather~天凍嗰陣", 'SVM', '天一凍，架車就開唔着。', "1:won't to start,doesn't will start", "The car won't to start in cold weather.", "won't 後面直接係動詞，唔使 to。", 'car snow'],
          ["This stain~呢塊污漬|won't come out~洗唔掉|in the wash~喺洗衣機入面", 'SVM', '呢塊污漬點樣都洗唔掉。', "1:won't go up,don't come out", "This stain won't go up in the wash.", '污漬、牙「離開」：come out。', 'shirt cross'],
          ['The lid~蓋子|refuses~唔肯|to move~動', 'SVN', '蓋子點樣都唔肯動。', '2:moving,move', 'The lid refuses moving.', 'refuse 後面用 to 加動詞。', 'cup hand'],
          ['The window~窗|is stuck~卡住咗|halfway~喺一半', 'SVM', '窗卡喺一半，唔上唔下。', '1:is stick,stucks', 'The window is stick halfway.', '卡住咗：stuck，係一個狀態。', 'window cross'],
          ["However hard I push,~無論我幾大力推|it~佢|won't budge~郁都唔郁", 'MSV', '無論幾大力推，佢郁都唔郁。', '0:However I push hard;,How ever I hard push;', "However I push hard, it won't budge.", 'however 後面緊接形容詞或者副詞。', 'door hand']
        ] },
        { name: '邊度唔啱', s: [
          ['There~（有）|is~有|something wrong~有啲唔啱|with the brakes~煞車掣', 'SVCM', '煞車有啲毛病。', '2:wrong something,something wrongly', 'There is wrong something with the brakes.', 'something 後面先放形容詞。', 'car cross'],
          ['What~乜嘢|is~係|the matter~毛病|with your phone~你嘅電話', 'CVSM', '你嘅電話有乜嘢毛病？', '3:of your phone,in your phone', 'What is the matter of your phone?', '邊樣嘢有毛病：with。', 'phone question'],
          ['The heater~暖爐|makes~發出|a funny noise~怪聲|at night~夜晚', 'SVOM', '暖爐夜晚會發出怪聲。', '1:does,says', 'The heater does a funny noise at night.', '發出聲：make a noise。', 'sound moon'],
          ['It~佢|worked~運作|perfectly~完全正常|until this morning~直到今朝', 'SVMM', '直到今朝，佢仲係好好嘅。', '2:perfect,more perfect', 'It worked perfect until this morning.', '點樣運作：perfectly，加 ly。', 'phone clock'],
          ['The machine~機器|gave~俾咗|no warning~冇警告|before it broke~壞之前', 'SVOM', '機器壞之前，毫無先兆。', '2:not warning,no warn', 'The machine gave not warning before it broke.', '名詞前面用 no，唔使 not。', 'light cross']
        ] },
        { name: '值唔值得修', s: [
          ['These shoes~呢雙鞋|need~需要|mending~補返', 'SVN', '呢雙鞋要補喇。', '2:to mend,mended', 'These shoes need to mend.', '嘢需要「俾人修」：need 加 ing。', 'shoe redo'],
          ['It~佢|is not worth~唔值得|repairing~維修', 'SVN', '佢唔值得整返。', '2:to repair,repair', 'It is not worth to repair.', 'worth 後面加 ing。', 'money cross'],
          ['It~（呢件事）|would be~會係|cheaper~平少少|to buy a new one~買一個新嘅', 'SVCN', '買個新嘅仲平少少。', '2:more cheap,cheapest', 'It would be more cheap to buy a new one.', '短字比較：cheap 加 er。', 'shop money'],
          ['With a little oil,~加少少油|it~佢|will be~會係|as good as new~好似新嘅一樣', 'MSVC', '加少少油，佢就同新嘅一樣。', '3:as good than new,so good as new', 'With a little oil, it will be as good than new.', '一樣：as … as，兩邊都係 as。', 'drop star'],
          ['Unplug~拔掉插頭|it~佢|before you touch it~碰佢之前', 'VOM', '碰佢之前，先拔咗插頭。', '2:before you will touch it,before touch it', 'Unplug it before you will touch it.', 'before 後面講將來，都用現在式。', 'light hand']
        ] }
      ]
    },
    {
      name: '用嚟做乜嘢、靠乜嘢動', shape: 'SVM', plus: 1, idea: '介紹一件嘢，講三件事就夠。用嚟做乜嘢：is designed to …。靠乜嘢動：runs on …。佢令你可以點樣：allows you to …。',
      ex: 0,
      cmp: [["It is designed for fit a child's hand.", "It is designed to fit a child's hand.", '後面係動詞用 to；後面係名詞用 for。'], ['The app lets you to see in the dark.', 'The app lets you see in the dark.', 'let 後面唔使 to；allow 後面要用 to。']],
      lessons: [
        { name: '用嚟做乜嘢', s: [
          ['The handle~手柄|is designed~設計成|to fit a small hand~適合細手', 'SVN', '手柄係為細手設計嘅。', '2:for fit a small hand,fit a small hand', 'The handle is designed for fit a small hand.', '後面係動詞，用 to。', 'hand check'],
          ['This chair~呢張椅|is designed~設計|for long flights~為長途飛機', 'SVM', '呢張椅係為長途飛機設計嘅。', '2:to long flights,for long flight', 'This chair is designed to long flights.', '後面係名詞，用 for。', 'chair plane'],
          ['This knife~呢把刀|is used~用嚟|for cutting bread~切麵包', 'SVM', '呢把刀用嚟切麵包。', '2:for cut bread,to cutting bread', 'This knife is used for cut bread.', 'for 後面嘅動詞加 ing。', 'plate check'],
          ['The small hole~細洞|is~係|there~喺嗰度|to let the steam out~俾蒸氣出嚟', 'SVAN', '嗰個細洞係俾蒸氣出嚟嘅。', '3:let the steam out,to letting the steam out', 'The small hole is there let the steam out.', '講目的，用 to 加動詞。', 'pot drop'],
          ['What~乜嘢|is~係|this button~呢個掣|for~用嚟做', 'CVSM', '呢個掣係用嚟做乜嘢嘅？', '3:to,use', 'What is this button to?', '問用途：What … for，for 放最尾。', 'question hand']
        ] },
        { name: '靠乜嘢動', s: [
          ['The clock~時鐘|runs on~靠|a single battery~一粒電池', 'SVO', '時鐘靠一粒電池就可以動。', '1:runs with,run on', 'The clock runs with a single battery.', '機器靠乜嘢動：run on。', 'clock light'],
          ['The lamp~燈|is powered~推動|by the sun~由太陽', 'SVM', '呢盞燈靠太陽能發電。', '1:is power,powered is', 'The lamp is power by the sun.', '「俾」供電：is powered。', 'light sun'],
          ['The bag~袋|is made~做成|from old tyres~由舊車胎', 'SVM', '呢個袋係用舊車胎做嘅。', '1:is making,is make', 'The bag is making from old tyres.', '「俾」做出嚟：is made。', 'bag redo'],
          ['It~佢|weighs~重|less than an egg~比雞蛋輕', 'SVM', '佢輕過一隻雞蛋。', '1:weight,is weigh', 'It weight less than an egg.', 'weigh 係動作；weight 係名詞。', 'egg scale'],
          ['The new model~新款|uses~用|half the energy~一半能量|of the old one~舊款嘅', 'SVOD', '新款嘅耗電量，得舊款一半。', '2:half energy the,the half energy', 'The new model uses the half energy of the old one.', '一半：half 放喺 the 前面。', 'light graph']
        ] },
        { name: '令你可以', s: [
          ['The app~呢個程式|allows~容許|the blind~失明嘅人|to read signs~睇招牌', 'SVON', '呢個程式令失明嘅人都可以睇招牌。', '3:read signs,reading signs', 'The app allows the blind read signs.', 'allow 後面嘅動作要有 to。', 'phone sign'],
          ['This door~呢道門|lets~俾|the cat~貓|come and go~自由出入', 'SVOV', '呢道細門俾貓自由出入。', '3:to come and go,comes and goes', 'This door lets the cat to come and go.', 'let 後面嘅動作唔使 to。', 'cat door'],
          ['The ramp~斜道|makes~令|it~（呢件事）|easier~容易|to get in~入去', 'SVOCN', '有咗斜道，入去容易得多。', '3:more easy,easily', 'The ramp makes it more easy to get in.', 'easy 嘅比較係 easier。', 'home arrow'],
          ['It~佢|saves~節省|me~我|an hour a day~每日一個鐘', 'SVIO', '佢每日幫我慳返一個鐘。', '1:saves for,save', 'It saves for me an hour a day.', 'save 後面直接講邊個，再講幾多。', 'clock heart'],
          ['Thanks to her invention,~多得佢嘅發明|deaf people~失聰嘅人|can enjoy~可以享受|concerts~音樂會', 'MSVO', '多得佢嘅發明，失聰嘅人都可以享受音樂會。', '0:Thank to her invention;,Thanks for her invention;', 'Thanks for her invention, deaf people can enjoy concerts.', '「多得」：thanks to，後面講原因。', 'mic heart']
        ] }
      ]
    },
    {
      name: '變成咗、以乜嘢出名', shape: 'SVOM', plus: 1, idea: '講一個地方嘅過去同將來。變成：turn … into …。以乜嘢出名：is known for …。就快發生：is set to …。',
      ex: 0,
      cmp: [['They turned the factory to be a museum.', 'They turned the factory into a museum.', '變成：turn … into 加名詞。'], ['The island is known of its beaches.', 'The island is known for its beaches.', '以乜嘢出名：known for。']],
      lessons: [
        { name: '由舊變新', s: [
          ['They~佢哋|turned~改成|the factory~工廠|into a museum~變成博物館', 'SVOM', '佢哋將工廠改咗做博物館。', '3:to a museum,in a museum', 'They turned the factory to a museum.', '變成另一樣嘢：into。', 'home redo'],
          ['The church~教堂|was converted~改建|into six flats~成六個單位', 'SVM', '教堂改建成六個單位。', '1:was convert,converted was', 'The church was convert into six flats.', '「俾」改建：was converted。', 'home key'],
          ['The old prison~舊監獄|is now~而家係|a hotel~酒店', 'SVC', '舊監獄而家係一間酒店。', '1:now is being,are now', 'The old prison are now a hotel.', '一座監獄：is。now 放喺 is 後面。', 'bed key'],
          ['A car park~停車場|has replaced~取代咗|the market~市場', 'SVO', '停車場取代咗市場。', '1:has replace,have replaced', 'A car park has replace the market.', 'has 後面用 replaced。', 'car shop'],
          ['What was once a village~以前嘅小村莊|now has~而家有|three million people~三百萬人', 'SVO', '以前嘅小村莊，而家有三百萬人。', '2:three millions people,three million of people', 'What was once a village now has three millions people.', '前面有數字，million 唔加 s。', 'people graph']
        ] },
        { name: '出名同四周', s: [
          ['The city~城市|is~係|home~屋企|to nine million people~九百萬人嘅', 'SVCM', '呢個城市住咗九百萬人。', '3:for nine million people,of nine million people', 'The city is home for nine million people.', '邊個住喺嗰度：home to。', 'home people'],
          ['The island~嗰個島|is known~出名|for its beaches~因為沙灘', 'SVM', '嗰個島以沙灘出名。', '2:of its beaches,with its beaches', 'The island is known of its beaches.', '以乜嘢出名：known for。', 'wave star'],
          ['The lake~湖|is surrounded~圍住|by mountains~俾羣山', 'SVM', '湖嘅四面都係山。', '1:is surround,surrounds', 'The lake is surround by mountains.', '「俾」圍住：is surrounded。', 'mountain drop'],
          ['A river~一條河|divides~分開|the town~小鎮|in two~成兩邊', 'SVOM', '一條河將小鎮分成兩半。', '3:to two,by two', 'A river divides the town to two.', '分成幾多份：in two、in three。', 'wave map'],
          ['There~（有）|is~有|a bus stop~巴士站|within walking distance~行路就到', 'SVCM', '行路就到嘅地方有巴士站。', '3:within walk distance,in walking a distance', 'There is a bus stop within walk distance.', '步行距離：walking distance。', 'bus shoe']
        ] },
        { name: '就快發生', s: [
          ['The bridge~大橋|is set~預定|to open in May~五月開通', 'SVN', '大橋預定五月開通。', '2:open in May,opening in May', 'The bridge is set opening in May.', '預定會發生：is set to 加動詞。', 'bridge calendar'],
          ['The old cinema~舊戲院|is to be~將會|pulled down~拆咗', 'SVC', '舊戲院將會俾人拆咗。', '2:pull down,pulling down', 'The old cinema is to be pull down.', 'be 後面係「俾人拆」：pulled。', 'film cross'],
          ['The new line~新路線|is expected~預計|to cost two billion~花二十億', 'SVN', '新路線預計要花二十億。', '1:expects,is expecting', 'The new line expects to cost two billion.', '係人哋預計佢：is expected。', 'train money'],
          ['The park~公園|is still~定係|under construction~喺建造中', 'SVC', '公園仲起緊。', '2:in constructing,under constructing', 'The park is still under constructing.', '「建造中」：under construction。', 'tree crane'],
          ['The plan~計劃|has yet~仲未|to be approved~得到批准', 'SVN', '計劃仲未得到批准。', '1:is yet not,have yet', 'The plan have yet to be approved.', '「仲未」：has yet to，唔使再加 not。', 'stamp cross']
        ] }
      ]
    },
    {
      name: '聽到佢唱緊、好似乜嘢', shape: 'SVOV', plus: 1, idea: 'hear、see、watch 後面可以跟「邊個」加「做緊乜嘢」：I heard her singing。令人諗起乜嘢，用 remind … of。',
      ex: 0,
      cmp: [['I heard her sang.', 'I heard her singing.', 'heard 已經講咗係以前，後面用 ing。'], ['This song reminds me my school.', 'This song reminds me of my school.', '令你諗起乜嘢，要有 of。']],
      lessons: [
        { name: '聽到、見到邊個做緊', s: [
          ['I~我|heard~聽到|her~佢|singing in the shower~沖涼時唱歌', 'SVOV', '我聽到佢沖涼嗰陣唱緊歌。', '3:sang in the shower,to sing in the shower', 'I heard her sang in the shower.', '聽到邊個「做緊」：加 ing。', 'mic drop'],
          ['We~我哋|watched~望住|the band~樂隊|set up~搭台', 'SVOV', '我哋望住樂隊搭台。', '3:to set up,sets up', 'We watched the band to set up.', '由頭睇到尾：動詞用原形，唔使 to。', 'mic people'],
          ['Can~可唔可以|you~你|hear~聽到|the rain~雨|falling~落下', 'VSVOV', '你聽到落雨聲嗎？', '4:to fall,falls', 'Can you hear the rain to fall?', '落緊嘅雨：falling。', 'rain question'],
          ['He~佢|felt~感覺到|the floor~地板|shaking~喺震動', 'SVOV', '佢感覺到地板震緊。', '1:felt that,fell', 'He fell the floor shaking.', 'feel 嘅過去係 felt；fell 係跌低。', 'man home'],
          ['I~我|have never heard~由冇聽過|him~佢|complain~抱怨', 'SVOV', '我從來冇聽過佢抱怨。', '3:complains,to complain', 'I have never heard him to complain.', '聽到邊個做：動詞用原形，唔加 s。', 'man cross']
        ] },
        { name: '好似乜嘢、令人諗起', s: [
          ['This song~呢首歌|reminds~令|me~我|of my school days~諗起返學嘅日子', 'SVOM', '呢首歌令我諗起返學嘅日子。', '3:my school days,about my school days', 'This song reminds me my school days.', '令人諗起乜嘢：remind … of。', 'mic book'],
          ['The flute~長笛|sounds~聽起嚟|like a bird~好似一隻雀', 'SVM', '長笛聽起嚟好似雀叫。', '1:sound,is sound', 'The flute sound like a bird.', '一枝長笛：sounds 加 s。', 'bird sound'],
          ['It~佢|sounds~聽起嚟|as if someone is crying~好似有人喊緊', 'SVN', '聽起嚟好似有人喊緊。', '2:like if someone is crying,as someone is crying', 'It sounds as someone is crying.', '後面係成件事：as if。', 'sound sad'],
          ['She~佢|is often compared~常俾比較|to her mother~同佢媽媽', 'SVM', '人哋成日攞佢同媽媽比。', '1:often compares,is often compare', 'She often compares to her mother.', '係人哋比較佢：is compared。', 'woman woman'],
          ['The two sisters~兩姊妹|sound~聽起嚟|exactly alike~一模一樣', 'SVC', '兩姊妹嘅聲一模一樣。', '2:exactly like,exact alike', 'The two sisters sound exactly like.', '放喺最尾，用 alike。', 'woman phone']
        ] },
        { name: '彈同唱', s: [
          ['He~佢|plays~彈|the guitar~結他|by ear~靠聽', 'SVOM', '佢唔睇譜，聽一次就會彈結他。', '3:by ears,with ear', 'He plays the guitar by ears.', '唔睇譜，靠聽嚟彈：by ear。', 'ear mic'],
          ['Everyone~每個人|sang along~跟住唱|with the chorus~副歌', 'SVM', '大家跟住副歌一齊唱。', '1:sang long,sing along with', 'Everyone sang long with the chorus.', '「跟住一齊」：along。', 'people mic'],
          ['I~我|cannot get~整唔行|that tune~嗰首曲|out of my head~離開我嘅腦', 'SVOA', '嗰首曲一直喺我腦入面轉。', '3:out my head,out of head', 'I cannot get that tune out my head.', '離開入面：out of。', 'brain sound'],
          ['She~佢|practised~練習|until her fingers hurt~直到手指痛', 'SVM', '佢練到手指都痛埋。', '2:until her fingers hurted,until her fingers hurts', 'She practised until her fingers hurts.', 'hurt 嘅過去式都係 hurt。', 'hand clock'],
          ['The louder they played,~佢哋彈得越大聲|the faster~越快|we~我哋|danced~跳', 'MMSV', '佢哋彈得越大聲，我哋跳得越快。', '1:the more fast,faster', 'The louder they played, faster we danced.', '越…越…：兩邊都要有 the。', 'mic graph']
        ] }
      ]
    },
    {
      name: '命中注定、千祈唔好', shape: 'SVN', plus: 1, idea: '故事愛預告結局：were never to 係「注定唔會」。警告用 whatever you do。講「一…就…」，用 as soon as、the instant。',
      ex: 0,
      cmp: [['They were never meet again.', 'They were never to meet again.', '注定唔會：were never to 加動詞。'], ['Whatever do you, do not look back.', 'Whatever you do, do not look back.', '唔係問句，you 放喺 do 前面。']],
      lessons: [
        { name: '注定嘅', s: [
          ['They~佢哋|were never~從此冇|to meet again~再見面', 'SVN', '佢哋從此再冇見面。', '2:meet again,meeting again', 'They were never meet again.', '注定唔會發生：were never to。', 'people cross'],
          ['He~佢|was destined~注定|to be king~做國王', 'SVN', '佢注定要做國王。', '1:destined was,was destiny', 'He was destiny to be king.', 'destiny 係名詞；注定要：was destined。', 'crown star'],
          ['It~（呢件事）|was only~只係|a matter of time~時間問題', 'SVC', '嗰個只係遲早嘅事。', '2:a matter time,matter of time', 'It was only a matter time.', '「遲早」：a matter of time。', 'clock arrow'],
          ['Every wish~每個願望|comes~嚟|with a price~帶住代價', 'SVM', '每個願望都有代價。', '1:come,is come', 'Every wish come with a price.', 'every 當作一個：comes。', 'star money'],
          ['Nobody~冇人|can escape~可以逃避|their fate~自己嘅命運', 'SVO', '冇人逃得過命運。', '1:can escape from the,cannot escape', 'Nobody cannot escape their fate.', 'nobody 已經講咗「冇」，唔使再加 not。', 'people star']
        ] },
        { name: '千祈唔好', s: [
          ['Whatever you do,~無論點樣|do not look~唔好睇|back~回頭', 'MVM', '無論點樣，千祈唔好回頭。', '0:Whatever do you;,What you do;', 'Whatever do you, do not look back.', '唔係問句：you 放喺 do 前面。', 'glasses cross'],
          ['Be careful~小心|what you wish for~你許嘅願', 'VN', '許願要小心。', '1:what do you wish for,what you wish', 'Be careful what do you wish for.', '唔係問句：you 放喺 wish 前面。', 'star question'],
          ['Under no circumstances~喺任何情況下都唔可以|must~（一定）|the box~盒|be opened~打開', 'MVSV', '無論如何，盒都唔可以打開。', '3:be open,opened', 'Under no circumstances must the box opened.', '「俾人打開」：be opened，唔好漏咗 be。', 'box cross'],
          ['If he so much as touches it,~佢只要碰一下|it~佢|turns~變|to gold~金', 'MSVM', '佢只要碰一下，樣嘢就變成金。', '0:If he so much touches it;,If he as much so touches it;', 'If he so much touches it, it turns to gold.', '「只要少少」：so much as。', 'hand crown'],
          ['You~你|may take~可以帶走|her~佢|on one condition~有一個條件', 'SVOM', '你可以帶佢走，但有一個條件。', '3:in one condition,with a one condition', 'You may take her in one condition.', '有條件：on one condition。', 'woman check']
        ] },
        { name: '一…就…', s: [
          ['As soon as she opened it,~佢一打開|everything~所有嘢|flew out~飛咗出嚟', 'MSV', '佢一打開，所有嘢都飛咗出嚟。', '0:As soon she opened it;,So soon as she opened it;', 'As soon she opened it, everything flew out.', '一…就…：as soon as，兩個 as。', 'box wave'],
          ['The instant he turned,~佢一轉身|she~佢|was~係|gone~唔見咗', 'MSVC', '佢一轉身，老婆就唔見咗。', '3:went,going', 'The instant he turned, she was went.', '唔見咗：was gone。', 'woman moon'],
          ['Hardly had he spoken~佢啱啱講完|when the ground~地面就|opened~裂開', 'MSV', '佢啱啱講完，塊地就裂開咗。', '0:Hardly he had spoken,Hardly had spoken he', 'Hardly he had spoken when the ground opened.', 'hardly 放最前，had 要跳到人前面。', 'man mountain'],
          ['From that day on,~由嗰日起|nobody~冇人|sang~唱歌', 'MSV', '由嗰日起，再冇人唱歌。', '0:From that day off;,Since that day on;', 'Since that day on, nobody sang.', '「由嗰日起」：from that day on。', 'mic cross'],
          ['Ever since,~從此|spring~春天|has come~嚟|once a year~每年一次', 'MSVM', '從此，春天每年嚟一次。', '2:is come,has came', 'Ever since, spring has came once a year.', 'come、came、come：has 後面用第三個。', 'tree calendar']
        ] }
      ]
    },
    /* 第十五程「冒險」 */
    {
      name: '離幾遠、花幾耐', shape: 'SVM', plus: 1, idea: '講距離：two miles away。講用咗幾耐：It took us three weeks to …，或者 We spent two days looking for …。一直做下去：kept、carried on、went on，後面全部加 ing。',
      ex: 0,
      cmp: [['The island is two miles far.', 'The island is two miles away.', '講咗數字，用 away；淨係講「好遠」先用 far。'], ['We kept to walk.', 'We kept walking.', '不停做：keep 後面嘅動詞加 ing。']],
      lessons: [
        { name: '離幾遠', s: [
          ['The island~嗰個島|is~係|two miles~兩英里|away from here~離呢度', 'SVCA', '嗰個島離呢度兩英里。', '3:far from here,away of here', 'The island is two miles far from here.', '講咗數字，用 away，唔使 far。', 'map wave'],
          ['How far~幾遠|is~係|it~呢段路|to the top~到山頂', 'CVSA', '到山頂有幾遠？', '0:How long far,How much far', 'How much far is it to the top?', '問距離：how far。', 'mountain question'],
          ['We~我哋|could see~睇到|land~陸地|in the distance~喺遠處', 'SVOA', '我哋睇到遠處有陸地。', '3:at distance,in a distance of', 'We could see land at distance.', '「喺遠處」係固定講法：in the distance。', 'boat glasses'],
          ["The nearest town~最近嘅城鎮|is~係|an hour's walk~行一個鐘嘅路|from the lighthouse~由燈塔起", 'SVCA', '由燈塔行到最近嘅城鎮，要一個鐘。', '2:one hour walk,a walk hour', 'The nearest town is one hour walk from the lighthouse.', "用時間講距離：an hour's walk。", 'home clock'],
          ['The ship~嗰艘船|sank~沉沒|a few miles~幾英里|off the coast~離岸', 'SVMA', '嗰艘船喺離岸幾英里處沉沒。', '2:a few mile,few of miles', 'The ship sank a few mile off the coast.', 'a few 係多過一個：miles。', 'boat wave']
        ] },
        { name: '花幾耐', s: [
          ['It~（呢件事）|took~用咗|us~我哋|three weeks~三個星期|to cross the ocean~橫過大洋', 'SVION', '我哋用咗三個星期橫過大洋。', '4:crossing the ocean,cross the ocean', 'It took us three weeks crossing the ocean.', 'It took 人 時間，後面用 to 加動詞。', 'boat calendar'],
          ['We~我哋|spent~用咗|two days~兩日|looking for~搵|the dog~嗰隻狗', 'SVOVO', '我哋用咗兩日搵嗰隻狗。', '3:to look for,look for', 'We spent two days to look for the dog.', 'spent 加時間，後面嘅動詞加 ing。', 'dog clock'],
          ['How long~幾耐|will~（會）|it~呢件事|take~要花|to fix the sail~整返好船帆', 'MVSVN', '整返好船帆要幾耐？', '0:How many time,How much long', 'How many time will it take to fix the sail?', '問時間長短：how long。', 'boat wrench'],
          ['It~（時間）|was~係|not long~冇幾耐|before we saw a light~就見到燈光', 'SVCM', '過咗冇幾耐，我哋就見到燈光。', '3:before we see a light,before see a light', 'It was not long before we see a light.', '講以前嘅事，後面都用 saw。', 'light clock'],
          ['He~佢|lived~生活|alone~獨自|at sea~喺海上|for 76 days~七十六天', 'SVMAM', '佢獨自喺海上過咗七十六天。', '3:in sea,on a sea', 'He lived alone in sea for 76 days.', '「喺海上」唔使 the：at sea。', 'boat man']
        ] },
        { name: '一直做下去', s: [
          ['We~我哋|kept rowing~不停划船|all night~成晚', 'SVM', '我哋成晚不停划船。', '1:kept to row,keep row', 'We kept to row all night.', 'keep 後面嘅動詞加 ing。', 'boat moon'],
          ['She~佢|carried on~繼續|swimming~游水|in the dark~喺黑暗中', 'SVOM', '佢喺黑暗中繼續游。', '2:to swim,swim', 'She carried on to swim in the dark.', 'carry on 後面都係 ing。', 'moon wave'],
          ['The captain~船長|went on~繼續|talking~講嘢|as if nothing had happened~好似乜嘢都冇發生', 'SVOM', '船長繼續講嘢，好似乜嘢都冇發生。', '3:like nothing happen,as if nothing has happen', 'The captain went on talking like nothing happen.', '「好似冇發生過」：as if nothing had happened。', 'boss speech'],
          ['Keep going~繼續走|until you~直到你|reach~到達|the river~嗰條河', 'VSVO', '一直行，行到河邊為止。', '2:will reach,reached', 'Keep going until you will reach the river.', 'until 後面講將來，都用現在式。', 'arrow wave'],
          ['It~（天氣）|rained~落雨|for days on end~連續好多天', 'SVM', '雨連續下咗好多天。', '2:for days in end,for day on end', 'It rained for days in end.', '「連續不停」：on end。', 'rain calendar']
        ] }
      ]
    },
    {
      name: '保持咁樣、隔幾耐一次', shape: 'VOC', plus: 1, idea: '照顧一樣嘢，要講兩件事。令佢保持點樣：keep 或者 leave，樣嘢，再加形容詞。隔幾耐做一次：every three days、twice a week。',
      ex: 0,
      cmp: [['Keep the soil wetly.', 'Keep the soil wet.', '講泥土嘅樣，用形容詞。'], ['All what you need is water.', 'All you need is water.', '「只需要」：all 後面直接講人。']],
      lessons: [
        { name: '保持咁樣', s: [
          ['Keep~保持|the soil~泥土|wet~濕', 'VOC', '保持泥土濕潤。', '2:wetly,to wet', 'Keep the soil wetly.', 'keep 嘢 加形容詞：wet。', 'rain glyphpot'],
          ['Please leave~請俾|the gate~閘門|open~開住', 'VOC', '請由得閘門開住。', '2:opening,to open', 'Please leave the gate opening.', '「開住」係狀態：open。', 'door sun'],
          ['The cold~凍|turned~令…變成|the leaves~葉|red~紅色', 'SVOC', '寒冷令葉變紅。', '3:redly,the red', 'The cold turned the leaves redly.', '變成乜嘢顏色：turn 嘢 加顏色。', 'leaf snow'],
          ['This lid~呢個蓋|keeps~令|the insects~昆蟲|out~喺出面', 'SVOA', '呢個蓋令昆蟲入唔到。', '3:go out,to outside', 'This lid keeps the insects go out.', '「擋喺出面」：keep … out。', 'bee cross'],
          ['He~佢|left~由得|the tap~水龍頭|running~流住水|all night~成晚', 'SVOCM', '佢成晚冇閂水龍頭。', '3:run,to run', 'He left the tap run all night.', '由得佢一直流：leave … running。', 'bucketx moon']
        ] },
        { name: '隔幾耐一次', s: [
          ['Water~淋水|this plant~呢棵植物|every three days~每三日一次', 'VOM', '呢棵植物每三日淋一次水。', '2:every three day,each three day', 'Water this plant every three day.', '三日多過一日：every three days。', 'calendar rain'],
          ['I~我|cut~剪|the grass~草|twice a month~一個月兩次', 'SVOM', '我一個月剪兩次草。', '3:two time a month,twice in month', 'I cut the grass two time a month.', '兩次係 twice，一個月係 a month。', 'leaf calendar'],
          ['This flower~呢種花|opens~開|only once~只一次|every ten years~每十年', 'SVMM', '呢種花每十年只開一次。', '3:each ten year,in every ten year', 'This flower opens only once each ten year.', '「每十年」：every ten years。', 'rosa calendar'],
          ['How often~幾耐一次|should~應該|I~我|change~換|the soil~泥土', 'MVSVO', '我應該幾耐換一次泥土？', '0:How many often,How long often', 'How many often should I change the soil?', '問幾耐一次：how often。', 'glyphpot question'],
          ['The roses~嗰啲玫瑰|need~需要|feeding~施肥|once a week~每週一次', 'SVOM', '嗰啲玫瑰每週要施一次肥。', '2:feed,to feeding', 'The roses need feed once a week.', 'need 加 ing：需要有人替佢做。', 'rosa calendar']
        ] },
        { name: '種下去之後', s: [
          ['All you need~你只需要|is~係|sun and water~陽光同水', 'SVC', '你只需要陽光同水。', '0:All what you need,All need you', 'All what you need is sun and water.', '「只需要」：all you need is。', 'sun rain'],
          ['Once planted,~一種下去|the tree~嗰棵樹|must not be moved~唔可以移動', 'MSV', '一種下去，嗰棵樹就唔可以再移動。', '0:Once planting;,Once plant;', 'Once planting, the tree must not be moved.', '樹係俾人種嘅：once planted。', 'tree cross'],
          ['The best time~最好嗰陣|to plant~種植|is~係|after the rain~落雨之後', 'SDVC', '雨後係種植嘅最好時候。', '1:to planting,for plant', 'The best time to planting is after the rain.', '做一件事嘅好時候：the best time to。', 'rain check'],
          ['Give~俾|the seeds~種子|time~時間|to grow~生長', 'VIOM', '俾種子少少時間生長。', '3:growing,to growing', 'Give the seeds time growing.', '俾時間去做：time to。', 'hourg leaf'],
          ['Nothing~冇嘢|will grow~會生長|unless you water it~除非你淋水', 'SVM', '唔淋水，乜嘢都長唔出嚟。', '2:unless you do not water it,if you water it not', 'Nothing will grow unless you do not water it.', 'unless（除非）本身已經有「唔」嘅意思。', 'rain cross']
        ] }
      ]
    },
    {
      name: '淨返呢個、唯有咁樣', shape: 'SVOM', plus: 1, idea: '困喺山上，講嘢離唔開「只有」。只有雪：nothing but snow。唯有回頭：no choice but to turn back。越嚟越凍：colder and colder，比較級講兩次。',
      ex: 0,
      cmp: [['We had no choice but turning back.', 'We had no choice but to turn back.', '唯有做：no choice but to 加動詞。'], ['We ate nothing just rice.', 'We ate nothing but rice.', '「只食飯」：nothing but。']],
      lessons: [
        { name: '得呢個', s: [
          ['We~我哋|had~有|nothing but snow~得雪|to drink~可以飲', 'SVOM', '除咗雪，我哋冇嘢可以飲。', '2:nothing else snow,nothing just snow', 'We had nothing else snow to drink.', 'nothing but 就係「得」。', 'snow cup'],
          ['No one~冇人|except the guide~除咗嚮導|had~有|a map~地圖', 'SDVO', '除咗嚮導，冇人有地圖。', '1:beside the guide,expect the guide', 'No one beside the guide had a map.', '「除咗」：except。beside 係喺隔籬。', 'map man'],
          ['The only sound~唯一嘅聲|was~係|the wind~風聲', 'SVC', '唯一嘅聲係風聲。', '0:An only sound,The sound only', 'An only sound was the wind.', '「唯一嘅」：the only。', 'ear snow'],
          ['Nothing~冇嘢|moved~動|except the clouds~除咗雲', 'SVM', '除咗雲，乜都冇郁。', '2:except of the clouds,without the clouds', 'Nothing moved except of the clouds.', 'except 後面直接講，唔加 of。', 'cloud mountain'],
          ['There~（有）|was~有|nowhere~冇地方|left~淨返|to hide~匿', 'SVODM', '已經冇地方可以匿。', '2:anywhere,no place where', 'There was anywhere left to hide.', '前面冇 not，就用 nowhere。', 'mountain cross']
        ] },
        { name: '冇其他辦法', s: [
          ['We~我哋|had~有|no choice~冇選擇|but to turn back~唯有回頭', 'SVON', '我哋唯有回頭。', '3:but turning back,than turn back', 'We had no choice but turning back.', '唯有做：no choice but to。', 'mountain arrow'],
          ['There~（有）|was~有|nothing~冇事|we could do~我哋做得到|about the cold~對呢種凍', 'SVODM', '對呢種凍，我哋無能為力。', '4:for the cold,with cold', 'There was nothing we could do for the cold.', '對一件事冇辦法：do … about。', 'snow sad'],
          ['We~我哋|were left with~最後淨返|one dry sock~一隻乾襪', 'SVO', '我哋最後淨返一隻乾襪。', '1:left with,were left of', 'We left with one dry sock.', '「最後淨返」：be left with。', 'sock sad'],
          ['They~佢哋|had to leave~唯有留低|their tent~帳篷|behind~喺後面', 'SVOA', '佢哋唯有將帳篷留低。', '3:after,to behind', 'They had to leave their tent after.', '跌喺後面：leave … behind。', 'glyphtent snow'],
          ['We~我哋|made do~將就|with one blanket~用一張毯子', 'SVM', '我哋用一張毯子將就。', '1:did make,made to do', 'We made to do with one blanket.', '將就用：make do with。', 'bed snow']
        ] },
        { name: '越嚟越…', s: [
          ['It~（天氣）|got~變得|colder and colder~越嚟越凍|after dark~天黑後', 'SVCM', '天黑後越嚟越凍。', '2:cold and colder,more and more cold', 'It got cold and colder after dark.', '比較級講兩次：colder and colder。', 'snow moon'],
          ['The path~小路|became~變得|more and more~越嚟越|dangerous~危險', 'SVMC', '條小路變得越嚟越危險。', '2:more and most,much and more', 'The path became more and most dangerous.', '長嘅形容詞：more and more。', 'mountain cross'],
          ['Fewer and fewer people~越嚟越少人|live~居住|in the village~喺村入面', 'SVA', '村入面嘅人越嚟越少。', '0:Few and fewer people,Fewer and few people', 'Few and fewer people live in the village.', '兩邊都用比較級：fewer。', 'people home'],
          ['Step by step,~一步一步|we~我哋|got nearer~更加接近|to the top~山頂', 'MSVA', '我哋一步一步接近山頂。', '0:Step to step;,Step and step;', 'Step to step, we got nearer to the top.', '一步接一步：step by step。', 'stairs mountain'],
          ['Little by little,~少少少少|the sky~天空|turned~變成|pink~粉紅色', 'MSVC', '天空慢慢變成粉紅色。', '0:Little and little;,A little by little;', 'Little and little, the sky turned pink.', '少少少少：little by little。', 'sun mountain']
        ] }
      ]
    },
    {
      name: '仲淨幾多、用光咗', shape: 'SVOD', plus: 1, idea: '望住數字，呢幾句最常見。仲淨：There is one seat left。仲要幾耐：ten minutes to go。用光咗：run out of。最後仲有「好彩」luckily 同「唔係就」otherwise。',
      ex: 0,
      cmp: [['We have run out fuel.', 'We have run out of fuel.', '用光乜嘢，要加 of。'], ['There are two seats leave.', 'There are two seats left.', '「淨返」永遠係 left。']],
      lessons: [
        { name: '仲淨幾多', s: [
          ['There~（有）|is~有|one seat~一個座位|left~淨返', 'SVOD', '仲淨一個座位。', '3:leave,leaving', 'There is one seat leave.', '「淨返」係 left，唔會變。', 'chair check'],
          ['How much fuel~幾多燃油|do~（問句）|we~我哋|have left~仲淨', 'OVSV', '我哋仲淨幾多燃油？', '0:How many fuel,How fuel', 'How many fuel do we have left?', '燃油數唔到：how much。', 'pplane question'],
          ['We~我哋|have~有|ten minutes~十分鐘|to go~仲要行', 'SVOD', '仲有十分鐘就到。', '3:to going,for go', 'We have ten minutes to going.', '「仲淨…先到」：… to go。', 'clock pplane'],
          ['The rest of us~我哋其餘嘅人|stayed~留低|in the plane~喺飛機上', 'SVA', '我哋其餘嘅人留喺飛機上。', '0:The rest us,Rest of we', 'The rest us stayed in the plane.', '「淨返嘅人」：the rest of us。', 'pplane people'],
          ['There~（有）|is~有|no time~冇時間|to lose~浪費', 'SVOD', '冇時間可以浪費。', '3:to lost,for lose', 'There is no time to lost.', '要快：no time to lose。', 'clock arrow']
        ] },
        { name: '用光咗', s: [
          ['We~我哋|have run out of~用光咗|coffee~咖啡', 'SVO', '咖啡已經飲光喇。', '1:have run out,have ran out of', 'We have run out coffee.', '用光乜嘢：run out of。', 'cup cross'],
          ['The plane~飛機|was running short of~就快用光|fuel~燃油', 'SVO', '飛機嘅燃油就快用光。', '1:was running short,was run short of', 'The plane was running short fuel.', '唔夠乜嘢：short of。', 'pplane sad'],
          ['The tickets~門票|sold out~賣光|in an hour~一個鐘內', 'SVM', '門票一個鐘內賣光咗。', '1:were sell out,sold off out', 'The tickets were sell out in an hour.', '「賣光」：sold out。', 'ticket clock'],
          ['I~我|used up~用光|all my leave~我所有假期|in May~喺五月', 'SVOM', '我五月就放光咗所有假期。', '1:used off,used to', 'I used off all my leave in May.', '用到少少唔淨：use up。', 'calendar sad'],
          ['There~（有）|was not~冇|enough room~足夠嘅空間|to turn~轉身', 'SVOM', '空間唔夠，轉唔到身。', '2:enough rooms,room enough of', 'There was not enough rooms to turn.', '「空間」嘅 room 數唔到，唔加 s。', 'box arrow']
        ] },
        { name: '好彩、唔係', s: [
          ['Luckily,~好彩|nobody~冇人|was hurt~受傷', 'MSV', '好彩冇人受傷。', '0:Lucky;,In lucky;', 'Lucky, nobody was hurt.', '講成件事好好彩：luckily。', 'people check'],
          ['Hold on,~捉緊|otherwise~唔係|you~你|will fall~會跌低', 'VMSV', '捉緊，唔係你會跌低。', '1:other ways,or otherwise if', 'Hold on, other ways you will fall.', '「唔係就」係一個字：otherwise。', 'hand arrow'],
          ['Without the pilot,~冇嗰個機師|we~我哋|would all have died~全部都會死', 'MSV', '冇嗰個機師，我哋全部都活唔到。', '2:would all died,will all die', 'Without the pilot, we would all died.', '冇發生嘅事：would have 加 died。', 'pplane heart'],
          ['If it had not been for you,~要唔係你|I~我|would have missed~會錯過|the flight~班機', 'MSVO', '如果唔係你，我就錯過咗班機。', '0:If it was not you for;,If you had not been for;', 'If it was not you for, I would have missed the flight.', '「如果唔係」成句記：if it had not been for。', 'ticket heart'],
          ['Everyone~每個人|got off~下機|safely~安全地|in the end~最後', 'SVMM', '最後，每個人都安全下機。', '2:safety,in safe', 'Everyone got off safety in the end.', '形容點樣下機：safely。', 'pplane check']
        ] }
      ]
    },
    {
      name: '有幾舊、入面有乜嘢', shape: 'SVC', plus: 1, idea: '講一件古物，先講有幾舊：It is 300 years old；放喺名詞前面，就變成 a 300-year-old pot。再講入面同表面有乜嘢：filled with、covered in、surrounded by。',
      ex: 0,
      cmp: [['It is a 300-years-old bowl.', 'It is a 300-year-old bowl.', '放喺名詞前面，year 唔加 s。'], ['The box was filled of gold.', 'The box was filled with gold.', '裝滿：filled with；full 先用 of。']],
      lessons: [
        { name: '有幾舊', s: [
          ['This pot~呢個罐|is~係|300 years old~三百歲', 'SVC', '呢個罐有三百年歷史。', '2:300 year old,old 300 years', 'This pot is 300 year old.', '放喺 is 後面，years 有 s。', 'pot hourg'],
          ['They~佢哋|found~搵到|a 300-year-old pot~一個三百年嘅罐', 'SVO', '佢哋搵到一個三百年嘅罐。', '2:a 300-years-old pot,a pot 300 year old', 'They found a 300-years-old pot.', '放喺名詞前面，用 - 連起嚟，year 唔加 s。', 'pot spadex'],
          ['The tomb~嗰座墳墓|dates back to~追溯到|the year 900~公元 900 年', 'SVO', '嗰座墳墓係公元 900 年留低嚟嘅。', '1:is date back to,dates back', 'The tomb is date back to the year 900.', '由嗰陣留到今日：dates back to。', 'column calendar'],
          ['The ring~嗰隻戒指|once~曾經|belonged to~屬於|a queen~一個女王', 'SMVO', '嗰隻戒指曾經屬於一個女王。', '2:was belonged to,was belong to', 'The ring once was belonged to a queen.', 'belong 前面唔使 was。', 'ring crown'],
          ['No one~冇人|knows~知|what it was used for~佢用嚟做乜嘢', 'SVN', '冇人知佢用嚟做乜嘢。', '2:what was it used for,what it used for', 'No one knows what was it used for.', '夾喺句子入面嘅問題唔倒轉：it was。', 'question bowl']
        ] },
        { name: '入面同表面', s: [
          ['The box~盒|was filled with~裝滿|old letters~舊信', 'SVO', '盒入面裝滿舊信。', '1:was filled of,was fill with', 'The box was filled of old letters.', '裝滿：filled with；full 先用 of。', 'box letter'],
          ['His shoes~佢嘅鞋|were covered in~充滿|mud~泥', 'SVO', '佢嘅鞋充滿泥。', '1:were covered of,were cover in', 'His shoes were covered of mud.', '表面鋪滿：covered in。', 'shoe rain'],
          ['The castle~城堡|is surrounded by~四周係|water~水', 'SVO', '城堡四周都係水。', '1:is surround by,is surrounded of', 'The castle is surround by water.', '俾圍住：is surrounded by。', 'column wave'],
          ['The walls~嗰啲牆|are decorated with~裝飾住|blue fish~藍色嘅魚', 'SVO', '牆上裝飾住藍色嘅魚。', '1:are decorated of,are decorate with', 'The walls are decorated of blue fish.', '用乜嘢裝飾：decorated with。', 'fish paint'],
          ['The bag~袋|contained~入面有|nothing but sand~得沙', 'SVO', '袋入面淨係得沙。', '1:contained of,was contain', 'The bag contained of nothing but sand.', 'contain 已經係「入面有」，唔加 of。', 'bag hourg']
        ] },
        { name: '搵到嘅經過', s: [
          ['A farmer~一個農民|came across~遇到|the cave~嗰個山洞|by chance~碰巧', 'SVOM', '一個農民碰巧發現咗嗰個山洞。', '3:in chance,by chances', 'A farmer came across the cave in chance.', '「碰巧」：by chance。', 'man mountain'],
          ['It~（嗰嘢）|had been lying~一直瞓喺度|there~喺嗰度|for centuries~幾百年', 'SVAM', '佢喺嗰度瞓咗幾百年。', '1:had been laying,has being lie', 'It had been laying there for centuries.', '「瞓」係 lie、lying；lay 係放低。', 'hourg bowl'],
          ['They~佢哋|had no idea~完全唔知|what they had found~自己搵到咗乜嘢', 'SVN', '佢哋完全唔知自己搵到咗乜嘢。', '2:what had they found,what they had find', 'They had no idea what had they found.', '夾喺句子入面嘅問題唔倒轉：they had。', 'question spadex'],
          ['What started as a walk~初初只係散步|became~變成|a great discovery~大發現', 'SVO', '初初只係散步，結果成咗大發現。', '0:It started as a walk,What starting as a walk', 'It started as a walk became a great discovery.', '前面一截用 what 包起嚟，先可以做主角。', 'tree star'],
          ['There~（有）|is~有|still a lot~仲有好多|to be found~等緊俾人搵到', 'SVOD', '仲有好多嘢等緊俾人發現。', '3:to be find,to being found', 'There is still a lot to be find.', '等人搵到：to be found。', 'spadex star']
        ] }
      ]
    },
    {
      name: '假裝、暗中、代表乜嘢', shape: 'SVN', plus: 1, idea: '間諜故事離唔開三件事。假裝：pretend to be、pose as。唔令人知：in secret、without being seen。暗號：stand for、code for，都係「代表」。',
      ex: 0,
      cmp: [['He pretended being a doctor.', 'He pretended to be a doctor.', '假裝係：pretend to be。'], ['She left without be seen.', 'She left without being seen.', 'without 後面嘅動詞一定加 ing。']],
      lessons: [
        { name: '假裝', s: [
          ['He~佢|pretended~假裝|to be asleep~瞓着咗', 'SVN', '佢假裝瞓着咗。', '2:being asleep,be asleep', 'He pretended being asleep.', '假裝點樣：pretend to be。', 'bed man'],
          ['She~佢|posed as~假扮成|a cleaner~清潔工人', 'SVO', '佢假扮成清潔工人。', '1:posed like,posed for', 'She posed like a cleaner.', '扮成某種人：pose as。', 'broom woman'],
          ['They~佢哋|acted~表現得|as if they had never met~好似從來冇見過面', 'SVM', '佢哋表現得好似從來冇見過面。', '2:as if they have never meet,like they never meeting', 'They acted as if they have never meet.', '好似從來冇做過：as if they had never met。', 'people cross'],
          ['She~佢|was~係|nothing like~一啲都唔似|her photo~佢嘅相', 'SVCO', '佢本人一啲都唔似相。', '2:not like nothing,nothing as', 'She was nothing as her photo.', '完全唔好似：nothing like。', 'photo question'],
          ['Do not let on~唔好透露|to anyone~俾任何人|that you know~你知咗', 'VIN', '唔好俾任何人睇出你已經知。', '0:Do not let,Do not let out on', 'Do not let to anyone that you know.', '「講漏口」：let on。', 'speech cross']
        ] },
        { name: '暗中做', s: [
          ['They~佢哋|met~見面|in secret~秘密地|every Friday~每個星期五', 'SVMM', '佢哋每個星期五秘密見面。', '2:in secrets,with secret', 'They met in secrets every Friday.', '暗中：in secret，唔加 s。', 'moon people'],
          ['She~佢|left~離開|without being seen~冇俾人見到', 'SVM', '佢離開時，冇人見到。', '2:without be seen,without seeing', 'She left without be seen.', '「冇俾…」：without being。', 'door glasses'],
          ['We~我哋|spoke~講嘢|in whispers~細細聲|so that no one would hear~免得有人聽到', 'SVMM', '我哋細細聲講嘢，免得有人聽到。', '3:for no one would hear,so no one that hear', 'We spoke in whispers for no one would hear.', '講目的：so that 加 would。', 'ear speech'],
          ['He~佢|slipped~偷偷塞|the key~鎖匙|into my hand~到我手入面', 'SVOA', '佢偷偷將鎖匙塞到我手入面。', '1:was slipped,slipping', 'He was slipped the key into my hand.', 'slipped 係佢自己做嘅，唔使 was。', 'key hand'],
          ['I~我|caught~撞見|him~佢|reading my letters~睇緊我嘅信', 'SVON', '我撞見佢睇緊我嘅信。', '3:to read my letters,read my letters', 'I caught him to read my letters.', '撞見人做緊：catch 人，動詞加 ing。', 'letter man']
        ] },
        { name: '代表乜嘢', s: [
          ['What~乜嘢|does~（問句）|this sign~呢個記號|stand for~代表', 'OVSV', '呢個記號代表乜嘢？', '3:stands for,standing for', 'What does this sign stands for?', '有 does 幫手，stand 唔加 s。', 'sign question'],
          ['Cake~蛋糕|was code for~係…嘅暗號|money~錢', 'SVO', '「蛋糕」係錢嘅暗號。', '1:was code of,was coding', 'Cake was code of money.', '乜嘢嘅暗號：code for。', 'cake money'],
          ['By "soon"~講「好快」嗰陣|he~佢|meant~意思係|next year~明年', 'MSVO', '佢講嘅「好快」，意思係明年。', '0:In "soon",Of "soon"', 'In "soon" he meant next year.', '「話呢個字嗰陣」：by。', 'speech calendar'],
          ['His smile~佢嘅笑容|gave~（出賣）|him~佢|away~出賣咗', 'SVOM', '佢嘅笑容出賣咗佢。', '3:out,off', 'His smile gave him out.', '露出馬腳：give … away。', 'smile man'],
          ['There~（有）|is~有|more to this~呢件事唔止|than meets the eye~表面見到嘅', 'SVCM', '件事冇表面咁簡單。', '3:than meet the eye,that meets the eye', 'There is more to this than meet the eye.', '成句記：more … than meets the eye。', 'glasses question']
        ] }
      ]
    },
    /* 第十六程「大人的世界」 */
    {
      name: '邊個管邊個、邊個升職', shape: 'SVO', plus: 1, idea: '喺大公司，先要知邊個管邊個：向佢匯報係 report to，負責一件事係 be in charge of。跟住睇人事變動：升職 be promoted to，退落嚟 step down，接手 take over from。',
      ex: 0,
      cmp: [['I report with Ms Chan.', 'I report to Ms Chan.', '向上司匯報：report to。'], ['She was promoted as manager.', 'She was promoted to manager.', '升到邊個職位：promoted to。']],
      lessons: [
        { name: '邊個管邊個', s: [
          ['Everyone~人人|in Sales~喺銷售部|reports to~向…匯報|Mr Marsh~Marsh 先生', 'SDVO', '銷售部人人都向 Marsh 先生匯報。', '2:reports with,is reporting for', 'Everyone in Sales reports with Mr Marsh.', '向邊個匯報，用 to。', 'people boss'],
          ['Who~邊個|is~係|in charge of~負責|this project~呢個項目', 'SVCO', '呢個項目由邊個負責？', '2:in charge for,on charge of', 'Who is in charge for this project?', '負責：in charge of，三個字一齊記。', 'question list'],
          ['Ivy~Ivy|is responsible for~負責|the money~錢', 'SVO', 'Ivy 負責管錢。', '1:is responsible of,has responsible for', 'Ivy is responsible of the money.', '負責乜嘢：responsible for。', 'woman money'],
          ['The team~嗰個小組|works under~喺…之下工作|a new manager~新經理', 'SVO', '嗰個小組由新經理帶領。', '1:works below,works down', 'The team works below a new manager.', '喺邊個手下工作：under。', 'people boss'],
          ['My boss~我上司|has~有|a boss~上司|too~都', 'SVOM', '我嘅上司都有上司。', '3:either,to', 'My boss has a boss either.', '「都有」用 too，「都冇」先用 either。', 'boss arrow']
        ] },
        { name: '由乜嘢組成', s: [
          ['The group~集團|consists of~由…組成|five companies~五間公司', 'SVO', '集團由五間公司組成。', '1:is consisted of,consists', 'The group is consisted of five companies.', 'consist of 唔使 be。', 'building list'],
          ['This shop~呢間舖頭|belongs to~屬於|a large chain~一個大集團', 'SVO', '呢間舖頭屬於一個大連鎖集團。', '1:is belong to,belongs with', 'This shop is belong to a large chain.', 'belong 係動詞，前面唔加 is。', 'shop building'],
          ['Half of the staff~一半員工|work~工作|from home~喺屋企', 'SVA', '一半員工喺屋企工作。', '1:works,working', 'Half of the staff works from home.', '一半嘅人係好多人：work。', 'home people'],
          ['The board~董事會|is made up of~由…組成|twelve members~十二位成員', 'SVO', '董事會由十二位成員組成。', '1:is made up from,makes up of', 'The board is made up from twelve members.', '由邊個組成：made up of。', 'people table'],
          ['Our branch~我哋分店|is~係|the smallest~最細嘅|of all~所有之中', 'SVCM', '所有分店之中，我哋最細。', '2:the most small,smallest one', 'Our branch is the most small of all.', '短嘅形容詞加 -est：smallest。', 'shop scale']
        ] },
        { name: '升職、換人', s: [
          ['She~佢|was promoted to~升職做|head of Finance~財務部主管', 'SVC', '佢升職做財務部主管。', '1:was promoted as,promoted to', 'She was promoted as head of Finance.', '升到邊個職位：promoted to。', 'woman arrow'],
          ['He~佢|stepped down~退落嚟|as chairman~主席一職|last week~上星期', 'SVCM', '佢上星期辭去主席一職。', '1:stepped off,stepped under', 'He stepped off as chairman last week.', '由高位退落嚟：step down。', 'man stairs'],
          ['Rosa~Rosa|will take over from~將接替|him~佢|in June~六月', 'SVOM', 'Rosa 六月會接替佢。', '1:will take over,will take on from', 'Rosa will take over him in June.', '由邊個手上接過嚟：take over from。', 'woman calendar'],
          ['They~佢哋|appointed~委任|a new deputy~新副手|on Monday~星期一', 'SVOM', '佢哋星期一委任咗新副手。', '1:appointed to,were appointed', 'They appointed to a new deputy on Monday.', '委任邊個：appoint 後面直接講人。', 'hand man'],
          ['Nobody~冇人|has replaced~接替|Mr Bell~Bell 先生|yet~仲', 'SVOM', '仲未有人接替 Bell 先生。', '3:already,still', 'Nobody has replaced Mr Bell already.', '「仲未」：yet 放最後。', 'question chair']
        ] }
      ]
    },
    {
      name: '幾組幾次、點樣動', shape: 'VOM', plus: 1, idea: '做運動嘅說明，由動詞開始：Lift、Bend、Hold。跟住講做幾多次（three sets of ten），最後講姿勢：保持點樣用 with your back straight，唔好點樣用 without bending。',
      ex: 0,
      cmp: [['Do three set of ten.', 'Do three sets of ten.', '多過一組：sets。'], ['Lift it without to bend your back.', 'Lift it without bending your back.', 'without 後面嘅動詞加 ing。']],
      lessons: [
        { name: '幾組幾次', s: [
          ['Do~做|three sets of ten~三組、每組十次', 'VO', '做三組，每組十次。', '1:three set of ten,ten of three sets', 'Do three set of ten.', '先講幾組，of 後面講每組幾次。', 'dumbx list'],
          ['Rest~休息|for a minute~一分鐘|between sets~每組之間', 'VMM', '每組之間休息一分鐘。', '2:between of sets,in the between', 'Rest for a minute between of sets.', 'between 後面直接講嘢。', 'clock dumbx'],
          ['Repeat~重複|on the other side~喺另一邊', 'VA', '換另一邊再做。', '1:in another side,at other side', 'Repeat in another side.', '得兩邊，另一邊就係 the other side。', 'redo arrow'],
          ['Try~嘗試|to do~做|one more~多一次|each week~每星期', 'VNOM', '每星期嘗試多做一次。', '2:one another,more one', 'Try to do more one each week.', '「多一次」：one more，數目放前面。', 'arrow calendar'],
          ['Work your way~一步一步去到|up to~直到|fifty~五十下', 'VAO', '慢慢增加到五十下。', '1:up for,on to', 'Work your way up for fifty.', '由少到多：work your way up to。', 'stairs arrow']
        ] },
        { name: '姿勢點樣', s: [
          ['Stand~企|with your feet apart~雙腳分開', 'VM', '雙腳分開企。', '1:with your feet part,with apart feet', 'Stand with your feet part.', '樣放喺嘢後面：feet apart。', 'man arrow'],
          ['Lift~舉起|the bar~橫桿|without bending~唔好彎|your back~你嘅背', 'VOMO', '舉起條桿，背脊唔好彎。', '2:without bend,without to bend', 'Lift the bar without bend your back.', 'without 加 ing。', 'dumbx cross'],
          ['Breathe out~呼氣|as you push up~向上推嗰陣', 'VM', '向上推嗰陣呼氣。', '1:as you are push up,like you push up', 'Breathe out like you push up.', '「一邊…一邊」：as。', 'wave arrow'],
          ['Keep~保持|your arms~雙臂|straight~伸直|at all times~全程', 'VOCM', '全程保持雙臂伸直。', '2:straightly,to straight', 'Keep your arms straightly at all times.', '保持點樣，用形容詞：straight。', 'hand clock'],
          ['Lower~放低|your body~身體|until your chest~直到心口|touches~掂到|the floor~地面', 'VOSVO', '身體放低，直到心口掂到地面。', '3:will touch,touch', 'Lower your body until your chest will touch the floor.', 'until 後面用現在式。', 'arrow man']
        ] },
        { name: '越嚟越有力', s: [
          ['It~佢|gets easier~變得容易|every week~每星期', 'SVM', '每星期都會容易啲。', '1:gets more easy,gets easily', 'It gets more easy every week.', 'easy 變 easier，唔使 more。', 'calendar smile'],
          ['By the end of~到…完咗|the month,~呢個月|I~我|could run~跑得到|a mile~一英里', 'MMSVO', '到咗月底，我跑得到一英里。', '0:At the end,Until the end of', 'Until the end of the month, I could run a mile.', '到嗰陣已經做到：by the end of。', 'calendar run'],
          ['She~佢|is~係|twice as strong~強壯一倍|as last year~比舊年', 'SVCM', '佢強壯過舊年一倍。', '2:two times strong,twice strong', 'She is twice strong as last year.', '一倍：twice as … as。', 'dumbx woman'],
          ['Little by little,~一啲一啲|the pain~痛|went away~消失咗', 'MSV', '痛楚一啲一啲咁消失咗。', '0:Little and little;,Little for little;', 'Little and little, the pain went away.', '慢慢咁：little by little。', 'plus smile'],
          ['The more~越多|you train,~你訓練|the better~越好|you sleep~你瞓', 'MSMS', '練得越多，瞓得越好。', '2:better,the best', 'The more you train, better you sleep.', '越…越…：兩邊都要有 the。', 'dumbx bed']
        ] }
      ]
    },
    {
      name: '鍾意、合拍、分開', shape: 'SVO', plus: 1, idea: '感情嘅動詞，後面嗰個細字唔可以換：愛上 fall for，夾得埋 get along with，分手 break up with。講兩個人嘅關係，就用 each other 同 have … in common。',
      ex: 0,
      cmp: [['I broke up to him.', 'I broke up with him.', '同邊個分手：with。'], ['We have many things common.', 'We have a lot in common.', '有好多相同：in common。']],
      lessons: [
        { name: '有感覺咗', s: [
          ['He~佢|fell for~愛上咗|the girl next door~隔籬嘅女仔', 'SVO', '佢愛上咗隔籬嘅女仔。', '1:fell to,fell down', 'He fell to the girl next door.', '愛上一個人：fall for。', 'man rosa'],
          ['I~我|have feelings~有感覺|for someone~對某個人|at work~喺工作嘅地方', 'SVMA', '我對公司入面一個人有好感。', '2:to someone,with someone', 'I have feelings to someone at work.', '對邊個有感覺：feelings for。', 'heartx building'],
          ['She~佢|is~係|really into~好鍾意|him~佢', 'SVCO', '佢真係好鍾意佢。', '2:really in,real into', 'She is really in him.', '口語：好鍾意，be into。', 'woman heartx'],
          ['It~（呢件事）|was~係|love~愛|at first sight~第一眼', 'SVCM', '嗰個係一見鍾情。', '3:in first sight,at first see', 'It was love in first sight.', '一見鍾情：at first sight。', 'eye heartx'],
          ["We~我哋|can't stop~停唔到|thinking about~諗住|each other~對方", 'SVOO', '我哋不停諗住對方。', '2:to think about,think about', "We can't stop to think about each other.", "停唔到做：can't stop 加 ing。", 'people heartx']
        ] },
        { name: '夾得埋', s: [
          ['We~我哋|get along~夾得埋|with each other~同對方|very well~非常好', 'SVMM', '我哋相處得好好。', '3:very good,much good', 'We get along with each other very good.', '講點樣相處，用 well。', 'people smile'],
          ['They~佢哋|have~有|a lot~好多|in common~相同', 'SVOC', '佢哋有好多相同嘅地方。', '3:in commons,for common', 'They have a lot in commons.', '有相同嘅地方：have … in common。', 'people bridge'],
          ['We~我哋|hit it off~一拍即合|right away~即刻', 'SVM', '我哋一見面就好投契。', '1:hit off it,hit it up', 'We hit off it right away.', '一見就投契：hit it off，次序唔變。', 'spark hand'],
          ['What~乜嘢|do~（問）|you two~你哋兩個|do for fun~做嚟開心', 'OVSV', '你哋兩個平時有乜嘢娛樂？', '3:do for funny,make for fun', 'What do you two do for funny?', '為咗開心：for fun。', 'question ball'],
          ['He~佢|makes~令|me~我|laugh~笑', 'SVOC', '佢會氹我笑。', '3:to laugh,laughing', 'He makes me to laugh.', '令人做：make 人 加動詞原形。', 'smile mic']
        ] },
        { name: '分開之後', s: [
          ['She~佢|broke up with~同…分手|him~佢|by text~用短訊', 'SVOM', '佢用短訊跟佢分手。', '1:broke up to,broke down with', 'She broke up to him by text.', '同邊個分手：break up with。', 'phone sad'],
          ['We~我哋|simply grew apart~只係慢慢疏遠', 'SV', '我哋只係慢慢疏遠咗。', '1:simply grew part,simply grew away of', 'We simply grew part.', '一啲一啲咁分開：grow apart。', 'people arrow'],
          ['He~佢|is still not over~仲未放低|her~佢', 'SVO', '佢仍然放唔低佢。', '1:is still not after,does still not over', 'He is still not after her.', '放低一個人：be over someone。', 'sad heartx'],
          ["It~（呢件事）|is~係|nobody's fault~唔係邊個嘅錯", 'SVC', '呢件事唔係邊個嘅錯。', '2:nobody fault,no one fault', 'It is nobody fault.', "邊個嘅，要加 's：nobody's。", 'hand cross'],
          ['They~佢哋|have stayed~保持|friends~朋友|ever since~從此', 'SVCM', '佢哋從此一直係朋友。', '3:since ever,ever from', 'They have stayed friends since ever.', '「由嗰陣起一直」：ever since。', 'people hand']
        ] }
      ]
    },
    {
      name: '下指令、可唔可以', shape: 'VAO', plus: 1, idea: '同 AI 講嘢，就好似寫一張清楚嘅便條。第一句講佢要扮邊個（Act as），第二句講做乜嘢，第三句講限制（no more than）。睇佢嘅能力就睇 can、be capable of 同 be unable to。',
      ex: 0,
      cmp: [['Act like as a teacher.', 'Act as a teacher.', '扮演：act as，唔使 like。'], ['It is capable to write songs.', 'It is capable of writing songs.', 'capable 後面係 of 加 ing。']],
      lessons: [
        { name: '下指令', s: [
          ['Act~扮演|as a job interviewer~做面試官', 'VC', '請扮演面試官。', '1:as job interviewer,like as a job interviewer', 'Act as job interviewer.', '一個人，前面要有 a。', 'speech letter'],
          ['Explain~解釋|this contract~呢份合約|as if I were ten~當我得十歲', 'VOM', '解釋呢份合約，當我得十歲。', '2:like I am a ten,as if I were ten year', 'Explain this contract as if I were ten year.', '當我係…：as if I were ten。', 'question kid'],
          ['Write~寫|it~佢|in no more than~唔超過|fifty words~五十個字', 'VOMO', '用唔超過五十個字寫出嚟。', '2:in not more that,in no much than', 'Write it in not more that fifty words.', '「唔超過」：no more than。', 'pen scale'],
          ['Give~俾|me~我|three ideas,~三個主意|not ten~唔係十個', 'VIOM', '俾我三個主意，唔好十個。', '3:no ten,not a ten', 'Give me three ideas, no ten.', '「唔係十個」：not ten。', 'bulb list'],
          ['Rewrite~改寫|this email~呢封電郵|in a friendlier tone~用友善少少嘅語氣', 'VOM', '用友善少少嘅語氣改寫呢封電郵。', '2:in a more friend tone,with friendly more tone', 'Rewrite this email in a more friend tone.', 'friendly 嘅比較級係 friendlier。', 'mail smile']
        ] },
        { name: '可以同唔可以', s: [
          ['This tool~呢個工具|is capable of~有能力|writing songs~寫歌', 'SVO', '呢個工具識得寫歌。', '1:is capable to,is capable for', 'This tool is capable to writing songs.', '有能力做：capable of 加 ing。', 'record brain'],
          ['It~佢|is unable to~唔可以|see~見到|your screen~你嘅屏幕', 'SVVO', '佢睇唔到你嘅屏幕。', '1:is unable of,unables to', 'It is unable of see your screen.', '唔可以做：unable to 加動詞。', 'eye cross'],
          ['It~佢|was trained~受過訓練|to answer~答|politely~有禮貌咁', 'SVNM', '佢受過訓練，會有禮貌咁答。', '3:polite,with politely', 'It was trained to answer polite.', '點樣答，用 -ly：politely。', 'brain speech'],
          ['It~佢|tends to~往往會|make things up~作故事', 'SVV', '佢往往會自己編造。', '1:tends,is tend to', 'It is tend to make things up.', '往往會：tend to，前面唔加 is。', 'pen question'],
          ['No machine~冇機器|can do~做得到|all of this~全部呢啲|for you~替你', 'SVOM', '冇機器可以幫你做晒呢啲嘢。', '1:can not do,can to do', 'No machine can not do all of this for you.', '前面已經有 no，後面唔再加 not。', 'record cross']
        ] },
        { name: '自己查清楚', s: [
          ['Double-check~再核對|the names~名字|before you send it~寄出之前', 'VOM', '寄出之前，再核對一次名字。', '2:before you will send it,before send it', 'Double-check the names before you will send it.', 'before 後面講將來，用現在式。', 'check mail'],
          ['Ask~問|where~邊度|the numbers~數字|came from~嚟自', 'VOSV', '要問清楚數字由邊度嚟。', '3:came,did come from', 'Ask where the numbers did come from.', '句子中間嘅問題，唔使 did。', 'question graph'],
          ['Do not rely on~唔好靠|a single source~單一來源', 'VO', '唔好只靠一個來源。', '0:Do not rely,Do not rely of', 'Do not rely of a single source.', '靠：rely on。', 'news cross'],
          ['The answer~答案|may sound~可能聽落|right~正確|and still be wrong~但都係錯', 'SVCC', '個答案可能聽落啱，但都係錯嘅。', '2:rightly,to be right', 'The answer may sound rightly and still be wrong.', 'sound 後面用形容詞：right。', 'ear cross'],
          ['Whether it is true~係咪真嘅|is~係|up to you~由你|to find out~查明', 'SVCN', '係真定假，要由你去查明。', '2:on you,up for you', 'Whether it is true is on you to find out.', '由你負責：up to you。', 'lens question']
        ] }
      ]
    },
    {
      name: '相信、守規矩、代表', shape: 'SVO', plus: 1, idea: '相信一件事係真嘅，用 believe in。去人哋嘅寺廟同教堂，啲牌會寫得好客氣：Please refrain from（請唔好）。講一樣嘢有乜嘢意義，用 a symbol of 同 in memory of。',
      ex: 0,
      cmp: [['She believes to angels.', 'She believes in angels.', '相信有天使：believe in。'], ['Please refrain to talk.', 'Please refrain from talking.', 'refrain from 加 ing：請唔好。']],
      lessons: [
        { name: '相信', s: [
          ['My aunt~我姨母|believes in~相信有|angels~天使', 'SVO', '我姨母相信有天使。', '1:believes to,believes on', 'My aunt believes to angels.', '相信某樣嘢存在：believe in。', 'woman spark'],
          ['They~佢哋|have~有|great faith~好大信心|in their doctor~對佢哋嘅醫生', 'SVOM', '佢哋非常信自己嘅醫生。', '3:to their doctor,for their doctor', 'They have great faith to their doctor.', '對邊個有信心：faith in。', 'plus hand'],
          ['The mountain~嗰座山|is considered~俾人當係|holy~神聖', 'SVC', '嗰座山俾人當係神聖。', '1:is considering,considers', 'The mountain is considering holy.', '「俾人覺得」：is considered。', 'mountain spark'],
          ['Many people~好多人|pray~祈禱|five times a day~一日五次', 'SVM', '好多人一日祈禱五次。', '2:five time a day,five times in day', 'Many people pray five time a day.', '多過一次：times。', 'clock people'],
          ['He~佢|does not follow~唔信|any religion~任何宗教', 'SVO', '佢冇宗教信仰。', '2:no religion,some religion', 'He does not follow no religion.', '前面有 not，後面用 any。', 'man question']
        ] },
        { name: '請守規矩', s: [
          ['Please refrain from~請唔好|taking photos~影相|inside~喺入面', 'VOA', '喺入面請唔好影相。', '1:take photos,to take photos', 'Please refrain from take photos inside.', 'refrain from 後面加 ing。', 'cam cross'],
          ['Visitors~訪客|are asked~請|to remain silent~保持安靜', 'SVN', '請訪客保持安靜。', '2:to remain silently,remain silent', 'Visitors are asked to remain silently.', '保持點樣，用形容詞：silent。', 'people ear'],
          ['Shoes~鞋|must be left~一定要放喺|at the entrance~入口', 'SVA', '鞋一定要放喺入口。', '1:must left,must be leave', 'Shoes must left at the entrance.', '對鞋係「俾人放」：must be left。', 'shoe door'],
          ['Cover~冚住|your shoulders~你嘅肩膀|out of respect~出於尊重', 'VOM', '為表尊重，請冚住肩膀。', '2:for respect of,out from respect', 'Cover your shoulders out from respect.', '出於尊重：out of respect。', 'shirt hand'],
          ['You~你|are welcome to~歡迎|join us~加入我哋|for tea~飲茶', 'SVVM', '歡迎同我哋一齊飲茶。', '1:are welcomed to,are welcome for', 'You are welcomed to join us for tea.', '歡迎你做：welcome to，冇 d。', 'cup people']
        ] },
        { name: '代表乜嘢', s: [
          ['The white bird~白雀|is a symbol of~象徵|peace~和平', 'SVO', '白雀象徵和平。', '1:is symbol of,is a symbol to', 'The white bird is symbol of peace.', '一個象徵：前面要有 a。', 'bird leaf'],
          ['The candle~蠟燭|was lit~點起|in memory of~紀念|her brother~佢哥哥', 'SVMO', '點呢枝蠟燭，係為咗紀念佢哥哥。', '2:in memory for,on memory of', 'The candle was lit in memory for her brother.', '紀念邊個：in memory of。', 'candle photo'],
          ['Red~紅色|stands for~代表|good luck~好運|in this culture~喺呢個文化', 'SVOA', '喺呢個文化入面，紅色代表好運。', '1:stands at,is stand for', 'Red stands at good luck in this culture.', '代表：stand for。', 'pack smile'],
          ['The festival~節日|marks~標誌|the end of winter~冬天完咗', 'SVO', '呢個節日標誌住冬天完結。', '1:marks for,is mark', 'The festival marks for the end of winter.', '標誌住：mark 後面直接講。', 'calendar snow'],
          ['The story~故事|has been passed down~傳落嚟|for centuries~幾百年', 'SVM', '呢個故事傳咗幾百年。', '1:has passed down,has been pass down', 'The story has been pass down for centuries.', '個故事係「俾人傳」：has been passed down。', 'oldbook people']
        ] }
      ]
    },
    {
      name: '開戰、停火、重建', shape: 'SVM', plus: 1, idea: '戰爭新聞有三段：點樣開始（war broke out）、點樣停（agreed to a ceasefire）、之後點樣（rebuild、be reunited with）。先睇動詞，就知故事去到邊一段。',
      ex: 0,
      cmp: [['War was broken out in 1914.', 'War broke out in 1914.', '戰爭自己爆發：唔使 was。'], ['The two sides are in peace now.', 'The two sides are at peace now.', '處於和平：at peace。']],
      lessons: [
        { name: '點樣開始', s: [
          ['War~戰爭|broke out~爆發|in the summer~喺夏天', 'SVM', '戰爭喺夏天爆發。', '1:was broken out,broke up', 'War was broken out in the summer.', '戰爭自己爆發：broke out。', 'news fire'],
          ['The two countries~兩國|went to war~開戰|over a river~為咗一條河', 'SVM', '兩國為咗一條河開戰。', '1:went to the wars,go war', 'The two countries went to the wars over a river.', '開戰：go to war，唔加 the。', 'map wave'],
          ['Thousands~幾千人|were forced to~被逼|flee~逃走|their homes~佢哋嘅屋企', 'SVVO', '幾千人被逼逃離家園。', '1:forced to,were force to', 'Thousands forced to flee their homes.', '「被逼」：were forced to。', 'home people'],
          ['They~佢哋|fought for~為…而戰|their freedom~佢哋嘅自由', 'SVO', '佢哋為自由而戰。', '1:fought to,fighted for', 'They fought to their freedom.', '為咗乜嘢而戰：fight for。', 'flag hand'],
          ['The army~軍隊|took control of~控制咗|the bridge~嗰座橋', 'SVO', '軍隊控制咗嗰座橋。', '1:took control,took control on', 'The army took control on the bridge.', '控制咗乜嘢：take control of。', 'bridge flag']
        ] },
        { name: '點樣停火', s: [
          ['Both sides~雙方|agreed to~同意|a ceasefire~停火', 'SVO', '雙方同意停火。', '1:agreed,agreed for', 'Both sides agreed for a ceasefire.', '同意一件事：agree to。', 'hand letter'],
          ['The soldiers~士兵|laid down~放低|their arms~武器', 'SVO', '士兵放低咗武器。', '1:lay down of,lied down', 'The soldiers lied down their arms.', '放低嘢，過去式係 laid。', 'flag check'],
          ['The war~戰爭|came to an end~完咗|at last~終於', 'SVM', '戰爭終於完咗。', '1:came to end,came at an end', 'The war came to end at last.', '完咗：come to an end，要有 an。', 'clock leaf'],
          ['The two sides~雙方|have been~一直|at peace~和平|ever since~從此', 'SVCM', '雙方從此一直和平共處。', '2:in peace,on peace', 'The two sides have been in peace ever since.', '兩國處於和平：at peace。', 'leaf hand'],
          ['Peace~和平|did not come~冇嚟|until 1953~直到 1953 年', 'SVM', '直到 1953 年，和平先嚟到。', '1:did not came,came not', 'Peace did not came until 1953.', 'did not 後面用原形：come。', 'calendar leaf']
        ] },
        { name: '之後點樣', s: [
          ['Millions~幾百萬人|lost~失去|their lives~性命', 'SVO', '幾百萬人失去性命。', '2:their life,the live', 'Millions lost their life.', '好多人，好多條命：lives。', 'candle people'],
          ['She~佢|was reunited with~重逢|her brother~佢嘅細佬|after 60 years~六十年後', 'SVOM', '六十年後，佢同細佬重逢。', '1:reunited to,was reunited to', 'She was reunited to her brother after 60 years.', '同邊個重逢：reunited with。', 'people heartx'],
          ['They~佢哋|rebuilt~重建|the city~城市|brick by brick~一磚一磚', 'SVOM', '佢哋一磚一瓦重建個城市。', '3:brick and brick,bricks by bricks', 'They rebuilt the city bricks by bricks.', '一塊一塊：brick by brick。', 'building hand'],
          ['Every year,~每年|people~啲人|pay tribute to~向…致敬|the dead~死者', 'MSVO', '每年，啲人都會悼念死者。', '2:pay tribute for,give tribute', 'Every year, people pay tribute for the dead.', '向邊個致敬：pay tribute to。', 'candle calendar'],
          ['We~我哋|must never let~絕對唔可以俾|this~呢件事|happen again~再發生', 'SVOV', '我哋絕對唔可以俾呢件事再發生。', '3:to happen again,happened again', 'We must never let this to happen again.', '俾佢發生：let 後面用原形。', 'cross fire']
        ] }
      ]
    },
    /* 第十七程「幕後的世界」 */
    {
      name: '改編自、背景喺、邊個演邊個', shape: 'SVO', plus: 1, idea: '講一套戲，先講佢由乜嘢嚟（is based on）、喺邊度發生（is set in）、講邊個（is about），再講邊個演邊個：plays the queen，後面直接講角色，唔使加 as。',
      ex: 0,
      cmp: [['The film is based of a true story.', 'The film is based on a true story.', '由乜嘢改編：based on。'], ['She plays as the queen.', 'She plays the queen.', '演邊個角色：play 後面直接講。']],
      lessons: [
        { name: '一套戲講乜嘢', s: [
          ['The film~呢套戲|is based on~改編自|a true story~真人真事', 'SVO', '呢套戲改編自真人真事。', '1:is based of,bases on', 'The film is based of a true story.', '由乜嘢改編：based on。', 'film book'],
          ['The story~故事|is set in~背景喺|a small village~一條村仔', 'SVA', '故事發生喺一條村仔。', '1:sets in,is set at', 'The story sets in a small village.', '背景喺邊度：is set in，要有 is。', 'book home'],
          ['The first scene~第一場|takes place~發生|at night~喺夜晚', 'SVM', '第一場戲喺夜晚發生。', '1:is taken place,takes places', 'The first scene is taken place at night.', '件事自己發生：takes place，唔加 is。', 'film moon'],
          ['It~佢|tells the story of~講…嘅故事|two sisters~兩姊妹', 'SVO', '佢講兩姊妹嘅故事。', '1:says the story of,tells story of', 'It says the story of two sisters.', '講故事用 tell，唔用 say。', 'book people'],
          ['The film~呢套戲|is about~講嘅係|a dog~一隻狗|who can drive~識揸車嘅', 'SVOD', '呢套戲講一隻識揸車嘅狗。', '3:who can drives,which can drives', 'The film is about a dog who can drives.', 'can 後面用原形：drive。', 'dog car']
        ] },
        { name: '邊個演邊個、邊個執導', s: [
          ['She~佢|plays~飾演|the queen~女王|in this film~喺呢套戲入面', 'SVOA', '佢喺呢套戲入面做女王。', '1:plays as,acts for', 'She plays as the queen in this film.', '演邊個角色：play 後面直接講。', 'woman crown'],
          ['He~佢|stars as~主演|a tired detective~一個好攰嘅偵探', 'SVO', '佢主演一個好攰嘅偵探。', '1:is starred,stars for', 'He is starred a tired detective.', '主演邊個角色：star as。', 'star man'],
          ['The film~呢套戲|was directed by~由…執導|her son~佢仔', 'SVO', '呢套戲由佢仔執導。', '1:was directed from,directed by', 'The film was directed from her son.', '由邊個執導：directed by。', 'film boss'],
          ['The part of the king~國王呢個角色|went to~落咗喺|an unknown actor~一個冇名氣嘅演員', 'SVO', '國王呢個角色，俾咗一個冇乜名氣嘅演員。', '1:gone to,went for', 'The part of the king gone to an unknown actor.', '角色俾咗邊個：went to。', 'crown man'],
          ['Nobody~冇人|knew~知|that the tears were real~啲眼淚係真㗎', 'SVN', '冇人知道啲眼淚係真㗎。', '2:that the tears was real,that the tear are real', 'Nobody knew that the tears was real.', '眼淚唔止一滴：tears were。', 'sad question']
        ] },
        { name: '喺片場', s: [
          ['We~我哋|are shooting~拍緊|the last scene~最後一場|today~今日', 'SVOM', '我哋今日拍最後一場。', '1:are shoot,shooting', 'We are shoot the last scene today.', '拍緊：are shooting。', 'film calendar'],
          ['Everyone~人人|must be~一定要|ready~準備好|by six~六點前', 'SVCM', '六點前，個個都要準備好。', '3:until six,till six', 'Everyone must be ready until six.', '最遲六點：by。until 係一直到六點。', 'clock people'],
          ['They~佢哋|had to shoot~要拍|it~佢|twelve times~十二次', 'SVOM', '佢哋要拍十二次。', '1:had to shot,must to shoot', 'They had to shot it twelve times.', 'had to 後面用原形：shoot。', 'film sad'],
          ['Turn off~熄咗|your phones~你哋嘅電話|on set~喺片場', 'VOA', '喺片場請熄咗電話。', '0:Close,Turn out', 'Close your phones on set.', '閂電器用 turn off，唔用 close。', 'phone cross'],
          ['The film~呢套戲|comes out~上映|in May~五月', 'SVM', '呢套戲五月上映。', '1:is come out,comes up', 'The film is come out in May.', '上映：come out，前面唔加 is。', 'film calendar']
        ] }
      ]
    },
    {
      name: '主修、交功課、合唔合格', shape: 'SVO', plus: 1, idea: '讀書嘅動詞，好多都拖住一個細字：主修 major in、報讀 sign up for、交功課 hand in、退學 drop out of、畢業 graduate from。漏咗個細字，意思就變咗。',
      ex: 0,
      cmp: [['She is majoring biology.', 'She is majoring in biology.', '主修乜嘢：major in。'], ['Hand your essays by Friday.', 'Hand in your essays by Friday.', '交功課：hand in，in 唔可以少。']],
      lessons: [
        { name: '揀科', s: [
          ['She~佢|is majoring in~主修|biology~生物', 'SVO', '佢主修生物。', '1:is majoring,majors at', 'She is majoring biology.', '主修乜嘢：major in。', 'woman flask'],
          ['I~我|signed up for~報讀咗|a night class~夜間課程', 'SVO', '我報讀咗夜間課程。', '1:signed up,signed for up', 'I signed up a night class.', '報讀乜嘢：sign up for。', 'pen moon'],
          ['He~佢|dropped out of~中途退出|university~大學|last year~舊年', 'SVOM', '佢舊年中途退學。', '1:dropped out,dropped off', 'He dropped out university last year.', '由邊度退出：drop out of。', 'door man'],
          ['This course~呢門課|is open to~開放俾|beginners~初學者', 'SVO', '呢門課歡迎初學者。', '1:is opened to,opens', 'This course is opened to beginners.', 'open 呢度係形容詞，唔加 ed。', 'book door'],
          ['You~你|do not need~唔需要|any experience~任何經驗', 'SVO', '你唔需要任何經驗。', '1:are not need,do not needs', 'You are not need any experience.', 'need 係動詞，講「唔好」用 do not。', 'smile check']
        ] },
        { name: '交功課', s: [
          ['Hand in~交|your essays~你哋嘅論文|by Friday~星期五前', 'VOM', '星期五前交論文。', '0:Hand,Hand on', 'Hand your essays by Friday.', '交功課：hand in，in 唔可以少。', 'letter calendar'],
          ['The essay~論文|is~係|due~到期|at midnight~午夜', 'SVCM', '論文午夜截止。', '2:dead,dued', 'The essay is dead at midnight.', '到期要交：due。dead 係死咗。', 'clock letter'],
          ['I~我|asked for~要求|more time~多啲時間', 'SVO', '我要求多啲時間。', '1:asked,asked about', 'I asked more time.', '開口要嘢：ask for。', 'clock hand'],
          ['She~佢|is working on~寫緊|her final paper~佢嘅期末論文', 'SVO', '佢寫緊期末論文。', '1:is working,is working in', 'She is working her final paper.', '做緊邊份：work on。', 'woman pen'],
          ['Put~加上|quotation marks~引號|around her words~喺佢嘅話前後', 'VOA', '喺佢嘅原話前後加上引號。', '2:around of her words,round with her words', 'Put quotation marks around of her words.', '喺前後圍住：around，唔加 of。', 'pen speech']
        ] },
        { name: '合唔合格', s: [
          ['Only half of the class~全班得一半|passed~合格|the exam~考試', 'SVO', '全班得一半人合格。', '1:past,was passed', 'Only half of the class past the exam.', '合格係動詞 passed。past 係過去。', 'pen check'],
          ['He~佢|failed~唔合格|the driving test~駕駛考試|twice~兩次', 'SVOM', '佢考車兩次都唔合格。', '1:was failed,failed in', 'He was failed the driving test twice.', '自己考唔到：failed，唔加 was。', 'car cross'],
          ['She~佢|did well in~考得好|physics~物理', 'SVO', '佢物理考得好好。', '1:did good in,made well in', 'She did good in physics.', '做成點，用 well。', 'woman star'],
          ['Attendance~出席率|counts for~佔|20% of the mark~總分嘅兩成', 'SVO', '出席率佔總分兩成。', '1:counts,is counted', 'Attendance counts 20% of the mark.', '佔幾多分：count for。', 'people graph'],
          ['She~佢|graduated from~畢業喺|university~大學|at 96~九十六歲時', 'SVOM', '佢九十六歲大學畢業。', '1:graduated,graduated in', 'She graduated university at 96.', '由邊度畢業：graduate from。', 'cap star']
        ] }
      ]
    },
    {
      name: '做實驗、比一比、有反應', shape: 'SVO', plus: 1, idea: '實驗分三步：做（carry out a test）、睇反應（react to、have an effect on）、比一比（compared with）。見到 were given、were exposed to，就知道係邊個俾人試。',
      ex: 0,
      cmp: [['Compare with group A, group B slept longer.', 'Compared with group A, group B slept longer.', '攞嚟跟人比：Compared with。'], ['The liquid changed blue.', 'The liquid turned blue.', '變咗色：turn，後面直接講顏色。']],
      lessons: [
        { name: '測試同比較', s: [
          ['We~我哋|carried out~進行咗|a simple test~一個簡單測試', 'SVO', '我哋做咗一個簡單測試。', '1:carried on,carried off', 'We carried on a simple test.', '進行測試：carry out。carry on 係繼續。', 'flask check'],
          ['The team~研究隊|tested~試驗|the drug~嗰種藥|on forty people~喺四十人身上', 'SVOA', '研究隊喺四十個人身上試嗰隻藥。', '3:to forty people,at forty people', 'The team tested the drug to forty people.', '喺邊個身上試：test … on。', 'people plus'],
          ['Half of the group~一半人|was given~得到發|sugar pills~糖丸', 'SVO', '一半人攞到嘅係糖丸。', '1:gave,given', 'Half of the group gave sugar pills.', '係人哋俾佢哋：was given。', 'people egg'],
          ['Neither group~兩組都唔|knew~知|which was which~邊個係邊個', 'SVN', '兩組人都唔知邊個係邊個。', '2:what was which,which was that', 'Neither group knew what was which.', '分唔出邊個係邊個：which was which。', 'people question'],
          ['Do not touch~唔好碰|the glass~玻璃|with your hands~用手', 'VOM', '唔好用手碰玻璃。', '2:by your hands,in your hands', 'Do not touch the glass by your hands.', '用乜嘢去做：with。', 'hand cross']
        ] },
        { name: '有冇反應', s: [
          ['The skin~皮膚|reacts to~對…有反應|the cream~藥膏', 'SVO', '皮膚對藥膏有反應。', '1:reacts,reacts for', 'The skin reacts the cream.', '對乜嘢有反應：react to。', 'hand plus'],
          ['The plants~植物|were exposed to~受到照射|light~光|for ten hours~十個鐘', 'SVOM', '植物受光照射十個鐘。', '1:were exposed with,were exposed by', 'The plants were exposed with light for ten hours.', '暴露喺乜嘢之下：exposed to。', 'sun leaf'],
          ['The liquid~液體|turned~變成|blue~藍色', 'SVC', '液體變成藍色。', '1:changed,was turned', 'The liquid changed blue.', '變咗色：turn，後面直接講顏色。', 'flask drop'],
          ['The drug~嗰種藥|had no effect on~冇效果|the mice~老鼠', 'SVO', '嗰隻藥對老鼠冇效。', '1:had no affect on,had not effect on', 'The drug had no affect on the mice.', '名詞係 effect。affect 係動詞。', 'plus cross'],
          ['Nothing~乜嘢都冇|happened~發生|at first~初初', 'SVM', '初初乜嘢都冇發生。', '1:was happened,did happened', 'Nothing was happened at first.', '件事自己發生：happened，唔加 was。', 'clock question']
        ] },
        { name: '得出結果', s: [
          ['Compared with group A,~跟 A 組比|group B~B 組|slept~瞓|longer~更加久', 'MSVM', '跟 A 組比，B 組瞓得更加久。', '0:Compare with group A;,Comparing group A;', 'Compare with group A, group B slept longer.', '攞嚟跟人比：Compared with。', 'bed graph'],
          ['The results~結果|were~係|the same~一樣|both times~兩次', 'SVCM', '兩次嘅結果都一樣。', '2:same,the sames', 'The results were same both times.', '一樣：the same，the 唔可以少。', 'scale check'],
          ['This~呢|does not prove~唔可以證明|that coffee is bad~咖啡有害', 'SVN', '咁唔可以證明咖啡有害。', '1:is not prove,not proves', 'This is not prove that coffee is bad.', 'prove 係動詞，講「唔好」用 does not。', 'cup question'],
          ['More tests~更多測試|are needed~需要|before we can be sure~我哋先可以肯定', 'SVM', '要做更多測試，先可以肯定。', '1:need,are need', 'More tests need before we can be sure.', '啲測試係有需要嘅：are needed。', 'flask list'],
          ['The cause of the disease~病因|is still~仍然係|unknown~未知嘅', 'SVC', '病因仍然不明。', '2:unknowing,not knew', 'The cause of the disease is still unknowing.', '冇人知：unknown。', 'lens question']
        ] }
      ]
    },
    {
      name: '切開、裝好、運走', shape: 'SVM', plus: 1, idea: '講一件嘢點樣造，多數用「俾人點樣」：is cut into（切成）、is packed in（裝喺）、is shipped（運走）。先後次序睇 before closing、once sealed、until。',
      ex: 0,
      cmp: [['The paper cuts into squares.', 'The paper is cut into squares.', '啲紙唔會自己切：is cut。'], ['Check the label before close the box.', 'Check the label before closing the box.', 'before 後面嘅動詞加 ing。']],
      lessons: [
        { name: '變成乜嘢', s: [
          ['The paper~紙|is cut into~切成|squares~正方形', 'SVO', '啲紙會切成正方形。', '1:cuts into,is cut to', 'The paper cuts into squares.', '啲紙唔會自己切：is cut。', 'letter box'],
          ['The beans~豆|are ground into~磨成|powder~粉', 'SVO', '啲豆會磨成粉。', '1:are grinded into,grind into', 'The beans are grinded into powder.', 'grind 嘅過去分詞係 ground。', 'bowl gearbox'],
          ['Old bottles~舊樽|are made into~造成|new ones~新樽', 'SVO', '舊樽會造成新樽。', '1:are made from,made into', 'Old bottles are made from new ones.', '變成乜嘢：made into。from 係由乜嘢造。', 'jarx arrow'],
          ['The milk~牛奶|is heated to~加熱到|72 degrees~72 度', 'SVO', '牛奶會加熱到 72 度。', '1:is heated in,heats to', 'The milk is heated in 72 degrees.', '到幾多度：to。', 'cup fire'],
          ['Each part~每件零件|is checked~檢查|by hand~用人手', 'SVM', '每件零件都用人手檢查。', '2:by hands,with hand', 'Each part is checked by hands.', '用人手做：by hand，唔加 s。', 'hand lens']
        ] },
        { name: '之前同之後', s: [
          ['Check~檢查|the label~標籤|before closing the box~閂箱之前', 'VOM', '閂箱之前，先檢查標籤。', '2:before close the box,before to close the box', 'Check the label before close the box.', 'before 後面嘅動詞加 ing。', 'box check'],
          ['Once sealed,~一封好|the boxes~箱|cannot be opened~就打唔開', 'MSV', '個箱一封好，就唔可以再打開。', '0:Once seal;,Once sealing;', 'Once seal, the boxes cannot be opened.', '個箱俾人封好：sealed。', 'box key'],
          ['Leave~放住|the paint~油漆|to dry~乾|overnight~成晚', 'VOVM', '將啲油漆放一晚，等佢乾。', '2:for dry,to dried', 'Leave the paint for dry overnight.', '放住等佢乾：leave … to dry。', 'paint moon'],
          ['The line~生產線|will not start~唔會開動|until the door is shut~直到門閂好', 'SVM', '道門未閂好，條生產線唔會開動。', '2:until the door will be shut,until the door shutting', 'The line will not start until the door will be shut.', 'until 後面講將來，都用現在式。', 'door gearbox'],
          ['They~佢哋|are packed in~裝成|boxes of twelve~十二個一盒', 'SVO', '佢哋每十二個裝一盒。', '1:pack in,are packed by', 'They pack in boxes of twelve.', '係人將佢哋裝好：are packed。', 'box egg']
        ] },
        { name: '多快、出錯', s: [
          ['The machine~機器|makes~製造|600 bags~600 個袋|an hour~每個鐘', 'SVOM', '機器每個鐘造 600 個袋。', '3:the hour,in one hours', 'The machine makes 600 bags the hour.', '每個鐘：an hour。', 'gearbox clock'],
          ['The line~生產線|runs~運作|at full speed~全速', 'SVM', '生產線全速運作。', '2:in full speed,with fully speed', 'The line runs in full speed.', '用乜嘢速度：at。', 'gearbox arrow'],
          ['One in fifty~五十個有一個|has~有|a fault~毛病', 'SVO', '五十個之中，有一個有毛病。', '1:have,having', 'One in fifty have a fault.', '主角係 one：has。', 'box cross'],
          ['The line~生產線|came to a stop~停咗低|at noon~正午', 'SVM', '生產線正午停咗低。', '1:came to stop,come to a stop', 'The line came to stop at noon.', '停低：come to a stop，要有 a。', 'clock hand'],
          ['The order~訂單|was shipped~寄出|three days late~遲咗三日', 'SVM', '嗰張訂單遲咗三日先寄出。', '1:was ship,shipping', 'The order was ship three days late.', '俾人寄出：was shipped。', 'boat calendar']
        ] }
      ]
    },
    {
      name: '養乜嘢、種乜嘢、靠乜嘢', shape: 'SVO', plus: 1, idea: '農場嘅動詞分得好清楚：種植物係 grow，養動物係 raise，靠乜嘢過活係 live off。土地有乜嘢係 rich in，失去幾多係 lose … to 某樣嘢。',
      ex: 0,
      cmp: [['They rise pigs and chickens.', 'They raise pigs and chickens.', '養動物：raise。rise 係自己升起。'], ['My uncle grows up rice.', 'My uncle grows rice.', '種嘢：grow。grow up 係長大。']],
      lessons: [
        { name: '種同養', s: [
          ['My uncle~我舅父|grows~種|rice~米|by the river~喺河邊', 'SVOA', '我舅父喺河邊種米。', '1:grows up,grow', 'My uncle grows up rice by the river.', '種嘢：grow。grow up 係長大。', 'leaf wave'],
          ['They~佢哋|raise~養|pigs and chickens~豬同雞', 'SVO', '佢哋養豬同雞。', '1:rise,raising', 'They rise pigs and chickens.', '養動物：raise。rise 係自己升起。', 'egg home'],
          ['The cows~乳牛|are fed~餵|twice a day~一日兩次', 'SVM', '乳牛一日餵兩次。', '1:are feed,feed', 'The cows are feed twice a day.', 'feed 嘅過去分詞係 fed。', 'bowl clock'],
          ['The apples~蘋果|are~係|ready to pick~可以採摘|now~而家', 'SVCM', '啲蘋果而家可以摘喇。', '2:ready for pick,ready to picking', 'The apples are ready for pick now.', '可以做乜嘢：ready to 加原形。', 'tree hand'],
          ['The family~呢間人|lives off~靠…維生|the land~土地', 'SVO', '呢家人靠塊地過活。', '1:lives of,lives by off', 'The family lives of the land.', '靠乜嘢過活：live off，兩個 f。', 'people leaf']
        ] },
        { name: '天氣同土地', s: [
          ['The soil~泥土|is rich in~含豐富|iron~鐵', 'SVO', '啲泥含有好多鐵。', '1:is rich of,is rich with', 'The soil is rich of iron.', '含有好多乜嘢：rich in。', 'leaf plus'],
          ['A storm~一場風暴|destroyed~毀咗|the whole crop~成批農作物', 'SVO', '一場風暴毀咗成批農作物。', '1:was destroyed,destroy', 'A storm was destroyed the whole crop.', '係風暴去毀嘢：destroyed。', 'rain cross'],
          ['We~我哋|lost~失去|half our sheep~一半嘅羊|to the cold~因為凍', 'SVOM', '天氣凍，我哋冇咗一半羊。', '3:by the cold,for the cold', 'We lost half our sheep by the cold.', '俾乜嘢奪走：lose … to。', 'snow sad'],
          ['The river~嗰條河|provides~供應|three farms~三個農場|with water~水', 'SVOM', '嗰條河供水俾三個農場。', '3:for water,by water', 'The river provides three farms for water.', '供應邊個乜嘢：provide … with。', 'wave drop'],
          ['It~天|has not rained~冇落雨|for two months~兩個月', 'SVM', '兩個月冇落雨喇。', '2:since two months,for two month', 'It has not rained since two months.', '一段時間用 for，由邊日起用 since。', 'sun calendar']
        ] },
        { name: '收成同買賣', s: [
          ['Eggs~雞蛋|are sold by~撳…賣|the dozen~一打', 'SVM', '啲雞蛋一打一打咁賣。', '1:are sold in,sold by', 'Eggs are sold in the dozen.', '以乜嘢為單位賣：by the dozen。', 'egg money'],
          ['Keep~放|them~佢哋|out of the sun~唔好曬到太陽', 'VOA', '唔好俾佢哋曬到太陽。', '2:outside of sun,off from sun', 'Keep them outside of sun.', '避開乜嘢：keep … out of。', 'sun cross'],
          ['We~我哋|had~有|a good harvest~好收成|this year~今年', 'SVOM', '我哋今年收成好好。', '2:good harvest,a good harvesting', 'We had good harvest this year.', '一次收成：a good harvest。', 'box smile'],
          ['Nothing~冇嘢|goes to waste~浪費|on this farm~喺呢個農場', 'SVA', '呢個農場乜嘢都唔浪費。', '1:goes to wasted,is going waste', 'Nothing goes to wasted on this farm.', '浪費掉：go to waste。', 'box check'],
          ['Buying local food~買本地食物|helps~幫|small farms~細農場', 'SVO', '買本地食物，可以幫到啲細農場。', '0:Buy local food,Buys local food', 'Buy local food helps small farms.', '一件事做主角：動詞加 ing。', 'bag heart']
        ] }
      ]
    },
    {
      name: '支持、反對、通過', shape: 'SVO', plus: 1, idea: '讀政治新聞，先分兩邊：支持係 in favour of、vote for；反對係 opposed to、vote against、object to。跟住睇法案去到邊度：was passed、was put off、came into force。',
      ex: 0,
      cmp: [['She voted to against the tax.', 'She voted against the tax.', '投反對票：vote against。'], ['Nobody objected the change.', 'Nobody objected to the change.', '反對乜嘢：object to。']],
      lessons: [
        { name: '支持定係反對', s: [
          ['I~我|am in favour of~贊成|the new law~新法例', 'SVO', '我贊成新法例。', '1:am favour of,am in favour', 'I am favour of the new law.', '贊成：in favour of，四個字一齊記。', 'law check'],
          ['Many people~好多人|are opposed to~反對|the plan~嗰個計劃', 'SVO', '好多人反對嗰個計劃。', '1:oppose to,are opposed', 'Many people oppose to the plan.', 'be opposed to 要有 to；oppose 就唔使。', 'people cross'],
          ['She~佢|voted against~投票反對|the tax~嗰項稅', 'SVO', '佢投票反對嗰項稅。', '1:voted to against,voted', 'She voted to against the tax.', '投反對票：vote against。', 'vote cross'],
          ['Nobody~冇人|objected to~反對|the change~嗰個改動', 'SVO', '冇人反對嗰個改動。', '1:objected,objected against', 'Nobody objected the change.', '反對乜嘢：object to。', 'hand check'],
          ['The students~學生|are calling for~要求|a new vote~重新投票', 'SVO', '學生要求重新投票。', '1:are calling to,are calling', 'The students are calling to a new vote.', '公開要求：call for。', 'mega vote']
        ] },
        { name: '法案去到邊度', s: [
          ['The bill~法案|was passed~得到通過|by one vote~以一票之差', 'SVM', '法案以一票之差通過。', '1:was past,has passing', 'The bill was past by one vote.', '通過係 passed。past 係過去。', 'law vote'],
          ['The law~法例|comes into force~生效|next month~下個月', 'SVM', '法例下個月生效。', '1:comes in force,comes to force', 'The law comes in force next month.', '生效：come into force。', 'law calendar'],
          ['They~佢哋|have put off~押後咗|the vote~表決|again~再次', 'SVOM', '佢哋又將表決押後咗。', '1:have put out,have put of', 'They have put out the vote again.', '押後：put off。put out 係整熄。', 'vote clock'],
          ['The president~總統|refused to sign~拒絕簽署|it~佢', 'SVO', '總統拒絕簽署。', '1:refused signing,refused sign', 'The president refused signing it.', '拒絕做：refuse to 加原形。', 'pen cross'],
          ['The debate~辯論|went on~持續|for nine hours~九個鐘', 'SVM', '辯論持續咗九個鐘。', '2:during nine hours,since nine hours', 'The debate went on during nine hours.', '幾耐：for。during 後面係一件事。', 'speech clock']
        ] },
        { name: '人民做到啲乜', s: [
          ['Voters~選民|have a say in~有發言權|the plan~嗰個計劃', 'SVO', '選民對計劃有發言權。', '1:have say in,have a say to', 'Voters have say in the plan.', '有發言權：have a say in，要有 a。', 'speech people'],
          ['You~你|have the right to~有權|know~知', 'SVV', '你有權知。', '1:have right to,have the right of', 'You have right to know.', '有權做乜嘢：have the right to。', 'law lens'],
          ['The minister~部長|was asked~俾要求|to explain~解釋|the cost~費用', 'SVVO', '部長俾人要求解釋啲費用。', '1:was ask,asked', 'The minister was ask to explain the cost.', '俾人問：was asked。', 'boss money'],
          ['She~佢|was elected~當選|with 52% of the vote~以 52% 嘅票', 'SVM', '佢以 52% 得票當選。', '1:was election,elected', 'She was election with 52% of the vote.', '俾揀出：was elected。', 'vote star'],
          ['One letter~一封信|can change~可以改變|a law~一條法例', 'SVO', '一封信可以改變一條法例。', '1:can to change,can changes', 'One letter can to change a law.', 'can 後面直接用原形，唔加 to。', 'letter law']
        ] }
      ]
    },
    /* 第十八程「文法的祕密」 */
    {
      name: '一直到嗰陣、以前成日、本來要', shape: 'SVM', plus: 1, idea: '企喺以前，再睇三個方向：一直做到嗰陣（had been waiting）、嗰陣成日做（would sing）、嗰陣打算做（was going to call）。最後一種，多數冇做成。',
      ex: 0,
      cmp: [['I waited for an hour when she came.', 'I had been waiting for an hour when she came.', '佢嚟之前一直等緊：had been waiting。'], ['He goes to call you, but he forgot.', 'He was going to call you, but he forgot.', '本來打算做：was going to。']],
      lessons: [
        { name: '一直做到嗰陣', s: [
          ['I~我|had been waiting~一直喺等|for an hour~一個鐘|when she came~佢嚟嗰陣', 'SVMM', '佢嚟嗰陣，我已經等咗一個鐘。', '1:was waited,have waiting', 'I was waited for an hour when she came.', '一直等到嗰陣：had been 加 ing。', 'clock woman'],
          ['They~佢哋|had been living~一直住|there~喺嗰度|since 1980~由1980年起', 'SVAM', '佢哋由 1980 年起一直住喺嗰度。', '1:had been live,were lived', 'They had been live there since 1980.', 'had been 後面加 ing：living。', 'home calendar'],
          ['She~佢|was~（係）|tired~攰|because she had been crying~因為一直喊緊', 'SVCM', '佢好攰，因為佢一直喊緊。', '3:because she had been cried,because she has crying', 'She was tired because she had been cried.', '一直喊緊：had been crying。', 'woman sad'],
          ['How long~幾耐|had~（有）|he~佢|been driving~一直揸車', 'MVSV', '嗰陣佢已經揸車幾耐？', '3:being driven,been drive', 'How long had he been drive?', 'been 後面加 ing：driving。', 'car clock'],
          ['The dog~嗰隻狗|had been sitting~一直坐|by the door~喺門邊|all day~成日', 'SVAM', '嗰隻狗成日坐喺門邊。', '1:had been sat on,has sitting', 'The dog has sitting by the door all day.', '嗰日成日坐喺度：had been sitting。', 'dog chair']
        ] },
        { name: '以前成日咁樣', s: [
          ['My grandfather~我爺爺|would sing~會唱歌|every night~每晚', 'SVM', '爺爺以前每晚都會唱歌。', '1:would sang,will sing', 'My grandfather would sang every night.', 'would 後面用原形：sing。', 'man mic'],
          ['In summer,~夏天|we~我哋|would sleep~會瞓|on the roof~喺屋頂', 'MSVA', '以前夏天，我哋會瞓喺屋頂。', '2:would slept,are sleep', 'In summer, we would slept on the roof.', 'would 後面用原形：sleep。', 'sun bed'],
          ['This~呢度|used to be~以前係|a cinema~一間戲院', 'SVO', '呢度以前係戲院。', '1:would be,is used to', 'This is used to a cinema.', '以前係乜嘢：used to be。', 'film building'],
          ['She~佢|would never~從來唔會|say~講|sorry~對唔住', 'SMVO', '佢以前從來唔講對唔住。', '2:says,said', 'She would never said sorry.', 'would never 後面用原形：say。', 'woman cross'],
          ['People~大家|used to set~以前會校|their clocks~自己嘅鐘|by the sun~跟太陽', 'SVOM', '以前大家睇住太陽嚟校鐘。', '1:used to setting,are used to set', 'People used to setting their clocks by the sun.', '以前會做：used to 加原形。', 'sun clock']
        ] },
        { name: '嗰陣打算點樣', s: [
          ['I~我|was going to~本來要|call~打電話俾|you~你', 'SVVO', '我本來要打電話俾你。', '1:am going,was go to', 'I was go to call you.', '本來諗住：was going to。', 'phone clock'],
          ['We~我哋|were about to~正要|leave~離開|when it rained~就落雨咗', 'SVVM', '我哋正要離開，就落雨咗。', '1:were about,are about for', 'We were about leave when it rained.', '正要做：were about to。', 'door rain'],
          ['He~佢|said~講|he would be~佢會|back~返嚟', 'SVNC', '佢話會返嚟。', '2:he will being,he would is', 'He said he would is back.', '嗰陣講將來：would be。', 'man door'],
          ['She~佢|would later~後來會|become~變成|a judge~法官', 'SMVO', '佢後來變成法官。', '2:became,becoming', 'She would later became a judge.', 'would later 後面用原形：become。', 'woman crown'],
          ['The train~嗰班火車|was supposed to~本來應該|arrive~到達|at nine~九點', 'SVVM', '嗰班火車本來應該九點到。', '1:supposed to,was suppose', 'The train was suppose arrive at nine.', '本來應該：was supposed to。', 'train clock']
        ] }
      ]
    },
    {
      name: '有幾個定係差唔多冇、另一個、嗰啲嘅', shape: 'SVO', plus: 1, idea: '細字決定有幾多、係邊一個。few 係差唔多冇，a few 係有幾個；another 係多一個，the other 係淨返嗰一個；that of 代替前面講過嘅名詞。',
      ex: 0,
      cmp: [['He has few friends, so he is happy.', 'He has a few friends, so he is happy.', 'a few 係有幾個；few 係差唔多冇。'], ['The streets are wider than in London.', 'The streets are wider than those in London.', '街同街比：those 代替 streets。']],
      lessons: [
        { name: '有幾個，定係差唔多冇', s: [
          ['Few people~好少人|knew~知|his real name~佢嘅真名', 'SVO', '好少人知佢嘅真名。', '0:A little people,Less people', 'Less people knew his real name.', '人數得出：few people。', 'people question'],
          ['There are~有|a few~幾個|clues~線索|on the table~枱上', 'SCOA', '枱上有幾個線索。', '1:a little,much', 'There are a little clues on the table.', '線索數得出：a few。', 'lens table'],
          ['We~我哋|have~有|little time~好少時間|left~淨返', 'SVOD', '我哋淨返嘅時間好少。', '2:few time,a few time', 'We have few time left.', '時間數唔出：little。', 'clock sad'],
          ['Would you like~你要唔要|a little~少少|more tea~多啲茶', 'SCO', '你要唔要多飲少少茶？', '1:a few,few', 'Would you like a few more tea?', '茶數唔出：a little。', 'cup question'],
          ['Hardly anyone~差唔多冇人|saw~見到|the thief~嗰個賊仔', 'SVO', '差唔多冇人見到賊仔。', '0:Hardly no one,Hard anyone', 'Hardly no one saw the thief.', 'hardly 已經係「冇」，後面用 anyone。', 'eye man']
        ] },
        { name: '多一個，定係淨返嗰個', s: [
          ['One glove~一隻手套|was~係|here;~呢度|the other~另一隻|was gone~唔見咗', 'SVASC', '一隻手套喺呢度，另一隻唔見咗。', '3:another,other', 'One glove was here; another was gone.', '兩隻之中淨返嗰隻：the other。', 'hand cross'],
          ['Can I have~可以俾我|another cup~多一杯|of tea~茶', 'SOD', '可唔可以多俾一杯茶我？', '1:other cup,the other cups', 'Can I have other cup of tea?', '多一個：another。', 'cup plate'],
          ['Two men~兩個男人|stayed;~留低|the others~其他人|ran~跑咗', 'SVSV', '兩個男人留低，其他人跑咗。', '2:another,the other', 'Two men stayed; another ran.', '淨返全部人：the others。', 'people run'],
          ['They~佢哋|looked at~望住|each other~對方|and laughed~笑咗', 'SVOV', '佢哋望住對方，笑咗出嚟。', '2:each others,themself', 'They looked at each others and laughed.', '互相：each other，唔加 s。', 'people smile'],
          ['Neither of them~佢哋兩個都冇|has~有|a key~鎖匙', 'SVO', '佢哋兩個都冇鎖匙。', "0:Neither them,Both of them don't", 'Neither them has a key.', '兩個都冇：neither of。', 'key cross']
        ] },
        { name: '代替前面講過嘅', s: [
          ['The voice~嗰把聲|was~係|that of~係…嘅|a child~細路', 'SVCO', '嗰個係細路嘅聲。', '2:this of,those of', 'The voice was this of a child.', '代替 the voice：that of。', 'sound kid'],
          ['His shoes~佢嘅鞋|match~吻合|those of~…嘅|the thief~賊仔', 'SVCO', '佢對鞋同賊仔嗰對吻合。', '2:that of,these of', 'His shoes match that of the thief.', 'shoes 有兩隻，用 those of。', 'shoe man'],
          ['If so,~如果係|who~邊個|has~有|the second key~第二條鎖匙', 'MSVO', '如果係咁樣，邊個有第二條鎖匙？', '0:If yes so;,If such;', 'If yes so, who has the second key?', '如果係咁樣：if so。', 'key question'],
          ['He~佢|asked~叫|me~我|to sign,~簽名|and I did so~我就簽咗', 'SVIVN', '佢叫我簽名，我就簽咗。', '4:and I did such,and I so did', 'He asked me to sign, and I did such.', '照做咗：did so。', 'pen hand'],
          ['I~我|lost~唔見咗|my umbrella,~我嘅遮|so I bought one~所以買咗一把', 'SVON', '我唔見咗遮，所以買咗一把。', '3:so I bought it,so I bought ones', 'I lost my umbrella, so I bought it.', '是但一把：one。it 係原本嗰把。', 'umbrella bag']
        ] }
      ]
    },
    {
      name: '介詞搬去前面、當中有幾多、縮短咗', shape: 'SDV', plus: 1, idea: '長介紹有三招：介詞可以搬去 which、whom 前面（the box in which），可以先講當中有幾多（most of which），都可以縮短（a vase bought in 1960 = which was bought）。',
      ex: 0,
      cmp: [['The chair in that he sat was sold.', 'The chair in which he sat was sold.', '介詞後面用 which，唔可以用 that。'], ['She has three sons, all of them are actors.', 'She has three sons, all of whom are actors.', '逗號接下去，用 whom。']],
      lessons: [
        { name: '介詞搬去前面', s: [
          ['The box~嗰個盒|in which it was kept~裝住佢嘅|is~係|lost~唔見咗', 'SDVC', '裝佢嘅嗰個盒唔見咗。', '1:in that it was kept,which it was kept', 'The box in that it was kept is lost.', '介詞後面用 which。', 'box cross'],
          ['The man~嗰個男人|to whom she sold it~佢賣俾佢嘅|has died~死咗', 'SDV', '買下佢嘅嗰個男人已經死咗。', '1:to who she sold it,whom she sold it', 'The man to who she sold it has died.', '介詞後面用 whom。', 'man price'],
          ['This~呢|is~係|the pen~嗰枝筆|with which he signed~佢用嚟簽名嘅', 'SVOD', '呢個就係佢用嚟簽名嘅筆。', '3:with that he signed,by which he signed', 'This is the pen with that he signed.', '用佢嚟簽：with which。', 'pen sign'],
          ['I~我|like~鍾意|the way~嗰種方式|in which she speaks~佢講嘢嘅', 'SVOD', '我鍾意佢講嘢嘅方式。', '3:how she speaks,which she speaks', 'I like the way how she speaks.', 'the way 後面唔使 how。', 'woman sound'],
          ['There are~有|days~日子|on which nobody buys~冇人買嘅', 'VSD', '有啲日子，一個人都唔買。', '2:in which nobody buys,which nobody buys', 'There are days in which nobody buys.', '日子用 on：on which。', 'calendar sad']
        ] },
        { name: '當中有幾多', s: [
          ['He~佢|owned~有|forty clocks,~四十個鐘|none of which worked~冇一個會走', 'SVOD', '佢有四十個鐘，冇一個會走。', '3:none of them worked,none which worked', 'He owned forty clocks, none of them worked.', '逗號接下去：none of which。', 'clock cross'],
          ['She~佢|has~有|two sons,~兩個仔|both of whom paint~兩個都畫畫', 'SVOD', '佢有兩個仔，兩個都畫畫。', '3:both of them paint,both whom paint', 'She has two sons, both of them paint.', '講人用 whom：both of whom。', 'people paint'],
          ['They~佢哋|sold~賣咗|ten chairs,~十張櫈|one of which was broken~有一張係壞嘅', 'SVOD', '佢哋賣咗十張櫈，有一張係壞嘅。', '3:one of which were broken,one of them was broken', 'They sold ten chairs, one of which were broken.', '一張：one of which was。', 'chair price'],
          ['The room~房|was~係|full of people,~擠滿人|most of whom were rich~大部分好有錢', 'SVCD', '間房迫滿人，大部分好有錢。', '3:most of who were rich,most whom were rich', 'The room was full of people, most of who were rich.', 'of 後面用 whom。', 'people money'],
          ['We~我哋|saw~睇咗|six houses,~六間屋|the last of which was perfect~最後一間最好', 'SVOD', '我哋睇咗六間屋，最後一間最好。', '3:the last which was perfect,the last of them was perfect', 'We saw six houses, the last which was perfect.', '六間當中最後一間：the last of which。', 'home star']
        ] },
        { name: '縮短咗嘅介紹', s: [
          ['A vase~一個花樽|bought for $3~用三蚊買嘅|sold for~賣咗|a million~一百萬', 'SDVO', '三蚊買嘅花樽，賣咗一百萬。', '1:buying for $3,was bought for $3', 'A vase was bought for $3 sold for a million.', '係「俾買嘅」嗰個：bought，唔加 was。', 'rosa money'],
          ['The woman~嗰個女人|sitting by the door~坐喺門邊嘅|is~係|an artist~藝術家', 'SDVO', '坐喺門邊嗰個女人係藝術家。', '1:sits by the door,is sitting by the door', 'The woman sits by the door is an artist.', '佢正坐住：sitting。', 'woman paint'],
          ['Anyone~任何人|wishing to buy~想買嘅|must raise~一定要舉起|a hand~手', 'SDVO', '想買嘅人，一定要舉手。', '1:wishes to buy,wished to buying', 'Anyone wishes to buy must raise a hand.', '想買嘅嗰啲：wishing。', 'hand price'],
          ['The last thing~最後一件|to be sold~要賣嘅|was~係|a wooden duck~一隻木鴨', 'SDVO', '最後賣嘅，係一隻木鴨。', '1:to sold,selling', 'The last thing to sold was a wooden duck.', '要俾賣：to be sold。', 'box bird'],
          ['Nobody~冇人|wanted~想要|the painting~嗰幅畫|hanging upside down~倒轉掛住嘅', 'SVOD', '冇人想要倒轉掛住嗰幅畫。', '3:hangs upside down,hung it upside down', 'Nobody wanted the painting hangs upside down.', '佢正掛住：hanging。', 'paint cross']
        ] }
      ]
    },
    {
      name: '一邊…一邊、手震緊、記得做', shape: 'MSV', plus: 1, idea: '句子頭尾有個 ing，就係背景：同時做緊乜嘢、因為乜嘢。to 同 ing 都有分工：remember to 係記得去做，remember doing 係記得做過。',
      ex: 0,
      cmp: [['Not know what to do, she sat down.', 'Not knowing what to do, she sat down.', '背景用 ing：Not knowing。'], ['Remember locking the door tonight.', 'Remember to lock the door tonight.', '仲未做：to lock。']],
      lessons: [
        { name: '-ing 放喺前面', s: [
          ['Lying in bed,~瞓喺牀上|she~佢|heard~聽到|a small voice~好細聲嘅一下聲', 'MSVO', '佢瞓喺牀上，聽到好細聲嘅一下聲。', '0:Lie in bed;,Lay in bed;', 'Lay in bed, she heard a small voice.', '同時做緊：Lying。', 'bed sound'],
          ['Not knowing what to do,~唔知點樣做|he~佢|went back~返去|to sleep~瞓覺', 'MSVM', '佢唔知點樣做，就返去瞓咗。', "0:Not know what to do;,Don't knowing what to do;", 'Not know what to do, he went back to sleep.', '唔知，所以：Not knowing。', 'question bed'],
          ['Being a light sleeper,~因為容易醒|I~我|heard~聽到|everything~一切', 'MSVO', '我好容易醒，所以乜嘢都聽到。', '0:Be a light sleeper;,Am a light sleeper;', 'Am a light sleeper, I heard everything.', '因為係：Being。', 'ear moon'],
          ['Woken by the phone,~俾電話嘈醒|he~佢|sat up~坐咗起身|at once~即刻', 'MSVM', '佢俾電話嘈醒，即刻坐起身。', '0:Waking by the phone;,Woke by the phone;', 'Waking by the phone, he sat up at once.', '俾嘈醒：Woken。', 'phone bed'],
          ['She~佢|fell asleep~瞓着咗|holding~攞住|the book~嗰本書', 'SVVO', '佢攞住書瞓着咗。', '2:held,hold', 'She fell asleep held the book.', '同時攞住：holding。', 'bed book']
        ] },
        { name: '人喺呢度，手震緊', s: [
          ['He~佢|stood~企喺度|there,~喺嗰度|his hands shaking~雙手震緊', 'SVAM', '佢企喺嗰度，雙手震緊。', '3:his hands shook,his hands were shaking', 'He stood there, his hands were shaking.', '只係背景，唔使 were。', 'man hand'],
          ['She~佢|slept~瞓覺|with the light on~開住燈', 'SVM', '佢開住燈瞓覺。', '2:with the light is on,with open the light', 'She slept with open the light.', 'with 加嘢，再加狀態：the light on。', 'bed bulb'],
          ['He~佢|woke up,~醒返|his heart beating fast~心跳得好快', 'SVM', '佢醒返，心跳得好快。', '2:his heart beat fast,his heart was beating fast', 'He woke up, his heart was beating fast.', '做背景，只用 beating。', 'heart bed'],
          ["Don't speak~唔好講嘢|with your mouth full~個口有嘢嗰陣", 'VM', '個口有嘢，唔好講嘢。', '1:with your mouth is full,with full your mouth', "Don't speak with your mouth is full.", 'with 後面冇 is：with your mouth full。', 'plate cross'],
          ['The film over,~電影完咗|everyone~大家|went~返|home~屋企', 'MSVA', '電影完咗，大家就返屋企。', '0:The film was over;,The film is over;', 'The film was over, everyone went home.', '做背景，唔使 was。', 'film home']
        ] },
        { name: '記得做，定係記得做過', s: [
          ['Please remember~請記得|to lock~去鎖|the door~門', 'VVO', '請記得鎖門。', '1:locking,lock', 'Please remember locking the door.', '仲未做：to lock。', 'key door'],
          ['I~我|remember locking~記得鎖過|the door~門|last night~尋晚', 'SVOM', '我記得尋晚鎖咗門。', '1:remember to lock,remember lock', 'I remember to lock the door last night.', '做過咗：locking。', 'key moon'],
          ['He~佢|stopped~停低|to look at~去睇|the stars~星星', 'SVVO', '佢停低睇星星。', '2:looking at,look at', 'He stopped look at the stars.', '停低，為咗睇：to look。', 'star man'],
          ['He~佢|stopped looking at~唔再睇|the stars~星星', 'SVO', '佢冇再睇星星。', '1:stopped to look at,stopped look at', 'He stopped to look at the stars.', '唔再做：stop 加 ing。', 'star cross'],
          ['Try~試吓|drinking~飲|warm milk~熱牛奶', 'VVO', '試吓飲熱牛奶。', '1:drink,to drunk', 'Try drink warm milk.', '試吓呢個方法：try 加 ing。', 'cup zzz']
        ] }
      ]
    },
    {
      name: '嗰陣如果、而家就；冇 if 嘅如果', shape: 'MSV', plus: 1, idea: '同事實相反，動詞就退一步：講以前用 had done，講而家用 would。兩邊可以唔同時間：嗰陣如果讀多點書，而家就唔使咁辛苦。had、were 都可以放到句頭，代替 if。',
      ex: 0,
      cmp: [['If I saved money then, I would be rich now.', 'If I had saved money then, I would be rich now.', '以前冇做：had saved。'], ['If I knew, I would have come.', 'Had I known, I would have come.', '嗰陣唔知：Had I known。']],
      lessons: [
        { name: '嗰陣如果，而家就', s: [
          ['If I had studied,~如果嗰陣讀書|I~我|would be~會係|a doctor now~而家嘅醫生', 'MSVO', '如果嗰陣有讀書，我而家就係醫生。', '2:would been,will be', 'If I had studied, I will be a doctor now.', '結果喺而家：would be。', 'book flask'],
          ['If she had not left,~如果佢冇走|we~我哋|would be~會|happy now~而家快樂', 'MSVC', '如果佢冇走，我哋而家會好快樂。', '0:If she did not left;,If she has not left;', 'If she has not left, we would be happy now.', '以前嘅事：had not left。', 'sad heart'],
          ['If he were braver,~如果佢勇敢少少|he~佢|would have said~一早就講咗|no~唔', 'MSVO', '如果佢勇敢少少，當時就會講「唔得」。', '2:would said,will have said', 'If he were braver, he would said no.', '結果喺以前：would have said。', 'man cross'],
          ['I~我|would not be~唔會|here~喺呢度|if you had not called~如果你冇打電話', 'SVAM', '你冇打電話嚟，我就唔會喺呢度。', '3:if you did not called,if you have not called', 'I would not be here if you have not called.', '以前嘅事：had not called。', 'phone door'],
          ['If we had turned left,~如果嗰陣左轉|we~我哋|would be~會|there by now~已經到喇', 'MSVA', '如果嗰陣左轉，我哋而家已經到喇。', '2:would been,had be', 'If we had turned left, we would been there by now.', '結果喺而家：would be。', 'map car']
        ] },
        { name: '冇 if 嘅如果', s: [
          ['Had I known,~早知|I~我|would have come~就會嚟', 'MSV', '早知嘅話，我就會嚟。', '0:I had known;,Have I known;', 'I had known, I would have come.', 'had 放句頭，就係如果。', 'bulb door'],
          ['Were I you,~如果我係你|I~我|would take~會接受|the job~嗰份工作', 'MSVO', '如果我係你，我會接受嗰份工作。', '0:Was I you;,I were you;', 'Was I you, I would take the job.', 'were 放句頭，就係如果。', 'question bag'],
          ['But for the rain,~如果唔係落雨|we~我哋|would have won~就贏咗', 'MSV', '如果唔係落雨，我哋就贏咗。', '0:But the rain;,Except the rain;', 'But the rain, we would have won.', '要唔係：but for。', 'rain star'],
          ['If it were not for him,~如果唔係佢|I~我|would give up~會放棄', 'MSV', '如果唔係佢，我就會放棄。', '0:If it is not him;,If not for he;', 'If it is not him, I would give up.', '如果唔係有佢：If it were not for。', 'man heart'],
          ['If she were to ask,~萬一佢問起|what~乜嘢|would you say~你識講', 'MOV', '萬一佢問起，你會點樣講？', '0:If she was ask;,If she were asks;', 'If she was ask, what would you say?', '萬一：were to 加原形。', 'woman question']
        ] },
        { name: '早知、唔使', s: [
          ['I~我|wish~但願|I had kept it~我留返佢', 'SVN', '早知就留返佢。', '2:I have kept it,I keep it', 'I wish I have kept it.', '後悔以前：wish 加 had。', 'box sad'],
          ['You~你|need not have bought~其實唔使買|a ticket~票', 'SVO', '你其實唔使買票。', '1:must not have bought,need not bought', 'You need not bought a ticket.', '買咗先知唔使：need not have bought。', 'ticket cross'],
          ['She~佢|could have been~本來可以係|a star~明星', 'SVO', '佢本來可以做明星。', '1:could been,can have been', 'She could been a star.', '有機會，但冇：could have been。', 'star woman'],
          ["I'd rather~我寧願|you had told me~你話俾咗我|the truth~真相", 'SNO', '我寧願你當時講真話。', '1:you have told me,you tell me', "I'd rather you have told me the truth.", '講以前：rather 加 had told。', 'sound heart'],
          ['If only~只要|I~我|had listened~有聽|to my mother~媽媽嘅話', 'MSVO', '早知就聽媽媽嘅話。', '2:have listened,listen', 'If only I have listened to my mother.', '後悔以前：had listened。', 'ear woman']
        ] }
      ]
    },
    {
      name: '倒轉講、真係有、雖然好努力', shape: 'MVS', plus: 1, idea: '想令一句話更加有力，有三招：將 never、not once、so 搬去句頭，再將動詞拉到主角前面；加 do、did 講「真係」；將形容詞放到 as 前面，講「雖然」。',
      ex: 0,
      cmp: [['Not once he looked down.', 'Not once did he look down.', '句頭有 not once，動詞要先走。'], ['I am believe you.', 'I do believe you.', '想講「真係」，加 do。']],
      lessons: [
        { name: '句子倒轉，更加有力', s: [
          ['Not once~一次都冇|did~（有）|he~佢|look down~向下望', 'MVSV', '佢一次都冇向下望。', '3:looked down,looks down', 'Not once did he looked down.', '有 did，後面用原形：look。', 'man eye'],
          ['Hardly~啱啱|had~（已經）|the lights~燈|gone out~熄咗|when she screamed~佢就尖叫', 'MVSVM', '燈先啱啱熄，佢就尖叫。', '4:than she screamed,that she screamed', 'Hardly had the lights gone out than she screamed.', 'hardly 嘅搭檔係 when。', 'bulb woman'],
          ['So fast~咁快|were~係|his hands~佢嘅手|that nobody saw~冇人見到', 'CVSN', '佢嘅手快得冇人睇到。', '1:was,did', 'So fast was his hands that nobody saw.', '手有兩隻：were。', 'hand eye'],
          ['Only when he bowed~直到佢鞠躬|did~（先）|we~我哋|breathe again~再呼吸', 'MVSV', '直到佢鞠躬，我哋先敢抖氣。', '3:breathed again,breathing again', 'Only when he bowed did we breathed again.', '有 did，用原形：breathe。', 'man people'],
          ['Never before~以前從來未|had~（有）|an elephant~一隻大象|disappeared~消失', 'MVSV', '以前從來未有大象消失過。', '1:did,has been', 'Never before did an elephant disappeared.', '以前從來未試過：had。', 'dog question']
        ] },
        { name: 'do 講「真係」', s: [
          ['I~我|do believe~真係相信|you~你', 'SVO', '我真係相信你。', '1:do believing,am believe', 'I am believe you.', '想講真係：do 加原形。', 'heart hand'],
          ['He~佢|did lock~真係有鎖|the box;~嗰個盒|I saw it~我見到嘅', 'SVON', '佢真係鎖咗盒，我見到嘅。', '1:did locked,was lock', 'He did locked the box; I saw it.', 'did 後面用原形：lock。', 'key eye'],
          ['She~佢|does look~真係睇落|like a queen~好似女王', 'SVC', '佢真係好好似女王。', '1:does looks,do look', 'She does looks like a queen.', 'does 後面用原形：look。', 'crown woman'],
          ['Do sit down~請坐啦|and have some tea~飲點茶', 'VV', '請坐啦，飲啲茶。', '0:Do sitting down,Does sit down', 'Does sit down and have some tea.', 'Do 放句頭，係熱情請人。', 'chair cup'],
          ['It~佢|does hurt~真係會痛|but only a little~不過只係少少', 'SVM', '真係會痛，不過只係少少。', '1:does hurts,is hurt', 'It does hurts but only a little.', 'does 後面用原形：hurt。', 'hand sad']
        ] },
        { name: '雖然，但換個次序', s: [
          ['Hard as he tried,~雖然佢好努力|he~佢|could not open~打唔開|it~佢', 'MSVO', '佢好努力，定係打唔開。', '0:Hard although he tried;,As hard he tried;', 'Hard although he tried, he could not open it.', '雖然好努力：Hard as he tried。', 'key hand'],
          ['Strange as it sounds,~雖然聽嚟奇怪|it~佢|is~係|true~真嘅', 'MSVC', '聽嚟好奇怪，但係真嘅。', '0:Strange it sounds;,Strangely as it is sound;', 'Strange it sounds, it is true.', '形容詞加 as，就係雖然。', 'ear question'],
          ['Much as I love you,~雖然我好愛你|I~我|cannot stay~唔可以留低', 'MSV', '我好愛你，但唔可以留低。', '0:Much I love you;,As much love you;', 'Much I love you, I cannot stay.', '雖然好：Much as。', 'heart door'],
          ['Try as she might,~無論佢點樣試|she~佢|could not forget~忘記唔到|his face~佢塊面', 'MSVO', '無論點樣試，佢都忘記唔到佢塊面。', '0:Try she might;,Tried as she might;', 'Try she might, she could not forget his face.', '無論點樣試：Try as she might。', 'heart man'],
          ['Simple as it looks,~雖然睇嚟簡單|this trick~呢個魔術|took~用咗|ten years~十年', 'MSVO', '睇嚟好簡單，其實練咗十年。', '0:Simple it looks;,Simply as it looks;', 'Simply as it looks, this trick took ten years.', '睇落點樣用形容詞：simple。', 'hand clock']
        ] }
      ]
    },
    /* 第十九程「作家的工具」 */
    {
      name: '聽講、好似、自稱', shape: 'SVVO', plus: 1, idea: '作者唔肯定，就唔會講死。is said to have 係大家咁講；seems to have 係睇嚟咁樣；claims to have 係佢自己話。後面嘅 have 加過去分詞，講嘅係更加早嘅事。',
      ex: 0,
      cmp: [['He is said to see a monster in 1933.', 'He is said to have seen a monster in 1933.', '1933 年已經過去：to have seen。'], ['It seems that the boat to have gone.', 'The boat seems to have gone.', '船做主角：seems to have gone。']],
      lessons: [
        { name: '大家都係咁講', s: [
          ['The monster~嗰隻怪獸|is said to~聽講|live~住|in the lake~喺湖入面', 'SVVA', '聽講嗰隻怪獸住喺湖入面。', '1:is saying to,says to', 'The monster is saying to live in the lake.', '人哋話佢：is said to。', 'fish wave'],
          ['Two men~兩個男人|are said to have seen~聽講見過|it~佢|last year~舊年', 'SVOM', '聽講舊年有兩個男人見過佢。', '1:are said to seen,said to have see', 'Two men are said to seen it last year.', '舊年嘅事：to have seen。', 'man eye'],
          ['The tunnel~嗰條隧道|is believed to be~相信係|four hundred years old~四百年', 'SVC', '大家信嗰條隧道有四百年歷史。', '1:believes to be,is believing to be', 'The tunnel believes to be four hundred years old.', '隧道唔會信；係人信佢：is believed to be。', 'torii calendar'],
          ['He~佢|was thought to have drowned~俾人以為已經浸死|in the storm~喺風暴中', 'SVA', '大家以為佢喺風暴入面浸死咗。', '1:thought to have drown,was thinking to drown', 'He was thinking to drown in the storm.', '人哋以為佢：was thought to have drowned。', 'man wave'],
          ['The photo~嗰張相|is now known to be~而家知道係|a fake~假嘅', 'SVO', '而家大家都知嗰張相係假嘅。', '1:now knows to be,is now knowing', 'The photo now knows to be a fake.', '係人知：is now known to be。', 'photo cross']
        ] },
        { name: '睇嚟好似', s: [
          ['The fish~嗰條魚|seems to~好似|have gone~走咗', 'SVV', '嗰條魚好似走咗。', '2:has gone,went', 'The fish seems to has gone.', 'to 後面用原形：have gone。', 'fish question'],
          ['Someone~有人|appears to have moved~好似郁過|my boat~我嘅船', 'SVO', '好似有人郁過我隻船。', '1:appears to moved,appear have moved', 'Someone appears to moved my boat.', '郁過，係更加早嘅事：to have moved。', 'boat question'],
          ['There seems to be~好似有|something~一樣嘢|under the ice~喺冰下面', 'SCA', '冰下面好似有樣嘢。', '0:It seems to have,There seems have', 'There seems have something under the ice.', '好似有：There seems to be。', 'eye snow'],
          ['The noise~嗰個聲|turned out to be~原來係|a duck~一隻鴨', 'SVO', '嗰把聲原來係一隻鴨。', '1:turned out be,was turned to be', 'The noise turned out be a duck.', '最後先知：turned out to be。', 'bird sound'],
          ['They~佢哋|happened to be~啱啱好喺|on the beach~沙灘上', 'SVA', '佢哋啱啱好喺沙灘上。', '1:were happened to be,happened being', 'They were happened to be on the beach.', '啱啱好：happened to be，前面唔使 were。', 'people wave']
        ] },
        { name: '佢自己話', s: [
          ['She~佢|claims to have touched~自稱摸過|the monster~嗰隻怪獸', 'SVO', '佢自稱摸過嗰隻怪獸。', '1:claims have touch,claims that touched', 'She claims have touch the monster.', '以前摸過：claims to have touched。', 'woman hand'],
          ['He~佢|pretended not to have heard~扮聽唔到|us~我哋', 'SVO', '佢扮聽唔到我哋。', '1:pretended to not heard,pretended not hear', 'He pretended not hear us.', '扮聽唔到：not to have heard。', 'man ear'],
          ['They~佢哋|denied~否認|ever having lied~講過大話|about it~關於佢', 'SVOA', '佢哋唔認幫佢講過大話。', '2:ever to have lie,ever have lied', 'They denied ever to have lie about it.', 'denied 後面用 -ing：having lied。', 'people cross'],
          ['He~佢|admitted~承認|making~造咗|the monster~嗰隻怪獸|from a toy~用一件玩具', 'SVVOA', '佢認咗用一件玩具整出嗰隻怪獸。', '2:to make,make', 'He admitted to make the monster from a toy.', 'admitted 後面用 -ing：making。', 'man wrench'],
          ['No one~冇人|is known to have caught~據知捉到過|one~一隻', 'SVO', '據我哋所知，未有人捉到過一隻。', '1:knows to have catch,is known to caught', 'No one is known to caught one.', '從來冇：is known to have caught。', 'hand cross']
        ] }
      ]
    },
    {
      name: '要求佢做、好似係、無論點樣', shape: 'SVNVO', plus: 1, idea: '有啲動詞唔使理時間，都唔加 -s：話要求（insist that he leave）、講好似（as if he were）、講無論點樣（come what may）、講祝願（Long live…）。見到冇 -s 嘅動詞，唔係印錯，係「想要咁樣」。',
      ex: 0,
      cmp: [['The Queen insisted that he sits down.', 'The Queen insisted that he sit down.', '要求佢做：用原形 sit，唔加 -s。'], ['He walks as if he is the king.', 'He walks as if he were the king.', '佢唔係國王，只係好似咁：as if he were。']],
      lessons: [
        { name: '要求人哋做', s: [
          ['The guard~守衛|insisted~堅持|that he leave~要佢走', 'SVN', '守衛堅持要佢走。', '2:that he leaves,that he leaving', 'The guard insisted that he leaves.', '要求佢做：用原形 leave。', 'man door'],
          ['I~我|suggest~建議|that she wait~佢等一等|outside~喺出面', 'SVNA', '我建議佢喺出面等。', '2:that she waits,her waiting to', 'I suggest that she waits outside.', '建議佢做：用原形 wait。', 'woman clock'],
          ['It~（佢）|is vital~好緊要|that the door be locked~門要鎖好', 'SCN', '門一定要鎖好，呢樣好緊要。', '2:that the door is lock,that the door locks', 'It is vital that the door is lock.', '一定要咁：be locked。', 'door key'],
          ['They~佢哋|asked~要求|that he not speak~佢唔好講嘢', 'SVN', '佢哋要求佢唔好講嘢。', '2:that he not speaks,that he not to speak', 'They asked that he not speaks.', '唔好做：not 加原形 speak。', 'man sound'],
          ['The law~法律|demands~要求|that every visitor sign~每個訪客簽名|here~喺呢度', 'SVNA', '法律要求每個訪客喺呢度簽名。', '2:that every visitor signs,every visitor signing', 'The law demands that every visitor signs here.', '要求：用原形 sign。', 'law pen']
        ] },
        { name: '好似係', s: [
          ['He~佢|sat~坐|on the chair~喺櫈上|as if he were the king~好似佢係國王', 'SVAN', '佢坐喺張櫈度，好似自己係國王咁。', '3:as if he be the king,like if he is the king', 'He sat on the chair as if he be the king.', '其實唔係：as if he were。', 'man crown'],
          ['She~佢|talks~講嘢|as though she knew~好似佢識|the Queen~女王', 'SVNO', '佢講到好似識得女王咁。', '2:as though she know,as though knows', 'She talks as though she know the Queen.', '其實唔識：as though she knew。', 'woman speech'],
          ['The cook~廚師|looked~睇嚟|as if he had seen~好似見過|a ghost~一隻鬼', 'SVNO', '廚師個樣，好似見過鬼咁。', '2:as if he has saw,as if he see', 'The cook looked as if he see a ghost.', '好似更加早見過：as if he had seen。', 'man eye'],
          ['They~佢哋|treated~對待|the boy~嗰男仔|as if he were invisible~當佢透明', 'SVON', '佢哋當嗰個男仔透明。', '3:as if he is invisible him,as he were invisible', 'They treated the boy as he were invisible.', '好似：as if，兩個字都要。', 'boat baby'],
          ["It's not as if~又唔係|we~我哋|have~有|a spare palace~一座後備皇宮", 'NSVO', '我哋又冇一座後備皇宮。', "0:It's not if,It not as", "It's not if we have a spare palace.", "又唔係：It's not as if。", 'building crown']
        ] },
        { name: '無論點樣，願你', s: [
          ['Come what may,~無論發生乜嘢|the guards~守衛|stand still~企定定唔郁', 'NSV', '無論發生乜嘢，守衛都企定定唔郁。', '0:Comes what may;,Come what might be;', 'Comes what may, the guards stand still.', '固定講法：Come what may。', 'man rain'],
          ['Be it a king or a cook,~無論係國王定係廚師|everyone~人人|must queue~都要排隊', 'NSV', '無論國王定係廚師，人人都要排隊。', '0:Is it a king or a cook;,It be a king or a cook;', 'Is it a king or a cook, everyone must queue.', '無論係……定係：Be it … or。', 'crown plate'],
          ['Long live~萬歲|the King~國王', 'VO', '國王萬歲！', '0:Long lives,Live longer', 'Long lives the King!', '祝願用原形：Long live。', 'crown banner'],
          ['If~如果|you~你|must go,~一定要走|so be it~就由佢啦', 'NSVN', '如果你一定要走，咁就由佢啦。', '3:so is it,be it so that', 'If you must go, so is it.', '唯有由佢：so be it。', 'door hand'],
          ['May~願|your tea~你嘅茶|never be~永遠唔|cold~涼', 'NSVC', '願你嘅茶永遠唔會凍。', '2:never is,never being', 'May your tea never is cold.', '祝願：May 加原形 be。', 'cup heart']
        ] }
      ]
    },
    {
      name: '慳返主角、天氣許可嘅話', shape: 'MSV', plus: 1, idea: '前面嗰截冇主角，主角就係後面嗰個：While climbing 係邊個喺爬？睇逗號後面。有啲短語連主角都唔使，本身就係一個條件：weather permitting、judging by、given that。',
      ex: 0,
      cmp: [['While climbing, the door closed.', 'While climbing, she heard the door close.', '門唔會爬樓梯；爬嘅係 she。'], ['If it possible, come early.', 'If possible, come early.', '慳返 it is 兩個字：If possible。']],
      lessons: [
        { name: '主角喺後面', s: [
          ['While climbing the stairs,~爬樓梯嗰陣|she~佢|counted~數|every step~每一級', 'MSVO', '佢一邊爬樓梯，一邊數每一級。', '0:While climbed the stairs;,While she climbing the stairs;', 'While climbed the stairs, she counted every step.', '主角係 she，前面慳返：While climbing。', 'woman stairs'],
          ['When asked,~俾問到嗰陣|he~佢|pointed~指住|at the sea~海', 'MSVA', '人哋問佢，佢就指住海。', '0:When asking;,When he asked him;', 'When asking, he pointed at the sea.', '佢俾人問：When asked。', 'man wave'],
          ['Once lit,~少少住|the lamp~嗰盞燈|burns~會燒|all night~成晚', 'MSVM', '盞燈一點着，就會光成晚。', '0:Once light it;,Once lighting;', 'Once light it, the lamp burns all night.', '燈俾人點着：Once lit。', 'light moon'],
          ['Though tired,~雖然攰|the keeper~燈塔員|stayed~保持|awake~醒住', 'NSVC', '燈塔員雖然攰，都冇瞓。', '0:Though tiring;,Although he tired;', 'Although he tired, the keeper stayed awake.', '慳返 he was：Though tired。', 'man light'],
          ['Before leaving,~走之前|check~檢查|the oil~油', 'MVO', '走之前，檢查吓啲油。', '0:Before leave;,Before to leave;', 'Before leave, check the oil.', 'before 後面加 ing：leaving。', 'door check']
        ] },
        { name: '兩三個字嘅條件', s: [
          ['If possible,~可以嘅話|land~靠岸|before dark~天黑之前', 'NVM', '可以嘅話，天黑前泊岸。', '0:If it possible;,If be possible;', 'If it possible, land before dark.', '慳返 it is：If possible。', 'boat moon'],
          ['If lost,~如果迷路|follow~跟住|the light~嗰道光', 'NVO', '如果迷咗路，就跟住啲光行。', '0:If lose;,If you lost it is;', 'If lose, follow the light.', '慳返 you are：If lost。', 'light question'],
          ['When in doubt,~有疑問嗰陣|ring~敲|the bell~嗰個鐘', 'MVO', '有疑問，就敲鐘。', '0:When doubt;,When in doubts are;', 'When doubt, ring the bell.', '固定講法：When in doubt。', 'bell question'],
          ['Keep~保持|the glass~玻璃|clean~乾淨|where necessary~有需要嘅地方', 'VOCA', '有需要嘅地方，抹乾淨啲玻璃。', '3:where necessarily,where is necessary it', 'Keep the glass clean where necessarily.', '慳返 it is：where necessary。', 'window spark'],
          ['Unless told~除非有人話咗你知|otherwise,~其他安排|stay~留喺|inside~入面', 'NDVA', '除非另有通知，否則留喺室內。', '0:Unless tell,Unless telling', 'Unless tell otherwise, stay inside.', '有人話你知：Unless told。', 'home umbrella']
        ] },
        { name: '唔使主角嘅開頭', s: [
          ['Weather permitting,~天氣許可嘅話|the boat~船|leaves~開出|at six~六點', 'NSVM', '天氣許可嘅話，船六點開出。', '0:Weather permits;,Weather is permitting;', 'Weather permits, the boat leaves at six.', '條件短語：Weather permitting。', 'sun boat'],
          ['Judging by the sky,~睇天色|it~（天）|will rain~會落雨', 'NSV', '睇個天色，就快落雨喇。', '0:Judge by the sky;,Judged by the sky;', 'Judge by the sky, it will rain.', '根據乜嘢嚟估：Judging by。', 'cloud rain'],
          ['All things considered,~成體嚟講|it~呢|was~係|a good year~唔錯嘅一年', 'NSVO', '成體嚟講，今年唔錯。', '0:All things considering;,All thing considers;', 'All things considering, it was a good year.', '全部都諗過：All things considered。', 'calendar smile'],
          ['Given the storm,~考慮到嗰場風暴|they~佢哋|did~做得|well~好好', 'NSVD', '以嗰場風暴嚟講，佢哋已經做得好好㗎喇。', '0:Giving the storm;,Give the storm;', 'Giving the storm, they did well.', '考慮到：Given。', 'wave check'],
          ['That said,~話雖咁|I~我|miss~想念|the sea~嗰片海', 'NSVO', '話雖咁，我都係掛住大海。', '0:That saying;,Said that is;', 'That saying, I miss the sea.', '轉個方向講：That said。', 'heart wave']
        ] }
      ]
    },
    {
      name: '否定嘅係邊一部分', shape: 'SVO', plus: 1, idea: "not 放喺邊度，就否定邊一部分。Not everyone 係「唔係人人」，唔係「冇人」。I don't think he knows 嘅 not 行咗去前面，真正嘅意思係「我諗佢唔知」。can't … too 係點做都唔夠。",
      ex: 0,
      cmp: [['Everyone did not see the gorilla. Half did.', 'Not everyone saw the gorilla. Half did.', '一半人見到：Not everyone。'], ["I think he doesn't is right.", "I don't think he is right.", "英文鍾意將 not 放前面：I don't think。"]],
      lessons: [
        { name: '唔係全部', s: [
          ['Not everyone~唔係人人|saw~見到|the gorilla~嗰隻大猩猩', 'SVO', '唔係人人都見到嗰隻大猩猩。', '0:Everyone not,No everyone', 'No everyone saw the gorilla.', '唔係全部：Not everyone。', 'eye people'],
          ['Not all~唔係所有|memories~記憶|are true~都係真嘅', 'NSC', '唔係所有記憶都係真嘅。', '0:No all,Not every', 'Not every memories are true.', '後面有 -s：Not all。', 'brain cross'],
          ['The test~嗰個測試|does not always~唔係每次都|work~有效', 'SMV', '嗰個測試唔係每次都有效。', '1:always not does,not always does', 'The test not always does work.', '唔係每次：does not always。', 'check question'],
          ['None of us~我哋冇一個|noticed~留意到|the mistake~嗰個錯', 'SVO', '我哋冇一個人留意到嗰個錯。', '0:Not any of us,No of us', 'No of us noticed the mistake.', '一個都冇：None of us。', 'people cross'],
          ['Neither answer~兩個答案都唔|is~（係）|completely wrong~完全錯', 'SVC', '兩個答案都唔係完全錯。', '0:Both not answer,Either not answer', 'Either not answer is completely wrong.', '兩個都唔：Neither answer。', 'versus check']
        ] },
        { name: 'not 行咗去前面', s: [
          ["I don't think~我唔覺得|he~佢|knows~知|the answer~答案", 'NSVO', '我諗佢唔知答案。', '0:I think not,I not think', 'I not think he knows the answer.', "not 行咗去前面：I don't think。", 'man question'],
          ["She doesn't believe~佢唔信|that~（嗰）|dogs~狗|can lie~識講謊", 'NDSV', '佢唔信狗識講大話。', "0:She believes not,She isn't believe", "She isn't believe that dogs can lie.", "唔信：doesn't believe。", 'dog speech'],
          ["He didn't come~佢嚟唔係|because he was sad,~因為傷心|but because he was hungry~而係因為肚餓", 'SNN', '佢嚟唔係因為傷心，而係因為肚餓。', '2:and because he was hungry,but he was hungry because', "He didn't come because he was sad, and because he was hungry.", '唔係咁，而係嗰樣：not … but。', 'man bowl'],
          ["I'm afraid~恐怕|not~唔行", 'NO', '恐怕唔得。', "1:no,doesn't", "I'm afraid no.", "恐怕唔得：I'm afraid not。", 'hand cross'],
          ["It isn't that~唔係講|I~我|don't like~唔鍾意|you~你", 'NSVO', '我唔係唔鍾意你。', "0:It that isn't,Isn't it that", "It that isn't I don't like you.", "唔係講：It isn't that。", 'heart question']
        ] },
        { name: '點樣都唔夠、一啲都唔', s: [
          ["You can't be~你點樣都唔會|too careful~太細心|with your memory~對自己嘅記憶", 'SCA', '對自己嘅記憶，點樣小心都唔夠。', '1:so careful,enough careful', "You can't be enough careful with your memory.", "幾小心都唔夠：can't be too careful。", 'brain law'],
          ['The horse~嗰隻馬|was anything but~絕對唔係|stupid~蠢', 'SVC', '嗰隻馬一啲都唔蠢。', '1:was nothing but,was everything but', 'The horse was nothing but stupid.', '絕對唔係：anything but。', 'brain spark'],
          ['He~佢|saw~見到|nothing but~得|the ball~嗰個球', 'SVDO', '佢淨係睇見嗰個球。', '2:anything but,nothing that', 'He saw nothing that the ball.', '得：nothing but。', 'ball eye'],
          ['The answer~答案|is far from~遠遠唔係|simple~簡單', 'SVC', '答案一啲都唔簡單。', '1:is far for,is long from', 'The answer is far for simple.', '離簡單好遠：far from。', 'map question'],
          ['We~我哋|no longer~唔再|trust~信|our eyes~自己對眼', 'SMVO', '我哋唔再信自己對眼。', '1:not longer,no long', 'We not longer trust our eyes.', '以前會，而家唔會：no longer。', 'eye lens']
        ] }
      ]
    },
    {
      name: 'a、the，定係乜嘢都唔放', shape: 'SVAO', plus: 1, idea: '同一個名詞，前面換隻細字，意思就唔同。go to school 係去返學，go to the school 係去嗰間學校嘅地方；the deaf 係所有聾人；a Mr Lee 係一位我唔認識嘅李先生；the very word 係正正嗰個字。',
      ex: 0,
      cmp: [['She went to the hospital by the car.', 'She went to the hospital by car.', 'by 加交通工具，乜嘢都唔放：by car。'], ['A Mr Lee I told you about is here.', 'The Mr Lee I told you about is here.', '講過嘅嗰一位：the。']],
      lessons: [
        { name: '唔放細字：去做嗰件事', s: [
          ['The children~班細路|go to school~返學|by bus~搭巴士', 'SVA', '啲細路搭巴士返學。', '2:by the bus,with bus', 'The children go to school by the bus.', '用乜嘢交通：by bus，唔放 the。', 'bus bag'],
          ['He~佢|was sent to~俾送去|prison~監獄（坐監）|for stealing~因為偷嘢', 'SVOA', '佢因為偷嘢坐咗監。', '2:the prison,a prison', 'He was sent to the prison for stealing.', '去坐監，唔係去參觀：prison。', 'cuffs door'],
          ['His wife~佢太太|went to~去|the prison~嗰間監獄|to visit him~探佢', 'SVON', '佢太太去嗰間監獄探佢。', '2:prison,prisons', 'His wife went to prison to visit him.', '佢唔係坐監，係去嗰個地方：the prison。', 'woman building'],
          ['Language~語言|is learned~係學嚟嘅|at home~喺屋企', 'SVA', '語言係喺屋企學識嘅。', '0:The language,A language', 'The language is learned at home.', '話緊所有語言，唔放細字：Language。', 'speech home'],
          ['We~我哋|talked~傾|face to face~面對面|for an hour~一個鐘', 'SVDM', '我哋面對面傾咗一個鐘。', '2:a face to a face,the face to face', 'We talked a face to a face for an hour.', '固定一對，唔放細字：face to face。', 'people speech']
        ] },
        { name: 'the：講嘅係一成類', s: [
          ['The school~嗰間學校|is~係|for the deaf~俾聾人嘅', 'SVA', '嗰間學校係俾聾人讀嘅。', '2:for deaf,for the deafs', 'The school is for the deafs.', 'the 加形容詞，講嗰一類人：the deaf。', 'building ear'],
          ['The tiger~老虎（呢種動物）|is~係|a quiet hunter~好靜嘅獵人', 'SVO', '老虎係一種好靜嘅獵人。', '0:Tiger,The tigers', 'Tiger is a quiet hunter.', '用一隻代表成類：The tiger。', 'cat eye'],
          ['The printing press~印刷機|changed~改變咗|the world~世界', 'SVO', '印刷機改變咗世界。', '0:Printing press,A printing presses', 'Printing press changed the world.', '講一種發明：The printing press。', 'printer globe'],
          ['The young~後生仔|teach~教|the old~老人家|new words~新字', 'SVOO', '後生仔教老人家啲新字。', '0:The youngs,A young', 'The youngs teach the old new words.', '後生仔：the young，唔加 -s。', 'people speech'],
          ['He~佢|is paid~領工資|by the word~撳字數', 'SVA', '佢嘅人工係按字數計嘅。', '2:by word,by a words', 'He is paid by a words.', '按乜嘢計：by the word。', 'pen money']
        ] },
        { name: 'a：一位、一件，the very：正正係', s: [
          ['A Mr Lee~一位李先生|called~打過電話|this morning~今朝', 'SVM', '今朝有一位李先生打過電話嚟。', '0:The Mr Lees,An Mr Lee', 'An Mr Lee called this morning.', '你唔認識嘅一位：a Mr Lee。', 'phone man'],
          ['That~嗰|is~係|the very word~正正嗰個字|I needed~我需要嘅', 'SVON', '嗰個正正就係我需要嘅字。', '2:very word,a very word', 'That is a very word I needed.', '正正係嗰個：the very。', 'arrow book'],
          ['She~佢|has~有|a knowledge~一種認識|of four languages~四種語言嘅', 'SVOA', '佢識四種語言。', '2:the knowledges,knowledges', 'She has the knowledges of four languages.', '後面有 of，可以講 a knowledge。', 'brain globe'],
          ['The painting~嗰幅畫|is~係|a Picasso~一幅畢加索', 'SVO', '嗰幅畫係畢加索嘅作品。', '2:Picasso,the Picassos', 'The painting is Picasso.', '佢嘅一幅作品：a Picasso。', 'frame star'],
          ['Every word~每個字|has~有|a history~一段歷史|of its own~自己嘅', 'SVOA', '每個字都有自己嘅歷史。', '3:of it own,of its', 'Every word has a history of it own.', '自己嘅：of its own，要用 its。', 'oldbook clock']
        ] }
      ]
    },
    {
      name: '腦入面嘅說話、幫句子霸位嘅 it', shape: 'SVNN', plus: 1, idea: '小說好少寫「佢想」。作者直接寫出人物個腦入面嘅話，時間仍然用過去式：She would buy caps for the boys. 長嘅部分又鍾意放去後面，前面用 it 霸住個位：It struck her that…、She found it hard to…',
      ex: 0,
      cmp: [['She found hard to sleep.', 'She found it hard to sleep.', '用 it 先霸住個位：found it hard to。'], ['He said he would call tomorrow. He never did.', 'He said he would call the next day. He never did.', '搬入故事：tomorrow 變 the next day。']],
      lessons: [
        { name: '說話搬入故事', s: [
          ['He said~佢話|he~佢|would leave~會離開|the next day~第二日', 'NSVM', '佢話佢第二日會走。', '3:tomorrow day,the next tomorrow', 'He said he would leave the next tomorrow.', '故事入面嘅「聽日」：the next day。', 'man calendar'],
          ['She said~佢話|she~佢|had seen~見過|him~佢|the night before~前一晚', 'NSVOM', '佢話前一晚見過佢。', '4:the last night before,yesterday before', 'She said she had seen him yesterday before.', '故事入面嘅「尋晚」：the night before。', 'woman moon'],
          ['He asked~佢問|if they~佢哋係咪|had met~見過面|before~以前', 'NSVM', '佢問佢哋以前有冇見過面。', '1:that they,do they', 'He asked do they had met before.', '問係咪：asked if。', 'man question'],
          ['The boy told me~男仔話俾我知|his mother~佢媽媽|was waiting~喺度等緊|there~喺嗰度', 'NSVA', '男仔話俾我知，佢媽媽喺嗰度等緊。', '2:is wait,waits there', 'The boy told me his mother is wait there.', '說話搬入故事：is 變 was。', 'woman clock'],
          ['That night~嗰日夜晚|they~佢哋|promised~應承|to write~寫信', 'MSVV', '嗰日夜晚，佢哋應承會寫信。', '0:Tonight then,That tonight', 'That tonight they promised to write.', '故事入面嘅「今晚」：that night。', 'letter moon']
        ] },
        { name: 'it 先霸位', s: [
          ['It~（佢）|never occurred to~從來冇諗到|her~佢|to ask~去問', 'SVON', '佢從來冇諗過要問。', '1:never occurred,was never occurred to', 'It never occurred her to ask.', '個念頭行到佢嗰度：occurred to her。', 'woman question'],
          ['She~佢|found it hard~覺得好難|to say~講|goodbye~再見', 'SVVO', '佢覺得好難開口講再見。', '1:found hard,found it hardly', 'She found hard to say goodbye.', 'it 霸住個位：found it hard to。', 'woman hand'],
          ['He~佢|made it clear~講得好清楚|that he would not come~佢唔會嚟', 'SVN', '佢講得好清楚，佢唔會嚟。', '1:made clear it,did it clear', 'He did it clear that he would not come.', 'it 佔位：made it clear that。', 'man cross'],
          ['We~我哋|took it for granted~當係理所當然|that she was happy~佢好開心', 'SVN', '我哋一直當佢係好開心。', '1:took for granted it,take it granted', 'We took for granted it that she was happy.', '當係一定嘅：took it for granted。', 'people smile'],
          ['It~（佢）|struck~突然諗到|him~佢|that the house was empty~屋入面冇人', 'SVON', '佢突然諗到，間屋冇人。', '1:was struck,stroke', 'It was struck him that the house was empty.', '個念頭突然打中佢：It struck him。', 'home spark']
        ] },
        { name: '直接寫腦入面嘅話', s: [
          ['She~佢|would buy~會買|a hat~一頂帽|for the baby~俾BB', 'SVOA', '（心諗）佢要買頂帽俾BB。', '1:would bought,will bought', 'She would bought a hat for the baby.', '腦入面嘅計劃：would 加原形。', 'hat baby'],
          ['How~點|could he~佢點可以|have forgotten~唔記得咗', 'DSV', '（心諗）佢點可以唔記得咗？', '2:has forgotten,have forget', 'How could he have forget?', '怪以前嘅事：could have forgotten。', 'man question'],
          ['Of course~梗係|he~佢|had locked~鎖咗|the door~門', 'DSVO', '（心諗）佢梗係鎖咗門㗎喇。', '2:has lock,had lock', 'Of course he had lock the door.', '之前鎖好喇：had locked。', 'door key'],
          ['Tomorrow~聽日|she~佢|would be~就會|free~自由', 'MSVC', '（心諗）到咗聽日，佢就自由喇。', '2:would being,is would', 'Tomorrow she would being free.', 'Tomorrow 同 would 一齊，係佢腦入面嘅說話。', 'calendar sun'],
          ['What~多麼|a small parcel~細嘅一包|it~佢|was~係', 'NOSV', '嗰包真係好細呀！', '1:small a parcel,small parcel', 'What small a parcel it was!', '感嘆：What a 加名詞。', 'gift eye']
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
