# Makefile per lo sviluppo locale

.PHONY: infra-up infra-down infra-logs dev-up dev-down backend-build backend-test db-shell

infra-up:
	@docker compose up -d postgres

infra-down:
	@docker compose down

infra-logs:
	@docker compose logs -f postgres

dev-up:
	@docker compose up -d

dev-down:
	@docker compose down

backend-build:
	@cd biblioteca-personale-backend && ./mvnw -q -DskipTests package

backend-test:
	@cd biblioteca-personale-backend && ./mvnw -q test

db-shell:
	@docker compose exec postgres psql -U $${POSTGRES_USER} -d $${POSTGRES_DB}
