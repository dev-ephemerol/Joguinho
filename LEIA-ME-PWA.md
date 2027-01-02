# Nitroil Rush — como publicar e instalar como app (PWA)

O jogo agora é um **PWA**: pode ser instalado na tela inicial do celular (com ícone próprio, tela cheia e funcionamento offline depois da primeira visita).

## Arquivos do app

- `index.html` — o jogo
- `intro.mp4` — vídeo de introdução narrado (história do Nitroil), exibido antes do menu; precisa ficar junto do `index.html`
- `manifest.webmanifest` — nome, ícone, orientação e cores do app
- `sw.js` — service worker (cache para funcionar offline)
- `icons/` — ícones 192, 512, maskable e Apple
- `screenshots/` — imagem de prévia do app

Mantenha todos juntos, na mesma pasta, com esses nomes.

## Para a instalação funcionar

PWA **precisa estar hospedado em HTTPS** (ou em `localhost` para testar). Abrir o `index.html` direto do arquivo (`file://`) continua funcionando para jogar, mas o navegador não oferece a instalação nem o modo offline.

Opções gratuitas de hospedagem estática: GitHub Pages, Netlify, Vercel, Cloudflare Pages. Basta enviar a pasta inteira.

## Como instalar no celular

- **Android (Chrome):** abra o endereço do jogo → aparece o botão **📲 INSTALAR APP** no menu do jogo (ou menu ⋮ do Chrome → "Instalar app" / "Adicionar à tela inicial").
- **iPhone (Safari):** abra o endereço → **Compartilhar** → **Adicionar à Tela de Início**. O jogo mostra essa dica no menu quando detecta iPhone.

Depois de instalado, o jogo abre em tela cheia, deitado, com ícone próprio — e funciona **offline**, inclusive a biblioteca 3D, que fica salva no cache do aparelho.

## Ao atualizar o jogo

Se publicar uma versão nova, aumente a versão no topo do `sw.js` (ex.: `nitroil-rush-v17`) para os aparelhos baixarem os arquivos novos.
