# Cronos — Registro de Webnovels e Mangás (PC Windows & Android)

## Como instalar no PC Windows e no Celular Android
1. Extraia este arquivo ZIP e envie os arquivos (`index.html`, `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`) para um repositório no **GitHub** e ative o **GitHub Pages**.
2. **No PC Windows (Chrome ou Edge):** Abra o link do GitHub Pages e clique no ícone **Instalar aplicativo** na barra de endereços para criar o atalho na Área de Trabalho e Menu Iniciar.
3. **No Celular Android:** Abra o mesmo link no Chrome e toque em **Adicionar à tela inicial / Instalar aplicativo** (ou gere o APK pelo PWABuilder).

## Como ativar a sincronização automática entre PC e Celular
1. Acesse [script.google.com](https://script.google.com) com sua conta Google e crie um **Novo projeto**.
2. Apague o conteúdo inicial e cole todo o código do arquivo `Codigo_Google_Apps_Script.gs` que está dentro desta pasta.
3. Clique em **Implantar > Nova implantação > Tipo: App da Web**.
4. Configure:
   - **Executar como:** Eu
   - **Quem pode acessar:** Qualquer pessoa
5. Clique em **Implantar**, autorize o acesso ao Google Drive e copie a **URL do App da Web** gerada.
6. Abra o **Cronos** no PC e no Android, toque no ícone **☁️** no topo e cole essa mesma URL nos dois aparelhos.
