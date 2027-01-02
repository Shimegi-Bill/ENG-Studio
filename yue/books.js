/* ENG Studio 書架：164 本讀物。《石頭湯》係民間故事，《兩份禮物》（歐·亨利 1905）同《項鏈》（莫泊桑 1884）係公有領域故事，都係用自己文字重寫，第一頁有講出處；其餘原創。多睇、睇得順，先至識得多。
   一本：{ id, lv 程度 1–3, en 書名, zh 中文名, c 布面顏色, em 燙金圖, ch 第幾回（連載先有）, sr 邊套連載（第二套開始要寫）, p: [每頁一段字，一行一句 英文=中文], q: [[問題, 啱, 錯, 錯]×3] }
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
    q: [['封信喺邊度搵到？', '郵局幅牆後面', '莉莉屋企', '碼頭'], ['點解 Peter 冇走？', '佢返轉頭親口問莉莉', '間船公司停咗', '佢收到回信'], ['廚房嗰個伯伯係邊個？', 'Peter，佢哋一直喺埋一齊', 'Jack', '莉莉個仔']] },

  /* ───── 第三程加嘅書：淺 ───── */
  { id: 'b5', lv: 1, en: 'My Umbrella', zh: '我把遮', c: 'navy', em: 'umbrella', p: [`
I have one blue umbrella.=我有把藍色遮。
It is old, but it is strong.=佢好舊，但係好實淨。
It was my father's umbrella.=佢以前係我爸爸把遮。`, `
On Tuesday, I left it on the bus.=星期二，我漏咗佢喺巴士。
I ran after the bus, but the bus was faster.=我追住架巴士，但係巴士快過我。
I walked home in the rain.=我冒住雨行返屋企。`, `
On Wednesday, I bought a new one.=星期三，我買咗把新嘅。
It was black and very cheap.=佢係黑色，好平。
On Thursday, the wind broke it.=星期四，陣風吹爛咗佢。`, `
On Friday, I got on the same bus.=星期五，我上咗同一架巴士。
A boy was sitting in my seat.=有個男仔坐咗我個位。
He was holding a blue umbrella.=佢揸住把藍色遮。
"Is this yours?" he asked. "I waited for you for three days."=「係咪你㗎？」佢問：「我等咗你三日。」`, `
I said thank you, and gave him a cake.=我講咗多謝，送咗件蛋糕俾佢。
Then it started to rain.=跟住開始落雨。
He had no umbrella.=佢冇遮。
So we walked to his school together, under my father's umbrella.=於是我哋一齊行去佢學校，擔住我爸爸把遮。`],
    q: [['把藍色遮原本係邊個嘅？', '爸爸', '個男仔', '巴士司機'], ['新遮出咗咩事？', '俾風吹爛', '漏咗喺巴士', '俾人偷咗'], ['個男仔做咗乜？', '等咗三日還遮', '買咗把新遮', '追巴士']] },

  { id: 'b6', lv: 1, en: 'Ten Minutes of Quiet', zh: '十分鐘安靜', c: 'forest', em: 'bench', p: [`
Turn off your phone.=熄咗你部電話。
Sit down near a window.=坐喺窗邊。
Put your hands on your knees.=將對手放喺膝頭。
You don't need anything else.=其他乜都唔使。`, `
Now listen.=而家聽吓。
What can you hear?=你聽到乜？
A bus. A bird. Someone cooking next door.=一架巴士。一隻雀。隔籬有人煮飯。
Don't think about the sounds. Just let them come and go.=唔好諗住啲聲，由得佢哋嚟，由得佢哋走。`, `
Feel the air go in and out.=感受啲空氣入同出。
In: one, two, three, four.=吸氣：一、二、三、四。
Out: one, two, three, four, five, six.=呼氣：一、二、三、四、五、六。
Do this ten times.=做十次。`, `
You will start to think about work, or dinner, or money.=你會開始諗起工作、晚飯、錢。
That is normal. Everybody does.=好正常，個個都係咁。
Say "not now", and go back to your ten.=講句「遲啲先」，再返去數你嗰十次。`, `
Open your eyes.=打開眼。
The work is still there, and the dinner is still not cooked.=啲工作仲喺度，晚飯仲未煮。
But you are a little lighter than before.=不過，你比之前輕咗少少。
Same time tomorrow?=聽日同一時間？`],
    q: [['開始之前要做乜？', '熄電話', '煮飯', '買張櫈'], ['諗起工作點算？', '正常，返去數氣', '即刻去做', '由頭嚟過'], ['做完之後會點？', '心情輕咗少少', '啲工作做完晒', '好眼瞓']] },

  { id: 'b7', lv: 1, en: 'The Night Market', zh: '夜市', c: 'plum', em: 'lantern', p: [`
At six o'clock, the street is empty.=六點，條街冇人。
At seven, the lights come on.=七點，啲燈著晒。
At eight, you cannot see the ground!=八點，你見唔到地下！`, `
You can buy anything here.=喺度乜都買到。
Shoes, watches, fish, old phones, even a chair.=鞋、錶、魚、舊電話，連櫈都有。
Nothing has a price on it.=冇一樣嘢有價錢牌。
You have to ask.=你要問。`, `
"How much is this lamp?" I asked.=「呢盞燈幾錢？」我問。
"For you, three hundred," said the woman.=「你買，三百，」個女人話。
"That is too much. One hundred."=「太貴喇。一百。」
"One hundred? My children need to eat!"=「一百？我啲仔女要食飯㗎！」`, `
I started to walk away.=我開始行開。
I counted: one, two, three.=我數：一、二、三。
"Wait!" she called. "One hundred and fifty!"=「等等！」佢叫：「一百五！」
I smiled and turned around.=我笑住擰返轉頭。`, `
At home, I put the lamp on my desk.=返到屋企，我將盞燈放喺書枱。
It is beautiful, but it does not work.=佢好靚，但係唔著。
Tomorrow night I will go back.=聽晚我會返去。
I will buy a light bulb, and count to three again.=我會買個燈膽，再數多次一二三。`],
    q: [['點解要問價錢？', '冇價錢牌', '啲字太細', '佢睇唔明'], ['最後用幾錢買盞燈？', '$150', '$300', '$100'], ['佢點解行開數三聲？', '等人減價', '佢冇錢', '佢見到朋友']] },

  { id: 'b8', lv: 1, en: 'Grandma\'s Phone', zh: '婆婆部電話', c: 'wine', em: 'phone', p: [`
We gave Grandma a new phone.=我哋送咗部新電話俾婆婆。
She is eighty-one.=佢八十一歲。
She put it in a drawer.=佢將佢放咗入櫃桶。
"It is too beautiful to use," she said.=「靚到唔捨得用，」佢話。`, `
Every weekend, I taught her one thing.=每個週末，我教佢一樣嘢。
First, how to turn it on.=首先，點樣開機。
Then, how to call me.=跟住，點樣打俾我。
Then, how to take a photo.=再跟住，點樣影相。`, `
She was slow, and I was not always kind.=佢好慢，而我又唔係次次都好聲好氣。
"I already told you!" I said one day.=「我咪講過囉！」有日我話。
She closed the phone and made me some soup.=佢閂咗部電話，煲咗碗湯俾我。`, `
That night, she sent me her first photo.=嗰晚，佢傳咗第一張相俾我。
It was an old picture of me.=係我一張舊相。
I was two years old, and she was teaching me to hold a spoon.=我兩歲，佢教緊我揸匙羹。
Under it, she wrote: "You were slow too."=佢喺下面寫：「你當年都好慢。」`, `
Now she sends me ten photos every day.=而家佢日日傳十張相俾我。
Her lunch, her shoes, the neighbour's cat.=佢嘅午餐、佢對鞋、鄰居隻貓。
Half of them show only her thumb.=有一半淨係影到佢隻手指公。
I keep every one.=我全部都留住。`],
    q: [['婆婆點解將電話放入櫃桶？', '太靚，唔捨得用', '壞咗', '唔識開'], ['「你當年都好慢」係講乜？', '佢以前教我用匙羹', '我遲咗返屋企', '我跑步好慢'], ['啲相點？', '一半淨係影到手指', '全部好靚', '全部係貓']] },

  /* ───── 第三程加嘅書：中（連載《失物房》四回） ───── */
  { id: 'm1', lv: 2, sr: 'lost', ch: 1, en: 'Room Nine', zh: '失物房 一：九號房', c: 'ochre', em: 'case', p: [`
Under the main station, there is a small room with no windows.=總站地底有間冇窗嘅細房。
The sign on the door says "Lost Things, Room 9".=門牌寫住「失物，九號房」。
Mei started to work there last winter.=阿美舊年冬天開始喺度返工。`, `
People lose everything on trains.=人喺火車上面乜都會漏低。
Every day, Mei writes a list: twelve umbrellas, five phones, one left shoe.=阿美日日寫張清單：十二把遮、五部電話、一隻左腳鞋。
Once, someone lost a wedding cake.=有一次，有人漏咗個結婚蛋糕。`, `
The rule is simple.=規則好簡單。
Room 9 keeps each thing for ninety days.=九號房每樣嘢都會留九十日。
If nobody comes, it is sold or given away.=如果冇人嚟，就會賣咗或者送咗。`, `
One evening, a cleaner brought down a small red suitcase.=有一晚，有個清潔工人攞咗個細細嘅紅色行李箱落嚟。
There was no name on it.=上面冇寫名。
"It was on the last train from the coast," he said.=「喺海邊開出嘅尾班車搵到，」佢話。`, `
Mei opened it to look for an address.=阿美打開佢，想搵個地址。
There were no clothes inside.=入面冇衫。
There were only postcards, hundreds of them.=淨係有明信片，成幾百張。
Every card had a stamp, but not one had been posted.=每張都貼咗郵票，但係冇一張寄出過。`],
    q: [['九號房會留啲嘢幾耐？', '九十日', '九日', '一年'], ['個紅色行李箱喺邊度搵到？', '海邊開出嘅尾班車', '總站門口', '一間酒店'], ['啲明信片有乜古怪？', '貼咗郵票但冇寄出', '全部係空白', '全部寄俾阿美']] },

  { id: 'm2', lv: 2, sr: 'lost', ch: 2, en: 'Dear Little Bird', zh: '失物房 二：親愛嘅小鳥', c: 'ochre', em: 'postcard', p: [`
The postcards were all written by the same hand.=啲明信片全部係同一個人寫嘅。
They all started the same way: "Dear Little Bird".=開頭全部一樣：「親愛嘅小鳥」。
There was no family name and no address.=冇姓，又冇地址。`, `
Mei was not supposed to read them.=阿美本來唔應該睇。
But how could she find the owner if she did not?=但係唔睇，又點搵到物主？
She made some tea, and picked up the first card.=佢沖咗杯茶，拎起第一張。`, `
"Dear Little Bird, today I saw snow for the first time. I wish I could send you some. May 1986."=「親愛嘅小鳥，今日我第一次見到雪。真係想寄少少俾你。1986 年 5 月。」
"Snow in May?" Mei thought. "Where was that?"=「五月落雪？」阿美諗：「即係邊度？」`, `
She read until midnight.=佢睇到半夜。
The writer had worked on ships and had been everywhere.=寫嘅人喺船上做嘢，去過好多地方。
There was a card from every city, and one for every month of twenty years.=每個城市都有一張，二十年來每個月都有一張。`, `
The last card was different.=最後嗰張唔同。
"Dear Little Bird, I am too old for the sea now. I am coming home. If you still want to see me, I will be under the station clock."=「親愛嘅小鳥，我而家太老，行唔到船喇。我返緊嚟。如果你仲想見我，我會喺車站個大鐘下面。」
There was a date. It was only two weeks ago.=上面有個日期，得兩個星期之前。`],
    q: [['寫明信片嗰個人做乜工作？', '喺船上做', '喺郵局做', '做老師'], ['點解阿美要睇啲明信片？', '想搵返物主', '佢好得閒', '老細叫佢睇'], ['最後一張講乜？', '佢返嚟，約喺大鐘下面等', '佢唔會返嚟', '佢買咗張船票']] },

  { id: 'm3', lv: 2, sr: 'lost', ch: 3, en: 'Under the Clock', zh: '失物房 三：大鐘下面', c: 'ochre', em: 'clock', p: [`
Mei asked everyone who worked at the station.=阿美問晒喺車站返工嘅人。
"An old sailor? Under the clock?"=「一個老水手？喺大鐘下面？」
The man in the coffee shop nodded.=咖啡舖個男人點點頭。`, `
"He came every day for a week," he said.=「佢嚟咗成個星期，日日都嚟，」佢話。
"He always bought two cups, and drank only one."=「佢次次買兩杯，淨係飲一杯。」
"Then one evening he fell down, and they took him to hospital."=「跟住有一晚佢跌低咗，俾人送咗去醫院。」`, `
Now Mei understood.=阿美而家明喇。
He had not lost the suitcase on the train.=佢唔係喺火車唔見個行李箱。
He was going back to the coast, because nobody had come.=係因為冇人嚟，佢正準備返海邊。
But what about Little Bird?=但係小鳥呢？`, `
She looked at the first card again, very carefully.=佢再好小心咁睇第一張明信片。
In the corner was a small drawing: a bird on a clock.=個角有幅細細嘅畫：一隻雀企喺個鐘上面。
Under it were three words: "Bird's Clock Shop".=下面有幾個字：「小鳥鐘錶舖」。`, `
Mei knew that shop.=阿美知道呢間舖。
It was two streets away, and it was closing down.=就喺兩條街之外，佢就嚟執笠。
She put on her coat and ran.=佢著返件褸，跑咗出去。`],
    q: [['水手點解買兩杯咖啡？', '一杯留俾小鳥', '佢好口渴', '一杯俾阿美'], ['水手而家喺邊？', '醫院', '船上', '咖啡舖'], ['邊樣嘢令阿美搵到小鳥？', '明信片角落嗰幅畫', '咖啡舖個男人', '火車票']] },

  { id: 'm4', lv: 2, sr: 'lost', ch: 4, en: 'Ninety Days', zh: '失物房 四：九十日', c: 'ochre', em: 'bird', p: [`
The shop was full of boxes.=舖頭入面全部都係箱。
A woman with grey hair was taking a clock off the wall.=有個灰白頭髮嘅女人除緊牆上面個鐘。
"I'm sorry, we are closed," she said.=「對唔住，我哋閂咗門，」佢話。`, `
Mei put one postcard on the table.=阿美將一張明信片放喺枱面。
The woman read it, and sat down slowly.=個女人睇完，慢慢坐低。
"My brother," she said. "He left after a fight with our father."=「係我阿哥，」佢話：「佢同爸爸嗌完交就走咗。」
"Only he called me Little Bird."=「得佢一個叫我小鳥。」`, `
"He never wrote," she said. "I thought he had forgotten me."=「佢從來冇寫過信，」佢話：「我以為佢唔記得咗我。」
"He wrote every month," said Mei. "He was just too ashamed to post them."=「佢個個月都有寫，」阿美話：「佢只係覺得冇面，唔敢寄。」`, `
That evening, they went to the hospital together.=嗰晚，佢哋一齊去醫院。
The old man was looking out of the window.=個伯伯望住窗外面。
The woman did not say hello.=個女人冇講你好。
She said, "It never snows here in May, you know."=佢話：「呢度五月係唔會落雪㗎。」`, `
On the ninetieth day, Mei took the red suitcase off her list.=第九十日，阿美喺張清單刪走咗個紅色行李箱。
Next to it, she wrote one word: "Found".=喺隔籬，佢寫咗一個字：「搵返」。
The clock shop is still open.=間鐘錶舖仲開緊。
There are two cups on the table now, and both are empty by noon.=而家枱面有兩隻杯，去到中午，兩杯都飲晒。`],
    q: [['小鳥係水手嘅乜人？', '阿妹', '太太', '個女'], ['點解佢冇寄啲明信片？', '覺得冇面', '冇錢買郵票', '唔知地址'], ['「兩杯都飲晒」即係點？', '兩兄妹而家喺埋一齊', '間舖好多客', '阿美日日去飲茶']] },

  /* ───── 第三程加嘅書：深 ───── */
  { id: 'd5', lv: 3, en: 'The Colour of Prices', zh: '價錢有顏色', c: 'red', em: 'tag', p: [`
Walk into any supermarket and look for the colour red.=行入任何一間超級市場，搵吓紅色。
You will find it on the price signs.=你會喺價錢牌度搵到。
Most of us see red and think "cheap".=我哋大多數人見到紅色就諗起「平」。
But is it really cheaper? Look again.=但係真係平咗咩？睇多次。`, `
Shops know many small tricks.=舖頭識好多小把戲。
$99 feels much less than $100, although it is only one dollar less.=$99 感覺平過 $100 好多，雖然其實只係差一蚊。
Your brain reads the first number, and does not wait for the rest.=你個腦讀咗第一個數字，就唔等埋後面。`, `
Here is another one.=再講多樣。
A cafe sells a small coffee for $30 and a large one for $45.=有間 cafe，細杯咖啡 $30，大杯 $45。
Not many people buy the large one.=冇乜人買大杯。
So the cafe adds a medium coffee for $42.=於是 cafe 加咗個中杯，$42。
Now the large one looks like a good idea!=而家大杯就睇落好抵！`, `
Nobody is supposed to buy the medium cup.=本來就冇預你買中杯。
It is only there to change how you see the other two.=佢放喺度，淨係為咗改變你點睇其他兩杯。
And it works, even on people who know about it.=而且真係有用，連知道呢招嘅人都中招。`, `
What can you do?=你可以點做？
Before you go shopping, write a list and a number.=去買嘢之前，寫張清單同一個數目。
In the shop, ask yourself one question: "Would I buy this if the sign were white?"=喺舖頭，問自己一條問題：「如果個牌係白色，我會唔會買？」
If the answer is no, keep walking.=如果答案係唔會，就繼續行。`],
    q: [['點解 $99 感覺平好多？', '個腦淨係讀第一個數字', '真係平好多', '因為紅色字'], ['間 cafe 點解加個中杯？', '令大杯睇落抵', '好多人想要', '細杯賣晒'], ['作者教你問自己乜？', '個牌係白色仲會唔會買', '屋企有冇位', '下星期會唔會再平']] },

  { id: 'd6', lv: 3, en: 'A City Under the City', zh: '城市下面嘅城市', c: 'blue', em: 'metro', p: [`
Every morning, millions of people go down a staircase and disappear.=每朝，幾百萬人行落樓梯，然後消失。
Ten minutes later, they come up in another part of the city.=十分鐘之後，佢哋喺城市另一處行返上嚟。
Few of them think about the world between those two doors.=好少人會諗起，嗰兩道門之間仲有個世界。`, `
The first underground railway opened in London in 1863.=第一條地下鐵路 1863 年喺倫敦開通。
The trains were pulled by steam engines.=啲列車用蒸汽火車頭拉。
Imagine a tunnel full of smoke!=諗吓成條隧道都係煙！
People complained, but they came back the next day.=啲人有投訴，但係第二日又再嚟搭。`, `
Building under a busy city is difficult.=喺一個繁忙嘅城市下面起嘢好難。
There are pipes, cables and the feet of tall buildings.=有水管、電線，仲有高樓嘅地基。
Workers must dig without shaking the shops above their heads.=工人掘地嗰陣，唔可以震到頭頂啲舖頭。`, `
At night, when the last train has gone, a second city wakes up.=夜晚尾班車走咗，第二個城市就醒。
Workers walk along the tracks with lamps.=工人攞住燈，沿住路軌行。
They have only about three hours to check, clean and repair.=佢哋得大約三個鐘檢查、清潔同維修。
Then the first train comes, and everything must be perfect.=跟住頭班車就到，一切都要妥妥當當。`, `
So the next time you are waiting, look into the dark tunnel.=所以下次你等車嗰陣，望吓條黑漆漆嘅隧道。
While you were asleep, somebody was there with a lamp.=你瞓緊覺嗰陣，有人攞住盞燈喺嗰度。
Your train is on time because they were.=你班車準時，係因為佢哋準時。`],
    q: [['1863 年嗰條地下鐵有乜問題？', '成條隧道都係煙', '冇人肯搭', '行得太快'], ['夜晚工人有幾多時間？', '大約三個鐘', '成晚', '一個鐘'], ['最後一句想講乜？', '有人夜晚開工，你先有車搭', '啲車成日遲到', '你應該早啲瞓']] },

  { id: 'd7', lv: 3, en: 'How to Say No', zh: '點樣講「唔得」', c: 'teal', em: 'hand', p: [`
Some words are short but very heavy. "No" is one of them.=有啲字好短，但係好重。「No」就係其中一個。
We say yes to extra work, to dinners we do not want, to people who never say thank you.=我哋應承額外嘅工作、唔想去嘅飯局、從來唔講多謝嘅人。
Then we go home tired and angry with ourselves.=跟住返到屋企，又攰又嬲自己。`, `
Why is it so hard?=點解咁難？
Because we think "no" means "I don't like you".=因為我哋以為「唔得」即係「我唔鍾意你」。
In fact, it only means "I can't do this now".=其實佢只係話「我而家做唔到」。`, `
There is a polite way, and it has three parts.=有個客氣嘅方法，分三部分。
First, show that you understand.=第一，表示你明白。
"I know this project is important to you."=「我知呢個計劃對你好重要。」
Second, say no clearly.=第二，清楚講唔得。
"I'm afraid I can't work this weekend."=「不好意思，我今個週末返唔到工。」
Third, if you can, offer something small.=第三，如果可以，提出少少幫忙。
"I could look at it on Monday morning."=「我星期一朝早可以睇吓。」`, `
Do not say sorry five times.=唔好講五次對唔住。
Do not make up a long story about your sick cat.=唔好作個長篇故事，話你隻貓病咗。
A good reason is one sentence, and "I need to rest" is a good reason.=好嘅理由一句就夠，「我要休息」就係好理由。`, `
The first time will feel terrible.=第一次會覺得好難受。
The second time, a little better.=第二次好少少。
One day you will notice something strange.=有一日你會發覺一件怪事。
People still like you. And when you say yes, they know that you mean it.=啲人仍然鍾意你。而當你講「得」，佢哋就知你係真心。`],
    q: [['作者話「唔得」真正意思係乜？', '我而家做唔到', '我唔鍾意你', '你太煩'], ['客氣講「唔得」第一步係乜？', '表示你明白', '講五次對唔住', '作個故事'], ['學識講「唔得」之後會點？', '你講「得」人哋更加信', '冇人再搵你', '你會冇咗份工']] },

  { id: 'd8', lv: 3, en: 'The Last Repair', zh: '最後一件維修', c: 'green', em: 'watch', p: [`
Old Mr Tam had repaired watches for fifty-two years.=老譚師傅整錶整咗五十二年。
His shop was two metres wide.=佢間舖得兩米闊。
On the last Saturday of the year, he would lock the door for good.=今年最後一個星期六，佢就會永遠鎖上道門。
There was one watch left on his table.=佢枱面仲剩返一隻錶。`, `
A young man had brought it in that morning.=今朝有個後生仔攞嚟嘅。
"It was my grandfather's," he said. "Five shops told me it is dead."=「係我爺爺嘅，」佢話：「有五間舖話我知佢冇得救。」
"Watches do not die," said Mr Tam. "They stop. That is different."=「錶唔會死，」譚師傅話：「佢哋只係停咗。呢樣唔同㗎。」`, `
He opened the back, and stood very still.=佢打開錶背，成個人定住咗。
Inside, in letters too small to see without a glass, was a name and a date.=入面有個名同日期，啲字細到冇放大鏡睇唔到。
Every repairer leaves a mark like that.=每個師傅都會咁樣留個記號。
It said: Tam, 1974.=上面寫住：譚，1974。`, `
It was the first watch he had ever repaired by himself.=係佢第一隻自己一個人整好嘅錶。
He remembered the customer, a bus driver who was going to be married the next day.=佢記得個客，係個第二日就結婚嘅巴士司機。
"Will it last?" the man had asked.=「佢襟唔襟用？」嗰個人當時問。
"Longer than both of us," young Tam had said.=「耐過我同你，」後生嗰陣嘅阿譚話。`, `
It took him six hours. The missing part was no longer made, so he made it.=佢整咗六個鐘。少咗嗰件零件已經冇人生產，佢就自己造一件。
At five o'clock, the watch began to tick.=五點鐘，隻錶開始滴答滴答行。
He wrote his name again, under the first one, and closed the back.=佢喺第一個名下面再寫多次自己個名，然後閂返錶背。`, `
"How much do I owe you?" asked the young man.=「我要俾幾多錢你？」後生仔問。
"Your grandfather already paid," said Mr Tam. "It is still under warranty."=「你爺爺已經俾咗，」譚師傅話：「仲喺保養期。」
Then he turned off the lamp, and for the first time in fifty-two years, he did not look at the clock.=跟住佢熄咗盞燈，五十二年嚟第一次，冇望個鐘。`],
    q: [['譚師傅點解打開錶背就定住咗？', '見到自己 1974 年嘅記號', '隻錶太貴', '入面空晒'], ['佢點樣處理少咗嘅零件？', '自己造一件', '叫人寄嚟', '用第二隻錶嘅'], ['「仲喺保養期」係乜意思？', '佢唔想收錢，亦守返承諾', '張保養單未過期', '後生仔要補錢']] },

  /* ───── 第四程加嘅書：淺 ───── */
  { id: 'b9', lv: 1, en: 'The Goal', zh: '入球', c: 'green', em: 'ball', p: [`
Leo is ten years old.=里奧十歲。
He plays football every Saturday.=佢逢星期六踢波。
He is the smallest boy in the team.=佢係全隊最細粒嗰個。`, `
Most of the time, he sits on the bench.=大部分時間佢都坐喺後備凳。
He watches the ball. He watches the coach.=佢望住個波，又望住教練。
"Maybe next week," the coach always says.=「可能下星期啦，」教練次次都咁講。`, `
One rainy Saturday, two players were ill.=有個落雨嘅星期六，兩個球員病咗。
"Leo," said the coach, "put on your boots."=「里奧，」教練話：「著波鞋。」
His hands were shaking.=佢對手震緊。`, `
In the last minute, the ball came to him.=最後一分鐘，個波去到佢腳邊。
He kicked it as hard as he could.=佢用盡全力一踢。
It hit a tall boy, then the post, then his own coach's hat.=個波撞到個高佬，再撞門柱，再撞到自己教練頂帽。
Then it rolled into the net.=跟住就轆咗入網。`, `
Nobody spoke for a second.=有一秒，冇人出聲。
Then the whole team ran to him.=然後成隊人衝晒埋去。
"Did you plan that?" asked the coach.=「你係咪計算好㗎？」教練問。
"Of course," said Leo.=「梗係啦，」里奧話。`],
    q: [['里奧平時做乜多？', '坐後備', '守龍門', '幫手執波'], ['佢點解有得落場？', '有兩個隊友病咗', '佢高咗', '教練生日'], ['個波點樣入網？', '撞咗幾次好彩轆入去', '直射入網', '教練踢入去']] },

  { id: 'b10', lv: 1, en: 'Moon Soup', zh: '月亮湯', c: 'navy', em: 'moon', p: [`
"Grandpa, what is for dinner?" asked Mimi.=「爺爺，今晚食乜？」咪咪問。
Grandpa opened the fridge.=爺爺打開雪櫃。
There was one egg and half an onion.=入面得一隻蛋同半個洋蔥。`, `
"Tonight," he said, "we will make moon soup."=「今晚，」佢話：「我哋整月亮湯。」
"What is moon soup?"=「乜嘢係月亮湯？」
"Turn off the light," said Grandpa.=「熄燈先，」爺爺話。`, `
He put the hot soup by the window.=佢將碗熱湯放喺窗邊。
The moon was big and round that night.=嗰晚個月亮又大又圓。
Mimi looked into the bowl.=咪咪望入個碗。
There was a moon in her soup!=佢碗湯入面有個月亮！`, `
"Eat slowly," said Grandpa. "Do not break it."=「慢慢食，」爺爺話：「唔好整爛佢。」
She ate very, very slowly.=佢食得好慢好慢。
When the bowl was empty, the moon was gone.=碗湯飲晒，月亮就唔見咗。
"I ate the moon!" she said.=「我食咗個月亮呀！」佢話。`, `
Mimi is thirty now, and she has a good job.=咪咪而家三十歲，有份好工。
She can buy any dinner she likes.=想食乜晚飯都買得起。
But on some nights, she turns off the light.=但係有啲夜晚，佢會熄咗盞燈。
She cooks one egg and half an onion.=煮一隻蛋同半個洋蔥。`],
    q: [['爺爺點解整「月亮湯」？', '屋企冇乜嘢食', '咪咪唔舒服', '嗰日係中秋'], ['點解湯入面有月亮？', '月光照咗入碗', '隻蛋係圓嘅', '爺爺畫上去'], ['咪咪大個咗點解仲會整？', '掛住爺爺同嗰晚', '冇錢食飯', '想減肥']] },

  { id: 'b11', lv: 1, en: 'My First Exam at Sixty', zh: '六十歲，第一次考試', c: 'ochre', em: 'cap', p: [`
I left school when I was twelve.=我十二歲就冇讀書。
I had four little brothers, and we needed money.=我有四個細佬，屋企要錢。
For forty-eight years, I worked in kitchens.=我喺廚房做咗四十八年。`, `
Last year I stopped working.=舊年我退休喇。
"What will you do now?" asked my daughter.=「你而家打算做乜？」個女問。
"I will learn English," I said.=「我要學英文，」我話。
She thought it was a joke.=佢以為我講笑。`, `
Every Tuesday, I took the bus to evening class.=逢星期二，我搭巴士去夜校。
The other students called me Uncle Fai.=其他同學叫我輝叔。
I wrote new words on my hand, on the fridge and on the bathroom wall.=我將生字寫喺手、雪櫃同廁所幅牆。`, `
In June, I had my first exam.=六月，我第一次考試。
I put two pens in my bag. Then I put in two more.=我放咗兩支筆入袋，然後再放多兩支。
The room was very quiet.=間房好靜。
I could hear my own heart.=我聽到自己心跳。`, `
The letter came three weeks later.=三個星期後，封信嚟咗。
I read it in English, all by myself.=我自己一個，用英文睇晒佢。
"We are happy to tell you," it said.=上面寫：「我哋好高興通知你。」
I did not need to read the rest.=後面嗰啲，我唔使再睇。`],
    q: [['輝叔點解十二歲就冇讀書？', '要賺錢養家', '成績差', '學校閂咗'], ['佢以前做乜嘢工？', '廚房', '司機', '老師'], ['點解佢唔使睇埋封信？', '睇到開頭已經知合格', '佢睇唔明', '個女話咗佢知']] },

  { id: 'b12', lv: 1, en: 'The Talking Plant', zh: '識講嘢嘅植物', c: 'forest', em: 'plant', p: [`
Mr Ho lives alone on the ninth floor.=何生一個人住喺九樓。
He does not like people very much.=佢唔係咁鍾意人。
One day, he found a small plant outside his door.=有一日，佢喺門口見到棵細細嘅植物。`, `
There was a card on it.=上面有張卡。
"Hello. My name is Bob," it said.=寫住：「你好，我叫阿 Bob。」
"Please give me water on Mondays."=「請逢星期一俾水我飲。」
"Don't be silly," said Mr Ho. But he gave it water.=「傻嘅，」何生話。但佢都淋咗水。`, `
The next Monday, there was a new card.=下個星期一，又有張新卡。
"Thank you. I would like some sun, please."=「多謝你。我想曬吓太陽，唔該。」
Mr Ho moved Bob to the window.=何生將阿 Bob 搬去窗邊。
He looked outside for the first time in weeks.=幾個星期嚟，佢第一次望出窗外。`, `
Every Monday, Bob wrote again.=逢星期一，阿 Bob 都有寫嘢。
"I like music." "Open the window." "Say good morning to someone."=「我鍾意音樂。」「開窗啦。」「同人講聲早晨啦。」
Mr Ho did all of it, only for Bob.=何生全部照做，淨係為咗阿 Bob。`, `
One Monday, he opened the door early.=有個星期一，佢好早就開門。
A little girl stood there with a card and a pen.=門口企住個細路女，手入面有張卡同一支筆。
Her face turned red.=佢塊面紅晒。
"Good morning," said Mr Ho. "Bob would like to meet you."=「早晨，」何生話：「阿 Bob 想識你。」`],
    q: [['啲卡係邊個寫？', '個細路女', '棵植物', '管理員'], ['阿 Bob 要求啲乜？', '水、太陽、音樂', '錢', '新花盆'], ['何生變咗啲乜？', '開始同人接觸', '搬咗屋', '更加唔鍾意人']] },

  /* ───── 第三套連載：山頂郵局 ───── */
  { id: 'p1', lv: 2, sr: 'hill', ch: 1, en: 'One Letter a Day', zh: '山頂郵局 一：一日一封信', c: 'teal', em: 'letter', p: [`
The post office on Windy Hill has one room, one desk and one worker.=大風山上面間郵局得一間房、一張枱、一個員工。
Her name is Nora, and she is twenty-six.=佢叫樂華，二十六歲。
On her first day, one letter arrived. On the second day, there was one letter again.=第一日嚟咗一封信。第二日，又係得一封。`, `
"Is it always this quiet?" she asked the driver.=「係咪一直都咁靜㗎？」佢問司機。
"People here have phones now," he said.=「呢度啲人而家有電話喇，」佢話。
"I give this place six months."=「我睇呢度仲有半年命。」`, `
But the one letter was always for the same person: Mr Silva, at the last house on the hill.=但係嗰封信次次都寄俾同一個人：山上最後一間屋嘅施先生。
The writing was always the same, too.=連啲字跡都次次一樣。
There was never a name on the back.=信封後面從來冇寫名。`, `
On Friday, it rained, and Nora walked up to the house herself.=星期五落雨，樂華自己行上去嗰間屋。
An old man opened the door before she could knock.=佢未敲門，就有個老人家開門。
"You are late," he said, and he held out his hand.=「你遲咗，」佢話，然後伸出手。`, `
She gave him the letter. He did not open it.=佢俾封信佢。佢冇拆。
He put it in a box, on top of hundreds of others.=佢將封信放入一個盒，疊喺幾百封信上面。
Not one of them was open.=冇一封係拆過嘅。`],
    q: [['司機覺得間郵局會點？', '半年內執', '越做越大', '搬落山'], ['施先生啲信有乜奇怪？', '收咗幾百封都冇拆', '全部係空', '冇寫地址'], ['樂華點解自己行上去？', '嗰日落雨，佢想送信', '司機病咗', '佢想食飯']] },

  { id: 'p2', lv: 2, sr: 'hill', ch: 2, en: 'The Red Box', zh: '山頂郵局 二：紅色信箱', c: 'teal', em: 'pbox', p: [`
"Why don't you open them?" Nora asked.=「點解你唔拆？」樂華問。
"Because I know who sends them," said Mr Silva.=「因為我知係邊個寄，」施先生話。
"Who?"=「邊個？」
"I do."=「我自己。」`, `
Every evening, he walked down to the red box by the bridge.=每晚佢都會行落橋邊嗰個紅色信箱。
He posted one letter with nothing inside it.=寄一封入面乜都冇嘅信。
Every morning, it came back up the hill.=每朝封信又返上山。`, `
"This post office needs one letter a day to stay open," he said.=「呢間郵局一日要有一封信，先可以開落去，」佢話。
"It is an old rule. I wrote it."=「係條舊規矩，我寫嘅。」
He showed her a photo of a young man in a post office hat.=佢俾佢睇張相，有個後生仔戴住郵局頂帽。`, `
"I worked at your desk for thirty-eight years," he said.=「我喺你張枱做咗三十八年，」佢話。
"I read bad news to people who could not read.=「我幫唔識字嘅人讀壞消息。
I wrote love letters for men who could not write."=幫唔識寫字嘅男人寫情信。」`, `
Nora walked home in the dark, and thought about it.=樂華摸黑行返屋企，諗住呢件事。
The next morning, there were two letters.=第二朝，有兩封信。
One of them was for her.=其中一封係俾佢嘅。
"Please don't tell the city," it said.=上面寫住：「請唔好話俾市政府知。」`],
    q: [['啲信係邊個寄？', '施先生自己', '佢個仔', '市政府'], ['佢點解日日寄？', '想間郵局唔使閂', '掛住太太', '練習寫字'], ['施先生以前做乜？', '喺嗰間郵局做', '做司機', '做老師']] },

  { id: 'p3', lv: 2, sr: 'hill', ch: 3, en: 'The Vote', zh: '山頂郵局 三：投票', c: 'teal', em: 'ballot', p: [`
In October, a letter came from the city council.=十月，市議會寄咗封信嚟。
"We know that your letters are empty," it said.=上面寫：「我哋知道你哋啲信係空嘅。」
"The village will vote on Sunday: keep the post office, or build a car park."=「條村星期日投票：保留郵局，定係起停車場。」`, `
Nora counted the houses. There were ninety-one.=樂華數過啲屋，一共九十一間。
Then she had an idea.=跟住佢諗到個方法。
She bought ninety-one cards, and she wrote to every house.=佢買咗九十一張卡，每間屋寫一張。`, `
She did not ask for votes.=佢冇叫人投佢票。
She only asked one question: "What was the best letter you ever got?"=佢淨係問一條問題：「你收過最好嘅信係邊封？」
For two days, nothing happened.=兩日都冇動靜。`, `
On Thursday, there were nine letters in the red box.=星期四，紅色信箱有九封信。
On Friday, there were forty.=星期五有四十封。
A farmer wrote about a letter from his son at sea.=有個農夫寫佢個仔喺海上寄返嚟嘅信。
A grandmother sent a love letter from 1961, and asked for it back.=有個婆婆寄咗封 1961 年嘅情信嚟，仲叫佢記得還返。`, `
On Sunday evening, the whole village stood in the rain.=星期日夜晚，成條村嘅人企喺雨入面。
A woman from the council read out the result.=議會嚟嘅女人讀出結果。
"For the car park: forty-four," she said.=「停車場：四十四票，」佢話。
Then the wind took the paper out of her hand.=跟住陣風將張紙喺佢手吹走咗。`],
    q: [['投票係為咗決定乜？', '留郵局定起停車場', '邊個做村長', '起唔起橋'], ['樂華寫信問乜？', '收過最好嘅信', '投唔投佢', '幾多歲'], ['村民有乜反應？', '寄咗好多信嚟', '全部唔理', '好嬲']] },

  { id: 'p4', lv: 2, sr: 'hill', ch: 4, en: 'Last Post', zh: '山頂郵局 四：最後一封', c: 'teal', em: 'hill', p: [`
A small boy caught the paper before it reached the river.=張紙未飛到落河，就俾個細路捉住咗。
"For the post office," he read slowly, "forty-seven."=「郵局，」佢慢慢讀：「四十七票。」
Somebody started to clap. Mr Silva sat down on the wet road.=有人開始拍手。施先生坐咗喺濕晒嘅路上面。`, `
Winter came, and the hill turned white.=冬天到，座山變白咗。
Now there were thirty or forty letters a day.=而家一日有三四十封信。
People wrote to their neighbours, only because it was nice.=啲人寫信俾鄰居，淨係因為咁樣好好。`, `
One morning in January, there was no letter for the last house.=一月有一朝，冇信寄去最後嗰間屋。
Nora put on her coat and ran up the hill.=樂華著咗件褸，跑上山。
The door was open, and the box was on the table.=道門開咗，個盒放喺枱面。`, `
Mr Silva was asleep in his chair, with a pen in his hand.=施先生喺張凳瞓著咗，手入面仲揸住支筆。
"You frightened me!" said Nora.=「你嚇死我呀！」樂華話。
He opened one eye. "I was writing a real letter," he said. "It takes longer."=佢擘開一隻眼：「我寫緊封真嘅信，」佢話：「真嘅要耐啲。」`, `
It was addressed to the city council.=封信係寄俾市議會。
"I am eighty-three, and I would like my old job back," it said. "Mornings only."=上面寫：「我八十三歲，想要返我份舊工。淨係朝早。」
There are two desks on Windy Hill now.=而家大風山有兩張枱。
The driver has stopped counting the months.=司機冇再數仲有幾多個月。`],
    q: [['投票結果點？', '郵局贏三票', '停車場贏', '打和'], ['嗰朝點解冇信寄去最後嗰間屋？', '施先生寫緊封真嘅信', '佢搬走咗', '落大雪封路'], ['最後一句想講乜？', '間郵局唔會執喇', '司機唔識數', '司機辭咗職']] },

  /* ───── 第四程加嘅書：深 ───── */
  { id: 'd9', lv: 3, en: 'How Long Is a Minute?', zh: '一分鐘有幾長？', c: 'plum', em: 'glass', p: [`
Close your eyes, and open them when you think one minute has passed.=閂埋眼，你覺得過咗一分鐘就擘開。
How close were you? Most people are wrong, and not all in the same way.=你估得有幾準？大部分人都估錯，而且錯法唔同。`, `
In one study, young adults were asked to guess when three minutes had passed.=有個研究叫後生嘅成年人估幾時過咗三分鐘。
They were almost perfect.=佢哋估得差不多全中。
People over sixty waited about forty seconds too long.=六十歲以上嘅人，等多咗大約四十秒。
For them, the real clock was running faster than the one inside their heads.=對佢哋嚟講，真鐘行得快過佢哋腦入面嗰個。`, `
Fear does the opposite.=驚就相反。
In another test, people were dropped backwards from a tower into a net.=另一個測試，將人由塔頂向後掉落網。
Afterwards, they said that their own fall had lasted much longer than it really had.=事後，佢哋話自己跌嘅時間，長過實際好多。`, `
Why? One idea is that the brain counts memories, not seconds.=點解？有個講法係，個腦數嘅係記憶，唔係秒數。
When something is new or frightening, the brain writes down every detail.=遇到新鮮或者可怕嘅嘢，個腦會記低每個細節。
When every day is the same, it writes almost nothing, and the year seems to disappear.=日日都一樣嘅時候，佢幾乎乜都唔記，成年就好似唔見咗。`, `
That may be why the summers of childhood felt endless.=可能就係咁，童年嘅暑假先好似冇盡頭。
You cannot add hours to your day.=你冇辦法令一日多幾個鐘。
However, you can take a different road home, cook a strange vegetable or learn ten words of a new language.=但係你可以行第二條路返屋企、煮樣怪菜，或者學十個新語言嘅字。
Your week will not be longer, but it will feel that way.=你個星期唔會長咗，但你會覺得長咗。`],
    q: [['成本書想講乜？', '時間感覺長短要睇你記低幾多嘢', '時鐘成日唔準', '老人家唔識睇鐘'], ['點解日日一樣，一年好似好快？', '個腦冇乜嘢記低', '做嘢太忙', '瞓得太多'], ['作者建議點做？', '試多啲新嘢', '瞓少啲', '買隻新錶']] },

  { id: 'd10', lv: 3, en: 'The Man Who Sold Nothing', zh: '賣「冇嘢」嘅人', c: 'wine', em: 'rock', p: [`
One night in 1975, some friends in California were talking about their pets.=1975 年有一晚，加州有班朋友講起佢哋啲寵物。
Dogs had to be walked. Cats destroyed the sofa.=狗要帶去散步，貓會抓爛梳化。
Gary Dahl, who wrote advertisements for a living, said that he had no such problems.=寫廣告為生嘅 Gary Dahl 話佢冇呢啲煩惱。
"I have a pet rock," he said.=「我養咗嚿石頭，」佢話。`, `
Everybody laughed. The next day, Dahl was still thinking about it.=個個都笑。第二日，Dahl 仲諗住呢件事。
He began to write a small book about how to look after a stone.=佢開始寫本細書，教人點樣照顧嚿石頭。
"Sit" and "stay" were easy to teach, it said. "Roll over" needed a little help.=書入面話，「坐低」同「唔好郁」好易教，「碌地」就要幫少少手。`, `
He bought smooth stones from a beach in Mexico, for about one cent each.=佢買咗墨西哥沙灘嘅滑石，大約一仙一嚿。
He put each one in a box with air holes, so that it could breathe.=每嚿放入一個有氣窿嘅盒，等佢可以唞氣。
Then he sold them for four dollars.=跟住賣四蚊一盒。`, `
By Christmas, more than a million people had bought one.=去到聖誕，超過一百萬人買咗。
Dahl was on television, and he was rich.=Dahl 上咗電視，亦發咗達。
A few months later, nobody wanted a pet rock any more.=幾個月後，冇人再想要寵物石頭。
The joke was over.=個笑話完咗。`, `
What did people really pay for? It was certainly not the stone.=啲人到底俾錢買乜？肯定唔係嚿石頭。
They bought a story that they could tell their friends.=佢哋買嘅係一個可以講俾朋友聽嘅故事。
Look around your home. How many things did you buy for the same reason?=望吓你屋企，有幾多嘢係為咗同一個原因買？`],
    q: [['Dahl 賣嘅係乜？', '一嚿有盒有書嘅石頭', '一隻狗', '一本食譜'], ['佢點解賺到咁多？', '成本平，賣貴好多', '啲石好罕有', '佢中咗獎'], ['作者認為啲人其實買緊乜？', '一個講得出口嘅故事', '一隻真寵物', '一件藝術品']] },

  { id: 'd11', lv: 3, en: 'The Map That Was Wrong', zh: '畫錯嘅地圖', c: 'blue', em: 'compass', p: [`
For more than a hundred years, there was an island called Sandy Island on maps of the Pacific.=有超過一百年，太平洋嘅地圖上面都有個島叫「沙島」。
It lay between Australia and New Caledonia.=佢喺澳洲同新喀里多尼亞之間。
It was as long as a city, and it had a name, a shape and a place.=佢有成個城市咁長，有名、有形狀、有位置。
It had everything except land.=佢乜都有，淨係冇陸地。`, `
In 1876, the crew of a ship had reported it.=1876 年，有隻船嘅船員話見到佢。
Somebody drew it on a chart, and the next mapmaker copied that chart.=有人將佢畫咗上海圖，下一個畫地圖嘅人就照抄。
In time, the island was copied into computers, too.=日子耐咗，連電腦都抄咗呢個島入去。
Very few people checked, because almost every other map had it.=好少人去核實，因為差不多張張地圖都有。`, `
In November 2012, some Australian scientists were working near the island.=2012 年 11 月，有班澳洲科學家喺個島附近工作。
One map showed land, but another showed deep water.=一張地圖話係陸地，另一張就話係深水。
They decided to sail there and see for themselves.=佢哋決定駛過去親眼睇。`, `
The captain went slowly, in case the ship hit something.=船長慢慢駛，費事隻船撞到嘢。
He did not need to worry.=佢其實唔使擔心。
There was nothing but sea, and the water was more than a thousand metres deep.=嗰度乜都冇，得個海，水深超過一千米。
They sailed right through the middle of the island.=佢哋喺個島正中間駛咗過去。`, `
What did the sailors see in 1876?=1876 年啲船員見到嘅係乜？
Perhaps it was a huge field of light stones, floating on the water after a volcano.=可能係火山爆發之後，浮喺水面嘅一大片輕石。
Nobody can be sure.=冇人可以肯定。
But the lesson is clear. A thing is not true because it has been copied a thousand times.=但道理好清楚：一樣嘢唔會因為俾人抄咗一千次，就變成真。`],
    q: [['沙島有乜問題？', '根本唔存在', '太細', '改咗名'], ['點解錯咗咁耐冇人知？', '個個照抄，好少人核實', '冇人去過澳洲', '地圖太舊睇唔清'], ['作者想我哋學到乜？', '個個都咁講，唔代表係真', '唔好坐船', '電腦一定啱']] },

  { id: 'd12', lv: 3, en: 'Small Voices', zh: '細細把聲', c: 'red', em: 'mega', p: [`
Mrs Yu is seventy-two, and she crosses Station Road every morning to buy bread.=余太七十二歲，每朝都要過車站路買麵包。
Every morning, the green man disappears when she is still in the middle.=每朝佢仲喺路中心，綠色公仔就冇咗。
One day a van missed her by a few centimetres.=有一日，有架貨車差幾厘米就撞到佢。`, `
She called the government.=佢打咗去政府。
A polite young man told her that the light met all the rules.=有個好有禮貌嘅後生仔話，盞燈完全符合規定。
"Then the rules do not know me," she said.=「咁啲規定就唔識我喇，」佢話。`, `
Mrs Yu had been a bookkeeper for forty years, so she did what bookkeepers do.=余太做咗四十年簿記，所以佢做返簿記做嘅嘢。
She sat by the road with a notebook, and she counted.=佢攞住本簿坐喺路邊，慢慢數。
In thirty days, 1,206 people did not reach the other side in time.=三十日入面，有 1,206 個人趕唔切過到對面。
She wrote down the date, the hour and the weather for each of them.=每一個，佢都寫低日期、時間同天氣。`, `
The council gave her three minutes to speak.=議會俾佢三分鐘發言。
She did not shout, and she did not cry.=佢冇嗌，亦冇喊。
She put the notebook on the table and said, "Please walk across this room in seven seconds."=佢將本簿放喺枱面，話：「請你哋用七秒行過呢間房。」
Two of the members could not do it.=有兩個議員做唔到。`, `
In spring, the light on Station Road was changed from seven seconds to twelve.=春天，車站路盞燈由七秒改做十二秒。
Later, forty other crossings were changed as well.=後來，另外四十個過路處都改埋。
There is no sign with her name on it.=嗰度冇牌寫住佢個名。
But if you go there at eight in the morning, you may see an old lady with a loaf of bread, walking slowly on purpose.=但如果你朝早八點去，可能會見到個婆婆拎住個麵包，特登慢慢行。`],
    q: [['余太點樣說服議會？', '用數字，再叫佢哋自己試', '喺議會大嗌', '搵記者幫手'], ['「啲規定唔識我」係乜意思？', '規定冇諗過行得慢嘅人', '佢唔識睇規定', '個職員唔識佢'], ['最後佢點解特登慢慢行？', '享受自己爭取返嚟嘅時間', '佢隻腳痛', '等緊朋友']] },

  /* ───── 第五程加嘅書：淺 ───── */
  { id: 'b13', lv: 1, en: 'The Last Dumpling', zh: '最後一隻餃子', c: 'red', em: 'dumpling', p: [`
There are five people at the table.=枱邊坐住五個人。
There is one dumpling on the plate.=碟上面得返一隻餃子。
Everybody looks at it. Nobody takes it.=個個都望住佢，冇人夾。`, `
"You have it," says my father.=「你食啦，」阿爸話。
"No, no, you have it," says my uncle.=「唔好唔好，你食啦，」阿叔話。
"I am full," says my mother.=「我飽喇，」阿媽話。
She is not full. I can see her eyes.=佢冇飽，我睇到佢對眼。`, `
We wait. The dumpling gets cold.=我哋等，隻餃子凍咗。
My grandmother puts down her cup.=婆婆放低隻杯。
"Close your eyes," she says. "Then the hungry one can take it."=「閂埋眼，」佢話：「肚餓嗰個就可以攞。」`, `
We all close our eyes.=我哋個個閂埋眼。
I hear a small noise. Then I hear another one, and another.=我聽到細細一聲，跟住又一聲，又一聲。
We open our eyes.=我哋擘開眼。`, `
The dumpling is still there.=隻餃子仲喺度。
But now there are four more on the plate!=但而家碟上面多咗四隻！
Everyone had one in their bowl, and everyone gave it back.=原來個個碗入面都仲有一隻，個個都放返出嚟。`],
    q: [['點解冇人夾最後一隻？', '個個都想讓俾人', '隻餃子壞咗', '個個都飽晒'], ['婆婆諗咗乜辦法？', '叫大家閂埋眼', '自己食咗佢', '再煮多碟'], ['擘開眼之後，碟上面有幾多隻？', '五隻', '一隻', '四隻']] },

  { id: 'b14', lv: 1, en: 'Grandpa Learns to Text', zh: '爺爺學傳訊息', c: 'teal', em: 'textbub', p: [`
Grandpa is seventy-nine. He got his first phone last week.=爺爺七十九歲，上星期先有第一部電話。
I showed him how to send a message.=我教佢點樣傳訊息。
"Easy," he said.=「好易啫，」佢話。`, `
His first message was one letter: K.=佢第一個訊息得一個字母：K。
"Does that mean OK?" I asked.=「係咪即係 OK？」我問。
"No," he wrote ten minutes later. "I was looking for the letter L."=「唔係，」佢十分鐘後先寫返：「我搵緊 L 呢個字母。」`, `
On Tuesday, he sent me a photo of his finger.=星期二，佢傳咗張自己手指嘅相俾我。
On Wednesday, he sent me a photo of his ear.=星期三，佢傳咗張自己耳仔嘅相。
"Turn the phone around, Grandpa!" I wrote.=「反轉部電話呀，爺爺！」我寫。`, `
On Thursday, he sent nothing.=星期四，佢乜都冇傳。
On Friday, he sent nothing. I was worried.=星期五都冇，我好擔心。
I took the train to his flat.=我搭火車去佢屋企。`, `
He opened the door with a big smile. There was hot soup on the table.=佢開門，笑到見牙唔見眼，枱面有熱湯。
"You see?" he said. "I learned the best message of all."=「你睇？」佢話：「我學識咗最好嗰個訊息。」
"What is it?" I asked.=「係乜呀？」我問。
"No message," said Grandpa.=「就係冇訊息，」爺爺話。`],
    q: [['第一個訊息點解得個 K？', '佢搵緊 L 呢個字母', '佢想講 OK', '部電話壞咗'], ['佢點解影到自己隻耳仔？', '部電話攞反咗', '佢隻耳仔痛', '佢想講笑'], ['點解「冇訊息」係最好嘅訊息？', '孫會擔心，跟住嚟探佢', '慳返啲錢', '佢唔鍾意個孫']] },

  { id: 'b15', lv: 1, en: 'Stone Soup', zh: '石頭湯', c: 'ochre', em: 'pot', p: [`
This is an old story, and people tell it in many countries.=呢個係個老故事，好多國家都有人講。
A tired woman came to a small village. She was hungry.=有個攰透嘅女人嚟到一條細村，佢好肚餓。
"We have no food," said the people, and they closed their doors.=「我哋冇嘢食，」啲村民話，跟住閂埋門。`, `
The woman sat down in the middle of the village.=個女人喺條村中間坐低。
She made a fire. She put water and one big stone in a pot.=佢生火，放水同一嚿大石頭入煲。
"What are you doing?" asked a boy.=「你做緊乜？」有個男仔問。
"I am making stone soup," she said.=「我煲緊石頭湯，」佢話。`, `
Soon, five people were looking at the pot.=好快就有五個人圍住個煲。
"It smells good," said the woman. "But it would be better with an onion."=「好香，」個女人話：「但係有個洋蔥就更加好。」
"I have an onion," said an old man.=「我有洋蔥，」有個伯伯話。`, `
"A carrot would be nice, too," she said.=「有紅蘿蔔都唔錯，」佢話。
A girl ran home and came back with three.=有個女仔跑返屋企，拎咗三條嚟。
Then came some salt, a little meat and some beans.=跟住有鹽、少少肉同啲豆。`, `
That night, the whole village ate together.=嗰晚，成條村一齊食。
"Such good soup," they said, "and from only one stone!"=「咁好飲嘅湯，」佢哋話：「淨係用一嚿石頭！」
In the morning, the woman was gone.=到咗朝早，個女人走咗。
She left the stone.=佢留低咗嚿石頭。`],
    q: [['一開始啲村民點對個女人？', '話冇嘢食，閂埋門', '請佢食飯', '俾咗嚿石頭佢'], ['啲湯點解咁好飲？', '個個都加咗啲嘢', '石頭有味', '佢落咗好多鹽'], ['個故事想講乜？', '每人出少少，就夠個個食', '石頭可以食', '唔好信陌生人']] },

  { id: 'b16', lv: 1, en: 'The Wrong Lunch', zh: '攞錯飯盒', c: 'blue', em: 'lunch', p: [`
Leo and his boss have the same blue lunch box.=阿 Leo 同佢老細有個一模一樣嘅藍色飯盒。
Every day, they put them in the office fridge.=佢哋日日都放入公司雪櫃。
You know what happened next.=你知跟住發生咩事㗎喇。`, `
At one o'clock, Leo opened the box.=一點鐘，阿 Leo 打開個飯盒。
There was fish, rice and a small note.=入面有魚、飯，仲有張細字條。
"Do not worry about today, my dear. You are a good boss," it said.=上面寫：「親愛嘅，今日唔使擔心，你係個好老細。」`, `
Leo stopped eating.=阿 Leo 冇再食落去。
His boss never smiled. He always looked angry.=佢老細從來唔笑，成日好似好嬲咁。
Was he only worried?=原來佢只係擔心？`, `
Leo ran to the boss's room. The boss was holding Leo's lunch.=阿 Leo 跑去老細間房，老細揸住阿 Leo 個飯盒。
There was a note in that box, too.=嗰個飯盒入面都有張字條。
"Be nice to your boss today," said the note from Leo's mum. "He may be tired."=阿 Leo 阿媽寫：「今日對老細好啲，佢可能好攰。」`, `
They looked at each other. The boss's face went red.=佢哋你望我、我望你，老細塊面紅晒。
"Your mum cooks very well," he said.=「你阿媽煮嘢好好食，」佢話。
And then, for the first time, he smiled.=然後，佢第一次笑咗。`],
    q: [['點解會攞錯飯盒？', '兩個飯盒一模一樣', '有人玩嘢', '雪櫃太黑'], ['老細平時點解黑面？', '佢其實好擔心', '佢肚餓', '佢憎阿 Leo'], ['阿 Leo 阿媽張字條寫乜？', '對老細好啲', '食多啲菜', '早啲返屋企']] },

  /* ───── 第五程加嘅連載：深夜電台 ───── */
  { id: 'r1', lv: 2, sr: 'radio', ch: 1, en: 'Ten Seconds', zh: '深夜電台 一：十秒鐘', c: 'plum', em: 'radio', p: [`
Dora's radio show began at midnight and went on until three.=Dora 嘅電台節目半夜開始，一直到三點。
Hardly anyone listened: taxi drivers, bakers and people who could not sleep.=幾乎冇人聽，得的士司機、麵包師傅同瞓唔著嘅人。
She liked them all.=佢個個都鍾意。`, `
One Monday, at ten past two, the phone lit up.=有個星期一，兩點十分，電話著燈。
"You're on the air," said Dora. "What's your name?"=「你已經接通喇，」Dora 話：「點稱呼？」
Nobody answered. She was about to hang up.=冇人出聲，佢正想收線。`, `
Then she heard a piano.=跟住佢聽到鋼琴聲。
It was slow and a little out of tune, and it went on for only ten seconds.=琴聲好慢，有少少走音，得十秒鐘。
Then the line went dead.=然後就斷咗線。`, `
"Well," said Dora to the dark city, "that was the best call of the night."=「嗯，」Dora 對住黑漆漆嘅城市講：「呢個係今晚最好嘅電話。」
On Tuesday, at ten past two, the phone lit up again.=星期二，兩點十分，電話又著燈。
It was the same piano, but not the same ten seconds.=同一個琴，但唔係同一段十秒。`, `
By Friday, Dora had five small pieces of music.=去到星期五，Dora 有咗五小段音樂。
She played them one after another.=佢一段接一段咁播。
All of a sudden, she stood up.=突然之間，佢企咗起身。
They fitted together. Somebody was sending her a song.=佢哋駁得埋。有人傳緊一首歌俾佢。`],
    q: [['Dora 做咩工作？', '半夜嘅電台主持', '的士司機', '鋼琴老師'], ['打嚟嗰個人有乜特別？', '唔出聲，淨係彈十秒琴', '成日鬧人', '次次唱同一首歌'], ['Dora 最後發現乜？', '五段音樂可以駁成一首歌', '電話壞咗', '有人偷咗佢個琴']] },

  { id: 'r2', lv: 2, sr: 'radio', ch: 2, en: 'The Listeners', zh: '深夜電台 二：聽眾', c: 'plum', em: 'radio', p: [`
"I need your help," Dora told her listeners the next week.=「我需要你哋幫手，」下個星期 Dora 同聽眾講。
"Somebody out there is sending me a song, ten seconds at a time. Who is it?"=「有人每次十秒，傳緊一首歌俾我。係邊個？」
Suddenly, every light on the phone was on.=一下子，電話上面啲燈全部著晒。`, `
"Listen to the end of number three," said a baker.=「聽吓第三段最尾，」有個麵包師傅話。
"There is a bell. It's the bell of the old church on Garden Road."=「有鐘聲，係花園道舊教堂嗰個鐘。」
"And a tram," said a taxi driver. "It turns left. You can hear the wheels cry."=「仲有電車，」的士司機話：「佢轉左，聽到啲車轆喺度叫。」`, `
Dora looked at her map. Only one street had both.=Dora 望住張地圖，得一條街兩樣都有。
A nurse called after her night shift.=有個護士收夜更之後打嚟。
"I walk down that street," she said. "There's a light on the third floor. It's always on."=「我行開嗰條街，」佢話：「三樓有盞燈，長期著住。」`, `
After the show, Dora put on her coat and went out.=收咗工，Dora 著咗褸出門。
The street was empty and wet.=條街冇人，濕晒。
She looked up. There was the light, and behind the window, a piano.=佢擘高頭望，盞燈喺度，窗後面有個琴。`, `
She rang the bell. Nobody came.=佢撳鐘，冇人嚟應門。
She was on her way back down when something fell at her feet.=佢行返落樓嗰陣，有樣嘢跌落佢腳邊。
It was a paper plane. She opened it up.=係隻紙飛機。佢打開嚟睇。
"Please go away," it said. "But please do not stop the show."=上面寫：「請你走啦。但請你唔好停咗個節目。」`],
    q: [['聽眾靠乜搵到條街？', '鐘聲同電車聲', '張相', '電話號碼'], ['三樓有乜特別？', '盞燈長期著住', '冇窗', '成日有人嗌交'], ['紙飛機上面寫乜？', '叫佢走，但唔好停個節目', '叫佢上樓', '叫佢報警']] },

  { id: 'r3', lv: 2, sr: 'radio', ch: 3, en: 'The Quiet Man', zh: '深夜電台 三：唔出聲嘅人', c: 'plum', em: 'radio', p: [`
The owner of the radio station had a red face and bad news.=電台老闆塊面紅紅，帶住壞消息。
"Four hundred listeners," he said. "I can't pay for that. Your last show is on Sunday."=「四百個聽眾，」佢話：「我俾唔起呢筆錢。星期日係你最後一晚。」
Dora thought of the paper plane.=Dora 諗起隻紙飛機。`, `
She went back to Garden Road with a letter and a box of cakes.=佢帶住封信同一盒蛋糕，返去花園道。
This time, the door opened a little.=今次，道門開咗少少。
An old man stood there. He pointed to his throat and shook his head.=有個伯伯企喺度，佢指住自己喉嚨，擰擰頭。`, `
His name was Mr Pak, and he had taught music for forty years.=佢叫白先生，教咗四十年音樂。
Three years ago, an illness took away his voice.=三年前，一場病攞走咗佢把聲。
He wrote on a small board: "People stop calling when you can't answer."=佢喺塊細板上面寫：「你答唔到人，人哋就唔再打嚟。」`, `
"So why did you call me?" asked Dora.=「咁點解你打俾我？」Dora 問。
He cleaned the board and wrote again.=佢抹乾淨塊板，再寫。
"You always wait a little before you hang up. Nobody else does that."=「你收線之前，總會等一等。冇其他人會咁做。」`, `
Dora read it twice. Then she told him about Sunday.=Dora 讀咗兩次，跟住同佢講星期日嘅事。
Mr Pak looked at the piano for a long time.=白先生望住個琴好耐。
At last, he picked up his pen.=最後佢執起支筆。
"How long is the wire of your microphone?" he wrote.=佢寫：「你支咪條線有幾長？」`],
    q: [['點解節目要停？', '聽眾太少，老闆俾唔起錢', 'Dora 病咗', '電台搬屋'], ['白先生點解唔出聲？', '病咗之後冇咗把聲', '佢嬲 Dora', '佢唔識廣東話'], ['佢點解揀打俾 Dora？', '佢收線之前會等一等', '佢哋係親戚', '電話費平']] },

  { id: 'r4', lv: 2, sr: 'radio', ch: 4, en: 'On the Air', zh: '深夜電台 四：直播', c: 'plum', em: 'radio', p: [`
On Sunday at midnight, Dora did not sit in her small room.=星期日半夜，Dora 冇坐喺佢間細房。
She sat on Mr Pak's floor, with forty metres of wire and an old microphone.=佢坐喺白先生屋企地下，有四十米電線同一支舊咪。
"Good evening," she said. "Tonight we are at a friend's home."=「晚安，」佢話：「今晚我哋喺一個朋友屋企。」`, `
Mr Pak played all the pieces, one after another.=白先生將每一段逐一彈晒。
This time, he did not stop after ten seconds.=今次佢冇喺十秒停低。
He opened the window, and the music went out into the street.=佢打開隻窗，啲音樂飄咗出街。`, `
A taxi stopped outside. Then another one came, and another.=有架的士喺出面停低，跟住又一架，又一架。
The baker brought warm bread. The nurse came in her white shoes.=麵包師傅帶咗熱麵包嚟，護士著住白鞋嚟到。
By two o'clock, there were nearly two hundred people under the window.=去到兩點，窗下面差唔多有二百人。
Nobody spoke.=冇人出聲。`, `
At ten past two, the song ended.=兩點十分，首歌完咗。
It was so quiet that everyone on the radio heard a man crying.=靜到收音機前面人人都聽到有個男人喊。
It was the owner of the station.=係電台老闆。`, `
The show is still on every night. It has forty thousand listeners now.=個節目而家仲係晚晚播，有四萬個聽眾。
Sometimes, the phone lights up and nobody speaks.=有時，電話著燈，但冇人出聲。
Dora never hangs up. She waits.=Dora 從來唔收線，佢會等。
Usually, someone is only looking for the right words.=通常，對方只係搵緊啱嘅字。`],
    q: [['最後一晚個節目喺邊度做？', '白先生屋企', '電台間細房', '教堂'], ['邊個喊咗？', '電台老闆', '的士司機', 'Dora'], ['Dora 點解唔收線？', '對方可能只係搵緊啱嘅字', '佢瞓著咗', '電話壞咗']] },

  /* ───── 第五程加嘅書：深 ───── */
  { id: 'd13', lv: 3, en: 'Two Presents', zh: '兩份禮物', c: 'wine', em: 'comb', p: [`
This story was first told by O. Henry in 1905.=呢個故事由歐·亨利喺 1905 年第一次講。
Della and Jim were young, poor and very much in love.=Della 同 Jim 又年輕又窮，但好相愛。
They owned only two things they were proud of: his gold watch and her long brown hair.=佢哋得兩樣嘢引以為傲：佢隻金錶，同佢把長長嘅啡色頭髮。`, `
It was the day before Christmas, and Della had one dollar and eighty-seven cents.=聖誕前一日，Della 得一蚊八毫七仙。
She counted it three times. Then she sat down and cried.=佢數咗三次，跟住坐低喊。
All of a sudden, she stopped. She put on her old hat and ran down the stairs.=突然佢停咗，戴返頂舊帽，跑落樓梯。`, `
The shop on the corner bought hair.=街角間舖收買頭髮。
"Twenty dollars," said the woman, and it was over in a minute.=「二十蚊，」個女人話，一分鐘就搞掂。
With the money, Della bought a fine chain for Jim's watch.=Della 用啲錢買咗條靚鏈，配 Jim 隻錶。
At last, he could be proud to take it out in front of people.=佢終於可以喺人面前威威咁拎隻錶出嚟。`, `
Jim came home at seven. He stood at the door and looked at her as if he could not understand.=Jim 七點返到屋企，企喺門口望住佢，好似諗唔明咁。
"My hair will grow again," said Della. "I sold it because I could not live through Christmas without giving you a present."=「啲頭髮會再長，」Della 話：「我賣咗佢，因為聖誕冇禮物送俾你，我過唔到。」
Slowly, he took a small box out of his coat.=佢慢慢由褸入面攞出一個細盒。`, `
Inside were the beautiful combs she had wanted for years, made for long hair.=入面係佢想要咗好多年嗰套靚梳，係俾長頭髮用嘅。
"Give me your watch," she said. "I want to see the chain on it."=「俾你隻錶我，」佢話：「我想睇吓條鏈襯唔襯。」
Jim sat down and smiled. "I sold the watch," he said, "to buy your combs."=Jim 坐低笑咗：「我賣咗隻錶，」佢話：「嚟買你套梳。」
Were they foolish? Perhaps. But nobody has ever given more.=佢哋係咪好傻？可能係。但冇人送過更多。`],
    q: [['Della 點樣有錢買禮物？', '賣咗把頭髮', '問人借', '賣咗隻錶'], ['兩份禮物點解都用唔著？', '大家都賣咗要配嗰樣嘢', '買錯尺寸', '俾人偷咗'], ['作者最後點睇佢哋？', '傻，但冇人付出得更多', '應該慳啲', '唔夠愛對方']] },

  { id: 'd14', lv: 3, en: 'The Necklace', zh: '項鏈', c: 'green', em: 'necklace', p: [`
This story comes from Guy de Maupassant, who wrote it in 1884.=呢個故事出自莫泊桑，1884 年寫成。
Mathilde was pretty, and she thought that she should have been rich.=Mathilde 好靚，佢覺得自己應該係個有錢人。
Instead, she had married a quiet man with a small job in an office.=但佢嫁咗個文靜、做小文員嘅男人。`, `
One evening, he came home with an invitation to a great party.=有一晚，佢帶住一張盛大宴會嘅請柬返嚟。
She burst into tears. "I have nothing to wear!"=佢即刻喊出嚟：「我冇嘢好著！」
So he gave her his savings for a dress, and she borrowed a diamond necklace from a rich friend.=於是佢將啲積蓄俾咗佢買裙，佢又向個有錢朋友借咗條鑽石項鏈。`, `
That night, everyone looked at her. She danced until four in the morning.=嗰晚個個都望住佢，佢跳舞跳到凌晨四點。
Back at home, she stood in front of the mirror for one last look, and cried out.=返到屋企，佢企喺鏡前睇最後一眼，跟住大叫一聲。
The necklace was gone.=條項鏈唔見咗。`, `
They searched the streets, but it never turned up.=佢哋搵勻條條街，始終搵唔返。
In the end, they borrowed a huge amount of money, bought one that looked the same and gave it back without a word.=最後佢哋借咗一大筆錢，買咗條一樣嘅，靜靜雞還返。
It took them ten years to pay off the debt.=佢哋用咗十年先還清啲債。
She washed other people's floors, and her hands grew rough and red.=佢幫人洗地，對手變到又粗又紅。`, `
One Sunday, she came across her old friend in the park and told her everything.=有個星期日，佢喺公園撞返個舊朋友，將成件事講晒出嚟。
The friend took both her hands. "Oh, my poor Mathilde," she said.=個朋友捉住佢對手：「唉，我可憐嘅 Mathilde，」佢話。
"Mine was not real. It was worth five hundred francs at most!"=「我嗰條係假㗎，最多值五百法郎！」`],
    q: [['Mathilde 點解要借項鏈？', '想喺宴會威啲', '想賣咗佢', '老公叫佢借'], ['佢哋用咗十年做乜？', '還買項鏈嘅債', '搵返條項鏈', '開咗間舖'], ['結局點解咁諷刺？', '原來條項鏈係假嘅', '個朋友唔記得佢', '條項鏈喺屋企']] },

  { id: 'd15', lv: 3, en: 'The Smell of Rain', zh: '雨嘅味道', c: 'blue', em: 'raindrop', p: [`
You step outside after a long, dry week, and the first drops begin to fall.=乾咗成個星期，你行出門口，第一滴雨開始落。
Before you even feel them, you smell something: fresh, warm and a little like earth.=未感覺到雨，你已經聞到一陣味：清新、暖暖地，有少少似泥土。
Where does it come from? Water has no smell.=呢陣味由邊度嚟？水係冇味㗎喎。`, `
In 1964, two scientists in Australia gave it a name: petrichor.=1964 年，兩位澳洲科學家幫佢改咗個名：petrichor。
Part of the answer is in the plants.=一部分答案喺植物度。
In dry weather, they give off oils, which sink into the stones and the ground.=天氣乾嗰陣，植物會放出油，滲入石頭同泥土。`, `
The rest comes from tiny living things in the soil.=其餘就嚟自泥土入面好細嘅生物。
They make something that human noses are extremely good at finding.=佢哋會整出一樣嘢，人類個鼻對佢特別敏感。
We can smell just a few drops of it in a swimming pool full of water.=就算泳池咁多水，入面得幾滴，我哋都聞得到。`, `
But how does the smell get up to your nose?=但係陣味點樣升到你個鼻度？
Cameras that film very fast have shown us.=影得好快嘅攝影機，俾我哋見到真相。
When a drop hits the ground, it traps small bubbles of air, which rise and burst, just like in a glass of beer.=雨點撞落地，會困住細細粒氣泡，氣泡升起再爆開，好似杯啤酒咁。
Light rain works better than a storm.=微雨嘅效果仲好過暴雨。`, `
Why should we care so much about wet ground?=點解我哋咁在意濕咗嘅泥土？
Nobody is sure. Some people think that, long ago, the smell of rain meant that there would be food again.=冇人肯定。有人認為，好耐以前，雨嘅味道代表又會有嘢食。
So the next time it rains, do not run inside at once.=所以下次落雨，唔好即刻跑返入屋。
Stand still for a moment, and breathe in some very old good news.=企定一陣，吸一口好古老嘅好消息。`],
    q: [['雨嘅味道主要由邊度嚟？', '植物嘅油同泥土入面嘅生物', '雲', '雨水本身'], ['陣味點樣升上嚟？', '雨點撞出氣泡，爆開', '俾太陽曬乾', '俾風吹上天'], ['「very old good news」指乜？', '以前落雨代表有嘢食', '舊報紙', '一封舊信']] },

  { id: 'd16', lv: 3, en: 'The Phone in the Garden', zh: '花園入面嘅電話亭', c: 'forest', em: 'phonebox', p: [`
On a hill above the sea in Otsuchi, in the north-east of Japan, there is a white phone box.=日本東北部大槌町，有座望住個海嘅小山，上面有個白色電話亭。
Inside is an old black telephone. Its wire goes nowhere.=入面有部黑色舊電話，條線邊度都冇駁去。
And yet, tens of thousands of people have come here to make a call.=但係，已經有幾萬人嚟過呢度打電話。`, `
The owner of the garden, Itaru Sasaki, set it up in 2010, when his cousin was dying.=花園主人佐佐木格喺 2010 年，佢表兄病重嗰陣裝咗佢。
He wanted to go on talking to him.=佢想繼續同佢傾偈。
A normal phone line, he explained, could not carry his thoughts, so he wanted the wind to do it.=佢解釋過，普通電話線帶唔到佢心入面嘅說話，所以想俾風帶過去。`, `
A few months later, in March 2011, a giant wave hit the coast.=幾個月後，2011 年三月，巨浪打落呢段海岸。
In Otsuchi alone, more than a thousand people died or were never found.=單係大槌町，就有過千人死亡或者失蹤。
Sasaki opened his garden to everyone.=佐佐木將花園開放俾所有人。`, `
People began to come up the hill.=開始有人行上呢座山。
Some say only a few words. Some tell the news of the day: the new school, the weather, what is for dinner.=有人淨係講幾句。有人講返當日嘅事：新學校、天氣、今晚食乜。
Others pick up the phone, listen, and cannot say anything at all.=亦有人拎起電話，聽住，一句都講唔出。`, `
Nobody answers, of course. That is not what the phone is for.=梗係冇人會答。部電話唔係為咗呢樣。
Since then, people in other countries have built wind phones of their own.=自此之後，其他國家都有人起咗自己嘅「風之電話」。
We cannot always say goodbye in time.=我哋未必趕得切講再見。
But it seems that saying it late still helps.=但遲咗講，好似都仲有用。`],
    q: [['部電話有乜特別？', '冇駁線，用嚟同唔喺度嘅人講嘢', '打去外國免費', '係全日本最舊'], ['佐佐木最初點解裝佢？', '想繼續同病重嘅表兄傾偈', '想賺錢', '政府叫佢裝'], ['最後兩句想講乜？', '遲咗講再見，都仲有用', '要早啲打電話', '電話比信好']] },

  /* ═════ 第七版：淺 b17–b20、小島報紙 k1–k4、深 d17–d20 ═════ */
  { id: 'b17', lv: 1, en: 'The Red Kite', zh: '紅色風箏', c: 'blue', em: 'kite', p: [`
Lily made a red kite with her father.=Lily 同爸爸整咗隻紅色風箏。
It was not very good. One side was bigger than the other.=整得唔係幾好，一邊大過另一邊。
"It will never fly," said her brother.=「佢實飛唔起㗎，」哥哥話。`, `
On Sunday, they took it to the hill.=星期日，佢哋帶佢去山坡。
Lily ran. The kite fell. She ran again. It fell again.=Lily 跑，風箏跌；佢再跑，又跌。
All the other kites were high in the sky.=其他風箏個個都飛到好高。`, `
Then the wind got stronger.=跟住風大咗。
The beautiful blue kite broke. The big yellow one fell into a tree.=隻靚藍色風箏爛咗，隻大黃色嘅跌落樹。
One by one, they all came down.=一隻接一隻，全部跌晒落嚟。`, `
"Try now," said her father.=「而家試吓，」爸爸話。
Lily held the kite up and ran as fast as she could.=Lily 舉高隻風箏，盡力咁跑。
This time, it did not fall. It went up and up.=今次冇跌，愈飛愈高。`, `
"How?" asked her brother.=「點解嘅？」哥哥問。
Her father smiled. "Some kites need a bad day," he said.=爸爸笑咗：「有啲風箏，就係要等個壞天氣，」佢話。`],
    q: [['隻紅色風箏有咩問題？', '一邊大一邊細', '太重', '冇線'], ['點解最後飛得起？', '風大咗', '換咗隻新嘅', '哥哥幫手跑'], ['爸爸最後想講乜？', '有啲人遇到難關先見到好處', '壞天氣唔好出街', '買嘅風箏好啲']] },

  { id: 'b18', lv: 1, en: 'The Long Queue', zh: '好長嘅隊', c: 'ochre', em: 'queue', p: [`
There was a long queue on my street this morning.=今朝我條街有條好長嘅隊。
I did not know what it was for, but I joined it.=我唔知排乜，但都排埋。
When many people wait, it must be something good.=咁多人等，實係好嘢。`, `
"What are we waiting for?" I asked the man in front of me.=「我哋等緊乜？」我問前面個男人。
"I do not know," he said. "Maybe free bread."=「唔知喎，」佢話：「可能係免費麵包。」
"I heard it was cheap shoes," said a woman.=「我聽講係平鞋，」一個女人話。`, `
We waited for an hour. We talked about our children, our jobs and our bad knees.=我哋等咗一個鐘，傾仔女、傾返工、傾對膝頭痛。
Someone shared an orange. Someone told a joke.=有人分橙俾大家食，有人講笑話。
It was the best morning I had had for weeks.=係我幾個星期以嚟最開心嘅朝早。`, `
At last, I got to the front.=終於，我排到最前。
There was no shop. There was only an old man on a chair.=冇舖頭，得一個老人家坐喺張櫈度。
"Why are you all standing here?" he asked. "I only sat down to tie my shoe."=「你哋做咩企晒喺度？」佢問：「我坐低綁鞋帶咋。」`, `
Nobody was angry. We laughed until we could not stand.=冇人嬲，我哋笑到企唔穩。
"Same time tomorrow?" said the man in front of me.=「聽日同一時間？」前面個男人話。
And do you know what? We all came.=你估點？我哋個個都嚟咗。`],
    q: [['作者點解去排隊？', '見咁多人，估係好嘢', '想買麵包', '要買鞋'], ['最前面有乜？', '一個綁鞋帶嘅老人家', '一間麵包舖', '一架巴士'], ['點解聽日又嚟？', '傾得好開心', '嗰日先有免費麵包', '老人家叫佢哋嚟']] },

  { id: 'b19', lv: 1, en: 'Two Tickets', zh: '兩張飛', c: 'wine', em: 'ticket', p: [`
Mr Ho buys two cinema tickets every Friday.=何生逢星期五都買兩張戲飛。
He always sits in the last row, and he puts his coat on the seat next to him.=佢次次坐最尾行，將件褸放喺隔籬位。
Nobody ever comes.=從來都冇人嚟。`, `
Amy sells the tickets. She is nineteen, and she wants to ask, but she is too shy.=Amy 負責賣飛，十九歲。佢想問，但好怕醜。
"He is waiting for his wife," says the boy who sells the popcorn.=「佢等緊太太，」賣爆谷嘅男仔話。
"She died three years ago."=「佢三年前過咗身。」`, `
One Friday, it rained hard, and only one person came to the cinema.=有個星期五落大雨，得一個人嚟睇戲。
"Two tickets, please," said Mr Ho.=「唔該兩張飛，」何生話。
Amy looked at the empty room behind him.=Amy 望住佢後面空晒嘅戲院。`, `
The film started. After ten minutes, the door opened.=套戲開始咗。十分鐘之後，道門打開。
Amy came in with two cups of tea.=Amy 拎住兩杯茶入嚟。
"Is anyone sitting here?" she asked.=「呢度有冇人坐？」佢問。`, `
Mr Ho looked at her for a long time. Then he picked up his coat.=何生望咗佢好耐，然後拎起件褸。
"She always talked during the film," he said.=「佢成日睇戲嗰陣講嘢，」佢話。
"So do I," said Amy.=「我都係，」Amy 話。`],
    q: [['何生點解買兩張飛？', '一張係為過咗身嘅太太', '佢想坐闊啲', '買一送一'], ['落雨嗰晚 Amy 做咗乜？', '拎茶入去陪佢睇戲', '叫佢返屋企', '唔賣飛俾佢'], ['何生拎起件褸即係點？', '請佢坐低', '準備走', '覺得凍']] },

  { id: 'b20', lv: 1, en: 'The Lost Glove', zh: '唔見咗隻手套', c: 'green', em: 'glove', p: [`
Joe found a small green glove on the bus.=阿 Joe 喺巴士執到隻細細嘅綠色手套。
It was a child's glove, and it had the letter M on it.=係細路嘅手套，上面有個 M 字。
The weather was very cold that week.=嗰個星期天氣好凍。`, `
He put it on top of the bus stop, so that everyone could see it.=佢將佢放喺巴士站上面，等人人都見到。
The next day, the glove was still there.=第二日，手套仲喺度。
But now there was a blue one next to it.=但隔籬多咗隻藍色嘅。`, `
On Wednesday, there were five gloves and a hat.=星期三，有五隻手套同一頂帽。
On Thursday, somebody left a warm coat with a note.=星期四，有人留低件暖笠笠嘅褸同張字條。
"If you are cold, take one," it said.=「如果你凍，就攞一件，」上面寫。`, `
On Friday evening, Joe saw an old man there. He had no home.=星期五夜晚，阿 Joe 見到一個冇屋企嘅老人家喺度。
The man put on the coat and closed his eyes for a moment.=佢著上件褸，合埋眼一陣。
Then he took off his own hat and left it for someone else.=然後佢除低自己頂帽，留俾其他人。`, `
Did the child ever find the green glove?=個細路有冇搵返隻綠色手套？
On Saturday, it was gone. In its place, there was a drawing of a bus and one word: Thanks.=星期六，手套唔見咗。原本嗰個位有幅巴士圖畫，同一個字：Thanks。
The letter under it was M.=下面簽咗個 M 字。`],
    q: [['阿 Joe 將隻手套放喺邊？', '巴士站上面', '屋企', '警局'], ['後來啲人留低咩？', '手套、帽同褸', '錢', '食物'], ['最後隻綠色手套點？', '個細路攞返咗', '俾老人家攞走', '仲喺度']] },

  { id: 'k1', lv: 2, sr: 'paper', ch: 1, en: 'The Last Page', zh: '小島報紙 一：最尾一頁', c: 'navy', em: 'paper', p: [`
The island had one shop, one school and one newspaper.=個島得一間舖、一間學校同一份報紙。
The paper came out every Friday, and it had only four pages.=份報紙逢星期五出，得四頁。
When Mr Yip, the old editor, hurt his back, Rita Ng came home to take over.=老編輯葉生整親條腰，Rita Ng 就返嚟接手。`, `
Rita had worked for a big paper in the city.=Rita 之前喺城市一份大報紙做。
"Nothing happens here," she told her mother on the phone.=「呢度乜事都冇，」佢喺電話同媽媽講。
The first story she wrote was about a cow on the road.=佢寫嘅第一篇新聞，係講條路有隻牛。`, `
On Thursday night, she was checking the last page when she noticed a tiny advert.=星期四夜晚，佢對最尾一頁嗰陣，留意到一段好細嘅廣告。
"Lost: one blue boat. Please bring her home."=「尋找：藍色小船一隻。請帶佢返屋企。」
There was no name and no phone number.=冇名，亦冇電話。`, `
She pulled out the paper from the week before. The same advert was there.=佢攞返上星期份報紙出嚟，一樣嘅廣告喺度。
She opened the big book from last year, and then the one from ten years ago.=佢揭開上年嗰本大簿，再揭十年前嗰本。
It was on every last page. It had never missed a week.=每份最尾一頁都有，從來冇漏過一個星期。`, `
"Who pays for this?" she asked the boy who carried the papers.=「呢段係邊個俾錢？」佢問送報紙嘅男仔。
"Nobody knows," he said. "There is always an envelope under the door."=「冇人知，」佢話：「次次都係門底有個信封。」
Rita looked at the date on the first one. It was forty-one years old.=Rita 望吓第一段廣告嘅日期：四十一年前。`],
    q: [['Rita 點解返小島？', '老編輯整親，佢接手報紙', '佢想養牛', '佢俾人炒咗'], ['最尾一頁有乜特別？', '每星期都有同一段搵船廣告', '印錯晒', '一片空白'], ['廣告嘅錢點樣嚟？', '門底有個信封', '網上過數', '送報男仔俾']] },

  { id: 'k2', lv: 2, sr: 'paper', ch: 2, en: 'One Blue Boat', zh: '小島報紙 二：藍色小船', c: 'navy', em: 'boat', p: [`
Rita asked everyone about the blue boat.=Rita 問匀個個藍色小船嘅事。
The teacher changed the subject. The shopkeeper suddenly had a lot of boxes to move.=老師轉咗話題，舖頭老闆突然好多箱要搬。
They were not angry. They just looked sad.=佢哋唔係嬲，只係好唔開心咁。`, `
At last, an old woman called Helen Au put down her cup.=最後，一位叫 Helen Au 嘅婆婆放低隻杯。
"There was a storm," she said. "Forty-one years ago, two brothers went out to help a ship."=「嗰年打大風，」佢話：「四十一年前，兩兄弟出海去救一隻船。」
"They saved nine people. Only one brother came back."=「佢哋救咗九個人，但得一個兄弟返到嚟。」`, `
"And the boat?" asked Rita.=「隻船呢？」Rita 問。
"They never found it. She was called Silver Star, and she was as blue as the sky."=「一直搵唔返。佢叫『銀星號』，藍到好似個天咁。」
"Who was the brother who lived?"=「生還嗰個兄弟係邊個？」`, `
Helen looked out of the window for a while.=Helen 望咗窗外一陣。
"He could not sit still after that," she said. "He needed something to do every single week."=「嗰次之後佢坐唔定，」佢話：「佢每個星期都要有嘢做。」
"So he started a newspaper."=「於是佢辦咗份報紙。」`, `
Rita walked back to the office in the rain.=Rita 淋住雨行返辦公室。
Mr Yip's old coat was still behind the door.=葉生件舊褸仲掛喺門後面。
In the pocket, there was a pile of small envelopes.=個袋入面，有一疊細信封。`],
    q: [['啲人聽到藍色小船有咩反應？', '唔想講，好唔開心', '好嬲', '大笑'], ['嗰年兩兄弟做咗乜？', '出海救咗九個人', '賣咗隻船', '去咗第二個國家'], ['廣告係邊個落嘅？', '葉生自己', 'Helen', '老師']] },

  { id: 'k3', lv: 2, sr: 'paper', ch: 3, en: 'The Headline', zh: '小島報紙 三：頭條', c: 'navy', em: 'paper', p: [`
Rita did not sleep that night. She wrote.=Rita 嗰晚冇瞓，佢寫嘢。
On Friday, the island read a story about a storm, two brothers and nine strangers.=星期五，全島讀到一個故事：一場風暴、兩兄弟同九個陌生人。
At the top, in big letters, it said: PLEASE BRING HER HOME.=最頂用大字寫住：請帶佢返屋企。`, `
Mr Yip did not call. Rita was afraid that she had made a terrible mistake.=葉生冇打嚟。Rita 好驚自己做錯咗大事。
But somebody took a photo of the page and shared it.=但有人影低嗰頁，放咗上網。
By Sunday, people had read it in six countries.=去到星期日，六個國家都有人讀過。`, `
On Monday, the phone would not stop ringing.=星期一，電話響個不停。
One man said, "I was one of the nine. I was four years old."=有個男人話：「我係嗰九個人之一。嗰年我四歲。」
He could hardly speak. "I never knew their names," he said.=佢幾乎講唔到嘢：「我一直唔知佢哋個名，」佢話。`, `
Then, on Wednesday, an email came from a small port two hundred kilometres to the north.=星期三，北面二百公里外一個細港口傳嚟封電郵。
"There is an old boat in our school garden," it said. "The children grow flowers in it."=「我哋學校花園有隻舊船，」上面寫：「啲細路喺入面種花。」
"We painted it green, but the paint is coming off."=「我哋油咗做綠色，但啲油開始甩。」`, `
There was a photo.=仲有張相。
Under the green, there was a little blue.=綠色下面，露出少少藍色。
And under the blue, you could just read four letters: STAR.=藍色下面，啱啱睇到四個字母：STAR。`],
    q: [['Rita 嗰晚做咗乜？', '將成件事寫成頭條', '執嘢返城市', '去搵葉生'], ['打電話嚟嗰個男人係邊個？', '當年獲救嘅細路', '葉生個仔', '另一份報紙嘅記者'], ['隻船原來喺邊？', '一間學校嘅花園', '海底', '博物館']] },

  { id: 'k4', lv: 2, sr: 'paper', ch: 4, en: 'Found', zh: '小島報紙 四：搵到喇', c: 'navy', em: 'boat', p: [`
The boat came back on a Saturday, on the back of an old truck.=隻船喺一個星期六返嚟，放喺一架舊貨車後面。
The whole island was at the pier. Nobody had told Mr Yip why.=成個島嘅人都喺碼頭，冇人同葉生講做乜。
He came slowly, with a stick, and he was a little annoyed.=佢拎住枴杖慢慢行嚟，仲有少少唔耐煩。`, `
Then he saw it. The children had washed off the green.=跟住佢見到隻船，啲細路已經洗走晒綠色。
He put his hand on the wood and did not say a word.=佢將手放喺木板上面，一句嘢都冇講。
A tall man stepped out of the crowd. "You pulled me out of the water," he said.=一個高大男人喺人群行出嚟：「係你將我由水入面拉上嚟，」佢話。`, `
Mr Yip looked at his face for a long time.=葉生望住佢塊面，望咗好耐。
"You were very small," he said at last, "and you would not let go of your teddy bear."=「你嗰陣好細個，」佢終於開口：「點都唔肯放開隻熊仔。」
The man began to laugh, and then he was crying, and so was everyone else.=個男人笑咗出嚟，跟住就喊，個個都喊埋一份。`, `
On Thursday night, Rita sat down to finish the last page.=星期四夜晚，Rita 坐低整最尾一頁。
There was an envelope under the door, as usual.=門底有個信封，同平時一樣。
But this time, the advert was different, and it had only one word.=但今次個廣告唔同咗，得一個字。`, `
"Found."=「搵到喇。」
Rita put it in the middle of the page, with a lot of white space around it.=Rita 將佢放喺頁中間，四周留咗好多空白。
Then she called her mother. "I am going to stay for a while," she said. "Things happen here."=然後佢打俾媽媽：「我會留耐啲，」佢話：「呢度有好多事發生。」`],
    q: [['葉生點解有少少唔耐煩？', '冇人話佢知做乜叫佢嚟', '隻船整爛咗', '落緊雨'], ['葉生記得嗰個男仔啲乜？', '唔肯放手隻熊仔', '識游水', '戴頂藍帽'], ['Rita 最後點決定？', '留喺小島', '返城市', '執咗份報紙']] },

  { id: 'd17', lv: 3, en: 'The Golden Crack', zh: '金色裂痕', c: 'ochre', em: 'crack', p: [`
What do you do when your favourite cup breaks? Most of us throw it away and buy another.=你最鍾意嘅杯爛咗會點做？大部分人會掉咗，買過隻新嘅。
In Japan, there is an old craft that does the opposite. It is called kintsugi, which means "joining with gold".=日本有一門老手藝，做法啱啱相反，叫 kintsugi（金繼），意思係「用金駁返」。`, `
The broken pieces are put back together with a kind of natural glue that comes from a tree.=碎片會用一種樹上面嚟嘅天然膠水黐返埋。
It cannot be rushed. The glue needs days, sometimes weeks, to become hard, and the best results come when the air is a little wet.=呢樣嘢急唔嚟。啲膠要幾日、有時幾個星期先乾硬，空氣有少少濕，效果最好。
Only at the end does the maker cover the line with real gold.=去到最後，師傅先喺條線上面鋪真金。`, `
There is a famous story about how it began, although nobody can prove it.=有個好出名嘅故事講佢點樣開始，雖然冇人證實到。
Around five hundred years ago, a Japanese ruler sent a cracked tea bowl to China to be repaired.=大約五百幾年前，一位日本統治者將一隻裂咗嘅茶碗送去中國修理。
It came back held together by ugly pieces of metal, so he asked his own craftsmen to find a more beautiful way.=送返嚟嗰陣，係用啲難睇嘅金屬片夾住，於是佢叫自己啲工匠諗個靚啲嘅方法。`, `
What makes kintsugi unusual is that it does not hide the damage. It shows it.=金繼唔同嘅地方，係佢唔收埋啲裂痕，反而俾你睇。
No two cups break in the same way, so every repaired bowl is unique.=冇兩隻杯會爛得一樣，所以每隻修好嘅碗都獨一無二。
Some people even say that it is more beautiful than it was before.=有人甚至話，修完仲靚過之前。`, `
It is easy to see why this idea has travelled far beyond the kitchen.=唔難明白點解呢個諗法走到廚房以外咁遠。
We all have cracks: a job that we lost, a friend who left, a year that we would rather forget.=我哋個個都有裂痕：冇咗份工、走咗嘅朋友、一年想忘記嘅日子。
The bowl does not tell us that breaking is good. It only says that broken is not the same as finished.=隻碗唔係話爛係好事，佢只係話：爛咗，唔等於完咗。`],
    q: [['金繼點樣對待裂痕？', '用金畫出嚟俾人睇', '遮到完全睇唔到', '換過第二塊'], ['作者點講個起源故事？', '好出名，但冇人證實到', '百分百真', '係作者自己作'], ['最後隻碗想講乜？', '爛咗唔等於完咗', '爛嘢最值錢', '要買多幾隻碗']] },

  { id: 'd18', lv: 3, en: 'The Bet', zh: '賭局', c: 'green', em: 'coins', p: [`
This story is told again in simple English. Anton Chekhov, a Russian writer, first told it in 1889.=呢個故事用淺英文重新講一次。原著係俄國作家契訶夫，1889 年寫。
One night, at a party, a rich banker and his guests were arguing. Which is worse: to die, or to spend your whole life in prison?=有晚喺派對，一個有錢銀行家同啲客人爭論：死，同坐一世監，邊樣慘啲？`, `
"Any life is better than none," said a young lawyer. "I would choose the prison."=「有命好過冇命，」一個後生律師話：「我會揀坐監。」
The banker hit the table. "Two million says you could not stay in one room for five years!"=銀行家拍枱：「我賭二百萬，你喺一間房留唔到五年！」
"I will stay for fifteen," said the lawyer. It was a stupid bet, and they both knew it.=「我留十五年，」律師話。呢場賭好蠢，兩個人都知。`, `
So he moved into a small house in the banker's garden. He could have books, wine and music, but he could not see a human face.=於是佢搬入銀行家花園一間細屋。書、酒、音樂都有，但唔可以見到人。
In the first year, he was lonely and played the piano day and night.=第一年，佢好孤獨，日日夜夜彈琴。
Then the music stopped, and he began to read: languages, history, religion, science, hundreds and hundreds of books.=後來琴聲停咗，佢開始睇書：語言、歷史、宗教、科學，成幾百本。`, `
Fifteen years went by. The banker had lost most of his fortune, and he could no longer afford to pay.=十五年過去，銀行家輸咗大半身家，已經俾唔起。
On the last night, he took a key and went into the little house with a terrible plan.=最後一晚，佢攞住條鎖匙，帶住一個可怕嘅計劃入去細屋。
A thin old man was asleep at the table. He was only forty. In front of him, there was a letter.=一個又瘦又老嘅人伏喺枱瞓著咗，其實佢先四十歲。佢面前有封信。`, `
"Your books have shown me the whole world," it said, "and now I know what your money is worth. I do not want it."=「你啲書令我見到成個世界，」信入面寫：「而家我知道你啲錢值幾多。我唔要。」
"To prove it, I shall leave five hours early and lose."=「為咗證明，我會早五個鐘走，輸咗佢。」
The banker kissed the sleeping man on the head and went home, crying. In the morning, the room was empty.=銀行家錫咗一下瞓緊嗰個人個頭，喊住返屋企。第二朝，間房空晒。`],
    q: [['佢哋賭乜？', '律師可唔可以喺一間房留十五年', '邊個有錢啲', '邊個識彈琴'], ['銀行家最後一晚點解入去？', '佢俾唔起錢，諗住害佢', '想同佢傾偈', '想借本書'], ['律師點解唔要錢？', '讀完書，覺得錢唔算得係乜', '佢已經好有錢', '佢驚銀行家']] },

  { id: 'd19', lv: 3, en: 'Words That Do Not Travel', zh: '翻譯唔到嘅字', c: 'teal', em: 'words', p: [`
Every language has words that refuse to travel.=每種語言都有啲唔肯出門嘅字。
You can explain them, but you need a whole sentence, and even then something is lost on the way.=你解釋到，但要成句先講得完，而且中途總會漏咗啲嘢。
They are my favourite souvenirs, because nobody can take them off you at the airport.=佢哋係我最鍾意嘅手信，因為喺機場冇人收得走。`, `
Take the Japanese word "komorebi": the light that comes down through the leaves of a tree.=例如日文「木漏れ日」：由樹葉中間漏落嚟嘅光。
English speakers have seen it all their lives, but they never gave it a name.=講英文嘅人成世人都見到，但從來冇幫佢起過名。
Once you know the word, you start to notice it everywhere.=你一識咗呢個字，就會周圍都留意到。`, `
Danish has "hygge", which is not a thing but a feeling: candles, thick socks, old friends and nowhere to go.=丹麥文有「hygge」，唔係一樣嘢，係一種感覺：蠟燭、厚襪、老朋友，冇地方要去。
In a country where winter days are short and dark, it is less a luxury than a way to survive.=喺一個冬天又短又黑嘅國家，呢樣嘢與其話係奢侈，不如話係生存方法。`, `
Portuguese speakers talk about "saudade", a deep, sweet sadness for someone or something that is gone.=講葡萄牙文嘅人會講「saudade」：對已經冇咗嘅人或者事，一種又深又甜嘅掛念。
It is not simply missing a person. It is being glad that there was somebody to miss.=唔單止係掛住一個人，而係慶幸有過一個值得掛住嘅人。`, `
Does this mean that we can never understand one another? I would argue the opposite.=咁係咪代表我哋永遠明白唔到對方？我會話啱啱相反。
I had felt every one of these things before I learned the words.=未識呢啲字之前，呢啲感覺我全部都有過。
The words were new, but the feelings were already mine; they had merely been waiting for a name.=啲字係新嘅，但啲感覺早就係我嘅，佢哋只不過等緊一個名。`],
    q: [['komorebi 係指乜？', '由樹葉漏落嚟嘅光', '一種樹', '夏天嘅風'], ['hygge 係點樣嘅感覺？', '同老朋友暖暖哋咁坐低', '一個人好悶', '趕時間'], ['作者最後想講乜？', '字唔同，但感覺人人都有', '外語好難學', '唔好翻譯']] },

  { id: 'd20', lv: 3, en: 'Happy Accidents', zh: '好彩整錯咗', c: 'red', em: 'spark', p: [`
In 1968, an American scientist called Spencer Silver was trying to make a very strong glue.=1968 年，美國科學家 Spencer Silver 想整一種好強力嘅膠水。
What he got was the opposite: a glue so weak that you could pull it off with one finger.=點知整咗相反嘅嘢：弱到一隻手指就撕得開。
Nobody at his company could think of a use for it, but he did not throw it away.=公司冇人諗到有乜用，但佢冇掉。`, `
Six years later, a colleague, Art Fry, was having trouble in church.=六年後，同事 Art Fry 喺教會遇到個煩惱。
The small pieces of paper in his song book kept falling out.=佢夾喺歌書入面嘅紙仔成日跌出嚟。
Then he remembered the weak glue. In 1980, the little yellow notes went on sale all over America.=佢記起嗰種弱膠水。1980 年，黃色便利貼喺全美國開售。`, `
Another happy accident had happened in 1945.=1945 年仲有另一次好彩嘅意外。
An engineer called Percy Spencer was standing next to a machine that was made for radar when he noticed that the chocolate in his pocket had melted.=工程師 Percy Spencer 企喺一部雷達用嘅機器隔籬，發現袋入面嘅朱古力溶咗。
Others might have been annoyed about their trousers. He sent someone out for popcorn.=換轉第二個人，可能只會嬲條褲污糟咗，佢就叫人去買爆谷。`, `
The popcorn jumped all over the room. The next day, he tried an egg, which blew up in somebody's face.=啲爆谷彈到周圍都係。第二日佢試隻蛋，爆到人一面都係。
That was the beginning of the microwave oven.=微波爐就係咁樣開始。
The first ones were as tall as a man, and they weighed more than three hundred kilos.=最早嗰啲同人一樣高，重過三百公斤。`, `
Were these men simply lucky? Not entirely.=佢哋純粹好彩？又唔係完全係。
Plenty of people had stood next to that machine, and plenty of glue had failed.=企過喺嗰部機隔籬嘅人好多，整失敗嘅膠水亦好多。
The difference is that when something went wrong, they did not only ask "How do I fix this?" They also asked "What is this good for?"=分別在於，出咗錯嗰陣，佢哋唔止問「點樣整返好？」，仲會問「咁呢樣嘢有乜用？」`],
    q: [['Silver 本來想整乜？', '好強力嘅膠水', '黃色紙仔', '歌書'], ['Percy Spencer 點樣發現微波嘅用途？', '袋入面嘅朱古力溶咗', '隻蛋爆咗', '人哋話佢知'], ['作者覺得佢哋同人哋有乜唔同？', '出錯會問「有乜用」', '特別好彩', '讀書多']] },
  /* ───── 第十版：多對話，學完「真聲音」啱睇 ───── */
  { id: 'b21', lv: 1, en: 'Wrong Number', zh: '打錯電話', c: 'teal', em: 'phone', p: [`
The phone rang at seven o'clock.=七點鐘，電話響。
"Hi! Is that Sunny Pizza?" a man asked.=「喂！係咪 Sunny 薄餅？」有個男人問。
"No, it isn't," said Mrs Lam. "You've got the wrong number."=「唔係呀，」林太話：「你打錯喇。」`, `
At half past seven, it rang again.=七點半又響。
"Two large pizzas, please!"=「兩個大薄餅，唔該！」
"I'm not a pizza shop," said Mrs Lam. "I'm an old lady in my kitchen."=「我唔係薄餅舖，」林太話：「我係個喺廚房入面嘅阿婆。」`, `
The next night, nine people called.=第二晚，有九個人打嚟。
The last voice was slow and quiet.=最後嗰把聲又慢又細。
"One small pizza, please. It's my birthday, and I'm on my own."=「一個細薄餅，唔該。今日我生日，得我一個人。」`, `
Mrs Lam looked at her oven.=林太望住佢個焗爐。
She had never made a pizza in her life.=佢一世人未整過薄餅。
"Give me an hour," she said. "What's your address?"=「俾一個鐘我，」佢話：「你地址係乜？」`, `
Old Mr Fong opened his door.=方伯打開門。
The pizza had an egg on it, and some fish, and one candle.=個薄餅上面有隻蛋、有啲魚，仲有一支蠟燭。
"This isn't from Sunny Pizza, is it?" he asked.=「呢個唔係 Sunny 薄餅整嘅，係咪？」佢問。
"No," said Mrs Lam. "It's better. Now, are you going to let me in?"=「唔係，」林太話：「呢個正啲。喂，你俾唔俾我入嚟先？」`],
    q: [['啲人點解打俾林太？', '以為佢係薄餅舖', '想識佢', '佢開咗間舖'], ['最後嗰個人點解特別？', '生日，得自己一個', '叫得最多', '講粗口'], ['個薄餅係邊個整？', '林太', 'Sunny 薄餅', '方伯自己']] },

  { id: 'b22', lv: 1, en: 'Stuck in the Lift', zh: '困𨋢', c: 'plum', em: 'lift', p: [`
Every day, Leo and Mr Au took the same lift.=Leo 同歐先生日日搭同一部𨋢。
"Morning," said Leo.=「早晨，」Leo 話。
"Morning," said Mr Au.=「早晨，」歐先生話。
They said nothing else for three years.=三年嚟，佢哋冇講過第二句。`, `
One Monday, the lift stopped between two floors.=有個星期一，部𨋢停咗喺兩層中間。
"Oh no," said Leo.=「弊喇，」Leo 話。
"Don't worry," said Mr Au. "They'll be here in ten minutes."=「唔使擔心，」歐先生話：「佢哋十分鐘就到。」`, `
They weren't there in ten minutes.=十分鐘過咗，冇人嚟。
Mr Au sat down on the floor and opened his bag.=歐先生坐喺地下，打開個袋。
"Want half my sandwich?" he asked.=「要唔要半份三文治？」佢問。`, `
They talked about food, and then about football.=佢哋傾食嘢，跟住傾足球。
"You're a Harbour Rovers fan? No way! Me too!"=「你係 Harbour Rovers 球迷？唔係啩！我都係呀！」
"Did you see the match on Saturday?"=「你有冇睇星期六嗰場？」`, `
An hour later, the door opened.=一個鐘之後，門開咗。
"Sorry about the wait," said the worker.=「唔好意思，要你哋等，」個工人話。
Leo and Mr Au looked at each other.=Leo 同歐先生對望咗一眼。
"Could you give us five more minutes?" they said.=「可唔可以俾多五分鐘我哋？」佢哋話。`],
    q: [['頭三年佢哋日日講乜？', '淨係「早晨」', '足球', '天氣'], ['歐先生分咗乜俾 Leo？', '半份三文治', '張報紙', '支水'], ['佢哋點解唔想出去住？', '傾得好開心', '驚黑', '唔想返工']] },

  /* ───── 連載：五樓 C 座 ───── */
  { id: 'h1', lv: 2, sr: 'flat', ch: 1, en: 'The Spare Room', zh: '五樓 C 座 一：空房', c: 'forest', em: 'fdoor', p: [`
Ivy had a spare room and not much money, so she put up an advert.=Ivy 有間空房，又冇乜錢，於是貼咗張廣告出嚟。
The first person brought a drum.=第一個人帶住個鼓嚟。
"I only play at night," he said.=「我淨係夜晚先打，」佢話。
"Thanks for coming," said Ivy.=「多謝你嚟，」Ivy 話。`, `
The second one looked in the fridge before she looked at the room.=第二個人未睇房，就睇咗雪櫃先。
"Is this cheese yours or ours?" she asked.=「呢嚿芝士係你嘅定係我哋嘅？」佢問。
"It's mine," said Ivy, and shut the door.=「係我嘅，」Ivy 話完就閂咗度門。`, `
Then Max turned up, with one bag and a plant.=跟住 Max 嚟到，得一個袋同一盆植物。
"I don't smoke, I don't sing, and I wash my own plates," he said.=「我唔食煙、唔唱歌，自己碗自己洗，」佢話。
"That sounds too good to be true," said Ivy. "What's the bad news?"=「好到唔似真，」Ivy 話：「壞消息係乜？」`, `
Max looked at his shoes.=Max 望住自己對鞋。
"Well, I sort of talk in my sleep."=「咁……我有少少會講夢話。」
"How bad is it?"=「有幾犀利？」
"I've no idea. I'm always asleep."=「我唔知呀，我次次都瞓著咗。」`, `
He moved in that weekend.=嗰個週末佢搬咗入嚟。
At three in the morning, Ivy heard his voice through the wall.=凌晨三點，Ivy 隔住道牆聽到佢把聲。
It was slow and very clear.=好慢，但係好清楚。
"Look behind the fridge," it said.=佢話：「睇吓雪櫃後面。」`],
    q: [['Ivy 點解出租間房？', '冇乜錢', '驚寂寞', '想搬走'], ['Max 有乜壞消息？', '會講夢話', '夜晚打鼓', '唔洗碗'], ['凌晨三點 Max 講咗乜？', '叫人睇雪櫃後面', '叫救命', '話肚餓']] },

  { id: 'h2', lv: 2, sr: 'flat', ch: 2, en: 'Behind the Fridge', zh: '五樓 C 座 二：雪櫃後面', c: 'forest', em: 'fdoor', p: [`
"I said what?" asked Max at breakfast.=「我講咗乜話？」Max 食早餐嗰陣問。
"You told me to look behind the fridge."=「你叫我睇吓雪櫃後面。」
"That's weird. I don't even know what's behind the fridge."=「奇怪喎，我都唔知雪櫃後面有乜。」`, `
"Neither do I," said Ivy. "Shall we?"=「我都唔知，」Ivy 話：「睇唔睇？」
They pulled the fridge out from the wall.=佢哋將雪櫃拉離道牆。
There was dust, a spoon and an old blue sock.=有塵、有隻匙羹，仲有隻舊藍襪。`, `
"Well, that was a waste of time," said Max.=「唉，嘥晒時間，」Max 話。
"Hang on," said Ivy. "What's that?"=「等等，」Ivy 話：「嗰樣係乜？」
Something small was shining in a hole in the wall.=牆上有個窿，入面有樣細細嘅嘢閃吓閃吓。
It was a key.=係條鎖匙。`, `
It was no longer than a finger, and it had a flower on the end.=佢長過手指少少都冇，尾端有朵花。
They tried every door and every box in the flat.=佢哋試晒屋入面每度門、每個盒。
Nothing opened.=冇一樣打得開。
"Maybe you can ask yourself tonight," said Ivy.=「不如你今晚問吓自己，」Ivy 話。`, `
At three in the morning, she was sitting outside his room with a pen.=凌晨三點，佢揸住支筆坐喺佢間房門口。
"What's the key for?" she whispered.=「條鎖匙做乜用？」佢細細聲問。
For a while, there was nothing.=靜咗一陣。
Then the slow voice said, "It isn't for a door."=跟住嗰把慢吞吞嘅聲話：「佢唔係開門用嘅。」`],
    q: [['雪櫃後面搵到乜有用嘅嘢？', '一條細鎖匙', '一隻襪', '一筆錢'], ['條鎖匙開到屋企邊樣嘢？', '冇一樣', '大門', '雪櫃'], ['第二晚把聲話乜？', '唔係開門用', '擺返低佢', '唔好再問']] },

  { id: 'h3', lv: 2, sr: 'flat', ch: 3, en: 'The Man Downstairs', zh: '五樓 C 座 三：樓下個伯伯', c: 'forest', em: 'fdoor', p: [`
"Not for a door," said Max. "Then what? A car? A bike?"=「唔係開門，」Max 話：「咁係乜？車？單車？」
"With a flower on it? I don't think so."=「上面有朵花喎？我覺得唔係。」
"We could ask Mr Grey in 4C. He's been here for ever."=「可以問吓四樓 C 座嘅 Grey 先生，佢住咗好耐好耐。」`, `
Mr Grey opened the door and looked at the key.=Grey 先生開門，望住條鎖匙。
He did not say a word.=佢一句都冇講。
Then he had to sit down.=跟住佢要坐低。
"Where did you find that?" he asked at last.=「你哋喺邊度搵到？」佢最後問。`, `
"Behind our fridge," said Ivy.=「我哋雪櫃後面，」Ivy 話。
"My wife used to live in your flat," he said.=「我太太以前住你哋嗰層，」佢話。
"That was before she was my wife. I lived here, and she lived up there."=「嗰陣佢仲未係我太太。我住呢度，佢住上面。」`, `
"I made her a clock," said Mr Grey.=「我整咗個鐘俾佢，」Grey 先生話。
"You have to turn a key in the back, or it stops."=「要用鎖匙喺後面上鏈，唔係就會停。」
He pointed to the wall. The clock said three.=佢指住道牆。個鐘停咗喺三點。
"We lost the key when she moved down here. We looked everywhere."=「佢搬落嚟嗰陣，我哋唔見咗條鎖匙。周圍都搵過。」`, `
"When was that?" asked Max.=「幾時嘅事？」Max 問。
"Forty-one years ago."=「四十一年前。」
"And your wife?"=「咁你太太呢？」
Mr Grey smiled. "Oh, she's at the shops. She'll be back any minute."=Grey 先生笑咗：「哦，佢去咗買餸，就返㗎喇。」`],
    q: [['Grey 太太以前住喺邊？', '五樓 C 座', '第二條街', '四樓 C 座'], ['條鎖匙做乜用？', '幫個鐘上鏈', '開大門', '開信箱'], ['Grey 太太而家喺邊？', '去咗買餸', '過咗身', '搬走咗']] },

  { id: 'h4', lv: 2, sr: 'flat', ch: 4, en: 'Three in the Morning', zh: '五樓 C 座 四：凌晨三點', c: 'forest', em: 'fdoor', p: [`
Mrs Grey came in with two heavy bags.=Grey 太太拎住兩大袋嘢入嚟。
"Who are these young people, and why is my husband crying?"=「呢兩個後生仔係邊個？我老公做乜喊緊？」
Ivy held up the key.=Ivy 舉高條鎖匙。
Mrs Grey dropped the eggs.=Grey 太太跌咗啲蛋。`, `
She turned the key in the back of the clock herself.=佢親手喺鐘後面上鏈。
Tick. Tick. Tick.=滴答、滴答、滴答。
"Well, I never," she said. "It still works."=「真係估唔到，」佢話：「仲行得喎。」`, `
"But how did you know where to look?" asked Mr Grey.=「但你哋點知去邊度搵？」Grey 先生問。
"Max told me," said Ivy. "He talks in his sleep."=「Max 話我知，」Ivy 話：「佢會講夢話。」
Mrs Grey started to laugh.=Grey 太太笑咗出嚟。`, `
"So does he!" she said, and pointed at her husband.=「佢都係呀！」佢指住老公話。
"Every night, at three o'clock, for forty-one years!"=「四十一年嚟，每晚三點！」
"His bed is right under yours. You must have heard him through the floor."=「佢張床就喺你張床正下面。你一定係隔住地板聽到佢講。」`, `
Max went red.=Max 塊面紅晒。
"So I just said what he said?"=「即係我淨係跟住佢講？」
"In other words," said Ivy, "I've got two people talking all night, and only one of them pays rent."=「換句話講，」Ivy 話：「成晚有兩個人喺度講嘢，但得一個有交租。」`],
    q: [['Grey 太太見到條鎖匙點反應？', '跌咗啲蛋', '好嬲', '話唔識'], ['Max 點解識講啲嘢？', '瞓著聽到樓下講', '佢睇過信', 'Ivy 教佢'], ['邊兩個人會講夢話？', 'Max 同 Grey 先生', 'Ivy 同 Max', 'Grey 夫婦']] },

  { id: 'd21', lv: 3, en: 'The Babies Who Found the Words', zh: '識拆字嘅 BB', c: 'blue', em: 'ear', p: [`
When you read, there is a small space between the words.=睇書嗰陣，字同字之間有個細細嘅空位。
When you listen, there isn't.=聽嗰陣就冇。
People don't stop after every word. They pour out one long line of sound.=人唔會講完一個字就停，佢哋係倒一條長長嘅聲出嚟。
So how does anyone know where one word ends and the next one begins?=咁點樣知一個字喺邊度完，下一個字喺邊度開始？`, `
In 1996, three scientists in the United States asked some experts: babies.=1996 年，美國三個科學家搵咗一班專家嚟問：BB。
The babies were only eight months old.=啲 BB 得八個月大。
They could not talk, and nobody could explain the rules to them.=佢哋未識講嘢，亦冇人可以同佢哋解釋規則。`, `
The babies heard a computer voice for just two minutes.=BB 聽咗一把電腦聲，得兩分鐘。
It said four made-up words again and again, with no stops: "bidakupadotigolabubidaku".=把聲不停重複四個作出嚟嘅字，中間完全冇停：「bidakupadotigolabubidaku」。
It meant nothing at all. It was only sound.=完全冇意思，淨係聲音。`, `
But some sounds always came together.=不過有啲聲永遠一齊出現。
After "bi" there was always "da", and after "da" there was always "ku".=「bi」後面一定係「da」，「da」後面一定係「ku」。
After "ku", almost anything could happen.=「ku」後面就差唔多乜都得。`, `
Later, the babies heard the "words" again, and some new mixes.=之後，BB 再聽返嗰啲「字」，同埋一啲新砌嘅。
They listened longer to the new ones.=佢哋聽新嗰啲聽得耐啲。
In other words, the old ones were already boring. The babies knew them.=換句話講，舊嗰啲已經悶喇，BB 識咗。`, `
The good news is that your ears can still do this.=好消息係，你對耳仲做得到。
You don't need to catch every sound. You need to hear the same pieces many times.=你唔使聽到每個音，你要將同一啲「碎件」聽好多次。
"I'm gonna", "do you wanna", "a cup of": at first they're noise.=「I'm gonna」「do you wanna」「a cup of」：初初係噪音。
Then, one day, they're words.=然後有一日，佢哋就變咗做字。`],
    q: [['聽嘢難過睇書，因為咩？', '字同字之間冇空位', '人講得細聲', '字比較深'], ['BB 靠乜拆到啲字出嚟？', '邊啲聲永遠一齊出現', '有人解釋規則', '睇住張圖'], ['作者想你點樣練耳？', '同一啲碎件聽好多次', '每個音都要聽到', '背晒啲規則']] },

  { id: 'd22', lv: 3, en: 'The Story of OK', zh: 'OK 嘅故事', c: 'ochre', em: 'okb', p: [`
It may be the best-known word in the world.=佢可能係全世界最多人識嘅字。
You can say it in Tokyo, in Paris or on a small island, and people will understand.=喺東京、巴黎或者一個小島講，人哋都會明。
But where does "OK" come from?=但係「OK」由邊度嚟？`, `
The answer is a joke, and not a very good one.=答案係一個笑話，仲要唔係好好笑。
In the 1830s, young people in Boston liked to spell things wrong for fun.=1830 年代，波士頓啲後生仔鍾意故意串錯字嚟玩。
"All correct" became "oll korrect", and then just "o.k."=「All correct」變咗「oll korrect」，之後得返「o.k.」。`, `
A newspaper in Boston printed it on 23 March 1839.=1839 年 3 月 23 日，波士頓一份報紙將佢印咗出嚟。
Most jokes like this were dead within a year or two.=呢類笑話多數一兩年就冇人講。
OK should have died too.=OK 本來都應該咁樣消失。`, `
Then it got lucky.=不過佢行運。
In 1840, a man called Martin Van Buren wanted to be president for a second time.=1840 年，有個叫 Martin Van Buren 嘅人想再做一任總統。
He came from a town called Kinderhook, so his friends called him "Old Kinderhook": OK for short.=佢嚟自一個叫 Kinderhook 嘅鎮，所以朋友叫佢做「Old Kinderhook」，簡稱 OK。
He lost, but the word won.=佢輸咗，但呢個字贏咗。`, `
Later, people who sent messages along wires needed a short way to say "I've got it".=之後，用電線傳訊息嘅人需要一個短嘅方法講「收到」。
Two letters were perfect.=兩個字母就啱晒。
So OK travelled along the railways, from one side of the country to the other.=於是 OK 沿住鐵路，由國家一邊去到另一邊。`, `
Today, OK can mean "yes", "I see", "not bad", or "let's move on".=今日，OK 可以係「好」「明白」「唔錯」或者「講下一樣」。
It depends on how you say it.=睇你點講。
A quick "OK!" is happy. A long, slow "OKaaay" usually isn't.=快快一聲「OK！」係開心；拖長嘅「OKaaay」通常就唔係。
Not bad for a bad joke, is it?=一個爛笑話做到咁，都算唔錯啦，係咪？`],
    q: [['OK 最初點嚟？', '故意串錯字嘅笑話', '一個人名', '一隻船'], ['Van Buren 點樣幫到 OK？', '佢花名都係 OK', '佢發明呢個字', '佢贏咗選舉'], ['拖長嘅「OKaaay」通常代表咩？', '唔係咁開心', '好興奮', '聽唔到']] },

  /* ── 第十一版：覆訊息、多謝、投訴、寫信 ── */
  { id: 'b23', lv: 1, en: 'The Wrong Group', zh: '發錯群組', c: 'teal', em: 'grpb', p: [`
Raymond is on the bus. He takes out his phone.=Raymond 喺巴士上，佢拎電話出嚟。
He types a message to his wife.=佢打個訊息俾老婆。
"Hi, my little dumpling. I miss you. Please buy milk."=「喂，我嘅小餃子。掛住你呀。麻煩買奶。」`, `
He presses "send". Then he looks again.=佢撳咗「傳送」，跟住再望一望。
Oh no. It is not his wife.=弊，唔係佢老婆。
It is the office group. There are forty people in it.=係公司群組，入面有四十個人。`, `
His face is red. The phone goes ping, ping, ping.=佢塊面紅晒。電話叮、叮、叮咁響。
"What kind of milk?" writes Grace.=Grace 寫：「邊隻奶？」
"I miss you too," writes his boss.=佢老細寫：「我都掛住你。」`, `
Raymond walks into the office. Everyone is quiet.=Raymond 行入公司，個個都好靜。
There are nine boxes of milk on his desk.=佢張枱有九盒奶。
A small card says: "From your dumplings."=有張細咭寫住：「你啲餃子敬上。」`, `
That night, he tells his wife. She laughs for ten minutes.=嗰晚佢話俾老婆聽，佢笑咗十分鐘。
Then she asks, "So where is the milk?"=跟住佢問：「咁啲奶呢？」`],
    q: [['Raymond 做錯咗乜？', '訊息發錯去公司群組', '唔記得買奶', '搭錯巴士'], ['同事點樣同佢玩？', '放九盒奶喺佢張枱', '唔同佢講嘢', '叫佢煮餃子'], ['最後佢老婆問乜？', '啲奶喺邊', '邊個係 Grace', '幾點返屋企']] },

  { id: 'b24', lv: 1, en: 'One Card a Day', zh: '一日一張咭', c: 'wine', em: 'tycard', p: [`
Mrs Yuen is seventy. She has a box of old cards.=阮太七十歲，佢有一盒舊咭。
The cards say "Thank You". There are thirty of them.=啲咭寫住「多謝」，一共三十張。
"I will write one a day," she says.=佢話：「我一日寫一張。」`, `
On the first day, she writes to the bus driver.=第一日，佢寫俾巴士司機。
"Thank you for waiting when I walk slowly."=「多謝你喺我行得慢嗰陣等我。」
He puts the card in the front window.=佢將張咭放喺車頭玻璃。`, `
She writes to the baker, the nurse and the boy next door.=佢寫俾麵包師傅、護士同隔籬個男仔。
She writes to a teacher from fifty years ago.=佢寫俾五十年前嘅老師。
Some people call her. Some people cry.=有啲人打電話俾佢，有啲人喊。`, `
On the last day, there is one card left.=最後一日，得返一張咭。
She does not know who to write to.=佢唔知寫俾邊個好。
Then she hears something fall through the door.=跟住佢聽到有嘢由門口跌入嚟。`, `
It is a card. It says, "Thank you for your card."=係一張咭，寫住：「多謝你張咭。」
There are twenty-nine names inside.=入面有二十九個名。`],
    q: [['阮太每日做乜？', '寫一張多謝咭', '搭巴士', '買一張咭'], ['佢多謝巴士司機乜？', '佢行得慢，司機等佢', '司機送咭俾佢', '車費平咗'], ['最後邊個寫咭俾佢？', '收過咭嗰啲人', '佢個仔', '郵差']] },

  { id: 'j1', lv: 2, sr: 'letters', ch: 1, en: 'The Letter Writer 1: The Table by the Stairs', zh: '寫信檔 一：樓梯口張枱', c: 'ochre', em: 'quill', p: [`
There is a small table by the stairs of the old market.=舊街市樓梯口有張細枱。
On it there is a lamp, a pen and a sign: "Letters written here."=上面有盞燈、一枝筆同一個牌：「代寫書信」。
Behind it sits Mr Pang. He is eighty-one.=枱後面坐住彭先生，佢八十一歲。`, `
Nina finds him on a rainy Tuesday. She has lost her job, and she needs a letter to get a new one.=Nina 喺一個落雨嘅星期二搵到佢。佢冇咗份工，需要一封求職信。
"Can you write that I am the best?" she asks.=佢問：「你可唔可以寫我係最好嗰個？」
"No," says Mr Pang. "Everyone writes that. Tell me one true thing you did."=彭先生話：「唔得，個個都咁寫。講一件你真係做過嘅事俾我聽。」`, `
Nina thinks. "One night the lift broke, and I carried an old man's shopping up nine floors."=Nina 諗咗諗：「有一晚升降機壞咗，我幫一個伯伯抬啲嘢上九樓。」
Mr Pang smiles and starts to write.=彭先生笑一笑，開始寫。
The letter is only six lines long.=封信得六行。`, `
A week later, Nina comes back with oranges.=一個星期後，Nina 帶咗橙返嚟。
"I got the job," she says. "It starts next month. Until then, can I sit here and learn?"=佢話：「我搵到工喇，下個月先開始。咁之前，我可唔可以坐喺度學嘢？」
Mr Pang moves his chair a little to the left.=彭先生將張櫈向左移咗少少。`],
    q: [['彭先生做咩工？', '幫人寫信', '賣生果', '修理升降機'], ['佢點解唔肯寫「最好」？', '個個都咁寫，要寫真事', '佢唔識寫', 'Nina 唔夠錢'], ['Nina 返嚟想做乜？', '跟佢學寫信', '攞返錢', '賣橙']] },

  { id: 'j2', lv: 2, sr: 'letters', ch: 2, en: 'The Letter Writer 2: The Angry Letter', zh: '寫信檔 二：嬲爆嘅信', c: 'ochre', em: 'quill', p: [`
A man runs up to the table. Water is falling from his hat.=一個男人跑到枱前，帽上面仲滴緊水。
"My landlord will not fix my roof," he shouts. "Write this: You are a thief and a pig!"=佢大叫：「我個業主唔肯整屋頂！你咁樣寫：你係賊，係豬！」
Nina picks up the pen. Mr Pang puts his hand on the paper.=Nina 拎起枝筆。彭先生將隻手放喺張紙上面。`, `
"We can write that," he says. "It will cost ten dollars, and it will feel very good.=佢話：「咁寫都得，收你十蚊，你會好爽。
But what do you want? A good feeling or a dry bed?"=不過你想要乜？爽一陣，定係一張乾嘅床？」
The man sits down. "A dry bed," he says quietly.=個男人坐低，細細聲話：「乾嘅床。」`, `
So they write about the date, the rain and the three buckets on the floor.=於是佢哋寫日期、場雨，同埋地下嗰三個水桶。
They write: "Please send someone before Friday."=佢哋寫：「請星期五之前派人嚟。」
There are no pigs in the letter.=封信入面冇豬。`, `
On Saturday, the man comes past with a big smile and dry shoes.=星期六，個男人行過，笑到見牙，對鞋乾爽晒。
"Now can we write about the pig?" he asks.=佢問：「而家可唔可以寫返隻豬呀？」
"Of course," says Mr Pang. "But we will not send it."=彭先生話：「當然得，不過我哋唔會寄。」`],
    q: [['個男人想要乜？', '業主整好屋頂', '養豬', '一頂新帽'], ['封信點解有用？', '寫清楚事實同日期', '鬧得夠狠', '寫得好長'], ['最後彭先生肯寫乜？', '鬧人嗰封，但唔寄', '多謝信', '求職信']] },

  { id: 'j3', lv: 2, sr: 'letters', ch: 3, en: 'The Letter Writer 3: Two Sisters', zh: '寫信檔 三：兩姊妹', c: 'ochre', em: 'quill', p: [`
Now Nina writes the short letters, and Mr Pang drinks his tea.=而家短信由 Nina 寫，彭先生飲茶。
One morning, an old woman in a green coat sits down.=有日朝早，一個著綠色褸嘅婆婆坐低。
"I want to say sorry to my sister," she says. "We have not talked for twenty years."=佢話：「我想同我妹妹講對唔住，我哋二十年冇講過嘢。」`, `
"What happened?" asks Nina.=Nina 問：「發生咩事？」
"I sold our mother's ring. I never told her why. I needed to pay the hospital."=「我賣咗阿媽隻戒指，但從來冇同佢講點解。我要俾醫院嘅錢。」
Nina writes it down, just like that. She does not add any beautiful words.=Nina 照樣寫低，冇加任何靚字眼。`, `
At four o'clock, another old woman comes. Her coat is blue, but her eyes are the same.=四點鐘，另一個婆婆嚟。佢件褸係藍色，但對眼一樣。
"I want to write to my sister," she says. "I said terrible things about a ring."=佢話：「我想寫信俾我家姐，我以前為咗隻戒指講咗好難聽嘅說話。」
Nina looks at Mr Pang. Mr Pang looks at his tea.=Nina 望住彭先生，彭先生望住杯茶。`, `
"We are not allowed to talk about other people's letters," he says slowly.=佢慢慢講：「我哋唔可以講人哋封信。」
"But the noodle shop upstairs is very good. A lady in a green coat eats there every day at five."=「不過樓上間麵舖好好食，有位著綠色褸嘅女士日日五點喺度食。」`],
    q: [['綠色褸婆婆想做乜？', '同妹妹道歉', '買返隻戒指', '去醫院'], ['點解話佢哋係兩姊妹？', '講緊同一隻戒指，對眼又一樣', '著同一件褸', 'Nina 識佢哋'], ['彭先生點樣幫佢哋？', '暗示佢去麵舖', '將封信俾佢睇', '叫佢走']] },

  { id: 'j4', lv: 2, sr: 'letters', ch: 4, en: 'The Letter Writer 4: The Last Letter', zh: '寫信檔 四：最後一封', c: 'ochre', em: 'quill', p: [`
The market is going to close. A new one will open across the road, with lights and lifts.=個街市就嚟閂門，對面會開個新嘅，有燈有升降機。
"There is no place for a table by the stairs," says Mr Pang. "They have no stairs."=彭先生話：「樓梯口張枱冇位擺喇，佢哋冇樓梯。」`, `
On the last day, nobody comes. Nina turns off the lamp.=最後一日，冇人嚟。Nina 熄咗盞燈。
"One more," says Mr Pang. "I want to write a letter, and my hands are tired. Will you do it?"=彭先生話：「仲有一封。我想寫封信，但對手攰喇。你幫我寫好嗎？」
Nina turns the lamp on again.=Nina 開返盞燈。`, `
"Dear friend," he says. "I sat here for fifty-two years, and I wrote for people who could not find the words.=佢話：「親愛嘅朋友：我喺度坐咗五十二年，幫搵唔到字眼嘅人寫信。
Then someone sat next to me, and I could not find mine. So here they are: thank you."=之後有個人坐喺我隔籬，輪到我自己搵唔到字眼。而家搵到喇：多謝你。」`, `
"Who is it for?" asks Nina. Her pen has stopped.=Nina 問：「寫俾邊個？」佢枝筆停咗。
"I don't know her address," says Mr Pang. "You had better keep it."=彭先生話：「我唔知佢地址，你收住佢好啲。」`, `
In the new market there is a small table by the lift.=新街市嘅升降機旁邊，有張細枱。
On it there is a lamp, a pen and a sign: "Letters written here, after 6 p.m."=上面有盞燈、一枝筆同一個牌：「代寫書信，下午六點後」。`],
    q: [['彭先生最後封信寫俾邊個？', 'Nina', '佢太太', '街市經理'], ['封信最想講乜？', '多謝', '對唔住', '我要加價'], ['故事最尾，邊個喺度寫信？', 'Nina，收工之後', '一部機', '兩姊妹']] },

  { id: 'd23', lv: 3, en: 'Merry Christmas, by Phone', zh: '第一個短訊', c: 'red', em: 'sms1', p: [`
Today, people send billions of messages every day.=今日，人類每日傳幾十億個訊息。
The first text message had only two words.=第一個手機短訊得兩個字。
It was sent on 3 December 1992, and it said "Merry Christmas".=佢喺 1992 年 12 月 3 日傳出，寫住「聖誕快樂」。`, `
The sender was Neil Papworth, a young engineer in England.=傳訊息嘅係英國一個年輕工程師 Neil Papworth。
He did not type it on a phone. Phones could not do that yet.=佢唔係喺電話度打，嗰陣嘅電話仲未做到。
He typed it on a computer and sent it to a man at a Christmas party.=佢喺電腦度打，傳俾一個喺聖誕派對嘅人。`, `
The man could read the message, but his phone could not send one.=對方睇到訊息，但佢部電話傳唔到。
If he wanted to say thank you, he had to call.=想講多謝，都要打電話。
So the first text message in history got no message back.=所以歷史上第一個短訊，冇短訊覆返佢。`, `
Why were text messages so short? The limit was 160 letters, and it came from a man with a typewriter.=點解短訊咁短？上限係 160 個字母，嚟自一個有部打字機嘅人。
In the 1980s, a German engineer, Friedhelm Hillebrand, sat at a typewriter and typed questions and sentences.=1980 年代，德國工程師 Friedhelm Hillebrand 坐喺打字機前面，打咗好多問題同句子。
He counted every letter and space. Almost all of them were shorter than 160.=佢數晒每個字母同空格，差唔多全部都短過 160。
That was enough, he thought.=佢諗：夠晒喇。`, `
Because messages were short, people invented a new way of writing: "c u l8r", "thx", "pls".=因為訊息短，啲人發明咗新寫法：「c u l8r」「thx」「pls」。
Some teachers were afraid that English would die.=有啲老師驚英文會死。
It did not. It only learned to travel light.=冇死到，佢只係學識咗輕裝上路。`],
    q: [['第一個短訊寫乜？', '聖誕快樂', '生日快樂', '你好'], ['點解冇短訊覆返？', '佢部電話傳唔到訊息', '佢冇睇到', '佢好嬲'], ['160 個字母嘅上限點嚟？', '有人數過，多數句子都夠用', '電話芒太細', '老師定嘅']] },

  { id: 'd24', lv: 3, en: 'The Oldest Complaint in the World', zh: '世界最舊嘅投訴信', c: 'plum', em: 'clay', p: [`
You buy something. It is not what they promised. You write an angry letter.=你買咗樣嘢，同佢哋講嘅唔一樣，你寫封嬲爆嘅信。
People have been doing this for almost four thousand years.=人類做呢件事，做咗差唔多四千年。`, `
The British Museum has a very old piece of clay.=大英博物館藏有一嚿好舊嘅泥板。
It is small enough to hold in your hand, and it is covered with tiny marks.=佢細到可以揸喺手，上面佈滿細細嘅刻痕。
It is a letter from about 1750 BC, from a city called Ur, in what is now Iraq.=係一封大約公元前 1750 年嘅信，嚟自烏爾城，即係今日嘅伊拉克。`, `
The writer was called Nanni. He was a customer, and he was not happy.=寫信嘅人叫 Nanni，佢係個客，而且好唔滿意。
He had sent money to a trader called Ea-nasir for good copper.=佢俾咗錢一個叫 Ea-nasir 嘅商人，買靚銅。
But the copper they showed his man was bad.=但佢哋俾佢個手下睇嘅銅好差。`, `
Nanni's letter sounds very modern.=Nanni 封信聽落好現代。
You promised me good copper, he says. You did not keep your promise.=佢話：你應承俾靚銅我，你冇守諾言。
You were rude to the man I sent. Who do you think I am?=你對我派去嘅人好冇禮貌。你當我係乜人？
From now on, I will choose the copper myself, in my own yard.=由而家開始，我會喺自己個院度親自揀。`, `
Did he get his money back? Nobody knows.=佢有冇攞返啲錢？冇人知。
But other angry letters to the same trader were found in the same house.=不過同一間屋，仲搵到其他人寫俾同一個商人嘅嬲信。
Perhaps he kept them all.=可能佢全部收埋晒。`, `
Empires have fallen since then. Languages have died.=之後，帝國倒咗，語言死咗。
But one bad seller is still famous, because one customer wrote it down.=但一個衰賣家到今日仲好出名，因為有個客寫低咗。`],
    q: [['封信投訴乜？', '啲銅好差', '間屋太貴', '泥板爛咗'], ['封信寫喺乜上面？', '泥板', '紙', '銅'], ['點解話 Ea-nasir 唔只得罪一個人？', '佢間屋仲有其他嬲信', '佢寫信道歉', '佢搬咗去倫敦']] },

  /* ───── 第十三版：第九程「細讀」嘅書 ───── */
  { id: 'b25', lv: 1, en: 'The Key Under the Frog', zh: '青蛙下面嘅鎖匙', c: 'green', em: 'frog', p: [`
Leo is going to feed his neighbour's cat.=Leo 要去餵鄰居嘅貓。
The neighbour is on holiday for a week.=鄰居去咗旅行一星期。
"The key is under the frog," she wrote.=佢寫住：「鎖匙喺青蛙下面。」`, `
Leo goes into the garden with a bag of cat food.=Leo 攞住一袋貓糧行入花園。
There is a green frog by the door. He lifts it. No key.=門口有一隻綠色嘅青蛙。佢攞起嚟，冇鎖匙。
Then he sees another frog. And another. And another.=跟住佢見到另一隻，又一隻，再一隻。`, `
There are four frogs in the garden, all made of stone.=花園入面有四隻青蛙，全部係石頭做嘅。
The second frog is very heavy. No key.=第二隻好重，冇鎖匙。
The third frog is full of rain. No key.=第三隻裝滿咗雨水，冇鎖匙。`, `
Only one frog is left. It sits by the little pond.=淨返一隻，坐喺細水池隔籬。
Leo puts out his hand. The frog looks at him.=Leo 伸出手，嗰隻青蛙望住佢。
It jumps into the water.=佢跳入咗水入面。`, `
There, on the wet stone, is the key.=鎖匙就喺嗰塊濕石頭上。
Leo laughs until the cat comes to the window.=Leo 笑個不停，連貓都行到窗邊睇。
"Thank you," he says to the pond.=「多謝。」佢對住水池講。`],
    q: [['Leo 去鄰居屋企做乜嘢？', '餵貓', '買青蛙', '種花'], ['花園入面有幾隻石頭青蛙？', '三隻，第四隻係真嘅', '四隻都係石頭', '一隻'], ['鎖匙喺邊度？', '真青蛙坐住嘅石頭上', '門口嗰隻下面', '喺貓嘅牀上']] },

  { id: 'b26', lv: 1, en: "My Father's List", zh: '爸爸嘅清單', c: 'ochre', em: 'todo', p: [`
My father writes a list every morning.=爸爸每日朝早都寫一張清單。
Fix the door. Buy eggs. Call the bank.=修門。買雞蛋。打電話俾銀行。
At night he draws a line through each one.=夜晚佢逐項劃走。`, `
When he was sixty-eight, he went into hospital.=佢六十八歲嗰年入咗醫院。
"Bring me a pen," he said.=「俾我一枝筆。」佢話。
He wrote a list in bed.=佢喺牀上寫清單。`, `
Drink water. Walk to the window. Be nice to the nurse.=飲水。行到窗邊。對護士好少少。
Each day the list got a little longer.=每日清單長咗少少。
Walk to the door. Walk to the lift.=行到門口。行到𨋢。`, `
Last week he came home.=上星期佢返屋企咗。
This morning I found his list on the kitchen table.=今日朝早，我喺廚房枱上見到佢嘅清單。
There was only one word on it.=上面得一個字。`, `
"Rest."=「休息。」
He was asleep in his chair, in the sun.=佢喺陽光入面，坐喺櫈上瞓着咗。
I took the pen and drew a line through it for him.=我攞起筆，替佢劃走咗。`],
    q: [['爸爸每日朝早做乜嘢？', '寫清單', '跑步', '打電話俾我'], ['喺醫院，佢嘅清單有乜嘢變化？', '每日長少少', '每日短少少', '冇清單'], ['最後一張清單寫乜嘢？', '休息', '買雞蛋', '去銀行']] },

  { id: 'u1', lv: 2, ch: 1, sr: 'house', en: 'Number 9', zh: '九號屋', c: 'wine', em: 'hou', p: [`
Clara Reed bought the cheapest house on Ferry Lane.=Clara Reed 買咗渡船巷最平嘅屋。
"It has good bones," said the estate agent. He did not say anything about the roof.=「佢骨架好。」地產經紀講。佢冇提屋頂。
She was responsible for everything now: the leaks, the loan and the mice.=而家一切都由佢負責：漏水、貸款，仲有老鼠。`, `
She measured the rooms, because the plan in the contract looked strange.=合約入面嘅平面圖有啲奇怪，所以佢量度咗每間房。
Outside, the house was eleven metres long. Inside, it was only nine.=出面睇，屋長十一米；入面得九米。
Two metres were missing.=唔見咗兩米。`, `
She knocked on the wall at the back of the bedroom.=佢敲咗敲瞓房後面嘅牆。
It did not sound like stone. It sounded like a drum.=聲唔好似石頭，好似一個鼓。
Under the old paint she found the shape of a door.=喺舊油漆下面，佢搵到一道門嘅形狀。`, `
It took her all afternoon to open it.=佢用咗成個下晝先打開。
The room behind it was small and completely black.=後面嘅房好細，完全漆黑。
A red lamp hung from the ceiling. There was a sink, a clock and a line with wooden pegs.=天花板掛住一盞紅燈，有一個洗手盆、一個鐘，仲有一條夾住木夾嘅繩。
On the line, one photograph was still hanging.=繩上仲掛住一張照片。`],
    q: [['Clara 點樣發現有間密室？', '入面比出面短兩米', '經紀話俾佢知', '老鼠帶佢去'], ['牆嘅聲好似乜嘢？', '鼓', '石頭', '鐘'], ['嗰個黑色嘅房以前好可能用嚟做乜嘢？', '沖曬照片', '養老鼠', '煮飯']] },

  { id: 'u2', lv: 2, ch: 2, sr: 'house', en: 'The Woman in the Mirror', zh: '鏡子入面嘅女人', c: 'wine', em: 'hou', p: [`
The photograph showed the ferry in a storm, with twenty frightened faces.=照片入面係暴風雨中嘅渡輪，仲有二十張驚慌嘅面。
It was the best picture Clara had ever seen.=嗰個係 Clara 見過最好嘅照片。
In the corner there was a mirror, and in the mirror, a woman with a camera.=角落有一面鏡子，鏡入面有一個攞住相機嘅女人。`, `
In a box under the sink there were six hundred more.=洗手盆下面嘅箱入面，仲有六百張。
Fishermen, weddings, children with no shoes. On the back, always the same two letters: E.V.=漁夫、婚禮、冇鞋嘅細路。背面成日同樣嘅兩個字母：E.V.。`, `
Clara asked at the library. She asked at the church.=Clara 去問圖書館，又去問教堂。
"Photographs?" said the oldest man in town. "That was Mr Voss. He had a shop."=「照片？」鎮上最老嘅人話，「嗰個係 Voss 先生，佢開過一間舖頭。」
"Did he have a wife?" asked Clara.=「佢有太太嗎？」Clara 問。`, `
"A sister," he said. "Edith. She swept the floor."=「有個妹妹，」佢話，「叫 Edith，佢負責掃地。」
Clara looked at the woman in the mirror again.=Clara 又睇咗睇鏡中嘅女人。
She was not holding a broom.=佢手上攞住嘅唔係掃帚。`],
    q: [['照片入面嘅鏡子照到乜嘢？', '攞住相機嘅女人', '一隻貓', 'Voss 先生'], ['老人家話 Edith 做乜嘢？', '掃地', '拍照', '開渡輪'], ['Clara 點解唔相信？', '鏡入面嘅人攞住相機', 'Edith 唔會寫字', '老人家唔記得咗名字']] },

  { id: 'u3', lv: 2, ch: 3, sr: 'house', en: 'Who Owns a Picture?', zh: '照片係邊個嘅？', c: 'wine', em: 'hou', p: [`
The local paper printed the picture of the storm.=地區報紙刊登咗暴風雨嗰張照片。
Two days later, a letter came from a lawyer.=兩日後，一封律師信嚟咗。
"The photographs belong to the family of Mr Voss," it said. "Please return them forthwith."=封信話：「照片屬於 Voss 先生嘅屋企人，請即刻還返。」`, `
Clara read her contract again, slowly, with a dictionary.=Clara 攞住字典，慢慢再睇一次合約。
"The house and everything therein," it said.=上面寫住：「屋同入面嘅一切。」
So the paper was hers. But a picture is more than paper.=所以紙係佢嘅。不過照片唔止係一張紙。`, `
"Whoever made them has the right to her name," said Clara.=「拍照嘅人，有權留低自己嘅名字。」 Clara 話。
"Can you prove who made them?" asked the lawyer.=「你可以證明係邊個拍嘅嗎？」律師問。
She could not. Not yet.=佢唔可以，暫時唔可以。`, `
That night the telephone rang.=嗰日夜晚，電話響咗。
"I am a nurse at Hill House," said a voice. "One of our patients saw the newspaper."=「我係山屋醫院嘅護士，」一個聲話，「我哋有個病人見到報紙。」
"She is ninety-six. She says the horizon is not straight, and it still makes her angry."=「佢九十六歲。佢話嗰條地平線拍歪咗，到而家仲喺嬲。」`],
    q: [['律師信要求乜嘢？', '還返照片', '買下屋', '道歉'], ['合約話 Clara 買咗乜嘢？', '屋同入面嘅一切', '得屋', '得照片'], ['電話入面講嘅病人好可能係邊個？', '拍照嘅人，Edith', '律師嘅媽媽', '地產經紀']] },

  { id: 'u4', lv: 2, ch: 4, sr: 'house', en: 'Six Lines', zh: '六行字', c: 'wine', em: 'hou', p: [`
Edith Voss was very small, and her eyes were very bright.=Edith Voss 個子好細，眼好亮。
"My brother sold them as his own," she said. "People did not buy pictures from girls."=「哥哥當係自己嘅作品嚟賣，」佢話，「嗰陣冇人會買女仔拍嘅照片。」
"So I built a room, and I kept the good ones."=「所以我做咗一間房，好嘅都留低嚟。」`, `
Clara gave her the picture of the storm.=Clara 將暴風雨嗰張照片交俾佢。
Edith turned it over and signed it, in the same thin letters.=Edith 將照片翻過嚟簽名，定係嗰樣幼細嘅字母。
The lawyer looked at the two signatures for a long time. Then he closed his bag.=律師望住兩個簽名，睇咗好耐，跟住合上公文包。`, `
In spring the town opened a small museum at Number 9.=春天，小鎮喺九號屋開咗一間細博物館。
Edith came in a wheelchair, wearing her best hat.=Edith 坐住輪椅嚟，戴住佢最好嘅帽。
She stopped in front of every photograph. "Too dark," she said. "Too dark. That one is not bad."=佢喺每張照片前面都停低：「太暗。太暗。呢張唔錯。」`, `
Today, if you look her up, you will find six lines.=今日，如果你查佢嘅名字，會搵到六行字。
"Edith Voss, a photographer from Ferry Lane, is best known for her pictures of the sea."=「Edith Voss，渡船巷嘅攝影師，以大海照片最出名。」
Clara wrote them herself. She counted every word.=嗰個係 Clara 親自寫嘅，每個字都數過。`],
    q: [['哥哥做咗乜嘢？', '將妹妹嘅照片當成自己嘅嚟賣', '燒掉照片', '教佢拍照'], ['律師點解合上公文包？', '簽名一樣，證明係佢拍嘅', '佢趕時間', '佢唔鍾意照片'], ['最後嗰六行字係乜嘢？', '百科入面嘅介紹', '一首詩', '合約']] },

  { id: 'd25', lv: 3, en: 'The Flower That Cost a House', zh: '一朵花，一間屋', c: 'plum', em: 'tulip', p: [`
In the 1630s, the Dutch fell in love with a flower.=1630 年代，荷蘭人愛上咗一種花。
The tulip was new in Europe, and no other flower had such strong colours.=鬱金香喺歐洲係新事物，冇其他花嘅顏色咁鮮豔。
The most wanted ones had stripes like flames. Nobody knew that a virus painted them.=最多人想要嘅，花瓣有火焰似嘅條紋。冇人知，嗰個係病毒「畫」出嚟嘅。`, `
A tulip grows from a bulb, and for most of the year the bulb is under the ground.=鬱金香由球莖長出嚟，而球莖一年大部分時間都喺泥土入面。
So people began to buy and sell promises: pay now, get your flower in summer.=所以啲人開始買賣承諾：而家應承價錢，夏天先攞花。
They met in taverns, and prices rose from week to week.=佢哋喺酒館見面，價錢一星期比一星期高。`, `
By the winter of 1636, some single bulbs cost more than a good house.=到咗 1636 年冬天，有啲球莖一個就貴過一間好屋。
Then, in February 1637, buyers suddenly stopped coming.=跟住喺 1637 年 2 月，買家突然唔嚟咗。
Within days, the promises were worth almost nothing.=幾日之內，嗰啲承諾差唔多一文唔值。`, `
You may have heard the rest: ruined families, and people jumping into canals.=之後嘅故事你可能聽過：家庭破產，有人跳入運河。
It is a wonderful story. It is also mostly untrue.=故事好精彩，不過大部分唔係真嘅。
The historian Anne Goldgar spent years reading the old papers.=歷史學家 Anne Goldgar 用咗多年睇舊文件。
She found only thirty-seven people who had paid more than 300 guilders for a bulb.=佢只搵到三十七個人，曾經用超過三百荷蘭盾買一個球莖。
She could not find one person who went bankrupt because of tulips.=佢搵唔到一個人係因為鬱金香而破產。`, `
Where did the story come from? In part, from jokes and songs that laughed at the buyers.=故事由邊度嚟？有一部分嚟自取笑買家嘅笑話同歌曲。
Two hundred years later, a popular book repeated them as facts.=二百年後，一本暢銷書將佢哋當成事實再講一次。
So the tulip teaches us two lessons.=所以鬱金香教我哋兩件事。
Do not pay a house for a flower. And do not believe a story only because it is good.=唔好用一間屋去買一朵花。都唔好因為故事好聽就相信佢。`],
    q: [['啲人喺酒館買賣乜嘢？', '夏天先攞到花嘅承諾', '新鮮嘅花', '屋'], ['歷史學家搵到乜嘢？', '冇人因鬱金香破產嘅紀錄', '好多人跳入運河', '一種新嘅鬱金香'], ['作者想提醒你乜嘢？', '故事好聽，唔等於係真嘅', '應該買鬱金香', '唔好去荷蘭']] },

  { id: 'd26', lv: 3, en: 'Please Wash Your Hands', zh: '請洗手', c: 'teal', em: 'basin', p: [`
In 1846, women in Vienna were afraid of one door.=1846 年，維都納嘅女人好驚一道門。
The big hospital had two clinics where babies were born.=嗰間大醫院有兩個產科病房。
In the first, about one mother in ten died of a fever. In the second, far fewer did.=喺第一個，大約每十個媽媽就有一個死於發燒；喺第二個，少得多。`, `
Everyone in the city knew it. Some women begged on their knees to be sent to the second.=全城都知。有啲女人跪落嚟，哀求去第二個。
A young doctor, Ignaz Semmelweis, could not sleep.=後生醫生 Ignaz Semmelweis 瞓唔着。
The food was the same. The beds were the same. What was different?=食物一樣，牀都一樣，有乜嘢唔同？`, `
In the second clinic there were only midwives. In the first there were doctors and students.=第二個得助產士；第一個有醫生同學生。
Every morning, the students cut open dead bodies to learn. Then they went to the mothers.=學生每日朝早解剖屍體嚟學習，跟住就去睇產婦。
In 1847 a friend of his was cut by a student's knife during that work, and died of the same kind of fever.=1847 年，佢一個朋友喺解剖時俾學生嘅刀割傷，都死於同一類發燒。
Now Semmelweis understood. The doctors were carrying death on their own hands.=Semmelweis 明白咗：係醫生自己嘅雙手帶嚟死亡。`, `
He put a bowl by the door and gave one order: wash your hands in this.=佢喺門口放咗一個盆，下咗一個命令：用呢個洗手。
It smelled terrible, and it hurt the skin. But within months, deaths fell to about two in a hundred.=水嘅氣味好難聞，仲傷皮膚。不過幾個月之內，死亡人數跌到大約一百人入面兩個。`, `
You would think that everyone thanked him. They did not.=你會以為人人都感謝佢。冇。
Nobody had heard of germs yet, and he could not explain why it worked.=嗰陣冇人聽過細菌，佢都解釋唔到點解有效。
Many doctors were insulted. A gentleman's hands, they said, are clean.=好多醫生覺得受辱。佢哋話，紳士嘅手係乾淨嘅。
He lost his job, and he died in 1865, almost forgotten.=佢唔見咗工作，1865 年過身，差唔多俾人遺忘。`, `
A few years later, science caught up with him.=幾年之後，科學終於追上咗佢。
Today his order hangs on the wall of every hospital in the world.=今日，佢嘅命令掛喺全世界每間醫院嘅牆上。
It is only four words long.=得四個英文字。`],
    q: [['第一個病房點解多人死？', '醫生嘅手帶嚟病菌', '食物唔好', '牀太少'], ['Semmelweis 叫醫生做乜嘢？', '洗手', '返屋企休息', '買新刀'], ['點解好多醫生唔聽佢嘅？', '佢解釋唔到原因，佢哋又覺得受辱', '冇水', '佢太老咗']] },

  /* ───── 第十四版：第十程「各行各業」嘅書 ───── */
  { id: 'b27', lv: 1, en: 'The Night Guard', zh: '夜更保安員', c: 'wine', em: 'sleeper', p: [`
Otto is a night guard at the art museum.=Otto 係藝術館嘅夜更保安員。
He walks from room to room with a small light.=佢攞住細電筒，行過一個又一間房。
It is a long job, and his feet hurt.=呢份工作好長，佢嘅腳好痛。`, `
In Room 7 there is a beautiful old chair.=七號房有一張靚嘅舊櫈。
There is a rope around it. A sign says: Do not sit.=櫈四周有圍繩。牌子寫住：請勿坐低。
Otto looks left. He looks right. Nobody.=Otto 睇吓左邊，睇吓右邊。冇人。`, `
"Only one minute," he says.=「只坐一分鐘。」佢話。
The chair is very soft.=櫈好軟。
When he opens his eyes, the sun is up.=佢張開眼時，太陽已經出嚟喇。`, `
There are twenty people in the room, and they are all looking at him.=房入面有二十個人，全部望住佢。
"Look at the hands!" says a woman. "They look so real."=「睇嗰雙手！」一個女人話，「睇嚟真係一樣。」
Otto does not move. He does not even breathe.=Otto 一動都唔動，連呼吸都停咗。`, `
At noon the room is empty, and he runs.=到咗中午，房冇人，佢拔腳就跑。
The next day there is a letter from the director.=第二日，館長寄嚟一封信。
"Everyone loved the sleeping man," it says. "Where did he go?"=信上寫住：「大家都好鍾意嗰個瞓着嘅男人。佢去咗邊度？」`],
    q: [['Otto 點解坐低？', '腳好痛', '想畫畫', '等人'], ['朝早嘅客人以為 Otto 係乜嘢？', '一件藝術品', '館長', '賊仔'], ['館長知嗰個男人係 Otto 嗎？', '唔知', '知，好嬲', '知，仲影咗相']] },

  { id: 'b28', lv: 1, en: 'The Smallest Rocket', zh: '最細嘅火箭', c: 'blue', em: 'brocket', p: [`
Mia made a rocket from an old bottle.=Mia 用一個舊樽做咗一枚火箭。
She put in water. She pushed in air.=佢倒入水，再打入空氣。
"Three, two, one," said Grandpa.=「三、二、一。」公公講。`, `
It went up with a loud noise. It went over the tree.=佢呼一聲升上去，飛過咗嗰棵樹。
Then it went the wrong way.=跟住佢飛錯咗方向。
It came down in Mr Hale's garden.=佢落咗喺 Hale 先生嘅花園入面。`, `
Mr Hale never smiled. He never gave back footballs.=Hale 先生從來唔笑，都從來唔將足球還俾人。
"I will make another one," said Mia.=「我再做一個啦。」 Mia 話。
But that night she could not sleep.=不過嗰晚佢瞓唔着。`, `
In the morning there was a box at the door.=朝早，門口有一個盒。
The rocket was inside. It had three new wings.=火箭喺入面，多咗三隻新翅膀。
There was a card, too, with a drawing and a lot of numbers.=仲有一張卡，上面有一幅圖同好多數字。`, `
"It needs less water," said the card. "I built big ones for thirty years."=卡上寫住：「水要少啲。大嘅嗰種，我造咗三十年。」
Mia looked over the wall. Mr Hale was looking at the sky.=Mia 望過圍牆。Hale 先生正望住天空。
"Three," he said. "Two."=「三，」佢話，「二。」`],
    q: [['火箭落咗喺邊度？', 'Hale 先生嘅花園', '樹上', '公公嘅車上'], ['盒入面嘅火箭有乜嘢唔同？', '多咗三隻新翅膀', '變成紅色', '冇咗水'], ['Hale 先生以前做乜嘢？', '造真火箭', '賣樽', '踢足球']] },

  { id: 'g1', lv: 2, ch: 1, sr: 'signal', en: 'Night Shift', zh: '夜更', c: 'navy', em: 'dish', p: [`
Iris Cole worked at the big telescope on Harrow Hill, from ten at night until six.=Iris Cole 喺哈羅山嘅大望遠鏡工作，由夜晚十點到朝早六點。
It did not take pictures. It listened.=佢唔係用嚟拍照，係用嚟聽嘅。
In nine years, it had never heard anything that surprised her.=九年嚟，佢從來冇聽到令佢意外嘅嘢。`, `
Stars make noise, but they never repeat themselves.=星星會發出聲，但係從來唔重複。
At 3.12 on a cold Tuesday, a line jumped on her screen.=一個凍嘅星期二，凌晨三點十二分，屏幕上嘅線跳咗一下。
Three long, two short. Three long, two short.=三長，兩短。三長，兩短。`, `
Then it stopped.=跟住就停咗。
Iris checked the cables. She checked the clock. She checked her coffee.=Iris 檢查電線，檢查時鐘，連咖啡都檢查咗。
"It must have been a plane," she said to the empty room.=「一定係飛機。」佢對住空房講。`, `
The next night she sat with a pen in her hand.=第二晚，佢手入面攞住筆坐住等。
At 3.12 the line jumped again.=三點十二分，嗰條線又跳咗。
Three long, two short. Three long, two short.=三長，兩短。三長，兩短。`],
    q: [['嗰個望遠鏡用嚟做乜嘢？', '聽太空嘅聲', '影星星嘅相', '睇天氣'], ['嗰個訊號點解唔好似星星？', '佢會重複', '佢太亮', '佢好大聲'], ['第二晚發生咗乜嘢事？', '同一時間，訊號又嚟咗', '訊號消失咗', '電線壞咗']] },

  { id: 'g2', lv: 2, ch: 2, sr: 'signal', en: 'Tell Nobody', zh: '唔好講出去', c: 'navy', em: 'dish', p: [`
Dr Finn, the director, read her notes twice.=館長 Finn 博士將佢嘅筆記睇咗兩次。
"Tell nobody," he said. "Not your mother. Not your cat."=「唔好話俾任何人，」佢話，「媽媽唔行，貓都唔行。」
By Friday, eleven people knew.=到咗星期五，已經有十一個人知。`, `
They made a list of everything it could be.=佢哋將所有可能都列出嚟。
It was not a plane, because no plane is that regular.=唔係飛機，因為冇飛機咁準時。
It was not a satellite, because satellites move. It was not the kitchen oven. They checked.=唔係衛星，因為衛星會移動。都唔係廚房嘅焗爐，佢哋查過咗。`, `
"So it might really be..." said the youngest one. He pointed at the ceiling.=「咁可能真係係……」最後生嘅嗰個講，手指住天花板。
Nobody laughed.=冇人笑。`, `
On Saturday night, Iris did one simple thing.=星期六夜晚，Iris 做咗一件簡單嘅事。
She turned the telescope away, to an empty part of the sky.=佢將望遠鏡轉開，對住天空中空無一物嘅一角。
At 3.12 the signal came again, just as strong.=三點十二分，訊號又嚟咗，一樣強。
It was not coming from the stars. It was coming from the valley.=佢唔係嚟自星星，係嚟自山谷。`],
    q: [['點解唔係衛星？', '衛星會移動', '衛星太貴', '衛星只喺日頭出現'], ['Iris 做咗乜嘢嚟測試？', '將望遠鏡轉開', '熄咗電源', '打電話俾警察'], ['佢發現咗乜嘢？', '訊號嚟自山谷', '訊號嚟自月球', '訊號係假嘅']] },

  { id: 'g3', lv: 2, ch: 3, sr: 'signal', en: 'Two Numbers', zh: '兩個數字', c: 'navy', em: 'dish', p: [`
"Three long, two short," Iris said to the old man in the library. "What does it mean?"=「三長兩短，」Iris 問圖書館嘅老人家，「係乜嘢意思？」
"In Morse code, that is the number eight," he said.=「喺摩斯密碼入面，嗰個係數字八。」佢話。
"So somebody is sending eight, eight."=「即係有人喺發八、八。」`, `
He took down a thin book from the days of ship radio.=佢攞下一本薄薄嘅書，係船用無線電時代嘅。
Operators were in a hurry, so they used numbers for things they said often.=發報員趕時間，常講嘅話就用數字代替。
Seventy-three meant "best wishes".=七十三係「祝好」。`, `
Iris put her finger on the next line.=Iris 嘅手指落咗喺下一行。
Eighty-eight meant "love and kisses".=八十八係「愛你，吻你」。
She read it three times.=佢睇咗三次。`, `
There was only one house in the valley with a wire on the roof.=山谷入面得一間屋，屋頂拉住一條電線。
It belonged to a Mr Aldous, who was eighty-four and lived alone.=屋主係 Aldous 先生，八十四歲，一個人住。
His light was on. It was ten past three in the morning.=佢嘅燈亮住。嗰陣係凌晨三點十分。`],
    q: [['三長兩短喺摩斯密碼係乜嘢？', '數字八', '字母 S', '求救'], ['「88」係乜嘢意思？', '愛你，吻你', '祝好', '快啲返屋企'], ['邊個好可能喺發訊號？', 'Aldous 先生', '圖書館嘅老人家', 'Finn 博士']] },

  { id: 'g4', lv: 2, ch: 4, sr: 'signal', en: 'The Answer', zh: '回覆', c: 'navy', em: 'dish', p: [`
He was not surprised to see her. He made tea for two.=佢見到佢並唔意外，仲泡咗兩杯茶。
"My wife worked on the ships," he said. "I worked on the land."=「我太太喺船上做發報員，」佢話，「我喺陸上。」
"Every night, at the end of her shift, I sent her that. She always sent it back."=「每晚佢收工時，我就發呢個俾佢。佢成日發返俾我。」`, `
"When did she stop?" asked Iris.=「佢幾時停嘅？」Iris 問。
"In April," he said.=「四月。」佢話。
The clock on the wall said 3.12. He put his hand on the key.=牆上嘅鐘指住三點十二分。佢手柄放喺電鍵上。`, `
There was a rule: no radios near the telescope. Iris had signed it herself.=有一條規定：望遠鏡附近唔准用無線電。Iris 親手簽過名。
"You will have to stop," she said. "But I have an idea."=「你一定要停，」佢話，「不過我有個主意。」
The big dish could only listen. The small one beside it could speak.=大嘅嗰個只可以聽，隔籬細嘅嗰個可以講嘢。`, `
On Sunday they let him sit in Dr Finn's chair.=星期日，佢哋俾佢坐喺 Finn 博士嘅櫈上。
Three long, two short. Three long, two short.=三長，兩短。三長，兩短。
"How far will it go?" he asked.=「佢會去到幾遠？」佢問。
"It passed the moon before you finished asking," said Iris. "It will never stop."=「你仲未問完，佢已經過咗月球，」Iris 話，「佢永遠唔會停。」`],
    q: [['Aldous 先生每晚發訊號俾邊個？', '太太', '女', 'Iris'], ['太太點解唔再回覆？', '佢四月過身咗', '佢上咗船', '電鍵壞咗'], ['最後 Iris 點樣幫佢？', '將訊息發到太空', '買新嘅無線電', '叫佢忘記']] },

  { id: 'd27', lv: 3, en: 'The Net', zh: '嗰張網', c: 'red', em: 'ggb', p: [`
In the 1930s, everybody knew the rule about bridges.=1930 年代，人人都知造橋嘅規矩。
For every million dollars you spend, one man will die.=每花一百萬元，就會死一個人。
The Golden Gate Bridge in San Francisco was going to cost thirty-five million.=三藩市嘅金門大橋，預算係三千五百萬。`, `
The chief engineer, Joseph Strauss, did not like the rule.=總工程師 Joseph Strauss 唔鍾意呢條規矩。
He made the men wear hard hats, which was new.=佢要求工人戴安全帽，呢樣喺當時係新事。
Then he bought something most builders had never seen on a bridge: an enormous net.=跟住佢買咗一樣大部分工人都冇喺橋上見過嘅嘢：一張巨大嘅網。`, `
It hung under the road, from one side to the other, like a net under a circus.=佢掛喺橋面下，由一端到另一端，好似馬戲團嘅安全網。
It cost about 130,000 dollars. Some people said it was a waste.=佢用咗大約十三萬元。有啲人話係浪費。
Then a man fell. The net caught him.=跟住有一個人跌落去，網接住咗佢。`, `
It caught another, and another. In the end it caught nineteen.=佢又接住一個，再接住一個。最後，佢接住咗十九個人。
The nineteen started a club. They called it the Halfway to Hell Club.=嗰十九個人組成咗一個會，叫「半路下地獄會」。`, `
But the net was not magic.=不過，嗰張網並唔係魔法。
On 17 February 1937, a platform broke loose with twelve men on it. It was far too heavy.=1937 年 2 月 17 日，一個工作平台鬆脫，上面有十二個人。佢實在太重喇。
It tore through the net. Ten of them died.=佢撕破咗網，其中十人死咗。`, `
Three months later, the bridge opened, and people walked across it all day.=三個月後，大橋通車，啲人成日喺上面走嚟走去。
Eleven men had died, not thirty-five.=死咗十一個人，唔係三十五個。
Today, workers all over the world hang nets, and nobody calls them a waste.=今日，全世界嘅工地都會掛網，再冇人話係浪費。
Look up the next time you pass one.=下次經過工地，擔高頭望一望。`],
    q: [['「規矩」話嘅係乜嘢？', '每花一百萬，就會死一個人', '工人要戴帽', '橋要漆成紅色'], ['網一共救咗幾多人？', '十九個', '十一個', '三十五個'], ['作者想講乜嘢？', '保護人命，從來唔係浪費', '網冇用', '橋太貴喇']] },

  { id: 'd28', lv: 3, en: 'Seagull', zh: '海鷗', c: 'teal', em: 'gull', p: [`
Valentina Tereshkova worked in a textile factory in Russia.=Valentina Tereshkova 喺俄羅斯一間紡織廠工作。
At the weekend she jumped out of planes.=到咗週末，佢就由飛機跳落嚟。
It was only a hobby, and she did not tell her family about it.=嗰個只係興趣，佢冇話俾屋企人。`, `
In 1962, the Soviet space programme was looking for women who could use a parachute.=1962 年，蘇聯嘅太空計劃正喺度搵識得跳遮嘅女性。
Early spacecraft did not land softly. You had to jump out before they hit the ground.=早期嘅太空船唔會輕輕着陸，着地之前，你要自己跳出嚟。
The factory worker was chosen.=嗰個工廠女工俾揀中咗。`, `
On 16 June 1963, she sat alone on top of a rocket. She was twenty-six.=1963 年 6 月 16 日，佢獨自坐喺火箭頂上。佢二十六歲。
"Hey, sky! Take off your hat," she is said to have shouted. "I'm coming!"=聽講佢大叫：「喂，天空！脫帽啦，我嚟咗！」
Her name on the radio was Chaika, which means seagull.=佢喺無線電上嘅代號叫 Chaika，意思係「海鷗」。`, `
She was the first woman in space. She soon noticed that something was wrong.=佢係第一個上太空嘅女性。好快，佢發現有啲唔妥。
The ship was set to climb higher, not to come home.=太空船嘅程式設定係越升越高，唔係返屋企。
She reported it, and new numbers were sent up.=佢報告咗，地面送上新嘅數據。
She was asked to keep it a secret. She kept it for more than thirty years.=佢哋要求佢保密。佢守咗三十多年。`, `
She flew around the Earth 48 times in almost three days.=佢喺差唔多三日入面，繞咗地球四十八圈。
They had packed her toothpaste, but no toothbrush.=佢哋替佢帶咗牙膏，卻唔記得咗牙刷。`, `
Then she fell out of the sky under a parachute, and nearly landed in a lake.=跟住佢掛住降落遮由天上落下，差啲跌入湖入面。
People ran to her from the fields. They invited her to dinner, and she said yes.=田入面嘅人跑過嚟，請佢食晚飯，佢應承咗。
She had a purple nose, and she had just flown farther than anyone in the village could imagine.=佢嘅鼻撞得發紫，而佢啱啱飛過嘅距離，村入面冇人想像得到。`],
    q: [['佢點解俾揀中？', '佢識得跳遮', '佢係機師', '佢住喺火箭隔籬'], ['太空船有乜嘢問題？', '會越升越高，返唔到屋企', '冇食物', '太重'], ['「海鷗」係乜嘢？', '佢喺無線電上嘅代號', '火箭嘅名字', '佢養嘅雀']] },

  /* ───── 第十五版：第十一程「看穿」嘅書 ───── */
  { id: 'b29', lv: 1, en: "The Emperor's New Clothes", zh: '國王嘅新衣', c: 'plum', em: 'robe', p: [`
An emperor loved clothes more than anything.=有一個皇帝，最愛嘅就係衫。
One day two men came to his door.=有一日，兩個男人嚟到佢門前。
"We make magic cloth," they said. "Stupid people cannot see it."=「我哋會織魔法布，」佢哋話，「愚蠢嘅人睇唔到佢。」`, `
They sat at a table with nothing on it.=佢哋坐喺一張空枱前。
They cut the air. They sewed the air.=佢哋剪空氣，縫空氣。
The emperor looked. He saw nothing.=皇帝睇咗睇，乜嘢都睇唔到。`, `
"Oh no," he thought. "Am I stupid?"=「弊咗，」佢想，「我係咪好蠢？」
So he smiled and said, "It is beautiful!"=於是佢微笑住講：「真靚！」
Everyone in the palace said the same thing.=皇宮入面人人都咁樣講。`, `
Then he walked down the street in his new clothes.=跟住，佢着住新衣行到街上。
Nobody said a word. Nobody wanted to look stupid.=冇人講嘢。冇人想睇嚟好蠢。`, `
A little boy laughed. "But he has nothing on!"=一個細男仔笑咗。「但係佢乜嘢都冇着！」
One person said it again. Then ten. Then all of them.=一個人跟住講，跟住十個人，跟住所有人。
The emperor was cold. But he kept walking, with his nose in the air.=皇帝好凍，不過佢繼續走，昂住頭行。`],
    q: [['枱上有乜嘢？', '乜嘢都冇', '魔法布', '新衫'], ['皇帝點解講「真靚」？', '驚人哋話佢蠢', '真係好鍾意', '想買更多'], ['邊個講出真相？', '一個細男仔', '皇帝', '嗰兩個男人']] },

  { id: 'b30', lv: 1, en: "Grandpa's Only Joke", zh: '爺爺唯一嘅笑話', c: 'ochre', em: 'balloon', p: [`
Grandpa knows one joke.=爺爺只識一個笑話。
He tells it every Sunday.=佢每個星期日都講。
"What goes up and never comes down?" he asks.=「乜嘢只升唔跌？」佢問。`, `
"Your age," we all say.=「你嘅年紀。」我哋一齊答。
He laughs and laughs. We do not.=佢笑個不停。我哋冇笑。
"It is still good," he says.=「都係好好笑。」佢話。`, `
In March, Grandpa was ill. He was in hospital for two weeks.=三月，爺爺病咗，喺醫院住咗兩星期。
On Sunday the house was very quiet.=星期日，屋企好靜。
Nobody asked the question.=冇人問嗰條問題。`, `
I went to see him. He looked small in the big bed.=我去睇佢。佢喺大牀上，睇嚟好細。
"Grandpa," I said, "what goes up and never comes down?"=「爺爺，」我話，「乜嘢只升唔跌？」
He opened one eye. "I do not know," he said. "What?"=佢張開一隻眼。「我唔知，」佢話，「係乜嘢？」`, `
"Your age!"=「你嘅年紀！」
The man in the next bed laughed. The nurse laughed, too.=隔籬牀嘅男人笑咗，護士都笑咗。
Grandpa smiled at me. "See?" he said. "It is still good."=爺爺對我微笑。「係咪？」佢話，「都係好好笑。」`],
    q: [['笑話嘅答案係乜嘢？', '你嘅年紀', '氣球', '飛機'], ['屋企點解好靜？', '爺爺喺醫院', '大家都瞓咗', '電視壞咗'], ['爺爺真係唔知答案嗎？', '佢知，係裝作唔知', '佢真係唔記得咗', '佢冇聽到']] },

  { id: 'v1', lv: 2, ch: 1, sr: 'stars', en: 'Perfect', zh: '完美', c: 'navy', em: 'fivestar', p: [`
Tess read hotel reviews all day. It was her job to find the fake ones.=Tess 成日讀酒店評語。佢嘅工作，就係搵出假嘅。
Most of them were easy to spot.=大部分都好容易認出嚟。
Real people complain about pillows.=真係客人會投訴枕頭。`, `
Then she found the Hotel Miramar, 14 Palm Street.=跟住佢搵到棕櫚街十四號嘅 Miramar 酒店。
It had 312 reviews, and every one had five stars.=佢有三百一十二則評語，每一則都係五星。
"Simply wonderful!" said the first. "Simply wonderful!" said the ninth.=「簡直太棒喇！」第一則講。「簡直太棒喇！」第九則講。`, `
Nobody mentioned the breakfast. Nobody mentioned the stairs.=冇人提過早餐，冇人提過樓梯。
No hotel is that perfect.=冇一間酒店咁完美。`, `
Tess kept reading until her tea was cold.=Tess 一直讀，讀到茶都涼咗。
At the very bottom there was one more review, with only one star.=喺最底，仲有一則評語，得一顆星。
It said: "There is no hotel."=上面寫住：「根本冇酒店。」`],
    q: [['Tess 嘅工作係乜嘢？', '搵出假評語', '清潔酒店', '訂機票'], ['點解佢覺得嗰間酒店可疑？', '每則評語都一樣好', '價錢太貴', '冇人評過'], ['一星評語講乜嘢？', '根本冇酒店', '早餐太凍', '樓梯太多']] },

  { id: 'v2', lv: 2, ch: 2, sr: 'stars', en: '14 Palm Street', zh: '棕櫚街十四號', c: 'navy', em: 'suitcase', p: [`
On Saturday Tess took a bus to Palm Street.=星期六，Tess 搭巴士去棕櫚街。
Number 12 was a shoe shop. Number 16 was a bank.=十二號係鞋舖頭，十六號係銀行。
Number 14 turned out to be a laundry.=十四號原來係一家洗衣舖頭。`, `
Behind the counter stood a tiny old woman with white hair.=櫃枱後面企住一個矮細嘅白髮老婆婆。
"Let me guess," she said. "You are looking for the hotel."=「等我估吓，」佢話，「你搵緊嗰間酒店。」
"Do many people ask?"=「好多人嚟問嗎？」`, `
"Two or three a week. They come with suitcases and tired children.=「一星期兩三個。佢哋拖住行李箱，帶住攰嘅細路。
They have already paid. I make them soup. What else can I do?"=佢哋一早就俾咗錢。我俾佢哋煮湯。我仲可以做乜嘢？」`, `
She pointed at a photo on Tess's phone, the hotel with the blue sea behind it.=佢指住 Tess 電話上嘅照片，酒店後面係藍色嘅海。
"We are forty kilometres from the sea," she said.=「我哋離海有四十公里。」佢話。`],
    q: [['十四號其實係乜嘢？', '洗衣舖頭', '酒店', '銀行'], ['嚟搵酒店嘅人有乜嘢麻煩？', '已經俾咗錢', '行李唔見咗', '走錯咗城市'], ['照片有乜嘢唔啱？', '嗰度根本冇海', '海係綠色嘅', '酒店太細']] },

  { id: 'v3', lv: 2, ch: 3, sr: 'stars', en: 'Two Dollars Each', zh: '每則兩元', c: 'navy', em: 'laptop', p: [`
All 312 reviews came from the same place: a small internet cafe near the station.=三百一十二則評語都嚟自同一個地方：車站附近嘅細網吧。
In the corner sat a boy of about nineteen, typing very fast.=角落入面坐住一個十九歲左右嘅男仔，打字好快。
On his screen were the words "Simply wonderful!"=佢嘅屏幕上有幾個字：「簡直太棒喇！」`, `
"How much do they pay you?" asked Tess.=「佢哋俾你幾多錢？」Tess 問。
He went red. "Two dollars each. It's only words."=佢面紅咗。「每則兩元。只係幾個字啫。」
"Have you ever seen the hotel?"=「你見過嗰間酒店嗎？」`, `
"No. A man sends me the names. I have never met him."=「冇。有個男人將名字傳俾我，我從來冇見過佢。」
Tess put her phone on the table. It was a photo of a family in a laundry, eating soup.=Tess 將電話放喺枱上。照片入面，一家人喺洗衣舖頭入面飲湯。
The youngest child was asleep on a suitcase.=最細嘅細路喺行李箱上瞓着咗。`, `
The boy looked at it for a long time.=男仔睇咗好耐。
"What do you need?" he said.=「你需要乜嘢？」佢話。`],
    q: [['男仔嘅工作係乜嘢？', '寫假評語', '管理酒店', '整返電腦'], ['照片入面嘅人係邊個？', '俾人呃嘅客人', '男仔嘅屋企人', '酒店老細'], ['男仔最後點樣？', '願意幫手', '跑走咗', '繼續打字']] },

  { id: 'v4', lv: 2, ch: 4, sr: 'stars', en: 'Four Stars', zh: '四顆星', c: 'navy', em: 'soup', p: [`
The boy gave Tess every message the man had ever sent.=男仔將嗰個人傳過嘅訊息，全部交俾 Tess。
Having read them all, the police knocked on a door in another city.=警察讀完之後，敲響咗另一個城市嘅一道門。
By Friday the Hotel Miramar had disappeared from every website.=到咗星期五，Miramar 酒店喺所有網站上消失咗。`, `
But people had already paid, and they still came.=但係有人一早就俾咗錢，佢哋都係嚟咗。
So the old woman opened the two rooms above the laundry.=於是老婆婆打開洗衣舖頭樓上嘅兩個房。
The boy painted the walls. He would not take any money for it.=男仔替佢油牆，一分錢都唔肯收。`, `
In June a new hotel appeared on Tess's screen: The Laundry Rooms, 14 Palm Street.=六月，Tess 嘅屏幕上出現咗一間新酒店：棕櫚街十四號，「洗衣舖頭客房」。
It had one review. She could not help smiling.=佢有一則評語。佢忍唔住笑咗。`, `
"The bed is hard. The stairs are steep. The soup is wonderful, and so is the owner.=「牀好硬，樓梯好斜。湯好棒，老闆娘都好棒。
Everything in the photos is really there.=照片入面嘅一切，都真係喺嗰度。
Four stars."=四顆星。」`],
    q: [['老婆婆做咗乜嘢？', '將樓上變成客房', '閂咗洗衣舖頭', '搬去海邊'], ['男仔點樣補償？', '免費替佢油牆', '寫更多評語', '還錢俾客人'], ['Tess 點解相信呢則評語？', '好壞都有寫', '佢有五顆星', '係男仔寫嘅']] },

  { id: 'd29', lv: 3, en: 'Seventy-Two Days', zh: '七十二日', c: 'forest', em: 'globebag', p: [`
In 1873 a French writer sent a man around the world in eighty days, on paper.=1873 年，一位法國作家俾一個男人喺八十日內環遊世界，只係喺紙上。
Sixteen years later, a New York reporter called Nellie Bly wondered whether it could be done faster.=十六年後，紐約記者 Nellie Bly 想知，可唔可以更加快。
Her newspaper thought that a man should go. A woman, they said, would need too many bags.=佢嘅報館覺得應該派男人去。佢哋話，女人要帶太多行李。`, `
On 14 November 1889, she got on a ship with one small bag and the dress she was wearing.=1889 年 11 月 14 日，佢帶住一個細袋、着住一條裙，上咗船。
In France she made time for tea with Jules Verne, the writer who had started it all.=喺法國，佢抽空拜訪咗 Jules Verne，一切就由呢位作家開始。`, `
She crossed Italy, Egypt and Ceylon by train and by ship.=佢搭火車、搭船，經過意大利、埃及同錫蘭。
In Singapore she bought a monkey, which had to travel home with her.=喺新加坡，佢買咗一隻猴子，唯有帶住佢一齊返屋企。
Only in Hong Kong did she learn that she was in a race.=到咗香港，佢先知自己比緊賽。`, `
Another magazine had sent another woman, Elizabeth Bisland, the opposite way round the world.=另一本雜誌派咗另一個女人 Elizabeth Bisland，由相反方向環遊世界。
"I would not race," said Bly. And she went on as fast as she could.=「我唔會跟人比賽。」Bly 講。跟住佢繼續走，要多快有多快。`, `
Storms on the Pacific cost her two days.=太平洋嘅風暴，令佢慢咗兩日。
In San Francisco a special train was waiting, with nothing but one passenger to carry.=喺三藩市，一列專車等緊佢，全車只載佢一個搭客。
Crowds came to the stations just to see it go by.=一羣羣人行到車站，只為睇佢駛過。`, `
She stepped off in New Jersey on 25 January 1890.=1890 年 1 月 25 日，佢喺新澤西落車。
Seventy-two days, six hours and eleven minutes. The man on paper had lost.=七十二日六個鐘十一分鐘。紙上嘅嗰個男人輸咗。
Bisland came home four and a half days later, and also beat the book.=Bisland 遲咗四日半到屋企，同樣打敗咗嗰本書。`],
    q: [['報館點解唔想派佢去？', '以為女人行李太多', '佢唔會寫文章', '佢驚搭船'], ['佢喺香港知咗乜嘢？', '有另一個女人同佢比賽', '火車壞咗', '猴子走失咗'], ['「紙上嘅男人輸咗」係乜嘢意思？', '佢比小說主角更加快', '作家好嬲', '報紙寫錯咗']] },

  { id: 'd30', lv: 3, en: 'The Open Window', zh: '打開嘅窗', c: 'wine', em: 'frwindow', p: [`
Mr Nuttel had come to the country to rest his nerves.=Nuttel 先生到鄉下，係為咗休養神經。
He knew nobody, so his sister had given him letters to some of her neighbours.=佢邊個都唔認識，所以姐姐俾佢寫咗幾封介紹信。
"My aunt will be down soon," said a girl of fifteen. "Until then, you must put up with me."=「我姑媽快落嚟咗，」一個十五歲嘅女仔話，「喺佢落嚟之前，你要忍耐一下我。」`, `
"Do you know anything about my aunt?" asked the girl.=「你認識我姑媽嗎？」女仔問。
"Only her name," he said.=「只知佢嘅名字。」佢話。
She looked at the tall window. It was wide open, although it was October.=佢望住嗰扇高窗。雖然已經十月，佢都係大大打開住。`, `
"Three years ago today, her husband and her two brothers went out through that window to shoot birds.=「三年前嘅今日，佢老公同兩個弟弟由嗰扇窗走出去打雀。
They never came back. The wet ground took them, and the little brown dog.=佢哋再冇返嚟。沼澤將佢哋吞掉，仲有嗰隻啡色狗仔。
Poor aunt thinks they will walk in again one day. That is why the window is open."=可憐嘅姑媽以為佢哋有一日會再行入嚟。所以嗰扇窗一直打開住。」`, `
The aunt came in, smiling.=姑媽微笑住行入嚟。
"I hope you don't mind the window," she said. "My husband and brothers will be home soon."=「希望你唔介意嗰扇窗，」佢話，「我老公同弟弟快返嚟咗。」
Mr Nuttel turned cold.=Nuttel 先生全身發冷。`, `
"Here they are at last!" she cried.=「佢哋終於返嚟咗！」佢大叫。
Across the grass came three figures with guns, and a tired brown dog behind them.=三個攞住槍嘅人影行過草地，後面跟住一隻攰嘅啡色狗仔。
Mr Nuttel took his hat and ran. He did not stop at the gate.=Nuttel 先生執起頂帽就跑，到咗大門都冇停。`, `
"What a strange man," said the aunt. "He left without a word."=「真奇怪嘅人，」姑媽話，「一句話都冇講就走咗。」
"I expect it was the dog," said the girl calmly. "He told me he was once chased by wild dogs, and spent a night in a new grave."=「我想係因為嗰隻狗，」女仔平靜地話，「佢講過曾經俾野狗追趕，喺一個新掘嘅墓穴入面過咗一夜。」
She was very good at stories.=佢非常識講故事。`],
    q: [['嗰三個男人真係死咗嗎？', '冇，係女仔編嘅', '死咗，係鬼魂', '死咗三年'], ['Nuttel 先生點解逃走？', '以為見到鬼', '驚狗', '趕火車'], ['最後一句想講乜嘢？', '女仔又講緊大話', '女仔想當作家', '女仔講咗真話']] },

  /* ───── 第十六版：第十二程「走出去」嘅書 ───── */
  { id: 'b31', lv: 1, en: 'The Red Suitcase', zh: '紅色行李箱', c: 'red', em: 'dressbag', p: [`
I came home from a trip.=我旅行返嚟。
I opened my red suitcase.=我打開我嘅紅色行李箱。
There was a wedding dress inside.=入面有一條婚紗。`, `
I am sixty-two. I drive a bus.=我六十二歲，係巴士司機。
It was not my dress. It was not my suitcase.=嗰條唔係我條裙，都唔係我嘅行李箱。`, `
Somewhere, a bride was opening hers.=喺某個地方，一個新娘都打開緊佢嗰個。
She was looking at my socks.=佢望住我嘅襪子。
I called the airport. Nobody answered.=我打電話去機場，冇人接。`, `
There was a card in the dress.=婚紗入面有一張卡。
It said: "Lily and Sam, today, two o'clock, St Mary's."=上面寫住：「Lily 同 Sam，今日兩點，聖瑪利教堂。」
It was one fifteen. So I took the bus. I took my bus.=嗰陣一點十五分。於是我搭巴士去——開我嘅巴士去。`, `
Twenty people were on it. Nobody said no.=車上有二十個人，冇人反對。
We were there at five to two.=一點五十五分，我哋到咗。
Lily got married in white. She was also wearing one of my socks.=Lily 着住白色婚紗結婚，仲着住我其中一隻襪子。`],
    q: [['行李箱入面有乜嘢？', '一條婚紗', '一雙襪子', '一架巴士'], ['「I」做乜嘢工作？', '開巴士', '賣婚紗', '喺機場工作'], ['點解入面唔係自己嘅嘢？', '兩個行李箱攞錯咗', '有人偷咗', '太太放入去嘅']] },

  { id: 'b32', lv: 1, en: 'The Dog Who Did Not Listen', zh: '唔聽話嘅狗', c: 'blue', em: 'dogear', p: [`
We took an old dog home. His name was Bruno.=我哋帶咗一隻老狗返屋企，佢叫 Bruno。
"He is a good dog," they told us. "He knows everything."=「佢係好狗，」佢哋話，「佢乜嘢都明。」`, `
"Sit," I said. Bruno looked at me.=「坐。」我話。Bruno 望住我。
"Come here," said my son. Bruno looked at the wall.=「過嚟。」我個仔話。Bruno 望住牆。
"He cannot hear," said my husband.=「佢聽唔到。」老公話。`, `
One morning a woman walked past our gate with bread.=一日朝早，一個女人攞住麵包行過我哋嘅閘口。
Bruno ran to her. She was afraid.=Bruno 佢跑過去。個女人好驚。
She shouted one word, and Bruno sat down.=佢大叫一個字，Bruno 就坐低咗。`, `
"What did you say?" I asked.=「你話咗乜嘢？」我問。
"I said 'assis'," she said. "It is French for 'sit'."=「我話 assis，」佢話，「係法語嘅『坐低』。」
Bruno was looking at her with love.=Bruno 深情噉望住佢。`, `
Now there is a list on our fridge. It has ten French words on it.=而家我哋嘅雪櫃上有一張清單，寫住十個法文字。
My son can say them all. So can I.=個仔全部都識講，我都識。
The old dog did not learn a new language. We did.=老狗冇學新嘅語言。係我哋學咗。`],
    q: [['老公以為 Bruno 點樣？', '聽唔到', '好聰明', '肚餓'], ['Bruno 點解唔聽話？', '佢只明法語', '佢太老', '佢唔鍾意佢哋'], ['最後係邊個學咗新語言？', '呢間人', 'Bruno', '賣麵包嘅人']] },

  { id: 'e1', lv: 2, ch: 1, sr: 'van', en: 'The Van', zh: '嗰架貨車', c: 'ochre', em: 'soupvan', p: [`
Nora's uncle left her three things: a yellow van, a big spoon and a letter.=Nora 嘅叔叔留俾佢三樣嘢：一架黃色貨車、一隻大湯匙，同一封信。
"Take her to the sea at Carrick," the letter said. "Do not use the motorway. Joe."=「將佢揸到 Carrick 嘅海邊，」封信話，「唔好走公路。Joe。」`, `
Nora had never driven anything bigger than a small red car.=Nora 只揸過細細嘅紅色車，冇揸過更大嘅。
The van was older than she was.=呢架貨車比佢仲老。
On its side, in white letters, it said SOUP.=車身有白色嘅字：SOUP（湯）。`, `
She turned the key. Nothing happened.=佢轉動車匙，冇反應。
She turned it again, and said a word her mother would not like.=佢再轉一次，講咗一個媽媽唔會鍾意嘅字。
The engine woke up. So did the radio, and it was singing.=引擎醒咗，收音機都醒咗，仲唱緊歌。`, `
She had ten days of holiday and no plans.=佢有十日假期，冇計劃。
"Fine," she told the van. "But I choose the music."=「好啦，」佢對貨車話，「不過音樂由我揀。」
They had gone about a hundred metres when somebody in the back sneezed.=佢哋揸咗大約一百米，後面有人打咗個噴嚏。`],
    q: [['信上叫 Nora 點樣做？', '揸車去海邊', '賣咗貨車', '學煮湯'], ['貨車以前用嚟做乜嘢？', '賣湯', '搬屋', '送信'], ['最後發生乜嘢事？', '車後面有人打噴嚏', '車壞咗', '佢撞咗車']] },

  { id: 'e2', lv: 2, ch: 2, sr: 'van', en: 'The Third Exit', zh: '第三個出口', c: 'ochre', em: 'soupvan', p: [`
It was a dog. It was large and grey, and it was lying on a sack of onions.=係一隻狗，又大又灰，瞓喺一袋洋蔥上。
The tag on its neck said: "SALT. If found, feed."=頸上嘅牌寫住：「SALT。如果搵到佢，請餵佢。」`, `
At the first roundabout Nora did not know which way to go.=到咗第一個迴旋處，Nora 唔知行邊邊。
She went round once. She went round twice.=佢轉咗一圈，又轉咗兩圈。
Each time they passed the third exit, Salt barked.=每次經過第三個出口，Salt 就吠。`, `
"You are a dog," said Nora. "You cannot read a map."=「你係狗，」Nora 話，「你唔會睇地圖。」
On the fifth time round, she took the third exit.=轉到第五圈，佢行咗第三個出口。`, `
The road got smaller and smaller, until there was grass in the middle of it.=路越嚟越窄，最後路中間長咗草。
It ended at a farmhouse. An old man was standing at the gate with an empty bowl.=路嘅盡頭係一間農舍，一個老人家企喺閘口，攞住一隻空碗。
"You are late," he said. "Joe always comes on the first Tuesday."=「你遲到咗，」佢話，「Joe 成日喺第一個星期二嚟。」`],
    q: [['打噴嚏嘅係邊個？', '一隻大灰狗', '一個老人家', '叔叔 Joe'], ['Nora 點樣揀路？', '聽狗吠', '睇地圖', '問警察'], ['老人家等緊乜嘢？', '等 Joe 送湯嚟', '等巴士', '等狗返屋企']] },

  { id: 'e3', lv: 2, ch: 3, sr: 'van', en: 'The First Tuesday', zh: '第一個星期二', c: 'ochre', em: 'soupvan', p: [`
There was a list inside the cupboard door of the van.=貨車嘅櫃門入面有一張清單。
It had nine names on it, and next to each name, a few words.=上面有九個名字，每個名字隔籬有幾個字。
"Mr Fell: no salt. Mrs Dunn: no onions. Tom: no advice."=「Fell 先生：唔好鹽。Dunn 太太：唔好洋蔥。Tom：唔好勸佢。」`, `
For thirty years Joe had driven this road on the first Tuesday of every month.=三十年嚟，每個月第一個星期二，Joe 都揸車行呢條路。
Nine people lived alone along it. He brought them soup, and he stayed until the bowl was empty.=沿路有九個獨居嘅人。佢送湯去，等佢哋飲完先走。`, `
"Joe died in March," Nora told the old man.=「Joe 三月離世咗。」Nora 話俾老人家。
Mr Fell looked at the van for a long time.=Fell 先生望住架貨車，望咗好耐。
"I can't cook," said Nora. "I am sorry."=「我唔會煮湯，」Nora 話，「對唔住。」`, `
"I can," said Mr Fell. "He taught me, in case."=「我會，」Fell 先生話，「佢教過我，以防萬一。」
He got into the van and picked up the big spoon.=佢上咗貨車，攞起嗰隻大湯匙。
"Chop," he said, and gave her an onion.=「切啦。」佢話，遞咗個洋蔥俾佢。`],
    q: [['清單上係咩人？', '九個獨居嘅人', '九個廚師', '九隻狗'], ['Joe 三十年嚟做乜嘢？', '每月送湯俾佢哋', '賣洋蔥', '教人揸車'], ['邊個識煮湯？', 'Fell 先生', 'Nora', 'Tom']] },

  { id: 'e4', lv: 2, ch: 4, sr: 'van', en: 'Carrick', zh: '海邊', c: 'ochre', em: 'soupvan', p: [`
It took nine days, because nobody wanted to stay behind.=用咗九日，因為冇人想留低。
Mrs Dunn brought chairs. Tom brought a guitar and, of course, advice.=Dunn 太太帶咗櫈，Tom 帶咗結他，梗係仲有一大堆意見。
On the last evening the yellow van came over the hill, and there was the sea.=最後一個黃昏，黃色貨車越過山頭，大海就喺眼前。`, `
They put one long table on the sand: nine bowls, then two more, then one on the ground for Salt.=佢哋喺沙灘上放咗一張長桌：九隻碗，再加兩隻，地下仲有一隻俾 Salt。
At the bottom of the pot Nora found a small tin box.=Nora 喺鍋底搵到一個細鐵盒。`, `
"If you are reading this, you took the long way," it said. "Good.=「如果你讀到呢封信，你就係兜咗遠路，」上面寫住，「好好。
The van is not yours. It is theirs. But somebody has to drive."=貨車唔係你嘅，係佢哋嘅。不過，總要有人揸車。」`, `
Nora's phone rang. It was the office. Could she come back a day early?=Nora 嘅電話響，係公司打嚟：可唔可以早一日返嚟？
She looked at the table. Eleven people were arguing about pepper.=佢睇吓嗰張枱，十一個人拗緊胡椒。
"I am sorry," she said. "I can't do Tuesdays." Salt sneezed.=「對唔住，」佢話，「星期二我唔得。」Salt 打咗個噴嚏。`],
    q: [['點解要花九日？', '人人都想一齊去', '貨車壞咗', '佢哋迷路'], ['Joe 最後想 Nora 做乜嘢？', '繼續揸車送湯', '賣咗貨車', '返去返工'], ['「I can\'t do Tuesdays」係乜嘢意思？', '星期二佢要送湯', '佢唔鍾意星期二', '佢病咗']] },

  { id: 'd31', lv: 3, en: 'The Boy With the Notebook', zh: '帶筆記簿嘅少年', c: 'forest', em: 'notejp', p: [`
In the spring of 1878, a very short young man came to a house in Yokohama to ask for a job.=1878 年春天，一個好矮嘅後生仔嚟到橫濱一間屋，想搵工作。
He was eighteen. He said that he could cook a little, write English and walk twenty-five miles a day.=佢十八歲。佢話自己識煮少少嘢、識寫英文，一日可以走二十五英里。
His letters of recommendation, he explained, had been burned in a fire.=佢解釋講，佢嘅推薦信喺火災中燒咗。`, `
The lady at the table did not like him, and she did not quite believe him.=枱前嘅女士唔鍾意佢，都唔太相信佢。
But he understood her English, and she understood his. She gave him the job.=但係佢聽得明佢嘅英文，佢都聽得明佢嘅。佢請咗佢。
Her name was Isabella Bird, and she was planning to ride to the far north of Japan. His name was Ito.=佢叫 Isabella Bird，正計劃騎馬去日本最北嘅地方。佢叫 Ito（伊藤）。`, `
They travelled through rain, mud and houses full of fleas.=佢哋穿過雨水、泥濘，同全部係跳蚤嘅屋。
Every evening, when the day's work was done, Ito took out a notebook.=每日夜晚，工作做完，Ito 就攞出一本筆記簿。
In it he had written every word she had used that day that he did not quite understand.=入面寫住當日佢講過、而佢唔太明嘅每一個字。
He asked what each one meant and how to spell it, and wrote the Japanese beside it.=佢問每個字嘅意思同串法，跟住喺隔籬寫上日文。`, `
He wanted the best words, not just any words.=佢要嘅係最好嘅字，唔係是但一個。
One day Bird said, "What a beautiful day this is!"=有一日，Bird 講：「今日天氣真美！」
Out came the notebook. Most foreigners, he told her, said "a devilish fine day". Which was better?=筆記簿又攞出嚟咗。佢話，大部分外國人會講 a devilish fine day（好得要命嘅一日）。邊個比較好？
Hers, she said. After that, a great many things were beautiful.=佢講嘅嗰個比較好。從此以後，好多嘢都係 beautiful。`, `
In the north she saw him beating a tired horse, and she lost her temper.=喺北方，佢見到佢打一匹攰嘅馬，大發脾氣。
"You are a bully," she shouted, "and, like all bullies, a coward."=「你係惡霸，」佢大叫，「好似所有惡霸一樣，係懦夫。」
At the next stop he quietly opened the notebook. What did "bully" mean, please? And "coward"?=到咗下一站，佢靜靜地打開筆記簿。請問 bully 係乜嘢意思？coward 呢？
She told him. She never saw him beat a horse again.=佢話俾咗佢。以後佢再冇見到佢打馬。`, `
When they said goodbye, she wrote, "I miss him already."=分開嘅時候，佢寫道：「我已經開始想念佢喇。」
Ito went home with his pay and a full notebook.=Ito 帶住薪水同一本寫滿嘅筆記簿返屋企。
Years later he helped to start the first guides' organisation in Japan, and worked as an interpreter for guests of the state.=多年之後，佢有份成立日本第一個導遊組織，仲替國賓做傳譯。
He had picked up his first English from foreigners in Yokohama. For the rest he had a pencil, a long road, and the courage to ask.=佢最初嘅英文，係喺橫濱跟外國人學嚟嘅。其餘嘅，靠一枝鉛筆、一條長路，同開口問嘅勇氣。`],
    q: [['佢每日夜晚做乜嘢？', '寫低新字，逐個問', '去飲酒', '寫信返屋企'], ['佢俾人鬧之後點樣？', '問嗰兩個字嘅意思', '即刻辭職', '罵佢'], ['作者覺得佢靠乜嘢學好英文？', '有勇氣開口問', '去好學校', '買貴嘅字典']] },

  { id: 'd32', lv: 3, en: 'Table for One', zh: '一個人嘅枱', c: 'plum', em: 'onetable', p: [`
The waiter holds up one finger. It is a question.=侍應舉起一隻手指。即係一條問題。
You hold up one finger. It is an answer.=你舉起一隻手指。即係一個答案。
That is the whole of your first conversation in a new country.=你喺新國家嘅第一次對話，就係咁樣，全部講完。`, `
He brings a menu without pictures.=佢攞嚟一份冇圖嘅餐牌。
You know the word for "rice". You know the word for "hot".=你認識「飯」呢個字，都認識「辣」呢個字。
You point at the longest name on the page, because surely so many words cannot be wrong.=你指住全頁最長嘅名字，因為咁多字，總唔會錯啦。`, `
While you wait, there is nothing to do with your hands.=等上菜嗰陣，對手唔知放邊度好。
At home you would look at your phone, but here it has no signal.=喺屋企，你會睇電話，但係呢度冇訊號。
So you look at the room instead. A couple are not speaking to each other.=於是你睇吓四周。一對情侶互唔講嘢。
A child is offering a noodle to a plastic dinosaur. The cook is singing, badly, to a fish.=一個細路將麵條遞俾塑膠恐龍。廚師對住一條魚唱歌，唱得好難聽。`, `
Then the dish arrives, and it is not what you had in mind. It still has eyes.=跟住菜嚟咗，跟你想嘅唔一樣。佢仲有眼。
You could send it back. You could pay and leave.=你可以叫佢攞返走，可以俾錢離開。
You pick up the spoon.=你攞起湯匙。`, `
Somewhere between the second bite and the third, something changes.=喺第二啖同第三啖之間，有啲嘢改變咗。
You stop asking whether it is as good as the food at home.=你唔再問佢有冇屋企嗰啲咁好食。
You start asking what it is.=你開始問，佢係乜嘢。`, `
A new language is much the same.=新嘅語言，都差唔多。
For years, every word has to be measured against one you already own.=有好多年，每個字都要跟你原有嘅字比一比。
Then one evening a word arrives on its own, and you do not translate it. You just taste it.=跟住有一晚，一個字自己走埋嚟，你冇翻譯佢。你只係試咗一啖。`, `
The waiter comes back. He looks at the clean plate and holds up one finger: one more?=侍應返嚟咗。佢睇吓乾淨嘅碟，舉起一隻手指：再嚟一份？
"Yes, please," you say, in his language.=「好嘅，多謝。」你用佢嘅語言講。
He asks where you learned to say it so well.=佢問你喺邊度學得咁好。
"Here," you say.=「喺呢度。」你話。`],
    q: [['「You」點解揀嗰道菜？', '名字最長', '圖片好靚', '侍應推薦'], ['作者將食嘢比做乜嘢？', '學新語言', '交朋友', '旅行使錢'], ['「You just taste it」係講？', '唔使翻譯就明白', '將字食掉', '味唔好']] }
,

  /* ───── 第十七版：第十三程「大家都在說」嘅書 ───── */
  { id: 'b33', lv: 1, en: 'The Last Runner', zh: '最後一個跑手', c: 'green', em: 'bib', p: [`
My town has a race every spring.=我嘅鎮每年春天都有賽跑。
This year I ran. I am not a runner.=今年我都跑咗。我唔係跑手。
My number was 212. My shoes were new.=我嘅號碼係 212，鞋係新嘅。`, `
After one mile, I was last.=跑咗一英里，我排最後。
Behind me there was only a car.=我後面得一部車。
It was very slow. A man in it was eating a sandwich.=佢開得好慢，車入面嘅男人食緊三文治。`, `
"Do you want to stop?" he asked.=「你想停嗎？」佢問。
"No," I said. "Do you?"=「唔想，」我話，「你呢？」
"I do this every year," he said. "Nobody talks to me."=「我每年都做呢件事，」佢話，「從來冇人同我講嘢。」`, `
So we talked. We talked about cheese, his wife and the sea.=於是我哋傾偈，傾芝士、佢太太同大海。
At mile five, he gave me half of his sandwich.=到第五英里，佢分咗一半三文治俾我。`, `
At the end, the people were gone. The clock was off.=到咗終點，人都走咗，時鐘都熄咗。
The man got out of his car. He clapped for me.=嗰個男人下咗車，為我拍手。
Next year I want to be last again.=明年，我仲想跑最後。`],
    q: [['「I」跑第幾？', '最後', '第一', '第二'], ['車入面嘅男人做乜嘢工作？', '跟喺最後一個後面', '賣三文治', '做醫生'], ['點解明年仲想跑最後？', '想再同佢傾偈', '鞋太新', '唔鍾意贏']] },

  { id: 'b34', lv: 1, en: 'The Ring in the Soup', zh: '湯入面嘅戒指', c: 'wine', em: 'soupring', p: [`
Ben wanted to ask Ida a big question.=Ben 想問 Ida 一條大問題。
He put a ring in her soup.=佢將戒指放入佢嘅湯入面。`, `
Ida did not want soup that day.=嗰日 Ida 唔想飲湯。
She gave it to the man at the next table.=佢將湯俾咗鄰桌嘅男人。
Ben's face went white.=Ben 塊面變得好白。`, `
The man was about seventy. His wife was with him.=嗰個男人大約七十歲，太太同佢一齊。
He ate and ate. Then he stopped.=佢一直飲，一直飲，跟住停咗。
He took the ring out of his mouth.=佢由口入面攞出嗰隻戒指。`, `
He looked at it. He looked at his wife.=佢睇吓戒指，又睇吓太太。
"I lost mine at sea in 1990," she said. She began to cry.=「我嘅戒指，1990 年跌咗落海。」佢講完就喊咗起嚟。
He put it on her hand. It was the right size.=佢將戒指戴喺佢手上，啱啱好。`, `
Everybody in the room clapped. Ben clapped too.=全場嘅人都拍手，Ben 都拍手。
"Was that your ring?" said Ida.=「嗰隻係你嘅戒指呀？」Ida 話。
"Yes," he said.=「係。」佢話。
"Then my answer is yes," she said.=「咁我嘅答案係：我願意。」佢話。`],
    q: [['Ben 將戒指放喺邊度？', 'Ida 嘅湯入面', '自己嘅口袋', '蛋糕入面'], ['老太太點解喊？', '以為老公送佢戒指', '湯太辣', '佢唔見咗銀包'], ['Ida 點解話「我願意」？', '見到 Ben 嘅好心', '戒指好貴', '佢好肚餓']] },

  { id: 'c1', lv: 2, ch: 1, sr: 'court', en: 'The Rooster', zh: '公雞', c: 'teal', em: 'cock', p: [`
Court Room 3 is the smallest court in the country. It has one judge, four chairs and a clock that is wrong.=三號法庭係全國最細嘅法庭，得一位法官、四張櫈同一個唔準嘅時鐘。
Judge Amina Reed hears small cases there: lost bikes, loud music, broken pots.=法官 Amina Reed 喺呢度審細案件：唔見咗單車、音樂太嘈、打破花盆。`, `
On Monday there were two neighbours and a rooster in a box.=星期一嚟咗兩個鄰居，同一隻裝喺盒入面嘅公雞。
"It sings at four in the morning," said Mr Bruno, the baker.=「佢凌晨四點就唱歌。」麵包師 Bruno 先生話。
"It sings when it is light," said Mrs Dow. "That is its job."=「天亮咗佢先唱，」Dow 太太話，「嗰個係佢嘅工作。」`, `
"At four it is dark," said the judge.=「四點個天仲係黑嘅。」法官話。
Nobody had an answer. The rooster looked at the clock.=冇人答得出。公雞望住時鐘。
So the next night, at half past three, Judge Reed stood in the street in her coat.=於是第二晚三點半，Reed 法官着住大衣企喺街上。`, `
At four o'clock, a bright light went on in the bakery window. It fell on Mrs Dow's garden.=四點正，麵包舖頭嘅窗亮起咗燈，照入 Dow 太太嘅花園。
And the rooster sang.=公雞就唱歌喇。`, `
"The court finds the rooster not guilty," said the judge on Wednesday.=「本庭裁定：公雞無罪。」法官星期三講。
"Mr Bruno shall buy a curtain. Mrs Dow shall get one loaf a week."=「Bruno 先生須買一幅窗簾。Dow 太太每星期得到一條麵包。」
"And the rooster?" they asked.=「咁公雞呢？」佢哋問。
"The rooster," she said, "may keep the box."=「公雞嘛，」佢話，「可以留返嗰個盒。」`],
    q: [['Bruno 先生投訴乜嘢？', '公雞太早唱歌', '麵包唔見咗', '窗簾太舊'], ['公雞點解四點就唱？', '麵包舖頭亮咗燈', '佢肚餓', '時鐘唔準'], ['法官點樣搵到答案？', '半夜自己去睇', '問其他鄰居', '睇書']] },

  { id: 'c2', lv: 2, ch: 2, sr: 'court', en: 'The Fence', zh: '籬笆', c: 'teal', em: 'fencehat', p: [`
"Every year his fence moves," said Mrs Dow. "Ten centimetres into my garden."=「佢嘅籬笆每年都會動，」Dow 太太話，「移入我嘅花園十厘米。」
"Every year her fence moves," said Mr Bruno. "Ten centimetres into mine."=「佢嘅籬笆每年都會動，」Bruno 先生話，「移入我嘅花園十厘米。」`, `
Judge Reed asked for a map. The map was from 1911, and a mouse had eaten the border.=Reed 法官要睇地圖。地圖係 1911 年嘅，邊界嗰一段俾老鼠食咗。
She measured both gardens. They were the same size, to the centimetre.=佢量度兩個花園，大細一樣，一厘米都唔差。`, `
"When did you last speak to each other?" she asked.=「你哋上一次跟對方講嘢，係幾時？」佢問。
"In court," they said together.=「喺法庭上。」佢哋同聲講。
"And before that?"=「再之前呢？」
Nobody could remember.=冇人記得。`, `
That night, somebody quietly pulled the fence ten centimetres to the left.=嗰晚，有人靜靜地將籬笆向左拉咗十厘米。
An hour later, somebody quietly pulled it back.=一個鐘後，有人靜靜地將佢拉返去。
From the street, a woman in a coat watched them both.=街上有個着大衣嘅女人，將兩個人都睇喺眼入面。`, `
"I have seen the thieves," said the judge the next day. "They work hard. One of them wears slippers."=「我見到嗰啲賊喇，」法官第二日話，「佢哋好勤力，其中一個仲着住拖鞋。」
Mrs Dow looked at her feet.=Dow 太太睇吓自己嘅腳。
"The fence stays where it is. You two shall paint it. Together."=「籬笆唔准再動。你哋兩個要替佢上油漆，一齊上。」`],
    q: [['兩個人都話對方做咗乜嘢？', '偷偷移動籬笆', '打破地圖', '偷咗花'], ['籬笆點解每年都「動」？', '兩個人夜晚都去拉', '風太大', '老鼠咬斷咗'], ['法官點解要佢哋一齊油漆？', '想佢哋多講嘢', '籬笆太肉酸', '冇工人']] },

  { id: 'c3', lv: 2, ch: 3, sr: 'court', en: 'The Petition', zh: '請願書', c: 'teal', em: 'petpaper', p: [`
The letter came on a Thursday. It was from the capital, and it was very short.=信喺星期四嚟到，係首都寄嚟嘅，好短。
"In accordance with the new budget, Court Room 3 will close at the end of the month."=「按照新嘅預算，三號法庭將喺月底關閉。」`, `
Judge Reed read it twice. Then she stopped the clock. It had been wrong anyway.=Reed 法官讀咗兩次，跟住將時鐘停咗。反正佢一直都唔準。
She did not tell anyone. But the baker saw her carry a box to her car, and in this town the baker is the news.=佢冇話俾任何人。但係麵包師見到佢搬咗一個箱上車，喺呢個鎮，麵包師就係新聞。`, `
On Monday there was a table outside the bakery.=星期一，麵包舖頭出面擺咗一張枱。
"Sign here," Mrs Dow told everyone. "It is about our judge."=「喺呢度簽名，」Dow 太太對每個人話，「係為咗我哋嘅法官。」
Three hundred and forty people live in the town. By Friday there were three hundred and forty-one names.=鎮上有三百四十人。到星期五，名單上有三百四十一個名。`, `
"One of these," said the man from the capital, "is a footprint."=「其中一個，」首都嚟嘅男人話，「係一個腳印。」
"That is the rooster," said Mr Bruno. "He was here first."=「嗰個係公雞，」Bruno 先生話，「佢係第一個案件嘅主角。」`, `
The man had come to lock the door. He looked at the four chairs. People were standing between them, and out into the street.=嗰個男人係嚟鎖門嘅。佢睇吓嗰四張櫈，啲人企喺櫈之間，一直企到出街。
"How many cases did you have last year?" he asked.=「你舊年審咗幾多宗案件？」佢問。
"Ninety," said the judge. "Eighty of them are friends now."=「九十宗，」法官話，「其中八十宗，而家係朋友。」
He put the key back in his pocket.=佢將鎖匙放返口袋。`],
    q: [['封信話乜嘢？', '法庭要關閉', '法官升職', '麵包加價'], ['點解多咗一個名？', '公雞都「簽」咗', '有人簽兩次', '數錯咗'], ['「八十宗而家係朋友」話明乜嘢？', '細法庭幫到好多人', '案件太少', '法官唔認真']] },

  { id: 'c4', lv: 2, ch: 4, sr: 'court', en: 'The Wedding', zh: '婚禮', c: 'teal', em: 'courtring', p: [`
In June, two people asked for Court Room 3 on a Saturday.=六月，有兩個人想喺星期六借用三號法庭。
"What is the case?" asked Judge Reed.=「係乜嘢案件？」Reed 法官問。
"There is no case," said the young woman. "We would like to get married."=「冇案件，」嗰個後生女子話，「我哋想結婚。」`, `
Her name was Rosa Dow. His name was Leo Bruno.=佢叫 Rosa Dow，佢叫 Leo Bruno。
"How long has this been going on?" said the judge.=「呢件事有幾耐咗？」法官話。
"Since the fence," said Leo. "Somebody had to hold the paint."=「由籬笆嗰陣開始，」Leo 話，「總要有人攞住油漆。」`, `
On the day, Mr Bruno brought bread and Mrs Dow brought flowers. They sat side by side, because there were only four chairs.=嗰日，Bruno 先生帶咗麵包，Dow 太太帶咗花。佢哋並排坐，因為得四張櫈。
"If anyone knows a reason why these two should not marry," said the judge, "speak now."=「如果有人知呢兩個人唔應該結婚嘅理由，」法官話，「請而家講。」
Everybody looked at the box by the door. The rooster said nothing.=人人都望住門邊嘅盒。公雞一聲唔響。`, `
After the party, the two parents walked home. They stopped at the fence. It was very white.=派對之後，兩位家長行路返屋企，喺籬笆前停低。籬笆好白。
"It is a good fence," said Mr Bruno.=「真係一道好籬笆。」Bruno 先生話。
"It is," said Mrs Dow. "Do we need it?"=「係呀，」Dow 太太話，「我哋仲使唔使要佢？」`, `
In the morning there was one big garden, and a lot of wood for the oven.=第二日朝早，得一個大花園，仲有一大堆可以放入焗爐嘅木。
At four o'clock, a light went on. And the rooster sang.=四點正，燈亮咗，公雞就唱歌。
Nobody called the judge.=冇人搵法官。`],
    q: [['結婚嘅係邊個？', '兩個鄰居嘅細路', '法官同麵包師', '兩個陌生人'], ['佢哋點樣開始？', '一齊油漆籬笆', '喺婚禮上認識', '喺麵包舖頭排隊'], ['籬笆最後點樣？', '拆咗，變成柴', '再油漆一次', '搬去法庭']] },

  { id: 'd33', lv: 3, en: 'The Night the War Stopped', zh: '戰爭停咗一晚', c: 'navy', em: 'trenchlight', p: [`
In December 1914, two armies lay in the mud of Belgium and France, sometimes less than a hundred metres apart.=1914 年 12 月，兩支軍隊瞓喺比利時同法國嘅泥濘入面，有啲地方相距唔到一百米。
They could hear each other cough. They could smell each other's breakfast.=佢哋聽得到對方咳，聞得到對方嘅早餐。
Everyone had been told that the war would be over by Christmas.=人人都聽講，聖誕節前仗就會打完。`, `
On Christmas Eve, the British saw small lights on the other side.=平安夜，英軍見到對面有細細嘅光。
They were candles. The Germans had put little trees along the top of their trench.=嗰個係蠟燭。德軍喺戰壕頂上放咗一排細樹。
Then came a sound that nobody had expected in that place: singing.=跟住傳嚟一種冇人想過會喺嗰度聽到嘅聲：歌聲。`, `
The British did not know the words, but they knew the tune, so they answered with a song of their own.=英軍唔明歌詞，但係認得旋律，就用自己嘅歌嚟回應。
Somebody shouted, "Come over!" Somebody else shouted, "You come here!"=有人大叫：「過嚟啦！」另一個人大叫：「你哋過嚟！」
In the end, a few men on each side climbed out and walked to the middle.=最後，兩邊各有幾個人爬出戰壕，行到中間。`, `
They shook hands. They showed each other photographs of their children.=佢哋握手，互相睇細路嘅照片。
They buried the dead who had been lying between the lines.=佢哋埋葬咗一直瞓喺兩軍之間嘅死者。
In some places, according to letters, there was even a football.=據一啲信件講，有啲地方甚至有足球。`, `
It was not peace, and it was not everywhere. A few miles away, men were still being killed.=嗰個唔係和平，亦都唔係周圍都係咁。幾英里外，仲有人俾人殺。
The generals were furious, and gave orders that it must never happen again.=將軍們大怒，下令以後唔准再發生。`, `
One British captain wrote down how it ended.=一位英軍上尉寫低咗佢點樣完結。
At half past eight in the morning, he fired three shots into the air and put up a flag that said "Merry Christmas".=朝早八點半，佢向天開咗三槍，掛起一面寫住「聖誕快樂」嘅旗。
A German captain put up a sheet that said "Thank you".=一位德軍上尉掛起一嚿布，寫住「多謝」。
The two men bowed to each other and went back down. Then there were two more shots, and the war was on again.=兩個人互相鞠躬，返到戰壕入面。跟住再響咗兩槍，仗又打返起嚟。`, `
It would go on for almost four more years.=呢場仗仲要打差唔多四年。
But for one night, the men who were told to hate each other had been left alone.=但係有一個夜晚，嗰啲俾人命令要互相憎恨嘅人，冇人管佢哋。
And that is what they chose to do.=而佢哋選擇做嘅，就係呢啲。`],
    q: [['細細嘅光係乜嘢？', '樹上嘅蠟燭', '槍火', '車燈'], ['將軍們有乜嘢反應？', '好嬲，唔准再發生', '一齊唱歌', '宣布和平'], ['最後兩句想講乜嘢？', '冇人逼，人會選擇和平', '士兵好聽話', '打仗好好玩']] },

  { id: 'd34', lv: 3, en: 'The Red-Headed League', zh: '紅髮會', c: 'red', em: 'redhair', p: [`
This story is told again in simple English. Arthur Conan Doyle first told it in 1891.=呢個故事用淺英文重新講一次。原著係柯南．道爾，1891 年寫。
Mr Wilson had a small shop, a clever new helper and the reddest hair in London.=Wilson 先生有一間細舖、一個聰明嘅新幫手，同全倫敦最紅嘅頭髮。
"Mr Holmes," he said, "I have lost the best job in the world."=「福爾摩斯先生，」佢話，「我失去咗世上最好嘅工作。」`, `
"My helper Vincent showed me an advertisement. The Red-Headed League wanted a man with red hair: four pounds a week."=「我嘅幫手 Vincent 俾我睇一個廣告：紅髮會要請一個紅頭髮嘅男人，每星期四鎊。」
"And the work?" asked Holmes.=「工作係乜嘢？」福爾摩斯問。
"To sit in an office from ten to two, and copy out the encyclopaedia. I could not leave the room, not even for a minute."=「由十點到兩點坐喺辦公室，抄寫百科全書。我唔可以離開房，一分鐘都唔得。」`, `
"For eight weeks I wrote about Abbots and Archery and Armour. I had almost finished the letter A."=「八個星期以嚟，我抄咗 Abbots、Archery、Armour。A 字部差唔多抄完喇。」
"Then this morning there was a card on the door: THE RED-HEADED LEAGUE IS DISSOLVED."=「今朝，門上貼住一張卡：紅髮會已經解散。」
Holmes laughed until he had to hold his chair. Then he stopped laughing.=福爾摩斯笑到要扶住櫈。跟住佢唔笑咗。`, `
"This helper of yours. He works for half pay?"=「你呢個幫手，只收一半人工？」
"He says he wants to learn the business. He is always down in the cellar, with his photographs."=「佢話想學做生意。佢成日喺地窖入面整相。」
That afternoon Holmes walked past the shop and hit the ground with his stick. He looked at the helper's knees. Then he walked round the corner, and there was a bank.=嗰日下晝，福爾摩斯行過嗰間舖頭，用手杖敲敲地面。佢睇吓幫手嘅膝頭，跟住轉過街角，嗰度有一間銀行。`, `
"Why would anyone pay a man to copy a book?" he asked me.=「點解會有人出錢請人抄書？」佢問我。
"To get him out of his own house, four hours a day. And why? Because somebody was digging."=「為咗令佢每日離開自己嘅屋企四個鐘。點解？因為有人掘緊地道。」
"His knees were black with earth. The tunnel is finished, so the League is finished too. They will come tonight."=「佢嘅膝頭充滿泥土。地道掘好喇，所以紅髮會都完咗。佢哋今晚就會嚟。」`, `
We waited in the dark under the bank, among boxes of French gold.=我哋喺銀行地下嘅黑暗入面，喺一箱箱法國金幣之間等緊。
A stone in the floor moved. A light came up, then a white hand, then the clever new helper.=地板上一嚿石頭動咗。先係一道光，跟住係一隻白手，跟住係嗰個聰明嘅新幫手。
"It is no use," said Holmes kindly. "You have done very well. Your red-headed idea was new, and it was brilliant."=「冇用㗎喇，」福爾摩斯和氣咁話，「你做得好好。紅頭髮呢個主意好新，都好出色。」`],
    q: [['紅髮會真正嘅目的係乜嘢？', '令店主離開自己嘅舖頭', '出版百科全書', '幫紅頭髮嘅人'], ['福爾摩斯點解睇幫手嘅膝頭？', '睇有冇泥土', '佢受咗傷', '褲好貴'], ['賊人想偷乜嘢？', '銀行嘅金幣', '舖頭入面嘅照片', '百科全書']] }
,

  /* ───── 第十八版：第十四程「好奇心」嘅書 ───── */
  { id: 'b35', lv: 1, en: 'One Move a Day', zh: '一日一步', c: 'green', em: 'parkchess', p: [`
There is a stone table in the park near my home.=我屋企附近嘅公園有一張石桌。
There is a chess game on it. Nobody is playing.=枱上有一盤棋，但冇人捉緊。`, `
One morning I moved a white horse.=有一日朝早，我行咗一步白馬。
The next day, someone had moved a black one.=第二日，有人行咗一步黑馬。
I looked around. I saw only birds.=我周圍睇，淨係見到雀仔。`, `
So I made one move every morning.=於是我每日朝早行一步。
Every evening, someone made one back.=每日傍晚，都有人回我一步。
In the rain, there was a plastic bag over the board.=落雨時，棋盤上冚住一個膠袋。`, `
In April I was sick for a week.=四月，我病咗一星期。
When I came back, the board had not changed.=我返嚟嗰陣，棋盤冇變過。
There was a small note: "Are you all right?"=上面有一張細字條：「你仲好嗎？」`, `
Yesterday I lost the game.=尋日，我輸咗嗰盤棋。
Under my king there was another note.=我嘅國王下面，有另一張字條。
"Again? I am at the next table. I have tea."=「再嚟一盤？我就喺隔籬嗰張枱，有茶。」`],
    q: [['「我」點樣同嗰個人捉棋？', '每日各行一步', '用電話', '每晚見面'], ['點解棋盤一星期冇變？', '對方等緊「我」', '棋子唔見咗', '下大雨'], ['最後嗰個人想做乜嘢？', '見面再捉一盤', '將棋攞走', '賣茶']] },

  { id: 'b36', lv: 1, en: 'The Golden Touch', zh: '點石成金', c: 'ochre', em: 'goldrose', p: [`
This is an old Greek story.=呢個係一個古老嘅希臘故事。
King Midas had a big house, a garden and a little girl.=Midas 王有一間大屋、一個花園，同一個細女。
But he wanted more gold.=但佢想要更多金子。`, `
One day he helped an old man. The man was a friend of a god.=有一日，佢幫咗一個老人家。老人家係神嘅朋友。
"You can have one wish," said the god.=「你可以許一個願。」個神話。
"I want everything I touch to turn to gold!"=「我想我碰到嘅嘢都變成金！」`, `
He touched a chair. Gold! He touched a rose. Gold!=佢碰一碰櫈，變金喇！碰一碰玫瑰，變金喇！
He laughed and ran round the garden.=佢笑住喺花園入面跑嚟跑去。
Then he was hungry.=後來佢餓咗。`, `
He picked up some bread. It was hard and yellow.=佢攞起麪包，麪包又硬又黃。
He picked up a cup. He could not drink the water.=佢攞起杯，水唔可以飲。
His little girl ran in and put her arms round him.=細女跑入嚟，抱住咗佢。
"No!" he cried. It was too late.=「唔好！」佢大叫。太遲喇。`, `
"Please take it back," he told the god. "I was a fool."=「請你收返啦，」佢對個神講，「我真蠢。」
"Then go and wash in the river."=「咁就去河度洗一洗。」
He washed. He carried water home in his two hands.=佢洗咗，又用雙手將水捧返屋企。
He put it on the rose. Then he put it on her.=佢將水灑喺玫瑰上，跟住灑喺個女身上。
She opened her eyes. "Why are you wet?" she said.=佢睜開眼。「你點解濕晒？」佢話。`],
    q: [['Midas 許咗乜嘢願？', '碰到嘅都變成金', '有好多麪包', '永遠唔會死'], ['佢幾時開始後悔？', '想食嘢嗰陣', '碰玫瑰嗰陣', '見到神嗰陣'], ['點樣令個女變返嚟？', '用河水灑喺佢身上', '再碰佢一次', '俾神好多金']] },

  { id: 's1', lv: 2, sr: 'bench', ch: 1, en: 'The Radio', zh: '收音機', c: 'blue', em: 'fixradio', p: [`
Nadia lost her job at the factory in January. In February she asked the library for a table.=一月，Nadia 失去咗工廠嘅工作。二月，佢向圖書館借一張枱。
"What for?" asked the librarian, a quiet woman named Eleanor.=「用嚟做乜嘢？」圖書館員問。佢叫 Eleanor，話唔多。
"To fix things. For free. On Saturdays."=「修嘢。免費。逢星期六。」
Eleanor looked at her for a long time. "Take the one by the back wall," she said.=Eleanor 睇咗佢好耐。「用靠後牆嗰張啦。」佢話。`, `
On the first Saturday, nobody came. Nadia repaired her own glasses.=第一個星期六，冇人嚟。Nadia 整好咗自己嘅眼鏡。
On the second Saturday, a boy put an old brown radio in front of her.=第二個星期六，一個男仔將一部棕色舊收音機放喺佢面前。
"It was my great-grandfather's," he said. "It only whispers."=「係我曾祖父嘅，」佢話，「佢只會細細聲講嘢。」`, `
She took out four screws and lifted the back off.=佢拆咗四粒螺絲，打開後蓋。
It was dusty, but the work inside was beautiful. Every wire was tied with red thread.=入面有好多灰塵，但手工好靚，每條電線都用紅線綁好。
Then she saw why it whispered. Something was stuck behind the speaker.=跟住佢見到部機點解細細聲：喇叭後面卡住一樣嘢。`, `
It was a small iron key, wrapped in paper.=嗰個係一條細鐵鎖匙，用紙包住。
On the paper, in neat blue letters, someone had written: "For E., when you are ready."=紙上有整齊嘅藍色字：「俾 E，等你準備好嗰陣。」
In the corner there was a drawing of an owl.=角落畫咗一隻貓頭鷹。`, `
"Is there an E. in your family?" Nadia asked.=「你屋企有冇名字係 E 開頭嘅人？」Nadia 問。
The boy thought. "Only my cat. And he is not ready for anything."=男仔諗咗諗。「得我嘅貓。而佢乜嘢都未準備好。」
She turned the radio on. A trumpet jumped out of it, loud and clear.=佢打開收音機，小號聲跳咗出嚟，又響又清楚。
At the desk across the room, Eleanor dropped a whole pile of books.=房另一邊嘅櫃枱，Eleanor 跌咗成疊書落地。`],
    q: [['收音機點解只會細細聲講嘢？', '喇叭後面卡住嘢', '電池快用完', '有一條線斷咗'], ['字條上寫咗乜嘢？', '俾 E，等你準備好', '小心觸電', '請整返好我'], ['最後 Eleanor 點解跌咗書？', '佢好似知啲乜嘢', '書太重', '佢唔鍾意音樂']] },

  { id: 's2', lv: 2, sr: 'bench', ch: 2, en: 'Ten Past Four', zh: '四時十分', c: 'blue', em: 'fixclock', p: [`
After the radio, people talked. By March there was a queue.=收音機之後，消息傳開咗。到咗三月，已經有人排隊。
Nadia fixed a toaster, two lamps and a doll that said "Mama" in a man's voice.=Nadia 修咗一部多士爐、兩盞燈，同一個用男人聲叫「媽媽」嘅洋娃娃。`, `
Then Mrs Achebe brought a kitchen clock.=後來 Achebe 太太攞嚟一個廚房時鐘。
"It stops every day at ten past four," she said. "Every day, for thirty years."=「佢每日四時十分就停，」佢話，「三十年嚟，日日咁。」
"And you never had it repaired?"=「你從來冇攞去修？」
"I drink my tea at ten past four. It was very useful."=「我四時十分飲茶，佢好有用。」`, `
"So why now?" asked Nadia.=「咁點解而家要修？」Nadia 問。
"Last week it stopped at five. My whole day was wrong."=「上星期佢五點先停，我成日都亂晒。」
Nadia opened it. Red thread again. A small owl again, cut into the wood.=Nadia 打開佢。又係紅線，木頭上又刻住一隻貓頭鷹。`, `
Something thin had slipped down between the wheels.=有一片薄薄嘅嘢滑到齒輪中間。
It was half of a drawing: some shelves, a line of numbers and an arrow.=嗰個係半幅圖：幾個書架、一行數字同一個箭咀。
"Who sold you this clock?" she asked.=「呢個鐘係邊個賣俾你嘅？」佢問。
"Nobody sold it. Mr Brand mended it. He mended everything in this town."=「唔係買嘅，係 Brand 先生修嘅。鎮上乜嘢都係佢修嘅。」`, `
"Where is his shop?"=「佢嘅舖頭喺邊度？」
Mrs Achebe looked surprised. "You are sitting in it, dear. They built the library over it."=Achebe 太太好驚訝。「親愛嘅，你而家就坐喺入面。圖書館就起喺上面。」
Nadia looked at the back wall. It was only a wall, with a shelf of maps.=Nadia 望一望後牆。只係一幅牆，擺住一架地圖。
She fixed the clock. It still stops at ten past four. Mrs Achebe had asked for that.=佢整好咗時鐘。佢仍然喺四時十分停。嗰個係 Achebe 太太要求嘅。`],
    q: [['時鐘每日幾時停？', '四時十分', '五點', '中午'], ['Brand 先生嘅舖頭以前喺邊度？', '就喺圖書館呢個位置', '喺廚房隔籬', '喺另一個城市'], ['整返好之後，時鐘點樣？', '照樣喺四時十分停', '永遠唔會停', '唔可以再用']] },

  { id: 's3', lv: 2, sr: 'bench', ch: 3, en: 'The Owl', zh: '貓頭鷹', c: 'blue', em: 'fixowl', p: [`
Now Nadia looked for owls.=從此 Nadia 周圍搵貓頭鷹。
She found one under a sewing machine, and one inside the church bell rope box.=佢喺一部衣車下面搵到一隻，喺教堂放鐘繩嘅箱入面又搵到一隻。
A man at the bus station let her look at the ticket machine. There it was, behind the coins.=巴士站嘅人俾佢睇吓售票機。硬幣後面，果然有一隻。`, `
The other half of the drawing was in a music box.=另一半嘅圖，收埋喺一個音樂盒入面。
It belonged to the baker. It played nine notes and then coughed.=音樂盒係麪包師傅嘅，彈完九個音就會咳。
She put the two halves together on the table. Shelves. Numbers. An arrow.=佢將兩半圖喺枱上拼好。書架、數字、箭咀。
Under the arrow there were two words: "Small door."=箭咀下面有兩個字：「細門」。`, `
"Tell me about Mr Brand," she said to Mrs Achebe.=「同我講吓 Brand 先生啦。」佢對 Achebe 太太講。
"He had a daughter. She wanted to learn his work. He said it was no job for a girl."=「佢有一個女，想跟佢學手藝。佢話嗰啲唔係女仔做嘅工作。」
"What happened?"=「後來呢？」
"They shouted. She left. He was sorry the same evening, but she was already on a train."=「佢哋嘈咗一場，個女走咗。佢當晚就後悔，但個女已經上咗火車。」`, `
"Did he write to her?"=「佢有寫信俾佢嗎？」
"He did not know where. So he put notes inside the things he fixed. He thought: one day she will open one."=「佢唔知寄去邊度。所以佢將字條放入整返好嘅嘢入面。佢諗：總有一日，個女會打開其中一件。」
Nadia could not speak for a moment.=Nadia 一時講唔出話嚟。
"Did she ever come back?"=「個女有冇返嚟？」`, `
"Years later, when he was gone. She asked for a job here, and she never told anyone why."=「好多年後先返嚟，嗰陣佢已經唔喺度。個女喺呢度搵咗份工，從來冇話俾人知原因。」
Mrs Achebe finished her tea.=Achebe 太太飲完咗茶。
"You know her," she said. "She gave you this table."=「你認識佢嘅，」佢話，「呢張枱就係佢俾你嘅。」`],
    q: [['Brand 先生點解同女嗌交？', '佢唔俾個女學修嘢', '佢整壞咗收音機', '佢想賣咗舖頭'], ['佢點解將字條放入整返好嘅嘢入面？', '希望女有一日打開', '驚唔記得', '想做廣告'], ['佢嘅女係邊個？', 'Eleanor', 'Achebe 太太', 'Nadia']] },

  { id: 's4', lv: 2, sr: 'bench', ch: 4, en: 'The Small Door', zh: '細門', c: 'blue', em: 'fixdoor', p: [`
Nadia waited until the library closed.=Nadia 等到圖書館閂門。
She put the key and the two halves of the drawing on Eleanor's desk. She did not say anything.=佢將鎖匙同兩半張圖放喺 Eleanor 嘅枱上，乜嘢都冇講。
Eleanor touched the red thread. "I heard that radio," she said, "and I knew."=Eleanor 摸一摸嗰條紅線。「我一聽到嗰部收音機，」佢話，「就知喇。」`, `
"Why did you never look?"=「你點解從來冇搵？」
"I opened nothing for thirty years. I was afraid there would be no note."=「三十年嚟，我乜嘢都冇打開過。我驚入面冇字條。」
"And if there was?"=「如果有呢？」
"Then I would have to stop being angry."=「咁我就唔可以再嬲喇。」`, `
They moved the shelf of maps. Behind it there was a small door, no higher than a chair.=佢哋搬開擺地圖嗰個架。後面有一道細門，只係高過張櫈少少。
The key turned as if someone had oiled it yesterday.=鎖匙一轉就開，好似尋日先有人加過油。
Eleanor had to go in on her knees.=Eleanor 要跪住爬入去。`, `
Inside there was a workbench, a lamp and forty years of dust.=入面有一張工作枱、一盞燈，同四十年嘅灰塵。
There were two chairs. One was his. The other was new, and lower, and nobody had ever sat on it.=有兩張椅。一張係佢嘅。另一張係新嘅，矮少少，從來冇人坐過。
On it was a box of tools, with a name cut into the lid: ELEANOR.=椅上有一個工具箱，個蓋上面刻住名字：ELEANOR。`, `
She opened it. Every tool was the right size for a smaller hand.=佢打開佢。每件工具嘅大細，都適合比較細嘅手。
There was no letter. There did not need to be one.=入面冇信，亦唔使有。
Nadia said quietly, "The baker's music box still coughs. I cannot find out why."=Nadia 輕聲講：「麪包師傅嘅音樂盒仲喺咳，我搵唔到原因。」`, `
Eleanor sat down on the low chair. She turned on the lamp. It worked.=Eleanor 坐上嗰張矮椅，打開燈。盞燈着咗。
"Pass me the small screwdriver," she said.=「將細嘅螺絲批遞俾我。」佢話。
The sign on the library door is different now: REPAIRS, SATURDAYS AND SUNDAYS. ASK FOR EITHER OF US.=圖書館門上嘅牌子換咗：維修，星期六同星期日，搵我哋邊一個都可以。`],
    q: [['Eleanor 點解一直唔去搵字條？', '驚入面乜嘢都冇', '佢唔知有細門', '佢好忙'], ['第二張椅係俾邊個嘅？', '俾個女，一齊做嘢', '俾客人坐', '俾 Nadia'], ['最後圖書館有乜嘢改變？', '兩個人一齊修嘢', '閂門咗', '收音機唔見咗']] },

  { id: 'd35', lv: 3, en: 'The Film Star and the Torpedo', zh: '女明星同魚雷', c: 'plum', em: 'hedystar', p: [`
In 1941, the most beautiful woman in Hollywood spent her evenings at a drawing table.=1941 年，荷里活最靚嘅女人，夜晚都坐喺繪圖枱前。
Hedy Lamarr was a star. Directors gave her good dresses and very few lines.=Hedy Lamarr 係大明星。導演俾佢靚嘅裙，但好少俾佢對白。
She was bored. So, when the filming stopped, she invented things.=佢覺得好悶。所以，拍完戲之後，佢就去發明嘢。`, `
She had been born in Vienna. Her first husband sold weapons, and he took her to his business dinners.=佢喺維也納出世。第一任老公賣軍火，成日帶佢去生意飯局。
The men talked about ships and guns in front of her. Nobody imagined that she was listening.=男人喺佢面前傾軍艦同槍炮，冇人諗到佢聽緊。
She was. One day she packed her bags and ran away, and she took what she had heard with her.=佢喺度聽。有一日佢收拾行李逃走，將聽到嘅一切都帶走咗。`, `
Now there was a war. A torpedo could be guided by radio, but an enemy could find the radio signal and block it.=後來戰爭爆發。魚雷可以用無線電導航，但敵人搵到信號，就可以將佢截斷。
Her idea was simple. What if the signal kept jumping from one frequency to another?=佢嘅諗法好簡單：如果信號不停由一個頻率跳到另一個呢？
The enemy could not block what he could not find. But the ship and the torpedo had to jump together, at exactly the same moment.=敵人搵唔到，就截唔斷。但軍艦同魚雷一定要喺同一刻一齊跳。`, `
She told her neighbour at dinner, a composer named George Antheil.=食晚飯時，佢將呢件事話俾咗鄰座嘅作曲家 George Antheil。
It was a lucky choice. He had once written music for player pianos, which play by themselves from a roll of paper with holes in it.=佢搵啱人。佢曾經為自動鋼琴寫曲，嗰種琴靠一卷有洞嘅紙自己彈奏。
He knew how to make several of them play in time. Two rolls, one in the ship and one in the torpedo, could change the signal in the same way.=佢識得點樣令幾部琴同步。兩卷紙，一卷喺軍艦，一卷喺魚雷，就可以用同樣嘅方式轉換信號。`, `
In August 1942 they received a patent. They offered it to the Navy.=1942 年 8 月，佢哋攞到專利，將佢交俾海軍。
The Navy said that the machine would be too big to fit in a torpedo, and put the papers away.=海軍話嗰部機器太大，放唔入魚雷，就將文件收埋咗。
People told her that a film star could help the war more by selling war bonds. She sold millions of dollars' worth.=有人對佢話，明星去賣戰爭債券，幫更大。佢賣出咗幾百萬元。`, `
Twenty years later, when the patent had run out, the Navy began to use signals that jumped. She was paid nothing.=二十年後，專利已經過期，海軍先開始用會跳嘅信號。佢一分錢都冇收到。
Today many wireless machines share crowded air with the help of ideas like hers.=今日，好多無線裝置要喺擠迫嘅空中分享信號，靠嘅就係呢類諗法。
When an award finally came, she was over eighty and living quietly, far from the cameras.=等到終於有獎頒俾佢，佢已經八十多歲，過住平靜嘅生活，遠離鏡頭。
For most of her life the world had looked at her. It had taken fifty years to listen.=佢一生大部分時間，全世界都望住佢。要到五十多年後，先有人聽佢講嘢。`],
    q: [['佢嘅主意係乜嘢？', '令信號不停轉換頻率', '將魚雷做得更加細', '用電影呃敵人'], ['作曲家點樣幫手？', '用自動鋼琴嘅紙卷令兩邊同步', '寫咗一首軍歌', '認識海軍嘅人'], ['最後一句想講乜嘢？', '人人淨係睇外表，好遲先聽佢嘅話', '佢嘅電影太舊', '佢講嘢太細聲']] },

  { id: 'd36', lv: 3, en: 'The Thread', zh: '迷宮入面嘅線', c: 'navy', em: 'mazethread', p: [`
This is an old Greek story, told again in simple English.=呢個係一個古老嘅希臘故事，用淺英文重新講一次。
Under the palace of Crete there was a maze. In the middle of the maze lived the Minotaur, half man, half bull.=克里特王宮下面有一座迷宮。迷宮中間住咗 Minotaur，一半係人，一半係牛。
Every nine years, a ship came from Athens with fourteen young people in it. It always went home empty.=每九年，就有一艘船由雅典嚟，載住十四個後生仔。船成日吉住返去。`, `
"This time I will go," said Theseus, the king's son, "and I will kill it."=「今次我去，」國王嘅仔 Theseus 話，「我會殺死佢。」
His father could not stop him. "The ship has a black sail," the old man said. "If you live, change it for a white one. Then I will know before you land."=爸爸阻止唔到佢。「嗰艘船用黑帆，」老人家話，「如果你在生，就換上白帆。咁你未上岸，我就會知。」
Theseus promised.=Theseus 應承咗。`, `
In Crete, the king's daughter saw him walk off the ship. Her name was Ariadne.=喺克里特，國王嘅女望住佢落船。佢叫 Ariadne。
"You may be strong enough to kill it," she told him that night. "But nobody has ever found the way out."=「你可能夠強壯，可以殺死佢，」嗰日夜晚佢對佢話，「但從來冇人搵得到出口。」
She put something small into his hand. It was a ball of thread.=佢將一件細嘢放喺佢手入面。嗰個係一個線球。`, `
He tied one end to the door and walked into the dark.=佢將一端綁喺門上，行入黑暗。
Left, right, left again. The passages looked the same. He let the thread run through his fingers.=左，右，再左。通道睇落都一樣。佢俾線由指間滑過。
He smelled the monster before he heard it, and he heard it before he saw it.=佢先聞到怪物嘅氣味，再聽到聲，最後先見到佢。
It was a short fight. It was a long way back. But the thread was there, all the way to the door.=打鬥好短，返去嘅路好長。但嗰條線一直喺，直到門口。`, `
They sailed that night, all of them, and Ariadne too.=當晚佢哋全部上船離開，Ariadne 都一齊走。
On the way they stopped at an island. She fell asleep on the beach, and in the morning the ship was gone.=途中佢哋停喺一個細島。佢喺沙灘上瞓着咗，到咗朝早，船已經唔見喇。
The old writers do not agree about why. Some say a god wanted her. Some say that he simply forgot.=古時嘅作家講法唔同。有人話有一個神想得到佢，都有人話，佢只係唔記得咗。`, `
He forgot something else as well.=佢仲唔記得咗另一件事。
Every day the old king had stood on a high rock, watching the sea.=老國王每日企喺高高嘅岩石上，望住大海。
At last he saw the ship. The sail was black.=終於，佢見到咗嗰艘船。帆係黑色嘅。
He did not wait for it to come closer. The sea under that rock still has his name: the Aegean.=佢冇等船駛近。岩石下嘅嗰片海，今日仍然用佢嘅名字：愛琴海。
Theseus had remembered every turn of the maze. It was the easy things that he lost.=迷宮入面每一個彎，Theseus 都記得。佢失去嘅，都係容易記住嘅嘢。`],
    q: [['Ariadne 俾咗佢乜嘢？', '一個線球', '一把劍', '一幅地圖'], ['國王見到黑帆，以為點樣？', '仔死咗', '有敵人嚟', '船要沉咗'], ['最後一句係講乜嘢？', '佢勝過最難嘅，但唔記得咗簡單嘅承諾', '迷宮好容易走', '佢記性一直好好']] },

  /* ───── 第十九版：第十五程「冒險」嘅書 ───── */
  { id: 'b37', lv: 1, en: 'The Last Tomato', zh: '最後一個番茄', c: 'red', em: 'lasttomato', p: [`
I have a very small garden. It is one pot on the balcony.=我有一個好細嘅花園，就係露台上嘅一個花盆。
In May I planted a tomato in it.=五月，我喺盆入面種咗一棵番茄。
I watered it every day. I talked to it every night.=我每日淋水，每晚跟佢講嘢。`, `
In August there were seven green tomatoes.=八月，結咗七個青番茄。
One turned red. The next morning it was gone.=其中一個變紅咗。第二日朝早，佢唔見咗。
Another one turned red. Gone!=另一個又變紅咗。又唔見咗！`, `
I sat behind the curtain with a cup of tea and waited.=我攞住一杯茶，坐喺窗簾後面等。
A thief came at six. He was fat and grey, and he had a long tail.=六點，賊仔嚟咗。佢又肥又灰，有一條長尾。
He took number six in his two small hands and ate it slowly.=佢用一雙細手攞住第六個，慢慢咁食。
He looked at me. He did not run.=佢望住我，冇逃走。`, `
Now there was only one tomato left.=而家淨返一個番茄。
I could pick it tonight, green and hard.=我可以今晚就摘，又青又硬。
Or I could wait one more day.=都可以多等一日。`, `
I waited. In the morning the tomato was still there, big and red.=我等咗。朝早，番茄仲喺度，又大又紅。
Next to it there was a nut.=隔籬放住一粒果仁。
I cut the tomato in two and put half outside.=我將番茄切成兩半，一半放喺出面。`],
    q: [['賊仔係邊個？', '一隻松鼠', '鄰居嘅細路', '一隻貓'], ['果仁係邊個放嘅？', '賊仔', '「我」', '風吹嚟嘅'], ['最後「我」點解切開番茄？', '分一半俾佢', '驚番茄壞咗', '想種多一棵']] },

  { id: 'b38', lv: 1, en: 'Two Seats by the Window', zh: '窗邊嘅兩個座位', c: 'teal', em: 'twoseats', p: [`
Mr Bell always buys two seats on the plane.=Bell 先生搭飛機，成日買兩個座位。
He sits by the window. The seat next to him is empty.=佢坐窗邊，隔籬嘅座位吉住。
On the empty seat he puts a yellow hat.=佢喺空位上放一頂黃色帽。`, `
"Sir, can I put this up there for you?" asks the young woman.=「先生，我替你放上去好嗎？」後生嘅空姐問。
"No, thank you," he says. "She likes to look out."=「唔使咗，多謝，」佢話，「佢鍾意睇窗外。」
The young woman looks at the hat. Then she brings two cups of tea.=佢睇吓帽，跟住攞嚟兩杯茶。`, `
Behind him there is a boy. It is his first time on a plane.=佢後面有個男仔，第一次搭飛機。
His seat has no window. He tries not to cry.=佢嘅座位冇窗。佢忍住唔喊。
The plane starts to move. It is very loud.=飛機開始動，聲好大。`, `
Mr Bell looks at the hat for a long time.=Bell 先生望住嗰頂帽子，睇咗好耐。
"Would you mind, dear?" he asks it.=「親愛嘅，你介意嗎？」佢問帽。
Then he turns round. "Young man, there is a free seat here."=跟住佢轉過身嚟。「細朋友，呢度有個空位。」`, `
The boy puts the yellow hat on his head and looks out.=男仔戴上黃色帽，望出窗外。
"I can see the sea! I can see a boat! It is so small!"=「我見到大海！見到一隻船！好細呀！」
Mr Bell closes his eyes. "Tell me everything," he says.=Bell 先生閉上眼。「全部話俾我知啦。」佢話。
"That is just what she used to do."=「佢以前就係咁樣嘅。」`],
    q: [['黃色帽最可能係邊個嘅？', '佢過身嘅太太', '佢嘅女', '嗰個男仔'], ['男仔點解想喊？', '佢驚，又冇窗', '佢唔見咗帽', '佢肚餓'], ['「佢以前就係咁樣」，係點樣？', '將見到嘅都話出嚟', '戴住帽瞓覺', '成日飲茶']] },

  { id: 't1', lv: 2, sr: 'tin', ch: 1, en: 'The Wall', zh: '牆', c: 'forest', em: 'wallmap', p: [`
Grandma's house had been empty since March. Now it had to be sold.=外婆嘅屋由三月起就吉住。而家要賣咗佢。
Iris and her brother Cal had two weeks to paint the walls and mend the roof.=Iris 同哥哥 Cal 有兩個星期時間油牆、修屋頂。
The kitchen was full of dust, so Cal kept the door open with a heavy old tin.=廚房全係灰塵，所以 Cal 用一個好重嘅舊鐵盒頂住門，等佢開住。`, `
He knocked on the wall beside the oven. "Listen," he said. "It is hollow."=佢敲敲焗爐隔籬嘅牆。「你聽，」佢話，「入面係吉嘅。」
He made a small hole, and then a bigger one.=佢開咗一個細洞，跟住開大少少。
There were no wires behind the wall, and no pipes. There was nothing but an old envelope.=牆後面冇電線，都冇水管，得一個舊信封。`, `
Inside it was a map, drawn by hand in blue ink.=入面係一張地圖，用藍色墨水手畫嘅。
They knew the place at once. It was the bay outside the window.=佢哋一睇就認得，係窗外嗰個海灣。
But Grandma had added four little pictures: a shell, a boot, a star and a flower.=但外婆加咗四個小圖畫：一個貝殼、一隻靴、一粒星同一朵花。
Under them she had written one line. "Four places, four numbers. Go when the sea goes out."=下面佢寫咗一行字：「四個地方，四個數字。退潮時去。」`, `
"Treasure," said Cal. He was forty-one years old, and he was smiling like a boy.=「係寶藏。」Cal 話。佢四十一歲喇，笑得好似個男仔仔。
"Grandma sold fish," said Iris. "She had no treasure."=「外婆係賣魚嘅，」Iris 話，「佢冇寶藏。」
"Then why did she bury a map in a wall?"=「咁佢點解將地圖收喺牆入面？」`, `
Iris looked out at the water. It was coming in, grey and slow.=Iris 望住出面嘅海水。灰色嘅水正慢慢漲上嚟。
On the wall by the window hung this year's calendar. Grandma had bought it at Christmas, when she was already ill.=窗邊牆上掛住今年嘅月曆。外婆聖誕節買嘅，嗰陣佢已經病喇。
Nearly every page was empty.=差唔多每一頁都係空白嘅。
But beside tomorrow's date, in blue ink, there was a small shell.=但喺聽日嘅日期隔籬，有一個用藍色墨水畫嘅細貝殼。`],
    q: [['佢哋返嚟呢間屋做乜嘢？', '執拾好，準備賣咗', '搵寶藏', '睇外婆'], ['Cal 用乜嘢頂住廚房門？', '一個舊鐵盒', '一張地圖', '一桶油漆'], ['月曆上嘅貝殼有乜嘢意思？', '外婆一早就計劃好', '聽日係生日', '細路亂畫嘅']] },

  { id: 't2', lv: 2, sr: 'tin', ch: 2, en: 'The Tide', zh: '潮水', c: 'forest', em: 'tidepath', p: [`
At twenty to six the next morning, the sea was a long way out.=第二日朝早五時四十分，海水退得好遠。
A line of black stones led from the beach to Shell Rock, half a mile away. Iris had never seen it before.=一排黑色石頭由沙灘通往半英里外嘅貝殼石。Iris 從來冇見過呢條路。
"How long do we have?" asked Cal.=「我哋有幾多時間？」Cal 問。
"Fifty minutes. After that, the path goes under."=「五十分鐘。之後，路就會俾水冚住。」`, `
The stones were wet and green. Cal fell twice and kept singing.=石頭又濕又綠。Cal 跌咗兩次，仲係不停唱歌。
On the rock there was no box and no cross. There was nothing but birds.=岩石上冇箱，都冇交叉記號，得雀。
They looked under every stone. Forty minutes had already gone.=佢哋翻開每一塊石頭。四十分鐘已經過去。`, `
Then Iris stopped looking for treasure and thought about Grandma instead.=跟住 Iris 唔再搵寶藏，改為諗吓外婆。
Grandma was short. Grandma had bad knees. Wherever she went, she looked for a place to sit.=外婆生得矮，膝頭唔好。無論去到邊度，佢都先搵地方坐。
In the middle of the rock there was one flat stone. Iris sat down on it.=岩石中央有一塊平嘅石頭。Iris 坐低咗。
Between her feet, cut deep into the rock, was the number 7.=喺佢兩腳之間，深深刻住一個數字：7。`, `
"Cal!" she shouted. He did not answer. He was staring at the beach.=「Cal！」佢大叫。佢冇答，只係呆呆望住沙灘。
The first stones had disappeared.=最前面嘅石頭已經唔見喇。
They ran. The water was round their ankles, and then it was round their knees.=佢哋拔腳就跑。水浸到腳踝，跟住浸到膝頭。
"Take my hand," said Cal. "Whatever you do, do not stop."=「拉住我嘅手，」Cal 話，「無論點樣都唔好停。」`, `
For a long time they lay on the sand, wet and laughing.=佢哋瞓喺沙上好耐，全身濕透，不停咁笑。
"We have not done that for thirty years," said Iris.=「我哋三十年冇咁樣玩過喇。」Iris 話。
"One number," said Cal. "Three to go."=「一個數字，」Cal 話，「仲有三個。」
Iris took out the map. It was wet, but the ink had not run. Grandma had used a pen for boats.=Iris 攞出地圖。地圖濕咗，但墨水冇化開。外婆用嘅係寫船身嘅筆。
The next picture was the boot.=下一幅圖畫，係靴子。`],
    q: [['佢哋有幾多時間？', '五十分鐘', '五個鐘', '成日'], ['Iris 點樣搵到數字？', '諗起外婆總要坐低', '翻開石頭', '跟住雀仔'], ['點解要跑？', '潮水漲返嚟', '有人追', '下大雨']] },

  { id: 't3', lv: 2, sr: 'tin', ch: 3, en: 'The Old Climber', zh: '老登山家', c: 'forest', em: 'oldboot', p: [`
The boot was drawn beside the last house on the hill.=靴子畫喺山上最後一間屋隔籬。
An old man opened the door before they could knock.=佢哋仲未敲門，一個老人家就開咗門。
"You took your time," he said. "I have been waiting since March."=「你哋真慢，」佢話，「我由三月等到而家。」`, `
His name was Mr Haddad. His legs were weak now, but his walls were covered in mountains.=佢叫 Haddad 先生。佢嘅腳已經冇力，但牆上掛滿雪山嘅相。
In one photo a young woman stood on a summit in big boots, laughing at the sky.=其中一張，一個後生女人着住大靴企喺山頂，對住天空大笑。
"That is Grandma," said Iris slowly. "But Grandma was afraid of stairs."=「嗰個係外婆，」Iris 慢慢咁講，「但外婆連樓梯都驚。」`, `
"She was afraid of nothing," said the old man. "Her knees were bad because of me."=「佢乜嘢都唔驚，」老人家話，「佢嘅膝頭唔好，係因為我。」
"In 1961 I fell into a hole in the ice. She lay in the snow and held the rope for five hours."=「1961 年，我跌入一個冰洞。佢伏喺雪地上，拉住繩子五個鐘。」
"She never told us that."=「佢從來冇話過俾我哋知。」
"I asked her not to. You see, I was the guide."=「係我叫佢唔好講嘅。你知，我先係嚮導。」`, `
He gave them an old boot, as hard as wood. Inside, in blue ink, was the number 2.=佢俾佢哋一隻舊靴，硬得好似木頭。入面用藍色墨水寫住數字 2。
"And the star?" asked Cal. "Is it in the sky?"=「嗰顆星呢？」Cal 問，「喺天上嗎？」
Mr Haddad put soup on the table. "It is nearer than that," he said. "Go home and go to bed."=Haddad 先生將湯放喺枱上。「近過嗰度，」佢話，「返屋企瞓覺啦。」`, `
So they lay down in their old room, in two beds that were much too short, and turned off the light.=於是佢哋瞓喺以前嘅瞓房，瞓喺兩張太短嘅牀上，熄咗燈。
On the ceiling, the plastic stars of their childhood were still shining, green and weak.=天花板上，細個嗰陣貼嘅塑膠星星仍然發住微弱嘅綠光。
"Cal," said Iris after a while. "Who put those up?"=「Cal，」過咗一陣，Iris 話，「嗰啲係邊個貼嘅？」
"Grandma did. When we were small."=「外婆呀，我哋細個嗰陣貼嘅。」
"Look at the big ones. Only the big ones."=「你睇嗰啲大嘅。淨係睇大嘅。」
There were nine of them, and they made a 4.=一共九顆，排成一個 4 字。`],
    q: [['外婆嘅膝頭點解唔好？', '以前救過 Haddad 先生', '賣魚太辛苦', '跌落樓梯'], ['佢點解從來冇講過？', 'Haddad 先生叫佢唔好講', '佢唔記得咗', '冇人相信'], ['「星」喺邊度？', '瞓房嘅天花板', '夜空', '靴子入面']] },

  { id: 't4', lv: 2, sr: 'tin', ch: 4, en: 'The Tin', zh: '鐵盒', c: 'forest', em: 'seedtin', p: [`
Now only the flower was left. On the map it stood beside Grandma's own front door.=而家淨返嗰朵花。地圖上，佢就喺外婆屋企嘅大門隔籬。
But there were no flowers there, only grass. She had stopped planting when her knees got worse.=但嗰度冇花，得草。佢膝頭變差之後，就唔再種花喇。
They dug for two days. They found a spoon, a toy car and a great many stones.=佢哋掘咗兩日，搵到一隻匙羹、一架玩具車，仲有好多石頭。`, `
On Friday a young woman came to look at the house. She had a baby on her back.=星期五，一個後生女人嚟睇樓。佢孭住一個BB。
"What a pity," she said at the door. "The blue flowers have gone."=「真可惜，」佢企喺門口話，「藍色嘅花冇咗。」
"What blue flowers?" asked Iris.=「乜嘢藍色嘅花？」Iris 問。
"There is an old photo in the library. They grew all round the number."=「圖書館有張舊相，花開滿門牌嘅四周。」`, `
Iris pulled away the dead leaves beside the door. Under them was a small white plate with the number of the house: 9.=Iris 撥開門邊嘅枯葉，下面有一塊白色細牌，寫住門牌號碼：9。
In forty years nobody had needed it. The postman knew everyone.=四十年嚟，冇人需要睇佢。郵差識晒所有人。
"Seven, two, four, nine," said Cal. "Wonderful. But four numbers for what?"=「7、2、4、9，」Cal 話，「太好喇。但四個數字用嚟做乜嘢？」
Then he stopped. He was looking at the kitchen door.=跟住佢停住咗。佢正望住廚房門。
For twelve days, a heavy old tin had kept it open. On its lid there was a lock.=十二日以嚟，一個好重嘅舊鐵盒一直頂住嗰道門。個盒蓋上面，有一把鎖。`, `
It opened with a click. There was no gold. There were forty small envelopes of seeds, and a letter.=「咔」一聲，鎖開咗。入面冇黃金，得四十細包種子，同一封信。
"My dears," it said. "If I had left you money, you would have shared it and gone home."=「親愛嘅，」信上寫道，「如果我留錢俾你哋，你哋分完就會各自返屋企。」
"This way you got wet together, you met my oldest friend, and you slept in your old beds."=「咁樣，你哋就一齊整濕咗身，見過我最老嘅朋友，仲瞓過以前嘅牀。」
"That was the treasure. The seeds are only for the garden."=「嗰啲就係寶藏。種子不過係俾花園嘅。」`, `
Iris read it twice. Cal went outside to look at the sky for a while.=Iris 讀咗兩次。Cal 走出去，睇咗一陣天空。
The young woman was still at the gate with her baby. "So," she said, "when could we move in?"=後生女人仍然攬住BB企喺閘門口。「咁，」佢話，「我哋幾時可以搬入嚟？」
Iris looked at the grass, and at the sea, which was going out again.=Iris 望住草地，又望住大海。海水又退緊喇。
"I am so sorry," she said. "It is not for sale."=「真係好對唔住，」佢話，「呢間屋唔賣喇。」
Then she held out one small envelope. "But please take some blue ones."=跟住佢遞上一細包種子。「不過，請攞少少藍色嘅花返去。」`],
    q: [['第四個數字喺邊度？', '門牌上', '花園嘅泥土入面', '鐵盒入面'], ['鐵盒一直喺邊度？', '頂住廚房門', '埋喺草地下', '圖書館'], ['外婆講嘅「寶藏」係乜嘢？', '兄妹一齊過嘅日子', '四十包種子', '呢間屋']] },

  { id: 'd37', lv: 3, en: 'Miss Unsinkable', zh: '永遠唔沉沒嘅女人', c: 'navy', em: 'threeships', p: [`
When Violet Jessop was a child in Argentina, she became very ill. The doctors said that she would soon die.=Violet Jessop 細個嗰陣住喺阿根廷，生咗一場大病。醫生話佢好快就會死。
She did not. It was the first time that people were wrong about her.=佢冇死。呢次係人哋第一次睇錯佢。
At twenty-one she went to work at sea. She made beds, carried tea and looked after passengers who were seasick.=二十一歲，佢開始喺船上工作：鋪牀、端茶、照顧暈船嘅搭客。`, `
In 1911 she was on the Olympic, the largest passenger ship in the world, when a warship hit it. The Olympic had two large holes in its side, but it got home.=1911 年，佢喺當時世界最大嘅客輪奧林匹克號上，一艘軍艦撞咗上嚟。船身穿咗兩個大窿，但仍然返得到港。
Seven months later she joined its sister ship. People said that this one could not sink.=七個月後，佢轉到佢嘅姊妹船工作。人哋話，呢艘船唔會沉。
It was called the Titanic.=佢叫鐵達尼號。`, `
On the night of the fourteenth of April 1912, she was almost asleep when she heard a long, tearing noise.=1912 年 4 月 14 日夜晚，佢就快瞓着時，聽到一陣長長嘅撕裂聲。
She was told to stand on deck and show frightened passengers how to stay calm.=佢奉命企喺甲板上，俾受驚嘅搭客睇吓點樣保持冷靜。
As her lifeboat went down, an officer put something in her arms. It was a baby.=佢嘅救生艇放落去嗰陣，一個船員將一樣嘢塞入佢懷度。係一個BB。
She held it against her all night, in the dark, on a sea as flat as glass.=佢成晚喺黑暗中攬實個BB，海面平得好似玻璃。
In the morning, on the ship that saved them, a woman ran up, took the baby and ran away, crying. She did not say a word.=朝早，喺救起佢哋嘅船上，一個女人跑過嚟，搶過BB，喊住跑開，一句話都冇講。`, `
There was a third sister. During the First World War the Britannic was a hospital ship, and Violet was on it as a nurse.=仲有第三艘姊妹船。第一次世界大戰時，唔列顛號係一艘醫院船，Violet 喺船上當護士。
On a bright morning in November 1916, near Greece, there was a loud bang. In less than an hour the ship was gone.=1916 年 11 月一個晴朗嘅朝早，喺希臘附近，船上傳嚟一聲巨響。唔到一個鐘，船就沉咗。
Her lifeboat was being pulled towards the turning propellers, so she jumped.=佢嘅救生艇俾水扯緊去轉動嘅螺旋槳，於是佢跳咗落去。
Something hit her head, hard. Years later, a doctor looked at an X-ray and asked when she had broken her skull.=有嘢重重撞到佢嘅頭。多年之後，醫生望住 X 光片，問佢幾時撞裂過頭骨。`, `
She did not lose everything that day. After the Titanic, a friend had joked that before the next disaster she should find her toothbrush first.=嗰日佢並冇失去一切。鐵達尼號之後，朋友開玩笑講，下次遇上災難之前，記得先攞牙刷。
So, before she left her room on the Britannic, she did.=所以，喺唔列顛號上，離開房之前，佢真係攞咗。`, `
You might think that she never went near a ship again. She was back at work in 1920, and she stayed at sea for another thirty years.=你可能以為佢從此唔再上船。1920 年，佢又返到船上工作，一做又係三十年。
When she finally stopped, she bought a small house in the English countryside, a long way from the water, and kept chickens.=最後退休時，佢喺英國鄉下買咗一間細屋，離海好遠，養咗一羣雞。
She died in 1971, at the age of eighty-three. In the end it was her heart that stopped her, and not the sea.=1971 年，佢過身咗，享年八十三歲。最後令佢停低嘅，係佢嘅心臟，唔係大海。`],
    q: [['佢喺三艘姊妹船上遇到乜嘢？', '一次相撞，兩次沉船', '三次沉船', '三次火災'], ['佢點解跳下救生艇？', '船俾水扯去螺旋槳度', '佢想救BB', '艇上太多人'], ['最後一句想講乜嘢？', '大海始終冇打敗佢', '佢死喺船上', '佢好驚水']] },

  { id: 'd38', lv: 3, en: 'The Gold Bug', zh: '金甲蟲', c: 'plum', em: 'goldbug', p: [`
Edgar Allan Poe wrote this story in 1843. It is told here in a shorter way, and a few things have been changed.=呢個故事由愛倫坡寫喺 1843 年。呢度縮短咗，都改動咗幾個地方。
My friend Legrand lived alone in a hut on an island near Charleston. He read a great deal and collected insects.=我嘅朋友 Legrand 獨自住喺查爾斯頓附近一個島上嘅細屋入面。佢睇好多書，又收集昆蟲。
One cold evening I found him beside the fire, very excited. "I have caught a bug," he said, "and I believe it is made of gold."=一個凍嘅夜晚，我去搵佢。佢坐喺火邊，非常興奮。「我捉到一隻甲蟲，」佢話，「我相信佢係金做嘅。」`, `
He had lent it to a neighbour, so he drew it for me on an old piece of paper from his pocket.=佢將甲蟲借咗俾鄰居，所以由口袋攞出一張舊紙，畫俾我睇。
I held it near the fire to see it better. "This is not a bug," I said. "It is a skull."=我將紙攞近火爐，想睇清楚。「呢樣唔係甲蟲，」我話，「係一個骷髏頭。」
Legrand took it back, turned white and locked it in a drawer. He hardly spoke to me again that night.=Legrand 攞返嗰張紙，面色發白，將佢鎖入抽屜。嗰一晚，佢差唔多冇再同我講嘢。`, `
A month later he came to my door with a spade and a rope, and with eyes that had not slept.=一個月後，佢嚟到我屋企門口，帶住鏟同繩，眼好似好耐冇瞓過。
We walked for two hours to an enormous tree. "Climb," he said. "Go out along the seventh branch."=我哋行咗兩個鐘，嚟到一棵巨大嘅樹下。「爬上去，」佢話，「沿住第七條樹枝行出去。」
At the end of it a human skull was fixed to the wood. I nearly fell.=樹枝盡頭釘住一個人嘅頭骨。我差啲跌落嚟。
"Drop the bug through the left eye!" he shouted. I did, and he marked the spot below and measured fifty feet from the tree.=「等隻甲蟲穿過左眼跌落嚟！」佢大叫。我照做咗。佢喺下面做咗記號，再由大樹量出五十呎。`, `
We dug until midnight, and found nothing but earth.=我哋一直掘到半夜，除咗泥土，乜嘢都冇。
Legrand sat down with his head in his hands. Then, slowly, he looked up. "Which eye did you use?"=Legrand 坐低，雙手攬住頭。跟住佢慢慢抬起頭。「你用咗邊一隻眼？」
"The left," I said, and pointed. I was pointing at the one on my left. The skull had been facing me.=「左眼。」我話，用手一指。我指嘅係喺我左邊嗰一隻。但骷髏頭係面對住我嘅。
He laughed out loud. We moved the mark a few inches, measured again and dug again.=佢放聲大笑。我哋將記號移開幾吋，再量一次，再掘一次。
At two in the morning the spade hit wood. Under the lid our lamp lit up a fire of gold and jewels.=凌晨兩點，把鏟撞到木頭。蓋子下面，我哋嘅燈照出一片金光同珠寶。`, `
"But how did you know?" I asked, when we had carried the last bag home.=「你點會知嘅？」將最後一袋搬返屋企後，我問佢。
"You told me," he said. "I drew a bug, and you saw a skull. The skull was on the other side, and it was not there before you sat by the fire."=「係你話俾我知嘅，」佢話，「我畫嘅係甲蟲，但你見到嘅係骷髏頭。佢喺紙嘅另一面，喺你坐近火爐之前，根本冇。」
"It was drawn in secret ink, which only heat can show. So I warmed the whole page, and line after line of numbers and signs came up."=「嗰個係用隱形墨水畫嘅，得熱力先會令佢出現。於是我將成張紙烘熱，一行行數字同符號就浮咗出嚟。」`, `
"And how did you read them?"=「咁你點樣讀得明？」
"I counted. In English, no letter is used as often as e. In the message, the most common sign was 8. So 8 was e."=「我數。英文入面，冇一個字母比 e 用得更多。嗰段密碼入面，最常見嘅記號係 8。所以 8 就係 e。」
"Then I looked for the most common word, the. I saw the same three signs again and again, and the last one was always 8."=「跟住我搵最常見嘅字：the。我見到同樣三個記號不停出現，而最後一個成日都係 8。」
"Now I had t and h as well. Every letter I found gave me the next one. It is like a wall, you see. You only have to move the first stone."=「咁樣我就有咗 t 同 h。每搵到一個字母，就帶出下一個。就好似一道牆，你只需要搬開第一塊石。」
I have often thought of that since, whenever I meet a page that I cannot read.=從此以後，每次遇到讀唔明嘅一頁，我都會諗起呢番話。`],
    q: [['骷髏頭點解會出現？', '火嘅熱力令墨水現形', '有人偷偷畫上去', '甲蟲整污糟咗紙'], ['第一次點解掘唔到？', '「我」搞錯咗左右', '有人先嚟過', '繩子太短'], ['佢點樣破解密碼？', '先搵最常見嘅記號', '問海盜', '喺圖書館查']] },

  /* ───── 第二十版：第十六程「大人的世界」嘅書 ───── */
  { id: 'b39', lv: 1, en: 'Please', zh: '請', c: 'ochre', em: 'pleasebox', p: [`
Grandma has a small round machine in her kitchen. It can talk.=婆婆嘅廚房入面，有一部圓圓嘅細機器，佢識講嘢。
"Please tell me the weather," she says every morning.=佢每日朝早都話：「請話俾我知今日嘅天氣。」
"It is sunny," says the machine. "Thank you, dear," says Grandma.=「今日天晴。」部機話。「多謝你，親愛嘅。」婆婆話。`, `
Her grandson Ben laughs. "It is only a machine! You do not have to say please."=佢嘅孫兒 Ben 笑咗。「佢只係一部機！唔使講請㗎。」
"I know," says Grandma. She says good night to it, too.=「我知。」婆婆話。佢仲會同佢講晚安。`, `
One cold night in January, Grandma falls in the kitchen.=一月一個凍嘅夜晚，婆婆喺廚房跌低咗。
Her leg hurts. Her phone is in the bedroom. The house is dark.=佢隻腳好痛，電話喺瞓房，屋企好黑。
"Please," she says in a very small voice. "Please call Ben."=「請……」佢用好細聲話，「請打俾 Ben。」`, `
"Calling Ben," says the machine.=「打緊俾 Ben。」部機話。
Ben comes in his pyjamas and one shoe. Then the ambulance comes.=Ben 着住睡衣同得一隻鞋就趕嚟，跟住救護車都嚟咗。
"Good night," says Grandma to the machine as they carry her out. "And thank you."=佢哋抬婆婆出去嗰陣，佢同部機講：「晚安，多謝你。」`, `
In spring she is home again, with a new stick and a new red coat.=春天，佢又返到屋企喇，有新嘅拐杖同新嘅紅色大衣。
"Grandma," says Ben softly, "you know it does not understand thank you."=「婆婆，」Ben 細聲話，「你知佢唔明乜嘢係多謝㗎。」
"Of course not. It is a machine," she says.=「梗係唔明啦，佢係部機。」佢話。
She pours his tea. "But I am not."=佢幫佢斟茶。「但我唔係。」`],
    q: [['Ben 初初點解笑？', '婆婆對機器講「請」', '部機講錯天氣', '婆婆跌低咗'], ['婆婆點樣求救？', '叫機器打俾 Ben', '自己行去攞電話', '大聲叫鄰居'], ['最後一句係乜嘢意思？', '人就應該有禮貌', '機器比人好', '佢想要新機器']] },

  { id: 'b40', lv: 1, en: 'Nine Thousand Kilometres', zh: '九千公里', c: 'blue', em: 'gymbike', p: [`
Every evening at seven, a man comes to our gym. His name is Sami.=每日夜晚七點，有個男人嚟我哋嘅健身室。佢叫 Sami。
He does not lift anything. He sits on the last bike and rides for two hours.=佢乜都唔舉，淨係坐喺最後嗰部單車度，踩兩個鐘。
There is a map on his phone. A small blue dot moves across it.=佢電話度有張地圖，一個細藍點喺上面郁。`, `
"Where are you going?" I ask him one day.=「你要去邊度？」有一日我問佢。
"Home," he says. "It is nine thousand kilometres."=「返屋企，」佢話，「有九千公里。」
There is a war in his country. No planes fly there. So he rides.=佢嘅國家打緊仗，冇飛機飛去，所以佢踩單車去。`, `
"Where are you tonight?" people begin to ask.=大家開始問佢：「今晚你去到邊度？」
"In the mountains. It is snowing," he says, and we all look at the rain outside.=「喺山入面，落緊雪。」佢話。我哋全部都望住出面啲雨。
Somebody brings him soup. Somebody puts a small flag on the bike.=有人帶湯俾佢，有人喺單車上插咗一枝細旗。`, `
In March he is ill for two weeks. The bike is not empty.=三月，佢病咗兩個星期。嗰部單車冇丟空。
I ride for an hour. Then the teacher rides. Then the old lady from the pool.=我踩一個鐘，跟住個老師踩，跟住係泳池嗰位老太太。
When he comes back, the blue dot is six hundred kilometres nearer.=佢返嚟嗰陣，藍點近咗六百公里。`, `
On the last night the gym is full, and nobody is training.=最後一晚，健身室入面擠滿人，冇人做緊運動。
"Ten metres," says Sami. "Five. There is the blue door. There is the lemon tree."=「仲有十米，」Sami 話，「五米。嗰度係藍色嘅門，嗰棵係檸檬樹。」
He stops. He takes his phone and calls a number.=佢停低，攞起電話，打咗一個號碼。
"Mother," he says, "I am outside."=「媽媽，」佢話，「我喺門口。」`],
    q: [['Sami 點解踩單車？', '返唔到屋企，就咁「返屋企」', '想參加比賽', '醫生叫佢減肥'], ['佢病時，藍點點解仲會郁？', '其他人替佢踩', '電話壞咗', '佢喺屋企踩'], ['最後佢真係喺屋企門口嗎？', '唔係，佢仲喺健身室', '係，佢搭飛機返去咗', '係，佢踩咗九千公里']] },

  { id: 'w1', lv: 2, sr: 'nine', ch: 1, en: 'Division Nine', zh: '第九部', c: 'wine', em: 'ninefloor', p: [`
The letter said: "Welcome to the Harlow Group. You will join Division Nine."=信上寫住：「歡迎加入 Harlow 集團。你會加入第九部。」
On her first day, Lin asked the woman at the front desk what Division Nine did.=返工第一日，Lin 問接待處嘅女士，第九部係做乜㗎。
The woman looked in a thick book. "Ninth floor," she said. "It does not say anything else."=嗰位女士揭咗揭一本厚厚嘅書。「九樓，」佢話，「上面冇寫其他嘢。」`, `
Nine people worked there, behind nine old desks. It was the quietest office Lin had ever seen.=嗰度有九個人，坐喺九張舊書桌後面。Lin 從來未見過咁靜嘅辦公室。
"You report to me," said Mr Pell, a thin man in a grey suit. "The work is simple, but it must be done properly."=「你向我匯報。」Pell 先生話。佢好瘦，着住灰色西裝。「工作好簡單，但一定要做得好。」
He gave her a chair, a lamp and a rubber stamp.=佢俾咗佢一張櫈、一盞燈同一個膠印。`, `
Every morning at ten, a young man brought a pile of papers from Division Four.=每日朝早十點，一個後生仔會由第四部送嚟一疊文件。
Everyone took one, looked at the bottom of the page, stamped it and put it in a tray.=每人攞一張，睇吓頁底，冚個印，再放入個盤度。
At four the young man came back and carried the tray down to Division Six.=四點，後生仔再嚟，將個盤送去第六部。`, `
"What are they about?" Lin asked on Wednesday.=「呢啲文件係講乜㗎？」星期三，Lin 問。
Eight people stopped stamping. "We are not paid to read them," said the woman beside her, quite kindly.=八個人都停咗手。「我哋份人工唔包睇內容。」隔籬嘅女士講，語氣好親切。
So on Thursday, when nobody was looking, Lin read one.=於是星期四，趁冇人見到，Lin 睇咗一張。`, `
It was yellow and soft, like an old banknote. There were hundreds of stamps on it, one on top of another.=嗰張紙又黃又軟，好似一張舊鈔票。上面有幾百個印，一個疊住一個。
At the top there was a date. It was thirty years ago.=最上面有個日期，係三十年前。
Under the date there was only one line: "Do we still need Division Nine? Please advise."=日期下面得一行字：「我哋仲需要第九部嗎？請回覆。」`],
    q: [['第九部嘅人每日做乜嘢？', '喺文件上面冚印', '寫報告', '聽電話'], ['點解冇人知文件嘅內容？', '冇人會去睇', '文件係外文', '文件鎖咗起嚟'], ['Lin 睇嘅嗰張紙寫咗乜嘢？', '問仲要唔需要第九部', '叫佢離職', '第九部要搬走']] },

  { id: 'w2', lv: 2, sr: 'nine', ch: 2, en: 'The Circle', zh: '一個圈', c: 'wine', em: 'paperring', p: [`
Lin put a tiny red dot in the corner of the yellow page and stamped it.=Lin 喺嗰張黃紙嘅角落點咗一個細紅點，跟住冚上印。
At four o'clock it went down to Division Six. Lin went down too, with an empty cup, as if she were looking for coffee.=四點，張紙送咗去第六部。Lin 都跟住落去，攞住隻空杯，好似搵緊咖啡。
Division Six stamped it and sent it to Division Two.=第六部冚咗印，送去第二部。`, `
Division Two kept it for three days and sent it to headquarters.=第二部放咗三日，送去總部。
Headquarters stamped it "Important" and sent it to Division Four.=總部冚上「重要」，送去第四部。
On the eleventh day, at ten in the morning, the young man brought it back to the ninth floor. The red dot was still there.=第十一日朝早十點，後生仔將佢送返九樓。粒紅點仲喺度。`, `
Lin sat and did the sum on the back of an envelope.=Lin 坐低，喺信封背面計咗一計。
Thirty years, eleven days for each circle. The question had been round the building almost a thousand times.=三十年，每圈十一日。呢個問題，已經喺大樓入面轉咗接近一千圈。
Everybody had passed it on. Nobody had answered it, because nobody thought it was their job.=人人都將佢傳落去，冇人答，因為冇人覺得係自己份工。`, `
She waited until the others had gone home, and then she put the page on Mr Pell's desk.=佢等其他人都收咗工，先將嗰張紙放喺 Pell 先生嘅枱上。
He did not pick it up. "I know," he said. "I read it on my fourth day. That was twenty-six years ago."=佢冇攞起嚟。「我知，」佢話，「我返工第四日就睇過喇，嗰陣係二十六年前。」
"And you said nothing?"=「你一直冇講？」
"Nine people work here, Lin. Nine families. If somebody answers that question, we all go home."=「呢度有九個人，Lin，九個家庭。只要有人答呢個問題，我哋全部都要走人。」`, `
Lin looked at the nine desks, and at the photos and plants on them.=Lin 望住嗰九張書桌，望住枱上嗰啲一樣嘅植物。
Then the telephone rang. It had not rung since she started.=呢個時候電話響咗。自佢返工以嚟，佢從來未響過。
Mr Pell listened for a long time and put it down very carefully.=Pell 先生聽咗好耐，好小心咁放低電話。
"There is a new chief executive," he said. "She is visiting every division. She will be here at nine tomorrow."=「嚟咗位新嘅行政總裁，」佢話，「佢會巡視每個部門。明早九點，佢會嚟呢度。」`],
    q: [['Lin 點解點一個紅點？', '想跟住張紙去睇吓', '想整污糟佢', '老細叫佢做'], ['點解三十年都冇人答？', '人人都以為唔係自己嘅事', '冇人睇得明', '紙唔見咗'], ['Pell 先生點解唔講？', '驚九個人失去工作', '佢唔識字', '佢唔記得咗']] },

  { id: 'w3', lv: 2, sr: 'nine', ch: 3, en: 'The Visit', zh: '巡視', c: 'wine', em: 'chairpile', p: [`
Nobody went home that night. Mr Pell called the others back, one by one, and told them everything.=嗰一晚冇人返屋企。Pell 先生逐個將其他人叫返嚟，將所有嘢都話晒俾佢哋知。
"So what do we actually do?" asked the youngest. Nobody could think of an answer.=「咁我哋其實係做乜㗎？」最後生嗰個問。冇人諗到答案。
Then Lin looked at the pile of papers on the table. "We could read them," she said.=呢個時候，Lin 望住枱上嗰疊文件。「我哋可以睇吓內容。」佢話。`, `
They took off their jackets and began.=佢哋除咗件褸，開始睇。
"Division Two is buying two hundred chairs," said someone.=「第二部啱啱要買二百張櫈。」有人話。
"That's funny," said someone else. "Division Six is throwing away two hundred chairs."=「真有趣，」另一個人話，「第六部啱啱要掉咗二百張櫈。」
There was a short silence. Then everybody started to talk at once.=大家靜咗一陣，跟住全部人同時開聲。`, `
They found an empty building in Leeds. The company had been paying rent for it since 1998.=佢哋發現列斯有一座吉咗嘅大樓，公司由 1998 年起一直幫佢交租。
They found two teams who were writing the same report, one floor apart.=佢哋發現有兩個小組寫緊同一份報告，只係隔一層樓。
By five in the morning the list was four pages long. The woman beside Lin had flushed cheeks and ink on her nose.=到咗朝早五點，清單已經有四頁長。Lin 隔籬嘅女士塊面紅晒，個鼻有墨水。`, `
At nine the lift opened. The new chief executive was small, with a large bag and very sharp eyes.=九點，電梯門打開。新行政總裁生得好細粒，攞住大袋，眼神好銳利。
"I have seen eight divisions," she said. "They all gave me coffee and a speech. What do you do here?"=「我睇過八個部門喇，」佢話，「個個都俾我咖啡同一篇演講。你哋呢度係做乜㗎？」
Mr Pell opened his mouth, and shut it. He looked at Lin. Then he stood up straight.=Pell 先生張開口，又合埋。佢望咗望 Lin，跟住企直個身。
"We read," he said. "Nobody else does."=「我哋睇文件，」佢話，「其他人都冇睇。」`, `
She read all four pages standing up. It took twenty minutes. Once, she laughed.=佢企喺度將四頁全部睇完，用咗二十分鐘。中途笑咗一次。
Then she took the yellow page from the top of the pile. "And what is this?"=跟住，佢由嗰疊文件上攞起嗰張黃紙。「咁呢個係乜？」
Nobody breathed. She read the line, and then the date, and then all the stamps.=冇人敢抖氣。佢睇咗嗰行字，再睇日期，再睇晒所有印。
She wrote something on it, too small for them to see, and folded it. "You will have my answer in eleven days," she said.=佢喺上面寫咗啲嘢，字細到佢哋睇唔到，跟住將張紙摺好。「十一日後，你哋會收到我嘅答覆。」佢話。`],
    q: [['佢哋成晚做咗乜嘢？', '將文件讀一遍', '搬走櫈', '寫辭職信'], ['第二部同第六部有乜嘢問題？', '一個買櫈，一個掉櫈', '兩個都冇櫈', '兩個都寫緊報告'], ['Pell 先生話「其他人都冇睇」，係講乜嘢？', '冇人睇文件內容', '冇人望佢', '冇人睇書']] },

  { id: 'w4', lv: 2, sr: 'nine', ch: 4, en: 'The Answer', zh: '答案', c: 'wine', em: 'yespage', p: [`
On the eleventh day nobody could work. They watered the plants twice.=第十一日，冇人可以專心工作。佢哋幫啲植物淋咗兩次水。
At nine there was nothing. At ten the young man from Division Four came in with the usual pile.=九點，乜都冇。十點，第四部嘅後生仔好似平日一樣，攞住一疊文件入嚟。
"She sent it the normal way," said Mr Pell, and he almost smiled. "It has been round the building one more time."=「佢用平時嘅方法寄嚟，」Pell 先生話，差啲笑咗出嚟，「張紙又喺大樓入面轉多咗一圈。」`, `
It was the third page from the top. His hands were shaking, so he gave it to Lin.=張紙喺上面數落嚟第三張。佢雙手震緊，於是將佢交俾 Lin。
Under the old question there was one new word, in blue ink.=舊問題下面，多咗一個字，用藍色墨水寫嘅。
"Yes," Lin read out.=「係。」Lin 讀出嚟。`, `
There was a second line below it, much smaller.=下面仲有第二行，字細得多。
"From Monday, Division Nine will report to me. Please go on reading. And please, somebody, open the windows."=「由星期一起，第九部直接向我匯報。請繼續望落去。仲有，唔該邊位開吓窗。」
Somebody laughed, and then somebody cried, and the youngest opened all six windows at once.=有人笑咗，跟住有人喊咗，最後生嗰個一口氣開咗六隻窗。
Thirty years of dust flew out over the city.=三十年嘅灰塵，飛到城市上空。`, `
Mr Pell retired in the spring. They gave him a watch, a cake and two hundred chairs, but only the first two were real.=Pell 先生喺春天退休。佢哋送咗一隻錶、一個蛋糕同二百張櫈俾佢，不過淨係頭兩樣係真嘅。
"I should have answered it myself," he told Lin at the door. "Twenty-six years ago I had a pen, too."=「我當時就應該自己答，」佢喺門口對 Lin 話，「二十六年前，我手上都有枝筆。」`, `
Lin was appointed head of Division Nine. She was the youngest in the company.=Lin 俾人委任做第九部主管，係全公司最後生嘅一位。
On her first morning the young man brought a pile from Division Four, and she took the page on top.=上任第一個朝早，後生仔由第四部送嚟一疊文件，佢攞起最上面嗰張。
It was very old. It said, "Who is responsible for the clock in the hall? It has stopped."=嗰張紙非常舊，上面寫住：「大堂個鐘由邊個負責？佢停咗。」
Lin looked at the rubber stamp on her desk. Then she put it in a drawer, picked up a pen, and wrote: "I am."=Lin 望住枱上嘅膠印，將佢放入櫃桶，攞起筆，寫低：「我負責。」`],
    q: [['新行政總裁嘅答案係乜嘢？', '需要第九部', '關閉第九部', '下星期再講'], ['Pell 先生後悔乜嘢？', '冇自己答', '冇攞走啲櫈', '太早退休'], ['Lin 最後點解收埋個膠印？', '佢要自己答問題', '個膠印壞咗', '佢唔想做嘢']] },

  { id: 'd39', lv: 3, en: 'The Three Questions', zh: '三個問題', c: 'green', em: 'spadecrown', p: [`
Leo Tolstoy wrote this story in 1903. It is told here in a shorter way.=呢個故事係托爾斯泰 1903 年寫嘅，呢度縮短咗嚟講。
Once there was a king who believed he would never fail if he always knew three things.=以前有個國王，佢相信只要知三件事，就永遠唔會失敗。
What is the right time to begin? Who are the right people to listen to? And what is the most important thing to do?=幾時開始先啱？應該聽邊個講？仲有，最重要嘅事係乜嘢？
He promised a great reward for the answers. Scholars came from every city, and no two of them agreed.=佢懸賞重金徵求答案。學者由各個城市趕嚟，但冇兩個人嘅意見一樣。`, `
In a wood nearby lived an old man who was known to be wise. He received only simple people.=附近嘅樹林入面，住咗一位以智慧出名嘅老人家。佢只肯見普通人。
So the king put on plain clothes, left his guards behind, and went in on foot.=於是國王換咗樸素嘅衫，留低護衛，自己行入去。
The old man was digging the ground in front of his hut. He was thin, and he breathed heavily.=老人家喺細屋前面掘緊地。佢好瘦，喘住大氣。
The king asked his three questions. The old man listened, spat on his hands and went on digging.=國王問咗三個問題。老人家聽咗，向手心吐咗啖口水，繼續掘。
"You are tired," said the king. "Give me the spade."=「你攰咗，」國王話，「將把鏟俾我。」`, `
He dug for two hours, and asked again. There was no reply. The sun began to go down behind the trees.=佢掘咗兩個鐘，再問一次。冇答。太陽開始落到啲樹後面。
"I came to you for an answer," said the king at last. "If you have none, tell me, and I will go home."=「我嚟係為咗答案，」國王終於話，「如果你冇，就話俾我知，我會返屋企。」
"Somebody is running," said the old man. "Let us see who it is."=「有人跑緊過嚟，」老人家話，「睇吓係邊個。」
A man with a beard came out of the wood, with his hands pressed to his stomach. Blood ran between his fingers, and he fell at the king's feet.=一個留鬚嘅男人由樹林入面跑出嚟，雙手撳住肚，啲血由手指罅流出嚟。佢冧喺國王腳前面。`, `
The king washed the wound and tied it with his own handkerchief. He changed the cloth again and again until the blood stopped.=國王幫佢洗傷口，用自己嘅手帕包紮。佢換咗一次又一次布，直到止到血。
He brought fresh water, and carried the man inside. Then he sat down by the door and fell asleep.=佢打咗清水，抱嗰個人入屋，跟住坐喺門口瞓着咗。
In the morning the stranger was looking at him with shining eyes. "Forgive me," he said.=朝早，嗰個陌生人用發光嘅眼望住佢。「原諒我。」佢話。
"I do not know you. I have nothing to forgive," said the king.=「我唔識你，冇乜嘢要原諒。」國王講。`, `
"You do not know me, but I know you. You took my brother's land, and I swore to kill you.=「你唔識我，但我識你。你搶咗我兄弟嘅地，我發誓要殺你。
I waited on the path all day, but you did not come back. So I left my hiding place, and your guards saw me.=我成日喺條路度等你，但你冇返嚟。於是我離開匿埋嘅地方，你嘅護衛見到咗我。
I came to take your life, and you have saved mine."=我係嚟攞你條命嘅，你就救咗我條命。」
The king was glad to make peace with an enemy so easily. He gave the land back, and sent for his own doctor.=國王好開心咁容易就同敵人和好。佢還返啲地，又派自己嘅醫生嚟。`, `
Before he left, he asked his questions for the last time. The old man was on his knees, planting seeds in the ground they had dug.=離開之前，佢最後一次問嗰三個問題。老人家跪喺尋日掘好嘅地度播種。
"But you have been answered," said the old man. "If you had not dug for me yesterday, that man would have caught you on the path.=「你已經得到答案喇，」老人家話，「如果尋日你冇幫我掘地，嗰個人就會喺路上捉到你。
So the right time was when you were digging. I was the right person, and helping me was the right thing.=所以，啱嘅時候就係你掘地嗰陣，啱嘅人就係我，啱嘅事就係幫我。
Later, the right time was when you were washing his wound. He was the right person, and you did what he needed.=之後，啱嘅時候就係你幫佢洗傷口嗰陣，啱嘅人就係佢，你做咗佢需要嘅事。
Remember, then: there is only one time that matters, and it is now. The most important person is the one you are with. And the most important thing is to do that person good."=所以要記住：得一個時刻係重要嘅，就係而家。最重要嘅人，就係你身邊嘅人。最重要嘅事，就係對嗰個人好。」`],
    q: [['國王點解避過一劫？', '佢留低幫老人家掘地', '護衛跟住佢', '佢換咗衫'], ['受傷嘅人本來想做乜嘢？', '殺死國王', '偷鏟子', '搵老人家睇病'], ['老人家話最重要嘅時刻係幾時？', '而家', '將來', '後生嗰陣']] },

  { id: 'd40', lv: 3, en: 'The Night the Computer Was Wrong', zh: '電腦出錯嘅嗰一晚', c: 'navy', em: 'redalarm', p: [`
It was just after midnight on 26 September 1983, in a secret building south of Moscow.=1983 年 9 月 26 日啱啱過午夜，莫斯科以南一座祕密建築入面。
Stanislav Petrov had not expected to be there. Another officer was ill, and he had agreed to take the night.=Stanislav Petrov 本來唔使喺嗰度。另一位軍官病咗，佢應承代佢返夜更。
His job was to watch a computer. The computer watched the sky.=佢份工係望住一部電腦，而部電腦就望住個天。
If America ever fired a missile, satellites would see it, and he would be the first to know.=如果美國發射導彈，衛星會見到，而佢會係第一個知嘅人。`, `
Those were dangerous months. Three weeks earlier, a Soviet fighter had shot down a passenger plane, and 269 people had died.=嗰幾個月非常危險。三個星期前，一架蘇聯戰機擊落咗一架客機，269 人死亡。
Both sides had thousands of nuclear weapons, and both sides were afraid.=雙方都有幾千件核武器，雙方都好驚。
Suddenly a siren screamed. On the big screen, in red letters, was one word: LAUNCH.=突然警報大響。大屏幕上面，用紅字寫住一個字：「發射」。
The computer said that a missile was on its way. It said that it was very sure.=電腦話有一枚導彈飛緊嚟，仲話佢非常肯定。`, `
For some seconds nobody in the room moved. Then they all turned round and looked at Petrov.=有幾秒鐘，間房冇人郁。跟住，所有人都轉過身嚟望住 Petrov。
The rules were simple. He had to pick up the phone and tell his commanders that an attack had begun.=規矩好簡單：佢要攞起電話，話俾上級知攻擊已經開始。
They would tell the leaders of the country, and the leaders would have only minutes to decide.=佢哋會話俾國家領導人知，而領導人得幾分鐘決定。
Then the siren screamed again. A second missile. A third. A fourth. A fifth.=呢個時候警報再響。第二枚導彈。第三枚。第四枚。第五枚。`, `
Petrov had helped to write the instructions for this system. Perhaps that was why he did not believe it.=呢個系統嘅指引，Petrov 有份寫。可能正因為咁，佢唔信佢。
Five missiles, he thought. Who starts a war with only five? If America attacked, it would send hundreds at once.=佢諗：五枚導彈。邊個會淨係用五枚嚟開戰？如果美國進攻，會一次過發射幾百枚。
The radar on the ground, which could see only what was close, showed nothing yet.=地面嘅雷達淨係睇得見近處嘅嘢，佢暫時乜都冇顯示。
And the system was new. It had been put into service in a hurry, and he knew it was not perfect.=而且系統好新，係趕住啟用嘅，佢知佢並唔完美。`, `
He had no proof. He had a feeling, some logic, and a phone in his hand.=佢冇證據，得一種感覺、少少邏輯，同手上嘅電話。
"It is a false alarm," he told his commanders. He tried to sound calm. He was only half sure.=「呢個係誤報。」佢同上級講。佢盡量扮鎮定，其實得一半把握。
Then there was nothing to do but wait. If he was wrong, the first missile would land in a few minutes.=之後，除咗等，冇事可以做。如果佢錯咗，幾分鐘後第一枚導彈就會落下。
The minutes passed, and nothing happened. He was still alive. So was everyone else.=時間一分一分過去，乜事都冇發生。佢仲在生，所有人都係。`, `
Later they found the reason. Sunlight had touched the tops of some high clouds at a rare angle, and the satellites had taken it for fire.=後來佢哋搵到原因：陽光以罕見嘅角度照喺高雲頂，衛星當咗佢係火光。
Petrov was not given a medal. He was told off, because he had not filled in his notebook that night.=Petrov 冇攞到獎章。佢反而俾人鬧，因為嗰一晚佢冇填寫工作日誌。
The story stayed secret for years. When it finally came out, people called him the man who saved the world.=呢件事保密咗好多年。最後公開時，啲人叫佢做「拯救世界嘅人」。
He did not like the name. He lived quietly in a small flat, and died in 2017.=佢唔鍾意呢個稱號。佢喺一個細單位入面平平靜靜咁生活，2017 年過身。
A machine can tell you what it sees. Somebody still has to ask whether it makes sense.=機器可以話你知佢見到乜嘢，但都要有人問一句：咁合唔合理？`],
    q: [['Petrov 點解覺得係誤報？', '真正進攻唔會得五枚', '佢瞓着咗', '美國打嚟解釋'], ['衛星見到嘅其實係乜嘢？', '照喺雲頂嘅陽光', '一架客機', '真係導彈'], ['最後一句想講乜？', '機器嘅答案都要有人判斷', '機器永遠唔會錯', '人唔應該用電腦']] },

  /* ───── 第二十一版：第十七程「幕後的世界」嘅書 ───── */
  { id: 'b41', lv: 1, en: 'Number 214', zh: '二一四號', c: 'green', em: 'cowtag', p: [`
There were three hundred cows on the farm. They had numbers, not names.=農場有三百隻牛。佢哋有編號，冇名。
Mia was seven. On Saturdays she helped her father.=Mia 七歲。星期六佢會幫爸爸手。
One cow always stood at the back. Her number was 214.=有一隻牛成日企喺最後面，佢嘅編號係 214。`, `
"What is her name?" asked Mia.=「佢叫乜嘢名呀？」Mia 問。
"Two-one-four," said her father. "She is old. She gives very little milk."=「二一四。」爸爸話，「佢老咗，奶好少。」
"That is not a name," said Mia. "She looks like a Susan."=「嗰個都唔係名嚟嘅。」Mia 話，「佢睇落好似 Susan。」`, `
So every Saturday Mia stood on a box and said good morning to Susan.=於是每個星期六，Mia 企喺箱上，同 Susan 講早晨。
She told her about school, and about a girl who was not kind.=佢同佢講學校嘅事，仲有一個對佢唔好嘅女仔。
Susan listened. Cows are good at that.=Susan 靜靜地聽。牛最會聽人講嘢。`, `
In spring a man came with a truck. He had a list of old cows.=春天，有個男人開貨車嚟，手上面有張老牛名單。
Her father read the numbers out loud. "Two-one-two. Two-one-three."=爸爸將號碼讀出嚟：「二一二。二一三。」
Then he stopped. He looked at the list for a long time.=跟住佢停低，望住張名單好耐。`, `
"Is there a problem?" asked the man.=「有問題呀？」嗰個男人問。
"Yes," said her father. "This one is a mistake. That is Susan."=「有。」爸爸話，「呢隻搞錯咗。佢係 Susan。」
The truck went away. Mia's father stood beside the old cow.=架貨車開走咗。Mia 嘅爸爸企喺老牛隔籬。
"Good morning, Susan," he said. It was the first time.=「早晨，Susan。」佢話。呢次係第一次。`],
    q: [['農場啲牛本來有乜嘢？', '得編號', '有名字', '乜嘢都冇'], ['Mia 每星期六做乜嘢？', '跟 Susan 講嘢', '替 Susan 沖涼', '騎牛'], ['爸爸點解話張名單搞錯咗？', '有咗名，佢唔捨得', '號碼印錯咗', 'Susan 係人哋隻牛']] },

  { id: 'b42', lv: 1, en: 'One Line', zh: '一句對白', c: 'red', em: 'yellowtaxi', p: [`
Leo wanted to be an actor. For ten years he was a waiter.=Leo 想做演員。十年嚟，佢一直做侍應。
One day the phone rang. "We have a part for you," said a woman.=有一日，電話響咗。「我哋有個角色俾你。」一個女人話。
"It is one line. You say: Your taxi is here."=「得一句對白。你講：你架的士到咗。」`, `
Leo said it in the shower. He said it to his cat.=Leo 沖涼嗰陣講，都同隻貓講。
"Your taxi is here." "Your taxi is here."=「你架的士到咗。」「你架的士到咗。」
He said it to a man at the bus stop. The man looked for the taxi.=佢對巴士站嘅一個男人講。嗰個男人周圍搵架的士。`, `
On the big day there were sixty people in the room, and a famous actress.=大日子嗰日，房入面有六十人，仲有一位著名女演員。
She was sitting on a suitcase. Her film husband was dead. She was leaving home.=佢坐喺行李箱上。戲中佢老公死咗，佢要離開屋企。
"Quiet!" said the director. "And... action!"=「靜！」導演話，「好……開始！」`, `
Leo opened the door. His mouth was dry. He looked at her sad face.=Leo 打開門。佢個口好乾。佢望住佢塊傷心嘅面。
"Your taxi," he said. Then nothing came. The room was very quiet.=「你嘅的士。」佢話。跟住乜嘢都講唔出嚟。間房靜到不得了。
"Your taxi... can wait," said Leo.=「你嘅的士……可以等。」 Leo 話。`, `
The actress looked up. Slowly she began to cry. Real tears.=女演員抬起頭，慢慢喊咗出嚟，係真眼淚。
"Cut!" said the director. Leo closed his eyes. "I am so sorry," he said.=「停！」導演話。Leo 閉上眼。「真對唔住。」佢話。
"Sorry?" said the director. "That is the best line in the film."=「對唔住？」導演話，「嗰句係成套戲最好嘅一句。」`],
    q: [['Leo 嘅對白本來係乜嘢？', '你架的士到咗', '你嘅的士可以等', '靜，開始'], ['巴士站嗰個男人點解搵的士？', '以為 Leo 講真㗎', '佢趕時間', '佢都係演員'], ['導演覺得佢講錯咗嗰句點樣？', '好過原本嗰句', '要重拍', '要換人']] },

  { id: 'f1', lv: 2, sr: 'hat', ch: 1, en: 'Three Seconds', zh: '三秒鐘', c: 'blue', em: 'bluehat', p: [`
Nina repaired old films. Her job was to clean them, one picture at a time.=Nina 修復舊電影。佢份工係將啲畫面一格一格整乾淨。
Most of them were not good films. This one was called Harbour Street, and nobody remembered it.=大部分都唔係好電影。呢套叫《Harbour Street》，冇人記得佢。
It was a wet Tuesday in November. She was thinking about lunch.=嗰日係十一月一個落雨嘅星期二，佢諗緊晏晝食乜。`, `
In the film, two men were shouting at each other outside a fish market.=戲入面，兩個男人喺魚市場出面互相大鬧。
Behind them, people walked past with bags and baskets. They were extras, paid by the day.=佢哋身後，有人攞住袋同籃行過。嗰啲係臨時演員，逐日計人工。
A woman in a blue hat stopped, looked at the fish and laughed.=一個戴藍帽嘅女人停低，睇吓啲魚，笑咗。`, `
Nina's hand stopped moving.=Nina 隻手停住咗。
She went back and played it again. Three seconds. The hat, the fish, the laugh.=佢倒返轉頭再播一次。三秒鐘。帽、魚、笑容。
She had seen that face every day of her life, in a silver frame beside her bed.=嗰塊面，佢一世日日都見到，就喺牀邊個銀色相架入面。`, `
Her mother had died when Nina was two. There were four photographs, and in all of them she was serious.=Nina 兩歲時，媽媽過身咗。佢淨係留低四張相，每一張都好嚴肅。
"She never liked cameras," her father always said.=「佢從來唔鍾意鏡頭。」爸爸成日咁講。
Nobody had ever told Nina that her mother had been in a film. Nobody had told her that she laughed like that.=從來冇人話俾 Nina 知，媽媽拍過戲。都冇人話俾佢知，媽媽係咁樣笑嘅。`, `
She called her father. He was quiet for so long that she thought the line was dead.=佢打電話俾爸爸。佢沉默咗好耐，佢仲以為斷咗線。
"What colour was the hat?" he asked at last.=「頂帽係乜嘢色？」佢終於問。
"Blue," said Nina.=「藍色。」Nina 講。
"Then it is not her," he said, too quickly. "She never had a blue hat." And he put down the phone.=「咁就唔係佢。」佢答得太快，「佢從來冇藍色嘅帽。」跟住收咗線。`],
    q: [['Nina 喺舊電影入面見到乜嘢？', '媽媽塊面', '爸爸賣緊魚', '自己細個嗰陣'], ['媽媽留低嘅相係點樣嘅？', '每一張都好嚴肅', '每一張都笑緊', '全部戴住藍帽'], ['爸爸最後一句話，邊度奇怪？', '答得太快，好似隱瞞緊啲嘢', '佢唔記得媽媽', '佢冇睇過戲']] },

  { id: 'f2', lv: 2, sr: 'hat', ch: 2, en: 'The Man in Every Crowd', zh: '每羣人入面都有佢', c: 'blue', em: 'crowdman', p: [`
Films have lists of names at the end. Extras are never on them.=電影最後有一張長長嘅名單，臨時演員從來唔喺上面。
Nina wrote to the film company. It had closed thirty years ago.=Nina 寫信俾電影公司。佢三十年前已經執咗。
So she watched other old films from the same studio, looking for a blue hat.=於是佢睇同一間片場嘅其他舊電影，搵一頂藍帽。`, `
She did not find the hat. But she began to notice a man.=佢冇搵到嗰頂帽，但開始留意到一個男人。
He was a soldier in one film and a priest in the next. He was a dead body in a river.=佢喺一套戲入面係士兵，下一套係神父，仲做過條河入面嘅屍體。
He had large ears and a kind face, and he was in every crowd.=佢隻耳仔好大，個樣好善，每一羣人入面都有佢。`, `
"That is Walter," said an old cameraman, when she showed him a picture.=佢攞啲相俾一位老攝影師睇。「嗰個係 Walter。」佢話。
"Fifty-one years in films, and he never said a word. He lives above the bakery in Tanner Street."=「拍咗五十一年戲，一句對白都冇。佢住喺 Tanner 街嘅麪包舖樓上。」`, `
Walter was ninety-one. His ears were even larger now.=Walter 九十一歲咗，耳仔大過以前。
He made tea and did not ask her why she had come. He was used to waiting.=佢沖咗茶，冇問佢點解嚟。佢習慣咗等待。
"Everybody looks at the stars," he said. "I looked at the others. Somebody had to write them down."=「個個都睇主角，」佢話，「我睇其他人。總要有人記低佢哋。」`, `
He opened a cupboard. Inside were forty-four notebooks, all the same shade of green.=佢打開一個櫃。入面有四十四本筆記簿，全部係同一隻綠色。
"Every film, every day, every extra," said Walter. "Name, clothes, and what we had for lunch."=「每套戲、每一日、每個臨時演員，」Walter 話，「名字、衫，仲有我哋午飯食咗乜嘢。」
Nina could hardly speak. "Harbour Street," she said. "A blue hat."=Nina 差啲講唔出聲。「《Harbour Street》，」佢話，「一頂藍帽。」`],
    q: [['點解好難搵到臨時演員嘅名字？', '片尾名單唔會寫佢哋', '佢哋全部改咗名', '名單燒咗'], ['Nina 點樣認出 Walter？', '每套戲嘅人羣入面都有佢', '佢係著名主角', '佢寫信俾佢'], ['Walter 啲筆記簿記咗乜嘢？', '每個臨時演員嘅資料', '主角嘅祕密', '麪包嘅做法']] },

  { id: 'f3', lv: 2, sr: 'hat', ch: 3, en: 'Notebook Nineteen', zh: '第十九本', c: 'blue', em: 'greennotes', p: [`
Walter did not need his glasses. His finger went down the page and stopped.=Walter 唔使戴眼鏡。佢隻手指沿住嗰頁向下移，停住咗。
"Harbour Street. Day six. Rain. Fish market. Cheese sandwiches."=「《Harbour Street》。第六天。落雨。魚市場。芝士三明治。」
Then he read: "Woman with basket. Blue hat, from the costume box. Clara Dunn. First day."=跟住佢讀道：「提籃嘅女人。藍帽，喺戲服箱借。Clara Dunn。第一日。」`, `
Clara was her mother's name.=Clara 就係佢媽媽個名。
"The hat was not hers," said Nina slowly. "So my father told the truth."=「頂帽唔係佢㗎，」Nina 慢慢咁講，「咁爸爸冇呃我。」
"Fathers often do," said Walter. "But never all of it."=「啲爸爸多數都講真話，」Walter 話，「但從來唔會講晒。」`, `
Below the name there was one more line, in smaller writing.=名字下面仲有一行，字寫得仲細。
"Laughed at the wrong time. Director angry, then not angry. Gave her a line for Friday."=「唔應該笑嗰陣笑咗。導演好嬲，後來又唔嬲。俾佢一句對白，星期五拍。」
"A line?" said Nina. "She had a line?"=「一句對白？」Nina 話，「佢有對白？」`, `
"She had a scene," said Walter. "Forty seconds. I stood behind her with a barrel of fish."=「佢有一場戲，」Walter 話，「四十秒。我捧住一桶魚，企喺佢後面。」
"It was good. Everybody stopped eating. But the film was too long, and they cut it out."=「演得好好，個個都停低唔食。但套戲太長，佢哋剪走咗佢。」
He closed the notebook. "She never came back after that. I always wondered why."=佢合上筆記簿。「之後佢冇再嚟。我一直想知點解。」`, `
Nina counted on her fingers. The film was made in March. Her own birthday was in October.=Nina 屈指一算。嗰套戲喺三月拍，佢嘅生日喺十月。
"I think," she said, "that I am the reason."=「我想，」佢話，「原因就係我。」
Walter looked at her for a moment. Then he wrote something in notebook forty-four.=Walter 睇咗佢一會，跟住喺第四十四本筆記簿上寫咗啲嘢。
"What did you write?" she asked. "Clara's daughter," he said. "Same laugh."=「你寫咗乜嘢？」佢問。「Clara 個女，」佢話，「一樣嘅笑聲。」`],
    q: [['頂藍帽由邊度嚟？', '戲服箱借嚟嘅', '爸爸買嘅', 'Walter 送嘅'], ['媽媽嗰場戲點呀？', '拍得好，但俾人剪走咗', '拍壞咗', '從來冇拍'], ['媽媽點解冇再去片場？', '懷咗 Nina', '導演鬧佢', '佢唔鍾意食三明治']] },

  { id: 'f4', lv: 2, sr: 'hat', ch: 4, en: 'Forty Seconds', zh: '四十秒', c: 'blue', em: 'filmcan', p: [`
What was cut from a film was usually burned. Nina knew that better than anyone.=剪走嘅片段，通常都會燒咗佢。Nina 清楚過任何人。
Still, she went down to the cellar of the archive, where the unwanted boxes were.=但佢都係行咗落資料館個地窖，嗰度擺住啲冇人要嘅箱。
It took her nine evenings. On the ninth, she found a rusty can with two words on it: "Harbour. Bits."=佢搵咗九個夜晚。第九晚，佢搵到一個生晒鏽嘅鐵罐，上面有兩個字：「Harbour，碎片」。`, `
She did not watch it alone. She invited Walter, and she invited her father.=佢冇自己一個人睇。佢請咗 Walter，都請咗爸爸。
Her father came in his best coat. He sat down in the dark and held his hat on his knees.=爸爸着住最好嗰件大褸嚟。佢喺黑暗中坐低，將頂帽放喺膝頭上。
"I asked her to stop," he said. "I was afraid she would become famous and leave. She never said that she was sorry. I should have told you."=「係我叫佢唔好再拍嘅，」佢話，「我驚佢出咗名就會走。佢從來冇講過可惜。我一早就應該話你知。」`, `
The light came on. There was the market, and the rain, and a much younger Walter with a barrel.=光線亮起嚟。嗰個市場，嗰場雨，仲有一個後生得多、捧住木桶嘅 Walter。
And there was Clara in the blue hat, holding a fish by the tail.=仲有戴住藍帽嘅 Clara，攞住魚尾，提起條魚。
Nina had four photographs of her mother. She had never once heard her voice.=Nina 有四張媽媽嘅相，但從來冇聽過佢把聲。`, `
"You can keep your money," said Clara, to a man in a big coat. "I am not for sale, and today neither is the fish."=「啲錢你留返啦，」Clara 對一個着大褸嘅男人話，「我唔賣，今日呢條魚都唔賣。」
Her voice was low and a little rough, and there was a laugh hiding in it.=佢把聲低低地，有啲沙啞，入面收埋咗笑意。
Then she looked past the man, straight into the camera, as if she could see who was there.=跟住佢越過嗰個男人，直直望住鏡頭，好似見到有人喺嗰度。`, `
Forty seconds. The screen went white.=四十秒。個銀幕變成一片白。
Nobody moved. Her father was crying without any noise.=冇人郁。爸爸流緊眼淚，少少聲都冇。
"Again?" asked Walter.=「再睇一次？」Walter 問。
"Again," said Nina. And in the dark, at the wrong time, she laughed.=「再睇一次。」Nina 話。喺黑暗中，喺唔應該笑嗰陣，佢笑咗。`],
    q: [['爸爸隱瞞咗乜嘢？', '係佢叫媽媽唔好再拍戲', '佢自己都係演員', '媽媽仲喺世'], ['Nina 第一次得到乜嘢？', '聽到媽媽把聲', '見到媽媽嘅相', '一頂藍帽'], ['最後一句點解咁動人？', '佢同媽媽一樣，喺唔應該笑嗰陣笑咗', '佢覺得套戲好好笑', '佢唔愛媽媽']] },

  { id: 'd41', lv: 3, en: 'The Monkey\'s Paw', zh: '猴掌', c: 'plum', em: 'driedpaw', p: [`
W. W. Jacobs wrote this story in 1902. It is told here in a shorter way.=呢個故事係 W. W. Jacobs 喺 1902 年寫嘅，呢度縮短咗嚟講。
Outside, the night was cold and wet. Inside, a fire burned, and an old man was playing chess with his son, Herbert.=出面又凍又濕。屋入面生咗火，一個老人家同個仔 Herbert 捉緊棋。
Mr White played badly that evening. His wife sat by the fire and smiled at them both.=嗰晚 White 先生捉得好差。太太坐喺火爐邊，對住佢哋微微笑。
Then there was a knock. It was an old friend, a soldier who had spent twenty-one years in India.=跟住有人敲門。係一位老朋友，喺印度做咗二十一年兵。`, `
After his third glass, the soldier took something small and dry out of his pocket. It was the paw of a monkey.=飲到第三杯，士兵由口袋攞出一件又細又乾嘅嘢，係一隻馬騮嘅手掌。
"A holy man put a spell on it," he said. "He wanted to show that people who try to change their fate only bring themselves sorrow."=「有位聖人對佢落咗咒，」佢話，「佢想令人明白，想改變命運嘅人，只會幫自己帶嚟悲傷。」
"Three men may each have three wishes from it."=「可以有三個人，每人向佢許三個願。」
"Did the first man get his wishes?" asked Herbert. "He did," said the soldier. "I do not know what the first two were. The third was for death."=「第一個人嘅願望實現咗未？」Herbert 問。「實現咗，」士兵話，「頭兩個我唔知係乜，第三個係求死。」`, `
He threw the paw into the fire. Mr White pulled it out.=佢將隻猴掌掉咗入火。White 先生拉返佢出嚟。
"What shall I ask for?" he said, when the guest had gone. "I have everything I want."=「我求啲乜好呢？」客人走後佢話，「我想要嘅都有晒。」
"Two hundred pounds," said Herbert, laughing. "Then the house would be paid for."=「二百鎊啦。」Herbert 笑住話，「咁間屋嘅錢就還清。」
The old man held it up. "I wish for two hundred pounds." Then he cried out and dropped it. "It moved," he said. "It twisted in my hand like a snake."=老人家舉起佢：「我想要二百鎊。」跟住佢大叫一聲，將佢跌咗落地。「佢郁咗，」佢話，「好似條蛇咁喺我手度扭。」`, `
In the morning the sun shone, and they laughed at themselves. Herbert went off to his work at the factory.=朝早太陽好好，佢哋都笑自己傻。Herbert 上工廠去咗。
In the afternoon a man in a black suit stood at the gate. Three times he walked away. The fourth time, he came in.=下晝，一個着黑色西裝嘅男人企喺閘前。佢三次行開，第四次先入嚟。
"I come from the factory," he said, and he looked at the floor. "Your son was caught in the machinery."=「我係工廠派嚟嘅，」佢望住地板話，「你哋個仔俾部機捲咗入去。」
"The company says it is not to blame. But it would like to give you some money." Mr White stood up. His lips were dry. "How much?"=「公司話責任唔喺佢哋度，但想俾你哋少少錢。」White 先生企起身，個嘴乾晒：「幾多？」
"Two hundred pounds."=「二百鎊啦。」`, `
They buried him two miles away and came back to a silent house. A week passed.=佢哋將佢葬喺兩英里外，返到靜英英嘅屋企。一星期過去咗。
Then one night the old woman sat up in bed. "The paw!" she cried. "We have only used one wish. Get it, quickly. Wish our boy alive again!"=有一晚，老太太喺牀上坐起嚟。「猴掌！」佢大叫，「我哋淨係用咗一個願。快去攞，叫我哋個仔翻生！」
"He has been dead ten days," said her husband, "and I only knew him by his clothes." But she would not listen, and he raised his hand and wished.=「佢死咗十日，」老公話，「我淨係認得佢件衫。」但佢唔肯聽，佢就舉起隻手，許咗個願。
Nothing happened. The candle burned down. They lay in the dark and listened to the clock.=乜嘢都冇發生。蠟燭燒完咗。佢哋瞓喺黑暗中，聽住個鐘。
Then there came a knock at the front door, so quiet that he hoped he had not heard it. Then another. Then a loud one, all through the house.=跟住，前門響起敲門聲，輕到佢希望自己聽錯。又一聲。跟住一聲大嘅，成間屋都聽到。`, `
"It is Herbert!" she screamed. "I forgot it was two miles. Let me go! I am coming, my boy!"=「係 Herbert！」佢尖叫，「我唔記得咗嗰度有兩英里。放開我！我嚟喇，阿仔！」
"For God's sake, do not let it in," said the old man, and he got down on his hands and knees to look for the paw.=「睇喺上帝份上，唔好俾佢入嚟。」老人家話。佢跪喺地下，用手摸住搵隻猴掌。
He heard her pull a chair to the door. He heard the bolt move slowly back. And at that moment he found the paw, and he breathed his third and last wish.=佢聽到佢拖張櫈去門口，聽到道門閂慢慢拉開。就喺嗰一刻，佢搵到隻猴掌，輕輕講出第三個，都係最後一個願望。
The knocking stopped. A cold wind ran up the stairs, and his wife gave a long, sad cry.=敲門聲停咗。一陣凍風沿樓梯吹上嚟，太太發出一聲又長又傷心嘅喊聲。
He ran down to her side, and then out to the gate. The street lamp was shining on a quiet and empty road.=佢跑落去，去到佢身邊，再跑出閘外。街燈照住一條靜英英冇人嘅路。`],
    q: [['二百鎊由邊度嚟？', '個仔喺工廠死咗，公司賠嘅錢', '個士兵送嘅', '老人家捉棋贏嘅'], ['老人家點解唔想開門？', '佢驚見到個仔變成點', '佢以為係賊', '出面落大雨'], ['第三個願望多數係乜嘢？', '叫門外嗰樣嘢返去', '要多啲錢', '想個仔入嚟']] },

  { id: 'd42', lv: 3, en: 'The Ship That Sailed for Twenty Minutes', zh: '只航行咗二十分鐘嘅船', c: 'navy', em: 'vasaship', p: [`
On 10 August 1628, half of Stockholm came down to the water to see the king's new ship.=1628 年 8 月 10 日，半個斯德哥爾摩嘅人都嚟到水邊，睇國王嘅新船。
She was called Vasa. She was painted red and gold and covered with hundreds of carved lions, angels and kings.=佢叫 Vasa，漆上紅色同金色，滿身都係木雕，有幾百隻獅子、天使同國王。
She carried sixty-four guns. She was meant to frighten the enemy, and she frightened everybody.=船上有六十四門炮。佢本來要嚇親啲敵人，結果個個都俾佢嚇親。
The wind was light. Women and children were on board as guests, for the first part of the journey.=風好細。女人同細路都喺船上做客，坐第一段路。`, `
A few people on the shore were not smiling. They knew something.=岸上有幾個人冇笑。佢哋知一件事。
Before she sailed, there had been a test. Thirty men ran from one side of the deck to the other, and back again.=開船之前，做過一次測試。三十個人由甲板一邊跑到另一邊，再跑返嚟。
A ship should move a little and then stand straight. Vasa rolled further every time.=隻船應該搖一搖，跟住企返直。但 Vasa 一次搖得勁過一次。
After the third run an admiral stopped the test. If they went on, he was afraid she would turn over right there, beside the palace.=跑到第三次，一位海軍上將叫停咗測試。佢驚再跑下去，隻船就會喺王宮隔籬反轉。`, `
"I wish the king were at home," the admiral is said to have remarked.=聽講嗰位上將講過一句：「如果國王喺國內就好喇。」
But the king was away at war, and his letters all said the same thing: hurry.=但國王喺外面打仗，每封信都講同一件事：快啲。
So nobody wrote to tell him that his beautiful ship was too heavy at the top. Everyone waited for somebody else to say it.=於是冇人寫信話俾佢知，佢隻靚船頭重腳輕。個個都等緊人哋開口。`, `
Now she let down four of her ten sails and fired her guns to say goodbye. The crowd cheered.=呢個時候，十張帆放低咗四張，炮聲起，向大家道別。羣眾歡呼。
A small wind came. She leaned over, and slowly came back. People laughed with relief.=一陣細風吹嚟，佢側咗，又慢慢企返直。大家鬆一口氣，笑咗。
Then a stronger one came. On land, it would have dried a shirt.=跟住嚟咗一陣強少少嘅風。喺岸上，嗰陣風淨係夠吹乾一件恤衫。
She leaned over again. The lower gun doors were open, and the sea walked in.=佢又側咗。下層嘅炮門打開咗，海水就咁行咗入嚟。`, `
She had sailed about thirteen hundred metres. It had taken twenty minutes.=佢航行咗大約一千三百米，用咗二十分鐘。
She went straight to the bottom with her flags still flying. Around thirty people died, within sight of their own homes.=佢直沉海底，啲旗仲飄緊。大約三十人死咗，離自己屋企近到望得到。
There was an inquiry. The captain said the guns were tied. The builders said they had followed the king's plan.=事後有調查。船長話啲大炮綁好晒。造船嘅人話，佢哋照足國王批准嘅圖則做。
"Then whose fault is it?" asked one of the judges. "Only God knows," was the answer. Nobody was ever punished.=「咁係邊個錯？」一位審判官問。「得上帝先知。」對方答。從來冇人受罰。`, `
For 333 years she lay in the cold, dark water, and slowly the city forgot her.=佢喺又凍又黑嘅水入面瞓咗 333 年，個城市慢慢唔記得咗佢。
In 1956 a man in a small boat found a piece of black wood, and in 1961 she came up into the light, almost whole.=1956 年，一個坐小船嘅人搵到一塊黑色嘅木頭。1961 年，佢重見天日，差唔多冇爛。
Today she stands in her own museum in Stockholm. The lions are still smiling.=今日，佢企喺斯德哥爾摩自己嘅博物館入面。啲獅子仲笑緊。
Millions of people have come to look at her. Most ships are remembered for where they went. Vasa is remembered for what nobody said.=幾百萬人嚟睇過佢。大部分船，因為去過嘅地方而俾人記住。Vasa 俾人記住，係因為嗰句冇人講出口嘅話。`],
    q: [['出發之前，有人已經知道乜嘢？', '隻船唔穩，會反', '有敵人嚟緊', '國王唔鍾意佢'], ['點解冇人話俾國王知？', '個個都等人哋開口', '封信寄失咗', '國王唔識字'], ['「The sea walked in」係乜嘢意思？', '海水由炮門湧入嚟', '有人由個海行上船', '隻船駛咗入海']] },

  /* ───── 第二十二版：第十八程「文法的祕密」嘅書 ───── */
  { id: 'b43', lv: 1, en: 'Who Ate the Biscuits?', zh: '邊個食咗曲奇？', c: 'ochre', em: 'footbisc', p: [`
Every morning there were fewer biscuits in the tin.=每日朝早，罐入面嘅曲奇都少咗啲。
On Monday there had been twelve. By Thursday there were only a few.=星期一有十二塊。到咗星期四，淨返幾塊。
Grandpa put on his old hat. "I will find the thief," he said.=爺爺戴返頂舊帽。「我會搵出賊仔。」佢話。`, `
He had three suspects: the boy, the dog and the boy's father.=佢有三個疑犯：男仔、狗，仲有男仔嘅爸爸。
"I was asleep," said the boy. "So was I," said his father.=「我瞓緊覺。」個男仔話。「我都係。」爸爸話。
The dog said little. He looked at the floor.=隻狗冇出聲，淨係望住地下。`, `
That night Grandpa put flour on the kitchen floor.=嗰日夜晚，爺爺喺廚房地下撒咗麵粉。
"Nobody can cross it without leaving footprints," he told the boy.=「行過嘅人，一定會留低腳印。」佢同個男仔講。
Then he went to bed, feeling very clever.=跟住佢上牀瞓覺，覺得自己好醒目。`, `
In the morning there were footprints. They were big, with no shoes.=朝早，地下有腳印。啲腳印好大，冇着鞋。
They were not those of the boy. They were not those of the dog.=唔係個男仔嘅，都唔係隻狗嘅。
They went to the tin, and then back along the hall.=啲腳印去到曲奇罐，再沿住條走廊返去。`, `
The boy followed them to the last door. It was Grandpa's room.=個男仔跟住啲腳印，行到最後一道門。嗰個係爺爺嘅房。
Grandpa looked at his feet. They were white.=爺爺睇吓自己對腳。對腳係白色嘅。
"I was asleep!" he said. "I know," said the boy. "You were walking, too."=「我瞓緊覺㗎！」佢話。「我知。」個男仔話，「你仲行緊路添。」
There was a biscuit in his hat.=佢頂帽入面有一塊曲奇。`],
    q: [['爺爺點樣捉賊仔？', '喺地下撒麵粉', '成晚唔瞓', '問鄰居'], ['腳印去咗邊度？', '爺爺嘅房', '花園', '男仔嘅房'], ['賊仔係邊個？', '爺爺，佢瞓着嗰陣行路', '狗', '爸爸']] },

  { id: 'b44', lv: 1, en: 'Two Bidders', zh: '兩個買家', c: 'plum', em: 'paddle41', p: [`
Lot 41 was a small painting of a yellow kitchen.=第 41 號拍賣品，係一幅細細嘅畫，畫住一個黃色嘅廚房。
Few people looked at it. Mr Moss looked at nothing else.=好少人睇佢。Moss 先生眼中就得佢。
It was his kitchen. His wife had painted it, and they had sold it in a hard year.=嗰個係佢嘅廚房。太太畫咗佢，有一年佢哋太窮，將佢賣咗。`, `
"Who will give me twenty?" He raised his hand.=「邊個出二十蚊？」佢舉起手。
"Thirty, on the telephone." Somebody else wanted it.=「電話嗰邊三十蚊。」仲有第二個人想要。
He raised his hand again. He had two hundred pounds in his coat, and no more.=佢再舉手。佢件褸入面有二百鎊，多一個仙都冇。`, `
"One hundred." "One fifty, on the telephone." "Two hundred!" said Mr Moss.=「一百。」「電話一百五十。」「二百！」Moss 先生話。
The room was quiet. He closed his eyes.=房好靜。佢閉上眼。
"Two hundred and ten, on the telephone. Sold."=「電話二百一十。成交。」`, `
He sat there for a while, his hat on his knees.=佢坐喺嗰度好一會，頂帽放喺膝頭哥度。
If he had walked instead of taking the bus, he would have had ten pounds more.=如果佢行路嚟，冇搭巴士，就會多十鎊。
Then he put on his coat and went home.=跟住佢着返件褸，返屋企。`, `
On Sunday his daughter came. She was carrying something flat.=星期天，個女嚟咗。佢攞住件扁扁哋嘅嘢。
"Happy birthday, Dad. I nearly lost it. Some idiot kept bidding against me."=「爸爸，生日快樂。我差啲買唔到，有個傻佬不停同我爭。」
Mr Moss hung it in the kitchen. "He must have loved it very much," he said.=Moss 先生將佢掛喺廚房。「嗰個人一定非常鍾意佢。」佢話。`],
    q: [['嗰幅畫係邊個畫嘅？', 'Moss 先生嘅太太', '佢嘅女', '一位名家'], ['佢點解買唔到？', '少咗十鎊', '遲到', '瞓着咗'], ['電話嗰邊係邊個？', '佢嘅女', '一間博物館', '佢嘅太太']] },

  { id: 'y1', lv: 2, en: 'The Clock on the Hill', zh: '山上嘅鐘', c: 'teal', em: 'slowclock', sr: 'clock', ch: 1, p: [`
The town of Tolland had one big clock, and it was wrong.=Tolland 鎮有一個大鐘，而佢係錯嘅。
It stood in a white tower on the hill, and it was seven minutes slow.=佢喺山上面一座白色嘅塔入面，慢咗七分鐘。
It had been seven minutes slow for more than forty years.=佢已經慢咗四十多年。`, `
Ines Duarte repaired clocks. She was twenty-six, and she could not stand a clock that lied.=Ines Duarte 係修鐘嘅。佢二十六歲，最頂唔順講大話嘅鐘。
The new mayor had written to her. "Please make it right," said the letter. "I hate being late."=新鎮長寫信俾佢。「請將佢校準。」封信話，「我最憎遲到。」
So on a Monday morning Ines climbed the hill with her bag of tools.=於是一個星期一朝早，Ines 帶住工具袋行上山。`, `
She had expected rust, or a broken wheel. She found neither.=佢以為會見到生鏽，或者壞咗嘅齒輪。兩樣都冇。
The machine was clean. Somebody had been looking after it, and with love.=機器好乾淨。一直有人照顧佢，而且好用心。
There was even a cushion on the chair.=張櫈上面仲有個坐墊。`, `
At noon she moved the hands forward seven minutes. The bell rang, and down in the street people looked up.=中午，佢將枝針撥快七分鐘。鐘聲一響，街上啲人都擔高頭望。
Nobody clapped. One or two of them shook their heads.=冇人拍手。有一兩個人擰頭。`, `
The next morning she looked out of her hotel window, a cup of coffee in her hand.=第二日朝早，佢攞住一杯咖啡，望出酒店隻窗。
Her watch said eight o'clock. The clock on the hill said seven minutes to eight.=佢嘅手錶係八點。山上嘅鐘，係七點五十三分。
Clocks do not go back by themselves.=鐘唔會自己行返去。`],
    q: [['鎮長點解要修鐘？', '憎遲到', '鐘太嘈', '座塔就快冧'], ['機器嘅情況點樣？', '一直有人照顧', '生咗鏽', '啲轆壞咗'], ['第二日朝早發生乜嘢事？', '鐘又慢咗七分鐘', '鐘停咗', '鐘唔見咗']] },

  { id: 'y2', lv: 2, en: 'Somebody Has a Key', zh: '有人有鎖匙', c: 'teal', em: 'towerkey', sr: 'clock', ch: 2, p: [`
Ines set the clock right again on Tuesday. On Wednesday it was slow again.=星期二，Ines 再校準咗個鐘。星期三，佢又慢咗。
On Thursday she began to ask questions.=星期四，佢開始周圍問人。
"Who else has a key to the tower?" The woman in the bakery went on cutting bread.=「塔嘅鎖匙，仲有邊個有？」麵包舖嘅女人繼續切麵包。`, `
"My mother used to open the shop by that clock," she said. "So do I. You are the only one who minds."=「我媽媽以前就係睇嗰個鐘開舖。」佢話，「我都係。得你一個人介意。」
"But it is wrong," said Ines.=「但佢係錯嘅。」Ines 講。
"It is ours," said the woman. "Would you like a bun?"=「佢係我哋嘅。」個女人話，「要唔要個麵包仔？」`, `
That night Ines did not go back to the hotel. She sat in the tower in the dark, a blanket round her shoulders.=嗰晚 Ines 冇返酒店。佢披住毯子，坐喺黑暗嘅塔入面。
She was going to stay awake. She was going to catch him, whoever he was.=佢打算唔瞓。佢打算捉住嗰個人，無論佢係邊個。
By two o'clock she was fast asleep.=到兩點，佢已經瞓得好熟。`, `
She woke to the sound of feet on the stairs. They were slow, and they stopped on every step.=佢俾樓梯嘅腳步聲嘈醒。腳步好慢，每一級都停一停。
A small light came up, and behind it an old man in a good coat, breathing hard, his hands shaking.=少少燈光升上嚟，後面係一個着住件企理大褸嘅老人家，唞晒大氣，雙手震緊。`, `
He did not look surprised. He looked at the chair in which she was sitting.=佢冇嚇親。佢望住佢坐緊嗰張櫈。
"That's my cushion," he said.=「嗰個係我嘅坐墊。」佢話。
Then he looked up at the clock, and then at her. "You're early."=跟住佢擔高頭睇吓個鐘，再睇吓佢。「你早到咗喎。」`],
    q: [['麵包舖嘅女人覺得嗰個鐘點樣？', '錯都冇關係，係我哋嘅', '應該拆咗', '太大聲'], ['Ines 點解留喺塔入面？', '想捉住嗰個人', '冇錢住酒店', '驚落雨'], ['嚟嘅係咩人？', '一個老人家', '鎮長', '麵包舖嘅女人']] },

  { id: 'y3', lv: 2, en: 'The Last Boat', zh: '尾班船', c: 'teal', em: 'lastboat', sr: 'clock', ch: 3, p: [`
His name was Abel Crane. He was eighty-eight, and he had looked after the clock for most of his life.=佢叫 Abel Crane，八十八歲，大半世人都照顧緊呢個鐘。
"Sit," he said. "I have climbed a hundred and twelve steps. I am going to tell it slowly."=「坐啦。」佢話，「我爬咗一百一十二級樓梯。我會慢慢講。」`, `
"In those days there was no bridge. The last boat left at nine, by this clock.=「嗰陣仲未有橋。尾班船九點開，就睇呢個鐘。
One night in 1983 I was up here with the window open. The bell rang nine, and the boat moved off.=1983 年一個夜晚，我喺呢度，隻窗開住。個鐘敲咗九下，隻船開咗。
Then I saw a girl running. She had on a blue coat, and she was shouting."=跟住我見到一個女仔跑緊。佢着住件藍色大褸，一邊跑一邊大嗌。」`, `
"She was half a minute late. No more than that.=「佢遲咗半分鐘，就得半分鐘。
Her mother was in the hospital on the other side. They had sent for her that evening.=佢媽媽喺對岸嘅醫院。嗰日傍晚，醫院叫佢快啲去。
Had I been slower with the bell, she would have been on that boat."=如果我敲鐘慢啲，佢就上得到嗰班船。」`, `
The old man looked at his hands.=老人家望住自己對手。
"She sat on the pier all night, her feet over the water. I could see her from here.=「佢成晚坐喺碼頭上，雙腳吊喺水面上。我喺呢度睇到佢。
I never learned her name. I never learned if she got there in time."=我一直唔知佢嘅名字，都唔知佢最後趕唔趕得切。」`, `
"The next day I made the clock slow. Seven minutes, for anyone who was running.=「第二日，我將個鐘校慢咗。七分鐘，留俾所有跑緊嘅人。
The boat went by the clock, so nobody was late any more.=隻船跟住個鐘開，所以再冇人遲到。
Few people noticed. Those who did brought me cakes."=好少人發現。發現咗嘅人，就送蛋糕俾我。」`],
    q: [['嗰個女仔點解要趕船？', '媽媽喺對岸嘅醫院', '佢要返工', '佢同朋友嗌交'], ['佢遲咗幾耐？', '半分鐘', '七分鐘', '一個鐘'], ['Abel 點解將鐘校慢？', '俾趕路嘅人趕得上船', '佢鍾意瞓覺', '鐘壞咗']] },

  { id: 'y4', lv: 2, en: 'Seven Past Nine', zh: '九點零七分', c: 'teal', em: 'bluecoat', sr: 'clock', ch: 4, p: [`
"Well?" said the mayor on Friday. "Is it right at last?"=「點呀？」星期五，鎮長話，「終於準咗未？」
Her office was very tidy. There were three clocks on the wall, all of which agreed.=佢嘅辦公室非常整齊。牆上有三個鐘，三個都一樣準。
"It is not broken," said Ines. "It never was." And she told her why.=「佢冇壞。」Ines 話，「從來冇壞過。」跟住佢將原因話俾咗鎮長。`, `
She told her about the boat, and the bell, and the girl on the pier.=佢話咗嗰班船、嗰下鐘聲，仲有碼頭上嘅女仔。
The mayor did not say a word. She had turned to the window.=鎮長一句說話都冇講。佢已經轉過身，望住窗外。
"It was green," she said at last. "The coat. It only looked blue at night."=「係綠色嘅。」佢終於話，「嗰件大褸。不過夜晚睇落似藍色。」`, `
"A fishing boat took me across at six in the morning," she said. "I was not in time.=「朝早六點，有條漁船載我過去。」佢話，「我趕唔切。
I have hated being late ever since. I did not know that anyone had seen me.=由嗰陣起，我就最憎遲到。我唔知有人見到過我。
All these years I have been looking at that clock, and being angry with it."=咁多年嚟，我一直望住嗰個鐘，一直嬲佢。」`, `
That evening she climbed the hundred and twelve steps, carrying a cake.=嗰日傍晚，佢攞住一個蛋糕，爬上嗰一百一十二級樓梯。
Ines did not go up with them. Some things are not repaired with tools.=Ines 冇跟上去。有啲嘢，唔係用工具整得返嘅。`, `
There is a small sign under the clock now. It says: "Seven minutes slow. Please run anyway."=而家鐘下面有一塊細牌，寫住：「慢七分鐘。不過都係請你跑快啲。」
On Sunday Ines took the evening boat home. The bell rang nine. Her watch said seven past.=星期天，Ines 搭傍晚嘅船返屋企。鐘敲咗九下。佢嘅手錶係九點零七分。
Just then a boy came running down the hill, his bag open, his shoes in his hand.=就喺嗰陣，一個男仔由山上跑落嚟，個袋冇閂，對鞋攞喺手度。
Not once had she been so glad to see a clock that was wrong.=佢從來未試過，見到一個唔準嘅鐘會咁樣開心。
He caught it.=佢趕上咗。`],
    q: [['嗰個女仔原來係邊個？', '鎮長', 'Ines 嘅媽媽', '麵包舖嘅女人'], ['佢嗰年趕唔趕得切見媽媽？', '趕唔切', '趕得同', '故事冇講'], ['最後嗰個鐘點樣咗？', '繼續慢七分鐘', '校準咗', '拆咗']] },

  { id: 'd43', lv: 3, en: 'The Lady, or the Tiger?', zh: '美女定係老虎', c: 'wine', em: 'twodoors', p: [`
Frank Stockton wrote this story in 1882. It is told here in a shorter way.=呢個故事由 Frank Stockton 寫喺 1882 年，呢度縮短咗嚟講。
Long ago there was a king who had a strange idea of what was fair.=好耐之前，有位國王對公平有個好奇怪嘅諗法。
When a man was accused of a crime, he was not taken to a judge. He was taken to a great arena, with the whole city watching.=有人被控告犯罪，唔會帶去見法官，而係帶到一個大競技場，全城嘅人都睇住。
In the wall there were two doors, side by side, and exactly the same.=牆上有兩道門，並排，一模一樣。`, `
Behind one of them was a tiger, the hungriest that could be found.=其中一道門後面係老虎，係搵得到嘅最餓嘅一隻。
Behind the other was a lady, chosen to suit him. If he opened her door, he was married to her at once, with music and flowers.=另一道後面係一位美女，專門挑嚟配佢。如果佢打開嘅係佢嗰道門，就即刻同佢結婚，有音樂，有鮮花。
It did not matter if he already had a wife.=佢有冇太太，都冇關係。
The man could open either door. Nobody could say it was not fair: he chose for himself.=嗰個人可以打開任何一道門。冇人可以話唔公平：係佢自己揀嘅。`, `
The king had a daughter whom he loved more than anything. She was as proud as he was, and her heart was as hot.=國王有個女，佢錫佢錫過一切。個女同佢一樣咁驕傲，一樣咁容易激動。
She loved a young man who worked at the court. He was brave and handsome, and he had no money at all.=佢愛上咗宮入面一個後生仔。佢勇敢英俊，但一個仙都冇。
For many months they were happy. Then the king found out.=佢哋快樂咗好多個月。後來國王發現咗。
The young man was sent to the arena.=個後生仔俾人送去競技場。`, `
The day came. The seats were full. The king sat in his place, his daughter beside him.=嗰日到咗，啲位坐滿晒人。國王坐喺佢嘅位置，個女喺佢隔籬。
Had she been less her father's child, she would have stayed at home.=如果佢冇咁似爸爸，佢就會留喺屋企。
But there was something she had to know, and she had found it out. With gold, and with patience, she had learned which door hid the tiger.=但有件事佢一定要知，而佢已經查咗出嚟。佢用黃金，都用耐性，查到老虎喺邊道門後面。
She had also learned who the lady was. It was one of the prettiest girls at the court, and the princess hated her.=佢都查到嗰位美女係邊個。嗰個係宮入面最靚嘅女仔之一，公主恨佢。
More than once she had seen that girl look at the young man. Once or twice, she thought, he had looked back.=佢唔止一次見到嗰個女仔望住後生仔。有一兩次，佢覺得佢都有望返佢。`, `
The young man walked out and bowed to the king. But he was not looking at the king.=個後生仔行出嚟，向國王鞠躬。但佢望嘅唔係國王。
He saw the princess, her face white, and he understood at once that she knew.=佢見到公主塊面青晒，即刻明白：公主知道答案。
His eyes asked her: "Which?" It was as clear as if he had shouted it.=佢用眼神問佢：「邊一道？」清楚到好似大聲嗌咗出嚟咁。
Her hand was resting on the wall in front of her. She moved it a little, quickly, to the right.=佢隻手放喺前面嘅矮牆上面。佢好快咁，隻手向右輕輕一郁。
No one but he saw it. He turned, walked straight to the door on the right, and opened it.=除咗佢，冇人見到。佢擰轉身，直接行到右邊嗰道門，將佢打開。`, `
Now, which came out: the lady, or the tiger?=咁，走出嚟嘅係美女，定係老虎？
Think of her nights. How often had she woken with a cry, seeing the tiger's teeth!=諗吓公主嗰啲夜晚。佢幾多次嗌住醒返，眼前係老虎嘅牙！
But how much more often had she seen the other door: his glad face, the flowers, the two of them walking away together!=但佢更加常見到另一道門：佢開心嘅樣，嗰啲鮮花，兩個人一齊行遠！
Would it not be better for him to die at once, and wait for her in another world? And yet, that terrible tiger, that blood!=由得佢即刻死咗，喺另一個世界等佢，唔係仲好咩？不過，嗰隻得人驚嘅老虎，嗰啲血！
She had known he would ask her. She had decided what she would answer, and without waiting a moment she had moved her hand to the right.=佢一早知佢會問。佢一早決定點樣答，所以諗都唔使諗，隻手向右一郁。
I cannot tell you what she chose. So I leave it with you.=我講唔出佢揀咗乜嘢。所以，留返俾你嚟諗。`],
    q: [['國王嘅方法點解「公平」？', '由犯人自己揀門', '由法官決定', '大家投票'], ['公主點樣知老虎喺邊度？', '用錢同耐性查到', '國王話俾佢知', '佢聽到聲'], ['故事最後講後生仔點樣咗？', '冇講，由讀者自己諗', '俾老虎食咗', '同嗰個女仔結婚']] },

  { id: 'd44', lv: 3, en: 'The Man from Porlock', zh: '由波洛克嚟嘅人', c: 'navy', em: 'quillmoon', p: [`
One autumn, more than two hundred years ago, a young poet was staying at a lonely farm in the west of England.=二百多年前一個秋天，一位後生詩人住喺英格蘭西部一間偏僻嘅農舍。
His name was Samuel Taylor Coleridge, and he was not feeling well. He had taken some medicine, in which there was opium.=佢叫 Samuel Taylor Coleridge，身體唔係好舒服。佢食咗少少藥，入面有鴉片。
He sat down in a chair with a book about far-off countries. He had just reached a line about a palace built by Kubla Khan when he fell asleep.=佢坐喺椅上，睇一本講好遠嘅國家嘅書。啱啱見到忽必烈汗建造宮殿嗰一行，佢就瞓着咗。`, `
He slept for about three hours. And in his sleep, he said later, he wrote a poem.=佢瞓咗大約三個鐘。後來佢話，佢喺夢入面寫咗首詩。
He did not work at it. The pictures rose up in front of him like things, and the words came with them.=佢唔使用力。啲畫面好似真嘢咁喺眼前升起，啲字句都跟住嚟。
There were two or three hundred lines, and every one of them was ready.=有二三百行，每一行都係現成嘅。`, `
Waking, he remembered it all. He took his pen, ink and paper, and began to write it down as fast as he could.=醒返嗰陣，佢全部記得。佢攞咗筆、墨水同紙，用最快嘅速度寫低。
It began: "In Xanadu did Kubla Khan a stately pleasure-dome decree."=開頭係：「忽必烈汗喺上都，下令建一座宏偉嘅逍遙宮。」
Line after line, it was all there. And then somebody knocked on the door.=一行接一行，全部都喺度。就喺嗰陣，有人敲門。`, `
It was a man from Porlock, the next village. He had come on business.=係一個由隔籬村波洛克嚟嘅人，嚟傾生意。
What business? We do not know. Coleridge never said. He said only that the man kept him for more than an hour.=乜嘢生意？我哋唔知。Coleridge 從來冇講，淨係話嗰個人留住佢一個幾鐘頭。
When he was finally alone, he ran back to his room and picked up his pen.=終於淨返佢一個人，佢跑返入房，攞起枝筆。`, `
The poem had gone. He still had eight or ten lines, and a weak feeling of something large.=首詩已經冇咗。佢仲記得八至十行，仲有一種模糊嘅感覺，好似有過啲好大嘅嘢咁。
"All the rest had passed away," he wrote, like pictures on a river into which a stone has been thrown.=佢寫道，「其餘嘅都消失咗」，好似河面上嘅倒影，俾人掟咗塊石頭落去。
He tried for years to finish it. Not one more line came.=佢試咗好多年，想寫完佢。一行都冇再嚟過。`, `
For a long time he told few people. It was Lord Byron, another poet, who heard it and said that it must be printed.=有好長一段時間，佢好少同人講。係另一位詩人拜倫聽到之後，話一定要印佢出嚟。
It came out in 1816, and it has only fifty-four lines. Few poems in English are better known.=首詩喺 1816 年出版，得五十四行。英文詩之中，冇幾多首比佢更加有名。
And the man from Porlock? Some people think that he was never there. The dream had simply stopped, and Coleridge needed someone to blame.=咁，波洛克嚟嘅人呢？有人覺得佢根本冇嚟過。個夢自己斷咗，Coleridge 只係需要怪一個人。
Writers still use his name today, whenever the phone rings at the wrong moment.=直到今日，每當電話喺錯嗰陣響起，作家仲會提起佢嘅名字。
Had nobody knocked, we might have had three hundred lines. But would we have loved them so much?=如果冇人敲門，我哋可能會有三百行。但我哋仲會唔會咁鍾意佢？`],
    q: [['嗰首詩係點樣嚟嘅？', '夢入面出現', '抄自一本書', '朋友寫嘅'], ['敲門嘅人令佢點？', '唔記得咗大部分嘅詩', '寫得更好', '離開農舍'], ['有人懷疑乜嘢？', '敲門嘅人可能唔存在', '詩係拜倫寫嘅', '佢冇瞓着']] },

  /* ───── 第二十三版：第十九程「作家的工具」嘅書 ───── */
  { id: 'b51', lv: 1, en: 'The Thing in the Pond', zh: '池塘入面嘅嘢', c: 'forest', em: 'pondhat', p: [`
Something is said to live in the pond behind the school.=聽講學校後面嘅池塘入面住咗一樣嘢。
It is said to have eaten a shoe, two sandwiches and Mr Bell's hat.=聽講佢食咗一隻鞋、兩份三文治，仲有 Bell 先生頂帽。
Nobody has seen it. Everybody has heard it.=冇人見過佢，但人人都聽過佢啲聲。`, `
Lottie was nine, and she did not believe in monsters.=Lottie 九歲，佢唔信有怪獸。
"Somebody has to look," she said. So one warm night she sat behind a tree with a torch.=「總要有人去睇一睇。」佢話。於是一個暖嘅夜晚，佢攞住支電筒坐喺棵樹後面。
While waiting, she ate her own sandwich. It seemed safer.=等嗰陣，佢食咗自己份三文治。咁樣好似安全啲。`, `
At ten o'clock the water moved.=十點，啲水郁咗。
Something large and white came up, and blew like a horse.=一樣又大又白嘅嘢冒出嚟，好似隻馬咁噴氣。
It was wearing a hat.=佢戴住頂帽。`, `
Lottie turned on the torch. "Mr Bell?"=Lottie 開咗電筒。「Bell 先生？」
"Oh dear," said the monster. "I only started to learn in April. I did not want anyone to laugh."=「弊喇。」怪獸話，「我四月先開始學游水，唔想俾人笑。」
He was sixty-one, and he could nearly swim.=佢六十一歲，差唔多識游水喇。`, `
Lottie thought about it all the way home.=Lottie 一路諗住呢件事返屋企。
In the morning there was a new sign by the pond.=第二日朝早，池塘隔籬多咗塊牌。
It said: "DANGER. Real monster. Please stay away after nine."=上面寫住：「危險。真係有怪獸。九點之後請勿行近。」
Under it, in smaller letters: "He is getting better."=下面仲有一行細字：「佢有進步喇。」`],
    q: [['Lottie 點解去池塘？', '想睇吓係乜嘢', '想學游水', '搵鞋'], ['嗰隻怪獸其實係邊個？', 'Bell 先生', '一匹馬', '老師'], ['佢點解要寫塊牌？', '俾佢靜靜地練習', '嚇同學', '驚人跌落水']] },

  { id: 'b52', lv: 1, en: 'The Best Chair in the Palace', zh: '皇宮入面最好嘅櫈', c: 'red', em: 'twochairs', p: [`
There are two chairs in the Red Room. One is gold, and it is four hundred years old.=紅廳入面有兩張櫈。一張係金色嘅，有四百年歷史。
The other is brown, and it is Otto's.=另一張係棕色嘅，係 Otto 嘅。
The rules are clear. They demand that nobody sit on the gold one.=規矩好清楚：邊個都唔可以坐嗰張金櫈。`, `
For thirty years Otto has looked after it. He has stopped children, dogs and one prime minister.=Otto 看守咗佢三十年。佢攔過細路、狗，仲有一位首相。
He has never sat on it himself.=佢自己從來冇坐過。
Not once. Not even at night.=一次都冇，連夜晚都冇。`, `
On his last day the Queen came in alone, with her shoes in her hand.=佢最後一日返工，女王一個人行入嚟，手入面攞住對鞋。
"Is it comfortable, your chair?" she asked.=「你張櫈舒唔舒服？」佢問。
"It is only a chair, madam," said Otto.=「只係一張櫈，女王陛下。」Otto 講。`, `
"Mine is terrible," said the Queen. "It is like sitting on a fish. May I?"=「我嗰張弊到極。」女王話，「好似坐喺條魚上面咁。可唔可以俾我坐吓？」
She sat down on the brown chair, and she closed her eyes as if she were at home.=佢坐喺棕色櫈度，閂埋眼，好似喺自己屋企咁。
In two minutes she was asleep.=兩分鐘後，佢瞓着咗。`, `
Otto did not know what to do, so he did his job.=Otto 唔知點做好，就做佢份工。
He stood in front of her for an hour, and he let nobody in.=佢喺佢面前企咗一個鐘，唔俾任何人入嚟。
There are two ropes in the Red Room now.=而家紅廳入面有兩條圍繩。
The sign on the brown chair says: "Please do not sit here. The Queen did."=棕色櫈塊牌寫住：「請勿坐低。女王坐過。」`],
    q: [['Otto 有冇坐過嗰張金櫈？', '從來冇', '每日夜晚', '得一次'], ['女王覺得張金櫈點？', '好唔舒服', '好靚', '太矮'], ['點解張棕色櫈都圍起嚟？', '女王喺度瞓過', '佢壞咗', '佢係金造嘅']] },

  { id: 'z1', lv: 2, en: 'Winter Bread', zh: '冬天嘅麵包', c: 'navy', em: 'manuslamp', sr: 'winter', ch: 1, p: [`
Petra Lind translated books. She had done sixty of them, and she had never been late.=Petra Lind 係譯書嘅。佢譯過六十本，從來冇遲交過。
Number sixty-one was a small, old novel called "Winter Bread".=第六十一本係一部又薄又舊嘅小說，叫《冬天嘅麵包》。
It was written in Velish. Not many people could read it. Petra could, because of her grandmother.=佢用 Velish 文寫成。識睇嘅人唔多，Petra 識，因為佢阿嫲。`, `
It was a quiet story. A fisherman goes out one autumn and does not come back.=故事好平靜。一個漁夫喺秋天出海，冇返嚟。
Every night his wife puts a plate on the table for him, and every morning she gives his bread to the birds.=每日夜晚，太太都喺張枱度幫佢擺一隻碟；每日朝早，佢將佢份麵包餵俾啲雀仔。
While translating it, Petra had cried twice, and she was not a woman who cried.=翻譯嗰陣，Petra 喊咗兩次，而佢唔係個成日喊嘅人。`, `
Now she was on the last page. Snow is falling. The wife is cutting the bread. The dog lifts its head.=而家到咗最後一頁。落緊雪，太太切緊麵包，隻狗擔高頭。
And then the last line, only three words long: "Man opened door."=跟住係最後一行，得三個字：「Man opened door.」`, `
Petra wrote: "The man opened the door."=Petra 寫低：「嗰個男人打開咗道門。」
She stopped. She took out one word, and looked at it again. "A man opened the door."=佢停低，刪咗一個字，再睇一次。「一個男人打開咗道門。」
Her tea went cold.=佢杯茶凍咗。`, `
The man: then it was her husband. He was alive, and the winter was over.=「嗰個男人」，就係佢老公。佢仲生存，冬天過咗喇。
A man: then it was a stranger, with his hat in his hands and something terrible to say.=「一個男人」，就係個陌生人，手入面攞住頂帽，帶嚟好弊嘅消息。
There was no "a" in Velish. There was no "the", either. Nobody reading it had ever had to choose.=Velish 文冇 a，都冇 the。睇原文嘅人，從來唔使揀。
English would make her choose. She had until Friday.=英文就偏偏要佢揀。佢淨係有時間去到星期五。`],
    q: [['Petra 點解睇得明 Velish 文？', '因為佢阿嫲', '佢去過嗰度旅行', '佢自學嘅'], ['最後一行難喺邊度？', '唔知係 a 定係 the', '有個字睇唔清', '太長咗'], ['如果係 a man，結局係乜嘢意思？', '嚟嘅係陌生人，帶嚟壞消息', '老公返嚟咗', '隻狗開咗門']] },

  { id: 'z2', lv: 2, en: 'Everyone Is Sure', zh: '人人都好肯定', c: 'navy', em: 'threephones', sr: 'winter', ch: 2, p: [`
The writer, Ilse Marr, was said to have died in 2001. So Petra asked the living.=聽講作者 Ilse Marr 喺 2001 年過身咗。於是 Petra 去問仲生存嘅人。
First she rang a professor. "It is a man," he said. "It must be. It is a serious book."=佢先打電話俾一位教授。「係一個男人。」佢話，「一定係。呢個係一本嚴肅嘅書。」
He insisted that she write it down while he waited.=佢堅持要佢即刻寫低，佢喺電話嗰邊等緊。`, `
Then she rang the publisher. "The man, of course," said Mr Hale. "People have bought a ticket. They want him home."=跟住佢打俾出版社。「梗係嗰個男人。」Hale 先生話，「讀者買咗飛，想佢返屋企。」
"It is a novel," said Petra, "not a train."=「呢個係小說，」Petra 話，「唔係火車。」
"Friday," said Mr Hale.=「星期五。」Hale 先生話。`, `
She asked her neighbour, who had not read the book. He was sure as well.=佢又問鄰居，佢冇睇過嗰本書，但一樣咁肯定。
She asked her sister. "Does he have snow on his boots?" said her sister. "Then it's him."=佢問細妹。「佢對靴有冇雪？」細妹話，「有，就係佢。」
Everybody has snow on their boots, thought Petra. That is how snow works.=Petra 心諗：人人對靴都有雪。雪就係咁㗎。`, `
On Wednesday she could not sleep. She turned on the lamp and read the first page again.=星期三佢瞓唔着。佢開咗燈，再睇一次第一頁。
There was a name in small letters that she had not noticed before. "For Dagny, who was also there."=嗰度有個印到好細嘅名，佢以前冇留意：「俾 Dagny，佢當時都喺度。」
Also there? It was a novel. How could anyone have been there?=都喺度？呢個係小說。點會有人喺度㗎？`, `
She looked at a map. She looked at the clock. It was ten past four.=佢睇吓地圖，又睇吓鐘。四點十分。
The village in the book was real. There was a boat at seven.=書入面嗰條村係真㗎。七點有一班船。
If Dagny had been a child then, she would be very old now. Or she would be nobody at all.=如果 Dagny 當時係個細路，而家就好老喇。又或者，已經唔喺度。
Petra put the book in her bag, and a loaf of bread, and went to find out.=Petra 將本書同一條麵包放入袋，出門去搵答案。`],
    q: [['教授同出版社點睇？', '啱啱相反，又都好肯定', '一樣', '都話唔知'], ['佢喺第一頁發現乜嘢？', '一個名字同「都喺度」', '一張地圖', '最後一行嘅答案'], ['佢星期四打算做乜嘢？', '搭船去嗰條村', '交稿', '去搵教授']] },

  { id: 'z3', lv: 2, en: 'Dagny', zh: 'Dagny', c: 'navy', em: 'extraplate', sr: 'winter', ch: 3, p: [`
The village had one street, a church and a great many birds.=嗰條村得一條街、一間教堂，仲有好多雀仔。
When asked about Dagny, the boy at the harbour pointed without speaking. Blue door, last house.=問起 Dagny，碼頭個男仔冇出聲，淨係用手指一指。最後一間屋，藍色嘅門。
Petra knocked. What was she going to say? It sounded mad, even to her.=Petra 敲門。佢要講乜嘢好？連佢自己都覺得好癲。`, `
The woman who opened it was ninety-one and not much taller than the handle.=開門嘅女人九十一歲，高唔過個門柄幾多。
"You have come about the last line," she said.=「你係為咗最後一行嚟㗎。」佢話。
"How did you know?"=「你點知？」
"Nobody comes about the first one. Take off your boots."=「從來冇人為第一行嚟。除咗對靴啦。」`, `
Ilse was her sister. It was their father who went out in the boat, and their mother who cut the bread.=Ilse 係佢家姐。搭船出海嘅係佢哋爸爸，切麵包嘅係佢哋媽媽。
"I was six," said Dagny. "Ilse was eleven. We were both at the table when the door opened."=「我六歲，」Dagny 話，「Ilse 十一歲。道門打開嗰陣，我哋都坐喺枱邊。」
Petra could hardly breathe. "And who was it?"=Petra 差啲唔記得咗抖氣。「嗰個係邊個？」`, `
The old woman put a bowl of soup in front of her, and then a spoon.=個婆婆將一碗湯擺喺佢面前，再放低一隻匙羹。
"Ilse saw one thing," she said, "and I saw another. We never agreed, not in sixty years.=「Ilse 見到嘅係一回事，」佢話，「我見到嘅係另一回事。六十年嚟，我哋從來冇同意過。
He had been gone for five months. He had a beard. He was so thin, and he did not know our names."=佢走咗五個月。佢留咗鬚，瘦到好犀利，都唔記得我哋個名。」`, `
It was very quiet. Outside, the birds were waiting for something.=屋入面好靜。出面，啲雀仔等緊啲乜嘢。
"So he came back," said Petra.=「咁，佢返嚟咗。」Petra 講。
"A man came back," said Dagny. "Eat your soup."=「一個男人返嚟咗。」Dagny 話，「飲湯啦。」
On the table there were three plates.=張枱有三隻碟。`],
    q: [['Dagny 係邊個？', '作者個細妹', '漁夫嘅太太', '出版社嘅人'], ['兩姊妹點解意見唔同？', '爸爸返嚟嗰陣好似變咗另一個人', '一個冇見到', '書寫錯咗'], ['「A man came back」係乜嘢意思？', '佢返嚟咗，但好似個陌生人', '嚟嘅係郵差', '冇人返嚟']] },

  { id: 'z4', lv: 2, en: 'The Last Line', zh: '最後一行', c: 'navy', em: 'birdbread', sr: 'winter', ch: 4, p: [`
On the boat home Petra opened her notebook, and the wind turned the pages for her.=返程隻船度，Petra 打開本筆記簿，啲風幫佢揭頁。
The man. A man. Neither of them was wrong, and neither was right.=嗰個男人。一個男人。兩個都唔算錯，兩個都唔啱。
Ilse had known exactly what she was doing. She had written a door that opened both ways.=Ilse 完全知道自己做緊乜嘢。佢寫咗一道可以開去兩邊嘅門。`, `
Could English do that? It was a language that wanted to know everything. Which one? How many? When?=英文做唔做到？呢種語言乜嘢都想知：邊一個？幾多個？幾時？
She wrote nine lines, and crossed out nine.=佢寫咗九行，又刪咗九行。
"Somebody opened the door." No. Somebody was nobody.=「有人打開咗道門。」唔得。「有人」就等於冇人。`, `
It was nearly dark when she saw the lights of the town. People were standing on the pier, looking for a face.=見到城入面啲燈光嗰陣，個天差唔多黑喇。碼頭度企滿人，個個都搵緊一塊面。
She thought of the mother. She had put out a plate for five months. Who had she put it out for, in the end?=佢諗起嗰位媽媽。佢擺咗五個月碟。到最後，嗰隻碟係為邊個擺㗎？
And then Petra knew.=跟住 Petra 就知喇。`, `
She sent the book on Friday, at one minute to midnight.=星期五，差一分鐘到半夜，佢交咗份稿。
Mr Hale rang on Monday. He had found it hard to speak, he said. He had gone home early, to have dinner with his father.=星期一，Hale 先生打電話嚟。佢話佢差啲講唔到嘢，嗰日早早返屋企，同爸爸食晚飯。
He did not ask her to change a word.=佢冇叫佢改一隻字。`, `
In spring a small parcel came from the village. There was a loaf of bread in it, and a card.=春天，條村寄咗個細包裹嚟。入面有一條麵包，仲有一張卡。
"My granddaughter read me your last line," it said. "Ilse would have laughed. I had to sit down.=「孫女將你最後嗰行讀俾我聽。」張卡寫住，「Ilse 聽到一定會笑。我要坐低先得。
You are both right."=你哋兩個都對。」
Petra cut the bread. Then she opened the window, and she gave the first piece to the birds.=Petra 切開條麵包，跟住打開窗，將第一片俾咗啲雀仔。
The line was this: "The door opened, and a man came home."=嗰行係咁嘅：「道門打開咗，一個男人返到屋企。」`],
    q: [['佢點解唔寫「Somebody」？', '等於乜嘢都冇講', '太長', '出版社唔鍾意'], ['佢最後點樣寫？', 'a man，但用 came home', 'the man', '刪咗最後一行'], ['「You are both right」講嘅係邊兩個？', 'Petra 同 Ilse', '教授同出版社', '媽媽同爸爸']] },

  { id: 'd51', lv: 3, en: 'The Canterville Ghost', zh: '坎特維爾嘅鬼', c: 'plum', em: 'ghostoil', p: [`
Oscar Wilde wrote this story in 1887. It is told here in a shorter way.=呢個故事係 Oscar Wilde 1887 年寫嘅，呢度縮短咗嚟講。
When Mr Otis, an American, bought Canterville Chase, everyone told him he was being foolish.=美國人 Otis 先生買下坎特維爾莊園嗰陣，人人都話佢傻。
The house was said to have a ghost. It had been seen for three hundred years, and it had frightened one old lady so badly that she never recovered.=聽講嗰間屋有鬼。三百年嚟不斷有人見過，仲將一位婆婆嚇到一直都冇好返。
"I will take the ghost with the furniture," said Mr Otis. "If there were such a thing, we would have one in a museum at home."=「隻鬼就連傢俬一齊計俾我啦。」Otis 先生話，「如果真係有鬼，我哋國家一早就擺咗隻喺博物館喇。」`, `
The family arrived on a lovely evening in July: Mr and Mrs Otis, their son Washington, Virginia, who was fifteen, and the terrible twins.=七月一個靚靚嘅傍晚，一家人到咗：Otis 夫婦、仔 Washington、十五歲嘅 Virginia，仲有嗰對好恐怖嘅孖仔。
On the library floor Mrs Otis noticed a dark red mark. "Something has been spilled there," she said.=喺書房地下，Otis 太太留意到一撻暗紅色嘅漬。「有嘢倒瀉咗。」佢話。
"It is blood," whispered the old housekeeper. "Sir Simon killed his wife on that spot in 1575. It can never be cleaned."=「嗰個係血。」老管家細細聲話，「1575 年，Simon 爵士就喺嗰度殺咗佢太太。永遠都洗唔甩㗎。」
"Nonsense," said Washington, and he cleaned it in a minute with a stick of something from his pocket.=「亂講。」Washington 一邊講，一邊由個袋攞咗枝清潔膏出嚟，一分鐘就抹走咗。
In the morning the mark was back. They cleaned it again. The next day it was back again, and on Friday it was green.=第二日朝早，啲漬又出現。佢哋再抹。隔日又出現，到咗星期五，變成咗綠色。`, `
That night Mr Otis was woken by a noise like metal. In the hall stood an old man with burning eyes and heavy chains on his hands and feet.=嗰日夜晚，Otis 先生俾啲金屬聲嘈醒。走廊企住個老人家，對眼好似火咁，手腳都鎖住好重嘅鐵鏈。
"My dear sir," said Mr Otis, "I must ask that you oil those chains. I have brought you a small bottle." He put it on the table and went back to bed.=「親愛嘅先生，」Otis 先生話，「請你幫呢啲鐵鏈落啲油。我帶咗一細樽俾你。」佢將樽油擺喺張枱度，返去瞓覺。
For a moment the ghost did not move. Never, in three hundred years, had he been so insulted.=隻鬼一時郁都唔郁。三百年嚟，佢從來未受過咁嘅侮辱。
He ran away down the hall, and a large pillow flew past his head. The twins were awake.=佢沿住條走廊走佬，一個大枕頭喺佢個頭隔籬飛過。對孖仔未瞓。`, `
He tried everything. He tried his most terrible laugh, and Mrs Otis offered him medicine for his stomach.=佢乜嘢都試過。佢發出最得人驚嘅笑聲，Otis 太太就俾佢胃藥。
He tried wearing armour, and it fell on him. He met another ghost in the dark, and screamed, and hid under his blanket; it was a broom and a sheet, and the twins had made it.=佢試吓着盔甲，結果副盔甲冧落佢度。佢喺黑暗入面撞到另一隻鬼，尖叫住匿入張氈；原來嗰隻係掃把同牀單，係對孖仔整嘅。
By autumn he was tired and ill. He oiled his chains. He took off his boots and walked close to the wall.=到咗秋天，佢又攰又病。佢幫啲鐵鏈落咗油，除咗對靴，貼住幅牆行。
He even gave up the blood in the library. If they did not want it, they did not deserve it.=佢連書房啲血跡都放棄埋。佢哋唔想要，咁就係佢哋唔配。`, `
One afternoon Virginia found him sitting alone by a window, his head in his hands. He looked so sad that she forgot to be afraid.=一日下晝，Virginia 見到佢自己一個坐喺窗邊，對手抱住個頭。佢睇落咁傷心，佢連驚都唔記得咗。
"You have been very wicked," she said. "You killed your wife, and you took all the red from my paints."=「你做過好壞嘅事，」佢話，「你殺咗太太，仲攞晒我啲顏料入面嘅紅色。」
"Well, what was I to do?" said the ghost. "It is very hard to get real blood nowadays. And her brothers let me die of hunger, here, in chains."=「咁我可以點啫？」鬼話，「而家好難搵到真係血。而且佢啲兄弟將我鎖喺呢度，等我活活餓死。」
"Poor ghost! Are you hungry? I have a sandwich."=「陰功隻鬼！你餓唔餓？我有一份三文治。」
"No, thank you. I never eat now. But I have not slept for three hundred years, and I am so tired."=「唔使咗，多謝。我而家唔食嘢。但我三百年冇瞓過，我好攰。」`, `
Far away, he told her, there was a little garden where the grass grew deep and a bird sang all night. There one could lie in the soft earth, and have no yesterday and no tomorrow, and be at peace.=佢話佢知，好遠嘅地方有個細花園，啲草生到好高，有雀仔成晚唱歌。人可以瞓喺軟熟嘅泥土入面，冇尋日，都冇聽日，得到安寧。
"You mean the garden of death," said Virginia.=「你講嘅係死亡嘅花園。」Virginia 講。
"You can open the door for me, if you will cry for me. I have no tears left."=「如果你肯為我流淚，就可以幫我開道門。我已經冇眼淚喇。」
She was very pale, but she took his hand, and the wall opened, and they were gone.=佢塊面好白，但都係捉住佢隻手。幅牆打開咗，佢哋唔見咗。`, `
They looked for her until midnight. Then, as the clock struck twelve, a door opened at the top of the stairs, and there she stood with a small box in her hand.=大家一直搵佢搵到半夜。個鐘敲十二下嗰陣，樓梯頂有道門開咗，佢企喺嗰度，手入面攞住個細盒。
"I have been with the ghost," she said. "He is dead now. He was very sorry for what he had done."=「我頭先同隻鬼喺一齊。」佢話，「佢已經死咗。佢對自己做過嘅事非常之後悔。」
She took them to a little room with no window. A skeleton lay there, chained to the wall, its fingers reaching for a plate that was just too far away.=佢帶佢哋去一間冇窗嘅細房。一副骨瞓喺嗰度，鎖喺幅牆度，啲手指伸向一隻爭少少先攞到嘅碟。
Outside, an old tree that had been dead for years was covered in white flowers.=出面，一棵死咗好多年嘅老樹開滿白花。`, `
Four nights later they buried him, with lamps and white flowers, and a bird began to sing.=四天後嘅夜晚，佢哋攞住燈，帶住白花，安葬咗佢。一隻雀仔開始唱歌。
Years went by, and Virginia married. Her husband once asked what had happened behind the wall.=好多年後，Virginia 結咗婚。老公有一次問佢，喺牆後面發生過乜嘢事。
"Please do not ask me," she said. "I cannot tell you. But I owe him a great deal.=「請唔好問，」佢話，「我唔可以話你知。但我欠佢好多。
He made me see what life is, and what death means, and why love is stronger than both."=佢令我明白乜嘢係生命，死亡係乜嘢意思，仲有點解愛比兩者都強大。」
Not everyone can say that they have been taught so much by a ghost.=唔係每個人都可以講，自己由一隻鬼度學到咁多嘢。`],
    q: [['啲血跡點解會變綠色？', '隻鬼用咗 Virginia 啲顏料，紅色用晒', '太陽曬嘅', '孖仔搽嘅'], ['Otis 先生見到隻鬼之後做咗乜嘢？', '俾佢一樽油', '逃走', '報警'], ['隻鬼最想要乜嘢？', '靜靜咁死', '趕走啲人', '搵返太太']] },

  { id: 'd52', lv: 3, en: 'Three Men on a Rock', zh: '岩石上嘅三個人', c: 'blue', em: 'threecoats', p: [`
Here is the story as it is usually told.=個故事通常係咁講嘅。
One winter night in 1900, the light on a small Scottish island went out. A boat was sent.=1900 年一個冬夜，蘇格蘭一個細島上面嘅燈塔熄咗。有人派咗隻船去睇。
Inside the lighthouse there was a meal on the table, and nobody had finished it. One chair was lying on its side.=燈塔入面，張枱有餐未食完嘅飯。有張櫈冧咗喺地下。
In the log book, one of the keepers had written that strong men were crying. All three of them had disappeared.=燈塔日誌上，有個燈塔員寫住：強壯嘅男人都喺度喊。三個人全部唔見咗。`, `
It is a wonderful story. Much of it is not true.=呢個係個精彩嘅故事。入面有好多唔係真㗎。
The light did go out, and the three men really did disappear. They were James Ducat, Thomas Marshall and Donald McArthur, and they were never found.=盞燈真係熄咗，三個人都真係唔見咗。佢哋係 James Ducat、Thomas Marshall 同 Donald McArthur，從來冇人搵到佢哋。
But the meal and the chair come from a poem written in 1912 by a man who was not there.=但嗰餐飯同嗰張櫈，出自 1912 年嘅一首詩，寫詩嗰個人根本唔喺度。
And the men who cried in the log book seem to have been added later still, by somebody who wanted a better ending.=至於日誌入面喊嗰啲男人，好似係再遲啲，由一個想要更好結局嘅人加上去嘅。`, `
So what do we know? We know what Joseph Moore saw, because he was asked.=咁我哋知道啲乜嘢？我哋知 Joseph Moore 見到乜嘢，因為有人問過佢。
He landed on 26 December. The ship had blown its whistle and sent up a light, and no one had answered.=佢喺 12 月 26 日上岸。隻船響過笛，又放咗信號，都冇人應。
The gate was closed. The door was closed. The beds had not been made, and the clock had stopped.=閘門閂住，大門閂住，張牀冇執，個鐘停咗。
The kitchen was very clean. Somebody had washed up after dinner. The lamp had been cleaned and filled, ready for a night that nobody was there to see.=廚房非常之乾淨，有人食完飯洗咗碗。盞燈已經抹好、加滿油，準備好迎接一個冇人見到嘅夜晚。`, `
Then they went down to the west side of the island, and there the story was written in the rock.=跟住佢哋行去個島嘅西邊，真正嘅故事就寫喺啲石度。
A box had been kept in a hole thirty-three metres above the sea. It was broken, and the things in it had been thrown about.=離海面三十三米高嘅一個石窿入面擺住一個箱。個箱爛咗，入面啲嘢跌到周圍都係。
Iron rails were bent. A stone that weighed more than a ton had been moved.=鐵欄杆彎咗。一嚿重過一噸嘅大石移咗位。
On top of the cliff, at sixty metres, the grass itself had been torn away.=喺六十米高嘅懸崖頂，連草地都俾人撕走咗咁。
No man does that. Only the sea does.=冇人做得到呢啲事，得個大海可以。`, `
There was one more thing. Two of the men had gone out in their heavy coats. The third coat was still hanging in its place.=仲有一件事。其中兩個人着咗厚褸出去，第三件褸仲掛喺原來嘅地方。
The man who wrote the report thought that two of them had gone down to save the box, and that an extra large wave had come up and taken them.=寫報告嘅人覺得，有兩個人下去想保住嗰個箱，跟住一個特別大嘅浪湧上嚟，捲走咗佢哋。
And the third? Perhaps he saw the wave coming, and ran out to warn them. Perhaps he ran out to help.=第三個呢？可能佢見到大浪嚟，跑出去警告佢哋。可能佢係跑出去幫手。
It was raining hard, and he had not stopped to put on his coat.=嗰陣落緊大雨，佢冇停低着褸。`, `
Nobody can be sure. That is the honest ending, and it is not a very satisfying one.=冇人可以肯定。呢個係誠實嘅結局，但唔係好過癮。
So people went on adding things: a chair, a meal, a few tears, and once, a sea monster.=所以啲人不斷加嘢：一張櫈、一餐飯、幾滴眼淚，有一次仲加埋海怪。
It isn't that the true story is smaller. You only have to look at it a little longer.=唔係話真嘅故事細啲，只係你要睇耐啲。
There is a clean kitchen, and a lamp that was ready, and one coat on a wall.=有一個乾淨嘅廚房、一盞準備好嘅燈，仲有牆度嘅一件褸。`],
    q: [['冧咗張櫈同未食完嗰餐飯，由邊度嚟？', '後來嘅一首詩', 'Moore 嘅報告', '日誌'], ['乜嘢證明啲浪真係好大？', '重過一噸嘅石頭移咗位', '廚房好乾淨', '鐘停咗'], ['第三個人點解冇着褸？', '多數係急住跑出去', '天氣好暖', '件褸爛咗']] }
];
