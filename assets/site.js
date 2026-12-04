// Points the main download buttons at the visitor's system, and asks GitHub
// for the newest release so a version published after this page was built
// shows at once. Without this script the buttons lead to the download section.
{
  const { release, text } = JSON.parse(document.getElementById("release").textContent);
  const mb = n => `${Math.round(n / 1048576)} MB`;
  const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? "");
  const META = { mac: "metaMac", win: "metaWin", linux: "metaLinux" };

  const ua = navigator.userAgent || "";
  const platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";
  const phone = /Android|iPhone|iPad|iPod/i.test(ua) || (/Mac/i.test(platform) && navigator.maxTouchPoints > 1);
  const os = phone ? null : /Win/i.test(platform) ? "win" : /Mac/i.test(platform) ? "mac" : /Linux|X11/i.test(platform) ? "linux" : null;

  function apply(r) {
    for (const key of Object.keys(META)) {
      const link = document.querySelector(`[data-dl="${key}"]`);
      if (!link) continue;
      link.href = r[key].url;
      link.textContent = fill(text.button, { ext: r[key].name.slice(r[key].name.lastIndexOf(".")), size: mb(r[key].size) });
    }
    for (const v of document.querySelectorAll(".v")) v.textContent = r.version;
    const meta = document.getElementById("get-meta");
    if (!os) {
      meta.textContent = fill(text.metaAny, { version: r.version });
      return;
    }
    for (const id of ["get", "get-again"]) {
      const button = document.getElementById(id);
      button.href = r[os].url;
      button.textContent = text[os];
    }
    meta.textContent = fill(text[META[os]], { version: r.version, size: mb(r[os].size) });
    document.getElementById(`get-${os}`).classList.add("is-yours");
  }

  apply(release);

  // The same files build.ts picks: the Apple silicon disk image, the Windows installer, the AppImage.
  fetch("https://api.github.com/repos/gutomec/nirvana-desktop/releases/latest", { headers: { accept: "application/vnd.github+json" } })
    .then(response => (response.ok ? response.json() : null))
    .then(latest => {
      if (!latest || !Array.isArray(latest.assets)) return;
      const pick = pattern => {
        const asset = latest.assets.find(a => pattern.test(a.name));
        return asset && { url: asset.browser_download_url, size: asset.size, name: asset.name };
      };
      const newer = { version: String(latest.tag_name).replace(/^v/, ""), mac: pick(/-arm64\.dmg$/), win: pick(/Setup.*\.exe$/), linux: pick(/\.AppImage$/) };
      if (newer.mac && newer.win && newer.linux && newer.version !== release.version) apply(newer);
    })
    .catch(() => {});

  // Chromium browsers can tell an Intel Mac apart; the app needs Apple silicon.
  if (os === "mac" && navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) {
    navigator.userAgentData
      .getHighEntropyValues(["architecture"])
      .then(v => {
        if (v.architecture === "x86") document.getElementById("get-intel").hidden = false;
      })
      .catch(() => {});
  }
}
