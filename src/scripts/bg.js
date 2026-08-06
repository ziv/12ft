chrome.browserAction.onClicked.addListener((tab) => {
    const url = 'https://12ft.io/' +  tab.url;
    browser.tabs.update(tab.id, {url});
});

chrome.commands.onCommand.addListener((command) => {
  if (command === 'reopen-on-12ft') {
    chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
      const url = 'https://12ft.io/' + tabs[0].url;
      browser.tabs.update(tabs[0].id, {url});
    });
  }
});
