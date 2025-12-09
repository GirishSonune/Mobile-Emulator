chrome.action.onClicked.addListener((tab) => {
    const url = tab.url;
    const targetUrl = `index.html?url=${encodeURIComponent(url)}`;
    chrome.tabs.create({ url: targetUrl });
});
