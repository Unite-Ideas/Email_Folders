async function collectFolderTree(folder) {
  const children = folder.subFolders ? await Promise.all(folder.subFolders.map(collectFolderTree)) : [];
  return {
    id: folder.accountId ? `${folder.accountId}-${folder.path}` : folder.path,
    name: folder.name,
    path: folder.path,
    type: folder.type,
    children,
  };
}

async function listAccountsAndFolders() {
  const accounts = await browser.accounts.list();
  const results = [];
  for (const account of accounts) {
    const rootFolders = await Promise.all(account.folders.map(collectFolderTree));
    results.push({
      id: account.id,
      name: account.name,
      type: account.type,
      folders: rootFolders,
    });
  }
  return results;
}

browser.runtime.onMessage.addListener(async (message) => {
  if (message?.type === "collect-folders") {
    return listAccountsAndFolders();
  }
  return undefined;
});
