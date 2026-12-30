# Vumbua • React and Vite

## Start on Windows, macOS or Linux

Install Node.js 24 with npm. Extract the ZIP. In VS Code open the vumbua folder containing package.json, choose Terminal → New Terminal and run these commands separately.

    npm ci
    npm run dev

Open the Local URL printed by Vite (usually http://localhost:5173). Stop with Ctrl+C. If PowerShell blocks npm.ps1, use Command Prompt or run npm.cmd instead of npm.

## Edit the site

- src/main.jsx contains the header, navigation, footer and hash routes.
- src/pages/Home.jsx presents the promise to growing businesses.
- src/pages/Approach.jsx describes the process and a worked pilot.
- src/pages/Sectors.jsx lets readers compare four sample business experiments. Edit the sector examples and three steps in src/shared.jsx.
- src/pages/About.jsx introduces the founders' purpose and team. Extend any team entry with a third value for biography and fourth for an optional portrait path, e.g. ["Name", "Role", "Short biography", "/team/person.webp"]. Save the portrait in public/team.
- src/pages/Contact.jsx prepares an enquiry locally. No server or database collects visitor information. To open email drafts, create .env.local next to package.json with VITE_CONTACT_EMAIL=hello@example.com replaced with a monitored business address. Restart Vite and rebuild. This address becomes public. Visitors must send the draft from their mail app.
- src/style.css controls colours and layout. The mark and workshop illustration were generated for this design. The workshop is illustrative. The full-size mark is in brand. The Logo component pairs it with the Vumbua wordmark.

## Production

Run npm run build then npm run preview. For static hosting serve dist at the domain root over HTTPS. Hash navigation works without rewrite rules. Confirm the contact address, service descriptions and team details before going public. Test enquiries from both a phone and a desktop. Replace illustrative pilots with verified client results only when approved.
