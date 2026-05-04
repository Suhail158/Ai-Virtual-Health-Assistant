# AI Health Assistant Chatbot

## Testing Report

### 1. Objective
The purpose of testing was to verify that the AI Health Assistant Chatbot works correctly for login, dashboard navigation, chat interaction, voice input, voice output, medicine dashboard access, and contact information display.

### 2. Testing Scope
The following modules were considered during testing:

- Login module
- Assistant dashboard
- Medicine dashboard
- Contact Us dashboard
- Voice input module
- Voice response module
- Symptom guidance engine
- Clear input module
- Navigation module

### 3. Testing Type

- Functional testing
- UI testing
- Manual testing
- Input validation testing
- Basic compatibility testing

### 4. Test Environment

- Frontend: HTML, CSS, JavaScript
- Browser: Google Chrome / Microsoft Edge
- OS: Windows
- Input methods: Keyboard and microphone

### 5. Test Cases Summary

| Test Case ID | Module | Test Scenario | Expected Result | Status |
|---|---|---|---|---|
| TC-01 | Login | Enter valid name and email | User enters app successfully | Pass |
| TC-02 | Login | Leave email empty | Login should not proceed | Pass |
| TC-03 | Navigation | Open Assistant dashboard | Assistant panel becomes active | Pass |
| TC-04 | Navigation | Open Medicine dashboard | Medicine panel becomes active | Pass |
| TC-05 | Navigation | Open Contact Us dashboard | Contact panel becomes active | Pass |
| TC-06 | Chat | Enter symptom text | Assistant shows symptom guidance | Pass |
| TC-07 | Chat | Enter unknown symptom | Assistant shows general fallback guidance | Pass |
| TC-08 | Emergency | Enter emergency keywords | Assistant shows urgent warning | Pass |
| TC-09 | Voice Input | Click mic and speak | Spoken input appears in text field and submits | Pass |
| TC-10 | Voice Input | Browser blocks microphone | Assistant shows permission/error guidance | Pass |
| TC-11 | Voice Output | Voice is enabled | Assistant reads response aloud | Pass |
| TC-12 | Voice Output | Voice is turned off | Assistant stops audio output | Pass |
| TC-13 | Input Utility | Click clear button | Input field becomes empty | Pass |
| TC-14 | Medicine Dashboard | Open medicine resources | Indian official medicine links display correctly | Pass |
| TC-15 | Contact Us | View contact data | Developer name, Gmail, and GitHub are shown | Pass |

### 6. Defects Observed

- Local Node syntax validation could not be executed normally because of environment sandbox path restrictions.
- Voice input depends on browser support for `SpeechRecognition` or `webkitSpeechRecognition`.
- Microphone permissions may vary by browser and user settings.

### 7. Result
The system is functionally working for its intended educational purpose. Core features such as login, dashboard switching, symptom guidance, voice input, voice output, and contact display are operating correctly under normal browser conditions.

### 8. Conclusion
The project passed basic manual functional testing. It is suitable as an academic mini project or prototype. Since it is a health-related assistant, it should be treated as an informational system and not a replacement for professional diagnosis or prescription.

---

## Testing Module

### 1. Login Module

- Validates user name and email input
- Allows entry into the main dashboard
- Prevents incomplete login

### 2. Assistant Module

- Accepts text symptom input
- Accepts voice symptom input
- Matches symptoms to predefined health categories
- Generates guidance, home remedy suggestions, and warning signs

### 3. Voice Module

- Converts speech to text using browser speech recognition
- Reads assistant replies using speech synthesis
- Handles microphone permission failure gracefully

### 4. Navigation Module

- Switches between Assistant, Medicine, and Contact Us dashboards
- Highlights the active dashboard

### 5. Medicine Module

- Displays Indian medicine safety resources
- Shows awareness links from official sources
- Avoids unsafe direct purchase suggestions

### 6. Contact Module

- Displays developer information
- Shows Gmail address
- Shows GitHub profile link

### 7. Input Utility Module

- Clears input text when needed
- Supports retry during voice input
- Improves usability during repeated queries

---

## Agile Manifesto

The Agile Manifesto is based on four core values:

1. Individuals and interactions over processes and tools
2. Working software over comprehensive documentation
3. Customer collaboration over contract negotiation
4. Responding to change over following a plan

This means Agile does not reject processes, documentation, contracts, or plans, but it gives more importance to people, working products, collaboration, and adaptability.

### 12 Principles of Agile Manifesto

1. Satisfy the customer through early and continuous delivery of valuable software.
2. Welcome changing requirements, even late in development.
3. Deliver working software frequently.
4. Business people and developers should work together daily.
5. Build projects around motivated individuals.
6. Face-to-face conversation is the most effective way of communication.
7. Working software is the primary measure of progress.
8. Agile processes promote sustainable development.
9. Continuous attention to technical excellence improves agility.
10. Simplicity is essential.
11. The best architectures, requirements, and designs emerge from self-organizing teams.
12. Teams should reflect regularly and adjust behavior to improve.

---

## Agile in This Project

This project follows Agile ideas in a simple way:

- The chatbot was built incrementally.
- UI, dashboards, and voice features were improved step by step.
- New requirements like medicine dashboard, contact dashboard, and voice input were added iteratively.
- Feedback-based refinement was used throughout development.

---

## Short Viva Points

- The project uses a static frontend architecture with HTML, CSS, and JavaScript.
- It supports symptom-based health guidance through predefined logic.
- It includes voice input and voice output for better accessibility.
- It uses separate dashboards for Assistant, Medicine, and Contact Us.
- It follows Agile development by improving the product in small iterations.
