# Button

Lets user perform an action with a single click or tap.

## Anatomy

1. Container
2. Label

## Variants

- **Primary:** Used for the main action of the viewport.
- **Secondary:** Used for actions that support the primary.
- **Ghost:** Used for actions with the least emphasis.

## Usage

### Hierarchy

Defines how variants rank the actions of a page.

- Gives the main action of the viewport a single Primary button.
  - **Do:** Pair a Primary "Save" with a Secondary "Preview".
  - **Don't:** Turn an optional action into a Primary button to make it more visible.

### Label

Defines how a button names its action.

- Starts with an infinitive verb and stays within 35 characters, spaces included.
  - **Do:** Name the action and its object, such as "Download invoice".
  - **Don't:** Rely on "OK" alone, which leaves the result of the click unclear.

### Spacing

Defines the distance between grouped buttons.

- Separates buttons by 12px, in a row or in a stack.
  - **Do:** Apply the `spacing-03` token between "Cancel" and "Save".
  - **Don't:** Insert text between 2 buttons that belong to the same decision.
