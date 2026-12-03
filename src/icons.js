import archive from 'lucide-static/icons/archive.svg?raw';
import arrowRight from 'lucide-static/icons/arrow-right.svg?raw';
import arrowUpRight from 'lucide-static/icons/arrow-up-right.svg?raw';
import bookOpen from 'lucide-static/icons/book-open.svg?raw';
import calendarDays from 'lucide-static/icons/calendar-days.svg?raw';
import chevronRight from 'lucide-static/icons/chevron-right.svg?raw';
import clipboardList from 'lucide-static/icons/clipboard-list.svg?raw';
import clock3 from 'lucide-static/icons/clock-3.svg?raw';
import fileSearch from 'lucide-static/icons/file-search.svg?raw';
import fileText from 'lucide-static/icons/file-text.svg?raw';
import landmark from 'lucide-static/icons/landmark.svg?raw';
import layers from 'lucide-static/icons/layers.svg?raw';
import mapPin from 'lucide-static/icons/map-pin.svg?raw';
import radar from 'lucide-static/icons/radar.svg?raw';
import radio from 'lucide-static/icons/radio.svg?raw';
import skipForward from 'lucide-static/icons/skip-forward.svg?raw';
import triangleAlert from 'lucide-static/icons/triangle-alert.svg?raw';
import usersRound from 'lucide-static/icons/users-round.svg?raw';

const icons = {
  'archive': archive,
  'arrow-right': arrowRight,
  'arrow-up-right': arrowUpRight,
  'book-open': bookOpen,
  'calendar-days': calendarDays,
  'chevron-right': chevronRight,
  'clipboard-list': clipboardList,
  'clock-3': clock3,
  'file-search': fileSearch,
  'file-text': fileText,
  'landmark': landmark,
  'layers': layers,
  'map-pin': mapPin,
  'radar': radar,
  'radio': radio,
  'skip-forward': skipForward,
  'triangle-alert': triangleAlert,
  'users-round': usersRound,
};

export function icon(name) {
  return (icons[name] ?? icons.radio).replace('<svg', '<svg aria-hidden="true" focusable="false"');
}
