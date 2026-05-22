export type Lang = "en" | "de" | "pl" | "es" | "it";

export const LANGUAGES: { code: Lang; label: string; flag: string }[] = [
  { code: "en", label: "EN", flag: "🇬🇧" },
  { code: "de", label: "DE", flag: "🇩🇪" },
  { code: "pl", label: "PL", flag: "🇵🇱" },
  { code: "es", label: "ES", flag: "🇪🇸" },
  { code: "it", label: "IT", flag: "🇮🇹" },
];

const t = {
  en: {
    nav: {
      services: "Services",
      manufacturers: "Manufacturers",
      whyUs: "Why Us",
      faqs: "FAQs",
      requestQuote: "Request Quote",
    },
    hero: {
      badge: "Your Global Automation Solution Partner",
      line1: "Eliminate Downtime.",
      line2: "Source Any Part,",
      highlight: "Anywhere.",
      description:
        "OC Automation connects manufacturers and engineers with 500,000+ automation and control components globally. From rare legacy parts to same-day sourcing — we keep your operations running.",
      cta1: "Request a Quote",
      cta2: "Our Services",
      trust1: "Trusted global supplier",
      trust2: "Fast turnaround guaranteed",
      trust3: "Worldwide delivery",
      stat1: "Parts in Network",
      stat2: "Average Quote Time",
      stat3: "Countries Served",
      stat4: "Customer Satisfaction",
    },
    manufacturers: { heading: "Authorised Sourcing Partner For" },
    services: {
      eyebrow: "What We Do",
      heading: "End-to-End Automation Support",
      sub: "Three core services designed to keep your manufacturing and processing operations running without interruption.",
      badge: "Most Popular",
      cta: "Get a Quote",
      items: [
        {
          subtitle: "Global Sourcing",
          title: "Parts Acquisition",
          description:
            "Access our network of 500,000+ automation and control components. We source rare, legacy, and hard-to-find parts that standard distributors can't supply — fast.",
          features: ["Same-day quotes available", "Genuine & tested parts", "Full traceability"],
        },
        {
          subtitle: "Unit Replacement",
          title: "Service Exchange",
          description:
            "Send us your faulty unit and receive a fully tested, functional replacement — minimising downtime and avoiding the long lead times of new orders.",
          features: ["Rapid turnaround", "Fully tested units", "Like-for-like replacement"],
        },
        {
          subtitle: "Component Restoration",
          title: "Repair Service",
          description:
            "Our expert engineers restore defective automation equipment to full working specification, extending component life and reducing capital expenditure.",
          features: ["Expert diagnostics", "OEM-grade repair", "12-month warranty"],
        },
      ],
    },
    whyUs: {
      eyebrow: "Why OC Automation",
      heading: "Built for Industrial Reliability",
      sub: "We exist to solve one problem — getting the right part to the right place at the right time.",
      items: [
        {
          title: "Unmatched Supplier Network",
          description:
            "Over 500 vetted global suppliers give us access to parts that other distributors simply cannot source — including discontinued and obsolete components.",
        },
        {
          title: "Transparent, Tailored Pricing",
          description:
            "No hidden fees. Every quote is itemised, competitive, and structured to your specific project needs. We work to your budget, not the other way around.",
        },
        {
          title: "Dedicated Account Managers",
          description:
            "A named expert handles your account from first contact to delivery. You always know who to call and they always know your history.",
        },
        {
          title: "Speed When It Matters",
          description:
            "Emergency sourcing available 24/7. When your line is down, every hour costs money — we understand urgency and act accordingly.",
        },
        {
          title: "Quality You Can Trust",
          description:
            "Every part is verified for authenticity and condition. We never supply grey-market or unverified components.",
        },
        {
          title: "Reduced Operational Costs",
          description:
            "Our repair and service exchange programmes can reduce component costs by up to 60% compared to buying new from OEM.",
        },
      ],
    },
    quote: {
      eyebrow: "Get Started",
      heading: "Request a Quote",
      sub: "Fill in your requirements and we'll get back to you within 24 hours with a competitive quote.",
      successTitle: "Enquiry Received!",
      successMsg: "Thank you for your request. A member of our team will contact you within 24 hours.",
      submitAnother: "Submit Another Enquiry",
      errorMsg: "Something went wrong. Please email us directly at contact@oc-automation.com",
      secCompany: "Company Details",
      secPart: "Part / Component Details",
      labels: {
        company: "Company Name *",
        contact: "Contact Name *",
        email: "Email Address *",
        phone: "Phone Number",
        country: "Country *",
        service: "Service Required *",
        partNumber: "Part Number(s)",
        manufacturer: "Manufacturer / Brand",
        quantity: "Quantity Required",
        urgency: "Urgency",
        message: "Additional Information",
      },
      placeholders: {
        company: "Acme Industries Ltd",
        contact: "John Smith",
        email: "john@acme.com",
        phone: "+44 7700 900000",
        country: "United Kingdom",
        serviceDefault: "Select a service...",
        partNumber: "e.g. 6ES7 315-2AH14-0AB0",
        manufacturer: "e.g. Siemens",
        urgencyDefault: "Select urgency...",
        message: "Any additional details about your requirement, application, or specific conditions...",
      },
      services: ["Parts Acquisition", "Service Exchange", "Repair Service", "Not Sure"],
      urgency: ["Standard (5-7 days)", "Urgent (24-48 hrs)", "Critical (Same day)"],
      submitBtn: "Submit Enquiry",
      sendingBtn: "Sending Enquiry...",
      consent:
        "By submitting, you agree to be contacted by OC Automation regarding your enquiry. Or call us directly:",
    },
    faq: {
      eyebrow: "FAQs",
      heading: "Common Questions",
      sub: "Can't find an answer? Contact us at",
      items: [
        {
          q: "How quickly can you source a part?",
          a: "For standard parts, we typically provide a quote within 24–48 hours and can arrange delivery within 3–5 business days. For urgent or same-day requirements, call us directly — we have emergency sourcing capability operating 24/7.",
        },
        {
          q: "Do you supply genuine OEM parts only?",
          a: "Yes. We only supply genuine, verified parts from authorised sources. Every component undergoes condition and authenticity checks before dispatch. We never supply grey-market or unverified components.",
        },
        {
          q: "What is the service exchange programme?",
          a: "You send us your faulty unit and we dispatch a fully tested, functional replacement immediately. This eliminates the downtime caused by waiting for a repair and is often more cost-effective than sourcing new.",
        },
        {
          q: "Can you source discontinued or obsolete parts?",
          a: "This is one of our specialities. Our global network of 500+ suppliers gives us access to parts that are no longer in OEM production, including legacy PLCs, servo drives, and control panels.",
        },
        {
          q: "What manufacturers do you support?",
          a: "We support all major manufacturers including Siemens, Mitsubishi, Omron, Fanuc, Beckhoff, Schneider Electric, ABB, Allen-Bradley, Yaskawa, Keyence, Pilz, Phoenix Contact, Lenze, SEW-Eurodrive, and many more.",
        },
        {
          q: "Do you offer a warranty on parts and repairs?",
          a: "Yes. Repaired units carry a 12-month warranty. Parts supplied carry the manufacturer's standard warranty where applicable. Service exchange units are fully tested and carry a 6-month functional warranty.",
        },
        {
          q: "How do I get a quote?",
          a: "Fill in the quote request form on this page with your part details and requirements. Alternatively, email contact@oc-automation.com or call +49 69 34876362 and a dedicated account manager will respond promptly.",
        },
      ],
    },
    footer: {
      tagline:
        "Your global partner for automation and control components. Eliminating downtime through reliable, responsive sourcing.",
      copyright: "OC Automation. All rights reserved.",
      registered: "Registered in Germany · VAT DE000000000",
      services: ["Parts Acquisition", "Service Exchange", "Repair Service"],
      company: ["About Us", "Contact Us", "FAQs"],
      legal: ["Privacy Policy", "Terms & Conditions", "Cookie Policy"],
      servicesTitle: "Services",
      companyTitle: "Company",
      legalTitle: "Legal",
    },
  },

  de: {
    nav: {
      services: "Dienstleistungen",
      manufacturers: "Hersteller",
      whyUs: "Warum Wir",
      faqs: "FAQs",
      requestQuote: "Angebot Anfragen",
    },
    hero: {
      badge: "Ihr globaler Partner für Automatisierungslösungen",
      line1: "Ausfallzeiten eliminieren.",
      line2: "Jedes Teil beschaffen,",
      highlight: "Überall.",
      description:
        "OC Automation verbindet Hersteller und Ingenieure mit über 500.000 Automatisierungs- und Steuerungskomponenten weltweit. Von seltenen Altteilen bis zur Same-Day-Beschaffung — wir halten Ihren Betrieb am Laufen.",
      cta1: "Angebot Anfragen",
      cta2: "Unsere Dienstleistungen",
      trust1: "Vertrauenswürdiger globaler Lieferant",
      trust2: "Schnelle Lieferzeit garantiert",
      trust3: "Weltweite Lieferung",
      stat1: "Teile im Netzwerk",
      stat2: "Ø Angebotszeit",
      stat3: "Belieferte Länder",
      stat4: "Kundenzufriedenheit",
    },
    manufacturers: { heading: "Autorisierter Beschaffungspartner für" },
    services: {
      eyebrow: "Unser Angebot",
      heading: "Ganzheitlicher Automatisierungssupport",
      sub: "Drei Kerndienstleistungen, die dafür sorgen, dass Ihre Fertigungs- und Produktionsprozesse ohne Unterbrechung laufen.",
      badge: "Beliebteste Wahl",
      cta: "Angebot Anfragen",
      items: [
        {
          subtitle: "Globale Beschaffung",
          title: "Teileakquisition",
          description:
            "Greifen Sie auf unser Netzwerk von über 500.000 Automatisierungs- und Steuerungskomponenten zu. Wir beschaffen seltene, veraltete und schwer zu findende Teile, die Standardhändler nicht liefern können — schnell.",
          features: ["Same-Day-Angebote verfügbar", "Originale & geprüfte Teile", "Vollständige Rückverfolgbarkeit"],
        },
        {
          subtitle: "Geräteaustausch",
          title: "Service-Austausch",
          description:
            "Senden Sie uns Ihr defektes Gerät und erhalten Sie einen vollständig getesteten Ersatz — minimale Ausfallzeiten, keine langen Lieferzeiten.",
          features: ["Schnelle Abwicklung", "Vollständig getestete Geräte", "Gleichwertiger Ersatz"],
        },
        {
          subtitle: "Komponentenrestaurierung",
          title: "Reparaturservice",
          description:
            "Unsere erfahrenen Ingenieure stellen defekte Automatisierungsgeräte vollständig wieder her, verlängern die Komponentenlebensdauer und reduzieren Kapitalausgaben.",
          features: ["Fachkundige Diagnose", "OEM-qualitätsgerechte Reparatur", "12 Monate Garantie"],
        },
      ],
    },
    whyUs: {
      eyebrow: "Warum OC Automation",
      heading: "Für industrielle Zuverlässigkeit gebaut",
      sub: "Wir existieren, um ein Problem zu lösen — das richtige Teil zur richtigen Zeit am richtigen Ort.",
      items: [
        {
          title: "Unübertroffenes Lieferantennetzwerk",
          description:
            "Über 500 geprüfte globale Lieferanten geben uns Zugang zu Teilen, die andere Händler schlicht nicht beschaffen können — einschließlich abgekündigter und veralteter Komponenten.",
        },
        {
          title: "Transparente, maßgeschneiderte Preise",
          description:
            "Keine versteckten Gebühren. Jedes Angebot ist aufgelistet, wettbewerbsfähig und auf Ihre spezifischen Projektanforderungen zugeschnitten.",
        },
        {
          title: "Persönliche Ansprechpartner",
          description:
            "Ein namentlicher Experte betreut Ihr Konto vom ersten Kontakt bis zur Lieferung. Sie wissen immer, wen Sie anrufen können.",
        },
        {
          title: "Schnelligkeit, wenn es darauf ankommt",
          description:
            "Notfallbeschaffung rund um die Uhr verfügbar. Wenn Ihre Anlage steht, kostet jede Stunde Geld — wir verstehen Dringlichkeit und handeln entsprechend.",
        },
        {
          title: "Qualität, der Sie vertrauen können",
          description:
            "Jedes Teil wird auf Echtheit und Zustand geprüft. Wir liefern niemals Graumarkt- oder ungeprüfte Komponenten.",
        },
        {
          title: "Reduzierte Betriebskosten",
          description:
            "Unsere Reparatur- und Austauschprogramme können die Komponentenkosten im Vergleich zu OEM-Neuware um bis zu 60 % senken.",
        },
      ],
    },
    quote: {
      eyebrow: "Loslegen",
      heading: "Angebot Anfragen",
      sub: "Füllen Sie Ihre Anforderungen aus und wir melden uns innerhalb von 24 Stunden mit einem Angebot.",
      successTitle: "Anfrage eingegangen!",
      successMsg: "Vielen Dank. Ein Mitglied unseres Teams meldet sich innerhalb von 24 Stunden.",
      submitAnother: "Weitere Anfrage stellen",
      errorMsg: "Etwas ist schiefgelaufen. Bitte senden Sie uns eine E-Mail an contact@oc-automation.com",
      secCompany: "Unternehmensdetails",
      secPart: "Teile- / Komponentendetails",
      labels: {
        company: "Firmenname *",
        contact: "Ansprechpartner *",
        email: "E-Mail-Adresse *",
        phone: "Telefonnummer",
        country: "Land *",
        service: "Gewünschte Dienstleistung *",
        partNumber: "Teilenummer(n)",
        manufacturer: "Hersteller / Marke",
        quantity: "Benötigte Menge",
        urgency: "Dringlichkeit",
        message: "Zusätzliche Informationen",
      },
      placeholders: {
        company: "Musterfirma GmbH",
        contact: "Max Mustermann",
        email: "max@musterfirma.de",
        phone: "+49 69 12345678",
        country: "Deutschland",
        serviceDefault: "Dienstleistung auswählen...",
        partNumber: "z.B. 6ES7 315-2AH14-0AB0",
        manufacturer: "z.B. Siemens",
        urgencyDefault: "Dringlichkeit auswählen...",
        message: "Weitere Details zu Ihrem Bedarf, der Anwendung oder besonderen Bedingungen...",
      },
      services: ["Teileakquisition", "Service-Austausch", "Reparaturservice", "Nicht sicher"],
      urgency: ["Standard (5-7 Werktage)", "Dringend (24-48 Std.)", "Kritisch (Gleicher Tag)"],
      submitBtn: "Anfrage Senden",
      sendingBtn: "Anfrage wird gesendet...",
      consent:
        "Mit dem Absenden erklären Sie sich damit einverstanden, von OC Automation kontaktiert zu werden. Oder rufen Sie uns direkt an:",
    },
    faq: {
      eyebrow: "FAQs",
      heading: "Häufige Fragen",
      sub: "Keine Antwort gefunden? Kontaktieren Sie uns unter",
      items: [
        {
          q: "Wie schnell können Sie ein Teil beschaffen?",
          a: "Bei Standardteilen stellen wir in der Regel innerhalb von 24–48 Stunden ein Angebot aus und können die Lieferung innerhalb von 3–5 Werktagen arrangieren. Für dringende Anforderungen rufen Sie uns direkt an — wir haben Notfallbeschaffung rund um die Uhr.",
        },
        {
          q: "Liefern Sie ausschließlich original OEM-Teile?",
          a: "Ja. Wir liefern ausschließlich originale, verifizierte Teile aus autorisierten Quellen. Jede Komponente wird vor dem Versand auf Zustand und Echtheit geprüft. Wir liefern niemals Graumarkt- oder ungeprüfte Komponenten.",
        },
        {
          q: "Was ist das Service-Austauschprogramm?",
          a: "Sie senden uns Ihr defektes Gerät und wir versenden sofort einen vollständig getesteten Ersatz. Dies beseitigt Ausfallzeiten durch Warten auf eine Reparatur und ist oft kostengünstiger als die Beschaffung neuer Teile.",
        },
        {
          q: "Können Sie abgekündigte oder veraltete Teile beschaffen?",
          a: "Das ist eine unserer Spezialitäten. Unser globales Netzwerk von über 500 Lieferanten gibt uns Zugang zu Teilen, die nicht mehr in OEM-Produktion sind, einschließlich älterer SPS, Servoantriebe und Steuerungspanels.",
        },
        {
          q: "Welche Hersteller unterstützen Sie?",
          a: "Wir unterstützen alle großen Hersteller, darunter Siemens, Mitsubishi, Omron, Fanuc, Beckhoff, Schneider Electric, ABB, Allen-Bradley, Yaskawa, Keyence, Pilz, Phoenix Contact, Lenze, SEW-Eurodrive und viele mehr.",
        },
        {
          q: "Bieten Sie eine Garantie auf Teile und Reparaturen?",
          a: "Ja. Reparierte Geräte haben eine 12-monatige Garantie. Gelieferte Teile haben die Standard-Herstellergarantie. Service-Austauschgeräte sind vollständig getestet und haben eine 6-monatige Funktionsgarantie.",
        },
        {
          q: "Wie bekomme ich ein Angebot?",
          a: "Füllen Sie das Angebotsformular auf dieser Seite aus. Alternativ senden Sie eine E-Mail an contact@oc-automation.com oder rufen Sie +49 69 34876362 an.",
        },
      ],
    },
    footer: {
      tagline:
        "Ihr globaler Partner für Automatisierungs- und Steuerungskomponenten. Ausfallzeiten eliminieren durch zuverlässige Beschaffung.",
      copyright: "OC Automation. Alle Rechte vorbehalten.",
      registered: "Registriert in Deutschland · USt-IdNr. DE000000000",
      services: ["Teileakquisition", "Service-Austausch", "Reparaturservice"],
      company: ["Über Uns", "Kontakt", "FAQs"],
      legal: ["Datenschutzrichtlinie", "AGB", "Cookie-Richtlinie"],
      servicesTitle: "Dienstleistungen",
      companyTitle: "Unternehmen",
      legalTitle: "Rechtliches",
    },
  },

  pl: {
    nav: {
      services: "Usługi",
      manufacturers: "Producenci",
      whyUs: "Dlaczego My",
      faqs: "FAQ",
      requestQuote: "Zapytaj o Wycenę",
    },
    hero: {
      badge: "Twój globalny partner w zakresie automatyki",
      line1: "Wyeliminuj przestoje.",
      line2: "Pozyskaj każdy element,",
      highlight: "Gdziekolwiek.",
      description:
        "OC Automation łączy producentów i inżynierów z ponad 500 000 komponentami automatyki i sterowania na całym świecie. Od rzadkich przestarzałych części po dostawy tego samego dnia — utrzymujemy Twój zakład w ruchu.",
      cta1: "Zapytaj o Wycenę",
      cta2: "Nasze Usługi",
      trust1: "Zaufany globalny dostawca",
      trust2: "Szybka realizacja gwarantowana",
      trust3: "Dostawa na cały świat",
      stat1: "Części w sieci",
      stat2: "Średni czas wyceny",
      stat3: "Obsługiwane kraje",
      stat4: "Zadowolenie klientów",
    },
    manufacturers: { heading: "Autoryzowany partner dostaw dla" },
    services: {
      eyebrow: "Co Robimy",
      heading: "Kompleksowe wsparcie automatyki",
      sub: "Trzy podstawowe usługi zaprojektowane tak, aby Twoja produkcja działała bez przerw.",
      badge: "Najpopularniejsze",
      cta: "Zapytaj o Wycenę",
      items: [
        {
          subtitle: "Globalne pozyskiwanie",
          title: "Pozyskiwanie części",
          description:
            "Skorzystaj z naszej sieci ponad 500 000 komponentów automatyki i sterowania. Pozyskujemy rzadkie, przestarzałe i trudno dostępne części, których standardowi dystrybutorzy nie mogą dostarczyć — i to szybko.",
          features: ["Wyceny tego samego dnia", "Oryginalne i testowane części", "Pełna identyfikowalność"],
        },
        {
          subtitle: "Wymiana urządzeń",
          title: "Wymiana serwisowa",
          description:
            "Wyślij nam uszkodzone urządzenie i otrzymaj w pełni przetestowany, sprawny zamiennik — minimalizując przestoje i unikając długich terminów realizacji nowych zamówień.",
          features: ["Szybka realizacja", "W pełni przetestowane urządzenia", "Zamiennik jeden do jednego"],
        },
        {
          subtitle: "Odnawianie komponentów",
          title: "Serwis naprawczy",
          description:
            "Nasi doświadczeni inżynierowie przywracają wadliwe urządzenia automatyki do pełnej sprawności, przedłużając żywotność komponentów i obniżając nakłady inwestycyjne.",
          features: ["Fachowa diagnostyka", "Naprawa zgodna ze standardami OEM", "Gwarancja 12 miesięcy"],
        },
      ],
    },
    whyUs: {
      eyebrow: "Dlaczego OC Automation",
      heading: "Zbudowany dla niezawodności przemysłowej",
      sub: "Istniejemy, by rozwiązać jeden problem — dostarczyć właściwą część we właściwe miejsce we właściwym czasie.",
      items: [
        {
          title: "Niezrównana sieć dostawców",
          description:
            "Ponad 500 sprawdzonych globalnych dostawców daje nam dostęp do części, których inni dystrybutorzy po prostu nie mogą pozyskać — w tym wycofanych i przestarzałych komponentów.",
        },
        {
          title: "Przejrzyste, dostosowane ceny",
          description:
            "Żadnych ukrytych opłat. Każda wycena jest wyszczególniona, konkurencyjna i dostosowana do Twoich konkretnych potrzeb projektowych.",
        },
        {
          title: "Dedykowani opiekunowie klienta",
          description:
            "Wyznaczony ekspert obsługuje Twoje konto od pierwszego kontaktu do dostawy. Zawsze wiesz, do kogo zadzwonić.",
        },
        {
          title: "Szybkość, gdy liczy się czas",
          description:
            "Awaryjne pozyskiwanie dostępne 24/7. Gdy Twoja linia produkcyjna stoi, każda godzina kosztuje — rozumiemy pilność i działamy odpowiednio.",
        },
        {
          title: "Jakość, której możesz zaufać",
          description:
            "Każda część jest weryfikowana pod kątem autentyczności i stanu. Nigdy nie dostarczamy komponentów z szarego rynku ani niezweryfikowanych.",
        },
        {
          title: "Obniżone koszty operacyjne",
          description:
            "Nasze programy naprawcze i wymiany serwisowej mogą obniżyć koszty komponentów nawet o 60% w porównaniu do zakupu nowych od OEM.",
        },
      ],
    },
    quote: {
      eyebrow: "Zacznij teraz",
      heading: "Zapytaj o Wycenę",
      sub: "Wypełnij swoje wymagania, a my skontaktujemy się z Tobą w ciągu 24 godzin z konkurencyjną wyceną.",
      successTitle: "Zapytanie otrzymane!",
      successMsg: "Dziękujemy za Twoje zapytanie. Członek naszego zespołu skontaktuje się z Tobą w ciągu 24 godzin.",
      submitAnother: "Wyślij kolejne zapytanie",
      errorMsg: "Coś poszło nie tak. Prosimy o bezpośredni kontakt e-mail pod adresem contact@oc-automation.com",
      secCompany: "Dane firmy",
      secPart: "Dane części / komponentu",
      labels: {
        company: "Nazwa firmy *",
        contact: "Imię i nazwisko *",
        email: "Adres e-mail *",
        phone: "Numer telefonu",
        country: "Kraj *",
        service: "Wymagana usługa *",
        partNumber: "Numer(y) części",
        manufacturer: "Producent / Marka",
        quantity: "Wymagana ilość",
        urgency: "Pilność",
        message: "Dodatkowe informacje",
      },
      placeholders: {
        company: "Przykładowa Sp. z o.o.",
        contact: "Jan Kowalski",
        email: "jan@przykladowa.pl",
        phone: "+48 22 123 4567",
        country: "Polska",
        serviceDefault: "Wybierz usługę...",
        partNumber: "np. 6ES7 315-2AH14-0AB0",
        manufacturer: "np. Siemens",
        urgencyDefault: "Wybierz pilność...",
        message: "Wszelkie dodatkowe informacje dotyczące wymagań, zastosowania lub szczególnych warunków...",
      },
      services: ["Pozyskiwanie części", "Wymiana serwisowa", "Serwis naprawczy", "Nie jestem pewien"],
      urgency: ["Standardowy (5-7 dni)", "Pilny (24-48 godz.)", "Krytyczny (Ten sam dzień)"],
      submitBtn: "Wyślij zapytanie",
      sendingBtn: "Wysyłanie zapytania...",
      consent:
        "Przesyłając formularz, wyrażasz zgodę na kontakt ze strony OC Automation. Lub zadzwoń do nas bezpośrednio:",
    },
    faq: {
      eyebrow: "FAQ",
      heading: "Często zadawane pytania",
      sub: "Nie możesz znaleźć odpowiedzi? Skontaktuj się z nami pod adresem",
      items: [
        {
          q: "Jak szybko możecie pozyskać część?",
          a: "W przypadku standardowych części zazwyczaj dostarczamy wycenę w ciągu 24–48 godzin i możemy zorganizować dostawę w ciągu 3–5 dni roboczych. W przypadku pilnych wymagań zadzwoń do nas — mamy awaryjne pozyskiwanie dostępne 24/7.",
        },
        {
          q: "Czy dostarczacie wyłącznie oryginalne części OEM?",
          a: "Tak. Dostarczamy wyłącznie oryginalne, zweryfikowane części z autoryzowanych źródeł. Każdy komponent przechodzi kontrolę stanu i autentyczności przed wysyłką. Nigdy nie dostarczamy komponentów z szarego rynku.",
        },
        {
          q: "Co to jest program wymiany serwisowej?",
          a: "Wysyłasz nam uszkodzone urządzenie, a my natychmiast wysyłamy w pełni przetestowany, sprawny zamiennik. Eliminuje to przestój spowodowany oczekiwaniem na naprawę i często jest bardziej opłacalne niż kupowanie nowego.",
        },
        {
          q: "Czy możecie pozyskać wycofane lub przestarzałe części?",
          a: "To jedna z naszych specjalności. Nasza globalna sieć ponad 500 dostawców daje nam dostęp do części, które nie są już produkowane przez OEM, w tym starych sterowników PLC, napędów serwo i paneli sterowania.",
        },
        {
          q: "Jakich producentów obsługujecie?",
          a: "Obsługujemy wszystkich głównych producentów, w tym Siemens, Mitsubishi, Omron, Fanuc, Beckhoff, Schneider Electric, ABB, Allen-Bradley, Yaskawa, Keyence, Pilz, Phoenix Contact, Lenze, SEW-Eurodrive i wielu innych.",
        },
        {
          q: "Czy oferujecie gwarancję na części i naprawy?",
          a: "Tak. Naprawione urządzenia mają 12-miesięczną gwarancję. Dostarczone części mają standardową gwarancję producenta. Urządzenia wymienione serwisowo mają 6-miesięczną gwarancję funkcjonalną.",
        },
        {
          q: "Jak mogę uzyskać wycenę?",
          a: "Wypełnij formularz zapytania o wycenę na tej stronie. Ewentualnie wyślij e-mail na adres contact@oc-automation.com lub zadzwoń pod numer +49 69 34876362.",
        },
      ],
    },
    footer: {
      tagline:
        "Twój globalny partner w zakresie komponentów automatyki i sterowania. Eliminujemy przestoje dzięki niezawodnemu pozyskiwaniu.",
      copyright: "OC Automation. Wszelkie prawa zastrzeżone.",
      registered: "Zarejestrowany w Niemczech · NIP DE000000000",
      services: ["Pozyskiwanie części", "Wymiana serwisowa", "Serwis naprawczy"],
      company: ["O nas", "Kontakt", "FAQ"],
      legal: ["Polityka prywatności", "Regulamin", "Polityka cookies"],
      servicesTitle: "Usługi",
      companyTitle: "Firma",
      legalTitle: "Prawne",
    },
  },

  es: {
    nav: {
      services: "Servicios",
      manufacturers: "Fabricantes",
      whyUs: "Por Qué Nosotros",
      faqs: "Preguntas",
      requestQuote: "Solicitar Presupuesto",
    },
    hero: {
      badge: "Su socio global en soluciones de automatización",
      line1: "Elimine el tiempo de inactividad.",
      line2: "Obtenga cualquier pieza,",
      highlight: "En cualquier lugar.",
      description:
        "OC Automation conecta fabricantes e ingenieros con más de 500.000 componentes de automatización y control a nivel mundial. Desde piezas heredadas raras hasta suministros en el mismo día — mantenemos sus operaciones en marcha.",
      cta1: "Solicitar Presupuesto",
      cta2: "Nuestros Servicios",
      trust1: "Proveedor global de confianza",
      trust2: "Entrega rápida garantizada",
      trust3: "Envío a todo el mundo",
      stat1: "Piezas en la red",
      stat2: "Tiempo medio de presupuesto",
      stat3: "Países atendidos",
      stat4: "Satisfacción del cliente",
    },
    manufacturers: { heading: "Socio de suministro autorizado para" },
    services: {
      eyebrow: "Lo Que Hacemos",
      heading: "Soporte de automatización integral",
      sub: "Tres servicios principales diseñados para mantener sus operaciones de fabricación en funcionamiento sin interrupciones.",
      badge: "Más Popular",
      cta: "Solicitar Presupuesto",
      items: [
        {
          subtitle: "Abastecimiento global",
          title: "Adquisición de piezas",
          description:
            "Acceda a nuestra red de más de 500.000 componentes de automatización y control. Obtenemos piezas raras, heredadas y difíciles de encontrar que los distribuidores estándar no pueden suministrar — y rápido.",
          features: ["Presupuestos el mismo día", "Piezas genuinas y verificadas", "Trazabilidad completa"],
        },
        {
          subtitle: "Sustitución de unidades",
          title: "Intercambio de servicio",
          description:
            "Envíenos su unidad defectuosa y reciba un reemplazo completamente probado y funcional — minimizando el tiempo de inactividad y evitando largos plazos de entrega.",
          features: ["Respuesta rápida", "Unidades completamente probadas", "Sustitución equivalente"],
        },
        {
          subtitle: "Restauración de componentes",
          title: "Servicio de reparación",
          description:
            "Nuestros ingenieros expertos restauran el equipo de automatización defectuoso a plenas especificaciones, prolongando la vida útil de los componentes y reduciendo el gasto de capital.",
          features: ["Diagnóstico experto", "Reparación de calidad OEM", "Garantía de 12 meses"],
        },
      ],
    },
    whyUs: {
      eyebrow: "Por Qué OC Automation",
      heading: "Construido para la fiabilidad industrial",
      sub: "Existimos para resolver un problema — llevar la pieza correcta al lugar correcto en el momento correcto.",
      items: [
        {
          title: "Red de proveedores inigualable",
          description:
            "Más de 500 proveedores globales verificados nos dan acceso a piezas que otros distribuidores simplemente no pueden obtener — incluyendo componentes descatalogados y obsoletos.",
        },
        {
          title: "Precios transparentes y personalizados",
          description:
            "Sin tarifas ocultas. Cada presupuesto está desglosado, es competitivo y estructurado para sus necesidades específicas del proyecto.",
        },
        {
          title: "Gestores de cuentas dedicados",
          description:
            "Un experto designado gestiona su cuenta desde el primer contacto hasta la entrega. Siempre sabe a quién llamar.",
        },
        {
          title: "Velocidad cuando importa",
          description:
            "Abastecimiento de emergencia disponible 24/7. Cuando su línea está parada, cada hora cuesta dinero — entendemos la urgencia y actuamos en consecuencia.",
        },
        {
          title: "Calidad en la que puede confiar",
          description:
            "Cada pieza se verifica para comprobar su autenticidad y estado. Nunca suministramos componentes de mercado gris o no verificados.",
        },
        {
          title: "Costos operativos reducidos",
          description:
            "Nuestros programas de reparación e intercambio de servicios pueden reducir los costos de componentes hasta en un 60% frente a la compra de nuevos al OEM.",
        },
      ],
    },
    quote: {
      eyebrow: "Empezar",
      heading: "Solicitar Presupuesto",
      sub: "Complete sus requisitos y nos pondremos en contacto en 24 horas con un presupuesto competitivo.",
      successTitle: "¡Consulta recibida!",
      successMsg: "Gracias por su solicitud. Un miembro de nuestro equipo se pondrá en contacto en 24 horas.",
      submitAnother: "Enviar otra consulta",
      errorMsg: "Algo salió mal. Por favor, envíenos un correo a contact@oc-automation.com",
      secCompany: "Datos de la empresa",
      secPart: "Datos de la pieza / componente",
      labels: {
        company: "Nombre de la empresa *",
        contact: "Nombre de contacto *",
        email: "Dirección de correo electrónico *",
        phone: "Número de teléfono",
        country: "País *",
        service: "Servicio requerido *",
        partNumber: "Número(s) de pieza",
        manufacturer: "Fabricante / Marca",
        quantity: "Cantidad requerida",
        urgency: "Urgencia",
        message: "Información adicional",
      },
      placeholders: {
        company: "Industrias Ejemplo S.A.",
        contact: "Juan García",
        email: "juan@ejemplo.com",
        phone: "+34 91 123 4567",
        country: "España",
        serviceDefault: "Seleccionar servicio...",
        partNumber: "p. ej. 6ES7 315-2AH14-0AB0",
        manufacturer: "p. ej. Siemens",
        urgencyDefault: "Seleccionar urgencia...",
        message: "Cualquier detalle adicional sobre su requisito, aplicación o condiciones específicas...",
      },
      services: ["Adquisición de piezas", "Intercambio de servicio", "Servicio de reparación", "No estoy seguro"],
      urgency: ["Estándar (5-7 días)", "Urgente (24-48 horas)", "Crítico (Mismo día)"],
      submitBtn: "Enviar consulta",
      sendingBtn: "Enviando consulta...",
      consent:
        "Al enviar, acepta ser contactado por OC Automation respecto a su consulta. O llámenos directamente:",
    },
    faq: {
      eyebrow: "Preguntas",
      heading: "Preguntas frecuentes",
      sub: "¿No encuentra respuesta? Contáctenos en",
      items: [
        {
          q: "¿Con qué rapidez pueden obtener una pieza?",
          a: "Para piezas estándar, generalmente proporcionamos un presupuesto en 24–48 horas y podemos organizar la entrega en 3–5 días hábiles. Para requisitos urgentes, llámenos directamente — tenemos capacidad de abastecimiento de emergencia 24/7.",
        },
        {
          q: "¿Solo suministran piezas OEM genuinas?",
          a: "Sí. Solo suministramos piezas genuinas y verificadas de fuentes autorizadas. Cada componente se somete a controles de estado y autenticidad antes del envío. Nunca suministramos componentes de mercado gris.",
        },
        {
          q: "¿Qué es el programa de intercambio de servicio?",
          a: "Nos envía su unidad defectuosa y nosotros enviamos inmediatamente un reemplazo completamente probado y funcional. Esto elimina el tiempo de inactividad y suele ser más rentable que obtener uno nuevo.",
        },
        {
          q: "¿Pueden obtener piezas descatalogadas u obsoletas?",
          a: "Esta es una de nuestras especialidades. Nuestra red global de más de 500 proveedores nos da acceso a piezas que ya no están en producción OEM, incluyendo PLCs heredados, servodrives y paneles de control.",
        },
        {
          q: "¿Qué fabricantes soportan?",
          a: "Soportamos todos los principales fabricantes incluyendo Siemens, Mitsubishi, Omron, Fanuc, Beckhoff, Schneider Electric, ABB, Allen-Bradley, Yaskawa, Keyence, Pilz, Phoenix Contact, Lenze, SEW-Eurodrive, y muchos más.",
        },
        {
          q: "¿Ofrecen garantía en piezas y reparaciones?",
          a: "Sí. Las unidades reparadas tienen una garantía de 12 meses. Las piezas suministradas tienen la garantía estándar del fabricante. Las unidades de intercambio de servicio tienen una garantía funcional de 6 meses.",
        },
        {
          q: "¿Cómo obtengo un presupuesto?",
          a: "Rellene el formulario de solicitud en esta página. Alternativamente, envíe un correo a contact@oc-automation.com o llame al +49 69 34876362.",
        },
      ],
    },
    footer: {
      tagline:
        "Su socio global en componentes de automatización y control. Eliminando el tiempo de inactividad mediante un suministro fiable.",
      copyright: "OC Automation. Todos los derechos reservados.",
      registered: "Registrado en Alemania · IVA DE000000000",
      services: ["Adquisición de piezas", "Intercambio de servicio", "Servicio de reparación"],
      company: ["Sobre Nosotros", "Contacto", "Preguntas"],
      legal: ["Política de privacidad", "Términos y condiciones", "Política de cookies"],
      servicesTitle: "Servicios",
      companyTitle: "Empresa",
      legalTitle: "Legal",
    },
  },

  it: {
    nav: {
      services: "Servizi",
      manufacturers: "Produttori",
      whyUs: "Perché Noi",
      faqs: "Domande",
      requestQuote: "Richiedi Preventivo",
    },
    hero: {
      badge: "Il vostro partner globale per soluzioni di automazione",
      line1: "Eliminate i fermi macchina.",
      line2: "Approvvigionate qualsiasi pezzo,",
      highlight: "Ovunque.",
      description:
        "OC Automation collega produttori e ingegneri con oltre 500.000 componenti di automazione e controllo in tutto il mondo. Dai rari pezzi legacy alle forniture in giornata — manteniamo le vostre operazioni in funzione.",
      cta1: "Richiedi Preventivo",
      cta2: "I Nostri Servizi",
      trust1: "Fornitore globale affidabile",
      trust2: "Consegna rapida garantita",
      trust3: "Spedizione in tutto il mondo",
      stat1: "Pezzi nella rete",
      stat2: "Tempo medio preventivo",
      stat3: "Paesi serviti",
      stat4: "Soddisfazione clienti",
    },
    manufacturers: { heading: "Partner di approvvigionamento autorizzato per" },
    services: {
      eyebrow: "Cosa Facciamo",
      heading: "Supporto automazione end-to-end",
      sub: "Tre servizi principali progettati per mantenere le vostre operazioni di produzione in funzione senza interruzioni.",
      badge: "Più Popolare",
      cta: "Richiedi Preventivo",
      items: [
        {
          subtitle: "Approvvigionamento globale",
          title: "Acquisizione pezzi",
          description:
            "Accedete alla nostra rete di oltre 500.000 componenti di automazione e controllo. Approvvigionamo pezzi rari, legacy e difficili da trovare che i distributori standard non possono fornire — velocemente.",
          features: ["Preventivi in giornata", "Pezzi originali e testati", "Tracciabilità completa"],
        },
        {
          subtitle: "Sostituzione unità",
          title: "Scambio in garanzia",
          description:
            "Inviateci la vostra unità difettosa e ricevete un sostituto completamente testato e funzionale — minimizzando i fermi macchina ed evitando lunghi tempi di attesa.",
          features: ["Risposta rapida", "Unità completamente testate", "Sostituzione equivalente"],
        },
        {
          subtitle: "Restauro componenti",
          title: "Servizio di riparazione",
          description:
            "I nostri ingegneri esperti ripristinano le apparecchiature di automazione difettose alle specifiche di pieno funzionamento, prolungando la vita dei componenti e riducendo le spese in conto capitale.",
          features: ["Diagnostica esperta", "Riparazione di qualità OEM", "Garanzia 12 mesi"],
        },
      ],
    },
    whyUs: {
      eyebrow: "Perché OC Automation",
      heading: "Costruito per l'affidabilità industriale",
      sub: "Esistiamo per risolvere un problema — portare il pezzo giusto nel posto giusto al momento giusto.",
      items: [
        {
          title: "Rete di fornitori senza pari",
          description:
            "Oltre 500 fornitori globali verificati ci danno accesso a pezzi che altri distributori semplicemente non possono approvvigionare — inclusi componenti discontinuati e obsoleti.",
        },
        {
          title: "Prezzi trasparenti e personalizzati",
          description:
            "Nessun costo nascosto. Ogni preventivo è dettagliato, competitivo e strutturato per le vostre specifiche esigenze di progetto.",
        },
        {
          title: "Account manager dedicati",
          description:
            "Un esperto nominale gestisce il vostro account dal primo contatto alla consegna. Sapete sempre chi chiamare.",
        },
        {
          title: "Velocità quando conta",
          description:
            "Approvvigionamento di emergenza disponibile 24/7. Quando la vostra linea è ferma, ogni ora costa denaro — comprendiamo l'urgenza e agiamo di conseguenza.",
        },
        {
          title: "Qualità di cui potete fidarvi",
          description:
            "Ogni pezzo viene verificato per autenticità e condizione. Non forniamo mai componenti di mercato grigio o non verificati.",
        },
        {
          title: "Costi operativi ridotti",
          description:
            "I nostri programmi di riparazione e scambio in garanzia possono ridurre i costi dei componenti fino al 60% rispetto all'acquisto di nuovi dall'OEM.",
        },
      ],
    },
    quote: {
      eyebrow: "Inizia ora",
      heading: "Richiedi Preventivo",
      sub: "Compilate i vostri requisiti e vi risponderemo entro 24 ore con un preventivo competitivo.",
      successTitle: "Richiesta ricevuta!",
      successMsg: "Grazie per la vostra richiesta. Un membro del nostro team vi contatterà entro 24 ore.",
      submitAnother: "Invia un'altra richiesta",
      errorMsg: "Qualcosa è andato storto. Si prega di inviarci un'email a contact@oc-automation.com",
      secCompany: "Dati aziendali",
      secPart: "Dati del pezzo / componente",
      labels: {
        company: "Nome azienda *",
        contact: "Nome contatto *",
        email: "Indirizzo email *",
        phone: "Numero di telefono",
        country: "Paese *",
        service: "Servizio richiesto *",
        partNumber: "Numero(i) del pezzo",
        manufacturer: "Produttore / Marca",
        quantity: "Quantità richiesta",
        urgency: "Urgenza",
        message: "Informazioni aggiuntive",
      },
      placeholders: {
        company: "Industrie Esempio S.r.l.",
        contact: "Mario Rossi",
        email: "mario@esempio.it",
        phone: "+39 02 1234 5678",
        country: "Italia",
        serviceDefault: "Seleziona un servizio...",
        partNumber: "es. 6ES7 315-2AH14-0AB0",
        manufacturer: "es. Siemens",
        urgencyDefault: "Seleziona urgenza...",
        message: "Qualsiasi dettaglio aggiuntivo sul vostro requisito, applicazione o condizioni specifiche...",
      },
      services: ["Acquisizione pezzi", "Scambio in garanzia", "Servizio di riparazione", "Non sono sicuro"],
      urgency: ["Standard (5-7 giorni)", "Urgente (24-48 ore)", "Critico (Stesso giorno)"],
      submitBtn: "Invia richiesta",
      sendingBtn: "Invio in corso...",
      consent:
        "Inviando il modulo, accettate di essere contattati da OC Automation riguardo alla vostra richiesta. Oppure chiamateci direttamente:",
    },
    faq: {
      eyebrow: "Domande",
      heading: "Domande frequenti",
      sub: "Non trovate una risposta? Contattateci a",
      items: [
        {
          q: "Con quale rapidità potete approvvigionare un pezzo?",
          a: "Per i pezzi standard, in genere forniamo un preventivo entro 24–48 ore e possiamo organizzare la consegna entro 3–5 giorni lavorativi. Per requisiti urgenti, chiamateci direttamente — abbiamo approvvigionamento di emergenza 24/7.",
        },
        {
          q: "Fornite solo pezzi OEM originali?",
          a: "Sì. Forniamo solo pezzi originali e verificati da fonti autorizzate. Ogni componente viene sottoposto a controlli di condizione e autenticità prima della spedizione. Non forniamo mai componenti di mercato grigio.",
        },
        {
          q: "Cos'è il programma di scambio in garanzia?",
          a: "Ci inviate la vostra unità difettosa e noi spediamo immediatamente un sostituto completamente testato e funzionale. Questo elimina il fermo macchina da attesa di riparazione ed è spesso più conveniente del nuovo.",
        },
        {
          q: "Potete approvvigionare pezzi discontinuati o obsoleti?",
          a: "Questa è una delle nostre specialità. La nostra rete globale di oltre 500 fornitori ci dà accesso a pezzi non più in produzione OEM, inclusi PLC legacy, servoazionamenti e pannelli di controllo.",
        },
        {
          q: "Quali produttori supportate?",
          a: "Supportiamo tutti i principali produttori inclusi Siemens, Mitsubishi, Omron, Fanuc, Beckhoff, Schneider Electric, ABB, Allen-Bradley, Yaskawa, Keyence, Pilz, Phoenix Contact, Lenze, SEW-Eurodrive, e molti altri.",
        },
        {
          q: "Offrite una garanzia su pezzi e riparazioni?",
          a: "Sì. Le unità riparate hanno una garanzia di 12 mesi. I pezzi forniti hanno la garanzia standard del produttore. Le unità scambiate in garanzia hanno una garanzia funzionale di 6 mesi.",
        },
        {
          q: "Come posso ottenere un preventivo?",
          a: "Compilate il modulo di richiesta in questa pagina. In alternativa, inviate un'email a contact@oc-automation.com o chiamate il +49 69 34876362.",
        },
      ],
    },
    footer: {
      tagline:
        "Il vostro partner globale per componenti di automazione e controllo. Eliminando i fermi macchina attraverso un approvvigionamento affidabile.",
      copyright: "OC Automation. Tutti i diritti riservati.",
      registered: "Registrato in Germania · P.IVA DE000000000",
      services: ["Acquisizione pezzi", "Scambio in garanzia", "Servizio di riparazione"],
      company: ["Chi siamo", "Contattaci", "Domande"],
      legal: ["Informativa sulla privacy", "Termini e condizioni", "Politica sui cookie"],
      servicesTitle: "Servizi",
      companyTitle: "Azienda",
      legalTitle: "Legale",
    },
  },
} as const;

export type Translations = (typeof t)[Lang];
export default t;
