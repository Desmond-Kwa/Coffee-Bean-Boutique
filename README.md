Prompt for Developing Coffee Bean Boutique Website
Overview
You are tasked with creating a modern, responsive website for Coffee Bean Boutique, a boutique coffee shop expanding its online presence. The website must be built using HTML5 and vanilla CSS (no inline styles or <style> elements; use an external CSS file). The website should be visually appealing, user-friendly across devices, and optimized for future e-commerce capabilities. The website must include six interlinked pages and meet the requirements outlined below, based on the provided assignment document.
General Requirements

Content: Research relevant content (e.g., coffee blends, brewing equipment, events) using web resources like Creative Commons (https://search.creativecommons.org/) or Wikimedia Commons (http://commons.wikimedia.org/wiki/Main_Page) for licensed images and text. Do not spend excessive time on content; focus on functionality and structure, as the client will provide final content later.
Responsiveness: Ensure the website is usable on at least two different web browsers (consult tutor for specific browsers) and optimized for mobile devices with responsive design.
No Templates: Do not use pre-built templates, website builders, or frameworks like Bootstrap. All HTML and CSS must be written from scratch using a text editor.
Plugins/Widgets: Integrate three different plugins/widgets (e.g., social media feed, interactive map, security feature) to enhance functionality.
Validation: Ensure HTML and CSS are valid using the W3C validation service (http://validator.w3.org/). Save the output for the test report.
Accessibility: Test the website with a screen reader and ensure usability for disabled users.

Task 1: HTML Requirements (25 Marks)
Create six interlinked HTML5 pages for the Coffee Bean Boutique website, each meeting the following specifications:

Home Page:

Welcome visitors with high-quality images of coffee beans, brewing equipment, and people enjoying coffee to evoke warmth and community.
Minimize text clutter, using visuals (images/infographics) to enhance user experience.
Include a navigation bar with smooth hover effects and links to all pages.
Implement a modal popup for first-time visitors offering a discount for email signup.
Feature a slideshow of featured products and events.
Include a well-structured header, informative sections, and a footer.
Integrate at least one plugin (e.g., slideshow plugin).


Coffee Selection Page:

Display a catalogue of unique coffee blends and single-origin coffees in a responsive, grid-based layout.
Each listing should include a brief description, tasting notes, and recommended brewing methods.
Include two plugins: an animated text search for products and another plugin (e.g., social media feed).
Ensure responsive resizing for mobile devices.


Brewing Equipment Page:

Showcase a range of brewing equipment (e.g., espresso machines, French presses) with detailed descriptions and usage tips.
Use a responsive layout to display equipment effectively on all devices.


Events and Workshops Page:

List upcoming events (e.g., coffee tasting, brewing classes, meet-the-roaster events).
Include a responsive registration form with fields for first name, last name, email address, and a submit button (submit via email, no back-end processing required at this stage).
Ensure the layout is mobile-friendly.


Shopping Cart Page:

Allow users to add coffee blends and equipment to a shopping cart.
Save selections for future purchases (use localStorage or similar for prototype purposes).
Design an intuitive layout for viewing and managing cart items.


Special Offers and Subscriptions Page:

Highlight special promotions and a subscription model for regular coffee deliveries.
Detail subscription levels and benefits in a clear, organized format.
Use a responsive design to ensure accessibility on all devices.



HTML Guidelines

Use semantic HTML5 elements (e.g., <header>, <nav>, <section>, <footer>).
Include relevant, licensed images from Creative Commons or Wikimedia Commons.
Ensure all pages are interlinked via the navigation bar.
Optimize for mobile devices using responsive design techniques (e.g., relative units, media queries).
Avoid inline styles or <style> elements; link all pages to a single external CSS file.

Task 2: CSS Requirements (25 Marks)
Create an external CSS file (styles.css) to style all HTML pages, meeting the following criteria:

Link the CSS file to all HTML pages using the <link> tag.
Style the home page boxes with:
border-radius for rounded corners.
box-shadow for depth.
hover effects (e.g., scale, color change) for interactive elements.


Implement an animated text search feature (e.g., smooth transitions for search bar focus or results).
Use responsive design techniques (e.g., media queries, relative units like vw, vh, rem, em) to ensure compatibility across devices.
Style the navigation bar with smooth hover effects (e.g., background color change, underline).
Ensure consistent typography, spacing, and color schemes to reflect the warm, community-focused brand of Coffee Bean Boutique.
Avoid inline styles or <style> elements.

Additional Requirements

Plugins/Widgets:
Integrate three distinct plugins/widgets across the website:
Social media feed (e.g., display Instagram or X posts to highlight community engagement).
Interactive map (e.g., Google Maps or Leaflet to show the shop’s location and event venues).
Security feature (e.g., CAPTCHA for the registration form or HTTPS simulation for the prototype).


Justify the choice of plugins in the critical evaluation report (Task 4).


Content Sourcing:
Use licensed images and text from Creative Commons or Wikimedia Commons.
Research coffee shop content (e.g., blends, equipment, events) to inform design but prioritize functionality over extensive content creation.


Accessibility:
Ensure the website is navigable via a screen reader (e.g., NVDA, VoiceOver).
Use ARIA attributes, proper alt text for images, and keyboard-navigable elements.


Validation:
Validate HTML and CSS using the W3C validation service.
Address non-compliant features and document fixes in the test report (Task 3).



Task 3: Testing and Test Report (15 Marks)

Validation:
Use the W3C validation service (http://validator.w3.org/) to check HTML and CSS.
Select “show source” and save the output.
Fix as many non-compliant features as possible.


Accessibility Testing:
Test the website with a screen reader and document findings.
Describe how the site works for disabled users (e.g., navigation, form accessibility).


Cross-Browser Testing:
Test the website on two browsers, one on a mobile device (consult tutor for specific browsers).
Document differences, discrepancies, and their causes.
Provide screenshots of amendments made to resolve issues.


Test Report:
Write a report (max 500 words) assessing the suitability of testing.
Evaluate outstanding problems and recommend fixes.
Explain the role of the W3C in web standards.




# Test Report for Coffee Bean Boutique Website

To be completed after development and testing.
W3C Validation

Validated HTML and CSS using http://validator.w3.org/ with “show source” selected.
Fixed [list specific errors, e.g., missing alt attributes, unclosed tags].
Remaining issues: [list any unresolved issues and why they persist].

Accessibility Testing

Tested with [screen reader, e.g., NVDA/VoiceOver].
Findings: [e.g., navigation works well, but form labels need improvement].
Accessibility for disabled users: [e.g., keyboard navigation supported, ARIA landmarks used].

Cross-Browser Testing

Tested on [Browser 1, e.g., Chrome] and [Browser 2, e.g., Safari on mobile].
Differences: [e.g., CSS flexbox rendering issue on Safari].
Fixes: [e.g., added vendor prefixes, adjusted media queries].
Screenshots: [describe or link to screenshots showing amendments].

Evaluation

Testing suitability: [e.g., W3C validation ensured compliance, screen reader testing confirmed accessibility].
Outstanding problems: [e.g., minor CSS rendering issue on older browsers].
Recommendations: [e.g., add fallback styles, test on additional mobile devices].

Role of W3C
The W3C (World Wide Web Consortium) develops web standards, guidelines, and protocols to ensure the web is accessible, interoperable, and consistent across platforms. It provides tools like the W3C validator to check HTML/CSS compliance, ensuring websites are robust and future-proof.
Word count: [to be filled after writing, max 500 words].
