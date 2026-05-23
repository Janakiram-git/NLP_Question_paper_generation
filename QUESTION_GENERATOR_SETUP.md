# Question Paper Generator Setup Guide

## 🔑 Getting Your Google Gemini API Key

1. **Visit Google AI Studio**: Go to [https://makersuite.google.com/app/apikey](https://makersuite.google.com/app/apikey)

2. **Sign in** with your Google account

3. **Create API Key**: 
   - Click "Create API Key"
   - Select "Create API key in new project" or choose an existing project
   - Copy the generated API key

4. **Add to Your Project**:
   - Create a `.env` file in the project root (same level as `package.json`)
   - Add this line (replace with your actual key):
     ```
     REACT_APP_GEMINI_API_KEY=your_actual_api_key_here
     ```

5. **Restart the dev server** if it's already running:
   - Stop the server (Ctrl+C)
   - Run `npm start` again

## ⚠️ Important Notes

- **Never commit your `.env` file** to version control
- Keep your API key secret
- The `.env` file is already in `.gitignore`
- Free tier limits: Check [Google AI Studio](https://ai.google.dev/pricing) for usage limits

## 📝 Usage Instructions

1. **Login** to your account
2. On the **profile page**, you'll see the "Question Paper Generator" section
3. **Upload** a syllabus file (PDF or TXT format, max 10MB)
4. Click **"Upload & Extract"** to process the file
5. Adjust **generation settings**:
   - Number of questions (5-50)
   - Difficulty level (Easy/Medium/Hard)
6. Click **"🤖 Generate Questions"**
7. View the generated questions and **download** them as a text file

## 🐛 Troubleshooting

### "API key not found" error
- Make sure you created the `.env` file in the project root
- Verify the key name is exactly `REACT_APP_GEMINI_API_KEY`
- Restart your dev server after creating/editing `.env`

### "Failed to extract text from PDF"
- Ensure the PDF is not password-protected
- Try a different PDF or use a TXT file
- Check if the file size is under 10MB

### Questions not generating well
- Try providing more detailed syllabus content
- Adjust the number of questions
- Experiment with different difficulty levels

## 📁 Supported File Formats

- ✅ **PDF** (.pdf) - Text will be extracted automatically
- ✅ **Text** (.txt) - Direct text content
- ❌ Images, Word docs (.docx) - Not yet supported

## 🎯 Tips for Best Results

1. **Detailed syllabus**: More content = better questions
2. **Clear topics**: Well-structured syllabus helps AI understand context
3. **Reasonable numbers**: 10-20 questions work best
4. **Review & edit**: Generated questions may need minor adjustments




