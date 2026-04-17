# PWA Guía CTO/NAP/FAT

Aplicación web progresiva para identificar Cajas Terminales Ópticas de Red Neutra, VTR y Claro.

## Características

- 📷 **Cámara integrada** - Captura fotos de la CTO/NAP/FAT
- 🔍 **Búsqueda manual** - Selecciona red, tipo y vendor para ver información detallada
- 📋 **Diagramas de puertos** - Visualiza el orden de los puertos
- 🔌 **Guía de conexión** - Instrucciones específicas para cada modelo
- 📚 **Referencia rápida** - Códigos de color y consejos TOA
- 📱 **Offline** - Funciona sin conexión una vez cargada

## Instalación Local

1. Abrir una terminal en la carpeta `cto-nap-pwa`
2. Ejecutar un servidor HTTP:

```bash
# Con Python
python -m http.server 8080

# Con Node.js (npx)
npx serve

# Con PHP
php -S localhost:8080
```

3. Abrir navegador en `http://localhost:8080`

## Instalar en el Dispositivo

- **Android (Chrome)**: Tocar "Añadir a pantalla de inicio"
- **iOS (Safari)**: Tocar Compartir → "Añadir a inicio"
- **Desktop**: Click en el icono de instalar en la barra de direcciones

## Estructura

```
cto-nap-pwa/
├── index.html       # Página principal
├── styles.css       # Estilos
├── app.js           # Lógica y base de datos CTO
├── sw.js            # Service Worker (offline)
├── manifest.json    # Manifiesto PWA
├── icons/           # Iconos para instalar
└── README.md        # Este archivo
```

## Redes Soportadas

| Red | Nombre | Conectores |
|-----|--------|------------|
| Red Neutra | CTO | Bayoneta, SC/APC, Fusión |
| Red VTR | NAP | SC/APC (Verde) |
| Red Claro | FAT | Bayoneta |

## Próximas Características

- [ ] Reconocimiento de imagen con IA para identificar CTO automáticamente
- [ ] Base de datos de CTOs por dirección/geolocalización
- [ ] Historial de instalaciones
- [ ] Exporte de reportes
