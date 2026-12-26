export default function handler(req, res) {
  // Simple redirect to the APK stored in the static root.
  res.writeHead(302, { Location: "/UaiRepasse_88137189.apk" });
  res.end();
}
