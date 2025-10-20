# Examen MOB - Método de la Ovulación Billings®

Aplicación web interactiva para realizar exámenes sobre el Método de la Ovulación Billings (MOB) con características avanzadas de seguimiento y análisis.

## 🎯 Características

- ✅ **Selección flexible**: Elige entre 20, 40 o 60 preguntas aleatorias
- ✅ **Preguntas de opción múltiple**: Soporte para múltiples respuestas correctas
- ✅ **Sistema de puntuación**: Aprobación con mínimo 70% de respuestas correctas
- ✅ **Seguimiento de progreso**: Barra de progreso visual y contador de preguntas respondidas
- ✅ **Timer integrado**: Cronómetro para registrar el tiempo de examen
- ✅ **Navegación avanzada**: Navega entre preguntas, marca preguntas para revisar
- ✅ **Vista general**: Panel con todas las preguntas para saltar rápidamente
- ✅ **Guardado automático**: Tu progreso se guarda automáticamente en localStorage
- ✅ **Resultados detallados**: Visualización completa con explicaciones
- ✅ **Historial**: Guarda y visualiza tus exámenes anteriores con estadísticas
- ✅ **Diseño responsive**: Funciona perfectamente en móviles, tablets y escritorio
- ✅ **Interfaz moderna**: Animaciones sutiles y feedback visual inmediato

## 🚀 Tecnologías

- **React 18** - Framework de UI
- **React Router v6** - Navegación
- **Context API** - Gestión de estado global
- **Vite** - Build tool y desarrollo rápido
- **CSS3** - Estilos modernos y responsive con modo oscuro
- **Google Fonts (Inter)** - Tipografía premium
- **LocalStorage** - Persistencia de datos

## 🌐 Demo en Vivo

Visita la aplicación desplegada en: [https://mob-exam.netlify.app](https://mob-exam.netlify.app)

## 📦 Instalación

1. Clona o descarga el repositorio

2. Instala las dependencias:
```bash
npm install
```

3. Inicia el servidor de desarrollo:
```bash
npm run dev
```

4. Abre tu navegador en `http://localhost:5173`

## 🏗️ Estructura del Proyecto

```
src/
├── components/
│   ├── ExamConfig/      # Configuración inicial del examen
│   ├── ExamView/        # Vista principal del examen
│   ├── Results/         # Pantalla de resultados
│   ├── History/         # Historial de exámenes
│   ├── QuestionCard/    # Tarjeta de pregunta individual
│   └── common/          # Componentes reutilizables (ProgressBar, Timer)
├── context/
│   └── ExamContext.jsx  # Estado global del examen
├── hooks/
│   └── useLocalStorage.js  # Hook personalizado para persistencia
├── utils/
│   ├── examHelpers.js   # Funciones auxiliares del examen
│   └── scoring.js       # Sistema de puntuación
├── data/
│   └── preguntas-respuestas.json  # Banco de 200 preguntas
└── styles/              # Estilos CSS
```

## 📖 Uso

### Iniciar un Examen

1. En la pantalla principal, selecciona el número de preguntas (20, 40 o 60)
2. Lee las instrucciones
3. Haz clic en "Iniciar Examen"

### Durante el Examen

- **Responder**: Selecciona una o más opciones (pueden haber múltiples respuestas correctas)
- **Navegar**: Usa los botones "Anterior" y "Siguiente"
- **Marcar**: Marca preguntas para revisarlas después
- **Vista General**: Haz clic en "Vista general" para ver todas las preguntas
- **Progreso**: El sistema guarda automáticamente tu progreso

### Finalizar el Examen

- Al llegar a la última pregunta, haz clic en "Finalizar Examen"
- Si tienes preguntas sin responder, recibirás una advertencia
- Los resultados se mostrarán inmediatamente

### Ver Resultados

- **Puntaje**: Porcentaje de respuestas correctas
- **Estado**: Aprobado (≥70%) o Reprobado (<70%)
- **Revisión**: Revisa cada pregunta con su explicación detallada
- **Historial**: Accede al historial de todos tus exámenes

## 📊 Historial de Exámenes

El historial guarda:
- Fecha y hora del examen
- Número de preguntas
- Respuestas correctas/incorrectas
- Porcentaje obtenido
- Tiempo transcurrido
- Estado (Aprobado/Reprobado)

Estadísticas generales:
- Total de exámenes realizados
- Exámenes aprobados/reprobados
- Promedio general
- Mejor puntaje

## 🎨 Características de Diseño

- **Colores**: Esquema de colores profesional con feedback visual
- **Tipografía**: Fuentes legibles y jerarquía clara
- **Animaciones**: Transiciones suaves y efectos hover
- **Responsive**: Adaptación automática a todos los tamaños de pantalla
- **Accesibilidad**: Contraste adecuado y navegación por teclado

## 🛠️ Scripts Disponibles

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Vista previa del build
npm run preview
```

## 📱 Compatibilidad

- Chrome (recomendado)
- Firefox
- Safari
- Edge
- Navegadores móviles modernos

## 💾 Almacenamiento de Datos

La aplicación utiliza localStorage del navegador para:
- Guardar el progreso del examen actual
- Almacenar el historial de exámenes
- Persistir configuraciones

**Nota**: Los datos permanecen en tu navegador y no se envían a ningún servidor.

## 🔐 Privacidad

- Todos los datos se almacenan localmente en tu dispositivo
- No se recopila ni se envía información a servidores externos
- Puedes eliminar tus datos en cualquier momento desde el historial

## 📝 Banco de Preguntas

El archivo `preguntas-respuestas.json` contiene:
- **200 preguntas** sobre el Método de la Ovulación Billings
- Preguntas de opción múltiple con 5 opciones (A-E)
- Soporte para múltiples respuestas correctas por pregunta
- Explicaciones detalladas para cada pregunta

## 🤝 Contribuir

Si deseas agregar más preguntas o mejorar la aplicación:
1. Edita el archivo `src/data/preguntas-respuestas.json`
2. Sigue el formato existente
3. Asegúrate de incluir explicaciones claras

## 📄 Licencia

Este proyecto es de uso educativo para el aprendizaje del Método de la Ovulación Billings®.

## 🆘 Soporte

Si encuentras algún problema o tienes sugerencias, por favor reporta los issues en el repositorio.

---

**Desarrollado con ❤️ para la educación del Método de la Ovulación Billings®**
