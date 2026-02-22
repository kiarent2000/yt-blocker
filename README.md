# yt-blocker

A lightweight browser extension for blocking YouTube content using configurable rulesets.

---

## English

### Overview

`yt-blocker` is a small extension that applies rule-based filters to block or hide YouTube content. Rules are defined in `rules.json` and the generated indexed rulesets under `_metadata/generated_indexed_rulesets/`.

### Contents

- `manifest.json` — extension manifest
- `content.js` — content script logic
- `rules.json` — human-editable rules
- `_metadata/generated_indexed_rulesets/` — generated rulesets used by the extension

### Installation (for Chrome/Edge)

1. Open `chrome://extensions` (or `edge://extensions`).
2. Enable **Developer mode**.
3. Click **Load unpacked** and select this repository folder.
4. The extension will be loaded and apply the rules.

### Usage

- Edit `rules.json` to change which videos/pages are blocked.
- Replace or regenerate the files inside `_metadata/generated_indexed_rulesets/` if you use automated rules generation.
- Reload the extension from the extensions page after making changes.

### Contributing

Contributions and bug reports are welcome. Please open an issue or submit a pull request.

### License

Add a `LICENSE` file to this repository with your preferred license (for example, MIT).

---

## Українською

### Огляд

`yt-blocker` — це невелике розширення, яке фільтрує та блокує контент YouTube на основі правил. Правила зберігаються в `rules.json`, а згенеровані індексовані набори правил — в `_metadata/generated_indexed_rulesets/`.

### Файли

- `manifest.json` — маніфест розширення
- `content.js` — логіка контент-скрипта
- `rules.json` — правила, які можна редагувати вручну
- `_metadata/generated_indexed_rulesets/` — згенеровані набори правил

### Встановлення (Chrome/Edge)

1. Відкрийте `chrome://extensions` (або `edge://extensions`).
2. Увімкніть **Developer mode**.
3. Натисніть **Load unpacked** і виберіть папку цього репозиторію.
4. Розширення буде завантажено й застосує правила.

### Використання

- Редагуйте `rules.json`, щоб змінювати, який контент блокувати.
- Замініть або перегенеруйте файли в `_metadata/generated_indexed_rulesets/`, якщо ви використовуєте автоматичну генерацію правил.
- Після змін перезавантажте розширення на сторінці розширень.

### Співпраця

Ласкаво просимо PR та повідомлення про помилки. Відкривайте issues або надсилайте pull requests.

### Ліцензія

Додайте файл `LICENSE` з обраною ліцензією (наприклад, MIT).
