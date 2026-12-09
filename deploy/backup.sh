#!/usr/bin/env bash
# @file backup.sh
# @description Sauvegarde de la base PostgreSQL.
# @author Adam Foued Balbali
# @copyright 2026 Adam Foued Balbali — projet Hanami Sushi du livre « Angular 22 par la pratique »

# Sauvegarde quotidienne de PostgreSQL (à planifier avec cron : 0 3 * * *)
set -euo pipefail
BACKUP_DIR=/srv/backups/hanami
mkdir -p "$BACKUP_DIR"
FILE="$BACKUP_DIR/hanami-$(date +%F).sql.gz"
docker compose exec -T db pg_dump -U hanami --format=plain hanami | gzip > "$FILE"
# Conservation : 14 jours
find "$BACKUP_DIR" -name 'hanami-*.sql.gz' -mtime +14 -delete
echo "Sauvegarde créée : $FILE"
