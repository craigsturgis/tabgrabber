const SKIP_SCHEMES = ['chrome://', 'chrome-extension://', 'about:', 'data:', 'javascript:'];

function shouldSkip(url) {
  if (!url || url === 'about:blank' || url === 'about:newtab') return true;
  return SKIP_SCHEMES.some(scheme => url.startsWith(scheme));
}

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  // Act as soon as navigation begins — before the page loads
  if (changeInfo.status !== 'loading') return;

  const url = changeInfo.url || tab.url;
  if (shouldSkip(url)) return;

  chrome.tabs.query({}, (allTabs) => {
    const existing = allTabs.find(t => t.id !== tabId && t.url === url);
    if (!existing) return;

    // Focus the window that has the existing tab, then activate it
    chrome.windows.update(existing.windowId, { focused: true }, () => {
      chrome.tabs.update(existing.id, { active: true });
    });

    // Close the duplicate
    chrome.tabs.remove(tabId);
  });
});
