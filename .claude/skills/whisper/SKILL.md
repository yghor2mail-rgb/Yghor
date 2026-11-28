---
name: whisper
description: Transcrever ou traduzir áudio/vídeo (reuniões, áudios de WhatsApp, vídeos de obra, narrações para Reels) com o OpenAI Whisper. Use quando pedirem transcrição, legenda (SRT/VTT) ou texto de um arquivo de áudio ou vídeo.
---

# Whisper (OpenAI) — transcrição de áudio e vídeo

Fonte: https://github.com/openai/whisper (licença MIT). Requer `ffmpeg` (já instalado no ambiente).

## Instalação (uma vez por sessão — o container é efêmero)
```bash
pip install --index-url https://download.pytorch.org/whl/cpu torch   # PyTorch CPU (mais leve)
pip install -U openai-whisper
```

## Uso rápido
```bash
# Português, gera .txt/.srt/.vtt/.json na pasta de saída
whisper audio.m4a --language Portuguese --model small --output_dir transcricoes --output_format all

# Traduzir para inglês
whisper video.mp4 --task translate --model small
```

## Escolha do modelo (CPU)
| Modelo | Velocidade | Qualidade | Uso |
|---|---|---|---|
| tiny / base | muito rápida | básica | testes, áudios curtos |
| small | boa | boa | padrão para PT-BR |
| medium / turbo | lenta em CPU | ótima | atas e registros formais |

## Em Python
```python
import whisper
m = whisper.load_model("small")
r = m.transcribe("reuniao.m4a", language="pt")
print(r["text"])
```

## Boas práticas
- Sempre informar `--language Portuguese` para evitar detecção errada.
- Para atas/diários de obra: revisar nomes próprios, valores e termos técnicos antes de arquivar.
- Legendas para vídeo: use `--output_format srt` e integre com as skills `hyperframes` ou `remotion-captions`.
