# TabGrabber

A Chrome extension that prevents duplicate tabs. When you open a link that's already open somewhere in your browser, TabGrabber switches to that existing tab instead of creating a copy.

## Installation

### From the Chrome Web Store

_Coming soon._

### Manual install (Developer Mode)

1. [Download the latest release](https://github.com/craigsturgis/tabgrabber/releases) and unzip it, or clone this repo:
   ```
   git clone https://github.com/craigsturgis/tabgrabber.git
   ```
2. Open Chrome and go to `chrome://extensions`
3. Enable **Developer mode** using the toggle in the top-right corner
4. Click **Load unpacked**
5. Select the `tabgrabber` folder

The extension is now active. No configuration needed.

## How it works

TabGrabber listens for tab navigations. When a page begins loading, it checks whether that exact URL is already open in any other tab. If it is, the new tab is closed and the existing tab is brought into focus — switching windows if necessary.

Internal browser pages (`chrome://`, `about:`, etc.) are ignored.

## Uninstalling

Go to `chrome://extensions`, find TabGrabber, and click **Remove**.
