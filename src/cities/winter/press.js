// The same events reach three different newsrooms. Coverage tags stay off the page.
// Layout: stacks of grid columns, left to right. Standing matter rotates by day
// and must never carry evidence: it is there so a page reads as a full page.
export const press = [
  { name:'The Seventh Day', style:'party', line:'Workers of the world, unite!', publisher:'Sunday Committee · K. Senn, editor',
    columns:5, volume:3,
    layout:[{span:3,items:['lead','brief']},{span:2,items:['second','ad','notice']}],
    matter:{
      brief:[
        {head:'The board at the baths',text:'Forty loaves were chalked up at ten yesterday. The queue behind the fortieth went home at half past. Comrades who held their places for the afternoon batch should report the hour it came.'},
        {head:'Red No. 2',text:'The sacks at the mill are stamped with the grade of the wheat and the name of the ship. They are not stamped with the price. Ask the weighman.'},
        {head:'March',text:'The Lake Board promises elections in March. Branches are to collect the names of every lodger entitled to vote before the register closes.'},
      ],
      ad:[{head:'The Seventh Day',text:'Read it. Pass it on. Leave it on the tram.'}],
    }},
  { name:'Evening Post', style:'post', line:'Kesselbrück', publisher:'Municipal Press Office · Printed by F. Voss',
    columns:6, volume:41, dateline:'Kesselbrück', cut:'wheel', caption:'The Empress at Eiswiese',
    ears:[['Weather','Fair. Hard frost tonight.','Ice open at the baths.'],['Late City','Final edition']],
    layout:[{span:4,items:['lead','table']},{span:2,items:['second','brief','ad','notice']}],
    matter:{
      brief:[
        {head:'Bed tax receipts',text:'The council treasurer reports December bed tax ahead of last season. The figure includes convalescent guests billed at the visitor rate.'},
        {head:'Photograph for the grain report',text:'The Corvenian grain commissioner has asked the Tourist Office for a view of the rink. The office proposes the photograph taken from the wheel last winter.'},
        {head:'Auditors expected',text:'Officers of the Relief Mission audit arrive on the twelfth. Claimants should bring their household cards to Badplatz 4.'},
      ],
      table:[
        {head:'Tram departures from the baths',rows:[['Satzhof','every 12 min.'],['Mühlbogen','every 20 min.'],['Sonnenrain','on the hour'],['Last car','23.10']]},
        {head:'Bread entitlement this week',rows:[['Adult card','6 loaves'],['Child card','3 loaves'],['Lodger, registered','4 loaves'],['Lodger, unregistered','—']]},
      ],
      ad:[{head:'Bode & Daughters',text:'Dairy · Sunday rolls to order'},{head:'Blue Pavilion',text:'Skates ground while you wait'}],
    }},
  { name:'Lake Courier', style:'courier', line:'Property · Faith · Order', publisher:'Proprietors’ Association · Three Lakes House',
    columns:7, volume:88,
    layout:[{span:2,items:['second','brief','brief']},{span:2,items:['table','ad','notice']},{span:3,items:['lead','brief']}],
    matter:{
      brief:[
        {head:'The promenade',text:'The lamps of the west promenade were lit at four. The Company’s guarantee requires them lit until midnight. Our correspondent will continue to count them.'},
        {head:'From the pulpit',text:'The Dean preached on the parable of the talents. He reminded the congregation that the servant who buried his coin was not thanked for keeping it safe.'},
        {head:'A bath every evening',text:'Guests at the Orangerie report hot water at every hour of the evening. The boilers burn coke from the municipal allocation.'},
        {head:'Hallin prices',text:'Hotel and power shares closed unchanged. Brokers report little appetite for town loans before the March elections.'},
      ],
      table:[
        {head:'Closing prices',rows:[['Lake Power','104 ½'],['Three Lakes Hotels','88'],['Kessel Mills pref.','71'],['Town 4% 1949','93 ¼']]},
      ],
      ad:[{head:'Three Lakes House',text:'Members’ luncheon daily. Guests to be entered in the book.'},{head:'Fur storage',text:'Apply to the cold room, Orangerie basement.'}],
    }},
];

function issues(w) {
  const vote = w.joint ? 'For 31, against 29' : 'For 29, against 31';
  const carried = w.backed ? '14' : '13';
  const delivered = w.position==='active';
  // Headline, copy, attribution, coverage, evidence, second column and notice.
  return [
    [
      ['The mill gives its answer','Resolution twelve carried last night. On the eighth morning the rollers will stand still. Comrades at the sheds, the mill hands have given you their answer before you have had to give them yours.','Mill minutes','strike','mill','What we paid twice for','A baker pays the town for his oven. His wife pays the hotel for the use of that same oven in the price of a roll. Send us your December bills.','Branch secretaries • Return unused coal tickets by noon.'],
      ['Children ride free as fair opens','Toni Falk gave the laundry children the first turn of the Empress. The Tourist Office has accepted bookings for a second excursion on the eighth. Parents may buy a combined tram and wheel ticket at the baths.','Tourist Office','strike',null,'A word about the queue','Several readers mistook the line at the baths for a rush on bread. The end of the skating queue is now marked with a blue flag.','Blue Pavilion • Hot pear juice with every pair of skates hired.'],
      ['Who speaks for the sheds?','A prediction of a general stoppage circulates on Lake College stationery. The governors would do well to ask which chair of learning now enjoys the privilege of voting on behalf of tram employees.','College circular','strike',null,'The price of a guarantee','Three Lakes has paid for a lit promenade throughout January. Two lamps were out last night. Our correspondent counted them on his way home from the club.','Closing prices • Lake Power steady. Hotel shares unchanged.'],
    ],[
      ['Nine at the wheel','The two men who kept their overtime have signed with the other seven. If the tram vote carries, the whole crew will hand Falk the keys. A man behind on his rent has as much right to strike pay as the branch secretary.','Fair branch','strike',null,'A letter on the ice','Someone has put the name Red January to a warning addressed to parents. Branches should send the complete sheet to the reading room. We have received only the top half.','Reading room • Bring a chair. The piano stays.'],
      ['All cars to run on Tuesday','The timetable supplied to this office lists the usual service on the eighth. The Transport Office assures us that every driver has accepted the roster. The school party will leave the baths at ten.','Transport Office','strike',null,'Mayor appeals for calm','A threat to families visiting the ice has reached the town hall. The mayor has asked concession holders to keep their shutters up while the council sits.','Lost • One white mitten with two thumbs. Enquire at the rink.'],
      ['A warning to every father','The circular threatening the fair bears two columns of familiar names below the signature of Red January. We reproduce the sheet as it reached the club. There can be little doubt whose authority the authors enjoy.','Club proof','threat',null,'Mill owners take stock','The municipal mill hands voted to stop on the eighth. The bakehouse has asked its private tenants how much flour they hold.','Three Lakes House • Members must enter guests in the book.'],
    ],[
      ['Two spoilt papers at the sheds','Motion eight, to join the mill on the eighth and call out our comrades at the wheel. '+vote+'. Two papers were ruled out because their owners had written their names across the back. The chairman voted with the majority.','Tram minutes','strike','tram','A room of our own','The hotel lift attendants have lent us their room for the count. Give the key back to Comrade Kroll before the breakfast shift.','Party school • The wage ledger, lesson three.'],
      ['Hotel to hear pension claim','An agreement has been reached in the case of the night cashier, according to a porter at the Orangerie. He says Kroll offered a hearing on two lost years of service in exchange for the names of relief subscribers.','Porter','source','terms','School outing under review','The headmistress says she has had the fare back from the tram company. She is keeping the money in her desk until the wheel crew meets.','Bode & Daughters • Order your Sunday rolls at the dairy.'],
      ['Relief rolls in private hands','The Board sent a duplicate subscription return to the laundry in December. Its clerk calls this a courtesy to the tenants. We invite him to say what other courtesies he has extended at the expense of subscribers.','Board dispatch book','source',null,'No authority to close','Falk has received no order to close the wheel. His insurer will pay wages only if a public authority signs the order.','Public auction • Brass bedsteads from the old baths, in lots of six.'],
    ],[
      ['Who added the names?','Our delegates signed for the children of men on strike. Every copy of the appeal left this office with its heading intact. Those who say otherwise should bring their proofs to the next branch meeting.','Party press office','threat',null,'Bed fourteen','A subscriber is entered against a cupboard in the laundry. The superintendent might try spending a night there before charging anybody rent.','Mending circle • Linen wanted for the children’s ward.'],
      ['A correction to the timetable','The roster printed here was circulated before the ballot. The return on motion eight reads “'+vote+'”. The wheel crew has agreed to follow the tram decision. Combined tickets may be returned at the baths.','Tram minutes','strike','tram','Printer recalls a heading','The foreman who set the fair circular remembers a line of type between the warning and the names. He cannot recall the words.','Matinée • The skating pairs will appear after the interval.'],
      ['Two votes and a town at their mercy','The certified division on joining the mill reads “'+vote+'”. Two signed ballots were discarded. We shall be interested to learn why a man’s willingness to own his vote should invalidate it.','Tram minutes','strike','tram','The subscription appeal','The printer billed the delegates for a second heading. His account gives the width in inches and says nothing of the wording.','Hotel directors • Extraordinary meeting after luncheon.'],
    ],[
      ['From the chair','The secretary has asked us to print the division without comment. Motion '+carried+' carried on the chairman’s casting vote. The other motion fell. The names of delegates who abstained will be read at their branches.','Council minutes','threat','mandate','For the kitchen staff','A pension appeal has taken up the time set aside for the question of tips. Comrade Kroll has asked for a second sitting.','Corrections • Yesterday’s coal price was for a half sack.'],
      ['Printer gives evidence at town hall','The printer identified the hand below the warning as that of Red January’s secretary. His order book lists two headings. Motion 13 covers printing costs. Motion 14 authorises the warning in the council’s name.','Printer deposition','threat','author','An error in the wards','A former sleeping space at the laundry has been entered as occupied. The Board says the error also appears on a copy sent to the tenants last month.','Tourist Office • The west promenade is open again.'],
      ['The chairman’s privilege','Motion '+carried+' prevailed by the vote of the chair. Our readers may judge the value of a council on which a single man can commit the whole of the town to the consequences of his opinion.','Council minutes','threat','mandate','An empty place at breakfast','The Orangerie cashier failed to attend the staff breakfast. The hotel declines to discuss the contents of his drawer.','Household appointments • References required in the original.'],
    ],[
      ['A receipt for every name','The Board invites the poor to subscribe in confidence and then sends a second copy to the landlord. Our own copy of the laundry return came to us through the tenants. No hotel employee supplied it.','Committee office','source',null,'The cost of a line of type','Red January’s secretary has admitted writing the warning. The printers want paying for the extra heading on the same sheet.','Stewards • Collect the minutes in person.'],
      ['Town clerk completes the record','The missing page has arrived. The clerk records the adoption of motion '+carried+' alone. The number on the first printing was transposed, and readers are asked to amend their copies.','Council minutes','threat','mandate','Our hotel correspondent','The porter quoted in our pension item says he learnt of the agreement in this newspaper. We withdraw the word “agreement”.','Skating results • The junior cup goes to Waschgrund.'],
      ['The price of two years','A hearing for the night cashier was offered in exchange for subscribers’ names, a hotel delegate tells this paper. The offer alone ought to cost the delegate her seat. The cashier’s reply is absent from our copy.','Hotel delegate','source','terms','A question of type','The missing heading on the club copy was cut off when the two halves were mounted. We regret the inconvenience to the printer.','Directors’ dinner • Evening dress. No speeches.'],
    ],[
      ['Who keeps the books?','The staff council publishes the kitchen account in full today. We have withheld the names of the waiters. The tax collector may do his own work for once.','Kitchen minutes','source',null,'Before the gates open','The mill branch will meet at the baths. Bring the children. The women of the laundry have arranged a hot breakfast.','Branch treasurers • Count dependants separately.'],
      ['Board completes its inventory',delivered?'The numbered hotel return has yet to be accounted for. Officials say a duplicate sent to the laundry in December is a separate matter.':'The hotel return reached the Board under its original seal. A second copy sent to the laundry in December remains in circulation.','Board audit','source','custody','A day at the baths','Children with unused wheel tickets may exchange them for a swim. Towels will be issued against a small deposit.','Public baths • Please sew names into bathing costumes.'],
      ['The seal on the hotel return',delivered?'The audit records the numbered hotel return among the papers held by the lift attendants’ delegate. The hotel directors have requested the delivery receipt.':'The audit places the numbered hotel return in the Board safe, still sealed. Our charge of negligence against the Board over the laundry copy stands.','Board audit','source','custody','In the interests of order','The proprietors have voted to pay a day’s wages wherever municipal orders oblige a concession to close. Voluntary absences are excluded.','Subscriptions • Quarterly accounts fall due tomorrow.'],
    ],
  ];
}

export function deliver(w, day=w.day) {
  if (day>7) return;
  issues(w)[day-1].forEach(([title,text,origin,topic,fact,subhead,local,notice],index)=>{
    w.papers.push({id:w.papers.length+1,day,title,text,origin,facts:fact?[fact]:[],
      issue:{index,topic,subhead,local,notice}});
  });
  w.editions[day] = true;
}
