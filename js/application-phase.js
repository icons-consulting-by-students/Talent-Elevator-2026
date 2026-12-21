(function () {
  // Bewerbungsphase des Talent Elevators.
  // Solange die Termine für das nächste Event nicht feststehen, bleibt
  // originalStartUtcMs auf null: dann gilt der Zustand "tba" (Seite zeigt
  // "Bewerbung 2027 folgt" statt Countdown oder Formular).
  // Sobald die Termine fix sind, Start und Ende (exklusiv, UTC) eintragen,
  // z. B. Date.UTC(2027, 3, 5, 22, 0, 0) für den 06.04.2027 00:00 Wiener Zeit.
  const phaseConfig = {
    viennaZone: "Europe/Vienna",
    useTestStartDate: false,
    originalStartUtcMs: null,
    testStartUtcMs: null,
    endExclusiveUtcMs: null,
  };

  const startUtcMs = phaseConfig.useTestStartDate ? phaseConfig.testStartUtcMs : phaseConfig.originalStartUtcMs;
  const isScheduled = typeof startUtcMs === "number" && typeof phaseConfig.endExclusiveUtcMs === "number";

  function getState(nowMs) {
    if (!isScheduled) {
      return "tba";
    }
    if (nowMs < startUtcMs) {
      return "before";
    }
    if (nowMs >= phaseConfig.endExclusiveUtcMs) {
      return "after";
    }
    return "active";
  }

  window.TEApplicationPhase = {
    viennaZone: phaseConfig.viennaZone,
    useTestStartDate: phaseConfig.useTestStartDate,
    originalStartUtcMs: phaseConfig.originalStartUtcMs,
    testStartUtcMs: phaseConfig.testStartUtcMs,
    startUtcMs: startUtcMs,
    endExclusiveUtcMs: phaseConfig.endExclusiveUtcMs,
    isScheduled: isScheduled,
    getState: getState,
    isActive: function (nowMs) {
      return getState(typeof nowMs === "number" ? nowMs : Date.now()) === "active";
    },
  };
})();
