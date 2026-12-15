<h1>
  <span class="headline">CSS Toolkit Lab</span>
  <span class="subhead">Part 1 — Build a Visual Identity</span>
</h1>

**Learning objective:** Create reusable styles using variables, class selectors and the box model.

**Work in:** `index.html` and `css/toolkit.css` only.

## Your first task

Your team wants its websites to have a consistent appearance. Instead of styling each element separately, build styles that can be applied to any website.

The images below show one possible result. You can choose your own fonts, colours and spacing as long as the requirements are met.

## 🎓 1. Establish a colour palette

Each colour has a purpose. Store the colours in one place so a developer can change the theme without editing individual component rules.

| Name | Purpose | Suggested colour |
| --- | --- | --- |
| primary | Main action and brand | `#0d6efd` |
| secondary | Secondary actions | `#6c757d` |
| success | Successful actions | `#198754` |
| danger | Errors or destructive actions | `#dc3545` |
| warning | Warnings | `#ffc107` |
| info | Helpful information | `#0dcaf0` |
| light | Light page background | `#f8f9fa` |
| dark | Dark text | `#212529` |
| white | Card backgrounds and light text | `#ffffff` |

<details><summary>💡 Hint</summary>

What did we use to store a colour that appeared in several CSS rules? Choose one place where every element can access those values.

</details>

## 🎓 2. Establish consistent defaults

Give the page a consistent font, light background and dark text. Links should use the primary colour. Remove the default space between the page and the edges of the browser. Make the font easy to change in one place too.

<details><summary>💡 Hint</summary>

Which HTML element contains all the visible content? Which selector targets all links?

</details>

## 🎓 3. Build a reusable button

All buttons should have the same font, readable text, internal spacing and primary background. Create one style that can be applied to any of the buttons. A new button should need only an HTML class to get the same appearance.

Keep the corners simple for now; we will improve them in Part 2.

<details><summary>💡 Hint</summary>

Think about a class selector, rather than a different ID selector for every button. What box model property creates space inside a button?

</details>

## 🎓 4. Give buttons different purposes

Make the buttons communicate their purpose. Use the palette for Cancel, Save, Delete, Warning and Help. All buttons must keep the same size, font and spacing. Avoid repeating the shared button CSS. Use dark text on light button colours.

<details><summary>💡 Hint</summary>

An element can have more than one class. One class could supply the main design, and another could change only the colour. Think about the order of your CSS rules.

</details>

## 🎓 5. Create reusable cards

The game, portfolio and product examples display different information but need the same design. Give all three cards a white background, thin border and comfortable internal spacing. A fourth card should not need new CSS.

<details><summary>💡 Hint</summary>

What could the three `article` elements share? Use your palette instead of repeating colour values.

</details>

## 🎓 6. Style the form controls

Give the name, email, category and message fields the same font, border and internal spacing. Each field should fill the available width of its parent. Leave the checkbox unchanged. If a field becomes slightly wider than its parent, we will fix that in Part 2.

<details><summary>💡 Hint</summary>

Can different types of HTML elements use the same class? Apply the style only to the fields that need it.

</details>

## 🎓 7. Display feedback

Make the success and error messages easy to tell apart. Create reusable text styles that can be applied to a paragraph, heading or other text element. Keep the message text clear so users do not have to rely on colour alone.

## 🎓 Final check: The company is rebranding!

Change the primary colour, secondary colour, light background and font using only the values you stored in Challenge 1 and 2. Check that all related components change together. Restore the original theme or keep your new one.

## Before moving on

- Add a new button and a new card temporarily. Can you style them without writing new CSS? Remove your temporary examples afterwards.
- Save your work. You will need it for Part 2.

![Possible result for Part 1](./assets/part-1-preview.png)

*One possible result. The navigation is intentionally unstyled apart from the default link colour. Layout, navbar styling, rounded corners, and interactive states come next.*
