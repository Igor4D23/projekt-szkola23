const Uslugi = [
    {
        nazwa: "Naprawa skrzyni biegów",
        opis: "Regeneracja i naprawa skrzyń manualnych oraz automatycznych.",
        ikona: "bi-gear-fill",
        cena: "od 800 zł"
    },
    {
        nazwa: "Wymiana silników",
        opis: "Profesjonalna wymiana jednostek napędowych z gwarancją.",
        ikona: "bi-cpu-fill",
        cena: "od 2500 zł"
    },
    {
        nazwa: "Blacharstwo i lakiernictwo",
        opis: "Naprawy powypadkowe, prostowanie elementów, lakierowanie.",
        ikona: "bi-palette-fill",
        cena: "wycena indywidualna"
    },
    {
        nazwa: "Wymiana części eksploatacyjnych",
        opis: "Oleje, filtry, klocki, tarcze, paski rozrządu i więcej.",
        ikona: "bi-tools",
        cena: "od 150 zł"
    },
    {
        nazwa: "Diagnostyka komputerowa",
        opis: "Pełna diagnostyka komputerowa wszystkich marek samochodów.",
        ikona: "bi-laptop",
        cena: "od 100 zł"
    },
    {
        nazwa: "Geometria kół",
        opis: "Precyzyjne ustawienie zbieżności i kąta pochylenia kół.",
        ikona: "bi-bullseye",
        cena: "od 180 zł"
    },
    {
        nazwa: "Klimatyzacja",
        opis: "Serwis i napełnianie układu klimatyzacji samochodowej.",
        ikona: "bi-snow",
        cena: "od 200 zł"
    },
    {
        nazwa: "Przegląd techniczny",
        opis: "Kompleksowy przegląd przed badaniem technicznym pojazdu.",
        ikona: "bi-clipboard-check-fill",
        cena: "od 250 zł"
    }
];

const Ciekawostki = [
    "1886 r. – Pierwszy automobil: Karl Benz stworzył pojazd napędzany silnikiem spalinowym o mocy 0,75 KM (prędkość maks. 16 km/h).",
    "1908 r. – Masowa produkcja: Henry Ford wprowadził Model T oraz ruchomą taśmę montażową. To obniżyło cenę auta i zmotoryzowało świat.",
    "1926 r. – Pierwszy diesel: Mercedes-Benz zaprezentował pierwszy w historii samochód osobowy z silnikiem wysokoprężnym (model 260 D).",
    "1959 r. – Pasy bezpieczeństwa: Volvo wprowadziło 3-punktowe pasy bezpieczeństwa, udostępniając patent za darmo wszystkim producentom.",
    "1971 r. – Pierwszy ABS: Chrysler Imperial otrzymał pierwszy elektroniczny system zapobiegający blokowaniu kół podczas hamowania.",
    "1997 r. – Era hybryd: Toyota Prius — pierwszy seryjnie produkowany samochód hybrydowy — wjechał na rynek japoński.",
    "Najszybszym seryjnym autem świata pozostaje Bugatti Chiron Super Sport 300+ — przekroczył barierę 490 km/h.",
    "Statystycznie kierowca w ciągu życia spędza za kierownicą ok. 4 lata. To więcej niż czas studiów magisterskich!",
    "W silniku spalinowym aż 60–70% energii z paliwa zamienia się w ciepło, a nie w napęd. Dlatego elektryki są tak wydajne.",
    "Pierwsze tablice rejestracyjne pojawiły się w 1893 roku we Francji. Polska wprowadziła obowiązkową rejestrację w 1928 r.",
    "Średnio samochód osobowy składa się z około 30 000 części — każda z nich może się kiedyś popsuć. Stąd potrzeba dobrego warsztatu."
];

function losowyElement(tablica) {
    return tablica[Math.floor(Math.random() * tablica.length)];
}

const paletaKolorowHero = [
    "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
    "linear-gradient(135deg, #232526 0%, #414345 100%)",
    "linear-gradient(135deg, #2c3e50 0%, #4ca1af 100%)",
    "linear-gradient(135deg, #141e30 0%, #243b55 100%)",
    "linear-gradient(135deg, #1f1c2c 0%, #928dab 100%)",
    "linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)",
    "linear-gradient(135deg, #283048 0%, #859398 100%)",
    "linear-gradient(135deg, #000428 0%, #004e92 100%)"
];

function ustawLosowyKolorHero() {
    const sekcjaHero = document.getElementById("hero");
    const losoweTlo = losowyElement(paletaKolorowHero);
    sekcjaHero.style.background = losoweTlo;
}

function przelaczMotyw() {
    document.body.classList.toggle("motyw-jasny");
    const aktualnyMotyw = document.body.classList.contains("motyw-jasny") ? "jasny" : "ciemny";
    localStorage.setItem("motywStrony", aktualnyMotyw);
}

function wczytajZapisanyMotyw() {
    const zapisanyMotyw = localStorage.getItem("motywStrony");
    if (zapisanyMotyw === "jasny") {
        document.body.classList.add("motyw-jasny");
    }
}

function wyswietlListeUslug() {
    const kontenerListy = document.getElementById("listaUslug");
    let htmlKart = "";

    Uslugi.forEach((usluga) => {
        htmlKart += `
            <div class="col-md-6 col-lg-3">
                <div class="card karta-uslugi h-100 shadow-sm">
                    <div class="card-body text-center p-4">
                        <i class="bi ${usluga.ikona} ikona-uslugi"></i>
                        <h5 class="card-title fw-bold mt-3">${usluga.nazwa}</h5>
                        <p class="card-text text-muted small">${usluga.opis}</p>
                        <span class="badge bg-warning text-dark fs-6">${usluga.cena}</span>
                    </div>
                </div>
            </div>
        `;
    });

    kontenerListy.innerHTML = htmlKart;
}

function wypelnijSelectUslug() {
    const selectUslug = document.getElementById("wyborUslugi");
    let htmlOpcji = `<option value="">-- Wybierz usługę --</option>`;

    Uslugi.forEach(usluga => {
        htmlOpcji += `<option value="${usluga.nazwa}">${usluga.nazwa} (${usluga.cena})</option>`;
    });

    selectUslug.innerHTML = htmlOpcji;
}

function wyswietlLosowaCiekawostke() {
    const elementCiekawostki = document.getElementById("tekstCiekawostki");
    elementCiekawostki.textContent = losowyElement(Ciekawostki);
}

function obsluzLogowanie() {
    const poleLogin = document.getElementById("poleLogin");
    const komunikat = document.getElementById("komunikatLogowania");
    const panelLogowania = document.getElementById("panelLogowania");
    const panelWizyty = document.getElementById("panelWizyty");
    const powitanie = document.getElementById("powitanieUzytkownika");

    const wpisanyLogin = poleLogin.value.trim();

    if (wpisanyLogin === "") {
        komunikat.className = "alert alert-danger mt-3";
        komunikat.textContent = "⚠️ Proszę prawidłowo uzupełnić formularz — wpisz swój login.";
        komunikat.classList.remove("d-none");
        poleLogin.focus();
        return;
    }

    panelLogowania.classList.add("d-none");
    panelWizyty.classList.remove("d-none");
    powitanie.innerHTML = `<i class="bi bi-person-check-fill"></i> Witaj ${wpisanyLogin}!`;

    sessionStorage.setItem("zalogowanyUzytkownik", wpisanyLogin);
}

function obsluzWylogowanie() {
    const panelLogowania = document.getElementById("panelLogowania");
    const panelWizyty = document.getElementById("panelWizyty");
    const poleLogin = document.getElementById("poleLogin");
    const komunikat = document.getElementById("komunikatLogowania");
    const komunikatWizyty = document.getElementById("komunikatWizyty");

    panelWizyty.classList.add("d-none");
    panelLogowania.classList.remove("d-none");
    poleLogin.value = "";
    komunikat.classList.add("d-none");
    komunikatWizyty.classList.add("d-none");

    sessionStorage.removeItem("zalogowanyUzytkownik");
}

function obsluzUmowienieWizyty() {
    const usluga = document.getElementById("wyborUslugi").value;
    const data = document.getElementById("dataWizyty").value;
    const godzina = document.getElementById("godzinaWizyty").value;
    const telefon = document.getElementById("telefonKlienta").value.trim();
    const komunikat = document.getElementById("komunikatWizyty");
    const uzytkownik = sessionStorage.getItem("zalogowanyUzytkownik") || "Kliencie";

    if (!usluga || !data || !godzina || !telefon) {
        komunikat.className = "alert alert-danger mt-3";
        komunikat.innerHTML = "⚠️ Uzupełnij wszystkie pola formularza, aby umówić wizytę.";
        komunikat.classList.remove("d-none");
        return;
    }

    const obiektDaty = new Date(data);
    const sformatowanaData = obiektDaty.toLocaleDateString("pl-PL", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });

    komunikat.className = "alert alert-success mt-3";
    komunikat.innerHTML = `
        ✅ <strong>${uzytkownik}</strong>, Twoja wizyta została umówiona!<br>
        <small>
            <strong>Usługa:</strong> ${usluga}<br>
            <strong>Termin:</strong> ${sformatowanaData}, godz. ${godzina}<br>
            <strong>Kontakt:</strong> ${telefon}<br>
            Skontaktujemy się w celu potwierdzenia.
        </small>
    `;
    komunikat.classList.remove("d-none");
}

document.addEventListener("DOMContentLoaded", function () {

    wczytajZapisanyMotyw();
    ustawLosowyKolorHero();
    wyswietlListeUslug();
    wypelnijSelectUslug();
    wyswietlLosowaCiekawostke();

    document.getElementById("przyciskLosowyKolor").addEventListener("click", ustawLosowyKolorHero);
    document.getElementById("przyciskMotywu").addEventListener("click", przelaczMotyw);
    document.getElementById("przyciskZaloguj").addEventListener("click", obsluzLogowanie);
    document.getElementById("przyciskWyloguj").addEventListener("click", obsluzWylogowanie);
    document.getElementById("przyciskUmow").addEventListener("click", obsluzUmowienieWizyty);

    document.getElementById("poleLogin").addEventListener("keypress", function (e) {
        if (e.key === "Enter") obsluzLogowanie();
    });

    const dzisiajISO = new Date().toISOString().split("T")[0];
    document.getElementById("dataWizyty").setAttribute("min", dzisiajISO);

    const zapamietanyUzytkownik = sessionStorage.getItem("zalogowanyUzytkownik");

    if (zapamietanyUzytkownik) {
        document.getElementById("poleLogin").value = zapamietanyUzytkownik;
        obsluzLogowanie();
    }
});