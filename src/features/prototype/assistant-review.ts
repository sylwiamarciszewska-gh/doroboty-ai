import people from "./data/people.json" with { type: "json" };
import marketplace from "./data/marketplace.json" with { type: "json" };
import type { Application, State } from "./model";

const measurementAnswer = {
  topic: "result",
  question: "Jak zmierzono skrócenie czasu odpowiedzi o 25%?",
  answer:
    "Porównaliśmy medianę czasu do pierwszej odpowiedzi dla tego samego rodzaju zgłoszeń w czterech tygodniach przed wdrożeniem i czterech tygodniach po nim. Spadła z 40 do 30 minut, czyli o 25%. Dane pochodziły z systemu obsługi zgłoszeń. Zestawienie przygotowałem z liderem obsługi. Liczbę zgłoszeń w obu grupach musiałbym jeszcze sprawdzić. W tym czasie uporządkowaliśmy też instrukcje, więc nie mogę przypisać całej poprawy samej automatyzacji.",
};

/** Prepared review for the original snapshot; demonstration answers never alter submitted material. */
export const marekAssistantReview = {
  cvSummary:
    "Marek jest Product Ownerem z doświadczeniem w rozwoju platformy B2B w latach 2021–2026. Prowadził warsztaty z użytkownikami, pracował z listą zadań i współpracował z zespołem wdrożeniowym. W CV wskazuje automatyzację obsługi zgłoszeń oraz skrócenie czasu odpowiedzi o 25%.",
  project: "Automatyzacja obsługi zgłoszeń na platformie B2B.",
  context:
    "Opiekunowie klientów ręcznie zbierali informacje i szukali instrukcji w kilku miejscach. Zespół zaczął od jednego powtarzalnego rodzaju zgłoszeń, przy ograniczonym czasie inżynierów i konieczności ochrony danych klientów. Pracownik nadal sprawdzał propozycję odpowiedzi przed wysłaniem.",
  contribution:
    "Marek rozpoznawał potrzeby użytkowników, prowadził warsztaty i ustalał kolejność prac. Za przygotowanie rozwiązania technicznego odpowiadał zespół wdrożeniowy.",
  result:
    "Marek opisuje spadek mediany czasu do pierwszej odpowiedzi z 40 do 30 minut. Porównanie obejmowało cztery tygodnie przed wdrożeniem i cztery po nim. Nie podał jeszcze liczby zgłoszeń; równolegle zmieniono instrukcje, więc udział samej automatyzacji w poprawie pozostaje nieustalony.",
  measurement: measurementAnswer,
  recommendation: "Zaproś na rozmowę o samodzielności i ocenie efektów",
  strengths: [
    "Rozpoznał problem użytkowników, porównał wcześniejszy proces i zaproponował ograniczony zakres wdrożenia.",
    "Opisał własny wkład, ograniczenia i sposób pomiaru oraz poprawkę po uwagach użytkowników.",
  ],
  rationale:
    "Marek wyjaśnił problem opiekunów klientów, wcześniejszy sposób pracy i wybór ograniczonego zakresu po uporządkowaniu instrukcji. Opisał własną pracę z użytkownikami i priorytetami, podział zadań oraz ograniczenia czasu i danych. Podał sposób pomiaru: medianę czasu do pierwszej odpowiedzi, spadek z 40 do 30 minut i czterotygodniowe okresy porównania. Zaznaczył, że wynik obejmuje także inne zmiany. Opisał również poprawkę po uwagach użytkowników i potrzebę kontroli odpowiedzi przez człowieka. Te doświadczenia odpowiadają zadaniom AI Product Managera.\n\nNa kolejnej rozmowie skup się na tym, czego jeszcze nie wyjaśnił: prawie do samodzielnego zatwierdzania decyzji, liczbie i porównywalności zgłoszeń oraz obserwacjach po zmianie oznaczenia propozycji. Wyniku 25% nie traktuj jako potwierdzenia wpływu samej automatyzacji — Marek wskazał równoległą zmianę instrukcji.",
  conversation: [
    {
      topic: "context",
      question:
        "Dla kogo usprawniałeś obsługę zgłoszeń i jaki problem tych osób chciałeś rozwiązać?",
      answer:
        "Opiekunowie klientów naszej platformy B2B. Przy powtarzalnych zgłoszeniach ręcznie zbierali informacje i szukali instrukcji w kilku miejscach. Z rozmów wynikało, że dużo czasu tracili na ustalenie, od czego zacząć odpowiedź.",
    },
    {
      topic: "context",
      question:
        "Jak poznałeś wcześniejszy sposób pracy użytkowników i dlaczego zaproponowałeś automatyzację zamiast prostszej zmiany procesu?",
      answer:
        "Korzystali z instrukcji i gotowych szablonów, ale musieli sami dopasować je do zgłoszenia. Najpierw uporządkowaliśmy materiały. Potem zdecydowaliśmy się sprawdzić przygotowywanie propozycji odpowiedzi dla jednego typu spraw. Pracownik miał ją sprawdzić i poprawić przed wysłaniem do klienta.",
    },
    {
      topic: "contribution",
      question: "Co robiłeś osobiście, a za co odpowiadał zespół?",
      answer:
        "Prowadziłem warsztaty z użytkownikami i zbierałem problemy w obsłudze zgłoszeń. Porządkowałem zadania oraz uzgadniałem ich kolejność. Zespół wdrożeniowy przygotowywał rozwiązanie techniczne. Nie tworzyłem sam całej automatyzacji.",
    },
    {
      topic: "contribution",
      question: "Opisz jedną decyzję, którą podjąłeś w tym projekcie.",
      answer:
        "Zaproponowałem, żeby zacząć od jednego powtarzalnego rodzaju zgłoszeń zamiast automatyzować całą obsługę. Oparłem to na rozmowach z użytkownikami. Zakres uzgodniłem z zespołem; mogę na spotkaniu wyjaśnić, które decyzje podejmowałem sam.",
    },
    {
      topic: "context",
      question:
        "Jakie ograniczenia uwzględniłeś przy wyborze jednego rodzaju zgłoszeń i z kim uzgadniałeś zakres?",
      answer:
        "Mieliśmy ograniczony czas inżynierów, a danych klientów nie mogliśmy swobodnie przenosić do innych narzędzi. Zakres omawiałem z zespołem wdrożeniowym i osobą odpowiedzialną za obsługę. Na początek zostawiliśmy trudniejsze wyjątki pracownikom. Szczegóły zabezpieczeń oceniał zespół techniczny.",
    },
    {
      topic: "result",
      question: "Jaki rezultat uzyskałeś i jak go sprawdziłeś?",
      answer:
        "Po wdrożeniu mediana czasu do pierwszej odpowiedzi była krótsza o 25%. Porównywaliśmy obsługę tego samego rodzaju zgłoszeń przed zmianą i po niej.",
    },
    measurementAnswer,
    {
      topic: "learning",
      question: "Co zmieniłeś po pierwszych uwagach opiekunów klientów i czego Cię to nauczyło?",
      answer:
        "Część osób nie wiedziała, czy widzi gotową odpowiedź do wysłania, czy szkic wymagający sprawdzenia. Doprecyzowaliśmy oznaczenie propozycji i sposób jej poprawiania. Nauczyło mnie to, że samo skrócenie pracy nie wystarcza — trzeba też jasno pokazać, za co nadal odpowiada człowiek. Nie opisaliśmy jeszcze osobnego pomiaru tej poprawki.",
    },
  ],
  followUps: [
    {
      question:
        "Jaką liczbę zgłoszeń porównałeś w obu okresach i jakie dane pozwalają ocenić, czy ich trudność była podobna?",
      reason:
        "Marek podał już medianę, wartości przed zmianą i po niej, okresy oraz źródło danych. Nie podał liczby zgłoszeń ani porównywalności ich trudności. Uzupełnij te informacje; nie wracaj do ogólnego pytania o metodę pomiaru. Poprawa dotyczy całego zestawu zmian, także instrukcji.",
      source: "Odpowiedzi 6–7 · rezultat, pomiar i jego ograniczenia",
    },
    {
      question:
        "Przy ograniczeniu zakresu do jednego rodzaju zgłoszeń co mogłeś zatwierdzić sam, a kto miał ostateczne prawo do zmiany tej decyzji?",
      reason:
        "Marek opisał już swoją propozycję oraz uzgodnienia z zespołem wdrożeniowym i osobą odpowiedzialną za obsługę. Pozostaje ustalić, czy miał prawo zatwierdzać zakres, czy przygotowywał rekomendację dla osoby decyzyjnej.",
      source: "Odpowiedzi 3–5 · wkład, decyzje i uzgodnienia",
    },
    {
      question:
        "Czy po zmianie oznaczenia propozycji sprawdziłeś z opiekunami klientów, jak rozumieją swoją odpowiedzialność? Jeśli tak, co zaobserwowałeś?",
      reason:
        "Marek wyjaśnił już problem, wprowadzoną poprawkę i to, czego się nauczył. Powiedział też o braku osobnego pomiaru. Nie wiadomo natomiast, czy zebrał później choćby jakościowe obserwacje potwierdzające zrozumienie nowego oznaczenia.",
      source: "Odpowiedzi 2 i 8 · kontrola pracownika i reakcja na uwagi",
    },
  ],
};

export function getAssistantReview(
  application: Application,
  job: State["jobs"][number] | undefined,
) {
  const marek = people.find((person) => person.id === "candidate-marek")!;
  const originalJob = marketplace.jobs[0];
  const originalAnswer =
    "Pracowałem nad automatyzacją obsługi zgłoszeń. Poprowadziłem badania z użytkownikami i wdrożenie, które skróciło czas odpowiedzi o 25%. Chętnie opowiem o decyzjach i ograniczeniach tego projektu.";
  return application.id === "application-example" &&
    application.candidateId === marek.id &&
    application.candidateName === marek.name &&
    application.jobId === "20000000-0000-4000-8000-000000000001" &&
    application.jobTitle === "AI Product Manager" &&
    job?.id === originalJob.id &&
    job.title === originalJob.title &&
    job.description === originalJob.description &&
    job.summary === originalJob.summary &&
    application.answer === originalAnswer &&
    application.cv === marek.cv
    ? marekAssistantReview
    : null;
}
