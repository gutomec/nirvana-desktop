# Nirvana Desktop

**[See what it does, and download it](https://gutomec.github.io/nirvana-desktop/)**

**Did your computer block the app?** [What to do, in English](#if-your-computer-blocks-the-app) · [O que fazer, em português](#se-o-computador-bloquear-o-app) · [Qué hacer, en español](#si-la-computadora-bloquea-la-app)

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

## If your computer blocks the app

Nirvana Desktop does not carry a paid signature from Apple or for Windows yet, so the system stops it the first time, as it does with any program from the internet it does not know. That warning does not mean a virus was found. Let through only a file you downloaded from this repository's [Releases](https://github.com/gutomec/nirvana-desktop/releases).

If the message says the file **contains malware** or **is damaged**, do not open it: delete it and download it again from Releases.

### macOS

The message is **"Nirvana Desktop" Not Opened**, and says Apple could not verify that it is free of malware.

1. Drag Nirvana Desktop from the `.dmg` to **Applications** and open it. When the message shows, press **Done**. Do not press **Move to Trash**.
2. Open **System Settings → Privacy & Security** and scroll down to **Security**. Beside "Nirvana Desktop was blocked to protect your Mac", press **Open Anyway**.
3. Confirm with your Mac's password or Touch ID. If the message shows once more, press **Open Anyway** in it.

From then on it opens as usual.

- **The Open Anyway button is not there.** It stays for about an hour after the message. Open the app again, then go back to Privacy & Security.
- **It asked again.** Each `.dmg` you download and install asks once.

### Windows

**The browser holds the download.** It says the file isn't commonly downloaded.

- **Edge:** open the downloads list, point at the file, press **…**, then **Keep**. Next, press **Show more** and **Keep anyway**.
- **Chrome:** open the downloads list, click the file and choose **Download suspicious file** or **Download unverified file**.

**Windows protected your PC.** This blue window shows when you open the installer.

1. Press **More info**.
2. Press **Run anyway**.

**Smart App Control blocked it.** This is another protection, on in some Windows 11 computers, and it has no button to let a single program through. Microsoft's only way is to turn it off in **Windows Security**, which takes that protection from the whole computer, and on some versions of Windows it only comes back by resetting the system. Weigh that before you do it.

### Linux

The system does not run a downloaded file until you allow it. Right-click the `.AppImage`, open **Properties** and allow it to run as a program, or run this in the folder where it is:

```bash
chmod +x Nirvana*.AppImage
```

If it still does not open, install FUSE 2: `sudo apt install libfuse2t64` on Ubuntu 24.04 or later, `sudo apt install libfuse2` on older Ubuntu and Debian.

### A work computer

When the company manages the computer, these buttons may not show. Ask whoever looks after it to allow the app.

## In the app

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

### Se o computador bloquear o app

O Nirvana Desktop ainda não tem a assinatura paga da Apple nem a do Windows, então o sistema o barra na primeira vez, como faz com qualquer programa da internet que ele não conhece. Esse aviso não quer dizer que um vírus foi encontrado. Libere somente o arquivo que você baixou dos [Releases](https://github.com/gutomec/nirvana-desktop/releases) deste repositório.

Se a mensagem disser que o arquivo **contém malware** ou **está danificado**, não abra: apague e baixe de novo dos Releases.

#### No macOS

A mensagem é **O Item Nirvana Desktop Não Foi Aberto** e diz que a Apple não pôde verificar se ele está livre de malware.

1. Arraste o Nirvana Desktop do `.dmg` para **Aplicativos** e abra. Quando a mensagem aparecer, clique em **OK**. Não clique em **Mover para o Lixo**.
2. Abra **Ajustes do Sistema → Privacidade e Segurança** e role até **Segurança**. Ao lado de "O app Nirvana Desktop foi bloqueado para proteger o Mac", clique em **Abrir Mesmo Assim**.
3. Confirme com a senha do Mac ou o Touch ID. Se a mensagem aparecer mais uma vez, clique em **Abrir Mesmo Assim** nela.

Daí em diante ele abre normalmente.

- **O botão Abrir Mesmo Assim não aparece.** Ele fica lá por cerca de uma hora depois da mensagem. Abra o app de novo e volte em Privacidade e Segurança.
- **Pediu outra vez.** Cada `.dmg` que você baixa e instala pede uma vez.

#### No Windows

**O navegador segurou o download.** Ele diz que o arquivo não é baixado com frequência.

- **Edge:** abra a lista de downloads, aponte para o arquivo, clique em **…** e em **Manter**. Depois clique em **Mostrar mais** e em **Manter mesmo assim**.
- **Chrome:** abra a lista de downloads, clique no arquivo e escolha **Baixar o arquivo suspeito** ou **Baixar arquivo não verificado**.

**O Windows protegeu o computador.** Essa janela azul aparece quando você abre o instalador.

1. Clique em **Mais informações**.
2. Clique em **Executar assim mesmo**.

**O Controle Inteligente de Aplicativos bloqueou.** É outra proteção, ligada em alguns computadores com Windows 11, e ela não tem botão para liberar um programa só. O único caminho que a Microsoft dá é desligá-la na **Segurança do Windows**, o que tira essa proteção do computador inteiro, e em algumas versões do Windows ela só volta redefinindo o sistema. Pense bem antes de fazer isso.

#### No Linux

O sistema não executa um arquivo baixado até você permitir. Clique com o botão direito no `.AppImage`, abra **Propriedades** e permita executar como programa, ou rode isto na pasta onde ele está:

```bash
chmod +x Nirvana*.AppImage
```

Se ainda não abrir, instale o FUSE 2: `sudo apt install libfuse2t64` no Ubuntu 24.04 ou mais novo, `sudo apt install libfuse2` em versões anteriores do Ubuntu e no Debian.

#### No computador da empresa

Quando a empresa administra o computador, esses botões podem não aparecer. Peça a quem cuida dele para liberar o app.

### No app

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

### Si la computadora bloquea la app

Nirvana Desktop todavía no tiene la firma de pago de Apple ni la de Windows, así que el sistema la detiene la primera vez, como hace con cualquier programa de internet que no conoce. Ese aviso no significa que se haya encontrado un virus. Permite solo el archivo que descargaste de los [Releases](https://github.com/gutomec/nirvana-desktop/releases) de este repositorio.

Si el mensaje dice que el archivo **contiene software malicioso** o **está dañado**, no lo abras: bórralo y descárgalo de nuevo de los Releases.

#### En macOS

El mensaje es **No se abrió "Nirvana Desktop"** y dice que Apple no pudo verificar que no contenga software malicioso. En España, algunos botones tienen otro nombre, que va entre paréntesis.

1. Arrastra Nirvana Desktop del `.dmg` a **Aplicaciones** y ábrela. Cuando aparezca el mensaje, pulsa **Listo** (**Aceptar**). No pulses **Mover al basurero** (**Trasladar a la Papelera**).
2. Abre **Configuración del Sistema** (**Ajustes del Sistema**) **→ Privacidad y seguridad** y desplázate hasta **Seguridad**. Junto a "Se bloqueó Nirvana Desktop para proteger tu Mac", pulsa **Abrir de todos modos** (**Abrir igualmente**).
3. Confirma con la contraseña de tu Mac o Touch ID. Si el mensaje aparece una vez más, pulsa ahí el mismo botón.

Desde entonces se abre como siempre.

- **El botón no aparece.** Se queda ahí cerca de una hora después del mensaje. Abre la app de nuevo y vuelve a Privacidad y seguridad.
- **Lo pidió otra vez.** Cada `.dmg` que descargas e instalas lo pide una vez.

#### En Windows

**El navegador retuvo la descarga.** Dice que el archivo no se descarga habitualmente.

- **Edge:** abre la lista de descargas, apunta al archivo, pulsa **…** y luego **Conservar**. Después pulsa **Mostrar más** y **Conservar de todos modos** (en España, **Mantener de todos modos**).
- **Chrome:** abre la lista de descargas, haz clic en el archivo y elige **Descargar archivo sospechoso** o **Descargar archivo sin verificar**.

**Windows protegió su PC.** Esa ventana azul aparece cuando abres el instalador.

1. Pulsa **Más información**.
2. Pulsa **Ejecutar de todas formas**.

**El Control inteligente de aplicaciones la bloqueó.** Es otra protección, activa en algunas computadoras con Windows 11, y no tiene un botón para permitir un solo programa. El único camino que da Microsoft es desactivarla en **Seguridad de Windows**, lo que quita esa protección de toda la computadora, y en algunas versiones de Windows solo vuelve al restablecer el sistema. Piénsalo bien antes de hacerlo.

#### En Linux

El sistema no ejecuta un archivo descargado hasta que lo permites. Haz clic derecho en el `.AppImage`, abre **Propiedades** y permite ejecutarlo como programa, o ejecuta esto en la carpeta donde está:

```bash
chmod +x Nirvana*.AppImage
```

Si aún no se abre, instala FUSE 2: `sudo apt install libfuse2t64` en Ubuntu 24.04 o posterior, `sudo apt install libfuse2` en versiones anteriores de Ubuntu y en Debian.

#### En la computadora del trabajo

Cuando la empresa administra la computadora, esos botones pueden no aparecer. Pide a quien la cuida que permita la app.

### En la app

La app habla español, inglés y portugués, según el idioma de tu computadora; **Configuración → Idioma** lo cambia. Su ayuda, en el botón **?**, explica el resto.
