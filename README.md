# ejemplo Text-to-Speech 

Proyecto de arte sonoro experimental inspirado en **Kurt Schwitters** y **Hugo Ball**. Permite construir poemas fonéticos y escucharlos con síntesis de voz en el navegador.

## 🎭 Concepto

GRRR OOOO BAHHH

## 🏗️ Arquitectura

### **100% Client-Side**
- No requiere servidor (solo HTTP estático)
- Text-to-Speech mediante **Transformers.js** (WebAssembly + Web Workers)
- Audio API del navegador para manipulación en tiempo real

### **Estética**
- Minimalista brutalista
- Solo blanco y negro
- Sin border-radius
- Tipografía monoespaciada
- Variantes tipográficas (tamaño, peso, estilo)

---


## 🔑 Funciones Principales

### `seleccionarSilabas()`
Elige aleatoriamente 40-50 sílabas (desktop) o 25-40 (mobile) del banco completo de 87 sílabas.

```javascript
// Se ejecuta al:
// - Cargar la página
// - Presionar "Borrar"
// - Presionar "Escuchar"
```

**Efecto dadaísta**: Nunca ves la misma combinación dos veces.

---

### `generarSilabas()`
Renderiza las sílabas seleccionadas en el HTML con sus variantes tipográficas.

```javascript
// Cada sílaba tiene:
{ 
  texto: "BOOM",
  clases: ["grande", "negrita", "mono"]
}
```

**Clases tipográficas**:
- Tamaño: `pequena`, `mediana`, `grande`
- Estilo: `negrita`, `italica`
- Fuente: `mono` (monoespaciada)

---

### `agregarSilaba(evento)`
Agrega una sílaba clickeada al poema, preservando su estilo visual.

```javascript
// Almacena:
poema.push({ 
  texto: "BOOM", 
  clases: ["grande", "negrita", "mono"] 
});
```

Si el audio está reproduciéndose, lo detiene.

---

### `renderizarPoema()`
Muestra el poema construido aplicando las variantes tipográficas heredadas (sin bordes).

```javascript
// El poema mantiene la tipografía visual
// pero se lee como texto plano para TTS
```

---

### `reproducirConReintentos(intento, maxIntentos)`
**Función central de síntesis de audio**. Implementa:

#### 1. **Carga de modelo con fallback**
```javascript
// Intenta primero modelo alemán nativo (Kurt Schwitters era alemán)
modelo = 'Xenova/mms-tts-deu'  // ← Público

// Si falla, usa fallback inglés
modelo = 'Xenova/speecht5_tts' // ← Público, sin restricciones
```

**Estados visuales**:
- `DE ✓` = Modelo alemán nativo funcionando
- `EN ~` = Modelo inglés con variaciones (fallback)

#### 2. **Síntesis de audio**
```javascript
textoPoema = poema.map(item => item.texto).join(' ')

// Alemán nativo
resultado = await sintetizador(textoPoema)

// Inglés con speaker embeddings
resultado = await sintetizador(textoPoema, {
    speaker_embeddings: vozAleatoria
})
```

#### 3. **Preparación para loop mutante**
```javascript
// Guarda el audio base SIN parámetros fijos
audioActual = {
    context: audioContext,
    audioData: audioData,      // ← Audio crudo
    baseRate: sampling_rate    // ← Sample rate original
}
// Los parámetros se generan EN CADA LOOP
```

#### 4. **Reintentos automáticos**
```javascript
// Si falla, reintenta hasta 3 veces
// Espera 1 segundo entre intentos
```

---

### `reproducirLoop()` ⭐ **FUNCIÓN CLAVE**
Reproduce el audio en **loop infinito con mutación constante**.

#### **Innovación: Parámetros aleatorios en cada iteración**

```javascript
function reproducirLoop() {
    // ¡NUEVOS parámetros en CADA vuelta!
    velocidad = random(0.8, 1.5)  // lento ↔ rápido
    tono = random(0.8, 1.4)       // grave ↔ agudo
    
    // Crea buffer con nuevo tono
    tasaMuestreo = baseRate * tono
    buffer = createBuffer(audioData, tasaMuestreo)
    
    // Reproduce con nueva velocidad
    source.playbackRate = velocidad
    
    source.onended = () => {
        reproducirLoop()  // ← RECURSIÓN: nuevos parámetros
    }
}
```

**Resultado**: El mismo texto suena **diferente en cada repetición**.

#### **Detención del loop**
El loop continúa hasta que:
- Se presione "Detener"
- Se agregue una sílaba al poema
- Se borre el poema

### `regenerarSilabas()`
Selecciona nuevas sílabas aleatorias y las renderiza.

**Se ejecuta al**:
- Borrar el poema
- Presionar "Escuchar" (nueva composición visual mientras suena)
Limpia el estado de reproducción y libera recursos de audio.

```javascript
audioActual.source.stop()
reproduccionActiva = false
btnEscuchar.textContent = 'Escuchar'
```

---

### `borrarPoema()`
Limpia el poema, detiene audio y regenera banco de sílabas.

```javascript
poema = []
detenerReproduccion()
regenerarSilabas() // Nueva selección aleatoria
```

---

## 🧮 Algoritmo General

```
1. INICIO
   ├─ Seleccionar 40-50 sílabas aleatorias (de 87)
   ├─ Renderizarlas en el DOM
   └─ Cargar modelo TTS (alemán con fallback inglés)

2. INTERACCIÓN USUARIO
   ├─ Click en sílaba → Agregar al poema (detiene audio si activo)
   ├─ Click "Escuchar" → Sintetizar + Reproducir loop mutante
   └─ Click "Borrar" → Limpiar + Regenerar sílabas

3. SÍNTESIS (al presionar "Escuchar")
   ├─ Extraer texto del poema
   ├─ Sintetizar audio con modelo TTS
   ├─ Guardar audio base SIN parámetros fijos
   ├─ Regenerar banco de sílabas
   └─ Iniciar loop mutante

4. LOOP MUTANTE ⭐
   ├─ Generar parámetros aleatorios NUEVOS
   ├─ Aplicar tono (pitch shift via resampling)
   ├─ Aplicar velocidad (playbackRate)
   ├─ Reproducir audio modificado
   └─ Al terminar → VOLVER con NUEVOS parámetros

5. INTERRUPCIÓN
   ├─ Detener audio
   ├─ Regenerar banco de sílabas
   └─ Actualizar estado
```

---

## 🔊 Pipeline de Audio

```
Texto del poema
    ↓
[Modelo TTS] → Genera audio base
    ↓
[Guardar audio crudo + baseRate]
    ↓
┌─────────────── LOOP ────────────────┐
│                                      │
│ [Random params] velocidad(0.8-1.5)  │
│                 tono(0.8-1.4)        │
│         ↓                            │
│ [Pitch Shift] → sample rate * tono  │
│         ↓                            │
│ [Speed Change] → playbackRate       │
│         ↓                            │
│ [Reproducir] → Altavoces 🔊         │
│         ↓                            │
│ [onended] → VOLVER con nuevos params│
│                                      │
└──────────────────────────────────────┘
```

---

## 🎨 Variación Dadaísta

El proyecto incorpora aleatoriedad en **múltiples capas**:

### **Nivel 1: Visual (cada carga/borrado/escucha)**
1. **Sílabas visibles**: 40-50 aleatorias de 87
2. **Tipografía**: 3 tamaños × 2 estilos × 2 fuentes = 12 variantes

### **Nivel 2: Sonoro inicial**
3. **Speaker embedding**: Diferentes voces (si disponible)
4. **Primera reproducción**: Parámetros aleatorios iniciales

### **Nivel 3: Mutación continua** ⭐
5. **Cada iteración del loop**: 
   - Nueva velocidad (0.8x - 1.5x)
   - Nuevo tono (0.8 - 1.4)
   
**Resultado**: Cada reproducción es única y el loop **nunca suena igual**.

---

## 🚀 Cómo usar

1. Iniciar servidor HTTP:
```bash
python3 -m http.server 8000
```

2. Abrir en navegador:
```
http://localhost:8000
```

3. Esperar carga del modelo TTS:
   - Primera vez: ~50MB (se cachea en el navegador)
   - Siguientes veces: carga desde caché (rápido)

4. Construir poema clickeando sílabas

5. Presionar "Escuchar" para síntesis de audio con loop mutante

6. Presionar "Detener" para parar o "Borrar" para limpiar

---

## 🔧 Tecnologías

- **Transformers.js**: Modelos de ML en el navegador
- **Web Audio API**: Manipulación de audio en tiempo real
- **Vanilla JavaScript**: Sin frameworks
- **CSS Grid**: Layout responsive
- **ES6 Modules**: Importación de Transformers.js

---

## 🎓 Contexto pedagógico

Proyecto para estudiantes de arte que explora:
- Poesía sonora experimental
- Síntesis de voz como instrumento musical
- Aleatoriedad controlada y mutación
- Minimalismo digital
- Dadaísmo computacional
- Generatividad continua


## 📝 Notas técnicas

### Speaker Embeddings
Vectores que codifican características de una voz específica:
- **Timbre**: color/textura de la voz
- **Tono fundamental**: grave/agudo característico
- **Resonancia**: cómo vibran las cuerdas vocales
- **Prosodia**: patrones de entonación

El modelo `speecht5_tts` usa estos embeddings para cambiar el "hablante" base.

### Pitch Shifting
Se implementa modificando el `sample rate` del buffer de audio:
```javascript
tasaMuestreo = baseRate * factor
// factor > 1 = más agudo (chipmunk)
// factor < 1 = más grave (monstruo)
```

### Speed Change
Se implementa modificando el `playbackRate` del AudioBufferSourceNode:
```javascript
source.playbackRate.value = factor
// factor > 1 = más rápido
// factor < 1 = más lento
```

### Loop Mutante
**Innovación clave**: En lugar de reproducir el mismo audio, cada iteración regenera los parámetros:
```javascript
// ❌ Tradicional (loop estático)
while(true) { play(audio_fijo) }

// ✅ Dadaísta (loop mutante)
while(true) { 
    params = random()
    play(apply(audio, params)) 
}
```

### Limitaciones de algunos modelos MMS-TTS

Algunos modelos de la familia `mms-tts` tienen restricciones de acceso:
- ✅ **Alemán** (`mms-tts-deu`): Público y funcional
- ✅ **Español** (`mms-tts-spa`): Público y funcional  
- ❌ **Italiano** (`mms-tts-ita`): Requiere autenticación
- **Error típico**: `401 Unauthorized access to file`

**Solución actual**: Usamos `mms-tts-deu` (alemán) que es público y encaja perfectamente con Kurt Schwitters. Si falla, fallback a `speecht5_tts` (inglés) con manipulación de parámetros.

### Responsive Design
- **Desktop**: 3 columnas, 40-50 sílabas, grupos de 6
- **Mobile**: 1 columna, 20-35 sílabas, grupos de 4

---

## 🎭 Inspiración

> "gadji beri bimba glandridi laula lonni cadori..."
> — Hugo Ball, *Karawane* (1916)

> "fümms bö wö tää zää Uu..."
> — Kurt Schwitters, *Ursonate* (1922-1932)

La mutación constante del loop hace honor al espíritu dadaísta: **repetición sin repetición, estructura sin rigidez, sonido en constante transformación**. 🔄🎵

---

## 🤖 Prompt para recrear este proyecto

Si quieres que un asistente de IA (como GitHub Copilot, Claude, ChatGPT, etc.) te ayude a crear algo similar, usa este prompt:

```
Quiero crear una aplicación web de poesía sonora dadaísta que funcione 100% en el navegador.

INSPIRACIÓN:
- Kurt Schwitters (Ursonate)
- Hugo Ball (Karawane)
- Poesía fonética y sonora experimental

FUNCIONALIDAD PRINCIPAL:
1. Text-to-Speech usando Transformers.js (completamente client-side, sin servidor)
2. Banco de sílabas/onomatopeyas dadaístas (87 en total: BOOM, CRACK, ZZZZ, GRRR, etc.)
3. Selección aleatoria de 40-50 sílabas visibles en cada carga
4. Usuario clickea sílabas para construir un poema
5. Botón "Escuchar" que sintetiza el poema con TTS
6. Reproducción en loop infinito con MUTACIÓN de parámetros en cada iteración

CARACTERÍSTICA CLAVE - LOOP MUTANTE:
- NO simplemente repetir el mismo audio
- En CADA vuelta del loop, regenerar aleatoriamente:
  * Velocidad: 0.8x - 1.5x (lento a rápido)
  * Tono: 0.8 - 1.4 (grave a agudo)
- Implementación: guardar audio base crudo, aplicar parámetros aleatorios en cada reproducción
- Resultado: el mismo texto nunca suena igual dos veces

INTERFAZ (3 SECCIONES):
1. BANCO DE SÍLABAS (izquierda)
   - Sílabas clickeables con variantes tipográficas
   - 3 tamaños (14px, 18px, 28px)
   - 2 estilos (negrita, itálica)
   - 2 fuentes (sans-serif, monoespaciada)

2. POEMA (centro)
   - Texto construido por el usuario
   - Mantiene las variantes tipográficas de las sílabas elegidas

3. CONTROLES (derecha)
   - Botón "Escuchar" (inicia síntesis + loop mutante)
   - Botón "Detener" (para reproducción)
   - Botón "Borrar" (limpia poema, regenera sílabas)
   - Indicador de estado (modelo cargado, reproduciendo, etc.)

ESTÉTICA BRUTALISTA:
- Solo blanco y negro
- Sin border-radius (todo rectangular)
- Tipografía monoespaciada
- Grid CSS (3 columnas en desktop, 1 en mobile)
- Mensajes dadaístas: "///" "∞∞∞" "XXX" "∅"

TECNOLOGÍAS ESPECÍFICAS:
- Transformers.js v2.17.2 (importar desde CDN)
- Modelo TTS: 'Xenova/mms-tts-deu' (alemán) con fallback a 'Xenova/speecht5_tts' (inglés)
- Web Audio API (AudioContext, AudioBufferSourceNode)
- Pitch shift via modificación de sample rate
- Speed change via playbackRate
- Vanilla JavaScript (sin frameworks)

COMPORTAMIENTOS IMPORTANTES:
- Cargar modelo TTS al arrancar la página (no esperar a click)
- Reintentar automáticamente si falla síntesis (3 intentos)
- Al agregar sílaba al poema, detener audio si está sonando
- Al presionar "Escuchar", regenerar banco de sílabas (nueva composición visual)
- Loop debe continuar hasta: detener manual, agregar sílaba, o borrar poema

ESTRUCTURA DE ARCHIVOS:
- index.html (estructura de 3 secciones)
- estilos.css (minimalista brutalista)
- funciones.js (lógica principal con loop mutante)

FUNCIÓN CRÍTICA - reproducirLoop():
```javascript
function reproducirLoop() {
    // Generar NUEVOS parámetros aleatorios
    const velocidad = 0.8 + Math.random() * 0.7; // 0.8-1.5
    const tono = 0.8 + Math.random() * 0.6;      // 0.8-1.4
    
    // Crear buffer con nuevo tono (pitch shift)
    const tasaMuestreo = audioActual.baseRate * tono;
    const buffer = audioActual.context.createBuffer(1, audioActual.audioData.length, tasaMuestreo);
    buffer.copyToChannel(audioActual.audioData, 0);
    
    // Crear source con nueva velocidad
    const source = audioActual.context.createBufferSource();
    source.buffer = buffer;
    source.playbackRate.value = velocidad;
    source.connect(audioActual.context.destination);
    
    // Al terminar, volver con NUEVOS parámetros
    source.onended = () => {
        if (reproduccionActiva) {
            reproducirLoop(); // Recursión mutante
        }
    };
    
    source.start();
    audioActual.source = source;
}
```

OBJETIVO ARTÍSTICO:
Crear una experiencia generativa donde la repetición nunca es idéntica, honrando el espíritu dadaísta de caos controlado y experimentación sonora.
```

**Notas al usar este prompt:**
- Puedes copiar y pegar este texto completo a cualquier asistente de IA
- Si el asistente pregunta por detalles específicos, remite a las secciones técnicas de este README
- La función `reproducirLoop()` es el corazón del proyecto - asegúrate de que se implemente correctamente
- El banco de 87 sílabas está en `funciones.js` - puedes expandirlo o modificarlo según tu gusto
