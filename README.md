# ProQuiz - Advanced Multiple Choice Assessment App

A premium, modern quiz application built with vanilla HTML, CSS, and JavaScript. It features a responsive card-based layout, timer, dynamic scoring, and local progress saving.

## Features
- **No Frameworks:** Pure Vanilla HTML, CSS, and JS (No React, no Bootstrap).
- **Modern UI:** Glassmorphism accents, smooth transitions, SVG circular progress charting.
- **Smart State Management:** Saves progress to `localStorage` automatically (preventing data loss if accidentally refreshed).
- **Review Mode:** Shows all questions with correct/incorrect highlights.
- **Configuration:** Optional timer and question shuffling.

## Setup Instructions

1. **Run Locally:**
   Simply double-click on `index.html` to open the app in any modern web browser. No server is required!

2. **Editing Sample Questions:**
   To manually edit the questions, open `questions.js`. Ensure you follow the exact JSON format provided.

---

## Converting Your 500+ Question Excel File

Since your Excel file only contains questions (and no predefined options), you need a way to dynamically generate 4 logical options and identify the correct one. 

Because you haven't uploaded the Excel file to the chat, I have included a Python script (`convert.py`) that uses the **Gemini AI API** to automatically process your Excel file locally and generate the exact `questions.js` file required by this app!

### How to use `convert.py`:

1. **Install Python Prerequisites:**
   Open your terminal/command prompt and run:
   ```bash
   pip install pandas openpyxl google-generativeai
   ```

2. **Get a Free API Key:**
   Go to [Google AI Studio](https://aistudio.google.com/) and get a free Gemini API key.

3. **Configure the Script:**
   Open `convert.py` in a text editor.
   - Replace `YOUR_GEMINI_API_KEY_HERE` with your actual API key.
   - Ensure `EXCEL_FILE` is pointing to your Excel file name (default is `questions.xlsx`).
   - Ensure `QUESTION_COLUMN` matches the exact column header in your Excel file that holds the questions (default is `Question`).

4. **Run the Script:**
   ```bash
   python convert.py
   ```
   *Note: This script takes about 1 second per question due to API rate limits. For 500 questions, it will take roughly 8-10 minutes to run in the background.*

5. **Load the Quiz:**
   The script will overwrite `questions.js` with your real questions and AI-generated options. Refresh `index.html` in your browser to see your customized 500-question quiz!

> **Alternatively:** If you prefer me to generate the file for you, please upload the Excel document here in the chat, and I will process it directly!
