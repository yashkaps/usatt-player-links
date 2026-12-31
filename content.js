// ratings.usatt.org opens a player when the address has ?player=<USATT number>,
// and uses ?type= for the rating tab. It never writes the player there itself, so we do.

const DEFAULT_TAB = "tournament";

let wasOpen = false;
let listType = null; // the list's own ?type=, put back when the overlay closes

function setParam(url, name, value) {
  if (value) url.searchParams.set(name, value);
  else url.searchParams.delete(name);
}

function replaceAddress(change) {
  const url = new URL(location.href);
  change(url);
  if (url.href !== location.href) history.replaceState(history.state, "", url);
}

// The player shown in the overlay, or null while it is still loading.
function readPlayer(panel) {
  const id = panel.querySelector("#panel-head .sub")?.textContent.match(/USATT #(\d+)/)?.[1];
  if (!id) return null;
  const tab = panel.querySelector("#pn-tabs button.on")?.dataset.v;
  return { id, type: tab === DEFAULT_TAB ? null : tab };
}

function playerLink({ id, type }) {
  const url = new URL("/", location.origin);
  url.searchParams.set("player", id);
  setParam(url, "type", type);
  return url.href;
}

function addCopyButton(panel) {
  if (panel.querySelector(".upl-copy")) return;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "upl-copy";
  button.textContent = "Copy link";
  let timer;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(playerLink(readPlayer(panel)));
      button.textContent = "Copied";
    } catch {
      button.textContent = "Couldn't copy";
    }
    clearTimeout(timer);
    timer = setTimeout(() => { button.textContent = "Copy link"; }, 1500);
  });
  panel.querySelector("#panel-head .sub").after(button);
}

function sync() {
  const panel = document.getElementById("panel");
  const isOpen = !!panel?.classList.contains("open");

  if (isOpen && !wasOpen) listType = new URL(location.href).searchParams.get("type");

  if (isOpen) {
    const player = readPlayer(panel);
    if (player) {
      addCopyButton(panel);
      replaceAddress((url) => {
        setParam(url, "player", player.id);
        setParam(url, "type", player.type);
      });
    }
  } else if (wasOpen) {
    replaceAddress((url) => {
      setParam(url, "player", null);
      setParam(url, "type", listType);
    });
  }

  wasOpen = isOpen;
}

new MutationObserver(sync).observe(document.body, {
  subtree: true,
  childList: true,
  attributes: true,
  attributeFilter: ["class"],
});
sync();
