// ========== CTO/NAP/FAT Database ==========
const CTO_DATABASE = {
  'red-neutra': {
    name: 'Red Neutra',
    types: {
      'bayoneta': {
        name: 'CTO Bayoneta (Horizontal)',
        vendors: {
          'huawei-v1': {
            vendor: 'HUAWEI',
            model: 'Versión 1 (IP-65)',
            ports: 8,
            connector: 'Bayoneta FastConnect',
            location: 'Aérea/Subterránea',
            portOrder: 'Izquierda a derecha, posterior a frontal',
            diagram: { layout: 'horizontal', ports: [1, 2, 3, 4, 5, 6, 7, 8] },
            image: 'images/10.png',
            notes: ['Identificación: posterior hacia frontal', 'Usar Power Meter para verificar señal']
          },
          'huawei-v2': {
            vendor: 'HUAWEI',
            model: 'Versión 2 (IP-68)',
            ports: 8,
            connector: 'Bayoneta FastConnect',
            location: 'Aérea/Subterránea',
            portOrder: '1-4: posterior→frontal (izq), 5-8: frontal→posterior (der)',
            diagram: { layout: 'split', left: [1, 2, 3, 4], right: [8, 7, 6, 5] },
            image: 'images/11.png',
            notes: ['Puertos 1-4 lado izquierdo', 'Puertos 5-8 lado derecho']
          },
          'huawei-fat2810': {
            vendor: 'HUAWEI',
            model: 'FAT2810-SS-8-A',
            ports: 8,
            connector: 'SC APC (Negro)',
            location: 'Horizontal',
            portOrder: 'Frontal, izquierda a derecha',
            diagram: { layout: 'horizontal', ports: [1, 2, 3, 4, 5, 6, 7, 8] },
            image: 'images/image15.png',
            notes: ['Puerto Entrada: Rojo', 'Puerto Extensión: Azul', 'Puertos Drop: Negro']
          },
          'huawei-ssc2818': {
            vendor: 'HUAWEI',
            model: 'SSC2818-SS-8-A',
            ports: 8,
            connector: 'SC APC',
            location: 'Horizontal',
            portOrder: 'Frontal, izquierda a derecha',
            diagram: { layout: 'horizontal', ports: [1, 2, 3, 4, 5, 6, 7, 8] },
            image: 'images/image16.png',
            notes: ['8 adaptadores para cables drop', 'Entrada para cable distribución']
          },
          'electroson': {
            vendor: 'ELECTROSON',
            model: 'CTO Bayoneta',
            ports: 8,
            connector: 'Bayoneta FastConnect',
            location: 'Aérea/Subterránea',
            portOrder: 'Izquierda a derecha',
            diagram: { layout: 'horizontal', ports: [1, 2, 3, 4, 5, 6, 7, 8] },
            image: 'images/12.png',
            notes: ['Verificar estado antes de intervenir']
          },
          'corning': {
            vendor: 'CORNING (UCAO)',
            model: 'CTO Bayoneta',
            ports: 8,
            connector: 'Bayoneta OptiTap',
            location: 'Aérea/Subterránea',
            portOrder: 'Izquierda a derecha',
            diagram: { layout: 'horizontal', ports: [1, 2, 3, 4, 5, 6, 7, 8] },
            image: 'images/13.png',
            notes: ['Conector propietario OptiTap']
          },
          'furukawa': {
            vendor: 'FURUKAWA',
            model: 'CTO Bayoneta',
            ports: '8/16',
            connector: 'Bayoneta',
            location: 'Aérea/Subterránea',
            portOrder: 'Módulo A (verde): 1-8, Módulo B (azul): 9-16',
            diagram: { layout: 'dual', moduleA: [1, 2, 3, 4, 5, 6, 7, 8], moduleB: [9, 10, 11, 12, 13, 14, 15, 16] },
            image: 'images/14.png',
            notes: ['Módulo A: Verde', 'Módulo B: Azul']
          },
          '3z': {
            vendor: '3Z SOLUTIONS',
            model: 'CTO Bayoneta',
            ports: 8,
            connector: 'Bayoneta FastConnect',
            location: 'Aérea/Subterránea',
            portOrder: 'Izquierda a derecha',
            diagram: { layout: 'horizontal', ports: [1, 2, 3, 4, 5, 6, 7, 8] },
            image: 'images/15.png',
            notes: []
          },
          'fiberhome': {
            vendor: 'FIBERHOME',
            model: 'FitDP-461C-A',
            ports: 8,
            connector: 'Bayoneta FastConnect',
            location: 'Aérea/Subterránea',
            portOrder: '1,3,5,7 arriba / 2,4,6,8 abajo',
            diagram: { layout: 'interleaved', top: [1, 3, 5, 7], bottom: [2, 4, 6, 8] },
            image: 'images/16.png',
            notes: ['Numeración alternada en frontis']
          },
          'optc-sap66': {
            vendor: 'OPT.C/SPLITTER',
            model: 'IP68 - SAP 66',
            ports: 8,
            connector: 'Bayoneta',
            location: 'Aérea/Subterránea',
            portOrder: '1-4 izquierda, 5-8 derecha',
            diagram: { layout: 'split', left: [1, 2, 3, 4], right: [5, 6, 7, 8] },
            image: 'images/image004.png',
            notes: []
          }
        }
      },
      'edificios': {
        name: 'CTO Edificios (Vertical/CDPI)',
        vendors: {
          'furukawa-ceip8': {
            vendor: 'Furukawa',
            model: 'CEIP 8',
            ports: 8,
            connector: 'SC APC',
            location: 'Edificio (CDPI)',
            portOrder: '1 al 8, izquierda a derecha, abajo hacia arriba',
            diagram: { layout: 'vertical', ports: [8, 7, 6, 5, 4, 3, 2, 1] },
            image: 'images/image24.png',
            notes: ['Rótulo: 1ª línea ON NET FIBRA', '2ª línea: N° CDPI y Altura', '3ª línea: Piso y Cuenta']
          },
          'huawei-fdb2109si-9u': {
            vendor: 'Huawei',
            model: 'FDB2109SI-9U (Desbalanceada 1:9)',
            ports: 8,
            connector: 'SC APC',
            location: 'Edificio (CDPI)',
            portOrder: '1 al 8, izquierda a derecha',
            diagram: { layout: 'horizontal', ports: [1, 2, 3, 4, 5, 6, 7, 8] },
            image: 'images/image25.png',
            notes: ['Configuración desbalanceada']
          },
          'huawei-fdb2109si-8': {
            vendor: 'Huawei',
            model: 'FDB2109SI-8 (Desbalanceada 1:8)',
            ports: 8,
            connector: 'SC APC',
            location: 'Edificio (CDPI)',
            portOrder: '1 al 8, izquierda a derecha',
            diagram: { layout: 'horizontal', ports: [1, 2, 3, 4, 5, 6, 7, 8] },
            image: 'images/image26.png',
            notes: ['Configuración desbalanceada']
          },
          'telecomtech-sap63': {
            vendor: 'Telecomtech',
            model: 'SAP 63',
            ports: 8,
            connector: 'SC APC',
            location: 'Edificio (CDPI)',
            portOrder: '1 al 8, izquierda a derecha',
            diagram: { layout: 'horizontal', ports: [1, 2, 3, 4, 5, 6, 7, 8] },
            image: 'images/image27.png',
            notes: []
          },
          'electroson-cdp011': {
            vendor: 'ELECTROSON',
            model: 'CDP-011',
            ports: 8,
            connector: 'SC APC',
            location: 'Edificio (CDPI)',
            portOrder: '1-4 inferior, 5-8 superior',
            diagram: { layout: 'dual-row', bottom: [1, 2, 3, 4], top: [5, 6, 7, 8] },
            image: 'images/image28.png',
            notes: ['Puerto E = Entrada', 'Puerto X = Extensión']
          },
          'electroson-vertical': {
            vendor: 'ELECTROSON',
            model: 'CDPI Vertical',
            ports: 8,
            connector: 'SC APC',
            location: 'Edificio (CDPI)',
            portOrder: 'Abajo hacia arriba',
            diagram: { layout: 'vertical', ports: [8, 7, 6, 5, 4, 3, 2, 1] },
            image: 'images/17.png',
            notes: []
          },
          'exentel': {
            vendor: 'exEntel (Onnet Fibra)',
            model: 'CDPI',
            ports: 8,
            connector: 'SC APC',
            location: 'Edificio (CDPI)',
            portOrder: 'Izquierda a derecha',
            diagram: { layout: 'horizontal', ports: [1, 2, 3, 4, 5, 6, 7, 8] },
            image: 'images/18.png',
            notes: []
          }
        }
      },
      'fusion': {
        name: 'CTO Fusión',
        vendors: {
          'tyco-200': {
            vendor: 'TYCO',
            model: 'FIST TAP 200',
            ports: '12/24',
            connector: 'Fusión',
            location: 'Aérea/Subterránea',
            portOrder: 'Bandeja 1: 1-12, Bandeja 2: 13-24',
            diagram: { layout: 'tray', tray1: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], tray2: [13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24] },
            image: 'images/20.png',
            notes: ['⚠️ Validar estado antes de intervenir', 'Consultar con Soporte BLIP si hay daños']
          },
          'tyco-subterranea': {
            vendor: 'TYCO',
            model: 'Subterránea',
            ports: '12/24',
            connector: 'Fusión',
            location: 'Subterránea',
            portOrder: 'Según bandeja interna',
            diagram: { layout: 'tray', tray1: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] },
            image: 'images/21.png',
            notes: ['Caja estanca subterránea']
          },
          'fosc-400': {
            vendor: 'FOSC',
            model: '400 A8',
            ports: '8-12',
            connector: 'Fusión',
            location: 'Aérea/Subterránea',
            portOrder: 'Según configuración de bandeja',
            diagram: { layout: 'circular', ports: [1, 2, 3, 4, 5, 6, 7, 8] },
            image: 'images/22.png',
            notes: ['Caja de empalme circular']
          },
          'furukawa-fk': {
            vendor: 'FURUKAWA',
            model: 'FK-CTO-16MC',
            ports: 16,
            connector: 'Fusión',
            location: 'Aérea',
            portOrder: 'Según bandeja organizadora',
            diagram: { layout: 'rectangular', ports: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16] },
            image: 'images/24.png',
            notes: []
          },
          '3m-16-2b': {
            vendor: '3M',
            model: '3M-16-2B',
            ports: 16,
            connector: 'Fusión',
            location: 'Aérea/Subterránea',
            portOrder: 'Según bandeja',
            diagram: { layout: 'rectangular', ports: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16] },
            image: 'images/50.png',
            notes: []
          }
        }
      },
      'mdu': {
        name: 'MDU (Rack)',
        vendors: {
          'fiberhome-16': {
            vendor: 'Fiber Home',
            model: 'FitODU-MT-19-RP-1U-16',
            ports: 16,
            connector: 'SC APC',
            location: 'Rack 1U',
            portOrder: '1-4 y 9-12: izq | 5-8 y 13-16: der',
            diagram: { layout: 'rack-dual', left: [1, 2, 3, 4, 9, 10, 11, 12], right: [5, 6, 7, 8, 13, 14, 15, 16] },
            image: 'images/image32.png',
            notes: ['Usar anillas/escalerillas existentes', 'Identificar con collarín: VNO y depto/casa']
          },
          'fiberhome-32': {
            vendor: 'Fiber Home',
            model: 'FitODU-MT-19-RP-1U-32',
            ports: 32,
            connector: 'SC APC',
            location: 'Rack 1U',
            portOrder: '1-16: izq | 17-32: der',
            diagram: { layout: 'rack-split', left: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16], right: [17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32] },
            image: 'images/image33.png',
            notes: []
          },
          'fiberhome-64': {
            vendor: 'Fiber Home',
            model: 'FitODU-MT-19-RP-2U-64',
            ports: 64,
            connector: 'SC APC',
            location: 'Rack 2U',
            portOrder: '1-8,17-24,33-40,49-56: izq | 9-16,25-32,41-48,57-64: der',
            diagram: { layout: 'rack-64', left: [[1, 2, 3, 4, 5, 6, 7, 8], [17, 18, 19, 20, 21, 22, 23, 24], [33, 34, 35, 36, 37, 38, 39, 40], [49, 50, 51, 52, 53, 54, 55, 56]], right: [[9, 10, 11, 12, 13, 14, 15, 16], [25, 26, 27, 28, 29, 30, 31, 32], [41, 42, 43, 44, 45, 46, 47, 48], [57, 58, 59, 60, 61, 62, 63, 64]] },
            image: 'images/image34.png',
            notes: []
          },
          'telecontech-61': {
            vendor: 'Telecontech',
            model: 'MDU-61',
            ports: 64,
            connector: 'SC APC',
            location: 'Rack',
            portOrder: '1-32: izq | 33-64: der',
            diagram: { layout: 'rack-split', left: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32], right: [33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64] },
            image: 'images/image35.png',
            notes: []
          }
        }
      }
    }
  },
  'red-vtr': {
    name: 'Red VTR',
    types: {
      'nap-horizontal': {
        name: 'NAP Horizontal (Defang)',
        vendors: {
          'defang-16': {
            vendor: 'Defang',
            model: 'NAP 16 Puertos',
            ports: 16,
            connector: 'SC/APC (Verde)',
            location: 'Aérea/Subterránea',
            portOrder: '1-8: fondo | 9-16: frente',
            diagram: { layout: 'dual-depth', back: [1, 2, 3, 4, 5, 6, 7, 8], front: [9, 10, 11, 12, 13, 14, 15, 16] },
            image: 'images/30.png',
            notes: ['Conector verde SC/APC', 'Acceso a splitter determina orden']
          }
        }
      },
      'nap-vertical': {
        name: 'NAP Edificios (Vertical)',
        vendors: {
          'nap-vtr-vertical': {
            vendor: 'VTR',
            model: 'NAP Edificios',
            ports: 8,
            connector: 'SC/APC (Verde)',
            location: 'Edificio',
            portOrder: '1 al 8, izquierda a derecha',
            diagram: { layout: 'horizontal', ports: [1, 2, 3, 4, 5, 6, 7, 8] },
            image: 'images/32.png',
            notes: ['Ingreso cables drop: izquierda a derecha']
          }
        }
      }
    }
  },
  'red-claro': {
    name: 'Red Claro',
    types: {
      'fat-bayoneta': {
        name: 'FAT Bayoneta (Horizontal)',
        vendors: {
          'fyco': {
            vendor: 'FYCO',
            model: 'FAT 8 Puertos',
            ports: 8,
            connector: 'Bayoneta',
            location: 'Aérea/Subterránea',
            portOrder: '1-4: izq | 5-8: der',
            diagram: { layout: 'split', left: [1, 2, 3, 4], right: [5, 6, 7, 8] },
            image: 'images/image37.png',
            notes: ['Numeración en frontis']
          },
          'fico': {
            vendor: 'FICO',
            model: 'FAT 8 Puertos',
            ports: 8,
            connector: 'Bayoneta FastConnect',
            location: 'Aérea/Subterránea',
            portOrder: 'Izquierda a derecha',
            diagram: { layout: 'horizontal', ports: [1, 2, 3, 4, 5, 6, 7, 8] },
            image: 'images/26.png',
            notes: []
          },
          'huawei-v2-claro': {
            vendor: 'HUAWEI',
            model: 'V2 (Claro)',
            ports: 8,
            connector: 'Bayoneta FastConnect',
            location: 'Aérea/Subterránea',
            portOrder: 'Según diagrama interno',
            diagram: { layout: 'horizontal', ports: [1, 2, 3, 4, 5, 6, 7, 8] },
            image: 'images/28.png',
            notes: ['Verificar diagrama en tapa']
          }
        }
      }
    }
  }
};

// ========== State ==========
let stream = null;
let selectedCTO = null;

// ========== DOM Elements ==========
const video = document.getElementById('video');
const canvas = document.getElementById('canvas');
const startCameraBtn = document.getElementById('startCamera');
const takePhotoBtn = document.getElementById('takePhoto');
const retakePhotoBtn = document.getElementById('retakePhoto');
const photoPreview = document.getElementById('photoPreview');
const previewImage = document.getElementById('previewImage');

const networkSelect = document.getElementById('networkSelect');
const typeSelect = document.getElementById('typeSelect');
const vendorSelect = document.getElementById('vendorSelect');
const searchBtn = document.getElementById('searchBtn');

const resultsSection = document.getElementById('resultsSection');

// ========== Camera Functions ==========
startCameraBtn.addEventListener('click', async () => {
  try {
    // For testing on local network, we'll try to relax constraints if needed
    const constraints = {
      video: {
        facingMode: 'environment',
        width: { ideal: 1920, max: 2560 },
        height: { ideal: 1080, max: 1440 }
      }
    };

    try {
      stream = await navigator.mediaDevices.getUserMedia(constraints);
    } catch (constraintError) {
      // Fallback to simpler constraints if the first attempt fails
      console.log('Trying fallback constraints:', constraintError);
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }
      });
    }

    video.srcObject = stream;
    startCameraBtn.textContent = '✅ Cámara Activa';
    startCameraBtn.disabled = true;
    takePhotoBtn.disabled = false;
  } catch (err) {
    // Provide more helpful error message
    let errorMsg = 'Error al activar cámara: ' + err.message;
    if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
      errorMsg += '\n\nNota: Para usar la cámara en redes locales, necesitas acceder mediante HTTPS o localhost.\n';
      errorMsg += 'Soluciones:\n1. Usa USB tethering y accede a http://localhost:8080 desde el teléfono\n2. Instala la PWA y ejecútala desde el ícono instalado\n3. Usa ngrok para crear un túnel HTTPS temporal';
    } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
      errorMsg += '\n\nNo se encontró ninguna cámara. Verifica que tu dispositivo tenga una cámara disponible y que no esté siendo usada por otra aplicación.';
    }
    alert(errorMsg);
  }
});

takePhotoBtn.addEventListener('click', () => {
  if (!stream) return;

  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(video, 0, 0);

  // Show preview
  const imageData = canvas.toDataURL('image/png');
  previewImage.src = imageData;
  photoPreview.style.display = 'block';
  video.style.display = 'none';

  takePhotoBtn.style.display = 'none';
  retakePhotoBtn.style.display = 'inline-flex';

  // Stop stream
  stream.getTracks().forEach(track => track.stop());
  stream = null;

  // Analyze image (placeholder for future ML)
  analyzeImage();
});

retakePhotoBtn.addEventListener('click', () => {
  photoPreview.style.display = 'none';
  video.style.display = 'block';
  takePhotoBtn.style.display = 'inline-flex';
  retakePhotoBtn.style.display = 'none';
  takePhotoBtn.disabled = true;

  // Restart camera
  startCameraBtn.click();
});

// ========== Image Analysis (Basic Pattern Recognition) ==========
function analyzeImage() {
  if (!stream) return;

  // Show processing message
  setTimeout(() => {
    // In a real implementation, we would send the image to a backend for ML analysis
    // For now, we'll do some basic client-side analysis and provide suggestions

    // Convert video frame to image data for analysis
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0);

    try {
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const analysisResult = analyzeImageData(imageData);

      // Show suggestions based on analysis
      let message = '📸 Foto capturada.\n\n';
      message += 'Análisis básico completado. Por favor, selecciona manualmente el tipo de CTO para ver la información detallada.\n\n';

      if (analysisResult.suggestions.length > 0) {
        message += 'Sugerencias basadas en el análisis de la imagen:\n';
        analysisResult.suggestions.forEach((suggestion, index) => {
          message += `${index + 1}. ${suggestion}\n`;
        });
        message += '\n';
      }

      message += '*Nota: El análisis de imagen está en desarrollo y proporciona solo sugerencias básicas.*';

      alert(message);
    } catch (error) {
      console.error('Error en análisis de imagen:', error);
      alert('📸 Foto capturada. Por favor, selecciona manualmente el tipo de CTO para ver la información detallada.\n\n*Función de IA en desarrollo*');
    }
  }, 1000);
}

// Basic image analysis functions
function analyzeImageData(imageData) {
  const { data, width, height } = imageData;
  const suggestions = [];

  // Convert to grayscale for simpler analysis
  const grayValues = [];
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    // Grayscale conversion
    const gray = 0.299 * r + 0.587 * g + 0.114 * b;
    grayValues.push(gray);
  }

  // Calculate basic statistics
  const meanGray = grayValues.reduce((sum, val) => sum + val, 0) / grayValues.length;

  // Detect edges using simple Sobel operator approximation
  const edges = detectEdges(grayValues, width, height);
  const edgeDensity = edges.reduce((sum, val) => sum + val, 0) / edges.length;

  // Analyze color distribution
  const colorAnalysis = analyzeColors(data, width, height);

  // Generate suggestions based on analysis
  if (edgeDensity > 0.3) {
    suggestions.append('Detectado alto nivel de detalles/bordes - posible CTO con muchos conectores o texto');
  }

  if (meanGray < 50) {
    suggestions.append('Imagen oscura detectada - verificar iluminación o posible CTO en sombra');
  } else if (meanGray > 200) {
    suggestions.append('Imagen muy clara detectada - posible sobreexposición o fondo claro');
  }

  if (colorAnalysis.dominantColor) {
    const { color, percentage } = colorAnalysis.dominantColor;
    if (percentage > 0.4) { // More than 40% of image is one color
      switch (color) {
        case 'red':
          suggestions.append('Dominancia de color rojo detectada - posible indicador de puerto de entrada/activo');
          break;
        case 'blue':
          suggestions.append('Dominancia de color azul detectada - común en algunos tipos de conectores');
          break;
        case 'green':
          suggestions.append('Dominancia de color verde detectada - posible indicador de puerto de extensión');
          break;
        case 'yellow':
          suggestions.append('Dominancia de color amarillo detectada - posible indicador de advertencia o puerto específico');
          break;
        case 'black':
          suggestions.append('Dominancia de color negro detectada - posible fondo oscuro o sombras');
          break;
        case 'white':
          suggestions.append('Dominancia de color blanco detectada - posible fondo claro o etiquetas');
          break;
      }
    }
  }

  // Add some generic suggestions based on common CTO characteristics
  if (suggestions.length === 0) {
    suggestions.append('Análisis completado - no se detectaron características distintivas claras');
    suggestions.append('Para mejor resultado, asegúrese de que la CTO esté bien iluminada y enfocada');
    suggestions.append('Acercarse más a la CTO puede ayudar a capturar detalles importantes');
  }

  return {
    suggestions: suggestions.slice(0, 3), // Limit to top 3 suggestions
    technicalDetails: {
      meanGray: Math.round(meanGray),
      edgeDensity: Math.round(edgeDensity * 100) / 100,
      imageSize: `${width}x${height}`
    }
  };
}

function detectEdges(grayValues, width, height) {
  const edges = new Array(grayValues.length).fill(0);

  // Simple edge detection using vertical and horizontal differences
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const index = y * width + x;

      // Vertical gradient
      const gradY = Math.abs(
        grayValues[(y - 1) * width + x] -
        grayValues[(y + 1) * width + x]
      );

      // Horizontal gradient
      const gradX = Math.abs(
        grayValues[y * width + (x - 1)] -
        grayValues[y * width + (x + 1)]
      );

      // Edge strength (approximate gradient magnitude)
      edges[index] = Math.sqrt(gradX * gradX + gradY * gradY) / 2;
    }
  }

  return edges;
}

function analyzeColors(data, width, height) {
  const colorCounts = {};
  const totalPixels = width * height;

  // Sample every 10th pixel for performance
  for (let i = 0; i < data.length; i += 40) { // Skip 40 bytes = 10 pixels
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    // Quantize colors to reduce noise
    const rQuantized = Math.floor(r / 50) * 50;
    const gQuantized = Math.floor(g / 50) * 50;
    const bQuantized = Math.floor(b / 50) * 50;

    const colorKey = `${rQuantized},${gQuantized},${bQuantized}`;
    colorCounts[colorKey] = (colorCounts[colorKey] || 0) + 1;
  }

  // Find dominant color
  let dominantColor = null;
  let maxCount = 0;

  for (const [colorKey, count] of Object.entries(colorCounts)) {
    if (count > maxCount) {
      maxCount = count;
      const [r, g, b] = colorKey.split(',').map(Number);
      dominantColor = {
        color: rgbToColorName(r, g, b),
        percentage: (count * 40) / totalPixels // Adjust for sampling rate
      };
    }
  }

  return { dominantColor };
}

function rgbToColorName(r, g, b) {
  // Simple color name mapping
  if (r > 200 && g < 50 && b < 50) return 'red';
  if (r < 50 && g > 200 && b < 50) return 'green';
  if (r < 50 && g < 50 && b > 200) return 'blue';
  if (r > 200 && g > 200 && b < 50) return 'yellow';
  if (r > 200 && g < 50 && b > 200) return 'magenta';
  if (r < 50 && g > 200 && b > 200) return 'cyan';
  if (r > 200 && g > 200 && b > 200) return 'white';
  if (r < 50 && g < 50 && b < 50) return 'black';

  // Calculate hue for more precise naming
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let hue = 0;

  if (max !== min) {
    if (max === r) {
      hue = (g - b) / (max - min);
    } else if (max === g) {
      hue = 2 + (b - r) / (max - min);
    } else {
      hue = 4 + (r - g) / (max - min);
    }

    hue *= 60;
    if (hue < 0) hue += 360;
  }

  if (hue >= 340 || hue < 20) return 'red';
  if (hue >= 20 && hue < 40) return 'orange';
  if (hue >= 40 && hue < 70) return 'yellow';
  if (hue >= 70 && hue < 160) return 'green';
  if (hue >= 160 && hue < 200) return 'cyan';
  if (hue >= 200 && hue < 260) return 'blue';
  if (hue >= 260 && hue < 290) return 'purple';
  if (hue >= 290 && hue < 340) return 'magenta';

  return 'unknown';
}

// ========== Cascading Selects ==========
networkSelect.addEventListener('change', () => {
  const network = networkSelect.value;

  // Reset dependent selects
  typeSelect.innerHTML = '<option value="">-- Seleccionar Tipo --</option>';
  vendorSelect.innerHTML = '<option value="">-- Primero selecciona un Tipo --</option>';
  typeSelect.disabled = !network;
  vendorSelect.disabled = true;
  searchBtn.disabled = true;

  if (network && CTO_DATABASE[network]) {
    const types = CTO_DATABASE[network].types;
    for (const [key, value] of Object.entries(types)) {
      const option = document.createElement('option');
      option.value = key;
      option.textContent = value.name;
      typeSelect.appendChild(option);
    }
  }
});

typeSelect.addEventListener('change', () => {
  const network = networkSelect.value;
  const type = typeSelect.value;

  vendorSelect.innerHTML = '<option value="">-- Seleccionar Vendor --</option>';
  vendorSelect.disabled = !type;
  searchBtn.disabled = true;

  if (network && type && CTO_DATABASE[network].types[type]) {
    const vendors = CTO_DATABASE[network].types[type].vendors;
    for (const [key, value] of Object.entries(vendors)) {
      const option = document.createElement('option');
      option.value = key;
      option.textContent = `${value.vendor} - ${value.model}`;
      vendorSelect.appendChild(option);
    }
  }
});

vendorSelect.addEventListener('change', () => {
  searchBtn.disabled = !vendorSelect.value;
});

// ========== Search & Display Results ==========
searchBtn.addEventListener('click', () => {
  const network = networkSelect.value;
  const type = typeSelect.value;
  const vendor = vendorSelect.value;

  if (!network || !type || !vendor) return;

  const ctoData = CTO_DATABASE[network].types[type].vendors[vendor];
  displayResults(network, type, ctoData);
});

// ========== CTO Image Display ==========
function displayCTOImage(imagePath) {
  const ctoImageContainer = document.getElementById('ctoImageContainer');
  const ctoImage = document.getElementById('ctoImage');

  if (imagePath) {
    ctoImage.src = imagePath;
    ctoImage.alt = `Imagen de ${document.getElementById('resultTitle').textContent}`;
    ctoImageContainer.style.display = 'block';
  } else {
    ctoImageContainer.style.display = 'none';
  }
}

// ========== Port Diagram Display ==========
function displayPortDiagram(diagramData) {
  const portDiagramContainer = document.createElement('div');
  portDiagramContainer.className = 'port-diagram';

  // Remove any existing diagram
  const existingDiagram = document.querySelector('.port-diagram');
  if (existingDiagram) {
    existingDiagram.remove();
  }

  if (!diagramData) {
    return;
  }

  const diagramTitle = document.createElement('h4');
  diagramTitle.textContent = '📊 Diagrama de Puertos';
  diagramTitle.style.color = 'var(--text-dark)';
  diagramTitle.style.fontWeight = '600';
  diagramTitle.style.marginBottom = '12px';
  portDiagramContainer.appendChild(diagramTitle);

  const portVisual = document.createElement('div');
  portVisual.className = 'port-visual';

  // Handle different diagram layouts
  switch (diagramData.layout) {
    case 'horizontal':
      createHorizontalPorts(portVisual, diagramData.ports);
      break;
    case 'vertical':
      createVerticalPorts(portVisual, diagramData.ports);
      break;
    case 'split':
      createSplitPorts(portVisual, diagramData.left, diagramData.right);
      break;
    case 'dual':
      createDualModulePorts(portVisual, diagramData.moduleA, diagramData.moduleB);
      break;
    case 'dual-depth':
      createDualDepthPorts(portVisual, diagramData.back, diagramData.front);
      break;
    case 'dual-row':
      createDualRowPorts(portVisual, diagramData.bottom, diagramData.top);
      break;
    case 'interleaved':
      createInterleavedPorts(portVisual, diagramData.top, diagramData.bottom);
      break;
    case 'tray':
      createTrayPorts(portVisual, diagramData.tray1, diagramData.tray2);
      break;
    case 'rack-dual':
      createRackDualPorts(portVisual, diagramData.left, diagramData.right);
      break;
    case 'rack-split':
      createRackSplitPorts(portVisual, diagramData.left, diagramData.right);
      break;
    case 'rack-64':
      createRack64Ports(portVisual, diagramData.left, diagramData.right);
      break;
    case 'circular':
      createCircularPorts(portVisual, diagramData.ports);
      break;
    case 'rectangular':
      createRectangularPorts(portVisual, diagramData.ports);
      break;
    default:
      createHorizontalPorts(portVisual, diagramData.ports || []);
  }

  portDiagramContainer.appendChild(portVisual);

  // Insert after CTO image container
  const ctoImageContainer = document.getElementById('ctoImageContainer');
  ctoImageContainer.parentNode.insertBefore(portDiagramContainer, ctoImageContainer.nextSibling);
}

// Helper functions for different port layouts
function createHorizontalPorts(container, ports) {
  ports.forEach(port => {
    const portBox = document.createElement('div');
    portBox.className = 'port-box';
    portBox.textContent = port;
    container.appendChild(portBox);
  });
}

function createVerticalPorts(container, ports) {
  // Vertical layout - stack ports vertically
  const portsContainer = document.createElement('div');
  portsContainer.style.display = 'flex';
  portsContainer.style.flexDirection = 'column';
  portsContainer.style.alignItems = 'center';

  ports.forEach(port => {
    const portBox = document.createElement('div');
    portBox.className = 'port-box';
    portBox.textContent = port;
    portsContainer.appendChild(portBox);
  });

  container.appendChild(portsContainer);
}

function createSplitPorts(container, leftPorts, rightPorts) {
  const leftContainer = document.createElement('div');
  leftContainer.style.display = 'flex';
  leftContainer.style.flexDirection = 'column';
  leftContainer.style.alignItems = 'center';
  leftContainer.style.marginRight = '20px';

  const rightContainer = document.createElement('div');
  rightContainer.style.display = 'flex';
  rightContainer.style.flexDirection = 'column';
  rightContainer.style.alignItems = 'center';

  leftPorts.forEach(port => {
    const portBox = document.createElement('div');
    portBox.className = 'port-box';
    portBox.textContent = port;
    leftContainer.appendChild(portBox);
  });

  rightPorts.forEach(port => {
    const portBox = document.createElement('div');
    portBox.className = 'port-box';
    portBox.textContent = port;
    rightContainer.appendChild(portBox);
  });

  container.appendChild(leftContainer);
  container.appendChild(rightContainer);
}

function createDualModulePorts(container, moduleA, moduleB) {
  const moduleAContainer = document.createElement('div');
  moduleAContainer.style.display = 'flex';
  moduleAContainer.style.flexDirection = 'column';
  moduleAContainer.style.alignItems = 'center';
  moduleAContainer.style.marginRight = '20px';

  const moduleBContainer = document.createElement('div');
  moduleBContainer.style.display = 'flex';
  moduleBContainer.style.flexDirection = 'column';
  moduleBContainer.style.alignItems = 'center';

  moduleA.forEach(port => {
    const portBox = document.createElement('div');
    portBox.className = 'port-box';
    portBox.textContent = port;
    moduleAContainer.appendChild(portBox);
  });

  moduleB.forEach(port => {
    const portBox = document.createElement('div');
    portBox.className = 'port-box';
    portBox.textContent = port;
    moduleBContainer.appendChild(portBox);
  });

  container.appendChild(moduleAContainer);
  container.appendChild(moduleBContainer);
}

function createDualDepthPorts(container, backPorts, frontPorts) {
  const backContainer = document.createElement('div');
  backContainer.style.display = 'flex';
  backContainer.style.flexDirection = 'column';
  backContainer.style.alignItems = 'center';
  backContainer.style.marginBottom = '15px';

  const frontContainer = document.createElement('div');
  frontContainer.style.display = 'flex';
  frontContainer.style.flexDirection = 'column';
  frontContainer.style.alignItems = 'center';

  backPorts.forEach(port => {
    const portBox = document.createElement('div');
    portBox.className = 'port-box';
    portBox.style.background = 'var(--bg-medium)';
    portBox.textContent = port;
    backContainer.appendChild(portBox);
  });

  frontPorts.forEach(port => {
    const portBox = document.createElement('div');
    portBox.className = 'port-box';
    portBox.textContent = port;
    frontContainer.appendChild(portBox);
  });

  container.appendChild(backContainer);
  container.appendChild(frontContainer);
}

function createDualRowPorts(container, bottomPorts, topPorts) {
  const bottomContainer = document.createElement('div');
  bottomContainer.style.display = 'flex';
  bottomContainer.style.justifyContent = 'center';
  bottomContainer.style.marginBottom = '10px';

  const topContainer = document.createElement('div');
  topContainer.style.display = 'flex';
  topContainer.style.justifyContent = 'center';

  bottomPorts.forEach(port => {
    const portBox = document.createElement('div');
    portBox.className = 'port-box';
    portBox.textContent = port;
    bottomContainer.appendChild(portBox);
  });

  topPorts.forEach(port => {
    const portBox = document.createElement('div');
    portBox.className = 'port-box';
    portBox.textContent = port;
    topContainer.appendChild(portBox);
  });

  container.appendChild(bottomContainer);
  container.appendChild(topContainer);
}

function createInterleavedPorts(container, topPorts, bottomPorts) {
  const topContainer = document.createElement('div');
  topContainer.style.display = 'flex';
  topContainer.style.justifyContent = 'center';
  topContainer.style.marginBottom = '10px';

  const bottomContainer = document.createElement('div');
  bottomContainer.style.display = 'flex';
  bottomContainer.style.justifyContent = 'center';

  topPorts.forEach(port => {
    const portBox = document.createElement('div');
    portBox.className = 'port-box';
    portBox.textContent = port;
    topContainer.appendChild(portBox);
  });

  bottomPorts.forEach(port => {
    const portBox = document.createElement('div');
    portBox.className = 'port-box';
    portBox.textContent = port;
    bottomContainer.appendChild(portBox);
  });

  container.appendChild(topContainer);
  container.appendChild(bottomContainer);
}

function createTrayPorts(container, tray1, tray2) {
  const tray1Container = document.createElement('div');
  tray1Container.style.display = 'flex';
  tray1Container.style.justifyContent = 'center';
  tray1Container.style.marginBottom = '10px';

  const tray2Container = document.createElement('div');
  tray2Container.style.display = 'flex';
  tray2Container.style.justifyContent = 'center';

  tray1.forEach(port => {
    const portBox = document.createElement('div');
    portBox.className = 'port-box';
    portBox.textContent = port;
    tray1Container.appendChild(portBox);
  });

  tray2.forEach(port => {
    const portBox = document.createElement('div');
    portBox.className = 'port-box';
    portBox.textContent = port;
    tray2Container.appendChild(portBox);
  });

  container.appendChild(tray1Container);
  container.appendChild(tray2Container);
}

function createRackDualPorts(container, leftPorts, rightPorts) {
  const leftContainer = document.createElement('div');
  leftContainer.style.display = 'flex';
  leftContainer.style.flexDirection = 'column';
  leftContainer.style.alignItems = 'center';
  leftContainer.style.marginRight = '20px';

  const rightContainer = document.createElement('div');
  rightContainer.style.display = 'flex';
  rightContainer.style.flexDirection = 'column';
  rightContainer.style.alignItems = 'center';

  leftPorts.forEach(port => {
    const portBox = document.createElement('div');
    portBox.className = 'port-box';
    portBox.textContent = port;
    leftContainer.appendChild(portBox);
  });

  rightPorts.forEach(port => {
    const portBox = document.createElement('div');
    portBox.className = 'port-box';
    portBox.textContent = port;
    rightContainer.appendChild(portBox);
  });

  container.appendChild(leftContainer);
  container.appendChild(rightContainer);
}

function createRackSplitPorts(container, leftPorts, rightPorts) {
  const leftContainer = document.createElement('div');
  leftContainer.style.display = 'flex';
  leftContainer.style.flexDirection = 'column';
  leftContainer.style.alignItems = 'center';
  leftContainer.style.marginRight = '20px';

  const rightContainer = document.createElement('div');
  rightContainer.style.display = 'flex';
  rightContainer.style.flexDirection = 'column';
  rightContainer.style.alignItems = 'center';

  leftPorts.forEach(port => {
    const portBox = document.createElement('div');
    portBox.className = 'port-box';
    portBox.textContent = port;
    leftContainer.appendChild(portBox);
  });

  rightPorts.forEach(port => {
    const portBox = document.createElement('div');
    portBox.className = 'port-box';
    portBox.textContent = port;
    rightContainer.appendChild(portBox);
  });

  container.appendChild(leftContainer);
  container.appendChild(rightContainer);
}

function createRack64Ports(container, leftPorts, rightPorts) {
  // leftPorts and rightPorts are arrays of arrays representing rows
  const leftContainer = document.createElement('div');
  leftContainer.style.display = 'flex';
  leftContainer.style.flexDirection = 'column';
  leftContainer.style.alignItems = 'flex-start';
  leftContainer.style.marginRight = '20px';

  const rightContainer = document.createElement('div');
  rightContainer.style.display = 'flex';
  rightContainer.style.flexDirection = 'column';
  rightContainer.style.alignItems = 'flex-start';

  // Process left side rows
  leftPorts.forEach((row, rowIndex) => {
    const rowContainer = document.createElement('div');
    rowContainer.style.display = 'flex';
    rowContainer.style.marginBottom = rowIndex < leftPorts.length - 1 ? '5px' : '0';

    row.forEach(port => {
      const portBox = document.createElement('div');
      portBox.className = 'port-box';
      portBox.textContent = port;
      rowContainer.appendChild(portBox);
    });

    leftContainer.appendChild(rowContainer);
  });

  // Process right side rows
  rightPorts.forEach((row, rowIndex) => {
    const rowContainer = document.createElement('div');
    rowContainer.style.display = 'flex';
    rowContainer.style.marginBottom = rowIndex < rightPorts.length - 1 ? '5px' : '0';

    row.forEach(port => {
      const portBox = document.createElement('div');
      portBox.className = 'port-box';
      portBox.textContent = port;
      rowContainer.appendChild(portBox);
    });

    rightContainer.appendChild(rowContainer);
  });

  container.appendChild(leftContainer);
  container.appendChild(rightContainer);
}

function createCircularPorts(container, ports) {
  const radius = 80;
  const centerX = radius + 20;
  const centerY = radius + 20;

  // Create SVG for circular layout
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("width", (radius * 2) + 40);
  svg.setAttribute("height", (radius * 2) + 40);

  const angleStep = (2 * Math.PI) / ports.length;

  ports.forEach((port, index) => {
    const angle = index * angleStep - (Math.PI / 2); // Start from top
    const x = centerX + radius * Math.cos(angle);
    const y = centerY + radius * Math.sin(angle);

    const portBox = document.createElementNS(svgNS, "g");

    const circle = document.createElementNS(svgNS, "circle");
    circle.setAttribute("cx", x);
    circle.setAttribute("cy", y);
    circle.setAttribute("r", 20);
    circle.setAttribute("fill", "var(--text-white)");
    circle.setAttribute("stroke", "var(--primary)");
    circle.setAttribute("stroke-width", "3");

    const text = document.createElementNS(svgNS, "text");
    text.setAttribute("x", x);
    text.setAttribute("y", y + 5); // Adjust for text baseline
    text.setAttribute("text-anchor", "middle");
    text.setAttribute("fill", "var(--text-dark)");
    text.setAttribute("font-weight", "600");
    text.setAttribute("font-size", "12");
    text.textContent = port;

    portBox.appendChild(circle);
    portBox.appendChild(text);
    svg.appendChild(portBox);
  });

  container.appendChild(svg);
}

function createRectangularPorts(container, ports) {
  // Similar to horizontal but with potential wrapping
  const rows = Math.ceil(Math.sqrt(ports.length));
  const cols = Math.ceil(ports.length / rows);

  for (let row = 0; row < rows; row++) {
    const rowContainer = document.createElement('div');
    rowContainer.style.display = 'flex';
    rowContainer.style.justifyContent = 'center';
    if (row < rows - 1) {
      rowContainer.style.marginBottom = '8px';
    }

    for (let col = 0; col < cols; col++) {
      const index = row * cols + col;
      if (index < ports.length) {
        const portBox = document.createElement('div');
        portBox.className = 'port-box';
        portBox.textContent = ports[index];
        rowContainer.appendChild(portBox);
      }
    }

    container.appendChild(rowContainer);
  }
}

function displayResults(network, type, data) {
  selectedCTO = { network, type, data };

  // Header
  const badge = document.getElementById('resultNetwork');
  badge.className = `badge ${network}`;
  badge.textContent = CTO_DATABASE[network].name;

  document.getElementById('resultTitle').textContent = `${data.vendor} - ${data.model}`;

  // Info Grid
  document.getElementById('resultVendor').textContent = data.vendor;
  document.getElementById('resultPorts').textContent = data.ports;
  document.getElementById('resultConnector').textContent = data.connector;
  document.getElementById('resultLocation').textContent = data.location;

  // CTO Image
  displayCTOImage(data.image);

  // Port Diagram
  displayPortDiagram(data.diagram);

  // Connection Guide
  document.getElementById('connectionText').textContent = data.portOrder;

  // Notes
  const notesList = document.getElementById('notesList');
  notesList.innerHTML = '';
  if (data.notes && data.notes.length > 0) {
    data.notes.forEach(note => {
      const li = document.createElement('li');
      li.textContent = note;
      notesList.appendChild(li);
    });
    document.getElementById('notesSection').style.display = 'block';
  } else {
    document.getElementById('notesSection').style.display = 'none';
  }

  // Show section
  resultsSection.style.display = 'block';
  resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ========== Tabs ==========
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const tabId = btn.dataset.tab;

    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

    btn.classList.add('active');
    document.getElementById(tabId).classList.add('active');
  });
});

// ========== Service Worker Registration ==========
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js')
    .then(reg => console.log('SW registered:', reg.scope))
    .catch(err => console.log('SW registration failed:', err));
}

// ========== Install Prompt ==========
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  // Show install button if needed
});
