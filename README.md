# Monitoring API — NestJS + Prometheus

Projet pédagogique pour apprendre l’instrumentation d’une API NestJS avec `prom-client`.

## Prérequis
- Node.js LTS et npm
- Prometheus installé sur le poste
- Windows Exporter facultatif (pour les métriques système)
- Aucun Docker, WSL2 ou VM nécessaire pour ce TP

## 1. Installer et démarrer
Dans le dossier du projet :

```bash
npm install
npm run start:dev
```

L’API écoute sur le port 3000.

## 2. Routes de démonstration
- `GET http://localhost:3000/api/demo/hello`
- `GET http://localhost:3000/api/demo/products`
- `POST http://localhost:3000/api/demo/active-users/12`
- `GET http://localhost:3000/metrics`

Pour modifier la Gauge sous PowerShell :

```powershell
Invoke-RestMethod -Method Post -Uri http://localhost:3000/api/demo/active-users/12
```

Ouvrir `/metrics` pour voir `http_requests_total`, `http_request_duration_seconds`, `active_users` et les métriques natives `nodejs_*`.

## 3. Configurer Prometheus
Ajouter ce job à `scrape_configs` dans le `prometheus.yml` réellement utilisé par Prometheus :

```yaml
  - job_name: "nestjs-api"
    metrics_path: "/metrics"
    static_configs:
      - targets: ["localhost:3000"]
```

Redémarrer Prometheus. Vérifier `http://localhost:9090/targets`, puis exécuter :

```promql
up{job="nestjs-api"}
```

Résultat attendu : `1`.

## 4. Requêtes PromQL d’exercice

Nombre total de requêtes :
```promql
http_requests_total
```

Débit global de requêtes par seconde :
```promql
sum(rate(http_requests_total[5m]))
```

Débit par méthode HTTP :
```promql
sum by (method) (rate(http_requests_total[5m]))
```

Répartition par code HTTP :
```promql
sum by (status) (http_requests_total)
```

Débit des réponses 5xx :
```promql
sum(rate(http_requests_total{status=~"5.."}[5m]))
```

Durée moyenne des requêtes sur 5 minutes :
```promql
sum(rate(http_request_duration_seconds_sum[5m]))
/
sum(rate(http_request_duration_seconds_count[5m]))
```

95e percentile de durée :
```promql
histogram_quantile(
  0.95,
  sum by (le) (rate(http_request_duration_seconds_bucket[5m]))
)
```

Nombre d’utilisateurs actifs simulé :
```promql
active_users
```

## 5. Types de métriques
- **Counter** : compteur cumulatif qui augmente (ex. nombre de requêtes).
- **Gauge** : valeur qui peut augmenter ou diminuer (ex. utilisateurs actifs).
- **Histogram** : distribution d’observations dans des buckets (ex. durée HTTP).
- **Summary** : calcule des quantiles côté application ; non utilisé dans ce premier projet.

## 6. Exporters à connaître
- **Windows Exporter** : métriques d’un système Windows ; déjà utilisé dans le TP.
- **Node Exporter** : métriques d’un système Linux/Unix.
- **cAdvisor** : métriques des conteneurs ; à pratiquer lors du TP Docker Compose ultérieur.

## Notes pédagogiques
- Les compteurs et durées sont enregistrés à la fin des requêtes via un intercepteur NestJS.
- `/metrics` est exclu du comptage pour ne pas mesurer les scrapes Prometheus comme du trafic métier.
- Le label utilise le modèle de route et non l’URL brute pour limiter la cardinalité.
- `active_users` est une Gauge simulée ; dans une application réelle, elle doit être mise à jour depuis la logique métier.
- Les durées sont exprimées en secondes.
