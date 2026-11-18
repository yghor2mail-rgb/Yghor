# HyperFrames — Como retomar

Pasta preparada para criar vídeos com o HyperFrames (HeyGen). CLI fixada na versão **0.9.67**.

## Estrutura
| Caminho | Conteúdo |
|---|---|
| `meu-primeiro-video/index.html` | Composição raiz (paleta navy + dourado) |
| `meu-primeiro-video/compositions/title.html` | Cena do título (texto e animação) |
| `exportados/` | MP4s finais |
| `.claude/skills/` | Skills do HyperFrames (carregam sozinhas no Claude Code) |

## Requisitos
Node.js 22+ e FFmpeg.

## Retomar no Claude Code
1. Abra uma nova sessão neste repositório, na branch `claude/hyperframes-setup-video-i7ppnn`.
2. Rode `npm install` na raiz (reinstala a CLI).
3. Peça, por exemplo: "Usando /hyperframes, re-renderize meu-primeiro-video em exportados/".

## Comandos manuais
```bash
cd meu-primeiro-video
npx hyperframes check
npx hyperframes preview
npx hyperframes render -o ../exportados/meu-primeiro-video.mp4
```

## Registro
- 2026-11-18 — Instalação (CLI 0.9.67 + 6 skills core) e 1º vídeo: 1920×1080, 30 fps, 5,0 s, H.264, sem áudio.
