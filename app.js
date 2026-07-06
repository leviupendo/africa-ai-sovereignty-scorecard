
function scoreOf(country) {
  return (
    country.dataGovernance.score +
    country.localCapacity.score +
    country.firmAccountability.score
  );
}

function needsReviewCount(country) {
  return [country.dataGovernance, country.localCapacity, country.firmAccountability].filter(
    (p) => p.confidence === "review"
  ).length;
}

function pillarBar(label, pillar, max) {
  const pct = Math.round((pillar.score / max) * 100);
  const flag =
    pillar.confidence === "review"
      ? '<span class="review-flag" title="Judgment call - needs expert review">review</span>'
      : "";
  return `
    <div class="pillar">
      <div class="pillar-label-row">
        <span>${label} ${flag}</span>
        <span>${pillar.score}/${max}</span>
      </div>
      <div class="pillar-track">
        <div class="pillar-fill" style="width:${pct}%"></div>
      </div>
    </div>
  `;
}

function renderKpiRow(countries) {
  const el = document.getElementById("kpi-row");
  const total = countries.length;
  const avgScore = Math.round(
    (countries.reduce((sum, c) => sum + scoreOf(c), 0) / (total * 9)) * 100
  );
  const reviewCount = countries.reduce((sum, c) => sum + needsReviewCount(c), 0);

  el.innerHTML = `
    <div class="kpi-card">
      <p class="kpi-label">Countries tracked</p>
      <p class="kpi-value">${total}</p>
    </div>
    <div class="kpi-card">
      <p class="kpi-label">Avg sovereignty score</p>
      <p class="kpi-value">${avgScore}<span>/100</span></p>
    </div>
    <div class="kpi-card">
      <p class="kpi-label">Scores flagged for review</p>
      <p class="kpi-value">${reviewCount}<span>/${total * 3}</span></p>
    </div>
  `;
}

function renderCountryGrid(countries) {
  const el = document.getElementById("country-grid");

  el.innerHTML = countries
    .map((c) => {
      const total = scoreOf(c);
      const pct = Math.round((total / 9) * 100);
      return `
        <article class="country-card" tabindex="0" role="button"
                  aria-label="${c.name} sovereignty score ${pct} out of 100. ${c.notes}">
          <div class="card-top">
            <p class="country-name">${c.name}</p>
            <p class="country-score">${pct}</p>
          </div>
          <p class="country-region">${c.region}</p>
          ${pillarBar("Data governance", c.dataGovernance, 3)}
          ${pillarBar("Local capacity", c.localCapacity, 3)}
          ${pillarBar("Firm accountability", c.firmAccountability, 3)}
          <p class="card-note">${c.notes}</p>
        </article>
      `;
    })
    .join("");
}

function init() {
  renderKpiRow(COUNTRY_DATA);
  renderCountryGrid(COUNTRY_DATA);
}

document.addEventListener("DOMContentLoaded", init);
