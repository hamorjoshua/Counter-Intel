// The same events reach three different newsrooms. Coverage tags stay off the page.
// Layout: stacks of grid columns, left to right. Standing matter rotates by day
// and must never carry evidence: it is there so a page reads as a full page.
export const press = [
  { name:'The Seventh Day', style:'party', line:'Workers of the world, unite!', publisher:'Sunday Committee · K. Senn, editor',
    columns:5, volume:3,
    layout:[{span:3,items:['lead','brief']},{span:2,items:['second','display','ad','notice']}],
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
    layout:[{span:4,items:['lead','table']},{span:2,items:['second','display','brief','notice']}],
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
    layout:[{span:2,items:['second','brief','brief']},{span:2,items:['table','display','notice']},{span:3,items:['lead','ad']}],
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
      [`Mill hands vote to stop on Tuesday`,
        `The rollers at the municipal mill will stand idle on 8 January. At a packed meeting last night the mill branch carried Resolution 12, calling out both shifts from the first whistle.\nWord of the vote reached the tram sheds as the night cars came in. The men there are to ballot this week on joining the mill hands.`,
        'Mill minutes','strike','mill',
        `A penny on every roll`, `A bakehouse tenant has sent us two bills for the use of one oven. The town collects the rent from him. The Orangerie adds a baking charge to the rolls his wife buys in the staff canteen.`,
        'Branch secretaries • Return unused coal tickets by noon.'],
      [`Children ride free as fair opens`,
        `Children from the municipal laundry had the Empress to themselves for the first turn of the wheel this morning. Mr Toni Falk, the proprietor, waived the fare for the opening of the January Fair.\nThe Tourist Office is taking bookings for a second excursion on 8 January. A single ticket, obtainable at the baths, covers the tram journey and one ride.`,
        'Tourist Office','strike',null,
        `Blue flag for skaters`, `The long queue outside the baths yesterday was for skate hire, the superintendent said today. Several callers had reported a run on the neighbouring bakery. A blue flag now marks the end of the skating queue.`,
        'Blue Pavilion • Hot pear juice with every pair of skates hired.'],
      [`College men forecast general stoppage`,
        `A circular predicting a general stoppage on 8 January was being passed from hand to hand at the tram sheds last night. It bears the crest of Lake College and the initials of three members of the teaching staff.\nThe tram men have yet to vote. The governors might usefully inquire how the result came to be known so early in the senior common room.`,
        'College circular','strike',null,
        `Promenade lamps out`, `Two lamps on the west promenade were out again last night. Three Lakes House paid the town in advance for a full month’s lighting, the club secretary informs us.`,
        'Closing prices • Lake Power steady. Hotel shares unchanged.'],
    ],[
      [`All nine on the Empress sign pledge`,
        `The last two men on the Empress crew signed the strike pledge yesterday, the fair branch reports. All nine will hand in their keys on Tuesday if the tram men vote to come out with the mill.\nBoth men had drawn their overtime in full to meet the rent. The branch ruled unanimously that they were entitled to strike pay on the same terms as the seven who gave an hour’s wages.`,
        'Fair branch','strike',null,
        `Half a circular`, `A warning to parents, signed Red January, reached the reading room this morning. Our copy ends halfway down the sheet. Will the comrade who took it down at the ice rink kindly bring in the rest?`,
        'Reading room • Bring a chair. The piano stays.'],
      [`All cars to run on Tuesday`,
        `The usual weekday service will run on all tram routes on 8 January, the Transport Office announced today. A spokesman said that every driver had accepted his turn of duty.\nThe timetable supplied to the Post provides for an extra car at the public baths at ten o’clock. It will take the school party direct to the fair entrance.`,
        'Transport Office','strike',null,
        `Mayor appeals for calm`, `The mayor today asked stallholders to remain open while the council considers a letter warning parents to keep children off the ice. He said the town hall had received several copies by this morning’s post.`,
        'Lost • One white mitten with two thumbs. Enquire at the rink.'],
      [`Strike delegates named on threat to fair`,
        `The names of mill and tram delegates appear in two columns beneath a threat to families attending Tuesday’s fair. A copy of the circular was delivered yesterday to Three Lakes House.\n“Red January” stands immediately above the names. Between the signature and the first delegate’s name our copy carries neither a heading nor a word of qualification. Parents may draw their own conclusions.`,
        'Club proof','threat',null,
        `Bakers count stocks`, `The municipal bakehouse has asked its tenants for a return of flour on hand. The inquiry follows Monday night’s decision by mill employees to cease work on 8 January.`,
        'Three Lakes House • Members must enter guests in the book.'],
    ],[
      [`Tram ballot decided by two votes`,
        `The tram branch last night ${w.joint ? "carried" : "defeated"} Motion 8, calling for a joint stoppage with the mill and the crew of the Empress on Tuesday. The tellers’ return reads “${vote}”.\nTwo further papers bore the voters’ signatures on the back. The chairman ruled both out under the branch rule providing for a secret ballot.`,
        'Tram minutes','strike','tram',
        `Lift hands lend a room`, `The Orangerie lift attendants put their meeting room at the disposal of the tram tellers last night. The count ended shortly before the first breakfast lift was due to run.`,
        'Party school • The wage ledger, lesson three.'],
      [`Pension hearing for hotel cashier`,
        `An agreement to reopen the pension claim of the Orangerie night cashier has been reached, according to a porter on duty at the hotel last night.\nThe porter said he heard Miss Hedda Kroll offer to put two disputed years of service before the staff council in return for the names of subscribers to the winter relief fund. No date for the hearing has been announced.`,
        'Porter','source','terms',
        `School fares refunded`, `The tram company has returned the school party’s fares pending a decision by the crew of the Empress. The headmistress said today that she would hold the money until the men had met.`,
        'Bode & Daughters • Order your Sunday rolls at the dairy.'],
      [`Relief Board sent names to laundry`,
        `A second copy of the winter subscription list went out to the municipal laundry in December. A Courier representative saw the entry yesterday in the dispatch book of the Allied Lake Board.\nA clerk described the arrangement as “a courtesy to the tenants”. The Board’s printed appeal, still on display at the banks, promises subscribers that their names will be held in confidence.`,
        'Board dispatch book','source',null,
        `Wheel insured against closure`, `Mr Toni Falk has received no order to close the Empress. His insurers tell us that the crew’s wages are covered only in the event of closure by a public authority.`,
        'Public auction • Brass bedsteads from the old baths, in lots of six.'],
    ],[
      [`Delegates signed children’s appeal`,
        `The mill and tram delegates whose names the Courier linked on Wednesday with a threat to fairgoers signed an appeal for the children of strikers, our press office stated last night.\n“For the families of the men on strike” was the heading over the two columns of names on every sheet that left this office. We invite the gentlemen of Three Lakes House to bring their copy to the next branch meeting.`,
        'Party press office','threat',null,
        `A lodger among the brooms`, `Bed 14 at the laundry appears against a subscriber’s name on the winter relief roll. The women on the drying floor tell us the bed came out in October. The cupboard has been in daily use ever since.`,
        'Mending circle • Linen wanted for the children’s ward.'],
      [`Tram roster issued before vote`,
        `The duty list on which the Post based Wednesday’s announcement of normal service was drawn up before the tram ballot, the Transport Office said today.\nThe official return on Motion 8, to join the mill stoppage, reads “${vote}”. The crew of the Empress has agreed to abide by the tram vote. Holders of combined tickets may obtain refunds at the baths.`,
        'Tram minutes','strike','tram',
        `Printer recalls second heading`, `The foreman who set the fair circular told a Post reporter that a line of type separated the warning from the delegates’ names. He could no longer recall the wording.`,
        'Matinée • The skating pairs will appear after the interval.'],
      [`Two signed ballots thrown out at sheds`,
        `Two tram men lost their votes on the proposed stoppage for signing their ballot papers. The certified return on the motion to join the mill hands gives the division as “${vote}”.\nThe margin is precisely the number of papers set aside. Of all the faults to find in a man who votes upon his livelihood, a willingness to put his name to his opinion must be the strangest.`,
        'Tram minutes','strike','tram',
        `Printer charged for two headings`, `The printer’s account for the fair circular includes a separate charge for a second heading. The entry specifies the width of the line to a quarter of an inch. It gives no text.`,
        'Hotel directors • Extraordinary meeting after luncheon.'],
    ],[
      [`Chair breaks tie on fair circular`,
        `The joint strike council adopted Motion ${carried} on the fair circular last night by the casting vote of the chairman. The rival motion was lost, according to the minutes supplied to this paper by the council secretary.\nSeveral delegates present at the division declined to vote. Branch secretaries will read out their names when the delegates report back to the membership.`,
        'Council minutes','threat','mandate',
        `Kitchen hands to wait`, `The Orangerie staff council spent the time allotted to the division of tips on a pension appeal yesterday. Comrade Kroll has asked for a second sitting before the week’s takings are shared out.`,
        'Corrections • Yesterday’s coal price was for a half sack.'],
      [`Printer identifies author of fair warning`,
        `The secretary of Red January wrote the warning to parents visiting the fair, the printer of the circular told the town hall inquiry today. He identified the handwriting on the original copy handed to his foreman.\nAsked why the order book bore two motion numbers, the printer said that No. 13 provided for payment of his bill. No. 14 authorised publication of the warning in the name of the joint strike council.`,
        'Printer deposition','threat','author',
        `Laundry register to be amended`, `A sleeping place at the laundry is still listed as occupied although the bed has been removed. The Relief Board said the entry also appeared on the duplicate sent to tenants in December.`,
        'Tourist Office • The west promenade is open again.'],
      [`One man decides for both trades`,
        `A single vote, that of the chairman, settled the joint strike council’s disposition of the Red January circular last night. The official minute records the adoption of Motion ${carried} alone.\nThe chair exercised his casting vote after several delegates abstained. Shopkeepers who must decide tonight whether to take delivery of Tuesday’s perishables have no such convenient privilege.`,
        'Council minutes','threat','mandate',
        `Cashier absent from breakfast`, `The night cashier’s customary place at the Orangerie staff breakfast was vacant yesterday. The management declined to answer inquiries concerning papers kept in his drawer.`,
        'Household appointments • References required in the original.'],
    ],[
      [`Laundry tenants supplied relief list`,
        `The Sunday Committee obtained its copy of the winter relief roll from tenants of the municipal laundry, the committee secretary said yesterday. The copy bears the December dispatch stamp of the Allied Lake Board.\n“No hotel employee gave us that sheet,” the secretary told The Seventh Day. The Board might now tell the women of the laundry why a confidential list went through their landlord’s office.`,
        'Committee office','source',null,
        `Printers press for payment`, `Red January’s secretary has acknowledged writing the warning to parents. The compositors are still owed for setting the separate heading above the family appeal, their chapel reports.`,
        'Stewards • Collect the minutes in person.'],
      [`Clerk certifies vote on fair warning`,
        `Only Motion ${carried} was adopted at the joint strike council’s meeting on the fair warning, the town clerk confirmed today. The missing leaf of the minutes was delivered to his office this morning.\nThe clerk said that the numbers of the two motions had been interchanged in the first printed list. An amended copy may be inspected at the town hall during office hours.`,
        'Council minutes','threat','mandate',
        `Correction`, `The Orangerie porter quoted on Thursday heard Miss Kroll’s offer. He now tells us he first learnt of the cashier’s acceptance by reading our own account. We withdraw the word “agreement”.`,
        'Skating results • The junior cup goes to Waschgrund.'],
      [`Relief names sought in pension bargain`,
        `Miss Hedda Kroll offered the Orangerie night cashier a hearing on two disputed years of pension service in exchange for the names of winter relief subscribers, a fellow staff delegate told the Courier yesterday.\nThe delegate produced a carbon copy of the offer. It contains no reply from the cashier. The hotel directors have been asked whether Miss Kroll is to retain her seat on the council.`,
        'Hotel delegate','source','terms',
        `The missing line`, `In mounting the two halves of the fair circular at Three Lakes House, a clerk trimmed away the heading above the delegates’ names. We regret our suggestion that the printer had omitted it.`,
        'Directors’ dinner • Evening dress. No speeches.'],
    ],[
      [`Kitchen hands win sight of accounts`,
        `For the first time this winter the Orangerie kitchen hands have secured a full account of the money taken in tips. The staff council posted the figures beside the service lift yesterday, shift by shift.\nThe copy sent to this office gives each waiter’s name and his share to the last penny. We have withheld the individual names. The gentlemen of the revenue office may do their own collecting.`,
        'Kitchen minutes','source',null,
        `Breakfast at the baths`, `The mill branch meets at the public baths tomorrow before the first whistle. The laundry women will have a hot breakfast ready for members and their children from six o’clock.`,
        'Branch treasurers • Count dependants separately.'],
      [`${delivered ? "Hotel list outstanding in Board audit" : "Hotel list returned under seal"}`,
        `${delivered ? "The numbered copy of the winter subscription roll issued to the Orangerie remains outstanding, the Allied Lake Board reported today on completing its annual inventory." : "The numbered copy of the winter subscription roll issued to the Orangerie reached the Board safe on Saturday with its original seal intact, the Allied Lake Board reported today."}\nA spokesman said that the duplicate supplied to the laundry tenants in December bore a different number. That copy remains in circulation.`,
        'Board audit','source','custody',
        `A swim for a ride`, `Children may exchange an unused ticket for the Empress for a swim at the public baths this week. The superintendent said a small deposit would be required for towels.`,
        'Public baths • Please sew names into bathing costumes.'],
      [`${delivered ? "Hotel roll traced to Miss Kroll" : "Seal intact on hotel roll"}`,
        `${delivered ? "The Board’s auditors have traced the numbered Orangerie subscription roll to Miss Hedda Kroll, the lift attendants’ delegate on the hotel staff council. The entry appears in a schedule to the inventory." : "The Orangerie copy of the winter subscription roll was under its original seal in the Board safe when the auditors examined it on Saturday. The number tallies with that issued to the night cashier."}\n${delivered ? "The hotel directors last night called for the receipt showing who handed over the roll. The laundry duplicate carries a different number." : "The finding disposes of the allegation concerning the cashier. Our charge of negligence against the Board in circulating the laundry duplicate stands."}`,
        'Board audit','source','custody',
        `Pay for compulsory closing`, `The Proprietors’ Association yesterday voted a day’s wages to employees of concessions closed by municipal order. The resolution expressly excludes voluntary absences.`,
        'Subscriptions • Quarterly accounts fall due tomorrow.'],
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
