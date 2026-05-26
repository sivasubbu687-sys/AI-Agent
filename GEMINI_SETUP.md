# Gemini 2.5 Flash Integration - Setup Guide

## Getting Your Google API Key

1. **Go to Google AI Studio** (Free tier available)
   - Visit: https://aistudio.google.com/app/apikeys

2. **Create an API Key**
   - Click "Get API key" or "Create API key"
   - Select "Create API key in new project" or use existing project
   - Copy your API key

3. **Add API Key to `.env.local`**
   - Open `.env.local` in the project root
   - Replace `your_google_api_key_here` with your actual API key:
     ```
     VITE_GOOGLE_API_KEY=your_actual_api_key_here
     ```

4. **Restart the Development Server**
   - Stop the dev server (Ctrl+C)
   - Run `npm run dev` again
   - The chatbot should now be fully functional

## Features Implemented

✅ **Real Gemini 2.5 Flash Integration**
- Uses Google's latest Gemini 2.5 Flash model
- Maintains conversation history automatically
- Handles multi-turn conversations

✅ **Chat Functionality**
- Send and receive messages from Gemini
- Loading indicator while waiting for responses
- Error handling and display
- Clear chat history with "New chat" button

✅ **UI Enhancements**
- Loading spinner in send button
- Error messages display
- Disabled input during API calls
- Smooth message animations

## How It Works

1. User types a message and presses Enter or clicks Send
2. Message is sent to Gemini 2.5 Flash API
3. API processes the message with full conversation context
4. Response is displayed in the chat area
5. Full conversation history is maintained for context

## API Costs

- **Free tier**: Up to 15 requests per minute
- **Paid tier**: Available for higher usage
- Check pricing: https://ai.google.dev/pricing

## Troubleshooting

**"API key not configured" error**
- Make sure you've added your API key to `.env.local`
- Restart the dev server after adding the key
- Reload the browser page

**"Failed to get response" error**
- Check your API key is valid
- Verify you have available API quota
- Check browser console for more details

**No response from Gemini**
- Ensure `.env.local` has the correct API key
- Check your internet connection
- Verify the API key has proper permissions

## Environment Variables

```env
# .env.local
VITE_GOOGLE_API_KEY=your_google_api_key_here
```

Note: Make sure `.env.local` is in `.gitignore` to avoid committing your API key!
