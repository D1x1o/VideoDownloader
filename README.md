# VideoDownloader - Загрузчик видео

Сервис для скачивания видео с YouTube и других поддерживаемых сайтов через браузерное расширение.

Проект состоит из:

- **ASP.NET Core Web API** — принимает запросы на скачивание.
- **Docker контейнер** — запускает сервис вместе с `yt-dlp` и `ffmpeg`.
- **yt-dlp** — загрузчик видео.
- **Browser Extension** — отправляет ссылки на видео в API.

После установки пользователь нажимает кнопку расширения в браузере, ссылка отправляется на сервер, и видео автоматически скачивается в выбранную папку.

---

# Установка Docker контейнера

## 1. Сборка Docker образа

Перейдите в папку проекта:

```powershell
cd VideoDownloader
```

Соберите образ:

```powershell
docker build -t videodownloader .
```

После успешной сборки появится Docker image:

```
videodownloader
```

---

# 2. Запуск контейнера

## Скачать видео в папку "Загрузки"

Windows:

```powershell
docker run -d `
-p 5055:8080 `
-v "$HOME\Downloads:/downloads" `
--name VideoDownloaderByD1x1o `
videodownloader
```

Теперь:

```
Windows:
C:\Users\Пользователь\Downloads

        ↓

Docker:
/downloads
```

Все скачанные видео будут появляться в папке "Загрузки".

---


Посмотреть логи:

```powershell
docker logs VideoDownloaderByD1x1o
```

---

# Установка расширения браузера

## 1. Открыть страницу расширений

Chrome:

```
chrome://extensions/
```

---

## 2. Включить режим разработчика

В правом верхнем углу включить:

```
Developer mode
```

---

## 3. Загрузить расширение

Нажать:

```
Load unpacked
```

или:

```
Загрузить распакованное расширение
```

Выбрать папку:

```
BrowserExtension
```

где находятся файлы:

```
manifest.json
popup.html
popup.js
background.js
```

---

# Использование расширения

1. Запустить Docker контейнер:

```powershell
docker start VideoDownloaderByD1x1o
```

2. Открыть видео в браузере.

Например:

```
https://www.youtube.com/watch?v=example
```

3. Нажать кнопку расширения.

4. Ссылка будет отправлена в API.

5. Видео автоматически загрузится:

```
C:\Users\Пользователь\Downloads
```



# Используемые технологии

- C#
- ASP.NET Core 8
- Docker
- Python
- yt-dlp
- FFmpeg
- JavaScript
- Browser Extensions API

---
 
