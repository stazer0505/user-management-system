
FROM php:8.4-apache

# Apache will serve Laravel's public directory.
ENV APACHE_DOCUMENT_ROOT=/var/www/html/public

# Install system dependencies, PHP extensions, and Node.js 24.
RUN apt-get update && apt-get install -y --no-install-recommends \
    ca-certificates \
    curl \
    git \
    unzip \
    libzip-dev \
    && docker-php-ext-install pdo_mysql zip \
    && curl -fsSL https://deb.nodesource.com/setup_24.x | bash - \
    && apt-get install -y --no-install-recommends nodejs \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

# Install Composer.
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/html

# Configure Apache for Laravel and Render's port.
RUN sed -ri "s!/var/www/html!${APACHE_DOCUMENT_ROOT}!g" \
    /etc/apache2/sites-available/000-default.conf \
    && sed -ri 's/AllowOverride None/AllowOverride All/g' \
    /etc/apache2/apache2.conf \
    && sed -ri 's/^Listen 80$/Listen 10000/' /etc/apache2/ports.conf \
    && sed -ri 's/:80>/:10000>/' \
    /etc/apache2/sites-available/000-default.conf \
    && a2enmod rewrite

# Copy application source.
COPY . .

# Install production PHP dependencies.
RUN composer install \
    --no-dev \
    --no-interaction \
    --prefer-dist \
    --optimize-autoloader

# Build React and Vite assets.
RUN npm ci --no-audit --no-fund \
    && npm run build \
    && rm -rf node_modules

# Prepare Laravel writable directories.
RUN mkdir -p \
    storage/framework/cache/data \
    storage/framework/sessions \
    storage/framework/views \
    storage/logs \
    bootstrap/cache \
    && chown -R www-data:www-data storage bootstrap/cache

EXPOSE 10000
CMD ["sh", "-c", "if [ -f /etc/secrets/tidb-ca1.pem ]; then cp /etc/secrets/tidb-ca1.pem /tmp/tidb-ca1.pem && chmod 644 /tmp/tidb-ca1.pem; else echo 'WARNING: TiDB SSL certificate not found'; fi; exec apache2-foreground"]
