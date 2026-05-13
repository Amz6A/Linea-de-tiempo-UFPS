// Datos actualizados extraídos de datos.csv e insertados directamente
const timelineData = [
    {
        "Fecha": "1962-07-05",
        "Suceso": "Acta de Fundacion",
        "Personas_Clave": "Miguel Duran Duran y Monseñor Pablo Correa León",
        "Descripcion": "Firma formal de la creacion de la universidad en el despacho del Gobernador.",
        "Sede": "Cucuta",
        "Importancia": "Alta",
        "Link_Fuente": "https://ww2.ufps.edu.co/public/archivos/universidad/Historia_UFPS.pdf"
    },
    {
        "Fecha": "1962-08-01",
        "Suceso": "Sede Academia Gran Colombia",
        "Personas_Clave": "Teresa Rojas de Rojas",
        "Descripcion": "Inicio de labores academicas en espacios cedidos por la directora de la academia.",
        "Sede": "Cucuta",
        "Importancia": "Media",
        "Link_Fuente": "https://ww2.ufps.edu.co/public/archivos/universidad/Historia_UFPS.pdf"
    },
    {
        "Fecha": "1962-09-19",
        "Suceso": "Personeria Juridica",
        "Personas_Clave": "Leon Colmenares Baptista",
        "Descripcion": "El gobierno departamental otorga legalidad e incorpora Topografia y Dibujo.",
        "Sede": "Cucuta",
        "Importancia": "Media",
        "Link_Fuente": "https://ww2.ufps.edu.co/public/archivos/pdf/cecd097a86a6b38bf9a51073dbd371e9.pdf"
    },
    {
        "Fecha": "1963-10-02",
        "Suceso": "Rectoria Acero Jordan",
        "Personas_Clave": "Jose Luis Acero Jordan",
        "Descripcion": "Asume la rectoria por 11 años e impulsa la compra de los terrenos de El Piñal.",
        "Sede": "Cucuta",
        "Importancia": "Alta",
        "Link_Fuente": "https://prezi.com/zkpdo5q7qmr9/linea-de-tiempo-rectores-de-la-ufps/"
    },
    {
        "Fecha": "1968-12-26",
        "Suceso": "Ley 67 de 1968",
        "Personas_Clave": "Congreso de la Republica",
        "Descripcion": "Establece la juridicidad y el caracter oficial de la UFPS ante la nacion.",
        "Sede": "General",
        "Importancia": "Alta",
        "Link_Fuente": "https://ufpso.edu.co/media/contenido/identidad/Identidad_institucional_old.pdf"
    },
    {
        "Fecha": "1970-05-13",
        "Suceso": "Oficializacion Institucional",
        "Personas_Clave": "Argelino Duran Quintero",
        "Descripcion": "Decreto 323 que convierte a la UFPS en Universidad Oficial Departamental.",
        "Sede": "Cucuta",
        "Importancia": "Alta",
        "Link_Fuente": "https://ww2.ufps.edu.co/public/archivos/universidad/Historia_UFPS.pdf"
    },
    {
        "Fecha": "1972-06-05",
        "Suceso": "Programa de Contaduria",
        "Personas_Clave": "Ruperto Rodriguez y Miguel Andrade Yañez",
        "Descripcion": "Aprobacion del programa para fortalecer la facultad de economia.",
        "Sede": "Cucuta",
        "Importancia": "Media",
        "Link_Fuente": "https://ww2.ufps.edu.co/public/archivos/universidad/Historia_UFPS.pdf"
    },
    {
        "Fecha": "1973-08-15",
        "Suceso": "Traslado a El Piñal",
        "Personas_Clave": "Jose Luis Acero Jordan",
        "Descripcion": "Mudanza definitiva de las oficinas desde la calle 13 al campus actual.",
        "Sede": "Cucuta",
        "Importancia": "Alta",
        "Link_Fuente": "https://ww2.ufps.edu.co/public/archivos/universidad/Historia_UFPS.pdf"
    },
    {
        "Fecha": "1974-07-18",
        "Suceso": "Creacion Seccional Ocaña",
        "Personas_Clave": "Aurelio Carvajalino Cabrales",
        "Descripcion": "Apertura de la seccional para atender la provincia y el Catatumbo.",
        "Sede": "Ocaña",
        "Importancia": "Alta",
        "Link_Fuente": "https://ufpso.edu.co/resena_historica"
    },
    {
        "Fecha": "1986-06-10",
        "Suceso": "Adopcion de Simbolos",
        "Personas_Clave": "Andres Entrena Parra y Rafael Santafe",
        "Descripcion": "Oficializacion de la bandera logo e himno mediante el Acuerdo 031.",
        "Sede": "General",
        "Importancia": "Alta",
        "Link_Fuente": "https://ww2.ufps.edu.co/universidad/identidad-corporativa/1098"
    },
    {
        "Fecha": "1996-03-30",
        "Suceso": "Torre Administrativa",
        "Personas_Clave": "Hector Miguel Parra Lopez",
        "Descripcion": "Culminacion de la torre de 6 pisos para el gobierno institucional.",
        "Sede": "Cucuta",
        "Importancia": "Media",
        "Link_Fuente": "https://ww2.ufps.edu.co/public/archivos/AREAS_2013_Modelo.pdf"
    },
    {
        "Fecha": "2000-07-14",
        "Suceso": "Rectoria Hector Parra",
        "Personas_Clave": "Hector Miguel Parra Lopez",
        "Descripcion": "Inicio de gestion centrada en expansion fisica y estabilidad financiera.",
        "Sede": "Cucuta",
        "Importancia": "Alta",
        "Link_Fuente": "https://www.semana.com/nacion/cucuta/articulo/la-historia-detras-de-los-20-anos-de-rectoria-de-la-universidad-francisco-de-paula-santander-en-cucuta/202210/"
    },
    {
        "Fecha": "2005-11-20",
        "Suceso": "Convenio Escuela Bellas Artes",
        "Personas_Clave": "Clemente Rodriguez y MinCultura",
        "Descripcion": "Convenio de asociacion 1744/05 para estructurar la sede artistica en Ocana.",
        "Sede": "Ocaña",
        "Importancia": "Media",
        "Link_Fuente": "https://ufpso.edu.co/resena_historica"
    },
    {
        "Fecha": "2006-11-07",
        "Suceso": "Facultad de Educacion y Artes",
        "Personas_Clave": "Claudia Marcela Duran Chinchilla",
        "Descripcion": "Creacion de la facultad para diversificar la oferta academica en Ocana.",
        "Sede": "Ocaña",
        "Importancia": "Alta",
        "Link_Fuente": "https://ufpso.edu.co/facultad_educacion_artes_humanidades"
    },
    {
        "Fecha": "2010-01-01",
        "Suceso": "Inauguracion Biblioteca BECL",
        "Personas_Clave": "Luis Fernando Mariño",
        "Descripcion": "Apertura total de la planta con 14 salas de lectura y auditorio.",
        "Sede": "Cucuta",
        "Importancia": "Alta",
        "Link_Fuente": "https://biblioteca.ufps.edu.co/info"
    },
    {
        "Fecha": "2012-05-25",
        "Suceso": "Rectoria Claudia Toloza",
        "Personas_Clave": "Claudia Elizabeth Toloza Martinez",
        "Descripcion": "Gestion enfocada en acreditacion de programas y calidad institucional.",
        "Sede": "Cucuta",
        "Importancia": "Alta",
        "Link_Fuente": "https://prezi.com/zkpdo5q7qmr9/linea-de-tiempo-rectores-de-la-ufps/"
    },
    {
        "Fecha": "2017-12-01",
        "Suceso": "Hito de Acreditacion de Programas",
        "Personas_Clave": "Claudia Elizabeth Toloza Martinez",
        "Descripcion": "Acreditacion de programas de Ing. Biotecnologica y Lic. en Matematicas.",
        "Sede": "Cucuta",
        "Importancia": "Alta",
        "Link_Fuente": "https://ww2.ufps.edu.co/unoticia/-audiencia-publica-vigencia2017-"
    },
    {
        "Fecha": "2020-01-01",
        "Suceso": "Registro Doctorado en Educacion",
        "Personas_Clave": "Jesus Ernesto Urbina Cardenas",
        "Descripcion": "Obtencion de registro calificado para el primer doctorado propio.",
        "Sede": "Cucuta",
        "Importancia": "Alta",
        "Link_Fuente": "https://ww2.ufps.edu.co/unoticia/2020_retos_logros_ufps"
    },
    {
        "Fecha": "2022-08-02",
        "Suceso": "Acreditacion Institucional Alta Calidad",
        "Personas_Clave": "Sandra Ortega Sierra",
        "Descripcion": "Obtencion del sello de excelencia por 6 años mediante Resolucion 015176.",
        "Sede": "General",
        "Importancia": "Alta",
        "Link_Fuente": "https://ww2.ufps.edu.co/unoticia/audiencia-publica-gestion-2022"
    },
    {
        "Fecha": "2026-04-07",
        "Suceso": "Inicio Doctorado en Educacion",
        "Personas_Clave": "Comunidad Investigadora",
        "Descripcion": "Apertura de la 1ra cohorte de Doctorado en Educacion Matemática.",
        "Sede": "Cucuta",
        "Importancia": "Alta",
        "Link_Fuente": "https://ww2.ufps.edu.co/unoticia/listado_noticias"
    },
    {
        "Fecha": "2026-05-06",
        "Suceso": "Patente de Invencion",
        "Personas_Clave": "Docentes Ingenieria Ambiental",
        "Descripcion": "Herramienta innovadora para reducir lesiones en el sector floricultor.",
        "Sede": "Cucuta",
        "Importancia": "Alta",
        "Link_Fuente": "https://ww2.ufps.edu.co/unoticia/listado_noticias"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const timelineContainer = document.getElementById('timelineContainer');
    const wrapper = document.getElementById('timelineWrapper');
    let isDown = false;
    let startX;
    let scrollLeft;

    const header = document.getElementById('mainHeader');
    const toggleHeaderBtn = document.getElementById('toggleHeaderBtn');
    const showHeaderBtn = document.getElementById('showHeaderBtn');
    
    // Toggle header logic
    toggleHeaderBtn.addEventListener('click', () => {
        header.classList.add('hidden');
        showHeaderBtn.classList.remove('hidden');
    });
    
    showHeaderBtn.addEventListener('click', () => {
        header.classList.remove('hidden');
        showHeaderBtn.classList.add('hidden');
    });

    // Asegurar que estén ordenados por fecha
    timelineData.sort((a, b) => new Date(a.Fecha) - new Date(b.Fecha));

    // Renderizar la línea de tiempo
    renderTimeline(timelineData, timelineContainer);

    // Lógica para arrastrar y hacer scroll (Escritorio)
    wrapper.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - wrapper.offsetLeft;
        scrollLeft = wrapper.scrollLeft;
        wrapper.style.cursor = 'grabbing';
    });
    
    wrapper.addEventListener('mouseleave', () => {
        isDown = false;
        wrapper.style.cursor = 'grab';
    });
    
    wrapper.addEventListener('mouseup', () => {
        isDown = false;
        wrapper.style.cursor = 'grab';
    });
    
    wrapper.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault(); // Evita selección de texto adicional y comportamiento por defecto
        const x = e.pageX - wrapper.offsetLeft;
        const walk = (x - startX) * 2;
        wrapper.scrollLeft = scrollLeft - walk;
    });

    // Eliminados los eventos touch (touchstart, touchmove, touchend) 
    // para permitir que los dispositivos móviles usen el scroll nativo con inercia.

    // Lógica para cambiar fondos dinámicamente según el scroll
    const bgImages = document.querySelectorAll('.bg-image');
    
    function updateBackground() {
        const maxScroll = wrapper.scrollWidth - wrapper.clientWidth;
        if (maxScroll <= 0) return;
        
        let scrollPct = wrapper.scrollLeft / maxScroll;
        if (scrollPct < 0) scrollPct = 0;
        if (scrollPct > 1) scrollPct = 1;
        
        // Determina el índice de imagen según el progreso (4 imágenes = 4 cuartiles)
        let imgIndex = Math.floor(scrollPct * bgImages.length);
        if (imgIndex >= bgImages.length) imgIndex = bgImages.length - 1;
        
        bgImages.forEach((img, idx) => {
            if (idx === imgIndex) {
                img.classList.add('active');
            } else {
                img.classList.remove('active');
            }
        });
    }

    wrapper.addEventListener('scroll', updateBackground);
    
    // Llamada inicial para establecer la primera imagen pero necesitamos esperar a que renderTimeline acabe
    setTimeout(updateBackground, 100);
});

function renderTimeline(data, container) {
    data.forEach((item) => {
        const node = document.createElement('div');
        node.className = 'timeline-node';
        
        // Importancia: Alta, Media, Baja
        const imp = item.Importancia ? item.Importancia.toLowerCase() : 'media';
        
        let impBadge = '';
        if (imp === 'alta') {
            impBadge = `<span class="imp-badge alta">⭐ Hito Principal</span>`;
        } else if (imp === 'media') {
            impBadge = `<span class="imp-badge media">🔹 Suceso Importante</span>`;
        }
        
        // Formatear Fecha
        const [yearStr, monthStr, dayStr] = item.Fecha.split('-');
        const localDate = new Date(parseInt(yearStr), parseInt(monthStr) - 1, parseInt(dayStr));
        const options = { month: 'short', day: 'numeric' };
        let dateString = localDate.toLocaleDateString('es-ES', options);
        dateString = dateString.charAt(0).toUpperCase() + dateString.slice(1) + ', ' + yearStr;
        
        // Botón para acceder a la fuente de información
        let linkBtn = '';
        if (item.Link_Fuente && item.Link_Fuente.trim() !== '') {
            linkBtn = `<a href="${item.Link_Fuente}" target="_blank" class="card-btn">📄 Leer fuente oficial</a>`;
        }
        
        node.innerHTML = `
            <div class="node-date">${yearStr}</div>
            <div class="node-point ${imp}"></div>
            <div class="node-title">${item.Suceso}</div>
            
            <div class="node-card">
                <div class="card-content">
                    ${impBadge}
                    <div class="card-date-sede">
                        <span class="date-badge">🗓️ ${dateString}</span>
                        <span class="sede-badge">📍 ${item.Sede}</span>
                    </div>
                    <h3 class="card-title">${item.Suceso}</h3>
                    <p class="card-people"><strong>Personas clave:</strong> ${item.Personas_Clave}</p>
                    <p class="card-desc">${item.Descripcion}</p>
                    ${linkBtn}
                </div>
            </div>
        `;
        
        // Click en móviles / interacción persistente
        node.addEventListener('click', () => {
            document.querySelectorAll('.timeline-node').forEach(n => {
                if(n !== node) n.classList.remove('active');
            });
            node.classList.toggle('active');
        });

        container.appendChild(node);
    });
}
