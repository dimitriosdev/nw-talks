export type Language = "el" | "en";
export type ThemeMode = "light" | "dark";

export const DEFAULT_LANGUAGE: Language = "el";
export const DEFAULT_THEME: ThemeMode = "light";

export const translations = {
  el: {
    appTitle: "NW-Talks",
    nav: {
      schedule: "Πρόγραμμα",
      talks: "Ομιλίες",
      overview: "Επισκόπηση",
      speakers: "Ομιλητές",
      settings: "Ρυθμίσεις",
      admin: "Διαχείριση",
      signOut: "Αποσύνδεση",
      signIn: "Σύνδεση",
      adminTabs: "Καρτέλες διαχείρισης",
      toggleMenu: "Εναλλαγή μενού",
      language: "Γλώσσα",
      theme: "Θέμα",
      light: "Φωτεινό",
      dark: "Σκοτεινό",
      greek: "Ελληνικά",
      english: "Αγγλικά",
    },
    common: {
      today: "Σήμερα",
      backToTop: "Πάνω",
      noSpeakerAssigned: "Δεν έχει οριστεί ομιλητής",
      openInAdminSchedule: "Άνοιγμα στη διαχείριση προγράμματος",
      clearSearch: "Καθαρισμός αναζήτησης",
      loading: "Φόρτωση...",
      save: "Αποθήκευση",
      saving: "Αποθήκευση...",
      noResults: "Δεν βρέθηκαν αποτελέσματα",
      whatsappNotify: "WhatsApp",
      whatsappReminderGreeting:
        "Αγαπητέ {name},\n\nΣας υπενθυμίζουμε για την ομιλία σας:",
    },
    status: {
      confirmed: "Επιβεβαιωμένη",
      open: "Ανοιχτή",
      cancelled: "Ακυρωμένη",
      zoom: "Zoom",
      physical: "Φυσική παρουσία",
    },
    home: {
      title: "Πρόγραμμα",
      emptyForYear: "Δεν βρέθηκαν ομιλίες για το {year}.",
    },
    talks: {
      title: "Ομιλίες",
      showGuide: "Εμφάνιση οδηγιών",
      hideGuide: "Απόκρυψη οδηγιών",
      talks: "ομιλίες",
      available: "διαθέσιμες",
      notRecommended: "παρουσιάστηκε πρόσφατα",
      tooRecent: "πολύ πρόσφατες",
      scheduled: "προγραμματισμένες",
      showing: "Εμφάνιση:",
      allTalks: "Όλες οι ομιλίες",
      clickGuide:
        "Πατήστε ένα φίλτρο για φιλτράρισμα. Πατήστε ξανά για εμφάνιση όλων.",
      greenGuide: "12+ μήνες - ασφαλές για παρουσίαση",
      orangeGuide: "6-12 μήνες - καλύτερα να περιμένει",
      redGuide:
        "Μη διαθέσιμες - δεν μπορούν να ανατεθούν από την ημερομηνία ισχύος",
      scheduledGuide: "Προγραμματισμένη για το μέλλον - μη διαθέσιμη",
      searchPlaceholder: "Αναζήτηση με τίτλο ή αριθμό...",
      announcementLabel: "Ανακοινώσεις",
      announcementDate: "Δεκέμβριος 2026",
      showAnnouncements: "Εμφάνιση ανακοινώσεων",
      hideAnnouncements: "Απόκρυψη ανακοινώσεων",
      restrictedTalkAnnouncementTitle:
        "Η ομιλία Αρ. 108 δεν πρέπει να εκφωνείται",
      restrictedTalkAnnouncementBody:
        "Δεν πρέπει να εκφωνείται μεταξύ των μηνών Ιανουαρίου και Σεπτεμβρίου του 2027.",
      revisedTalksAnnouncementTitle:
        "Αναθεωρήθηκαν τα σχέδια των δημόσιων ομιλιών",
      revisedTalksAnnouncementBody:
        "Αρ. 57, 122, 123 και 130. Οι δημόσιοι ομιλητές πρέπει να βεβαιωθούν ότι χρησιμοποιούν την τελευταία έκδοση των σχεδίων.",
      februaryRevisedTalksAnnouncementTitle:
        "Πρόσφατα αναθεωρήθηκαν τα σχέδια των δημόσιων ομιλιών",
      februaryRevisedTalksAnnouncementBody:
        "Αρ. 47, 112 και 131 και μπορούν να χρησιμοποιούνται και πάλι. Αναθεωρήθηκε επίσης το σχέδιο δημόσιας ομιλίας Αρ. 63. Οι δημόσιοι ομιλητές πρέπει να βεβαιωθούν ότι χρησιμοποιούν την τελευταία έκδοση των σχεδίων.",
      februaryAnnouncementDate: "Φεβρουάριος 2026",
      filteredBy: "φιλτραρισμένο κατά",
      matching: "ταιριάζει με",
      talk: "ομιλία",
      talksCount: "ομιλίες",
      noTalksFound: "Δεν βρέθηκαν ομιλίες",
      tryAdjusting: "Δοκιμάστε άλλη αναζήτηση ή φίλτρο",
      retiredLabel: "μη διαθέσιμες",
      retiredShort: "μη διαθέσιμες",
      retiredAfter: "Καταργείται από {date}",
      retiredBlocked: "Δεν μπορεί να ανατεθεί από {date} και μετά",
      retiredSaveError:
        "Η ομιλία #{id} έχει καταργηθεί και δεν μπορεί να ανατεθεί από {date} και μετά.",
      restrictedBlocked:
        "Δεν μπορεί να ανατεθεί κατά τη διάρκεια της περιορισμένης περιόδου",
      restrictedSaveError:
        "Η ομιλία #{id} δεν είναι διαθέσιμη για την επιλεγμένη ημερομηνία.",
      unavailableFrom: "Μη διαθέσιμη από {date} μέχρι νεότερης ανακοίνωσης",
      unavailableBetween: "Μη διαθέσιμη από {start} έως {end}",
      neverPresented: "Δεν έχει παρουσιαστεί",
      lastPresented: "Τελευταία:",
      monthsAgo: "μήνες πριν",
      presentation: "παρουσίαση",
      presentations: "παρουσιάσεις",
      freshness: {
        greenLabel: "Διαθέσιμη",
        greenShort: "Διαθέσιμη",
        greenDescription: "12+ μήνες - ασφαλές για παρουσίαση",
        orangeLabel: "συνιστάται να παρουσιαστεί αργότερα",
        orangeShort: "Προσοχή",
        orangeDescription: "6-12 μήνες - καλύτερα να περιμένει",
        redLabel: "Πολύ πρόσφατη",
        redShort: "Πολύ πρόσφατη",
        redDescription: "< 6 μήνες - απαιτείται έγκριση διαχειριστή",
      },
      scheduledLabel: "Προγραμματισμένη",
      scheduledShort: "Προγραμματισμένη",
      scheduledDescription: "Θα παρουσιαστεί σύντομα - μη διαθέσιμη",
      notAvailable: "Μη διαθέσιμη",
      scheduledFor: "Προγρ.:",
      scheduledPresenter: "Ομιλητής:",
    },
    login: {
      title: "Σύνδεση Διαχείρισης",
      subtitle:
        "Συνδεθείτε με τον λογαριασμό Google για να διαχειριστείτε πρόγραμμα, ομιλητές και ομιλίες.",
      signInGoogle: "Σύνδεση με Google",
      signingIn: "Σύνδεση...",
      signInFailed: "Η σύνδεση απέτυχε",
    },
    adminOverview: {
      title: "Επισκόπηση",
      unassigned: "Χωρίς ανάθεση",
      confirmed: "Επιβεβαιωμένες",
      cancelled: "Ακυρωμένες",
    },
    settings: {
      title: "Ρυθμίσεις",
      meetingDay: "Ημέρα συνάθροισης Σαββατοκύριακου",
      meetingDayHelp:
        "Ορίστε την ημέρα συνάθροισης ανά έτος. Προεπιλογή: Κυριακή.",
      active: "Ενεργό",
      sat: "Σάβ",
      sun: "Κυρ",
      followingYear: "Επόμενο έτος",
      nextYearBadge: "(επόμενο έτος)",
      localCongregation: "Τοπική εκκλησία",
      localCongregationHint:
        "Οι ομιλητές των οποίων η εκκλησία ταιριάζει με αυτή την τιμή θεωρούνται τοπικοί.",
      congregationDetails: "Λεπτομέρειες εκκλησίας",
      congregationAddress: "Διεύθυνση εκκλησίας",
      congregationAddressPlaceholder: "π.χ. Λεωφ. Αθηνών 12, Αθήνα",
      congregationTime: "Ώρα συνάθροισης",
      congregationTimePlaceholder: "π.χ. 10:00",
      congregationDayHint:
        "Η ημέρα συνάθροισης προκύπτει από τη ρύθμιση ημέρας Σαββατοκύριακου παραπάνω.",
      zoomSection: "Zoom",
      zoomUrl: "Σύνδεσμος Zoom",
      zoomUrlPlaceholder: "https://zoom.us/j/...",
      zoomMeetingId: "ID συνάντησης Zoom",
      zoomMeetingIdPlaceholder: "π.χ. 123 456 7890",
      zoomPassword: "Κωδικός Zoom",
      zoomPasswordPlaceholder: "κωδικός πρόσβασης",
      adminEmails: "Email διαχειριστών",
      add: "Προσθήκη",
      noAdminEmails:
        "Δεν υπάρχουν email διαχειριστών. Προσθέστε τουλάχιστον ένα για πρόσβαση διαχείρισης.",
      saveSettings: "Αποθήκευση ρυθμίσεων",
      settingsSaved: "Οι ρυθμίσεις αποθηκεύτηκαν.",
      prefsHint:
        "Η γλώσσα και το θέμα αλλάζουν από τη γραμμή πλοήγησης για κάθε χρήστη.",
    },
  },
  en: {
    appTitle: "NW-Talks",
    nav: {
      schedule: "Schedule",
      talks: "Talks",
      overview: "Overview",
      speakers: "Speakers",
      settings: "Settings",
      admin: "Admin",
      signOut: "Sign out",
      signIn: "Sign in",
      adminTabs: "Admin tabs",
      toggleMenu: "Toggle menu",
      language: "Language",
      theme: "Theme",
      light: "Light",
      dark: "Dark",
      greek: "Greek",
      english: "English",
    },
    common: {
      today: "Today",
      backToTop: "Back to top",
      noSpeakerAssigned: "No speaker assigned",
      openInAdminSchedule: "Open in admin schedule",
      clearSearch: "Clear search",
      loading: "Loading...",
      save: "Save",
      saving: "Saving...",
      noResults: "No results",
      whatsappNotify: "WhatsApp",
      whatsappReminderGreeting:
        "Dear {name},\n\nThis is a reminder about your assigned talk:",
    },
    status: {
      confirmed: "Confirmed",
      open: "Open",
      cancelled: "Cancelled",
      zoom: "Zoom",
      physical: "Physical Presence",
    },
    home: {
      title: "Schedule",
      emptyForYear: "No talks found for {year}.",
    },
    talks: {
      title: "Talk Gallery",
      showGuide: "Show guide",
      hideGuide: "Hide guide",
      talks: "talks",
      available: "available",
      notRecommended: "not recommended",
      tooRecent: "too recent",
      scheduled: "scheduled",
      showing: "Showing:",
      allTalks: "All talks",
      clickGuide: "Click a filter to narrow the list. Click again to show all.",
      greenGuide: "12+ months - safe to present",
      orangeGuide: "6-12 months - consider waiting",
      redGuide: "Unavailable - cannot be assigned from the effective date",
      scheduledGuide: "Scheduled for future - not available",
      searchPlaceholder: "Search by title or number...",
      announcementLabel: "Announcements",
      announcementDate: "December 2026",
      showAnnouncements: "Show announcements",
      hideAnnouncements: "Hide announcements",
      restrictedTalkAnnouncementTitle:
        "Public Talk No. 108 must not be presented",
      restrictedTalkAnnouncementBody:
        "It must not be presented between January and September 2027.",
      revisedTalksAnnouncementTitle:
        "The outlines for the following public talks have been revised",
      revisedTalksAnnouncementBody:
        "Nos. 57, 122, 123, and 130. Public speakers should ensure they use the latest edition of the outlines.",
      februaryRevisedTalksAnnouncementTitle:
        "Public talk outlines were recently revised",
      februaryRevisedTalksAnnouncementBody:
        "Nos. 47, 112, and 131 have been revised and may be used again. Public Talk No. 63 has also been revised. Public speakers should ensure they use the latest edition of the outlines.",
      februaryAnnouncementDate: "February 2026",
      filteredBy: "filtered by",
      matching: "matching",
      talk: "talk",
      talksCount: "talks",
      noTalksFound: "No talks found",
      tryAdjusting: "Try adjusting your search or filter",
      retiredLabel: "Unavailable",
      retiredShort: "Unavailable",
      retiredAfter: "Retired after {date}",
      retiredBlocked: "Cannot be assigned on or after {date}",
      retiredSaveError:
        "Talk #{id} has been retired and cannot be assigned on or after {date}.",
      restrictedBlocked:
        "Cannot be assigned during the restricted period",
      restrictedSaveError:
        "Talk #{id} is unavailable on the selected date.",
      unavailableFrom: "Unavailable from {date} until further notice",
      unavailableBetween: "Unavailable from {start} through {end}",
      neverPresented: "Never presented",
      lastPresented: "Last:",
      monthsAgo: "mo ago",
      presentation: "presentation",
      presentations: "presentations",
      freshness: {
        greenLabel: "Available",
        greenShort: "Available",
        greenDescription: "12+ months - safe to present",
        orangeLabel: "Not recommended",
        orangeShort: "Caution",
        orangeDescription: "6-12 months - consider waiting",
        redLabel: "Too recent",
        redShort: "Too recent",
        redDescription: "< 6 months - admin override required",
      },
      scheduledLabel: "Scheduled",
      scheduledShort: "Scheduled",
      scheduledDescription: "Will be presented soon - not available",
      notAvailable: "Not available",
      scheduledFor: "Sched.:",
      scheduledPresenter: "Presenter:",
    },
    login: {
      title: "Admin Sign In",
      subtitle:
        "Sign in with your Google account to manage schedules, speakers, and talks.",
      signInGoogle: "Sign in with Google",
      signingIn: "Signing in...",
      signInFailed: "Sign-in failed",
    },
    adminOverview: {
      title: "Overview",
      unassigned: "Unassigned",
      confirmed: "Confirmed",
      cancelled: "Cancelled",
    },
    settings: {
      title: "Settings",
      meetingDay: "Weekend Meeting Day",
      meetingDayHelp:
        "Toggle the meeting day for each year. Default is Sunday.",
      active: "Active",
      sat: "Sat",
      sun: "Sun",
      followingYear: "Following year",
      nextYearBadge: "(next year)",
      localCongregation: "Local Congregation",
      localCongregationHint:
        "Speakers whose congregation matches this name are considered local.",
      congregationDetails: "Congregation details",
      congregationAddress: "Congregation Address",
      congregationAddressPlaceholder: "e.g. 12 Main St, Athens",
      congregationTime: "Meeting Time",
      congregationTimePlaceholder: "e.g. 10:00",
      congregationDayHint:
        "The meeting day is derived from the Weekend Meeting Day setting above.",
      zoomSection: "Zoom",
      zoomUrl: "Zoom URL",
      zoomUrlPlaceholder: "https://zoom.us/j/...",
      zoomMeetingId: "Zoom Meeting ID",
      zoomMeetingIdPlaceholder: "e.g. 123 456 7890",
      zoomPassword: "Zoom Password",
      zoomPasswordPlaceholder: "meeting password",
      adminEmails: "Admin Emails",
      add: "Add",
      noAdminEmails:
        "No admin emails configured. Add at least one to enable admin access.",
      saveSettings: "Save Settings",
      settingsSaved: "Settings saved.",
      prefsHint:
        "Language and theme are user preferences and can be changed from the navbar.",
    },
  },
} as const;

export type AppTranslations = (typeof translations)[Language];

export function getTranslations(language: Language): AppTranslations {
  return translations[language];
}

export function formatText(
  template: string,
  replacements: Record<string, string | number>,
): string {
  return Object.entries(replacements).reduce(
    (value, [key, replacement]) =>
      value.replaceAll(`{${key}}`, String(replacement)),
    template,
  );
}
