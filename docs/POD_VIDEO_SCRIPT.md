# POD verification demo

Record 75 seconds in the real Techvix TMS Driver app and Techvix TMS AI office system. Use the same demo load in every shot. Keep “Demo data” visible. Use a sample delivery paper with a fictional receiver. Check the background, notifications, map, signatures and other tabs for private details before recording.

| Time | Screen and action | Suggested narration |
| --- | --- | --- |
| 0–8 s | Open the delivery stop in the driver app and show the load reference. | “The driver is at the dock. The office needs a readable proof of delivery, or POD, for this load.” |
| 8–20 s | Photograph the sample POD out of focus. Leave the receiver name unreadable. Show the driver uploading it. | “The driver takes a photo and uploads it. The image is blurry, and it’s hard to read the receiver’s name.” |
| 20–31 s | Switch to the office view of the same load. Pause on the actual flag. | “AI checks for blur and missing information. It flags a possible problem. A person decides what to do.” |
| 31–45 s | Show the office reviewer opening the photo. Have the reviewer request a correction and type “Please retake the photo with the receiver’s name in focus.” Show the reviewer sending the request. | “The office looks at the photo and asks the driver for a clearer one while the truck is still at the stop.” |
| 45–60 s | Return to the driver app. Show the comment, frame the whole page, focus, then upload the new photo. | “The driver sees the comment, takes a clearer photo and sends it back against the same load.” |
| 60–70 s | Hold on the new image in the office. Show the reviewer checking the receiver name, pressing Approve and confirming the saved document. | “The office checks the new photo and approves the POD. The decision stays with the reviewer.” |
| 70–75 s | Hold the load view with the demo label. Add the invitation. | “See how this fits your fleet on a free 15-minute call.” |

## Before publishing

1. Use real actions and the exact flag the product displays. If the screen differs from the script, adjust the narration to match. Do not simulate a result.
2. Export a landscape MP4 and a 16:9 poster from the recording. Create synchronized English WebVTT captions. Include spoken words and meaningful sounds. Write a plain-text transcript that also describes the actions on screen.
3. Place the MP4, poster and VTT under `public/video/`. Set `src`, `poster` and `captions` in `src/config/pod-video.js` to their paths starting with `/video/`. Paste the transcript itself in `transcript`. The existing driver-only film does not show this check.
4. Rebuild locally. Open the transcript with the keyboard. Check that the MP4 and captions wait for Play. Test the captions, sound, pause and replay on a phone. Leave the settings blank until the real files are ready.
