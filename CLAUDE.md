# Almeida Gaspar Engenharia — instruções do projeto

## Regra fixa: criação de vídeo
Sempre que o pedido envolver **criar, editar, animar, legendar, transcrever ou renderizar vídeo** (Reels, institucional, apresentação de obra, antes/depois, depoimento, timelapse, slideshow animado), carregar as skills abaixo **antes** de escrever qualquer código, e combinar o que cada uma faz de melhor. Não montar vídeo "na mão" sem passar por elas.

### Fluxo padrão
| Etapa | Skill(s) | Objetivo |
|---|---|---|
| 1. Direção e roteiro | `hyperframes` (contrato de render, loop de trabalho) + `style-sampling` quando houver estilo de referência | Definir formato (9:16 Reels / 16:9 / 1:1), duração, cenas e mensagem |
| 2. Áudio/transcrição | `whisper` | Transcrever narração, depoimento ou reunião em PT-BR e gerar SRT |
| 3. Mídia | `media-use` | Música, SFX, imagens, ícones, logo, locução, tratamento de cor das filmagens de obra |
| 4. Blocos prontos | `hyperframes-registry`, `remotion-elements` | Títulos, transições, gráficos, lower-thirds, legendas animadas — usar antes de criar do zero |
| 5. Animação e acabamento | `hyperframes`, `remotion-markup`, `remotion-captions`, `remotion-maps` (localização da obra) | Movimento, tipografia, legendas, mapas |
| 6. Direção de arte | `impeccable` + `taste-skill` | Revisão crítica de design: hierarquia, tipografia, espaçamento, nada com cara de template |
| 7. Verificação e render | `hyperframes-cli` (check, preview, render) ou `remotion-render` / `remotion-studio` | Conferir frame a frame e exportar para `exportados/` |

Casos específicos:
- Recriar um vídeo de referência → `reverse-any-video`.
- Apresentação ao vivo para cliente → `slideshow`.
- Peça vinda do Figma → `figma`.
- Projeto já em Remotion → `remotion-best-practices` (roteador) ou converter com `remotion-to-hyperframes`.
- Reels da construtora → combinar também com a skill `editor-reels-ag` quando disponível.

**Motor padrão:** HyperFrames (já configurado em `meu-primeiro-video/`). Usar Remotion quando o pedido exigir React, dados dinâmicos ou um componente Remotion específico.

### Padrão visual Almeida Gaspar
- Paleta navy profundo + dourado; títulos em serifada (Cambria ou equivalente), texto em sans limpa.
- Linguagem de alto padrão: sóbria, elegante, sem excesso de efeitos.
- Logo e assinatura "Almeida Gaspar Engenharia e Construções" no encerramento.
- Legendas em PT-BR sempre que houver fala (a maioria assiste Reels sem som).

### Entrega e rastreabilidade
- Exportar em `exportados/` com nome `AAAA-MM-DD_obra_descricao_formato.mp4`.
- Registrar em `COMO-RETOMAR.md` (seção Registro): data, formato, resolução, fps, duração, skills usadas e decisões tomadas.
- Rodar `check` / preview antes do render final; descrever o resultado verificado ao entregar.
