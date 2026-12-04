"""Read the current face and turn the physical sheet in browser captures."""
def last_face(page):
    sheet = page.locator('.registry-paper:visible')
    last = page.locator('.enclosure-choices button:last-child')
    return (last.get_attribute('aria-pressed') == 'true' and
            sheet.get_attribute('data-face') == sheet.get_attribute('data-faces'))


def swipe_forward(page):
    box = page.locator('.registry-paper:visible').bounding_box()
    y = box['y'] + 24
    page.mouse.move(box['x'] + box['width'] * .75, y)
    page.mouse.down()
    page.mouse.move(box['x'] + box['width'] * .25, y, steps=8)
    page.mouse.up()
