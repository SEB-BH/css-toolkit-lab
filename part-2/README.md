<h1>
  <span class="headline">CSS Toolkit Lab</span>
  <span class="subhead">Part 2 — Improve the Toolkit</span>
</h1>

**Learning objective:** Improve a reusable stylesheet with predictable sizing, flexible layouts, navigation, useful states and modals.

**Work in:** the same `index.html` and `css/toolkit.css` from Part 1. Complete this activity after Project Toolkit and Flexbox.

## Your next task

The developers like your first stylesheet. They now have a list of improvements that will make it easier to use across different projects.

## 🎓 1. Fix the sizing problem

Find the Product Details box in the Box Sizing section. Apply your existing card style to it. It should be exactly 300px wide including padding and border. Check its actual width in DevTools.

Find a solution that fixes the sizing problem for every element, not just this card. Check that the form fields fit their parent too.

<details><summary>💡 Hint</summary>

Review Box Sizing and CSS Boilerplate in the Project Toolkit. Which selector targets every element?

</details>

## 🎓 2. Improve the starting styles

Make the page fill at least the full height of the browser, even with very little content. Give the page a little space above and below its content, and make the text easier to read.

Give buttons, cards and form fields matching rounded corners. A developer should be able to change the corner size in one place. Use relative units for text size and component padding so these sizes respond to the base font size. Keep thin borders in pixels.

Temporarily set the `html` font size to `20px` to test that the components grow. Remove the temporary declaration when finished.

<details><summary>💡 Hint</summary>

Review `rem`, `dvh` and the CSS Boilerplate section. What else could you store in a variable besides a colour?

</details>

## 🎓 3. Create reusable layouts

Build four reusable layout styles that solve these problems. Apply them in the Layouts section and elsewhere in the showcase where useful.

| Layout | Requirement |
| --- | --- |
| Container | Leave equal space on both sides. Content should occupy 90% of the page width. |
| Horizontal | Place items beside each other with equal gaps. |
| Vertical | Stack items with equal gaps. |
| Centred | Centre items horizontally and vertically inside their parent. |

Apply the card style to the items in the Layouts section so you can see their boundaries. Use the provided 150px height to test the centred layout. Apply your container to the page header, main content and footer.

<details><summary>💡 Hint</summary>

Flexbox controls the layout of children from the parent. Review `flex-direction`, `justify-content` and `align-items`. The `gap` property creates space between items, just like in Grid. Review automatic side margins to centre a container.

</details>

> 💡 We will make rows wrap and change layout on smaller screens in Part 3. For now, test on a laptop-sized window.

## 🎓 4. Build a reusable navbar

Your team wants users to find their way around every website. At the moment, the navigation looks like ordinary links at the top of the page.

Create a reusable navigation bar using the existing `nav` element and its links.

- Give the navbar a dark background, comfortable padding and matching rounded corners.
- Place the website name on the left and the navigation links on the right. Keep them vertically aligned.
- Make the website name bold. Keep all links readable against the dark background and leave equal space between the navigation links.
- Give the links a visible change when hovered. Keep keyboard focus visible too.

The same styles should work with a different website name and a different number of links. Do not use IDs or page-specific rules to style the navbar. Test that the links still work.

<details><summary>💡 Hint</summary>

The navbar contains two groups: the website name and a `div` containing the other links. Which Flexbox value puts space between the two groups? The links inside the `div` need their own layout. How can you select links inside the navbar without changing links elsewhere on the page?

</details>

> 💡 For now, build the desktop version. In Part 3 you will turn this same navbar into a mobile menu.

## 🎓 5. Make controls feel interactive

- Make available buttons look clickable, and show a visible change when the pointer is over them.
- Disabled buttons should look different, and should not appear clickable. Keep the HTML `disabled` attribute.
- A keyboard user should be able to identify the focused button. Test using the Tab key.
- Give focused form fields a visible border change. Keep the browser's keyboard focus indicator.

<details><summary>💡 Hint</summary>

Review the Button States section in Project Toolkit. Which pseudo-classes match a button when it is hovered, focused or disabled? `:focus` also works on form controls.

</details>

## 🎓 6. Create a reusable modal

Your team wants to use the same modal design in a booking site and a game. Give the existing dialog a white background, readable text, a thin border, matching corners and comfortable internal spacing. It should fit smaller screens without becoming too wide on a laptop. Dim the page behind it when it opens.

The JavaScript is already provided. You only need to style the dialog and its backdrop. Test opening and closing it, including with Escape.

<details><summary>💡 Hint</summary>

A class can be added to a `dialog` just like any other element. Review the `::backdrop` pseudo-element in Project Toolkit.

</details>

## 🎓 7. Create two shortcuts

Make one reusable style that centres text and another that completely hides an element. Apply them to the two messages in the Utility Classes section. They should work on any HTML element.

<details><summary>💡 Hint</summary>

`text-align` changes text alignment. `display: none` hides an element and removes its space from the layout. This is a small addition if you have not seen it before.

</details>

## Test your toolkit

Open the showcase at desktop width. Compare it with the example below. Make sure the 300px test card has the expected total width, the modal opens and closes, the disabled button cannot be clicked, and the navbar links work with the mouse and keyboard.

![Possible result for Part 2](./assets/part-2-preview.png)

Continue to the [Final Challenge](../final-challenge/README.md).
