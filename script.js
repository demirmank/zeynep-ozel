
const $ = (id) => document.getElementById(id);

/* FOTOĞRAFLAR */

const fotolar = [
  {
    src: "images/foto1.JPEG",
    not: "Bazen insan, hayatında neyin değişeceğini bilmeden bir yolculuğa başlar."
  },
  {
    src: "images/foto2.JPEG",
    not: "Sonra hiç beklemediği bir anda, sıradan günler güzelleşmeye başlar."
  },
  {
    src: "images/foto3.JPEG",
    not: "Küçük şeyler daha anlamlı, zaman daha değerli olur."
  },
  {
    src: "images/foto4.JPEG",
    not: "Bir mesaj, bir konuşma, küçücük bir an bile insanın gününü güzelleştirebilir."
  },
  {
    src: "images/foto5.JPG",
    not: "Ve fark etmeden, bir insan hayatının en güzel parçalarından biri hâline gelir."
  },
  {
    src: "images/foto6.jpg",
    not: "Birlikte geçen zamanın ne kadar kıymetli olduğunu her geçen gün biraz daha anlarsın."
  },
  {
    src: "images/foto7.JPG",
    not: "Belki her şey her zaman istediğimiz gibi ilerlemedi, ama bazı hikâyeler kaldığı yerden devam etmeyi de öğreniyor."
  },
  {
    src: "images/foto8.JPG",
    not: "Bugün geriye baktığımda, yeniden birbirimize bir şans vermiş olmamızın ne kadar kıymetli olduğunu düşünüyorum."
  }
];

const sonFoto = {
  src: "images/foto9.JPG",
  not: "Ve şimdi, geçmişte ne yaşadığımızdan çok, birlikte yazacağımız yeni güzel hikâyeleri düşünüyorum. İyi ki yollarımız yeniden kesişmiş. Seni seviyorum."
};

/* MEKTUP */

const mektup = `Sevgilim,

Aslında bu mektuba nereden başlayacağımı pek bilmiyorum. Bir yıl boyunca yaşadığımız onca şeyi, bir sürü anıyı, konuşmayı, gülmeyi ve birlikte geçirdiğimiz zamanı birkaç sayfaya nasıl sığdırabilirim, emin değilim. Ama yine de sana bazı şeyleri anlatmak istiyorum. Belki günlük hayatta her zaman söyleyemediğim, bazen içimde tuttuğum şeyleri bu kez yazıyla anlatabilirim diye düşündüm.

Düşünsene, her şey ortak bir arkadaşımız sayesinde tanışmamızla başladı. O zamanlar bugünlere geleceğimizi, birlikte bu kadar çok anı biriktireceğimizi ve hayatımızda birbirimizin bu kadar önemli bir yeri olacağını biliyor muyduk, hiç sanmıyorum. Bazen hayatın en güzel şeyleri hiç planlamadığın bir anda karşına çıkıyor. Bizim hikâyemiz de biraz öyle başladı sanırım.

Sonra konuşmaya başladık, birbirimizi tanıdık ve zamanla hayatımızda daha fazla yer edinmeye başladık. Bir baktık ki sıradan bir konuşma bile günümüzün en güzel anlarından biri olmuş. Birlikte geçirdiğimiz zamanlar çoğaldı, yeni şeyler yaşadık ve bugün geriye dönüp baktığımda iyi ki dediğim kocaman bir yıl ortaya çıktı.

İlk buluşmamız mesela... Sevgili olduğumuz gün... Birlikte yaptığımız aktiviteler, yediğimiz yemekler, gittiğimiz filmler, bazen sadece dolaştığımız, bazen saatlerin nasıl geçtiğini anlamadığımız günler... Bunların hepsi benim için ayrı ayrı değerli. Hatta bazen çok sıradan görünen bir an bile sonradan aklıma geldiğinde yüzümü güldürüyor. Çünkü önemli olan her zaman ne yaptığımız değil, o anları kiminle yaşadığımızmış. Ben bunu seninle daha iyi anladım.

Seninle ilgili sevdiğim o kadar çok şey var ki nereden anlatsam bilmiyorum. Cana yakınlığın, enerjin, içtenliğin, bazen en küçük şeylere bile heyecanlanman... Sevdiğini hissettirme şeklin... Bütün bunlar seni benim gözümde çok özel yapan şeylerden sadece birkaçı. Senin yanında kendimi rahat ve huzurlu hissediyorum. Olduğum gibi davranabiliyorum. Hem en yakın arkadaşım hem de sevgilim olabilmen benim için gerçekten çok güzel. Seninle sadece özel günleri değil, günün en sıradan detaylarını bile paylaşmayı seviyorum.

Bir de gözlerin var tabii... Bazen sana bakarken ne diyeceğimi unutuyorum. Belki bunu sana daha önce de söylemişimdir ama gözlerinde insanın uzun uzun bakmak isteyeceği bir şey var. Bazen hiçbir şey söylemeden sadece gözlerine baktığımda bile kendimi çok mutlu hissediyorum. Sanırım bazı güzellikleri anlatmaya kelimeler yetmiyor. Senin gözlerin de benim için onlardan biri.

Tabii ki her şey her zaman kusursuz ilerlemedi. Bazen zorlandığımız, birbirimizi anlamakta güçlük çektiğimiz zamanlar da oldu. Ama bugün dönüp baktığımda, yeniden birbirimize bir şans vermiş olmamızın ne kadar değerli olduğunu düşünüyorum. Çünkü bizim için güzel olan sadece birlikte geçirdiğimiz kolay günler değil, yeniden güzel şeyler yaşayabilmek için gösterdiğimiz çaba da.

Bu bir yıl bana seninle daha yaşayacağımız ne kadar çok şey olduğunu da düşündürüyor. Henüz gitmediğimiz yerler, izlemediğimiz filmler, denemediğimiz yemekler, yapmadığımız aktiviteler ve biriktirmeyi bekleyen bir sürü anı var. Birlikte daha çok gülelim, daha çok gezelim, bazen hiç plan yapmadan kendimizi güzel bir günün içinde bulalım istiyorum. İleride bugünlere dönüp baktığımızda yine gülümseyerek hatırlayacağımız bir sürü anımız olsun.

Sana her şey için teşekkür etmek istiyorum. Hayatıma kattığın güzellikler, bana hissettirdiğin mutluluk ve birlikte geçirdiğimiz bütün o güzel zamanlar için... Belki bunları her zaman uzun uzun anlatmıyorum ama hayatımda olman benim için gerçekten çok değerli.

Bu küçük sürprizi hazırlarken umarım yüzünde güzel bir gülümseme oluşturabilmişimdir. Fotoğraflara bakarken belki sen de benim gibi bazı anıları yeniden hatırlamışsındır. Her fotoğrafın arkasında ayrı bir gün, ayrı bir hikâye ve bize ait güzel bir hatıra var.

Bir yıl önce başlayan bu hikâyenin daha anlatılacak çok bölümü olduğunu düşünüyorum. Umarım önümüzde bizi bekleyen günler, bugün hatırladıklarımız kadar güzel anılarla dolar.

İyi ki o gün tanışmışız. İyi ki konuşmaya başlamışız. İyi ki hayatımda sen varsın.

Birinci yılımız kutlu olsun sevgilim.

Seni çok seviyorum.`;

/* FOTOĞRAF KARTLARI */

function kare(foto) {
  return `
    <figure>
      <div class="foto">
        <img src="${foto.src}" alt="Birlikte güzel bir anı">
      </div>
      <figcaption>${foto.not}</figcaption>
    </figure>
  `;
}

$("album").innerHTML = fotolar.map(kare).join("");
$("son").innerHTML = kare(sonFoto);

const kareler = [...$("album").children];

/* SAHNELER */

function sahne(id) {
  document.querySelectorAll("section").forEach(section => {
    section.classList.toggle("acik", section.id === id);
  });

  window.scrollTo(0, 0);
}

/* MÜZİKLER */

const muzik1 = $("muzik1");
const muzik2 = $("muzik2");

let muzikBasladi = false;
let ikinciMuzikBasladi = false;
let muzikGecisi = false;

function muzikBaslat() {
  if (!muzik1 || muzikBasladi) return;

  muzikBasladi = true;
  muzik1.volume = 1;

  muzik1.play().catch(error => {
    muzikBasladi = false;
    console.error("İlk müzik başlatılamadı:", error);
  });
}

function ikinciMuzigeGec() {
  if (!muzik2 || ikinciMuzikBasladi || muzikGecisi) return;

  ikinciMuzikBasladi = true;
  muzikGecisi = true;

  muzik2.volume = 0;

  muzik2.play().then(() => {
    let ses = 0;

    const gecis = setInterval(() => {
      ses += 0.05;

      muzik2.volume = Math.min(ses, 1);

      if (muzik1) {
        muzik1.volume = Math.max(1 - ses, 0);
      }

      if (ses >= 1) {
        clearInterval(gecis);

        if (muzik1) {
          muzik1.pause();
          muzik1.currentTime = 0;
        }

        muzikGecisi = false;
      }
    }, 150);

  }).catch(error => {
    ikinciMuzikBasladi = false;
    muzikGecisi = false;
    console.error("İkinci müzik başlatılamadı:", error);
  });
}

/* FOTOĞRAF ALBÜMÜ */

let sira = 0;
let albumAktif = false;

function goster(index) {
  if (index >= kareler.length) {
    albumAktif = false;
    sahne("davet");
    return;
  }

  sira = index;
  albumAktif = true;

  kareler.forEach((foto, i) => {
    foto.classList.toggle("aktif", i === sira);
  });
}

$("fotolar").addEventListener("click", () => {
  if (!albumAktif) return;
  goster(sira + 1);
});

/* İLK EKRAN */

$("ac").onclick = () => {
  muzikBaslat();
  sahne("fotolar");
  goster(0);
};

/* MEKTUP DAVETİ */

$("devam").onclick = () => {
  ikinciMuzigeGec();
  sahne("posta");
};

/* ZARF VE MEKTUP */

let mektupTamamlandi = false;

$("zarf").onclick = () => {
  $("zarf").disabled = true;
  $("zarf").classList.add("acildi");

  setTimeout(() => {
    $("zarf").hidden = true;
    $("ipucu").hidden = true;

    const kagit = $("kagit");
    kagit.hidden = false;

    let harf = 0;

    function yaz() {
      kagit.textContent = mektup.slice(0, harf + 1);

      harf++;
      kagit.scrollTop = kagit.scrollHeight;

      if (harf < mektup.length) {
        const karakter = mektup[harf - 1];
        const bekleme = ".,!?".includes(karakter) ? 400 : 55;

        setTimeout(yaz, bekleme);
      } else {
        mektupTamamlandi = true;
      }
    }

    setTimeout(yaz, 1800);
  }, 900);
};

/* MEKTUP TAMAMLANDIKTAN SONRA SON FOTOĞRAF */

$("posta").addEventListener("click", (event) => {
  if (!mektupTamamlandi) return;
  if (event.target.closest("#kagit")) return;

  sahne("son");
});

/* LALE BAHÇESİ */

const bahce = document.createElement("div");
bahce.className = "bahce";

bahce.innerHTML = [75, 50, 60, 90].map((h, i) => `
  <svg
    viewBox="0 0 40 100"
    style="height:${h}%; animation-delay:-${i * 0.7}s"
    aria-hidden="true"
  >
    <path d="M20 30V100"
      stroke="#6f8a5f"
      stroke-width="2"/>

    <path
      d="M20 100Q0 85 4 55Q20 70 20 100Q22 75 36 65Q38 88 20 100"
      fill="#8fa87d"/>

    <path
      d="M8 8L15 15L20 3L25 15L32 8Q37 32 20 33Q3 32 8 8Z"
      fill="${["#c9768a", "#fffaf6", "#e39aab"][i % 3]}"/>
  </svg>
`).join("");

document.body.append(bahce);

/* UÇUŞAN YAPRAKLAR */

for (let i = 0; i < 8; i++) {
  const yaprak = document.createElement("i");

  yaprak.className = "p";
  yaprak.style.left = i * 13 + "%";
  yaprak.style.animationDelay = -i * 1.7 + "s";

  document.body.append(yaprak);
}
