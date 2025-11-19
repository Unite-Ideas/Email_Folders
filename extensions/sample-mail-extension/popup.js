const content = document.getElementById("content");
const refreshButton = document.getElementById("refresh");
const folderTemplate = document.getElementById("folder-template");

function renderFolders(tree, container) {
  for (const node of tree) {
    const clone = folderTemplate.content.cloneNode(true);
    clone.querySelector(".folder-name").textContent = `${node.name} (${node.type})`;
    const childContainer = clone.querySelector("ul");
    if (node.children?.length) {
      renderFolders(node.children, childContainer);
    } else {
      childContainer.remove();
    }
    container.appendChild(clone);
  }
}

async function refresh() {
  content.textContent = "Loading folders...";
  try {
    const accounts = await browser.runtime.sendMessage({ type: "collect-folders" });
    if (!accounts.length) {
      content.textContent = "No accounts detected."
      return;
    }
    const list = document.createElement("div");
    for (const account of accounts) {
      const wrapper = document.createElement("section");
      wrapper.className = "account";
      const heading = document.createElement("h2");
      heading.textContent = `${account.name} (${account.type})`;
      wrapper.appendChild(heading);
      const rootList = document.createElement("ul");
      renderFolders(account.folders, rootList);
      wrapper.appendChild(rootList);
      list.appendChild(wrapper);
    }
    content.textContent = "";
    content.appendChild(list);
  } catch (error) {
    console.error("Failed to load folders", error);
    content.textContent = `Error: ${error.message}`;
  }
}

refreshButton.addEventListener("click", refresh);
refresh();
