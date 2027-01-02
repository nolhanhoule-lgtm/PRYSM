// PRYSM : saisie conservée, alerte de fin de repos, écran allumé, fusion des sauvegardes
(() => {
  const serie = () => S.live.sets.filter((x) => x.ex === S.live.ex[S.live.i].n).length;

  // La saisie en cours et les cases d'échauffement survivent au rafraîchissement de l'écran
  document.addEventListener('input', (e) => {
    if (!S.live || !['w', 'r'].includes(e.target.id)) return;
    S.live.draft = { i: S.live.i, k: serie(), w: $('w').value, r: $('r').value };
    save();
  });
  document.addEventListener('change', (e) => {
    if (!S.live?.warm || e.target.type !== 'checkbox') return;
    S.live.chk = [...$('app').querySelectorAll('input[type=checkbox]')].map((c) => c.checked);
    save();
  });
  const afficher = render;
  render = function () {
    afficher();
    const L = S.live;
    if (!L) return;
    if (L.warm) return $('app').querySelectorAll('input[type=checkbox]').forEach((c, i) => (c.checked = !!L.chk?.[i]));
    const d = L.draft;
    if (d && d.i === L.i && d.k === serie()) {
      $('w').value = d.w;
      $('r').value = d.r;
    }
  };
  const valider = valid;
  valid = function () {
    const n = S.live.sets.length;
    valider();
    if (S.live.sets.length > n) delete S.live.draft;
  };
  const corriger = undo;
  undo = function () {
    delete S.live.draft;
    corriger();
  };

  // Son à la fin du repos (le son doit être autorisé par un premier toucher)
  document.addEventListener('click', () => {
    const A = window.AudioContext || window.webkitAudioContext;
    if (!A) return;
    audio ||= new A();
    if (audio.state !== 'running') audio.resume();
  }, true);
  function bip() {
    if (!audio) return;
    [0, 0.25, 0.5].forEach((t) => {
      const o = audio.createOscillator();
      o.frequency.value = 880;
      o.connect(audio.destination);
      o.start(audio.currentTime + t);
      o.stop(audio.currentTime + t + 0.15);
    });
  }
  let fin = 0;
  setInterval(() => {
    const end = S.live?.end || 0;
    if (S.live && fin && !end && Date.now() >= fin) bip();
    fin = end;
  }, 200);

  // L'écran reste allumé pendant une séance
  let verrou, demande;
  setInterval(async () => {
    const actif = S.live && document.visibilityState === 'visible';
    if (actif && (!verrou || verrou.released) && !demande && navigator.wakeLock) {
      demande = true;
      try { verrou = await navigator.wakeLock.request('screen'); } catch (e) {}
      demande = false;
    } else if (!actif && verrou) {
      verrou.release();
      verrou = null;
    }
  }, 1000);

  // Réunit la sauvegarde du téléphone et celle du compte sans perdre de séances
  window.fusion = (cloud, uid) => {
    const local = S;
    const cloudGagne = local.uid !== uid || (cloud.at || 0) > (local.at || 0);
    const garde = structuredClone(cloudGagne ? cloud : local);
    const autre = cloudGagne ? local : cloud;
    const dates = new Set(garde.hist.map((h) => h.date));
    const debut = garde.hist.length >= 30 ? garde.hist[0].date : 0;
    const ajout = autre.hist.filter((h) => !dates.has(h.date) && h.date > debut);

    // Séances créées sans compte : ajoutées au compte
    if (!local.uid)
      garde.seances.push(...local.seances.filter((s) => /^s\d+$/.test(s.id) && !garde.seances.some((g) => g.id === s.id)));
    const envois = [...(local.pending || []), ...(cloud.pending || [])];
    garde.pending = envois.filter((x, i) => envois.findIndex((y) => y.cle === x.cle) === i);

    S = garde;
    if (!ajout.length) return;
    prog();
    mus();
    const avant = structuredClone(S.mus);
    ajout.forEach((h) => { add(h); muscles(h); });
    S.hist = [...S.hist, ...ajout].sort((a, b) => a.date - b.date).slice(-200);
    Object.values(S.prog).forEach((p) => p.sort((a, b) => a[0] - b[0]));
    Object.entries(S.mus).forEach(([k, m]) => (m.last = Math.max(m.last, avant[k]?.last || 0)));
    S.hist.forEach((h) => [...new Set(h.sets.map((x) => x.ex))].forEach((n) => {
      S.last[n] = h.sets.filter((x) => x.ex === n).map((x) => [x.w, x.r]);
    }));
    if (S.days) S.days = [...new Set([...S.days, ...ajout.map((h) => key(h.date))])].sort().slice(-400);
  };
  render();
})();
