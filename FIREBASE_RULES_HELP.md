# 🔒 How to Fix "Permission Denied" Errors

The error **"Permission denied"** means your Firebase Database is locked. You need to unlock it to allow your app to save user data.

## Step 1: Open Firebase Console
1. Go to this link: **[https://console.firebase.google.com/project/login-b14ee/firestore/rules](https://console.firebase.google.com/project/login-b14ee/firestore/rules)**
   *(If it asks for 2-Step Verification, please complete it on your phone).*

## Step 2: Edit Rules
1. You will see a code editor.
2. **Delete everything** currently there.
3. **Copy and Paste** this exact code:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Allow any logged-in user to read/write their own data
    match /User/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // If that doesn't work, try this temporary "Test Mode" rule (Use only for development!):
    // match /{document=**} {
    //   allow read, write: if true;
    // }
  }
}
```

## Step 3: Publish
1. Click the **Publish** button at the top of the editor.
2. Wait 10-20 seconds.

## Step 4: Test Your App
1. Go back to your app.
2. Refresh the page.
3. Try to **Login** or **Register** again.
4. It should work now! ✅
