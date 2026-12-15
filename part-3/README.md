<h1>
  <span class="headline">CSS Toolkit Lab</span>
  <span class="subhead">Part 3 — Responsive and Interactive CSS (optional)</span>
</h1>

**Learning objective:** Extend the toolkit for smaller screens and loading states.

**Work in:** `advanced.html` and `css/advanced.css`. Keep the completed `toolkit.css` unchanged. Complete this activity only after the responsive and interactive CSS lesson.

## Prepare the demo

Open `advanced.html`. The page already links both stylesheets and includes JavaScript for the menu and a simulated two-second loading request. Add your existing toolkit classes to the header, navbar, navigation links, main, footer, cards and buttons where useful. The loading and result messages already use your `.hidden` class. If you chose a different class name, update these two elements and `js/advanced.js` to match.

## 🎓 1. Responsive layouts

The three project cards should appear next to each other on a wide screen and stack on screens 600px wide or smaller. Create a reusable layout class in `advanced.css` and apply it to the parent of the cards. Also let your original horizontal layout wrap when it runs out of space.

<details><summary>💡 Hint</summary>

Use Grid with three equal columns, then change the number of columns inside a media query. Flexbox has a property that allows items to move to a new line.

</details>

## 🎓 2. Responsive navigation

Reuse the navbar you built in Part 2. On a wide screen, keep the original horizontal layout and hide the Menu button. On a small screen, stack the navbar groups, show the Menu button and hide the links until it is clicked. When opened, stack the links vertically. The provided JavaScript adds and removes the class `open` on the navigation links. Give the group controlled by the Menu button an additional class so that ordinary navbars without a Menu button stay usable.

<details><summary>💡 Hint</summary>

Create a reusable class for the toggle and another for the group that can collapse. Inside the media query, use a selector that matches the collapsible group when it also has the `open` class. You do not need to edit the JavaScript unless you renamed `.hidden`.

</details>

## 🎓 3. Show a loading indicator

The simulated request already displays the text “Loading results...” for two seconds. Give the empty element with ID `spinner` a reusable loading style. Make it a small circle with a contrasting section of its border, then make it rotate continuously while visible. The status text must remain visible while the request is running.

<details><summary>💡 Hint</summary>

A circle can be made with equal width and height and a 50% border radius. Think about what `@keyframes` should change between the start and end of one full rotation.

</details>

## 🎓 Level Up: Reduce motion

Some users prefer less movement. When the device requests reduced motion, stop the decorative rotation but keep the loading message visible.

## Test your toolkit

Use DevTools to test at 1200px and 390px. Open and close the menu on the smaller screen. Click Load Results and confirm the loading message appears, the button is disabled during the request and the success message appears afterwards.

![Desktop example](./assets/advanced-desktop.png)

![Mobile example](./assets/advanced-mobile.png)

## Optional transfer challenge

Link `advanced.css` **after** `toolkit.css` in your showcase, portfolio and game pages. Apply the new responsive grid class to their card groups. Their navbars should stack on small screens, but keep the links visible because these pages have no Menu button. No project-specific CSS is required.
