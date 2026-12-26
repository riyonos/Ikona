/**
 * Interactive "Fasting Guide" Modal Bottom Sheet (`FastingGuideSheet`)
 *
 * Triggered whenever any Fasting Badge or Fasting Icon is tapped across the app
 * (Home Header, Calendar Grid, Day Detail).
 */
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useApp } from '../context/AppContext';
import type { Bi, FastType } from '../data/types';
import { jdnToGregorian, jdnToJulian } from '../engine/dates';
import { SEASON_NAMES } from '../engine/fasting';
import { formatYMD } from '../i18n/strings';
import { FONTS } from '../theme/theme';
import { BottomSheet } from './BottomSheet';
import { FAST_LABELS, FastingGlyph, fastAccentColor } from './FastingIcons';

interface FastRuleGuidance {
  whatItMeans: Bi;
  allowed: Bi[];
  abstain: Bi[];
  mealPrep: Bi[];
}

const FAST_GUIDANCE: Record<FastType, FastRuleGuidance> = {
  MRS: {
    whatItMeans: {
      sr: 'Мрсан дан у коме нема прописаног уздржавања од одређених врста хране. Ипак, православно предање увек позива на умереност и благодарност Богу за трпезом.',
      en: 'A regular non-fasting day on which all foods are permitted with thanksgiving. Orthodox tradition nevertheless encourages moderation and gratitude at every meal.',
    },
    allowed: [
      { sr: 'Месо и живина', en: 'Meat & Poultry' },
      { sr: 'Млечни производи', en: 'Dairy Products' },
      { sr: 'Јаја', en: 'Eggs' },
      { sr: 'Риба', en: 'Fish' },
      { sr: 'Маслиново уље и вино', en: 'Olive Oil & Wine' },
      { sr: 'Поврће, воће и житарице', en: 'Vegetables, Fruit & Grains' },
    ],
    abstain: [{ sr: 'Преједање и неумереност', en: 'Gluttony & Excess' }],
    mealPrep: [
      {
        sr: 'Започните и завршите оброк кратком молитвом („Оче наш"). Ако сутра следи среда или петак, вечерас планирајте посни оброк за сутрашњи дан.',
        en: 'Begin and end meals with prayer. If tomorrow is Wednesday or Friday, set aside plant-based ingredients tonight for tomorrow’s fast.',
      },
    ],
  },
  BELI_MRS: {
    whatItMeans: {
      sr: 'Бели мрс (Сиропусна седмица пре Великог поста): месо се више не употребљава, али су сир, млеко, кајмак, маслац и јаја дозвољени свих седам дана, укључујући среду и петак.',
      en: 'Cheesefare (the week before Great Lent): meat is no longer eaten, while cheese, milk, butter, and eggs are permitted every day of the week, including Wednesday and Friday.',
    },
    allowed: [
      { sr: 'Сир, кајмак и млеко', en: 'Cheese, Cream & Milk' },
      { sr: 'Јаја', en: 'Eggs' },
      { sr: 'Риба', en: 'Fish' },
      { sr: 'Уље и вино', en: 'Oil & Wine' },
      { sr: 'Поврће, воће и пецива', en: 'Vegetables, Fruit & Pastries' },
    ],
    abstain: [{ sr: 'Све врсте меса и месних прерађевина', en: 'All Meat & Poultry' }],
    mealPrep: [
      {
        sr: 'Бела седмица је постепени прелаз тела и душе ка Великом посту. Припремајте лагана јела са младим сиром, гибаницу, јаја и рибу.',
        en: 'Cheesefare Week gently transitions the body toward Great Lent. Prepare simple dishes with cottage cheese, eggs, fish, and seasonal vegetables.',
      },
    ],
  },
  RIBA: {
    whatItMeans: {
      sr: 'Посни дан са разрешењем на рибу, уље и вино. Овај степен поста примењује се на велике празнике (нпр. Благовести, Цвети, Преображење, Ваведење, Св. Никола) и одређеним данима Петровског и Божићног поста.',
      en: 'A fasting day on which fish, cooking oil, and wine are permitted in honor of a liturgical feast or during lighter days of the Apostles’ and Nativity Fasts.',
    },
    allowed: [
      { sr: 'Риба и морски плодови', en: 'Fish & Seafood' },
      { sr: 'Маслиново и сунцокретово уље', en: 'Olive & Vegetable Oil' },
      { sr: 'Умерено вино', en: 'Wine (in moderation)' },
      { sr: 'Поврће, махунарке и житарице', en: 'Vegetables, Legumes & Grains' },
      { sr: 'Воће, орашасти плодови и мед', en: 'Fruit, Nuts & Honey' },
    ],
    abstain: [
      { sr: 'Месо', en: 'Meat & Poultry' },
      { sr: 'Млеко и сир', en: 'Dairy Products' },
      { sr: 'Јаја', en: 'Eggs' },
    ],
    mealPrep: [
      {
        sr: 'Печена пастрмка, скуша или ослић са маслиновим уљем, лимуном и кромпир-салатом или рибља чорба обезбеђују пун унос протеина и омега-3 масних киселина.',
        en: 'Baked trout, mackerel, or hake with olive oil, lemon, and potato salad—or traditional fish stew (riblja čorba)—provide complete protein and omega-3 fatty acids.',
      },
    ],
  },
  NA_ULJU: {
    whatItMeans: {
      sr: 'Пост на уљу подразумева биљну храну припремљену са маслиновим или другим биљним уљем, уз дозвољено умерено узимање вина и плодова мора без кичме (лигње, шкољке, хоботница).',
      en: 'Fasting with oil permits cooked plant-based meals prepared with olive or vegetable oil, a modest cup of wine, and invertebrate shellfish (squid, shrimp, mussels).',
    },
    allowed: [
      { sr: 'Биљно и маслиново уље', en: 'Olive & Cooking Oil' },
      { sr: 'Вино (умерено)', en: 'Wine (in moderation)' },
      { sr: 'Плодови мора (лигње, шкољке)', en: 'Shellfish (Squid, Mussels)' },
      { sr: 'Кувано поврће и махунарке', en: 'Cooked Vegetables & Legumes' },
      { sr: 'Житарице, печурке, воће, ораси', en: 'Grains, Mushrooms, Fruit & Nuts' },
    ],
    abstain: [
      { sr: 'Месо', en: 'Meat' },
      { sr: 'Млечни производи и јаја', en: 'Dairy & Eggs' },
      { sr: 'Риба (са кичмом)', en: 'Vertebrate Fish' },
    ],
    mealPrep: [
      {
        sr: 'Гулаш од печурака, пребранац печен на мало уља, сочиво, хумус са тахинијем, или рижото са поврћем дају дуготрајну ситост током радног дана.',
        en: 'Mushroom stew, baked beans (prebranac), red lentil soup, hummus with tahini, or vegetable risotto offer sustained energy throughout the workday.',
      },
    ],
  },
  NA_VODI: {
    whatItMeans: {
      sr: 'Строги пост на води: једе се искључиво биљна храна кувана на води или сирова, без додавања маслиновог или сунцокретовог уља и без вина. Ово је правило за већину среда и петака током године и радне дане Великог и Госпојинског поста.',
      en: 'Strict water fast: plant-based food cooked in water or eaten raw, without any added cooking oil or wine. Observed on most Wednesdays and Fridays and on weekdays of Great Lent and the Dormition Fast.',
    },
    allowed: [
      { sr: 'Поврће и махунарке куване на води', en: 'Water-Cooked Vegetables & Beans' },
      { sr: 'Свеже и суво воће', en: 'Fresh & Dried Fruit' },
      { sr: 'Хлеб, овсена каша, пиринач', en: 'Bread, Oats, Rice & Pasta' },
      { sr: 'Сирови ораси, бадеми, семенке', en: 'Raw Nuts & Seeds' },
      { sr: 'Мед и џем', en: 'Honey & Fruit Preserves' },
    ],
    abstain: [
      { sr: 'Уље и масноће', en: 'All Cooking Oils & Fats' },
      { sr: 'Вино и алкохол', en: 'Wine & Alcohol' },
      { sr: 'Риба и морски плодови', en: 'Fish & Seafood' },
      { sr: 'Месо, млеко и јаја', en: 'Meat, Dairy & Eggs' },
    ],
    mealPrep: [
      {
        sr: 'Припремите дан раније чорбасти пасуљ без запршке (загушћен куваним кромпиром или пасираним зрнима), чорбу од црвеног сочива са парадајзом, или овсену кашу на води са медом, орасима и сувим грожђем.',
        en: 'Prep the evening before: slow-cooked bean soup thickened with mashed beans instead of oil roux (pasulj na vodi), red lentil tomato stew, or oatmeal with honey, walnuts, and dried fruit.',
      },
    ],
  },
  SUHOJEDENJE: {
    whatItMeans: {
      sr: 'Сухоједење (ксерофагија) је древни типикарски устав за Прву и Страсну седмицу Великог поста: узима се некувана биљна храна (хлеб, вода, сирово или сушено воће, поврће и орашасти плодови) једном дневно после вечерњег богослужења.',
      en: 'Dry eating (xerophagy) is the ancient Typikon rule for the First Week of Lent and Holy Week: uncooked plant foods (bread, water, raw vegetables, fruit, nuts, and honey) taken after Vespers.',
    },
    allowed: [
      { sr: 'Хлеб и пециво без уља', en: 'Bread (oil-free)' },
      { sr: 'Свеже и сушено воће (урме, смокве)', en: 'Fresh & Dried Fruit (Dates, Figs)' },
      { sr: 'Сирово поврће и салате', en: 'Raw Vegetables & Salads' },
      { sr: 'Ораси, бадеми, лешници, мед', en: 'Walnuts, Almonds & Honey' },
    ],
    abstain: [
      { sr: 'Топла кувана јела', en: 'Hot Cooked Meals' },
      { sr: 'Уље и вино', en: 'Oil & Wine' },
      { sr: 'Све намирнице животињског порекла', en: 'All Animal Products' },
    ],
    mealPrep: [
      {
        sr: 'Комбинација интегралног хлеба, урми, сувих смокава, сирових бадема, јабука и меда обезбеђује енергију без потребе за кувањем, остављајући више времена за тишину и богослужење.',
        en: 'Whole-grain bread paired with dates, dried figs, raw almonds, apples, and honey provides steady energy without cooking, freeing the evening for prayer and church services.',
      },
    ],
  },
  STROGI_POST: {
    whatItMeans: {
      sr: 'Потпуни (строги) пост: на Велики петак и у прва два дана Великог поста, ко има здравствене снаге и благослов, уздржава се од сваке хране до вечерњег богослужења (изношења Плаштанице), односно узима само мало хлеба и воде.',
      en: 'Strict total fast: on Great and Holy Friday and the opening days of Great Lent, the faithful who are able abstain from food until after the evening service (the Epitaphios), taking only water or a little bread.',
    },
    allowed: [
      { sr: 'Вода', en: 'Water' },
      { sr: 'Мало хлеба и чаја по потреби и немоћи', en: 'Bread & Tea if needed for health' },
    ],
    abstain: [
      { sr: 'Свака редовна трпеза до вечерње службе', en: 'All regular meals until evening service' },
      { sr: 'Уље, вино и све мрсне намирнице', en: 'Oil, Wine & All Animal Products' },
    ],
    mealPrep: [
      {
        sr: 'Овај дан је посвећен тиховању, присуству на богослужењу и састрадавању са Господом. Болесници, труднице, деца и радници на тешким пословима узимају пост на води по благослову свога парохијског свештеника.',
        en: 'Dedicated to stillness, liturgical attendance, and prayerful remembrance of the Passion. Those who are ill, pregnant, elderly, or doing heavy labor take simple oil-free food with the blessing of their parish priest.',
      },
    ],
  },
};

export const FastingGuideSheet: React.FC = () => {
  const { activeFastingSheet, closeFastingSheet, theme, script, t } = useApp();
  if (!activeFastingSheet) return null;

  const { jdn, fast } = activeFastingSheet;
  const greg = jdnToGregorian(jdn);
  const jul = jdnToJulian(jdn);
  const guidance = FAST_GUIDANCE[fast.type];
  const { stroke, bg } = fastAccentColor(fast.type, theme);

  return (
    <BottomSheet visible onClose={closeFastingSheet}>
      <View style={styles.scrollContent}>
        {/* Header */}
        <View style={styles.headerRow}>
          <View style={[styles.heroIconWrap, { backgroundColor: bg, borderColor: stroke + '55' }]}>
            <FastingGlyph type={fast.type} size={28} color={stroke} />
          </View>
          <View style={styles.headerTextCol}>
            <Text style={[styles.seasonLabel, { color: stroke }]}>{t(SEASON_NAMES[fast.season])}</Text>
            <Text style={[styles.title, { color: theme.textPrimary }]}>{t(FAST_LABELS[fast.type])}</Text>
            <Text style={[styles.dateSub, { color: theme.textSecondary }]}>
              {formatYMD(greg, script)} ({t({ sr: 'ст. кал.', en: 'Julian' })} {formatYMD(jul, script, true)})
            </Text>
          </View>
        </View>

        {/* Day-specific rule reason */}
        <View style={[styles.reasonCard, { backgroundColor: theme.bg, borderColor: theme.border }]}>
          <Text style={[styles.sectionEyebrow, { color: theme.gold }]}>
            {t({ sr: 'ШТА ПОДРАЗУМЕВА ДАНАШЊЕ ПРАВИЛО', en: 'WHAT TODAY’S RULE MEANS' })}
          </Text>
          <Text style={[styles.reasonPrimary, { color: theme.textPrimary }]}>{t(fast.reason)}</Text>
          <Text style={[styles.bodyText, { color: theme.textSecondary }]}>{t(guidance.whatItMeans)}</Text>
        </View>

        {/* Dietary Breakdown Grid */}
        <View style={styles.gridRow}>
          <View style={[styles.gridBox, { backgroundColor: theme.bg, borderColor: theme.border }]}>
            <Text style={[styles.gridHeader, { color: theme.gold }]}>
              ✓ {t({ sr: 'Дозвољено', en: 'Allowed' })}
            </Text>
            <View style={styles.pillWrap}>
              {guidance.allowed.map((item, idx) => (
                <View key={idx} style={[styles.pill, { backgroundColor: theme.goldSoft, borderColor: theme.goldBorder }]}>
                  <Text style={[styles.pillText, { color: theme.textPrimary }]}>{t(item)}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={[styles.gridBox, { backgroundColor: theme.bg, borderColor: theme.border }]}>
            <Text style={[styles.gridHeader, { color: theme.crimson }]}>
              ✕ {t({ sr: 'Уздржавање', en: 'Abstain From' })}
            </Text>
            <View style={styles.pillWrap}>
              {guidance.abstain.map((item, idx) => (
                <View key={idx} style={[styles.pill, { backgroundColor: theme.crimsonSoft, borderColor: theme.crimson + '40' }]}>
                  <Text style={[styles.pillText, { color: theme.textPrimary }]}>{t(item)}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Practical Nutrition & Meal Prep */}
        <View style={[styles.sectionCard, { backgroundColor: theme.bg, borderColor: theme.border }]}>
          <Text style={[styles.sectionEyebrow, { color: theme.slate }]}>
            {t({ sr: 'ПРАКТИЧНИ ВОДИЧ И ПРИПРЕМА ОБРОКА', en: 'PRACTICAL NUTRITION & MEAL PREP' })}
          </Text>
          {guidance.mealPrep.map((tip, idx) => (
            <Text key={idx} style={[styles.bodyText, { color: theme.textPrimary }]}>
              {t(tip)}
            </Text>
          ))}
        </View>

        <Pressable
          onPress={closeFastingSheet}
          style={[styles.closeButton, { backgroundColor: theme.gold }]}
        >
          <Text numberOfLines={1} style={styles.closeButtonText}>{t({ sr: 'Затвори водич', en: 'Close Guide' })}</Text>
        </Pressable>
      </View>
    </BottomSheet>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.72)',
    justifyContent: 'flex-end',
  },
  sheet: {
    maxHeight: '88%',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderTopWidth: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 24,
  },
  handle: {
    width: 42,
    height: 4,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 14,
  },
  scrollContent: {
    gap: 10,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  heroIconWrap: {
    width: 60,
    height: 60,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTextCol: {
    flex: 1,
    gap: 2,
  },
  seasonLabel: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 11.5,
    textTransform: 'uppercase',
    letterSpacing: 0.9,
  },
  title: {
    fontFamily: FONTS.serifBold,
    fontSize: 24,
    lineHeight: 28,
  },
  dateSub: {
    fontFamily: FONTS.sansRegular,
    fontSize: 12.5,
  },
  reasonCard: {
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    gap: 6,
  },
  sectionEyebrow: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 11,
    letterSpacing: 0.9,
    textTransform: 'uppercase',
  },
  reasonPrimary: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 14.5,
    lineHeight: 20,
  },
  bodyText: {
    fontFamily: FONTS.sansRegular,
    fontSize: 13.5,
    lineHeight: 20,
  },
  gridRow: {
    flexDirection: 'row',
    gap: 10,
  },
  gridBox: {
    flex: 1,
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    gap: 8,
  },
  gridHeader: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 12.5,
    letterSpacing: 0.4,
  },
  pillWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  pill: {
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
  },
  pillText: {
    fontFamily: FONTS.sansMedium,
    fontSize: 11.5,
  },
  sectionCard: {
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    gap: 6,
  },
  closeButton: {
    marginTop: 4,
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: 'center',
  },
  closeButtonText: {
    fontFamily: FONTS.sansSemiBold,
    fontSize: 14,
    color: '#121214',
  },
});
