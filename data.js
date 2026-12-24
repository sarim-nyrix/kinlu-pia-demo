// Sample evidence for the simulator. Every record, flight problem and case here is invented.
const SRC={fb:'Facebook',ig:'Instagram',rd:'Reddit',x:'X',yt:'YouTube',gp:'Google Play',tp:'Trustpilot',ta:'Tripadvisor',wf:'Web form',em:'Email',cl:'Call transcript'};
const STAFF=['wf','em','cl'];
const TOP={
 del:{n:'Delays and cancellations',k:'#8A3548',chk:'Compare these accounts with the disruption log and the time each passenger was notified.',own:'Flight operations'},
 com:{n:'Communication in disruption',k:'#C4622D',chk:'Check when the first update went out, in which language, and who did not receive it.',own:'Corporate communications'},
 sup:{n:'Customer support',k:'#B0801F',chk:'Compare reported waits with contact-centre queue times for the same hours.',own:'Contact centre'},
 ref:{n:'Refunds',k:'#5B4B8A',chk:'Match each journey to its booking record and refund ledger entry before changing any policy.',own:'Refunds desk'},
 boo:{n:'Booking and payments',k:'#2F6690',chk:'Check payment logs for charges with no ticket issued.',own:'Digital and sales'},
 bag:{n:'Baggage',k:'#7A5C3E',chk:'Check arrival baggage scans for this flight against the reports.',own:'Ground handling'},
 rou:{n:'Routes and schedule',k:'#1B6B52',chk:'Agree one approved answer for routes that are not on sale, and post it where people are asking.',own:'Network planning'},
 cab:{n:'Cabin and onboard',k:'#3F8F7C',chk:'Separate crew praise from seat and screen faults, then check the faults by aircraft.',own:'Inflight services'}};
const CITY={ISB:['Islamabad',33.6,73.05,'u'],LHE:['Lahore',31.5,74.4,'r'],KHI:['Karachi',24.9,67.16,'d'],IST:['Istanbul',41.28,28.75,'l'],LHR:['London',51.47,-.45,'d'],FCO:['Rome',41.8,12.25,'l'],JED:['Jeddah',21.68,39.16,'l'],DXB:['Dubai',25.25,55.36,'u'],RUH:['Riyadh',24.96,46.7,'d'],NBO:['Nairobi',-1.32,36.93,'d'],VIE:['Vienna',48.11,16.57,'u'],MCT:['Muscat',23.59,58.28,'d']};
const RTE={ib:['ISB','IST'],il:['ISB','LHR'],im:['ISB','FCO'],ki:['KHI','ISB'],lj:['LHE','JED'],kd:['KHI','DXB'],kr:['KHI','RUH'],lt:['LHE','NBO'],kl:['KHI','LHE'],fra:['ISB','VIE'],bah:['LHE','MCT']};
const ASK=['fra','bah'];
const FLT={d214:{n:'Istanbul long delay',r:'ib'},d308:{n:'Islamabad missing bags',r:'ki'},d551:{n:'Jeddah on-time flight',r:'lj'}};
const DISC={p1:'Istanbul announcement, Facebook',p2:'Istanbul announcement, Instagram',p3:'Europe flights thread, Reddit'};
// hour, source, kind (f first-hand, q question, d discussion, n news), sentiment (- ~ 0 +), topics, route, flight, discussion, paraphrase
const REC=[
[.6,'fb','q','0','rou','bah','','p1','A commenter asked when flights to Muscat would start.'],
[1.2,'ig','q','0','rou','fra','','p2','A viewer asked about Vienna service under the Istanbul announcement.'],
[1.9,'fb','d','+','rou','ib','','p1','A commenter welcomed a nonstop option to Istanbul for visiting parents.'],
[2.7,'gp','f','-','boo','','','','A user reported that the app closed at the payment step, twice.'],
[3.3,'ig','d','+','rou','ib','','p2','A viewer said a nonstop flight saves elderly relatives a tiring connection.'],
[4.1,'ta','f','+','cab','im','','','A passenger praised the cabin crew for helping with an infant on a night flight.'],
[4.8,'rd','d','0','rou','il','','p3','A commenter compared London and Istanbul fares for the same week.'],
[5.6,'tp','f','-','ref sup','lj','','','A passenger said a refund request had gone unanswered for several weeks.'],
[6.4,'fb','q','0','rou','fra','','p1','A commenter asked whether Vienna would be next.'],
[7.1,'gp','f','~','boo','','','','A user liked the new booking screen but could not add a meal choice.'],
[7.8,'cl','f','-','bag','ki','d308','','A caller reported that one of two bags did not arrive in Islamabad.'],
[8.6,'yt','d','+','cab','il','','','A video comment praised the food and the space on the London flight.'],
[9.3,'x','q','0','rou','bah','','','A user asked which month Muscat flights would start.'],
[10.2,'em','f','-','boo ref','kd','','','A passenger wrote that the card was charged but no ticket was issued.'],
[11,'ta','f','~','cab del','im','','','A reviewer liked the crew but noted a late departure and a faulty screen.'],
[11.9,'fb','q','0','rou boo','ib','','p1','A commenter asked if student fares apply on the Istanbul route.'],
[12.8,'ig','f','+','cab','lj','','','A traveller thanked the crew for assisting an elderly pilgrim.'],
[13.7,'rd','f','-','cab','lt','','','A passenger reported that the seat screen did not work on a long flight.'],
[14.5,'gp','f','-','boo sup','','','','A user reported no reply after a failed card payment in the app.'],
[15.3,'wf','q','0','bag','ib','','','A customer asked for the baggage allowance on the Istanbul flight.'],
[16.2,'fb','d','+','rou','ib','','p1','A commenter in Istanbul said the family had waited years for this route.'],
[17.1,'tp','f','-','ref com','kd','','','A passenger said the refund was lower than expected and nobody explained why.'],
[18,'ig','q','0','rou','bah','','p2','A viewer asked if Muscat was part of the new schedule.'],
[18.8,'fb','f','-','bag sup','ki','d308','','A passenger said a bag was missing on arrival and the counter had no form ready.'],
[19.7,'x','f','-','del','kl','','','A passenger reported a two-hour late departure from Karachi.'],
[20.6,'rd','q','0','rou','fra','','p3','A commenter asked if Vienna had been ruled out or only postponed.'],
[21.4,'gp','f','+','boo','','','','A user said booking a domestic ticket took less than two minutes.'],
[22.3,'ta','f','-','cab','il','','','A reviewer reported a broken recline on an overnight flight.'],
[23.2,'cl','f','-','boo','kd','','','A caller said the website showed one fare and charged another.'],
[24.1,'fb','q','0','rou','bah','','p1','A commenter asked again about Muscat after getting no answer.'],
[24.9,'ig','d','+','cab','ib','','p2','A viewer said the aircraft cabin looked better than expected.'],
[25.7,'tp','f','-','ref','lj','','','A passenger said a travel agent and the airline each pointed to the other for a refund.'],
[26.6,'wf','f','-','bag','ki','d308','','A customer reported a damaged and delayed bag after landing in Islamabad.'],
[27.4,'rd','d','~','rou del','ib','','p3','A commenter liked the route but wanted to see how punctual it would be.'],
[28.2,'x','n','0','rou','ib','','','A news account summarised the new Istanbul schedule.'],
[29,'fb','f','+','cab','ki','','','A passenger thanked the ground team for wheelchair help in Karachi.'],
[29.8,'gp','f','-','boo','','','','A user could not open a boarding pass in the app without a connection.'],
[30.7,'x','f','-','del','ib','d214','','A passenger at the gate reported that the Istanbul flight had not started boarding.'],
[31.1,'fb','f','-','del com','ib','d214','p1','A passenger said the screen still showed on time an hour after departure.'],
[31.5,'ig','q','0','del','ib','d214','p2','A relative waiting in Istanbul asked if the flight had left.'],
[31.9,'cl','f','-','del com','ib','d214','','A caller asked for the new departure time and was told to wait for an update.'],
[32.3,'rd','f','-','com','ib','d214','p3','A passenger said gate staff and the app gave different times.'],
[32.6,'x','f','-','com sup','ib','d214','','A passenger reported waiting on the helpline with no answer.'],
[33,'fb','q','0','com','ib','d214','p1','A commenter asked where official updates on the Istanbul delay were posted.'],
[33.3,'wf','f','-','del sup','ib','d214','','A customer with an onward train asked for written proof of the delay.'],
[33.7,'cl','f','-','sup com','ib','d214','','A caller said the announcement was only in English and an older parent missed it.'],
[34.1,'ig','f','-','del cab','ib','d214','','A passenger said families were waiting without water or seating.'],
[34.6,'em','f','-','del boo','ib','d214','','A passenger asked to be moved to a later flight and could not do it online.'],
[35,'rd','f','-','del sup ref','ib','d214','p3','A passenger asked if a long delay entitled them to a refund and got no reply.'],
[35.5,'fb','f','~','del cab','ib','d214','p1','A passenger said the crew were kind but had no information to share.'],
[36,'x','n','0','del','ib','d214','','A news account reported the delay and quoted passengers at the airport.'],
[36.5,'cl','f','-','sup','ib','d214','','A caller said they had been transferred three times.'],
[37.1,'gp','f','-','com boo','ib','d214','','A user said the app sent a boarding alert for a flight that had not arrived.'],
[37.7,'tp','f','-','com sup','ib','d214','','A passenger said messages to the airline page were read but not answered.'],
[38.4,'fb','f','-','ref com','ib','d214','p1','A passenger who cancelled was unsure whether a refund had been requested.'],
[39.1,'em','f','-','ref boo','ib','d214','','A passenger asked why the refund form rejected the ticket number.'],
[39.9,'ig','d','-','com','ib','d214','p2','A commenter said a short message early would have prevented the anger.'],
[40.6,'rd','f','+','cab','ib','d214','p3','A passenger said the crew apologised to each row after boarding.'],
[41.2,'fb','q','0','rou','fra','','p1','A commenter asked about Vienna again.'],
[41.9,'ta','f','~','del cab','ib','d214','','A reviewer rated the flight well once it left, but not the wait.'],
[42.5,'cl','f','-','ref sup','ib','d214','','A caller had been told both seven and thirty days for the same refund.'],
[43.1,'x','q','0','rou','bah','','','A user asked whether Muscat passengers should look at other airlines.'],
[43.8,'tp','f','-','ref','ib','d214','','A passenger said a fee was deducted although the airline changed the flight.'],
[44.3,'gp','f','+','boo','','','','A user said the refund status page was easy to find.'],
[44.9,'wf','f','-','bag del','ib','d214','','A customer reported that a bag missed the delayed flight.'],
[45.5,'fb','d','+','rou','ib','','p1','A commenter said the route was still worth it despite the delay.'],
[46.1,'em','f','-','bag sup','ki','d308','','A passenger followed up on a missing bag and had no case number.'],
[46.6,'ig','f','+','cab','lj','d551','','A traveller praised a smooth, on-time flight to Jeddah.'],
[47.1,'rd','d','0','com','ib','d214','p3','A commenter asked if the airline would explain what happened.'],
[47.6,'cl','f','-','ref com','ib','d214','','A caller asked for the refund decision in writing, in Urdu.']
].map((a,i)=>({id:'R-'+(101+i),t:a[0],s:a[1],k:a[2],v:a[3],top:a[4].split(' '),r:a[5],f:a[6],p:a[7],x:a[8],i}));
const ACC=[
{id:'A',who:'Refund never started',src:'R-155',say:['Cancelled by passenger','Told: refund is automatic','No request made','Waiting','No refund'],bk:['Cancelled by passenger','No notice logged','No request logged','Not passed on','No entry'],gap:3,res:'hand',why:'The booking desk never passed the cancellation to the refunds desk.'},
{id:'B',who:'Told 7 days, then 30',src:'R-161',say:['Flight changed','Told: 7 or 30 days','Requested by phone','Waiting','No refund'],bk:['Flight changed','Two notices, two dates','Requested by phone','Not passed on','No entry'],gap:3,res:'hand',why:'The phone request was logged but never reached the ledger.'},
{id:'C',who:'Fee taken from refund',src:'R-163',say:['Flight changed','Told: full refund','Requested online','Processed','Paid less a fee'],bk:['Flight changed','Fee not mentioned','Requested online','Processed','Paid less a service fee'],gap:1,res:'rule',why:'The amount follows the sample fare rule. Nobody explained the fee.'},
{id:'D',who:'Agent and airline disagree',src:'R-132',say:['Flight cancelled','Told: ask your agent','Requested via agent','Sent back to airline','No refund'],bk:['Flight cancelled','Agent booking','Requested via agent','Paid to agent','Closed, paid to agent'],gap:4,res:'agent',why:'The ledger shows it was paid to the travel agent, who has not passed it on.'}];
const HYP={hand:['Missed handoff','A step between teams was skipped. Points to a process fix.','#8A3548'],rule:['Rule applied, not explained','The outcome was expected but unclear. Points to clearer guidance.','#B0801F'],agent:['Held by a travel agent','The airline paid, the agent has not. Points to agent follow-up.','#2F6690']};
const CASES=[
{id:'c1',n:'Istanbul long delay: passengers need an update',f:'d214',top:'com',own:'Corporate communications',due:35,opens:31.9,back:'What passengers know: five different times',facts:[
 ['time','New departure time','Flight operations',1,'The new departure time is 6:30 pm.','Rawangi ka naya waqt shaam 6:30 baje hai.','روانگی کا نیا وقت شام 6:30 بجے ہے۔'],
 ['cause','Reason for the delay','Flight operations',0,'The aircraft arrived late from its previous flight.','Jahaz pichli parwaz se dair se pohancha.','جہاز پچھلی پرواز سے دیر سے پہنچا۔'],
 ['move','Free move to another flight','Revenue desk',1,'You can move to another flight at no charge.','Aap baghair kisi charge ke doosri parwaz le sakte hain.','آپ بغیر کسی اضافی رقم کے دوسری پرواز لے سکتے ہیں۔'],
 ['refund','How to ask for a refund','Refunds desk',0,'To ask for a refund, reply REFUND to this message.','Refund ke liye is message par REFUND likh kar bhejein.','رقم کی واپسی کے لیے اس پیغام کے جواب میں REFUND لکھیں۔']],
 open:['We are sorry for the delay to your flight to Istanbul.','Istanbul ki parwaz mein takheer par hum maazrat khwah hain.','استنبول جانے والی پرواز کی تاخیر پر ہم معذرت خواہ ہیں۔'],end:['Next update within one hour.','Agli ittila aik ghantay ke andar di jaye gi.','اگلی اطلاع ایک گھنٹے کے اندر دی جائے گی۔']},
{id:'c2',n:'Islamabad missing bags: reports rising',f:'d308',top:'bag',own:'Ground handling',due:44,opens:26.6,facts:[
 ['scan','Arrival scans checked','Ground handling',1,'We have checked the arrival scans for your flight.','Hum ne aap ki parwaz ke baggage scans check kar liye hain.','ہم نے آپ کی پرواز کے سامان کا ریکارڈ چیک کر لیا ہے۔'],
 ['ref','Case number for each bag','Baggage desk',1,'Your case number is in this message.','Aap ka case number is message mein mojood hai.','آپ کا کیس نمبر اس پیغام میں موجود ہے۔'],
 ['eta','Delivery time','Ground handling',0,'Your bag should reach you tomorrow.','Aap ka samaan kal tak pohanch jana chahiye.','آپ کا سامان کل تک پہنچ جانا چاہیے۔']],
 open:['We are sorry your bag did not arrive with your flight to Islamabad.','Islamabad ki parwaz ke saath aap ka samaan na pohanchne par maazrat.','اسلام آباد کی پرواز کے ساتھ آپ کا سامان نہ پہنچنے پر معذرت۔'],end:['Reply to this message to reach the baggage desk.','Baggage desk se rabte ke liye is message ka jawab dein.','سامان کے شعبے سے رابطے کے لیے اس پیغام کا جواب دیں۔']},
{id:'c3',n:'Refunds: people hear different answers',f:'',top:'ref',own:'Refunds desk',due:60,opens:38.4,facts:[
 ['days','One approved timescale','Refunds desk',1,'We will confirm a date for your refund in writing.','Refund ki tareekh aap ko tehreeri tor par batayi jaye gi.','رقم کی واپسی کی تاریخ آپ کو تحریری طور پر بتائی جائے گی۔'],
 ['ledger','Ledger entry matched','Refunds desk',1,'We have found your request and its status.','Aap ki request aur us ka status mil gaya hai.','آپ کی درخواست اور اس کی صورتحال مل گئی ہے۔'],
 ['fee','Any deduction explained','Revenue desk',0,'Any deduction is listed with its reason.','Har katoti wajah ke saath likhi gayi hai.','ہر کٹوتی وجہ کے ساتھ درج ہے۔']],
 open:['Thank you for asking about your refund.','Refund ke baare mein poochne ka shukriya.','رقم کی واپسی کے بارے میں پوچھنے کا شکریہ۔'],end:['Reply to this message with any question.','Kisi bhi sawal ke liye is message ka jawab dein.','کسی بھی سوال کے لیے اس پیغام کا جواب دیں۔']},
{id:'c4',n:'Vienna and Muscat: same questions, no answer',f:'',top:'rou',own:'Network planning',due:66,opens:24.1,facts:[
 ['sale','Whether the route is on sale','Network planning',1,'This route is not on sale at the moment.','Yeh route is waqt sale par nahi hai.','یہ روٹ اس وقت دستیاب نہیں ہے۔'],
 ['where','Where news will be posted','Corporate communications',1,'We will announce any change on our official pages.','Kisi bhi tabdeeli ka elaan hamare official pages par hoga.','کسی بھی تبدیلی کا اعلان ہمارے آفیشل پیجز پر ہوگا۔']],
 open:['Thank you for asking about this route.','Is route ke baare mein poochne ka shukriya.','اس روٹ کے بارے میں پوچھنے کا شکریہ۔'],end:['','','']},
{id:'c5',n:'Jeddah missed connections: warn passengers early',f:'',top:'com',own:'Corporate communications',due:56,opens:48,facts:[
 ['late','Expected delay','Flight operations',1,'We expect it to leave about two and a half hours late.','Parwaz taqreeban dhai ghantay dair se rawana hone ki tawaqqo hai.','پرواز تقریباً ڈھائی گھنٹے تاخیر سے روانہ ہونے کی توقع ہے۔'],
 ['conn','Help for connecting passengers','Ground handling',1,'If you have a connection, reply CONNECT and our team will help.','Agar aap ki agli parwaz hai to CONNECT likh kar bhejein, hamari team madad kare gi.','اگر آپ کی اگلی پرواز ہے تو جواب میں CONNECT لکھیں، ہماری ٹیم مدد کرے گی۔'],
 ['cause','Reason for the delay','Flight operations',0,'The aircraft is arriving late from its previous flight.','Jahaz pichli parwaz se dair se aa raha hai.','جہاز پچھلی پرواز سے دیر سے آ رہا ہے۔']],
 open:['An early update about your flight to Jeddah.','Jeddah ki parwaz ke baare mein pehle se ittila.','جدہ جانے والی پرواز کے بارے میں پیشگی اطلاع۔'],end:['Next update within one hour.','Agli ittila aik ghantay ke andar di jaye gi.','اگلی اطلاع ایک گھنٹے کے اندر دی جائے گی۔']},
{id:'c6',n:'Jeddah bags left behind: tell people before they travel',f:'',top:'bag',own:'Ground handling',due:58,opens:48,facts:[
 ['count','Bags already waiting','Ground handling',1,'Some checked bags may travel on a later flight.','Kuch checked bags agli parwaz se bheje ja sakte hain.','کچھ سامان اگلی پرواز سے بھیجا جا سکتا ہے۔'],
 ['deliver','How bags will reach passengers','Baggage desk',1,'If yours is late, we will deliver it to your hotel.','Agar aap ka bag late hua to hum use aap ke hotel pohancha denge.','اگر آپ کا سامان لیٹ ہوا تو ہم اسے آپ کے ہوٹل پہنچا دیں گے۔'],
 ['date','Expected delivery day','Ground handling',0,'We expect to deliver late bags within one day.','Late bags aik din ke andar pohanchne ki tawaqqo hai.','تاخیر والا سامان ایک دن کے اندر پہنچنے کی توقع ہے۔']],
 open:['Before you travel to Jeddah: please keep medicines, documents and a change of clothes in your cabin bag.','Jeddah ke safar se pehle: dawaiyan, documents aur aik jora kapray apne cabin bag mein rakhein.','جدہ کے سفر سے پہلے: دوائیں، دستاویزات اور ایک جوڑا کپڑے اپنے کیبن بیگ میں رکھیں۔'],end:['Reply to this message with any question.','Kisi bhi sawal ke liye is message ka jawab dein.','کسی بھی سوال کے لیے اس پیغام کا جواب دیں۔']}];

// Invented campaigns and travel agents for the marketing screen
const CAMP=[{n:'Umrah packages',r:'lj'},{n:'Istanbul launch',r:'ib'},{n:'London winter visits',r:'il'},{n:'Rome family fares',r:'im'},{n:'Riyadh work travel',r:'kr'},{n:'Dubai weekends',r:'kd'},{n:'Nairobi student fares',r:'lt'}];
const AGENT=[{a:'Agent A, Lahore',n:46,d:0},{a:'Agent B, Faisalabad',n:32,d:0},{a:'Agent C, Gujranwala',n:58,d:1},{a:'Agent D, Lahore',n:24,d:2},{a:'Agent E, Sialkot',n:41,d:3}];
const AGMSG=['An early update for your Umrah group to Jeddah. Some checked bags may travel on a later flight. Please ask everyone to keep medicines, documents and a change of clothes in their cabin bag. Late bags will be delivered to their hotel.','Aap ke Umrah group ke liye pehle se ittila. Kuch checked bags agli parwaz se bheje ja sakte hain. Sab se kahein ke dawaiyan, documents aur aik jora kapray cabin bag mein rakhein. Late bags hotel pohancha diye jayen ge.','آپ کے عمرہ گروپ کے لیے پیشگی اطلاع۔ کچھ سامان اگلی پرواز سے بھیجا جا سکتا ہے۔ سب سے کہیں کہ دوائیں، دستاویزات اور ایک جوڑا کپڑے کیبن بیگ میں رکھیں۔ تاخیر والا سامان ہوٹل پہنچا دیا جائے گا۔'];
