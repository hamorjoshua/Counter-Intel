// What the station's surveillance team can see from the street. Each line is
// written for the claim as filed: [observed if the claim holds, observed if it does not].
// A reversed claim swaps the pair; a continuing assignment uses the posting template.
export const watchLines = {
  hearing: ['A captain in Lesovian uniform was shown the panel room by the senior usher.', 'Only court staff used the panel room. The usher set out the deputy judge’s blotter at the third place.'],
  volumes: ['Two clerks carried bound remand books to a closed van at the archive door.', 'The bindery boy returned six remand volumes to the court registry by hand.'],
  petition: ['The petition clerk’s window stayed shuttered. Petitioners queued at the registrar’s door instead.', 'The petition clerk opened his window at nine and took papers through the morning.'],
  furniture: ['A lorry unloaded court benches and a dock rail at the teachers’ college.', 'The college assembly room had its school chairs out for an evening class.'],
  counsel: ['An Ardesian solicitor was turned back at the exchange hearing door by a Lesovian clerk.', 'Ardesian counsel went in with their files and came out at the luncheon adjournment.'],
  effects: ['Porters loaded labelled suitcases from the property store onto an eastbound lorry.', 'Released internees collected parcels from the property store window all afternoon.'],
  columnist: ['A Lesovian car waited outside the newspaper while the evening editor was taken across to the examiner.', 'The evening editor kept his usual hours. No Lesovian car called at the newspaper.'],
  asylumjudge: ['The examining judge’s wife was seen carrying a packed case into an Ardesian taxi.', 'The examining judge walked to his chambers at the usual hour with his clerk.'],
  blacklists: ['Two men in plain coats signed at the archive desk and left with a sealed box.', 'The archive desk turned away a man in a plain coat who asked for the mill annex.'],
  letters: ['The remand wing mail sack went into a Lesovian car instead of the post van.', 'The post van collected the remand wing sack at its usual time.'],
  pilots: ['Four men in Lesovian flotilla caps went aboard the exchange launches before the crews.', 'The regular harbour pilots took the exchange launches out without passengers in uniform.'],
  paychest: ['An armoured van left the quay pay office inland under escort.', 'The quay pay window opened on time and paid out from the strongroom.'],
  board: ['A Lesovian examiner was met off the morning launch and shown to the river board.', 'The vacant chair at the river board stayed empty through the sitting.'],
  stores: ['Dock hands carried crated spares down the gangway onto a moored barge.', 'The repair shop received a new delivery of spares through its yard gate.'],
  widow: ['The missing engineer’s name was chalked on the launch duty board.', 'The launch duty board still had a blank where the missing engineer used to sign.'],
  lampoil: ['Fuel drums were rolled onto the flotilla tender at North Quay after dark.', 'The fuel drums stayed stacked in the weigh-house yard overnight.'],
  auditor: ['Two auditors with Directorate passes went into the quay paymaster’s office with ledgers.', 'The paymaster’s office kept its usual callers. No Directorate passes were shown at the gate.'],
  'customs-witness': ['The customs witness was seen in his own cap at the quay gate, checking passes.', 'Another man stood the customs witness’s shift at the quay gate.'],
  'disputed-manifests': ['A Directorate clerk left the river court carrying a strapped bundle of manifests.', 'The river court clerk locked the manifest press and took the key home.'],
  'detention-barge': ['The detained men were marched from the quay shed onto an inland lorry.', 'The quay shed guard changed as usual. No lorry came for the detained men.'],
  housekeeper: ['The local staff of house six carried their bundles out through the kitchen gate.', 'The house six cook took in the bread delivery as usual.'],
  dining: ['Allied commission cars were waved through to the Rosenfeld house at one o’clock.', 'The Rosenfeld house kept its shutters closed over the luncheon hour.'],
  family: ['The surveyor’s wife and children left Rosenfeld with suitcases in an official car.', 'The surveyor’s children walked to the Rosenfeld school with their satchels.'],
  clinic: ['Orderlies carried folded beds and oxygen cylinders into the requisitioned villa.', 'The villa stayed dark. The officers’ ward ambulance went to the old hospital.'],
  porter: ['The dismissed porter was back at the guest-house door in his old coat.', 'A new porter signed for the early milk at the guest house.'],
  allotment: ['A minibus brought six witnesses with overnight bags to the Rosenfeld lodgings.', 'The Rosenfeld lodgings took no new arrivals. The rooms kept their curtains drawn.'],
  laundress: ['The laundress was collected from house nine by a Directorate car at noon.', 'The laundress hung out the house nine sheets through the afternoon.'],
  lodger: ['The attaché’s wife was seen at the refugee office at Haldenau with a small case.', 'The attaché’s wife left Rosenfeld on the eastbound tram with her husband’s driver.'],
  valises: ['Two Directorate men carried the journalist’s cases out of his lodging to a closed car.', 'The journalist’s lodging stayed sealed. The landlady had the only key.'],
  children: ['A bus with drawn blinds took a group of children from Rosenfeld toward the boundary.', 'The delegation staff children were seen at the Rosenfeld school gate at four.'],
  foreman: ['A Lesovian engineer was shown round the works floor and given the foreman’s office.', 'The works foreman held the morning roll call at the furnace gate.'],
  furnace: ['Optical blanks in straw were loaded at the Veyr works loading bay.', 'The Veyr works bay loaded only bottle glass all day.'],
  apprentice: ['The last-year apprentices were taken by bus to the Lesovian service board offices.', 'The last-year apprentices clocked in for the morning shift as usual.'],
  presses: ['Riggers lifted two press beds onto a flatbed bound for the boundary road.', 'Both presses ran through the night shift at the works.'],
  doctor: ['A Lesovian board doctor took over the works surgery. Dr Marwitz’s plate was unscrewed.', 'The works doctor held her surgery at the usual hour.'],
  records: ['Steel cabinets of personnel files were carried into the glassworks counting house.', 'The counting house took delivery of nothing but coal.'],
  'works-reader': ['A man from the Lesovian Information Office sat at the editor’s desk with the proofs.', 'The works paper went to press without visitors in the composing room.'],
  'council-secretary': ['The former council secretary was let in at the works gate with a day pass.', 'The gatekeeper turned the former council secretary away at the works gate.'],
  'censorship-proofs': ['A van took the bound proof volumes from the works paper to Kalkgasse.', 'The proof archive stayed locked in the printing shop basement.'],
  'examination-records': ['A security clerk carried boxes of medical cards out of the works surgery.', 'The works surgery filed its cards in the usual cabinet.'],
  delegate: ['The Directorate’s lawyer took a voting seat at the delegation table.', 'The Directorate’s lawyer sat behind the delegation with the secretaries.'],
  petitions: ['A Lesovian courier delivered a box of petitions to the commission registrar.', 'The commission registrar’s petition desk had no Lesovian callers.'],
  visitor: ['The Lesovian deputy took the commissioner’s chair and signed the session minutes.', 'The Lesovian deputy adjourned the session pending word from the commissioner.'],
  radio: ['Recording cases were carried from the library to a Lesovian delegation car.', 'The commission library locked the conference discs in its own cabinet.'],
  admission: ['The crossing inspector was escorted into the commission witness room.', 'The crossing inspector was not among the arrivals at the commission door.'],
  borderboard: ['The negotiating party boarded a launch for river headquarters.', 'The negotiating party drove up the hill road to the institute.'],
  refusal: ['The senior interpreter left the hill with a Lesovian escort before the session.', 'The senior interpreter took her booth at the session as usual.'],
  pardon: ['The former announcer was brought to the commission door with the amnesty party.', 'The amnesty party arrived at the commission without the former announcer.'],
  cuttings: ['A Lesovian clerk handed a sealed envelope of transcripts to the chairman’s secretary.', 'The chairman’s reading room stayed locked through the session.'],
  lettersdesk: ['A crate of letters was carried into the families commission receipt office.', 'The families commission receipt office closed early with nothing received.'],
  escort: ['Directorate officers stood with the returning party at the platform barrier.', 'The returning party came through the barrier with only railway staff and nurses.'],
  saloon: ['The Lesovian inspection saloon was shunted into the western long bay.', 'The long bay stayed empty. The saloon remained in the eastern sidings.'],
  driver: ['A relief driver climbed into the cab of the return service.', 'The named exchange driver took the return service out himself.'],
  coach: ['A hospital coach with red crosses on the blinds came in on the south line.', 'The south line brought only the ordinary stopping train.'],
  fitters: ['Two Ardesian-side fitters were let through to the inspection pit with their tool bags.', 'The inspection gang went down into the pit without the Ardesian-side fitters.'],
  prisonvan: ['Van seventeen was shunted onto the shared carriage pool road.', 'Van seventeen stayed behind the wire in the eastern yard.'],
  'carriage-guard': ['Two Directorate men took the carriage guard off his train at the barrier.', 'The carriage guard worked his train in and signed off at the end of his turn.'],
  surgeon: ['A Dalvian surgeon with a medical bag boarded the repatriation train.', 'The repatriation train left with only its Lesovian medical orderlies aboard.'],
  mailbags: ['The internees’ outgoing mailbags were loaded into the Pravsk-bound van.', 'The internees’ mailbags went to the local sorting office as usual.'],
  'witness-coach': ['The surviving witness was put aboard the Pravsk train under escort.', 'The surviving witness stayed in the inquiry lodging with a policeman at the door.'],
};

import { surveillanceCopy as baseCopy, postingCopy } from './surveillance-copy.js';
import { extraWatchLines, extraSurveillance } from './dossiers-extra.js';

const surveillanceCopy = { ...baseCopy, ...extraSurveillance };

// The team's material in one form, for the side the reading came down on.
// `for` in the copy is the claim as written; a reversed claim reads the other side.
export function watchMaterial(dossier, file, posting, medium, supports) {
  if (file.from != null && posting) {
    const set = postingCopy(posting.item, posting.places[file.from], posting.places[1 - file.from]);
    return set[medium][supports ? 'for' : 'against'];
  }
  const set = surveillanceCopy[dossier.id];
  if (!set) return null;
  return set[medium][supports !== Boolean(file.reversal) ? 'for' : 'against'];
}

export function watchPair(dossier, file, posting) {
  if (file.from != null && posting) {
    const next = posting.places[1 - file.from], current = posting.places[file.from];
    return ['The ' + posting.item + ' was made ready for ' + next + '.', 'The ' + posting.item + ' was kept for ' + current + '.'];
  }
  const pair = watchLines[dossier.id] ?? extraWatchLines[dossier.id];
  return file.reversal ? [pair[1], pair[0]] : pair;
}
