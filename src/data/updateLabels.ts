import type { LanguageCode } from './translations';

export interface UpdateFilterLabels {
  allUpdates: string;
  colUpdate: string;
}

export const UPDATE_FILTER_LABELS: Record<LanguageCode, UpdateFilterLabels> = {
  en: { allUpdates: 'All Updates', colUpdate: 'Update' },
  zh: { allUpdates: '全部版本', colUpdate: '加入版本' },
  'zh-CN': { allUpdates: '全部版本', colUpdate: '加入版本' },
  jp: { allUpdates: '全アップデート', colUpdate: '追加バージョン' },
  ko: { allUpdates: '전체 업데이트', colUpdate: '추가 버전' },
  es: { allUpdates: 'Todas las versiones', colUpdate: 'Actualización' },
  'es-419': { allUpdates: 'Todas las versiones', colUpdate: 'Actualización' },
  pt: { allUpdates: 'Todas as atualizações', colUpdate: 'Atualização' },
  'pt-PT': { allUpdates: 'Todas as atualizações', colUpdate: 'Atualização' },
  fr: { allUpdates: 'Toutes les mises à jour', colUpdate: 'Mise à jour' },
  de: { allUpdates: 'Alle Updates', colUpdate: 'Update' },
  it: { allUpdates: 'Tutti gli aggiornamenti', colUpdate: 'Aggiornamento' },
  nl: { allUpdates: 'Alle updates', colUpdate: 'Update' },
  pl: { allUpdates: 'Wszystkie aktualizacje', colUpdate: 'Aktualizacja' },
  cs: { allUpdates: 'Všechny aktualizace', colUpdate: 'Aktualizace' },
  da: { allUpdates: 'Alle opdateringer', colUpdate: 'Opdatering' },
  no: { allUpdates: 'Alle oppdateringer', colUpdate: 'Oppdatering' },
  sv: { allUpdates: 'Alla uppdateringar', colUpdate: 'Uppdatering' },
  fi: { allUpdates: 'Kaikki päivitykset', colUpdate: 'Päivitys' },
  hu: { allUpdates: 'Minden frissítés', colUpdate: 'Frissítés' },
  ro: { allUpdates: 'Toate actualizările', colUpdate: 'Actualizare' },
  bg: { allUpdates: 'Всички актуализации', colUpdate: 'Актуализация' },
  el: { allUpdates: 'Όλες οι ενημερώσεις', colUpdate: 'Ενημέρωση' },
  ru: { allUpdates: 'Все обновления', colUpdate: 'Обновление' },
  uk: { allUpdates: 'Усі оновлення', colUpdate: 'Оновлення' },
  tr: { allUpdates: 'Tüm güncellemeler', colUpdate: 'Güncelleme' },
  vi: { allUpdates: 'Tất cả bản cập nhật', colUpdate: 'Bản cập nhật' },
  id: { allUpdates: 'Semua pembaruan', colUpdate: 'Pembaruan' },
  ms: { allUpdates: 'Semua kemas kini', colUpdate: 'Kemas kini' },
  th: { allUpdates: 'ทุกอัปเดต', colUpdate: 'อัปเดต' },
  hi: { allUpdates: 'सभी अपडेट', colUpdate: 'अपडेट' },
  ar: { allUpdates: 'كل التحديثات', colUpdate: 'التحديث' },
};
