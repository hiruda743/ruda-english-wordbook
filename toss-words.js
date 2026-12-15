/* 토익스피킹(토스) 빈출 단어장
   파트별로 자주 나오는 어휘·표현을 모아 직접 작성. 형식: 단어|품사|뜻|예문|해석 */
window.TOSS_WORDS = (() => {
const cats = [
  { id: 'p1', name: '파트1 낭독 빈출', desc: '안내 방송·광고·뉴스·전화 안내문에 반복되는 단어' },
  { id: 'p2a', name: '파트2 장소·배경', desc: '사진 첫 문장 "This picture was taken ~"에 쓰는 장소' },
  { id: 'p2b', name: '파트2 동작', desc: '사람의 동작을 현재진행형으로 말하기' },
  { id: 'p2c', name: '파트2 사물·위치', desc: '사물·옷차림·위치 표현' },
  { id: 'p3t', name: '파트3 주제 어휘', desc: '쇼핑·여가·여행·직장·교육·기술 주제' },
  { id: 'p3e', name: '파트3 답변 표현', desc: '빈도·선호·이유를 3초 안에 꺼내는 표현' },
  { id: 'p4', name: '파트4 일정·행사', desc: '행사 일정·프로그램·면접·출장 일정표 어휘' },
  { id: 'p5', name: '파트5 의견 어휘', desc: '이유와 장단점을 말할 때 쓰는 어휘' },
  { id: 'lk', name: '만능 연결 표현', desc: '모든 파트에서 답변을 이어 주는 표현' },
];
const raw = {
p1: `announce|동사|알리다, 발표하다|We are pleased to announce our new store.|새 매장을 알려 드리게 되어 기쁩니다.
attention|명사|주목, 주의|Attention, all passengers.|승객 여러분께 알려 드립니다.
passenger|명사|승객|Passengers should keep their bags with them.|승객 여러분은 가방을 지니고 계셔야 합니다.
depart|동사|출발하다|The train will depart in ten minutes.|열차가 10분 뒤 출발합니다.
delay|명사·동사|지연; 늦추다|The flight is delayed due to bad weather.|악천후로 항공편이 지연되었습니다.
platform|명사|승강장|Please go to platform five.|5번 승강장으로 가 주세요.
customer|명사|고객|Thank you for calling customer service.|고객 센터에 전화해 주셔서 감사합니다.
press|동사|(버튼을) 누르다|Please press one for more information.|자세한 안내는 1번을 누르세요.
available|형용사|이용 가능한|Free parking is available for visitors.|방문객은 무료 주차를 이용할 수 있습니다.
offer|동사|제공하다|We offer classes for all ages.|모든 연령을 위한 수업을 제공합니다.
discount|명사|할인|Members get a ten percent discount.|회원은 10% 할인을 받습니다.
sale|명사|할인 판매|Our winter sale starts this Friday.|겨울 세일이 이번 금요일에 시작합니다.
special|형용사|특별한|Don't miss this special offer.|이 특별 할인을 놓치지 마세요.
customer service|명사|고객 서비스|Our customer service team is here to help.|고객 서비스 팀이 도와드립니다.
facility|명사|시설|The facility will be closed for repairs.|시설은 수리를 위해 문을 닫습니다.
renovation|명사|보수 공사|The lobby is under renovation.|로비는 보수 공사 중입니다.
temporarily|부사|일시적으로|The parking lot is temporarily closed.|주차장이 일시적으로 폐쇄됩니다.
weather|명사|날씨|Here is your weekend weather report.|주말 날씨를 알려 드립니다.
forecast|명사|(날씨) 예보|The forecast calls for heavy rain.|많은 비가 예보되어 있습니다.
temperature|명사|기온|Temperatures will drop tonight.|오늘 밤 기온이 떨어지겠습니다.
traffic|명사|교통(량)|Traffic is heavy on the highway.|고속도로가 막히고 있습니다.
local|형용사|지역의|Welcome to the local news.|지역 뉴스를 전해 드립니다.
resident|명사|주민|Residents are invited to the festival.|주민 여러분을 축제에 초대합니다.
community|명사|지역 사회|The community center offers free classes.|주민 센터에서 무료 수업을 엽니다.
register|동사|등록하다|Register online by Friday.|금요일까지 온라인으로 등록하세요.
in addition|부사구|게다가|In addition, lunch will be provided.|게다가 점심이 제공됩니다.
however|부사|하지만|However, the store will close early today.|하지만 오늘은 일찍 문을 닫습니다.
for more information|구|더 자세한 정보는|For more information, visit our website.|자세한 정보는 웹사이트를 방문하세요.
convenient|형용사|편리한|Our new location is more convenient.|새 위치가 더 편리합니다.
thank you for|구|~해 주셔서 감사합니다|Thank you for shopping with us.|저희 매장을 이용해 주셔서 감사합니다.`,
p2a: `office|명사|사무실|This picture was taken in an office.|이 사진은 사무실에서 찍혔어요.
meeting room|명사|회의실|Some people are in a meeting room.|몇몇 사람들이 회의실에 있어요.
restaurant|명사|식당|This picture was taken at a restaurant.|이 사진은 식당에서 찍혔어요.
café|명사|카페|People are sitting in a café.|사람들이 카페에 앉아 있어요.
outdoor market|명사|야외 시장|This picture was taken at an outdoor market.|야외 시장에서 찍은 사진이에요.
grocery store|명사|식료품점|A woman is shopping in a grocery store.|한 여자가 식료품점에서 장을 보고 있어요.
street|명사|거리|Many people are walking down the street.|많은 사람이 거리를 걷고 있어요.
crosswalk|명사|횡단보도|People are crossing at the crosswalk.|사람들이 횡단보도를 건너고 있어요.
bus stop|명사|버스 정류장|Two people are waiting at a bus stop.|두 사람이 버스 정류장에서 기다리고 있어요.
train station|명사|기차역|This picture was taken at a train station.|기차역에서 찍은 사진이에요.
airport|명사|공항|Travelers are waiting at the airport.|여행객들이 공항에서 기다리고 있어요.
park|명사|공원|A man is jogging in the park.|한 남자가 공원에서 조깅하고 있어요.
library|명사|도서관|Students are studying in a library.|학생들이 도서관에서 공부하고 있어요.
classroom|명사|교실|A teacher is standing in a classroom.|선생님이 교실에 서 있어요.
kitchen|명사|주방|A chef is cooking in the kitchen.|요리사가 주방에서 요리하고 있어요.
construction site|명사|공사 현장|Workers are wearing helmets at a construction site.|공사 현장에서 일꾼들이 안전모를 쓰고 있어요.
parking lot|명사|주차장|Some cars are parked in a parking lot.|주차장에 차들이 주차되어 있어요.
lobby|명사|로비|People are waiting in the hotel lobby.|사람들이 호텔 로비에서 기다리고 있어요.
indoors|부사|실내에서|This picture was taken indoors.|이 사진은 실내에서 찍혔어요.
outdoors|부사|야외에서|This picture was taken outdoors.|이 사진은 야외에서 찍혔어요.
on a sunny day|구|화창한 날에|It was taken on a sunny day.|화창한 날에 찍혔어요.
crowded|형용사|붐비는|The street is very crowded.|거리가 아주 붐벼요.
busy|형용사|바쁜, 붐비는|It looks like a busy day.|바쁜 날 같아요.
peaceful|형용사|평화로운|The park looks peaceful.|공원이 평화로워 보여요.
relaxing|형용사|여유로운|It looks like a relaxing afternoon.|여유로운 오후 같아요.
in the foreground|구|앞쪽에|In the foreground, there is a bicycle.|앞쪽에 자전거가 있어요.
in the background|구|뒤쪽에|In the background, I can see some buildings.|뒤쪽에 건물들이 보여요.
in the middle|구|가운데에|In the middle, a man is talking on the phone.|가운데에 한 남자가 통화하고 있어요.
on the left side|구|왼쪽에|On the left side, there is a counter.|왼쪽에 계산대가 있어요.
on the right side|구|오른쪽에|On the right side, a woman is holding a bag.|오른쪽에는 한 여자가 가방을 들고 있어요.`,
p2b: `sitting|동사(-ing)|앉아 있는|Two people are sitting at a table.|두 사람이 탁자에 앉아 있어요.
standing|동사(-ing)|서 있는|A man is standing next to the door.|한 남자가 문 옆에 서 있어요.
walking|동사(-ing)|걷고 있는|A couple is walking along the beach.|한 커플이 해변을 따라 걷고 있어요.
holding|동사(-ing)|들고 있는|She is holding a cup of coffee.|그녀는 커피 한 잔을 들고 있어요.
carrying|동사(-ing)|나르는, 들고 가는|He is carrying a box.|그는 상자를 나르고 있어요.
wearing|동사(-ing)|입고 있는|The man is wearing a blue jacket.|남자는 파란 재킷을 입고 있어요.
looking at|동사구|~을 보고 있는|They are looking at a computer screen.|그들은 컴퓨터 화면을 보고 있어요.
talking to|동사구|~와 이야기하는|A woman is talking to a customer.|한 여자가 손님과 이야기하고 있어요.
having a meeting|동사구|회의를 하는|Some people are having a meeting.|몇몇 사람이 회의를 하고 있어요.
taking notes|동사구|메모하는|A woman is taking notes.|한 여자가 메모하고 있어요.
typing|동사(-ing)|타자를 치는|He is typing on a laptop.|그는 노트북으로 타자를 치고 있어요.
pointing at|동사구|~을 가리키는|She is pointing at a chart.|그녀는 차트를 가리키고 있어요.
shaking hands|동사구|악수하는|Two men are shaking hands.|두 남자가 악수하고 있어요.
waiting for|동사구|~을 기다리는|People are waiting for the bus.|사람들이 버스를 기다리고 있어요.
crossing the street|동사구|길을 건너는|A woman is crossing the street.|한 여자가 길을 건너고 있어요.
riding a bike|동사구|자전거를 타는|A boy is riding a bike.|한 소년이 자전거를 타고 있어요.
pushing a cart|동사구|카트를 미는|A man is pushing a shopping cart.|한 남자가 쇼핑 카트를 밀고 있어요.
choosing|동사(-ing)|고르는|She is choosing some fruit.|그녀는 과일을 고르고 있어요.
paying for|동사구|~값을 내는|A customer is paying for his items.|손님이 물건값을 내고 있어요.
serving|동사(-ing)|(음식을) 내주는|A waiter is serving food.|웨이터가 음식을 내오고 있어요.
cooking|동사(-ing)|요리하는|A chef is cooking in the kitchen.|요리사가 주방에서 요리하고 있어요.
reading|동사(-ing)|읽는|A man is reading a newspaper.|한 남자가 신문을 읽고 있어요.
using a smartphone|동사구|스마트폰을 쓰는|A woman is using her smartphone.|한 여자가 스마트폰을 쓰고 있어요.
talking on the phone|동사구|통화하는|He is talking on the phone.|그는 통화하고 있어요.
smiling|동사(-ing)|웃고 있는|Everyone is smiling.|모두 웃고 있어요.
working on|동사구|~을 작업하는|They are working on a project.|그들은 프로젝트를 하고 있어요.
looking through|동사구|~을 훑어보는|She is looking through some documents.|그녀는 서류를 훑어보고 있어요.
giving a presentation|동사구|발표하는|A man is giving a presentation.|한 남자가 발표를 하고 있어요.
cleaning|동사(-ing)|청소하는|A worker is cleaning the floor.|직원이 바닥을 청소하고 있어요.
repairing|동사(-ing)|수리하는|A man is repairing a car.|한 남자가 차를 수리하고 있어요.`,
p2c: `next to|전치사구|~ 옆에|There is a lamp next to the sofa.|소파 옆에 램프가 있어요.
in front of|전치사구|~ 앞에|A car is parked in front of the building.|건물 앞에 차가 주차되어 있어요.
behind|전치사|~ 뒤에|There is a whiteboard behind them.|그들 뒤에 화이트보드가 있어요.
across from|전치사구|~ 맞은편에|She is sitting across from him.|그녀는 그의 맞은편에 앉아 있어요.
on the table|구|탁자 위에|There are some cups on the table.|탁자 위에 컵 몇 개가 있어요.
a row of|구|한 줄로 늘어선|There is a row of chairs.|의자가 한 줄로 놓여 있어요.
a pile of|구|한 무더기의|There is a pile of books on the desk.|책상 위에 책이 쌓여 있어요.
shelf|명사|선반|The shelves are full of products.|선반에 상품이 가득해요.
counter|명사|계산대, 카운터|A woman is standing behind the counter.|한 여자가 카운터 뒤에 서 있어요.
laptop|명사|노트북|There is a laptop on the desk.|책상 위에 노트북이 있어요.
document|명사|서류|He is holding some documents.|그는 서류를 들고 있어요.
backpack|명사|배낭|The student is carrying a backpack.|학생이 배낭을 메고 있어요.
umbrella|명사|우산|She is holding an umbrella.|그녀는 우산을 들고 있어요.
plant|명사|화분, 식물|There are some plants by the window.|창가에 화분이 있어요.
sign|명사|표지판|There is a sign above the door.|문 위에 표지판이 있어요.
glasses|명사|안경|The man with glasses is reading.|안경 쓴 남자가 책을 읽고 있어요.
apron|명사|앞치마|The staff are wearing aprons.|직원들이 앞치마를 하고 있어요.
helmet|명사|안전모, 헬멧|The workers are wearing helmets.|일꾼들이 안전모를 쓰고 있어요.
uniform|명사|유니폼|She is wearing a uniform.|그녀는 유니폼을 입고 있어요.
short hair|명사구|짧은 머리|The woman with short hair is smiling.|짧은 머리 여자가 웃고 있어요.
long-sleeved shirt|명사구|긴소매 셔츠|He is wearing a long-sleeved shirt.|그는 긴소매 셔츠를 입고 있어요.
some people|구|몇몇 사람들|Some people are waiting in line.|몇몇 사람들이 줄을 서 있어요.
a group of|구|한 무리의|A group of students is talking.|한 무리의 학생들이 이야기하고 있어요.
in line|구|줄을 서서|Customers are standing in line.|손님들이 줄을 서 있어요.
be parked|동사구|주차되어 있다|Some cars are parked on the street.|길에 차 몇 대가 주차되어 있어요.
be displayed|동사구|진열되어 있다|Fruit is displayed on the stand.|가판대에 과일이 진열되어 있어요.
there is / there are|구|~이 있다|There are many people in the picture.|사진에 사람이 많이 있어요.
I can see|구|~이 보여요|I can see some trees in the background.|뒤쪽에 나무들이 보여요.
it looks like|구|~처럼 보여요|It looks like they are having fun.|그들이 즐거워 보여요.
seems to be|동사구|~인 것 같다|He seems to be a customer.|그는 손님인 것 같아요.`,
p3t: `shopping|명사|쇼핑|I usually go shopping on weekends.|저는 보통 주말에 쇼핑해요.
online shopping|명사|온라인 쇼핑|Online shopping saves a lot of time.|온라인 쇼핑은 시간을 많이 아껴 줘요.
delivery|명사|배송|Free delivery is very important to me.|무료 배송이 저에겐 아주 중요해요.
price|명사|가격|The price is the most important thing.|가격이 가장 중요해요.
quality|명사|품질|I care about quality more than price.|저는 가격보다 품질을 중요하게 생각해요.
review|명사|후기|I always read reviews before I buy something.|저는 뭘 사기 전에 항상 후기를 읽어요.
leisure|명사|여가|In my leisure time, I watch movies.|여가 시간에 영화를 봐요.
hobby|명사|취미|My hobby is hiking.|제 취미는 등산이에요.
exercise|동사·명사|운동하다; 운동|I exercise three times a week.|저는 일주일에 세 번 운동해요.
gym|명사|헬스장|There is a gym near my home.|집 근처에 헬스장이 있어요.
concert|명사|공연, 콘서트|I went to a concert last month.|지난달에 콘서트에 갔어요.
festival|명사|축제|There is a music festival every summer.|매년 여름 음악 축제가 열려요.
trip|명사|여행|I took a trip to Jeju last year.|작년에 제주도로 여행을 갔어요.
travel|동사|여행하다|I like to travel with my family.|저는 가족과 여행하는 걸 좋아해요.
accommodation|명사|숙소|I usually book accommodation online.|저는 보통 숙소를 온라인으로 예약해요.
public transportation|명사|대중교통|I use public transportation every day.|저는 매일 대중교통을 이용해요.
commute|동사·명사|통근하다; 통근|I commute by subway.|저는 지하철로 출퇴근해요.
coworker|명사|동료|I often have lunch with my coworkers.|저는 동료들과 자주 점심을 먹어요.
work from home|동사구|재택근무하다|I work from home twice a week.|저는 일주일에 두 번 재택근무해요.
training|명사|교육, 연수|The company offers online training.|회사에서 온라인 교육을 제공해요.
online class|명사|온라인 수업|I took an online English class.|온라인 영어 수업을 들었어요.
smartphone|명사|스마트폰|I use my smartphone for almost everything.|저는 거의 모든 걸 스마트폰으로 해요.
app|명사|앱|I use a banking app.|저는 은행 앱을 써요.
social media|명사|소셜 미디어|I check social media every morning.|저는 매일 아침 SNS를 확인해요.
neighborhood|명사|동네|There are many cafés in my neighborhood.|우리 동네에는 카페가 많아요.
museum|명사|박물관|I visited a museum last weekend.|지난 주말에 박물관에 갔어요.
eat out|동사구|외식하다|I eat out about twice a week.|저는 일주일에 두 번쯤 외식해요.
newspaper|명사|신문|I read the news on my phone, not in a newspaper.|저는 신문 말고 휴대폰으로 뉴스를 읽어요.
podcast|명사|팟캐스트|I listen to podcasts on my way to work.|출근길에 팟캐스트를 들어요.
volunteer|동사·명사|봉사하다; 자원봉사자|I volunteered at a local event.|지역 행사에서 봉사했어요.`,
p3e: `once a week|부사구|일주일에 한 번|I go to the gym once a week.|저는 일주일에 한 번 헬스장에 가요.
twice a month|부사구|한 달에 두 번|I watch movies about twice a month.|한 달에 두 번쯤 영화를 봐요.
almost every day|부사구|거의 매일|I use public transportation almost every day.|저는 거의 매일 대중교통을 타요.
not very often|부사구|그다지 자주는 아닌|To be honest, I don't go there very often.|솔직히 거기엔 자주 안 가요.
the last time I|구|내가 마지막으로 ~한 때|The last time I went shopping was last weekend.|마지막으로 쇼핑한 건 지난 주말이에요.
a few days ago|부사구|며칠 전에|I bought a new phone a few days ago.|며칠 전에 새 휴대폰을 샀어요.
I usually|구|저는 보통|I usually take the subway.|저는 보통 지하철을 타요.
I prefer A to B|구|B보다 A를 좋아하다|I prefer eating at home to eating out.|외식보다 집밥을 더 좋아해요.
the main reason is that|구|주된 이유는 ~이다|The main reason is that it is cheaper.|주된 이유는 더 싸기 때문이에요.
because it is cheaper|구|더 싸기 때문에|I shop online because it is cheaper.|더 싸서 온라인으로 쇼핑해요.
it saves time|구|시간이 절약된다|Online banking is great because it saves time.|온라인 뱅킹은 시간이 절약돼서 좋아요.
it is close to my home|구|집에서 가깝다|I go there because it is close to my home.|집에서 가까워서 거기에 가요.
I can relieve stress|구|스트레스를 풀 수 있다|When I exercise, I can relieve stress.|운동하면 스트레스를 풀 수 있어요.
it is easy to use|구|쓰기 쉽다|I like this app because it is easy to use.|쓰기 쉬워서 이 앱이 좋아요.
I can get information|구|정보를 얻을 수 있다|I can get information quickly online.|온라인으로 정보를 빨리 얻을 수 있어요.
it depends on|구|~에 달려 있다|It depends on the weather.|날씨에 따라 달라요.
I would definitely|구|저는 꼭 ~할 거예요|I would definitely join the class.|저는 꼭 그 수업에 등록할 거예요.
I'm not sure, but|구|잘은 모르겠지만|I'm not sure, but I think it's about ten dollars.|잘은 모르겠지만 10달러쯤일 거예요.
in my case|구|제 경우에는|In my case, I usually shop on weekends.|제 경우엔 보통 주말에 쇼핑해요.
these days|부사구|요즘|These days, I'm interested in cooking.|요즘 요리에 관심이 있어요.
when I have free time|구|시간이 날 때|When I have free time, I watch YouTube.|시간 날 때 유튜브를 봐요.
with my friends|구|친구들과|I usually go there with my friends.|보통 친구들과 거기 가요.
by myself|구|혼자서|I like to travel by myself.|저는 혼자 여행하는 걸 좋아해요.
it takes about|구|약 ~ 걸린다|It takes about thirty minutes by bus.|버스로 약 30분 걸려요.
a lot of choices|구|많은 선택지|Big stores have a lot of choices.|큰 매장은 선택지가 많아요.
good customer service|구|좋은 고객 서비스|Good customer service is the most important.|좋은 고객 서비스가 가장 중요해요.
reasonable price|명사구|합리적인 가격|They sell things at a reasonable price.|합리적인 가격에 팔아요.
it is worth it|구|그럴 가치가 있다|It is a little expensive, but it is worth it.|좀 비싸지만 그럴 가치가 있어요.
if I had the chance|구|기회가 있다면|If I had the chance, I would go to Europe.|기회가 있다면 유럽에 갈 거예요.
that's why|구|그래서|It's close to my office. That's why I go there.|회사에서 가까워요. 그래서 거기 가요.`,
p4: `schedule|명사|일정|Let me check the schedule for you.|일정을 확인해 드릴게요.
agenda|명사|안건, 일정표|The first item on the agenda is the budget.|첫 번째 안건은 예산이에요.
conference|명사|회의, 학회|The conference will be held in Seoul.|학회는 서울에서 열려요.
workshop|명사|워크숍|The workshop starts at 9 a.m.|워크숍은 오전 9시에 시작해요.
be held|동사구|열리다|The event will be held at the City Hall.|행사는 시청에서 열려요.
registration|명사|등록|Registration begins at 8:30.|등록은 8시 30분에 시작해요.
session|명사|세션, 시간|There are two sessions in the afternoon.|오후에 세션이 두 개 있어요.
lecture|명사|강연|There will be a lecture on marketing.|마케팅 강연이 있을 거예요.
presentation|명사|발표|Ms. Lee will give a presentation at 2 p.m.|이 씨가 오후 2시에 발표해요.
speaker|명사|연사|The keynote speaker is Dr. Kim.|기조 연설자는 김 박사예요.
keynote speech|명사|기조연설|The keynote speech starts at 10.|기조연설은 10시에 시작해요.
panel discussion|명사|패널 토론|A panel discussion will follow lunch.|점심 후에 패널 토론이 이어져요.
break|명사|휴식 시간|There is a short break at 11.|11시에 짧은 휴식이 있어요.
be cancelled|동사구|취소되다|I'm sorry, but that session has been cancelled.|죄송하지만 그 세션은 취소됐어요.
be rescheduled|동사구|일정이 변경되다|The meeting has been rescheduled to Friday.|회의가 금요일로 변경됐어요.
be moved to|동사구|~로 옮겨지다|The interview was moved to 3 p.m.|면접이 오후 3시로 옮겨졌어요.
be included|동사구|포함되다|Lunch is included in the fee.|점심이 요금에 포함돼 있어요.
fee|명사|요금, 참가비|The registration fee is fifty dollars.|등록비는 50달러예요.
location|명사|장소|The location is Room 201.|장소는 201호예요.
applicant|명사|지원자|There are three applicants for the position.|그 자리에 지원자가 세 명 있어요.
position|명사|직책, 자리|She is applying for the manager position.|그녀는 관리자 자리에 지원했어요.
interview|명사·동사|면접; 면접하다|The first interview is at 9 a.m.|첫 면접은 오전 9시예요.
experience|명사|경력|He has five years of experience in sales.|그는 영업 경력이 5년이에요.
degree|명사|학위|She has a degree in design.|그녀는 디자인 학위가 있어요.
itinerary|명사|여행 일정표|Let me check your itinerary.|일정표를 확인해 드릴게요.
flight|명사|항공편|Your flight leaves at 8 a.m.|비행기는 오전 8시에 출발해요.
arrive|동사|도착하다|You will arrive at 10 a.m. local time.|현지 시각 오전 10시에 도착해요.
reservation|명사|예약|Your hotel reservation is confirmed.|호텔 예약이 확정됐어요.
there are two|구|두 개가 있어요|There are two sessions led by Mr. Park.|박 씨가 진행하는 세션이 두 개 있어요.
first, ... second|구|첫째 ... 둘째|First, at 9, there is a lecture. Second, at 11, there is a workshop.|첫째, 9시에 강연, 둘째, 11시에 워크숍이 있어요.`,
p5: `advantage|명사|장점|The biggest advantage is that it saves time.|가장 큰 장점은 시간이 절약된다는 거예요.
disadvantage|명사|단점|One disadvantage is the high cost.|단점 하나는 비용이 높다는 거예요.
benefit|명사|이점|There are many benefits of working in a team.|팀으로 일하면 이점이 많아요.
productive|형용사|생산적인|I am more productive at home.|저는 집에서 더 생산적이에요.
efficient|형용사|효율적인|Online meetings are more efficient.|온라인 회의가 더 효율적이에요.
communicate|동사|소통하다|It is easier to communicate face to face.|직접 만나서 소통하는 게 더 쉬워요.
communication skills|명사|소통 능력|Communication skills are very important for leaders.|리더에게 소통 능력은 아주 중요해요.
cooperate|동사|협력하다|Team members need to cooperate.|팀원들은 협력해야 해요.
share ideas|동사구|아이디어를 나누다|In a team, we can share ideas.|팀에서는 아이디어를 나눌 수 있어요.
responsibility|명사|책임감|A leader should have a sense of responsibility.|리더는 책임감이 있어야 해요.
opportunity|명사|기회|It is a good opportunity to learn.|배울 좋은 기회예요.
skill|명사|기술, 능력|Young workers can learn new skills.|젊은 직원들은 새 기술을 배울 수 있어요.
develop|동사|발전시키다|Students can develop social skills.|학생들은 사회성을 기를 수 있어요.
improve|동사|향상시키다|Reading can improve your vocabulary.|독서는 어휘력을 높여 줘요.
save money|동사구|돈을 아끼다|We can save money on transportation.|교통비를 아낄 수 있어요.
save time|동사구|시간을 아끼다|We can save time by working from home.|재택근무로 시간을 아낄 수 있어요.
reduce stress|동사구|스트레스를 줄이다|Exercise helps reduce stress.|운동은 스트레스를 줄여 줘요.
work-life balance|명사|일과 삶의 균형|Work-life balance is important to me.|저에겐 일과 삶의 균형이 중요해요.
motivate|동사|동기를 부여하다|A good manager motivates employees.|좋은 관리자는 직원에게 동기를 줘요.
feedback|명사|피드백|New employees need a lot of feedback.|신입 사원은 피드백이 많이 필요해요.
technology|명사|기술|Technology makes our lives easier.|기술은 삶을 더 편하게 해 줘요.
environment|명사|환경, 분위기|A quiet environment helps me focus.|조용한 환경은 집중에 도움이 돼요.
focus on|동사구|~에 집중하다|I can focus on my work better at home.|집에서 일에 더 잘 집중할 수 있어요.
make a decision|동사구|결정을 내리다|A leader must make decisions quickly.|리더는 빨리 결정해야 해요.
solve problems|동사구|문제를 해결하다|Working together helps us solve problems.|함께 일하면 문제를 해결하기 쉬워요.
face to face|부사구|직접 만나서|I prefer to meet people face to face.|사람을 직접 만나는 게 더 좋아요.
in the long run|부사구|장기적으로|In the long run, it is a better choice.|장기적으로 더 나은 선택이에요.
for these reasons|부사구|이런 이유로|For these reasons, I agree with the statement.|이런 이유로 저는 그 말에 동의해요.
I strongly believe that|구|저는 ~라고 굳게 믿어요|I strongly believe that teamwork is important.|팀워크가 중요하다고 굳게 믿어요.
it is important to|구|~하는 것이 중요하다|It is important to have good communication skills.|소통 능력을 갖추는 것이 중요해요.`,
lk: `first of all|부사구|우선|First of all, it saves time.|우선 시간이 절약돼요.
second|부사|둘째로|Second, it is cheaper.|둘째로 더 싸요.
also|부사|또한|Also, it is good for my health.|또한 건강에도 좋아요.
on top of that|부사구|게다가|On top of that, it is very convenient.|게다가 아주 편리해요.
for example|부사구|예를 들어|For example, last year I worked from home.|예를 들어 작년에 저는 재택근무를 했어요.
for instance|부사구|예를 들면|For instance, I can study on the bus.|예를 들면 버스에서 공부할 수 있어요.
as a result|부사구|그 결과|As a result, I finished the project early.|그 결과 프로젝트를 일찍 끝냈어요.
because of that|부사구|그 때문에|Because of that, our team saved a lot of time.|그 덕분에 우리 팀은 시간을 많이 아꼈어요.
on the other hand|부사구|반면에|On the other hand, it can be expensive.|반면에 비쌀 수 있어요.
to be honest|부사구|솔직히|To be honest, I don't exercise often.|솔직히 저는 운동을 자주 안 해요.
personally|부사|개인적으로|Personally, I prefer online shopping.|개인적으로 온라인 쇼핑이 더 좋아요.
in my opinion|부사구|제 생각에는|In my opinion, honesty is the most important.|제 생각엔 정직이 가장 중요해요.
I think that|구|저는 ~라고 생각해요|I think that working in a team is better.|팀으로 일하는 게 더 낫다고 생각해요.
I agree that|구|저는 ~에 동의해요|I agree that students should learn to cook.|학생들이 요리를 배워야 한다는 데 동의해요.
I disagree that|구|저는 ~에 반대해요|I disagree that phones should be banned.|휴대폰을 금지해야 한다는 데 반대해요.
there are two reasons|구|이유가 두 가지 있어요|There are two reasons why I think so.|그렇게 생각하는 이유가 두 가지 있어요.
that's why I think|구|그래서 ~라고 생각해요|That's why I think it is a good idea.|그래서 좋은 생각이라고 봐요.
in conclusion|부사구|결론적으로|In conclusion, I prefer working from home.|결론적으로 저는 재택근무가 더 좋아요.
let me check|구|확인해 볼게요|Let me check the schedule.|일정을 확인해 볼게요.
I'm sorry, but|구|죄송하지만|I'm sorry, but that's not correct.|죄송하지만 그건 맞지 않아요.
actually|부사|사실은|Actually, the meeting is on Tuesday.|사실 회의는 화요일이에요.
I hope this helps|구|도움이 되길 바라요|I hope this helps.|도움이 되었으면 해요.
when I was|구|내가 ~였을 때|When I was a student, I studied in a library.|학생 때 저는 도서관에서 공부했어요.
it is because|구|그건 ~ 때문이에요|It is because I can save money.|그건 돈을 아낄 수 있어서예요.
so|접속사|그래서|It was raining, so I stayed home.|비가 와서 집에 있었어요.
but|접속사|하지만|It is small, but it is cozy.|작지만 아늑해요.
especially|부사|특히|I like fruit, especially apples.|과일, 특히 사과를 좋아해요.
moreover|부사|게다가, 더욱이|Moreover, it is good for the environment.|게다가 환경에도 좋아요.
in short|부사구|요컨대|In short, it is a great choice.|요컨대 아주 좋은 선택이에요.
all in all|부사구|대체로, 결국|All in all, it was a great experience.|결국 정말 좋은 경험이었어요.`,
};
const words = [];
cats.forEach(c => raw[c.id].trim().split('\n').forEach(line => { const p = line.split('|'); if (p.length >= 5) words.push([p[0].trim(), p[1], p[2], p[3], p[4], c.id]) }));
return { cats, words };
})();
