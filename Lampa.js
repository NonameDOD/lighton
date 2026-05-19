class Lampa {
  constructor(sor, oszlop, szulo) {
    this.sor = sor;
    this.oszlop = oszlop;
    this.allapot = false;

    // 1. Elhelyezkedés a DOM-ban: elem létrehozása és szülőhöz csatolása
    this.elem = document.createElement('div');
    this.elem.className = 'lampa';
    this.elem.setAttribute('aria-label', `lámpa ${sor}-${oszlop}`);
    szulo.appendChild(this.elem);

    // 2. Kattintáskor vizuális visszajelzés + 4. saját esemény kiváltása
    this.elem.addEventListener('click', () => {
      this.elem.classList.add('flash');
      this.elem.addEventListener('animationend', () => {
        this.elem.classList.remove('flash');
      }, { once: true });

      // Saját egyéni esemény: a JatekTer erre iratkozik fel
      const esemeny = new CustomEvent('lampaKattint', {
        bubbles: true,
        detail: { sor: this.sor, oszlop: this.oszlop }
      });
      this.elem.dispatchEvent(esemeny);
    });
  }

  // 3. Setter: a JatekTer hívja meg, hogy megmondja az új állapotot
  setAllapot(ertek) {
    this.allapot = ertek;
    if (this.allapot) {
      this.elem.classList.add('on');
    } else {
      this.elem.classList.remove('on');
    }
  }
  valtAllapot() {
    this.setAllapot(!this.allapot);
  }
}
