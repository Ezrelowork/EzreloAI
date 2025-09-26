# Assets to Copy from Main Project

To get the UI looking exactly like your original design, copy these files from your main project:

## 1. Background Image
**From:** `client/public/images/cyberpunk-bg.png`  
**To:** `public/images/cyberpunk-bg.png`

## 2. Logo
**From:** `client/public/logo.png`  
**To:** `public/logo.png`

## 3. Optional: Additional Images
If you have any other images in your main project's `client/public/` folder, copy them to `public/` as well.

## Quick Copy Commands (if you have both projects open):

### Windows:
```cmd
copy "path\to\main\project\client\public\images\cyberpunk-bg.png" "public\images\"
copy "path\to\main\project\client\public\logo.png" "public\"
```

### Mac/Linux:
```bash
cp "path/to/main/project/client/public/images/cyberpunk-bg.png" "public/images/"
cp "path/to/main/project/client/public/logo.png" "public/"
```

## After Copying:
1. Run `npm run dev` to see the updated design
2. The background should now show your cyberpunk image
3. The logo should appear in the header

## If You Don't Have the Original Assets:
- The app will still work with placeholder styling
- You can add your own background image and logo later
- The core functionality (forms, payment) will work regardless
