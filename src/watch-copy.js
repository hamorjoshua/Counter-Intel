const capital = text => text.charAt(0).toUpperCase() + text.slice(1);

// A continuing assignment: the item is made ready for `next` (for) or kept for
// `current` (against). Places may be rooms or people, so the copy stays general.
function postingCopy(item, current, next) {
  return {
    photograph: {
      for: ['07:50 — ' + item + ', being made ready', '07:58 — marked for ' + next, '08:20 — nothing laid for ' + current],
      against: ['07:50 — ' + item + ', being made ready', '07:58 — kept for ' + current, '08:20 — nothing sent to ' + next],
    },
    aerial: {
      for: { mark: capital(item) + ', approaches', note: 'Callers and vehicles have gathered on the side used by ' + next + '. The side used by ' + current + ' is quiet beside the last sortie.' },
      against: { mark: capital(item) + ', approaches', note: 'Movement as on the last sortie: the side used by ' + current + ' is busy, and nothing gathers on the side used by ' + next + '.' },
    },
    intercept: {
      for: [['MALE 1', 'About the ' + item + '.'], ['MALE 2', 'Go on.'], ['MALE 1', 'It goes to ' + next + ' this time.'], ['MALE 2', 'Not ' + current + '?'], ['MALE 1', 'Not this time. It will be in the register.']],
      against: [['MALE 1', 'The ' + item + '?'], ['MALE 2', capital(current) + ', same as before.'], ['MALE 1', 'Nothing for ' + next + '?'], ['MALE 2', 'Nobody has said so to me. [line clicks]']],
    },
  };
}

export function watchFor({ watchLines, surveillanceCopy }) {
  // The team's material in one form, for the side the reading came down on.
  // `for` in the copy is the claim as written; a reversed claim reads the other side.
  function watchMaterial(dossier, file, posting, medium, supports) {
    if (file.from != null && posting) {
      const set = postingCopy(posting.item, posting.places[file.from], posting.places[1 - file.from]);
      return set[medium][supports ? 'for' : 'against'];
    }
    const set = surveillanceCopy[dossier.id];
    if (!set) return null;
    return set[medium][supports !== Boolean(file.reversal) ? 'for' : 'against'];
  }

  function watchPair(dossier, file, posting) {
    if (file.from != null && posting) {
      const next = posting.places[1 - file.from], current = posting.places[file.from];
      return ['The ' + posting.item + ' was made ready for ' + next + '.', 'The ' + posting.item + ' was kept for ' + current + '.'];
    }
    const pair = watchLines[dossier.id];
    return file.reversal ? [pair[1], pair[0]] : pair;
  }

  return { watchMaterial, watchPair };
}
