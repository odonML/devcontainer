FROM ubuntu:24.04

# Evita que las instalaciones de paquetes se queden trabadas esperando interacción del usuario
ENV DEBIAN_FRONTEND=noninteractive

# Actualiza el sistema e instala herramientas básicas de desarrollo y tu lenguaje (ej. Node.js)
RUN apt-get update && apt-get install -y \
    curl \
    git \
    sudo \
    && curl -fsSL https://deb.nodesource.com/setup_24.x | bash - \
    && apt-get install -y nodejs \
    # Limpieza para que la imagen no pese de más
    && apt-get clean && rm -rf /var/lib/apt/lists/*

# [Opcional] Crear un usuario no-root para desarrollo (muy recomendado para evitar problemas de permisos)
RUN useradd -m -s /bin/bash devuser \
    && echo "devuser ALL=(ALL) NOPASSWD:ALL" >> /etc/sudoers

USER devuser