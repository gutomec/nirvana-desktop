# Nirvana Desktop

The desktop workspace for Nirvana-OS. This repository holds its releases: each version's installers for macOS, Windows and Linux are under [Releases](https://github.com/gutomec/nirvana-desktop/releases), the newest at the top. Earlier versions stay there to download.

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
- **Linux.** Make the file executable with `chmod +x Nirvana-Desktop-*.AppImage`, then open it.

The app works with the Nirvana-OS engine. Its help, behind the **?** button, shows how to install it and get started.

## Em português

Este repositório guarda as versões do Nirvana Desktop, o espaço de trabalho do Nirvana-OS no computador. Os instaladores de cada versão para macOS, Windows e Linux ficam em [Releases](https://github.com/gutomec/nirvana-desktop/releases), a mais nova no topo, e as anteriores continuam lá.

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
- **Linux.** Torne o arquivo executável com `chmod +x Nirvana-Desktop-*.AppImage` e abra.

O app funciona com o engine do Nirvana-OS. A ajuda dele, no botão **?**, mostra como instalar e começar.
