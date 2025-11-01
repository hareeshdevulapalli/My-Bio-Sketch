# UC Biosketch App

This React Native app displays a professional biosketch for the University of the Cumberlands, built with Expo Snack.

## Setup Instructions for Snack.expo.dev

1. Go to https://snack.expo.dev/
2. Open the `App.js` file
3. Create a `components` folder and add `AssetExample.js`
4. Drag and drop your professional picture into the assets folder
5. Update the image import path in `AssetExample.js` to match your image filename (currently `professional-picture`)
6. Customize the bio sketch text with your personal information

## Features

- Professional square picture display (200x200 pixels, centered)
- Welcome message: "WELCOME TO THE UNIVERSITY of the CUMBERLANDS" with Course ID: MSCS 533
- Personal bio sketch in a white container
- High accessibility contrast design with black text on light gray background (#f5f5f5)
- Centered layout for optimal viewing experience

## File Structure

```
├── App.js
├── components/
│   └── AssetExample.js
├── assets/
│   └── professional-picture (add your image here)
├── package.json
└── app.json
```

## Design Details

- **Background Color**: Light gray (#f5f5f5) for high contrast accessibility
- **Text Color**: Black (#000000) for optimal readability
- **Bio Container**: White background (#ffffff) with centered content
- **Image**: Square format (200x200px), no border, centered alignment
- **Components Used**: View, Text, Image, and ScrollView from React Native

## Accessibility

The app follows accessibility best practices with:
- High contrast ratio between text and background colors
- Centered layout for easy reading
- Clear, readable font sizes
- Proper text alignment for screen readers

