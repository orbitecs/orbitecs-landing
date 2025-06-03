#!/bin/bash

# Colores para mensajes
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo -e "${YELLOW}Iniciando proceso de despliegue...${NC}"

# 1. Limpiar instalación anterior
echo -e "${GREEN}Limpiando instalación anterior...${NC}"
rm -rf .next
rm -rf node_modules

# 2. Instalar dependencias
echo -e "${GREEN}Instalando dependencias...${NC}"
npm install

# 3. Construir la aplicación
echo -e "${GREEN}Construyendo la aplicación...${NC}"
npm run build

# 4. Verificar la construcción
if [ -d ".next" ]; then
    echo -e "${GREEN}¡Construcción exitosa!${NC}"
    echo -e "${YELLOW}Archivos listos para subir a Bluehost:${NC}"
    echo "- .next/"
    echo "- public/"
    echo "- package.json"
    echo "- next.config.mjs"
    echo "- .env"
else
    echo -e "${RED}Error en la construcción${NC}"
    exit 1
fi

echo -e "${GREEN}Proceso completado.${NC}"
echo -e "${YELLOW}Instrucciones para Bluehost:${NC}"
echo "1. Sube los archivos mencionados a tu hosting"
echo "2. Ejecuta 'npm install --production' en el servidor"
echo "3. Configura las variables de entorno en el panel de control"
echo "4. Inicia la aplicación con 'npm start'" 