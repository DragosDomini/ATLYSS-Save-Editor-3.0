import type { LanguageCode } from './translations';

export interface PatchNoteEntry {
  version: string;
  date: string;
  title: string;
  highlights: string[];
  url?: string;
}

export const ATLYSS_PATCH_NOTES: PatchNoteEntry[] = [
  {
    version: '12026.a3',
    date: 'January 9, 2026',
    title: 'Condition & Hotfix Patch',
    highlights: [
      'Finalized enemy and player condition fixes with validation against indefinite durations.',
      'Follow-up micropatch (January 13, 2026) ensured stackable debuff conditions are properly cleared on death.',
      'Fixed Shadow Ward duration and prevented Galius from jumping while stunned.',
      'Improved net-sync behavior for Chang running on all fours.',
      'Required lobbies to be re-hosted after server-side condition updates.',
    ],
  },
  {
    version: '12026.a2',
    date: 'January 8, 2026',
    title: 'Enemy Condition Hotfix',
    highlights: [
      'Fixed enemy-applied conditions from Warboars, Barknaughts, and Sinroots that lacked proper durations.',
      'Updated Siphon Leech to apply a small percentage of damage so its condition can be blocked again.',
      'Additional minor stability adjustments following 12026.a1.',
    ],
  },
  {
    version: '12026.a1',
    date: 'January 7, 2026',
    title: 'UI, Gear Bonuses & Balance Update',
    highlights: [
      'Renamed the "Sword" weapon class to "Blade" (grouping one-handed axes with swords).',
      'Renamed weapon slots to "Main Hand" / "Main Hand (Alt)" and the shield slot to "Off Hand".',
      'Added gear condition bonuses to most class armor sets boosting specific class skill power.',
      'Reclassified Recovery and Siphon Leech as Vitality skills scaling with Max Health.',
      'Increased Talus damage scaling, lowered Inner Focus cooldown (45s → 25s), and raised Paladin Divine mana cost (12 → 20).',
      'Upgraded UI text to TextMeshPro (chatbox input reverted for formatting) and updated consumable tooltips to show applied conditions.',
      'Removed the "Waiting For Players" prompt on dungeon boss panels to fix large-party entry sync, and fixed PvP flag hotkey saving.',
    ],
  },
  {
    version: '112025',
    date: 'November 21–29, 2025',
    title: 'The "Controlla" Update Series (.a1–.a4)',
    highlights: [
      'Added full X-input gamepad/controller support across menus, prompts, and combat.',
      'Reworked the defense formula to soften penalties on standard weapon attacks, buffed early-game weapon damage, and sped up katar/fist attacks.',
      'Critical hits can no longer be passively blocked.',
      'Expanded item storage by 5 tabs (8 tabs total) and added direct currency drops to smaller boss chests.',
      'Fixed packet accumulation disconnects, chatbox input lag, and cast-while-blocking lockups; added an "allow unicode" setting for hosted lobbies.',
    ],
  },
  {
    version: '102025',
    date: 'October 10–19, 2025',
    title: 'The "Dediscovery" Update Series (.a1–.a5)',
    highlights: [
      'Major zone reworks, profession expansion (including mining and new fishing spots), and new elite enemies.',
      'Allowed reviving players without requiring a Soul Pearl.',
      'Added extra airtime to melee skills and rebalanced Fighter, Mystic, and Bandit skills.',
      'Adjusted the max level cap during the update overhaul and expanded storage.',
    ],
  },
  {
    version: '72025.a3',
    date: 'July 7, 2025',
    title: 'Fishing, Subclasses & Hard Grove Update',
    highlights: [
      'Raised level cap to 40 and officially introduced Fishing.',
      'Added work-in-progress subclasses (Paladin, Bishop, and Magus) via Level 20–25 Hard Crescent Grove badge vendor tomes.',
      'Added Hard Mode Crescent Grove and new gear sets for all three core classes.',
      'Removed the 6-slot Novice skill limit and reworked skillbooks to remove skill ranks in favor of attribute-scaled point costs.',
      'Introduced PvE, PvP, Social, and RP lobby realms with netplay host optimizations.',
    ],
  },
  {
    version: 'Beta 1.5.8a',
    date: 'December 4, 2024',
    title: 'Combat, Balance & Bugfix Patch',
    highlights: [
      'Stunned players in PvP can no longer block; fixed Heavy Melee Mastery Lv.1 jump-attack damage exploit.',
      'Added slow health regeneration when sitting still and slightly buffed bell normal projectile damage.',
      'Made the Earthwoken Ring obtainable again from the Colossus chest and added a new ring reward from Enok’s quest.',
      'Fixed stat distribution bugs and a lock-up when using the Tome of Unlearning with multiple active conditions.',
    ],
  },
];

export interface PatchNotesLabels {
  toggle: string;
  title: string;
  subtitle: string;
  versionLabel: string;
  highlightsLabel: string;
}

export const PATCH_NOTES_LABELS: Record<LanguageCode, PatchNotesLabels> = {
  en: {
    toggle: 'Patch Notes',
    title: 'ATLYSS Update Patch Notes',
    subtitle: 'Summary of official Steam updates and hotfixes through 12026.a3.',
    versionLabel: 'Select Update:',
    highlightsLabel: 'Key Changes',
  },
  zh: {
    toggle: '更新日誌',
    title: 'ATLYSS 更新日誌',
    subtitle: '截至 12026.a3 的 Steam 官方更新與熱修復摘要。',
    versionLabel: '選擇版本：',
    highlightsLabel: '主要變更',
  },
  'zh-CN': {
    toggle: '更新日志',
    title: 'ATLYSS 更新日志',
    subtitle: '截至 12026.a3 的 Steam 官方更新与热修复摘要。',
    versionLabel: '选择版本：',
    highlightsLabel: '主要变更',
  },
  jp: {
    toggle: 'パッチノート',
    title: 'ATLYSS アップデート情報',
    subtitle: '12026.a3 までの公式 Steam アップデートとホットフィックスの概要。',
    versionLabel: 'バージョン選択:',
    highlightsLabel: '主な変更点',
  },
  ko: {
    toggle: '패치 노트',
    title: 'ATLYSS 업데이트 패치 노트',
    subtitle: '12026.a3까지의 공식 Steam 업데이트 및 핫픽스 요약.',
    versionLabel: '업데이트 선택:',
    highlightsLabel: '주요 변경 사항',
  },
  es: {
    toggle: 'Notas del parche',
    title: 'Notas de actualización de ATLYSS',
    subtitle: 'Resumen de actualizaciones y correcciones oficiales de Steam hasta 12026.a3.',
    versionLabel: 'Seleccionar actualización:',
    highlightsLabel: 'Cambios principales',
  },
  'es-419': {
    toggle: 'Notas del parche',
    title: 'Notas de actualización de ATLYSS',
    subtitle: 'Resumen de actualizaciones y parches oficiales de Steam hasta 12026.a3.',
    versionLabel: 'Seleccionar actualización:',
    highlightsLabel: 'Cambios principales',
  },
  pt: {
    toggle: 'Notas da atualização',
    title: 'Notas de atualização de ATLYSS',
    subtitle: 'Resumo das atualizações e correções oficiais da Steam até 12026.a3.',
    versionLabel: 'Selecionar atualização:',
    highlightsLabel: 'Principais mudanças',
  },
  'pt-PT': {
    toggle: 'Notas de atualização',
    title: 'Notas de atualização do ATLYSS',
    subtitle: 'Resumo das atualizações e correções oficiais do Steam até 12026.a3.',
    versionLabel: 'Selecionar atualização:',
    highlightsLabel: 'Principais alterações',
  },
  fr: {
    toggle: 'Notes de patch',
    title: 'Notes de mise à jour ATLYSS',
    subtitle: 'Résumé des mises à jour et correctifs officiels Steam jusqu’à 12026.a3.',
    versionLabel: 'Choisir la mise à jour :',
    highlightsLabel: 'Changements clés',
  },
  de: {
    toggle: 'Patchnotes',
    title: 'ATLYSS-Update-Patchnotes',
    subtitle: 'Übersicht der offiziellen Steam-Updates und Hotfixes bis 12026.a3.',
    versionLabel: 'Update wählen:',
    highlightsLabel: 'Wichtigste Änderungen',
  },
  it: {
    toggle: 'Note della patch',
    title: 'Note di aggiornamento ATLYSS',
    subtitle: 'Riepilogo degli aggiornamenti e hotfix ufficiali Steam fino a 12026.a3.',
    versionLabel: 'Seleziona aggiornamento:',
    highlightsLabel: 'Modifiche principali',
  },
  nl: {
    toggle: 'Patchnotes',
    title: 'ATLYSS-updatenotes',
    subtitle: 'Overzicht van officiële Steam-updates en hotfixes tot 12026.a3.',
    versionLabel: 'Selecteer update:',
    highlightsLabel: 'Belangrijkste wijzigingen',
  },
  pl: {
    toggle: 'Lista zmian',
    title: 'Notatki do aktualizacji ATLYSS',
    subtitle: 'Podsumowanie oficjalnych aktualizacji i poprawek Steam do 12026.a3.',
    versionLabel: 'Wybierz aktualizację:',
    highlightsLabel: 'Najważniejsze zmiany',
  },
  cs: {
    toggle: 'Poznámky k aktualizaci',
    title: 'Poznámky k aktualizacím ATLYSS',
    subtitle: 'Přehled oficiálních aktualizací a oprav na Steamu až po 12026.a3.',
    versionLabel: 'Vyberte aktualizaci:',
    highlightsLabel: 'Hlavní změny',
  },
  da: {
    toggle: 'Opdateringsnoter',
    title: 'ATLYSS-opdateringsnoter',
    subtitle: 'Oversigt over officielle Steam-opdateringer og rettelser til og med 12026.a3.',
    versionLabel: 'Vælg opdatering:',
    highlightsLabel: 'Vigtigste ændringer',
  },
  no: {
    toggle: 'Oppdateringsnotater',
    title: 'ATLYSS-oppdateringsnotater',
    subtitle: 'Sammendrag av offisielle Steam-oppdateringer og feilrettinger til 12026.a3.',
    versionLabel: 'Velg oppdatering:',
    highlightsLabel: 'Viktigste endringer',
  },
  sv: {
    toggle: 'Versionsanteckningar',
    title: 'ATLYSS uppdateringsanteckningar',
    subtitle: 'Sammanfattning av officiella Steam-uppdateringar och snabbkorrigeringar till 12026.a3.',
    versionLabel: 'Välj uppdatering:',
    highlightsLabel: 'Viktiga ändringar',
  },
  fi: {
    toggle: 'Päivitysmuistiinpanot',
    title: 'ATLYSS-päivitysmuistiinpanot',
    subtitle: 'Yhteenveto virallisista Steam-päivityksistä ja korjauksista versioon 12026.a3 asti.',
    versionLabel: 'Valitse päivitys:',
    highlightsLabel: 'Tärkeimmät muutokset',
  },
  hu: {
    toggle: 'Frissítési jegyzék',
    title: 'ATLYSS frissítési jegyzék',
    subtitle: 'A hivatalos Steam-frissítések és javítások összefoglalója 12026.a3-ig.',
    versionLabel: 'Frissítés kiválasztása:',
    highlightsLabel: 'Főbb változások',
  },
  ro: {
    toggle: 'Note de patch',
    title: 'Note de actualizare ATLYSS',
    subtitle: 'Rezumatul actualizărilor și remedierilor oficiale Steam până la 12026.a3.',
    versionLabel: 'Selectează actualizarea:',
    highlightsLabel: 'Modificări cheie',
  },
  bg: {
    toggle: 'Бележки по актуализацията',
    title: 'Бележки по актуализациите на ATLYSS',
    subtitle: 'Обобщение на официалните актуализации и корекции в Steam до 12026.a3.',
    versionLabel: 'Изберете актуализация:',
    highlightsLabel: 'Основни промени',
  },
  el: {
    toggle: 'Σημειώσεις ενημέρωσης',
    title: 'Σημειώσεις ενημερώσεων ATLYSS',
    subtitle: 'Σύνοψη επίσημων ενημερώσεων και διορθώσεων Steam έως 12026.a3.',
    versionLabel: 'Επιλέξτε ενημέρωση:',
    highlightsLabel: 'Βασικές αλλαγές',
  },
  ru: {
    toggle: 'Список изменений',
    title: 'Примечания к обновлениям ATLYSS',
    subtitle: 'Краткий обзор официальных обновлений и исправлений Steam вплоть до 12026.a3.',
    versionLabel: 'Выберите обновление:',
    highlightsLabel: 'Основные изменения',
  },
  uk: {
    toggle: 'Список змін',
    title: 'Примітки до оновлень ATLYSS',
    subtitle: 'Огляд офіційних оновлень і виправлень Steam до версії 12026.a3.',
    versionLabel: 'Оберіть оновлення:',
    highlightsLabel: 'Основні зміни',
  },
  tr: {
    toggle: 'Yama notları',
    title: 'ATLYSS güncelleme notları',
    subtitle: '12026.a3 sürümüne kadar resmî Steam güncellemeleri ve düzeltmeleri özeti.',
    versionLabel: 'Güncelleme seçin:',
    highlightsLabel: 'Öne çıkan değişiklikler',
  },
  vi: {
    toggle: 'Ghi chú cập nhật',
    title: 'Ghi chú cập nhật ATLYSS',
    subtitle: 'Tóm tắt các bản cập nhật và bản vá chính thức trên Steam đến 12026.a3.',
    versionLabel: 'Chọn bản cập nhật:',
    highlightsLabel: 'Thay đổi chính',
  },
  id: {
    toggle: 'Catatan patch',
    title: 'Catatan Pembaruan ATLYSS',
    subtitle: 'Ringkasan pembaruan dan perbaikan resmi Steam hingga 12026.a3.',
    versionLabel: 'Pilih Pembaruan:',
    highlightsLabel: 'Perubahan Utama',
  },
  ms: {
    toggle: 'Nota tampalan',
    title: 'Nota Kemas Kini ATLYSS',
    subtitle: 'Ringkasan kemas kini dan pembetulan rasmi Steam sehingga 12026.a3.',
    versionLabel: 'Pilih Kemas Kini:',
    highlightsLabel: 'Perubahan Utama',
  },
  th: {
    toggle: 'บันทึกอัปเดต',
    title: 'บันทึกการอัปเดต ATLYSS',
    subtitle: 'สรุปอัปเดตและแพตช์แก้ไขอย่างเป็นทางการบน Steam จนถึง 12026.a3',
    versionLabel: 'เลือกอัปเดต:',
    highlightsLabel: 'การเปลี่ยนแปลงสำคัญ',
  },
  hi: {
    toggle: 'पैच नोट्स',
    title: 'ATLYSS अपडेट पैच नोट्स',
    subtitle: '12026.a3 तक आधिकारिक Steam अपडेट और हॉटफ़िक्स का सारांश।',
    versionLabel: 'अपडेट चुनें:',
    highlightsLabel: 'मुख्य बदलाव',
  },
  ar: {
    toggle: 'ملاحظات التحديث',
    title: 'ملاحظات تحديثات ATLYSS',
    subtitle: 'ملخص التحديثات والإصلاحات الرسمية على Steam حتى 12026.a3.',
    versionLabel: 'اختر التحديث:',
    highlightsLabel: 'أبرز التغييرات',
  },
};
