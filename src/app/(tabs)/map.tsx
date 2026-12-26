/**
 * Tab 6: Map & Parish Events ("Мапа" / "Map")
 *
 * - Top half: Simplified, theme-matched interactive world map centered on USA & Canada
 *   with church pins, pinch-to-zoom, pan, reset button, and full-screen toggle.
 * - Bottom half: Upcoming parish events list filtered by selected church (or all),
 *   plus a built-in Saved Events Tracker toggle.
 * - Tap any event to open the unified BottomSheet with:
 *   Source link, Track/Save toggle, Add to Calendar (.ics), Directions, and Share.
 */
import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Svg, { Circle, Ellipse, Line, Path, Rect } from 'react-native-svg';
import { BottomSheet } from '../../components/BottomSheet';
import { ChurchMapView } from '../../components/ChurchMapView';
import { useApp } from '../../context/AppContext';
import {
  DIOCESE_LABELS,
  PARISHES,
  type DioceseId,
  type Parish,
  type ParishEvent,
} from '../../data/parishes';
import { useLiveParishEvents } from '../../services/LiveEventsService';
import {
  addParishEventToCalendar,
  openParishDirections,
  shareParishEvent,
} from '../../services/CalendarEventService';
import {
  distanceMiles,
  formatDistance,
  useUserLocation,
} from '../../services/LocationService';
import { formatEventBi } from '../../i18n/transliterate';
import { FONTS } from '../../theme/theme';

const SOURCE_LABELS = {
  website: { sr: 'Сајт', en: 'Website' },
  facebook: { sr: 'Facebook', en: 'Facebook' },
  instagram: { sr: 'Instagram', en: 'Instagram' },
};

function formatEventDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

const DirectionsIcon: React.FC<{ color: string; size?: number }> = ({ color, size = 15 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 2L22 12L12 22L2 12L12 2Z"
      stroke={color}
      strokeWidth={1.8}
      strokeLinejoin="round"
    />
    <Path
      d="M9 15V11C9 10.4 9.4 10 10 10H15M13 8L15 10L13 12"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const ShareSmallIcon: React.FC<{ color: string; size?: number }> = ({ color, size = 14 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="18" cy="5.5" r="2.5" stroke={color} strokeWidth={1.8} />
    <Circle cx="6" cy="12" r="2.5" stroke={color} strokeWidth={1.8} />
    <Circle cx="18" cy="18.5" r="2.5" stroke={color} strokeWidth={1.8} />
    <Line x1="8.2" y1="10.8" x2="15.8" y2="6.7" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
    <Line x1="8.2" y1="13.2" x2="15.8" y2="17.3" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
  </Svg>
);

const GlobeSmallIcon: React.FC<{ color: string; size?: number }> = ({ color, size = 14 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="12" r="9" stroke={color} strokeWidth={1.7} />
    <Ellipse cx="12" cy="12" rx="4" ry="9" stroke={color} strokeWidth={1.5} />
    <Line x1="3.5" y1="12" x2="20.5" y2="12" stroke={color} strokeWidth={1.5} />
  </Svg>
);

const CalendarSmallIcon: React.FC<{ color: string; size?: number }> = ({ color, size = 14 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Rect x="3.5" y="5" width="17" height="15.5" rx="2.5" stroke={color} strokeWidth={1.7} />
    <Path d="M8 3V6M16 3V6M3.5 9.5H20.5" stroke={color} strokeWidth={1.7} strokeLinecap="round" />
  </Svg>
);

const ParishLinksGrid: React.FC<{
  parish: Parish;
  theme: ReturnType<typeof useApp>['theme'];
  t: ReturnType<typeof useApp>['t'];
}> = ({ parish, theme, t }) => {
  const linkItems = [
    parish.website
      ? {
          key: 'web',
          label: t({ sr: 'Сајт', en: 'Website' }),
          url: parish.website,
          accent: true,
          icon: <GlobeSmallIcon color={theme.gold} size={14} />,
        }
      : null,
    parish.facebook
      ? {
          key: 'fb',
          label: 'Facebook',
          url: parish.facebook,
          accent: false,
          icon: <Text style={{ color: theme.textPrimary, fontFamily: FONTS.sansBold, fontSize: 13 }}>f</Text>,
        }
      : null,
    parish.instagram
      ? {
          key: 'ig',
          label: 'Instagram',
          url: parish.instagram,
          accent: false,
          icon: (
            <Svg width={13} height={13} viewBox="0 0 24 24" fill="none">
              <Rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke={theme.textPrimary} strokeWidth={1.8} />
              <Circle cx="12" cy="12" r="4" stroke={theme.textPrimary} strokeWidth={1.7} />
            </Svg>
          ),
        }
      : null,
    parish.eventsUrl || parish.calendarUrl
      ? {
          key: 'cal',
          label: t({ sr: 'Календар', en: 'Calendar' }),
          url: (parish.eventsUrl || parish.calendarUrl)!,
          accent: true,
          icon: <CalendarSmallIcon color={theme.gold} size={13} />,
        }
      : null,
  ].filter(Boolean) as { key: string; label: string; url: string; accent: boolean; icon: React.ReactNode }[];

  return (
    <View style={styles.parishActionsBlock}>
      {linkItems.length > 0 && (
        <View style={styles.linksRowGrid}>
          {linkItems.map((item) => (
            <Pressable
              key={item.key}
              onPress={() => Linking.openURL(item.url).catch(() => {})}
              style={[styles.linkTileBtn, { backgroundColor: theme.bg, borderColor: theme.border }]}
            >
              {item.icon}
              <Text
                numberOfLines={1}
                style={[styles.linkTileText, { color: item.accent ? theme.gold : theme.textPrimary }]}
              >
                {item.label}
              </Text>
            </Pressable>
          ))}
        </View>
      )}
      <Pressable
        onPress={() => openParishDirections(parish)}
        style={[styles.directionsFullBtn, { backgroundColor: theme.goldSoft, borderColor: theme.goldBorder }]}
      >
        <DirectionsIcon color={theme.gold} size={16} />
        <Text numberOfLines={1} style={[styles.directionsFullText, { color: theme.gold }]}>
          {t({ sr: 'Упутства', en: 'Directions' })}
        </Text>
      </Pressable>
    </View>
  );
};

const BookmarkRibbonIcon: React.FC<{ color: string; filled?: boolean; size?: number }> = ({
  color,
  filled = false,
  size = 18,
}) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M6.5 4.5C6.5 3.7 7.2 3 8 3H16C16.8 3 17.5 3.7 17.5 4.5V20.5L12 16.5L6.5 20.5V4.5Z"
      stroke={color}
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill={filled ? color : 'none'}
    />
  </Svg>
);

const FilterIcon: React.FC<{ color: string; size?: number }> = ({ color, size = 18 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Line x1="4" y1="7" x2="20" y2="7" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
    <Line x1="7" y1="12" x2="17" y2="12" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
    <Line x1="10" y1="17" x2="14" y2="17" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
  </Svg>
);

const DIOCESE_CHIPS: { key: DioceseId | 'all'; sr: string; en: string }[] = [
  { key: 'all', sr: 'Све епархије', en: 'All Dioceses' },
  { key: 'east', sr: 'Источна', en: 'Eastern' },
  { key: 'midwest', sr: 'Средњи запад', en: 'Midwestern' },
  { key: 'west', sr: 'Западна', en: 'Western' },
  { key: 'canada', sr: 'Канада', en: 'Canada' },
];

type EventCategoryKey = 'all' | 'festivals' | 'holidays' | 'food' | 'music' | 'social';
type DateRangePreset = 'any' | '7d' | '30d' | '90d' | 'custom';

const EVENT_CATEGORY_CHIPS: { key: EventCategoryKey; sr: string; en: string; re?: RegExp }[] = [
  { key: 'all', sr: 'Све', en: 'All' },
  {
    key: 'festivals',
    sr: 'Фестивали',
    en: 'Festivals',
    re: /(fest|serbfest|srbfest|fair|vašar|vasar|bazaar|bazar|carnival|ethnic|heritage)/i,
  },
  {
    key: 'holidays',
    sr: 'Празници / Слава',
    en: 'Holidays / Slava',
    re: /(nova godina|new year|doček|docek|božić|bozic|badnj|sveti sava|savindan|st\.?\s*sava|slava|easter|vaskrs|vidovdan|christmas|vrbica|bogojavlj|đurđev|nikoljdan)/i,
  },
  {
    key: 'food',
    sr: 'Храна / Колачи',
    en: 'Food & Bake Sales',
    re: /(dinner|večera|vecera|fish\s*fry|pig\s*roast|lamb\s*roast|roast|pečenje|paprika|gula|sarma|ćevap|cevap|bake|cookie|pita|burek|štrudl|krofne|kolač|kolac|wheat\s*grass|breakfast|lunch|brunch|bbq|roštilj|sale|takeout|order|deadline)/i,
  },
  {
    key: 'music',
    sr: 'Музика / Фолклор',
    en: 'Music & Folklore',
    re: /(kolo|folklor|choir|hor|concert|koncert|music|muzika|band|tambur|gusl|carol|sing|dance|dj|žurka|zurka|harmonik)/i,
  },
  {
    key: 'social',
    sr: 'Забава / Хуманит.',
    en: 'Parties & Social',
    re: /(party|zabav|veselj|gala|banquet|bingo|raffle|trivia|movie|fundrais|humanitar|auction|mixer|youth|mladi|kids|dečij|camp|picnic|piknik|golf|bowling|tournament|turnir|lecture|predav|workshop)/i,
  },
];

function toDateInputStr(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function matchesEventCategory(ev: ParishEvent, cat: EventCategoryKey): boolean {
  if (cat === 'all') return true;
  const def = EVENT_CATEGORY_CHIPS.find((c) => c.key === cat);
  if (!def?.re) return true;
  const text = `${ev.title.en} ${ev.title.sr} ${ev.description.en} ${ev.description.sr}`;
  return def.re.test(text);
}

export default function MapScreen() {
  const { theme, script, t, savedEvents, toggleSavedEvent } = useApp();
  const liveEvents = useLiveParishEvents();
  const userCoords = useUserLocation();

  const [selectedParishId, setSelectedParishId] = useState<string | null>(null);
  const [viewFilter, setViewFilter] = useState<'all' | 'parishes' | 'saved'>('all');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [churchEventsSheetOpen, setChurchEventsSheetOpen] = useState(false);
  const [activeEvent, setActiveEvent] = useState<ParishEvent | null>(null);

  // Parish directory search & filters
  const [parishQuery, setParishQuery] = useState('');
  const [parishFilterOpen, setParishFilterOpen] = useState(false);
  const [filterDiocese, setFilterDiocese] = useState<DioceseId | 'all'>('all');
  const [filterCountry, setFilterCountry] = useState<'all' | 'US' | 'CA'>('all');
  const [filterHasEvents, setFilterHasEvents] = useState(false);
  const [filterHasWebsite, setFilterHasWebsite] = useState(false);
  const [filterHasSocial, setFilterHasSocial] = useState(false);
  const [filterHasCalendar, setFilterHasCalendar] = useState(false);

  // Events search & filters
  const [eventQuery, setEventQuery] = useState('');
  const [eventFilterOpen, setEventFilterOpen] = useState(false);
  const [eventFilterDiocese, setEventFilterDiocese] = useState<DioceseId | 'all'>('all');
  const [eventFilterCountry, setEventFilterCountry] = useState<'all' | 'US' | 'CA'>('all');
  const [eventFilterCategory, setEventFilterCategory] = useState<EventCategoryKey[]>([]);
  const [eventDatePreset, setEventDatePreset] = useState<DateRangePreset>('any');
  const [eventDateFrom, setEventDateFrom] = useState('');
  const [eventDateTo, setEventDateTo] = useState('');

  const toggleEventCategory = (key: EventCategoryKey) => {
    if (key === 'all') {
      setEventFilterCategory([]);
      return;
    }
    setEventFilterCategory((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key],
    );
  };

  const activeEventFilterCount =
    (eventFilterDiocese !== 'all' ? 1 : 0) +
    (eventFilterCountry !== 'all' ? 1 : 0) +
    eventFilterCategory.length +
    (eventDatePreset !== 'any' || eventDateFrom.trim() || eventDateTo.trim() ? 1 : 0);

  const resetEventFilters = () => {
    setEventFilterDiocese('all');
    setEventFilterCountry('all');
    setEventFilterCategory([]);
    setEventDatePreset('any');
    setEventDateFrom('');
    setEventDateTo('');
  };

  const applyDatePreset = (preset: DateRangePreset) => {
    setEventDatePreset(preset);
    if (preset === 'any') {
      setEventDateFrom('');
      setEventDateTo('');
      return;
    }
    if (preset === 'custom') return;
    const start = new Date();
    const days = preset === '7d' ? 7 : preset === '30d' ? 30 : 90;
    const end = new Date(start.getTime() + days * 24 * 60 * 60 * 1000);
    setEventDateFrom(toDateInputStr(start));
    setEventDateTo(toDateInputStr(end));
  };

  const parishById = useMemo(() => {
    const map: Record<string, Parish> = {};
    PARISHES.forEach((p) => {
      map[p.id] = p;
    });
    return map;
  }, []);

  const eventCountByParish = useMemo(() => {
    const counts: Record<string, number> = {};
    liveEvents.forEach((ev) => {
      counts[ev.parishId] = (counts[ev.parishId] ?? 0) + 1;
    });
    return counts;
  }, [liveEvents]);

  const distanceByParishId = useMemo(() => {
    const map: Record<string, number> = {};
    if (!userCoords) return map;
    PARISHES.forEach((p) => {
      map[p.id] = distanceMiles(userCoords, { lat: p.lat, lng: p.lng });
    });
    return map;
  }, [userCoords]);

  const activeParishFilterCount =
    (filterDiocese !== 'all' ? 1 : 0) +
    (filterCountry !== 'all' ? 1 : 0) +
    (filterHasEvents ? 1 : 0) +
    (filterHasWebsite ? 1 : 0) +
    (filterHasSocial ? 1 : 0) +
    (filterHasCalendar ? 1 : 0);

  const resetParishFilters = () => {
    setFilterDiocese('all');
    setFilterCountry('all');
    setFilterHasEvents(false);
    setFilterHasWebsite(false);
    setFilterHasSocial(false);
    setFilterHasCalendar(false);
  };

  const filteredParishes = useMemo(() => {
    const q = parishQuery.trim().toLowerCase();
    return PARISHES.filter((p) => {
      if (filterDiocese !== 'all' && p.diocese !== filterDiocese) return false;
      if (filterCountry !== 'all' && p.country !== filterCountry) return false;
      if (filterHasEvents && !(eventCountByParish[p.id] > 0)) return false;
      if (filterHasWebsite && !p.website) return false;
      if (filterHasSocial && !p.facebook && !p.instagram) return false;
      if (filterHasCalendar && !p.calendarUrl && !p.eventsUrl) return false;
      if (!q) return true;
      return (
        p.name.en.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.region.toLowerCase().includes(q) ||
        p.address.toLowerCase().includes(q)
      );
    }).sort((a, b) => {
      if (userCoords) {
        const da = distanceByParishId[a.id] ?? Number.POSITIVE_INFINITY;
        const db = distanceByParishId[b.id] ?? Number.POSITIVE_INFINITY;
        if (da !== db) return da - db;
      }
      return a.name.en.localeCompare(b.name.en);
    });
  }, [
    parishQuery,
    filterDiocese,
    filterCountry,
    filterHasEvents,
    filterHasWebsite,
    filterHasSocial,
    filterHasCalendar,
    eventCountByParish,
    userCoords,
    distanceByParishId,
  ]);

  const selectedParish = selectedParishId ? parishById[selectedParishId] ?? null : null;
  const activeParish = activeEvent ? parishById[activeEvent.parishId] ?? null : null;

  const filteredEvents = useMemo(() => {
    const savedSet = new Set(savedEvents ?? []);
    const q = eventQuery.trim().toLowerCase();
    const fromTime = /^\d{4}-\d{2}-\d{2}$/.test(eventDateFrom.trim())
      ? new Date(`${eventDateFrom.trim()}T00:00:00`).getTime()
      : null;
    const toTime = /^\d{4}-\d{2}-\d{2}$/.test(eventDateTo.trim())
      ? new Date(`${eventDateTo.trim()}T23:59:59`).getTime()
      : null;

    return [...liveEvents]
      .filter((ev) => {
        if (viewFilter === 'saved' && !savedSet.has(ev.id)) return false;
        const p = parishById[ev.parishId];
        if (eventFilterDiocese !== 'all' && p?.diocese !== eventFilterDiocese) return false;
        if (eventFilterCountry !== 'all' && p?.country !== eventFilterCountry) return false;
        if (
          eventFilterCategory.length > 0 &&
          !eventFilterCategory.some((cat) => matchesEventCategory(ev, cat))
        ) {
          return false;
        }
        const evTime = new Date(ev.startIso).getTime();
        if (fromTime !== null && evTime < fromTime) return false;
        if (toTime !== null && evTime > toTime) return false;
        if (!q) return true;
        return (
          ev.title.en.toLowerCase().includes(q) ||
          ev.title.sr.toLowerCase().includes(q) ||
          ev.description.en.toLowerCase().includes(q) ||
          ev.description.sr.toLowerCase().includes(q) ||
          ev.sourceLabel.toLowerCase().includes(q) ||
          (p?.name.en.toLowerCase().includes(q) ?? false) ||
          (p?.city.toLowerCase().includes(q) ?? false) ||
          (p?.region.toLowerCase().includes(q) ?? false)
        );
      })
      .sort((a, b) => {
        const diff = new Date(a.startIso).getTime() - new Date(b.startIso).getTime();
        if (diff !== 0) return diff;
        if (userCoords) {
          const da = distanceByParishId[a.parishId] ?? Number.POSITIVE_INFINITY;
          const db = distanceByParishId[b.parishId] ?? Number.POSITIVE_INFINITY;
          return da - db;
        }
        return 0;
      });
  }, [
    liveEvents,
    viewFilter,
    savedEvents,
    userCoords,
    distanceByParishId,
    parishById,
    eventQuery,
    eventFilterDiocese,
    eventFilterCountry,
    eventFilterCategory,
    eventDateFrom,
    eventDateTo,
  ]);

  const savedCount = (savedEvents ?? []).length;

  return (
    <View style={[styles.screen, { backgroundColor: theme.bg }]}>
      {/* Top Half (or Full Screen) Interactive Themed Map */}
      <View
        style={isFullscreen ? styles.mapFullscreen : styles.mapHalf}
        pointerEvents={churchEventsSheetOpen || Boolean(activeEvent) ? 'none' : 'auto'}
      >
        <ChurchMapView
          parishes={PARISHES}
          selectedParishId={selectedParishId}
          onSelectParish={(id) => {
            if (id === null && (churchEventsSheetOpen || Boolean(activeEvent))) return;
            setSelectedParishId(id);
            if (!isFullscreen && id) {
              setChurchEventsSheetOpen(true);
            }
          }}
          isFullscreen={isFullscreen}
          onToggleFullscreen={() => setIsFullscreen((v) => !v)}
        />
      </View>

      {/* Floating bottom parish pill as a sibling outside WebView so Android never delays touches */}
      {isFullscreen && selectedParish && (
        <View
          collapsable={false}
          style={[
            styles.fullscreenParishPill,
            {
              backgroundColor: theme.surface + 'F2',
              borderColor: theme.goldBorder,
            },
            theme.cardShadow,
          ]}
        >
          <View style={{ flex: 1, gap: 3 }}>
            <Text style={[styles.fullscreenPillTitle, { color: theme.textPrimary }]} numberOfLines={2}>
              {t(selectedParish.name)}
            </Text>
            <Text style={[styles.fullscreenPillSub, { color: theme.textSecondary }]} numberOfLines={1}>
              {selectedParish.address}
            </Text>
            {(distanceByParishId[selectedParish.id] !== undefined ||
              (eventCountByParish[selectedParish.id] ?? 0) > 0) && (
              <Text style={[styles.fullscreenPillSub, { color: theme.gold }]} numberOfLines={1}>
                {[
                  distanceByParishId[selectedParish.id] !== undefined
                    ? formatDistance(distanceByParishId[selectedParish.id])
                    : null,
                  (eventCountByParish[selectedParish.id] ?? 0) > 0
                    ? `${eventCountByParish[selectedParish.id]} ${t({
                        sr: 'дог.',
                        en: eventCountByParish[selectedParish.id] === 1 ? 'event' : 'events',
                      })}`
                    : null,
                ]
                  .filter(Boolean)
                  .join(' • ')}
              </Text>
            )}
          </View>
          <Pressable
            hitSlop={10}
            onPress={() => setChurchEventsSheetOpen(true)}
            style={[styles.fullscreenPillBtn, { backgroundColor: theme.gold }]}
          >
            <Text numberOfLines={1} style={styles.fullscreenPillBtnText}>
              {t({ sr: 'Догађаји ›', en: 'See Events ›' })}
            </Text>
          </Pressable>
        </View>
      )}

      {/* Bottom Half: Filter Bar + Events List */}
      {!isFullscreen && (
        <View style={styles.eventsPane}>
          {/* Section Buttons matching Prayers tab: Upcoming | Parishes | Bookmark Ribbon */}
          <View style={styles.sectionButtonsRow}>
            <Pressable
              onPress={() => setViewFilter('all')}
              style={[
                styles.sectionMainBtn,
                {
                  backgroundColor: viewFilter === 'all' ? theme.goldSoft : theme.surface,
                  borderColor: viewFilter === 'all' ? theme.gold : theme.border,
                },
              ]}
            >
              <Text
                numberOfLines={1}
                style={[styles.sectionMainBtnText, { color: viewFilter === 'all' ? theme.gold : theme.textSecondary }]}
              >
                {t({ sr: 'Догађаји', en: 'Events' })}
              </Text>
            </Pressable>

            <Pressable
              onPress={() => setViewFilter('parishes')}
              style={[
                styles.sectionMainBtn,
                {
                  backgroundColor: viewFilter === 'parishes' ? theme.goldSoft : theme.surface,
                  borderColor: viewFilter === 'parishes' ? theme.gold : theme.border,
                },
              ]}
            >
              <Text
                numberOfLines={1}
                style={[styles.sectionMainBtnText, { color: viewFilter === 'parishes' ? theme.gold : theme.textSecondary }]}
              >
                {t({ sr: 'Парохије', en: 'Parishes' })}
              </Text>
            </Pressable>

            <Pressable
              onPress={() => setViewFilter(viewFilter === 'saved' ? 'all' : 'saved')}
              style={[
                styles.bookmarkSymbolBtn,
                {
                  backgroundColor: viewFilter === 'saved' ? theme.goldSoft : theme.surface,
                  borderColor: viewFilter === 'saved' ? theme.gold : theme.border,
                },
              ]}
              accessibilityRole="button"
              accessibilityLabel={t({ sr: `Сачувано (${savedCount})`, en: `Saved (${savedCount})` })}
            >
              <BookmarkRibbonIcon
                color={viewFilter === 'saved' ? theme.gold : theme.textSecondary}
                filled={viewFilter === 'saved'}
                size={18}
              />
            </Pressable>
          </View>

          {/* Parishes Directory Search + Filter Bar */}
          {viewFilter === 'parishes' ? (
            <>
              <View style={styles.parishSearchRow}>
                <View style={[styles.parishSearchBox, { backgroundColor: theme.surface, borderColor: theme.border }]}>
                  <TextInput
                    value={parishQuery}
                    onChangeText={setParishQuery}
                    placeholder={t({ sr: 'Претражи парохију, град...', en: 'Search parish, city, state...' })}
                    placeholderTextColor={theme.textMuted}
                    style={[styles.parishSearchInput, { color: theme.textPrimary }]}
                  />
                  {parishQuery.length > 0 && (
                    <Pressable onPress={() => setParishQuery('')} hitSlop={8}>
                      <Text style={{ color: theme.textSecondary, fontSize: 16 }}>×</Text>
                    </Pressable>
                  )}
                </View>

                <Pressable
                  onPress={() => setParishFilterOpen(true)}
                  style={[
                    styles.parishFilterBtn,
                    {
                      backgroundColor: activeParishFilterCount > 0 ? theme.goldSoft : theme.surface,
                      borderColor: activeParishFilterCount > 0 ? theme.gold : theme.border,
                    },
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel="Filter parishes"
                >
                  <FilterIcon color={activeParishFilterCount > 0 ? theme.gold : theme.textSecondary} size={18} />
                  {activeParishFilterCount > 0 && (
                    <View style={[styles.filterBadgeDot, { backgroundColor: theme.gold }]}>
                      <Text style={styles.filterBadgeDotText}>{activeParishFilterCount}</Text>
                    </View>
                  )}
                </Pressable>
              </View>

              <FlatList
                data={filteredParishes}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
                ListEmptyComponent={
                  <View style={styles.emptyWrap}>
                    <Text style={[styles.emptyText, { color: theme.textMuted }]}>
                      {t({ sr: 'Нема резултата', en: 'No results' })}
                    </Text>
                  </View>
                }
                renderItem={({ item: p }) => {
                  const evCount = eventCountByParish[p.id] ?? 0;
                  return (
                    <Pressable
                      onPress={() => {
                        setSelectedParishId(p.id);
                        setChurchEventsSheetOpen(true);
                      }}
                      style={[
                        styles.eventCard,
                        {
                          backgroundColor: theme.surface,
                          borderColor: p.id === selectedParishId ? theme.gold : theme.border,
                        },
                      ]}
                    >
                      <View style={styles.eventTopRow}>
                        <Text style={[styles.eventDate, { color: theme.gold }]} numberOfLines={1}>
                          {p.city}, {p.region}
                        </Text>
                        <View style={styles.cardBadgesRow}>
                          {distanceByParishId[p.id] !== undefined && (
                            <View style={[styles.sourcePill, { backgroundColor: theme.bg, borderColor: theme.border }]}>
                              <Text numberOfLines={1} style={[styles.sourcePillText, { color: theme.textSecondary }]}>
                                {formatDistance(distanceByParishId[p.id])}
                              </Text>
                            </View>
                          )}
                          {evCount > 0 && (
                            <View style={[styles.sourcePill, { backgroundColor: theme.goldSoft, borderColor: theme.goldBorder }]}>
                              <Text numberOfLines={1} style={[styles.sourcePillText, { color: theme.gold }]}>
                                {evCount} {t({ sr: 'дог.', en: evCount === 1 ? 'event' : 'events' })}
                              </Text>
                            </View>
                          )}
                        </View>
                      </View>
                      <Text style={[styles.eventTitle, { color: theme.textPrimary }]} numberOfLines={2}>
                        {t(p.name)}
                      </Text>
                      <Text style={[styles.eventParish, { color: theme.textSecondary }]} numberOfLines={1}>
                        {t(DIOCESE_LABELS[p.diocese])}
                      </Text>
                    </Pressable>
                  );
                }}
              />
            </>
          ) : (
            <>
              <View style={styles.parishSearchRow}>
                <View style={[styles.parishSearchBox, { backgroundColor: theme.surface, borderColor: theme.border }]}>
                  <TextInput
                    value={eventQuery}
                    onChangeText={setEventQuery}
                    placeholder={t({ sr: 'Претражи догађај, град...', en: 'Search events, keywords, city...' })}
                    placeholderTextColor={theme.textMuted}
                    style={[styles.parishSearchInput, { color: theme.textPrimary }]}
                  />
                  {eventQuery.length > 0 && (
                    <Pressable onPress={() => setEventQuery('')} hitSlop={8}>
                      <Text style={{ color: theme.textSecondary, fontSize: 16 }}>×</Text>
                    </Pressable>
                  )}
                </View>

                <Pressable
                  onPress={() => setEventFilterOpen(true)}
                  style={[
                    styles.parishFilterBtn,
                    {
                      backgroundColor: activeEventFilterCount > 0 ? theme.goldSoft : theme.surface,
                      borderColor: activeEventFilterCount > 0 ? theme.gold : theme.border,
                    },
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel="Filter events"
                >
                  <FilterIcon color={activeEventFilterCount > 0 ? theme.gold : theme.textSecondary} size={18} />
                  {activeEventFilterCount > 0 && (
                    <View style={[styles.filterBadgeDot, { backgroundColor: theme.gold }]}>
                      <Text style={styles.filterBadgeDotText}>{activeEventFilterCount}</Text>
                    </View>
                  )}
                </Pressable>
              </View>

          {/* Events List */}
          <FlatList
            data={filteredEvents}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <View style={styles.emptyWrap}>
                <Text style={[styles.emptyText, { color: theme.textMuted }]}>
                  {viewFilter === 'saved'
                    ? t({ sr: 'Нема сачуваних догађаја', en: 'No saved events yet' })
                    : t({ sr: 'Нема резултата', en: 'No results' })}
                </Text>
              </View>
            }
            renderItem={({ item: ev }) => {
              const parish = parishById[ev.parishId];
              const isSaved = (savedEvents ?? []).includes(ev.id);
              return (
                <Pressable
                  onPress={() => setActiveEvent(ev)}
                  style={[styles.eventCard, { backgroundColor: theme.surface, borderColor: theme.border }]}
                >
                  <View style={styles.eventTopRow}>
                    <Text style={[styles.eventDate, { color: theme.gold }]} numberOfLines={1}>
                      {formatEventDate(ev.startIso)}
                    </Text>
                    {isSaved && viewFilter !== 'saved' && (
                      <BookmarkRibbonIcon color={theme.gold} filled size={15} />
                    )}
                  </View>

                  <Text style={[styles.eventTitle, { color: theme.textPrimary }]} numberOfLines={2}>
                    {formatEventBi(ev.title, script)}
                  </Text>

                  {parish && (
                    <Text style={[styles.eventParish, { color: theme.textSecondary }]} numberOfLines={1}>
                      {t(parish.name)} • {parish.city}, {parish.region}
                    </Text>
                  )}

                  <View style={[styles.cardBadgesRow, { marginTop: 4 }]}>
                    <View style={[styles.sourcePill, { backgroundColor: theme.bg, borderColor: theme.border }]}>
                      <Text numberOfLines={1} style={[styles.sourcePillText, { color: theme.textSecondary }]}>
                        {t(SOURCE_LABELS[ev.sourceType])}
                      </Text>
                    </View>
                    {distanceByParishId[ev.parishId] !== undefined && (
                      <View style={[styles.sourcePill, { backgroundColor: theme.goldSoft, borderColor: theme.goldBorder }]}>
                        <Text numberOfLines={1} style={[styles.sourcePillText, { color: theme.gold }]}>
                          {formatDistance(distanceByParishId[ev.parishId])}
                        </Text>
                      </View>
                    )}
                  </View>
                </Pressable>
              );
            }}
          />
            </>
          )}
        </View>
      )}

      {/* In-Map Church Events Bottom Sheet (inline overlay avoids Android Modal/WebView stalls) */}
      <BottomSheet
        inline
        visible={churchEventsSheetOpen && Boolean(selectedParish)}
        onClose={() => setChurchEventsSheetOpen(false)}
      >
        {selectedParish && (
          <View style={styles.sheetBody}>
            <Text style={[styles.sheetEyebrow, { color: theme.gold }]}>
              {t(DIOCESE_LABELS[selectedParish.diocese])}
            </Text>
            <Text style={[styles.sheetTitle, { color: theme.textPrimary }]}>
              {t(selectedParish.name)}
            </Text>
            <Text style={[styles.sheetAddress, { color: theme.textSecondary }]}>
              {selectedParish.address}
            </Text>

            <ParishLinksGrid parish={selectedParish} theme={theme} t={t} />

            <ScrollView
              style={styles.sheetEventsScroll}
              contentContainerStyle={styles.sheetEventsScrollContent}
              showsVerticalScrollIndicator={true}
              nestedScrollEnabled={true}
            >
              {(() => {
                const parishEvents = liveEvents
                  .filter((ev) => ev.parishId === selectedParish.id)
                  .sort((a, b) => new Date(a.startIso).getTime() - new Date(b.startIso).getTime());
                if (parishEvents.length === 0) {
                  return (
                    <View style={styles.emptyWrap}>
                      <Text style={[styles.emptyText, { color: theme.textMuted }]}>
                        {t({ sr: 'Нема догађаја на овој локацији', en: 'No events at this location' })}
                      </Text>
                    </View>
                  );
                }
                return parishEvents.map((ev) => (
                  <Pressable
                    key={ev.id}
                    onPress={() => {
                      setChurchEventsSheetOpen(false);
                      setActiveEvent(ev);
                    }}
                    style={[styles.eventCard, { backgroundColor: theme.bg, borderColor: theme.border }]}
                  >
                    <Text style={[styles.eventDate, { color: theme.gold }]} numberOfLines={1}>
                      {formatEventDate(ev.startIso)}
                    </Text>
                    <Text style={[styles.eventTitle, { color: theme.textPrimary }]} numberOfLines={2}>
                      {formatEventBi(ev.title, script)}
                    </Text>
                  </Pressable>
                ));
              })()}
            </ScrollView>

            <Pressable
              onPress={() => setChurchEventsSheetOpen(false)}
              style={[styles.primaryBtn, { backgroundColor: theme.gold }]}
            >
              <Text numberOfLines={1} style={styles.primaryBtnText}>
                {t({ sr: 'Затвори', en: 'Close' })}
              </Text>
            </Pressable>
          </View>
        )}
      </BottomSheet>

      {/* Events Filter Sheet */}
      <BottomSheet visible={eventFilterOpen} onClose={() => setEventFilterOpen(false)}>
        <Text style={[styles.sheetTitle, { color: theme.textPrimary }]}>
          {t({ sr: 'Филтери догађаја', en: 'Filter Events' })}
        </Text>

        {/* 1. Date Range */}
        <View style={styles.filterSection}>
          <Text style={[styles.filterSectionLabel, { color: theme.textSecondary }]}>
            {t({ sr: 'ДАТУМ / ПЕРИОД', en: 'DATE RANGE' })}
          </Text>
          <View style={styles.filterChipWrap}>
            {(
              [
                { key: 'any', sr: 'Било кад', en: 'Any' },
                { key: '7d', sr: '7 дана', en: '7 Days' },
                { key: '30d', sr: '30 дана', en: '30 Days' },
                { key: '90d', sr: '90 дана', en: '90 Days' },
                { key: 'custom', sr: 'Избор', en: 'Custom' },
              ] as { key: DateRangePreset; sr: string; en: string }[]
            ).map((opt) => {
              const active = eventDatePreset === opt.key;
              return (
                <Pressable
                  key={opt.key}
                  onPress={() => applyDatePreset(opt.key)}
                  style={[
                    styles.modalFilterChip,
                    {
                      backgroundColor: active ? theme.goldSoft : theme.bg,
                      borderColor: active ? theme.gold : theme.border,
                    },
                  ]}
                >
                  <Text
                    numberOfLines={1}
                    style={[styles.modalFilterChipText, { color: active ? theme.gold : theme.textSecondary }]}
                  >
                    {t({ sr: opt.sr, en: opt.en })}
                  </Text>
                </Pressable>
              );
            })}
          </View>
          <View style={styles.dateRangeRow}>
            <View style={[styles.dateInputBox, { backgroundColor: theme.bg, borderColor: theme.border }]}>
              <Text style={[styles.dateInputLabel, { color: theme.textMuted }]}>
                {t({ sr: 'Од', en: 'From' })}
              </Text>
              <TextInput
                value={eventDateFrom}
                onChangeText={(v) => {
                  setEventDatePreset('custom');
                  setEventDateFrom(v);
                }}
                placeholder="YYYY-MM-DD"
                placeholderTextColor={theme.textMuted}
                style={[styles.dateInput, { color: theme.textPrimary }]}
              />
            </View>
            <View style={[styles.dateInputBox, { backgroundColor: theme.bg, borderColor: theme.border }]}>
              <Text style={[styles.dateInputLabel, { color: theme.textMuted }]}>
                {t({ sr: 'До', en: 'To' })}
              </Text>
              <TextInput
                value={eventDateTo}
                onChangeText={(v) => {
                  setEventDatePreset('custom');
                  setEventDateTo(v);
                }}
                placeholder="YYYY-MM-DD"
                placeholderTextColor={theme.textMuted}
                style={[styles.dateInput, { color: theme.textPrimary }]}
              />
            </View>
          </View>
        </View>

        {/* 2. Country (auto-syncs Diocese) */}
        <View style={styles.filterSection}>
          <Text style={[styles.filterSectionLabel, { color: theme.textSecondary }]}>
            {t({ sr: 'ДРЖАВА', en: 'COUNTRY' })}
          </Text>
          <View style={styles.filterChipWrap}>
            {(
              [
                { key: 'all', label: t({ sr: 'Све', en: 'All' }) },
                { key: 'US', label: 'USA' },
                { key: 'CA', label: 'Canada' },
              ] as const
            ).map((opt) => {
              const active = eventFilterCountry === opt.key;
              return (
                <Pressable
                  key={opt.key}
                  onPress={() => {
                    setEventFilterCountry(opt.key);
                    if (opt.key === 'CA') {
                      setEventFilterDiocese('canada');
                    } else {
                      setEventFilterDiocese('all');
                    }
                  }}
                  style={[
                    styles.modalFilterChip,
                    {
                      backgroundColor: active ? theme.goldSoft : theme.bg,
                      borderColor: active ? theme.gold : theme.border,
                    },
                  ]}
                >
                  <Text
                    numberOfLines={1}
                    style={[styles.modalFilterChipText, { color: active ? theme.gold : theme.textSecondary }]}
                  >
                    {opt.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* 3. Diocese */}
        <View style={styles.filterSection}>
          <Text style={[styles.filterSectionLabel, { color: theme.textSecondary }]}>
            {t({ sr: 'ЕПАРХИЈА', en: 'DIOCESE' })}
          </Text>
          <View style={styles.filterChipWrap}>
            {DIOCESE_CHIPS.map((opt) => {
              const active =
                opt.key === 'all'
                  ? eventFilterDiocese === 'all' && eventFilterCountry === 'all'
                  : eventFilterDiocese === opt.key ||
                    (eventFilterCountry === 'US' &&
                      eventFilterDiocese === 'all' &&
                      (opt.key === 'east' || opt.key === 'midwest' || opt.key === 'west'));
              return (
                <Pressable
                  key={opt.key}
                  onPress={() => {
                    setEventFilterDiocese(opt.key);
                    if (opt.key === 'canada') {
                      setEventFilterCountry('CA');
                    } else if (opt.key === 'east' || opt.key === 'midwest' || opt.key === 'west') {
                      setEventFilterCountry('US');
                    } else {
                      setEventFilterCountry('all');
                    }
                  }}
                  style={[
                    styles.modalFilterChip,
                    {
                      backgroundColor: active ? theme.goldSoft : theme.bg,
                      borderColor: active ? theme.gold : theme.border,
                    },
                  ]}
                >
                  <Text
                    numberOfLines={1}
                    style={[styles.modalFilterChipText, { color: active ? theme.gold : theme.textSecondary }]}
                  >
                    {t({ sr: opt.sr, en: opt.en })}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* 4. Category */}
        <View style={styles.filterSection}>
          <Text style={[styles.filterSectionLabel, { color: theme.textSecondary }]}>
            {t({ sr: 'КАТЕГОРИЈА', en: 'CATEGORY' })}
          </Text>
          <View style={styles.filterChipWrap}>
            {EVENT_CATEGORY_CHIPS.map((opt) => {
              const active =
                opt.key === 'all'
                  ? eventFilterCategory.length === 0
                  : eventFilterCategory.includes(opt.key);
              return (
                <Pressable
                  key={opt.key}
                  onPress={() => toggleEventCategory(opt.key)}
                  style={[
                    styles.modalFilterChip,
                    {
                      backgroundColor: active ? theme.goldSoft : theme.bg,
                      borderColor: active ? theme.gold : theme.border,
                    },
                  ]}
                >
                  <Text
                    numberOfLines={1}
                    style={[styles.modalFilterChipText, { color: active ? theme.gold : theme.textSecondary }]}
                  >
                    {t({ sr: opt.sr, en: opt.en })}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.actionRow}>
          <Pressable
            onPress={resetEventFilters}
            style={[styles.modalSecondaryBtn, { backgroundColor: theme.bg, borderColor: theme.border }]}
          >
            <Text numberOfLines={1} style={[styles.actionBtnText, { color: theme.textPrimary }]}>
              {t({ sr: 'Поништи', en: 'Reset' })}
            </Text>
          </Pressable>
          <Pressable
            onPress={() => setEventFilterOpen(false)}
            style={[styles.modalApplyBtn, { backgroundColor: theme.gold }]}
          >
            <Text numberOfLines={1} style={styles.primaryBtnText}>
              {t({
                sr: `Прикажи (${filteredEvents.length})`,
                en: `Show (${filteredEvents.length})`,
              })}
            </Text>
          </Pressable>
        </View>
      </BottomSheet>

      {/* Parish Directory Filter Sheet */}
      <BottomSheet visible={parishFilterOpen} onClose={() => setParishFilterOpen(false)}>
        <Text style={[styles.sheetTitle, { color: theme.textPrimary }]}>
          {t({ sr: 'Филтери парохија', en: 'Filter Parishes' })}
        </Text>

        {/* 1. Country (auto-syncs Diocese) */}
        <View style={styles.filterSection}>
          <Text style={[styles.filterSectionLabel, { color: theme.textSecondary }]}>
            {t({ sr: 'ДРЖАВА', en: 'COUNTRY' })}
          </Text>
          <View style={styles.filterChipWrap}>
            {(
              [
                { key: 'all', label: t({ sr: 'Све', en: 'All' }) },
                { key: 'US', label: 'USA' },
                { key: 'CA', label: 'Canada' },
              ] as const
            ).map((opt) => {
              const active = filterCountry === opt.key;
              return (
                <Pressable
                  key={opt.key}
                  onPress={() => {
                    setFilterCountry(opt.key);
                    if (opt.key === 'CA') {
                      setFilterDiocese('canada');
                    } else {
                      setFilterDiocese('all');
                    }
                  }}
                  style={[
                    styles.modalFilterChip,
                    {
                      backgroundColor: active ? theme.goldSoft : theme.bg,
                      borderColor: active ? theme.gold : theme.border,
                    },
                  ]}
                >
                  <Text numberOfLines={1} style={[styles.modalFilterChipText, { color: active ? theme.gold : theme.textSecondary }]}>
                    {opt.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* 2. Diocese */}
        <View style={styles.filterSection}>
          <Text style={[styles.filterSectionLabel, { color: theme.textSecondary }]}>
            {t({ sr: 'ЕПАРХИЈА', en: 'DIOCESE' })}
          </Text>
          <View style={styles.filterChipWrap}>
            {DIOCESE_CHIPS.map((opt) => {
              const active =
                opt.key === 'all'
                  ? filterDiocese === 'all' && filterCountry === 'all'
                  : filterDiocese === opt.key ||
                    (filterCountry === 'US' &&
                      filterDiocese === 'all' &&
                      (opt.key === 'east' || opt.key === 'midwest' || opt.key === 'west'));
              return (
                <Pressable
                  key={opt.key}
                  onPress={() => {
                    setFilterDiocese(opt.key);
                    if (opt.key === 'canada') {
                      setFilterCountry('CA');
                    } else if (opt.key === 'east' || opt.key === 'midwest' || opt.key === 'west') {
                      setFilterCountry('US');
                    } else {
                      setFilterCountry('all');
                    }
                  }}
                  style={[
                    styles.modalFilterChip,
                    {
                      backgroundColor: active ? theme.goldSoft : theme.bg,
                      borderColor: active ? theme.gold : theme.border,
                    },
                  ]}
                >
                  <Text numberOfLines={1} style={[styles.modalFilterChipText, { color: active ? theme.gold : theme.textSecondary }]}>
                    {t({ sr: opt.sr, en: opt.en })}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={styles.filterSection}>
          <Text style={[styles.filterSectionLabel, { color: theme.textSecondary }]}>
            {t({ sr: 'ДОСТУПНИ ПОДАЦИ', en: 'HAS' })}
          </Text>
          <View style={styles.filterChipWrap}>
            {[
              { active: filterHasEvents, toggle: () => setFilterHasEvents((v) => !v), label: t({ sr: 'Догађаји', en: 'Upcoming Events' }) },
              { active: filterHasWebsite, toggle: () => setFilterHasWebsite((v) => !v), label: t({ sr: 'Сајт', en: 'Website' }) },
              { active: filterHasSocial, toggle: () => setFilterHasSocial((v) => !v), label: 'Facebook / IG' },
              { active: filterHasCalendar, toggle: () => setFilterHasCalendar((v) => !v), label: t({ sr: 'Календар', en: 'Calendar Feed' }) },
            ].map((opt, idx) => (
              <Pressable
                key={idx}
                onPress={opt.toggle}
                style={[
                  styles.modalFilterChip,
                  {
                    backgroundColor: opt.active ? theme.goldSoft : theme.bg,
                    borderColor: opt.active ? theme.gold : theme.border,
                  },
                ]}
              >
                <Text numberOfLines={1} style={[styles.modalFilterChipText, { color: opt.active ? theme.gold : theme.textSecondary }]}>
                  {opt.label}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.actionRow}>
          <Pressable
            onPress={resetParishFilters}
            style={[styles.modalSecondaryBtn, { backgroundColor: theme.bg, borderColor: theme.border }]}
          >
            <Text numberOfLines={1} style={[styles.actionBtnText, { color: theme.textPrimary }]}>
              {t({ sr: 'Поништи', en: 'Reset' })}
            </Text>
          </Pressable>
          <Pressable
            onPress={() => setParishFilterOpen(false)}
            style={[styles.modalApplyBtn, { backgroundColor: theme.gold }]}
          >
            <Text numberOfLines={1} style={styles.primaryBtnText}>
              {t({
                sr: `Прикажи (${filteredParishes.length})`,
                en: `Show (${filteredParishes.length})`,
              })}
            </Text>
          </Pressable>
        </View>
      </BottomSheet>

      {/* Event Details Unified Bottom Sheet */}
      <BottomSheet
        inline
        visible={Boolean(activeEvent && activeParish)}
        onClose={() => setActiveEvent(null)}
      >
        {activeEvent && activeParish && (
          <View style={styles.sheetBody}>
            <Text style={[styles.sheetEyebrow, { color: theme.gold }]}>
              {t(DIOCESE_LABELS[activeParish.diocese])}
            </Text>
            <Text style={[styles.sheetTitle, { color: theme.textPrimary }]}>
              {formatEventBi(activeEvent.title, script)}
            </Text>
            <Text style={[styles.sheetMeta, { color: theme.gold }]}>
              {formatEventDate(activeEvent.startIso)}
            </Text>
            <Pressable
              onPress={() => {
                setSelectedParishId(activeParish.id);
                setActiveEvent(null);
                setChurchEventsSheetOpen(true);
              }}
              style={[styles.sheetChurchBtn, { backgroundColor: theme.bg, borderColor: theme.border }]}
            >
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={[styles.sheetChurch, { color: theme.textPrimary }]}>
                  {t(activeParish.name)}
                </Text>
                <Text style={[styles.sheetAddress, { color: theme.textSecondary }]}>
                  {activeParish.address}
                </Text>
              </View>
              <Text style={[styles.sheetChurchArrow, { color: theme.gold }]}>›</Text>
            </Pressable>
            <Text style={[styles.sheetDesc, { color: theme.textSecondary }]}>
              {formatEventBi(activeEvent.description, script)}
            </Text>

            {/* Clickable Source Link */}
            <Pressable
              onPress={() => Linking.openURL(activeEvent.sourceUrl).catch(() => {})}
              style={[styles.sourceLinkBtn, { backgroundColor: theme.bg, borderColor: theme.border }]}
            >
              <Text numberOfLines={1} style={[styles.sourceLinkText, { color: theme.gold }]}>
                {t({ sr: 'Извор', en: 'Source' })}: {activeEvent.sourceLabel} ↗
              </Text>
            </Pressable>

            {/* Action Grid: Save | Directions | Share */}
            <View style={styles.actionRow}>
              <Pressable
                onPress={() => toggleSavedEvent(activeEvent.id)}
                style={[
                  styles.actionBtn,
                  {
                    backgroundColor: (savedEvents ?? []).includes(activeEvent.id)
                      ? theme.goldSoft
                      : theme.bg,
                    borderColor: (savedEvents ?? []).includes(activeEvent.id)
                      ? theme.gold
                      : theme.border,
                  },
                ]}
              >
                <BookmarkRibbonIcon
                  color={(savedEvents ?? []).includes(activeEvent.id) ? theme.gold : theme.textPrimary}
                  filled={(savedEvents ?? []).includes(activeEvent.id)}
                  size={15}
                />
                <Text
                  numberOfLines={1}
                  style={[
                    styles.actionBtnText,
                    {
                      color: (savedEvents ?? []).includes(activeEvent.id)
                        ? theme.gold
                        : theme.textPrimary,
                    },
                  ]}
                >
                  {(savedEvents ?? []).includes(activeEvent.id)
                    ? t({ sr: 'Сачувано', en: 'Saved' })
                    : t({ sr: 'Сачувај', en: 'Save' })}
                </Text>
              </Pressable>

              <Pressable
                onPress={() => openParishDirections(activeParish)}
                style={[styles.actionBtn, { backgroundColor: theme.bg, borderColor: theme.border }]}
              >
                <DirectionsIcon color={theme.textPrimary} size={15} />
                <Text numberOfLines={1} style={[styles.actionBtnText, { color: theme.textPrimary }]}>
                  {t({ sr: 'Путања', en: 'Directions' })}
                </Text>
              </Pressable>

              <Pressable
                onPress={() =>
                  shareParishEvent(
                    activeEvent,
                    activeParish,
                    formatEventBi(activeEvent.title, script),
                    formatEventBi(activeEvent.description, script),
                    t(activeParish.name),
                  )
                }
                style={[styles.actionBtn, { backgroundColor: theme.bg, borderColor: theme.border }]}
              >
                <ShareSmallIcon color={theme.textPrimary} size={14} />
                <Text numberOfLines={1} style={[styles.actionBtnText, { color: theme.textPrimary }]}>
                  {t({ sr: 'Подели', en: 'Share' })}
                </Text>
              </Pressable>
            </View>

            {/* Primary Add to Calendar Pill */}
            <Pressable
              onPress={() =>
                addParishEventToCalendar(
                  activeEvent,
                  activeParish,
                  formatEventBi(activeEvent.title, script),
                  formatEventBi(activeEvent.description, script),
                  t(activeParish.name),
                )
              }
              style={[styles.primaryBtn, { backgroundColor: theme.gold }]}
            >
              <Svg width={18} height={18} viewBox="0 0 24 24" fill="none">
                <Rect x="3.5" y="5" width="17" height="15.5" rx="2.5" stroke="#121214" strokeWidth={2} />
                <Path
                  d="M8 2.8V6M16 2.8V6M3.5 9.5H20.5M12 12.5V17.5M9.5 15H14.5"
                  stroke="#121214"
                  strokeWidth={2}
                  strokeLinecap="round"
                />
              </Svg>
              <Text numberOfLines={1} style={styles.primaryBtnText}>
                {t({ sr: 'Додај у календар', en: 'Add to Calendar' })}
              </Text>
            </Pressable>
          </View>
        )}
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  mapHalf: { height: '46%' },
  mapFullscreen: { flex: 1 },
  fullscreenParishPill: {
    position: 'absolute',
    left: 12,
    right: 12,
    bottom: 68,
    zIndex: 50,
    elevation: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 13,
    paddingHorizontal: 14,
    borderRadius: 16,
    borderWidth: 1,
  },
  fullscreenPillTitle: {
    fontFamily: FONTS.sansBold,
    fontSize: 14,
    lineHeight: 18,
    includeFontPadding: false,
  },
  parishActionsBlock: {
    gap: 8,
    marginTop: 6,
  },
  linksRowGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
  },
  linkTileBtn: {
    flex: 1,
    minWidth: 70,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingHorizontal: 8,
  },
  linkTileText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 11.5,
    includeFontPadding: false,
  },
  directionsFullBtn: {
    height: 38,
    borderRadius: 10,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  directionsFullText: {
    fontFamily: FONTS.sansBold,
    fontSize: 13,
    includeFontPadding: false,
  },
  fullscreenPillSub: {
    fontFamily: FONTS.sansRegular,
    fontSize: 11.5,
    includeFontPadding: false,
  },
  fullscreenPillBtn: {
    height: 34,
    paddingHorizontal: 12,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullscreenPillBtnText: {
    fontFamily: FONTS.sansBold,
    fontSize: 12.5,
    color: '#121214',
    includeFontPadding: false,
  },
  eventsPane: {
    flex: 1,
    paddingHorizontal: 14,
    paddingTop: 10,
    gap: 8,
  },
  sectionButtonsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionMainBtn: {
    flex: 1,
    height: 42,
    borderRadius: 11,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  sectionMainBtnText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 13,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  bookmarkSymbolBtn: {
    width: 42,
    height: 42,
    borderRadius: 11,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  churchTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  churchDismissBtn: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  churchCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 10,
    borderRadius: 12,
    borderWidth: 1,
  },
  churchName: {
    fontFamily: FONTS.sansBold,
    fontSize: 13.5,
    includeFontPadding: false,
  },
  churchMeta: {
    fontFamily: FONTS.sansRegular,
    fontSize: 11.5,
    includeFontPadding: false,
  },
  churchLinksRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 4,
  },
  miniActionBtn: {
    height: 30,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniActionText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 11.5,
    includeFontPadding: false,
  },
  listContent: {
    gap: 8,
    paddingBottom: 20,
  },
  eventCard: {
    borderRadius: 13,
    borderWidth: 1,
    padding: 12,
    gap: 4,
  },
  eventTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  cardBadgesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  eventDate: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 11.5,
    includeFontPadding: false,
  },
  sourcePill: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
    borderWidth: 1,
  },
  sourcePillText: {
    fontFamily: FONTS.sansMedium,
    fontSize: 10.5,
    includeFontPadding: false,
  },
  eventTitle: {
    fontFamily: FONTS.sansBold,
    fontSize: 14.5,
    includeFontPadding: false,
  },
  eventParish: {
    fontFamily: FONTS.sansRegular,
    fontSize: 12,
    includeFontPadding: false,
  },
  savedBadge: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 11,
    marginTop: 2,
    includeFontPadding: false,
  },
  emptyWrap: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  emptyText: {
    fontFamily: FONTS.sansMedium,
    fontSize: 14,
    includeFontPadding: false,
  },
  sheetBody: {
    gap: 8,
  },
  sheetEventsScroll: {
    maxHeight: 310,
    marginTop: 4,
  },
  sheetEventsScrollContent: {
    gap: 8,
    paddingBottom: 4,
  },
  sheetEyebrow: {
    fontFamily: FONTS.sansBold,
    fontSize: 10.5,
    letterSpacing: 0.7,
    textTransform: 'uppercase',
    includeFontPadding: false,
  },
  sheetTitle: {
    fontFamily: FONTS.sansBold,
    fontSize: 19,
    includeFontPadding: false,
  },
  sheetMeta: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 13,
    includeFontPadding: false,
  },
  sheetChurchBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 10,
    borderRadius: 11,
    borderWidth: 1,
  },
  sheetChurchArrow: {
    fontFamily: FONTS.sansBold,
    fontSize: 22,
    lineHeight: 24,
    includeFontPadding: false,
  },
  sheetChurch: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 14,
    includeFontPadding: false,
  },
  sheetAddress: {
    fontFamily: FONTS.sansRegular,
    fontSize: 12.5,
    includeFontPadding: false,
  },
  sheetDesc: {
    fontFamily: FONTS.sansRegular,
    fontSize: 13.5,
    lineHeight: 19,
    includeFontPadding: false,
  },
  sourceLinkBtn: {
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    marginTop: 2,
  },
  sourceLinkText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 12.5,
    includeFontPadding: false,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 2,
  },
  actionBtn: {
    flex: 1,
    height: 40,
    borderRadius: 11,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 5,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  actionBtnText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 13,
    includeFontPadding: false,
  },
  primaryBtn: {
    height: 46,
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 2,
  },
  primaryBtnText: {
    fontFamily: FONTS.sansBold,
    fontSize: 14,
    color: '#121214',
    includeFontPadding: false,
  },
  parishSearchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  parishSearchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: 40,
    borderRadius: 11,
    borderWidth: 1,
    paddingHorizontal: 12,
    gap: 6,
  },
  parishSearchInput: {
    flex: 1,
    fontFamily: FONTS.sansRegular,
    fontSize: 13.5,
    paddingVertical: 0,
    includeFontPadding: false,
  },
  parishFilterBtn: {
    width: 40,
    height: 40,
    borderRadius: 11,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterBadgeDot: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    paddingHorizontal: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterBadgeDotText: {
    fontFamily: FONTS.sansBold,
    fontSize: 10,
    color: '#121214',
    includeFontPadding: false,
  },
  filterSection: {
    gap: 6,
  },
  filterSectionLabel: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 11,
    letterSpacing: 0.7,
    includeFontPadding: false,
  },
  filterChipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
  },
  modalFilterChip: {
    height: 31,
    paddingHorizontal: 11,
    borderRadius: 999,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalFilterChipText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 12,
    includeFontPadding: false,
  },
  modalSecondaryBtn: {
    height: 44,
    paddingHorizontal: 18,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalApplyBtn: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateRangeRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 2,
  },
  dateInputBox: {
    flex: 1,
    height: 40,
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dateInputLabel: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 11.5,
    includeFontPadding: false,
  },
  dateInput: {
    flex: 1,
    fontFamily: FONTS.sansRegular,
    fontSize: 12.5,
    paddingVertical: 0,
    includeFontPadding: false,
  },
});
