import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/config";

export type PrivacySection = {
  heading: string;
  paragraphs?: string[];
  items?: string[];
};

export type PrivacyPolicy = {
  title: string;
  description: string;
  updated: string;
  backLabel: string;
  languagesLabel: string;
  intro: string;
  sections: PrivacySection[];
};

const { owner, nip, postalAddress } = siteConfig.legal;
const email = siteConfig.contact.email;

// The Polish version is the binding one; the other languages are translations.
export const privacyPolicy: Record<Locale, PrivacyPolicy> = {
  pl: {
    title: "Polityka prywatności",
    description:
      "Jak gabinet podologiczny Podolog Warszawa Wola przetwarza dane osobowe klientów, także w rozmowach na Instagramie z asystentem AI.",
    updated: "Ostatnia aktualizacja: 13 grudnia 2026 r.",
    backLabel: "Strona główna",
    languagesLabel: "Wersje językowe",
    intro:
      "Ta informacja wyjaśnia, jak przetwarzamy dane osobowe klientów i osób, które kontaktują się z gabinetem: w gabinecie, przez Booksy, telefonicznie, e-mailem oraz na Instagramie, także z pomocą automatycznego asystenta AI. Wersja polska jest wersją wiążącą.",
    sections: [
      {
        heading: "1. Administrator danych",
        paragraphs: [
          `Administratorem danych osobowych jest ${owner}, NIP ${nip}, adres do korespondencji: ${postalAddress}, e-mail: ${email}.`,
        ],
      },
      {
        heading: "2. Jakie dane przetwarzamy",
        items: [
          "imię i nazwisko, dane kontaktowe (telefon, e-mail, nazwa profilu na Instagramie);",
          "terminy i przebieg wizyt, zalecenia oraz rozliczenia;",
          "informacje o zgłaszanym problemie i stanie zdrowia, istotne dla bezpiecznego wykonania zabiegu;",
          "treść wiadomości wysłanych do nas na Instagramie, w tym wiadomości głosowe i zdjęcia, które Pani/Pan prześle;",
          "zdjęcia dokumentacyjne, jeżeli są wykonywane.",
        ],
      },
      {
        heading: "3. Cele i podstawy prawne",
        items: [
          "Umawianie wizyt, odpowiadanie na pytania, kontakt i realizacja usług: art. 6 ust. 1 lit. b RODO (umowa lub działania przed jej zawarciem).",
          "Rozliczenia i obowiązki podatkowe: art. 6 ust. 1 lit. c RODO (obowiązek prawny).",
          "Ustalenie, dochodzenie lub obrona roszczeń oraz bezpieczeństwo strony internetowej i systemów: art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes).",
          "Dane o zdrowiu (np. opis dolegliwości i zdjęcia stóp): na podstawie Pani/Pana wyraźnej zgody, art. 9 ust. 2 lit. a RODO. Na Instagramie zgodę wyraża Pani/Pan, przesyłając opis lub zdjęcia po otrzymaniu od nas informacji o ich przetwarzaniu. Zgodę można wycofać w każdej chwili, np. pisząc na czacie lub e-mailem; nie wpływa to na zgodność z prawem wcześniejszego przetwarzania.",
        ],
      },
      {
        heading: "4. Instagram i automatyczny asystent AI",
        paragraphs: [
          "Na wiadomości na Instagramie @podolog_warsaw w pierwszej kolejności odpowiada automatyczny asystent AI; jego wiadomości są oznaczone symbolem 🤖. Asystent podaje informacje o gabinecie, usługach, dojeździe i rezerwacji w Booksy. Nie stawia diagnoz, nie udziela porad medycznych i nie podejmuje wobec Pani/Pana żadnych decyzji. Wszystkie rozmowy czyta specjalista z gabinetu, który może odpowiedzieć osobiście.",
          "Aby asystent mógł odpowiedzieć, treść wiadomości tekstowych jest przekazywana przez platformę SendPulse na nasz serwer w Niemczech, a następnie do modelu językowego w usłudze Hetzner, działającej wyłącznie w centrach danych w Europie. Wiadomości głosowe nie są zamieniane na tekst ani przekazywane asystentowi: odsłuchuje je specjalista. Zdjęć asystent również nie otrzymuje: ogląda je wyłącznie specjalista na Instagramie.",
          "Prosimy nie przesyłać w czacie danych, które nie są potrzebne do kontaktu lub oceny problemu (np. numeru PESEL).",
        ],
      },
      {
        heading: "5. Odbiorcy danych",
        paragraphs: [
          "Dane mogą być udostępniane upoważnionym współpracownikom gabinetu oraz następującym podmiotom, wyłącznie w niezbędnym zakresie:",
        ],
        items: [
          "Booksy International sp. z o.o.: system rezerwacji wizyt;",
          "Meta Platforms Ireland Ltd.: Instagram;",
          "SendPulse Inc. (USA): platforma obsługi wiadomości na Instagramie;",
          "Hetzner Online GmbH (Niemcy): serwer, na którym działają strona internetowa i asystent, oraz model językowy przygotowujący odpowiedzi asystenta (przetwarzanie wyłącznie w UE);",
          "biuro rachunkowe i doradcy prawni.",
        ],
      },
      {
        heading: "6. Przekazywanie danych poza EOG",
        paragraphs: [
          "Meta i SendPulse mogą przetwarzać dane także poza Europejskim Obszarem Gospodarczym, w tym w USA. W takim przypadku dane są chronione na podstawie decyzji Komisji Europejskiej stwierdzającej odpowiedni stopień ochrony (EU-US Data Privacy Framework) lub standardowych klauzul umownych zatwierdzonych przez Komisję Europejską.",
        ],
      },
      {
        heading: "7. Okres przechowywania",
        items: [
          "dane związane z wizytami: przez czas realizacji usług, a następnie przez okres wynikający z przepisów lub potrzebny do obrony roszczeń; zdjęcia i nagrania w karcie klienta: planowo 5 lat;",
          "dane rozliczeniowe: zgodnie z przepisami podatkowymi;",
          "wiadomości na Instagramie: do 12 miesięcy od ostatniego kontaktu, chyba że staną się częścią dokumentacji klienta;",
          "techniczne zapisy pracy asystenta na naszym serwerze: do 14 dni. Hetzner nie przechowuje treści przesyłanych do modelu językowego i nie wykorzystuje ich do trenowania modeli.",
        ],
      },
      {
        heading: "8. Pani/Pana prawa",
        paragraphs: [
          "W granicach RODO przysługuje Pani/Panu prawo dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia danych oraz wniesienia sprzeciwu, zależnie od podstawy przetwarzania. Zgodę można wycofać w dowolnym momencie bez wpływu na zgodność z prawem wcześniejszego przetwarzania. Przysługuje też prawo wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych (uodo.gov.pl).",
        ],
      },
      {
        heading: "9. Dobrowolność podania danych",
        paragraphs: [
          "Podanie danych jest dobrowolne, ale bez danych kontaktowych umówienie wizyty może być niemożliwe. Niektóre informacje o zdrowiu są potrzebne do oceny bezpieczeństwa zabiegu; ich brak może oznaczać konieczność odroczenia lub odmowy wykonania konkretnej czynności. Przesłanie zdjęć na Instagramie nie jest wymagane: zawsze można umówić wizytę bez nich.",
        ],
      },
      {
        heading: "10. Decyzje zautomatyzowane",
        paragraphs: [
          "Nie podejmujemy decyzji wywołujących wobec Pani/Pana skutki prawne lub w podobny sposób istotnie na Panią/Pana wpływających wyłącznie w sposób zautomatyzowany, w tym w drodze profilowania. Asystent AI jedynie udziela informacji.",
        ],
      },
      {
        heading: "11. Strona internetowa",
        paragraphs: [
          "Strona podolog-warsaw.pl nie korzysta z narzędzi analitycznych ani z reklamowych plików cookie. Serwer zapisuje techniczne logi (np. adres IP, czas i adres odwiedzonej strony) w celu zapewnienia bezpieczeństwa (art. 6 ust. 1 lit. f RODO); logi są przechowywane krótko i usuwane automatycznie.",
          "Przycisk „Umów wizytę” korzysta z widżetu Booksy ładowanego z serwerów Booksy. Booksy przetwarza dane zgodnie z własną polityką prywatności.",
        ],
      },
      {
        heading: "12. Kontakt w sprawach danych",
        paragraphs: [
          `W sprawach ochrony danych prosimy o kontakt: ${email} lub listownie: ${postalAddress}.`,
        ],
      },
    ],
  },

  en: {
    title: "Privacy policy",
    description:
      "How the Podolog Warszawa Wola podiatry practice processes personal data, including in Instagram chats with the AI assistant.",
    updated: "Last updated: 13 December 2026",
    backLabel: "Home page",
    languagesLabel: "Languages",
    intro:
      "This notice explains how we process the personal data of clients and of anyone who contacts the practice: in person, through Booksy, by phone, by email and on Instagram, including with the help of an automated AI assistant. The Polish version is the binding one.",
    sections: [
      {
        heading: "1. Data controller",
        paragraphs: [
          `The controller of your personal data is ${owner}, tax ID (NIP) ${nip}, postal address: ${postalAddress}, email: ${email}.`,
        ],
      },
      {
        heading: "2. What data we process",
        items: [
          "name, contact details (phone, email, Instagram username);",
          "appointment dates and history, recommendations and payments;",
          "information about the problem you report and your health that is relevant to performing the treatment safely;",
          "the content of messages you send us on Instagram, including voice messages and photos;",
          "documentation photos, if they are taken.",
        ],
      },
      {
        heading: "3. Purposes and legal bases",
        items: [
          "Booking appointments, answering questions, contacting you and providing our services: Art. 6(1)(b) GDPR (contract or steps taken before entering into it).",
          "Accounting and tax obligations: Art. 6(1)(c) GDPR (legal obligation).",
          "Establishing, pursuing or defending claims, and keeping the website and systems secure: Art. 6(1)(f) GDPR (legitimate interest).",
          "Health data (e.g. a description of your symptoms and photos of your feet): only with your explicit consent, Art. 9(2)(a) GDPR. On Instagram you give this consent by sending a description or photos after we have told you how they are processed. You can withdraw your consent at any time, e.g. in the chat or by email; this does not affect the lawfulness of earlier processing.",
        ],
      },
      {
        heading: "4. Instagram and the automated AI assistant",
        paragraphs: [
          "Messages to @podolog_warsaw on Instagram are first answered by an automated AI assistant; its messages are marked with 🤖. The assistant gives information about the practice, its services, directions and booking in Booksy. It does not diagnose, does not give medical advice and does not make any decisions about you. A specialist from the practice reads all conversations and can reply personally.",
          "So that the assistant can reply, the content of your text messages is passed through the SendPulse platform to our server in Germany and then to a language model run by Hetzner exclusively in European data centres. Voice messages are not converted to text or passed to the assistant: the specialist listens to them. The assistant does not receive photos either: only the specialist looks at them on Instagram.",
          "Please do not send data in the chat that is not needed to contact you or to assess your problem (e.g. your national ID number).",
        ],
      },
      {
        heading: "5. Recipients of data",
        paragraphs: [
          "Data may be shared with authorised staff of the practice and with the following providers, only as far as necessary:",
        ],
        items: [
          "Booksy International sp. z o.o.: appointment booking;",
          "Meta Platforms Ireland Ltd.: Instagram;",
          "SendPulse Inc. (USA): the platform that handles Instagram messages;",
          "Hetzner Online GmbH (Germany): the server that runs the website and the assistant, and the language model that prepares the assistant's replies (processing only in the EU);",
          "our accountant and legal advisers.",
        ],
      },
      {
        heading: "6. Transfers outside the EEA",
        paragraphs: [
          "Meta and SendPulse may also process data outside the European Economic Area, including in the USA. In that case your data is protected by a European Commission adequacy decision (EU-US Data Privacy Framework) or by standard contractual clauses approved by the European Commission.",
        ],
      },
      {
        heading: "7. How long we keep data",
        items: [
          "appointment data: for as long as we provide our services, then for the period required by law or needed to defend claims; photos and recordings in your client file: planned 5 years;",
          "accounting data: as required by tax law;",
          "Instagram messages: up to 12 months after the last contact, unless they become part of your client file;",
          "technical records of the assistant's work on our server: up to 14 days. Hetzner does not store the content sent to the language model and does not use it to train models.",
        ],
      },
      {
        heading: "8. Your rights",
        paragraphs: [
          "Within the limits of the GDPR you have the right to access your data, to have it corrected or erased, to restrict its processing, to data portability and to object, depending on the legal basis. You can withdraw consent at any time without affecting the lawfulness of earlier processing. You also have the right to lodge a complaint with the President of the Polish Personal Data Protection Office (uodo.gov.pl).",
        ],
      },
      {
        heading: "9. Is providing data required?",
        paragraphs: [
          "Providing data is voluntary, but without contact details we may not be able to book an appointment. Some health information is needed to assess whether a treatment is safe; without it a particular treatment may have to be postponed or declined. Sending photos on Instagram is never required: you can always book a visit without them.",
        ],
      },
      {
        heading: "10. Automated decisions",
        paragraphs: [
          "We do not make decisions that have legal or similarly significant effects on you based solely on automated processing, including profiling. The AI assistant only provides information.",
        ],
      },
      {
        heading: "11. Website",
        paragraphs: [
          "The podolog-warsaw.pl website does not use analytics tools or advertising cookies. The server keeps technical logs (e.g. IP address, time and the page visited) for security (Art. 6(1)(f) GDPR); the logs are kept briefly and deleted automatically.",
          "The \"Book an appointment\" button uses the Booksy widget, which is loaded from Booksy's servers. Booksy processes data under its own privacy policy.",
        ],
      },
      {
        heading: "12. Contact about your data",
        paragraphs: [
          `For data protection matters please contact us at ${email} or by post: ${postalAddress}.`,
        ],
      },
    ],
  },

  ru: {
    title: "Политика конфиденциальности",
    description:
      "Как подологический кабинет Podolog Warszawa Wola обрабатывает персональные данные, в том числе в переписке в Instagram с ИИ-ассистентом.",
    updated: "Последнее обновление: 13 декабря 2026 г.",
    backLabel: "Главная страница",
    languagesLabel: "Языковые версии",
    intro:
      "Здесь объясняется, как мы обрабатываем персональные данные клиентов и всех, кто обращается в кабинет: лично, через Booksy, по телефону, по электронной почте и в Instagram, в том числе с помощью автоматического ИИ-ассистента. Обязательной является польская версия.",
    sections: [
      {
        heading: "1. Оператор персональных данных",
        paragraphs: [
          `Оператор персональных данных: ${owner}, NIP ${nip}, почтовый адрес: ${postalAddress}, эл. почта: ${email}.`,
        ],
      },
      {
        heading: "2. Какие данные мы обрабатываем",
        items: [
          "имя и фамилия, контакты (телефон, эл. почта, имя профиля в Instagram);",
          "даты и история визитов, рекомендации и расчёты;",
          "сведения о проблеме и состоянии здоровья, необходимые для безопасного проведения процедуры;",
          "содержание сообщений, которые вы отправляете нам в Instagram, включая голосовые сообщения и фото;",
          "документальные фото, если они делаются.",
        ],
      },
      {
        heading: "3. Цели и правовые основания",
        items: [
          "Запись на визит, ответы на вопросы, связь и оказание услуг: ст. 6(1)(b) GDPR (договор или действия до его заключения).",
          "Расчёты и налоговые обязанности: ст. 6(1)(c) GDPR (юридическая обязанность).",
          "Установление, предъявление или защита требований, а также безопасность сайта и систем: ст. 6(1)(f) GDPR (законный интерес).",
          "Сведения о здоровье (например, описание жалоб и фото стоп): только с вашего явного согласия, ст. 9(2)(a) GDPR. В Instagram вы даёте согласие, отправляя описание или фото после того, как мы сообщили, как они обрабатываются. Согласие можно отозвать в любое время, например в чате или по эл. почте; это не влияет на законность предыдущей обработки.",
        ],
      },
      {
        heading: "4. Instagram и автоматический ИИ-ассистент",
        paragraphs: [
          "На сообщения в Instagram @podolog_warsaw сначала отвечает автоматический ИИ-ассистент; его сообщения отмечены значком 🤖. Ассистент рассказывает о кабинете, услугах, дороге и записи в Booksy. Он не ставит диагнозы, не даёт медицинских советов и не принимает никаких решений в отношении вас. Все переписки читает специалист кабинета и может ответить лично.",
          "Чтобы ассистент мог ответить, текст сообщений передаётся через платформу SendPulse на наш сервер в Германии, а затем языковой модели в сервисе Hetzner, который работает только в европейских дата-центрах. Голосовые сообщения не преобразуются в текст и не передаются ассистенту: их прослушивает специалист. Фото ассистент тоже не получает: их смотрит только специалист в Instagram.",
          "Пожалуйста, не отправляйте в чат данные, которые не нужны для связи или оценки проблемы (например, номер PESEL).",
        ],
      },
      {
        heading: "5. Получатели данных",
        paragraphs: [
          "Доступ к данным могут получать уполномоченные сотрудники кабинета и следующие поставщики, только в необходимом объёме:",
        ],
        items: [
          "Booksy International sp. z o.o.: система записи;",
          "Meta Platforms Ireland Ltd.: Instagram;",
          "SendPulse Inc. (США): платформа для обработки сообщений в Instagram;",
          "Hetzner Online GmbH (Германия): сервер, на котором работают сайт и ассистент, и языковая модель, которая готовит ответы ассистента (обработка только в ЕС);",
          "бухгалтерия и юридические консультанты.",
        ],
      },
      {
        heading: "6. Передача данных за пределы ЕЭЗ",
        paragraphs: [
          "Meta и SendPulse могут обрабатывать данные и за пределами Европейской экономической зоны, в том числе в США. В этом случае данные защищены решением Европейской комиссии о надлежащем уровне защиты (EU-US Data Privacy Framework) или стандартными договорными условиями, утверждёнными Европейской комиссией.",
        ],
      },
      {
        heading: "7. Срок хранения",
        items: [
          "данные о визитах: в течение оказания услуг, затем в течение сроков, предусмотренных законом или необходимых для защиты требований; фото и видео в карте клиента: планово 5 лет;",
          "финансовые данные: согласно налоговым правилам;",
          "сообщения в Instagram: до 12 месяцев после последнего контакта, если они не стали частью карты клиента;",
          "технические записи работы ассистента на нашем сервере: до 14 дней. Hetzner не хранит данные, переданные языковой модели, и не использует их для обучения моделей.",
        ],
      },
      {
        heading: "8. Ваши права",
        paragraphs: [
          "В пределах GDPR вы вправе запросить доступ к данным, их исправление, удаление, ограничение обработки, перенос данных, а также возразить против обработки, в зависимости от её основания. Согласие можно отозвать в любое время без влияния на законность предыдущей обработки. Вы также можете подать жалобу председателю польского Управления по защите персональных данных (uodo.gov.pl).",
        ],
      },
      {
        heading: "9. Добровольность предоставления данных",
        paragraphs: [
          "Предоставление данных добровольно, но без контактных данных запись может оказаться невозможной. Некоторые сведения о здоровье нужны для оценки безопасности процедуры; без них конкретную процедуру может потребоваться отложить или не проводить. Отправлять фото в Instagram не обязательно: записаться на визит можно и без них.",
        ],
      },
      {
        heading: "10. Автоматические решения",
        paragraphs: [
          "Мы не принимаем решений, влекущих для вас юридические или аналогично значимые последствия, исключительно на основе автоматической обработки, в том числе профилирования. ИИ-ассистент только предоставляет информацию.",
        ],
      },
      {
        heading: "11. Сайт",
        paragraphs: [
          "Сайт podolog-warsaw.pl не использует инструменты аналитики и рекламные файлы cookie. Сервер ведёт технические журналы (например, IP-адрес, время и адрес открытой страницы) для обеспечения безопасности (ст. 6(1)(f) GDPR); журналы хранятся недолго и удаляются автоматически.",
          "Кнопка «Записаться на приём» использует виджет Booksy, который загружается с серверов Booksy. Booksy обрабатывает данные согласно собственной политике конфиденциальности.",
        ],
      },
      {
        heading: "12. Контакт по вопросам данных",
        paragraphs: [
          `По вопросам защиты данных пишите на ${email} или по почте: ${postalAddress}.`,
        ],
      },
    ],
  },

  uk: {
    title: "Політика конфіденційності",
    description:
      "Як подологічний кабінет Podolog Warszawa Wola обробляє персональні дані, зокрема в листуванні в Instagram з ШІ-асистентом.",
    updated: "Останнє оновлення: 13 грудня 2026 р.",
    backLabel: "Головна сторінка",
    languagesLabel: "Мовні версії",
    intro:
      "Тут пояснюється, як ми обробляємо персональні дані клієнтів і всіх, хто звертається до кабінету: особисто, через Booksy, телефоном, електронною поштою та в Instagram, зокрема за допомогою автоматичного ШІ-асистента. Обов'язковою є польська версія.",
    sections: [
      {
        heading: "1. Адміністратор персональних даних",
        paragraphs: [
          `Адміністратор персональних даних: ${owner}, NIP ${nip}, поштова адреса: ${postalAddress}, ел. пошта: ${email}.`,
        ],
      },
      {
        heading: "2. Які дані ми обробляємо",
        items: [
          "ім'я та прізвище, контакти (телефон, ел. пошта, ім'я профілю в Instagram);",
          "дати та історія візитів, рекомендації й розрахунки;",
          "відомості про проблему та стан здоров'я, необхідні для безпечного проведення процедури;",
          "зміст повідомлень, які ви надсилаєте нам в Instagram, зокрема голосові повідомлення та фото;",
          "документальні фото, якщо вони робляться.",
        ],
      },
      {
        heading: "3. Цілі та правові підстави",
        items: [
          "Запис на візит, відповіді на запитання, зв'язок і надання послуг: ст. 6(1)(b) GDPR (договір або дії до його укладення).",
          "Розрахунки та податкові обов'язки: ст. 6(1)(c) GDPR (юридичний обов'язок).",
          "Встановлення, пред'явлення або захист вимог, а також безпека сайту й систем: ст. 6(1)(f) GDPR (законний інтерес).",
          "Відомості про здоров'я (наприклад, опис скарг і фото стоп): лише за вашою явною згодою, ст. 9(2)(a) GDPR. В Instagram ви даєте згоду, надсилаючи опис або фото після того, як ми повідомили, як вони обробляються. Згоду можна відкликати будь-коли, наприклад у чаті або ел. поштою; це не впливає на законність попередньої обробки.",
        ],
      },
      {
        heading: "4. Instagram і автоматичний ШІ-асистент",
        paragraphs: [
          "На повідомлення в Instagram @podolog_warsaw спершу відповідає автоматичний ШІ-асистент; його повідомлення позначені значком 🤖. Асистент розповідає про кабінет, послуги, дорогу та запис у Booksy. Він не ставить діагнозів, не дає медичних порад і не ухвалює жодних рішень щодо вас. Усі листування читає спеціаліст кабінету і може відповісти особисто.",
          "Щоб асистент міг відповісти, текст повідомлень передається через платформу SendPulse на наш сервер у Німеччині, а потім мовній моделі в сервісі Hetzner, який працює лише в європейських дата-центрах. Голосові повідомлення не перетворюються на текст і не передаються асистенту: їх прослуховує спеціаліст. Фото асистент також не отримує: їх переглядає лише спеціаліст в Instagram.",
          "Будь ласка, не надсилайте в чат дані, які не потрібні для зв'язку чи оцінки проблеми (наприклад, номер PESEL).",
        ],
      },
      {
        heading: "5. Одержувачі даних",
        paragraphs: [
          "Доступ до даних можуть отримувати уповноважені працівники кабінету та такі постачальники, лише в необхідному обсязі:",
        ],
        items: [
          "Booksy International sp. z o.o.: система запису;",
          "Meta Platforms Ireland Ltd.: Instagram;",
          "SendPulse Inc. (США): платформа для обробки повідомлень в Instagram;",
          "Hetzner Online GmbH (Німеччина): сервер, на якому працюють сайт і асистент, і мовна модель, яка готує відповіді асистента (обробка лише в ЄС);",
          "бухгалтерія та юридичні консультанти.",
        ],
      },
      {
        heading: "6. Передавання даних за межі ЄЕЗ",
        paragraphs: [
          "Meta і SendPulse можуть обробляти дані також за межами Європейської економічної зони, зокрема в США. У такому разі дані захищені рішенням Європейської комісії про належний рівень захисту (EU-US Data Privacy Framework) або стандартними договірними умовами, затвердженими Європейською комісією.",
        ],
      },
      {
        heading: "7. Строк зберігання",
        items: [
          "дані про візити: протягом надання послуг, а потім протягом строків, передбачених законом або потрібних для захисту вимог; фото й відео в картці клієнта: планово 5 років;",
          "фінансові дані: згідно з податковими правилами;",
          "повідомлення в Instagram: до 12 місяців після останнього контакту, якщо вони не стали частиною картки клієнта;",
          "технічні записи роботи асистента на нашому сервері: до 14 днів. Hetzner не зберігає дані, передані мовній моделі, і не використовує їх для навчання моделей.",
        ],
      },
      {
        heading: "8. Ваші права",
        paragraphs: [
          "У межах GDPR ви маєте право на доступ до даних, їх виправлення, видалення, обмеження обробки, перенесення даних, а також право заперечити проти обробки, залежно від її підстави. Згоду можна відкликати будь-коли без впливу на законність попередньої обробки. Ви також можете подати скаргу голові польського Управління захисту персональних даних (uodo.gov.pl).",
        ],
      },
      {
        heading: "9. Добровільність надання даних",
        paragraphs: [
          "Надання даних є добровільним, але без контактних даних запис може бути неможливим. Деякі відомості про здоров'я потрібні для оцінки безпеки процедури; без них конкретну процедуру може знадобитися відкласти або не проводити. Надсилати фото в Instagram не обов'язково: записатися на візит можна і без них.",
        ],
      },
      {
        heading: "10. Автоматизовані рішення",
        paragraphs: [
          "Ми не ухвалюємо рішень, що мають для вас юридичні або подібно значущі наслідки, виключно на основі автоматизованої обробки, зокрема профілювання. ШІ-асистент лише надає інформацію.",
        ],
      },
      {
        heading: "11. Сайт",
        paragraphs: [
          "Сайт podolog-warsaw.pl не використовує інструментів аналітики та рекламних файлів cookie. Сервер веде технічні журнали (наприклад, IP-адресу, час і адресу відкритої сторінки) для забезпечення безпеки (ст. 6(1)(f) GDPR); журнали зберігаються недовго і видаляються автоматично.",
          "Кнопка «Записатися на прийом» використовує віджет Booksy, який завантажується з серверів Booksy. Booksy обробляє дані згідно з власною політикою конфіденційності.",
        ],
      },
      {
        heading: "12. Контакт з питань даних",
        paragraphs: [
          `З питань захисту даних пишіть на ${email} або поштою: ${postalAddress}.`,
        ],
      },
    ],
  },
};
