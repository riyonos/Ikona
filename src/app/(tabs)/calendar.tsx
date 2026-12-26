/**
 * Tab 2: Calendar ("Календар")
 *
 * - Focused purely on the Liturgical Calendar and selected day inspection.
 * - Monthly Grid & Monthly List Mode:
 *   - Grid Mode: Uniform 7-column Monday–Sunday grid where every day box has
 *     an identical fixed height and width across all months.
 *   - List Mode: Scrollable list of all days in the month with portrait Saint icons,
 *     top date header (Gregorian red/primary + Julian muted + weekday), saint day name,
 *     subtitle (Rank or secondary sub-mention), and icon-only fasting button.
 *   - Smooth butter-smooth AnimatedAccordion expand/collapse.
 * - Year Selector: Clean dropdown modal picker with quick milestone chips and
 *   scrollable 1920–2100 year grid.
 * - Paschalion Modal: Restructured liturgical overview featuring Orthodox vs Western
 *   Easter, movable feast milestones, all 5 Zadušnice dates, and the 4 Great Fasting Seasons
 *   (Great Lent, Apostles' Fast, Dormition Fast, Nativity Fast) with exact dates and rules.
 */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import Svg, { Line, Path, Rect } from 'react-native-svg';
import { AnimatedAccordion } from '../../components/AnimatedAccordion';
import { BottomSheet } from '../../components/BottomSheet';
import { DaySaintHeroCard } from '../../components/DaySaintHeroCard';
import { FastingGlyph } from '../../components/FastingIcons';
import { OrthodoxCrossIcon } from '../../components/OrthodoxCrossIcon';
import { useApp } from '../../context/AppContext';
import {
  daysInGregorianMonth,
  gregorianToJdn,
  jdnToGregorian,
  jdnToJulian,
  julianToJdn,
  MAX_YEAR,
  MIN_YEAR,
  todayJdn,
  weekday,
} from '../../engine/dates';
import { getDayInfo } from '../../engine/liturgicalDay';
import { comparePascha, keyDates } from '../../engine/paschalion';
import { formatYMD, MONTHS_LONG, MONTHS_SHORT, UI_STRINGS, WEEKDAYS_SHORT } from '../../i18n/strings';
import { SaintIconFrame } from '../../services/IconographyService';
import { FONTS } from '../../theme/theme';

const BookLineIcon: React.FC<{ color: string; size?: number }> = ({ color, size = 16 }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 6C10.2 4.6 7.5 4.2 4.5 5V18.5C7.5 17.7 10.2 18.1 12 19.5C13.8 18.1 16.5 17.7 19.5 18.5V5C16.5 4.2 13.8 4.6 12 6Z"
      stroke={color}
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Line x1="12" y1="6" x2="12" y2="19.5" stroke={color} strokeWidth={1.6} />
  </Svg>
);

const GridModeIcon: React.FC<{ color: string }> = ({ color }) => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Rect x="3.5" y="3.5" width="7" height="7" rx="1.5" stroke={color} strokeWidth={1.8} />
    <Rect x="13.5" y="3.5" width="7" height="7" rx="1.5" stroke={color} strokeWidth={1.8} />
    <Rect x="3.5" y="13.5" width="7" height="7" rx="1.5" stroke={color} strokeWidth={1.8} />
    <Rect x="13.5" y="13.5" width="7" height="7" rx="1.5" stroke={color} strokeWidth={1.8} />
  </Svg>
);

const ListModeIcon: React.FC<{ color: string }> = ({ color }) => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Line x1="4" y1="6.5" x2="20" y2="6.5" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
    <Line x1="4" y1="12" x2="20" y2="12" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
    <Line x1="4" y1="17.5" x2="20" y2="17.5" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
  </Svg>
);

interface CalendarGridCell {
  jdn: number;
  inMonth: boolean;
}

export default function CalendarScreen() {
  const {
    theme,
    script,
    t,
    openFastingSheet,
    mySlavaId,
    openDayDetail,
    taggedSlave,
  } = useApp();

  const today = useMemo(() => todayJdn(), []);
  const todayGreg = useMemo(() => jdnToGregorian(today), [today]);

  const [viewYear, setViewYear] = useState(todayGreg.y);
  const [viewMonth, setViewMonth] = useState(todayGreg.m); // 1-12
  const [calSelectedJdn, setCalSelectedJdn] = useState<number>(today);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [expandedListJdn, setExpandedListJdn] = useState<number | null>(null);

  const [showPaschalion, setShowPaschalion] = useState(false);
  const [showYearModal, setShowYearModal] = useState(false);

  // Month navigation
  const prevMonth = () => {
    if (viewMonth === 1) {
      setViewYear((y) => Math.max(MIN_YEAR, y - 1));
      setViewMonth(12);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 12) {
      setViewYear((y) => Math.min(MAX_YEAR, y + 1));
      setViewMonth(1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const jumpToToday = () => {
    setViewYear(todayGreg.y);
    setViewMonth(todayGreg.m);
    setCalSelectedJdn(today);
  };

  // Uniform 7x6 calendar grid
  const monthWeeks = useMemo<CalendarGridCell[][]>(() => {
    const totalDays = daysInGregorianMonth(viewYear, viewMonth);
    const firstJdn = gregorianToJdn(viewYear, viewMonth, 1);
    const startWd = weekday(firstJdn);
    const leadingEmpty = (startWd + 6) % 7;

    const cells: CalendarGridCell[] = [];
    for (let i = leadingEmpty; i > 0; i--) {
      cells.push({ jdn: firstJdn - i, inMonth: false });
    }
    for (let d = 1; d <= totalDays; d++) {
      cells.push({ jdn: gregorianToJdn(viewYear, viewMonth, d), inMonth: true });
    }
    while (cells.length < 42) {
      const nextJdn = cells[cells.length - 1].jdn + 1;
      cells.push({ jdn: nextJdn, inMonth: false });
    }

    const weeks: CalendarGridCell[][] = [];
    for (let w = 0; w < 6; w++) {
      weeks.push(cells.slice(w * 7, (w + 1) * 7));
    }
    return weeks;
  }, [viewYear, viewMonth]);

  // Days in current month for List view
  const monthJdns = useMemo<number[]>(() => {
    const totalDays = daysInGregorianMonth(viewYear, viewMonth);
    const list: number[] = [];
    for (let d = 1; d <= totalDays; d++) {
      list.push(gregorianToJdn(viewYear, viewMonth, d));
    }
    return list;
  }, [viewYear, viewMonth]);

  const monFirstHeaders = useMemo(() => {
    const res = [];
    for (let i = 1; i <= 6; i++) res.push(WEEKDAYS_SHORT[i]);
    res.push(WEEKDAYS_SHORT[0]);
    return res;
  }, []);

  const selectedInfo = useMemo(() => getDayInfo(calSelectedJdn), [calSelectedJdn]);
  const paschaComp = useMemo(() => comparePascha(viewYear), [viewYear]);
  const movables = useMemo(() => keyDates(viewYear), [viewYear]);

  // 4 Great Fasting Seasons for the Paschalion
  const fastingSeasons = useMemo(() => {
    // 1. Great Lent: Clean Monday (pascha - 48) to Great Saturday (pascha - 1)
    const lentStart = movables.cleanMonday;
    const lentEnd = movables.pascha - 1;
    const lentDays = lentEnd - lentStart + 1;

    // 2. Apostles' Fast: Monday after All Saints (pascha + 57) to day before Petrovdan (petrovdan - 1)
    const petrovdan = movables.petrovdan;
    const apostlesStart = movables.apostlesFastStart;
    const apostlesEnd = petrovdan - 1;
    const apostlesDays = Math.max(0, apostlesEnd - apostlesStart + 1);

    // 3. Dormition Fast: Julian Aug 1 to Aug 14 = Gregorian Aug 14 to Aug 27
    const dormitionStart = julianToJdn(viewYear, 8, 1);
    const dormitionEnd = julianToJdn(viewYear, 8, 14);
    const dormitionDays = dormitionEnd - dormitionStart + 1;

    // 4. Nativity Fast: Julian Nov 15 to Dec 24 = Gregorian Nov 28 to Jan 6
    const nativityStart = julianToJdn(viewYear, 11, 15);
    const nativityEnd = julianToJdn(viewYear, 12, 24);
    const nativityDays = nativityEnd - nativityStart + 1;

    return [
      {
        id: 'veliki-post',
        title: { sr: 'Велики часни пост (Васкршњи)', en: 'Great Lent (Paschal Fast)' },
        startJdn: lentStart,
        endJdn: lentEnd,
        duration: lentDays,
        rule: {
          sr: 'Најстрожи пост: на води/уљу. Риба на Благовести и Цвети. Строги пост на Велики петак.',
          en: 'Strictest fast: oil & water. Fish permitted on Annunciation and Palm Sunday. Strict on Great Friday.',
        },
      },
      {
        id: 'petrovski-post',
        title: { sr: 'Апостолски пост (Петровски)', en: "Apostles' Fast (Petrovski)" },
        startJdn: apostlesStart,
        endJdn: apostlesEnd,
        duration: apostlesDays,
        rule: {
          sr: 'Траје до Петровдана. Риба дозвољена суботом, недељом и о празничним светитељима.',
          en: 'Lasts until Petrovdan. Fish allowed on Saturdays, Sundays, and major feast commemorations.',
        },
      },
      {
        id: 'gospojinski-post',
        title: { sr: 'Госпојински пост', en: 'Dormition Fast' },
        startJdn: dormitionStart,
        endJdn: dormitionEnd,
        duration: dormitionDays,
        rule: {
          sr: 'Строг пост на води и уљу (14 дана). Риба је разрешена на празник Преображења Господњег.',
          en: 'Strict fast on water and oil (14 days). Fish is permitted on the Feast of Transfiguration.',
        },
      },
      {
        id: 'bozicni-post',
        title: { sr: 'Божићни пост (Филиповски)', en: 'Nativity Fast (Philip Fast)' },
        startJdn: nativityStart,
        endJdn: nativityEnd,
        duration: nativityDays,
        rule: {
          sr: 'Траје 40 дана. Риба дозвољена викендом и о славама до Никољдана. Последња недеља је строжа.',
          en: 'Lasts 40 days. Fish allowed on weekends and feast days until St. Nicholas. Final week is stricter.',
        },
      },
    ];
  }, [movables, viewYear]);

  const handleSelectListDay = (jdn: number) => {
    setCalSelectedJdn(jdn);
    setExpandedListJdn((prev) => (prev === jdn ? null : jdn));
  };

  // 5 quick-select milestone years centered around current year
  const milestoneYears = useMemo(
    () => [-2, -1, 0, 1, 2].map((delta) => todayGreg.y + delta),
    [todayGreg.y]
  );
  const allYears = useMemo(() => {
    const list: number[] = [];
    for (let y = 1920; y <= 2100; y++) list.push(y);
    return list;
  }, []);

  const { width: windowWidth } = useWindowDimensions();
  const yearButtonWidth = useMemo(() => {
    // modal overlay padding: 16 (x2 = 32), yearModalContent maxWidth: 380, padding: 18 (x2 = 36)
    const modalWidth = Math.min(380, windowWidth - 32);
    const innerWidth = modalWidth - 36;
    const gap = 6;
    const cols = 5;
    return Math.floor((innerWidth - (cols - 1) * gap) / cols);
  }, [windowWidth]);

  const yearScrollRef = useRef<React.ElementRef<typeof ScrollView>>(null);

  useEffect(() => {
    if (showYearModal) {
      const rowIndex = Math.floor((viewYear - 1920) / 5);
      const timer = setTimeout(() => {
        yearScrollRef.current?.scrollTo({
          y: Math.max(0, (rowIndex - 2) * (36 + 6)),
          animated: false,
        });
      }, 60);
      return () => clearTimeout(timer);
    }
  }, [showYearModal, viewYear]);

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: theme.bg }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Month & Year Navigation Bar */}
      <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }, theme.cardShadow]}>
        <View style={styles.topNavRow}>
          <View style={styles.monthNavGroup}>
            <Pressable
              onPress={prevMonth}
              style={[styles.navBtn, { borderColor: theme.border, backgroundColor: theme.surfaceElevated }]}
            >
              <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
                <Path d="M15 6L9 12L15 18" stroke={theme.textPrimary} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
              </Svg>
            </Pressable>

            <View style={styles.monthTitleWrap}>
              <Text style={[styles.monthHeadline, { color: theme.textPrimary }]}>
                {t(MONTHS_LONG[viewMonth - 1])}
              </Text>
            </View>

            <Pressable
              onPress={nextMonth}
              style={[styles.navBtn, { borderColor: theme.border, backgroundColor: theme.surfaceElevated }]}
            >
              <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
                <Path d="M9 6L15 12L9 18" stroke={theme.textPrimary} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
              </Svg>
            </Pressable>
          </View>

          {/* Year Picker Trigger (full breathing room for Month & Year) */}
          <Pressable
            onPress={() => setShowYearModal(true)}
            style={[styles.yearDropdownBtn, { backgroundColor: theme.surfaceElevated, borderColor: theme.border }]}
          >
            <Text style={[styles.yearDropdownText, { color: theme.textPrimary }]}>
              {viewYear}
            </Text>
            <Svg width={12} height={12} viewBox="0 0 24 24" fill="none">
              <Path d="M6 9L12 15L18 9" stroke={theme.gold} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
            </Svg>
          </Pressable>
        </View>

        {/* View Toggle Bar (Grid vs List) + Fasts / Paschalion button right-aligned */}
        <View style={styles.viewToggleRow}>
          <View style={[styles.modePillContainer, { backgroundColor: theme.surfaceElevated, borderColor: theme.border }]}>
            <Pressable
              onPress={() => setViewMode('grid')}
              style={[
                styles.modePillBtn,
                viewMode === 'grid' && { backgroundColor: theme.surface, borderColor: theme.goldBorder, borderWidth: 1 },
              ]}
            >
              <GridModeIcon color={viewMode === 'grid' ? theme.gold : theme.textSecondary} />
              <Text style={[styles.modePillText, { color: viewMode === 'grid' ? theme.gold : theme.textSecondary }]}>
                {t({ sr: 'Мрежа', en: 'Grid' })}
              </Text>
            </Pressable>

            <Pressable
              onPress={() => setViewMode('list')}
              style={[
                styles.modePillBtn,
                viewMode === 'list' && { backgroundColor: theme.surface, borderColor: theme.goldBorder, borderWidth: 1 },
              ]}
            >
              <ListModeIcon color={viewMode === 'list' ? theme.gold : theme.textSecondary} />
              <Text style={[styles.modePillText, { color: viewMode === 'list' ? theme.gold : theme.textSecondary }]}>
                {t({ sr: 'Листа', en: 'List' })}
              </Text>
            </Pressable>
          </View>

          <View style={styles.viewToggleRightGroup}>
            {(viewYear !== todayGreg.y || viewMonth !== todayGreg.m) && (
              <Pressable
                onPress={jumpToToday}
                style={[styles.todayJumpPill, { borderColor: theme.border, backgroundColor: theme.surfaceElevated }]}
              >
                <Text numberOfLines={1} style={[styles.todayJumpText, { color: theme.textSecondary }]}>
                  {t({ sr: 'Данас', en: 'Today' })}
                </Text>
              </Pressable>
            )}

            <Pressable
              onPress={() => setShowPaschalion(true)}
              style={[styles.fastsActionPill, { borderColor: theme.goldBorder, backgroundColor: theme.goldSoft }]}
              accessibilityRole="button"
              accessibilityLabel={t(UI_STRINGS.paschalionTitle)}
            >
              <OrthodoxCrossIcon color={theme.gold} width={12} height={15} />
              <Text numberOfLines={1} style={[styles.fastsActionText, { color: theme.gold }]}>
                {t({ sr: 'Постови', en: 'Fasts' })}
              </Text>
            </Pressable>
          </View>
        </View>

        {viewMode === 'grid' ? (
          <>
            {/* Weekday headers Monday..Sunday */}
            <View style={styles.weekdayHeadersRow}>
              {monFirstHeaders.map((w, idx) => (
                <Text
                  key={idx}
                  style={[
                    styles.weekdayCell,
                    { color: idx === 6 ? theme.crimson : theme.textSecondary },
                  ]}
                >
                  {t(w)}
                </Text>
              ))}
            </View>

            {/* Uniform 7x6 Calendar Weeks Grid */}
            <View style={styles.weeksStack}>
              {monthWeeks.map((week, wIdx) => (
                <View key={`week-${wIdx}`} style={styles.weekRow}>
                  {week.map((cell) => {
                    const info = getDayInfo(cell.jdn);
                    const isSelected = cell.jdn === calSelectedJdn;
                    const isToday = cell.jdn === today;
                    const inMonth = cell.inMonth;
                    const hasTaggedFriend = inMonth && taggedSlave.some((tag) => info.saints.some((s) => s.id === tag.saintId));
                    const isFamilySlava = inMonth && info.saints.some((s) => s.id === mySlavaId);

                    return (
                      <Pressable
                        key={cell.jdn}
                        onPress={() => setCalSelectedJdn(cell.jdn)}
                        style={[
                          styles.dayCell,
                          {
                            backgroundColor: isSelected
                              ? theme.goldSoft
                              : inMonth
                                ? theme.bg
                                : theme.bg + '40',
                            borderColor: isSelected
                              ? theme.gold
                              : isToday
                                ? theme.slate
                                : inMonth && info.isCrvenoSlovo
                                  ? theme.crimson + '45'
                                  : theme.border + (inMonth ? '' : '35'),
                            opacity: inMonth ? 1 : 0.38,
                          },
                        ]}
                      >
                        <View style={styles.dayCellTopRow}>
                          <Text
                            style={[
                              styles.gregDayNum,
                              {
                                color: inMonth
                                  ? info.isCrvenoSlovo
                                    ? theme.crimson
                                    : theme.textPrimary
                                  : theme.textMuted,
                              },
                            ]}
                          >
                            {info.gregorian.d}
                          </Text>
                          <Text style={[styles.julDayNum, { color: theme.textMuted }]}>{info.julian.d}</Text>
                        </View>

                        <View style={styles.dayCellBottomRow}>
                          <FastingGlyph type={info.fast.type} size={13} />
                          {(info.isCrvenoSlovo || isFamilySlava || hasTaggedFriend) && (
                            <View
                              style={[
                                styles.markerDot,
                                {
                                  backgroundColor: isFamilySlava
                                    ? theme.gold
                                    : hasTaggedFriend
                                      ? theme.slate
                                      : theme.crimson,
                                },
                              ]}
                            />
                          )}
                        </View>
                      </Pressable>
                    );
                  })}
                </View>
              ))}
            </View>
          </>
        ) : (
          /* Month List View: Icon (Left) -> Date header -> Name -> Subtitle -> Fasting Glyph (Right) */
          <View style={styles.monthListStack}>
            {monthJdns.map((jdn) => {
              const info = getDayInfo(jdn);
              const isExpanded = jdn === expandedListJdn;
              const isSelected = jdn === calSelectedJdn;
              const isToday = jdn === today;

              return (
                <View
                  key={jdn}
                  style={[
                    styles.listDayCard,
                    {
                      backgroundColor: isSelected || isExpanded ? theme.surfaceElevated : theme.bg,
                      borderColor: isSelected
                        ? theme.gold
                        : info.isCrvenoSlovo
                          ? theme.crimson + '45'
                          : theme.border,
                    },
                  ]}
                >
                  <Pressable onPress={() => handleSelectListDay(jdn)} style={styles.listDayMainRow}>
                    {/* Left: Portrait Saint Icon */}
                    <SaintIconFrame saint={info.primarySaint} size={50} />

                    {/* Middle Column */}
                    <View style={styles.listMiddleCol}>
                      {/* Top Row: Weekday + Gregorian Date (red if Crveno Slovo) + Julian Date in muted gray */}
                      <View style={styles.listDateHeaderRow}>
                        <Text
                          style={[
                            styles.listDateGreg,
                            { color: info.isCrvenoSlovo ? theme.crimson : theme.textPrimary },
                          ]}
                        >
                          {t(WEEKDAYS_SHORT[info.weekday])}, {info.gregorian.d}. {t(MONTHS_SHORT[info.gregorian.m - 1])}
                        </Text>
                        <Text style={[styles.listDateJul, { color: theme.textMuted }]}>
                          ({info.julian.d}. {t(MONTHS_SHORT[info.julian.m - 1])})
                        </Text>
                        {isToday && (
                          <View style={[styles.miniTodayTag, { backgroundColor: theme.goldSoft, borderColor: theme.goldBorder }]}>
                            <Text style={[styles.miniTodayTagText, { color: theme.gold }]}>
                              {t({ sr: 'ДАНАС', en: 'TODAY' })}
                            </Text>
                          </View>
                        )}
                      </View>

                      {/* Title: Saint Day Name */}
                      <Text
                        style={[
                          styles.listSaintTitle,
                          { color: info.isCrvenoSlovo ? theme.crimson : theme.textPrimary },
                        ]}
                        numberOfLines={isExpanded ? undefined : 2}
                      >
                        {t(info.primarySaint.name)}
                      </Text>

                      {/* Subtitle: Red Letter Feast rank or secondary sub-mention */}
                      {info.rank === 'great' ? (
                        <Text style={[styles.listSubtitle, { color: theme.crimson }]}>
                          {t(UI_STRINGS.greatFeast)}
                        </Text>
                      ) : info.rank === 'red' ? (
                        <Text style={[styles.listSubtitle, { color: theme.crimson }]}>
                          {t(UI_STRINGS.crvenoSlovo)}
                        </Text>
                      ) : info.secondarySaints.length > 0 ? (
                        <Text style={[styles.listSubtitle, { color: theme.textSecondary }]} numberOfLines={1}>
                          + {t(info.secondarySaints[0].name)}
                        </Text>
                      ) : null}
                    </View>

                    {/* Right: Fasting Icon Button (ICON ONLY, NO TEXT to give room for saint names) */}
                    <Pressable
                      onPress={() => openFastingSheet({ jdn: info.jdn, fast: info.fast })}
                      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                      style={[styles.listFastingIconBtn, { backgroundColor: theme.surface, borderColor: theme.border }]}
                    >
                      <FastingGlyph type={info.fast.type} size={20} />
                    </Pressable>
                  </Pressable>

                  {/* Butter-smooth AnimatedAccordion Body */}
                  <AnimatedAccordion expanded={isExpanded}>
                    <View style={[styles.listExpandedBox, { borderTopColor: theme.border }]}>
                      <Text style={[styles.listBioLabel, { color: theme.gold }]}>
                        {t({ sr: 'О ПРАЗНИКУ И ЖИТИЈЕ СВЕТИТЕЉА', en: 'ABOUT THE FEAST & SAINT BIOGRAPHY' })}
                      </Text>
                      <Text style={[styles.listBioBody, { color: theme.textPrimary }]}>
                        {t(info.prologue.life)}
                      </Text>

                      {info.secondarySaints.length > 0 && (
                        <View style={{ gap: 3, marginTop: 4 }}>
                          <Text style={[styles.listBioLabel, { color: theme.textSecondary }]}>
                            {t(UI_STRINGS.otherSaintsToday)}
                          </Text>
                          {info.secondarySaints.map((sec) => (
                            <Text key={sec.id} style={[styles.listSecondaryItem, { color: theme.textPrimary }]}>
                              • {t(sec.name)}
                            </Text>
                          ))}
                        </View>
                      )}

                      <View style={styles.listExpandedActions}>
                        <Pressable
                          onPress={() => openDayDetail(jdn)}
                          style={[styles.openDetailBtn, { backgroundColor: theme.goldSoft, borderColor: theme.goldBorder }]}
                        >
                          <BookLineIcon color={theme.gold} size={15} />
                          <Text style={[styles.openDetailBtnText, { color: theme.gold }]}>
                            {t({ sr: 'Читања и Пролог дана', en: 'Full Day Readings' })}
                          </Text>
                        </Pressable>
                      </View>
                    </View>
                  </AnimatedAccordion>
                </View>
              );
            })}
          </View>
        )}
      </View>

      {/* Selected Day Inspection Card: only visible in grid mode under calendar */}
      {viewMode === 'grid' && (
        <DaySaintHeroCard
          info={selectedInfo}
          showReadingsAction
          showFastBadge
          onOpenReadings={() => openDayDetail(calSelectedJdn)}
        />
      )}

      {/* Year Picker Dropdown Modal */}
      <Modal visible={showYearModal} transparent animationType="fade" onRequestClose={() => setShowYearModal(false)}>
        <View style={styles.modalOverlay}>
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setShowYearModal(false)} />
          <View
            style={[
              styles.yearModalContent,
              { backgroundColor: theme.surface, borderColor: theme.goldBorder },
              theme.cardShadow,
            ]}
          >
            <View style={styles.modalHeaderRow}>
              <Text style={[styles.modalHeadline, { color: theme.textPrimary }]}>
                {t({ sr: 'Изабери годину', en: 'Select Year' })}
              </Text>
              <Pressable onPress={() => setShowYearModal(false)} style={styles.modalCloseBtn}>
                <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
                  <Path d="M18 6L6 18M6 6L18 18" stroke={theme.textSecondary} strokeWidth={2} strokeLinecap="round" />
                </Svg>
              </Pressable>
            </View>

            {/* Quick Milestones Chips */}
            <Text style={[styles.yearSectionLabel, { color: theme.gold }]}>
              {t({ sr: 'БРЗИ ИЗБОР', en: 'QUICK SELECT' })}
            </Text>
            <View style={styles.yearGridWrap}>
              {milestoneYears.map((yr) => (
                <Pressable
                  key={yr}
                  onPress={() => {
                    setViewYear(yr);
                    setShowYearModal(false);
                  }}
                  style={[
                    styles.yearOptionBtn,
                    {
                      width: yearButtonWidth,
                      backgroundColor: viewYear === yr ? theme.gold : theme.surfaceElevated,
                      borderColor: viewYear === yr ? theme.gold : theme.border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.yearOptionBtnText,
                      {
                        color: viewYear === yr ? '#FFFFFF' : theme.textPrimary,
                        fontFamily: viewYear === yr ? FONTS.sansBold : FONTS.sansMedium,
                      },
                    ]}
                  >
                    {yr}
                  </Text>
                </Pressable>
              ))}
            </View>

            {/* Scrollable Year Grid */}
            <Text style={[styles.yearSectionLabel, { color: theme.gold, marginTop: 12 }]}>
              {t({ sr: 'СВЕ ГОДИНЕ (1920 – 2100)', en: 'ALL YEARS (1920 – 2100)' })}
            </Text>
            <ScrollView
              ref={yearScrollRef}
              style={styles.yearScrollArea}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.yearGridWrap}
            >
              {allYears.map((yr) => (
                <Pressable
                  key={yr}
                  onPress={() => {
                    setViewYear(yr);
                    setShowYearModal(false);
                  }}
                  style={[
                    styles.yearOptionBtn,
                    {
                      width: yearButtonWidth,
                      backgroundColor: viewYear === yr ? theme.gold : theme.surfaceElevated,
                      borderColor: viewYear === yr ? theme.gold : theme.border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.yearOptionBtnText,
                      {
                        color: viewYear === yr ? '#FFFFFF' : theme.textPrimary,
                        fontFamily: viewYear === yr ? FONTS.sansBold : FONTS.sansMedium,
                      },
                    ]}
                  >
                    {yr}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Paschalion & 4 Great Fasting Seasons Bottom Sheet (scrollable, swipe-down to dismiss) */}
      <BottomSheet visible={showPaschalion} onClose={() => setShowPaschalion(false)}>
        <View style={styles.paschaHeaderBlock}>
          <Text style={[styles.modalHeadline, { color: theme.gold }]}>
            {t(UI_STRINGS.paschalionTitle)} • {viewYear}
          </Text>
          <Text style={[styles.modalSubheadline, { color: theme.textSecondary }]}>
            {t({ sr: 'Васкршњи круг и 4 велика вишедневна поста', en: 'Paschal Cycle & 4 Great Fasting Seasons' })}
          </Text>
        </View>

        <ScrollView
          style={styles.paschaSheetScroll}
          showsVerticalScrollIndicator={true}
          nestedScrollEnabled={true}
        >
              {/* Orthodox Pascha Header Banner */}
              <View style={[styles.paschaHeroBanner, { backgroundColor: theme.goldSoft, borderColor: theme.goldBorder }]}>
                <Text style={[styles.paschaBannerLabel, { color: theme.gold }]}>
                  {t({ sr: 'СВЕТО ВАСКРСЕЊЕ ХРИСТОВО (ВАСКРС)', en: 'HOLY PASCHA OF OUR LORD' })}
                </Text>
                <Text style={[styles.paschaBannerDate, { color: theme.textPrimary }]}>
                  {formatYMD(jdnToGregorian(paschaComp.orthodox), script, false)}
                </Text>
                <Text style={[styles.paschaBannerJulian, { color: theme.textSecondary }]}>
                  {formatYMD(jdnToJulian(paschaComp.orthodox), script, false)}
                </Text>
                <Text style={[styles.paschaBannerWestern, { color: theme.slate }]}>
                  {t({ sr: 'Западни Ускрс', en: 'Western Easter' })}: {formatYMD(jdnToGregorian(paschaComp.western), script, false)}
                  {paschaComp.gapDays === 0
                    ? ` • ${t({ sr: 'Исти дан!', en: 'Same day!' })}`
                    : ` • +${paschaComp.gapDays} ${t({ sr: 'дана касније', en: 'days later' })}`}
                </Text>
              </View>

              {/* The 4 Great Fasting Seasons (Четири велика поста) */}
              <Text style={[styles.sectionHeaderTitle, { color: theme.gold }]}>
                {t({ sr: 'ЧЕТИРИ ВЕЛИКА ВИШЕДНЕВНА ПОСТА', en: 'THE 4 GREAT MULTI-DAY FASTING SEASONS' })}
              </Text>
              <View style={styles.seasonsStack}>
                {fastingSeasons.map((season) => (
                  <View
                    key={season.id}
                    style={[styles.seasonCard, { backgroundColor: theme.bg, borderColor: theme.border }]}
                  >
                    <View style={styles.seasonHeaderRow}>
                      <Text style={[styles.seasonTitle, { color: theme.textPrimary }]}>
                        {t(season.title)}
                      </Text>
                      <View style={[styles.seasonDaysBadge, { backgroundColor: theme.surfaceElevated, borderColor: theme.goldBorder }]}>
                        <Text style={[styles.seasonDaysText, { color: theme.gold }]}>
                          {season.duration} {t({ sr: 'дана', en: 'days' })}
                        </Text>
                      </View>
                    </View>

                    <Text style={[styles.seasonDates, { color: theme.gold }]}>
                      {formatYMD(jdnToGregorian(season.startJdn), script, false)} — {formatYMD(jdnToGregorian(season.endJdn), script, false)}
                    </Text>

                    <Text style={[styles.seasonRule, { color: theme.textSecondary }]}>
                      {t(season.rule)}
                    </Text>
                  </View>
                ))}
              </View>

              {/* Movable Feasts Milestones */}
              <Text style={[styles.sectionHeaderTitle, { color: theme.gold, marginTop: 14 }]}>
                {t({ sr: 'ПОКРЕТНИ ПРАЗНИЦИ И СЕДМИЦЕ', en: 'MOVABLE FEASTS & WEEKS' })}
              </Text>
              <View style={[styles.keyDatesTable, { backgroundColor: theme.bg, borderColor: theme.border }]}>
                {[
                  { label: { sr: 'Почетак Триода', en: 'Triodion Begins' }, jdn: movables.triodion },
                  { label: { sr: 'Месопусна недеља', en: 'Meatfare Sunday' }, jdn: movables.mesopusna },
                  { label: { sr: 'Сиропусна недеља', en: 'Cheesefare Sunday' }, jdn: movables.siropusna },
                  { label: { sr: 'Чисти понедељак (почетак поста)', en: 'Clean Monday (Lent Starts)' }, jdn: movables.cleanMonday },
                  { label: { sr: 'Лазарева субота (Врбица)', en: "Lazarus Saturday (Vrbica)" }, jdn: movables.lazarusSaturday },
                  { label: { sr: 'Улазак у Јерусалим (Цвети)', en: 'Entry into Jerusalem (Palm Sunday)' }, jdn: movables.palmSunday },
                  { label: { sr: 'Велики петак', en: 'Great and Holy Friday' }, jdn: movables.greatFriday },
                  { label: { sr: 'Вазнесење Господње (Спасовдан)', en: 'Ascension of our Lord' }, jdn: movables.ascension },
                  { label: { sr: 'Силазак Светог Духа (Педесетница / Духови)', en: 'Pentecost (Trinity)' }, jdn: movables.pentecost },
                  { label: { sr: 'Недеља свих светих', en: 'All Saints Sunday' }, jdn: movables.allSaints },
                ].map((row, idx) => (
                  <View
                    key={idx}
                    style={[
                      styles.tableRow,
                      { borderBottomColor: theme.border, borderBottomWidth: idx === 9 ? 0 : 1 },
                    ]}
                  >
                    <Text style={[styles.tableLabel, { color: theme.textPrimary }]}>{t(row.label)}</Text>
                    <Text style={[styles.tableDate, { color: theme.gold }]}>
                      {formatYMD(jdnToGregorian(row.jdn), script, false)}
                    </Text>
                  </View>
                ))}
              </View>

              {/* Zadušnice of the Year */}
              <Text style={[styles.sectionHeaderTitle, { color: theme.gold, marginTop: 14 }]}>
                {t({ sr: 'ЗАДУШНИЦЕ (МОЛИТВЕНИ ПОМЕН УПОКОЈЕНИХ)', en: 'ZADUŠNICE (ALL SOULS SATURDAYS)' })}
              </Text>
              <View style={[styles.keyDatesTable, { backgroundColor: theme.bg, borderColor: theme.border, marginBottom: 20 }]}>
                {movables.zadusnice.map((zad, idx) => (
                  <View
                    key={zad.id}
                    style={[
                      styles.tableRow,
                      {
                        borderBottomColor: theme.border,
                        borderBottomWidth: idx === movables.zadusnice.length - 1 ? 0 : 1,
                      },
                    ]}
                  >
                    <Text style={[styles.tableLabel, { color: theme.textPrimary }]}>{t(zad.name)}</Text>
                    <Text style={[styles.tableDate, { color: theme.slate }]}>
                      {formatYMD(jdnToGregorian(zad.jdn), script, false)}
                    </Text>
                  </View>
                ))}
              </View>
            </ScrollView>

            <Pressable
              onPress={() => setShowPaschalion(false)}
              style={[styles.paschaClosePill, { backgroundColor: theme.gold }]}
            >
              <Text numberOfLines={1} style={styles.paschaClosePillText}>
                {t({ sr: 'Затвори', en: 'Close' })}
              </Text>
            </Pressable>
      </BottomSheet>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    padding: 16,
    gap: 14,
    paddingBottom: 36,
  },
  card: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 14,
    gap: 12,
  },
  topNavRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  monthNavGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  monthTitleWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  monthHeadline: {
    fontFamily: FONTS.sansBold,
    fontSize: 19,
    lineHeight: 24,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  navBtn: {
    width: 34,
    height: 34,
    borderRadius: 9,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rightNavGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  yearDropdownBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    height: 34,
    borderRadius: 9,
    borderWidth: 1,
    gap: 5,
  },
  yearDropdownText: {
    fontFamily: FONTS.sansBold,
    fontSize: 14,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  paschaHeaderBlock: {
    gap: 2,
  },
  paschaSheetScroll: {
    maxHeight: 460,
  },
  paschaClosePill: {
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  paschaClosePillText: {
    fontFamily: FONTS.sansBold,
    fontSize: 14,
    color: '#121214',
    includeFontPadding: false,
  },
  viewToggleRightGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  fastsActionPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    height: 34,
    paddingHorizontal: 11,
    borderRadius: 10,
    borderWidth: 1,
  },
  fastsActionText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 12.5,
    includeFontPadding: false,
  },
  paschaIconBtn: {
    width: 34,
    height: 34,
    borderRadius: 9,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  viewToggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  modePillContainer: {
    flexDirection: 'row',
    padding: 3,
    borderRadius: 10,
    borderWidth: 1,
  },
  modePillBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    height: 28,
    borderRadius: 7,
    gap: 5,
  },
  modePillText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 11.5,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  todayJumpPill: {
    paddingHorizontal: 10,
    height: 28,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  todayJumpText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 11.5,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  weekdayHeadersRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 2,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(150, 150, 150, 0.15)',
    paddingBottom: 6,
  },
  weekdayCell: {
    width: '13.5%',
    textAlign: 'center',
    fontFamily: FONTS.sansBold,
    fontSize: 11,
    textTransform: 'uppercase',
    includeFontPadding: false,
  },
  weeksStack: {
    gap: 4,
  },
  weekRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dayCell: {
    width: '13.5%',
    height: 48,
    borderRadius: 8,
    borderWidth: 1,
    padding: 3,
    justifyContent: 'space-between',
  },
  dayCellTopRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
  },
  gregDayNum: {
    fontFamily: FONTS.sansBold,
    fontSize: 12.5,
    includeFontPadding: false,
  },
  julDayNum: {
    fontFamily: FONTS.sansRegular,
    fontSize: 9,
    includeFontPadding: false,
  },
  dayCellBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  markerDot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
  },
  monthListStack: {
    gap: 8,
  },
  listDayCard: {
    borderRadius: 14,
    borderWidth: 1,
    overflow: 'hidden',
  },
  listDayMainRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    gap: 12,
  },
  listMiddleCol: {
    flex: 1,
    gap: 2,
  },
  listDateHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  listDateGreg: {
    fontFamily: FONTS.sansBold,
    fontSize: 12.5,
    includeFontPadding: false,
  },
  listDateJul: {
    fontFamily: FONTS.sansRegular,
    fontSize: 11.5,
    includeFontPadding: false,
  },
  miniTodayTag: {
    paddingHorizontal: 5,
    height: 15,
    borderRadius: 4,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniTodayTagText: {
    fontFamily: FONTS.sansBold,
    fontSize: 8.5,
    letterSpacing: 0.5,
    includeFontPadding: false,
  },
  listSaintTitle: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 14,
    lineHeight: 18,
    includeFontPadding: false,
  },
  listSubtitle: {
    fontFamily: FONTS.sansMedium,
    fontSize: 11.5,
    includeFontPadding: false,
  },
  listFastingIconBtn: {
    width: 36,
    height: 36,
    borderRadius: 9,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listExpandedBox: {
    borderTopWidth: 1,
    padding: 12,
    gap: 6,
  },
  listBioLabel: {
    fontFamily: FONTS.sansBold,
    fontSize: 10.5,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    includeFontPadding: false,
  },
  listBioBody: {
    fontFamily: FONTS.sansRegular,
    fontSize: 13,
    lineHeight: 19,
    includeFontPadding: false,
  },
  listSecondaryItem: {
    fontFamily: FONTS.sansRegular,
    fontSize: 12.5,
    lineHeight: 17,
    includeFontPadding: false,
  },
  listExpandedActions: {
    marginTop: 6,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  openDetailBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    height: 32,
    borderRadius: 8,
    borderWidth: 1,
    gap: 6,
  },
  openDetailBtnText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 12,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  yearModalContent: {
    width: '100%',
    maxWidth: 380,
    maxHeight: '80%',
    borderRadius: 20,
    borderWidth: 1,
    padding: 18,
    gap: 8,
  },
  modalHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 6,
  },
  modalHeadline: {
    fontFamily: FONTS.sansBold,
    fontSize: 18,
    includeFontPadding: false,
  },
  modalSubheadline: {
    fontFamily: FONTS.sansRegular,
    fontSize: 12,
    includeFontPadding: false,
  },
  modalCloseBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  yearSectionLabel: {
    fontFamily: FONTS.sansBold,
    fontSize: 11,
    letterSpacing: 0.8,
    includeFontPadding: false,
  },
  yearScrollArea: {
    maxHeight: 280,
  },
  yearGridWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    paddingVertical: 2,
  },
  yearOptionBtn: {
    height: 36,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  yearOptionBtnText: {
    fontFamily: FONTS.sansMedium,
    fontSize: 12.5,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  paschaModalCard: {
    width: '100%',
    maxWidth: 440,
    maxHeight: '88%',
    borderRadius: 20,
    borderWidth: 1,
    padding: 18,
    gap: 12,
  },
  paschaScroll: {
    gap: 12,
  },
  paschaHeroBanner: {
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    gap: 4,
    marginBottom: 10,
  },
  paschaBannerLabel: {
    fontFamily: FONTS.sansBold,
    fontSize: 11,
    letterSpacing: 1,
    includeFontPadding: false,
    textAlign: 'center',
  },
  paschaBannerDate: {
    fontFamily: FONTS.sansBold,
    fontSize: 20,
    includeFontPadding: false,
    textAlign: 'center',
  },
  paschaBannerJulian: {
    fontFamily: FONTS.sansMedium,
    fontSize: 13,
    includeFontPadding: false,
    textAlign: 'center',
  },
  paschaBannerWestern: {
    fontFamily: FONTS.sansRegular,
    fontSize: 12,
    includeFontPadding: false,
    textAlign: 'center',
    marginTop: 2,
  },
  sectionHeaderTitle: {
    fontFamily: FONTS.sansBold,
    fontSize: 11.5,
    letterSpacing: 0.8,
    marginBottom: 6,
    includeFontPadding: false,
  },
  seasonsStack: {
    gap: 8,
  },
  seasonCard: {
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    gap: 4,
  },
  seasonHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  seasonTitle: {
    fontFamily: FONTS.sansBold,
    fontSize: 13.5,
    flex: 1,
    includeFontPadding: false,
  },
  seasonDaysBadge: {
    paddingHorizontal: 8,
    height: 22,
    borderRadius: 6,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  seasonDaysText: {
    fontFamily: FONTS.sansBold,
    fontSize: 11,
    includeFontPadding: false,
  },
  seasonDates: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 12.5,
    includeFontPadding: false,
  },
  seasonRule: {
    fontFamily: FONTS.sansRegular,
    fontSize: 12,
    lineHeight: 16.5,
    includeFontPadding: false,
  },
  keyDatesTable: {
    borderRadius: 12,
    borderWidth: 1,
    overflow: 'hidden',
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 9,
    gap: 8,
  },
  tableLabel: {
    fontFamily: FONTS.sansMedium,
    fontSize: 12.5,
    flex: 1,
    includeFontPadding: false,
  },
  tableDate: {
    fontFamily: FONTS.sansBold,
    fontSize: 12,
    includeFontPadding: false,
  },
});
