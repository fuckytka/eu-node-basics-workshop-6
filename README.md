# Практична робота 6

Рішення для `Practice 6: File-Based Persistence` з пакета `eu-node-basics-workshop`.

## Як запустити

```bash
node solution.js 3000
```

## Як перевірити

```bash
npx eu-node-basics-workshop
```

В інтерактивному меню оберіть потрібну практику, відкрийте вправу та виконайте `Verify` для відповідного файла.

## Файли рішень

- `file_read.js` -> 6.1
- `file_write.js` -> 6.2
- `file_update.js` -> 6.3
- `file_delete.js` -> 6.4

## Що виконано

- `GET /data` -> читає `data.json` і повертає JSON
- `POST /data` -> зберігає JSON у `data.json`
- `PUT /data/:id` -> оновлює об'єкт за `id`
- `DELETE /data/:id` -> видаляє об'єкт за `id`

## Приклади запуску

```bash
node file_read.js 3001
node file_write.js 3002
node file_update.js 3003
node file_delete.js 3004
```
