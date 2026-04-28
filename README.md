# JobKarov Automation Suite

A specialized Chrome Extension designed to streamline the job-hunting process on the **JobKarov** platform. This tool automates the filtering of irrelevant listings based on experience requirements, visualizes application history, and enhances data visibility.

## 🚀 Features

* **Smart Experience Filtering**: Automatically hides job listings requiring more than 3 years of experience using advanced Hebrew NLP and pattern matching.
* **Application Tracking**: Visually marks jobs you have already applied to with a green border and a "✅ Applied" badge.
* **Auto-Expansion**: Automatically triggers the "+ Show More" (`.openclose`) button on relevant listings to reveal full job descriptions instantly.
* **Status Overlay**: Displays a non-intrusive floating banner to indicate the extension is active and providing real-time instructions for optimal filtering.
* **Cross-Session Persistence**: Stores applied job IDs in local storage to maintain history across browser restarts.

## 🛠 Tech Stack

* **JavaScript (ES6+)**: Core logic and DOM manipulation.
* **CSS3**: Custom UI styling and persistent badges.
* **MutationObserver API**: Ensures the extension reacts dynamically as new jobs are loaded (infinite scroll).

## 📂 Installation

1.  Clone this repository or download the source files.
2.  Open Chrome and navigate to `chrome://extensions`.
3.  Enable **"Developer mode"** in the top right corner.
4.  Click **"Load unpacked"** and select the project directory.

## 📝 Usage

Once installed, navigate to any search result page on JobKarov. The extension will automatically:
1.  Open the descriptions of relevant roles.
2.  Hide roles exceeding the junior/mid-level experience threshold.
3.  Add listeners to "Apply" buttons to track your progress.