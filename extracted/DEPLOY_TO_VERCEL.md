# Деплой на Vercel (инструкция)

1. Создайте аккаунт на https://vercel.com и подключите ваш GitHub-аккаунт.
2. В Vercel создайте новый проект и выберите этот репозиторий (rmn6969/NeuroNexSite4).
3. Получите `VERCEL_TOKEN` (Personal Token):
   - В Vercel: Settings → Tokens → Create Token.
4. Найдите `VERCEL_ORG_ID` и `VERCEL_PROJECT_ID`:
   - В проекте Vercel откройте Settings → General → под секцией "Project" будут ID.
   - Альтернатива: установить Vercel CLI (`npm i -g vercel`) и использовать `vercel projects ls`.
5. Добавьте эти значения в GitHub Secrets для репозитория:
   - GitHub → Repository → Settings → Secrets and variables → Actions → New repository secret
   - Добавьте `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`.
6. Запушьте изменения в `main` — workflow `.github/workflows/vercel-deploy.yml` автоматически запустит деплой в продакшн.

Если хотите, могу помочь с получением `VERCEL_ORG_ID`/`VERCEL_PROJECT_ID` или настроить альтернативный способ деплоя.
