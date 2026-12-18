Playwright Locator Function
============================

    Used to perform operation on the web elements

1. click() - Click on element(button, link, checkbox, radio button, menu, item, images) // await waits for the elment to load
        Automatically waits for the element to get visible and enabled

2. fill() - Enters value in input fields or text box or multi line with <textarea> element
        For multiple line user template(``) or \n
        Automatically waits for the element to get visible and editable
        Override existing value


Note: locate.type() -- Depricated. It will not override existing value

3. clear() - Used to clear the existing value present the text box or multiline. It will not enter any new value

4. check() - select/click checkbox or radio button
        support element
        <input type='checkbox'>
        <input type= 'radio'>

5. uncheck() - use to uncheck checked box
        <input type='checkbox'>

6. inputvalue() - used to get current value for textbox or multiline textbox.
        Note: Set a Value - use fill()
        Read a value - use inputvalue()

7. getAttribute() - used to get the value of the specific attribute from the element
        - href
        - src
        - value
        - type
        - placeholder
        - id
        - class
        - disabled

        syntax: getAttribute(attrName) - It will return respective attribute value
        <tagname attributename='attributevalue'>

8. textContent() - It is used when all text validation (visible or hidden)
        used to get the text of the element
        - innerText() - used when to vaildate visible text
        - innerHTML() - used when to validate with html code 