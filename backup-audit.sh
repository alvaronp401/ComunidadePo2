#!/bin/bash

# Define timestamp for unique filename
TIMESTAMP=$(date +"%Y-%m-%d_%H-%M-%S")
OUTPUT_FILE="audit_log_backup_${TIMESTAMP}.csv"

# Export data from Docker container to a CSV file
docker exec -t refugio_db psql -U refugio -d refugio_db -c "COPY (SELECT * FROM user_term_acceptances) TO STDOUT WITH CSV HEADER" > "$OUTPUT_FILE"

echo "✅ Backup concluído com sucesso!"
echo "📂 Arquivo gerado: $OUTPUT_FILE"
echo "📍 Local: $(pwd)/$OUTPUT_FILE"
