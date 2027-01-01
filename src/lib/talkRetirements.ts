import type { Language } from "@/lib/localization";

export interface TalkAvailabilityNotice {
  id: string;
  announcementDate: string;
  effectiveDate: string;
  /** Exclusive end date for a temporary restriction; null means until further notice. */
  endDate: string | null;
  status: "unavailable" | "available";
  talkIds: number[];
  summary: Record<Language, string>;
  showTalkIds: boolean;
}

export const TALK_AVAILABILITY_NOTICES: TalkAvailabilityNotice[] = [
  {
    id: "retired-public-talk-135-2026-01-01",
    announcementDate: "2026-01-01",
    effectiveDate: "2026-01-01",
    endDate: null,
    status: "unavailable",
    talkIds: [135],
    summary: {
      el: "Η δημόσια ομιλία Αρ. 135 με τίτλο «Η Ιερότητα της Ζωής και του Αίματος» έχει καταργηθεί και δεν πρέπει πλέον να εκφωνείται.",
      en: "Public Talk No. 135, “The Sanctity of Life and Blood,” has been retired and must not be presented.",
    },
    showTalkIds: false,
  },
  {
    id: "no-public-talk-108-january-september-2027",
    announcementDate: "2026-12-01",
    effectiveDate: "2027-01-01",
    endDate: "2027-10-01",
    status: "unavailable",
    talkIds: [108],
    summary: {
      el: "Σας παρακαλούμε να σημειώσετε ότι η ομιλία με θέμα «Μπορείτε να Ατενίζετε το Μέλλον με Πεποίθηση!» (Αρ. 108) δεν πρέπει να εκφωνείται μεταξύ των μηνών Ιανουαρίου και Σεπτεμβρίου του 2027. Δεν πρέπει να εκφωνείται μεταξύ 1 Ιανουαρίου και 30 Σεπτεμβρίου 2027",
      en: "Must not be presented between January 1 and September 30, 2027",
    },
    showTalkIds: false,
  },
  {
    id: "no-public-talk-118-after-2026-05-01",
    announcementDate: "2026-02-01",
    effectiveDate: "2026-05-01",
    endDate: null,
    status: "unavailable",
    talkIds: [118],
    summary: {
      el: "Μία από τις δημόσιες ομιλίες του επισκόπου περιοχής για το υπηρεσιακό έτος 2027 θα είναι η αναθεωρημένη έκδοση της υπάρχουσας δημόσιας ομιλία «Ας Βλέπουμε τους Νέους από την Άποψη του Ιεχωβά» (Αρ. 118). Επομένως, η δημόσια ομιλία Αρ. 118 δεν πρέπει να εκφωνείται μετά την 1η Μαΐου 2026.",
      en: "One of the circuit overseer's public talks for the 2027 service year will be the revised edition of the existing public talk “Let Us Look Upon Young People From Jehovah's Perspective” (No. 118). Therefore, Public Talk No. 118 must not be presented after May 1, 2026.",
    },
    showTalkIds: false,
  },
  {
    id: "retired-public-talks-2026-09-01",
    effectiveDate: "2026-09-01",
    announcementDate: "2026-05-01",
    endDate: null,
    status: "unavailable",
    talkIds: [
      84, 85, 87, 92, 94, 97, 105, 106, 109, 117, 119, 120, 124, 126, 139, 141,
      144, 145, 148, 149, 151, 154, 155, 157, 158, 163, 164, 165, 167, 168,
    ],
    summary: {
      el: "Τα ακόλουθα 45λεπτα σχέδια δημόσιων ομιλιών έχουν καταργηθεί και δεν πρέπει να χρησιμοποιούνται μετά την",
      en: "The following 45-minute public talk outlines have been retired and must not be used after",
    },
    showTalkIds: true,
  },
];

/** Later effective notices override earlier notices for the same talk and date. */
export function getTalkUnavailability(
  talkId: number,
  date: string,
  notices: readonly TalkAvailabilityNotice[] = TALK_AVAILABILITY_NOTICES,
): TalkAvailabilityNotice | null {
  let latest: TalkAvailabilityNotice | null = null;
  for (const notice of notices) {
    if (
      !notice.talkIds.includes(talkId) ||
      date < notice.effectiveDate ||
      (notice.endDate !== null && date >= notice.endDate)
    )
      continue;

    if (
      latest === null ||
      notice.effectiveDate > latest.effectiveDate ||
      (notice.effectiveDate === latest.effectiveDate &&
        notice.announcementDate > latest.announcementDate)
    )
      latest = notice;
  }
  return latest?.status === "unavailable" ? latest : null;
}
