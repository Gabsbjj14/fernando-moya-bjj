// Estructura de datos: País -> Provincia/Estado -> Academias
const FILIALES = {
  "Costa Rica": {
    "San José": [
      {
        nombre: "HQ Los Yoses, San Pedro",
        direccion: "Av. 12, San José, San Pedro, Los Yoses, 11501",
        maps: "https://maps.app.goo.gl/idpW9a8fvQkd8TSk9",
        whatsapp: "https://wa.me/50688880001",
        instagram: "https://www.instagram.com/fmjj.lacochera/"
      },
      {
        nombre: "Uruca Jiu Jitsu",
        direccion: "10107, San José, Uruca, 10107",
        maps: "https://maps.app.goo.gl/AQHp5fmBanT7sHFWA",
        whatsapp: "https://wa.me/50688880002",
        instagram: "https://www.instagram.com/urucajiujitsu/"
      },
      {
        nombre: "Filial Curridabat",
        direccion: "Curridabat centro, costado este del parque",
        whatsapp: "https://wa.me/50688880003",
        instagram: "https://instagram.com/"
      }
    ],
    "Heredia": [
      {
        nombre: "Garaje Jiu Jitsu 506",
        direccion: "Heredia, San Francisco, Heredia, Costa Rica 40103",
        maps: "https://maps.app.goo.gl/gKwCXKdgitbJUaWc8",
        whatsapp: "https://wa.me/50688880004",
        instagram: "https://www.instagram.com/garajejiujitsu506/"
      }
    ],
    "Alajuela": [
      {
        nombre: "MMA San Carlos",
        direccion: "MMA San Carlos, Avenida 41, Barrio San Roque, Provincia de Alajuela, Cd Quesada, Ciudad Quesada 21001",
        maps: "https://maps.app.goo.gl/aANeFsTmzKuMefPD8",
        whatsapp: "https://api.whatsapp.com/send/?phone=50686202994&text&type=phone_number&app_absent=0",
        instagram: "https://www.instagram.com/mmasancarlos/"
      }
    ],
    "Cartago": [
      {
        nombre: "Natural Elements BJJ",
        direccion: "V357+WR8, Provincia de Cartago, Cartago",
        maps: "https://maps.app.goo.gl/C2kUV41W7N7GA9wd9",
        whatsapp: "https://wa.me/50688880004",
        instagram: "https://www.instagram.com/natural_elementsbjj/"
      }
    ],
    "Limón": [],
    "Puntarenas": [
      {
        nombre: "Pura Vida Fighting for Kids",
        direccion: "Centro comercial contiguo a la delegación de policía de Jacó, sobre la, Costanera Sur, Provincia de Puntarenas, Jacó, 60101",
        maps: "https://maps.app.goo.gl/MdvpKDFjafyCM6WG6",
        whatsapp: "https://wa.me/50688880004",
        instagram: "https://www.instagram.com/puravidafightingforkids/"
      }
    ],
    "Guanacaste": [
      {
        nombre: "Vector Costa Rica",
        direccion: "250mts norte de Plaza Bohemia, Ruta Nacional Secundaria 180, Provincia de Guanacaste, Flamingo",
        maps: "https://maps.app.goo.gl/8NziA2seovcP9rF39",
        whatsapp: "https://api.whatsapp.com/send/?phone=50687377291&text&type=phone_number&app_absent=0",
        instagram: "https://www.instagram.com/vector_costarica/"
      }
    ]
  },
  "México": {
    "Ciudad de México": [
      {
        nombre: "Filial CDMX Roma",
        direccion: "Colonia Roma Norte, CDMX",
        whatsapp: "https://wa.me/525500000000",
        instagram: "https://instagram.com/"
      }
    ],
    "Jalisco": []
  },
  "Panamá": {
    "Panamá": [
      {
        nombre: "Filial Ciudad de Panamá",
        direccion: "San Francisco, Ciudad de Panamá",
        whatsapp: "https://wa.me/50760000000",
        instagram: "https://instagram.com/"
      }
    ]
  }
};

// Utilidades de seguridad y formato
function escaparHTML(texto = "") {
  return String(texto)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function construirUrlWhatsApp(baseUrl, nombreAcademia) {
  if (!baseUrl) return "#";
  const mensaje = encodeURIComponent(
    `Hola, vi ${nombreAcademia} en el directorio oficial de Fernando Moya BJJ y quisiera consultar para agendar o entrenar.`
  );
  const separador = baseUrl.includes("?") ? "&" : "?";
  return `${baseUrl}${separador}text=${mensaje}`;
}

// Estado de navegación
let historialVistas = ["vista-inicio"];
let paisActual = null;
let provinciaActual = null;

// Elementos del DOM
const splashScreen = document.getElementById("splash-screen");
const btnAbrir = document.getElementById("btn-abrir");
const brandHome = document.getElementById("brand-home");
const btnDondeEntrenar = document.getElementById("btn-donde-entrenar");

const vistas = {
  "vista-inicio": document.getElementById("vista-inicio"),
  "vista-paises": document.getElementById("vista-paises"),
  "vista-provincias": document.getElementById("vista-provincias"),
  "vista-academias": document.getElementById("vista-academias")
};

function mostrarVista(idVista, agregarHistorial = true) {
  Object.values(vistas).forEach((el) => el.classList.remove("activa"));
  vistas[idVista].classList.add("activa");

  if (agregarHistorial && historialVistas[historialVistas.length - 1] !== idVista) {
    historialVistas.push(idVista);
  }

  const nuevoHash = idVista === "vista-inicio" ? "#inicio" : `#${idVista.replace("vista-", "")}`;
  if (window.location.hash !== nuevoHash) {
    history.pushState({ vista: idVista }, "", nuevoHash);
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function abrirCortinaLogo() {
  if (splashScreen.classList.contains("abierto")) return;
  splashScreen.classList.add("abierto");
  setTimeout(() => {
    splashScreen.classList.add("terminado");
  }, 780);
}

splashScreen.addEventListener("click", abrirCortinaLogo);
btnAbrir.addEventListener("click", (e) => {
  e.stopPropagation();
  abrirCortinaLogo();
});

document.querySelectorAll(".btn-volver").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (historialVistas.length > 1) {
      historialVistas.pop();
      const anterior = historialVistas[historialVistas.length - 1];
      mostrarVista(anterior, false);
    } else {
      mostrarVista("vista-inicio", false);
    }
  });
});

brandHome.addEventListener("click", (e) => {
  e.preventDefault();
  historialVistas = ["vista-inicio"];
  mostrarVista("vista-inicio", false);
});

btnDondeEntrenar.addEventListener("click", () => {
  renderizarPaises();
  mostrarVista("vista-paises");
});

function renderizarPaises() {
  const contenedor = document.getElementById("lista-paises");
  contenedor.innerHTML = "";

  Object.keys(FILIALES).forEach((pais) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-option";
    btn.innerHTML = `<span>${escaparHTML(pais)}</span><span>→</span>`;
    btn.addEventListener("click", () => {
      paisActual = pais;
      renderizarProvincias(pais);
      mostrarVista("vista-provincias");
    });
    contenedor.appendChild(btn);
  });
}

function renderizarProvincias(pais) {
  document.getElementById("titulo-pais").textContent = pais;
  const contenedor = document.getElementById("lista-provincias");
  contenedor.innerHTML = "";

  const provincias = Object.keys(FILIALES[pais]);
  provincias.forEach((provincia) => {
    const cantidad = FILIALES[pais][provincia].length;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-option";
    btn.innerHTML = `
      <span>${escaparHTML(provincia)}</span>
      <span>${cantidad > 0 ? `${cantidad} →` : "Pronto"}</span>
    `;
    btn.addEventListener("click", () => {
      provinciaActual = provincia;
      renderizarAcademias(pais, provincia);
      mostrarVista("vista-academias");
    });
    contenedor.appendChild(btn);
  });
}

function renderizarAcademias(pais, provincia) {
  document.getElementById("titulo-provincia").textContent = provincia;
  const academias = [...FILIALES[pais][provincia]].sort((a, b) =>
    a.nombre.localeCompare(b.nombre, "es", { sensitivity: "base" })
  );

  const subtitulo = document.getElementById("subtitulo-academias");
  const contenedor = document.getElementById("lista-academias");
  contenedor.innerHTML = "";

  if (academias.length === 0) {
    subtitulo.textContent = `Filiales en ${pais}`;
    contenedor.innerHTML = `
      <div class="academia-card">
        <p class="academia-direccion" style="margin-bottom:0;">
          Aún no hay filiales registradas en ${escaparHTML(provincia)}. Pronto se sumarán nuevas sedes.
        </p>
      </div>
    `;
    return;
  }

  subtitulo.textContent = `Filiales en ${provincia}`;

  academias.forEach((academia) => {
    const card = document.createElement("article");
    card.className = "academia-card";

    const mapaBtn = academia.maps
      ? `<a href="${escaparHTML(academia.maps)}" target="_blank" rel="noopener noreferrer" class="link-btn link-maps">Google Maps</a>`
      : "";

    const instaBtn = academia.instagram
      ? `<a href="${escaparHTML(academia.instagram)}" target="_blank" rel="noopener noreferrer" class="link-btn link-instagram">Instagram</a>`
      : "";

    const wspUrl = construirUrlWhatsApp(academia.whatsapp, academia.nombre);

    card.innerHTML = `
      <h3 class="academia-nombre">${escaparHTML(academia.nombre)}</h3>
      <p class="academia-direccion">${escaparHTML(academia.direccion)}</p>
      <div class="academia-links">
        <a href="${escaparHTML(wspUrl)}" target="_blank" rel="noopener noreferrer" class="link-btn link-whatsapp">
          WhatsApp
        </a>
        ${instaBtn}
        ${mapaBtn}
      </div>
    `;
    contenedor.appendChild(card);
  });
}

// Sincroniza botón atrás del navegador / celular
window.addEventListener("popstate", () => {
  if (historialVistas.length > 1) {
    historialVistas.pop();
    const anterior = historialVistas[historialVistas.length - 1];
    Object.values(vistas).forEach((el) => el.classList.remove("activa"));
    vistas[anterior].classList.add("activa");
  } else {
    Object.values(vistas).forEach((el) => el.classList.remove("activa"));
    vistas["vista-inicio"].classList.add("activa");
  }
});

// Datos estructurados (Schema.org JSON-LD) generados automáticamente desde FILIALES
function inyectarSchemaFiliales() {
  const sedes = [];

  Object.entries(FILIALES).forEach(([pais, provincias]) => {
    Object.entries(provincias).forEach(([provincia, academias]) => {
      academias.forEach((academia) => {
        const sameAs = [academia.instagram, academia.whatsapp].filter(Boolean);
        sedes.push({
          "@type": "SportsActivityLocation",
          "name": academia.nombre,
          "address": {
            "@type": "PostalAddress",
            "streetAddress": academia.direccion,
            "addressRegion": provincia,
            "addressCountry": pais
          },
          ...(academia.maps ? { "hasMap": academia.maps } : {}),
          ...(sameAs.length > 0 ? { "sameAs": sameAs } : {})
        });
      });
    });
  });

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Fernando Moya BJJ",
    "founder": {
      "@type": "Person",
      "name": "Fernando Moya",
      "jobTitle": "Black Belt Brazilian Jiu-Jitsu & Grappling Coach"
    },
    "subOrganization": sedes
  };

  let scriptEl = document.getElementById("schema-filiales");
  if (!scriptEl) {
    scriptEl = document.createElement("script");
    scriptEl.id = "schema-filiales";
    scriptEl.type = "application/ld+json";
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify(schemaData);
}

inyectarSchemaFiliales();