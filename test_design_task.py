"""
Script de test isole pour worker-design.
Envoie directement une tache dans la queue Redis 'design'.

A executer DEPUIS LE CONTENEUR worker-design (broker = redis://redis:6379/0)
via : docker compose exec worker-design python /app/test_design_task.py
"""
from celery import Celery

# Nom du service Docker (pas localhost, car on est DANS le reseau Docker)
REDIS_URL = "redis://redis:6379/0"

app = Celery("codegen", broker=REDIS_URL, backend=REDIS_URL)

# ---- payload ----
payload = {
    "user_input": "Crée une landing page pour une app de fitness avec une hero section, une liste de features et un formulaire de contact",
    "figma_file_id": "S2uAy9kx3wSQpjygwNWTIA",
    "page_context": None,
}

result = app.send_task(
    "design.run",
    args=[payload],
    queue="design",
)

print(f"Tache envoyee ! task_id = {result.id}")
print("Suis les logs avec (dans un autre terminal, sur ta machine) :")
print("  docker compose logs -f worker-design")

print("\nAttente du resultat (timeout 300s)...")
try:
    output = result.get(timeout=300)
    print("Resultat :", output)
except Exception as e:
    print("Erreur ou timeout :", e)