# Imagen base
FROM node:16.20.0

# Configurar el directorio de trabajo
WORKDIR /app

# Exponer el puerto 80
EXPOSE 4200

# Instalar dependencias de PHP
RUN apt-get update

# Copiar archivos de la aplicación
#COPY . /app

# Instalar Angular CLI
RUN npm install -g @angular/cli

#RUN npm install