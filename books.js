/* ENG Studio 書架：12 本讀物（全部原創）。多睇、睇得順，先至識得多。
   一本：{ id, lv 程度 1–3, en 書名, zh 中文名, c 布面顏色, em 燙金圖, ch 第幾回（連載先有）, p: [每頁一段字，一行一句 英文=中文], q: [[問題, 啱, 錯, 錯]×3] }
   入面每個英文字都要喺 dict.js 查到（tools/check.js 會檢查）。
   ⚠ 進度用 id 儲存：唔好改 id */
window.ENG_BOOKS = [
  /* ───── 淺：短句、常用字 ───── */
  { id: 'b1', lv: 1, en: 'The Lost Cat', zh: '唔見咗隻貓', c: 'red', em: 'cat', p: [`
My cat is called Rice.=我隻貓叫飯飯。
She is white and very fat.=佢係白色，仲好肥。
Last Monday, she did not come home.=上星期一，佢冇返屋企。`, `
I looked under the bed.=我睇過床底。
I looked in the kitchen.=我睇過廚房。
I asked the man at the shop downstairs.=我問過樓下舖頭個男人。
Nobody knew where she was.=冇人知佢喺邊。`, `
I put a photo of her on the wall by the lift.=我喺𨋢旁邊幅牆貼咗佢張相。
"Please help me find my cat," I wrote.=我寫：「請幫我搵返隻貓。」
I could not sleep that night.=嗰晚我瞓唔著。`, `
The next day, the woman in flat 6B called me.=第二日，6B 個女人打俾我。
"Your cat is on my sofa," she said.=「你隻貓喺我張梳化上面，」佢話。
"But her name is not Rice. We call her Noodle."=「但係佢唔係叫飯飯喎。我哋叫佢做麵麵。」`, `
Now I know why Rice is so fat.=而家我知點解飯飯咁肥。
She has two homes, two names and two dinners every day!=佢有兩個屋企、兩個名，仲日日食兩餐晚飯！`],
    q: [['隻貓最後喺邊？', '6B 張梳化上面', '床底', '樓下舖頭'], ['主角點樣搵隻貓？', '喺𨋢旁邊貼相', '報警', '出街叫佢'], ['隻貓點解咁肥？', '兩個屋企都有飯食', '成日瞓覺', '有咗 BB']] },

  { id: 'b2', lv: 1, en: 'The Red Tram', zh: '紅色電車', c: 'green', em: 'tram', p: [`
In Hong Kong, there is a very old and very slow way to travel.=喺香港，有一種好舊、好慢嘅交通工具。
It is the tram.=就係電車。
It started in 1904.=佢由 1904 年開始行。`, `
The tram has two floors.=電車有兩層。
The best seat is upstairs, at the front.=最好嘅位喺上層最前面。
You can see the shops, the people and the street below.=你可以睇到舖頭、行人同下面條街。`, `
Get on at the back.=喺車尾上車。
Pay at the front when you get off.=落車嗰陣喺車頭俾錢。
The price is the same for a short trip or a long one.=坐短途定長途，都係一樣價錢。`, `
The tram makes a sound: ding ding!=電車會發出聲：叮叮！
So people in Hong Kong call it the "ding ding".=所以香港人叫佢做「叮叮」。`, `
A bus is faster. A train is much faster.=巴士快啲，火車快好多。
But on a hot summer night, open the window and feel the wind.=但係喺炎熱嘅夏夜，打開個窗，吹住風。
You will not want to be fast.=你就唔會想快。`],
    q: [['電車幾時俾錢？', '落車嗰陣', '上車嗰陣', '坐低之後'], ['最好嘅位喺邊？', '上層最前面', '下層門口', '上層最後面'], ['點解叫「叮叮」？', '因為佢嘅聲', '因為司機個名', '因為車身紅色']] },

  { id: 'b3', lv: 1, en: 'Tea, Coffee or Both?', zh: '茶、咖啡，定係兩樣？', c: 'ochre', em: 'cup', p: [`
In the morning, some people need tea.=朝早，有啲人要飲茶。
Some people need coffee.=有啲人要飲咖啡。
In Hong Kong, you can have both in one cup!=喺香港，你可以一杯飲晒兩樣！`, `
This drink is called yuenyeung.=呢款飲品叫鴛鴦。
It is milk tea and coffee together.=就係奶茶加咖啡。
You can drink it hot or cold.=可以熱飲或者凍飲。`, `
My father has a small cafe.=我爸爸有間細細嘅茶餐廳。
He makes milk tea every day at five in the morning.=佢日日朝早五點沖奶茶。
"Good tea needs time," he says.=「好茶要時間，」佢話。`, `
One day, a woman from another country came in.=有一日，有個外國女人入嚟。
She read the menu for a long time.=佢睇咗張餐牌好耐。
"I can't choose," she said. "Tea or coffee?"=「我揀唔到，」佢話：「茶定咖啡好？」`, `
My father does not speak much English.=我爸爸唔係好識英文。
He smiled and said one word: "Yes."=佢笑咗笑，淨係講咗一個字：「Yes。」
He gave her a cup of yuenyeung.=佢俾咗杯鴛鴦佢。
She came back every day for a week!=之後一個星期，佢日日都返嚟飲！`],
    q: [['鴛鴦係乜？', '奶茶加咖啡', '兩杯茶', '凍咖啡'], ['個女人點解揀唔到？', '唔知飲茶定咖啡', '睇唔明餐牌', '冇帶錢'], ['爸爸答「Yes」係乜意思？', '兩樣都要', '佢聽唔明', '叫佢走']] },

  { id: 'b4', lv: 1, en: 'The Wrong Soup', zh: '叫錯湯', c: 'blue', em: 'bowl', p: [`
Ken is on holiday in Italy.=Ken 喺意大利度假。
He is hungry, so he goes into a restaurant.=佢肚餓，所以入咗間餐廳。
The menu has no photos.=張餐牌冇相。`, `
Ken does not want to look silly.=Ken 唔想似個傻仔。
He points at the first line and says, "This, please."=佢指住第一行話：「唔該要呢個。」
The waiter looks at him. "Are you sure?"=侍應望住佢：「你肯定？」
"Yes," says Ken. "A big one!"=「係，」Ken 話：「要大嘅！」`, `
The waiter goes into the kitchen.=侍應入咗廚房。
Ken hears people laughing.=Ken 聽到有人笑。
Then a very old man comes out.=跟住，有個好老嘅伯伯行出嚟。`, `
"Hello," says the old man. "I am Marco."=「你好，」伯伯話：「我係 Marco。」
"You asked for me?"=「你叫我？」
Ken looks at the menu again.=Ken 再望一望張餐牌。
The first line says: Marco, owner since 1970.=第一行寫住：Marco，1970 年起嘅老闆。`, `
Everyone laughs, and Ken laughs too.=個個都笑，Ken 都笑埋。
Marco sits down and helps him with the menu.=Marco 坐低，教佢睇張餐牌。
The soup is very good, and it is free!=碗湯好好味，仲唔使錢！`],
    q: [['Ken 指住嗰行其實係乜？', '老闆個名', '一款湯', '電話號碼'], ['點解廚房有人笑？', 'Ken 叫咗個老闆', '啲湯跌咗', 'Ken 冇錢'], ['最後點？', '老闆幫佢睇餐牌', 'Ken 走咗', '老闆好嬲']] },

  /* ───── 中：連載《夜更》四回 ───── */
  { id: 'n1', lv: 2, ch: 1, en: 'The First Note', zh: '夜更 一：第一張字條', c: 'navy', em: 'note', p: [`
Mr Fong works at night.=方伯返夜更。
He sits at the front desk of a tall office building from ten at night until six in the morning.=由夜晚十點到朝早六點，佢坐喺一座高樓嘅大堂枱。
Nothing ever happens.=從來都冇事發生。`, `
He has a radio, a cup of tea and a small lamp.=佢有部收音機、一杯茶同一盞細燈。
Most nights, he sees only three or four people.=大多數夜晚，佢淨係見到三四個人。
They walk past him very fast. Nobody stops to talk.=佢哋行得好快。冇人停低傾偈。`, `
One Monday, there was a yellow note on his desk.=有個星期一，佢張枱有張黃色字條。
It was in English.=係英文嚟。
Mr Fong left school when he was twelve. His English was very poor.=方伯十二歲就冇讀書，英文好差。`, `
He could read only four words: please, light, floor and twelve.=佢淨係識四個字：請、燈、樓、十二。
He looked at the lift. He looked at the note again.=佢望一望部𨋢，再望一望張字條。
"Maybe somebody left a light on," he thought.=「可能有人冇熄燈，」佢諗。`, `
He took the lift to the twelfth floor.=佢搭𨋢上十二樓。
The office was dark, but one small lamp was still on.=寫字樓好黑，但係有盞細燈仲著住。
He turned it off and smiled.=佢熄咗盞燈，笑咗。
It was the first English letter he had ever answered.=呢封係佢人生第一次「回覆」嘅英文信。`],
    q: [['方伯做邊份工？', '夜更看更', '清潔', '司機'], ['佢識張字條幾多個字？', '四個', '全部', '一個都唔識'], ['佢點樣估到張字條講乜？', '用識嘅字砌出意思', '問同事', '用電話翻譯']] },

  { id: 'n2', lv: 2, ch: 2, en: 'The Yellow Book', zh: '夜更 二：黃色簿仔', c: 'navy', em: 'book', p: [`
The next night, there was another note.=第二晚，又有張字條。
"Thank you for the light! You are very kind. From A."=「多謝你幫我熄燈！你真係好人。A 上。」
Mr Fong read it ten times.=方伯讀咗十次。`, `
He wanted to write back, but he was afraid of making mistakes.=佢想回信，但係驚寫錯。
In the end, he wrote only one word: "Welcome."=最後，佢淨係寫咗一個字：「Welcome。」
Then he put the note in the lift.=跟住，佢將張字條放喺𨋢入面。`, `
After that, a note came almost every night.=自此之後，差唔多晚晚都有字條。
Some were about work. "The window on floor 12 does not close."=有啲講工作：「十二樓隻窗閂唔到。」
Some were not. "Look at the moon tonight!"=有啲唔係：「今晚睇吓個月亮！」`, `
Mr Fong bought a small yellow book.=方伯買咗本黃色簿仔。
When he found a new word, he did not look it up at once.=見到新字，佢唔會即刻查。
First, he read the words around it and made a guess.=佢會先睇隔籬啲字，估一估。
Then he wrote it down and checked it in the morning.=之後抄低，朝早先對答案。`, `
Sometimes he was wrong.=有時佢估錯。
Once, he thought "heater" was a person who ate a lot!=有一次，佢以為「heater」係一個食好多嘢嘅人！
But every week, the book had more words, and the notes were easier to read.=但係每個星期，本簿嘅字越嚟越多，啲字條越嚟越易睇。`],
    q: [['方伯見到新字，第一步做乜？', '睇隔籬啲字，估一估', '即刻查字典', '唔理佢'], ['佢第一次回信寫咗乜？', '一個字', '一封長信', '佢個電話'], ['佢以為 heater 係乜？', '食好多嘢嘅人', '暖爐', '熱茶']] },

  { id: 'n3', lv: 2, ch: 3, en: 'The Storm', zh: '夜更 三：風暴', c: 'navy', em: 'storm', p: [`
In September, a big storm came.=九月，有個大風暴。
The trains stopped, and everyone went home early.=火車停晒，個個都早走。
Mr Fong stayed. It was his job.=方伯留低。呢份係佢嘅工作。`, `
At two in the morning, all the lights went out.=凌晨兩點，全部燈都熄晒。
The building was black and very quiet.=成座樓黑晒，好靜。
Then the phone on his desk rang.=跟住，佢枱面個電話響。`, `
"Hello?" said a woman. "I am in the lift. It stopped between two floors."=「喂？」有個女人講英文：「我喺𨋢入面。佢停咗喺兩層之間。」
She spoke fast, and she sounded afraid.=佢講得好快，聽落好驚。
Mr Fong's hands were shaking, but he listened carefully.=方伯隻手震緊，但係佢好留心聽。`, `
He knew "lift". He knew "stopped". He knew "between".=佢識 lift，識 stopped，識 between。
"Please sit down," he said slowly. "I will call for help. I will not go away."=「請坐低，」佢慢慢講：「我會搵人幫手。我唔會走開。」
It was the longest thing he had ever said in English.=呢段係佢一世人講過最長嘅英文。`, `
He called the lift company.=佢打咗俾𨋢公司。
Then he talked to her for forty minutes, until the workers came.=之後，佢同佢傾咗四十分鐘，直到工人嚟到。
They talked about the moon, and windows, and tea.=佢哋傾月亮、傾窗，仲傾茶。
Slowly, Mr Fong began to understand who she was.=慢慢地，方伯開始明白佢係邊個。`],
    q: [['個女人發生咩事？', '困咗喺𨋢', '蕩失路', '病咗'], ['方伯點做？', '打俾𨋢公司，再陪佢傾偈', '走上十二樓', '等天光'], ['個女人其實係邊個？', '寫字條嗰個 A', '𨋢公司職員', '方伯個女']] },

  { id: 'n4', lv: 2, ch: 4, en: 'Morning', zh: '夜更 四：天光', c: 'navy', em: 'sun', p: [`
The lift door opened at last.=𨋢門終於打開。
A small old woman with white hair walked out.=一個白頭髮、細細粒嘅婆婆行出嚟。
"I am Anna," she said. "I clean the twelfth floor."=「我係 Anna，」佢話：「我負責打掃十二樓。」`, `
Mr Fong was surprised.=方伯好意外。
"I thought you were a boss," he said.=「我以為你係老細，」佢話。
Anna laughed. "And I thought you were an English teacher!"=Anna 笑咗：「我仲以為你係英文老師添！」`, `
Anna came from the Philippines thirty years ago.=Anna 三十年前由菲律賓嚟。
She worked at night too, and she had nobody to talk to.=佢都係返夜更，冇人同佢傾偈。
"Your notes made me happy," she said.=「你啲字條令我好開心，」佢話。`, `
Then she took a small blue book out of her bag.=跟住，佢喺個袋攞咗本藍色簿仔出嚟。
It was full of Chinese words.=入面寫滿中文字。
"I am learning too," she said. "Every night, one new word."=「我都學緊，」佢話：「每晚學一個新字。」`, `
The rain stopped, and the sky turned pink.=雨停咗，天變咗粉紅色。
Mr Fong made two cups of tea.=方伯沖咗兩杯茶。
He put the yellow book next to the blue one.=佢將黃色簿仔放喺藍色嗰本隔籬。
For the first time in years, he did not want the night to end.=好多年嚟第一次，佢唔想個夜晚完。`],
    q: [['Anna 做乜工作？', '打掃十二樓', '英文老師', '老細'], ['藍色簿仔入面有乜？', '中文字', '英文字', '電話號碼'], ['點解方伯唔想個夜晚完？', '搵到個朋友', '仲未收工', '落緊雨']] },

  /* ───── 深：長啲嘅文章同故事 ───── */
  { id: 'd1', lv: 3, en: 'Why We Forget', zh: '點解我哋會唔記得', c: 'plum', em: 'brain', p: [`
You learn ten new words on Monday.=你星期一學咗十個新字。
On Tuesday, you remember only four of them.=到星期二，你淨係記得四個。
You think, "I am too old. My memory is bad."=你諗：「我太老喇，記性唔好。」
But that is not true. Forgetting is normal.=但係唔係咁。唔記得係正常嘅。`, `
In 1885, a German man called Ebbinghaus tested himself.=1885 年，有個德國人叫 Ebbinghaus，佢攞自己嚟做測試。
He learned lists of words that had no meaning.=佢背啲冇意思嘅字表。
Then he waited, and checked how many he still knew.=跟住等一段時間，再睇仲記得幾多。
He forgot most of them within a day.=一日之內，佢已經唔記得大部分。`, `
But he also found some good news.=不過，佢都發現咗好消息。
When he learned the same list again, it took less time.=再學同一張表，就用少啲時間。
Each time he came back to it, he forgot more slowly.=每次溫返，佢都忘記得慢啲。`, `
So what should you do?=咁你應該點做？
First, don't study for three hours on one day. Study for ten minutes every day.=第一，唔好一日溫三個鐘，要日日溫十分鐘。
Second, don't just read the word again. Cover the answer and test yourself.=第二，唔好淨係再睇多次個字。遮住答案，測吓自己。
It feels harder, but it works better.=感覺會難啲，但係有效啲。`, `
Third, meet the word in many places: in a sign, in an email, in a story.=第三，喺唔同地方見到嗰個字：路牌、email、故事。
Each time, your brain says, "I know you!"=每一次，你個腦都會話：「我識你！」
One day, you will not have to remember it. You will just know it.=有一日，你唔使再記，你自然就識。`],
    q: [['Ebbinghaus 發現咗乜？', '一日之內會唔記得大部分', '老人家先會唔記得', '背十次就唔會忘記'], ['邊種溫習方法好啲？', '日日十分鐘，遮住答案測自己', '一日溫三個鐘', '淨係再睇多幾次'], ['篇文想講乜？', '唔記得好正常，溫啱方法就得', '記性差就唔好學', '背字表最好']] },

  { id: 'd2', lv: 3, en: 'Is This Message Real?', zh: '呢個短訊係咪真？', c: 'wine', em: 'hook', p: [`
"Your parcel is waiting. Pay $12 now, or we will send it back."=「你有件包裹等緊。即刻俾 $12，唔係就退返轉頭。」
Many people get messages like this every day.=好多人日日都收到呢類短訊。
Most of them are not real. They are scams.=大部分都唔係真，係騙案。`, `
How can you tell? Look for three signs.=點樣分得出？睇三個記號。
First, the message wants you to hurry.=第一，佢想你快。
"Now", "today", "last chance": these words stop you from thinking.=「而家」「今日」「最後機會」：呢啲字令你冇時間諗。`, `
Second, it asks for something a real company would never ask for.=第二，佢問你攞啲真公司絕對唔會問嘅嘢。
Your bank already knows your card number.=你間銀行一早知你張卡嘅號碼。
It will never ask for your password in a message.=佢唔會喺短訊問你攞密碼。`, `
Third, look at the link, letter by letter.=第三，逐個字母睇清楚條連結。
Is it the real name of the company, or almost the real name?=係間公司真正嘅名，定係「差唔多」？
One wrong letter is enough.=錯一個字母已經夠。`, `
If you are not sure, don't click and don't answer.=如果唔肯定，唔好撳，亦唔好覆。
Find the company's phone number yourself, and call them.=自己搵間公司嘅電話，打去問。
Real companies are happy to wait. Only thieves are in a hurry.=真公司等得你。得賊人先會趕住。`],
    q: [['三個記號係乜？', '催你、問密碼、連結有古怪', '好長、有相、有名', '夜晚先傳嚟'], ['唔肯定嘅時候，點做？', '自己搵電話打去問', '撳入去睇吓', '覆佢問清楚'], ['點解騙徒要你快？', '等你冇時間諗', '佢哋好忙', '件包裹會壞']] },

  { id: 'd3', lv: 3, en: 'Small Flat, Big Ideas', zh: '細屋仔，大諗頭', c: 'teal', em: 'home', p: [`
When Joyce and her husband moved into their new flat, they had a problem.=Joyce 同老公搬入新屋嗰陣，有個難題。
The flat was only 25 square metres.=間屋得 25 平方米。
That is about the size of two car parking spaces.=差唔多等於兩個車位。`, `
At first, they had boxes everywhere.=初初，周圍都係箱。
"We couldn't open the bathroom door," says Joyce.=「我哋連廁所門都開唔到，」Joyce 話。
So they made one rule: if something new comes in, something old must go out.=所以佢哋定咗一條規則：有新嘢入嚟，就要有舊嘢出去。`, `
Next, they looked up.=跟住，佢哋望向上面。
Most people use the floor, but they forget the walls.=大部分人淨係用地面，唔記得幅牆。
Now their bikes, books and pans all hang on the wall.=而家佢哋嘅單車、書同鑊，全部掛喺牆。`, `
They also bought furniture that does two jobs.=佢哋仲買咗啲一物兩用嘅傢俬。
The bed has drawers under it. The table folds down to become a shelf.=張床下面有櫃桶。張枱摺埋就變層架。
"Even our stairs are boxes!" Joyce laughs.=「連我哋啲樓梯都係箱！」Joyce 笑住話。`, `
Is there anything they miss?=佢哋有冇乜嘢懷念？
"A big sofa," says her husband.=「一張大梳化，」老公話。
Joyce thinks for a moment. "But in a small flat, nobody can hide after a fight."=Joyce 諗咗一陣：「但係屋細，嗌完交冇人匿得埋。」
"So we always say sorry quickly."=「所以我哋好快就會講對唔住。」`],
    q: [['佢哋定咗咩規則？', '有新嘢入，就要有舊嘢出', '唔准買嘢', '每星期執屋'], ['佢哋點樣用幅牆？', '掛單車、書同鑊', '貼相', '油紅色'], ['細屋有乜好處？', '嗌完交好快和好', '唔使打掃', '梳化大啲']] },

  { id: 'd4', lv: 3, en: 'The Letter That Came Late', zh: '遲到嘅信', c: 'forest', em: 'post', p: [`
Last spring, workers were fixing the old post office on Bridge Street.=上年春天，工人喺 Bridge Street 維修間舊郵局。
Behind a wall, they found a letter.=喺一幅牆後面，佢哋搵到一封信。
The stamp on it was from 1974.=上面嘅郵票係 1974 年嘅。`, `
The letter was for a Miss Lily Cheung.=封信係寄俾一位張莉莉小姐。
Nobody at the post office knew her.=郵局冇人識佢。
But a young worker called Jack did not want to throw it away.=但係有個後生職員叫 Jack，唔捨得掉咗佢。
"Somebody waited for an answer," he said.=「有人等緊回覆㗎，」佢話。`, `
Jack looked for Lily for three months.=Jack 搵咗莉莉三個月。
He called every Cheung in the phone book.=佢打俾電話簿入面每一個姓張嘅人。
At last, he found her. She was 71, and she lived only two streets away.=終於俾佢搵到。佢 71 歲，就住喺兩條街之外。`, `
Lily opened the letter with shaking hands.=莉莉用震緊嘅手打開封信。
It was from a boy called Peter.=係一個叫 Peter 嘅男仔寫嘅。
"I am leaving on Sunday," it said. "If you want me to stay, meet me at the ferry."=信入面寫：「我星期日走。如果你想我留低，就嚟碼頭見我。」`, `
For a long time, Lily did not say anything.=好耐，莉莉都冇出聲。
Then she started to laugh, and called into the kitchen.=跟住佢笑咗出嚟，對住廚房叫。
"Peter! Your letter is here. It is only fifty years late!"=「Peter！你封信到喇。遲咗五十年咋！」
"I told you I wrote one!" an old man answered.=「我都話我有寫啦！」一個伯伯應佢。
He had missed the ferry that Sunday, because he went back to ask her himself.=嗰個星期日佢冇搭到船，因為佢返轉頭，親口問佢。`],
    q: [['封信喺邊度搵到？', '郵局幅牆後面', '莉莉屋企', '碼頭'], ['點解 Peter 冇走？', '佢返轉頭親口問莉莉', '間船公司停咗', '佢收到回信'], ['廚房嗰個伯伯係邊個？', 'Peter，佢哋一直喺埋一齊', 'Jack', '莉莉個仔']] }
];
