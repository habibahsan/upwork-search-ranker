# Upwork Search Ranker

A simple Chrome extension that adds sequential numbers (1, 2, 3, etc.) to Upwork project search results, making it easier to identify and reference specific projects.

## Features

- 🔢 **Simple Numbering**: Adds clear, sequential numbers to each search result
- 🎨 **Clean Design**: Black circular badges with white text for good visibility
- 🔄 **Dynamic Support**: Works with "Load More" buttons and infinite scroll
- ⚡ **Automatic**: Numbers update automatically as you browse or load more results

## Screenshot

![Extension Screenshot](https://i.imghippo.com/files/OH4584aw.png)

## Installation (Manual / Developer Mode)

Since this extension is not published on the Chrome Web Store, follow these steps to install it manually:

### Load Unpacked from Source

1. Download the source code from Github
2. Extract the ZIP file to a folder
3. Open Chrome and go to `chrome://extensions/`
4. Enable **Developer mode**
5. Click **Load unpacked** and select the extracted folder

## File Structure

```
upwork-search-ranker/
├── manifest.json    # Extension configuration
├── style.css        # Styling for number badges
├── content.js       # Main functionality script
├── icon16.png       # 16x16 icon (extension toolbar)
├── icon48.png       # 48x48 icon (extension management page)
├── icon128.png      # 128x128 icon (Chrome Web Store)
├── LICENSE          # MIT License file
└── README.md        # This documentation file
```

## Uninstall

1. Go to `chrome://extensions/`
2. Find "Upwork Search Result Numbering"
3. Click **Remove**
4. Confirm removal

## Privacy

This extension:
- ✅ Only runs on Upwork.com
- ✅ Doesn't collect any personal data
- ✅ Doesn't send data to external servers
- ✅ Only modifies the appearance of search results
- ✅ No Chrome permissions required

---

**Note**: This is a third-party extension and is not affiliated with or endorsed by Upwork.