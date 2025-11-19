// Importar Transformers.js desde CDN
import { pipeline } from 'https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2';

// Banco de sílabas con variantes tipográficas (más amplio)
const bancoSilabasCompleto = [
    { texto: "DA", clases: ["grande", "negrita"] },
    { texto: "da", clases: ["pequena", "italica"] },
    { texto: "BA", clases: ["mediana", "negrita"] },
    { texto: "la", clases: ["pequena", "mono"] },
    { texto: "KA", clases: ["grande", "negrita"] },
    { texto: "ta", clases: ["mediana", "italica"] },
    { texto: "MA", clases: ["grande", "mono"] },
    { texto: "FUM", clases: ["grande", "negrita", "mono"] },
    { texto: "bum", clases: ["pequena", "italica"] },
    { texto: "TUM", clases: ["mediana", "negrita"] },
    { texto: "zum", clases: ["pequena", "mono"] },
    { texto: "RUM", clases: ["grande", "negrita"] },
    { texto: "BIII", clases: ["grande", "italica"] },
    { texto: "ooooo", clases: ["mediana", "mono"] },
    { texto: "AAAAA", clases: ["grande", "negrita"] },
    { texto: "eeeee", clases: ["pequena", "italica"] },
    { texto: "UUUUU", clases: ["grande", "mono"] },
    { texto: "SCH", clases: ["mediana", "negrita", "mono"] },
    { texto: "tsk", clases: ["pequena", "italica"] },
    { texto: "PST", clases: ["mediana", "negrita"] },
    { texto: "krr", clases: ["pequena", "mono"] },
    { texto: "GRR", clases: ["grande", "negrita"] },
    { texto: "JOLIFANTO", clases: ["grande", "negrita", "italica"] },
    { texto: "bambla", clases: ["mediana", "mono"] },
    { texto: "FALLI", clases: ["grande", "negrita"] },
    { texto: "galli", clases: ["pequena", "italica"] },
    { texto: "ZI", clases: ["mediana", "negrita"] },
    { texto: "ka", clases: ["pequena", "mono"] },
    { texto: "MU", clases: ["mediana", "italica"] },
    { texto: "ri", clases: ["pequena", "negrita"] },
    { texto: "PI", clases: ["grande", "mono"] },
    { texto: "fi", clases: ["pequena", "italica"] },
    { texto: "TATA", clases: ["grande", "negrita"] },
    { texto: "dada", clases: ["mediana", "italica"] },
    { texto: "BLABLABLA", clases: ["grande", "mono", "negrita"] },
    { texto: "uff", clases: ["pequena", "italica"] },
    { texto: "PFFF", clases: ["mediana", "negrita"] },
    { texto: "shhh", clases: ["pequena", "mono"] },
    { texto: "RATAPLAN", clases: ["grande", "negrita", "italica"] },
    { texto: "pum", clases: ["mediana", "mono"] },
    { texto: "KLANG", clases: ["grande", "negrita"] },
    { texto: "tic", clases: ["pequena", "italica"] },
    { texto: "TAC", clases: ["mediana", "negrita"] },
    { texto: "brrr", clases: ["pequena", "mono"] },
    { texto: "ZZZZZ", clases: ["grande", "italica"] },
    { texto: "hmm", clases: ["pequena", "mono"] },
    { texto: "AH", clases: ["grande", "negrita"] },
    { texto: "oh", clases: ["mediana", "italica"] },
    { texto: "UF", clases: ["mediana", "negrita"] },
    { texto: "CRAC", clases: ["grande", "negrita"] },
    { texto: "paf", clases: ["pequena", "italica"] },
    { texto: "BOOM", clases: ["grande", "mono"] },
    { texto: "pling", clases: ["pequena", "italica"] },
    { texto: "CLONC", clases: ["mediana", "negrita"] },
    { texto: "flip", clases: ["pequena", "mono"] },
    { texto: "FLOP", clases: ["grande", "negrita"] },
    { texto: "zip", clases: ["pequena", "italica"] },
    { texto: "ZAP", clases: ["mediana", "negrita"] },
    { texto: "glub", clases: ["pequena", "mono"] },
    { texto: "SPLASH", clases: ["grande", "negrita", "italica"] },
    { texto: "nin", clases: ["pequena", "italica"] },
    { texto: "NON", clases: ["mediana", "negrita"] },
    { texto: "NAN", clases: ["grande", "mono"] },
    { texto: "bla", clases: ["pequena", "italica"] },
    { texto: "BLA", clases: ["mediana", "negrita"] },
    { texto: "BLEH", clases: ["grande", "mono"] },
    { texto: "tsss", clases: ["pequena", "italica"] },
    { texto: "CRASH", clases: ["grande", "negrita"] },
    { texto: "plof", clases: ["mediana", "mono"] },
    { texto: "BANG", clases: ["grande", "negrita", "italica"] },
    { texto: "din", clases: ["pequena", "italica"] },
    { texto: "DON", clases: ["mediana", "negrita"] },
    { texto: "DAN", clases: ["grande", "mono"] },
    { texto: "plin", clases: ["pequena", "italica"] },
    { texto: "PLON", clases: ["mediana", "negrita"] },
    { texto: "PLUN", clases: ["grande", "mono"] },
    { texto: "cric", clases: ["pequena", "italica"] },
    { texto: "CROC", clases: ["mediana", "negrita"] },
    { texto: "CRUC", clases: ["grande", "mono"] },
    { texto: "ssss", clases: ["pequena", "italica"] },
    { texto: "FFFF", clases: ["mediana", "negrita"] },
    { texto: "VVVV", clases: ["grande", "mono"] },
    { texto: "glu", clases: ["pequena", "italica"] },
    { texto: "GLU", clases: ["mediana", "negrita"] },
    { texto: "GLOOP", clases: ["grande", "mono"] },
    { texto: "rip", clases: ["pequena", "italica"] },
    { texto: "RAP", clases: ["mediana", "negrita"] },
    { texto: "ROP", clases: ["grande", "mono"] }
];

// Array que contendrá la selección actual
let bancoSilabas = [];

// Función para seleccionar sílabas aleatorias
function seleccionarSilabas() {
    const isMobile = window.innerWidth < 768;
    const cantidad = isMobile ? 
        Math.floor(20 + Math.random() * 15) : // Mobile: 20-35
        Math.floor(40 + Math.random() * 10);  // Desktop: 40-50
    
    // Mezclar y tomar las primeras N
    const mezclado = [...bancoSilabasCompleto].sort(() => Math.random() - 0.5);
    bancoSilabas = mezclado.slice(0, cantidad);
}

// Estado de la aplicación
let poema = [];
let sintetizador = null;
let cargando = false;
let audioActual = null; // Referencia al audio en reproducción
let reproduccionActiva = false;

// Intentaremos usar un modelo alemán multilingüe (Kurt Schwitters era alemán)
// Si falla, usaremos speecht5 con parámetros aleatorios
// https://huggingface.co/facebook/mms-tts#supported-languages
const modeloPrincipal = 'Xenova/mms-tts-deu';
// 
const modeloFallback = 'Xenova/speecht5_tts';
const usandoNativo = { valor: false };

// Speaker embeddings para el modelo fallback
const voces = [
    'https://huggingface.co/datasets/Xenova/transformers.js-docs/resolve/main/speaker_embeddings.bin'
];

// Referencias DOM
const contenidoPoema = document.getElementById('contenido-poema');
const btnEscuchar = document.getElementById('btn-escuchar');
const btnBorrar = document.getElementById('btn-borrar');
const estado = document.getElementById('estado');

// Inicializar
document.addEventListener('DOMContentLoaded', inicializar);

async function inicializar() {
    // Seleccionar y generar sílabas dinámicamente
    seleccionarSilabas();
    generarSilabas();
    
    // Agregar event listeners a los botones
    btnEscuchar.addEventListener('click', escucharPoema);
    btnBorrar.addEventListener('click', borrarPoema);

    // Intentar cargar modelo italiano, si falla usar fallback
    actualizarEstado('...');
    btnEscuchar.disabled = true;
    
    try {
        // Primero intentar con el modelo alemán
        sintetizador = await pipeline(
            'text-to-speech',
            modeloPrincipal,
            { quantized: false }
        );
        usandoNativo.valor = true;
        actualizarEstado('DE ✓');
        btnEscuchar.disabled = false;
    } catch (error) {
        console.log('Modelo alemán no disponible, usando fallback inglés con variaciones');
        try {
            // Fallback con modelo inglés
            sintetizador = await pipeline(
                'text-to-speech',
                modeloFallback,
                { quantized: false }
            );
            usandoNativo.valor = false;
            actualizarEstado('EN ~');
            btnEscuchar.disabled = false;
        } catch (error2) {
            actualizarEstado('XXX');
            console.error('Error:', error2);
        }
    }
}

// Generar sílabas en el HTML
function generarSilabas() {
    const contenedor = document.querySelector('.banco-silabas');
    const isMobile = window.innerWidth < 768;
    
    // Limpiar h2 existente y contenido
    contenedor.innerHTML = '<h2>///</h2>';
    
    // Agrupar sílabas en párrafos de 5-7 elementos
    let html = '';
    let contador = 0;
    const tamañoGrupo = isMobile ? 4 : 6;
    
    bancoSilabas.forEach((silaba, index) => {
        if (contador === 0) {
            html += '<div class="parrafo">';
        }
        
        const clases = silaba.clases.join(' ');
        html += `<span class="silaba ${clases}" data-texto="${silaba.texto}">${silaba.texto}</span>`;
        
        contador++;
        if (contador >= tamañoGrupo || index === bancoSilabas.length - 1) {
            html += '</div>';
            contador = 0;
        }
    });
    
    contenedor.innerHTML += html;
    
    // Agregar event listeners
    document.querySelectorAll('.silaba').forEach(elemento => {
        elemento.addEventListener('click', agregarSilaba);
    });
}

// Regenerar sílabas
function regenerarSilabas() {
    seleccionarSilabas();
    generarSilabas();
}

// Agregar sílaba al poema
function agregarSilaba(evento) {
    const elemento = evento.target;
    const texto = elemento.dataset.texto;
    const clases = Array.from(elemento.classList).filter(c => c !== 'silaba');
    
    poema.push({ texto, clases });
    renderizarPoema();
    actualizarEstado(`+ ${texto}`);
    
    // Detener reproducción si está activa
    if (reproduccionActiva) {
        detenerReproduccion();
        actualizarEstado('X');
    }
}

// Renderizar el poema
function renderizarPoema() {
    if (poema.length === 0) {
        contenidoPoema.innerHTML = '<p class="instruccion">///</p>';
        contenidoPoema.classList.remove('tiene-texto');
    } else {
        contenidoPoema.innerHTML = poema.map(item => {
            const clases = item.clases.join(' ');
            return `<span class="silaba-poema ${clases}">${item.texto}</span>`;
        }).join(' ');
        contenidoPoema.classList.add('tiene-texto');
    }
}

// Escuchar el poema
async function escucharPoema() {
    if (poema.length === 0) {
        actualizarEstado('???');
        return;
    }

    if (cargando) {
        actualizarEstado('...');
        return;
    }

    // Si ya está reproduciendo, detener
    if (reproduccionActiva) {
        detenerReproduccion();
        actualizarEstado('X');
        return;
    }

    // Intentar reproducir con reintentos
    await reproducirConReintentos();
}

// Reproducir con reintentos automáticos
async function reproducirConReintentos(intento = 1, maxIntentos = 3) {
    try {
        btnEscuchar.disabled = true;
        cargando = true;

        if (!sintetizador) {
            actualizarEstado('XXX');
            return;
        }

        // Preparar texto (solo el texto, sin las clases)
        const textoPoema = poema.map(item => item.texto).join(' ');
        
        const idioma = usandoNativo.valor ? 'DE' : 'EN';
        actualizarEstado(`${idioma} >>>`);

        // Generar audio según el modelo
        let resultado;
        if (usandoNativo.valor) {
            // Modelo alemán nativo
            resultado = await sintetizador(textoPoema);
        } else {
            // Modelo fallback con speaker embeddings y parámetros aleatorios
            const vozAleatoria = voces[Math.floor(Math.random() * voces.length)];
            resultado = await sintetizador(textoPoema, {
                speaker_embeddings: vozAleatoria
            });
        }

        // Parámetros aleatorios: más variación entre reproducciones
        const velocidadAleatoria = 0.8 + Math.random() * 0.7; // 0.8 - 1.5 (más rango)
        const tonoAleatorio = 0.8 + Math.random() * 0.6; // 0.8 - 1.4 (más rango)

        // Reproducir audio con modificaciones
        const audioContext = new AudioContext({ sampleRate: resultado.sampling_rate });
        
        // Asegurar que el audio sea un Float32Array válido
        const audioData = resultado.audio instanceof Float32Array 
            ? resultado.audio 
            : new Float32Array(resultado.audio);
        
        // Aplicar cambio de tono mediante resampling
        const tasaMuestreo = resultado.sampling_rate * tonoAleatorio;
        const buffer = audioContext.createBuffer(1, audioData.length, tasaMuestreo);
        buffer.copyToChannel(audioData, 0);
        
        // Guardar referencia al audio (sin parámetros fijos)
        audioActual = {
            context: audioContext,
            audioData: audioData,
            baseRate: resultado.sampling_rate
        };
        
        reproduccionActiva = true;
        btnEscuchar.textContent = 'Detener';
        btnEscuchar.disabled = false;
        cargando = false;
        
        // Regenerar sílabas al reproducir
        regenerarSilabas();
        
        // Iniciar reproducción en loop
        reproducirLoop();
        actualizarEstado(`${idioma} ∞∞∞`);

    } catch (error) {
        console.error('Error:', error);
        
        // Reintentar si no hemos alcanzado el máximo de intentos
        if (intento < maxIntentos) {
            actualizarEstado(`XXX (${intento})`);
            await new Promise(resolve => setTimeout(resolve, 1000));
            await reproducirConReintentos(intento + 1, maxIntentos);
        } else {
            actualizarEstado(`XXX XXX XXX`);
            btnEscuchar.disabled = false;
            cargando = false;
        }
    }
}

// Reproducir en loop con parámetros aleatorios en cada vuelta
function reproducirLoop() {
    if (!reproduccionActiva || !audioActual) return;
    
    // Generar parámetros NUEVOS en cada loop
    const velocidadAleatoria = 0.8 + Math.random() * 0.7; // 0.8 - 1.5
    const tonoAleatorio = 0.8 + Math.random() * 0.6; // 0.8 - 1.4
    
    // Crear nuevo buffer con tono aleatorio
    const tasaMuestreo = audioActual.baseRate * tonoAleatorio;
    const buffer = audioActual.context.createBuffer(1, audioActual.audioData.length, tasaMuestreo);
    buffer.copyToChannel(audioActual.audioData, 0);
    
    const source = audioActual.context.createBufferSource();
    source.buffer = buffer;
    source.playbackRate.value = velocidadAleatoria; // Velocidad aleatoria
    source.connect(audioActual.context.destination);
    
    // Cuando termine, volver a reproducir con NUEVOS parámetros
    source.onended = () => {
        if (reproduccionActiva) {
            reproducirLoop(); // Nueva iteración = nuevos parámetros
        }
    };
    
    source.start(0);
    audioActual.source = source;
}

// Detener reproducción
function detenerReproduccion() {
    reproduccionActiva = false;
    
    if (audioActual && audioActual.source) {
        try {
            audioActual.source.stop();
        } catch (e) {
            // Ignorar errores si ya está detenido
        }
        audioActual.source = null;
    }
    
    btnEscuchar.textContent = 'Escuchar';
    btnEscuchar.disabled = false;
}

// Borrar el poema
function borrarPoema() {
    if (poema.length === 0) {
        actualizarEstado('∅');
        return;
    }
    
    // Detener reproducción si está activa
    if (reproduccionActiva) {
        detenerReproduccion();
    }
    
    poema = [];
    renderizarPoema();
    
    // Regenerar sílabas al borrar
    regenerarSilabas();
    
    actualizarEstado('∅∅∅');
}

// Actualizar estado
function actualizarEstado(mensaje) {
    estado.textContent = mensaje;
    console.log(mensaje);
}

///-----------
function generarPoema() {
  // TODO 

}