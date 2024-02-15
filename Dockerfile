# Utiliza una imagen de Node.js como base
FROM node:18.15.0

# Establece el directorio de trabajo
WORKDIR /app

# Copia los archivos de configuración al contenedor
COPY package.json package-lock.json ./

# Instala las dependencias y Angular CLI globalmente
RUN npm ci && npm install -g @angular/cli

# Copia el resto del código de la aplicación al contenedor
COPY . .

# Expone el puerto que utiliza la aplicación
EXPOSE 4200

# Ejecuta la aplicación
CMD ["npm", "start"]
