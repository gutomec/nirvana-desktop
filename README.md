# Nirvana Desktop

**[See what it does, and download it](https://gutomec.github.io/nirvana-desktop/)**

The desktop workspace for the [Nirvana-OS engine](https://github.com/gutomec/nirvana-os-engine). The engine does the work, with your businesses, squads and mind-clones; the app is where you talk a request through, start the work and follow it to its delivery.

This repository holds the app's releases: each version's installers for macOS, Windows and Linux are under [Releases](https://github.com/gutomec/nirvana-desktop/releases), the newest at the top. Earlier versions stay there to download.

## What it needs

- **The Nirvana-OS engine, 0.19.10 or later.** When it is missing, the app offers to install it on first launch, with the engine's official installer and without administrator rights. To install it yourself, run `curl -fsSL https://gutomec.github.io/nirvana-os-engine/install.sh | bash` on macOS or Linux, or `irm https://gutomec.github.io/nirvana-os-engine/install.ps1 | iex` in PowerShell on Windows. The [illustrated guide](https://gutomec.github.io/nirvana-os-engine/install.html) (in Portuguese) shows each step.
- **An AI runtime, installed and signed in**, such as Claude Code, Codex or Antigravity. The app finds it on your computer and works with your own account; it never reads your passwords or tokens.

## Download

Open the newest release and pick the file for your system:

| System | File |
| --- | --- |
| macOS with Apple silicon (M1 or later) | the `.dmg` |
| Windows 10 or 11, 64-bit | the `.exe` |
| Linux, x64 | the `.AppImage` |

The `.zip`, `.blockmap` and `latest*.yml` files are what the app downloads to update itself.

## First launch

- **macOS.** The app is not signed by Apple yet, so the first time macOS says it was not opened.
  1. Drag Nirvana Desktop from the `.dmg` to Applications and open it. When macOS says it was not opened, press **Done**, never **Move to Trash**.
  2. Open System Settings → Privacy & Security and scroll down to Security. Next to "Nirvana Desktop was blocked", press **Open Anyway** and confirm with your password or Touch ID.
  3. Open the app again and press **Open Anyway**. From then on it opens as usual.

  The **Open Anyway** button shows for about an hour after the warning; if it is gone, open the app once more. Each new `.dmg` asks again.
- **Windows.** The installer is not signed yet. When Windows says it protected your PC, press **More info**, then **Run anyway**.
- **Linux.** Make the file executable with `chmod +x Nirvana*.AppImage`, then open it.

The app speaks English, Portuguese and Spanish, following your computer's language; **Settings → Language** changes it. Its help, behind the **?** button, explains the rest.

## Em português

**[Veja o que ele faz e baixe](https://gutomec.github.io/nirvana-desktop/pt-br/)**

O Nirvana Desktop é o espaço de trabalho do [engine do Nirvana-OS](https://github.com/gutomec/nirvana-os-engine) no computador. O engine faz o trabalho, com as suas empresas, squads e mind-clones; o app é onde você conversa sobre o pedido, começa o trabalho e o acompanha até a entrega.

Este repositório guarda as versões do app. Os instaladores de cada versão para macOS, Windows e Linux ficam em [Releases](https://github.com/gutomec/nirvana-desktop/releases), a mais nova no topo, e as anteriores continuam lá.

O que ele precisa:

- **O engine do Nirvana-OS, versão 0.19.10 ou mais nova.** Se ele não estiver instalado, o app oferece instalar na primeira abertura, com o instalador oficial do engine e sem direitos de administrador. Para instalar você mesmo, rode `curl -fsSL https://gutomec.github.io/nirvana-os-engine/install.sh | bash` no macOS ou no Linux, ou `irm https://gutomec.github.io/nirvana-os-engine/install.ps1 | iex` no PowerShell do Windows. O [guia ilustrado](https://gutomec.github.io/nirvana-os-engine/install.html) mostra cada passo.
- **Um runtime de IA instalado e conectado**, como o Claude Code, o Codex ou o Antigravity. O app o encontra no computador e trabalha com a sua própria conta; ele nunca lê as suas senhas nem os seus tokens.

| Sistema | Arquivo |
| --- | --- |
| macOS com chip Apple (M1 ou mais novo) | o `.dmg` |
| Windows 10 ou 11, 64 bits | o `.exe` |
| Linux, x64 | o `.AppImage` |

Na primeira abertura:

- **macOS.** O app ainda não é assinado pela Apple, então na primeira vez o macOS diz que não o abriu.
  1. Arraste o Nirvana Desktop do `.dmg` para Aplicativos e abra. Quando o macOS disser que não abriu, clique em **Concluído** (Done), nunca em **Mover para o Lixo**.
  2. Abra Ajustes do Sistema → Privacidade e Segurança e role até Segurança. Ao lado de "O Nirvana Desktop foi bloqueado", clique em **Abrir Mesmo Assim** e confirme com a senha ou o Touch ID.
  3. Abra o app de novo e clique em **Abrir Mesmo Assim**. Daí em diante ele abre normalmente.

  O botão **Abrir Mesmo Assim** aparece por cerca de uma hora depois do aviso; se tiver sumido, abra o app mais uma vez. Cada `.dmg` novo pede de novo.
- **Windows.** O instalador ainda não é assinado. Quando o Windows disser que protegeu o computador, clique em **Mais informações** e depois em **Executar assim mesmo**.
- **Linux.** Torne o arquivo executável com `chmod +x Nirvana*.AppImage` e abra.

O app fala português, inglês e espanhol, conforme o idioma do seu computador; **Configurações → Idioma** muda isso. A ajuda dele, no botão **?**, explica o resto.

## En español

**[Mira lo que hace y descárgalo](https://gutomec.github.io/nirvana-desktop/es/)**

Nirvana Desktop es el espacio de trabajo del [motor Nirvana-OS](https://github.com/gutomec/nirvana-os-engine) en tu computadora. El motor hace el trabajo, con tus empresas, squads y mind-clones; la app es donde conversas sobre la solicitud, empiezas el trabajo y lo sigues hasta la entrega.

Este repositorio guarda las versiones de la app. Los instaladores de cada versión para macOS, Windows y Linux están en [Releases](https://github.com/gutomec/nirvana-desktop/releases), la más nueva arriba, y las anteriores siguen ahí.

Lo que necesita:

- **El motor Nirvana-OS, versión 0.19.10 o posterior.** Si no está instalado, la app ofrece instalarlo en la primera apertura, con el instalador oficial del motor y sin permisos de administrador. Para instalarlo tú mismo, ejecuta `curl -fsSL https://gutomec.github.io/nirvana-os-engine/install.sh | bash` en macOS o Linux, o `irm https://gutomec.github.io/nirvana-os-engine/install.ps1 | iex` en PowerShell en Windows.
- **Un runtime de IA instalado y con tu sesión iniciada**, como Claude Code, Codex o Antigravity. La app lo encuentra en tu computadora y trabaja con tu propia cuenta; nunca lee tus contraseñas ni tus tokens.

| Sistema | Archivo |
| --- | --- |
| macOS con Apple silicon (M1 o posterior) | el `.dmg` |
| Windows 10 u 11, de 64 bits | el `.exe` |
| Linux, x64 | el `.AppImage` |

En la primera apertura:

- **macOS.** La app todavía no está firmada por Apple, así que la primera vez macOS dice que no la abrió.
  1. Arrastra Nirvana Desktop del `.dmg` a Aplicaciones y ábrela. Cuando macOS diga que no la abrió, cierra el aviso sin moverla a la papelera.
  2. Abre Configuración del Sistema → Privacidad y seguridad y desplázate hasta Seguridad. Junto al aviso de que Nirvana Desktop se bloqueó, pulsa **Abrir igualmente** y confirma con tu contraseña o Touch ID.
  3. Abre la app de nuevo y pulsa **Abrir igualmente**. Desde entonces se abre como siempre.

  El botón **Abrir igualmente** aparece durante cerca de una hora después del aviso; si ya no está, abre la app una vez más. Cada `.dmg` nuevo lo pide de nuevo.
- **Windows.** El instalador todavía no está firmado. Cuando Windows diga que protegió tu PC, pulsa **Más información** y luego **Ejecutar de todas formas**.
- **Linux.** Haz ejecutable el archivo con `chmod +x Nirvana*.AppImage` y ábrelo.

La app habla español, inglés y portugués, según el idioma de tu computadora; **Configuración → Idioma** lo cambia. Su ayuda, en el botón **?**, explica el resto.
