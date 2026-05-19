class JatekTer {
  constructor(n, boardElem) {
    this.n = n;
    this.boardElem = boardElem;
    this.lampak = [];
    this.lepesek = 0;
    this.jatekVege = false;

    // CSS változó frissítése a rácsméretre (reszponzív lámpameret)
    document.documentElement.style.setProperty('--n', n);
    boardElem.style.gridTemplateColumns = `repeat(${n}, var(--lamp-size))`;

    // 1. Annyi Lampa példány létrehozása, amennyi szükséges
    for (let i = 0; i < n; i++) {
      this.lampak[i] = [];
      for (let j = 0; j < n; j++) {
        const lampa = new Lampa(i, j, boardElem);
        // Kezdőállapot: 20% valószínűséggel felkapcsolt
        if (Math.random() < 0.2) {
          lampa.setAllapot(true);
        }
        this.lampak[i][j] = lampa;
      }
    }

    // 2. Feliratkozás az egyes lámpák egyéni eseményére (buborékolás révén)
    boardElem.addEventListener('lampaKattint', (e) => {
      if (this.jatekVege) return;
      const { sor, oszlop } = e.detail;
      this.kezeljKattintas(sor, oszlop);
    });
    this.frissitStatisztika();
  }

  // 3. Meghatározza, mely lámpák állapotát kell módosítani, és meghívja a setterüket
  kezeljKattintas(sor, oszlop) {
    this.lepesek++;
    const erintettCellak = [
      [sor,     oszlop    ],  // maga a kattintott lámpa
      [sor - 1, oszlop    ],  // felső szomszéd
      [sor + 1, oszlop    ],  // alsó szomszéd
      [sor,     oszlop - 1],  // bal szomszéd
      [sor,     oszlop + 1],  // jobb szomszéd
    ];
    erintettCellak.forEach(([s, o]) => {
      if (s >= 0 && s < this.n && o >= 0 && o < this.n) {
        this.lampak[s][o].valtAllapot();
      }
    });

    this.frissitStatisztika();
    this.ellenorizGyozelem();
  }

  aktivLampakSzama() {
    let db = 0;
    for (let i = 0; i < this.n; i++) {
      for (let j = 0; j < this.n; j++) {
        if (this.lampak[i][j].allapot) db++;
      }
    }
    return db;
  }

  frissitStatisztika() {
    document.getElementById('stepCount').textContent = this.lepesek;
    document.getElementById('activeCount').textContent = this.aktivLampakSzama();
  }

  ellenorizGyozelem() {
    if (this.aktivLampakSzama() === 0) {
      this.jatekVege = true;

      const banner = document.getElementById('winBanner');
      banner.classList.add('show');
      document.getElementById('winSub').textContent =
        `${this.lepesek} lépésből, ${this.n}×${this.n}-es pályán`;

      document.getElementById('boardOverlay').classList.add('show');
    }
  }
}
