import activity from 'lucide-static/icons/activity.svg?raw';
import anchor from 'lucide-static/icons/anchor.svg?raw';
import antenna from 'lucide-static/icons/antenna.svg?raw';
import archive from 'lucide-static/icons/archive.svg?raw';
import arrowRight from 'lucide-static/icons/arrow-right.svg?raw';
import arrowUpRight from 'lucide-static/icons/arrow-up-right.svg?raw';
import badgeCheck from 'lucide-static/icons/badge-check.svg?raw';
import bell from 'lucide-static/icons/bell.svg?raw';
import building2 from 'lucide-static/icons/building-2.svg?raw';
import calendarDays from 'lucide-static/icons/calendar-days.svg?raw';
import check from 'lucide-static/icons/check.svg?raw';
import chevronRight from 'lucide-static/icons/chevron-right.svg?raw';
import circleAlert from 'lucide-static/icons/circle-alert.svg?raw';
import clipboardList from 'lucide-static/icons/clipboard-list.svg?raw';
import clock3 from 'lucide-static/icons/clock-3.svg?raw';
import coins from 'lucide-static/icons/coins.svg?raw';
import crosshair from 'lucide-static/icons/crosshair.svg?raw';
import eye from 'lucide-static/icons/eye.svg?raw';
import fileSearch from 'lucide-static/icons/file-search.svg?raw';
import fileText from 'lucide-static/icons/file-text.svg?raw';
import flag from 'lucide-static/icons/flag.svg?raw';
import landmark from 'lucide-static/icons/landmark.svg?raw';
import layers from 'lucide-static/icons/layers.svg?raw';
import mapPin from 'lucide-static/icons/map-pin.svg?raw';
import minus from 'lucide-static/icons/minus.svg?raw';
import network from 'lucide-static/icons/network.svg?raw';
import pause from 'lucide-static/icons/pause.svg?raw';
import play from 'lucide-static/icons/play.svg?raw';
import plus from 'lucide-static/icons/plus.svg?raw';
import radar from 'lucide-static/icons/radar.svg?raw';
import radio from 'lucide-static/icons/radio.svg?raw';
import route from 'lucide-static/icons/route.svg?raw';
import shield from 'lucide-static/icons/shield.svg?raw';
import shieldAlert from 'lucide-static/icons/shield-alert.svg?raw';
import skipForward from 'lucide-static/icons/skip-forward.svg?raw';
import target from 'lucide-static/icons/target.svg?raw';
import towerControl from 'lucide-static/icons/tower-control.svg?raw';
import university from 'lucide-static/icons/university.svg?raw';
import usersRound from 'lucide-static/icons/users-round.svg?raw';
import warehouse from 'lucide-static/icons/warehouse.svg?raw';
import waves from 'lucide-static/icons/waves.svg?raw';
import x from 'lucide-static/icons/x.svg?raw';

const icons = {
  'activity': activity,
  'anchor': anchor,
  'antenna': antenna,
  'archive': archive,
  'arrow-right': arrowRight,
  'arrow-up-right': arrowUpRight,
  'badge-check': badgeCheck,
  'bell': bell,
  'building-2': building2,
  'calendar-days': calendarDays,
  'check': check,
  'chevron-right': chevronRight,
  'circle-alert': circleAlert,
  'clipboard-list': clipboardList,
  'clock-3': clock3,
  'coins': coins,
  'crosshair': crosshair,
  'eye': eye,
  'file-search': fileSearch,
  'file-text': fileText,
  'flag': flag,
  'landmark': landmark,
  'layers': layers,
  'map-pin': mapPin,
  'minus': minus,
  'network': network,
  'pause': pause,
  'play': play,
  'plus': plus,
  'radar': radar,
  'radio': radio,
  'route': route,
  'shield': shield,
  'shield-alert': shieldAlert,
  'skip-forward': skipForward,
  'target': target,
  'tower-control': towerControl,
  'university': university,
  'users-round': usersRound,
  'warehouse': warehouse,
  'waves': waves,
  'x': x,
};

export function icon(name) {
  return (icons[name] ?? icons.radio).replace('<svg', '<svg aria-hidden="true" focusable="false"');
}
