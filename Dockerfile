FROM php:8.3-apache

COPY index.html script.js style.css submit.php /var/www/html/

EXPOSE 80
